#!/usr/bin/env python3
"""The Radcliffe Wave's measured places: site/data/deep/radcliffe.json, for site/js/scene/deep/radcliffe.js.

    python3 scripts/build_deep_radcliffe.py --tables DIR      (the four tables, named as TABLES has them)

All four are on the Harvard Dataverse under CC0 1.0 (each record's licence field, read 2026-12-01), heliocentric Galactic
x (to the centre), y (the way it turns), z (north) in parsecs:
  10.7910/DVN/F98QHY  the best fit model of the wave (Konietzka et al. 2024, Nature 628, 62)
  10.7910/DVN/07L7YZ  molecular clouds' distances from starlight (Zucker et al. 2020, A&A 633, A51; 2019, ApJ 879, 125)
  10.7910/DVN/K16GQX  the thin connections between them (Alves et al. 2020, Nature 578, 237)
  10.7910/DVN/XSCB9N  the young star clusters of the wave (Konietzka et al. 2024), those the paper counts as its members
KEPT: the curve at every 20th row; every cloud and connection within NEAR pc of it; the member clusters. Nothing is moved.
Standard library only.
"""
import argparse, csv, json, math
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
TABLES = {"curve": "8954305.tab", "clouds": "4361456.tab", "bridges": "4361453.tab", "clusters": "7211931.tab"}
NEAR = 120.0
ap = argparse.ArgumentParser(); ap.add_argument("--tables", type=Path, required=True); D = ap.parse_args().tables
rows = list(csv.DictReader(open(D / TABLES["curve"]), delimiter="\t"))
full = [tuple(float(r[k]) for k in "xyz") for r in rows]
near = lambda p: min(math.dist(p, q) for q in full[::4])
xyz = lambda f: [tuple(float(v) for v in l.split()[-3:]) + (l.split()[0],) for l in open(D / TABLES[f]).read().split("\n")[1:] if len(l.split()) > 20]
clouds = [[round(v) for v in c[:3]] for c in xyz("clouds") if near(c[:3]) <= NEAR]
bridges = [[round(v) for v in c[:3]] for c in xyz("bridges") if near(c[:3]) <= NEAR]
cl = [[round(float(r[k])) for k in "xyz"] for r in csv.DictReader(open(D / TABLES["clusters"]), delimiter="\t") if r["inlier"] == "1"]
curve = [[round(v, 1) for v in full[i]] for i in list(range(0, len(full), 20)) + [len(full) - 1]]
out = ROOT / "site/data/deep/radcliffe.json"
out.write_text(json.dumps({"version": 1, "unit": "pc, heliocentric Galactic", "licence": "CC0 1.0", "curve": curve, "clouds": clouds, "bridges": bridges, "clusters": cl}, separators=(",", ":")) + "\n")
print(len(curve), len(clouds), len(bridges), len(cl), out.stat().st_size, "bytes", min(p[2] for p in full), max(p[2] for p in full))
