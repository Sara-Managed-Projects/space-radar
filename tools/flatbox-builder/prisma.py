"""PRISMA (ASI; OHB Italia, 2019): forge #174 (families).

PUBLISHED (Wikipedia's PRISMA (spacecraft), read 2026-12-22; ASI's PRISMA page): 830 kg at launch; 1.75 x 1.54 x 3.4 m (Wikipedia gives
no source for the size); 350 W average; launched 22 March 2019 on Vega; ~615 km sun-synchronous; a hyperspectral imager and a
panchromatic camera; solar panels by Leonardo.
LOOKED AT ONLY (ASI's render of the craft in orbit, on ASI's page and in an ASI talk on ESA's site; in no file): a long box in silver
blanket lying along the track; the launch adapter ring on its rear end; a grey radiator grid on one side; at the front, the
instrument's larger housing with its forward face cut at a slant; ONE rigid solar panel standing off the far side on struts, taller
than the body; star trackers on top of the housing's root; an antenna on a pedestal under the body; a sun-sensor stalk.
OURS (only the overall size is published): every part's size, read off the render; the finish and details are estimated.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "prisma"
SILVER = ("#D4D7DB", "#C4C8CD", "#DCDFE2")
X0, X1 = -1.6, 0.5                  # the body box along the track
BY, BZ = 0.55, 0.5                  # its half width (Y) and half height (Z, +Z to the Earth)
HY, HZ, HXT, HXB = 0.6, 0.65, 1.75, 1.3   # the instrument housing: half width, half height, sky and Earth edges of its slanted face


def build():
    m = Model("prisma")
    flib.blanket_box(m, "body", ((X0 + X1) / 2, 0, 0), (X1 - X0, 2 * BY, 2 * BZ), SILVER, faces="xyYzZ", seed=3, crinkle=0.012, panels=(3, 1))
    # the instrument housing: five crinkled sheets (the root face mostly hidden in the body)
    P = lambda x, y, z: V(x, y, z)
    sheets = [
        ((X1, -HY, -HZ), (HXT, -HY, -HZ), (HXT, HY, -HZ), (X1, HY, -HZ), (0, 0, -1)),        # sky
        ((X1, HY, HZ), (HXB, HY, HZ), (HXB, -HY, HZ), (X1, -HY, HZ), (0, 0, 1)),           # Earth
        ((HXT, -HY, -HZ), (HXB, -HY, HZ), (HXB, HY, HZ), (HXT, HY, -HZ), unit(V(2 * HZ, 0, HXT - HXB))),  # the slanted front
        ((X1, HY, -HZ), (HXT, HY, -HZ), (HXB, HY, HZ), (X1, HY, HZ), (0, 1, 0)),
        ((X1, -HY, HZ), (HXB, -HY, HZ), (HXT, -HY, -HZ), (X1, -HY, -HZ), (0, -1, 0)),
        ((X1, -HY, -HZ), (X1, HY, -HZ), (X1, HY, HZ), (X1, -HY, HZ), (-1, 0, 0)),
    ]
    for k, (a, b, c, d, o) in enumerate(sheets):
        m.add("housing", "foil", SILVER[k % 3], quad(P(*a), P(*b), P(*c), P(*d), 5, 4, crinkle=0.012, seed=60 + k, outward=V(o)))
    m.add("aperture", "mirror", "#1A2230", disc((0.95, 0, HZ + 0.03), (0, 0, 1), 0.24, 18))
    m.add("aperture-rim", "body", "#9AA1AB", frustum((0.95, 0, HZ + 0.005), (0.95, 0, HZ + 0.03), 0.27, 0.27, 18, caps=False))
    # the rigid solar panel standing off the -Y side on struts, cells facing out (-Y)
    PX0, PX1, PZ0, PZ1, PYc, PT = -1.4, 1.4, -0.85, 0.75, -0.97, 0.04
    pc = V((PX0 + PX1) / 2, PYc, (PZ0 + PZ1) / 2)
    m.add("panel-back", "body", "#2E3238", box(pc, (PX1 - PX0, PT, PZ1 - PZ0), faces="xXYzZ"))
    cells, strips = flib.flush_field(pc - V(0, PT / 2, 0), (1, 0, 0), (0, 0, 1), PX1 - PX0, PZ1 - PZ0, 14, 8, margin=0.04, gap=0.012)
    m.add("solar-cells", "solar-panel", "#1A2236", cells)
    m.add("cell-lines", "body", "#B89A5A", strips)
    st = []
    for x in (-1.2, -0.2, 0.9):
        foot = V(x, -BY - 0.015, 0)
        for z in (-0.6, 0.55):
            st.append(rod(foot, V(x + 0.15, PYc + PT / 2 + 0.005, z), 0.018, 5))
    m.add("panel-struts", "body", "#C9CED4", merge(st))
    # a radiator grid on the +Y side: a plate standing off the blanket, ribs standing off the plate
    m.add("radiator", "body", "#AEB4BC", box((0.12, BY + 0.05, 0.0), (0.66, 0.02, 0.8)))
    flib.isogrid(m, "radiator-ribs", (0.12, BY + 0.065, 0.0), (1, 0, 0), (0, 0, 1), 0.62, 0.76, 6, 7, rib=0.014, height=0.02, colour="#8E959E", diag=False)
    # the launch adapter ring on the rear (-X) end
    xa = X0 - 0.04
    m.add("adapter-plate", "body", "#9AA1AB", disc((xa, 0, 0), (-1, 0, 0), 0.4, 20))
    m.add("adapter-ring", "body", "#C9CED4", frustum((xa + 0.02, 0, 0), (xa - 0.14, 0, 0), 0.47, 0.47, 24, caps=False))
    m.add("adapter-ring-inner", "body", "#5A5F68", frustum((xa - 0.14, 0, 0), (xa + 0.02, 0, 0), 0.41, 0.41, 24, caps=False))
    m.add("adapter-ring-face", "body", "#E2E4E6", disc((xa - 0.14, 0, 0), (-1, 0, 0), 0.47, 24, r_in=0.41))
    # star trackers on the housing's root, an antenna on a pedestal under the body, a sun-sensor stalk on the +Y side
    flib.tracker_clear(m, (0.72, 0.22, -HZ - 0.02), (0.35, 0.3, -1), up=(1, 0, 0), r=0.04)
    flib.tracker_clear(m, (0.72, -0.18, -HZ - 0.02), (0.35, -0.3, -1), up=(1, 0, 0), r=0.04)
    m.add("antenna-pedestal", "body", "#D9DCDF", frustum((0.0, 0.1, BZ + 0.015), (0.0, 0.1, BZ + 0.33), 0.09, 0.07, 10, caps=False))
    m.add("antenna", "body", "#E8E6DE", frustum((0.0, 0.1, BZ + 0.33), (0.0, 0.1, BZ + 0.4), 0.07, 0.2, 16))
    m.add("sun-sensor-stalk", "body", "#C9CED4", rod((0.8, HY + 0.01, 0.05), (0.8, HY + 0.22, 0.05), 0.015, 6))
    m.add("sun-sensor", "body", "#D9822B", box((0.8, HY + 0.25, 0.05), (0.06, 0.06, 0.06)))
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
