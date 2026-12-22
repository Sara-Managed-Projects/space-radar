"""lander-builder: the Ye-8-5M landers of Luna 24 and Luna 23, as they are on the Moon (batch layers-4, 2026-12-21).

Both start from this project's own Luna 16 descent stage (site/models/luna-16.glb, built in code in release 1.4.0 from cited
dimensions; read back by tools/lander-builder/glb-to-json.mjs), because the Ye-8-5M kept the Ye-8-5's descent stage (Wikipedia,
'Luna 24', read 2026-12-21: 'The descent stage was the same as the Ye-8 lower stage for the Lunokhod rovers'). What changed is the
drill: Luna 16's arm drilled 0.35 m; the Ye-8-5M's drill went down 2.5 m (Wikipedia, 'Luna 23': 'the new spacecraft was designed
to dig to 2.5 meters'), on a tall guide rig at the side of the stage, the core wound in a flexible tube and lifted to the capsule.

  luna-24  Luna 24 (August 1976): the descent stage, Luna 16's drill arm taken off, the tall drill rig on its side, the ascent stage
           gone (it brought 170 g of soil home).
  luna-23  Luna 23 (November 1974): the same, with the ascent stage still on it (it never left: 'the lander's drilling device was
           evidently damaged, preventing ... the return of lunar soil'), and the whole LYING ON ITS SIDE ('High resolution orbital
           photographs taken by the NASA Lunar Reconnaissance Orbiter and released in March 2012 showed the Luna 23 spacecraft lying
           on its side', Wikipedia 'Luna 23').

WHAT IS PUBLISHED AND WHAT IS OURS.
  * Published (Wikipedia, 'Luna 24'): the spacecraft 3.96 m tall; the ascent stage 'about 2 meters tall', 520 kg; 'The sample
    return cabin was 50 cm in diameter'; the rocket under it the KRD-61.
  * OURS, read off the photographs of the replicas (the Memorial Museum of Cosmonautics, Moscow; the Ye-8-5M model shown in Prague)
    against the cited 50 cm capsule and the descent stage's own sizes: the rig (2.3 m tall, two rails 0.14 m apart), where it stands,
    the ascent stage's tank, spheres and instrument drum, and Luna 23's angle on the ground (72 degrees from upright, about the
    axis of its long tanks; which side it fell to is not published). To about fifteen per cent. NO LETTERING is drawn.

    node tools/lander-builder/glb-to-json.mjs site/models/luna-16.glb luna16.json   (from a directory with @gltf-transform)
    python3 tools/lander-builder/luna24.py luna-24|luna-23 luna16.json <out.json>     (tools/lander-builder/build.sh does both)
"""
import json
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

# the Luna 16 file's own colours, reused so that the count stays where it was
DARK = "#1E2025"
GREY_D = "#3A3E48"
GREY = "#8E95A0"
CREAM = "#EDE9DB"
CREAM_D = "#CFC9B4"
WHITE = "#E7EAED"
SILVER = "#C9CDD3"
SILVER_D = "#B7BCC4"


def components(P, F):
    """Connected pieces of one group (welded on position)."""
    key = np.round(P / 1e-4).astype(np.int64)
    _, inv = np.unique(key, axis=0, return_inverse=True)
    inv = inv.reshape(-1)
    Fw = inv[F]
    par = np.arange(inv.max() + 1)

    def find(x):
        while par[x] != x:
            par[x] = par[par[x]]
            x = par[x]
        return x
    for a, b, c in Fw:
        ra = find(a)
        par[find(b)] = ra
        par[find(c)] = ra
    return np.array([find(x) for x in Fw[:, 0]])


def is_drill_arm(lo, hi):
    """Luna 16's drill arm, read off the file: every piece standing above the deck (y > 1.12 m) between x -0.72 and 0.45 that
    reaches above 1.28 m, except the camera (x > 0.38) and the antennas (above 2 m)."""
    return lo[1] >= 1.12 and hi[1] < 2.0 and hi[1] > 1.28 and lo[0] > -0.72 and hi[0] < 0.45 and not lo[0] > 0.38


def descent_stage(st, src):
    d = json.load(open(src))
    dropped = 0
    groups = []
    for g in d["groups"]:
        P = np.array(g["positions"], float).reshape(-1, 3)
        F = np.array(g["indices"], np.int64).reshape(-1, 3)
        roots = components(P, F)
        keep = np.ones(len(F), bool)
        for r in np.unique(roots):
            m = roots == r
            Q = P[F[m].reshape(-1)]
            if is_drill_arm(Q.min(0), Q.max(0)):
                keep[m] = False
                dropped += int(m.sum())
        groups.append([g["role"], g["colour"], P, F[keep]])
    for _ in range(4):   # a face moved out may land on another plane: look again, at most four times
        if not unfight(groups):
            break
    for role, col, P, F in groups:
        st.add("descent-stage", role, col, (P, F))
    return dropped


