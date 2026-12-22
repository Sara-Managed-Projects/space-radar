#!/usr/bin/env python3
"""The growth test: adding a world is a registry row, or the architecture regressed.

Spec 0002 requirement 3 and its acceptance test. This applies `tests/fixtures/phoebe.yaml`
into the registry, asserts the validator still passes, and asserts that making it work
required NO file outside `registry/` and the generated mirror.

The headline assertion used to be a tautology. It printed "files changed outside registry/:\nnone (the fixture has no other section)" and then checked that the fixture's own key names were
in a hardcoded set -- a set the fixture author controls. It never wrote a file, so it would
have gone on printing PASS if adding a rocket had come to need three hand-edited JS files. It
ALREADY needed one: `site/js/data/rockets.js` is generated from registry/rockets.yaml, and CI
fails until it is regenerated and committed. So this now DOES the growth in a temp tree and
diffs the tree, and the mirror is named as the one allowed exception rather than hidden by a
check that never looked.

If this fails, the fix is the architecture, not the test -- whatever feature caused it.
Run: python3 tests/test_growth.py
"""

from __future__ import annotations

import copy
import os
import re
import hashlib
import subprocess
import sys
import shutil
import tempfile
from pathlib import Path

import yaml

sys.path.insert(0, str(Path(__file__).resolve().parent))
import test_refusals as tr  # noqa: E402  (the work-tree helpers; its checks run only under __main__)

ROOT = Path(__file__).resolve().parent.parent
ALLOWED_PREFIXES = ("registry/", "harvest/lists/", "harvest/queries/")
# The one file outside registry/ that adding a rocket is allowed to change, because a browser
# cannot parse YAML and nobody hand-keeps fifty rows. It is GENERATED -- `scripts/
# gen_rockets_js.py` writes it and CI refuses a stale one -- so it is a build output and not a
# second place a human edits. Anything else appearing here is the regression this test is for.
# TWO of them now. registry/oddities.yaml is mirrored the same way and for the same reason, and
# `gen_oddities_js.py --check` fails CI until it is regenerated and committed. Both are build
# outputs, not second places a human edits.
# THREE of them now: registry/tours.yaml is mirrored the same way and for the same reason, and
# `gen_tours_js.py --check` fails CI until it is regenerated and committed. All three are build
# outputs, not second places a human edits.
# FOUR: the harvester (spec 0003) parses no YAML either, so registry/sources.yaml is mirrored into
# harvest/sources.json by scripts/gen_sources_json.py, and `--check` fails CI until it is current.
# FIVE, and this one closes a hole rather than adding a file: "a new surface site is a row" was
# printed as PASS below while the row never reached the browser at all -- data/sample.js held a
# hand-ported copy of every site, and Conamara would have validated and drawn nothing until
# somebody wrote it a record by hand. registry/sites.yaml is mirrored by scripts/gen_sites_js.py
# since 2026-09-22, so the fixture's site row is now checked all the way into the browser's copy.
# SIX, and the first that is a DIRECTORY: registry/tours.yaml is mirrored a second time, as one
# static page per trip under site/t/ (spec 0032), so a shared link unfurls with the trip's title
# and blurb. A new trip is a new page, and `gen_trip_pages.py --check` fails CI until it exists.
# SEVEN (2026-09-28): registry/textures.yaml, the device tiers' manifest, mirrored by
# scripts/gen_textures_js.py. A new world's map is a row there, and the browser fetches by the mirror.
GENERATED_TEXTURES = "site/js/data/textures.js"
GENERATED = "site/js/data/rockets.js"
GENERATED_ODDITIES = "site/js/data/oddities.js"
GENERATED_TOURS = "site/js/data/tours.js"
GENERATED_SOURCES = "harvest/sources.json"
GENERATED_SITES = "site/js/data/sites.js"
GENERATED_TRIP_PAGES = "site/t"
# The trips' index (internal #405): scripts/gen_tours_js.py writes it in the same run as tours.js,
# so it is not a row of MIRRORS (its --check is the same command, already asserted stale and then
# current). It is the file a first visit reads, so a new trip must be in it too: checked below.
GENERATED_TOURS_INDEX = "site/js/data/tours-index.js"
# And the words a trip is found by (public #312): the third file of that same run, read by the
# search box when it is first focused.
GENERATED_TOURS_WORDS = "site/js/data/tours-words.js"
# And the traverses (Apollo 15 and 17, release 1.2.0 W2-a): scripts/gen_sites_js.py writes them in the
# same run as sites.js, from the same registry/sites.yaml, so they are no row of MIRRORS either.
GENERATED_TRAVERSES = "site/js/data/traverses.js"
MIRRORS = ((GENERATED, "scripts/gen_rockets_js.py", "rockets"),
           (GENERATED_ODDITIES, "scripts/gen_oddities_js.py", "oddities"),
           (GENERATED_TOURS, "scripts/gen_tours_js.py", "tours"),
           (GENERATED_SOURCES, "scripts/gen_sources_json.py", "sources"),
           (GENERATED_SITES, "scripts/gen_sites_js.py", "sites"),
           (GENERATED_TRIP_PAGES, "scripts/gen_trip_pages.py", "tours"),
           (GENERATED_TEXTURES, "scripts/gen_textures_js.py", "texture_tiers"))


