"""GeoEye-1 (GeoEye, now Vantor; General Dynamics bus, 2008): forge #174 (families).

PUBLISHED (DigitalGlobe's GeoEye-1 data sheet DS-GE1 09/14, as served by L3Harris; read 2026-12-22): 4186 lb (1899 kg), 4.34 m long;
launched 6 September 2008 on Delta II; 41 cm panchromatic; star tracker, reaction wheels, GPS; X-band downlink. GCAT (J. McDowell,
CC BY 4.0): General Dynamics' SA-200HP bus, 1923 kg, 4.4 m long, 2.7 m across, 5.0 m span.
LOOKED AT ONLY (the data sheet's two artist renderings; in no file): a hexagonal silver structure round the telescope, its large dark
opening with a four-legged spider and a secondary mirror at one end; gold-wrapped equipment round the lower body; long wings of several
panels out from one side.
OURS: every size inside the published ones (scaled by eye from the renderings); the wings' number and layout (two wings of two panels
to make GCAT's 5.0 m span); the end with the opening is the Earth face (+Z).
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "geoeye1"
R, H = 1.2, 2.6          # the telescope's hexagonal housing
BR, BH = 1.0, 1.6        # the equipment body behind it
GOLDS = ("#C9A24A", "#E3C062", "#AE8833", "#D6B255")
SILVER = ("#C9CED4", "#B9BEC6", "#D6DADF")


def prism(m, label, r, z0, z1, n, tones, seed, rot=0.0):
    pts = [(r * math.cos(2 * math.pi * k / n + rot), r * math.sin(2 * math.pi * k / n + rot)) for k in range(n)]
    for k in range(n):
        a, b = pts[k], pts[(k + 1) % n]
        L = math.hypot(b[0] - a[0], b[1] - a[1])
        flib.blanket(m, label, ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (z0 + z1) / 2), V((b[0] - a[0]) / L, (b[1] - a[1]) / L, 0), (0, 0, 1), L, z1 - z0, tones, seed=seed + k, cut=0.22, crinkle=0.03, panels=(1, 2))
    return pts


def build():
    m = Model("geoeye1")
    z0 = -(H + BH) / 2 + BH       # the housing runs from z0 to z0 + H; the body from z0 - BH to z0
    prism(m, "housing-blanket", R, z0, z0 + H, 6, SILVER, 281, rot=math.pi / 6)
    prism(m, "body-blanket", BR, z0 - BH, z0, 8, GOLDS, 291, rot=math.pi / 8)
    m.add("bulkhead", "body", "#8E959F", disc((0, 0, z0), (0, 0, -1), R, 6, r_in=BR * 0.9))
    zt = z0 + H
    # the opening: a dark tube, a silver rim, the spider and the secondary mirror
    m.add("rim", "body", "#D6DADF", disc((0, 0, zt), (0, 0, 1), R, 6, r_in=0.95))
    m.add("tube", "body", "#2A2D33", frustum((0, 0, zt), (0, 0, zt - 0.6), 0.95, 0.95, 18, caps=False))
    m.add("mirror", "mirror", "#1A2230", disc((0, 0, zt - 0.6), (0, 0, 1), 0.95, 18))
    m.add("spider", "body", "#B9BEC6", merge([rod((0, 0, zt - 0.15), (0.95 * math.cos(a), 0.95 * math.sin(a), zt - 0.15), 0.012, 4) for a in (0.3, 0.3 + math.pi / 2, 0.3 + math.pi, 0.3 + 3 * math.pi / 2)]))
    m.add("secondary", "body", "#5A5F68", frustum((0, 0, zt - 0.08), (0, 0, zt - 0.24), 0.13, 0.13, 10))
    # units round the body, a thruster cluster, antennas and trackers at the far end
    zb = z0 - BH
    m.add("units", "body", "#E3C062", merge([box((1.02 * math.cos(a), 1.02 * math.sin(a), z0 - 0.5), (0.22, 0.22, 0.3), faces="xXyYzZ") for a in (0.8, 2.4, 4.0, 5.4)]))
    m.add("end-plate", "body", "#8E959F", disc((0, 0, zb), (0, 0, -1), BR, 8))
    m.add("thrusters", "body", "#B9BEC6", merge([frustum((0.6 * math.cos(a), 0.6 * math.sin(a), zb), (0.6 * math.cos(a), 0.6 * math.sin(a), zb - 0.12), 0.03, 0.06, 10) for a in (0.0, 2.1, 4.2)]))
    m.add("x-band", "body", "#EDEDE9", merge([frustum((0.25, -0.3, zb), (0.25, -0.3, zb - 0.2), 0.05, 0.1, 12), rod((-0.3, 0.3, zb), (-0.3, 0.3, zb - 0.25), 0.02, 6)]))
    flib.tracker_clear(m, (-0.4, -0.35, zb - 0.03), (-0.3, -0.3, -1), up=(1, 0, 0), r=0.04)
    flib.tracker_clear(m, (0.35, 0.35, zb - 0.03), (0.3, 0.3, -1), up=(1, 0, 0), r=0.04)
    # two wings of two panels out along +-X from the body, cells on -Y
    PW, PH = 0.66, 1.3
    for s in (-1, 1):
        x0 = s * (BR + 0.12)
        m.add("yoke", "body", "#8E959F", merge([rod((s * BR * 0.92, 0, z0 - 0.8 + dz), (x0, 0, z0 - 0.8), 0.02, 6) for dz in (-0.3, 0.3)]))
        for k in range(2):
            cx = x0 + s * (PW / 2 + k * (PW + 0.03))
            m.add("panel-back", "body", "#3A3F48", box((cx, 0.014, z0 - 0.8), (PW, 0.024, PH), faces="xXYzZ"))
            el, st = flush_field((cx, 0, z0 - 0.8), (1, 0, 0), (0, 0, 1), PW, PH, 4, 5, margin=0.03, gap=0.012)
            m.add("cells", "solar-panel", "#6F8DB5", el)
            m.add("cell-frame", "body", "#D6DADF", st)
    return palette(m, {(None, "#1E2025"): "#2A2D33", (None, "#2E3238"): "#3A3F48", (None, "#9AA1AB"): "#B9BEC6", (None, "#1A2230"): "#1A2230"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
