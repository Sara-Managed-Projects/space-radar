"""the Chinese reusable experimental spacecraft PRC TEST SPACECRAFT 4 (NORAD 67689, 2026), drawn in models/big-3 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was found (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face (the flight direction for long bodies).

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S67689: 8 000 kg, Length 10.0 m, Diameter 3.5 m, Span 10.0 m, bus 'CSSHQ', shape 'Box+wings?'.
WHAT IS A FORM, NOT A PICTURE: a reusable spaceplane in X-37B-class proportions at GCAT's length: a lofted fuselage 10 m long that tapers to a rounded nose, delta wings blended into it with thickness, sweep and elevons, a vertical tail with its rudder, payload-bay door lines on top, a body flap, the engine bell in an aft fairing, black tiles on the belly that wrap onto the nose and the wings' leading edges, thruster pods, a star tracker and an antenna
WHAT IS OURS (ESTIMATED): every part inside GCAT's envelope: the cells' layout, the rails, the decks and their sensors, the booms' and antennas' parts, the finishes.
"""
import math

import numpy as np
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "prc-spaceplane"


def _loft(stations, n=48):
    """Rings round the Y axis: stations (y, half-width, top height, bottom depth); returns points and per-face lists (upper, lower)."""
    P = []
    for (y, w, ht, hb) in stations:
        for k in range(n):
            t = 2 * math.pi * k / n
            c, s = math.cos(t), math.sin(t)
            x = w * math.copysign(abs(c) ** 0.6, c)
            z = -ht * abs(s) ** 0.8 if s > 0 else hb * abs(s) ** 1.6
            P.append((x, y, z))
    P = np.array(P)
    up, lo = [], []
    for j in range(len(stations) - 1):
        for k in range(n):
            a, b = j * n + k, j * n + (k + 1) % n
            c2, d = (j + 1) * n + (k + 1) % n, (j + 1) * n + k
            for f in ([a, b, c2], [a, c2, d]):
                ctr = P[f].mean(axis=0)
                nrm = np.cross(P[f[1]] - P[f[0]], P[f[2]] - P[f[0]])
                if np.dot(nrm, ctr - np.array([0, ctr[1], 0])) < 0:
                    f = f[::-1]
                (up if ctr[2] < -0.02 else lo).append(f)
    return P, up, lo


def _mesh(P, F):
    return P.copy(), np.array(F, dtype=np.int64)


