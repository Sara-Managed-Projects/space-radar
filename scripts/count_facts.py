#!/usr/bin/env python3
"""The numbers the README and the press kit quote, counted from the repository (never typed).

    python3 scripts/count_facts.py            # print them
    python3 scripts/count_facts.py --json     # as JSON
    python3 scripts/count_facts.py --headline-json   # the headline facts as JSON (id, label, value, sentence, definition, source, as_of)
    python3 scripts/count_facts.py --table    # the headline facts: value, definition, source file (Markdown)
    python3 scripts/count_facts.py --write    # rewrite docs/HEADLINE_FACTS.md from them
    python3 scripts/count_facts.py --check    # exit 1 if docs/HEADLINE_FACTS.md is stale

A number in a document is copied from here on the day it is written, and
tests/test_readme_facts.py fails when the README says a number this script does not. Each count
names where it comes from, so a reader can recount it by hand.

THE HEADLINE FACTS (`headline()`). One list of the numbers every page may say about the product (README, the home page's
description, the press kit, About, llms.txt, the assets page), each as a DEFINED sentence: what is counted, what is left out,
and the file it is counted from. A page quotes `headline()` and never types the number; the sentences, the value and the
definition live here and nowhere else. docs/HEADLINE_FACTS.md is the same list as a table, written by --write and held
current by --check (CI). Two kinds of number:

    counted    from files of this repository (a registry, site/models/, site/data/): the same on every checkout
    dated      from a catalogue that changes daily (CelesTrak): registry/seo-facts.yaml, written by the internal repo's
               pages/scripts/seo_counts.py with its day, and quoted with that day ("14 602 on 12 December 2026")
"""
from __future__ import annotations

import csv
import datetime as dt
import functools
import io
import json
import re
import struct
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent


@functools.lru_cache(maxsize=None)
def _yaml(name: str) -> dict:
    """A registry file, read once per run (the big ones take seconds to parse)."""
    return yaml.safe_load((ROOT / "registry" / name).read_text(encoding="utf-8")) or {}


def source_counts() -> dict:
    """HOW MANY SOURCES: the one place the number is made (the review of 2026-10-12 read "24 public
    sources" on About and Press and "28" on Sources, two builds of one count that also took in the
    rows that are switched off).

    Two numbers with two names, from registry/sources.yaml:

        sources   the distinct `publisher:` values among the ENABLED rows: who a visitor would
                  recognise (CelesTrak, NASA JPL, NOAA SWPC and so on)
        feeds     the enabled rows themselves: each address that is read

    A row with `enabled: false` is counted in neither. It is in `off`, and /sources/ lists it as not
    in use, so that the reason it was switched off stays readable.

    Every page that states a number reads this: /about/ and /sources/ (scripts/seo_pages.py), the
    press kit (scripts/build_press.py) and `facts()` below. tests/test_source_counts.py fails when
    a template or a sentence carries a number of its own. The app's status line ("N read this
    visit") is NOT this number and does not claim to be: it is how many answered this visit.
    """
    rows = _yaml("sources.yaml")["sources"]
    enabled = [r for r in rows if r.get("enabled", True) is not False]
    by_publisher: dict[str, int] = {}
    for r in enabled:
        by_publisher[r["publisher"]] = by_publisher.get(r["publisher"], 0) + 1
    return {
        "sources": len(by_publisher),
        "feeds": len(enabled),
        "off": len(rows) - len(enabled),
        "publishers": by_publisher,          # name -> its feeds, in the registry's order
    }


