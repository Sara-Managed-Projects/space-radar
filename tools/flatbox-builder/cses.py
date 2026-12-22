"""CSES (ZHANGHENG 1), the China-Italy seismo-electromagnetic satellites: NORAD 43194 (CSES-1, 2018) and 64393 (CSES-2, 2025).

REDRAWN 22 Dec 2026 (the owner's licence rule): the first file came out of a private tool whose layout was read off pictures on a site
whose terms forbid reuse. This drawing follows the CSES Mission's own labelled drawing on Wikimedia Commons, 'CSES Satellite.jpg'
(CC BY-SA 4.0, author CSES Mission; looked at for the layout, nothing of it is in the file).
READ OFF THE DRAWING: a cube with a lighter top deck; one wing of three panels from one face's upper edge on a short yoke; four long thin
booms with small spheres at their tips leaving the cube's corners in four directions (EFD, the electric-field detector); a long boom with
small sensor bodies along it straight down from the bottom (HPM, the high-precision magnetometer) and a second, shorter one slanting
down with a cross of sensors at its tip (SCM, the search-coil magnetometer); on the deck and the faces: the GNSS occultation antenna,
the particle detectors HEPD and HEPP, the Langmuir probe (LP) and the plasma analyser (PAP) on short arms.
PUBLISHED (Wikipedia, 'CSES Mission', read 2026-12-22): 'a 3-axes stabilized satellite, based on the Chinese CAST2000 platform, with a mass
of about 730 kg', its instruments by name, a circular sun-synchronous orbit at about 500 km.
OURS: every size, read off the drawing's proportions: the 1.4 m cube, the wing's three 1.4 x 1.2 m panels, the EFD booms' 4.4 m, the HPM
boom's 4.6 m, the SCM boom's 3 m. The booms are drawn about 2.5 times thicker than real tubes and the spheres larger, so that they read at
the app's framing.
Metres, the app's axes: the magnetometer booms toward the Earth (+Z), the deck to the sky, the wing along -X with its cells on +Y.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "cses"
B = 1.4
SIDE = ["#5E7064", "#56685C", "#66786C"]
DECK = "#7FA6A8"
CELL = "#22408A"
LINE = "#3B4F7A"
BOOM = "#1E2126"
STEEL = "#B7BCC2"
WHITE = "#E3E4E0"
PINK = "#B24E8E"


def boom(m, a, d, length, r=0.028, ball=0.075, bands=5):
    a, d = V(a), unit(V(d))
    b = a + d * length
    m.add("boom", "body", BOOM, rod(a, b, r, 6))
    m.add("boom-band", "body", STEEL, merge([frustum(a + d * (length * (i + 1) / (bands + 1) - 0.03), a + d * (length * (i + 1) / (bands + 1) + 0.03),
                                                     r * 1.5, r * 1.5, 8) for i in range(bands)]))
    if ball:
        m.add("sphere", "body", STEEL, sphere(b + d * ball, ball, 10, 6))
    return b


def build():
    m = Model(FILE_ID)
    flib.blanket_box(m, "body-foil", (0, 0, 0), (B, B, B), SIDE, faces="xXyYz", seed=81, panels=(2, 2), crinkle=0.006)
    # the top deck (the sky face): its plate cut into tiles and lines, flush
    el, ln = flib.flush_field((0, 0, -B / 2 - 0.02), (1, 0, 0), (0, -1, 0), B, B, 3, 3, margin=0.03, gap=0.02)
    m.add("deck", "body", DECK, el)
    m.add("deck-line", "body", "#5F8486", ln)
    m.add("deck-edge", "body", "#5F8486", box((0, 0, -B / 2 - 0.01), (B, B, 0.02), faces="xXyY"))
    zd = -B / 2 - 0.02
    # on the deck: HEPD (a box with two round windows), the GNSS occultation antenna (pink), a sun sensor, a star tracker pair
    m.add("hepd", "body", WHITE, box((-0.2, 0.25, zd - 0.17), (0.42, 0.36, 0.34)))
    m.add("hepd-window", "mirror", "#13161B", merge([disc((-0.2 + dx, 0.25, zd - 0.346), (0, 0, -1), 0.07, 14) for dx in (-0.1, 0.1)]))
    m.add("gnss", "body", PINK, box((0.45, -0.45, zd - 0.12), (0.16, 0.16, 0.24)))
    m.add("gnss", "body", PINK, frustum((0.45, -0.45, zd - 0.24), (0.45, -0.45, zd - 0.36), 0.06, 0.02, 10))
    m.add("sun-sensor", "body", STEEL, box((0.3, 0.45, zd - 0.04), (0.1, 0.1, 0.08)))
    for sy in (-1, 1):
        flib.tracker_clear(m, (-0.5, sy * 0.45, zd), (-0.2, sy * 0.3, -1), up=(1, 0, 0), r=0.05)
    # on +X: HEPP (three particle telescopes on a bracket), and the LP and PAP on short arms from the -Y face's lower edge
    m.add("hepp", "body", WHITE, box((B / 2 + 0.14, 0.2, 0.0), (0.28, 0.4, 0.36)))
    m.add("hepp-tubes", "body", STEEL, merge([frustum((B / 2 + 0.28, 0.2, z), (B / 2 + 0.4, 0.2, z), 0.05, 0.06, 10) for z in (-0.1, 0.1)]))
    m.add("pap", "body", PINK, box((-0.3, -B / 2 - 0.14, 0.4), (0.22, 0.28, 0.18)))
    lp = boom(m, (0.25, -B / 2, 0.55), (0.2, -0.6, 0.5), 0.5, r=0.015, ball=0.04, bands=0)
    # the launch ring and two antennas on the Earth face
    m.add("ring", "body", "#C9A43E", frustum((0, 0, B / 2 + 0.01), (0, 0, B / 2 + 0.09), 0.45, 0.44, 28, caps=False))
    m.add("ring", "body", "#C9A43E", disc((0, 0, B / 2 + 0.09), (0, 0, 1), 0.44, 28, r_in=0.39))
    m.add("antenna", "body", WHITE, merge([frustum((sx * 0.5, sy * 0.5, B / 2 + 0.01), (sx * 0.5, sy * 0.5, B / 2 + 0.16), 0.05, 0.03, 10)
                                           for sx, sy in ((1, -1), (-1, 1))]))
    # EFD: four booms in a tetrahedral spread from the cube's corners, spheres at their tips
    for d in ((1, 1, -1), (1, -1, 1), (-1, 1, 1), (-1, -1, -1)):
        corner = V(d[0] * B / 2, d[1] * B / 2, d[2] * B / 2) * 0.96
        boom(m, corner, d, 4.4)
    # HPM: straight down (toward the Earth) from the bottom, sensor bodies along it
    hb = boom(m, (-0.45, -0.45, B / 2 + 0.02), (0, 0, 1), 4.6, r=0.03, ball=0, bands=7)
    m.add("hpm-sensors", "body", WHITE, merge([box((-0.45, -0.45, B / 2 + 1.6), (0.12, 0.12, 0.2)), box((-0.45, -0.45, B / 2 + 4.62), (0.14, 0.14, 0.24))]))
    # SCM: slanting down, a cross of three coils at its tip
    sb = boom(m, (0.55, 0.0, B / 2 + 0.02), (0.6, 0.15, 1), 3.0, r=0.025, ball=0, bands=5)
    m.add("scm", "body", STEEL, merge([rod(sb - V(0.22, 0, 0), sb + V(0.22, 0, 0), 0.03, 8), rod(sb - V(0, 0.22, 0), sb + V(0, 0.22, 0), 0.03, 8),
                                       rod(sb - V(0, 0, 0.0), sb + V(0, 0, 0.25), 0.03, 8)]))
    # the wing: three panels along -X from the -X face's upper half, cells on +Y
    flib.array_wing_flush(m, -1, -(B / 2 + 0.02), 3, 1.4, 1.2, (8, 6), yoke=0.5, gap=0.05, cell_col=CELL, frame_col="#4A5568",
                          back_col="#2F3440", line_col=LINE, sada_col=BOOM, z=-0.3, thick=0.05, sada_r=0.12)
    fold = {"#2F3440": BOOM, "#1E2025": BOOM, "#2E3238": BOOM, "#4A5568": LINE, "#5F8486": "#5F8486", "#66786C": "#5E7064", "#1A2230": "#13161B"}
    return palette(m, {(None, k): v for k, v in fold.items()})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