def build(wings=True):
    m = Model(FILE_ID)
    L = 10.0
    # stations from the tail (y = -5) to the nose tip (y = +5): half-width, top height, belly depth
    st = [(-5.0, 0.80, 0.55, 0.55), (-4.0, 0.95, 0.75, 0.62), (-2.0, 1.0, 0.80, 0.65), (0.0, 1.0, 0.80, 0.65), (1.5, 0.98, 0.78, 0.64),
          (2.5, 0.92, 0.70, 0.60), (3.3, 0.80, 0.58, 0.54), (3.9, 0.64, 0.44, 0.46), (4.4, 0.45, 0.30, 0.36), (4.75, 0.27, 0.18, 0.24),
          (4.95, 0.10, 0.07, 0.10)]
    st = [tuple((a_ + b_) / 2 for a_, b_ in zip(p, q)) if h else p for p, q in zip(st, st[1:] + [st[-1]]) for h in (0, 1)][:-1]
    P, up, lo = _loft(st)
    # belly tile seams: transverse rods under the flat belly
    for y in [-4.5 + 0.6 * k for k in range(15)]:
        m.add("tile-seam", "body", "#3A3F48", lib.rod((-0.55, y, 0.665), (0.55, y, 0.665), 0.006, 4))
    for x in (-0.3, 0.3):
        m.add("tile-seam", "body", "#3A3F48", lib.rod((x, -4.6, 0.67), (x, 3.0, 0.67), 0.006, 4))
    m.add("fuselage-upper", "body", "#E9EBEE", _mesh(P, up))
    m.add("fuselage-belly", "body", "#1F2227", _mesh(P, lo))
    # the nose cap: black tiles wrap onto it
    m.add("nose-cap", "body", "#1F2227", lib.sphere((0, 4.95, 0.01), 0.11, 6, 12, axis=(0, 1, 0)))
    noseP, nu_, nl_ = _loft([(3.9, 0.648, 0.446, 0.466), (4.4, 0.457, 0.305, 0.366), (4.75, 0.276, 0.185, 0.246), (4.95, 0.104, 0.074, 0.104)])
    m.add("nose-tiles", "body", "#1F2227", _mesh(noseP, nu_))
    # aft bulkhead and fairing round the engine
    m.add("aft-bulkhead", "body", "#8F97A3", lib.disc((0, -5.006, 0), (0, -1, 0), 0.62, 24))
    m.add("aft-fairing", "body", "#C3C9D0", lib.frustum((0, -5.0, -0.05), (0, -5.45, -0.05), 0.5, 0.4, 20, caps=False))
    m.add("engine-bell", "body", "#3A3F48", lib.frustum((0, -5.2, -0.05), (0, -5.75, -0.05), 0.14, 0.3, 16, caps=False))
    m.add("engine-throat", "body", "#2A2C31", lib.disc((0, -5.2, -0.05), (0, -1, 0), 0.14, 16))
    # body flap under the tail
    m.add("body-flap", "body", "#C3C9D0", lib.box((0, -5.3, 0.42), (1.3, 0.6, 0.1)))
    m.add("body-flap-tiles", "body", "#1F2227", lib.box((0, -5.3, 0.48), (1.3, 0.6, 0.012)))
    # payload-bay door lines on top: the centre seam and two hinge lines, the doors' ends
    for x in (0.0, -0.6, 0.6):
        cc = abs(x) / 1.0
        z = -0.80 * (1 - cc ** (2 / 0.6)) ** 0.4 - 0.018
        m.add("bay-door-line", "body", "#9AA1AC", lib.rod((x, -3.6, z), (x, 2.0, z), 0.01, 4))
    for y in (-3.6, 2.0):
        m.add("bay-door-end", "body", "#9AA1AC", lib.rod((-0.6, y, -0.75), (0.6, y, -0.75), 0.01, 4))
        m.add("bay-door-end", "body", "#9AA1AC", lib.rod((-0.6, y, -0.75), (0.0, y, -0.82), 0.01, 4))
        m.add("bay-door-end", "body", "#9AA1AC", lib.rod((0.0, y, -0.82), (0.6, y, -0.75), 0.01, 4))
    # delta wings blended low into the body: white tops, black tile undersides, rounded black leading edges, elevons
    zw = 0.32
    for s in (-1, 1):
        root_le, root_te, tip_le, tip_te = (s * 0.8, 1.2), (s * 0.8, -4.6), (s * 2.55, -3.3), (s * 2.55, -4.5)
        pts = [(root_le[0], root_le[1], zw), (tip_le[0], tip_le[1], zw), (tip_te[0], tip_te[1], zw), (root_te[0], root_te[1], zw)]
        m.add("wing", "body", "#E9EBEE", lib.plate(pts, 0.2, n=(0, 0, -1)))
        tiles = [(p[0] + s * 0.0, p[1], zw + 0.112) for p in pts]
        m.add("wing-tiles", "body", "#1F2227", lib.plate(tiles, 0.012, n=(0, 0, 1)))
        m.add("leading-edge", "body", "#1F2227", lib.rod((root_le[0], root_le[1], zw), (tip_le[0], tip_le[1], zw), 0.105, 8))
        m.add("wing-tip", "body", "#C3C9D0", lib.box((s * 2.58, -3.9, zw), (0.06, 1.2, 0.18)))
        m.add("elevon", "body", "#C3C9D0", lib.box((s * 1.7, -4.72, zw), (1.6, 0.24, 0.14)))
        m.add("elevon-hinge", "body", "#5A606A", lib.box((s * 1.7, -4.59, zw - 0.075), (1.6, 0.03, 0.012)))
    # the vertical tail and its rudder
    tail = [(0.0, -3.2, -0.70), (0.0, -4.4, -0.62), (0.0, -5.0, -2.35), (0.0, -4.25, -2.35)]
    m.add("tail", "body", "#E9EBEE", lib.plate(tail, 0.14, n=(1, 0, 0)))
    m.add("rudder", "body", "#C3C9D0", lib.plate([(0.0, -4.72, -0.95), (0.0, -4.98, -0.95), (0.0, -5.2, -2.3), (0.0, -4.98, -2.3)], 0.1, n=(1, 0, 0)))
    m.add("tail-leading-edge", "body", "#1F2227", lib.rod((0.0, -3.2, -0.70), (0.0, -4.25, -2.35), 0.07, 8))
    # thruster pods, a star tracker, an antenna
    for s in (-1, 1):
        pod(m, (s * 0.78, 3.3, -0.25), (s, 0, 0), w=0.1)
        pod(m, (s * 0.7, -4.6, -0.55), (0, -1, 0), w=0.1)
    m.add("star-tracker", "body", "#2A2C31", lib.box((0.35, 2.6, -0.78), (0.12, 0.12, 0.1)))
    m.add("tracker-baffle", "body", BLACK, lib.frustum((0.35, 2.6, -0.83), (0.35, 2.6, -0.95), 0.04, 0.06, 10, caps=False))
    whip(m, (-0.35, 1.0, -0.82), (-0.35, 1.0, -1.3), r=0.005)
    return palette(m, {**COMMON_FOLDS})
