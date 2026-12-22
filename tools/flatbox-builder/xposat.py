"""XPoSat (ISRO, 2024), India's X-ray polarimetry satellite: forge #174 (families).

PUBLISHED: ISRO's XPoSat page (read 2026-12-22): two instruments, POLIX (a collimator over four proportional counters, 3 deg
field) and XSPECT; launched on PSLV-C58. GCAT (J. McDowell): 469 kg on the IMS-2 bus, 2.7 m long, 1.0 m across, 4.0 m span.
LOOKED AT ONLY (ISRO's XPoSat gallery photograph of the satellite in the clean room; in no file): a squat box wrapped in gold
blanket with boxes of instruments on its top deck and a white sensor head on one face; two dark panels of cells stowed flat
against two opposite sides.
OURS: the box's proportions (scaled by eye from the photograph, not GCAT's 2.7 m length); each wing as one panel opened from
its stowed side to make GCAT's 4.0 m span; which units are POLIX and XSPECT; the instruments face the sky (-Z), the Earth deck
(+Z) carries the adapter.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "xposat"
BX, BY, BZ = 1.2, 1.2, 1.1     # -Z (sky) carries the instruments; +Z is the Earth deck with the adapter
GOLDS = ("#C9A24A", "#E3C062", "#AE8833", "#D6B255")  # wider than FOIL_GOLD so the sheets read at the sheet scale
WL, WW = 1.35, 1.05            # one wing: out along X, along Y (2 x 1.35 + 1.2 + yokes = 4.0 m span)


def build():
    m = Model("xposat")
    flib.blanket_box(m, "bus", (0, 0, 0), (BX, BY, BZ), GOLDS, faces="yYzZ", seed=81, cut=0.13, crinkle=0.032, panels=(3, 3))
    # the two stowing sides (+-X): dark, with the wing's yoke
    m.add("wing-sides", "body", "#3A3F48", merge([box((s * (BX / 2 - 0.01), 0, 0), (0.02, BY - 0.02, BZ - 0.02), faces="xX") for s in (-1, 1)]))
    for s in (-1, 1):
        x0 = s * (BX / 2 + 0.05)
        c = V(x0 + s * WL / 2, 0, -0.1)
        m.add("wing-back", "body", "#3A3F48", box(c + V(0, 0, 0.014), (WL, WW, 0.02), faces="xXyYZ"))
        el, st = flush_field(c, (0, 0, -1), (s, 0, 0), WW, WL, 9, 12, margin=0.02, gap=0.008)
        m.add("cells", "solar-panel", "#2C3A8C", el)
        m.add("cell-frame", "foil", "#C9A24A", st)
        m.add("yoke", "body", "#B9BEC6", rod((s * BX / 2, 0, -0.1), (x0, 0, -0.1), 0.03, 6))
    # sky deck (-Z): POLIX (a tall collimator box over its counters) and XSPECT, with smaller gold-wrapped units
    zt = -BZ / 2
    flib.blanket_box(m, "polix", (0.18, -0.15, zt - 0.3), (0.5, 0.5, 0.6), GOLDS, faces="xXyYz", seed=82, cut=0.12, crinkle=0.024, panels=(2, 3))
    m.add("polix-collimator", "body", "#2A2D33", box((0.18, -0.15, zt - 0.63), (0.4, 0.4, 0.01), faces="z"))
    flib.blanket_box(m, "xspect", (-0.3, 0.25, zt - 0.17), (0.4, 0.35, 0.34), GOLDS, faces="xXyYz", seed=83, cut=0.12, crinkle=0.02, panels=(2, 2))
    m.add("xspect-window", "body", "#2A2D33", box((-0.3, 0.25, zt - 0.37), (0.26, 0.22, 0.01), faces="z"))
    m.add("deck-units", "body", "#E8E6DE", merge([box((-0.4, -0.35, zt - 0.06), (0.16, 0.16, 0.12), faces="xXyYz"),
                                                  box((0.38, 0.38, zt - 0.05), (0.14, 0.14, 0.1), faces="xXyYz")]))
    # rails on the four vertical edges, a harness down +Y, two star trackers and a thruster on the Earth deck
    m.add("rails", "body", "#B9BEC6", merge([box((sx * (BX / 2 - 0.012), sy * (BY / 2 + 0.03), 0), (0.03, 0.03, BZ - 0.02), faces="xXyY")
                                             for sx in (-1, 1) for sy in (-1, 1)]))
    flib.harness(m, [(0.3, BY / 2 + 0.07, -BZ / 2 + 0.05), (0.3, BY / 2 + 0.07, 0.2), (-0.1, BY / 2 + 0.07, 0.35)], r=0.014, clips="#5A5F68")
    flib.tracker_clear(m, (-0.35, 0.35, BZ / 2 + 0.04), (-0.3, 0.3, 1), up=(1, 0, 0), r=0.04)
    flib.tracker_clear(m, (-0.35, -0.35, BZ / 2 + 0.04), (-0.3, -0.3, 1), up=(1, 0, 0), r=0.04, label="star-tracker-2")
    m.add("thruster", "body", "#2A2D33", frustum((0.35, -0.4, BZ / 2 + 0.03), (0.35, -0.4, BZ / 2 + 0.12), 0.03, 0.05, 10, caps=False))
    # a white sensor head on the +Y face, an antenna and the adapter on the Earth deck
    m.add("sensor-head", "body", "#F2F2EE", frustum((-0.2, BY / 2 + 0.01, -0.25), (-0.2, BY / 2 + 0.12, -0.25), 0.1, 0.12, 14))
    m.add("antenna", "body", "#E8E6DE", frustum((0.4, 0.4, BZ / 2 + 0.01), (0.4, 0.4, BZ / 2 + 0.14), 0.05, 0.05, 10))
    m.add("adapter", "body", "#B9BEC6", frustum((0, 0, BZ / 2 + 0.01), (0, 0, BZ / 2 + 0.13), 0.48, 0.5, 28, caps=False))
    return palette(m, {(None, "#1E2025"): "#2A2D33", (None, "#2E3238"): "#3A3F48", (None, "#9AA1AB"): "#B9BEC6", (None, "#1A2230"): "#1C2236"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
