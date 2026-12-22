"""CAS500, KARI's Compact Advanced Satellite 500 standard bus (forge #174, families): the shared parts of cas500_1.py, cas500_3.py and
cas500_4.py. The payloads differ, so each has a file of its own.

Metres, the app's axes for a satellite: the payload to the Earth (+Z), the four panels spread round the sky end, their cells on -Z.

PUBLISHED (Gunter's Space Page, CAS500-1, 2 and CAS500-3, 4; KARI): about 500 kg; four deployable fixed solar arrays and batteries;
CAS500-1 and -2 carry the AEISS-C imager (0.5 m panchromatic).
READ OFF PICTURES, LOOKED AT ONLY (KARI's renditions as Gunter's Space Page prints them; not free, in no file): a box wrapped in gold
blanket with its upright edges cut off at an angle (drawn square here), small cell patches on its faces; four rectangular panels with
white backs spread like a cross from the sky end on thin struts; thruster and antenna fittings round the Earth end.
OURS (not published): every size: the 1.1 x 1.1 x 1.0 m box, the 1.0 x 0.8 m panels and their 35 degree lean.
No coplanar layers: the patches and fittings stand clear of the crinkled blanket and each panel's cell face is cut flush.
"""
import math
import flib
from flib import *  # noqa: F401,F403

B, H = 1.1, 1.0
WHITE = "#E4E6E3"
SILVER = "#C3C8CE"
DARK = "#2A2D33"
CELL = "#24345A"


def bus(m, seed):
    flib.blanket_box(m, "body-foil", (0, 0, 0), (B, B, H), FOIL_GOLD, faces="xXyYzZ", seed=seed, panels=(2, 2))
    # small cell patches on two faces, held off the blanket with their sides
    for s in (-1, 1):
        m.add("patches", "solar-panel", CELL, box((s * (B / 2 + 0.04), 0.15, -0.2), (0.02, 0.35, 0.25), faces="xXyYzZ"))
    # four panels spread like a cross from the sky end, opening 35 degrees towards the sky, white backs, cells on the sky side
    lean = math.radians(35)
    for k in range(4):
        a = math.radians(90 * k)
        out = V(math.cos(a), math.sin(a), 0)
        side = V(-math.sin(a), math.cos(a), 0)
        root = out * (B / 2 + 0.1) + V(0, 0, -H / 2 + 0.05)
        along = unit(out * math.cos(lean) - V(0, 0, math.sin(lean)))
        L, W = 1.0, 0.8
        c = root + along * (L / 2)
        n = unit(np.cross(along, side))          # the panel's normal; turned to the sky side below
        if n[2] > 0:
            n = -n
        u, v = (along, side) if np.dot(np.cross(along, side), n) > 0 else (side, along)
        su, sv = (L, W) if u is along else (W, L)
        cm, lm, bm = flush_cells(c + n * 0.012, u, v, su, sv, (4, 5) if u is along else (5, 4), 0.012, 0.03)
        m.add("cells", "solar-panel", CELL, cm)
        m.add("panel-lines", "body", "#3A3F48", merge([lm, bm]))
        Rm = np.column_stack([u, v, np.cross(u, v)])
        m.add("panel-back", "body", WHITE, box(c, (su, sv, 0.024), Rm, faces="xXyYz"))
        m.add("struts", "body", SILVER, merge([rod(out * (B / 2 + 0.01) + V(0, 0, -H / 2 + 0.3) + side * w, c + side * w * 1.6, 0.008, 4) for w in (-0.12, 0.12)]))
    # fittings round the Earth end: four thruster pods on short legs
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (B / 2 + 0.05), sy * (B / 2 - 0.15), H / 2 - 0.1)
            m.add("pods", "body", SILVER, box(p, (0.08, 0.08, 0.12)))
            m.add("pod-nozzles", "body", DARK, frustum(p + V(0, 0, 0.06), p + V(0, 0, 0.13), 0.02, 0.035, 8, caps=False))
    m.add("adapter", "body", DARK, frustum((0, 0, -H / 2 - 0.02), (0, 0, -H / 2 - 0.08), 0.2, 0.19, 20, caps=False))
    flib.tracker_clear(m, (0.35, -0.35, -H / 2 - 0.04), (0.3, -0.3, -1), up=(1, 0, 0), r=0.035)


def finish_palette(m):
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK})
