#!/usr/bin/env python3
"""The pictures of every model in the catalog, rendered once per file: a three-quarter hero and three more angles.

    python3 models/tools/render-media.py --public ~/code/space-radar --catalog models-catalog.json \\
        --out ~/space-radar-handoff/models-media [--only hubble,xrism] [--force] [--batch 4]

HOW. The public repository's own contact sheet (tools/shape-sheet.html, drawn in headless Chrome by tools/cdp.mjs on the
GPU, or by tools/sheet-png.mjs with --gl swiftshader) draws each .glb in the look the app gives it (the physically based look for rows marked `look: pbr`, the toon
look for the rest), from four set directions. This script serves the public checkout on a port of its own, asks for
a sheet of `--batch` models (one row of four cells each), cuts the cells out and writes, per model, under <out>/<id>/:

    hero.webp      the three-quarter view, 960 px square, cut round the model (the card, the page's first picture, the share card's art)
    thumb.webp     the hero at 480 px (the grid)
    angle-1.webp   the side, angle-2.webp the far three-quarter, angle-3.webp from above (960 px)
    hero.avif      the hero again as AVIF (the page's <picture> offers it first)
    card.jpg       1200x630: the hero on the right of a dark band, the art under the share card (share-cards.mjs)

ONLY WHAT CHANGED is drawn again: <out>/hashes.json keeps the SHA-256 of the .glb each set was drawn from (the
catalog's `sha256`), so a new model or a rebuilt file costs one sheet and the other two hundred cost nothing.
--force draws everything again. Kills only the server it started.
"""

from __future__ import annotations

import argparse
import json
import shutil
import socket
import subprocess
import sys
import tempfile
import time
import urllib.parse
from pathlib import Path

from PIL import Image

CELL = 1100   # drawn; each picture is then cut to its content and written at OUT px
OUT = 960
BG = (11, 14, 20)
VIEWS = (("hero", "35,18"), ("angle-1", "100,6"), ("angle-2", "215,14"), ("angle-3", "20,64"))
ZOOMS = ("0.9", "0.5")  # the first try, and the one for a model that touched the edge of its cell at the first
FILES = ("hero.webp", "thumb.webp", "angle-1.webp", "angle-2.webp", "angle-3.webp", "hero.avif", "card.jpg")


def free_port() -> int:
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def draw_key(m: dict) -> str:
    """What a set was drawn from: the file's hash, and the nodes left out (a model whose `picture_hide` changed is drawn again)."""
    return m["sha256"] + ("+hide:" + ",".join(m["picture_hide"]) if m.get("picture_hide") else "")


def sheet_url(port: int, models: list[dict], look: str, zoom: str) -> str:
    cells, views, zooms = [], [], []
    for m in models:
        for _name, v in VIEWS:
            # `!a+b` hides the nodes of those names in the picture (the catalog's `picture_hide`, from the registry row): the launcher's fairing round Sputnik 1, the berth beside the Canadarm
            hide = "+".join(m.get("picture_hide") or [])
            cells.append(f"file:{m['file']}@{m['class']}" + (f"!{hide}" if hide else ""))
            views.append(v)
            zooms.append(zoom)
    q = {"m": ",".join(cells), "cell": str(CELL), "cols": str(len(VIEWS)), "view": ";".join(views),
         "zoom": ",".join(zooms), "aim": "1"}
    if look == "pbr":
        q["look"] = "pbr"
    return f"http://127.0.0.1:{port}/tools/shape-sheet.html?" + urllib.parse.urlencode(q, safe=",:;@")


def content_box(im: Image.Image) -> tuple[int, int, int, int] | None:
    """The box round every pixel that is not the sheet's ground, or None for an empty cell."""
    from PIL import ImageChops
    diff = ImageChops.difference(im, Image.new("RGB", im.size, BG)).convert("L").point(lambda v: 255 if v > 10 else 0)
    return diff.getbbox()