def facts() -> dict[str, int]:
    tours = _yaml("tours.yaml")["tours"]
    systems = _yaml("systems.yaml")["systems"]
    generated = _yaml("systems-generated.yaml")
    generated = generated.get("systems", generated)
    with (ROOT / "site" / "data" / "stars3d.bin").open("rb") as f:
        magic, _version, count, _unplaced = struct.unpack("<4sIII", f.read(16))
    assert magic == b"SR3D", "stars3d.bin has a header this script does not know"
    worlds = _yaml("worlds.yaml")["worlds"]
    moons = [w for w in worlds if w.get("parent") and w["parent"] != "sun"]
    sites = _yaml("sites.yaml")["sites"]
    layers = [r for r in _yaml("layers.yaml")["layers"] if r.get("enabled", True) is not False]
    return {
        "trips": len(tours),                                        # registry/tours.yaml
        "stops": sum(len(t["stops"]) for t in tours),               # the stops of those trips
        "star_systems": len(systems) + len(generated),              # registry/systems.yaml + systems-generated.yaml
        "stars": count,                                             # site/data/stars3d.bin header
        "moons": len(moons),                                        # registry/worlds.yaml
        "moons_with_maps": sum(1 for m in moons if (m.get("look") or {}).get("textures")),
        "nebula_pictures": len(_yaml("nebulae.yaml")["pictures"]),  # registry/nebulae.yaml
        "moon_sites": sum(1 for x in sites if x["world"] == "moon" and x["class"] == "surface"),   # registry/sites.yaml
        "mars_sites": sum(1 for x in sites if x["world"] == "mars" and x["class"] == "surface"),
        "layers": len(layers),                                      # registry/layers.yaml
        "sources": source_counts()["sources"],                      # registry/sources.yaml: publishers of the enabled rows
        "feeds": source_counts()["feeds"],                          # registry/sources.yaml: the enabled rows
        "real_models": len(_yaml("models.yaml")["real_models"]),    # registry/models.yaml
        "test_files": len(list((ROOT / "tests").glob("test_*"))),   # tests/test_*
    }


# --------------------------------------------------------------------------------------------------------------------
# The models, counted once (registry/models.yaml `real_models`; every row is one site/models/*.glb).
# --------------------------------------------------------------------------------------------------------------------
OWN_KINDS = ("built-from-dimensions", "derived-from-images")   # scripts/asset_pack.py OWN_MODEL_KINDS: /assets/ and models.spaceradar.ai list these


def model_counts() -> dict[str, int]:
    """The 3D models, by who made the file.

        total         every `real_models` row (each has exactly one .glb in site/models/, which `files` counts)
        built         `kind` built-from-dimensions or derived-from-images: made by Space Radar from published dimensions and
                      photographs (derived: generated from a public-domain picture, then repaired and completed in code).
                      The ones /assets/ lists to download and models.spaceradar.ai gives a page each
        illustrative  `kind: illustrative`: our own shapes for a KIND of object (a comet nucleus, a spinning top), not any one
                      craft; not listed for download
        agency        the rest, no `kind`: an agency's own file (NASA 3D Resources, NASA and JAXA and USGS pages, the Planetary
                      Data System's shape models), re-encoded and recoloured by this project but not rebuilt
    `procedural` is the `models:` list of the same file: shapes drawn in code with no file, the fallback and the classes.
    """
    doc = _yaml("models.yaml")
    rows = doc["real_models"]
    kinds = [r.get("kind") for r in rows]
    return {
        "total": len(rows),
        "files": len(list((ROOT / "site" / "models").glob("*.glb"))),
        "built": sum(1 for k in kinds if k in OWN_KINDS),
        "illustrative": sum(1 for k in kinds if k == "illustrative"),
        "agency": sum(1 for k in kinds if k is None),
        "procedural": len(doc["models"]),
    }


def lab_counts() -> dict:
    """site/lab/<slug>/index.html: `simulators` are the pages a visitor can open; `_template` is the contributor's starter."""
    pages = sorted(p.parent.name for p in (ROOT / "site" / "lab").glob("*/index.html"))
    return {"simulators": sum(1 for n in pages if not n.startswith("_")), "folders": len(pages),
            "starters": [n for n in pages if n.startswith("_")]}


