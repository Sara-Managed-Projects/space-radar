"""NASA Exoplanet Archive TAP, `pscomppars` as CSV: one header line, one confirmed planet per line.

Fields are quoted when they carry a comma or a space (`"Radial Velocity"`), so the count uses the
csv module rather than splitting on commas. A body that is not CSV with the columns the browser
parser reads is refused; a body with zero planets is refused by the never-worse guard, because the
confirmed-planet table has grown every week since 2011 and an empty answer is a changed query.

THE RELEASE DATE (forge #564, "new planets this month"). Our copy carries one more column than the row's query asks for,
`disc_releasedate`: the day the Archive first released the numbers from the planet's DISCOVERY PAPER, YYYY-MM-DD. It is
the Archive's own date, read from its other table, `ps` (one row per published parameter set), whose `releasedate` is
"Date that the given planet parameter set was publicly released by the NASA Exoplanet Archive" (docs/API_PS_columns.html,
read 2026-12-03). `pscomppars` has no release date of any kind (TAP_SCHEMA, 2026-12-03: its one dated column is
`disc_pubdate`, the discovery paper's month), so `fetch` below asks twice and joins:

    select pl_name, min(releasedate) as disc_releasedate from ps where pl_refname = disc_refname group by pl_name

WHY THAT DATE AND NOT ANOTHER (measured 2026-12-03 against our copy of 2026-10-28, which 54 of today's planets were not in):
  - `disc_pubdate` is a month, and the paper's: the 29 planets the Archive released in the 30 days to 3 Dec had papers dated
    July to December 2026, so "published this month" would have listed 4 of them.
  - the earliest `releasedate` of ANY set misses most new TESS planets: an older survey's set (a candidate list released in
    2022 to 2025) is joined to the planet when it is confirmed, so TOI-7176 b, confirmed in November 2026, dates from 2025.
  - the default set's `releasedate` moves whenever the Archive picks a newer paper as the default: 31 of the 57 planets it
    put in the last 30 days were old ones (pi Men c, HD 219134 b) with a new default.
  - the discovery set's release listed 29, all from 2026 discovery papers; 26 were not in the October copy. The other 3
    (TOI-4499 b, TOI-5493 b, TOI-5968 b) were, and the Archive re-released their discovery sets on 3 Dec: a re-release
    moves the date, so the page says "released", the Archive's word, and never "discovered" or "confirmed".
  48 planets have no set from their discovery paper (the Archive holds only later numbers): they carry no date, never a
  guessed one.

TAP refuses a sub-select in FROM ("Table '(select' is not available") and timed out (504) on the same join written as a
correlated sub-query, so the join is done here. The join re-writes the CSV with the csv module's minimal quoting, which
makes the saved copy 16 kB SMALLER as JSON than the verbatim answer even with the date (941 637 B against 958 183 B; 294 kB
against 287 kB gzipped, 2026-12-03). When the second question fails, or answers for fewer than half the planets, the
planets are saved verbatim WITHOUT the column and the manifest row says why (`partial`): the explorer then says it has no
dates, never "no new planets".
"""

from __future__ import annotations

import csv
import io
import re
from datetime import date

from .. import fetch as _fetch

_REQUIRED = ("pl_name", "hostname", "ra", "dec", "sy_dist")
DATE_COLUMN = "disc_releasedate"
DATES_QUERY = (
    "select pl_name,min(releasedate) as disc_releasedate from ps "
    "where pl_refname=disc_refname group by pl_name"
)
_DAY = re.compile(r"^\d{4}-\d{2}-\d{2}$")


def _rows(body):
    if not isinstance(body, str):
        raise ValueError("the Exoplanet Archive answers CSV text")
    text = body.lstrip("﻿")
    # A TAP error comes back as a VOTable (XML) with HTTP 200; that is not a table of planets.
    if text.lstrip().startswith("<"):
        raise ValueError("TAP answered XML, not CSV: the query was refused")
    reader = csv.reader(io.StringIO(text))
    rows = [r for r in reader if r and any(c.strip() for c in r)]
    if not rows:
        raise ValueError("empty CSV")
    return rows


