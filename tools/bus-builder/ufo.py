"""UHF Follow-On (UFO): the US Navy's four UFO satellites still in the catalogue (F2, F4, F10, F11), on the Hughes (Boeing) 601 bus, routed by catalogue
number from site/js/data/familyroutes.js, drawn in models/highorbit (2026-12-22) TO THE MAKER'S PUBLISHED RENDERS.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 4.0 m, 'Diameter' 3.0 m, 'Span' 18.3 m, 3 023 kg (F4), bus
'HS-601'. Wikipedia (UHF Follow-On satellite): the arrays span 18.4 m; satellites 4 to 11 carry an EHF package with an Earth-coverage beam and a steerable spot
beam; 8 to 10 carry Global Broadcast Service Ka-band antennas (not drawn).
THE PICTURES, OPEN (public domain, US Navy; looked at, nothing of them is in the file): Wikimedia Commons 'UFO satellite.jpg' (the Block 1 artist's
impression on Wikipedia's article) and 'UFO satellite 2.jpg' (the Navy's later graphic, PEO Space Systems). REDRAWN 22 Dec 2026 (the licence rule): the maker's
renders on a source this repository no longer uses are no longer drawn from; the shape is checked against these two and is unchanged (the later graphic draws four
panels a wing, the Block 1 picture three: the three of Block 1 are kept). They show: on the Earth face, the LARGE WHITE LATTICE of the UHF transmit antenna, a rounded square
cup of triangulated struts round a white array; a WHITE FLAT PANEL hanging below it; a DARK-BLUE LATTICE on the east corner and, from Block 2, TWO SMALL EHF
DISHES beside it; a gold box; gold yokes; two wings of three panels with red string lines.
WHAT IS OURS (ESTIMATED): the box's 2.4 x 2.6 x 2.4 m, the lattice's 2.7 m and 0.9 m depth, the flat panel's 0.8 x 1.5 m, the EHF dishes' 0.65 and 0.5 m, the
2.2 m panel width. All four are drawn with the EHF dishes (F2, Block 1, had none).
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402

FILE_ID = "ufo"
SX, SY, SZ = 2.4, 2.6, 2.4
P = {
    "id": FILE_ID, "box": (SX, SY, SZ), "wall": GOLD, "tape": BLANKET_BLACK, "deck": GOLD_D, "aft": GOLD,
    "rad_tiles": (4, 4), "crinkle": 0.035,
}
LATTICE = "#EDEFF2"


def rounded_square(c, half, r, n_corner=4):
    """Points round a rounded square in the XY plane, centre c."""
    pts = []
    for qx, qy, a0 in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)):
        cx, cy = c[0] + qx * (half - r), c[1] + qy * (half - r)
        for k in range(n_corner + 1):
            a = math.radians(a0 + 90 * k / n_corner)
            pts.append(np.array([cx + r * math.cos(a), cy + r * math.sin(a), c[2]]))
    return pts


def build(wings=True):
    m = Model(FILE_ID)
    body(m, P)
    zf = SZ / 2
    # the UHF transmit antenna: a white array on the deck inside a cup of triangulated struts
    z0, z1 = zf + 0.25, zf + 1.15
    front = rounded_square((0, 0, z1), 1.35, 0.45)
    back = rounded_square((0, 0, z0), 0.85, 0.3)
    rods = [lib.rod(tuple(front[i]), tuple(front[(i + 1) % len(front)]), 0.03, 5) for i in range(len(front))]
    rods += [lib.rod(tuple(back[i]), tuple(back[(i + 1) % len(back)]), 0.025, 5) for i in range(len(back))]
    for i in range(len(front)):
        j = int(round(i * len(back) / len(front))) % len(back)
        rods.append(lib.rod(tuple(back[j]), tuple(front[i]), 0.018, 4))
        rods.append(lib.rod(tuple(back[j]), tuple(front[(i + 1) % len(front)]), 0.014, 4))
    # the face's triangulation: chords across the front ring
    nf = len(front)
    for i in range(0, nf, 2):
        rods.append(lib.rod(tuple(front[i]), tuple(front[(i + nf // 3) % nf]), 0.012, 4))
    m.add("uhf-lattice", "body", LATTICE, lib.merge(rods))
    m.add("uhf-array", "body", WHITE, lib.frustum((0, 0, z0 + 0.02), (0, 0, z0 + 0.5), 0.8, 1.05, 20, caps=False))
    m.add("uhf-array-face", "body", "#D7DBE1", lib.disc((0, 0, z0 + 0.02), (0, 0, 1), 0.8, 20))
    for k in range(6):
        a = 2 * math.pi * k / 6
        p = (0.55 * math.cos(a), 0.55 * math.sin(a), z0 + 0.03)
        helix(m, p, (p[0], p[1], z0 + 0.6), 0.09, 3.0, r=0.01, col=WHITE, label="uhf-helix")
    helix(m, (0, 0, z0 + 0.03), (0, 0, z0 + 0.65), 0.1, 3.5, r=0.01, col=WHITE, label="uhf-helix")
    m.add("lattice-post", "body", GREY, lib.merge([lib.rod((qx * 0.7, qy * 0.7, zf + 0.002), (qx * 0.7, qy * 0.7, z0 + 0.01), 0.03, 6) for qx in (-1, 1) for qy in (-1, 1)]))
    # the white flat panel hanging below the lattice, off the west edge
    m.add("flat-antenna-arm", "body", GREY, lib.rod((0.0, -SY / 2 + 0.05, zf - 0.3), (0.0, -SY / 2 - 0.45, zf - 0.6), 0.03, 6))
    pad(m, (0.0, -SY / 2 - 0.5, zf - 0.6), unit((0, -0.5, 0.86)), (1, 0, 0), 0.8, 1.5, 0.05, WHITE, "flat-antenna", role="body")
    # the dark-blue lattice on the east corner of the deck and the two EHF dishes
    blat = []
    bx, by, bz = 0.0, SY / 2 - 0.35, zf + 0.002
    for i in range(5):
        x = bx - 0.8 + 0.4 * i
        blat.append(lib.rod((x, by - 0.25, bz), (x, by + 0.25, bz + 0.5), 0.02, 4))
        blat.append(lib.rod((x, by + 0.25, bz), (x, by - 0.25, bz + 0.5), 0.02, 4))
    blat.append(lib.rod((bx - 0.8, by - 0.25, bz + 0.5), (bx + 0.8, by - 0.25, bz + 0.5), 0.022, 4))
    blat.append(lib.rod((bx - 0.8, by + 0.25, bz + 0.5), (bx + 0.8, by + 0.25, bz + 0.5), 0.022, 4))
    m.add("dark-lattice", "body", "#26305C", lib.merge(blat))
    m.add("ehf-mast", "body", GREY, lib.rod((0.75, SY / 2 - 0.2, zf + 0.002), (0.75, SY / 2 - 0.2, zf + 0.75), 0.03, 6))
    odish(m, "ehf-dish", (0.75, SY / 2 + 0.05, zf + 0.95), unit((0, 0.6, 0.8)), 0.33, 0.33, arm_from=(0.75, SY / 2 - 0.2, zf + 0.75), front=WHITE, depth=0.07)
    m.add("ehf-mast", "body", GREY, lib.rod((-0.8, SY / 2 - 0.2, zf + 0.002), (-0.8, SY / 2 - 0.2, zf + 0.55), 0.03, 6))
    odish(m, "ehf-dish", (-0.8, SY / 2 + 0.02, zf + 0.72), unit((0, 0.5, 0.86)), 0.25, 0.25, arm_from=(-0.8, SY / 2 - 0.2, zf + 0.55), front=WHITE, depth=0.06)
    aft(m, {"box": (SX, SY, SZ), "ring": 0.6})
    if wings:
        wing_set(m, SX, 18.3, 3, 2.2, kind="v", yoke=1.1, cells=(4, 6), cell_col="#2D46A8", yoke_col=GOLD_D, stripes=("#A0443A", 2))
    return palette(m, {**COMMON_FOLDS})
