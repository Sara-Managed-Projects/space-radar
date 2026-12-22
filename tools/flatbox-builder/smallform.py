"""A shared kit for the illustrative forms of the families' fifteenth pass (forge #174): a box in blanket with rails, body panels of
cells on chosen faces, an imager's barrel on the Earth face (+Z), trackers, antennas, a harness and the separation ring. Every part
is ours; the forms say so on their cards."""
import flib
from flib import *  # noqa: F401,F403

DARKS = {(None, "#1E2025"): "#2A2D33", (None, "#2E3238"): "#3A3F48", (None, "#9AA1AB"): "#B9BEC6", (None, "#1A2230"): "#2A2D33"}


def body(m, SX, SY, SZ, tones, seed, cell_faces="xX", cells=(4, 6), blanket_faces="yY"):
    """The core, its blanket on `blanket_faces`, panels of cells on `cell_faces` (x/X/y/Y), rails on the vertical edges."""
    m.add("core", "body", "#3A3F48", box((0, 0, 0), (SX, SY, SZ), faces="".join(f for f in "xXyYzZ" if f not in blanket_faces)))
    flib.blanket_box(m, "body-blanket", (0, 0, 0), (SX, SY, SZ), tones, faces=blanket_faces, seed=seed, cut=0.1, crinkle=0.016, panels=(2, 3))
    for f in cell_faces:
        ax = 0 if f in "xX" else 1
        s = 1 if f.isupper() else -1
        half = (SX if ax == 0 else SY) / 2
        c = V(s * (half + 0.004), 0, 0) if ax == 0 else V(0, s * (half + 0.004), 0)
        u = V(0, s, 0) if ax == 0 else V(-s, 0, 0)
        w = (SY if ax == 0 else SX) - 0.06
        el, st = flush_field(c, u, (0, 0, 1), w, SZ - 0.08, cells[0], cells[1], margin=0.015, gap=0.008)
        m.add("cells", "solar-panel", "#1C2236", el)
        m.add("cell-frame", "body", "#8E959F", st)
    m.add("rails", "body", "#B9BEC6", merge([box((sx * (SX / 2 + 0.008), sy * (SY / 2 + 0.008), 0), (0.016, 0.016, SZ), faces="xXyY") for sx in (-1, 1) for sy in (-1, 1)]))


def earth_face(m, SX, SY, SZ, barrel_r, barrel_h, x=0.0):
    """The imager's barrel with its sunshade lip and aperture, an X-band horn, a GPS patch, on +Z."""
    z = SZ / 2
    m.add("deck", "body", "#8E959F", box((0, 0, z + 0.006), (SX, SY, 0.012), faces="xXyYZ"))
    z += 0.012
    m.add("barrel", "body", "#2A2D33", frustum((x, 0, z), (x, 0, z + barrel_h), barrel_r, barrel_r, 16, caps=False))
    m.add("barrel-lip", "body", "#B9BEC6", frustum((x, 0, z + barrel_h), (x, 0, z + barrel_h + 0.02), barrel_r + 0.015, barrel_r + 0.015, 16, caps=False))
    m.add("aperture", "mirror", "#1A2230", disc((x, 0, z + barrel_h - 0.03), (0, 0, 1), barrel_r - 0.005, 16))
    hx = -SX / 2 + 0.08 if x >= 0 else SX / 2 - 0.08
    m.add("x-band", "body", "#EDEDE9", frustum((hx, SY / 2 - 0.08, z), (hx, SY / 2 - 0.08, z + 0.08), 0.025, 0.045, 10))
    m.add("gps", "body", "#EDEDE9", box((hx, -SY / 2 + 0.08, z + 0.01), (0.08, 0.08, 0.02), faces="xXyYZ"))


def sky_face(m, SX, SY, SZ, ring_r, tr=0.028):
    z = -SZ / 2
    m.add("sep-ring", "body", "#5A5F68", frustum((0, 0, z), (0, 0, z - 0.05), ring_r, ring_r, 18, caps=False))
    m.add("s-band", "body", "#EDEDE9", frustum((SX / 2 - 0.08, SY / 2 - 0.08, z), (SX / 2 - 0.08, SY / 2 - 0.08, z - 0.09), 0.025, 0.025, 8))
    flib.tracker_clear(m, (-SX / 2 + 0.1, -SY / 2 + 0.1, z - 0.03), (-0.3, -0.3, -1), up=(1, 0, 0), r=tr)
    flib.tracker_clear(m, (SX / 2 - 0.1, -SY / 2 + 0.1, z - 0.03), (0.3, -0.3, -1), up=(1, 0, 0), r=tr)


def wings(m, SX, SY, SZ, pw, ph, n, cells):
    """`n` panels out along each of +-X from yokes at mid-height, cells on -Y (towards the sun side of the form)."""
    for s in (-1, 1):
        x0 = s * (SX / 2 + 0.12)
        m.add("yoke", "body", "#8E959F", merge([rod((s * SX / 2, 0, zz), (x0, 0, 0), 0.016, 6) for zz in (-0.15, 0.15)]))
        for k in range(n):
            cx = x0 + s * (pw / 2 + k * (pw + 0.02))
            m.add("panel-back", "body", "#2A2D33", box((cx, 0.012, 0), (pw, 0.02, ph), faces="xXYzZ"))
            el, st = flush_field((cx, 0, 0), (1, 0, 0), (0, 0, 1), pw, ph, cells[0], cells[1], margin=0.02, gap=0.008)
            m.add("cells", "solar-panel", "#1C2236", el)
            m.add("cell-frame", "body", "#8E959F", st)
