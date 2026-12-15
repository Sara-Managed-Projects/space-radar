"""One run: every source that is due, fetched, counted, guarded, written, and reported.

The loop knows no source names. What varies per row is data on the row:

    auth: secret:NAME   -> skipped, with the reason, unless the environment has NAME
    enabled: false      -> skipped, "disabled in registry"
    list: {...}         -> one request per id, the body maps id -> response text (Horizons);
                           an id row's `center:` replaces the list's CENTER for that id alone
    query: "..."        -> the text is sent as `query=` with a SPARQL Accept header (Wikidata)
    parser: name        -> harvest/parsers/<name>.py: count(), validate(), not_modified(), pack(),
                           and fetch() for the one source that is not one GET (sdo_aia)

Every outcome is one of six statuses and lands in the manifest; nothing raises out of a source.
A source that fails keeps its previous stamps and snapshot, so the browser keeps drawing the last
good copy with an honest age. Degrade, never dark; recover unattended on the next due run.
"""

from __future__ import annotations

import json
from urllib.parse import quote
import re
import os
import time
from dataclasses import dataclass
from datetime import datetime, timedelta, timezone

from . import fetch as _fetch
from . import parsers as _parsers
from . import snapshot as snap
from .registry import Source, parse_duration

SPARQL_ACCEPT = "application/sparql-results+json"
LIST_DEFAULT_PAUSE_S = 0.5
LIST_DEFAULT_WINDOW = {"before": "1d", "after": "30d"}


@dataclass
class Outcome:
    """What one source did this run. `entry` is its new manifest entry."""

    source: Source
    entry: snap.Entry
    wrote: bool = False


def run(
    store: snap.Store,
    sources: list[Source],
    *,
    now: datetime | None = None,
    only: str | None = None,
    dry_run: bool = False,
    runner: str = "local",
    env=None,
    fetcher=None,
    sleep=time.sleep,
    log=print,
    slack_s: int = 0,
    force_due: set[str] | None = None,
    force=None,
    finish=None,
    deadline: float | None = None,
) -> dict:
    """Run every source; write the snapshots that pass and then the index. Returns the index doc.

    `fetcher` is `fetch.get`'s signature, injectable so tests never touch the network.
    `now` overrides the clock for due/valid_until arithmetic (`--now`); the run's own duration is
    still measured on the wall clock.

    `slack_s`: a source is due when it will be within this many seconds. An hourly schedule fires a few
    seconds either side of the hour, and a one-hour source whose copy is 59 min 58 s old would otherwise
    wait for the next run and be two hours old. The Lambda passes 300.
    `force_due`: source ids fetched this run whatever their cadence (publish.force_due says which).
    `force`: source ids a PERSON asked for now (the Lambda event's `"force": [...]`, the CLI's `--force`): each is fetched
    whatever its due time, and its copy is stamped with the real clock at its fetch -- `fetched_at` and `valid_until` are
    when it was really read, even under `now` (a rehearsal clock moves the others, never a forced row). An id that is no
    row is refused (ForceError) before anything is fetched; with `only`, force can name only that row.
    `finish(store, manifest, previous, sources, now, log)`: runs after the last source and BEFORE the index
    is written (publish.finish: the keep-last-good rule, the cuts and the column twins).
    `deadline`: a time.monotonic() value. A source not yet started when it has passed is not started: its
    row says the run ran out of time (and, holding a good copy, is published as that copy), it is the first
    in line next run, and the index is still written. Without this a slow upstream could use the whole
    timeout and leave NO index, and every copy would age together.
    """
    env = os.environ if env is None else env
    fetcher = fetcher or _fetch.get
    wall_start = time.monotonic()
    started = now or snap.utcnow()
    now = started

    previous = snap.read_index(store)
    manifest = snap.Manifest()

    forced = check_force(force, sources, only)
    force_due = set(force_due or set()) | forced
    # The most overdue source goes first, so that when the deadline cuts a run short it is the freshest
    # copies that wait, never the same stale ones twice. The manifest keeps the registry's order.
    def overdue_first(s: Source):
        v = previous.snapshots.get(s.id, snap.Entry()).valid_until
        return (v or "")
    manifest.snapshots = {s.id: None for s in sources}
    for source in sorted(sources, key=overdue_first):
        prev = previous.snapshots.get(source.id, snap.Entry())
        if only and source.id != only:
            entry = _carry(prev, status=prev.status if prev.status in ("ok", "not-modified") else "skipped",
                           error=prev.last_error if prev.status in ("ok", "not-modified") else "not selected by --only")
            manifest.snapshots[source.id] = entry
            continue
        if deadline is not None and time.monotonic() >= deadline and source.enabled and not dry_run \
                and (prev.due(now + timedelta(seconds=slack_s)) or source.id in force_due):
            manifest.snapshots[source.id] = _carry(prev, status="error",
                                                   error="the run ran out of time before this source; it goes first next run")
            log(_line(source, manifest.snapshots[source.id]))
            continue
        # A forced row is stamped with the wall clock read at its own fetch, never the run's (possibly rehearsed) clock.
        when = snap.utcnow() if source.id in forced else now
        outcome = run_source(store, source, prev, now=when, dry_run=dry_run, env=env, fetcher=fetcher, sleep=sleep,
                             slack_s=slack_s, force=source.id in force_due)
        manifest.snapshots[source.id] = outcome.entry
        log(_line(source, outcome.entry))

    if finish is not None and not dry_run:
        finish(store, manifest, previous, sources, now, log)

    duration_ms = int((time.monotonic() - wall_start) * 1000)
    generated_at = now if _overridden(now) else snap.utcnow()
    doc = manifest.to_json(generated_at=generated_at, started_at=started, duration_ms=duration_ms, runner=runner)
    if not dry_run:
        snap.write_index(store, manifest, generated_at=generated_at, started_at=started,
                         duration_ms=duration_ms, runner=runner)
    return doc


