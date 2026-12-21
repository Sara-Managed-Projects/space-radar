"""Tselina-D (11F619; KB Yuzhnoye, payload TsNII-108): the Soviet and Russian electronic-intelligence satellite of low orbit, launched
on Vostok-2M and later Tsyklon-3 from Plesetsk, the detailed-look half of the Tselina system. Ten on the map (COSMOS 1536, 1743, 1933,
1953, 1975, 2058, 2151, 2221, 2228, 2242).

Metres, the app's axes: the body's axis is Z, +Z the Earth end (the skirt of four long antenna petals), the gravity-gradient boom and
its end mass toward the zenith (-Z), the two solar wings on +/-X with their cells toward +Y. The origin is near the body's centre.

THE BUS. Yuzhnoye built Tselina-D itself, on its own pressurised-cylinder bus of the AUOS family (the bus of Okean-O1 and Sich), not on
NPO PM's KAUR-1: RussianSpaceWeb says the civil Sich "closely resembles" Tselina-D and Tselina-R. So the Sich exhibit is read as the
look-alike of the bus and the petals, labelled so.

PUBLISHED: J. McDowell's GCAT (planet4589.org): 1750 kg, 3.2 m long, 1.3 m across, span 13.1 m, shape "Cyl + Ant"; RussianSpaceWeb
(russianspaceweb.com/tselina.html): 1750 kg with a 630 kg payload, KB Yuzhnoye the designer, TsNII-108 the payload, six months' life;
Gunter's Space Page (space.skyrocket.de/doc_sdat/tselina-d.htm): two deployable solar arrays and batteries, Yuzhnoye prime contractor.
READ OFF PICTURES, LOOKED AT ONLY: BlackSky's photograph of COSMOS 1975 in orbit (on RussianSpaceWeb's Tselina page): a body with two
broad near-square wings either side and four long arms in an X; Yuzhnoye's painting of Tselina-D (space.skyrocket.de/img_sat/
tselina-d__1.jpg) and of Tselina-R (img_sat/tselina-r__1.jpg): a tapering gold cylinder, two wings of two violet-blue cell panels each
set as an open book at mid-height, a flat skirt of four long gold petals at the Earth end with thin whips at their tips, a short neck and
a long thin boom with a small end mass; Anatoly Zak's photographs of the Sich exhibit (the look-alike bus): gold blankets with white
bands, a dark window strip, an outside frame of tubes from the top ring to the petal ring, a dark ring under the petals, the petals
blanketed in gold with grey frames, and a long whip beside the body.
OURS (not published): the split of the body (cylinder, taper, neck), the 16 facets, the bands' places, the petals' size (2.9 m by
0.55 m) and their X, the wings' size (two 1.1 x 1.5 m panels a side), the whips' lengths, the end mass's size, the boom's length (set
so the craft spans the published 13.1 m along its axis).
"""
import math

import flib
from flib import *  # noqa: F401,F403

FILE_ID = "tselina-d"
R = 0.65                 # the body's radius (1.3 m across, GCAT)
ZE, ZT = 1.6, -1.6       # the Earth end, the top of the neck (3.2 m long, GCAT)
N = 16
CELL = "#2C2F7A"         # violet-blue cells, as the paintings show them
LINE = "#C4CAD2"
WHITE = "#E6E8E5"
DARK = "#24272D"
GREY = "#8F97A3"
GOLD = FOIL_GOLD[:2]

# the body's outline: (z, radius) from the Earth end up
PROFILE = [(1.15, R), (0.25, R), (-0.85, 0.47), (-1.25, 0.42), (-1.35, 0.26), (-1.6, 0.20)]


def foil_ring(m, z0, z1, r0, r1, seed, label="body-foil"):
    """Gold blanket on the 16 facets of a frustum between z0 (radius r0) and z1 (radius r1)."""
    for k in range(N):
        t0, t1 = 2 * math.pi * k / N, 2 * math.pi * (k + 1) / N
        tm = (t0 + t1) / 2
        rad = V(math.cos(tm), math.sin(tm), 0)
        tan = V(-math.sin(tm), math.cos(tm), 0)
        p0 = rad * r0 * math.cos(math.pi / N) + V(0, 0, z0)
        p1 = rad * r1 * math.cos(math.pi / N) + V(0, 0, z1)
        up = p1 - p0 if z1 > z0 else p0 - p1   # always toward +Z, so the face looks outward
        L = float(np.linalg.norm(up))
        w = 2 * (r0 + r1) / 2 * math.sin(math.pi / N)
        blanket(m, label, (p0 + p1) / 2, tan, up, w, L, GOLD, seed=seed + k, cut=0.12, crinkle=0.006, seams=False, panels=(1, 1))


def whip(m, a, d, length, r=0.007, knob=0.02):
    a, d = V(a), unit(V(d))
    m.add("whip-foot", "body", GREY, frustum(a - d * 0.01, a + d * 0.06, 0.025, 0.017, 8))
    m.add("whip", "body", LINE, rod(a + d * 0.06, a + d * length, r, 5))
    m.add("whip-tip", "body", GREY, sphere(a + d * length, knob, 3, 6, axis=tuple(d)))


