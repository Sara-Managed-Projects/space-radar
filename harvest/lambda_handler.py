"""AWS Lambda entry point: the same run, written to S3.

    handler(event, context)
      env HARVEST_BUCKET        the site bucket (required)
      env HARVEST_PREFIX        key prefix, default `data/v1`
      env HARVEST_DISTRIBUTION  optional: a CloudFront distribution to invalidate HARVEST_INVALIDATE on
      env HARVEST_INVALIDATE    the one path invalidated after the index is written, default `/<prefix>/index.json`
      event.only                optional: run one source id
      event.force               optional: a list of source ids fetched NOW whatever their due time, stamped with the real
                                clock at the fetch (run.check_force: an unknown id fails the invocation, nothing fetched;
                                with `only`, force can name only that row). {"force": ["nasa-exoplanet-archive"]}
      event.now                 optional: ISO time to pretend it is

What one invocation does (infra: the internal repo's infra/harvester/harvester-stack.yaml, hourly):
the same run as `python3 -m harvest` -- the sources that are due fetched, counted, guarded, the last good copy
kept for any that failed, the cuts and column twins made (harvest/publish.py) -- written to the bucket with
index.json LAST, then index.json invalidated at the edge so a visitor reads the new manifest within seconds.
The run stops starting sources 60 s before the function's own timeout, so the index is always written.

boto3 is imported HERE and only here, inside the handler, so `python3 -m harvest --dest DIR` and
the tests import this module without AWS installed. The Lambda runtime ships boto3.
"""

from __future__ import annotations

import json
import os
import time

from . import fetch, publish, registry, report
from . import snapshot as snap
from .run import run

DEFAULT_PREFIX = "data/v1"
# A schedule fires a few seconds either side of the hour; a one-hour source must not wait for the next one.
SLACK_S = 300
# Seconds kept back from the function's timeout for finishing (the cuts, the twins, the index, the invalidation).
RESERVE_S = 60


class S3Store(snap.Store):
    def __init__(self, client, bucket: str, prefix: str) -> None:
        self.client = client
        self.bucket = bucket
        self.prefix = prefix.strip("/")

    def key(self, name: str) -> str:
        return f"{self.prefix}/{name}" if self.prefix else name

    def read(self, key: str) -> bytes | None:
        try:
            obj = self.client.get_object(Bucket=self.bucket, Key=self.key(key))
        except self.client.exceptions.NoSuchKey:
            return None
        # Anything else (AccessDenied above all) is raised: a role that cannot read must fail the run
        # loudly, not look like a bucket with nothing in it and overwrite what it could not see.
        return obj["Body"].read()

    def write(self, key: str, data: bytes, *, content_type: str, cache_control: str) -> None:
        self.client.put_object(
            Bucket=self.bucket,
            Key=self.key(key),
            Body=data,
            ContentType=content_type,
            CacheControl=cache_control,
        )


def invalidate(distribution: str | None, path: str, *, client=None, now: float | None = None) -> str | None:
    """Invalidate ONE path. Returns the invalidation id, or None (no distribution, or it failed: said, not raised --
    the data is already written, and the edge copy of index.json expires by itself within five minutes)."""
    if not distribution:
        return None
    try:
        if client is None:
            import boto3
            client = boto3.client("cloudfront")
        ref = f"harvest-{int(now if now is not None else time.time())}"
        out = client.create_invalidation(
            DistributionId=distribution,
            InvalidationBatch={"Paths": {"Quantity": 1, "Items": [path]}, "CallerReference": ref},
        )
        return out["Invalidation"]["Id"]
    except Exception as e:  # noqa: BLE001 - see the docstring
        print(f"invalidation of {path} failed: {type(e).__name__}: {e}", flush=True)
        return None


