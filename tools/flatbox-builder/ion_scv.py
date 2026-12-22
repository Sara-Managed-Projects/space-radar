"""D-Orbit's ION Satellite Carrier (ION SCV-002 to -026 in today's catalogue): forge #174 (families).

Metres, the app's axes for a satellite: the dispensers' doors on the sky face (-Z), the separation ring on +X, cell strips on the
eight side faces.

PUBLISHED: a free-flying carrier that releases CubeSats one by one from its own dispensers and changes orbit between releases; a 64U
dispenser and up to 160 kg of payload to low orbit (Wikipedia, 'ION Satellite Carrier'); its own mass and size are not given by any
page opened.
READ OFF PICTURES, LOOKED AT ONLY (all rights reserved; nothing of them is in the file; redrawn 22 Dec 2026 to follow them instead of
copies on sites whose terms forbid reuse): D-Orbit's photograph of ION SCV010 'Masterful Matthaeus' in the clean room as SatNews
prints it (2023-04-17): a box of black carbon panels with its four upright edges cut off at an angle, each broad face a black plate
with a column of black cells on copper-coloured boards down each side, the cut-off edges carrying cells too, red thruster blocks at
the corners, hosted payloads and an antenna on the top; D-Orbit's rendition of ION as SpaceNews prints it (2021-06): the dispenser
bank as a gold frame of six bays with silver doors.
OURS (not published): every size: the 0.96 x 0.82 x 0.78 m box and its 0.07 m cut edges, the strips' cell counts, the dispensers'
2 x 3 bank, the ring's 0.24 m radius, the thrusters' sizes. Hosted payloads change every flight and are not drawn.
No coplanar layers: each face's carbon, boards and cells are cut from one plane (flib.inlay).
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "ion-scv"
BX, BY, BZ = 0.96, 0.82, 0.78
C = 0.07                          # the cut-off upright edges
CARBON = "#25272B"
CARBON2 = "#34373D"
CELL = "#14171F"
BOARD = "#B5653A"
RED = "#C23A2E"
GOLD = "#C9A24A"
SILVER = "#C3C8CE"
WHITE = "#E4E6E3"
DARK = "#1E2025"


def outline():
    hx, hy = BX / 2, BY / 2
    return [(hx, -hy + C), (hx, hy - C), (hx - C, hy), (-hx + C, hy), (-hx, hy - C), (-hx, -hy + C), (-hx + C, -hy), (hx - C, -hy)]


def side_faces():
    """The eight side faces as (centre, u along the face, width, outward normal), u x (0,0,1) = the outward normal."""
    P = outline()
    out = []
    for i in range(8):
        a, b = V(P[i][0], P[i][1], 0), V(P[(i + 1) % 8][0], P[(i + 1) % 8][1], 0)
        w = float(np.linalg.norm(b - a))
        u = (b - a) / w
        n = np.cross(u, V(0, 0, 1))
        out.append(((a + b) / 2, u, w, n))
    return out


def build():
    m = Model(FILE_ID)
    # the core, set in 8 mm from every side face, under one skin a face
    core = [(x - 0.008 * (1 if x > 0 else -1) * (abs(x) > BX / 2 - C - 1e-6), y - 0.008 * (1 if y > 0 else -1) * (abs(y) > BY / 2 - C - 1e-6)) for x, y in outline()]
    m.add("core", "body", CARBON2, plate([(x, y, 0) for x, y in core], BZ, n=(0, 0, 1)))
    skins = {"carbon": [], "board": [], "cells": []}
    H = BZ - 0.04
    for k, (c, u, w, n) in enumerate(side_faces()):
        narrow = w < 0.2
        a0, a1, b0, b1 = -w / 2, w / 2, -BZ / 2, BZ / 2
        if narrow:
            strips = [(-w / 2 + 0.012, w / 2 - 0.012)]
            cols = 1
        else:
            sw = 0.17
            strips = [(-w / 2 + 0.035, -w / 2 + 0.035 + sw), (w / 2 - 0.035 - sw, w / 2 - 0.035)]
            cols = 2
        boards, cells = [], []
        for s0, s1 in strips:
            boards.append((s0, s1, -H / 2 + 0.03, H / 2 - 0.03))
            for half in ((-H / 2 + 0.04, -0.02), (0.02, H / 2 - 0.04)):          # a gap across the middle, as on the photograph
                cells += cell_rects(s0 + 0.01, s1 - 0.01, half[0], half[1], cols, 6, 0.006)
        base, gc, gb = inlay(c, u, V(0, 0, 1), a0, a1, b0, b1, [cells, boards])
        skins["carbon"].append(base)
        skins["cells"].append(gc)
        skins["board"].append(gb)
    m.add("skin", "body", CARBON, merge(skins["carbon"]))
    m.add("boards", "body", BOARD, merge(skins["board"]))
    m.add("solar-panel", "solar-panel", CELL, merge(skins["cells"]))
    # red thruster blocks on the cut-off edges, top and bottom
    t = []
    for c, u, w, n in side_faces():
        if w < 0.2:
            for z in (-BZ / 2 + 0.06, BZ / 2 - 0.06):
                t.append(box(c + n * 0.035 + V(0, 0, z), (0.06, 0.06, 0.07)))
    m.add("thrusters", "body", RED, merge(t))
    m.add("nozzles", "body", DARK, merge([frustum(c + n * 0.065 + V(0, 0, z), c + n * 0.085 + V(0, 0, z), 0.008, 0.014, 8)
                                          for c, u, w, n in side_faces() if w < 0.2 for z in (-BZ / 2 + 0.06, BZ / 2 - 0.06)]))
    # the dispenser bank on the sky face (-Z): a gold frame of six bays, its outer face cut into silver doors and gold rails
    fz = -BZ / 2 - 0.16
    m.add("dispenser", "body", GOLD, box((0, 0, -BZ / 2 - 0.08), (0.9, 0.68, 0.16), faces="xXyY"))
    doors = [(-0.45 + 0.02 + i * 0.3, -0.45 + 0.28 + i * 0.3, -0.34 + 0.02 + j * 0.34, -0.34 + 0.32 + j * 0.34) for i in range(3) for j in range(2)]
    rails, drs = inlay((0, 0, fz), (1, 0, 0), (0, -1, 0), -0.45, 0.45, -0.34, 0.34, [doors])
    m.add("dispenser-rails", "body", GOLD, rails)
    m.add("doors", "body", SILVER, drs)
    m.add("latches", "body", DARK, merge([box(((d[0] + d[1]) / 2, (d[2] + d[3]) / 2, fz - 0.006), (0.04, 0.1, 0.012)) for d in doors]))
    # the separation ring on +X with a gold-foil disc inside it
    rc = V(BX / 2 + 0.005, 0, 0)
    m.add("ring", "body", "#B9A060", frustum(rc, rc + V(0.06, 0, 0), 0.25, 0.25, 32, caps=False))
    m.add("ring-lip", "body", "#B9A060", torus(rc + V(0.06, 0, 0), (1, 0, 0), 0.25, 0.012, 32, 4))
    m.add("ring-foil", "foil", GOLD, frustum(rc + V(0.005, 0, 0), rc + V(0.015, 0, 0), 0.235, 0.235, 28))
    # the Earth face (+Z): two S-band patches, the star tracker and an antenna rod
    m.add("patch", "body", WHITE, merge([box((x, 0.22, BZ / 2 + 0.008), (0.08, 0.08, 0.012)) for x in (-0.3, 0.3)]))
    tracker(m, (0.3, -0.22, BZ / 2 + 0.01), (0.3, -0.4, 1), up=(1, 0, 0), r=0.025)
    m.add("antenna", "body", GOLD, rod((-0.32, -0.25, BZ / 2), (-0.32, -0.25, BZ / 2 + 0.3), 0.006, 6))
    return palette(m, {(None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