def moon_counts() -> dict:
    """worlds.yaml rows whose parent is a planet (the Moon and 20 more: 3D worlds, one with no map); site/data/moons.json rows
    (JPL's smaller moons, drawn as moving points on their orbits)."""
    n = facts()
    small_rows = json.loads((ROOT / "site" / "data" / "moons.json").read_text(encoding="utf-8"))["rows"]
    worlds = _yaml("worlds.yaml")["worlds"]
    big = [w for w in worlds if w.get("parent") and w["parent"] != "sun"]
    both = {w["id"] for w in big} & {r[0] for r in small_rows}
    if both:
        raise SystemExit(f"count_facts: moons in both worlds.yaml and moons.json would be counted twice: {sorted(both)}")
    return {"worlds": n["moons"], "with_maps": n["moons_with_maps"], "smaller": len(small_rows), "all": n["moons"] + len(small_rows),
            "no_map": [w["id"] for w in big if not (w.get("look") or {}).get("textures")]}


def star_counts() -> dict[str, int]:
    """HYG: the stars3d.bin header; AT-HYG: site/data/stars3d-athyg/set.json `count` (the stars HYG does not already draw)."""
    n = facts()
    athyg = json.loads((ROOT / "site" / "data" / "stars3d-athyg" / "set.json").read_text(encoding="utf-8"))["count"]
    fainter = json.loads((ROOT / "site" / "data" / "startiles" / "index.json").read_text(encoding="utf-8"))["stars"]
    return {"hyg": n["stars"], "athyg": athyg, "in_3d": n["stars"] + athyg, "ground_fainter": fainter}


def exoplanet_count() -> int:
    """Planets in site/data/exoplanets.csv: the rows under its `# comment` line and its header."""
    text = (ROOT / "site" / "data" / "exoplanets.csv").read_text(encoding="utf-8")
    body = "".join(ln for ln in text.splitlines(keepends=True) if not ln.startswith("#"))
    return sum(1 for _ in csv.DictReader(io.StringIO(body)))


def exoplanet_day() -> str:
    """The day the archive's table was read, from the CSV's own comment line ('as of 2026-10-28')."""
    first = (ROOT / "site" / "data" / "exoplanets.csv").read_text(encoding="utf-8").splitlines()[0]
    m = re.search(r"as of (\d{4}-\d{2}-\d{2})", first)
    if not m:
        raise SystemExit("count_facts: site/data/exoplanets.csv has no 'as of <day>' comment line")
    return m.group(1)


def trajectory_counts() -> dict[str, int]:
    """registry/ephemerides.yaml `craft`: whole paths asked of JPL Horizons. One row is the asteroid Apophis; the rest are craft."""
    rows = _yaml("ephemerides.yaml")["craft"]
    return {"paths": len(rows), "spacecraft": sum(1 for r in rows if not str(r["id"]).startswith("asteroid-"))}


def language_count() -> int:
    """site/js/copy/lang.js LANGUAGES rows with `offered: true`."""
    text = (ROOT / "site" / "js" / "copy" / "lang.js").read_text(encoding="utf-8")
    block = text[text.index("export const LANGUAGES"):]
    block = block[:block.index("\n};")]
    return len(re.findall(r"^\s*'?[A-Za-z0-9_-]+'?: \{ locale:[^\n]*offered: true", block, re.M))


def landing_counts() -> dict[str, int]:
    """registry/sites.yaml rows of class `surface` (a place where a craft came down), by world."""
    rows = [x for x in _yaml("sites.yaml")["sites"] if x["class"] == "surface"]
    by = {w: sum(1 for x in rows if x["world"] == w) for w in ("moon", "mars", "titan")}
    return {"all": len(rows), **by}


