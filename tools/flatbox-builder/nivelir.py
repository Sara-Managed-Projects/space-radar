"""Nivelir (14F150 family, TsNIIKhM): the small Russian inspector satellites, COSMOS 2504 (2015) and COSMOS 2538 on the map.
ILLUSTRATIVE: no picture of the craft is public; this is a form-factor model of what is published, not a photo-matched build.

Metres, the app's axes: the hexagonal body's axis along Z (+Z the end with the optics, toward the Earth), its faces wrapped in cells.

PUBLISHED: GCAT: about 100 kg, 1.0 m long, 0.4 m across, shape "Hex Cyl + Ant" (a hexagonal cylinder with antennas). Gunter's Space
Page (nivelir.htm): about 50 kg, solar cells and batteries, small chemical thrusters (observed manoeuvres); The Space Review (B.
Hendrickx, articles 4979 and 4982): a TsNIIKhM schematic giving 54 kg, an MVSK 84 hydrazine tank of about eight litres, an S-band
transmitter near 2280 MHz, and an inspector vision system with laser rangefinders (Wikipedia, Nivelir).
READ OFF PICTURES: none; no image of COSMOS 2504, 2538 or any Nivelir inspector was found.
OURS (everything about the look): the cells on the six faces, the silver end decks, the camera and rangefinder on the +Z end, the
whip and patch antennas, the thruster block and separation ring on the far end.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "nivelir"
L, A = 1.0, 0.4          # length and across flats (GCAT)
SILVER = "#B9BFC7"
SILVER_D = "#7E858F"
DARK = "#1E2126"
CELL = "#22335F"
WHITE = "#E4E6E3"


def build():
    m = Model("nivelir")
    z0, z1 = -L / 2, L / 2
    m.add("body", "body", SILVER_D, prism((0, 0, z0), (0, 0, 1), 6, A, L, start=(0, 1, 0)))
    # the six faces: cell strips in a thin frame, the body's corners left silver
    fw = A * math.tan(math.pi / 6)   # a face's width
    for k in range(6):
        t = math.pi / 2 + 2 * math.pi * k / 6
        n = V(math.cos(t), math.sin(t), 0)
        u = V(-math.sin(t), math.cos(t), 0)
        c = n * (A / 2 + 0.003)
        tiles = [grid(c + V(0, 0, z0 + 0.1 + (L - 0.2) * (j + 0.5) / 6) + u * (fw - 0.05) * (i - 0.5) / 2, u, (0, 0, 1), (fw - 0.05) / 2 - 0.008, (L - 0.2) / 6 - 0.01) for i in range(2) for j in range(6)]
        m.add("solar-panel", "solar-panel", CELL, merge([(P, F[:, ::-1]) if np.dot(np.cross(u, (0, 0, 1)), n) < 0 else (P, F) for P, F in tiles]))
    m.add("band", "body", SILVER, merge([prism((0, 0, z), (0, 0, 1), 6, A + 0.012, 0.06, start=(0, 1, 0)) for z in (z0, z1 - 0.06)]))
    # the +Z end: the camera's lens hood and the laser rangefinder, a star tracker, the S-band patch
    m.add("camera", "body", DARK, frustum((0.04, 0, z1), (0.04, 0, z1 + 0.12), 0.07, 0.075, 14))
    m.add("lens", "mirror", "#1A2230", disc((0.04, 0, z1 + 0.11), (0, 0, 1), 0.06, 14))
    m.add("rangefinder", "body", SILVER, box((-0.1, 0.03, z1 + 0.04), (0.08, 0.06, 0.08)))
    m.add("lens", "mirror", "#1A2230", merge([disc((-0.1, 0.03 + d, z1 + 0.081), (0, 0, 1), 0.014, 8) for d in (-0.015, 0.015)]))
    m.add("tracker", "body", DARK, merge([box((0.07, -0.11, z1 + 0.025), (0.06, 0.05, 0.05)), frustum((0.07, -0.11, z1 + 0.05), (0.07, -0.13, z1 + 0.1), 0.02, 0.03, 10, caps=False)]))
    m.add("patch", "body", WHITE, box((-0.06, -0.1, z1 + 0.008), (0.07, 0.07, 0.016)))
    # four whip antennas from the +Z end's corners, swept back
    R0 = A / 2 / math.cos(math.pi / 6)
    whips = []
    for k in (0, 2, 3, 5):
        t = math.pi / 2 + math.pi / 6 + 2 * math.pi * k / 6
        d = V(math.cos(t), math.sin(t), 0)
        b = d * R0 * 0.95 + V(0, 0, z1 - 0.02)
        whips.append(rod(b, b + unit(d + V(0, 0, 0.35)) * 0.5, 0.004, 4))
        whips.append(box(b, (0.03, 0.03, 0.03)))
    m.add("whip", "body", WHITE, merge(whips))
    # the -Z end: separation ring, thruster block with four small nozzles, the tank's dome
    m.add("sep-ring", "body", SILVER, torus((0, 0, z0 - 0.02), (0, 0, 1), 0.14, 0.012, 20, 4))
    m.add("tank", "body", SILVER, lathe((0, 0, z0), (0, 0, -1), [(0.05 * math.sin(math.pi / 2 * k / 4), 0.1 * math.cos(math.pi / 2 * k / 4)) for k in range(5)], 16))
    m.add("nozzle", "body", DARK, merge([frustum((x, y, z0 - 0.005), (x, y, z0 - 0.04), 0.008, 0.016, 8, caps=False) for x, y in ((0.13, 0.0), (-0.13, 0.0), (0.0, 0.13), (0.0, -0.13))]))
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): SILVER})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