def unfight(groups, tol=0.003, lift=0.005):
    """No coplanar faces (the 'No coplanar layers' rule, 21 Dec): luna-16.glb has a few faces of one colour lying on a face of
    another (about 20 cm2 in all: a dark plate on a grey one, a foil patch on a tank). Each such face of the smaller part is
    moved 5 mm out along its own normal, on vertices of its own, so the two no longer share a plane."""
    T = []   # (group index, face index, a, b, c, normal, plane offset)
    for gi, (_, col, P, F) in enumerate(groups):
        t = P[F]
        n = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
        a = np.linalg.norm(n, axis=1)
        for fi in np.nonzero(a > 1e-12)[0]:
            nn = n[fi] / a[fi]
            T.append((gi, fi, t[fi], nn, float(nn @ t[fi][0]), a[fi] / 2))
    buckets = {}
    for k, (gi, fi, tri, nn, d, ar) in enumerate(T):
        buckets.setdefault(tuple(np.round(nn * 5).astype(int)), []).append(k)

    def inside(p, tri):
        a, b, c = tri
        v0, v1, v2 = b - a, c - a, p - a
        d00, d01, d11, d20, d21 = v0 @ v0, v0 @ v1, v1 @ v1, v2 @ v0, v2 @ v1
        den = d00 * d11 - d01 * d01
        if abs(den) < 1e-18:
            return False
        v = (d11 * d20 - d01 * d21) / den
        w = (d00 * d21 - d01 * d20) / den
        return v > 1e-3 and w > 1e-3 and v + w < 1 - 1e-3

    move = set()
    near = [(a, b, c) for a in (-1, 0, 1) for b in (-1, 0, 1) for c in (-1, 0, 1)]
    for key, idx in buckets.items():
        others = [j for o in near for j in buckets.get((key[0] + o[0], key[1] + o[1], key[2] + o[2]), [])]
        for i in idx:
            gi, fi, ti, ni, di, ai = T[i]
            for j in others:
                gj, fj, tj, nj, dj, aj = T[j]
                if groups[gi][1] == groups[gj][1] or ni @ nj < 0.995 or abs(di - dj) >= tol:
                    continue
                pts = [tj.mean(0)] + [(tj.mean(0) + tj[k]) / 2 for k in range(3)]
                if any(inside(p - ni * (p @ ni - di), ti) for p in pts):
                    move.add((gj, fj) if aj <= ai else (gi, fi))
    for gi in range(len(groups)):
        mine = sorted(fi for g, fi in move if g == gi)
        if not mine:
            continue
        P, F = groups[gi][2], groups[gi][3].copy()
        extra = []
        for fi in mine:
            t = P[F[fi]]
            n = np.cross(t[1] - t[0], t[2] - t[0])
            n = n / np.linalg.norm(n)
            base = len(P) + len(extra)
            extra.extend(list(t + n * lift))
            F[fi] = [base, base + 1, base + 2]
        groups[gi][2] = np.vstack([P, np.array(extra)])
        groups[gi][3] = F
    return len(move)


def drill_rig(st):
    """The Ye-8-5M's drill: a tall guide of two rails with rungs at the side of the stage, the carriage and its motor near the foot,
    the drill string down into the ground, the pulley box at the top."""
    foot = V(-1.02, 0.10, -0.42)
    top = V(-0.86, 2.40, -0.36)
    ax = unit(top - foot)
    side = unit(np.cross(ax, V(1, 0, 0)))
    rails, rungs = [], []
    for s in (-1, 1):
        rails.append(rod(foot + side * 0.07 * s, top + side * 0.07 * s, 0.016, 6))
    for k in range(1, 14):
        p = foot + (top - foot) * k / 14.0
        rungs.append(rod(p - side * 0.07, p + side * 0.07, 0.008, 4))
    st.add("rig-rails", "body", SILVER, merge(rails))
    st.add("rig-rungs", "body", GREY, merge(rungs))
    st.add("rig-top", "body", GREY_D, box(tuple(top + ax * 0.06), (0.22, 0.12, 0.16)))
    st.add("rig-pulley", "body", SILVER_D, frustum(top + ax * 0.12 - side * 0.09, top + ax * 0.12 + side * 0.09, 0.07, 0.07, 16, caps=True))
    car = foot + ax * 0.35
    st.add("rig-carriage", "body", CREAM_D, box(tuple(car), (0.20, 0.24, 0.20)))
    st.add("rig-motor", "body", GREY, frustum(car + V(0.12, 0.0, 0), car + V(0.26, 0.0, 0), 0.07, 0.07, 14, caps=True))
    st.add("rig-string", "body", SILVER_D, rod(car, foot - ax * 0.10, 0.022, 8))
    # the stays from the rig's top and middle back to the stage's deck
    st.add("rig-stays", "body", SILVER, merge([rod(top - ax * 0.15, V(-0.45, 1.20, -0.30), 0.012, 5), rod(foot + ax * 1.1, V(-0.75, 1.05, -0.30), 0.012, 5),
                                                rod(foot + ax * 0.05, V(-0.88, 0.45, -0.30), 0.014, 5)]))
    # the flexible tube's drum, where the core was wound for the capsule
    st.add("rig-drum", "body", WHITE, frustum(top - ax * 0.45 + side * 0.10, top - ax * 0.45 + side * 0.24, 0.10, 0.10, 16, caps=True))