def close_call_counts() -> dict[str, int]:
    """The close-calls view: harvest/parsers/celestrak_socrates.py KEEP (the highest-probability real crossings kept from the
    week's SOCRATES Plus list) and site/js/ui/opsreentry.js CLOSE_SHOWN (the rows the view lists)."""
    parser = (ROOT / "harvest" / "parsers" / "celestrak_socrates.py").read_text(encoding="utf-8")
    view = (ROOT / "site" / "js" / "ui" / "opsreentry.js").read_text(encoding="utf-8")
    return {"kept": int(re.search(r"^KEEP(?:: int)? = (\d+)", parser, re.M).group(1)),
            "shown": int(re.search(r"^const CLOSE_SHOWN = (\d+)", view, re.M).group(1))}


def dated() -> dict:
    """The numbers of catalogues that change daily, with their day: registry/seo-facts.yaml, written by the internal
    repository's pages/scripts/seo_counts.py (never typed). `satellites` is CelesTrak's `active` group; `debris` is what the
    debris layer draws from CelesTrak's SATCAT (site/js/data/satcat.js fieldRecords): debris plus spent rocket bodies."""
    doc = _yaml("seo-facts.yaml")
    sat, deb = doc["satellite_counts"], doc["debris_counts"]
    return {
        "satellites": {"n": sat["active_objects"], "as_of": sat["as_of"]},
        "debris": {"drawn": deb["drawn"], "debris": deb["debris"], "rocket_bodies": deb["rocket_bodies"],
                   "in_orbit": deb["in_orbit"], "as_of": deb["as_of"]},
    }


def about(n: int, step: int = 1000) -> str:
    """'about 17 000' for 16 925: rounded to the nearest `step`, grouped the README's way."""
    return spaced(int(n / step + 0.5) * step)


def millions(n: int) -> str:
    """'2.4 million' for 2 411 200: one decimal."""
    return f"{n / 1e6:.1f} million"


def day(d) -> str:
    """12 December 2026 (no leading zero), from a date or an ISO string."""
    d = d if isinstance(d, dt.date) else dt.date.fromisoformat(str(d))
    return f"{d.day} {d.strftime('%B %Y')}"


