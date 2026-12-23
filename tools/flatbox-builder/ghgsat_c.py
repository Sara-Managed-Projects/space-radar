"""GHGSat-C1 to -C8, the methane imagers Space Flight Laboratory (UTIAS) built for GHGSat on its NEMO bus.

Metres, the app's axes for a satellite: the payload's lens tube on the Earth face (+Z), the long axis along Z, the cell faces on
+/-X, the top deck with its antenna module on +Y, the separation plate on -Y.

PUBLISHED: McDowell's GCAT (CC BY 4.0): maker UTIAS, bus 'Nemo-V1', 15 kg, 0.4 m long, 'Box'.
READ OFF A PICTURE, LOOKED AT ONLY (SFL's clean-room photograph of three GHGSat-C craft on its GHGSat-C1 mission page; all rights
reserved, nothing of it is in the file; redrawn 22 Dec 2026 to follow it instead of pictures on a site whose terms forbid reuse): a
box framed in bright aluminium rails; its two long faces covered by two rows of eight dark cells each with small yellow tabs; the end
face a black plate carrying a fat bright tube (the payload's lens, a red cover on it for the ground); a deck on top with a gold-foil
module and a black plate of four small gold patches standing at one end; a white plate under the box.
OURS (not published): the 0.3 x 0.2 m section (GCAT gives only the length; the photograph's proportions), the tube's 0.06 m radius
and 0.09 m reach, the cell counts' sizes, the module's size, every fitting.
No coplanar layers: each face's cells, tabs and plate are cut from one plane (flib.inlay).
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "ghgsat-c"
BX, BY, BZ = 0.3, 0.2, 0.4
RAIL = "#D5D9DE"
BLACK = "#1A1C20"
CELL = "#141B2E"
GAP = "#6B7078"
TAB = "#D9B43A"
SILVER = "#BFC5CC"
GOLD = "#C9A24A"
WHITE = "#E6E8E6"
LENS = "#0F1217"


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", BLACK, box((0, 0, 0), (BX - 0.03, BY - 0.03, BZ - 0.03)))
    # the twelve bright rails
    r, e = 0.014, []
    for sx in (-1, 1):
        for sy in (-1, 1):
            e.append(box((sx * (BX / 2 - r / 2), sy * (BY / 2 - r / 2), 0), (r, r, BZ)))
        for sz in (-1, 1):
            e.append(box((sx * (BX / 2 - r / 2), 0, sz * (BZ / 2 - r / 2)), (r, BY - 2 * r, r)))
    for sy in (-1, 1):
        for sz in (-1, 1):
            e.append(box((0, sy * (BY / 2 - r / 2), sz * (BZ / 2 - r / 2)), (BX - 2 * r, r, r)))
    m.add("rails", "body", RAIL, merge(e))
    # the long faces (+/-X): a plate cut into two rows of eight cells, a yellow tab at the corner of some, between the rails
    for s in (-1, 1):
        c = V(s * (BX / 2 - 0.004), 0, 0)
        u, v = (V(0, 1, 0), V(0, 0, 1)) if s > 0 else (V(0, 0, 1), V(0, 1, 0))     # u x v = the face's outward normal
        su, sv = (BY - 2 * r, BZ - 2 * r) if s > 0 else (BZ - 2 * r, BY - 2 * r)
        if s < 0:
            cells = cell_rects(-su / 2 + 0.006, su / 2 - 0.006, -sv / 2 + 0.006, sv / 2 - 0.006, 8, 2, 0.004)
            tabs = [(x1 - 0.012, x1 - 0.004, y0 + 0.004, y0 + 0.012) for x0, x1, y0, y1 in cells[::3]]
        else:
            cells = cell_rects(-su / 2 + 0.006, su / 2 - 0.006, -sv / 2 + 0.006, sv / 2 - 0.006, 2, 8, 0.004)
            tabs = [(x0 + 0.004, x0 + 0.012, y1 - 0.012, y1 - 0.004) for x0, x1, y0, y1 in cells[::3]]
        base, gt, gc = inlay(c, u, v, -su / 2, su / 2, -sv / 2, sv / 2, [tabs, cells])
        m.add("face-plate", "body", GAP, base)
        add_some(m, "tabs", "body", TAB, gt)
        add_some(m, "solar-panel", "solar-panel", CELL, gc)
    # the Earth end (+Z): a black plate, the lens tube with a dark lens inside its bright rim, the small auxiliary camera
    zc = BZ / 2 - 0.004
    m.add("end-plate", "body", BLACK, grid((0, 0, zc), (1, 0, 0), (0, 1, 0), BX - 2 * r, BY - 2 * r))
    lc = V(0.03, -0.005, zc)
    m.add("lens-tube", "body", SILVER, frustum(lc - V(0, 0, 0.01), lc + V(0, 0, 0.09), 0.06, 0.06, 24, caps=False))
    m.add("lens-rim", "body", SILVER, disc(lc + V(0, 0, 0.09), (0, 0, 1), 0.06, 24, r_in=0.045))
    m.add("lens", "mirror", LENS, disc(lc + V(0, 0, 0.09), (0, 0, 1), 0.045, 24))
    m.add("aux-camera", "body", SILVER, frustum((-0.1, 0.05, zc - 0.005), (-0.1, 0.05, zc + 0.03), 0.015, 0.015, 12))
    # the other end (-Z): a black plate with a GPS puck
    m.add("end-plate", "body", BLACK, grid((0, 0, -zc), (0, 1, 0), (1, 0, 0), BY - 2 * r, BX - 2 * r))
    m.add("gps", "body", WHITE, frustum((0.05, 0, -zc + 0.005), (0.05, 0, -zc - 0.012), 0.03, 0.028, 16))
    # the top deck (+Y): a bright plate, the gold-foil module and the black plate of four gold patches standing at its +Z end
    yc = BY / 2 - 0.004
    m.add("deck", "body", SILVER, grid((0, yc, 0), (0, 0, 1), (1, 0, 0), BZ - 2 * r, BX - 2 * r))
    mc = V(-0.05, yc + 0.03, 0.12)
    flib.blanket_box(m, "module-foil", mc, (0.16, 0.06, 0.1), (GOLD, "#B8913E", "#D6B25C"), faces="xXyz", seed=7, panels=(1, 1), crinkle=0.003)
    pc = mc + V(0.0, 0.0, 0.05 + 0.012)
    m.add("patch-plate", "body", BLACK, box(pc, (0.14, 0.06, 0.012), faces="xXyYz"))
    pts = [(-0.035, -0.012), (0.035, -0.012), (-0.035, 0.016), (0.035, 0.016)]
    base, gp = inlay(pc + V(0, 0, 0.006), (1, 0, 0), (0, 1, 0), -0.07, 0.07, -0.03, 0.03, [[(x - 0.012, x + 0.012, y - 0.01, y + 0.01) for x, y in pts]])
    m.add("patch-plate", "body", BLACK, base)
    m.add("patches", "body", GOLD, gp)
    # the white separation plate under the box (-Y)
    m.add("base-plate", "body", WHITE, box((0, -BY / 2 - 0.008, 0), (BX + 0.03, 0.016, BZ + 0.02)))
    return palette(m, {(None, "#1E2025"): BLACK, (None, "#2E3238"): BLACK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
