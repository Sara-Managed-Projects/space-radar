"""NASA EONET v3 events: `{title, description, link, events: [{id, title, categories, geometry, ...}]}`.

Both questions the page asks (registry/sources.yaml eonet-fires, eonet-volcanoes-ice) get this shape. The
harvester passes the body through whole; the page (site/js/data/eonet.js parseEonet) picks the kinds it draws.
An empty `events` list is a real answer on a quiet day, but the never-worse guard compares counts, so a run
that returns far fewer events than the last good copy is refused rather than saved over it.

ONE REQUEST PER CATEGORY (2 Dec 2026). From 28 Nov EONET's /api/v3/events answered HTTP 500 to every query (v3 and
v2.1, open and closed, JSON and GeoJSON) while /api/v3/categories/<one id> kept answering with the same event shape.
So the rows ask /categories/{id} once per category through the harvester's list fetch (harvest/lists/eonet-*.yaml),
and merge() makes the one body the page always read, with `categories_answered` listing every category that
answered. That list makes the body COMPLETE (complete()): every category was asked and answered, so an empty or
much smaller copy is the truth (no open storm today) and is published, dated. A category that does not answer fails
the whole fetch (harvest/run.py _fetch_list), so the previous copy stays and nothing is half-merged.
"""

from __future__ import annotations


def validate(body) -> None:
    if not isinstance(body, dict) or not isinstance(body.get("events"), list):
        raise ValueError("an EONET answer is {events: [...]}")
    for e in body["events"][:5]:
        if not isinstance(e, dict) or "id" not in e or not isinstance(e.get("geometry"), list):
            raise ValueError("an EONET event carries an id and a geometry list")


def count(body) -> int:
    validate(body)
    return len(body["events"])


def merge(parts: dict, ids: list[str]) -> dict:
    """One body from {category id: its /categories answer}, in the list's order; an event in two categories once."""
    events, seen = [], set()
    for cid in ids:
        doc = parts.get(cid)
        if not isinstance(doc, dict) or not isinstance(doc.get("events"), list):
            raise ValueError(f"EONET category {cid}: no events list")
        for e in doc["events"]:
            key = e.get("id") if isinstance(e, dict) else None
            if key in seen:
                continue
            seen.add(key)
            events.append(e)
    return {"title": "EONET Events", "description": "Open natural events, one request per category: " + ", ".join(ids),
            "link": "https://eonet.gsfc.nasa.gov/api/v3/categories", "categories_answered": list(ids), "events": events}


def complete(body) -> bool:
    """True for a merged body every category of which answered (merge() only makes such bodies)."""
    return isinstance(body, dict) and isinstance(body.get("categories_answered"), list) and bool(body["categories_answered"])