def headline() -> list[dict]:
    """THE HEADLINE FACTS, in the order a page should give them. One dict each:

        id          a stable key (a page picks facts by it)
        label       the short name
        value       the figure as a page writes it ('357', '14 602', 'about 17 000')
        sentence    the fact as one defined sentence, ready to quote
        definition  what is counted and what is not, and how
        source      the file(s) it is counted from
        as_of       the day, for a number of a daily catalogue; None for one counted from this repository
    """
    sp = spaced
    f, m, lab, mo, st = facts(), model_counts(), lab_counts(), moon_counts(), star_counts()
    tr, la, cc, dd = trajectory_counts(), landing_counts(), close_call_counts(), dated()
    ex, nl = exoplanet_count(), language_count()
    deb, sat = dd["debris"], dd["satellites"]
    DEB_DAY, SAT_DAY = day(deb["as_of"]), day(sat["as_of"])
    nomap = ", ".join(x.capitalize() for x in mo["no_map"])
    rows = [
        dict(id="models", label="3D models", value=sp(m["total"]),
             sentence=(f"{sp(m['total'])} spacecraft and shape models on the map: {sp(m['built'])} built by Space Radar from published "
                       f"dimensions and pictures, {m['illustrative']} more of our own shapes for a kind of object, and {m['agency']} "
                       f"agency files (NASA's 3D Resources and other pages, the Planetary Data System's shape models)."),
             definition=(f"Rows of registry/models.yaml `real_models`; each is one .glb in site/models/ ({sp(m['files'])} files). "
                         f"`built` = kind built-from-dimensions or derived-from-images ({sp(m['built'])}: the ones /assets/ lists to download "
                         f"and models.spaceradar.ai shows). `illustrative` = kind illustrative ({m['illustrative']}). `agency` = rows with no kind "
                         f"({m['agency']}). The {m['procedural']} shapes of the `models:` list, drawn in code with no file, are not counted."),
             source="registry/models.yaml; site/models/*.glb; scripts/asset_pack.py OWN_MODEL_KINDS", as_of=None),
        dict(id="models_built", label="Models we built", value=sp(m["built"]),
             sentence=f"{sp(m['built'])} spacecraft and shape models built by Space Radar from published dimensions and pictures, free to download, each with its licence.",
             definition="`real_models` rows of kind built-from-dimensions or derived-from-images: the /assets/ page and models.spaceradar.ai.",
             source="registry/models.yaml; scripts/asset_pack.py", as_of=None),
        dict(id="trajectories", label="Full trajectories", value=str(tr["paths"]),
             sentence=(f"{tr['paths']} full trajectories from JPL Horizons ({tr['spacecraft']} spacecraft and the asteroid Apophis), "
                       "with flybys that move the clock."),
             definition="Rows of registry/ephemerides.yaml `craft`: a whole path asked of JPL Horizons, packed to site/data/eph/. Not the craft that are only drawn at today's place.",
             source="registry/ephemerides.yaml; site/data/eph/manifest.json", as_of=None),
        dict(id="satellites", label="Satellites", value="about " + about(sat["n"]),
             sentence=f"About {about(sat['n'])} active satellites at their real positions ({sp(sat['n'])} in CelesTrak's active group on {SAT_DAY}).",
             definition="The objects in CelesTrak's `active` group, placed by SGP4 in the visitor's browser; the figure is the harvester's count on its day, rounded to the nearest thousand.",
             source="registry/seo-facts.yaml satellite_counts (celestrak-active)", as_of=str(sat["as_of"])),
        dict(id="debris", label="Tracked debris", value=sp(deb["drawn"]),
             sentence=(f"Every tracked piece of debris and spent rocket body: {sp(deb['drawn'])} objects ({sp(deb['debris'])} pieces of debris and "
                       f"{sp(deb['rocket_bodies'])} rocket bodies in Earth orbit on {DEB_DAY}, from CelesTrak's SATCAT)."),
             definition=(f"What the `debris-field` layer draws: every SATCAT row in Earth orbit (not decayed) whose type is debris or rocket body. "
                         f"The whole catalogue in orbit that day was {sp(deb['in_orbit'])} objects, working and dead payloads included. The count and the heights are "
                         "measured; for the pieces CelesTrak publishes an element set for, the place is SGP4's, for the rest it is illustrative."),
             source="registry/seo-facts.yaml debris_counts (celestrak-satcat); site/js/data/satcat.js", as_of=str(deb["as_of"])),
        dict(id="close_calls", label="Close calls", value=str(cc["shown"]),
             sentence=(f"Close calls from CelesTrak's SOCRATES Plus: the view lists the {cc['shown']} most probable of the week's predicted passes "
                       "within 5 km, with CelesTrak's own range, speed and probability (Space Radar computes none)."),
             definition=(f"harvest/parsers/celestrak_socrates.py keeps the first {cc['kept']} real crossings of CelesTrak's list sorted by its maximum probability "
                         f"(docked and formation pairs dropped); the Ops sheet shows {cc['shown']} at a time, filtered by debris or rocket stage. The list "
                         "is CelesTrak's weekly screening of the active satellites against the whole catalogue; its total is not counted here."),
             source="harvest/parsers/celestrak_socrates.py; site/js/ui/opsreentry.js; registry/sources.yaml celestrak-socrates", as_of=None),
        dict(id="stars", label="Stars in 3D", value=sp(st["hyg"]),
             sentence=(f"{sp(st['hyg'])} stars from HYG, plus {sp(st['athyg'])} more in 3D from AT-HYG v4.0, whose distances are mostly "
                       f"Gaia DR3's: {sp(st['in_3d'])} stars in all."),
             definition=(f"HYG: the {sp(st['hyg'])} stars with a measured distance in site/data/stars3d.bin. AT-HYG v4.0 (David Nash, from Tycho-2, Hipparcos and Gaia DR3; "
                         f"CC BY-SA 4.0): the {sp(st['athyg'])} stars of site/data/stars3d-athyg/ that HYG does not already draw, fetched round the camera. "
                         f"The ground-sky view adds {sp(st['ground_fainter'])} fainter stars to magnitude 10.5 (site/data/startiles/)."),
             source="site/data/stars3d.bin; site/data/stars3d-athyg/set.json; site/data/startiles/index.json; CREDITS.md 3c-5", as_of=None),
        dict(id="exoplanets", label="Exoplanets", value=sp(ex),
             sentence=f"{sp(ex)} confirmed exoplanets placed in 3D at their stars (NASA Exoplanet Archive, table of {day(exoplanet_day())}).",
             definition="Rows of site/data/exoplanets.csv (the file's comment line and header not counted): the confirmed planets of the archive's pscomppars table that have a sky position and a distance. The archive's other confirmed planets have neither, and the table grows weekly (the exoplanet explorer's own file, read on another day, holds a different count).",
             source="site/data/exoplanets.csv; CREDITS.md 4.7", as_of=None),
        dict(id="moons", label="Moons", value=sp(mo["all"]),
             sentence=(f"{sp(mo['all'])} moons: {mo['worlds']} as worlds you can fly to ({mo['with_maps']} with a real surface map) and {mo['smaller']} smaller moons "
                       "on their JPL orbits."),
             definition=(f"{mo['worlds']} = rows of registry/worlds.yaml whose parent is a planet (the Moon and {mo['worlds'] - 1} more); {mo['with_maps']} have a surface texture "
                         f"(without one: {nomap}). {mo['smaller']} = rows of site/data/moons.json (JPL SSD and Horizons), drawn as points, none of them in worlds.yaml."),
             source="registry/worlds.yaml; site/data/moons.json", as_of=None),
        dict(id="trips", label="Trips", value=str(f["trips"]),
             sentence=f"{f['trips']} narrated trips ({f['stops']} stops), read aloud, that fly the camera for you.",
             definition="Rows of registry/tours.yaml and the stops of those trips.", source="registry/tours.yaml", as_of=None),
        dict(id="landing_sites", label="Landing sites", value=str(la["all"]),
             sentence=f"{la['all']} places where craft came down, to stand at: {la['moon']} on the Moon, {la['mars']} on Mars and Huygens on Titan.",
             definition="Rows of registry/sites.yaml of class `surface`, by world. Places that are not a craft (a canyon, a pad, a dish) are class `feature`, `pad` or `dish` and are not counted.",
             source="registry/sites.yaml", as_of=None),
        dict(id="lab", label="Lab simulators", value=str(lab["simulators"]),
             sentence=f"{lab['simulators']} small interactive simulators in the Lab, each teaching one idea about space.",
             definition=(f"site/lab/*/index.html, not counting `_template`, the contributor's starter ({lab['folders']} folders in all, which is the number a file listing shows)."),
             source="site/lab/; scripts/gen_lab_index.py", as_of=None),
        dict(id="languages", label="Languages", value=str(nl),
             sentence=f"{nl} languages: English, and {nl - 1} translated from it, each translation marked as one on the page.",
             definition="site/js/copy/lang.js LANGUAGES rows with `offered: true`.", source="site/js/copy/lang.js", as_of=None),
        dict(id="offline", label="Offline copy", value="a zip",
             sentence="A copy that runs with no internet: the release zip holds the whole site and a saved copy of the data; Python 3 serves the folder.",
             definition="The `space-radar-<version>.zip` on the GitHub Releases page, opened as docs/RUN_LOCALLY.md says; the saved data is as old as the day the zip was made.",
             source="docs/RUN_LOCALLY.md; the teachers page", as_of=None),
        dict(id="ground_sky", label="Ground-sky view", value="a view",
             sentence=(f"A sky-from-the-ground view for any place and time: {sp(st['hyg'])} HYG stars and {sp(st['ground_fainter'])} fainter ones, with a model of the air, "
                       "twilight and the Moon's light."),
             definition="The ground view (`#ground`): HYG's stars plus AT-HYG's fainter stars to magnitude 10.5, drawn through a model of the air (site/js/sky/skyair.js). Nothing of Gaia's billion fainter stars is drawn.",
             source="site/data/skystars-1.bin; site/data/skystars-2.bin; site/data/startiles/; site/js/sky/skyair.js; CREDITS.md 3j", as_of=None),
        dict(id="sources", label="Public sources", value=str(f["sources"]),
             sentence=f"{f['feeds']} feeds read from {f['sources']} public sources, each with its licence and the day its terms were read.",
             definition="registry/sources.yaml: publishers of the enabled rows; feeds are the enabled rows.", source="registry/sources.yaml", as_of=None),
    ]
    return rows


