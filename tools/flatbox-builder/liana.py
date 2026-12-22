"""Parts shared by the two Liana naval ELINT craft (TsSKB-Progress bus, KB Arsenal payload): Lotos-S (lotos_s.py) and Pion-NKS
(pion_nks.py). Not a model of its own (no FILE_ID): the stack of drums, the blanket bands, the top deck, the wings, the nadir
platform with its cluster of horns, and the lattice arms.

Metres, the app's axes: the stack's axis along Z with the ELINT platform at +Z (the Earth), the wings along X, the cells toward +Y.
What is published, read off pictures and ours is in each craft's head note.
"""
import math

import numpy as np

import flib
from flib import *  # noqa: F401,F403
from milcom_flush import array_wing, tracker, blanket, blanket_box, gimbal_dish  # noqa: E402  (flush faces: models-milcom-2)
from lib import dome  # noqa: E402

WHITE = "#E4E6E2"
GOLD = "#C9A24A"
AMBER = "#C27A34"
GREY = "#8F97A3"
DARK = "#24272D"
SILVER = "#C3C9D0"
CELL = "#1F3A86"
R_TOP = 1.35          # the published 2.7 m across


def foil_band(m, z0, z1, r, tones=(GOLD, AMBER), seg=32, panels=4, rows=2, crinkle=0.012, seed=1, label="blanket"):
    """A blanket wrapped round the stack from z0 to z1 at radius r: `panels` sheets round the drum, each its own tone and folds,
    with taped seams between them."""
    rng = np.random.default_rng(seed)
    per = seg // panels
    for k in range(panels):
        t = np.linspace(2 * math.pi * k / panels, 2 * math.pi * (k + 1) / panels, per + 1)
        zs = np.linspace(z0, z1, rows + 1)
        P = []
        for i, z in enumerate(zs):
            for j, a in enumerate(t):
                d = 0.0 if i in (0, rows) or j in (0, per) else (1 + rng.uniform(-1, 1)) * crinkle  # folds only outward (models-milcom-2)
                P.append((math.cos(a) * (r + d), math.sin(a) * (r + d), z))
        F = []
        for i in range(rows):
            for j in range(per):
                p0, p1 = i * (per + 1) + j, i * (per + 1) + j + 1
                p2, p3 = p1 + per + 1, p0 + per + 1
                F += [[p0, p1, p2], [p0, p2, p3]]
        m.add(label, "foil", tones[k % len(tones)], (np.array(P), np.array(F, dtype=np.int64)))
    a = [2 * math.pi * k / panels for k in range(panels)]
    m.add(label + "-tape", "body", GREY, merge([box((math.cos(q) * (r + 2 * crinkle + 0.006), math.sin(q) * (r + 2 * crinkle + 0.006), (z0 + z1) / 2), (0.006, 0.03, z1 - z0),
                                                   up_frame((math.cos(q), math.sin(q), 0), (0, 0, 1))) for q in a]))


def drum(m, z0, z1, r, colour=WHITE, seg=32, r2=None, label="structure"):
    """A painted drum (or cone with r2) of the stack."""
    m.add(label, "body", colour, frustum((0, 0, z0), (0, 0, z1), r, r if r2 is None else r2, seg))


def ring(m, z, r, colour=GREY, w=0.04, seg=32, label="ring"):
    m.add(label, "body", colour, frustum((0, 0, z - w / 2), (0, 0, z + w / 2), r + 0.02, r + 0.02, seg, caps=False))


def radiators(m, z0, z1, r, n, width, colour=SILVER, start=0.0, label="radiator"):
    """`n` tall flat radiator plates standing just proud of a drum, evenly round it."""
    for k in range(n):
        a = start + 2 * math.pi * k / n
        nrm = (math.cos(a), math.sin(a), 0)
        R = up_frame(nrm, (0, 0, 1))
        m.add(label, "body", colour, box((nrm[0] * (r + 0.015), nrm[1] * (r + 0.015), (z0 + z1) / 2), (z1 - z0, width, 0.02), R, faces="Z"))


def top_deck(m, z, r=R_TOP):
    """The far (zenith) deck: a white lid, its dark hatch, the two white sensor housings with domed heads read off the maker's
    picture, two star trackers and a whip."""
    m.add("deck", "body", WHITE, disc((0, 0, z), (0, 0, -1), r, 32))
    ring(m, z, r, GREY)
    m.add("hatch", "body", DARK, disc((0, 0.35, z - 0.005), (0, 0, -1), 0.42, 20))
    m.add("hatch-rim", "body", GREY, torus((0, 0.35, z - 0.01), (0, 0, 1), 0.42, 0.02, 20, 4))
    for sx in (-1, 1):
        c = V(sx * 0.55, -0.45, z)
        m.add("sensor-housing", "body", WHITE, frustum(c, c + V(0, 0, -0.32), 0.17, 0.17, 14, caps=False))  # its ends: the deck and the dome
        m.add("sensor-housing", "body", WHITE, dome(c + V(0, 0, -0.32), 0.17, axis=(0, 0, -1), nlat=3, nlon=14))
        m.add("sensor-eye", "body", DARK, disc(c + V(0, -0.171, -0.2), (0, -1, 0), 0.06, 8))
        m.add("sensor-foot", "body", GREY, box(c + V(0, 0, -0.03), (0.42, 0.42, 0.06)))
    tracker(m, (-0.95, 0.55, z), (0, 0, -1), up=(1, 0, 0))
    tracker(m, (0.95, 0.55, z), (0.3, 0, -1), up=(1, 0, 0))
    m.add("whip", "body", GREY, rod((0.2, -1.1, z), (0.2, -1.1, z - 0.45), 0.012, 4))


