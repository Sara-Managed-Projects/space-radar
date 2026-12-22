"""An illustrative form of SpaceEye-T1 (Satrec Initiative, 2025), Satrec's very-high-resolution imaging satellite: forge #174 (families).

PUBLISHED: GCAT (J. McDowell, CC BY 4.0): 700 kg, Satrec Initiative's SpaceEye-T bus, 3.5 m long, 1.5 m across, 8.0 m span; launched
March 2025.
NO PICTURE: no picture of the craft from a source this project may use could be reached (the maker's pages returned no content), so
every part is ours: a gold-blanket hexagonal body at GCAT's size with the telescope's barrel on the Earth face and a wing of three
panels out each side to make GCAT's span. The card says it is a form.
"""
import math
import flib
import smallform as sf
from flib import *  # noqa: F401,F403

FILE_ID = "spaceeyet"
R, H = 0.75, 2.4


def build():
    m = Model("spaceeyet")
    n = 6
    pts = [(R * math.cos(2 * math.pi * k / n), R * math.sin(2 * math.pi * k / n)) for k in range(n)]
    for k in range(n):
        a, b = pts[k], pts[(k + 1) % n]
        L = math.hypot(b[0] - a[0], b[1] - a[1])
        flib.blanket(m, "body-blanket", ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0), V((b[0] - a[0]) / L, (b[1] - a[1]) / L, 0), (0, 0, 1), L, H, ("#C9A24A", "#E3C062", "#AE8833", "#D6B255"), seed=311 + k, cut=0.2, crinkle=0.03, panels=(1, 3))
    m.add("ends", "body", "#8E959F", merge([disc((0, 0, H / 2), (0, 0, 1), R, 6, r_in=0.5), disc((0, 0, -H / 2), (0, 0, -1), R, 6)]))
    m.add("barrel", "body", "#D6DADF", frustum((0, 0, H / 2), (0, 0, H / 2 + 0.55), 0.5, 0.5, 18, caps=False))
    m.add("barrel-inside", "body", "#2A2D33", frustum((0, 0, H / 2 + 0.55), (0, 0, H / 2 - 0.2), 0.48, 0.48, 18, caps=False))
    m.add("mirror", "mirror", "#1A2230", disc((0, 0, H / 2 - 0.2), (0, 0, 1), 0.48, 18))
    zt = -H / 2
    m.add("thrusters", "body", "#B9BEC6", merge([frustum((0.45 * math.cos(a), 0.45 * math.sin(a), zt), (0.45 * math.cos(a), 0.45 * math.sin(a), zt - 0.1), 0.025, 0.045, 10) for a in (0.5, 2.6, 4.7)]))
    m.add("x-band", "body", "#EDEDE9", frustum((-0.3, 0.2, zt), (-0.3, 0.2, zt - 0.15), 0.04, 0.08, 10))
    flib.tracker_clear(m, (0.2, -0.35, zt - 0.03), (0.3, -0.3, -1), up=(1, 0, 0), r=0.035)
    sf.wings(m, 2 * R * 0.87, 0.0, H, 1.06, 1.2, 3, (5, 6))
    return palette(m, sf.DARKS)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
