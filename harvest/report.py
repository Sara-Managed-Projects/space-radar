"""The harvester's daily line to the ops topic (forge #97). Pure but for the probes' fetcher.

Once a day (the run whose hour is REPORT_HOUR UTC, set by the stack as HARVEST_REPORT_HOUR) the Lambda publishes
a short text to the ops topic (HARVEST_REPORT_TOPIC, the harvester stack's space-radar-ops-alarms): how many
enabled sources are fresh, which are stale and since when, which errored or were refused this run, and whether the
three outside services the map's browser reads directly still answer (they never pass through the harvester, so
nothing else would notice them go: NASA Trek's Moon tiles, CDS's HiPS skies on alasky, NASA GIBS).
The alarms (StaleAlarm, RefusedAlarm, ErrorsAlarm) say when something breaks; this says every morning that
nothing has, or what has been broken for days.
"""

from __future__ import annotations

from datetime import datetime, timedelta

from . import registry
from . import snapshot as snap

REPORT_HOUR = 7

# One small object each, read the way the browser reads it. The GIBS tile is yesterday's (today's may not exist yet).
def probes(now: datetime) -> list[tuple[str, str]]:
    day = (now - timedelta(days=1)).strftime("%Y-%m-%d")
    return [
        ("NASA Trek (Moon tiles)", "https://trek.nasa.gov/tiles/Moon/EQ/LRO_WAC_Mosaic_Global_303ppd_v02/1.0.0/default/default028mm/0/0/0.jpg"),
        ("CDS alasky (other-light skies)", "https://alasky.cds.unistra.fr/AllWISE/RGB-W4-W2-W1/properties"),
        ("NASA GIBS (Earth imagery)", f"https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/MODIS_Terra_CorrectedReflectance_TrueColor/default/{day}/250m/0/0/0.jpg"),
    ]


def probe_all(now: datetime, fetcher) -> list[tuple[str, str]]:
    out = []
    for name, url in probes(now):
        try:
            r = fetcher(url)
            out.append((name, "ok" if 200 <= r.status < 300 else f"HTTP {r.status}"))
        except Exception as e:  # noqa: BLE001 - a probe that cannot connect is a line, never a crash
            out.append((name, f"unreachable ({type(e).__name__})"))
    return out


def _age(now: datetime, iso: str | None) -> str:
    if not iso:
        return "no copy"
    h = int((now - snap.parse_iso(iso)).total_seconds() // 3600)
    return f"{h} h" if h < 48 else f"{h // 24} days"


def due(now: datetime, hour: int = REPORT_HOUR) -> bool:
    return now.hour == hour


def daily(summary: dict, doc: dict, sources, now: datetime, probed: list[tuple[str, str]]) -> tuple[str, str]:
    """(subject, text). `summary` is lambda_handler.summarise's line for this run."""
    enabled = [s for s in sources if s.enabled]
    stale = summary.get("stale") or {}
    errors = summary.get("errors") or {}
    bad_probes = [(n, st) for n, st in probed if st != "ok"]
    fresh = len(enabled) - len(stale)
    ok = not stale and not errors and not bad_probes
    subject = (f"Space Radar harvester {now:%d %b}: all {len(enabled)} sources fresh" if ok else
               f"Space Radar harvester {now:%d %b}: {len(stale)} stale, {len(errors)} with errors, {len(bad_probes)} outside service(s) down")
    lines = [f"Run at {summary.get('generated_at')}: {fresh} of {len(enabled)} enabled sources fresh "
             f"(within their freshness_max), {len(sources) - len(enabled)} switched off."]
    if stale:
        lines.append("")
        lines.append("Stale (last good copy, its age, the row's limit):")
        by_id = {s.id: s for s in sources}
        for sid, at in sorted(stale.items()):
            lim = by_id[sid].freshness_max if sid in by_id else "?"
            lines.append(f"  - {sid}: {at}, {_age(now, at)} old (limit {lim})")
    if errors:
        lines.append("")
        lines.append("Errored or refused this run (the previous copy stays published):")
        for sid, why in sorted(errors.items()):
            lines.append(f"  - {sid}: {str(why)[:160]}")
    lines.append("")
    lines.append("Outside services the map's browser reads directly:")
    for n, st in probed:
        lines.append(f"  - {n}: {st}")
    lines.append("")
    lines.append("Live index: https://www.spaceradar.ai/data/v1/index.json . Alarms: StaleAlarm, RefusedAlarm, ErrorsAlarm "
                 "(infra/harvester in the internal repo).")
    return subject[:100], "\n".join(lines)
