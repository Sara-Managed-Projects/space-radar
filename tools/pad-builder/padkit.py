"""pad-builder's parts for the pads of batch layers-21 (2026-12-23), on padlib.py: cheaper lattices, clad towers with floors,
buildings, tanks, strongbacks, lightning masts with their wires, and one entry point every pad file uses.

Metres, +Y up, the ground at y = 0, the launch point at x = z = 0 unless a file says otherwise. A pad seen from a few hundred
metres is its silhouette, so lattice members are three- or four-sided open tubes, braces zig-zag rather than cross, and a large
flat area (a hardstand, a deck, a roof) is two triangles.

No two faces of different colours lie in one plane facing the same way: a part laid on another is raised or sunk by at least
5 cm or stands back from its edges by as much (tools/stage-builder/coplanar.py, tol 3 mm, is run on every file before it ships).
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from padlib import V, merge, box, frustum, rot, bar, lattice, square_tower, loft, rect, wire  # noqa: E402,F401
from vlib import Stage, Vehicle, lathe_y  # noqa: E402,F401


def slab_with_hole(x0, x1, z0, z1, y0, y1, hx0, hx1, hz0, hz1):
    """padlib.slab_with_hole without its empty pieces: where the hole reaches the slab's edge (a trench running out of the pad) the
    piece on that side would be a box of no depth, whose two faces lie on the trench floor's end."""
    t = y1 - y0
    yc = (y0 + y1) / 2
    parts = [(((x0 + hx0) / 2, yc, (z0 + z1) / 2), (hx0 - x0, t, z1 - z0)), (((hx1 + x1) / 2, yc, (z0 + z1) / 2), (x1 - hx1, t, z1 - z0)),
             (((hx0 + hx1) / 2, yc, (z0 + hz0) / 2), (hx1 - hx0, t, hz0 - z0)), (((hx0 + hx1) / 2, yc, (hz1 + z1) / 2), (hx1 - hx0, t, z1 - hz1))]
    return merge([box(c, s) for c, s in parts if min(s) > 1e-6])


def rods(pairs, r, seg=3):
    return merge([bar(a, b, r, seg) for a, b in pairs])


def light_lattice(lo, hi, bays, r_leg, r_brace, ring_every=1):
    """A lattice between two polygons of corners: legs (four-sided), and per bay one diagonal on each face (three-sided,
    zig-zag) and a ring of horizontals every `ring_every` bays. About 40 triangles a bay for a square section."""
    lo = [np.asarray(c, float) for c in lo]
    hi = [np.asarray(c, float) for c in hi]
    n = len(lo)
    out = [bar(lo[k], hi[k], r_leg, 4) for k in range(n)]
    at = [[lo[k] + (hi[k] - lo[k]) * j / bays for k in range(n)] for j in range(bays + 1)]
    pairs = []
    for j in range(bays + 1):
        if j % ring_every == 0 or j == bays:
            pairs += [(at[j][k], at[j][(k + 1) % n]) for k in range(n)]
        if j == bays:
            break
        for k in range(n):
            a0, a1 = at[j][k], at[j][(k + 1) % n]
            b0, b1 = at[j + 1][k], at[j + 1][(k + 1) % n]
            pairs.append((a0, b1) if j % 2 == 0 else (a1, b0))
    out.append(rods(pairs, r_brace))
    return merge(out)


def sq(cx, cz, w, y, d=None):
    d = w if d is None else d
    return [(cx + sx * w / 2, y, cz + sz * d / 2) for sx, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1))]


def mast(cx, cz, w0, w1, h, bays, r_leg=0.3, r_brace=0.12, ring_every=2):
    """A square lattice lightning mast tapering from w0 to w1 metres across, h metres tall (its feet lifted by half a leg's radius, so the
    slanted legs' tubes do not reach under the ground)."""
    return light_lattice(sq(cx, cz, w0, r_leg * 0.5), sq(cx, cz, w1, h), bays, r_leg, r_brace, ring_every)


def tower(cx, cz, w, d, y0, y1, bays, r_leg=0.35, r_brace=0.15, ring_every=1):
    """A straight lattice tower w by d metres from y0 to y1."""
    return light_lattice(sq(cx, cz, w, y0, d), sq(cx, cz, w, y1, d), bays, r_leg, r_brace, ring_every)


def catenary(tops, closed=True, sag=0.04, r=0.06):
    n = len(tops)
    out = []
    for k in range(n if closed else n - 1):
        a, b = np.asarray(tops[k], float), np.asarray(tops[(k + 1) % n], float)
        out.append(wire(a, b, sag * float(np.linalg.norm(b - a)), r, 8))
    return merge(out)


def building(cx, cz, w, d, h, y0=0.0, roof=None):
    """A clad block w (x) by d (z) by h, no floor face; `roof` returns (block, roof slab) for a roof of another colour."""
    body = box((cx, y0 + h / 2, cz), (w, h, d), faces="xXYzZ")
    if roof is None:
        return body
    return body, box((cx, y0 + h + 0.3, cz), (w + 0.6, 0.6, d + 0.6), faces="xXyYzZ")