def petal(m, t, k):
    """One antenna petal of the skirt: a flat gold-blanketed slab in a grey frame, hinged at the ring under the body."""
    d = V(math.cos(t), math.sin(t), 0)
    s = V(-math.sin(t), math.cos(t), 0)
    L, W, T = 2.9, 0.55, 0.07
    r0, z = R + 0.12, 1.18
    c = d * (r0 + L / 2) + V(0, 0, z)
    Rm = np.column_stack([d, s, V(0, 0, 1)])
    m.add("petal-frame", "body", GREY, box(c, (L, W, T), Rm, faces="xXyY"))
    for sgn, nz in ((1, V(0, 0, 1)), (-1, V(0, 0, -1))):
        u = d if sgn > 0 else s
        v = s if sgn > 0 else d
        blanket(m, "petal-foil", c + nz * (T / 2 + 0.004), u, v, *((L - 0.04, W - 0.04) if sgn > 0 else (W - 0.04, L - 0.04)),
                GOLD, seed=40 + 5 * k + sgn, cut=0.3, crinkle=0.01, seams=True, panels=(3, 1) if sgn > 0 else (1, 3))
    # the stitched centre line on the zenith face, the hinge and the root strut to the body
    m.add("petal-seam", "body", WHITE, box(c + V(0, 0, -T / 2 - 0.012), (L - 0.1, 0.05, 0.006), Rm, faces="z"))
    m.add("petal-hinge", "body", DARK, box(d * (r0 + 0.02) + V(0, 0, z), (0.12, 0.22, 0.12), Rm))
    m.add("petal-strut", "body", GREY, rod(d * (R * 0.95) + V(0, 0, 0.55), c - d * (L * 0.15) + V(0, 0, -T / 2), 0.015, 5))
    # the box at the tip and its whip, slanting down and out
    tip = d * (r0 + L) + V(0, 0, z)
    m.add("petal-tip", "body", WHITE, box(tip - d * 0.08, (0.16, 0.2, 0.12), Rm))
    whip(m, tip + V(0, 0, 0.05), d * 0.75 + V(0, 0, 0.66), 1.1)


def wing(m, sx):
    """One solar wing: a strut out of the body at mid-height, then two cell panels hinged on a line along Z, the outer one folded back
    28 degrees (an open book, cells toward +Y)."""
    zc = -0.05
    root = V(sx * (R - 0.02), 0, zc)
    spine = V(sx * 1.05, 0, zc)
    m.add("wing-strut", "body", GREY, rod(root, spine, 0.03, 6))
    m.add("wing-drive", "body", DARK, frustum(root, root + V(sx * 0.12, 0, 0), 0.08, 0.07, 10))
    m.add("wing-hinge", "body", DARK, rod(spine + V(0, 0, -0.78), spine + V(0, 0, 0.78), 0.025, 6))
    PW, PH, TH = 1.1, 1.5, 0.03
    for k in range(2):
        # the first panel straight out on X, the second hinged on and tilted back toward -Y: an open book seen from +Y
        base = spine if k == 0 else spine + V(sx * (PW + 0.04), 0, 0)
        dirn = unit(V(sx, 0, 0)) if k == 0 else unit(V(sx * math.cos(math.radians(28)), -math.sin(math.radians(28)), 0))
        nrm = unit(np.cross(V(0, 0, 1), dirn)) * sx
        if nrm[1] < 0:
            nrm = -nrm
        c = base + dirn * (PW / 2 + 0.02)
        Rp = np.column_stack([dirn, nrm, np.cross(dirn, nrm)])  # right-handed on both sides
        m.add("panel-frame", "body", DARK, box(c, (PW, TH, PH), Rp, faces="xXzZy"))
        nu, nv = 6, 8
        bd = 0.04
        cw, ch = (PW - 2 * bd) / nu, (PH - 2 * bd) / nv
        tiles = []
        for i in range(nu):
            for j in range(nv):
                tiles.append(grid(c + nrm * (TH / 2 + 0.004) + dirn * (-PW / 2 + bd + cw * (i + 0.5)) + V(0, 0, -PH / 2 + bd + ch * (j + 0.5)),
                                  dirn, np.cross(nrm, dirn), cw - 0.012, ch - 0.012))
        m.add("solar-panel", "solar-panel", CELL, merge(tiles))
        m.add("panel-line", "body", LINE, box(c + nrm * (TH / 2 + 0.002), (PW - 2 * bd, 0.002, PH - 2 * bd), Rp, faces="Y"))
        if k == 1:
            m.add("panel-hinge", "body", GREY, rod(base + V(0, 0, -0.6), base + V(0, 0, 0.6), 0.018, 5))


