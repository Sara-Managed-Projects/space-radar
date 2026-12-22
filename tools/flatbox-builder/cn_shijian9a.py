"""Shijian-9A (2012), SAST/CAST's technology satellite on the CAST2000 bus (electric propulsion and control tests), drawn from a render.

Metres, the app's axes: the Earth face on +Z, the two wings along X, the cells to +Y.

PUBLISHED: Gunter's Space Page (sj-9a.htm): "based on the CAST-2000 bus", about 790 kg, a LIPS-200 ion thruster and HET-40 Hall
thrusters, "2 deployable solar arrays", Earth-observation instruments for technology tests. GCAT (McDowell, CC BY 4.0), 2012-056A:
SAST, bus CAST-2000, 800 kg, 2.9 m long, 2.5 m across (the launch envelope), 8.6 m span, "Box + 2 Pan".
READ OFF PICTURES, LOOKED AT ONLY: the render on Gunter's Space Page (sj-9a__1.jpg): a box in gold film, a short wide gold drum
standing out of one side with a dark round centre and a red ring (the camera's mouth), a white top deck with a few small red and
white parts, a wing of three pale panels on each side on a thin rod arm.
OURS (not published): the body 1.4 x 1.3 x 1.5 m, the drum's 0.9 m, the panels 0.95 x 1.3 m, the ion and Hall thrusters' place on
the anti-Earth end, every small part.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK

FILE_ID = "shijian-9a"
BX, BY, BZ = 1.4, 1.3, 1.5
RED = "#B23A30"


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xXyYz", seed=31, cut=0.2, crinkle=0.016, panels=(2, 2))
    top = BZ / 2
    m.add("deck", "body", WHITE, box((0, 0, top + 0.01), (BX, BY, 0.02)))
    # the drum out of the -Y side: the camera's mouth
    d0 = V(0.1, -BY / 2 - 0.02, 0.05)
    m.add("drum", "foil", FOIL_GOLD[2], frustum(d0, d0 + V(0, -0.45, 0), 0.45, 0.45, 28, caps=False))
    m.add("drum-face", "body", FOIL_GOLD[1], disc(d0 + V(0, -0.45, 0), (0, -1, 0), 0.45, 28, r_in=0.2))
    m.add("drum-ring", "body", RED, torus(d0 + V(0, -0.46, 0), (0, -1, 0), 0.2, 0.025, 20, 4))
    m.add("drum-mouth", "mirror", "#1A2230", disc(d0 + V(0, -0.40, 0), (0, -1, 0), 0.19, 20))
    m.add("drum-inside", "body", DARK, frustum(d0 + V(0, -0.46, 0), d0 + V(0, -0.40, 0), 0.19, 0.19, 20, caps=False))
    # the top deck: small red and white parts, a dish, whips
    m.add("red-box", "body", RED, merge([box(V(x, y, top + 0.07), (0.1, 0.1, 0.1)) for x, y in ((-0.45, 0.4), (0.4, 0.35), (-0.1, -0.4))]))
    m.add("white-can", "body", WHITE, merge([frustum(V(x, y, top + 0.02), V(x, y, top + 0.2), 0.05, 0.04, 10) for x, y in ((0.0, 0.3), (0.45, -0.35))]))
    whip(m, V(-0.6, -0.55, top), (-0.2, -0.2, 1), 0.5)
    whip(m, V(0.6, 0.55, top), (0.2, 0.2, 1), 0.5)
    sensor(m, V(-0.4, 0.0, top + 0.02), (0, 0, 1), r=0.05)
    tracker(m, V(0.55, -0.1, top + 0.02), (0.3, -0.3, 1), r=0.04)
    radiator(m, V(BX / 2 + 0.01, 0, -0.3), (1, 0, 0), (0, 1, 0), 0.9, 0.6, nl=3)
    # the anti-Earth end: adapter, the ion thruster (a gridded disc) and two Hall thrusters
    ring(m, -BZ / 2 - 0.01, 0.5, 0.1)
    ion = V(0.35, 0.3, -BZ / 2 - 0.02)
    m.add("ion", "body", GREY, frustum(ion, ion + V(0, 0, -0.16), 0.13, 0.13, 16))
    m.add("ion-grid", "mirror", "#2A3240", disc(ion + V(0, 0, -0.167), (0, 0, -1), 0.11, 16))
    m.add("hall", "body", "#B9BEC6", merge([frustum(V(x, -0.35, -BZ / 2 - 0.02), V(x, -0.35, -BZ / 2 - 0.1), 0.06, 0.06, 12) for x in (-0.4, 0.4)]))
    m.add("hall-face", "body", DARK, merge([disc(V(x, -0.35, -BZ / 2 - 0.107), (0, 0, -1), 0.05, 12, r_in=0.02) for x in (-0.4, 0.4)]))
    thrusters(m, [V(sx * 0.6, sy * 0.55, -BZ / 2 - 0.01) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.016)
    # THE WINGS: three pale panels a side on a thin rod arm
    for s in (-1, 1):
        x0 = s * BX / 2
        m.add("arm", "body", GREY, rod((x0, 0, 0.1), (x0 + s * 0.35, 0, 0.1), 0.02, 6))
        wing(m, s, x0 + s * 0.35, 3, 0.95, 1.3, (6, 8), z=0.1, yoke=0.15, cell_col="#5D6F95", frame_col="#9AA3B2", back_col="#3A3F48", sada_r=0.05)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#C5CCD6"): WHITE, (None, "#2A3240"): "#1A2230", (None, "#B9BEC6"): "#9AA3B2"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
