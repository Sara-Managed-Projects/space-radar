"""A JB-5 radar satellite (Yaogan 3 and 10): an ILLUSTRATIVE form of SAST's first radar reconnaissance satellites, after the one
published drawing of the type. It is NOT a picture of either craft.

Metres, the app's axes: the radar's face toward the Earth (+Z, tilted to the -X side for its side-looking beam), the body's length
along Y (the flight), the one solar wing along +X with its cells to +Y.

PUBLISHED: Yaogan 1, 3 and 10 are the JB-5 series, China's first space radar (SAR), built by SAST, 2,700 kg, with a motor-driven
deployable solar array (Gunter's Space Page, yaogan-1.htm, from Chinese media); GCAT (McDowell, CC BY 4.0): maker SAST, bus JB-5,
2.0 x 2.0 m, span 8 m (Yaogan 3; it gives Yaogan 10 1,040 kg).
LOOKED AT ONLY: the drawing of JB-5 on Gunter's Space Page (img_sat/jb-5__1.jpg; its maker and authority are not stated): a long
grey box; ONE large solar wing of five tall panels standing off one side; a big flat radar plate hinged from the box's end on a black
lattice of struts; a small box on a lattice tower over the plate's root. It is drawn after that layout because nothing better shows
the type; the sizes are not read off it.
OURS (not published): the body's 1.4 x 3.0 x 1.4 m, the radar plate's 5.0 x 2.0 m and its 30 degree tilt, the five panels of 1.0 x
2.2 m, the lattice, the tower, the downlink horn, trackers and thrusters.
"""
import flib
from flib import *  # noqa: F401,F403
import cn_clear  # noqa: E402

FILE_ID = "yaogan-jb5-form"
BX, BY, BZ = 1.4, 3.0, 1.4
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
BODY = "#7A8089"
SAR = "#6E737B"
TILE = "#3A3F48"
CELL = "#1F2E5E"


