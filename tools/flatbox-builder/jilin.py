"""Shared parts for the Jilin-1 Gaofen and Kuanfu builds (jilin1_gf02, jilin1_gf03, jilin1_kuanfu01, jilin1_kuanfu02): forge #174.

panel(): one flat solar panel in any plane: a frame, a dark back, a field of cells on the face u x v, cut by light lines.
"""
import numpy as np
import flib
from flib import *  # noqa: F401,F403

DARK = "#2A2D33"


def panel(m, c, u, v, lu, lv, cells, cell_col, frame_col="#C9CED4", back_col="#3A3F48", line_col="#6A78A8", thick=0.025, bd=0.03, label="panel"):
    c, u, v = V(c), unit(u), unit(v)
    n = np.cross(u, v)
    R = np.stack([u, v, n], axis=1)
    m.add(label + "-frame", "body", frame_col, box(c, (lu, lv, thick), R, faces="xXyY"))
    m.add(label + "-back", "body", back_col, box(c, (lu, lv, thick), R, faces="z"))
    # the +n face itself cut into cells, lines and border (flib.flush_cells): flush, so nothing fights under the log depth buffer
    cm, lm, bm = flush_cells(c + n * (thick / 2), u, v, lu, lv, cells, 0.01, bd + 0.005)
    m.add("solar-panel", "solar-panel", cell_col, cm)
    if lm is not None:
        m.add(label + "-line", "body", line_col, lm)
    m.add(label + "-frame", "body", frame_col, bm)

def fold(m):
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


