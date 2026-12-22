"""Planet Labs' Pelican, the 30 cm-class imager on Planet's own bus (Pelican-1 to -11 in today's catalogue).

Metres, the app's axes for a satellite: the telescope's aperture on the Earth face (+Z), the two wings along X in the plane of the
-Y face with their cells on -Y, the separation ring on -X.

PUBLISHED: McDowell's GCAT (CC BY 4.0): maker and bus Planet ('Pelican'), 160 kg, 0.6 m across, a 3.0 m span, shape 'Box + 2 pan'
(its 2.3 m length is not followed: the render shows a near-cubic box).
READ OFF A PICTURE, LOOKED AT ONLY (Planet's render of Pelican on its Pelican product page; all rights reserved, nothing of it is in
the file; redrawn 23 Dec 2026 to follow it instead of pictures on a site whose terms forbid reuse): a near-cubic box of bare
aluminium plates with rows of screws; the Earth end a pale square frame round the telescope's wide round mouth, black baffle rings
stepping down inside to the secondary's spider; a black separation ring with a ring of bolts on a side face; a darker square patch
on another; two wings of two flat panels each, hinged in line out of opposite edges of one face, the panels' backs bare aluminium
with brackets, notches at their corners and a round fitting in the middle of the outer ones. The cell side is not shown: dark cells
filling it are OURS.
OURS (not published): the box's 0.6 x 0.6 x 0.45 m, the mouth's 0.23 m radius and the baffles, the panels' 0.62 x 0.56 m (four of
them and the box fill GCAT's 3.0 m), every fitting.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "planet-pelican"
BX, BY, BZ = 0.6, 0.6, 0.45
ALU = "#B9BEC5"
ALU2 = "#A2A8B0"
PALE = "#D9DCE0"
BLACK = "#16181C"
CELL = "#17203A"
LINE = "#3C4658"
DARK = "#2A2D33"


def panel(m, xc, s, pl, pw, outer):
    """A flat panel centred at x = xc in the plane y = -BY/2 - 0.03, its back (+Y) bare aluminium, its cells on -Y."""
    yb, t = -BY / 2 - 0.03, 0.025
    c = V(xc, yb, 0)
    m.add("panel-edge", "body", ALU2, box(c, (pl, t, pw), faces="xXzZ"))
    m.add("panel-back", "body", ALU, grid(c + V(0, t / 2, 0), (0, 0, 1), (1, 0, 0), pw, pl))           # faces +Y
    cells = cell_rects(-pl / 2 + 0.03, pl / 2 - 0.03, -pw / 2 + 0.03, pw / 2 - 0.03, 6, 5, 0.008)
    base, gc = inlay(c - V(0, t / 2, 0), (1, 0, 0), (0, 0, 1), -pl / 2, pl / 2, -pw / 2, pw / 2, [cells])  # faces -Y
    m.add("panel-line", "body", LINE, base)
    m.add("solar-panel", "solar-panel", CELL, gc)
    m.add("brackets", "body", ALU2, merge([box((xc - s * (pl / 2 - 0.0), yb + t / 2 + 0.012, z), (0.05, 0.024, 0.06)) for z in (-pw * 0.3, pw * 0.3)]))
    if outer:
        m.add("fitting", "body", PALE, frustum(c + V(0, t / 2, 0), c + V(0, t / 2 + 0.012, 0), 0.035, 0.03, 14))


def square_with_hole(z, half, r, seg):
    """The square face [-half, half]^2 at height z (facing +Z) with a round hole of radius r: quads from the circle out to the square."""
    P, F = [], []
    for i in range(seg):
        for a in (2 * math.pi * i / seg, 2 * math.pi * (i + 1) / seg):
            d = V(math.cos(a), math.sin(a), 0)
            P += [V(0, 0, z) + d * r, V(0, 0, z) + d * (half / max(abs(d[0]), abs(d[1])))]
        k = 4 * i
        F += [[k, k + 3, k + 2], [k, k + 1, k + 3]]
    return np.array(P), np.array(F, dtype=np.int64)


def build():
    m = Model(FILE_ID)
    # the box: bare aluminium faces, the four upright edges a darker trim
    m.add("box", "body", ALU, box((0, 0, 0), (BX, BY, BZ), faces="xXyz"))
    m.add("edges", "body", ALU2, merge([box((sx * (BX / 2 - 0.006), sy * (BY / 2 - 0.006), 0), (0.024, 0.024, BZ - 0.01)) for sx in (-1, 1) for sy in (-1, 1)]))
    # the darker patch on +Y, cut from the face's plane
    base, gp = inlay((0, BY / 2, 0), (0, 0, 1), (1, 0, 0), -BZ / 2, BZ / 2, -BX / 2, BX / 2,
                     [[(-0.12, 0.08, -0.14, 0.06)]])
    m.add("face-y", "body", ALU, base)
    m.add("patch", "body", ALU2, gp)
    # the Earth end (+Z): the pale square frame round the mouth, cut from one plane; black baffle rings stepping in; the spider and secondary
    z = BZ / 2
    m.add("mouth-frame", "body", PALE, square_with_hole(z, BX / 2, 0.23, 32))
    for i, (r, d) in enumerate(((0.23, 0.0), (0.2, 0.06), (0.17, 0.12), (0.14, 0.18))):
        m.add("baffle", "body", BLACK, frustum((0, 0, z - d), (0, 0, z - d - 0.06), r, r, 28, caps=False))
        if i < 3:
            m.add("baffle-step", "body", BLACK, disc((0, 0, z - d - 0.06), (0, 0, 1), r, 28, r_in=r - 0.03))
    m.add("mirror", "mirror", DARK, disc((0, 0, z - 0.24), (0, 0, 1), 0.14, 28))
    m.add("spider", "body", BLACK, merge([rod((0.13 * math.cos(a), 0.13 * math.sin(a), z - 0.1), (0, 0, z - 0.1), 0.006, 4) for a in (0.4, 0.4 + 2.09, 0.4 + 4.19)]))
    m.add("secondary", "body", ALU2, frustum((0, 0, z - 0.13), (0, 0, z - 0.07), 0.05, 0.04, 16))
    # the separation ring on -X with its bolts
    rc = V(-BX / 2, 0.02, 0)
    m.add("sep-ring", "body", BLACK, frustum(rc - V(0.004, 0, 0), rc - V(0.03, 0, 0), 0.2, 0.2, 32, caps=False))
    m.add("sep-ring", "body", BLACK, disc(rc - V(0.03, 0, 0), (-1, 0, 0), 0.2, 32, r_in=0.16))
    m.add("bolts", "body", ALU2, merge([box(rc - V(0.034, 0, 0) + V(0, 0.18 * math.cos(a), 0.18 * math.sin(a)), (0.01, 0.018, 0.018)) for a in np.linspace(0, 2 * math.pi, 16, endpoint=False)]))
    # the two wings, two panels each, hinged in line out of the -Y face's +X and -X edges
    pl, pw, g = 0.62, 0.56, 0.02
    for s in (-1, 1):
        x = s * (BX / 2 + g)
        for k in range(2):
            panel(m, x + s * pl / 2, s, pl, pw, outer=(k == 1))
            x += s * (pl + g)
        m.add("hinge", "body", DARK, merge([box((s * (BX / 2 + g / 2), -BY / 2 - 0.02, zz), (0.03, 0.03, 0.05)) for zz in (-0.24, 0.24)]))
    # the sky end (-Z): a bare plate with a star tracker
    tracker(m, (0.15, 0.15, -BZ / 2 - 0.005), (0.3, 0.3, -1), up=(1, 0, 0), r=0.03)
    return palette(m, {(None, "#1E2025"): BLACK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