class ForceError(ValueError):
    """A `force` that names no row, or a row `only` does not run: refused before anything is fetched."""


def check_force(force, sources: list[Source], only: str | None = None) -> set[str]:
    """The ids of a `force` request, checked: a list of row ids (a single id as a string is taken as one). Pure."""
    if force is None or force == []:
        return set()
    if isinstance(force, str):
        force = [force]
    if not isinstance(force, (list, tuple, set)) or not all(isinstance(x, str) and x for x in force):
        raise ForceError(f"force must be a list of source ids, got {force!r}")
    known = {s.id for s in sources}
    unknown = sorted(set(force) - known)
    if unknown:
        raise ForceError(f"force: no such source {', '.join(repr(u) for u in unknown)}. Sources: {', '.join(sorted(known))}")
    if only:
        other = sorted(set(force) - {only})
        if other:
            raise ForceError(f"force names {', '.join(other)}, but only {only!r} runs: force applies to the `only` row")
    return set(force)


def _overridden(now: datetime) -> bool:
    # A `--now` far from the wall clock is a test or a rehearsal; stamp generated_at with it too so
    # the manifest is internally consistent. Within a minute of real time, use the real time.
    return abs((snap.utcnow() - now).total_seconds()) > 60


def run_source(store, source: Source, prev: snap.Entry, *, now: datetime, dry_run: bool, env,
               fetcher, sleep, slack_s: int = 0, force: bool = False) -> Outcome:
    started = time.monotonic()

    def done(entry: snap.Entry, wrote: bool = False) -> Outcome:
        entry.duration_ms = int((time.monotonic() - started) * 1000)
        return Outcome(source, entry, wrote)

    if not source.enabled:
        return done(_carry(prev, status="skipped", error="disabled in registry (enabled: false)"))
    if source.extra.get("harvest") is False:  # read by our account service, never by a runner (registry/sources.yaml)
        return done(_carry(prev, status="skipped", error="read server-side by the account service (harvest: false)"))
    secret = source.secret
    if secret and not env.get(secret):
        return done(_carry(prev, status="skipped", error=f"secret {secret} is not set; the source is skipped, not failed"))
    if not force and not prev.due(now + timedelta(seconds=slack_s)):
        return done(_carry(prev, status="not-due", error=None))
    if dry_run:
        return done(_carry(prev, status="skipped", error="dry run: due, would fetch"))
    if secret:
        # Space-Track is the one such row and it needs a login POST, which this GET-only transport
        # does not do. Saying so beats a confident 401.
        return done(_carry(prev, status="error", error=f"secret {secret} is set but an authenticated fetch is not implemented for `auth: {source.auth}`"))

    try:
        parser = _parsers.load(source.parser)
    except _parsers.ParserMissing as e:
        return done(_carry(prev, status="error", error=str(e)))

    try:
        # A parser that fetches for itself (sdo_aia, a folder listing and then a picture, internal spec 0076 W1-d;
        # nasa_exoplanet_archive, the planets and then their release dates, forge #564) answers with Fetched's own fields,
        # its content type among them when it has one; the rest of the run is the same.
        if callable(getattr(parser, "fetch", None)):
            fetched = Fetched(**{"content_type": "application/json", **parser.fetch(source, prev, now=now, fetcher=fetcher)})
        elif source.list:
            fetched = _fetch_list(source, now=now, fetcher=fetcher, sleep=sleep, parser=parser)
        elif source.query:
            fetched = _fetch_query(source, prev, fetcher=fetcher)
        else:
            fetched = _fetch_one(source, prev, fetcher=fetcher, now=now)
    except _fetch.FetchError as e:
        return done(_carry(prev, status="error", error=str(e)))

    # "Nothing new" comes three ways: a 304; or, from CelesTrak, the sentence "GP data has not
    # updated since your last successful download" -- as a 403 or as a 200. The parser knows the
    # sentence; it is asked BEFORE the status is judged, because that 403 is an answer, not a fault.
    if fetched.not_modified or (fetched.body is None and _parsers_says_not_modified(parser, fetched.text)):
        return _not_modified(store, source, prev, now=now, done=done)

    if fetched.status >= 400 or fetched.status < 200:
        return done(_carry(prev, status="error", error=f"upstream answered HTTP {fetched.status}{_excerpt(fetched.text)}"))

    body = fetched.body
    if body is None:
        body, err = _decode(fetched.text, fetched.content_type)
        if err:
            return done(_carry(prev, status="error", error=err))

    try:
        if callable(getattr(parser, "validate", None)):
            parser.validate(body)
        items = int(parser.count(body))
    except Exception as e:  # a parser that raises is a refusal with a reason, never a crash
        return done(_carry(prev, status="error", error=f"parser {source.parser}: {type(e).__name__}: {e}"))

    # A body its parser vouches for as complete (every part answered: parser.complete(body)) is the truth even when it
    # is empty or much smaller than the last copy: zero open storms is a quiet day, not a fault. Everything else keeps
    # the never-worse guard.
    complete = getattr(parser, "complete", None)
    if callable(complete) and complete(body):
        ok, reason = True, None
    else:
        ok, reason = snap.accept(items, prev.items if prev.holds_snapshot() else None)
    if not ok:
        return done(_carry(prev, status="refused", error=reason))

    # A body can be well-formed, full, and years old (Open Notify, 2024 to 2026: "success", twelve
    # names, every hour). Where the body carries dates and the row says how old the newest may be,
    # a frozen answer is refused like any other bad one: the copy held keeps its own stamps and
    # ages honestly, instead of a dead list being stamped fresh every run.
    frozen = frozen_reason(parser, body, source, now)
    if frozen:
        return done(_carry(prev, status="refused", error=frozen))

    # Two parsers pack (harvest/parsers/sea_grid.py and gcat_launch.py say why: megabytes the page never reads). It is
    # asked after the count and the guard, so what was counted is what the upstream sent.
    if callable(getattr(parser, "pack", None)):
        try:
            body = parser.pack(body)
        except Exception as e:
            return done(_carry(prev, status="error", error=f"parser {source.parser}: {type(e).__name__}: {e}"))

    until = snap.valid_until(now, source.refresh_seconds)
    doc = snap.snapshot_doc(source_id=source.id, fetched_at=now, until=until, upstream_url=source.url,
                            content_type=fetched.content_type, items=items, body=body)
    snap.write_snapshot(store, doc, now=now)
    entry = snap.Entry(
        fetched_at=snap.iso(now),
        valid_until=snap.iso(until),
        items=items,
        bytes=fetched.bytes,
        status="ok",
        last_error=fetched.partial or None,
        etag=fetched.etag,
        # A SPAN SHORTER THAN ASKED STAYS ON THE ROW for as long as that copy is the one published (review 2026-11-16).
        # `last_error` is this run's: the next run that is not due clears it, and on 2026-11-16 the index said nothing
        # about a Mars Reconnaissance Orbiter path that ended two weeks before every other craft's. `note` is carried
        # with the copy (_carry), which is how internal #87 (JWST's and Juno's paths ran out) would have been seen coming.
        note=fetched.shortened or None,
    )
    return done(entry, wrote=True)