def framed(im: Image.Image) -> Image.Image | None:
    """The cell cut to a square round its content with a margin, at OUT px; None when the model touches the edge."""
    box = content_box(im)
    if not box:
        return None
    x0, y0, x1, y1 = box
    if x0 <= 1 or y0 <= 1 or x1 >= im.width - 1 or y1 >= im.height - 1:
        return None
    side = int(max(x1 - x0, y1 - y0) * 1.16) + 8
    cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
    sq = Image.new("RGB", (side, side), BG)
    sq.paste(im.crop((cx - side // 2, cy - side // 2, cx - side // 2 + side, cy - side // 2 + side)), (0, 0))
    return sq.resize((OUT, OUT), Image.LANCZOS)


def write_set(sheet: Image.Image, row: int, folder: Path) -> bool:
    """Writes the model's pictures from its row of the sheet; False (nothing written) if a view touched the edge."""
    cells = {}
    for col, (name, _v) in enumerate(VIEWS):
        box = (col * CELL, row * CELL, (col + 1) * CELL, (row + 1) * CELL)
        im = framed(sheet.crop(box).convert("RGB"))
        if im is None:
            return False
        cells[name] = im
    folder.mkdir(parents=True, exist_ok=True)
    for name, im in cells.items():
        im.save(folder / f"{name}.webp", "WEBP", quality=82, method=6)
    hero = cells["hero"]
    hero.resize((OUT // 2, OUT // 2), Image.LANCZOS).save(folder / "thumb.webp", "WEBP", quality=80, method=6)
    hero.save(folder / "hero.avif", "AVIF", quality=60)
    card = Image.new("RGB", (1200, 630), BG)
    card.paste(hero.resize((630, 630), Image.LANCZOS), (1200 - 630 - 20, 0))
    card.save(folder / "card.jpg", "JPEG", quality=86, optimize=True, progressive=True)
    return True


PROBE = """
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const t0 = Date.now();
while (!window.__ready && !window.__err && Date.now() - t0 < 300000) await wait(200);
if (!window.__ready) return { ready: false, err: String(window.__err || 'timed out') };
return window.__sheet;"""


def run_group(cmd: list[str], timeout: int) -> subprocess.CompletedProcess:
    """Runs cmd in a process group of its own, so a timeout ends the browser it started too (and only that)."""
    import os
    import signal
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, start_new_session=True)
    try:
        out, err = p.communicate(timeout=timeout)
    except subprocess.TimeoutExpired:
        os.killpg(p.pid, signal.SIGKILL)
        out, err = p.communicate()
        return subprocess.CompletedProcess(cmd, 124, out, f"timed out after {timeout} s")
    return subprocess.CompletedProcess(cmd, p.returncode, out, err)


def draw(a, public: Path, url: str, png: Path, tmp: Path) -> subprocess.CompletedProcess:
    """The sheet as a PNG. --gl swiftshader is exactly tools/sheet-png.mjs (software GL, the same on every machine);
    --gl gpu runs the same page and probe through tools/cdp.mjs on the machine's GPU, many times faster on a laptop."""
    if a.gl == "swiftshader":
        return run_group([a.node, str(public / "tools" / "sheet-png.mjs"), url, str(png)], a.timeout)
    probe = tmp / "probe.js"
    probe.write_text(PROBE)
    r = run_group([a.node, str(public / "tools" / "cdp.mjs"), url, str(probe), "--width=1100", "--height=800", "--gl=gpu"], a.timeout)
    if r.returncode == 0:
        try:
            val = json.loads(r.stdout)
            png.write_bytes(__import__("base64").b64decode(val["dataUrl"].split(",", 1)[1]))
        except (ValueError, KeyError, TypeError) as e:
            return subprocess.CompletedProcess(r.args, 1, r.stdout, f"the sheet did not render: {e}: {r.stdout[:200]}")
    return r


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--public", required=True, help="a checkout of the public repository (its tools/ and site/)")
    ap.add_argument("--catalog", required=True, help="models-catalog.json (pages/scripts/models_catalog.py --out)")
    ap.add_argument("--out", required=True, help="the media folder (one folder per model id)")
    ap.add_argument("--only", default="", help="comma-separated ids")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--batch", type=int, default=1, help="models per sheet (one keeps a sheet small enough for any GPU)")
    ap.add_argument("--timeout", type=int, default=900, help="seconds a sheet may take before it counts as failed")
    ap.add_argument("--node", default="node")
    ap.add_argument("--gl", choices=("gpu", "swiftshader"), default="swiftshader", help="swiftshader: tools/sheet-png.mjs as it is (the default, the same on every machine); gpu: faster where headless Chrome gets a GPU context")
    a = ap.parse_args(argv)

    public, out = Path(a.public).expanduser().resolve(), Path(a.out).expanduser().resolve()
    cat = json.loads(Path(a.catalog).read_text(encoding="utf-8"))
    out.mkdir(parents=True, exist_ok=True)
    hashes_path = out / "hashes.json"
    hashes = json.loads(hashes_path.read_text()) if hashes_path.is_file() else {}
    only = {x for x in a.only.split(",") if x}

    todo = []
    for m in cat["models"]:
        if only and m["id"] not in only:
            continue
        done = all((out / m["id"] / f).is_file() for f in FILES)
        if a.force or not done or hashes.get(m["id"]) != draw_key(m):
            todo.append(m)
    print(f"{len(todo)} of {len(cat['models'])} models to draw")
    if not todo:
        return 0

    port = free_port()
    server = subprocess.Popen([sys.executable, str(public / "tools" / "serve.py"), str(public), str(port)],
                              stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    tmp = Path(tempfile.mkdtemp(prefix="models-media-"))
    failed = []
    try:
        time.sleep(1.0)
        for zoom in ZOOMS:
            retry = []
            for look in ("pbr", "toon"):
                group = [m for m in todo if m["look"] == look]
                for i in range(0, len(group), a.batch):
                    batch = group[i:i + a.batch]
                    png = tmp / "sheet.png"
                    png.unlink(missing_ok=True)
                    t0 = time.time()
                    r = draw(a, public, sheet_url(port, batch, look, zoom), png, tmp)
                    if r.returncode != 0 or not png.is_file():
                        print(f"  FAILED {[m['id'] for m in batch]}: {(r.stderr or r.stdout).strip()[:300]}", flush=True)
                        failed += [m["id"] for m in batch]
                        continue
                    sheet = Image.open(png).convert("RGB")
                    for row, m in enumerate(batch):
                        if write_set(sheet, row, out / m["id"]):
                            hashes[m["id"]] = draw_key(m)
                        else:
                            retry.append(m)
                    hashes_path.write_text(json.dumps(hashes, indent=1, sort_keys=True) + "\n")
                    print(f"  {look} zoom {zoom}: {', '.join(m['id'] for m in batch)} ({time.time() - t0:.0f} s)", flush=True)
            todo = retry
            if not todo:
                break
        failed += [m["id"] for m in todo]
    finally:
        server.terminate()
        try:
            server.wait(timeout=5)
        except subprocess.TimeoutExpired:
            server.kill()
        shutil.rmtree(tmp, ignore_errors=True)
    if failed:
        print(f"{len(failed)} failed: {', '.join(failed)}")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
