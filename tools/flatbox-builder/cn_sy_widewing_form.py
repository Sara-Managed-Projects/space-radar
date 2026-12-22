"""An illustrative form: a Chinese 80 kg-class experimental smallsat with long deployed wings (the unpictured Shiyan-24C 01-03 and
Shiyan-32 02-03), NOT a picture of any of them.

Metres, the app's axes: the Earth face on +Z, the two long wings along X, the cells to +Y.

WHY A FORM: no photograph, render or drawing of these craft has been published (Gunter's Space Page's sy-24.htm and sy-32.htm carry
none of them, read 2026-12-21).
PUBLISHED: Gunter's Space Page: SY-24C 01-03 (2023, on a Kinetica-1 ride-share) about 80 kg; SY-32 01-03 (2025, CZ-11H from a sea
platform) about 80 kg, "solar arrays, batteries"; SY-32 02 deployed a subsatellite. GCAT (McDowell, CC BY 4.0): SY-24C 01-03
(2023-206A-C) "SECM?", SY-32 02 (2025-255C) CAS Microsat, SY-32 03 (2025-255D) "SISE?": all 80 kg, 1.5 m long, 1.5 m across, 8.0 m
span, "Box+panels".
DRAWN: a small box (0.7 x 0.65 x 0.6 m) in gold and black film with an Earth deck carrying a small port, patches and whips, and the
published 8 m span made by two long, narrow wings of three light panels each on a short yoke.
OURS: every size within the published ones, every part and its place. No payload is claimed.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK

FILE_ID = "cn-smallsat-80kg-widewing-form"
BX, BY, BZ = 0.7, 0.65, 0.6


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.01, BY - 0.01, BZ - 0.01)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xXY", seed=121, cut=0.15, crinkle=0.01, panels=(1, 1))
    blanket_box(m, "blanket-black", (0, 0, 0), (BX, BY, BZ), FOIL_BLACK, faces="z", seed=123, cut=0.15, crinkle=0.01, panels=(1, 1))
    radiator(m, V(0, -BY / 2 - 0.008, 0), (0, -1, 0), (1, 0, 0), BX - 0.1, BZ - 0.1, nl=3)
    top = BZ / 2
    m.add("deck", "body", "#B9BEC6", box((0, 0, top + 0.006), (BX, BY, 0.012)))
    m.add("port-hood", "body", DARK, frustum(V(0.1, 0.08, top + 0.01), V(0.1, 0.08, top + 0.12), 0.09, 0.1, 14, caps=False))
    m.add("port", "mirror", "#1A2230", disc(V(0.1, 0.08, top + 0.02), (0, 0, 1), 0.085, 14))
    m.add("patch", "body", WHITE, merge([box(V(-0.2, y, top + 0.025), (0.13, 0.13, 0.03)) for y in (-0.15, 0.15)]))
    whip(m, V(0.3, -0.27, top), (0.3, -0.3, 1), 0.35, r=0.005)
    tracker(m, V(0.2, -0.2, top), (0.3, -0.4, 1), r=0.025)
    sensor(m, V(-BX / 2 - 0.005, 0.15, 0.15), (-1, 0, 0.2), r=0.025, h=0.03)
    ring(m, -BZ / 2, 0.2, 0.05)
    thrusters(m, [V(sx * 0.28, sy * 0.26, -BZ / 2) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.01, length=0.03)
    for s in (-1, 1):
        wing(m, s, s * BX / 2, 3, 1.12, 0.5, (8, 3), z=0.0, yoke=0.18, gap=0.04, cell_col="#3B4C7A", frame_col="#C3C9D0", back_col="#3A3F48", sada_r=0.04)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#33373F"): FOIL_BLACK[0], (None, "#C5CCD6"): "#B9BEC6", (None, "#C3C9D0"): "#B9BEC6"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