def summarise(doc: dict, sources=None, now=None) -> dict:
    """The one JSON line each run prints. The stack's metric filters read `refused_count` and `stale_count`.

    LOUD ON PURPOSE (forge #112, #97): from 17 Nov to 2 Dec 2026 horizons-deep-space was refused "parsed to zero
    items" every day; the never-worse guard kept the old copy (right) and the Lambda ended cleanly (also right), so
    the Errors alarm, which counts failed invocations, said nothing for 15 days. `stale` names every enabled source
    whose last good copy is older than its row's `freshness_max`, `refused` every source refused this run, and
    their counts are numbers a CloudWatch metric filter can alarm on.
    """
    counts: dict[str, int] = {}
    for e in doc["snapshots"].values():
        counts[e["status"]] = counts.get(e["status"], 0) + 1
    errors = {k: v["last_error"] for k, v in doc["snapshots"].items() if v["status"] in ("error", "refused")}
    refused = sorted(k for k, v in doc["snapshots"].items() if v["status"] == "refused")
    stale: dict[str, str] = {}
    when = now or snap.parse_iso(doc["generated_at"])
    for src in sources or ():
        e = doc["snapshots"].get(src.id)
        if not src.enabled or not e or not e.get("fetched_at"):
            continue
        age = (when - snap.parse_iso(e["fetched_at"])).total_seconds()
        if age > registry.parse_duration(src.freshness_max):
            stale[src.id] = e["fetched_at"]
    return {
        "generated_at": doc["generated_at"],
        "duration_ms": doc["run"]["duration_ms"],
        "statuses": counts,
        # What failed this run and is published as the last good copy, and what has no copy at all.
        "kept": {k: v["kept_after"] for k, v in doc["snapshots"].items() if v.get("kept_after")},
        "errors": errors,
        "refused": refused,
        "refused_count": len(refused),
        "stale": stale,
        "stale_count": len(stale),
    }


def handler(event, context):
    import boto3  # the one AWS import in the package, and it lives inside the handler on purpose

    bucket = os.environ.get("HARVEST_BUCKET")
    if not bucket:
        raise RuntimeError("HARVEST_BUCKET is not set")
    prefix = os.environ.get("HARVEST_PREFIX", DEFAULT_PREFIX)
    event = event or {}
    now = snap.parse_iso(event["now"]) if event.get("now") else None

    deadline = None
    remaining = getattr(context, "get_remaining_time_in_millis", None)
    if callable(remaining):
        deadline = time.monotonic() + max(0.0, remaining() / 1000.0 - RESERVE_S)

    store = S3Store(boto3.client("s3"), bucket, prefix)
    previous = snap.read_index(store)
    sources = registry.load()
    doc = run(store, sources, now=now, only=event.get("only"), force=event.get("force"), runner="lambda",
              slack_s=SLACK_S, force_due=publish.force_due(previous, now or snap.utcnow(), SLACK_S),
              finish=lambda *a: publish.finish_and_queue(*a, deadline=deadline), deadline=deadline)

    # The manifest is written (last, by run); only now is the edge told. One path, never the snapshot files:
    # their s-maxage is five minutes (harvest/snapshot.py), so the edge catches up by itself.
    path = os.environ.get("HARVEST_INVALIDATE") or f"/{prefix.strip('/')}/index.json"
    out = summarise(doc, sources, now)
    out["invalidation"] = invalidate(os.environ.get("HARVEST_DISTRIBUTION"), path)
    # Forge #97: once a day, a short report to the ops topic (harvest/report.py). Never on a one-source run.
    topic = os.environ.get("HARVEST_REPORT_TOPIC")
    when = now or snap.utcnow()
    if topic and not event.get("only") and report.due(when, int(os.environ.get("HARVEST_REPORT_HOUR", report.REPORT_HOUR))):
        out["report"] = send_report(boto3.client("sns"), topic, out, doc, sources, when)
    print(json.dumps(out, sort_keys=True), flush=True)
    return out


def send_report(sns, topic: str, out: dict, doc: dict, sources, now, fetcher=None) -> str | None:
    """Publish the daily report. Returns the message id, or None: a report that cannot go out is said, not raised."""
    try:
        probed = report.probe_all(now, fetcher or (lambda u: fetch.get(u, timeout=15, retries=0)))
        subject, text = report.daily(out, doc, sources, now, probed)
        return sns.publish(TopicArn=topic, Subject=subject, Message=text)["MessageId"]
    except Exception as e:  # noqa: BLE001 - see the docstring
        print(f"the daily report did not go out: {type(e).__name__}: {e}", flush=True)
        return None