def under(path: str, mirror: str) -> bool:
    """Is this repo-relative file the mirror, or inside it when the mirror is a directory?"""
    return path == mirror or path.startswith(mirror + "/")


def mirror_has(work: Path, mirror: str, rid: str) -> bool:
    """Did the row reach the browser's copy: quoted in a file, or a page of its own in a directory."""
    target = work / mirror
    if target.is_dir():
        return (target / f"{rid}.html").is_file()
    return f'"{rid}"' in target.read_text(encoding="utf-8")


def snapshot(root: Path) -> dict[str, str]:
    """Every file in the tree, by repo-relative path, hashed."""
    out = {}
    for f in sorted(root.rglob("*")):
        if f.is_file() and "__pycache__" not in f.parts:
            out[str(f.relative_to(root))] = hashlib.sha256(f.read_bytes()).hexdigest()
    return out


class _Indented(yaml.SafeDumper):
    """Sequences indented under their key, the way registry/tours.yaml is written."""
    def increase_indent(self, flow=False, indentless=False):
        return super().increase_indent(flow, False)


def apply_fixture(registry: Path, fixture: dict) -> None:
    """Merge the fixture's rows into the registry files, by section."""
    targets = {
        "worlds": ("worlds.yaml", "worlds"),
        "sources": ("sources.yaml", "sources"),
        "layers": ("layers.yaml", "layers"),
        "sites": ("sites.yaml", "sites"),
        "textures": ("models.yaml", "textures"),
        # The tiers' manifest: which file a device of each tier wears (registry/textures.yaml).
        "texture_tiers": ("textures.yaml", "textures"),
        "models": ("models.yaml", "models"),
        # Spec: adding a launch vehicle is a row here, plus the feed evidence that it can ever
        # fire. Nothing under site/js/ -- the builder composes from these fields.
        "rockets": ("rockets.yaml", "rockets"),
        "observed": ("rockets.yaml", "observed"),
        # Spec: adding an odd thing is a row plus the generated mirror. `shape: {build: generic}`
        # is always legal, so a row can ship before anybody writes it a shape.
        "oddities": ("oddities.yaml", "oddities"),
        # Spec: adding a guided trip is a row here plus the generated mirror. The state machine
        # in site/js/ui/trip.js reads the mirror and has never heard of a particular trip.
        "tours": ("tours.yaml", "tours"),
    }
    for section, rows in fixture.items():
        filename, key = targets[section]
        path = registry / filename
        if section == "tours":
            # As a person adds a trip: rows written at the end of the file, in the file's own
            # layout, with every comment above them left where it is. Dumping the whole document
            # dropped the comments, and the validator reads the `read YYYY-MM-DD` beside a card's
            # number from the text (spec 0043; registry/tours-read-pending.yaml).
            text = path.read_text(encoding="utf-8")
            assert re.findall(r"(?m)^[a-z_]+:", text)[-1] == "tours:", "tours: is no longer the file's last section"
            added = yaml.dump(copy.deepcopy(rows), Dumper=_Indented, sort_keys=False, allow_unicode=True, width=1000)
            path.write_text(text.rstrip("\n") + "\n" + "".join("  " + line + "\n" for line in added.splitlines()), encoding="utf-8")
            continue
        doc = yaml.safe_load(path.read_text(encoding="utf-8"))
        doc[key] = list(doc.get(key) or []) + copy.deepcopy(rows)
        path.write_text(yaml.safe_dump(doc, sort_keys=False), encoding="utf-8")


