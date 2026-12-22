"""Telesat LEO Vantage 1 (LEO 1, the Phase 1 LEO test satellite; SSTL, SSTL-42 platform), launched 12 January 2018 on PSLV-C40.

Metres, the app's axes: +Z the Earth face (the end with the Ka-band horns), +X and +Y two of the cell-covered sides, -Y the mirror
radiator side. The origin is the middle of the box.

PUBLISHED: 168 kg; an SSTL-built Ka-band payload; hydrazine propulsion for orbit raising and de-orbit (SSTL mission page,
https://www.sstl.co.uk/space-portfolio/launched-missions/2010-2019/telesat-leo-phase-1-satellite-launched-2018); GCAT (J. McDowell, CC BY 4.0): the SSTL-42 bus, 0.7 x 0.7 m, span 1.0 m.
READ OFF PICTURES, LOOKED AT ONLY: SSTL's clean-room photograph (credit SSTL / Kathryn Graham, on the mission page above): a tall box
with silver corner rails; one side a sheet of second-surface mirrors, the next covered in dark cells on a copper substrate in a short
upper field and a long lower field split by a bracket bar, red-tagged hold-down points at the rails. REDRAWN 22 Dec 2026 (the licence rule): renders on
sources this repository no longer uses are no longer drawn from; the photograph shows two sides, and the third cell-covered side and the
Earth end's horns and thruster (the Ka-band payload and the hydrazine propulsion are published) are drawn the same as before, now OURS.
OURS (not published): the height 1.0 m (read as the span, matching the photograph's proportions), the cell rows' count and layout,
the horns' count and size, the star trackers, the GPS patch, the thruster and every small part on the two ends.
"""
import flib
from flib import *  # noqa: F401,F403
from lib import nozzle  # noqa: E402

FILE_ID = "telesat-leo-vantage-1"
SX, SY, SZ = 0.7, 0.7, 1.0
COPPER = "#B8693A"
CELL = "#1C2333"
MIRROR = "#C9D0D8"
ALU = "#B9C0C9"
DARK = "#24272D"
GOLDH = "#C9A24A"
WHITE = "#E6E8E6"


def cell_face(m, c, u, v, su, sv, fields, seed=0):
    """One side: a copper substrate sheet, then rows of dark cells in `fields` = [(v0, v1, rows, cols, gaps)], v measured from the
    bottom (-sv/2); `gaps` = cells left out (row, col) where the layout breaks round a cut-out."""
    c, u, v = V(c), unit(u), unit(v)
    n = np.cross(u, v)
    # NO LAYERS: the substrate sheet and its cells are one plane, cut by inlay()
    rects = []
    bd = 0.045
    for v0, v1, rows, cols, gaps in fields:
        ch = (v1 - v0) / rows
        cw = (su - 2 * bd) / cols
        for r in range(rows):
            for k in range(cols):
                if (r, k) in gaps:
                    continue
                a, b = -su / 2 + bd + cw * (k + 0.5), -sv / 2 + v0 + ch * (r + 0.5)
                rects.append((a - (cw - 0.01) / 2, a + (cw - 0.01) / 2, b - (ch - 0.014) / 2, b + (ch - 0.014) / 2))
    sub, cells = inlay(c, u, v, -su / 2, su / 2, -sv / 2, sv / 2, [rects])
    m.add("substrate", "body", COPPER, sub)
    m.add("solar-panel", "solar-panel", CELL, cells)


