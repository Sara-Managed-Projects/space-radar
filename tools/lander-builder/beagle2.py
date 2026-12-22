"""lander-builder: Beagle 2 as it was found on Mars, partly opened (batch layers-4, 2026-12-21).

One file, `beagle-2`, a tree of one NAMED PART, on the part-aware builder of release 1.5.0 (tools/vostok-builder/vlib.py). Metres,
+Y up, the origin on the ground under the middle of the base.

WHAT IS PUBLISHED.
  * Wikipedia, 'Beagle 2', read 2026-12-21: 'The lander is shaped like a shallow bowl with a diameter of 1 m ... and a depth of 0.25 m'; 'The lid itself should
    have unfolded to expose four disk-shaped solar arrays'; 'the lander was only 33.2 kg at touchdown'; the arm (PAW) 'is 109 cm
    long when fully extended'; HiRISE's pictures of 2014 and 2015 (NASA/JPL/University of Arizona/University of Leicester, PIA19105
    to PIA19107) show it 'landed safely ... deploying some of the solar panels before an on-ground failure prevented the full
    deployment of all panels', 'at most only two of the four'.
  * So it is drawn PARTLY DEPLOYED: the base open, the lid laid back on the ground, TWO of the four disc arrays unfolded beside it and
    the other two still folded on the lid, over the antenna. Which two opened, and how far, is not resolved in the pictures (each is
    a few pixels): that choice is OURS, and the card says so. The arm is stowed in the base: it was to be released only after the
    first panorama.
  * OURS, read off the photographs of the full-size replica (Science Museum, London; 'Beagle 2 replica', Commons) against the cited
    1 m: the lid, the arrays (0.88 m across, with a hole in the middle and the cells laid as tiles), the
    gold square on the lid, the stowed arm and the boxes in the base. NO LETTERING or logo is drawn; the camera test card in the
    base is drawn as a plain card.

    python3 tools/lander-builder/beagle2.py <out.json>   (tools/lander-builder/build.sh writes the .glb)
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "vostok-builder"))
from vlib import *  # noqa: F401,F403,E402
import lib  # noqa: E402
from luna9 import sweep  # noqa: E402

GOLD = "#B8962E"         # the base's gold finish
GOLD_D = "#8C7024"
BLACK = "#1C1D22"        # the lid and the arrays' black substrate
CELL = "#3B4C86"         # the cells' violet blue
CELL_L = "#5B6CA6"
SILVER = "#C8CCD2"
SILVER_D = "#8E949C"
CARD = "#D9D2C2"
LIDGOLD = "#C9A640"

R_BASE = 0.50            # 1 m across (cited)
H_BASE = 0.25            # 0.25 m deep (cited)


def tiled_disc(centre, R, pitch, gap, colour_of, Rot=None, hole=0.0, sides=14):
    """A flat disc-shaped board (a polygon of `sides` sides) whose top face is laid as tiles in one plane (no coplanar layers):
    each tile of `pitch` is a square of colour_of(x, z) and an L-shaped strip of the board's black. Returns {colour: mesh}."""
    Rot = np.eye(3) if Rot is None else Rot
    c = V(*centre)
    out = {}

    def add(col, quads):
        out.setdefault(col, []).extend(quads)

    poly_r = lambda x, z: math.hypot(x, z) / (math.cos(math.pi / sides) / math.cos(((math.atan2(z, x)) % (2 * math.pi / sides)) - math.pi / sides))
    n = int(R / pitch) + 1
    for i in range(-n, n):
        for j in range(-n, n):
            x0, z0 = i * pitch, j * pitch
            xc, zc = x0 + pitch / 2, z0 + pitch / 2
            if poly_r(xc, zc) > R - pitch * 0.5 or math.hypot(xc, zc) < hole:
                continue
            col = colour_of(xc, zc)
            if col is None:
                add(BLACK, [(x0, z0, x0 + pitch, z0 + pitch)])
                continue
            add(col, [(x0 + gap, z0 + gap, x0 + pitch, z0 + pitch)])
            add(BLACK, [(x0, z0, x0 + pitch, z0 + gap), (x0, z0 + gap, x0 + gap, z0 + pitch)])
    meshes = {}
    for col, quads in out.items():
        P, F = [], []
        for (x0, z0, x1, z1) in quads:
            k = len(P)
            P += [V(x0, 0, z0), V(x0, 0, z1), V(x1, 0, z1), V(x1, 0, z0)]
            F += [[k, k + 1, k + 2], [k, k + 2, k + 3]]
        P = np.array(P) @ Rot.T + c
        meshes[col] = (P, np.array(F, dtype=np.int64))
    return meshes


