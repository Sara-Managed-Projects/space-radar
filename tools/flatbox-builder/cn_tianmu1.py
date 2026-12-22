"""Tianmu-1 FORM: an honest form-factor model of a ~50 kg GNSS occultation and reflectometry smallsat with two deployed wings, for
the Tianmu-1 weather constellation (Xiyong Microelectronics Park, CASIC; built by Shenzhen MagicCube / Mofang), 2023-2024. It is
NOT drawn from any picture of a Tianmu-1 craft: none of the craft itself has been published that we could find.

Metres, the app's axes: +Z the Earth face, the two wings along X, the cells to +Y, the occultation antenna arrays fore and aft on
+/-Y.

PUBLISHED: Gunter's Space Page (tianmu-1.htm): a commercial meteorological constellation using GNSS radio occultation; contractor
Shenzhen Mofang (MagicCubeSat); deployable solar arrays and batteries. Shenzhen Daily / sznews.com (21 Jul 2023, 7 Jan 2024): built
by Shenzhen MagicCube; BeiDou/GNSS remote-sensing craft for the ionosphere, the sea-surface wind field and the thermosphere; on orbit
each "completed solar wing deployment and Earth-pointing attitude". A CJSS paper (2025): multi-GNSS (BeiDou, GPS, Galileo, GLONASS)
occultation. GCAT (McDowell, CC BY 4.0): maker TIANMU, bus Tianmu, 50 kg, "Box" (1.5 x 1.0 m, 1.5 m span).
READ OFF PICTURES: none of the craft.
OURS (not published): everything drawn. A 0.45 x 0.40 x 0.50 m box in silver and gold blanket; two wings of two 0.40 x 0.50 m
panels; patch arrays fore and aft for occultation (the role implies them), a nadir array for reflectometry (sea-surface wind), a
zenith positioning antenna, a star tracker, an S-band patch, a separation ring.
"""
import flib
from flib import *  # noqa: F401,F403
from lib import cell_panel

FILE_ID = "tianmu-1-form"
BX, BY, BZ = 0.45, 0.40, 0.50
DARK = "#1E2126"
GREY = "#8F97A3"
WHITE = "#E6E8E6"
CELL = "#22335F"
SUB = "#2A2D33"
RADOME = "#D9DBD6"


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_SILVER, faces="yY", seed=3, cut=0.08, crinkle=0.008, panels=(1, 1))
    blanket_box(m, "blanket-gold", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xXz", seed=5, cut=0.08, crinkle=0.008, panels=(1, 1))
    # +/-Y: the occultation patch arrays (fore and aft), 2 x 4 patches on a white radome plate, tilted a little toward the limb
    for sy in (-1, 1):
        R = rot((1, 0, 0), sy * 12)
        c = V(0, sy * (BY / 2 + 0.03), 0.06)
        m.add("ro-plate", "body", RADOME, box(c, (0.34, 0.03, 0.2), R))
        m.add("ro-patch", "body", "#B08A3E", merge([box(c + R @ V(-0.12 + 0.08 * i, sy * 0.017, -0.05 + 0.1 * j), (0.05, 0.004, 0.05), R) for i in range(4) for j in range(2)]))
        m.add("ro-bracket", "body", GREY, merge([box(V(sx * 0.15, sy * (BY / 2 + 0.01), 0.06), (0.03, 0.03, 0.12)) for sx in (-1, 1)]))
    # +Z (Earth): white deck, the nadir reflectometry array, an S-band patch, a camera-sized sensor
    m.add("deck", "body", WHITE, box((0, 0, BZ / 2 + 0.006), (BX - 0.03, BY - 0.03, 0.01)))
    m.add("gnssr-array", "body", RADOME, box((-0.06, 0, BZ / 2 + 0.025), (0.24, 0.24, 0.03)))
    m.add("gnssr-patch", "body", "#B08A3E", merge([box((-0.06 - 0.075 + 0.075 * i, -0.075 + 0.075 * j, BZ / 2 + 0.042), (0.05, 0.05, 0.004)) for i in range(3) for j in range(3)]))
    m.add("sband", "body", GREY, box((0.15, 0.1, BZ / 2 + 0.018), (0.08, 0.08, 0.02)))
    # -Z (zenith): the positioning antenna (a choke-ring-like disc), star tracker, separation ring
    m.add("pod-base", "body", GREY, frustum((0.08, 0.0, -BZ / 2 - 0.005), (0.08, 0.0, -BZ / 2 - 0.03), 0.07, 0.07, 16))
    m.add("pod-dome", "body", RADOME, sphere((0.08, 0.0, -BZ / 2 - 0.03), 0.055, 4, 16, top=90, axis=(0, 0, -1)))
    tracker(m, V(-0.13, -0.1, -BZ / 2), (-0.3, -0.3, -1), up=(1, 0, 0), r=0.025)
    m.add("sep-ring", "body", GREY, frustum((-0.08, 0.08, -BZ / 2 - 0.005), (-0.08, 0.08, -BZ / 2 - 0.035), 0.06, 0.06, 14, caps=False))
    # THE WINGS: two panels each side on a short yoke, cells to +Y
    pw, ph = 0.40, 0.50
    for s in (-1, 1):
        x0 = s * (BX / 2 + 0.01)
        xe = x0 + s * 0.08
        m.add("yoke", "body", DARK, merge([rod((x0, 0, dz), (xe, 0, dz * 2.2), 0.01, 5) for dz in (-0.08, 0.08)] + [rod((xe, 0, -0.2), (xe, 0, 0.2), 0.009, 5)]))
        for k in range(2):
            xc = xe + s * (pw / 2 + 0.01 + k * (pw + 0.02))
            for role, col, mesh in cell_panel((xc, 0, 0), (1, 0, 0), (0, 0, -1), pw, ph, (4, 6), 0.008, SUB, cell_col=CELL, thick=0.016, back_col=SUB, border=0.02):
                m.add("solar-panel" if role == "solar-panel" else "panel-frame", role, col, mesh)
        m.add("hinge", "body", GREY, merge([box((xe + s * (pw + 0.02), 0, dz), (0.03, 0.025, 0.04)) for dz in (-0.17, 0.17)]))
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#1A2230"): CELL})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
