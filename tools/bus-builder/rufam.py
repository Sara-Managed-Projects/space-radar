"""Shared pieces for the Russian military LEO set (models/rumil-1, 2026-12-22): a box whose chosen faces carry flush cell fields, a whip, a flat strip wing."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402

AX = {"x": ((-1, 0, 0), (0, 0, 1), (0, 1, 0)), "X": ((1, 0, 0), (0, 1, 0), (0, 0, 1)), "y": ((0, -1, 0), (1, 0, 0), (0, 0, 1)),
      "Y": ((0, 1, 0), (0, 0, 1), (1, 0, 0)), "z": ((0, 0, -1), (0, 1, 0), (1, 0, 0)), "Z": ((0, 0, 1), (1, 0, 0), (0, 1, 0))}


def cellbox(m, c, size, cell_faces, wall, cells=(3, 3), cell=CELL, frame=SILVER_D, label="bus", crinkle=0.0):
    """A box: the faces in `cell_faces` are flush fields of cells, the others plain `wall`; a core 5 mm inside closes it."""
    c = V(c)
    sx, sy, sz = size
    plain = "".join(f for f in "xXyYzZ" if f not in cell_faces)
    if plain:
        m.add(label + "-wall", "body", wall, lib.box(tuple(c), size, faces=plain, crinkle=crinkle, seed=3))
    m.add(label + "-core", "body", BLACK, lib.box(tuple(c), (sx - 0.01, sy - 0.01, sz - 0.01)))
    dim = {"x": sx, "y": sy, "z": sz}
    for f in cell_faces:
        n, u, v = (V(a) for a in AX[f])
        half = dim[f.lower()] / 2
        su = abs(u @ V((sx, sy, sz)))
        sv = abs(v @ V((sx, sy, sz)))
        el, st = flush_field(tuple(c + n * half), tuple(u), tuple(v), su, sv, cells[0], cells[1], margin=0.02, gap=0.012)
        m.add(label + "-cells", "solar-panel", cell, el)
        m.add(label + "-cell-frame", "body", frame, st)


def whip(m, a, b, r=0.006, col=SILVER_D, label="whip"):
    m.add(label, "body", col, lib.rod(a, b, r, 5))


def strip_wing(m, x0, s, y, z, length, width, n_strips, gap, cells=(10, 2), cell=CELL, frame=SILVER_D, back=BLACK, label="strip"):
    """A wing of `n_strips` long parallel strips along X (side s), stacked in Z, cells facing +Y, on a spar."""
    th = 0.03
    tot = n_strips * width + (n_strips - 1) * gap
    m.add(label + "-spar", "body", GREY, lib.rod((x0, y - 0.1, z), (x0 + s * (length + 0.4), y - 0.1, z), 0.03, 6))
    for k in range(n_strips):
        zc = z - tot / 2 + width / 2 + k * (width + gap)
        xc = x0 + s * (0.4 + length / 2)
        m.add(label + "-back", "body", back, lib.box((xc, y, zc), (length, th, width), faces="xXyzZ"))
        el, st = flush_field((xc, y + th / 2, zc), (0, 0, 1), (1, 0, 0), width, length, cells[1], cells[0], margin=0.02, gap=0.015)
        m.add(label + "-cells", "solar-panel", cell, el)
        m.add(label + "-frame", "body", frame, st)


def panel_back(m, c, n, u, v, su, sv, t, nu=2, nv=2, sub="#3A3F48", frame="#9AA1AC"):
    """The back of a panel whose front is the field (c, u, v) with normal n: substrate tiles and an aluminium frame 5 mm off its back face, so a wing
    seen from behind shows its frame, hinge lines and tiles, not a black slab."""
    c, n = V(c), unit(V(n))
    el, st = flush_field(tuple(c - n * (t / 2 + 0.005)), tuple(v), tuple(u), sv, su, nv, nu, margin=0.04, gap=0.03)
    m.add("substrate", "body", sub, el)
    m.add("back-frame", "body", frame, st)


def quilt(m, size, faces, col, seam, cushion=0.35, crinkle=0.02, seed=0, c=(0, 0, 0), label="quilt"):
    """Blanket quilted into cushions on the chosen faces of a box: each cushion is subdivided so its crinkle puffs it, the seams stay on the plane."""
    for f in faces:
        n, u, v = (V(a) for a in AX[f])
        half = abs(n @ V(size)) / 2
        su, sv = abs(u @ V(size)), abs(v @ V(size))
        el, st = flush_field(tuple(V(c) + n * half), tuple(u), tuple(v), su, sv, max(1, round(su / cushion)), max(1, round(sv / cushion)),
                             margin=0.02, gap=0.025, crinkle=crinkle, seed=seed + ord(f), div=3)
        m.add(label, "foil", col, el)
        m.add(label + "-seams", "foil", seam, st)


def smallsat_detail(m, size, deck=GOLD, rail="#B9BEC6", seed=0, gps=True, thruster=True, tracker=True, mag=True):
    """The small parts every small satellite carries, for a box of `size` centred on the origin: four corner rails just outside the faces (running 1 cm
    past each end), a board on the +Z deck with a GPS patch, an antenna base and two sun sensors; on the -Z deck a star tracker with its baffle, a
    thruster nozzle, a magnetometer on a short boom; and taped edges on the -Z deck."""
    sx, sy, sz = size
    r = max(0.008, min(sx, sy) * 0.06)
    for ex in (-1, 1):
        for ey in (-1, 1):
            m.add("rail", "body", rail, lib.box((ex * (sx / 2 + r / 2 + 0.004), ey * (sy / 2 + r / 2 + 0.004), 0), (r, r, sz + 0.02)))
    pad(m, (0, 0, sz / 2), (0, 0, 1), (1, 0, 0), sx * 0.84, sy * 0.84, 0.006, deck, "top-board", role="foil")
    if gps:
        pad(m, (-sx * 0.18, sy * 0.15, sz / 2 + 0.006), (0, 0, 1), (1, 0, 0), sx * 0.26, sy * 0.26, 0.008, "#E6E2D8", "gps-patch", role="body")
    m.add("antenna-base", "body", GREY, lib.frustum((sx * 0.25, -sy * 0.2, sz / 2 + 0.006), (sx * 0.25, -sy * 0.2, sz / 2 + 0.03), 0.018, 0.014, 10))
    whip(m, (sx * 0.25, -sy * 0.2, sz / 2 + 0.03), (sx * 0.25, -sy * 0.2, sz / 2 + max(0.25, sz)), r=0.004)
    for k, (x, y) in enumerate(((sx * 0.3, sy * 0.3), (-sx * 0.3, -sy * 0.3))):
        m.add("sun-sensor", "body", "#1B1E3A", lib.box((x, y, sz / 2 + 0.012), (0.018, 0.018, 0.012)))
    if tracker:
        m.add("star-tracker", "body", "#2A2C31", lib.box((sx * 0.22, sy * 0.15, -sz / 2 - 0.02), (0.05, 0.05, 0.04)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((sx * 0.22, sy * 0.15, -sz / 2 - 0.04), (sx * 0.22, sy * 0.15, -sz / 2 - 0.09), 0.02, 0.032, 12, caps=False))
    if thruster:
        m.add("thruster-mount", "body", "#8F97A3", lib.frustum((-sx * 0.2, 0, -sz / 2), (-sx * 0.2, 0, -sz / 2 - 0.015), 0.028, 0.028, 10))
        m.add("thruster", "body", "#5A606A", lib.frustum((-sx * 0.2, 0, -sz / 2 - 0.015), (-sx * 0.2, 0, -sz / 2 - 0.05), 0.01, 0.022, 10, caps=False))
    if mag:
        m.add("mag-boom", "body", SILVER_D, lib.rod((sx * 0.1, -sy * 0.3, -sz / 2), (sx * 0.1, -sy * 0.3, -sz / 2 - 0.18), 0.004, 5))
        m.add("magnetometer", "body", "#C9CDD3", lib.box((sx * 0.1, -sy * 0.3, -sz / 2 - 0.195), (0.025, 0.025, 0.03)))
    pad(m, (0, 0, -sz / 2), (0, 0, -1), (1, 0, 0), sx * 0.9, sy * 0.9, 0.004, SILVER_FOIL, "aft-blanket", role="foil")


def side_panels(m, size, pl, pw, n=1, z=0.0, cells=(3, 4), cell=CELL, frame=SILVER_D, back=BLACK, sides=(-1, 1)):
    """Deployed panels hinged at the box's +/-X edges: n panels of pl (along X) x pw (along Z) per side, cells facing +Y, closed backs with substrate tiles and a frame, hinge blocks."""
    sx = size[0]
    for s in sides:
        x = s * (sx / 2 + 0.03)
        for i in range(n):
            xc = x + s * (pl / 2 + i * (pl + 0.03))
            m.add("panel-back", "body", back, lib.box((xc, 0, z), (pl, 0.025, pw), faces="xXyzZ"))
            el, st = flush_field((xc, 0.0125, z), (0, 0, 1), (1, 0, 0), pw, pl, cells[1], cells[0], margin=0.02, gap=0.015)
            m.add("cells", "solar-panel", cell, el)
            m.add("cell-frame", "body", frame, st)
            panel_back(m, (xc, 0, z), (0, 1, 0), (0, 0, 1), (1, 0, 0), pw, pl, 0.025, max(1, round(pw / 0.5)), max(1, round(pl / 0.5)))
            hx = x + s * (i * (pl + 0.03)) - s * 0.015
            for k in (-1, 1):
                m.add("hinge", "body", GREY, lib.box((hx, -0.03, z + k * pw * 0.3), (0.03, 0.03, 0.05)))