def board_edge(centre, R, thick, Rot, sides=14, top=False):
    """The board's underside and its edge, and a black rim round the top to close the tiles' stepped outline."""
    c = V(*centre)
    ring = [V(R * math.cos(2 * math.pi * k / sides), 0, R * math.sin(2 * math.pi * k / sides)) for k in range(sides)]
    P, F = [], []
    for p in ring:
        P.append(Rot @ (p - V(0, thick, 0)) + c)
    for p in ring:
        P.append(Rot @ p + c)
    P.append(Rot @ V(0, -thick, 0) + c)
    ctr = len(P) - 1
    P.append(c)
    ctop = len(P) - 1
    for k in range(sides):
        a, b = k, (k + 1) % sides
        F += [[a, b + sides, b], [a, a + sides, b + sides], [ctr, b, a]]
        if top:
            F.append([ctop, a + sides, b + sides])
    rim = sweep([Rot @ (p * (1 - 0.018 / R)) + c + Rot @ V(0, 0.002, 0) for p in ring + ring[:1]], 0.016, 4)
    return (np.array(P), np.array(F, dtype=np.int64)), rim


def base(st):
    """The base: a shallow gold bowl with a flat rim, the boxes and the stowed arm inside."""
    prof = [(0.0, 0.0), (0.0, 0.30), (0.04, 0.42), (0.11, 0.48), (0.19, R_BASE), (H_BASE, R_BASE)]
    st.add("bowl", "body", GOLD, lib.lathe((0, 0, 0), (0, 1, 0), prof, 48))
    st.add("bowl-floor", "body", GOLD_D, lib.disc((0, H_BASE - 0.09, 0), (0, 1, 0), R_BASE - 0.04, 48))
    st.add("bowl-inner", "body", GOLD_D, lib.lathe((0, 0, 0), (0, 1, 0), [(H_BASE, R_BASE - 0.04), (H_BASE - 0.09, R_BASE - 0.04)], 48))
    st.add("bowl-rim", "body", GOLD, frustum((0, H_BASE - 0.004, 0), (0, H_BASE + 0.012, 0), R_BASE + 0.012, R_BASE + 0.012, 48, caps=False))
    st.add("rim-top", "body", GOLD, lib.disc((0, H_BASE + 0.012, 0), (0, 1, 0), R_BASE + 0.012, 48, r_in=R_BASE - 0.04))
    # the latches round the rim
    for a in (30, 150, 210, 330):
        p = V(R_BASE * math.cos(math.radians(a)), H_BASE + 0.02, R_BASE * math.sin(math.radians(a)))
        st.add("latch", "body", SILVER_D, box(tuple(p), (0.07, 0.03, 0.05), rot("y", -a)))
    y = H_BASE - 0.09
    # boxes inside: the gas analysis package, electronics, the test card, the camera mirror
    for (x, z, sx, sy, sz, col) in ((-0.10, -0.18, 0.22, 0.10, 0.14, SILVER), (0.14, -0.14, 0.16, 0.08, 0.16, GOLD_D), (-0.20, 0.10, 0.14, 0.07, 0.18, SILVER_D),
                                    (0.18, 0.16, 0.12, 0.06, 0.12, SILVER), (0.02, 0.02, 0.10, 0.05, 0.10, GOLD_D)):
        st.add("box", "body", col, box((x, y + sy / 2, z), (sx, sy, sz)))
    st.add("card", "body", CARD, box((0.20, y + 0.065, 0.16), (0.10, 0.004, 0.10)))
    st.add("chips", "body", BLACK, merge([box((x, y + 0.104, -0.18), (0.035, 0.006, 0.035)) for x in (-0.18, -0.13, -0.08, -0.03)]))
    # the arm, stowed: two silver tubes folded across the base, the elbow and the instrument head
    sh = V(-0.30, y + 0.12, 0.22)
    el = V(0.26, y + 0.14, 0.05)
    wr = V(-0.12, y + 0.16, -0.05)
    st.add("arm", "body", SILVER, merge([rod(sh, el, 0.018, 8), rod(el, wr, 0.016, 8)]))
    st.add("arm-joint", "body", SILVER_D, merge([lib.sphere(p, 0.031, 5, 10) for p in (sh, el, wr)]))
    st.add("arm-head", "body", SILVER, box(tuple(wr + V(-0.06, 0.03, -0.05)), (0.13, 0.08, 0.11), rot("y", 30)))
    st.add("arm-head-lens", "body", BLACK, merge([frustum(wr + V(-0.10, 0.05, -0.11) + V(dx, 0, 0), wr + V(-0.10, 0.05, -0.13) + V(dx, 0, 0), 0.012, 0.012, 8) for dx in (-0.02, 0.03)]))
    st.add("arm-base", "body", SILVER_D, frustum(sh - V(0, 0.12, 0), sh, 0.03, 0.03, 10, caps=True))


