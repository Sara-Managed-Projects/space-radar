"""Luojia-1 01 (2018), Wuhan University's night-light satellite: built from the drawings in its makers' paper (Sensors 19(4):827,
CC BY 4.0, figures 1 and 2: the coordinate system view and the exploded view).

Metres, the app's axes: the Earth face on +Z (the camera's axis, the paper's +Z), the wings along X (the paper's +/-Y), the paper's X
(separation device to camera end) along app +Y to -Y.

PUBLISHED (the paper): about 22 kg, a frame of light aluminium alloy; 600 x 920 x 450 mm in orbit; the camera on the -X panel by a
holder, its axis along +Z; the separation device on the +X panel; two solar panels on +/-Y, stowed on the frame for launch and
deployed by 90 degrees in orbit; a third solar panel on -Z. Figure 2 names: two star trackers, a digital sun sensor and two 01 sun
sensors, two GPS antennas, a magnetometer, three reaction wheels, a magnetic rod, the TT&C antenna, the data-transmission antenna.
READ OFF THE DRAWINGS (looked at only): the open grey frame and its side plates; the wings' orange backs; the dark cell panel on -Z;
the trackers' silver baffles and the two round orange GPS antennas on the -X end; the camera's orange hood; the data-transmission
antenna an orange disc; the separation device a pierced box on a square flange; the TT&C whips.
OURS: the trackers' size (scaled to the drawing), the frame's 0.32 m width (so that the deployed wings make the paper's 920 mm), the wings hinged at the -Z edges so that they lie
in the -Z panel's plane, every small size."""
import math
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import whip, sensor, panel, WHITE, GREY, DARK
import cn_clear