def ascent_stage(st, y0=1.20):
    """The ascent stage on its cradle (Luna 23 only): the KRD-61's nozzle, the long horizontal tank, four spheres, the instrument drum
    and the 50 cm return capsule (cited) on top, with its two whip antennas."""
    st.add("asc-nozzle", "body", GREY_D, frustum(V(0, y0 + 0.02, 0), V(0, y0 + 0.22, 0), 0.16, 0.10, 20, caps=False))
    # the long tank, along z, with domed ends
    c = V(0, y0 + 0.48, 0)
    st.add("asc-tank", "body", CREAM, frustum(c - V(0, 0, 0.48), c + V(0, 0, 0.48), 0.25, 0.25, 28, caps=False))
    for s in (-1, 1):
        st.add("asc-tank-end", "body", CREAM, lib.dome(tuple(c + V(0, 0, 0.48 * s)), 0.25, (0, 0, s), 5, 28, 0.13))
    st.add("asc-bands", "body", SILVER, merge([torus(c + V(0, 0, z), V(0, 0, 1), 0.255, 0.012, 28, 4) for z in (-0.30, 0.0, 0.30)]))
    # the cradle under it
    st.add("asc-cradle", "body", GREY, merge([box((x, y0 + 0.11, 0), (0.05, 0.20, 0.7)) for x in (-0.22, 0.22)]))  # 1 cm into the stage's cradle
    # four spheres on top of the tank
    sph = []
    for x in (-0.19, 0.19):
        for z in (-0.19, 0.19):
            sph.append(lib.sphere(V(x, y0 + 0.86, z), 0.18, 8, 16))
    st.add("asc-spheres", "body", SILVER, merge(sph))
    # the instrument drum, in bands
    y1 = y0 + 1.02
    for k, col in enumerate((SILVER_D, SILVER, SILVER_D, SILVER)):
        st.add("asc-drum", "body", col, frustum(V(0, y1 + 0.09 * k, 0), V(0, y1 + 0.09 * (k + 1), 0), 0.22, 0.22, 28, caps=(k == 3)))
    st.add("asc-fins", "body", GREY, merge([box(tuple(V(0.25 * math.cos(math.radians(a)), y1 + 0.18, 0.25 * math.sin(math.radians(a)))), (0.07, 0.30, 0.012),
                                                 rot("y", -a) @ rot("y", 90)) for a in range(0, 360, 45)]))
    # the return capsule, 50 cm across (cited), its dark heat-shield coat, on a short neck
    st.add("asc-neck", "body", GREY, frustum(V(0, y1 + 0.36, 0), V(0, y1 + 0.42, 0), 0.12, 0.10, 16, caps=True))
    st.add("capsule", "body", DARK, lib.sphere(V(0, y1 + 0.66, 0), 0.25, 12, 24))
    st.add("capsule-band", "body", SILVER, torus(V(0, y1 + 0.66, 0), V(0, 1, 0), 0.252, 0.012, 24, 4))
    for s in (-1, 1):
        b = V(0.2 * s, y1 + 0.30, 0.1)
        st.add("asc-whip", "body", WHITE, rod(b, b + V(0.25 * s, 0.85, 0.05), 0.008, 5))


def build(which, src):
    st = Stage(which)
    n = descent_stage(st, src)
    print("  luna-16.glb: %d triangles of its drill arm taken off" % n, flush=True)
    drill_rig(st)
    if which == "luna-23":
        ascent_stage(st)
        # lying on its side: turned 72 degrees about the long tanks' axis (x), then set down on the ground
        st.m.transform(R=rot("x", 72.0))
        lo = min(m[0][:, 1].min() for _, _, _, m in st.m.parts)
        st.m.transform(t=(0, -lo, 0))
    # and once more over the whole, as it finally lies (the turn moves faces between the normal buckets)
    parts = [[p[1], p[2], np.asarray(p[3][0], float), np.asarray(p[3][1], np.int64)] for p in st.m.parts]
    for _ in range(4):
        if not unfight(parts):
            break
    st.m.parts = [(p[0], q[0], q[1], (q[2], q[3])) for p, q in zip(st.m.parts, parts)]
    veh = Vehicle(which)
    veh.add(which, st, (0.0, 0.6, 0.0))
    return veh


if __name__ == "__main__":
    if len(sys.argv) != 4 or sys.argv[1] not in ("luna-24", "luna-23"):
        print("usage: python3 tools/lander-builder/luna24.py luna-24|luna-23 <luna16.json> <out.json>")
        sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 2)
    os.makedirs(os.path.dirname(sys.argv[3]) or ".", exist_ok=True)
    build(sys.argv[1], sys.argv[2]).export(sys.argv[3], limit=14)
