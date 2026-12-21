"""Telesat LEO 3 (UTIAS Space Flight Laboratory, DEFIANT microsatellite platform), launched 18 July 2023 on Electron: Telesat's
stand-in demonstration satellite after the Phase 1 craft (LEO Vantage 1) was retired.

Metres, the app's axes: +Z the Earth face (the end with the gold horn cluster), the long axis along Z, the two deployed panels out
along +/-X with their cells toward +Y. The origin is the middle of the box.

PUBLISHED: 30 kg, 30 x 30 x 45 cm, the DEFIANT bus, a communications payload for Telesat Lightspeed testing (SFL mission page,
https://sflmissions.com/leo-3/; Telesat press release https://www.telesat.com/?p=6463); GCAT: 0.5 x 0.3 m, span 1.3 m, two panels.
READ OFF PICTURES, LOOKED AT ONLY: SFL's render of LEO 3 in orbit (sflmissions.com/wp-content/uploads/leo3-2.webp) and the mission
patch (leo3.webp): a bare-aluminium box with rows of screw heads at its edges, one broad face carrying two rows of four dark cells and
a round black port, one side and the anti-Earth end black, a small white grid radiator; two thin panels hinged along the long edges,
canted up like a shallow V, their cell faces dark with a copper rim and a pointed outer end; on the Earth end a cluster of long gold
conical horns of two sizes beside a silver payload box.
OURS (not published): the panels' 0.5 m reach (from the span), their 25 degree cant, the horns' count (five), sizes and tilt, the
payload box, the port, the radiator and every small part.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "telesat-leo-3"
SX, SY, SZ = 0.3, 0.3, 0.45
ALU = "#BFC5CC"
ALU_D = "#8F97A3"
DARK = "#24272D"
CELL = "#1C2333"
COPPER = "#B8693A"
GOLDH = "#C9A24A"
WHITE = "#E6E8E6"


def build():
    m = Model(FILE_ID)
    hx, hy, hz = SX / 2, SY / 2, SZ / 2
    # THE BOX: bare aluminium on +Y and +X, black on -Y, -X and the anti-Earth end, screw heads along the edges
    m.add("structure", "body", ALU, box((0, 0, 0), (SX, SY, SZ), faces="YXZ"))
    m.add("structure-black", "body", DARK, box((0, 0, 0), (SX, SY, SZ), faces="yxz"))
    m.add("edge", "body", ALU_D, merge([box((sx * (hx - 0.004), sy * (hy - 0.004), 0), (0.012, 0.012, SZ + 0.004)) for sx in (-1, 1) for sy in (-1, 1)]))
    screws = []
    for k in range(9):
        z = -hz + 0.03 + (SZ - 0.06) * k / 8
        for sx in (-1, 1):
            screws.append(box((sx * (hx - 0.012), hy + 0.002, z), (0.008, 0.004, 0.008)))
    m.add("screw", "body", ALU_D, merge(screws))
    # the +Y face: two rows of four dark cells, the round black port (a camera or sensor head)
    tiles = [grid((-0.055 + 0.11 * i, hy + 0.004, -0.09 + 0.06 * j), (0, 0, 1), (1, 0, 0), 0.052, 0.1) for i in range(2) for j in range(4)]
    m.add("solar-panel", "solar-panel", CELL, merge(tiles))
    m.add("port", "body", DARK, frustum((0.06, hy, 0.15), (0.06, hy + 0.02, 0.15), 0.028, 0.028, 14))
    m.add("port-ring", "body", ALU_D, torus((0.06, hy + 0.02, 0.15), (0, 1, 0), 0.03, 0.006, 14, 4))
    # the -X side: the white grid radiator; the anti-Earth end: a GPS patch, star tracker
    m.add("radiator", "body", WHITE, merge([box((-hx - 0.004, -0.06, -0.12 + 0.035 * k), (0.004, 0.1, 0.025)) for k in range(4)]))
    tracker(m, (0.06, -0.08, -hz), (0.3, -0.4, -1), up=(1, 0, 0), r=0.022)
    m.add("gps", "body", WHITE, box((-0.07, 0.06, -hz - 0.01), (0.07, 0.07, 0.02)))
    # THE TWO PANELS: hinged along the +Y face's long edges, out along +/-X and canted 25 degrees up toward +Y, a copper rim round the
    # dark cells, the outer end cut to a point
    cant = math.radians(25)
    reach = 0.56
    for sx in (-1, 1):
        hinge = V(sx * hx, hy - 0.01, 0)
        out = V(sx * math.cos(cant), math.sin(cant), 0)
        nrm = unit(V(-sx * math.sin(cant), math.cos(cant), 0))
        lz = SZ - 0.02
        tip = hinge + out * reach
        pts = [hinge + V(0, 0, -lz / 2), hinge + out * (reach - 0.12) + V(0, 0, -lz / 2), tip + V(0, 0, -0.05), tip + V(0, 0, 0.05), hinge + out * (reach - 0.12) + V(0, 0, lz / 2), hinge + V(0, 0, lz / 2)]
        m.add("panel", "body", ALU, plate(pts, 0.012, nrm))
        m.add("panel-rim", "body", COPPER, merge([rod(pts[k] + nrm * 0.007, pts[(k + 1) % len(pts)] + nrm * 0.007, 0.005, 4) for k in range(1, len(pts))]))
        m.add("panel-back", "body", DARK, plate([p - nrm * 0.007 for p in pts], 0.004, -nrm))
        tiles = []
        for i in range(3):
            for j in range(4):
                c = hinge + out * (0.04 + 0.33 * (i + 0.5) / 3) + V(0, 0, -lz / 2 + 0.03 + (lz - 0.06) * (j + 0.5) / 4) + nrm * 0.008
                tiles.append(grid(c, tuple(out), (0, 0, 1), 0.33 / 3 - 0.012, (lz - 0.06) / 4 - 0.012))
        if sx > 0:
            tiles = [(t[0], t[1][:, ::-1]) for t in tiles]
        m.add("solar-panel", "solar-panel", CELL, merge(tiles))
        m.add("hinge", "body", ALU_D, merge([rod(hinge + V(0, 0, z - 0.03), hinge + V(0, 0, z + 0.03), 0.008, 6) for z in (-0.15, 0.15)]))
    # THE EARTH END: the silver payload box and the cluster of gold horns (one large, four smaller), tilted a little outward
    m.add("payload", "body", ALU, box((0.07, -0.06, hz + 0.045), (0.12, 0.14, 0.09)))
    m.add("payload-fins", "body", ALU_D, merge([box((0.07, -0.135, hz + 0.02 + 0.018 * k), (0.11, 0.008, 0.006)) for k in range(4)]))
    m.add("feed-block", "body", ALU_D, box((-0.06, 0.03, hz + 0.02), (0.16, 0.2, 0.04)))
    for x, y, r, L, tx, ty in ((-0.07, 0.05, 0.065, 0.26, -0.05, 0.04), (0.02, 0.09, 0.045, 0.2, 0.08, 0.12), (-0.1, -0.06, 0.045, 0.2, -0.12, -0.06),
                               (0.03, -0.0, 0.04, 0.18, 0.1, -0.02), (-0.12, 0.11, 0.035, 0.16, -0.12, 0.12)):
        b = V(x, y, hz + 0.04)
        w = unit(V(tx * 0.6, ty * 0.6, 1))
        m.add("horn-throat", "body", ALU_D, frustum(b, b + w * 0.02, 0.016, 0.016, 10))
        m.add("horn", "body", GOLDH, frustum(b + w * 0.02, b + w * L, 0.014, r, 16, caps=False))
        m.add("horn-in", "body", DARK, disc(b + w * (L * 0.6), w, r * 0.55, 12))
    harness(m, [(0.01, -0.06, hz + 0.09), (-0.03, -0.02, hz + 0.045), (-0.06, 0.03, hz + 0.045)], r=0.006)
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): ALU_D, (None, "#1A2230"): CELL, (None, "#E8E6DE"): WHITE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