def frozen_reason(parser, body, source: Source, now: datetime) -> str | None:
    """Why this body is too old to publish, in words, or None. Pure.

    Only for a row with `content_max_age` whose parser has `newest(body)`. A body with no readable
    date is not refused here (the parser's validate() decides what a body must carry).
    """
    limit = source.content_max_age_seconds
    fn = getattr(parser, "newest", None)
    if not limit or not callable(fn):
        return None
    try:
        stamp = fn(body)
        newest = snap.parse_iso(stamp) if stamp else None
    except Exception:  # a date we cannot read is not evidence of age
        return None
    if newest is None or now - newest <= timedelta(seconds=limit):
        return None
    return (f"the newest date in the body is {snap.iso(newest)}, more than {source.content_max_age} "
            f"before this fetch: the upstream answers but its content has stopped changing; "
            f"the previous snapshot stays")


# --- the three ways to fetch ---------------------------------------------------------------------


@dataclass
class Fetched:
    status: int
    text: str
    content_type: str
    bytes: int
    etag: str | None
    not_modified: bool = False
    body: object = None          # already-built body (list fetches); None means "decode text"
    partial: str | None = None   # a list fetch where some ids failed: which, in words
    shortened: str | None = None  # a list fetch where an id's window was cut to what the upstream holds: which, in words


