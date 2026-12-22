"""POLAR (NASA's Global Geospace Science POLAR, 1996-013A, NORAD 23802): a photo-matched build, routed by catalogue number from
site/js/data/familyroutes.js (models/highorbit-6, 2026-12-22).

Metres, the app's axes: the spin axis is +Z (the end with the instrument platform).

WHAT IS PUBLISHED, AND USED AS THE SIZE: NSSDCA (nssdc.gsfc.nasa.gov, 1996-013A): "cylindrical, approximately 2.8 m in diameter by 1.25 m high
(plus 1.25 m for its two despun platforms), with body-mounted solar cells", 1 250 kg, long wire spin-plane antennas, inertial booms and axial
antennas. McDowell's GCAT (CC BY 4.0): span 130 m (the wire antennas), bus 'Wind', shape 'Cyl + Ant'.
PICTURES, LOOKED AT ONLY (nothing of them is in the file): NASA's line drawing of POLAR (Wikimedia Commons, File:Polar_line_drawing.jpg, public
domain): a drum of cells in two bands round a belt, a white top deck with the instrument boxes and the despun platform, two lattice booms out of
opposite sides (a magnetometer at one tip, a search-coil loop at the other), axial antennas up and down, four spin-plane wire antennas.
WHAT IS OURS (ESTIMATED): the lattice booms' 6 m and 0.25 m section, the axial antennas' 6 m, the instrument boxes' sizes and places, the lower
despun platform's dish. The four 65 m spin-plane wires are a few millimetres thick and are NOT drawn (only their deployer units are).
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scifam import *  # noqa: F401,F403,E402

FILE_ID = "nasa-polar"
WHITE_DECK = "#E2E0DC"


def build(wings=True):
    m = sci_model(FILE_ID)
    r, hb = 1.4, 0.6
    # two bands of cells round a 5 cm belt (the drawing's seam at mid height)
    drum(m, 24, r, hb, -0.325, cells=(3, 4), top=SILVER_FOIL, bottom=GOLD, label="drum-low")
    drum(m, 24, r, hb, 0.325, cells=(3, 4), top=WHITE_DECK, bottom=SILVER_FOIL, label="drum-high")
    m.add("belt", "body", SILVER_D, lib.frustum((0, 0, -0.03), (0, 0, 0.03), r - 0.03, r - 0.03, 24, caps=False))
    zt = 0.625
    # the top deck: the despun platform on its column, and the spun instruments round it
    m.add("despun-column", "body", GREY, lib.frustum((0, 0, zt - 0.05), (0, 0, zt + 0.45), 0.3, 0.3, 16, caps=False))
    m.add("despun-plate", "body", STRUCT, lib.box((0.0, 0.0, zt + 0.48), (1.1, 0.7, 0.06)))
    for k, (x, y, w, d, h, col) in enumerate(((-0.25, 0.05, 0.4, 0.4, 0.35, BLANKET_BLACK), (0.25, -0.05, 0.35, 0.3, 0.3, SILVER_FOIL), (0.1, 0.25, 0.2, 0.15, 0.2, GOLD))):
        pad(m, (x, y, zt + 0.51), (0, 0, 1), (1, 0, 0), w, d, h, col, "platform-instrument", crinkle=0.008, seed=k)
    for k, (x, y, w, d, h, col) in enumerate(((-0.75, 0.55, 0.6, 0.45, 0.3, GOLD), (0.7, -0.55, 0.5, 0.4, 0.22, BLANKET_BLACK), (0.55, 0.75, 0.3, 0.3, 0.25, SILVER_FOIL), (-0.4, -0.85, 0.35, 0.25, 0.2, GOLD))):
        pad(m, (x, y, zt), (0, 0, 1), (1, 0, 0), w, d, h, col, "deck-instrument", crinkle=0.008, seed=10 + k)
    # the lower despun platform: a column and a small dish
    m.add("aft-column", "body", GREY, lib.frustum((0, 0, -zt + 0.05), (0, 0, -zt - 0.55), 0.25, 0.25, 16, caps=False))
    dish(m, "aft-dish", (0, 0, -zt - 0.75), (0, 0, -1), 0.8, (0, 0, -zt - 0.5))
    # the two lattice booms out of opposite sides, a magnetometer and a search-coil loop at their tips
    a = math.radians(20)
    ux, uy = math.cos(a), math.sin(a)
    truss(m, (ux * (r - 0.15), uy * (r - 0.15), -0.3), (ux * 7.4, uy * 7.4, -0.3), w=0.25, bay=0.45, label="boom")
    m.add("magnetometer", "body", WHITE, lib.frustum((ux * 7.4, uy * 7.4, -0.3), (ux * 7.7, uy * 7.7, -0.3), 0.09, 0.09, 10))
    truss(m, (-ux * (r - 0.15), -uy * (r - 0.15), -0.3), (-ux * 7.4, -uy * 7.4, -0.3), w=0.25, bay=0.45, label="boom")
    q0 = np.array((-ux * 7.4, -uy * 7.4, -0.3))
    t = np.array((-uy, ux, 0.0))
    z = np.array((0, 0, 1.0))
    loop = [q0 + t * 0.1, q0 + t * 0.1 - z * 0.9, q0 + t * 0.9 - z * 0.9, q0 + t * 0.9, q0 + t * 0.1]
    m.add("search-coil-loop", "body", BLACK, lib.merge([lib.rod(tuple(loop[i]), tuple(loop[i + 1]), 0.025, 6) for i in range(4)]))
    # axial antennas up and down, a sphere near each tip
    for sg in (1, -1):
        z0 = sg * (zt + 0.48 + 0.06) if sg > 0 else -zt - 0.6
        m.add("axial-antenna", "body", "#B9C79A", lib.rod((0, 0, z0), (0, 0, sg * 6.6), 0.025, 6))
        m.add("axial-sphere", "body", "#B9C79A", lib.sphere((0, 0, sg * 5.9), 0.07, 6, 10, axis=(0, 0, 1)))
    # the four spin-plane wire deployers (the wires themselves are not drawn)
    for k in range(4):
        b = math.radians(65 + 90 * k)
        cx, cy = math.cos(b) * (r - 0.02), math.sin(b) * (r - 0.02)
        m.add("wire-deployer", "body", BLACK, lib.box((cx, cy, 0.3), (0.16, 0.16, 0.18), R=rot_z(b)))
    return finish(m)