def headline_table() -> str:
    """docs/HEADLINE_FACTS.md: the headline list as a table. The rows of daily catalogues (as_of set) change whenever
    registry/seo-facts.yaml is refreshed, so `stable_lines` leaves them out of the comparison --check and the test make."""
    out = [
        "# Headline facts",
        "",
        "<!-- Written by `python3 scripts/count_facts.py --write`; `--check` (CI) fails when it is stale. Do not edit by hand. -->",
        "",
        "The numbers every page may say about Space Radar, each as one defined sentence. A page quotes these (`scripts/count_facts.py headline()`) and never types",
        "the number. Rows with a day in the Value column are daily-catalogue numbers: they come from `registry/seo-facts.yaml`, change when the weekly data",
        "job rewrites it, and are left out of the staleness check; every other row is counted from the files named and is checked.",
        "",
        "| Fact | Value | As a sentence | What is counted | Source file |",
        "|---|---|---|---|---|",
    ]
    for r in headline():
        cells = [r["label"], r["value"] + (f" ({day(r['as_of'])})" if r["as_of"] else ""), r["sentence"], r["definition"], r["source"]]
        out.append("| " + " | ".join(c.replace("|", "\\|") for c in cells) + " |")
    return "\n".join(out) + "\n"


TABLE = ROOT / "docs" / "HEADLINE_FACTS.md"


