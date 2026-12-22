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
    m.add("structure", "body", ALU, box((0, 0, 0), (SX, SY, SZ), faces="XZ"))
    m.add("structure-black", "body", DARK, box((0, 0, 0), (SX, SY, SZ), faces="yxz"))
    m.add("edge", "body", ALU_D, merge([box((sx * (hx + 0.002), sy * (hy + 0.002), 0), (0.012, 0.012, SZ + 0.012)) for sx in (-1, 1) for sy in (-1, 1)]))
    screws = []
    for k in range(9):
        z = -hz + 0.03 + (SZ - 0.06) * k / 8
        for sx in (-1, 1):
            screws.append(box((sx * (hx - 0.012), hy + 0.002, z), (0.008, 0.004, 0.008)))
    m.add("screw", "body", ALU_D, merge(screws))
    # the +Y face: two rows of four dark cells, the round black port (a camera or sensor head)
    # (no layers: the +Y face is cut into the aluminium and the cells, one plane; u = Z, v = X, so the face looks along +Y)
    face, cells = inlay((0, hy, 0), (0, 0, 1), (1, 0, 0), -hz, hz, -hx, hx,
                        [[(-0.09 + 0.06 * j - 0.026, -0.09 + 0.06 * j + 0.026, -0.055 + 0.11 * i - 0.05, -0.055 + 0.11 * i + 0.05) for i in range(2) for j in range(4)]])
    m.add("structure", "body", ALU, face)
    m.add("solar-panel", "solar-panel", CELL, cells)
    m.add("port", "body", DARK, frustum((0.06, hy, 0.15), (0.06, hy + 0.02, 0.15), 0.028, 0.028, 14))
    m.add("port-ring", "body", ALU_D, torus((0.06, hy + 0.02, 0.15), (0, 1, 0), 0.03, 0.006, 14, 4))
    # the -X side: the white grid radiator; the anti-Earth end: a GPS patch, star tracker
    m.add("radiator", "body", WHITE, merge([box((-hx - 0.004, -0.06, -0.12 + 0.035 * k), (0.004, 0.1, 0.025)) for k in range(4)]))
    tracker_clear(m, (0.06, -0.08, -hz), (0.3, -0.4, -1), up=(1, 0, 0), r=0.022)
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
        # NO LAYERS: the panel is a dark slab whose front face is drawn apart: the rectangle cut into the aluminium and the cells
        # (inlay), the pointed tip a plain aluminium face; the copper rim a tube round the edge, wider than the slab
        Pv, Pf = plate(pts, 0.012, nrm)
        k6 = len(pts)
        back = np.array([f for f in Pf if not all(i < k6 or i == 2 * k6 for i in f)])
        m.add("panel-back", "body", DARK, (Pv, back))
        zv = V(0, 0, 1) if np.dot(np.cross(out, V(0, 0, 1)), nrm) > 0 else V(0, 0, -1)
        a1 = reach - 0.12
        cw, ch = 0.33 / 3, (lz - 0.06) / 4
        rects = [(0.04 + cw * i + 0.006, 0.04 + cw * (i + 1) - 0.006, -lz / 2 + 0.03 + ch * j + 0.006, -lz / 2 + 0.03 + ch * (j + 1) - 0.006) for i in range(3) for j in range(4)]
        rects = [(a, b, c * zv[2], d * zv[2]) if zv[2] > 0 else (a, b, -d, -c) for a, b, c, d in rects]
        face, cells = inlay(hinge + nrm * 0.006, out, zv, 0, a1, -lz / 2, lz / 2, [rects])
        m.add("panel", "body", ALU, face)
        m.add("solar-panel", "solar-panel", CELL, cells)
        f = [p + nrm * 0.006 for p in (pts[1], pts[2], pts[3], pts[4])]
        tip = (np.array(f), np.array([[0, 1, 2], [0, 2, 3]] if np.dot(np.cross(f[1] - f[0], f[2] - f[0]), nrm) > 0 else [[0, 2, 1], [0, 3, 2]]))
        m.add("panel", "body", ALU, tip)
        ends = [pts[0] + out * 0.03] + list(pts[1:5]) + [pts[5] + out * 0.03]
        m.add("panel-rim", "body", COPPER, merge([rod(ends[k], ends[k + 1], 0.016, 6) for k in range(5)]))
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
