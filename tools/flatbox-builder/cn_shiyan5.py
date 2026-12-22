"""Shiyan-5 (Tansuo-5, 2013), a CAST experimental remote-sensing satellite, drawn from a render.

Metres, the app's axes: the Earth face (the camera's barrel) on +Z, the one wing along +X, its cells to +Y.

PUBLISHED: Gunter's Space Page (sy-5.htm): an experimental remote-sensing satellite "based on the CAST1000 bus", about 700 kg,
"Deployable solar array". GCAT (McDowell, CC BY 4.0), 2013-068A: DFHZ / HARB, bus "CAST-3000?", 700 kg, 1.0 m long, 1.0 m across,
4.0 m span, "Box + 1 Pan" (the two sources differ on the bus; both give one wing).
READ OFF PICTURES, LOOKED AT ONLY: the render on Gunter's Space Page (sy-5__1.jpg, credited CAST): a tall box in crinkled gold
film, on its top a wide short barrel (the camera's hood) with a dark mouth, a thin white mast with a block on it at one top
corner, a white panel with black stripes low on one side, and ONE wing of three dark blue panels in white frames standing off one
side.
OURS (not published): the body 1.1 x 1.1 x 1.3 m, the barrel's 0.8 m, the panels 0.85 x 1.0 m, every small part.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK

FILE_ID = "shiyan-5"
BX, BY, BZ = 1.1, 1.1, 1.3


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xXyYz", seed=41, cut=0.18, crinkle=0.018, panels=(2, 2))
    top = BZ / 2
    blanket(m, "deck", V(0, 0, top + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_GOLD, seed=43, cut=0.18, crinkle=0.012, panels=(1, 1))
    # the camera's barrel on top
    c = V(0.05, 0.05, top + 0.02)
    m.add("barrel", "foil", FOIL_GOLD[2], frustum(c, c + V(0, 0, 0.32), 0.4, 0.4, 24, caps=False))
    m.add("barrel-rim", "body", GREY, torus(c + V(0, 0, 0.32), (0, 0, 1), 0.4, 0.015, 24, 4))
    m.add("barrel-inside", "body", DARK, frustum(c + V(0, 0, 0.32), c + V(0, 0, 0.05), 0.385, 0.385, 24, caps=False))
    m.add("barrel-mouth", "mirror", "#1A2230", disc(c + V(0, 0, 0.06), (0, 0, 1), 0.38, 24))
    # the mast with its block at one top corner, the white striped panel low on -Y
    mb = V(-0.45, -0.45, top)
    m.add("mast", "body", WHITE, rod(mb, mb + V(0, 0, 0.75), 0.02, 6))
    m.add("mast-block", "body", WHITE, box(mb + V(0.06, 0, 0.3), (0.1, 0.12, 0.14)))
    radiator(m, V(-0.15, -BY / 2 - 0.012, -0.35), (0, -1, 0), (1, 0, 0), 0.7, 0.45, col=WHITE, line_col=DARK, nl=6)
    whip(m, V(0.5, -0.5, top), (0.2, -0.2, 1), 0.45)
    sensor(m, V(0.4, 0.45, top + 0.01), (0, 0.3, 1), r=0.04)
    tracker(m, V(-0.4, 0.4, top + 0.01), (-0.3, 0.4, 1), r=0.035)
    ring(m, -BZ / 2 - 0.01, 0.4, 0.08)
    thrusters(m, [V(sx * 0.45, sy * 0.45, -BZ / 2 - 0.01) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.015)
    # THE WING: one wing of three panels in white frames
    wing(m, 1, BX / 2, 3, 0.85, 1.0, (5, 6), z=0.0, yoke=0.25, cell_col="#24386E", frame_col="#D7DBDF", back_col="#3A3F48", sada_r=0.06)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY, (None, "#D7DBDF"): WHITE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
