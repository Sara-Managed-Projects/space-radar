"""A Yaogan satellite of 4 to 5 tonnes in a 7,500 km orbit (Yaogan 45 and Yaogan 46): an ILLUSTRATIVE form, not a picture of either.

Metres, the app's axes: the Earth face and its payload on +Z, the two long wings along X, the cells to +Y.

PUBLISHED: J. McDowell's GCAT (CC BY 4.0): Yaogan 45 maker SAST, bus "FY-4?" (McDowell's own doubt), about 5,000 kg; Yaogan 46
maker CAST, a bus of its own (YG46), about 4,000 kg; both 5.0 m long, 2.5 m across, 30 m span, "Box + 2 Pan". Gunter's Space
Page: both "likely a military earth observation or SIGINT satellite", deployable solar arrays, launched on CZ-7A from Wenchang
on 9 Sep 2025 and 3 Nov 2025 (space.skyrocket.de/doc_sdat/yaogan-45.htm, yaogan-46.htm). Wikipedia's Yaogan list: both in
orbits near 7,500 km at 20 degrees, roles unknown (en.wikipedia.org/wiki/Yaogan).
NOTHING PUBLIC SHOWS THESE CRAFT: no photograph, render or patch was found (Gunter's pages show a stand-in of another craft).
OURS (not published, a form of the published mass, size and span only): a 2.4 x 2.2 x 3.6 m box in gold blanket with grey
radiator grids on +Y and -Y (a big three-axis bus of this class); on the Earth face a large payload block in silver quilt with a
round aperture in a black shade and two dishes on posts (the role is not known: they stand for an Earth-facing payload and its
downlinks, nothing more); two wings of five 2.4 x 2.2 m panels on long yokes (about 30 m span, the GCAT span); a liquid apogee
engine, thrusters, star trackers and the adapter ring. One form for both: the published size, span and orbit are the same; the
makers differ, and it is no picture of either.
"""
import flib
from flib import *  # noqa: F401,F403
from clib import dish

FILE_ID = "yaogan-meo-form"
BX, BY, BZ = 2.4, 2.2, 3.6
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
GRID = "#A9B0B9"
BAFFLE = "#101216"


def build():
    m = Model(FILE_ID)
    bc = V(0, 0, BZ / 2)
    m.add("structure", "body", DARK, box(bc, (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", bc, (BX, BY, BZ), FOIL_GOLD, faces="xXz", seed=41, cut=0.4, crinkle=0.022, panels=(2, 3))
    # +Y and -Y: radiator panels with their grid lines
    lines = []
    for s in (-1, 1):
        yf = s * (BY / 2 + 0.012)
        m.add("radiator", "body", GRID, box((0, yf, BZ / 2), (BX - 0.08, 0.02, BZ - 0.1)))
        lines += [box((-BX / 2 + BX * k / 6, yf + s * 0.012, BZ / 2), (0.015, 0.012, BZ - 0.12)) for k in range(1, 6)]
        lines += [box((0, yf + s * 0.012, BZ * k / 6), (BX - 0.12, 0.012, 0.015)) for k in range(1, 6)]
    m.add("radiator-grid", "body", GREY, merge(lines))
    # THE EARTH FACE: silver-quilted deck, the payload block with its round shaded aperture, two dishes on posts, a rod antenna
    top = BZ
    blanket(m, "deck", V(0, 0, top + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_SILVER, seed=3, cut=0.4, crinkle=0.01, panels=(2, 2))
    pc = V(-0.2, 0.0, top + 0.45)
    m.add("payload", "body", DARK, box(pc, (1.38, 1.38, 0.88)))
    blanket_box(m, "payload-blanket", pc, (1.4, 1.4, 0.9), FOIL_SILVER, faces="xXyY", seed=15, cut=0.3, crinkle=0.018, panels=(1, 1))
    m.add("shade", "body", BAFFLE, frustum(pc + V(0, 0, 0.45), pc + V(0, 0, 1.15), 0.58, 0.62, 28, caps=False))
    m.add("shade-rim", "body", GREY, torus(pc + V(0, 0, 1.15), (0, 0, 1), 0.62, 0.018, 28, 4))
    m.add("shade-collar", "body", GREY, frustum(pc + V(0, 0, 0.44), pc + V(0, 0, 0.54), 0.63, 0.63, 28, caps=False))
    m.add("aperture", "mirror", "#2A3240", disc(pc + V(0, 0, 0.47), (0, 0, 1), 0.52, 24))
    for (x, y, r, tilt) in ((0.85, -0.6, 0.3, 12), (0.85, 0.65, 0.3, -12)):
        p = V(x, y, top)
        m.add("dish-post", "body", GREY, frustum(p, p + V(0, 0, 0.4), 0.05, 0.05, 8))
        ax = unit(V(0.15, math.sin(math.radians(tilt)), 1))
        m.add("dish", "body", WHITE, dish(p + V(0, 0, 0.4), ax, r, r * 0.33, seg=20))
        m.add("dish-feed", "body", GREY, rod(p + V(0, 0, 0.4), p + V(0, 0, 0.4) + ax * r * 0.85, 0.014, 4))
    m.add("rod-antenna", "body", WHITE, rod(V(-1.05, -0.95, top), V(-1.1, -1.0, top + 0.7), 0.014, 4))
    tracker(m, V(-BX / 2 - 0.02, -0.7, BZ - 0.4), (-1, -0.3, 0.6), up=(0, 0, 1), r=0.05)
    tracker(m, V(-BX / 2 - 0.02, -0.35, BZ - 0.4), (-1, -0.1, 0.7), up=(0, 0, 1), r=0.05)
    harness(m, [(BX / 2 - 0.15, 0.95, top + 0.02), (0.5, 0.95, top + 0.02), (0.5, 0.71, top + 0.3)], 0.018, "#C9C6BC", clips=GREY)
    # the far end: adapter ring, apogee engine, thrusters
    m.add("adapter", "body", "#9AA1AB", frustum((0, 0, -0.01), (0, 0, -0.2), 0.6, 0.6, 32, caps=False))
    m.add("adapter-flange", "body", GREY, disc((0, 0, -0.2), (0, 0, -1), 0.63, 32, r_in=0.52))
    m.add("engine", "body", "#7B6A55", frustum((0, 0, -0.2), (0, 0, -0.6), 0.08, 0.24, 16, caps=False))
    for sx in (-1, 1):
        for sy in (-1, 1):
            q = V(sx * (BX / 2 - 0.12), sy * (BY / 2 - 0.12), -0.01)
            m.add("thruster", "body", GREY, frustum(q, q + V(0, 0, -0.12), 0.025, 0.05, 8, caps=False))
    # THE WINGS: five panels a side on long yokes
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * BX / 2, 5, 2.4, 2.2, (6, 6), yoke=1.2, gap=0.07, cell_col="#2A3E7A", frame_col="#3A3F48", back_col=DARK,
                   line_col="#9AA3B2", z=BZ * 0.55)
    return palette(m, {(None, "#9AA1AB"): GREY, (None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#C9C6BC"): WHITE,
                       (None, "#3A3F48"): DARK, (None, "#B9BEC6"): GRID, (None, "#7B6A55"): GREY, (None, "#1A2230"): "#2A3240",
                       (None, "#B1B8C1"): FOIL_SILVER[0], (None, "#9AA3B2"): GRID, (None, "#101216"): BAFFLE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
