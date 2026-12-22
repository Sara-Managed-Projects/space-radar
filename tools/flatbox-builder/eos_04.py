"""EOS-04 (ISRO, 2022), formerly RISAT-1A: forge #174 (families).

PUBLISHED (Wikipedia's EOS-04, read 2026-12-22): 1,710 kg at launch; 2,280 W; a C-band active phased-array SAR, 6 m by 2 m, built from
three 2 m by 2 m panels; launched 14 February 2022 on PSLV-C52. No size of the body is published.
LOOKED AT ONLY (ISRO's drawing of EOS-04 in its PSLV-C52 gallery; in no file): a box in gold blanket with equipment on its decks; the
SAR's three panels in a row along one long side, gold-backed, facing down and out; two wings of blue panels out along the same line.
OURS: the body's size and the wings' panels (scaled by eye from ISRO's drawing); the antenna's tilt. Only the antenna is published.
"""
import math
import flib
from flib import *  # noqa: F401,F403
from lib import frame

FILE_ID = "eos-04"
BX, BY, BZ = 1.8, 1.6, 1.9      # the body; +Z to the Earth; the antenna and the wings run along X


def build():
    m = Model("eos-04")
    flib.blanket_box(m, "body", (0, 0, 0), (BX, BY, BZ), flib.FOIL_GOLD, faces="xXyYzZ", seed=31, crinkle=0.016, panels=(2, 2))
    # the SAR: three 2 x 2 m panels in a row along X under the -Y edge, facing the Earth and out (30 degrees off nadir)
    t = math.radians(30)
    n = V(0, -math.sin(t), math.cos(t))
    u = V(1, 0, 0)
    v = unit(np.cross(n, u))
    c0 = V(0, -BY / 2 - 0.15, BZ / 2 + 0.15) + v * 0.0
    tiles, strips = [], []
    for k in (-1, 0, 1):
        c = c0 + u * (k * 2.02)
        Rm = np.column_stack([u, v, n])
        m.add("sar-back", "foil", flib.FOIL_GOLD[k % 3], box(c - n * 0.06, (2.0, 2.0, 0.1), Rm, faces="xXyYz"))
        el, st = flush_field(c - n * 0.01, u, v, 2.0, 2.0, 6, 6, margin=0.05, gap=0.02)
        tiles.append(el); strips.append(st)
    m.add("sar-tiles", "body", "#2E3138", merge(tiles))
    m.add("sar-grid", "body", "#8E959E", merge(strips))
    m.add("sar-struts", "body", "#C9CED4", merge([rod(V(x, -BY / 2 + 0.2, BZ / 2 + 0.01), c0 + u * x - n * 0.11, 0.03, 6) for x in (-0.7, 0.7)]))
    # equipment: a data antenna on the Earth deck, star trackers and a GPS patch on the sky deck, radiators on +Y
    m.add("x-band", "body", "#E8E6DE", frustum((0.5, 0.45, BZ / 2 + 0.015), (0.5, 0.45, BZ / 2 + 0.25), 0.06, 0.18, 14))
    m.add("radiators", "body", "#E2E4E6", box((0, BY / 2 + 0.035, -0.1), (1.2, 0.02, 1.2)))
    flib.tracker_clear(m, (0.4, 0.4, -BZ / 2 - 0.02), (0.3, 0.3, -1), up=(1, 0, 0), r=0.045)
    flib.tracker_clear(m, (-0.4, 0.4, -BZ / 2 - 0.02), (-0.3, 0.3, -1), up=(1, 0, 0), r=0.045)
    m.add("gps-patch", "body", "#E8E6DE", box((0, -0.4, -BZ / 2 - 0.03), (0.16, 0.16, 0.03)))
    m.add("adapter-ring", "body", "#5A5F68", frustum((0, 0, -BZ / 2 - 0.01), (0, 0, -BZ / 2 - 0.1), 0.48, 0.48, 22, caps=False))
    # two wings of three blue panels along +-X, high on the body
    for s in (-1, 1):
        flib.array_wing(m, s, s * (BX / 2 + 0.02), 3, 1.5, 1.6, (6, 8), yoke=0.35, gap=0.05, cell_col="#2B4FA0", frame_col="#2A2D33",
                        back_col="#3A3F48", line_col="#6E86C0", z=-0.5, flush=True)
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
