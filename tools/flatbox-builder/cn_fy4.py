"""Fengyun-4 (FY-4A, 4B, 4C), China's second-generation geostationary weather satellites on SAST's SAST-5000 bus.

Metres, the app's axes: the Earth face and its instruments on +Z, the one wing along +X, the magnetometer boom along -X, the
cells to +Y.

PUBLISHED: launch mass about 5,300 to 5,400 kg (Gunter's Space Page; NSMC); bus SAST-5000, three-axis stabilised (Gunter's Space
Page; eoPortal); ONE solar array of three panels (Spaceflight101); GCAT (McDowell, CC BY 4.0): 4.2 m long, 3.3 m across, 10 m span.
Instruments: AGRI (the imager), GIIRS (the interferometric sounder), LMI (the lightning imager; FY-4B flies GHI in its place),
SEP (space environment package).
READ OFF PICTURES, LOOKED AT ONLY: NSMC's own render of FY-4A (nsmc.org.cn, the FY-4A introduction page) and the render on
Gunter's Space Page credited to NSMC: a tall box wrapped in crinkled gold blanket, one side grey with a radiator grid; on the Earth
face two big instrument blocks, each with a black open sun shield (AGRI's round-mouthed cup at the back, GIIRS's square one at the
front), grey cooler panels flanking the front one, quilted silver blanket on the instrument boxes, two tall gold barrels (LMI) at
one corner, two small dishes on short posts, a thin rod antenna; one wing of three panels standing off the body on a long arm and
a cranked strut; a long thin magnetometer boom on the other side with small sensors along it; a white cylinder (an antenna) low on
one corner.
OURS (not published): the body's 2.3 x 2.1 x 3.0 m (the GCAT 4.2 m less the instruments), every instrument's size and place, the
panels' 2.0 x 2.2 m, the arm's and boom's lengths (6.5 m boom), the thrusters, the adapter.
"""
import flib
from flib import *  # noqa: F401,F403
from clib import dish

FILE_ID = "fengyun-4"
BX, BY, BZ = 2.3, 2.1, 3.0          # the body, Z from 0 to BZ (the Earth face at BZ)
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
GRID = "#A9B0B9"
BLACKBAFFLE = "#101216"


