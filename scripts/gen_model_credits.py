#!/usr/bin/env python3
"""The credits of every model's open sources, written from registry/models.yaml `real_models` to the two places that show
them (the owner's licence rule of 22 Dec 2026, scripts/model_licence.py rule 1):

  site/data/model-credits.json   the map's object card, "Sources for this record" (ui/cards.js modelCreditLines), fetched
                                 when that row is first opened: {"<file>.glb": {"m": "<the file's own credit>",
                                 "l": "<its licence, short>", "r": [[credit, licence, url], ...]}}. `r` holds only the
                                 references whose own licence is open (model_licence.open_reference); a picture under
                                 other terms that was only looked at is recorded in the registry and not shown as a credit.
  CREDITS.md                     the section between the `model-credits` markers: the same list, by model.

`--check` writes nothing and fails when either file differs from what the registry says (CI runs it). Stdlib + PyYAML.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

import yaml

sys.path.insert(0, str(Path(__file__).resolve().parent))
import model_licence as ml  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
REGISTRY = ROOT / "registry" / "models.yaml"
JSON_OUT = ROOT / "site" / "data" / "model-credits.json"
CREDITS = ROOT / "CREDITS.md"
BEGIN = "<!-- model-credits: begin (scripts/gen_model_credits.py writes this section; do not edit by hand) -->"
END = "<!-- model-credits: end -->"
FILE_LICENCE = {"own": "MIT or CC BY 4.0 (Space Radar)", "public-domain": "public domain", "cc0": "CC0",
                "open-data": "open data", "cc-by": "CC BY 4.0", "cc-by-sa": "CC BY-SA 4.0", "no-licence": "no licence stated",
                "non-commercial": "non-commercial"}


def clean(s) -> str:
    return " ".join(str(s or "").split())


def build(doc: dict) -> dict:
    out: dict = {}
    for r in doc.get("real_models") or []:
        f = str(r.get("file") or "")
        if not f.endswith(".glb"):
            continue
        key = f.rsplit("/", 1)[-1]
        cls = ml.file_class(r)
        lic = ml.short_licence(r.get("licence")) if cls in ("cc-by", "cc-by-sa") else FILE_LICENCE[cls]
        entry = out.setdefault(key, {"m": clean(r.get("credit")), "l": lic, "r": []})
        for ref in r.get("references") or []:
            if not isinstance(ref, dict) or not ml.open_reference(ref):
                continue
            row = [clean(ref.get("credit")), ml.short_licence(ref.get("licence")) or clean(ref.get("licence"))[:40], str(ref.get("url") or "")]
            if row not in entry["r"]:
                entry["r"].append(row)
    return dict(sorted(out.items()))


def markdown(table: dict) -> str:
    lines = [BEGIN, "", "## 3b-credits. Every open source our 3D models draw on", "",
             "Written from `registry/models.yaml` by `scripts/gen_model_credits.py`. Each line is one model file, its own",
             "credit and licence, then every picture or page under an open licence (public domain, CC0, CC BY, CC BY-SA,",
             "GFDL, government open data) that it was drawn from or compared with. The map's card shows the same lines under",
             "\"Sources for this record\"; models.spaceradar.ai shows them on each model's page. Pictures under other terms that",
             "were only looked at are recorded in the registry and are not reproduced anywhere.", ""]
    for key, e in table.items():
        refs = "; ".join(f"{c} ({l}), {u}" for c, l, u in e["r"])
        lines.append(f"- `{key}`: {e['m']} ({e['l']})" + (f". Sources: {refs}" if refs else ""))
    lines += ["", END]
    return "\n".join(lines)


def main(argv: list[str]) -> int:
    ap = argparse.ArgumentParser(description="Write site/data/model-credits.json and the CREDITS.md model-credits section from registry/models.yaml.")
    ap.add_argument("--check", action="store_true", help="exit 1 if either file is out of date, writing nothing")
    check = ap.parse_args(argv).check
    table = build(yaml.safe_load(REGISTRY.read_text(encoding="utf-8")))
    js = json.dumps(table, ensure_ascii=False, separators=(",", ":"), sort_keys=True) + "\n"
    credits = CREDITS.read_text(encoding="utf-8")
    md = markdown(table)
    if BEGIN in credits and END in credits:
        a, rest = credits.split(BEGIN, 1)
        _, b = rest.split(END, 1)
        new_credits = a + md + b
    else:
        anchor = "## 3b-0."
        i = credits.index(anchor)
        new_credits = credits[:i] + md + "\n\n" + credits[i:]
    bad = []
    if not JSON_OUT.exists() or JSON_OUT.read_text(encoding="utf-8") != js:
        bad.append(str(JSON_OUT.relative_to(ROOT)))
    if new_credits != credits:
        bad.append("CREDITS.md")
    if check:
        if bad:
            print("gen_model_credits: out of date: " + ", ".join(bad) + " (run python3 scripts/gen_model_credits.py)")
            return 1
        print(f"gen_model_credits: {len(table)} model files, {sum(len(e['r']) for e in table.values())} open source credits, up to date")
        return 0
    JSON_OUT.write_text(js, encoding="utf-8")
    CREDITS.write_text(new_credits, encoding="utf-8")
    print(f"gen_model_credits: wrote {len(table)} model files")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