def lid_and_arrays(st, n_open=2):
    """The lid laid back on the ground beyond its hinge, two arrays unfolded beside it, two still folded on it."""
    hinge = V(R_BASE + 0.01, H_BASE + 0.01, 0.0)
    R_LID = 0.47
    # the lid rests sloping from the hinge to the ground (OURS: 9 degrees)
    tilt = rot("z", 9.0)
    lid_c = hinge + tilt @ V(R_LID + 0.02, 0, 0) - V(0, 0.01, 0)
    gold = lambda x, z: LIDGOLD if (0.12 < max(abs(x), abs(z)) < 0.20) else None
    for col, m in tiled_disc(lid_c, R_LID, 0.04, 0.0, gold, tilt, sides=24).items():
        st.add("lid-face", "body", col, m)
    under, rim = board_edge(lid_c, R_LID, 0.035, tilt, sides=24)
    st.add("lid-shell", "body", GOLD, under)
    st.add("lid-rim", "body", GOLD_D, rim)
    st.add("hinge", "body", SILVER, merge([box(tuple(hinge + V(0, 0, s * 0.12)), (0.05, 0.04, 0.06)) for s in (-1, 1)]))
    # the arrays: discs of 0.44 m radius with a hole; the cells laid as tiles in rows a little apart
    R_A = 0.44
    cells = lambda x, z: (CELL if (int(math.floor(x / 0.052)) + int(math.floor(z / 0.052))) % 3 else CELL_L)
    for k, ang in enumerate((62.0, -62.0)[:n_open]):
        d = V(math.cos(math.radians(ang)), 0, math.sin(math.radians(ang)))
        c = lid_c + d * (R_LID + R_A + 0.02) - V(0, 0.012 + lid_c[1] - 0.02, 0) * 0.85
        c = V(c[0], 0.02, c[2])
        Rk = rot("y", 7.0 * k)
        for col, m in tiled_disc(c, R_A, 0.052, 0.006, cells, Rk, hole=0.05, sides=12).items():
            st.add("array-face", "solar-panel" if col != BLACK else "body", col, m)
        under, rim = board_edge(c, R_A, 0.02, Rk, sides=12)
        st.add("array-back", "body", BLACK, under)
        st.add("array-rim", "body", BLACK, rim)
        st.add("array-hub", "body", SILVER_D, lib.disc(tuple(c + V(0, 0.001, 0)), (0, 1, 0), 0.05, 16, r_in=0.032))
        # the hinge line back to the lid
        p = lid_c + d * (R_LID + 0.01)
        st.add("array-hinge", "body", SILVER, box(tuple(V(p[0], max(0.03, p[1]), p[2])), (0.08, 0.03, 0.05), rot("y", -ang)))
    # the two folded arrays stacked on the lid, their backs up, over the antenna
    for j in range(4 - n_open):
        c = lid_c + tilt @ V(0, 0.03 + 0.03 * j, 0)
        under, rim = board_edge(c + tilt @ V(0, 0.02, 0), R_A, 0.02, tilt, sides=12, top=True)
        st.add("folded", "body", BLACK if j else "#2A2C33", under)
        st.add("folded-rim", "body", SILVER_D, rim)


def build():
    st = Stage("beagle-2")
    base(st)
    lid_and_arrays(st)
    veh = Vehicle("beagle-2")
    veh.add("beagle-2", st, (0.0, 0.1, 0.0))
    return veh


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] in ("-h", "--help"):
        print("usage: python3 tools/lander-builder/beagle2.py <out.json>   (tools/lander-builder/build.sh writes the .glb)")
        sys.exit(0 if len(sys.argv) == 2 else 2)
    os.makedirs(os.path.dirname(sys.argv[1]) or ".", exist_ok=True)
    build().export(sys.argv[1], limit=14)