def build():
    m = Model(FILE_ID)
    hx, hy, hz = SX / 2, SY / 2, SZ / 2
    m.add("structure", "body", DARK, box((0, 0, 0), (SX - 0.02, SY - 0.02, SZ - 0.02)))
    # THE CELL SIDES (+X, -X, +Y): a short upper field (anti-Earth end, -Z) and a long lower one, split by a bracket bar
    fields = [(0.34, 0.94, 9, 14, {(2, 3), (2, 4), (3, 3)}), (0.06, 0.26, 2, 14, set())]
    # v runs from -Z (the anti-Earth end) to +Z: the long field near the Earth end
    cell_face(m, (hx + 0.005, 0, 0), (0, 1, 0), (0, 0, 1), SY - 0.03, SZ - 0.03, fields)
    cell_face(m, (-hx - 0.005, 0, 0), (0, -1, 0), (0, 0, 1), SY - 0.03, SZ - 0.03, [(0.34, 0.94, 9, 14, {(4, 6), (4, 7)}), (0.06, 0.26, 2, 14, {(0, 0)})])
    cell_face(m, (0, hy + 0.005, 0), (-1, 0, 0), (0, 0, 1), SX - 0.03, SZ - 0.03, [(0.34, 0.94, 9, 14, {(1, 8), (1, 9)}), (0.06, 0.26, 2, 14, set())])
    for c, n, sz in (((hx + 0.012, 0, -hz + 0.3), (1, 0, 0), (0.004, SY - 0.12, 0.05)), ((-hx - 0.012, 0, -hz + 0.3), (-1, 0, 0), (0.004, SY - 0.12, 0.05)),
                     ((0, hy + 0.012, -hz + 0.3), (0, 1, 0), (SX - 0.12, 0.004, 0.05))):
        m.add("bracket-bar", "body", ALU, box(c, sz))
    # THE MIRROR SIDE (-Y): second-surface mirror tiles, a name plate, the arming plugs
    tiles = []
    for i in range(4):
        for j in range(6):
            tiles.append(grid((-hx + 0.04 + (SX - 0.08) * (i + 0.5) / 4, -hy - 0.006, -hz + 0.04 + (SZ - 0.08) * (j + 0.5) / 6), (1, 0, 0), (0, 0, 1),
                              (SX - 0.08) / 4 - 0.006, (SZ - 0.08) / 6 - 0.006))
    m.add("radiator", "mirror", MIRROR, merge(tiles))
    m.add("plate", "body", ALU, box((0.05, -hy - 0.01, 0.1), (0.1, 0.006, 0.06)))
    m.add("plug", "body", "#C8352B", box((-0.12, -hy - 0.012, 0.36), (0.05, 0.01, 0.04)))
    # THE CORNER RAILS: silver posts the full height, standing a little past both ends, with hold-down lugs
    rails = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            rails.append(box((sx * (hx + 0.008), sy * (hy + 0.008), 0.02), (0.03, 0.03, SZ + 0.08)))
    m.add("rail", "body", ALU, merge(rails))
    lugs(m, "lug", [(sx * (hx + 0.02), sy * (hy - 0.06), z) for sx in (-1, 1) for sy in (-1, 1) for z in (-0.3, 0.1, 0.4)], (1, 0, 0), size=(0.03, 0.03, 0.02), colour=DARK)
    # THE ANTI-EARTH END (-Z): a grey deck, gold blanket round the edge, two star trackers, a GPS patch, an S-band patch
    # NO LAYERS: each deck's outer face is the aluminium ring round the blanket, the blanket the rest of that plane
    m.add("top-deck", "body", ALU, box((0, 0, -hz - 0.005), (SX - 0.04, SY - 0.04, 0.01), faces="xXyYZ"))
    m.add("top-deck", "body", ALU, inlay((0, 0, -hz - 0.01), (0, 1, 0), (1, 0, 0), -(SY - 0.04) / 2, (SY - 0.04) / 2, -(SX - 0.04) / 2, (SX - 0.04) / 2,
                                         [[(-(SY - 0.16) / 2, (SY - 0.16) / 2, -(SX - 0.16) / 2, (SX - 0.16) / 2)]])[0])
    blanket(m, "blanket", (0, 0, -hz - 0.01), (0, 1, 0), (1, 0, 0), SY - 0.16, SX - 0.16, FOIL_GOLD, seed=4, cut=0.12, crinkle=0.008, panels=(2, 2))
    tracker_clear(m, (0.2, -0.2, -hz - 0.015), (0.3, -0.3, -1), up=(1, 0, 0), r=0.03)
    tracker_clear(m, (-0.2, -0.22, -hz - 0.015), (-0.3, -0.3, -1), up=(1, 0, 0), r=0.03)
    m.add("gps", "body", WHITE, box((-0.18, 0.2, -hz - 0.03), (0.1, 0.1, 0.03)))
    m.add("s-band", "body", WHITE, frustum((0.18, 0.2, -hz - 0.01), (0.18, 0.2, -hz - 0.04), 0.04, 0.035, 12))
    # THE EARTH END (+Z): the payload deck, two gold Ka-band horns, an S-band patch, the hydrazine thruster, sun sensor, the separation ring
    m.add("earth-deck", "body", ALU, box((0, 0, hz + 0.005), (SX - 0.04, SY - 0.04, 0.01), faces="xXyYz"))
    m.add("earth-deck", "body", ALU, inlay((0, 0, hz + 0.01), (1, 0, 0), (0, 1, 0), -(SX - 0.04) / 2, (SX - 0.04) / 2, -(SY - 0.04) / 2, (SY - 0.04) / 2,
                                           [[(-(SX - 0.12) / 2, (SX - 0.12) / 2, -(SY - 0.12) / 2, (SY - 0.12) / 2)]])[0])
    blanket(m, "blanket", (0, 0, hz + 0.01), (1, 0, 0), (0, 1, 0), SX - 0.12, SY - 0.12, FOIL_GOLD, seed=7, cut=0.12, crinkle=0.008, panels=(2, 2))
    for x, y, r in ((-0.15, 0.12, 0.075), (0.13, 0.12, 0.06)):
        b = V(x, y, hz + 0.02)
        m.add("horn-mount", "body", DARK, frustum(b, b + V(0, 0, 0.04), 0.05, 0.045, 12))
        m.add("horn", "body", GOLDH, frustum(b + V(0, 0, 0.04), b + V(0, 0, 0.2), 0.03, r, 16, caps=False))
        m.add("horn-in", "body", DARK, disc(b + V(0, 0, 0.06), (0, 0, 1), 0.03, 10))
    m.add("thruster", "body", DARK, merge(list(nozzle((0.22, -0.2, hz + 0.02), (0, 0, 1), 0.05, 0.008, 0.02, seg=10))))
    m.add("s-band", "body", WHITE, box((-0.22, -0.22, hz + 0.03), (0.09, 0.09, 0.025)))
    m.add("sun-sensor", "body", DARK, box((0.24, 0.24, hz + 0.03), (0.05, 0.05, 0.03)))
    harness(m, [(-0.15, 0.03, hz + 0.022), (-0.05, -0.02, hz + 0.022), (0.13, 0.03, hz + 0.022)], r=0.008)
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): ALU, (None, "#1A2230"): CELL, (None, "#8E959F"): ALU,
                       (None, "#C8352B"): COPPER, (None, "#E8E6DE"): WHITE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
