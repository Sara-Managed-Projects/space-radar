"""python3 -m harvest --dest DIR [--only ID] [--force ID ...] [--dry-run] [--now ISO]

The whole job, locally, with no AWS: the same code the Lambda runs, writing to a directory
instead of the bucket. A contributor proves a parser change here; CI packages the zip.
"""

from __future__ import annotations

import argparse
import json
import sys

from . import publish
from . import registry
from . import snapshot as snap
from .run import ForceError, check_force, run


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(prog="python3 -m harvest", description=__doc__.strip().splitlines()[0])
    ap.add_argument("--dest", required=True, help="directory that stands in for the bucket prefix")
    ap.add_argument("--only", metavar="ID", help="run one source; the others keep their manifest entries")
    ap.add_argument("--force", metavar="ID", action="append",
                    help="fetch this source now whatever its due time, stamped with the real clock (repeatable; the "
                         "Lambda's event {\"force\": [...]})")
    ap.add_argument("--dry-run", action="store_true", help="decide what is due; fetch nothing, write nothing")
    ap.add_argument("--now", metavar="ISO", help="pretend it is this UTC time (tests and rehearsals)")
    ap.add_argument("--slack", metavar="SECONDS", type=int, default=0,
                    help="a source is due when it will be within this many seconds (the Lambda uses 300)")
    ap.add_argument("--finish-only", action="store_true",
                    help="fetch nothing: apply the publish rules (keep last good, cuts, derived files, column twins) "
                         "to the files already in --dest, for example after merging a GitHub runner's harvest into it")
    ap.add_argument("--with-slow-jobs", action="store_true",
                    help="after the sources, run the daily slow-job queue (tile sets: harvest/slowjobs.py), which asks the "
                         "network for what it builds. The Lambda always does; here it is asked for, so a run in which "
                         "nothing is due still touches no network")
    ap.add_argument("--slow-only", nargs="?", const="", metavar="ID",
                    help="fetch no source: run the slow-job queue (tile sets) in --dest, every job or the one named, "
                         "whether due or not")
    ap.add_argument("--sources", metavar="JSON", help=argparse.SUPPRESS)  # an alternative mirror, for tests
    args = ap.parse_args(argv)

    try:
        sources = registry.load(args.sources)
    except registry.RegistryError as e:
        print(f"registry: {e}", file=sys.stderr)
        return 2
    if args.only and args.only not in {s.id for s in sources}:
        print(f"--only {args.only!r}: no such source. Sources: {', '.join(s.id for s in sources)}", file=sys.stderr)
        return 2
    now = None
    if args.now:
        try:
            now = snap.parse_iso(args.now)
        except ValueError:
            print(f"--now {args.now!r} is not an ISO-8601 time", file=sys.stderr)
            return 2

    store = snap.DirStore(args.dest)
    if args.slow_only is not None:
        from . import slowjobs
        done = slowjobs.run_due(store, now or snap.utcnow(), only=args.slow_only or None, log=lambda line: print(line, flush=True))
        print(json.dumps(done, sort_keys=True))
        return 0 if all(v in ("built", "not due") for v in done.values()) else 1
    if args.finish_only:
        doc = publish.finish_only(store, sources, now=now, log=lambda line: print(line, flush=True))
        print(f"\n{len(doc['snapshots'])} sources published from what is in {args.dest}/index.json")
        return 0
    # One line per source, flushed as it lands: a run redirected to a file (or CloudWatch) should
    # show a source the moment it is done, not fifteen of them when the last one times out.
    try:
        check_force(args.force, sources, args.only)
    except ForceError as e:
        print(str(e), file=sys.stderr)
        return 2
    doc = run(store, sources, now=now, only=args.only, force=args.force, dry_run=args.dry_run, runner="local",
              log=lambda line: print(line, flush=True), slack_s=args.slack,
              force_due=publish.force_due(snap.read_index(store), now or snap.utcnow(), args.slack),
              finish=publish.finish_and_queue if args.with_slow_jobs else publish.finish)

    statuses = {}
    for e in doc["snapshots"].values():
        statuses[e["status"]] = statuses.get(e["status"], 0) + 1
    summary = ", ".join(f"{k} {v}" for k, v in sorted(statuses.items()))
    where = "(dry run: nothing written)" if args.dry_run else f"-> {args.dest}/index.json"
    print(f"\n{len(doc['snapshots'])} sources in {doc['run']['duration_ms']} ms: {summary} {where}")
    if args.dry_run:
        print(json.dumps(doc, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
