#!/usr/bin/env python3
"""The README's numbers are counted, not remembered (growth task: README above the fold).

    python3 tests/test_readme_facts.py

scripts/count_facts.py counts trips, stops, star systems, stars, moons, sky photographs and the
landing sites from the registries. This holds the README's sentences to those counts: a thirty-first
trip, or a fortieth-first star system, fails here until the README says so. Each rule is shown to
fail on a README that is one off.
"""
import datetime as dt
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import count_facts  # noqa: E402

WORDS = {20: "Twenty", 21: "Twenty-one", 24: "Twenty-four", 26: "Twenty-six", 12: "twelve"}  # 0077 W3-c: 21, the Yutu row; 24, the three impact sites


def claims(readme: str, n: dict) -> list[str]:
    """Every sentence of the README that quotes a count, checked against `n` (count_facts.facts() plus the headline counts)."""
    sp = count_facts.spaced
    wanted = {
        "trips and stops": rf"{n['trips']} narrated trips \({n['stops']} stops\)",
        "stars": rf"\b{sp(n['stars'])} stars",
        "star systems": rf"\b{n['star_systems']} star systems to fly into",
        "trips in the table": rf"{n['trips']} trips and {n['stops']} stops",
        "moons": rf"every planet and {n['moons']} moons \({n['moons_with_maps']} of them with a real map\)",
        "photographs": rf"photographs of {n['nebula_pictures']} nebulae",
        "models, in the list": rf"{sp(n['models'])} spacecraft and shape models \({sp(n['models_built'])} of them built by us\)",
        "models, in the card": rf"{sp(n['models'])} spacecraft and shape models: {n['models_built']} built by us from published dimensions and photographs, "
                               rf"{n['models_illustrative']} more shapes of ours for a kind of object, and {n['models_agency']} files from NASA",
        "smaller moons": rf"{n['moons']} moons \({n['moons_with_maps']} of them with a real map\) and {n['moons_smaller']} smaller ones",
        "smaller moons, in the card": rf"{sp(n['moons_smaller'])} smaller moons on their JPL orbits",
        "trajectories": rf"{n['trajectories']} full trajectories from JPL Horizons \({n['trajectory_craft']} spacecraft and the asteroid Apophis\)",
        "AT-HYG stars": rf"AT-HYG's {sp(n['athyg'])} more",
        "exoplanets": rf"{sp(n['exoplanets'])} exoplanets at their stars",
        "fainter stars of the ground view": rf"{sp(n['ground_fainter'])} fainter ones",
        "Lab": rf"{n['lab']} tiny simulators",
        "languages": rf"\*\*{n['languages']} languages\.\*\*",
        "moon and mars sites": rf"{WORDS.get(n['moon_sites'], n['moon_sites'])} places on the Moon and {WORDS.get(n['mars_sites'], n['mars_sites'])} on Mars",
    }
    flat = re.sub(r"\s+", " ", readme)
    return [k for k, rx in wanted.items() if not re.search(rx, flat)]


def headline_numbers() -> dict:
    """The README's counts: facts() and the headline counts, under one set of names."""
    n = count_facts.facts()
    m, st, tr = count_facts.model_counts(), count_facts.star_counts(), count_facts.trajectory_counts()
    return dict(n, models=m["total"], models_built=m["built"], models_illustrative=m["illustrative"], models_agency=m["agency"],
                moons_smaller=count_facts.moon_counts()["smaller"], trajectories=tr["paths"], trajectory_craft=tr["spacecraft"],
                athyg=st["athyg"], ground_fainter=st["ground_fainter"], exoplanets=count_facts.exoplanet_count(),
                lab=count_facts.lab_counts()["simulators"], languages=count_facts.language_count())


n = headline_numbers()
readme = (ROOT / "README.md").read_text(encoding="utf-8")
problems = [f"README does not carry the registry's count for: {k}" for k in claims(readme, n)]

# The check can fail: one trip more, one star fewer.
off = dict(n, trips=n["trips"] + 1)
if "trips and stops" not in claims(readme, off):
    problems.append("the trips rule did not notice a README that is one trip behind")
off = dict(n, stars=n["stars"] - 1)
if "stars" not in claims(readme, off):
    problems.append("the stars rule did not notice a wrong count")
# No stale numbers left from the old README.
for stale in ("Twenty-five guided trips", "25 trips", "195 stops", "130 node and python test files"):
    if stale in readme:
        problems.append(f"README still says {stale!r}")
m = re.search(r"tests/\s+more than (\d+) node and python test files", readme)
if not m or not n["test_files"] > int(m.group(1)):
    problems.append(f"README's test-file claim is missing or too high; there are {n['test_files']}")

# The models, one count: the README says 357 (221 built by us), not "more than 340" (it said 70 when the registry held 246).
flat = re.sub(r"\s+", " ", readme)
if re.search(r"more than \d+ spacecraft and shape models", flat):
    problems.append("README says 'more than N spacecraft and shape models': say the count (scripts/count_facts.py headline())")
off = dict(n, models_built=n["models_built"] - 1)
if "models, in the list" not in claims(readme, off):
    problems.append("the models rule did not notice a README that says one built model too many")

# The numbers of a daily catalogue carry their day. The README says "about 17 000 satellites" and "about 14 600 ... on 12 December 2026":
# the figure must be the registry's rounded (registry/seo-facts.yaml, written by the internal repo's seo_counts.py), and a README that
# names the registry's own day must name that day's figure. The weekly data job moves the registry, not the README: a README day older
# than the registry's is allowed while the figure is still within 5 % of it.
dated = count_facts.dated()
sat = dated["satellites"]["n"]
ms = re.search(r"about (\d{2} \d{3}) satellites", flat)
if not ms or abs(int(ms.group(1).replace(" ", "")) - sat) > 1500:
    problems.append(f"README does not say 'about N satellites' within 1 500 of registry/seo-facts.yaml's {sat}")
