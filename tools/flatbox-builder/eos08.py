"""EOS-08 (ISRO, 2024), the microsatellite flown on SSLV-D3: forge #174 (families).

PUBLISHED: ISRO's EOS-08 mission page (read 2026-12-22): built on the Microsat/IMS-1 bus, about 175.5 kg, about 420 W; three payloads,
the Electro-Optical Infrared camera (EOIR, mid- and long-wave infrared), GNSS reflectometry (GNSS-R) and a SiC UV dosimeter; a
475 km orbit at 37.4 deg. GCAT (J. McDowell, CC BY 4.0): 176 kg, 0.6 m long, 0.6 m across, 3.0 m span.
LOOKED AT ONLY (the mission page's drawing of the satellite, stowed and deployed, and its two clean-room photographs; in no file):
a small box in copper blanket; on its top deck the EOIR camera, a round barrel with a black sunshade looking out of one face, and
beside it a square antenna in a yellow blanket facing the same way; two wings out along the roll axis, each of three panels, lying
flat with their cells to the pitch side; small units, brackets and harness on the sides.
OURS: every size within GCAT's box and span (scaled by eye from the drawing); the panel count per wing read off the drawing; the
camera's face is the Earth face (+Z), the cells look along +Y (pitch).
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "eos08"
COPPER = ("#B5652E", "#C9773A", "#A85A28")
YELLOW = ("#D9B13A", "#E5C24E", "#C9A02E")
BX, BY, BZ = 0.6, 0.42, 0.6          # the bus; the payload deck sits above it on +Y
Y0 = -0.08                           # the bus's centre along Y
PW, PL = 0.38, 0.5                    # one wing panel: along X, along Z


def build():
    m = Model("eos08")
    m.add("core", "body", "#2A2D33", box((0, Y0, 0), (BX, BY, BZ), faces=""))
    flib.blanket_box(m, "bus-blanket", (0, Y0, 0), (BX, BY, BZ), COPPER, faces="xXyzZ", seed=91, cut=0.1, crinkle=0.022, panels=(2, 2))
    # the payload deck and its corner posts
    yd = Y0 + BY / 2 + 0.03
    m.add("deck", "body", "#4A4F8A", box((0, yd, 0), (BX + 0.04, 0.02, BZ + 0.04), faces="xXyYzZ"))
    m.add("posts", "body", "#8E959F", merge([box((sx * (BX / 2 + 0.005), Y0 - 0.02, sz * (BZ / 2 + 0.005)), (0.025, BY + 0.06, 0.025), faces="xXzZ")
                                            for sx in (-1, 1) for sz in (-1, 1)]))
    # the EOIR camera: a barrel along +Z on the deck, with a black sunshade and the aperture
    cy, cx, r = yd + 0.01 + 0.15, -0.1, 0.14
    seg = 18
    m.add("camera-blanket", "foil", COPPER[1], frustum((cx, cy, -0.22), (cx, cy, 0.18), r, r, seg, caps=False))
    m.add("camera-back", "body", "#2A2D33", disc((cx, cy, -0.22), (0, 0, -1), r, seg))
    m.add("camera-ring", "body", "#B9BEC6", frustum((cx, cy, 0.18), (cx, cy, 0.22), r + 0.015, r + 0.015, seg, caps=False))
    m.add("sunshade", "body", "#14171C", frustum((cx, cy, 0.22), (cx, cy, 0.36), r + 0.01, r + 0.05, seg, caps=False))
    m.add("sunshade-lip", "body", "#14171C", disc((cx, cy, 0.22), (0, 0, 1), r + 0.015, seg, r_in=r - 0.02))
    m.add("aperture", "mirror", "#1C2236", disc((cx, cy, 0.2), (0, 0, 1), r - 0.02, seg))
    m.add("secondary-spider", "body", "#5A5F68", merge([rod((cx, cy, 0.205), (cx + (r - 0.025) * math.cos(a), cy + (r - 0.025) * math.sin(a), 0.205), 0.006, 4) for a in (0.3, 2.4, 4.5)]))
    m.add("secondary", "body", "#5A5F68", frustum((cx, cy, 0.2), (cx, cy, 0.23), 0.035, 0.03, 10))
    m.add("camera-saddle", "body", "#4A4F8A", merge([box((cx, yd + 0.04, z), (0.2, 0.06, 0.04), faces="xXzZY") for z in (-0.15, 0.1)]))
    # the GNSS-R antenna: a square panel in yellow blanket on the deck's +X side, facing +Z
    gx, gy = 0.17, yd + 0.01 + 0.17
    flib.blanket_box(m, "gnssr", (gx, gy, 0.1), (0.26, 0.32, 0.07), (YELLOW[1],), faces="xXyYzZ", seed=93, cut=0.08, crinkle=0.016, panels=(1, 1))
    m.add("gnssr-strut", "body", "#8E959F", merge([rod((gx + s * 0.08, yd + 0.01, 0.06), (gx + s * 0.08, gy - 0.16, 0.08), 0.01, 5) for s in (-1, 1)]))
    # the wings: three panels each, out along +-X, flat in the X-Z plane, cells on +Y
    yw = Y0 + 0.02
    for s in (-1, 1):
        m.add("wing-yoke", "body", "#8E959F", merge([rod((s * (BX / 2 + 0.012), yw, z), (s * (BX / 2 + 0.06), yw, z), 0.01, 5) for z in (-0.15, 0.15)]))
        for k in range(3):
            x = s * (BX / 2 + 0.06 + PW / 2 + k * (PW + 0.01))
            m.add("wing-back", "body", "#3A3F48", box((x, yw - 0.008, 0), (PW, 0.016, PL), faces="xXyzZ"))
            el, st = flush_field((x, yw, 0), (0, 0, 1), (1, 0, 0), PL, PW, 4, 6, margin=0.015, gap=0.008)
            m.add("cells", "solar-panel", "#1C2236", el)
            m.add("cell-frame", "body", "#B9BEC6", st)
    # side units, a bracket arm, harness, a star tracker, an S-band patch and the adapter under the bus
    m.add("units", "body", "#E8E6DE", merge([box((-0.1, Y0 - 0.05, BZ / 2 + 0.04), (0.12, 0.14, 0.06), faces="xXyYZ"),
                                            box((0.15, Y0 + 0.05, -BZ / 2 - 0.035), (0.14, 0.1, 0.05), faces="xXyYz")]))
    m.add("bracket-arm", "body", "#5A5F68", box((-BX / 2 - 0.09, Y0 + 0.08, 0.12), (0.16, 0.05, 0.05), faces="xyYzZ"))
    m.add("sensor", "body", "#E8E6DE", frustum((0.2, Y0 - 0.12, BZ / 2 + 0.012), (0.2, Y0 - 0.12, BZ / 2 + 0.07), 0.035, 0.04, 10))
    flib.tracker_clear(m, (-0.2, Y0 - 0.1, -BZ / 2 - 0.04), (-0.3, -0.3, -1), up=(0, 1, 0), r=0.03)
    flib.harness(m, [(-0.2, Y0 - 0.02, -BZ / 2 - 0.03), (-0.2, Y0 + 0.12, -BZ / 2 - 0.03), (0.05, Y0 + 0.12, -BZ / 2 - 0.03)], r=0.01, clips="#5A5F68")
    m.add("s-band", "body", "#E8E6DE", box((0.15, Y0 - BY / 2 - 0.035, 0.15), (0.1, 0.02, 0.1), faces="xXyzZ"))
    m.add("adapter", "body", "#5A5F68", frustum((0, Y0 - BY / 2 - 0.02, 0), (0, Y0 - BY / 2 - 0.09, 0), 0.2, 0.2, 18, caps=False))
    return palette(m, {(None, "#1E2025"): "#2A2D33", (None, "#2E3238"): "#3A3F48", (None, "#9AA1AB"): "#8E959F", (None, "#1A2230"): "#1C2236"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