def _conditional(prev: snap.Entry) -> dict:
    if prev.holds_snapshot() and prev.status in ("ok", "not-modified"):
        return {"etag": prev.etag, "since": prev.fetched_at}
    return {"etag": None, "since": None}


def expand_url(url: str, now: datetime) -> str:
    """`{hour3}` in a row's url is the model's three-hourly forecast hour at or before `now`, as ERDDAP
    writes it (`2026-10-09T15:00:00Z`): the wind's request names one hour (internal #552)."""
    if "{hour3}" not in url:
        return url
    hour = now.astimezone(timezone.utc).replace(minute=0, second=0, microsecond=0)
    hour = hour.replace(hour=hour.hour - hour.hour % 3)
    return url.replace("{hour3}", hour.strftime("%Y-%m-%dT%H:%M:%SZ"))


def _fetch_one(source: Source, prev: snap.Entry, *, fetcher, now: datetime | None = None) -> Fetched:
    r = fetcher(expand_url(source.url, now or datetime.now(timezone.utc)), **_conditional(prev))
    return Fetched(status=r.status, text=r.text, content_type=r.content_type, bytes=len(r.body),
                   etag=r.etag, not_modified=(r.status == 304))


def _fetch_query(source: Source, prev: snap.Entry, *, fetcher) -> Fetched:
    url = _fetch.with_params(source.url, {"query": source.query.strip()})
    r = fetcher(url, headers={"Accept": SPARQL_ACCEPT}, **_conditional(prev))
    return Fetched(status=r.status, text=r.text, content_type=r.content_type, bytes=len(r.body),
                   etag=r.etag, not_modified=(r.status == 304))