def thrusters(m, z, r, label="thruster"):
    """Four attitude-control thruster pods round the stack's upper drum, each a white block with two dark nozzles."""
    for k in range(4):
        a = math.pi / 4 + k * math.pi / 2
        n = V(math.cos(a), math.sin(a), 0)
        R = up_frame(n, (0, 0, 1))
        c = n * (r + 0.09) + V(0, 0, z)
        m.add(label, "body", WHITE, box(c, (0.24, 0.2, 0.18), R))
        m.add(label + "-nozzle", "body", DARK, merge([frustum(c + V(0, 0, s * 0.09), c + V(0, 0, s * 0.16), 0.025, 0.045, 8, caps=False) for s in (-1, 1)]))


def wing(m, sgn, r, z, n=4, plen=1.05, pw=1.5):
    """One wing out of the drum on +-X: the drive, a two-strut yoke and `n` panels in a row, cells on +Y."""
    return array_wing(m, sgn, sgn * r, n, plen, pw, (3, 3), yoke=0.45, cell_col=CELL, frame_col=DARK, back_col=DARK, line_col=GREY,
                      sada_col=DARK, z=z, thick=0.035)


def adapter(m, z0, z1, r0, r1, n=12, label="adapter-strut"):
    """A truss of struts from a drum's rim (z0, r0) to the nadir platform (z1, r1), zig-zag."""
    rods = []
    for k in range(n):
        a = 2 * math.pi * k / n
        b = 2 * math.pi * (k + 0.5) / n
        c = 2 * math.pi * (k + 1) / n
        p = V(r0 * math.cos(a), r0 * math.sin(a), z0)
        q = V(r1 * math.cos(b), r1 * math.sin(b), z1)
        s = V(r0 * math.cos(c), r0 * math.sin(c), z0)
        rods += [rod(p, q, 0.018, 4), rod(q, s, 0.018, 4)]
    m.add(label, "body", GREY, merge(rods))


def horn_cluster(m, z, r):
    """Under the nadir platform: the cluster of receiving antennas of the Roskosmos line drawing of the Liana sensor section,
    drums with dark apertures, conical horns and a spike, round a ring frame."""
    m.add("platform", "body", DARK, frustum((0, 0, z - 0.06), (0, 0, z + 0.06), r, r, 24))
    ring(m, z - 0.06, r, GREY)
    pts = [(0.0, 0.0, 0.26, 0.38), (0.42, 0.18, 0.16, 0.3), (-0.42, 0.18, 0.16, 0.3), (0.1, -0.45, 0.15, 0.26), (-0.3, -0.35, 0.12, 0.34),
           (0.45, -0.3, 0.11, 0.3), (-0.15, 0.48, 0.12, 0.24)]
    for x, y, rr, h in pts:
        b = V(x, y, z + 0.06)
        m.add("horn-drum", "body", WHITE, frustum(b, b + V(0, 0, h), rr, rr * 0.92, 14, open_top=True))
        m.add("horn-face", "body", DARK, disc(b + V(0, 0, h), (0, 0, 1), rr * 0.92, 14))  # the drum's own top face (models-milcom-2)
        m.add("horn-rim", "body", GREY, torus(b + V(0, 0, h), (0, 0, 1), rr * 0.86, 0.015, 12, 3))
    for x, y in ((0.55, 0.45), (-0.58, -0.05), (0.62, -0.1)):
        b = V(x, y, z + 0.06)
        m.add("horn", "body", SILVER, frustum(b, b + V(0, 0, 0.3), 0.04, 0.13, 10, caps=False))
        m.add("horn-face", "body", DARK, disc(b + V(0, 0, 0.05), (0, 0, 1), 0.05, 8))
    b = V(-0.5, 0.45, z + 0.06)
    m.add("spike", "body", SILVER, frustum(b, b + V(0, 0, 0.42), 0.1, 0.0, 10))


def truss_arm(m, a, b, w=0.22, bays=None, colour=GREY, label="arm"):
    """A square lattice beam from a to b, w across: four longerons, frames at each bay, one diagonal a face a bay."""
    a, b = V(a), V(b)
    d = b - a
    L = np.linalg.norm(d)
    t = unit(d)
    u = unit(np.cross(t, (0, 0, 1))) if abs(t[2]) < 0.9 else unit(np.cross(t, (1, 0, 0)))
    v = np.cross(t, u)
    nb = bays or max(2, int(L / 0.35))
    cs = [u * w / 2 + v * w / 2, -u * w / 2 + v * w / 2, -u * w / 2 - v * w / 2, u * w / 2 - v * w / 2]
    rods = [rod(a + c, b + c, 0.016, 4) for c in cs]
    for i in range(nb + 1):
        p = a + d * i / nb
        rods += [rod(p + cs[k], p + cs[(k + 1) % 4], 0.01, 3) for k in range(4)]
        if i < nb:
            q = a + d * (i + 1) / nb
            rods += [rod(p + cs[k], q + cs[(k + 1) % 4], 0.009, 3) for k in (0, 2)]
    m.add(label, "body", colour, merge(rods))
    return t, u, v