def build():
    m = Model(FILE_ID)
    bc = V(0, 0, BZ / 2)
    m.add("structure", "body", BODY, box(bc, (BX, BY, BZ)))
    blanket_box(m, "blanket", bc, (BX, BY, BZ), FOIL_BLACK, faces="Yyz", seed=5, cut=0.25, crinkle=0.016)
    # the grey side panels carry radiator fields (the drawing's plain grey box): ribbed white OSR strips on +-X
    for s in (-1, 1):
        x = s * (BX / 2 + 0.01)
        m.add("radiator", "body", WHITE, box((x, -0.6, BZ / 2), (0.012, 1.4, 1.0)))
        m.add("radiator-lines", "body", GREY, merge([box((x + s * 0.008, -0.6 - 0.7 + 1.4 * k / 6, BZ / 2), (0.008, 0.012, 0.98)) for k in range(1, 6)]))
    e = 0.04
    rails = [box((sx * BX / 2, 0, sz * BZ / 2 + BZ / 2), (e, BY + e, e)) for sx in (-1, 1) for sz in (-1, 1)]
    rails += [box((sx * BX / 2, sy * BY / 2, BZ / 2), (e, e, BZ)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("frame", "body", GREY, merge(rails))
    # THE RADAR: a flat plate 5.0 x 2.0 m beside the box toward -X, its face tilted 30 degrees off the Earth to -X, held by a
    # lattice of black struts from the box's -X face; the face a field of dark tiles in panel rows, a grey frame round it
    tilt = math.radians(30)
    nrm = V(-math.sin(tilt), 0, math.cos(tilt))          # the radiating face's normal
    across = V(-math.cos(tilt), 0, -math.sin(tilt))      # across the plate, away from the box
    L, W, T = 5.0, 2.0, 0.08
    pc = V(-BX / 2 - 0.25, 0, BZ + 0.1) + across * (W / 2)
    R = np.column_stack([across, V(0, 1, 0), nrm])
    m.add("sar-plate", "body", SAR, box(pc, (W, L, T), R))
    tiles = []
    for i in range(4):
        for j in range(10):
            c = pc + across * (-W / 2 + 0.06 + (W - 0.12) * (i + 0.5) / 4) + V(0, -L / 2 + 0.06 + (L - 0.12) * (j + 0.5) / 10, 0) + nrm * (T / 2 + 0.004)
            tiles.append(grid(c, across, (0, 1, 0), (W - 0.12) / 4 - 0.03, (L - 0.12) / 10 - 0.03))
    m.add("sar-tiles", "body", TILE, merge(tiles))
    m.add("sar-seams", "body", GREY, merge([box(pc + V(0, -L / 2 + L * k / 5, 0) + nrm * (T / 2 + 0.006), (W, 0.03, 0.006), R) for k in range(1, 5)]))
    # the lattice on the plate's back: longerons along the length and diagonals, black
    back = pc - nrm * (T / 2 + 0.06)
    bars = [rod(back + across * a - V(0, L / 2 - 0.1, 0), back + across * a + V(0, L / 2 - 0.1, 0), 0.025, 5) for a in (-0.75, 0.0, 0.75)]
    for k in range(8):
        y0 = -L / 2 + 0.1 + (L - 0.2) * k / 8
        y1 = -L / 2 + 0.1 + (L - 0.2) * (k + 1) / 8
        a0, a1 = (-0.75, 0.75) if k % 2 else (0.75, -0.75)
        bars.append(rod(back + across * a0 + V(0, y0, 0), back + across * a1 + V(0, y1, 0), 0.016, 4))
    # struts from the box's -X face to the plate's back
    for y in (-1.2, 0.0, 1.2):
        for z in (0.35, 1.05):
            bars.append(rod(V(-BX / 2, y, z), back + across * (-0.75) + V(0, y, 0), 0.022, 5))
    bars.append(rod(V(-BX / 2, -1.2, BZ), back + across * 0.0 + V(0, 0.4, 0), 0.02, 5))
    m.add("sar-lattice", "body", DARK, merge(bars))
    m.add("sar-hinge", "body", GREY, merge([box(V(-BX / 2 - 0.08, y, BZ * 0.75), (0.16, 0.14, 0.14)) for y in (-1.2, 1.2)]))
    # the T/R electronics boxes along the plate's back
    m.add("sar-boxes", "body", "#B9BEC6", merge([box(back - nrm * 0.07 + across * 0.35 + V(0, y, 0), (0.35, 0.4, 0.1), R) for y in (-1.8, -0.6, 0.6, 1.8)]))
    # THE TOWER on the box's top end (the anti-Earth face, -Z): a four-legged lattice and a small box with a horn on it
    tb = V(0, BY / 2 - 0.5, 0)
    legs = [rod(tb + V(sx * 0.45, sy * 0.35, 0), tb + V(sx * 0.12, sy * 0.1, -0.9), 0.02, 4) for sx in (-1, 1) for sy in (-1, 1)]
    legs += [rod(tb + V(-0.45, sy * 0.35, 0), tb + V(0.45, sy * 0.35, -0.45), 0.012, 4) for sy in (-1, 1)]
    m.add("tower", "body", DARK, merge(legs))
    m.add("tower-box", "body", "#B9BEC6", box(tb + V(0, 0, -1.0), (0.4, 0.3, 0.2)))
    m.add("tower-horn", "body", WHITE, frustum(tb + V(0.05, 0, -1.1), tb + V(0.05, 0, -1.3), 0.05, 0.1, 12, caps=False))
    m.add("tower-whip", "body", WHITE, rod(tb + V(-0.12, 0.1, -1.1), tb + V(-0.12, 0.1, -1.55), 0.008, 4))
    # the far face: adapter ring, thrusters; the downlink antenna and trackers on the Earth face's +X edge
    m.add("adapter", "body", GREY, frustum((0, -0.6, -0.005), (0, -0.6, -0.15), 0.6, 0.6, 28, caps=False))
    m.add("adapter-flange", "body", GREY, disc((0, -0.6, -0.15), (0, 0, -1), 0.63, 28, r_in=0.53))
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (BX / 2 - 0.12), sy * (BY / 2 - 0.12), -0.01)
            m.add("thruster", "body", GREY, frustum(p, p + V(0, 0, -0.1), 0.022, 0.045, 8, caps=False))
    m.add("downlink-post", "body", GREY, frustum((0.45, -1.2, BZ), (0.45, -1.2, BZ + 0.25), 0.04, 0.04, 8))
    m.add("downlink-horn", "body", WHITE, frustum((0.45, -1.2, BZ + 0.25), (0.45, -1.2, BZ + 0.42), 0.05, 0.11, 12, caps=False))
    tracker(m, (0.5, 1.1, BZ), (0.4, 0.2, 1), up=(0, 1, 0), r=0.045)
    tracker(m, (0.5, 0.8, BZ), (0.4, -0.2, 1), up=(0, 1, 0), r=0.045)
    harness(m, [(BX / 2, 1.3, BZ - 0.1), (BX / 2 + 0.03, 0.3, BZ - 0.1), (BX / 2 + 0.03, 0.0, BZ / 2)], 0.015, "#C9C6BC", clips=GREY)
    # THE WING: one wing of five tall panels from the +X face, standing off on the drive's yoke, cells to +Y
    array_wing(m, 1, BX / 2, 5, 1.0, 2.2, (6, 4), yoke=0.5, cell_col=CELL, frame_col="#C9CDD2", back_col=DARK, line_col="#8F97A3",
               z=BZ / 2, gap=0.04)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#C9C6BC"): WHITE,
                       (None, "#C9CDD2"): "#B9BEC6", (None, "#1A2230"): CELL})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
