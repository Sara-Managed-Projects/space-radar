"""ORBCOMM's first generation (OG1, Orbital Sciences' MicroStar), FM04 to FM32 still in today's catalogue: forge #174 (families).

Metres, the app's axes for a satellite: the long VHF/UHF antenna boom on +Z (the Earth), the disc in the X-Z plane with its faces on
+/-Y, the two round solar panels out to +/-X with their cells on +Y.

PUBLISHED (Microwave Journal, Ilcev, 'Architecture of ORBCOMM little LEO global satellite system', read 2026-12-21 and 2026-12-22):
stowed, a circular disc about 1 m across and 16 cm deep, about 43 kg, with the panels and antennas folded into it; in orbit two
circular panels unfold and turn on one axis to follow the Sun (160 W); the labelled drawing in its figure 3 gives the deployed
VHF/UHF antenna as 129 inches long.
READ OFF PICTURES, LOOKED AT ONLY (the article's figures 3 and 5, all rights reserved; nothing of them is in the file; redrawn
22 Dec 2026 to follow them instead of a copy on a site whose terms forbid reuse): the disc with a gold rim and a payload shelf of dark
boxes on one face; two round blue panels with a notch in their edge, hinged at the disc's edge on a solar array drive and leaning
back; the antenna a long gold lattice boom in sections from the opposite edge: the GES antenna, the magnetometer on a short bare
piece, the long SCU antenna, the UHF beacon antenna at the tip; two thrusters and a GPS antenna on the rim.
OURS (not published): the panels' 0.98 m diameter and 28 degree lean, the sections' lengths and the lattice's size, every fitting.
No coplanar layers: each face's parts are cut from one plane (a disc inside a ring) and everything else stands clear.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "orbcomm-og1"
R, T = 0.5, 0.16
GOLD = "#C9A24A"
GOLD_D = "#A9843A"
SHELF = "#8E8B5C"
CELL = "#2A3B8C"
FRAME = "#B9A060"
GREY = "#9AA1AB"
DARK = "#2A2D33"
BOOM = 3.28                       # 129 inches (the article's figure 3)


def lattice(m, a, b, w):
    """A square lattice section from a to b (along +Z), width w: four gold rails and zigzag diagonals on each side."""
    a, b = V(a), V(b)
    L = b[2] - a[2]
    h = w / 2
    corners = [V(-h, -h, 0), V(h, -h, 0), V(h, h, 0), V(-h, h, 0)]
    t = [rod(a + c, b + c, 0.008, 4) for c in corners]
    n = max(2, int(L / w))
    for k in range(4):
        c0, c1 = corners[k], corners[(k + 1) % 4]
        for i in range(n):
            z0, z1 = a[2] + L * i / n, a[2] + L * (i + 1) / n
            p, q = (c0, c1) if i % 2 == 0 else (c1, c0)
            t.append(rod(V(a[0], a[1], z0) + p, V(a[0], a[1], z1) + q, 0.005, 3))
    return merge(t)


def build():
    m = Model(FILE_ID)
    # the disc: a gold rim band; the +Y face the payload shelf (a dark-gold plate in a gold ring, cut from one plane) with boxes on it;
    # the -Y face a gold plate in a darker ring
    m.add("disc-foil", "foil", GOLD, frustum((0, -T / 2, 0), (0, T / 2, 0), R, R, 40, caps=False))
    m.add("disc-rim", "body", GOLD_D, merge([torus((0, y, 0), (0, 1, 0), R, 0.012, 40, 4) for y in (-T / 2, T / 2)]))
    m.add("shelf", "body", SHELF, disc((0, T / 2, 0), (0, 1, 0), R - 0.03, 36))
    m.add("shelf-ring", "body", FRAME, disc((0, T / 2, 0), (0, 1, 0), R, 36, r_in=R - 0.03))
    m.add("back", "foil", GOLD, disc((0, -T / 2, 0), (0, -1, 0), R - 0.03, 36))
    m.add("back-ring", "body", FRAME, disc((0, -T / 2, 0), (0, -1, 0), R, 36, r_in=R - 0.03))
    boxes = [((-0.18, 0.1), (0.16, 0.06, 0.12)), ((0.05, 0.12), (0.12, 0.08, 0.1)), ((0.2, -0.05), (0.14, 0.05, 0.16)),
             ((-0.05, -0.15), (0.22, 0.07, 0.1)), ((-0.25, -0.12), (0.1, 0.05, 0.1)), ((0.12, 0.3), (0.1, 0.05, 0.08))]
    m.add("payload", "body", "#1E2126", merge([box((x, T / 2 + 0.005 + s[1] / 2, z), s) for (x, z), s in boxes]))
    # the two round panels from the top edge (-Z) on solar array drives, leaning back towards -Y: cells in a frame ring, one plane,
    # with a notch cut from the cells on the edge nearest the disc
    lean = math.radians(28)
    nrm = unit(V(0, math.cos(lean), -math.sin(lean)))
    up = unit(np.cross(nrm, V(1, 0, 0)))
    for s in (-1, 1):
        pc = V(s * 0.62, -0.1, -0.78)
        hinge = V(s * 0.1, 0, -R * 0.96)
        m.add("drive", "body", DARK, frustum(hinge, hinge + V(0, 0, -0.06), 0.035, 0.03, 10))
        m.add("panel-arm", "body", GREY, rod(hinge + V(0, 0, -0.06), pc - V(s * 0.45, 0, 0), 0.015, 6))
        m.add("panel-back", "body", "#3A3F48", disc(pc - nrm * 0.01, -nrm, 0.49, 32))
        m.add("panel-rim", "body", FRAME, frustum(pc - nrm * 0.01, pc, 0.49, 0.49, 32, caps=False))
        m.add("panel-frame", "body", FRAME, disc(pc, nrm, 0.49, 32, r_in=0.45))
        m.add("solar-panel", "solar-panel", CELL, disc(pc, nrm, 0.45, 32))
        m.add("panel-notch", "body", "#3A3F48", box(pc + up * 0.43 - nrm * 0.004 - V(s * 0.0, 0, 0), (0.1, 0.02, 0.06), np.column_stack([V(1, 0, 0), nrm, up])))
    # the antenna boom from the bottom edge: the GES section, the magnetometer on a bare piece, the long SCU section, the beacon
    z0 = R - 0.01
    m.add("boom-base", "body", DARK, frustum((0, 0, z0), (0, 0, z0 + 0.06), 0.06, 0.05, 12))
    secs = [(0.06, 0.5, 0.11), (0.62, 2.45, 0.11), (2.53, BOOM, 0.07)]
    m.add("boom", "body", "#C2A55A", merge([lattice(m, (0, 0, z0 + a), (0, 0, z0 + b), w) for a, b, w in secs]))
    m.add("boom-core", "body", DARK, merge([rod((0, 0, z0 + 0.5), (0, 0, z0 + 0.62), 0.02, 8), rod((0, 0, z0 + 2.45), (0, 0, z0 + 2.53), 0.018, 8)]))
    m.add("magnetometer", "body", GREY, box((0, 0, z0 + 0.56), (0.06, 0.06, 0.05)))
    # two thrusters and the GPS antenna on the rim
    m.add("thruster", "body", GREY, merge([frustum(V(s * R, 0, 0.12) * 1.0, V(s * (R + 0.05), 0, 0.12), 0.015, 0.022, 8) for s in (-1, 1)]))
    m.add("gps", "body", "#E4E6E3", frustum((0.25, 0, -R * 0.87), (0.27, 0, -R * 0.87 - 0.05), 0.025, 0.025, 8))
    return palette(m, {(None, "#3A3F48"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
