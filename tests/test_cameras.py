#!/usr/bin/env python3
"""A camera is on the page only with its rights; nothing third-party is asked for before a press (internal #670)."""
import copy
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import seo_cameras as s  # noqa: E402

doc = s.load()
assert s.check(doc) == []
for key, val in (("rights_url", ""), ("rights_words", ""), ("read", ""), ("image", "https://example.org/a.jpg"), ("image", "http://www.eso.org/a.jpg"), ("id", "other")):
    d = copy.deepcopy(doc)
    d["cameras"][0][key] = val
    assert s.check(d), key
assert doc["enabled"] is False and s.pages("https://www.spaceradar.ai") == [], "off: the pictures are months or years old (registry/cameras.yaml)"
s.load = lambda: {**doc, "enabled": True}
body = s.pages("https://www.spaceradar.ai")[0].body
assert "<img" not in body and "<iframe" not in body and ' src="http' not in body
assert body.count("Credit:") == len(doc["cameras"])
assert all(-90 < c["lat"] < 90 and c["zone"] for c in doc["cameras"])
js = (ROOT / "site/js/pages/cameras.js").read_text()
assert "no-referrer" in js and "fetch(" not in js and "localStorage" not in js
print(f"cameras: ok ({len(doc['cameras'])})")