FILE_ID = "luojia-1"
BX, BY, BZ = 0.32, 0.60, 0.45
ORANGE = "#D9862B"
ALU = "#B9BEC6"


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.04, BY - 0.04, BZ - 0.04)))
    # the frame: corner posts and edge bars, and the grey side plates with their lightening holes read as darker insets
    r = []
    for a in (-1, 1):
        for b in (-1, 1):
            r.append(box(V(a * BX / 2, b * BY / 2, 0), (0.024, 0.024, BZ)))
            r.append(box(V(a * BX / 2, 0, b * BZ / 2), (0.024, BY - 0.03, 0.024)))
            r.append(box(V(0, a * BY / 2, b * BZ / 2), (BX - 0.03, 0.024, 0.024)))
        r.append(box(V(a * BX / 2, 0, 0), (0.02, 0.02, BZ - 0.03)))
    m.add("frame", "body", ALU, merge(r))
    for a in (-1, 1):
        m.add("side-plate", "body", "#A4AAB3", box(V(a * (BX / 2 - 0.004), 0, 0), (0.006, BY - 0.05, BZ - 0.05)))
        for k, y in enumerate((-0.15, 0.13)):
            m.add("unit", "body", ("#6C8FB0" if k == 0 else "#D7DBDF"), box(V(a * (BX / 2 + 0.03), y, -0.03 + 0.06 * k), (0.05, 0.16, 0.14)))
    m.add("plate-z", "body", "#A4AAB3", box(V(0, 0, BZ / 2 - 0.004), (BX - 0.03, BY - 0.03, 0.006)))
    # -Z: the third solar panel, cells to -Z
    panel(m, V(0, 0, -BZ / 2 - 0.02), (0, 1, 0), (1, 0, 0), BY - 0.02, BX - 0.02, (6, 3), label="z-panel")
    # the wings: hinged at the -Z edges of the +/-Y sides (app +/-X), deployed 90 degrees into the -Z panel's plane, orange backs to +Z
    for s in (-1, 1):
        c = V(s * (BX / 2 + 0.165), 0, -BZ / 2 - 0.02)
        panel(m, c, (0, 1, 0), (1, 0, 0), 0.56, 0.29, (6, 3), back_col=ORANGE, label="wing")
        m.add("hinge", "body", GREY, merge([frustum(V(s * (BX / 2 + 0.012), y, -BZ / 2 - 0.02), V(s * (BX / 2 + 0.03), y, -BZ / 2 - 0.02), 0.012, 0.012, 8) for y in (-0.2, 0.2)]))
    # the camera end (app -Y): the end plate, the camera's orange hood looking +Z, trackers, sun sensors, GPS antennas
    ye = -BY / 2
    m.add("end-plate", "body", "#A4AAB3", box(V(0, ye + 0.004, 0), (BX - 0.03, 0.006, BZ - 0.03)))
    cam = V(0.0, ye + 0.16, BZ / 2 + 0.006)
    m.add("cam-holder", "body", ALU, frustum(cam, cam + V(0, 0, 0.03), 0.085, 0.085, 18))
    m.add("cam-hood", "body", ORANGE, frustum(cam + V(0, 0, 0.03), cam + V(0, 0, 0.13), 0.07, 0.09, 18))
    m.add("cam-lens", "mirror", "#1A2230", disc(cam + V(0, 0, 0.134), (0, 0, 1), 0.075, 18))
    # the two star trackers at the drawing's size: a 5 cm head and a short silver baffle (flib.tracker's 30 cm baffle is a big craft's)
    for x, d in ((-0.09, (-0.3, -1, 0.5)), (0.09, (0.3, -1, 0.4))):
        n = flib.unit(V(d))
        b = V(x, ye - 0.006, BZ / 2 - 0.08)
        m.add("tracker", "body", "#1E2025", frustum(b, b + n * 0.04, 0.022, 0.022, 10))
        m.add("tracker-baffle", "body", "#C5CCD6", frustum(b + n * 0.04, b + n * 0.09, 0.022, 0.032, 12, caps=False))
        m.add("tracker-lens", "mirror", "#1A2230", disc(b + n * 0.047, n, 0.02, 10))
    for x in (-0.08, 0.08):
        p = V(x, ye - 0.006, -0.08)
        m.add("gps-ant", "body", ORANGE, frustum(p, p + V(0, -0.05, 0), 0.06, 0.06, 18))
        m.add("gps-ant-face", "body", "#E3A24F", disc(p + V(0, -0.054, 0), (0, -1, 0), 0.05, 18))
    sensor(m, V(0.0, ye - 0.01, BZ / 2 - 0.03), (0, -0.5, 1), r=0.022, h=0.03)
    m.add("magnetometer", "body", GREY, rod(V(-BX / 2 + 0.04, ye - 0.006, 0.08), V(-BX / 2 + 0.04, ye - 0.12, 0.08), 0.01, 6))
    # the separation end (app +Y): the pierced box on its flange
    ys = BY / 2
    m.add("sep-box", "body", "#D7DBDF", box(V(0, ys + 0.045, 0), (0.24, 0.08, 0.24)))
    m.add("sep-hole", "body", "#6C737E", merge([box(V(x, ys + 0.045, 0.126), (0.03, 0.05, 0.002)) for x in (-0.07, 0.0, 0.07)]))
    m.add("sep-flange", "body", ALU, box(V(0, ys + 0.093, 0), (0.30, 0.016, 0.30)))
    # the Earth face: the data-transmission disc, TT&C whips, the magnetic rod
    dt = V(0.07, ys - 0.12, BZ / 2 + 0.006)
    m.add("dt-ant", "body", ORANGE, frustum(dt, dt + V(0, 0, 0.03), 0.06, 0.06, 18))
    m.add("dt-ant-face", "body", "#E3A24F", disc(dt + V(0, 0, 0.034), (0, 0, 1), 0.05, 18))
    for a in (-1, 1):
        whip(m, V(a * (BX / 2 - 0.02), ys - 0.02, BZ / 2), (a * 0.5, 0.3, 0.8), 0.3, r=0.003)
    m.add("mag-rod", "body", "#D9A93A", rod(V(-0.08, ys - 0.06, BZ / 2 + 0.03), V(0.0, ys - 0.06 - 0.0, BZ / 2 + 0.03), 0.01, 6))
    cn_clear.hidden(m)
    return palette(m, {(None, "#9AA1AB"): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