def stable_lines(text: str) -> list[str]:
    """The lines of a written table that --check compares: all but the rows of daily catalogues."""
    dated_labels = tuple(f"| {r['label']} |" for r in headline() if r["as_of"])
    return [ln for ln in text.splitlines() if not ln.startswith(dated_labels)]


def table_is_current() -> bool:
    return TABLE.is_file() and stable_lines(TABLE.read_text(encoding="utf-8")) == stable_lines(headline_table())


def spaced(n: int) -> str:
    """12 345 the way the README writes it (a plain space groups thousands)."""
    return f"{n:,}".replace(",", " ")


if __name__ == "__main__":
    from _cli import usage_if_asked

    usage_if_asked(__doc__)
    args = sys.argv[1:]
    if "--table" in args:
        print(headline_table(), end="")
    elif "--write" in args:
        TABLE.write_text(headline_table(), encoding="utf-8")
        print(f"wrote {TABLE.relative_to(ROOT)} ({len(headline())} facts)")
    elif "--check" in args:
        if not table_is_current():
            print(f"{TABLE.relative_to(ROOT)} is stale: run python3 scripts/count_facts.py --write")
            sys.exit(1)
        print(f"{TABLE.relative_to(ROOT)} is current ({len(headline())} facts)")
    elif "--headline-json" in args:
        print(json.dumps(headline(), indent=1, default=str))
    elif "--json" in args:
        print(json.dumps(facts(), indent=1))
    else:
        for k, v in facts().items():
            print(f"{k:16} {spaced(v)}")
