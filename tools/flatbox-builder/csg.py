"""COSMO-SkyMed Second Generation (Thales Alenia Space Italia for ASI and the Italian defence ministry; CSG-1 2019, CSG-2 2022, CSG-3
2026): NORAD 44873, 51444, 67304.

Metres, the app's axes: the radar antenna's face toward the Earth (+Z), its length along X, the tall bus behind it toward -Z, the two
wings along X from the bus's flanks with their cells toward +Y.

PUBLISHED: McDowell's GCAT (CC BY 4.0): bus PRIMA, 2 205 kg at launch (1 800 kg dry), length 1.4 m, diameter 1.4 m, span 12.0 m,
shape 'Box + 3 Pan'. Wikipedia ('COSMO-SkyMed'): the second generation at 2 205 kg; the first generation's antenna 1.4 x 5.7 m.
READ OFF A PICTURE, LOOKED AT ONLY (the COSMO-SkyMed Second Generation picture on ESA's Earth Online mission page; all rights reserved,
nothing of it is in the file; redrawn 23 Dec 2026 to follow it instead of pictures on a site whose terms forbid reuse): a tall box in
copper foil with dark boxes and a mast on its face; under it the antenna as a long open tray with a copper rim and pale tiles in
bays; a round dish on an arm at the tray's end; a white triangular frame from the box to a wing of four blue panels in dark frames,
and the other wing behind the box.
OURS (not published): the box's 1.6 x 1.6 x 3.2 m (GCAT's 1.4 m is not followed: the picture shows a tall box), the tray's 5.7 x
1.4 m (the first generation's size), its ten bays and its depth, the panels' 1.05 x 2.0 m and the frame's 0.85 m (two wings and the
box make GCAT's 12 m; GCAT counts three panels, the picture shows four a wing), every box, mast and dish.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "csg"
B, H = 1.6, 3.2
AL, AW, AT = 5.7, 1.4, 0.16
ZB = H / 2
ZA = ZB + 0.06
COPPER = ("#B0673A", "#9C5831", "#C07646")
DARK = "#202328"
RIM = "#A9643A"
TILEC = "#E3E1DA"
CELL = "#2C4FA0"
LINE = "#8FA6D8"
BACKP = "#3E434C"
WHITE = "#E9EAEA"
GREY = "#8C939D"


def wing(m, s):
    zc = -0.6
    x0 = s * B / 2
    m.add("sada", "body", DARK, frustum((x0, 0, zc), (x0 + s * 0.15, 0, zc), 0.1, 0.08, 12))
    xe = x0 + s * 0.85
    m.add("yoke", "body", WHITE, merge([rod((x0 + s * 0.15, 0, zc), (xe, 0, zc + k * 0.95), 0.03, 5) for k in (-1, 1)] +
                                       [box((xe, 0, zc), (0.05, 0.05, 1.96))]))
    pl, pw, g = 1.05, 2.0, 0.03
    x = xe + s * 0.03
    for i in range(4):
        xc = x + s * pl / 2
        m.add("panel-edge", "body", DARK, box((xc, 0, zc), (pl, 0.03, pw), faces="xXzZ"))
        m.add("panel-back", "body", BACKP, grid((xc, -0.015, zc), (1, 0, 0), (0, 0, 1), pl, pw))
        border, cm, lines = inlay((xc, 0.015, zc), (0, 0, 1), (1, 0, 0), -pw / 2, pw / 2, -pl / 2, pl / 2,
                                  [cell_rects(-pw / 2 + 0.04, pw / 2 - 0.04, -pl / 2 + 0.04, pl / 2 - 0.04, 14, 7, 0.012),
                                   [(-pw / 2 + 0.035, pw / 2 - 0.035, -pl / 2 + 0.035, pl / 2 - 0.035)]])
        m.add("panel-frame", "body", DARK, border)
        m.add("solar-panel", "solar-panel", CELL, cm)
        m.add("panel-line", "body", LINE, lines)
        if i < 3:
            m.add("hinge", "body", DARK, merge([box((x + s * (pl + g / 2), 0, zc + k * 0.6), (g + 0.03, 0.045, 0.08)) for k in (-1, 1)]))
        x += s * (pl + g)


def build():
    m = Model(FILE_ID)
    blanket_box(m, "bus", (0, 0, 0), (B, B, H), COPPER, faces="xXyY", seed=9, crinkle=0.016, panels=(2, 4))
    m.add("deck", "body", DARK, box((0, 0, 0), (B, B, H), faces="zZ"))
    # on the -Y face: two dark equipment boxes, a mast with its antenna, sensors
    m.add("units", "body", DARK, merge([box((-0.35, -B / 2 - 0.09, -0.9), (0.3, 0.16, 0.36)), box((-0.35, -B / 2 - 0.07, 0.2), (0.26, 0.12, 0.3))]))
    m.add("mast", "body", GREY, rod((0.45, -B / 2 - 0.05, -H / 2 + 0.2), (0.45, -B / 2 - 0.05, -H / 2 - 0.5), 0.02, 6))
    m.add("mast-ant", "body", WHITE, frustum((0.45, -B / 2 - 0.05, -H / 2 - 0.5), (0.45, -B / 2 - 0.05, -H / 2 - 0.62), 0.06, 0.03, 10))
    m.add("radiator", "body", WHITE, merge([box((sx * 0.35, B / 2 + 0.035, z), (0.5, 0.02, 0.7)) for sx in (-1, 1) for z in (-0.8, 0.5)]))
    # the sky end: launch ring, star trackers, thrusters
    zt = -H / 2
    m.add("ring", "body", GREY, frustum((0, 0, zt), (0, 0, zt - 0.1), 0.55, 0.53, 32, caps=False))
    m.add("ring", "body", GREY, disc((0, 0, zt - 0.1), (0, 0, -1), 0.53, 32, r_in=0.48))
    tracker(m, (-0.5, 0.5, zt), (-0.3, 0.3, -1), up=(1, 0, 0), r=0.04)
    tracker(m, (0.5, 0.5, zt), (0.3, 0.3, -1), up=(1, 0, 0), r=0.04)
    m.add("thrusters", "body", GREY, merge([frustum((sx * 0.6, -0.6, zt), (sx * 0.6, -0.6, zt - 0.08), 0.022, 0.04, 10, caps=False) for sx in (-1, 1)]))
    # the antenna: an open tray, a copper rim round ten bays of pale tiles on its Earth face, dark back, the tray's walls
    c = V(0, 0, ZA + AT / 2)
    m.add("tray-wall", "body", RIM, box(c, (AL, AW, AT), faces="xXyY"))
    m.add("tray-back", "body", DARK, box(c, (AL, AW, AT), faces="z"))
    bays = [(-AL / 2 + 0.08 + k * (AL - 0.16) / 5 + 0.03, -AL / 2 + 0.08 + (k + 1) * (AL - 0.16) / 5 - 0.03, y0, y1)
            for k in range(5) for (y0, y1) in ((-AW / 2 + 0.08, -0.03), (0.03, AW / 2 - 0.08))]
    rim, tiles = inlay(V(0, 0, ZA + AT), (1, 0, 0), (0, 1, 0), -AL / 2, AL / 2, -AW / 2, AW / 2, [bays])
    m.add("tray-rim", "body", RIM, rim)
    m.add("antenna-tiles", "body", TILEC, tiles)
    m.add("tray-feet", "body", DARK, merge([box((x, y * (AW / 2 + 0.03), ZA + AT / 2), (0.1, 0.06, 0.1)) for x in (-2.4, -0.8, 0.8, 2.4) for y in (-1, 1)]))
    m.add("mounts", "body", DARK, merge([box((x, y, ZB + 0.03), (0.14, 0.14, 0.06)) for x in (-0.55, 0.55) for y in (-0.5, 0.5)]))
    # the downlink dish on its arm at the tray's -X end
    gimbal_dish(m, "x-band", (-AL / 2 + 0.3, -AW / 2 - 0.05, ZA + 0.02), (0, -0.6, 1), 0.22, 0.06, arm=0.3, dish_col=WHITE, back_col=GREY, arm_col=DARK)
    for s in (-1, 1):
        wing(m, s)
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#1A2230"): DARK,
                       (None, TAPE): GREY, (None, "#8F97A3"): GREY, (None, "#B9BEC6"): GREY, (None, "#3A3F48"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
