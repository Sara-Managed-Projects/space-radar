#!/usr/bin/env python3
"""What a model's file may be used for, read from its registry row (registry/models.yaml `real_models`).

THE RULE (owner, 22 Dec 2026).
  1. Every open-licensed source a model draws on is credited wherever the model appears: the map's object card
     ("Sources for this record"), models.spaceradar.ai's model page and CREDITS.md. Open means public domain (NASA's
     and other agencies' own media), CC0, CC BY, CC BY-SA, GFDL and the government open-data licences that allow
     commercial reuse with credit (GODL-India, KOGL Type 1, ISAS/JAXA's data policy).
  2. Nothing that is not open is cited or copied: Gunter's Space Page (its terms forbid reuse without a licence) and ESA
     eoPortal (non-commercial, no derivatives) are not sources of this repository, and a third-party model file with no
     clear open licence is replaced by a drawing of ours.
  3. Open-licensed assets stay available to free accounts. Nothing here gates anything: free is the default.
  4. A Pro or Ultra feature (4K and timelapse exports, print posters, offline packs, wallpapers, the Ultra commercial
     licence) may draw a model only when its file is ours or under a licence that allows commercial use. `paid_ok:` on
     the row says which, `paid_why:` says why, and both are DERIVED here from the row's own `kind:` and `licence:`:
     scripts/check_registry.py refuses a row whose two fields disagree with this module. A picture we only looked at to
     draw our own model does not make the model the picture's: the model is our drawing, and the reference is recorded.

WHY A FIELD AND NOT ONLY THIS FUNCTION. The platform (private repository) and models.spaceradar.ai read the registry as
data; a field they can read without this code is the contract. The function keeps the field honest.

Stdlib only. Pure: no file is read here except by the __main__ report.
"""

from __future__ import annotations

import re

# The classes a FILE can be in, by what is inside it. `paid_ok` is True for every class but the last two.
#   own             the shape is this project's: built in code from published numbers and pictures looked at
#                   (`kind: built-from-dimensions`), a stand-in form (`illustrative`), or generated from a public-domain
#                   picture and then repaired here (`derived-from-images`)
#   public-domain   an agency's own file, not subject to copyright (NASA's media usage guidelines, JPL's image policy)
#   cc0             CC0 (NASA's science-data policy for NASA-led missions' archives)
#   open-data       an agency data policy that allows commercial use with the origin given (ISAS/JAXA)
#   cc-by           CC BY: commercial use allowed, the credit must travel with it
#   cc-by-sa        CC BY-SA: commercial use allowed, credit and share-alike travel with it
#   no-licence      a third-party file whose source states no licence: not cleared for commercial use
#   non-commercial  NC or ND terms
FILE_CLASSES = ("own", "public-domain", "cc0", "open-data", "cc-by", "cc-by-sa", "no-licence", "non-commercial")
PAID_OK = {c: c not in ("no-licence", "non-commercial") for c in FILE_CLASSES}
OWN_KINDS = ("built-from-dimensions", "illustrative", "derived-from-images")

# Sources that are not open and may not be cited (rule 2). Matched in every string of a row.
NON_OPEN_SOURCES = (
    ("Gunter's Space Page", re.compile(r"skyrocket\.de|gunter'?s space page|g(?:u|ü)nter d\.? krebs", re.I)),
    ("ESA eoPortal", re.compile(r"(?<![a-z])eoportal", re.I)),
)

_NC = re.compile(r"\bby-nc\b|\bnc\b|non-?commercial|\bby-nd\b|no derivatives", re.I)
_NONE = re.compile(r"^\s*no licence is stated", re.I)
_CC0 = re.compile(r"^\s*cc0\b", re.I)
_PD = re.compile(r"^\s*(public domain|nasa (images and )?media usage guidelines|nasa svs item)", re.I)
_ISAS = re.compile(r"^\s*isas data policy", re.I)
_BYSA = re.compile(r"^\s*cc by-sa\b", re.I)
_BY = re.compile(r"^\s*cc by\b", re.I)


def file_class(row: dict) -> str:
    """The class of what is inside the row's file (FILE_CLASSES). Raises ValueError on a licence it cannot place, so a
    new kind of licence is a decision someone writes down here rather than a guess."""
    kind = row.get("kind")
    if kind in OWN_KINDS:
        return "own"
    lic = str(row.get("licence") or "")
    # the first sentence decides: later sentences quote other people's terms (the README, the guidelines)
    head = lic.split(". ")[0]
    if _ISAS.search(lic):
        return "open-data"  # its policy's own words name commercial and non-commercial use: placed before the NC test
    if _NC.search(head):
        return "non-commercial"
    if _NONE.search(lic):
        return "no-licence"
    if _CC0.search(lic):
        return "cc0"
    if _PD.search(lic):
        return "public-domain"
    if _BYSA.search(lic):
        return "cc-by-sa"
    if _BY.search(lic):
        return "cc-by"
    if str(row.get("source") or "").startswith("site/js/scene/models.js") or re.match(r"^\s*MIT \(this project\)", lic):
        return "own"
    raise ValueError(f"{row.get('id')}: no file class for licence {lic[:80]!r}")


