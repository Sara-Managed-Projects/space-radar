"""Gaofen 4 (CAST's geostationary staring imager, GAOFEN-4): forge #174.

Metres, the app's axes for a satellite: the telescope's barrel to the Earth (+Z), the wings along X with their cells on +Y.

PUBLISHED (Gunter's Space Page, read 2026-12-21): 4 600 kg, geostationary at 105.5 degrees east, CAST, two deployable solar arrays; a
visible and infrared staring imager with one common optical system, 50 m visible and 400 m infrared; launched 28 December 2015 on a
CZ-3B/G2 from Xichang.
READ OFF A PICTURE, LOOKED AT ONLY (the rendition as Gunter's Space Page prints it, a frame from a television broadcast; not free, in no
file): a box with pale panels; a long telescope barrel out of the Earth face; two dark dishes beside it; two wings of two big square
blue panels on long yokes. That frame's colours are a broadcast graphic's, and no free picture shows the craft, so the blankets here
are the gold of CAST's other buses, not the frame's blue: the box and the barrel both wrapped, the barrel on a collar and four struts,
its mouth a dark aperture inside a baffle lip.
OURS (not published): every size: the 2.2 x 1.8 x 2.4 m box, the barrel's 0.45 m radius and 1.8 m length, the 2.4 x 2.4 m panels.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-4"
DARK = "#2A2D33"
GOLD = flib.FOIL_GOLD
CELL = "#2830C8"


def build():
    m = Model("gaofen-4")
    flib.blanket_box(m, "body-blanket", (0, 0, 0), (2.2, 1.8, 2.4), GOLD, seed=92, panels=(2, 2), crinkle=0.01)
    m.add("pale-panels", "body", "#E2E4E6", merge([box((1.14, y, z), (0.02, 0.35, 0.35), faces="XyYzZ") for y, z in ((-0.4, -0.6), (0.3, -0.3), (-0.2, 0.4))]))
    b = V(0, 0.1, 1.2)
    R, L, SEG = 0.45, 1.8, 16
    # the mount: a collar off the Earth face and four struts to the barrel
    m.add("barrel-collar", "body", "#9AA1AB", frustum(b, b + V(0, 0, 0.16), R + 0.12, R + 0.02, SEG, caps=False))
    m.add("barrel-struts", "body", "#8A9099", merge([rod(b + V(sx * 0.62, sy * 0.62, 0.0), b + V(sx * 0.33, sy * 0.33, 0.55), 0.025, 4)
                                                     for sx, sy in ((1, 1), (1, -1), (-1, 1), (-1, -1))]))
    # the barrel in rumpled gold blanket, faceted round its axis, with two raised seam bands
    a = [2 * math.pi * k / SEG for k in range(SEG + 1)]
    ring = lambda t, z: b + V(R * math.cos(t), R * math.sin(t), z)
    m.add("barrel-blanket", "foil", GOLD[0], merge([quad(ring(a[k], 0.1), ring(a[k + 1], 0.1), ring(a[k + 1], L), ring(a[k], L), 1, 3, crinkle=0.008, seed=300 + k,
                                                    outward=V(math.cos((a[k] + a[k + 1]) / 2), math.sin((a[k] + a[k + 1]) / 2), 0)) for k in range(SEG)]))
    m.add("barrel-bands", "foil", GOLD[1], merge([frustum(b + V(0, 0, z), b + V(0, 0, z + 0.04), R + 0.022, R + 0.022, SEG) for z in (0.7, 1.3)]))
    # the mouth: a silver baffle lip standing proud of the blanket, a dark inner wall and the aperture set back inside it
    top = b + V(0, 0, L)
    m.add("baffle-lip", "body", "#C9CED4", frustum(top - V(0, 0, 0.06), top + V(0, 0, 0.1), R + 0.03, R + 0.07, SEG, caps=False))
    m.add("baffle-lip", "body", "#C9CED4", disc(top + V(0, 0, 0.1), (0, 0, 1), R + 0.07, SEG, r_in=R - 0.05))
    m.add("barrel-inner", "body", "#14171C", frustum(top - V(0, 0, 0.3), top + V(0, 0, 0.1), R - 0.05, R - 0.05, SEG, caps=False))
    m.add("aperture", "mirror", "#1A2230", disc(top - V(0, 0, 0.3), (0, 0, 1), R - 0.05, SEG))
    m.add("barrel-port", "mirror", "#1A2230", disc(b + V(0, -0.455, 1.5), (0, -1, 0), 0.2, 14))
    for x in (-0.75, 0.75):
        m.add("dish-post", "body", "#C9CED4", rod((x, -0.4, 1.2), (x, -0.4, 1.45), 0.03, 6))
        m.add("dish", "body", "#1C1E22", frustum((x, -0.4, 1.45), (x, -0.4, 1.6), 0.08, 0.28, 16))
    tracker(m, (0.8, 0.7, -1.21), (0.3, 0.3, -1), up=(1, 0, 0), r=0.05)
    for s in (-1, 1):
        flib.array_wing(m, s, s * 1.1, 2, 2.4, 2.4, (7, 7), yoke=0.9, gap=0.06, cell_col=CELL, frame_col="#C9CED4", back_col="#3A3F48",
                        line_col="#7A86E0", sada_col=DARK, z=0.0, thick=0.03, sada_r=0.1)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
