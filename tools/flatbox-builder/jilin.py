"""Shared parts for the Jilin-1 Gaofen and Kuanfu builds (jilin1_gf02, jilin1_gf03, jilin1_kuanfu01, jilin1_kuanfu02): forge #174.

panel(): one flat solar panel in any plane: a frame, a dark back, a field of cells on the face u x v, cut by light lines.
column(): a column of chamfered-rectangle section wrapped in blanket, each side face its own taped sheets (the Gaofen-02 and video bodies).
video_kit(): the Jilin-1 video satellites as Chang Guang draws Shipin-03 and Shipin-04 to 06 on its own pages (one rendition for both).
ring_deck(): a raised drum round an opening in a deck, its floor and the dark opening inside (the Gaofen-02 aperture deck).

The redraw of 22 Dec 2026 (the owner's licence rule): every Jilin-1 shape here is drawn from Chang Guang's own product pages
(jl1.cn, looked at only) and the facts printed there; nothing is drawn from a picture on a site whose terms forbid reuse.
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

def column(m, label, sx, sy, ch, z0, z1, tones, seed=1, cut=0.2, crinkle=0.014, cap_col=None):
    """A column along Z from z0 to z1 whose section is the sx x sy rectangle with its corners cut by ch: eight side faces, each a
    blanket (flib.blanket) of its own taped sheets; the two ends a plate in cap_col (or the film's darkest tone). Returns the outline."""
    hx, hy = sx / 2, sy / 2
    P = [(hx - ch, -hy), (hx, -hy + ch), (hx, hy - ch), (hx - ch, hy), (-hx + ch, hy), (-hx, hy - ch), (-hx, -hy + ch), (-hx + ch, -hy)]
    zc, h = (z0 + z1) / 2, abs(z1 - z0)
    for i in range(8):
        a, b = np.array(P[i]), np.array(P[(i + 1) % 8])
        w = float(np.linalg.norm(b - a))
        u = V(b[0] - a[0], b[1] - a[1], 0) / w
        mid = (a + b) / 2
        # u x v points out of the column: the outline runs anticlockwise seen from +Z, so v = +Z
        flib.blanket(m, label, V(mid[0], mid[1], zc), u, V(0, 0, 1), w, h, tones, seed=seed + 5 * i, cut=cut, crinkle=crinkle,
                     panels=(1 if w < 0.5 else 2, max(1, int(round(h / 0.7)))))
    for z, nz in ((min(z0, z1), -1), (max(z0, z1), 1)):
        # the cap's outline stands 8 mm proud of the sides, so its edges never lie in a side's plane (coplanar.py at 3 mm)
        lip = [(x + 0.008 * np.sign(x), y + 0.008 * np.sign(y)) for x, y in P]
        m.add(label + "-cap", "body", cap_col or tones[1], plate([V(x, y, z - nz * 0.006) for x, y in lip], 0.012, n=V(0, 0, nz)))
    return P


def ring_deck(m, c, n, r, h, rim_col, floor_col, hole_col="#14171C", seg=28, label="deck-ring"):
    """A raised drum of radius r and height h standing on a deck at c, looking along n: its wall, a lip, its floor a ring and the
    dark opening in the middle."""
    c, n = V(c), unit(V(n))
    m.add(label, "foil", rim_col, frustum(c, c + n * h, r, r * 0.97, seg, caps=False))
    m.add(label + "-lip", "body", floor_col, disc(c + n * h, n, r * 0.97, seg, r_in=r * 0.88))
    m.add(label + "-inner", "body", floor_col, frustum(c + n * h, c + n * 0.02, r * 0.88, r * 0.88, seg, caps=False))
    m.add(label + "-floor", "body", floor_col, disc(c + n * 0.02, n, r * 0.88, seg, r_in=r * 0.55))
    m.add(label + "-hole", "mirror", hole_col, disc(c + n * 0.02, n, r * 0.55, seg))


def video_kit(m, W=1.085, D=0.553, H=1.34, seed=61):
    """The video satellite inside the W x D x H envelope (Shipin-03's published one): a body in gold foil, one big fixed panel of
    dark blue cells in a brown frame across its broad +Y face, a little wider than the body; at the Earth end (+Z) two blanketed
    camera barrels side by side, the left the larger, with dark openings, and a small white cone; at the sky end a gold drum and
    small antennas; boxes on the narrow sides."""
    pt = 0.03
    bx, by, bz = W - 0.12, D - pt - 0.05, H - 0.3
    yc = -(D / 2) + by / 2                      # the body against the -Y side of the envelope, the panel on its +Y face
    z0, z1 = -bz / 2 - 0.05, bz / 2 - 0.05
    flib.blanket_box(m, "body-foil", (0, yc, (z0 + z1) / 2), (bx, by, bz), FOIL_GOLD, faces="xXyYzZ", seed=seed, panels=(1, 2), crinkle=0.02)
    # the big panel on standoffs, cells on +Y
    yp = yc + by / 2 + 0.035 + pt / 2
    panel(m, (0, yp, (z0 + z1) / 2 - 0.02), (1, 0, 0), (0, 0, -1), W, bz + 0.12, (12, 17), "#2C3A8C", frame_col="#5A4A32",
          back_col="#3A3F48", line_col="#5A68A0", thick=pt, label="panel")
    m.add("standoffs", "body", "#8E959F", merge([box((x, yc + by / 2 + 0.017, z), (0.04, 0.036, 0.04), faces="xXzZ")
                                                for x in (-bx / 3, bx / 3) for z in (z0 + 0.2, z1 - 0.2)]))
    # the Earth end: two camera barrels, the left the larger, and a white cone
    for x, r, h in ((-bx / 4, 0.2, 0.24), (bx / 4, 0.16, 0.2)):
        for k in range(8):
            a0, a1 = 2 * np.pi * k / 8, 2 * np.pi * (k + 1) / 8
            m.add("barrel-foil", "foil", FOIL_GOLD[k % 3], quad(V(x + r * np.cos(a0), yc + r * np.sin(a0), z1 + 0.02), V(x + r * np.cos(a1), yc + r * np.sin(a1), z1 + 0.02),
                                                                V(x + r * np.cos(a1), yc + r * np.sin(a1), z1 + h), V(x + r * np.cos(a0), yc + r * np.sin(a0), z1 + h), 1, 3,
                                                                crinkle=0.01, seed=k + int(r * 100), outward=(np.cos((a0 + a1) / 2), np.sin((a0 + a1) / 2), 0)))
        m.add("barrel-lip", "body", "#C9CED4", disc((x, yc, z1 + h), (0, 0, 1), r * 1.02, 20, r_in=r * 0.82))
        m.add("barrel-inner", "body", "#14171C", frustum((x, yc, z1 + h), (x, yc, z1 + h - 0.1), r * 0.82, r * 0.82, 20, caps=False))
        m.add("aperture", "mirror", "#1A2230", disc((x, yc, z1 + h - 0.1), (0, 0, 1), r * 0.82, 20))
    m.add("cone", "body", "#ECE4CF", frustum((0.02, yc - by / 2 + 0.06, z1 + 0.02), (0.02, yc - by / 2 + 0.06, z1 + 0.2), 0.035, 0.0, 10))
    # the sky end: a gold drum and two small antennas
    m.add("drum", "foil", FOIL_GOLD[2], frustum((-0.12, yc, z0 - 0.015), (-0.12, yc, z0 - 0.12), 0.17, 0.16, 18))
    m.add("antennas", "body", "#1C1E22", merge([frustum((x, yc - by / 2 + 0.06, z0 - 0.01), (x, yc - by / 2 + 0.06, z0 - 0.12), 0.012, 0.006, 6)
                                               for x in (0.3, 0.42)]))
    # boxes on the narrow sides and a tracker
    m.add("side-boxes", "foil", FOIL_GOLD[1], merge([box((sx * (bx / 2 + 0.05), yc, z), (0.08, 0.16, 0.14), faces="xXyYzZ", crinkle=0.006, seed=3)
                                                     for sx, z in ((1, 0.1), (1, -0.25), (-1, 0.3))]))
    tracker(m, (-bx / 2 - 0.01, yc - 0.1, z0 + 0.15), (-1, -0.3, -0.5), up=(0, 0, 1), r=0.03)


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
