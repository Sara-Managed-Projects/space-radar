"""Haiyang-4 01 (HY-4A, CAST, launched 2024-11-13): China's ocean-salinity satellite, with a synthetic-aperture (interferometric)
microwave radiometer and active and passive sensors to measure sea-surface salinity.

Metres, the app's axes: +Z the Earth face (the radiometer's Y of arms), the wing along +X, the cells to +Y.

PUBLISHED: Xinhua, 14 Nov 2024 (news.cn, facts only): launched on a CZ-4B from Taiyuan, the satellite by CAST's Fifth Academy, a
synthetic aperture radiometer and active/passive sensors; en.wikipedia.org Haiyang (satellite) (CC BY-SA 4.0); GCAT
(J. McDowell, CC BY 4.0) S61936: CAST, CAST-968?, 1500 kg.
READ OFF PICTURES, LOOKED AT ONLY: a render of the craft (no longer cited: no open page carrying it was found, 2026-12-22): a box in gold blanket, a large curved rectangular reflector
(blue-grey with a yellow rim) held above one end on an arm, a Y of three light-blue lattice arms spreading from the box's Earth face,
a grey plate on one side and ONE long wing of five blue panels with light frames on a strut.
OURS (not published): the body's 1.8 x 1.6 x 1.5 m, the reflector's 3.2 x 2.0 m and its curve and tilt, the arms' 2.6 m, the
panels' 1.2 x 1.6 m, every small part.
"""
import math

import flib
from flib import *  # noqa: F401,F403
from cn_civil_kit import *  # noqa: F401,F403

FILE_ID = "haiyang-4"
BX, BY, BZ = 1.8, 1.6, 1.5
LATTICE = "#8FB3D6"
REFL = "#6F8597"
RIM = "#D6B25C"


def curved_reflector(c, u, v, su, sv, sag, nu=10, nv=6):
    """A cylindrical-parabolic sheet: centred on c, spanning su along u and sv along v, bowed by `sag` along n = u x v at its ends."""
    c, u, v = V(c), unit(V(u)), unit(V(v))
    n = np.cross(u, v)
    P, F = [], []
    for i in range(nu + 1):
        a = -0.5 + i / nu
        for j in range(nv + 1):
            b = -0.5 + j / nv
            P.append(c + u * a * su + v * b * sv + n * sag * (2 * a) ** 2)
    for i in range(nu):
        for j in range(nv):
            k = i * (nv + 1) + j
            F += [[k, k + nv + 1, k + 1], [k + 1, k + nv + 1, k + nv + 2]]
    F = np.array(F)
    return np.array(P), np.vstack([F, F[:, ::-1]])


def build():
    m = Model(FILE_ID)
    zt = BZ / 2
    m.add("structure", "body", DARK, box(V(0, 0, 0), (BX - 0.06, BY - 0.06, BZ - 0.06)))
    blanket_box(m, "foil", V(0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xXyYzZ", seed=5, cut=0.2, crinkle=0.024)
    plate_panel(m, "side-plate", V(0.2, -BY / 2 - 0.03, 0.0), (1.1, 0.03, 1.0), "#B9BEC6", GREY, ribs=4, axis=0)
    # THE Y OF ARMS on the Earth face: three light-blue lattice beams 2.6 m long at 120 degrees, a hub, the receivers along them
    hub = V(0, 0, zt + 0.15)
    m.add("hub", "body", LIGHT, frustum(V(0, 0, zt), hub, 0.3, 0.25, 12))
    rx = []
    for k in range(3):
        t = math.radians(90 + 120 * k)
        d = V(math.cos(t), math.sin(t), 0)
        p = V(-math.sin(t), math.cos(t), 0)
        a0, a1 = hub + d * 0.25, hub + d * 2.6
        w = 0.12
        lattice(m, "arm", a0 + p * w, a1 + p * w, a1 - p * w, a0 - p * w, n_bays=6, r=0.018, colour=LATTICE)
        for s in range(1, 6):
            q = a0 + (a1 - a0) * s / 6
            R = np.column_stack([d, p, V(0, 0, 1)])
            rx.append(box(q + V(0, 0, 0.04), (0.14, 0.2, 0.05), R))
    m.add("arm-receiver", "body", "#E6E8E6", merge(rx))
    # THE REFLECTOR above the +Y end, on an arm from the top of the box, curved and tilted to look down past the arms
    rb = V(-0.3, BY / 2, zt - 0.1)
    rc = V(-0.6, BY / 2 + 1.2, zt + 1.7)
    m.add("refl-arm", "body", "#C9CDD2", merge([rod(rb, rc - V(0, 0.05, 0.03), 0.04, 6), rod(rb + V(0.6, 0, -0.3), rc + V(0.3, -0.05, -0.03), 0.03, 6)]))
    u = V(1, 0, 0)
    v = unit(V(0, 0.55, 0.83))
    m.add("reflector", "body", REFL, curved_reflector(rc, u, v, 3.2, 2.0, 0.35))
    m.add("reflector-rim", "body", RIM, merge([rod(rc + u * a * 1.6 + v * b * 1.0 + np.cross(u, v) * 0.35, rc + u * a * 1.6 - v * b * 1.0 + np.cross(u, v) * 0.35, 0.025, 5) for a in (-1, 1) for b in (1,)] +
                                              [rod(rc + u * a * 1.6 + v * b * 1.0 + np.cross(u, v) * 0.35 * (a * a), rc + u * (a + 0.2) * 1.6 + v * b * 1.0 + np.cross(u, v) * 0.35 * (a + 0.2) ** 2, 0.025, 5)
                                               for b in (-1, 1) for a in (-1, -0.8, -0.6, -0.4, -0.2, 0.0, 0.2, 0.4, 0.6)]))
    m.add("feed", "body", DARK, box(V(-0.5, BY / 2 + 0.2, zt + 0.25), (0.3, 0.3, 0.3)))
    # far end, trackers
    adapter_ring(m, V(0, 0, -BZ / 2 - 0.01), (0, 0, -1), r=0.5, depth=0.1)
    thruster_cones(m, [V(sx * 0.75, sy * 0.65, -BZ / 2) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.035, length=0.09)
    tracker(m, V(0.5, -BY / 2 - 0.02, 0.5), (0.3, -1, 0.5), up=(0, 0, 1))
    # ONE LONG WING of five panels on a strut, cells to +Y
    x0 = BX / 2
    m.add("wing-strut", "body", DARK, rod(V(x0, 0, -0.3), V(x0 + 0.6, 0, 0.0), 0.03, 6))
    array_wing(m, 1, x0, 5, 1.2, 1.6, (6, 7), yoke=0.3, cell_col="#2F4FA8", frame_col="#C9CDD2", back_col=DARK, line_col="#C9CDD2", z=0.0)
    return palette(m, {(None, FOIL_GOLD[2]): FOIL_GOLD[0], (None, TAPE): GREY, (None, "#9AA1AB"): GREY, (None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK,
                       (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#C9CDD2"): LIGHT, ("mirror", "#1A2230"): APER, (None, NOZ): GREY,
                       (None, "#B9BEC6"): LIGHT})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