def main() -> int:
    fixture = yaml.safe_load((ROOT / "tests/fixtures/phoebe.yaml").read_text(encoding="utf-8"))

    with tempfile.TemporaryDirectory() as tmp:
        work = Path(tmp) / "repo"
        shutil.copytree(ROOT / "registry", work / "registry")
        shutil.copytree(ROOT / "scripts", work / "scripts")
        shutil.copytree(ROOT / "templates", work / "templates")
        # registry/exotics.yaml points at the two photographs and the validator checks they
        # are really in the tree, so the tree needs them.
        shutil.copytree(ROOT / "site" / "images", work / "site" / "images")
        # ...and registry/audio.yaml against the files it names (spec 0035).
        if (ROOT / "site" / "audio").is_dir():
            shutil.copytree(ROOT / "site" / "audio", work / "site" / "audio")
        # The validator checks that every asset a registry row names is really in the tree, so the
        # tree it validates has to contain them. Copying the names rather than the bytes keeps this
        # test fast -- it is asking whether the REGISTRY grows cleanly, not whether a GLB is valid.
        # The textures come with their bytes: registry/textures.yaml states each file's size and
        # pixels, and the validator reads both from the file itself (10 MB, a copy is quick).
        shutil.copytree(ROOT / "site" / "textures", work / "site" / "textures")
        # A file registry/asset_sources.yaml pins by its SHA-256 (site/data/starmotion.bin, 2.0.0) comes with its
        # bytes, copied like the rest of this tree: an empty stand-in fails the pin (tests/test_refusals.py says why).
        tr.asset_names_into(work, copy=shutil.copy2)
        # Real bytes for the exoplanet table (spec 0040): the trips mirror counts its rows into the
        # `{exoplanet_count}` card, so a placeholder would regenerate a different tours.js.
        shutil.copy2(ROOT / "site/data/exoplanets.csv", work / "site/data/exoplanets.csv")
        # Real bytes, both of them: the validator cross-checks CREDITS.md against
        # registry/models.yaml, and the mirror check is a byte comparison.
        shutil.copy2(ROOT / "CREDITS.md", work / "CREDITS.md")
        # The validator checks every `parser:` has a module and every `list:`/`query:` a file, and
        # the sources mirror inlines those files; so the harvest tree comes along, minus the mirror
        # itself, which is copied with the others below.
        shutil.copytree(ROOT / "harvest", work / "harvest",
                        ignore=shutil.ignore_patterns("__pycache__", "sources.json"))
        (work / "site/js/data").mkdir(parents=True, exist_ok=True)
        # The validator holds SAFE.modelFiles equal to the registry's paid_ok: false files (the licence rule, 22 Dec 2026).
        shutil.copy2(ROOT / "site/js/data/safe.js", work / "site/js/data/safe.js")
        for mirror, _, _ in MIRRORS:
            if (ROOT / mirror).is_dir():
                shutil.copytree(ROOT / mirror, work / mirror)
            else:
                shutil.copy2(ROOT / mirror, work / mirror)

        shutil.copy2(ROOT / GENERATED_TOURS_INDEX, work / GENERATED_TOURS_INDEX)
        shutil.copy2(ROOT / GENERATED_TOURS_WORDS, work / GENERATED_TOURS_WORDS)

        before = snapshot(work)
        apply_fixture(work / "registry", fixture)

        result = subprocess.run(
            [sys.executable, "scripts/check_registry.py"],
            cwd=work, capture_output=True, text=True,
            env={**os.environ, "CHECK_REGISTRY_NO_SITE": "1"},  # this copy has no site/js/main.js
        )
        if result.returncode != 0:
            print("FAIL: the registry refuses a legitimate new world.\n")
            print(result.stdout or result.stderr)
            return 1
        if "NOT CHECKED, no site/js/main.js" not in result.stdout:
            print("FAIL: a tree with no site/js/main.js skipped the list-file check without saying so.\n")
            return 1
        # ... and without the explicit opt-out the same tree is refused (it used to pass in silence).
        silent = subprocess.run([sys.executable, "scripts/check_registry.py"], cwd=work, capture_output=True, text=True,
                                env={k: v for k, v in os.environ.items() if k != "CHECK_REGISTRY_NO_SITE"})
        if silent.returncode == 0 or "site/js/main.js is missing" not in silent.stdout:
            print("FAIL: a tree with no site/js/main.js passed check_registry.py without CHECK_REGISTRY_NO_SITE=1.\n")
            return 1

        # A mirror is a real dependency, so it must NOTICE. A --check that passed here would mean
        # the browser was still loading the old rows and the new one drew as nothing. Both mirrors
        # are asserted, because a growth claim checked against only one of them is a growth claim
        # that goes on printing PASS after the second one stops working.
        for mirror, generator, section in MIRRORS:
            stale = subprocess.run(
                [sys.executable, generator, "--check"], cwd=work, capture_output=True, text=True,
            )
            if stale.returncode == 0:
                print(f"FAIL: {section} rows were added and {mirror} still says it is current. "
                      f"The mirror check is not checking anything.")
                return 1
            wrote = subprocess.run(
                [sys.executable, generator], cwd=work, capture_output=True, text=True,
            )
            if wrote.returncode != 0:
                print(f"FAIL: {mirror} cannot be regenerated from the grown registry.\n")
                print(wrote.stdout or wrote.stderr)
                return 1

        # The claim is not only that it validates -- it is that nothing else had to change. This is
        # now measured against the tree rather than against the fixture's own key names.
        after = snapshot(work)
        changed = sorted(k for k in set(before) | set(after) if before.get(k) != after.get(k))
        generated = {m for m, _, _ in MIRRORS} | {GENERATED_TOURS_INDEX, GENERATED_TOURS_WORDS, GENERATED_TRAVERSES}
        outside = [f for f in changed
                   if not f.startswith(ALLOWED_PREFIXES) and not any(under(f, m) for m in generated)]
        if outside:
            print("FAIL: growing the registry changed files outside it: " + ", ".join(outside))
            return 1
        for mirror, _, section in MIRRORS:
            if not any(under(f, mirror) for f in changed):
                print(f"FAIL: {mirror} did not change, so the new {section} rows never reached "
                      f"the browser's copy of the registry.")
                return 1
            for rid in [r["id"] for r in fixture.get(section, [])]:
                if not mirror_has(work, mirror, rid):
                    print(f"FAIL: {section} row {rid!r} validates but is not in the mirror the "
                          f"browser loads, so nothing would ever draw it.")
                    return 1

        for rid in [r["id"] for r in fixture.get("tours", [])]:
            if not mirror_has(work, GENERATED_TOURS_INDEX, rid):
                print(f"FAIL: trip {rid!r} is in tours.js and not in {GENERATED_TOURS_INDEX}, the "
                      f"file a first visit reads: it would have no card.")
                return 1

        print("registry sections the fixture touched:", ", ".join(sorted(fixture)))
        print("files changed outside registry/:", ", ".join(sorted(generated)),
              "(generated, and CI regenerates them)")
        print(result.stdout.strip())

    print("\nPASS: a new world, a new source, a new layer, a new texture, a new surface site, "
          "two new launch vehicles, a new odd thing on that new world, a new thing bolted to a "
          "spacecraft and a new guided trip that visits all of them are rows. Nothing under "
          "site/js/ or harvest/ was needed but the six generated mirrors, which no human edits.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