def build():
    m = Model(FILE_ID)
    # --- the body: a dark core, the gold blankets on the cylinder, the taper and the neck, white bands between them
    prof = PROFILE
    m.add("core", "body", DARK, lathe((0, 0, 0), (0, 0, -1), [(-z, r - 0.02) for z, r in prof], N))
    for i in range(len(prof) - 1):
        (z0, r0), (z1, r1) = prof[i], prof[i + 1]
        if i == 3:
            continue  # the shoulder: a white collar, drawn below
        nseg = max(1, int(round(abs(z1 - z0) / 0.45)))
        for j in range(nseg):
            a, b = j / nseg, (j + 1) / nseg
            foil_ring(m, z0 + (z1 - z0) * a, z0 + (z1 - z0) * b, r0 + (r1 - r0) * a, r0 + (r1 - r0) * b, seed=17 * i + 3 * j)
    for z, r in ((1.12, R + 0.02), (0.7, R + 0.015), (0.25, R + 0.015), (-0.35, 0.585), (-0.85, 0.48), (-1.25, 0.43)):
        m.add("band", "body", WHITE, frustum((0, 0, z - 0.035), (0, 0, z + 0.035), r, r, 32, caps=False))
    m.add("shoulder", "body", WHITE, frustum((0, 0, -1.25), (0, 0, -1.35), 0.43, 0.27, 24, caps=False))
    m.add("top-ring", "body", LINE, torus((0, 0, -1.36), (0, 0, 1), 0.3, 0.025, 24, 5))
    # the dark window strip on the -Y side (an optical port on Sich; here the payload's radiator strip, ours)
    m.add("window", "body", DARK, box((0, -(R - 0.02), 0.65), (0.26, 0.04, 0.6), faces="y"))
    m.add("window", "body", DARK, box((0, -0.52, -0.55), (0.22, 0.04, 0.45), np.column_stack([V(1, 0, 0), unit(V(0, 1, -0.16)), unit(V(0, 0.16, 1))]), faces="y"))
    # the outside frame of tubes from the top ring to the petal ring
    for k in range(6):
        t = 2 * math.pi * (k + 0.5) / 6
        d = V(math.cos(t), math.sin(t), 0)
        m.add("frame", "body", GREY, rod(d * 0.36 + V(0, 0, -1.3), d * (R + 0.06) + V(0, 0, 0.0), 0.012, 4))
        m.add("frame", "body", GREY, rod(d * (R + 0.06) + V(0, 0, 0.0), d * (R + 0.06) + V(0, 0, 1.1), 0.012, 4))
    m.add("frame-ring", "body", GREY, torus((0, 0, 0.0), (0, 0, 1), R + 0.06, 0.014, 32, 4))

    # --- the Earth end: the petal ring, a dark ring beneath, a gold-blanketed base with small antennas
    m.add("petal-ring", "body", GREY, frustum((0, 0, 1.12), (0, 0, 1.24), R + 0.14, R + 0.14, 32))
    m.add("under-ring", "body", DARK, frustum((0, 0, 1.24), (0, 0, 1.36), R - 0.02, R - 0.08, 32, caps=False))
    foil_ring(m, 1.36, 1.55, R - 0.1, R - 0.22, seed=90, label="base-foil")
    m.add("base-deck", "body", DARK, disc((0, 0, 1.55), (0, 0, 1), R - 0.22, 24))
    m.add("base-hub", "body", WHITE, frustum((0, 0, 1.55), (0, 0, ZE), 0.16, 0.13, 16))
    for t in (0.6, 2.4, 4.2):
        c = V(0.3 * math.cos(t), 0.3 * math.sin(t), 1.55)
        m.add("horn", "body", LINE, frustum(c, c + V(0, 0, 0.1), 0.035, 0.06, 10, caps=False))
    for k in range(4):
        petal(m, math.pi / 4 + k * math.pi / 2, k)

    # --- the wings on +/-X
    for sx in (-1, 1):
        wing(m, sx)

    # --- the neck, the boom's canister, a long whip beside the body
    m.add("neck", "body", LINE, frustum((0, 0, -1.6), (0, 0, -1.72), 0.18, 0.12, 16))
    m.add("canister", "body", WHITE, frustum((0, 0, -1.72), (0, 0, -2.05), 0.09, 0.07, 12))
    whip(m, V(0.38, 0.12, -1.3), (0.12, 0.05, -1), 2.2, knob=0.025)
    whip(m, V(-0.4, -0.1, -1.3), (-0.5, -0.2, -1), 0.8)

    # --- the gravity-gradient boom and its end mass: the craft spans 13.1 m along its axis (GCAT)
    ZM = 1.96 - 13.1   # 1.96: the petal whips' tips, the lowest point toward the Earth
    zb = ZM + 0.42
    m.add("boom", "body", GREY, rod((0, 0, -2.05), (0, 0, zb), 0.016, 6))
    m.add("boom-collar", "body", LINE, merge([frustum((0, 0, z), (0, 0, z - 0.05), 0.026, 0.026, 6) for z in (-2.05, -4.5, -7.0, -9.4, zb + 0.05)]))
    m.add("end-mass", "body", WHITE, lathe((0, 0, zb), (0, 0, -1), [(0.0, 0.0), (0.0, 0.07), (0.05, 0.11), (0.25, 0.12), (0.3, 0.1), (0.42, 0.0)], 14))
    m.add("end-mass-band", "body", GOLD[0], frustum((0, 0, zb - 0.12), (0, 0, zb - 0.2), 0.125, 0.125, 14, caps=False))
    return palette(m, {(None, TAPE): GREY})
