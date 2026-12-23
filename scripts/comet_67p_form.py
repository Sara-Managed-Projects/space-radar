#!/usr/bin/env python3
"""67P/Churyumov-Gerasimenko as an illustrative form of ours: two lobes and a neck, drawn from published numbers only.

WHY. The map drew the Rosetta team's SHAP5 shape model, a file whose archive states no licence (the owner's licence rule of
22 Dec 2026: a third-party file without a clear open licence is replaced by our own drawing). Nothing of that model is
used here: not its vertices, not its extent, not a picture of it. The form is two ellipsoids at the sizes ESA published, the
small one set on the end of the large one at an angle, joined by a smooth neck, with a low, made-up relief so it does not
read as two eggs. It is the kind of thing 67P is, at its size; it is not its surface.

THE NUMBERS (facts, cited in the registry row): the large lobe about 4.1 x 3.3 x 1.8 km and the small lobe about
2.6 x 2.3 x 1.8 km (ESA, 22 January 2015, as quoted by en.wikipedia.org/wiki/67P/Churyumov-Gerasimenko, read 2026-12-22);
the whole about 4.3 x 4.1 km at its longest and widest (the same page). OURS: where the small lobe sits and its tilt, the
neck's width, the relief. Kilometres, +z the spin axis, as the shape files of scripts/gen_smallmoon_shapes.mjs are written.

    python3 scripts/comet_67p_form.py OUT.obj      # then gen_smallmoon_shapes.mjs --only comet67p (see its MOONS)

Stdlib only. No random numbers: the same script gives the same file.
"""

from __future__ import annotations

import math
import sys

# Semi-axes (km): half the published lengths. The lobes are 1.8 km "thick"; the large lobe's 4.1 km runs along x.
LARGE = dict(c=(-0.55, 0.0, -0.35), a=(2.05, 1.65, 0.90), tilt_deg=0.0)
# The small lobe: on the large lobe's +x end, raised and leaning back 50 degrees about y (ours).
SMALL = dict(c=(1.05, 0.15, 0.80), a=(1.30, 1.15, 0.90), tilt_deg=-50.0)
ORIGIN = (0.45, 0.05, 0.25)  # a point inside both lobes, at the neck: the form is drawn as a radius in every direction from it
K_NECK = 3.2                 # the smooth union's sharpness (1/km): smaller is a fuller neck (ours)
RELIEF = 0.045               # the made-up relief, as a fraction of the radius (ours)
LEVEL = 5                    # icosphere subdivisions: 20 480 triangles


def rot_y(v, deg):
    t = math.radians(deg)
    x, y, z = v
    return (x * math.cos(t) + z * math.sin(t), y, -x * math.sin(t) + z * math.cos(t))


def exit_distance(d, lobe):
    """How far along unit direction d from ORIGIN the ray leaves the lobe (ORIGIN is inside it)."""
    o = tuple(ORIGIN[i] - lobe["c"][i] for i in range(3))
    o = rot_y(o, -lobe["tilt_deg"])
    dd = rot_y(d, -lobe["tilt_deg"])
    a = lobe["a"]
    A = sum((dd[i] / a[i]) ** 2 for i in range(3))
    B = 2 * sum(o[i] * dd[i] / a[i] ** 2 for i in range(3))
    C = sum((o[i] / a[i]) ** 2 for i in range(3)) - 1
    if C >= 0:
        raise ValueError("ORIGIN is not inside a lobe")
    return (-B + math.sqrt(B * B - 4 * A * C)) / (2 * A)


def relief(d):
    """A low relief from a few fixed waves on the sphere of directions (deterministic)."""
    x, y, z = d
    s = (math.sin(3.1 * x + 1.7 * y + 0.4) * math.cos(2.3 * z - 0.9)
         + 0.6 * math.sin(5.3 * y - 2.9 * z + 1.1) * math.cos(4.1 * x + 0.3)
         + 0.35 * math.sin(9.7 * x + 7.3 * z - 0.5) * math.sin(8.9 * y + 0.7))
    return 1 + RELIEF * s / 1.95


def radius(d):
    r1, r2 = exit_distance(d, LARGE), exit_distance(d, SMALL)
    m = max(r1, r2)
    r = m + math.log(math.exp(K_NECK * (r1 - m)) + math.exp(K_NECK * (r2 - m))) / K_NECK
    return r * relief(d)


def icosphere(level):
    t = (1 + 5 ** 0.5) / 2
    v = [(-1, t, 0), (1, t, 0), (-1, -t, 0), (1, -t, 0), (0, -1, t), (0, 1, t), (0, -1, -t), (0, 1, -t),
         (t, 0, -1), (t, 0, 1), (-t, 0, -1), (-t, 0, 1)]
    v = [tuple(c / math.sqrt(sum(x * x for x in p)) for c in p) for p in v]
    f = [(0, 11, 5), (0, 5, 1), (0, 1, 7), (0, 7, 10), (0, 10, 11), (1, 5, 9), (5, 11, 4), (11, 10, 2), (10, 7, 6),
         (7, 1, 8), (3, 9, 4), (3, 4, 2), (3, 2, 6), (3, 6, 8), (3, 8, 9), (4, 9, 5), (2, 4, 11), (6, 2, 10), (8, 6, 7), (9, 8, 1)]
    for _ in range(level):
        cache = {}

        def mid(i, j):
            k = (min(i, j), max(i, j))
            if k not in cache:
                p = tuple((v[i][n] + v[j][n]) / 2 for n in range(3))
                L = math.sqrt(sum(x * x for x in p))
                v.append(tuple(x / L for x in p))
                cache[k] = len(v) - 1
            return cache[k]

        nf = []
        for a, b, c in f:
            ab, bc, ca = mid(a, b), mid(b, c), mid(c, a)
            nf += [(a, ab, ca), (b, bc, ab), (c, ca, bc), (ab, bc, ca)]
        f = nf
    return v, f


def main(argv):
    import argparse

    ap = argparse.ArgumentParser(description="Write 67P's illustrative two-lobe form as an OBJ in kilometres (for scripts/gen_smallmoon_shapes.mjs).")
    ap.add_argument("out", help="the OBJ to write, e.g. ~/.cache/spaceradar-src/b2/raw/comet67p/form.obj")
    out = ap.parse_args(argv).out
    dirs, faces = icosphere(LEVEL)
    verts = []
    for d in dirs:
        r = radius(d)
        verts.append(tuple(ORIGIN[i] + r * d[i] for i in range(3)))
    with open(out, "w", encoding="utf-8") as fh:
        fh.write("# 67P/Churyumov-Gerasimenko, an illustrative form by Space Radar (scripts/comet_67p_form.py), km\n")
        for p in verts:
            fh.write("v %.6f %.6f %.6f\n" % p)
        for a, b, c in faces:
            fh.write("f %d %d %d\n" % (a + 1, b + 1, c + 1))
    lo = [min(p[i] for p in verts) for i in range(3)]
    hi = [max(p[i] for p in verts) for i in range(3)]
    print("67P form: %d vertices, %d triangles, extent %s km" % (len(verts), len(faces), " x ".join("%.2f" % (hi[i] - lo[i]) for i in range(3))))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
