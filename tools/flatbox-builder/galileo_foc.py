"""Galileo Full Operational Capability craft (OHB System, payload SSTL), GSAT0201 onward, launched from 2014: second pass of internal #411.

Metres, the app's axes, kept from the first build: +Z the navigation antenna (the Earth), +X the wing axis (Galileo's Y), +Y Galileo's -X
(the black face kept to the Sun), the clock end at -Y, the cells toward +Y.

PUBLISHED (cited in the registry row, unchanged): the box 2.53 x 1.2 x 1.1 m, the arrays 5.000 x 1.082 m each of two panels, 14.67 m tip
to tip, the L-band antenna 1.4 m across, the -X end a black blanket and the clock end and the wing faces mostly radiators (EUSPA, 'Galileo
Satellite Metadata'; eoPortal); ESA's caption: the hexagonal search-and-rescue antenna beside the navigation antenna, a pair of infrared
Earth sensors, the laser retroreflector.
READ OFF A PICTURE, LOOKED AT ONLY: OHB's display model of the FOC craft at ILA 2018 (Wikimedia Commons 'ILA 2018, Schönefeld (1X7A5241).jpg'):
a box in glossy black blanket; on its Earth face the navigation antenna as a broad plate of gold rings packed edge to edge; a grey
honeycomb plate (the retroreflector) and small white sensor boxes beside it; at the far end a white disc on a post among five gold
ribbed helices; on the broad faces silver radiator blocks with bars across them and small white units; the wings on white tube yokes
from a white drive, the cells blue in strings parted by copper lines, white edges.
OURS (not published): the antenna's outline (a twelve-sided plate), the rings' count and pitch, the helices' size, every radiator
block, sensor and unit, the yoke's shape.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "galileo-foc"
BX, BY, BZ = 1.2, 2.53, 1.1
SPAN = 14.67
WHITE = "#E3E5E2"
DARK = "#1E2026"
GREY = "#8F97A3"
SILVER = "#BCC3CC"
GOLD = "#C9963E"
GOLD_D = "#8A6230"
COPPER = "#B0683A"


def build():
    m = Model("galileo-foc")
    zf = BZ / 2
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_BLACK, faces="xXyYzZ", seed=11, cut=0.2, crinkle=0.012)
    # the broad (wing) faces: silver radiator blocks with bars across them, small white units
    for sx in (-1, 1):
        x = sx * (BX / 2 + 0.03)
        for y, z, w, h in ((-0.75, 0.15, 0.55, 0.32), (-0.05, -0.2, 0.5, 0.28), (0.7, 0.15, 0.45, 0.3)):
            m.add("radiator-block", "body", SILVER, box((x, y, z), (0.05, w, h)))
            m.add("radiator-bar", "body", WHITE, merge([rod((x + sx * 0.035, y - w / 2 - 0.05, z + k * h * 0.3), (x + sx * 0.035, y + w / 2 + 0.05, z + k * h * 0.3), 0.012, 4) for k in (-1, 1)]))
        m.add("unit", "body", WHITE, merge([box((sx * (BX / 2 + 0.05), y, z), (0.09, 0.14, 0.12)) for y, z in ((0.25, -0.35), (-0.45, 0.38), (1.05, -0.3))]))
    # the clock end (Galileo's +X, the app's -Y): a pale radiator panel with seams; the far face (-Z): the separation ring
    m.add("clock-radiator", "body", SILVER, box((0, -BY / 2 - 0.025, 0), (BX * 0.86, 0.02, BZ * 0.8)))
    m.add("clock-seam", "body", GREY, lib.seams_on_face((0, -BY / 2 - 0.036, 0), (0, -1, 0), (1, 0, 0), BX * 0.86 - 0.01, BZ * 0.8 - 0.01, 3, 2, width=0.015, lift=0.0))
    m.add("sep-ring", "body", GREY, torus((0, 0, -zf - 0.03), (0, 0, 1), 0.4, 0.025, 28, 5))
    # --- the Earth face: the navigation antenna, gold rings packed edge to edge on a twelve-sided plate, overhanging the box
    fz = zf + 0.03
    ca = V(0, -0.35, fz)
    m.add("nav-plate", "body", GOLD_D, prism(ca, (0, 0, 1), 12, 1.4, 0.05, start=(1, 0, 0)))
    pitch = 0.155
    rings, holes = [], []
    for j in range(-5, 6):
        for i in range(-5, 6):
            x = (i + 0.5 * (j % 2)) * pitch
            y = j * pitch * 0.866
            if x * x + y * y > 0.62 ** 2:
                continue
            p = ca + V(x, y, 0.058)   # 8 mm proud of the plate; the hole fills the ring's middle in the ring's own plane, no overlap
            rings.append(disc(p, (0, 0, 1), 0.07, 12, r_in=0.032))
            holes.append(disc(p, (0, 0, 1), 0.031, 8))
    m.add("nav-ring", "body", GOLD, merge(rings))
    m.add("nav-ring-hole", "body", COPPER, merge(holes))
    # the laser retroreflector (a grey honeycomb plate) and two white Earth sensors beside the antenna, toward -Y
    rp = V(0.3, -1.05, fz)
    m.add("lrr-plate", "body", "#6C737E", box(rp + V(0, 0, 0.02), (0.34, 0.3, 0.04), faces="xXyYZ"))
    m.add("lrr-cells", "body", SILVER, hex_cells(rp + V(0, 0, 0.042), (0, 0, 1), (1, 0, 0), 0.15, 0.05, 0.008, shape=lambda x, y: abs(x) < 0.15 and abs(y) < 0.13))
    for x in (-0.35, -0.12):
        m.add("earth-sensor", "body", WHITE, box((x, -1.05, fz + 0.07), (0.16, 0.14, 0.14), faces="xXyYZ"))
        m.add("earth-sensor-eye", "body", DARK, frustum((x, -1.05, fz + 0.14), (x, -1.05, fz + 0.18), 0.03, 0.04, 8, caps=False))
    # the far end (+Y): the white disc on its post among five gold ribbed helices (the search-and-rescue antenna)
    hc = V(0.0, 0.85, fz)
    m.add("sar-post", "body", WHITE, frustum(hc, hc + V(0, 0, 0.3), 0.03, 0.025, 8))
    m.add("sar-disc", "body", WHITE, frustum(hc + V(0, 0, 0.3), hc + V(0, 0, 0.33), 0.16, 0.16, 18))
    for k in range(5):
        a = math.radians(90 + 72 * k)
        p = hc + V(0.32 * math.cos(a), 0.32 * math.sin(a), 0)
        helix(m, p, (0.25 * math.cos(a), 0.25 * math.sin(a), 1), 0.26, 0.06, radome=GOLD, band=GOLD_D, cup_col=GREY, bands=4, seg=10, tip=False)
    m.add("sband", "body", WHITE, frustum((0.42, 0.3, fz), (0.42, 0.3, fz + 0.12), 0.08, 0.05, 12))
    # --- the wings: a white drive and white tube yoke, two panels of 2.5 x 1.082 m, cells in strings parted by copper lines, white edges
    yoke = (SPAN / 2 - BX / 2 - 0.22 - 5.0 - 0.04)
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * BX / 2, 2, 2.5, 1.082, (2, 4), yoke=yoke, gap=0.04, cell_col="#27407A", frame_col="#D8DBDF", back_col="#3A3F48", line_col=COPPER, sada_col=WHITE, z=0.0)
    return palette(m, {(None, "#D8DBDF"): WHITE, (None, "#8E959F"): GREY, (None, "#3A3F48"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
