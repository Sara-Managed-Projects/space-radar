"""Shared parts for lane A's redrawn forms (models/redraw-a, 22 Dec 2026): a low-orbit box of GCAT's size class, built here in code
with no picture followed. Z from 0 (the far face, the adapter) to BZ (the Earth face); the wings along X, the cells to +Y."""
import flib
from flib import *  # noqa: F401,F403
import cn_clear  # noqa: E402

WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
BLACKLENS = "#0B0D10"
CELL = "#22305F"
FOLD = {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#C9C6BC"): WHITE,
        (None, "#3A3F48"): DARK, (None, "#9AA3B2"): GREY, (None, "#33373F"): DARK, (None, "#24272D"): DARK}


def leo_box(m, BX, BY, BZ, foil=None, seed=1, rad=-1, panels=3, plen=1.1, pw=1.0, wing_z=None, yoke=0.35, cells=(4, 5), rails=True,
            ring_r=0.48, wings=True):
    """A blanketed box with a white radiator on the `rad` (+1/-1) Y face, edge rails, the adapter ring and four thrusters on the far face,
    two omnis, two wings of `panels` panels."""
    foil = foil or FOIL_GOLD
    bc = V(0, 0, BZ / 2)
    m.add("structure", "body", DARK, box(bc, (BX - 0.02, BY - 0.02, BZ - 0.02)))
    faces = "xX" + ("Y" if rad < 0 else "y") + "z"
    blanket_box(m, "blanket", bc, (BX, BY, BZ), foil, faces=faces, seed=seed, cut=0.18, crinkle=0.018)
    m.add("radiator", "body", WHITE, box(V(0, rad * (BY / 2 + 0.01), BZ / 2), (BX - 0.1, 0.02, BZ - 0.1)))
    m.add("radiator-lines", "body", GREY, merge([box(V(-BX / 2 + BX * k / 5, rad * (BY / 2 + 0.022), BZ / 2), (0.012, 0.01, BZ - 0.12)) for k in range(1, 5)]))
    if rails:
        e = 0.035
        r = [cn_clear.rail((sx * BX / 2, sy * BY / 2, BZ / 2), (e, e, BZ + e)) for sx in (-1, 1) for sy in (-1, 1)]
        r += [cn_clear.rail((0, sy * BY / 2, z), (BX + e, e, e)) for sy in (-1, 1) for z in (0, BZ)]
        r += [cn_clear.rail((sx * BX / 2, 0, z), (e, BY + e, e)) for sx in (-1, 1) for z in (0, BZ)]
        m.add("frame", "body", GREY, merge(r))
    m.add("adapter", "body", GREY, frustum((0, 0, -0.005), (0, 0, -0.16), ring_r, ring_r - 0.02, 28, caps=False))
    m.add("adapter-flange", "body", GREY, disc((0, 0, -0.16), (0, 0, -1), ring_r + 0.02, 28, r_in=ring_r - 0.07))
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (BX / 2 - 0.12), sy * (BY / 2 - 0.12), -0.01)
            m.add("thruster", "body", GREY, frustum(p, p + V(0, 0, -0.09), 0.02, 0.04, 8, caps=False))
    m.add("omni", "body", WHITE, merge([rod((sx * (BX / 2 - 0.1), 0.3 * sx, -0.01), (sx * (BX / 2 - 0.1), 0.3 * sx, -0.4), 0.01, 4) for sx in (-1, 1)]))
    if wings:
        zw = BZ * 0.55 if wing_z is None else wing_z
        for sgn in (-1, 1):
            array_wing(m, sgn, sgn * BX / 2, panels, plen, pw, cells, yoke=yoke, cell_col=CELL, frame_col="#2A2D33", back_col=DARK,
                       line_col="#9AA3B2", z=zw, gap=0.04)


def sar_plate(m, c, su, sv, n=(0, 0, 1), u=(1, 0, 0), tiles=(8, 2), col="#D9DCDF", line=GREY, label="sar"):
    """A flat radar antenna: a pale plate cut into tiles (flush lines), on the `n` side, su along u."""
    c, n, u = V(c), unit(V(n)), unit(V(u))
    v = np.cross(n, u)
    R = np.column_stack([u, v, n])
    m.add(label + "-back", "body", DARK, box(c - n * 0.036, (su - 0.01, sv - 0.01, 0.06), R))
    cl, ln, _ = flib.flush_cells(c, u, v, su, sv, tiles, 0.015, 0.0)
    m.add(label, "body", col, cl)
    if ln is not None:
        m.add(label + "-line", "body", line, ln)