m = re.search(r"about ([\d ]+) on (\d{1,2} \w+ \d{4}), from CelesTrak's SATCAT", flat)
if not m:
    problems.append("README does not give the tracked debris with its day ('about N on D Month YYYY, from CelesTrak's SATCAT')")
else:
    said, said_day = int(m.group(1).replace(" ", "")), m.group(2)
    deb = dated["debris"]
    if said_day == count_facts.day(deb["as_of"]) and said != int(round(deb["drawn"] / 100) * 100):
        problems.append(f"README says about {said} debris on {said_day}; the registry's count for that day rounds to {round(deb['drawn'], -2)}")
    elif abs(said - deb["drawn"]) > 0.05 * deb["drawn"]:
        problems.append(f"README's debris figure {said} is more than 5 % from the registry's {deb['drawn']} ({deb['as_of']})")

# docs/HEADLINE_FACTS.md is the table of every headline fact (value, definition, source file), written by `count_facts.py --write`.
rows = count_facts.headline()
table = (ROOT / "docs" / "HEADLINE_FACTS.md").read_text(encoding="utf-8") if (ROOT / "docs" / "HEADLINE_FACTS.md").is_file() else ""
if not count_facts.table_is_current():
    problems.append("docs/HEADLINE_FACTS.md is missing or stale: python3 scripts/count_facts.py --write")
ids = [r["id"] for r in rows]
if len(ids) != len(set(ids)):
    problems.append("two headline facts share an id")
for r in rows:
    for k in ("label", "value", "sentence", "definition", "source"):
        if not str(r.get(k) or "").strip():
            problems.append(f"headline fact {r['id']} has no {k}")
    figure = r["value"].removeprefix("about ")
    if any(c.isdigit() for c in figure) and figure.lower() not in r["sentence"].lower():
        problems.append(f"headline fact {r['id']}: the sentence does not carry its number ({figure})")
    for part in re.split(r"[;,]\s*", r["source"]):
        path = part.split(" ")[0].rstrip(",.")
        if "/" in path and not path.startswith("CREDITS") and "*" not in path and not (ROOT / path).exists():
            problems.append(f"headline fact {r['id']}: source {path} does not exist")
# The one-set rule, stated as the definitions of the three counts the audit found disagreeing:
mm = count_facts.model_counts()
if mm["total"] != mm["files"]:
    problems.append(f"registry/models.yaml has {mm['total']} real_models rows and site/models/ has {mm['files']} .glb files")
if mm["built"] + mm["illustrative"] + mm["agency"] != mm["total"]:
    problems.append("the models' three kinds (built, illustrative, agency) do not add up to the total")
lab = count_facts.lab_counts()
if lab["starters"] != ["_template"]:
    problems.append(f"the Lab's folders that are not simulators are {lab['starters']}: only the `_template` starter is expected")
if count_facts.moon_counts()["all"] != n["moons"] + n["moons_smaller"]:
    problems.append("moons: worlds and smaller moons do not add up")

# The contributor documents quote the trips too (internal spec 0076 W2-e, #920, SR-PLAN-180): they said 26
# for a week after the 27th and 28th trips shipped, and nothing held them.
OTHER_DOCS = {
    "CONTRIBUTING.md": lambda n: rf"read one of the {n['trips']} trips",
    "docs/TRANSLATING.md": lambda n: rf"\(`registry/tours\.yaml`\): {n['trips']} trips",
}


def doc_claims(texts: dict, n: dict) -> list:
    return [name for name, rx in OTHER_DOCS.items() if not re.search(rx(n), re.sub(r"\s+", " ", texts[name]))]


texts = {name: (ROOT / name).read_text(encoding="utf-8") for name in OTHER_DOCS}
problems += [f"{name} does not carry the registry's count of trips ({n['trips']})" for name in doc_claims(texts, n)]
if sorted(doc_claims(texts, dict(n, trips=n["trips"] + 1))) != sorted(OTHER_DOCS):
    problems.append("the contributor documents' trips rule did not notice a count that is one trip behind")

# docs/RUN_LOCALLY.md quotes the star count too (twice; public #629): every "109 389 stars" in it must be the registry's.
def star_quotes(text: str, n: dict) -> list:
    """The star counts the document writes that are not the registry's; a document that quotes none is also wrong."""
    quoted = re.findall(r"\b(\d{1,3}(?: \d{3})+) stars", re.sub(r"\s+", " ", text))
    return [q for q in quoted if q != count_facts.spaced(n["stars"])] or ([] if quoted else ["no count"])


run_locally = (ROOT / "docs" / "RUN_LOCALLY.md").read_text(encoding="utf-8")
problems += [f"docs/RUN_LOCALLY.md says {q} stars; the registry has {count_facts.spaced(n['stars'])}" for q in star_quotes(run_locally, n)]
if not star_quotes(run_locally, dict(n, stars=n["stars"] + 1)):
    problems.append("the RUN_LOCALLY.md stars rule did not notice a count that is one star behind")

if problems:
    print("\n".join(problems))
    sys.exit(1)
print(f"headline table and README, CONTRIBUTING.md, docs/TRANSLATING.md and docs/RUN_LOCALLY.md facts ok: {n['trips']} trips, {n['stops']} stops, {n['star_systems']} systems, {count_facts.spaced(n['stars'])} stars")