def floors(cx, cz, w, d, ys, t=0.3, over=0.5):
    """Floor ledges round a clad block: slabs `over` metres wider than the block each way (their tops and bottoms lie inside or
    outside the block, never on one of its faces)."""
    return merge([box((cx, y, cz), (w + 2 * over, t, d + 2 * over)) for y in ys])


def tank_v(cx, cz, r, h, y0=0.0, seg=12, dome=True):
    """A vertical tank: a cylinder with a low dome."""
    prof = [(y0, r), (y0 + h, r)] + ([(y0 + h + r * 0.35, r * 0.6), (y0 + h + r * 0.5, 0.0)] if dome else [(y0 + h, 0.0)])
    return lathe_y(y0, prof, seg=seg, x=cx, z=cz)


def tank_h(cx, cz, r, L, axis="x", y=None, seg=10):
    """A horizontal tank on the ground (lifted by a saddle's height): a cylinder with conical ends."""
    y = r + 0.6 if y is None else y
    d = V(1, 0, 0) if axis == "x" else V(0, 0, 1)
    c = V(cx, y, cz)
    a, b = c - d * (L / 2), c + d * (L / 2)
    return merge([frustum(a, b, r, r, seg, caps=False), frustum(a, a - d * (r * 0.5), r, 0.05, seg, caps=False),
                  frustum(b, b + d * (r * 0.5), r, 0.05, seg, caps=False)])


def sphere(cx, cy, cz, r, seg=12):
    prof = [(cy - r + r * (1 - math.cos(t)), r * math.sin(t)) for t in np.linspace(0.0, math.pi, 7)]
    prof[0] = (cy - r, 0.0)
    prof[-1] = (cy + r, 0.0)
    return lathe_y(cy - r, prof, seg=seg, x=cx, z=cz)


def pole(cx, cz, h, r=0.25, lamp=None):
    """A floodlight or camera pole; `lamp` adds a lamp box at its head."""
    p = frustum(V(cx, 0.0, cz), V(cx, h, cz), r, r * 0.6, 6, caps=False)
    if lamp:
        return merge([p, box((cx, h + 0.6, cz), (lamp, 1.2, 0.8))])
    return p


def beam(a, b, w, h, bays, r_leg=0.2, r_brace=0.1):
    """A lattice beam of rectangular section w (across, in the ground plane) by h, from point a to point b (its bottom chord
    centre line): a strongback lowered, a swing arm."""
    a, b = np.asarray(a, float), np.asarray(b, float)
    t = b - a
    t = t / np.linalg.norm(t)
    side = np.cross(t, [0.0, 1.0, 0.0])
    if np.linalg.norm(side) < 1e-6:
        side = np.array([1.0, 0.0, 0.0])
    side = side / np.linalg.norm(side)
    up = np.cross(side, t)
    def ring(p):
        return [p - side * w / 2, p + side * w / 2, p + side * w / 2 + up * h, p - side * w / 2 + up * h]
    return light_lattice(ring(a), ring(b), bays, r_leg, r_brace)


def ramp_block(x0, x1, z0, z1, h0, h1):
    """A solid ramp (a road up to a raised pad): its top slopes from h0 at x0 to h1 at x1."""
    lo = [(x0, 0.0, z0), (x1, 0.0, z0), (x1, 0.0, z1), (x0, 0.0, z1)]
    P = np.array(lo + [(x0, h0, z0), (x1, h1, z0), (x1, h1, z1), (x0, h0, z1)], float)
    F = [[4, 7, 6], [4, 6, 5], [0, 1, 5], [0, 5, 4], [2, 3, 7], [2, 7, 6], [1, 2, 6], [1, 6, 5], [3, 0, 4], [3, 4, 7]]
    c = P.mean(axis=0)
    out = []
    for f in F:
        a, bb, d = P[f[0]], P[f[1]], P[f[2]]
        n = np.cross(bb - a, d - a)
        out.append(f if np.dot(n, (a + bb + d) / 3 - c) >= 0 else [f[0], f[2], f[1]])
    return P, np.array(out, dtype=np.int64)


def run(name, parts):
    """Build a pad file from `parts(st)` and, called as a script, write its json: python3 <file>.py <out.json>."""
    def build():
        st = Stage(name)
        parts(st)
        veh = Vehicle(name)
        veh.add(name, st, (0.0, 0.0, 0.0))
        return veh
    return build


def main(build, usage):
    if len(sys.argv) != 2 or sys.argv[1] in ("-h", "--help"):
        print("usage: python3 " + usage + " <out.json>")
        sys.exit(0 if len(sys.argv) == 2 else 2)
    os.makedirs(os.path.dirname(sys.argv[1]) or ".", exist_ok=True)
    build().export(sys.argv[1], limit=14)
