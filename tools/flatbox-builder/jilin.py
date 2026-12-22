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
