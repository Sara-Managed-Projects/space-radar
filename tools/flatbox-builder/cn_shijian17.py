"""Shijian-17 (SJ-17), CAST's geostationary technology satellite of 2016 on the DFH-4S bus.

Metres, the app's axes: +Z the Earth deck, the wings along X, the cells to +Y.

PUBLISHED: bus DFH-4S, maker CAST, about 4,000 kg, two deployable arrays (Gunter's Space Page sj-17, 'Configuration: DFH-4S Bus');
McDowell's GCAT (CC BY 4.0, S41838): 3,000 kg, 4.0 m long, 2.0 m across, 10 m over the wings, 'Box+ 2 pan'.
READ OFF PICTURES, LOOKED AT ONLY: the render on Gunter's Space Page sj-17 (sj-17__1, CNTV, copyright held by its owner): a squat box in gold
blanket with small boxes and fittings on its walls and a large dark round port on one wall; on the deck a big white rounded antenna shell
with a lattice of seams, tilted, on a short frame; two wings of two near-square panels, each wing on a long thin V of struts.
OURS (not published): the box's 2.0 x 2.2 x 2.0 m, the shell's 2.1 m and its tilt, the port's 0.75 m, the panels' 1.6 m width (the length
from GCAT's 10 m span), the small fittings and their places.
"""
import math

import cn_geokit as k
from cn_geokit import V, palette, FOLDS, GOLD, GOLD_D

FILE_ID = "shijian-17"
SX, SY, SZ = 2.0, 2.2, 2.0
SPAN = 10.0


def build():
    m = k.Model(FILE_ID)
    zf = SZ / 2
    k.bus(m, SX, SY, SZ, foil=GOLD, seed=61, rad_tiles=(4, 5), engine_r=(0.08, 0.28, 0.6), ring=0.5, radiators=False)
    # the north and south walls are gold too in the render: blanket them, with a white radiator strip
    for sgn in (-1, 1):
        k.flib.blanket(m, "blanket", V(sgn * (SX / 2 + 0.02), 0, 0), (0, 1, 0) if sgn > 0 else (0, 0, 1), (0, 0, 1) if sgn > 0 else (0, 1, 0),
                       SY * 0.98 if sgn > 0 else SZ * 0.98, SZ * 0.98 if sgn > 0 else SY * 0.98, k.flib.FOIL_GOLD, seed=70 + sgn, cut=0.25, crinkle=0.02)
        m.add("osr", "body", k.WHITE_OSR, k.box((sgn * (SX / 2 + 0.04), -0.55, -0.2), (0.02, 0.7, 1.2)))
    k.deck(m, SX, SY, SZ, omnis=((-0.75, -0.85), (0.75, -0.85)), sensor=(0.0, -0.85))
    # the dark round port on the east wall
    m.add("port-ring", "body", k.SILVER_D, k.torus((0.1, SY / 2 + 0.05, 0.0), (0, 1, 0), 0.4, 0.04, 28, 4))
    m.add("port", "body", "#3A3F48", k.disc((0.1, SY / 2 + 0.06, 0.0), (0, 1, 0), 0.38, 28))
    # small fittings on the walls
    for (x, y, z, s) in ((-0.7, SY / 2 + 0.1, 0.6, (0.3, 0.2, 0.25)), (0.75, SY / 2 + 0.08, -0.6, (0.25, 0.16, 0.3)), (-0.6, -SY / 2 - 0.09, 0.5, (0.35, 0.18, 0.3)),
                         (0.6, -SY / 2 - 0.08, -0.5, (0.25, 0.16, 0.25))):
        m.add("fitting", "body", k.SILVER_D, k.box((x, y, z), s))
    # the large white antenna shell on the deck, on a short frame, tilted toward -Y
    c = V(0.0, 0.25, zf + 0.75)
    n = k.unit(V(0.0, -0.35, 1.0))
    u, v = k.lib.frame(n)
    prof = [(0.45 * (i / 6) ** 2, 1.05 * i / 6) for i in range(7)]
    shell = k.lib.lathe(c, -n, prof, 30)
    m.add("shell", "body", "#ECEDEF", (shell[0], shell[1][:, ::-1]))
    m.add("shell-in", "body", "#D2D5D8", k.lib.lathe(c + n * 0.01, -n, prof, 30))
    seams = [k.rod(c - n * 0.45 * (i / 6) ** 2 + (math.cos(t) * u + math.sin(t) * v) * 1.05 * i / 6, c - n * 0.45 * ((i + 1) / 6) ** 2 + (math.cos(t) * u + math.sin(t) * v) * 1.05 * (i + 1) / 6, 0.008, 5)
             for t in [j * math.pi / 4 for j in range(8)] for i in range(6)]
    seams += [k.torus(c - n * 0.45 * (i / 6) ** 2, -n, 1.05 * i / 6 + 0.004, 0.008, 28, 3) for i in (2, 4, 6)]
    m.add("shell-seam", "body", "#B9BEC6", k.merge(seams))
    m.add("shell-frame", "body", k.GREY, k.merge([k.rod(V(x, y, zf), c - n * 0.35 + V(x * 0.5, y * 0.5, 0), 0.03, 5) for (x, y) in ((-0.6, -0.5), (0.6, -0.5), (-0.6, 0.7), (0.6, 0.7))]))
    k.small_dish(m, "deck-dish", (0.75, -0.6, zf), (0.2, -0.3, 1), 0.2, post=0.2)
    k.wings(m, SX, SPAN, 2, 1.6, (7, 7), yoke=0.8, sada=0.3)
    return palette(m, {**FOLDS, (None, "#B9BEC6"): k.SILVER_D, (None, "#3A3F48"): k.BLACK})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