def form_kit(m, SX, SY, SZ, barrel_r, barrel_h, cells, seed=41, cell_col="#2C3A8C", cut=0.2):
    """The kit both illustrative Jilin forms (jilin1_gxa, jilin1_gf07) share: a crinkled gold blanket on the +-Y faces and both decks
    over a dark core, the +-X faces carrying body-mounted panels of cells on standoffs, corner rails and a rail round the Earth deck,
    the camera's barrel (blanketed, with a dark lip, baffle rings and the aperture), two star trackers on the sky deck with a harness
    run down the +Y face, X-band and S-band antennas on bases, a GNSS patch, a thruster and two sun sensors. +Z to the Earth."""
    m.add("core", "body", DARK, box((0, 0, 0), (SX, SY, SZ), faces="xX"))
    flib.blanket_box(m, "body-blanket", (0, 0, 0), (SX, SY, SZ), FOIL_GOLD, faces="yYzZ", seed=seed, cut=cut,
                     crinkle=0.028, panels=(2, 3), pad=0.012)
    # body-mounted panels on +-X, each on four standoffs (their ends sunk into the panel's back, so nothing meets flush)
    th, gap = 0.025, 0.035
    for s in (-1, 1):
        c = V(s * (SX / 2 + gap + th / 2), 0, 0)
        panel(m, c, (0, s, 0), (0, 0, 1), SY - 0.06, SZ - 0.06, cells, cell_col, thick=th, label="side-panel")
        so = [box((s * (SX / 2 + (gap + 0.006) / 2), y, z), (gap + 0.006, 0.04, 0.04), faces="yYzZ")
              for y in (-SY / 3, SY / 3) for z in (-SZ / 3, SZ / 3)]
        m.add("standoffs", "body", "#8E959F", merge(so))
    # rails: the four long edges, and a ring round the Earth deck
    rw = 0.035
    m.add("rails", "body", "#B9BEC6", merge([box((sx * (SX / 2 - rw / 2 + 0.004), sy * (SY / 2 + 0.024 + rw / 2), 0), (rw, rw, SZ - 0.02), faces="xXyY")
                                             for sx in (-1, 1) for sy in (-1, 1)]))
    zr = SZ / 2 + 0.05
    m.add("deck-rail", "body", "#B9BEC6", merge([box((0, sy * (SY / 2 - 0.02), zr), (SX - 0.08, 0.03, 0.03), faces="yYzZ") for sy in (-1, 1)]
                                                + [box((sx * (SX / 2 - 0.02), 0, zr), (0.03, SY - 0.1, 0.03), faces="xXzZ") for sx in (-1, 1)]))
    # the camera's barrel on the Earth deck
    z0 = SZ / 2 + 0.03
    for k in range(6):
        a0, a1 = 2 * np.pi * k / 6, 2 * np.pi * (k + 1) / 6
        m.add("barrel-blanket", "foil", FOIL_GOLD[k % 3], quad(V(barrel_r * np.cos(a0), barrel_r * np.sin(a0), z0 - 0.02),
                                                              V(barrel_r * np.cos(a1), barrel_r * np.sin(a1), z0 - 0.02),
                                                              V(barrel_r * np.cos(a1), barrel_r * np.sin(a1), z0 + barrel_h),
                                                              V(barrel_r * np.cos(a0), barrel_r * np.sin(a0), z0 + barrel_h), 1, 4))
    rl = barrel_r * 1.1
    m.add("barrel-lip", "body", DARK, disc((0, 0, z0 + barrel_h), (0, 0, 1), rl, 16, r_in=barrel_r * 0.86))
    m.add("barrel-lip-side", "body", DARK, frustum((0, 0, z0 + barrel_h), (0, 0, z0 + barrel_h - 0.05), rl, rl, 16, caps=False))
    m.add("barrel-inner", "body", "#14171C", frustum((0, 0, z0 + barrel_h * 0.35), (0, 0, z0 + barrel_h), barrel_r * 0.86, barrel_r * 0.86, 16, caps=False))
    m.add("baffle-rings", "body", "#3A3F48", merge([disc((0, 0, z0 + barrel_h * f), (0, 0, 1), barrel_r * 0.86, 16, r_in=barrel_r * 0.72) for f in (0.7,)]))
    m.add("aperture", "mirror", "#1A2230", disc((0, 0, z0 + barrel_h * 0.35), (0, 0, 1), barrel_r * 0.86, 16))
    m.add("secondary", "body", "#2A2D33", frustum((0, 0, z0 + barrel_h * 0.36), (0, 0, z0 + barrel_h * 0.5), barrel_r * 0.2, barrel_r * 0.16, 12))
    # antennas on bases on the Earth deck: an X-band horn and an S-band patch; a GNSS patch on the sky deck
    xb = V(SX / 2 - 0.16, -SY / 2 + 0.16, SZ / 2 + 0.035)
    m.add("antenna-base", "body", "#5A5F68", merge([box(xb + V(0, 0, 0.015), (0.16, 0.16, 0.03), faces="xXyYZ"),
                                                   box(V(-SX / 2 + 0.14, SY / 2 - 0.14, SZ / 2 + 0.05), (0.14, 0.14, 0.03), faces="xXyYZ"),
                                                   box(V(SX / 2 - 0.14, SY / 2 - 0.14, -SZ / 2 - 0.05), (0.14, 0.14, 0.03), faces="xXyYz")]))
    m.add("x-band", "body", "#E8E6DE", frustum(xb + V(0, 0, 0.03), xb + V(0, 0, 0.2), 0.035, 0.08, 12))
    m.add("s-band", "body", "#E8E6DE", box(V(-SX / 2 + 0.14, SY / 2 - 0.14, SZ / 2 + 0.075), (0.1, 0.1, 0.02), faces="xXyYZ"))
    m.add("gnss", "body", "#E8E6DE", disc(V(SX / 2 - 0.14, SY / 2 - 0.14, -SZ / 2 - 0.072), (0, 0, -1), 0.045, 12))
    # two star trackers on the sky deck, looking up and outward, and their harness down the +Y face
    t1, t2 = V(-SX / 4, -SY / 4, -SZ / 2 - 0.04), V(SX / 4 - 0.1, -SY / 4, -SZ / 2 - 0.04)
    flib.tracker_clear(m, t1, (-0.3, -0.3, -1), up=(1, 0, 0), r=0.04)
    flib.tracker_clear(m, t2, (0.3, -0.3, -1), up=(1, 0, 0), r=0.04)
    hy = SY / 2 + 0.06
    flib.harness(m, [t1 + V(0, 0.08, -0.03), V(-SX / 4, hy, -SZ / 2 - 0.07), V(-SX / 4, hy, SZ / 4), V(0, hy, SZ / 2 - 0.05)],
                 r=0.014, clips="#5A5F68")
    flib.harness(m, [t2 + V(0, 0.08, -0.03), V(SX / 4 - 0.1, hy, -SZ / 2 - 0.07), V(SX / 4 - 0.1, hy, 0)], r=0.012, clips="#5A5F68",
                 label="harness-2")
    # a thruster and two sun sensors
    m.add("thruster", "body", DARK, frustum((-SX / 2 + 0.12, SY / 2 - 0.12, -SZ / 2 - 0.03), (-SX / 2 + 0.12, SY / 2 - 0.12, -SZ / 2 - 0.11), 0.025, 0.045, 10, caps=False))
    m.add("sun-sensors", "body", "#E8E6DE", merge([box((sx * 0.15, -SY / 2 - 0.06, -SZ / 2 + 0.12), (0.06, 0.04, 0.06), faces="xXyzZ") for sx in (-1, 1)]))
    m.add("adapter-ring", "body", "#5A5F68", frustum((0, 0, -SZ / 2 - 0.035), (0, 0, -SZ / 2 - 0.12), min(SX, SY) * 0.3, min(SX, SY) * 0.3, 22, caps=False))
