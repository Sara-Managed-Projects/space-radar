"""JPL Horizons, one request per id in the row's list; the body maps id -> the response text.

Horizons' `format=json` returns the same text block as `format=text`, wrapped in
`{signature, result}`; the ephemeris sits between `$$SOE` and `$$EOE` either way. An id counts
when its text holds at least one sample row. An id whose text holds none (an unknown id, a
window Horizons has no data for) does not count, and the run records which.
"""

from __future__ import annotations

import re

SOE = "$$SOE"
EOE = "$$EOE"


def rows(text: str) -> int:
    if not isinstance(text, str):
        return 0
    a = text.find(SOE)
    b = text.find(EOE, a + len(SOE)) if a >= 0 else -1
    if a < 0 or b < 0:
        return 0
    return sum(1 for line in text[a + len(SOE):b].splitlines() if line.strip())


def validate(body) -> None:
    if not isinstance(body, dict):
        raise ValueError("a Horizons snapshot maps id -> response text")
    for k, v in body.items():
        if not isinstance(k, str) or not isinstance(v, str):
            raise ValueError("a Horizons snapshot maps id -> response text")


def count(body) -> int:
    validate(body)
    return sum(1 for text in body.values() if rows(text) > 0)


def missing(body) -> list[str]:
    """The ids that came back without a single sample row."""
    validate(body)
    return [k for k, text in body.items() if rows(text) == 0]


# THE PACK (perf review, 11 Dec 2026). The map's first visit fetched this snapshot at 957 KB compressed (3.9 MB of
# text), more than half of a phone's first load: each reply carried Horizons' prose header (about a third of it) and every
# row a calendar date beside the Julian one and 16 significant digits. The page reads exactly three things from a reply
# (site/js/data/parsers.js): the "Center body name" line (horizonsCentre), the column-name line, which says UT or TDB
# (horizonsTimeScale), and columns 0 and 2-7 of the rows between $$SOE and $$EOE (horizonsSamples). pack() keeps those,
# a few header lines a person reading the file wants, and rounds the states to 1 m and 1 mm/s: far below the 9 km the
# Hermite curve between two samples is measured at (parsers.js) and below any pixel the map draws. Same format, so the
# page and site/js/moments/trajectory.js read it unchanged; a reply with no $$SOE block (Horizons said no) is kept whole.
KEEP_HEADER = re.compile(r"^\s*(Target body name|Center body name|Center-site name|Reference frame|Coordinate systm|Output units|Output type|Start time|Stop\s+time|Step-size)\b")
COLUMNS = re.compile(r"^\s*JD[A-Za-z]*\s*,\s*Calendar Date")
PACKED = "Packed by harvest/parsers/horizons.py: header trimmed, calendar column dropped, states to 1 m and 1 mm/s."


def _row(line: str) -> str:
    c = [f.strip() for f in line.split(",")]
    if len(c) < 8:
        return line
    try:
        jd = float(c[0])
        v = [float(x) for x in c[2:8]]
    except ValueError:
        return line
    jd_text = c[0].rstrip("0").rstrip(".") if "." in c[0] else c[0]
    if float(jd_text) != jd:
        jd_text = c[0]
    pos = ",".join(f"{x:.3f}" for x in v[:3])
    vel = ",".join(f"{x:.6f}" for x in v[3:])
    return f"{jd_text},,{pos},{vel},"


def pack_text(text: str) -> str:
    """One reply, packed. Idempotent: a packed reply packs to itself."""
    if not isinstance(text, str):
        return text
    a = text.find(SOE)
    b = text.find(EOE, a + len(SOE)) if a >= 0 else -1
    if a < 0 or b < 0:
        return text
    head = [line.rstrip() for line in text[:a].splitlines() if KEEP_HEADER.match(line) and line.strip() != PACKED]
    cols = [line.rstrip() for line in text[:a].splitlines() if COLUMNS.match(line)]
    rows = [_row(line) for line in text[a + len(SOE):b].splitlines() if line.strip()]
    return "\n".join([PACKED, *head, *cols[-1:], SOE, *rows, EOE]) + "\n"


def pack(body) -> dict:
    validate(body)
    return {k: pack_text(v) for k, v in body.items()}
