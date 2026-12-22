"""NEOSSat (Near-Earth Object Surveillance Satellite; Canadian Space Agency and Defence R&D Canada, built by Microsat Systems Canada on the
multi-mission microsatellite bus that grew out of MOST; smallsat batch, 22 Dec 2026): the 74 kg "suitcase-sized" space telescope launched
25 Feb 2013 on PSLV-C20 with Sapphire. On the part library of tools/stage-builder/lib.py.

WHAT MAKES IT NEOSSAT (written down before building, read off the CSA renders, the flight-unit photograph and the CAD drawing):
  1. a flat, suitcase-like box of bare silver aluminium, its faces carrying separate black cell patches with copper-orange Kapton borders and
     small gold tabs (cells on all six sides);
  2. out of one small end face the telescope's big pale baffle tube, almost half as long again as the box, its mouth cut on a slant;
  3. on one big face the launch separation ring (a round clamp ring on a hexagonal flange) and a white radiator plate;
  4. on a narrow long face two short antenna posts with round caps, and on the other a white dome and two small ladder-like brackets.
References, looked at only (nothing traced, nothing shipped):
  - CSA, 'NEOSSat: 3D model' (Canadian Space Agency; the banner of asc-csa.gc.ca/eng/satellites/neossat/; CSA terms: reproduction with credit):
    the box, the cell patches, the slanted baffle, the separation ring, the white dome.
  - Thorsteinson, S. et al., 'The NEOSSat experience: 5 years in the life of Canada's space surveillance telescope', Proc. 1st NEO and Debris
    Detection Conference, ESA, Darmstadt, Jan 2019 (conference.sdo.esoc.esa.int/proceedings/neosst1/paper/494): Fig. 1 (CAD drawing with body
    axes: the baffle out of the +X end face, cell patches on the end face beside it, the hexagonal flange and ring, two antenna posts), Fig. 2
    ('NEOSSat during integration testing': the flight unit standing on its end, the baffle up, the big face with four cell patches) and the
    CSA render on its p. 5 (the same as the banner, from the ring side).
Sizes: 137 x 78 x 38 cm including the baffle, 74 kg, cells on all six sides: Wikipedia, 'NEOSSat' (en.wikipedia.org/wiki/NEOSSat, read 22 Dec
2026); 73 kg and the 15 cm Maksutov: Thorsteinson et al. 2019; 74 kg, length 1.8 m, diameter 0.4 m (round catalogue figures): GCAT S39089
(read 22 Dec 2026). The box's width and the baffle's place and diameter are ratios measured off the flight-unit photograph and the CAD drawing.
WHAT IS OURS: the split of the 1.37 m between box (0.88 m) and baffle (0.49 m), the box's width (0.58 m from the photograph's ratio, not
Wikipedia's 78 cm, which we could not match to any picture), the baffle's diameter (0.25 m) and slant (35 degrees), every patch's place and
cell count, the antenna posts and the dome's sizes. The renders draw the baffle beige-gold, the flight photograph pale: we use a pale warm white.
Metres, the app's axes: the telescope (baffle) on +Z, the photograph's big four-patch face +Y, the separation-ring face -Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "neossat"

SILVER = "#C3C6CA"      # bare aluminium panels
CELL = "#15192A"        # the black cells
KAPTON = "#B8682E"      # copper-orange borders round each patch
GOLD = "#C9A04A"        # the small gold tabs
BAFFLE = "#DAD3C1"      # the baffle tube
DARK = "#141518"        # inside of the baffle
WHITE = "#E8E8E6"       # radiator plate, dome, antenna caps
RING = "#9EA2A8"        # separation ring and flange, posts

BX, BY, BZ = 0.58, 0.38, 0.88   # box: width, depth, length (telescope axis)
BAF_R, BAF_L, BAF_CUT = 0.125, 0.49, 35.0   # baffle radius, length out of the box (on its long side), slant of the mouth (deg)
BAF_C = (-0.12, -0.03)          # baffle axis on the +Z end face (x, y)


def face(m, c, u, v, su, sv, rects, seed=0):
    """One face of the box, flush: the face rectangle is cut along every patch edge; pieces inside a patch are drawn by the patch (cells via
    lib.tiled_face with a Kapton border, or a plain colour), the rest is bare silver. rects: (u0, u1, v0, v1, kind[, cells])."""
    c, u, v = V(c), lib.unit(u), lib.unit(v)
    us = sorted({-su / 2, su / 2, *[r[0] for r in rects], *[r[1] for r in rects]})
    vs = sorted({-sv / 2, sv / 2, *[r[2] for r in rects], *[r[3] for r in rects]})
    bare = []
    for i in range(len(us) - 1):
        for j in range(len(vs) - 1):
            uc, vc = (us[i] + us[i + 1]) / 2, (vs[j] + vs[j + 1]) / 2
            if any(r[0] <= uc <= r[1] and r[2] <= vc <= r[3] for r in rects):
                continue
            bare.append(lib.grid(c + u * uc + v * vc, u, v, us[i + 1] - us[i], vs[j + 1] - vs[j]))
    m.add("panels", "body", SILVER, lib.merge(bare))
    for r in rects:
        u0, u1, v0, v1, kind = r[:5]
        cc = c + u * (u0 + u1) / 2 + v * (v0 + v1) / 2
        if kind == "cells":
            cm, gm = lib.tiled_face(cc, u, v, u1 - u0, v1 - v0, r[5], 0.004, border=0.012)
            m.add("cells", "solar-panel", CELL, cm)
            m.add("kapton", "body", KAPTON, gm)
        else:
            m.add("plate", "body", kind, lib.grid(cc, u, v, u1 - u0, v1 - v0))


def box(m):
    x, y, z = BX / 2, BY / 2, BZ / 2
    X, Y, Z = V(1, 0, 0), V(0, 1, 0), V(0, 0, 1)
    # +Y: the photograph's face: two columns of cell patches (u = +X, v = +Z; normal X x Z = -Y, so use u = Z, v = X)
    face(m, (0, y, 0), Z, X, BZ, BX, [
        (0.06, 0.40, -0.26, -0.05, "cells", (7, 4)), (-0.40, -0.08, -0.26, -0.05, "cells", (7, 4)),
        (0.16, 0.38, 0.05, 0.26, "cells", (4, 4)), (-0.08, 0.12, 0.05, 0.26, "cells", (4, 4)), (-0.40, -0.16, 0.05, 0.26, "cells", (5, 4))])
    # -Y: the separation-ring face: a white radiator toward -Z, cell strips along the -X edge and along the +X edge
    face(m, (0, -y, 0), X, Z, BX, BZ, [
        (-0.25, -0.06, -0.41, -0.22, WHITE), (-0.27, -0.19, -0.12, 0.40, "cells", (2, 9)), (0.19, 0.27, -0.40, -0.14, "cells", (2, 5))])
    # +X and -X: the narrow long faces (u along Z, v along Y)
    face(m, (x, 0, 0), Y, Z, BY, BZ, [
        (-0.15, 0.15, -0.40, -0.18, "cells", (5, 3)), (-0.15, 0.15, -0.08, 0.14, "cells", (5, 3)), (-0.15, 0.15, 0.24, 0.40, "cells", (5, 2))])
    face(m, (-x, 0, 0), Z, Y, BZ, BY, [
        (-0.40, -0.10, -0.15, 0.15, "cells", (4, 5)), (0.10, 0.40, -0.15, 0.15, "cells", (4, 5))])
    # +Z (telescope end): a cell column beside the baffle; -Z: one patch
    face(m, (0, 0, z), X, Y, BX, BY, [(0.07, 0.26, -0.15, 0.15, "cells", (2, 5))])
    face(m, (0, 0, -z), Y, X, BY, BX, [(-0.14, 0.14, -0.22, 0.22, "cells", (4, 5))])
    # edge rails (the frame shows at the corners)
    rails = [lib.box((sx * x, sy * y, 0), (0.012, 0.012, BZ + 0.012)) for sx in (-1, 1) for sy in (-1, 1)]
    rails += [lib.box((sx * x, 0, sz * z), (0.012, BY + 0.012, 0.012)) for sx in (-1, 1) for sz in (-1, 1)]
    rails += [lib.box((0, sy * y, sz * z), (BX + 0.012, 0.012, 0.012)) for sy in (-1, 1) for sz in (-1, 1)]
    m.add("rails", "body", RING, lib.merge(rails))
    # gold tabs at the patch corners on +Y (6 mm proud)
    tabs = [lib.box((xx, y + 0.003, zz), (0.022, 0.006, 0.022)) for xx, zz in ((-0.27, 0.0), (0.27, 0.0), (-0.27, 0.42), (0.27, -0.42), (0.0, -0.21), (0.0, 0.23))]
    m.add("tabs", "body", GOLD, lib.merge(tabs))


def baffle(m):
    """The baffle: an open tube from the +Z end face, its mouth cut on a slant (the long side toward -X), dark inside, a lip ring."""
    cx, cy = BAF_C
    z0 = BZ / 2
    seg = 28
    t = np.linspace(0, 2 * math.pi, seg, endpoint=False)
    ring = np.column_stack([np.cos(t), np.sin(t), np.zeros(seg)])
    k = math.tan(math.radians(BAF_CUT))
    # mouth height: longest (BAF_L) on the -X side, shorter by 2 r tan(cut) on the +X side
    zt = z0 + BAF_L - (ring[:, 0] + 1) * BAF_R * k

    def tube(r, inward):
        P = np.vstack([np.column_stack([cx + r * ring[:, 0], cy + r * ring[:, 1], np.full(seg, z0)]),
                       np.column_stack([cx + r * ring[:, 0], cy + r * ring[:, 1], zt])])
        F = []
        for i in range(seg):
            j = (i + 1) % seg
            F += [[i, j, seg + j], [i, seg + j, seg + i]]
        F = np.array(F, dtype=np.int64)
        return P, (F[:, ::-1].copy() if inward else F)
    m.add("baffle", "body", BAFFLE, tube(BAF_R, False))
    m.add("baffle-in", "body", DARK, tube(BAF_R - 0.006, True))
    # the lip between outer and inner walls, along the slanted mouth
    ro, ri = BAF_R, BAF_R - 0.006
    P = np.vstack([np.column_stack([cx + ro * ring[:, 0], cy + ro * ring[:, 1], zt]), np.column_stack([cx + ri * ring[:, 0], cy + ri * ring[:, 1], zt])])
    F = []
    for i in range(seg):
        j = (i + 1) % seg
        F += [[i, j, seg + j], [i, seg + j, seg + i]]
    m.add("baffle-lip", "body", BAFFLE, (P, np.array(F, dtype=np.int64)[:, ::-1].copy()))
    # the bottom of the tube: the dark telescope aperture, 5 mm in front of the end face
    m.add("aperture", "body", DARK, lib.disc(V(cx, cy, z0 + 0.03), V(0, 0, 1), BAF_R - 0.006, seg))
    # a mounting collar round the root
    m.add("collar", "body", RING, lib.frustum(V(cx, cy, z0), V(cx, cy, z0 + 0.03), BAF_R + 0.012, BAF_R + 0.012, seg, caps=False))
    m.add("collar-top", "body", RING, lib.disc(V(cx, cy, z0 + 0.03), V(0, 0, 1), BAF_R + 0.012, seg, r_in=BAF_R))


def fittings(m):
    y = -BY / 2
    # the separation system on -Y: a hexagonal flange, then the round clamp ring
    m.add("flange", "body", RING, lib.prism(V(0.0, y, 0.12), V(0, -1, 0), 6, 0.36, 0.012))
    m.add("sep-ring", "body", SILVER, lib.frustum(V(0.0, y - 0.012, 0.12), V(0.0, y - 0.05, 0.12), 0.15, 0.15, 28, caps=False))
    m.add("sep-lip", "body", RING, lib.disc(V(0.0, y - 0.05, 0.12), V(0, -1, 0), 0.165, 28, r_in=0.15))
    bolts = [lib.frustum(V(0.175 * math.cos(a), y - 0.012, 0.12 + 0.175 * math.sin(a)), V(0.175 * math.cos(a), y - 0.024, 0.12 + 0.175 * math.sin(a)), 0.008, 0.008, 8)
             for a in np.linspace(0, 2 * math.pi, 6, endpoint=False) + math.pi / 6]
    m.add("bolts", "body", SILVER, lib.merge(bolts))
    # +X narrow face: two antenna posts with round caps
    x = BX / 2
    posts, caps = [], []
    for zz in (-0.13, 0.19):
        posts.append(lib.frustum(V(x, 0.0, zz), V(x + 0.05, 0.0, zz), 0.022, 0.022, 12))
        caps.append(lib.frustum(V(x + 0.05, 0.0, zz), V(x + 0.065, 0.0, zz), 0.035, 0.035, 14))
    m.add("posts", "body", RING, lib.merge(posts))
    m.add("caps", "body", WHITE, lib.merge(caps))
    # -X narrow face: a white dome and two ladder-like brackets between the patches
    m.add("dome", "body", WHITE, lib.dome(V(-BX / 2, 0.08, 0.0), 0.045, axis=(-1, 0, 0), nlat=4, nlon=14))
    lad = []
    for yy in (-0.13, -0.05):
        lad.append(lib.box(V(-BX / 2 - 0.012, yy, 0.0), (0.024, 0.008, 0.16)))
    for zz in (-0.06, -0.02, 0.02, 0.06):
        lad.append(lib.box(V(-BX / 2 - 0.02, -0.09, zz), (0.008, 0.08, 0.008)))
    m.add("ladders", "body", RING, lib.merge(lad))


def build():
    m = Model("neossat")
    box(m)
    baffle(m)
    fittings(m)
    return m
