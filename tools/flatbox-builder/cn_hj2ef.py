"""An illustrative form: an HJ-2E / HJ-2F (Huanjing-2, the S-band radar pair, also S-SAR01 / 02), launched in 2022 and 2023. NOT a
picture of either: no picture of them from a source this project may use has been found.

Metres, the app's axes: the Earth face on +Z, the wings along X, the cells to +Y.

PUBLISHED: CAST (cast.cn english channel 2026): HJ-2E is the successor of HJ-1-C, a 5 m S-band radar satellite in a ~500 km
Sun-synchronous orbit. China Daily (10 Aug 2023): HJ-2F, by CAST, a 5 m synthetic aperture radar, works with HJ-2E. Ni et al.,
Spacecraft Engineering 2025, 34(3): 72-81: the S-band SAR payload is 252 kg, a deployable dual-focus reflector 9.40 x 3.75 m with 16
dual-polarised feeds in a line at its focus. GCAT (McDowell, CC BY 4.0): DFHZ, CAST-2000, 'Box + 2 Pan'.
DRAWN: the predecessor's look as CAST's own diagram of HJ-1-C in orbit shows it (on the same cast.cn page, looked at only: a gold
box, a long curved mesh reflector with a truss behind it held off the body, two long wings), at the published reflector size.
OURS: the body's 1.2 x 1.1 x 1.1 m, the panels (five 0.75 m squares a side), the reflector's sag, the truss's bays, the boom's path,
the feed box, the whip.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK
import cn_eoparts as e
import cn_geokit as k
import cn_clear  # noqa: E402

FILE_ID = "hj-2-sar-form"
BX, BY, BZ = 1.2, 1.1, 1.1


def build():
    m = Model(FILE_ID)
    e.body(m, BX, BY, BZ, faces="xXyYz", seed=231, top=FOIL_GOLD)
    top = BZ / 2
    # the feed: a silver box on a short arm off the +Y side of the Earth face, looking up the reflector
    fa = V(0.1, BY / 2, top - 0.1)
    fb = fa + V(0.0, 0.5, 0.35)
    m.add("feed-arm", "body", "#C9A24A", rod(fa, fb, 0.03, 6))
    m.add("feed-core", "body", DARK, box(fb + V(0, 0.05, 0.05), (0.66, 0.18, 0.2)))
    blanket_box(m, "feed-film", fb + V(0, 0.05, 0.05), (0.68, 0.2, 0.22), FOIL_SILVER, faces="xXyYzZ", seed=233, cut=0.2, crinkle=0.008, panels=(2, 1))
    # the reflector, 9.4 m along X, 3.75 m across, above the body toward +Y and Earth, its face back toward the feed
    rc = V(0.0, 2.6, top + 2.9)
    w = flib.unit(V(0, -0.62, -0.78))
    back = e.mesh_strip(m, "reflector", rc, (1, 0, 0), w, 9.4, 3.75, 0.55, n=(16, 4), depth=0.32)
    # the boom: from the Earth face up to an elbow, then to the truss's middle
    b0 = V(-0.25, 0.3, top + 0.01)
    el = V(-0.1, 0.9, top + 1.4)
    m.add("boom", "body", "#C9A24A", merge([rod(b0, el, 0.04, 6), rod(el, back, 0.04, 6)]))
    m.add("elbow", "body", GREY, box(el, (0.12, 0.12, 0.12)))
    whip(m, V(-0.45, -0.4, top), (-0.1, -0.2, 1), 1.2, r=0.01)
    tracker(m, V(0.45, -0.4, top), (0.3, -0.3, 1), r=0.04)
    k.small_dish(m, "x-dish", V(0.4, 0.3, top + 0.02), (0, 0.3, 1), 0.1, post=0.18)
    sensor(m, V(BX / 2 + 0.01, -0.3, 0.3), (1, 0, 0.2), r=0.035)
    ring(m, -BZ / 2 - 0.02, 0.42, 0.08)
    thrusters(m, [V(sx * 0.5, sy * 0.45, -BZ / 2 - 0.02) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.014)
    for s in (-1, 1):
        wing(m, s, s * BX / 2, 5, 0.75, 0.75, (5, 5), z=-0.1, yoke=0.25, sada_r=0.06)
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#C9C6BC"): WHITE, (None, "#C5CCD6"): "#B9BEC6", (None, "#D2D5D8"): "#E2E5E8"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