# Horizons refuses a whole request when the window runs past the end of a spacecraft's trajectory
# file, with a line like:
#   No ephemeris for target "Mars Reconnaissance Orbiter (spacecraft)" after A.D. 2026-SEP-28 07:32:00.0000 TDB
# MEASURED 2026-09-08: MRO's predicted file ended 2026-Sep-28 and the row asked for 30 days ahead,
# so the request returned a header and no $$SOE block, and one of eight heroes silently had no
# position. The honest response is to ask again for the window Horizons actually has, once, and
# to say on the manifest that this id's window was shortened -- not to drop the object.
_NO_EPHEM = re.compile(
    r'No ephemeris for target .*? (?P<side>after|before) A\.D\. (?P<date>\d{4}-[A-Z]{3}-\d{2} \d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?)',
    re.IGNORECASE,
)
_MONTHS = {m: i for i, m in enumerate(
    ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"], 1)}


def horizons_limit(text: str) -> tuple[str, str] | None:
    """('after'|'before', 'YYYY-MM-DD HH:MM') when Horizons says its data stops there, else None.

    The returned time is one minute INSIDE the limit, so re-asking with it as the new stop (or
    start) is accepted. Pure, so the test can hand it the real refusal text.
    """
    m = _NO_EPHEM.search(text or "")
    if not m:
        return None
    d = m.group("date").upper()
    y, mon, rest = d[0:4], d[5:8], d[9:]
    day = rest[0:2]
    hh, mm = rest[3:5], rest[6:8]
    if mon not in _MONTHS:
        return None
    limit = datetime(int(y), _MONTHS[mon], int(day), int(hh), int(mm))
    side = m.group("side").lower()
    inside = limit - timedelta(minutes=1) if side == "after" else limit + timedelta(minutes=1)
    return side, inside.strftime("%Y-%m-%d %H:%M")


def _horizons_text(r) -> str:
    """Horizons wraps the same text block in {signature, result} when asked for JSON."""
    text = r.text
    if "json" in r.content_type:
        try:
            doc = json.loads(text)
            text = doc.get("result", text) if isinstance(doc, dict) else text
        except ValueError:
            pass
    return text


def _fetch_list(source: Source, *, now: datetime, fetcher, sleep, parser=None) -> Fetched:
    """One request per id; sequential, with a pause. Never conditional: the body is ours."""
    spec = source.list
    params_t = spec.get("params") or {}
    window = spec.get("window") or LIST_DEFAULT_WINDOW
    pause = float(spec.get("pause_s", LIST_DEFAULT_PAUSE_S))
    def span(w: dict) -> tuple[str, str]:
        return ((now - timedelta(seconds=parse_duration(str(w.get("before", "1d"))))).strftime("%Y-%m-%d"),
                (now + timedelta(seconds=parse_duration(str(w.get("after", "30d"))))).strftime("%Y-%m-%d"))
    start, stop = span(window)

    body: dict[str, str] = {}
    failures: list[str] = []
    clamps: list[str] = []
    total = 0
    # A parser with merge(parts, ids) (EONET, one request per category: forge #97 follow-up, 2 Dec 2026) gets every
    # answer decoded and makes ONE body of them. All or nothing: one failed id fails the fetch, so a category that did
    # not answer can never look like a category with nothing in it, and the previous copy stays.
    merge = getattr(parser, "merge", None) if parser is not None else None
    parts: dict[str, object] = {}
    for i, row in enumerate(spec["ids"]):
        sid = str(row["id"] if isinstance(row, dict) else row)
        # A row may carry its own `window:` (before/after) and `step:` (Horizons' STEP_SIZE, quoted): a craft that
        # bends in hours takes a finer step, a craft round a world a narrower window (the list says why).
        r_start, r_stop = (span(row["window"]) if isinstance(row, dict) and row.get("window") else (start, stop))
        params = {k: str(v).format(id=sid, start=r_start, stop=r_stop) for k, v in params_t.items()}
        if isinstance(row, dict) and row.get("step"):
            params["STEP_SIZE"] = str(row["step"])
        # A craft round another world is drawn from that world, so it is asked for relative to it
        # (harvest/lists/horizons-ids.yaml says why, with the measurements). The key is CENTER
        # because that is the one parameter such a row changes; the rest stay the list's.
        if isinstance(row, dict) and row.get("center"):
            params["CENTER"] = str(row["center"])
        # A list may name its own `url:` (EONET: the row's url is the browser's fallback address, the list asks
        # /api/v3/categories/{id}); `{id}` may sit in its path. Horizons keeps the row's url and the id in the query.
        url = _fetch.with_params(str(spec.get("url") or source.url).replace("{id}", quote(sid, safe="")), params)
        if i:
            sleep(pause)
        try:
            r = fetcher(url)
        except _fetch.FetchError as e:
            failures.append(f"{sid}: {e}")
            continue
        total += len(r.body)
        if r.status != 200:
            failures.append(f"{sid}: HTTP {r.status}")
            continue
        if merge:
            try:
                parts[sid] = json.loads(r.text)
            except ValueError:
                failures.append(f"{sid}: not JSON")
            continue
        text = _horizons_text(r)
        limit = horizons_limit(text)
        if limit:
            # Once. A second refusal means the window is wrong in a way a clamp cannot fix.
            side, when = limit
            clamped = dict(params)
            clamped["STOP_TIME" if side == "after" else "START_TIME"] = f"'{when}'"
            sleep(pause)
            try:
                r2 = fetcher(_fetch.with_params(source.url, clamped))
                total += len(r2.body)
                if r2.status == 200:
                    text = _horizons_text(r2)
                    clamps.append(f"{sid}: window {side} {when}")
            except _fetch.FetchError as e:
                failures.append(f"{sid}: {e}")
                continue
        body[sid] = text
    if merge:
        if failures:
            raise _fetch.FetchError(f"{len(failures)} of {len(spec['ids'])} ids failed, nothing merged: " + "; ".join(failures))
        ids = [str(row["id"] if isinstance(row, dict) else row) for row in spec["ids"]]
        return Fetched(status=200, text="", content_type="application/json", bytes=total, etag=None,
                       body=merge(parts, ids), partial=None)
    if not body and failures:
        raise _fetch.FetchError("every id failed: " + "; ".join(failures))
    notes = []
    if failures:
        notes.append(f"{len(failures)} of {len(spec['ids'])} ids failed: " + "; ".join(failures))
    if clamps:
        notes.append("window shortened to what Horizons holds for " + "; ".join(clamps))
    partial = "; ".join(notes) if notes else None
    shortened = ("window shortened to what Horizons holds for " + "; ".join(clamps)) if clamps else None
    return Fetched(status=200, text="", content_type="application/json", bytes=total, etag=None,
                   body=body, partial=partial, shortened=shortened)


# --- outcomes ------------------------------------------------------------------------------------


def _not_modified(store, source: Source, prev: snap.Entry, *, now: datetime, done) -> Outcome:
    """Confirmed current: extend valid_until on the manifest AND on the snapshot file."""
    if not prev.holds_snapshot():
        # We were told nothing changed since a download we do not hold (CelesTrak keys this on the
        # client address, and a 304 needs an ETag we could only have sent from a lost manifest).
        # Forget the stamps so the next run asks for a full copy.
        e = _carry(prev, status="error", error="upstream says not modified, but no previous snapshot is held; will fetch fresh next run")
        e.etag = None
        e.fetched_at = None
        e.valid_until = None
        return done(e)
    until = snap.valid_until(now, source.refresh_seconds)
    doc = snap.read_snapshot(store, source.id)
    if doc is not None:
        doc["valid_until"] = snap.iso(until)
        snap.write_snapshot(store, doc, now=now)
    entry = _carry(prev, status="not-modified", error=None)
    entry.valid_until = snap.iso(until)
    return done(entry, wrote=doc is not None)


def _carry(prev: snap.Entry, *, status: str, error: str | None) -> snap.Entry:
    """This run's status on top of the last good stamps: nothing the browser relies on is lost."""
    return snap.Entry(
        fetched_at=prev.fetched_at,
        valid_until=prev.valid_until,
        items=prev.items,
        bytes=prev.bytes,
        status=status,
        last_error=error,
        etag=prev.etag,
        note=prev.note,     # the file is still the cut it was (harvest/publish.py)
    )


def _parsers_says_not_modified(parser, text: str) -> bool:
    fn = getattr(parser, "not_modified", None)
    return callable(fn) and bool(fn(text))


def _decode(text: str, content_type: str) -> tuple[object, str | None]:
    """Parsed JSON if the upstream sent JSON, else the text. Never guesses past a broken body."""
    says_json = "json" in content_type.lower()
    head = text.lstrip()[:1]
    if says_json or head in ("{", "["):
        try:
            return json.loads(text), None
        except ValueError as e:
            if says_json:
                return None, f"upstream said {content_type} but the body is not JSON: {e}"
    return text, None


def _excerpt(text: str, n: int = 120) -> str:
    t = " ".join((text or "").split())
    return f": {t[:n]}" if t else ""


def _line(source: Source, e: snap.Entry) -> str:
    err = f"  -- {e.last_error}" if e.last_error else ""
    return f"{source.id:32s} {e.status:13s} items={e.items:<7d} bytes={e.bytes:<9d} {e.duration_ms:6d} ms{err}"
