"""lander-builder: ESA's Huygens descent module, as it came to rest on Titan on 14 January 2005 (batch layers-4, 2026-12-21; forge #125).

One file, `huygens`, a tree of one NAMED PART, on the part-aware builder of release 1.5.0 (tools/vostok-builder/vlib.py). Metres, +Y
up, the origin on the ground under the middle of the fore dome.

WHAT LANDED. The probe entered behind a 2.7 m front shield and under a back cover; both were let go high in the descent, and the
descent module alone came down on its parachute (Wikipedia, 'Huygens (spacecraft)', read 2026-12-21: 'Huygens' heat shield was
2.7 m in diameter. After ejecting the shield, the probe was 1.3 m in diameter'). So the module is drawn alone, as it lay; the
shield is NOT drawn, since it is not at the site. NASA's Cassini-Huygens model (NASA 3D Resources, 'Cassini-Huygens (A) (without
Cassini)', read 2026-12-21) has the probe only as the closed entry assembly, a 660-triangle gold cone, so it is not used.

WHAT IS PUBLISHED AND WHAT IS OURS.
  * Published: the 1.3 m diameter (above); the 318 kg probe; the instruments ESA's cut-away names: two HASI deployable booms, four
    radar altimeter antennas, the DISR sensor head, the SSP 'top hat', the GCMS ('Huygens cutaway', Commons).
  * OURS, read off the photograph of the full-size model ('Huygens probe model', Commons) and ESA's cut-away against the cited
    1.3 m: the fore dome and its ring of spin vanes, the after cone (0.64 m to 0.55 m in radius, 0.30 m tall) in riveted panels,
    the top platform's parachute box, cones and vents, the bridle loops, the booms (0.55 m), the antennas' size. To about fifteen
    per cent. NO LETTERING, logo or badge is drawn (the model carries ESA's).

    python3 tools/lander-builder/huygens.py <out.json>   (tools/lander-builder/build.sh writes the .glb)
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
from luna9 import sweep, at, out, tang, _frame  # noqa: E402

ALU = "#BDB7A2"          # the after cone's warm aluminium
ALU_D = "#948E7A"
ALU_L = "#D8D3C2"
DOME = "#A9A390"         # the fore dome
RIVET = "#E3DFD2"
BLACK = "#1E1F22"
CLOTH = "#DCCFAE"        # the parachute box's fabric cover
SILVER = "#CDD1D6"
BLUE = "#2E5AA8"         # the DISR calibration panel the model shows
GLASS = "#2A3036"

SEG = 56
R_RIM = 0.65             # 1.3 m across (cited)


def body(st):
    # the fore dome: a shallow dome under the rim, the ground touching its middle
    prof = [(0.0, 0.0), (0.01, 0.22), (0.03, 0.38), (0.06, 0.50), (0.10, 0.58), (0.14, 0.62)]
    st.add("fore-dome", "body", DOME, lib.lathe((0, 0, 0), (0, 1, 0), prof, SEG))
    # the spin vanes: a ring of small curved tabs under the rim (the model's scalloped skirt)
    parts = []
    for k in range(36):
        a = 10.0 * k
        c = at(a, 0.60, 0.13)
        parts.append(box(tuple(c), (0.07, 0.05, 0.02), _frame(a) @ rot("y", 18) @ rot("x", -25)))
    st.add("spin-vanes", "body", ALU_D, merge(parts))
    # the lower band (the experiment platform's edge) and the flange
    st.add("band", "body", ALU, lib.lathe((0, 0, 0), (0, 1, 0), [(0.14, 0.62), (0.16, 0.645), (0.28, 0.65), (0.30, 0.655)], SEG))
    st.add("flange", "body", ALU_L, frustum((0, 0.295, 0), (0, 0.325, 0), 0.668, 0.668, SEG, caps=True))
    st.add("band-strap", "body", ALU_D, frustum((0, 0.205, 0), (0, 0.222, 0), 0.652, 0.652, SEG, caps=False))
    # the after cone, in 28 panels, each a shade apart, with a raised seam between them and rivet rows
    n = 28
    for k in range(n):
        a0, a1 = 360.0 * k / n + 0.5, 360.0 * (k + 1) / n - 0.5
        col = ALU if k % 2 else shade_hex(ALU, 0.94)
        P, F = [], []
        for j, (y, r) in enumerate(((0.325, 0.645), (0.47, 0.60), (0.62, 0.555))):
            for i in range(4):
                a = a0 + (a1 - a0) * i / 3
                P.append(at(a, r, y))
        for j in range(2):
            for i in range(3):
                q = j * 4 + i
                F += [[q, q + 4, q + 1], [q + 1, q + 4, q + 5]]
        st.add("cone-panel", "body", col, (np.array(P), np.array(F, dtype=np.int64)))
    seams, rivets = [], []
    for k in range(n):
        a = 360.0 * k / n
        seams.append(sweep([at(a, 0.647, 0.325), at(a, 0.602, 0.47), at(a, 0.557, 0.62)], 0.006, 4))
        for f in np.linspace(0.06, 0.94, 7):
            y = 0.325 + 0.295 * f
            r = 0.645 - 0.09 * f + 0.004
            for da in (-2.4, 2.4):
                c = at(a + da, r, y)
                rivets.append(frustum(c, c + out(a + da) * 0.004, 0.005, 0.0, 4, caps=False))
    st.add("cone-seams", "body", ALU_D, merge(seams))
    st.add("rivets", "body", RIVET, merge(rivets))
    # the top platform
    st.add("top", "body", ALU_L, lib.disc((0, 0.62, 0), (0, 1, 0), 0.557, SEG))
    st.add("top-lip", "body", ALU_D, torus((0, 0.62, 0), (0, 1, 0), 0.557, 0.01, SEG, 4))


def shade_hex(h, f):
    rgb = [max(0, min(255, int(round(int(h[i:i + 2], 16) * f)))) for i in (1, 3, 5)]
    return "#%02X%02X%02X" % tuple(rgb)


def top_fittings(st):
    y0 = 0.62
    # the parachute box: an open aluminium box with its fabric cover, off the middle
    c = V(0.05, y0 + 0.11, -0.02)
    st.add("chute-box", "body", SILVER, box(tuple(c), (0.40, 0.22, 0.26)))
    st.add("chute-cloth", "body", CLOTH, box(tuple(c + V(-0.02, 0.125, 0.0)), (0.34, 0.03, 0.22), rot("z", 4)))
    st.add("chute-cloth", "body", CLOTH, box(tuple(c + V(0.12, 0.14, -0.04)), (0.12, 0.05, 0.12), rot("x", 12)))
    st.add("chute-ribs", "body", ALU_D, merge([box(tuple(c + V(0, 0, 0.131)), (0.36, 0.18, 0.006)), box(tuple(c + V(0.201, 0, 0)), (0.006, 0.18, 0.22))]))
    # two black cones (the probe's antennas) and a cylinder
    for x, z, h in ((-0.33, 0.10, 0.20), (0.0, -0.33, 0.14)):
        p = V(x, y0, z)
        st.add("black-cone", "body", BLACK, frustum(p, p + V(0, h, 0), 0.045, 0.012, 14, caps=True))
        st.add("cone-foot", "body", ALU_D, frustum(p - V(0, 0.005, 0), p + V(0, 0.02, 0), 0.06, 0.06, 14, caps=True))
    # the vents and inlets: a row of small cylinders by the box
    for x, z, h in ((0.33, -0.18, 0.09), (0.38, -0.08, 0.11), (0.40, 0.04, 0.07), (0.36, 0.14, 0.10), (0.28, 0.22, 0.08), (-0.18, 0.30, 0.06)):
        p = V(x, y0, z)
        st.add("vent", "body", SILVER, frustum(p, p + V(0, h, 0), 0.022, 0.022, 10, caps=True))
        st.add("vent-mouth", "body", GLASS, frustum(p + V(0, h, 0), p + V(0, h + 0.003, 0), 0.014, 0.014, 10, caps=True))
    # the parachute bridles: two silver loops coiled on the platform, and their fittings
    for cx, cz, r, a0 in ((-0.30, -0.15, 0.11, 0.0), (0.05, 0.30, 0.10, 40.0)):
        pts = []
        for k in range(29):
            t = a0 + 360.0 * k / 28 * 1.6
            rr = r * (1.0 + 0.18 * math.sin(math.radians(t * 1.7)))
            pts.append(V(cx + rr * math.cos(math.radians(t)) * 1.6, y0 + 0.018 + 0.006 * math.sin(math.radians(t * 2)), cz + rr * math.sin(math.radians(t))))
        st.add("bridle", "body", SILVER, sweep(pts, 0.011, 5))
        st.add("bridle-post", "body", SILVER, frustum(V(cx, y0, cz), V(cx, y0 + 0.07, cz), 0.02, 0.016, 10, caps=True))


def rim_fittings(st):
    # four radar altimeter antennas: open horn scoops on the band, facing down and out
    for a in (40, 130, 220, 310):
        o = out(a)
        c = at(a, 0.71, 0.17)
        R = _frame(a) @ rot("x", 35)
        st.add("radar-horn", "body", SILVER, box(tuple(c), (0.16, 0.012, 0.15), R))
        st.add("radar-horn", "body", SILVER, box(tuple(c + V(0, 0.04, 0) - o * 0.03), (0.16, 0.06, 0.012), _frame(a)))
        st.add("radar-throat", "body", GLASS, box(tuple(c + V(0, 0.02, 0) - o * 0.02), (0.12, 0.03, 0.06), R))
    # the two HASI booms, out from the band, each with its ring and cross at the end
    for a in (95, 275):
        o, t = out(a), tang(a)
        p0 = at(a, 0.66, 0.26)
        p1 = at(a, 1.21, 0.23)
        st.add("boom", "body", SILVER, rod(p0, p1, 0.012, 6))
        st.add("boom-hinge", "body", ALU_D, box(tuple(p0), (0.08, 0.06, 0.06), _frame(a)))
        st.add("boom-ring", "body", SILVER, torus(p1 + o * 0.06, o, 0.07, 0.005, 16, 3))
        st.add("boom-cross", "body", SILVER, rod(p1 - t * 0.07 + o * 0.06, p1 + t * 0.07 + o * 0.06, 0.006, 5))
        st.add("boom-tip", "body", ALU_D, frustum(p1, p1 + o * 0.12, 0.016, 0.01, 8, caps=True))
    # the HASI stud and the short side probes
    for a in (180, 5):
        p0 = at(a, 0.655, 0.18)
        st.add("stud", "body", SILVER, rod(p0, p0 + out(a) * 0.14 + V(0, 0.02, 0), 0.01, 6))
        st.add("stud-cross", "body", SILVER, rod(p0 + out(a) * 0.12 - tang(a) * 0.05, p0 + out(a) * 0.12 + tang(a) * 0.05, 0.008, 5))
    # the DISR sensor head on the band, its dark windows, and the lamp under it
    a = 150
    c = at(a, 0.69, 0.22)
    st.add("disr", "body", ALU_D, box(tuple(c), (0.12, 0.10, 0.08), _frame(a)))
    st.add("disr-window", "body", GLASS, box(tuple(c + out(a) * 0.046), (0.08, 0.05, 0.008), _frame(a)))  # 6 mm proud of the head: no face on its plane
    st.add("disr-lamp", "body", SILVER, frustum(c - V(0, 0.07, 0), c - V(0, 0.04, 0), 0.025, 0.03, 10, caps=True))
    # the blue panel the full-size model shows on the band (OURS: drawn as on the model)
    a = 250
    st.add("panel", "body", BLUE, box(tuple(at(a, 0.653, 0.215)), (0.10, 0.09, 0.006), _frame(a)))


def build():
    st = Stage("huygens")
    body(st)
    top_fittings(st)
    rim_fittings(st)
    veh = Vehicle("huygens")
    veh.add("huygens", st, (0.0, 0.35, 0.0))
    return veh


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] in ("-h", "--help"):
        print("usage: python3 tools/lander-builder/huygens.py <out.json>   (tools/lander-builder/build.sh writes the .glb)")
        sys.exit(0 if len(sys.argv) == 2 else 2)
    os.makedirs(os.path.dirname(sys.argv[1]) or ".", exist_ok=True)
    build().export(sys.argv[1], limit=14)
