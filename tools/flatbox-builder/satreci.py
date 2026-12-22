"""Satrec Initiative's SI-200 and SI-300 buses (forge #174, families): the shared parts of dubaisat_1.py and si_300.py.

Metres, the app's axes for a satellite: the camera to the Earth (+Z), the panels hinged at the sky end, opening towards the sky,
their cells on the sky side.

READ OFF PICTURES (MBRSC's and EIAST's CAD renderings on Wikimedia Commons, CC BY-SA 3.0: File:DubaiSat-1.jpg, File:DubaiSat-2.jpg;
looked at, not copied into any file): a six-sided body in pale blue-silver panels with bolted seams and gold corner fittings; flat
black panels hinged at the sky end of the body's faces; the camera's dark barrel at the Earth end on a ring of struts.
No coplanar layers: the faces' seams are cut flush (flib.flush_field), the fittings stand clear.
"""
import math
import flib
from flib import *  # noqa: F401,F403

SILVER = "#B7C4D3"
SEAM = "#8E9AA8"
GOLD = "#C9A24A"
DARK = "#2A2D33"
PANEL = "#1B1E24"
CELL = "#1A1F2B"


def body(m, R, Hb, col=SILVER, seam=SEAM):
    """The six-sided body, corner radius R, height Hb, centred on the origin; each upright face cut into two tiles by a seam."""
    ap = R * math.cos(math.pi / 6)
    tiles, seams = [], []
    for i in range(6):
        a = math.radians(30 + 60 * i)
        n = V(math.cos(a), math.sin(a), 0)
        u = V(-math.sin(a), math.cos(a), 0)
        el, st = flush_field(n * ap, u, V(0, 0, 1), R, Hb, 1, 2, margin=0.012, gap=0.012)
        tiles.append(el); seams.append(st)
    m.add("body", "body", col, merge(tiles))
    m.add("body-seams", "body", seam, merge(seams))
    m.add("body", "body", col, merge([disc((0, 0, s * Hb / 2), (0, 0, s), R, 6) for s in (-1, 1)]))
    # gold fittings at the corners of both ends, standing clear
    m.add("fittings", "foil", GOLD, merge([box(((R - 0.04) * math.cos(math.radians(60 * i)), (R - 0.04) * math.sin(math.radians(60 * i)), s * (Hb / 2 + 0.03)), (0.07, 0.07, 0.05))
                                           for i in range(6) for s in (-1, 1)]))
    return ap


def body_blanket(m, R, Hb, tones, seed=1, end_col=None):
    """The six-sided body wrapped in rumpled blanket (Goktürk-2's copper), each upright face its own sheet; the ends flat."""
    ap = R * math.cos(math.pi / 6)
    for i in range(6):
        a0, a1 = math.radians(60 * i), math.radians(60 * (i + 1))
        p0, p1 = V(R * math.cos(a0), R * math.sin(a0), 0), V(R * math.cos(a1), R * math.sin(a1), 0)
        out = V(math.cos(math.radians(30 + 60 * i)), math.sin(math.radians(30 + 60 * i)), 0)
        m.add("body-blanket", "foil", tones[i % len(tones)], quad(p0 + V(0, 0, -Hb / 2), p1 + V(0, 0, -Hb / 2), p1 + V(0, 0, Hb / 2), p0 + V(0, 0, Hb / 2), 4, 6,
                                                                crinkle=0.03, seed=seed + i, outward=out))
    m.add("body-ends", "foil", end_col or tones[0], merge([disc((0, 0, s * Hb / 2), (0, 0, s), R, 6) for s in (-1, 1)]))
    return ap


def panels(m, R, Hb, faces, L, W, lean_deg, cells, cell_col=CELL, line_col="#2C313B", back_col=PANEL, struts=False):
    """Flat panels hinged at the sky-end edge of the named faces (0..5), opening `lean_deg` from the body's axis towards the sky side."""
    ap = R * math.cos(math.pi / 6)
    lean = math.radians(lean_deg)
    for i in faces:
        a = math.radians(30 + 60 * i)
        out = V(math.cos(a), math.sin(a), 0)
        side = V(-math.sin(a), math.cos(a), 0)
        hinge = out * (ap + 0.03) + V(0, 0, -Hb / 2)
        along = unit(out * math.sin(lean) - V(0, 0, math.cos(lean)))
        c = hinge + along * (L / 2 + 0.04)
        n = unit(np.cross(along, side))
        if np.dot(n, out) < 0:
            n = -n                      # cells face outward and skyward
        u, v = (along, side) if np.dot(np.cross(along, side), n) > 0 else (side, along)
        su, sv = (L, W) if u is along else (W, L)
        cm, lm, bm = flush_cells(c + n * 0.011, u, v, su, sv, cells if u is along else cells[::-1], 0.01, 0.025)
        m.add("cells", "solar-panel", cell_col, cm)
        m.add("panel-lines", "body", line_col, merge([lm, bm]))
        Rm = np.column_stack([u, v, np.cross(u, v)])
        m.add("panel-back", "body", back_col, box(c, (su, sv, 0.022), Rm, faces="xXyYz"))
        if struts:      # a tripod of struts from the body's side to the panel's back
            foot = out * (ap - 0.3) + V(0, 0, -Hb / 2 - 0.01)
            m.add("panel-struts", "body", "#8A9099", merge([rod(foot + side * k * 0.2, c - n * 0.012 + side * k * W * 0.2, 0.012, 4) for k in (-1, 1)]))
        m.add("hinges", "foil", GOLD, merge([box(hinge + side * k * W * 0.3 + along * 0.02, (0.06, 0.06, 0.06)) for k in (-1, 1)]))


def camera(m, Hb, r, length, strut_r, plate_r=None, struts=True):
    """The camera's dark barrel standing off the Earth end on six struts; on SI-300 a flat grey baffle plate round its mouth."""
    z0 = Hb / 2 + (0.06 if struts else 0.03)
    if not struts:      # set straight onto the end in a short dark collar
        m.add("barrel-collar", "body", DARK, frustum((0, 0, Hb / 2), (0, 0, z0 + 0.05), r * 1.18, r * 1.04, 24, caps=False))
    m.add("barrel", "body", "#2B2E34", frustum((0, 0, z0), (0, 0, z0 + length), r, r, 24, caps=False))
    m.add("barrel-base", "body", DARK, disc((0, 0, z0), (0, 0, -1), r, 24))
    m.add("mouth", "mirror", "#0E1116", disc((0, 0, z0 + length - 0.05), (0, 0, 1), r * 0.92, 24))
    if struts:
        m.add("struts", "body", "#4A4F57", merge([rod((strut_r * math.cos(t), strut_r * math.sin(t), Hb / 2 + 0.01), (r * 1.15 * math.cos(t + 0.6), r * 1.15 * math.sin(t + 0.6), z0 + length * 0.7), 0.014, 4)
                                                for t in [k * math.pi / 3 for k in range(6)]]))
    if plate_r:
        m.add("baffle-plate", "body", "#9AA1AB", frustum((0, 0, z0 + length), (0, 0, z0 + length + 0.02), plate_r, plate_r, 28, caps=False))
        m.add("baffle-plate", "body", "#9AA1AB", merge([disc((0, 0, z0 + length + d), (0, 0, s), plate_r, 28, r_in=r * 1.02) for d, s in ((0.0, -1), (0.02, 1))]))
        m.add("barrel-lip", "body", "#2B2E34", frustum((0, 0, z0 + length), (0, 0, z0 + length + 0.02), r, r, 24, caps=False))


def finish_palette(m):
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK})