def validate(body) -> None:
    rows = _rows(body)
    header = [h.strip() for h in rows[0]]
    missing = [c for c in _REQUIRED if c not in header]
    if missing:
        raise ValueError(f"pscomppars header lacks {', '.join(missing)}")


def count(body) -> int:
    validate(body)
    return len(_rows(body)) - 1


# --- the release date -------------------------------------------------------------------------------------------------


def dates_url(planets_url: str) -> str:
    """The second question, to the same TAP service as the row's own url."""
    return _fetch.with_params(planets_url.split("?")[0], {"query": DATES_QUERY, "format": "csv"})


def release_dates(body) -> dict[str, str]:
    """The `ps` answer -> {planet name: 'YYYY-MM-DD'}. Raises ValueError on a body that is not that answer; a row whose
    date is not a real day is left out (no date rather than a wrong one)."""
    rows = _rows(body)
    header = [h.strip() for h in rows[0]]
    if "pl_name" not in header or DATE_COLUMN not in header:
        raise ValueError(f"the ps answer lacks pl_name or {DATE_COLUMN}")
    i_name, i_date = header.index("pl_name"), header.index(DATE_COLUMN)
    out: dict[str, str] = {}
    for r in rows[1:]:
        if len(r) <= max(i_name, i_date):
            continue
        name, day = r[i_name].strip(), r[i_date].strip()[:10]
        if not name or not _DAY.match(day):
            continue
        try:
            date.fromisoformat(day)
        except ValueError:
            continue
        out[name] = day
    return out


def join_dates(planets_body: str, dates: dict[str, str]) -> tuple[str, int]:
    """The planets' CSV with `disc_releasedate` as its last column (blank where the Archive has no discovery set), and how
    many planets got a date. Re-written with minimal quoting, one planet per line, `\\n` line ends."""
    rows = _rows(planets_body)
    header = [h.strip() for h in rows[0]]
    if DATE_COLUMN in header:
        raise ValueError(f"the planets already carry {DATE_COLUMN}")
    i_name = header.index("pl_name")
    out = io.StringIO()
    w = csv.writer(out, lineterminator="\n")
    w.writerow(header + [DATE_COLUMN])
    dated = 0
    for r in rows[1:]:
        day = dates.get(r[i_name].strip(), "") if len(r) > i_name else ""
        dated += bool(day)
        w.writerow(r + [day])
    return out.getvalue(), dated


def fetch(source, prev, *, now, fetcher) -> dict:
    """The planets (the row's url, conditional as any row), then their release dates, joined. Returns run.py Fetched's
    fields. A 304 or an error on the planets is returned as the answer; a failure of the dates is a `partial` copy."""
    cond = {"etag": None, "since": None}
    if prev is not None and prev.holds_snapshot() and prev.status in ("ok", "not-modified"):
        cond = {"etag": prev.etag, "since": prev.fetched_at}
    r = fetcher(source.url, **cond)
    total = len(r.body)
    head = {"content_type": r.content_type, "etag": r.etag}
    if r.status == 304:
        return {**head, "status": 304, "text": "", "bytes": total, "not_modified": True, "body": None}
    if r.status != 200:
        return {**head, "status": r.status, "text": r.text, "bytes": total, "not_modified": False, "body": None}
    text = r.text
    try:
        planets = count(text)
    except ValueError:
        # Not a table of planets: run.py's own validate refuses it with the reason. No second question.
        return {**head, "status": 200, "text": text, "bytes": total, "not_modified": False, "body": text}
    why = None
    try:
        d = fetcher(dates_url(source.url))
        total += len(d.body)
        if d.status != 200:
            raise ValueError(f"HTTP {d.status}")
        joined, dated = join_dates(text, release_dates(d.text))
        if dated * 2 < planets:
            raise ValueError(f"dates for {dated} of {planets} planets")
        text = joined
    except (ValueError, _fetch.FetchError) as e:
        why = f"release dates not read ({e}); the planets are saved without them"
    return {**head, "status": 200, "text": text, "bytes": total, "not_modified": False, "body": text, "partial": why}