def build():
    m = Model("fengyun-4")
    bc = V(0, 0, BZ / 2)
    m.add("structure", "body", DARK, box(bc + V(-0.0125, -0.0125, 0), (BX - 0.045, BY - 0.045, BZ - 0.07)))  # 35 mm inside the blankets, 10 mm inside the radiators
    # gold blanket on +X, +Y, -Z; -Y and -X carry the radiator grid in a grey frame (the render's grey side)
    blanket_box(m, "blanket", bc, (BX, BY, BZ), FOIL_GOLD, faces="XYz", seed=7, cut=0.24, crinkle=0.024)
    # -Y face
    yf = -BY / 2 - 0.012
    m.add("radiator", "body", GRID, box(V(0, yf, BZ / 2), (BX - 0.08, 0.02, BZ - 0.1)))
    lines = [box(V(-BX / 2 + BX * k / 8, yf - 0.012, BZ / 2), (0.015, 0.012, BZ - 0.12)) for k in range(1, 8)]
    lines += [box(V(0, yf - 0.012, BZ * k / 6), (BX - 0.12, 0.012, 0.015)) for k in range(1, 6)]
    # -X face
    xf_ = -BX / 2 - 0.012
    m.add("radiator", "body", GRID, box(V(xf_, 0, BZ / 2), (0.02, BY - 0.08, BZ - 0.1)))
    lines += [box(V(xf_ - 0.012, -BY / 2 + BY * k / 7, BZ / 2), (0.012, 0.015, BZ - 0.12)) for k in range(1, 7)]
    lines += [box(V(xf_ - 0.012, 0, BZ * k / 6), (0.012, BY - 0.12, 0.015)) for k in range(1, 6)]
    m.add("radiator-grid", "body", GREY, merge(lines))
    # THE EARTH FACE: a deck plate in silver quilt
    top = BZ
    blanket(m, "deck", V(0, 0, top + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_SILVER, seed=3, cut=0.18, crinkle=0.01, panels=(2, 2))
    # AGRI at the back (+Y half): a silver-quilted box, the round black sun-shield cup on it, open to the Earth
    ag = V(0.25, 0.45, top + 0.35)
    blanket_box(m, "agri-box", ag, (1.0, 0.9, 0.7), FOIL_SILVER, faces="xXyY", seed=13, cut=0.14, crinkle=0.018, panels=(1, 1))
    m.add("agri-core", "body", DARK, box(ag, (0.98, 0.88, 0.68)))
    m.add("agri-shield", "body", BLACKBAFFLE, frustum(ag + V(0, 0, 0.35), ag + V(0, 0.05, 1.0), 0.36, 0.44, 28, caps=False))
    m.add("agri-shield-rim", "body", GREY, torus(ag + V(0, 0.05, 1.0), (0, 0, 1), 0.44, 0.015, 28, 4))
    m.add("agri-mirror", "mirror", "#3A4250", disc(ag + V(0, 0, 0.37), (0, 0, 1), 0.3, 24))
    m.add("agri-shield-collar", "body", GREY, frustum(ag + V(0, 0, 0.34), ag + V(0, 0, 0.42), 0.38, 0.38, 28, caps=False))
    # GIIRS at the front (-Y half): a box with the square black open shield, its two grey cooler panels standing on either side
    gi = V(-0.1, -0.45, top + 0.4)
    blanket_box(m, "giirs-box", gi, (0.8, 0.75, 0.8), FOIL_SILVER, faces="xXyY", seed=17, cut=0.14, crinkle=0.018, panels=(1, 1))
    m.add("giirs-core", "body", DARK, box(gi, (0.78, 0.73, 0.78)))
    sq = []
    for (dx, dy, sx, sy) in ((0, 0.34, 0.72, 0.03), (0, -0.34, 0.72, 0.03), (0.35, 0, 0.03, 0.7), (-0.35, 0, 0.03, 0.7)):
        sq.append(box(gi + V(dx, dy, 0.62), (sx, sy, 0.45)))
    m.add("giirs-shield", "body", BLACKBAFFLE, merge(sq))
    m.add("giirs-floor", "body", "#3A4250", box(gi + V(0, 0, 0.41), (0.66, 0.64, 0.02)))
    m.add("giirs-rim", "body", GREY, merge([box(gi + V(dx, dy, 0.85), (sx + 0.02, sy + 0.02, 0.02)) for (dx, dy, sx, sy) in
                                              ((0, 0.34, 0.72, 0.03), (0, -0.34, 0.72, 0.03), (0.35, 0, 0.03, 0.7), (-0.35, 0, 0.03, 0.7))]))
    for sx in (-1, 1):
        cp = gi + V(sx * 0.78, -0.05, 0.05)
        m.add("cooler-panel", "body", "#B5BCC5", box(cp, (0.04, 0.6, 0.65), R=rot((0, 1, 0), sx * -10)))
        m.add("cooler-cone", "body", "#C8CDD4", frustum(cp + V(sx * 0.03, 0, 0), cp + V(sx * 0.2, 0, 0), 0.18, 0.26, 6, caps=False))
        m.add("cooler-face", "body", GREY, disc(cp + V(sx * 0.03, 0, 0), (sx, 0, 0), 0.17, 6))
    # LMI: two tall gold barrels at the -X, +Y corner
    for k, (x, y) in enumerate(((-0.85, 0.35), (-0.85, 0.7))):
        b = V(x, y, top)
        m.add("lmi-barrel", "foil", FOIL_GOLD[2], frustum(b, b + V(0, 0, 0.95), 0.14, 0.14, 16, caps=False))
        m.add("lmi-lens", "mirror", "#2A3240", disc(b + V(0, 0, 0.94), (0, 0, 1), 0.12, 16))
        m.add("lmi-ring", "body", GREY, torus(b + V(0, 0, 0.95), (0, 0, 1), 0.14, 0.012, 16, 4))
    m.add("lmi-base", "body", DARK, box(V(-0.85, 0.52, top + 0.08), (0.36, 0.7, 0.16)))
    # two small dishes on posts and a thin rod antenna
    for (x, y, r, tilt) in ((0.75, -0.2, 0.24, 15), (0.8, 0.75, 0.2, -10)):
        p = V(x, y, top)
        m.add("dish-post", "body", GREY, frustum(p, p + V(0, 0, 0.35), 0.04, 0.04, 8))
        ax = unit(V(math.sin(math.radians(tilt)), 0, 1))
        m.add("dish", "body", "#D7DBDF", dish(p + V(0, 0, 0.35), ax, r, r * 0.35, seg=20))
        m.add("dish-feed", "body", GREY, rod(p + V(0, 0, 0.35), p + V(0, 0, 0.35) + ax * r * 0.8, 0.012, 4))
    m.add("rod-antenna", "body", WHITE, rod(V(0.3, -0.95, top), V(0.35, -1.0, top + 0.6), 0.012, 4))
    m.add("ttc-cylinder", "body", WHITE, frustum(V(-BX / 2 - 0.15, -BY / 2 + 0.2, 0.6), V(-BX / 2 - 0.15, -BY / 2 + 0.2, 1.1), 0.09, 0.09, 12))
    m.add("ttc-bracket", "body", GREY, box(V(-BX / 2 - 0.08, -BY / 2 + 0.2, 0.85), (0.14, 0.06, 0.06)))
    # the far end (-Z): adapter ring, apogee engine, thrusters
    m.add("adapter", "body", "#9AA1AB", frustum((0, 0, -0.01), (0, 0, -0.18), 0.6, 0.6, 32, caps=False))
    m.add("adapter-flange", "body", GREY, disc((0, 0, -0.18), (0, 0, -1), 0.63, 32, r_in=0.52))
    m.add("engine", "body", "#7B6A55", frustum((0, 0, -0.18), (0, 0, -0.6), 0.08, 0.26, 16, caps=False))
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (BX / 2 - 0.12), sy * (BY / 2 - 0.12), -0.01)
            m.add("thruster", "body", GREY, frustum(p, p + V(0, 0, -0.12), 0.025, 0.05, 8, caps=False))
    # star trackers on the +X upper corner
    tracker(m, V(BX / 2 + 0.02, -0.6, BZ - 0.35), (1, -0.3, 0.6), up=(0, 0, 1))
    tracker(m, V(BX / 2 + 0.02, -0.3, BZ - 0.35), (1, -0.1, 0.7), up=(0, 0, 1))
    # THE WING: one wing on +X, three panels, standing off on a long arm and a cranked strut, cells to +Y
    zw = BZ * 0.72
    m.add("wing-arm", "body", DARK, rod(V(BX / 2, 0, zw), V(BX / 2 + 1.1, 0, zw), 0.05, 8))
    m.add("wing-strut", "body", DARK, rod(V(BX / 2, 0.0, zw - 0.9), V(BX / 2 + 0.9, 0, zw - 0.05), 0.03, 6))
    array_wing(m, 1, BX / 2 + 1.0, 3, 1.85, 2.2, (8, 6), yoke=0.25, cell_col="#2A3E7A", frame_col="#3A3F48", back_col="#1E2126",
               line_col="#9AA3B2", z=zw)
    # THE MAGNETOMETER BOOM: a thin grey rod along -X from the upper corner, small sensors along it
    b0 = V(-BX / 2, 0.3, BZ - 0.4)
    b1 = b0 + V(-5.2, 0, 0.5)
    m.add("boom", "body", "#C9CDD2", rod(b0, b1, 0.025, 6))
    m.add("boom-hinge", "body", DARK, box(b0 + V(-0.09, 0, 0), (0.16, 0.14, 0.14)))
    m.add("boom-sensor", "body", "#D7DBDF", merge([frustum(b0 + (b1 - b0) * t - V(0.06, 0, 0), b0 + (b1 - b0) * t + V(0.06, 0, 0), 0.045, 0.045, 8) for t in (0.45, 0.7, 1.0)]))
    harness(m, [(BX / 2 - 0.1, 0.9, BZ + 0.02), (0.6, 0.95, BZ + 0.02), (0.6, 0.6, BZ + 0.02)], 0.015, "#C9C6BC", clips=GREY)
    return palette(m, {(None, "#9AA1AB"): GREY, (None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#C9C6BC"): WHITE,
                       (None, "#3A3F48"): DARK, (None, "#B9BEC6"): GRID, (None, "#C8CDD4"): "#B5BCC5", (None, "#D7DBDF"): WHITE, (None, "#C9CDD2"): WHITE,
                       (None, "#7B6A55"): GREY, (None, "#3A4250"): "#2A3240"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