def paid_ok_of(row: dict) -> bool:
    return PAID_OK[file_class(row)]


def _strings(o):
    if isinstance(o, dict):
        for v in o.values():
            yield from _strings(v)
    elif isinstance(o, list):
        for v in o:
            yield from _strings(v)
    elif o is not None:
        yield str(o)


def non_open_citations(row: dict) -> list[str]:
    """The names of the non-open sources (NON_OPEN_SOURCES) the row cites anywhere, in order, each once."""
    text = "\n".join(_strings(row))
    return [name for name, pat in NON_OPEN_SOURCES if pat.search(text)]


OPEN_REF = re.compile(r"\bcc0\b|public domain|\bpd\b|pd-|\bcc by\b|cc-by|by-sa|\bgfdl\b|godl|kogl|no restrictions|open government|isas data policy", re.I)
CLOSED_REF = re.compile(r"all rights reserved|not free|no free licence|non-?commercial|\bby-nc\b|\bby-nd\b|copyright (of )?(its|their|gunter)|^copyright\b", re.I)


def open_reference(ref: dict) -> bool:
    """Whether a reference's own licence is open (rule 1: it is credited on every surface)."""
    lic = str(ref.get("licence") or "")
    return bool(OPEN_REF.search(lic)) and not CLOSED_REF.search(lic)


def short_licence(text: str) -> str:
    """The licence's name for a credit line: 'CC BY 4.0', 'CC BY-SA 2.0', 'CC0', 'public domain', 'GODL-India'."""
    s = str(text or "")
    m = re.search(r"CC BY(?:-SA)?(?: \d\.\d)?(?: IGO)?", s)
    if m:
        return m.group(0)
    for pat, name in ((r"\bCC0\b", "CC0"), (r"GODL", "GODL-India"), (r"KOGL", "KOGL Type 1"), (r"GFDL", "GFDL"),
                      (r"public domain|PD-|no restrictions|NASA", "public domain"), (r"ISAS", "ISAS/JAXA data policy")):
        if re.search(pat, s, re.I):
            return name
    return ""


def write_fields(text: str, doc: dict) -> str:
    """`text` (registry/models.yaml) with every `real_models` row's `paid_ok:` and `paid_why:` set to what file_class says:
    added at the row's end where missing, replaced where present. Each row is one line (a flow mapping, maybe followed by
    a comment). `python3 scripts/model_licence.py --write` runs it; a merge that brings new rows runs it again."""
    by = {str(r.get("id")): r for r in doc.get("real_models") or [] if isinstance(r, dict)}
    lines = text.split("\n")
    start = next(i for i, ln in enumerate(lines) if ln.startswith("real_models:"))
    for i in range(start + 1, len(lines)):
        ln = lines[i]
        if re.match(r"^[a-z_]+:", ln):
            break
        m = re.match(r"  - \{id: ([^,]+),", ln)
        if not m:
            continue
        r = by[m.group(1).strip().strip('"')]
        c = file_class(r)
        ln = re.sub(r", paid_ok: (true|false), paid_why: [a-z0-9-]+", "", ln)
        end = re.search(r"\}(\s*#[^\"]*)?\s*$", ln)
        if not end:
            raise ValueError(f"{r.get('id')}: the row does not end in }} on its line")
        lines[i] = ln[:end.start()] + f", paid_ok: {'true' if PAID_OK[c] else 'false'}, paid_why: {c}}}" + (end.group(1) or "")
    return "\n".join(lines)


if __name__ == "__main__":
    import collections
    import sys
    from pathlib import Path

    import yaml

    path = Path(__file__).resolve().parent.parent / "registry" / "models.yaml"
    text = path.read_text(encoding="utf-8")
    doc = yaml.safe_load(text)
    import argparse

    ap = argparse.ArgumentParser(description="Report each real_models row's file class, or write its paid_ok and paid_why.")
    ap.add_argument("--write", action="store_true", help="rewrite registry/models.yaml with every row's paid_ok and paid_why")
    if ap.parse_args().write:
        new = write_fields(text, doc)
        if new != text:
            path.write_text(new, encoding="utf-8")
        print("model_licence: paid_ok and paid_why written for every real_models row")
        doc = yaml.safe_load(new)
    rows = doc.get("real_models") or []
    print(collections.Counter(file_class(r) for r in rows))
    for r in rows:
        if not paid_ok_of(r):
            print("paid_ok false:", r["id"], file_class(r))
    sys.exit(0)
