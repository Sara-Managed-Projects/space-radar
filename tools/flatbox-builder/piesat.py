"""PIESAT (Hongtu-1), GalaxySpace's X-band interferometric radar satellites for PIESAT: the shared build for the master (1A, piesat-1a)
and the auxiliary craft (1B, piesat-1b): forge #174.

Metres, the app's axes for a satellite: the radar antenna under the Earth face (+Z), the long axis and the wings along X, cells +Y.

PUBLISHED (Gunter's Space Page, read 2026-12-21): X-band SAR, GalaxySpace builds them; a group is one master of about 320 kg and three
auxiliary satellites of about 270 kg flying a wheel round it; two deployable solar arrays and batteries.
READ OFF PICTURES, LOOKED AT ONLY (GalaxySpace's renditions as Gunter's Space Page prints them, 1A and 1B; not free, in no file): a
box in a pale, speckled silver blanket with a darker dull-silver end; a flat radar antenna under it, longer and wider than the box,
on a light frame; small domes and fittings along the box's foot; wings of light-blue panels with fine cell lines, three panels a
side on the master, two a side on the auxiliary craft; small antennas on the top.
OURS (not published): every size.
"""
import flib
from flib import *  # noqa: F401,F403

SPECKLE = ("#C9C6B8", "#BDB9AA", "#D3D0C4")
DARK = "#2A2D33"
CELL = "#5B7FB8"
SILVER = "#A9B0B8"


def craft(name, panels, bx):
    m = Model(name)
    BY, BZ = 0.85, 0.8
    flib.blanket_box(m, "body-blanket", (0, 0, 0), (bx, BY, BZ), SPECKLE, faces="xyYzZ", seed=31, panels=(2, 2))
    # the darker dull-silver end (+X), bevelled to the wing's drive
    m.add("end-panel", "body", SILVER, box((bx / 2 + 0.005, 0, 0), (0.01, BY, BZ), faces="X"))
    m.add("end-strut", "body", "#8E959E", merge([rod((bx / 2, sy * BY / 2, -BZ / 2), (bx / 2 + 0.12, 0, -0.1), 0.012, 4) for sy in (-1, 1)]))
    # the radar antenna: a pale panel of tiles on a light frame under the box, longer and wider than it
    L, W, a0 = bx + 0.9, BY + 0.35, BZ / 2 + 0.1
    # the frame's sides, its underside and its top cut into tiles and the light gaps between them, all one surface (flib.flush_cells): flush, so
    # no tile stands on the frame and nothing fights under the app's log depth buffer
    m.add("sar-frame", "body", "#D8DADB", box((0.1, 0, a0), (L, W, 0.05), faces="xXyY"))
    tiles, gaps, rim = flush_cells((0.1, 0, a0 + 0.025), (1, 0, 0), (0, 1, 0), L, W, (10, 2), 0.012, 0.026)
    m.add("sar-tiles", "body", "#B9BEC4", tiles)
    m.add("sar-frame", "body", "#D8DADB", merge([gaps, rim]))
    m.add("sar-underside", "body", "#7E858E", box((0.1, 0, a0), (L, W, 0.05), faces="z"))
    # the domes and fittings along the box's foot (both long sides)
    m.add("foot-domes", "body", "#3A3F48", merge([sphere((x, sy * (BY / 2 + 0.04), BZ / 2 - 0.02), 0.045, 6, 10) for x in (-0.35, -0.1, 0.15) for sy in (-1, 1)]))
    m.add("foot-boxes", "body", "#E4E6E3", merge([box((x, sy * (BY / 2 + 0.03), BZ / 2 + 0.02), (0.1, 0.06, 0.06)) for x in (-bx / 2 + 0.1, bx / 2 - 0.12) for sy in (-1, 1)]))
    # the top: small antennas, one GNSS patch, the star trackers
    m.add("antennas", "body", DARK, merge([frustum((x, y, -BZ / 2), (x, y, -BZ / 2 - 0.08), 0.018, 0.01, 8) for x, y in ((0.25, 0.25), (-0.3, -0.2), (0.4, -0.3), (-0.45, 0.3))]))
    m.add("gnss", "body", "#E4E6E3", box((0.0, 0.1, -BZ / 2 - 0.01), (0.1, 0.1, 0.02)))
    tracker(m, (bx / 2 - 0.15, -0.2, -BZ / 2 - 0.01), (0.3, -0.3, -1), up=(1, 0, 0), r=0.035)
    for s in (-1, 1):
        flib.array_wing(m, s, s * bx / 2, panels, 0.95, 0.9, (6, 8), yoke=0.12, gap=0.03, cell_col=CELL, frame_col="#C9CED4", back_col="#3A3F48",
                        line_col="#8FA6C9", sada_col=DARK, z=-0.05, thick=0.025, sada_r=0.06)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})
