"""TeLEOS-2 (ST Engineering, Singapore, 2023), a full-polarimetric SAR satellite: forge #174 (families).

PUBLISHED (ISRO's PSLV-C55 mission brochure; ST Engineering's launch release of 22 April 2023, read 2026-12-22): about 741 kg at
separation (ISRO) or 750 kg (ST Engineering); a SAR payload with 1 m full-polarimetric resolution; a bus based on TeLEOS-1's;
launched 22 April 2023 on PSLV-C55. No size is published.
READ OFF A RENDER, LOOKED AT ONLY (the artist's render in ISRO's brochure; not free, in no file): a long box in pale gold blanket; at
its Earth end a large dish reflector, wider than the box is long, its feed held at the focus on struts from the rim; at the far end two
wings, each two panels folded out in a shallow zig-zag.
OURS (nothing published): every size: the 1.1 x 1.1 x 2.0 m box, the 3.0 m dish 0.45 m deep, the 1.2 x 0.8 m panels and their angles.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "teleos-2"
GOLD = ("#D2B072", "#C4A062", "#DCBC80")
SX, SY, SZ = 1.1, 1.1, 2.0
RD, DEPTH, SEG = 1.5, 0.45, 24


def dish(m, z0):
    """The reflector, a paraboloid of rings opening to the Earth (+Z): a pale front and a darker back 2 cm behind it, never coplanar."""
    rs = [0.22, 0.55, 0.95, 1.5]
    zr = lambda r, off: z0 + DEPTH * (r / RD) ** 2 - off
    front, back = [], []
    for i in range(len(rs) - 1):
        r0, r1 = rs[i], rs[i + 1]
        for k in range(SEG):
            a0, a1 = 2 * math.pi * k / SEG, 2 * math.pi * (k + 1) / SEG
            for off, out, lst in ((0.0, 1, front), (0.025, -1, back)):
                P = [V(r * math.cos(a), r * math.sin(a), zr(r, off)) for r, a in ((r0, a0), (r0, a1), (r1, a1), (r1, a0))]
                am = (a0 + a1) / 2
                rm = (r0 + r1) / 2
                n = unit(V(-2 * DEPTH * rm / RD ** 2 * math.cos(am), -2 * DEPTH * rm / RD ** 2 * math.sin(am), 1)) * out
                lst.append(quad(P[0], P[1], P[2], P[3], 1, 1, outward=n))
    m.add("dish", "body", "#C8CCD2", merge(front))
    m.add("dish-back", "body", "#8E959F", merge(back))
    m.add("dish-rim", "body", "#6E747C", frustum((0, 0, zr(RD, 0.05)), (0, 0, zr(RD, -0.02)), RD + 0.01, RD + 0.01, SEG, caps=False))
    # the back's radial ribs, standing off it
    ribs = []
    for a in [2 * math.pi * k / 12 for k in range(12)]:
        pts = [V(r * math.cos(a), r * math.sin(a), zr(r, 0.07)) for r in (0.3, 0.85, RD - 0.05)]
        ribs += [rod(pts[0], pts[1], 0.015, 4), rod(pts[1], pts[2], 0.015, 4)]
    m.add("dish-ribs", "body", "#6E747C", merge(ribs))
    # the hub to the box and the feed on three struts from the rim, at the focus
    m.add("dish-hub", "body", "#4A4F57", frustum((0, 0, SZ / 2), (0, 0, z0 + 0.02), 0.3, 0.24, 16, caps=False))
    m.add("dish-hub", "body", "#4A4F57", disc((0, 0, z0 + 0.02), (0, 0, 1), 0.24, 16))
    f = z0 + RD ** 2 / (4 * DEPTH)
    m.add("feed-struts", "body", "#9AA1AB", merge([rod(V(RD * 0.97 * math.cos(a), RD * 0.97 * math.sin(a), zr(RD * 0.97, -0.01)), V(0.1 * math.cos(a), 0.1 * math.sin(a), f - 0.05), 0.018, 4)
                                                  for a in (math.pi / 2, math.pi / 2 + 2 * math.pi / 3, math.pi / 2 + 4 * math.pi / 3)]))
    m.add("feed", "body", "#2A2D33", frustum((0, 0, f - 0.12), (0, 0, f + 0.08), 0.13, 0.09, 12))


def panel(m, c, along, side, L, W):
    """One flat panel, centred on c, its long side along `along`; cells on the sky side (the face whose normal has -Z)."""
    n = unit(np.cross(along, side))
    if n[2] > 0:
        side = -side
        n = -n
    cm, lm, bm = flush_cells(c + n * 0.013, along, side, L, W, (6, 4), 0.012, 0.03)
    m.add("cells", "solar-panel", "#2A3E66", cm)
    m.add("panel-lines", "body", "#4A5468", merge([lm, bm]))
    Rm = np.column_stack([along, side, n])
    m.add("panel-back", "body", "#3A3F48", box(c, (L, W, 0.024), Rm, faces="xXyYz"))


def build():
    m = Model("teleos-2")
    flib.blanket_box(m, "body-blanket", (0, 0, 0), (SX, SY, SZ), GOLD, seed=71, panels=(2, 3), crinkle=0.02)
    dish(m, SZ / 2 + 0.25)
    L, W, ang = 1.2, 0.8, math.radians(22)
    z = -SZ / 2 + 0.35
    for s in (-1, 1):
        root = V(s * (SX / 2 + 0.25), 0, z)
        m.add("yokes", "body", "#8A9099", merge([rod(V(s * (SX / 2 + 0.02), dy, z), root + V(0, dy, 0), 0.02, 6) for dy in (-0.25, 0.25)]))
        d1 = V(s * math.cos(ang), 0, -math.sin(ang))          # the inner panel leans to the sky
        d2 = V(s * math.cos(ang), 0, math.sin(ang))           # the outer folds back level
        mid = root + d1 * (L + 0.04)
        panel(m, root + d1 * (L / 2 + 0.02), d1, V(0, 1, 0), L, W)
        panel(m, mid + d2 * (L / 2 + 0.02), d2, V(0, 1, 0), L, W)
        m.add("hinges", "body", "#6E747C", merge([box(mid + V(0, dy, 0), (0.05, 0.06, 0.05)) for dy in (-0.3, 0.3)]))
    flib.tracker_clear(m, (0.3, 0.3, -SZ / 2 - 0.05), (0.3, 0.3, -1), up=(1, 0, 0), r=0.04)
    return palette(m, {(None, "#1E2025"): "#1E2025"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
