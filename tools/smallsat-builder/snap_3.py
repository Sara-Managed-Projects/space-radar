"""SNaP-3 (smallsat batch 6, 22 Dec 2026): the US Army Space and Missile Defense Command's SMDC Nanosatellite Program 3U CubeSats ALICE, EDDIE
and JIMI, launched 8 Oct 2015 on an Atlas V (NROL-55) from Vandenberg (GCAT 2015-058, JIMI is 2015-058M, NORAD 40975). On the part library of
tools/stage-builder/lib.py, with the face helpers of tools/smallsat-builder/canx_2.py and the rails of tools/cubesat-builder/cube.py.

ILLUSTRATIVE: an SMDC SNaP-3 3U CubeSat drawn from its published description. No picture of the craft could be looked at: the only operator
photograph found (army.mil, 'Nanosatellites delivered for launch', 2015-04-09) would not load for this client, and sites
that are not open are not used (scripts/model_licence.py). So the layout below follows the words, not a picture.
WHAT THE SOURCES SAY, AND WE DRAW:
  1. a 3U body (SMDC's earlier SNaP and SMDC-ONE craft had fixed body panels; SNaP-3 is 'the first ... with deployable solar arrays');
  2. FOUR deployable solar arrays on the zenith side, so that all four can face the Sun at once (army.mil); GCAT counts eight panels ('Box+ 8
     pan') and a 0.5 m span: we draw four two-panel arrays opened flat from the zenith end, a cross 0.5 m across;
  3. on the nadir side four pop-up UHF antennas, a phased array (nanosats.eu, citing the operator);
  4. propulsion, 'first cubesat launch with propulsion capability', for keeping the constellation's spacing (army.mil): a small nozzle.
Sources (facts only): army.mil article 146169, 'Nanosatellites delivered for launch' (2015-04-09, read 2026-12-22: three craft, propulsion,
four deployable arrays all facing the Sun, five times SMDC-ONE's data rate); nanosats.eu 'SNaP-3' (read 2026-12-22: 3U, zenith arrays, nadir
pop-up UHF antennas, ~5 kg); GCAT (planet4589.org, read 2026-12-22): 5.3 kg, 'Cubesat 3U', 'Box+ 8 pan', span 0.5 m '?', maker DUCOMM.
Size: 3U, 100 x 100 x 340.5 mm (CubeSat Design Specification rev. 14.1).
WHAT IS OURS: everything about the look -- the panels' size (0.1 m square, two a side, to give GCAT's 0.5 m), the cells (2 x 2 a panel), the
antennas' shape (four 80 x 45 mm plates hinged up 45 degrees from the nadir edges), the body's dark faces with small fittings, the nozzle, the
GPS patch on the zenith end, all colours.
Metres, the app's axes: nadir (antennas) +Z, the arrays' cross at -Z with cells facing -Z (a four-wing cross, as tools/smallsat-builder/neonsat.py
explains, cannot face +Y).
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
import canx_2 as cx  # noqa: E402
import cube  # noqa: E402

FILE = "snap-3"

FACE = "#3E434C"        # the body's dark faces
RAIL = cube.RAIL
PLATE = cube.PLATE
CELL = "#1F3366"
SUBST = "#4A4F58"
HINGE = "#8F97A3"
ANT = "#D8D2C0"         # pop-up antenna plates (a pale radome colour, ours)
GOLD = "#C9A24A"
DARK = "#24272E"


def build():
    X, Y, Z = cube.DIMS["3u"]
    m = Model("snap-3")
    cube.frame(m, X, Y, Z)
    for n in ((1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0)):
        off = cx.side_face(m, X, Y, Z, n, [(1, "plain", FACE)], name="face")
    # small fittings on the faces: a sun sensor on +X, a GPS patch on -Y near the zenith end, a harness port on +Y
    m.add("sun-sensor", "body", DARK, lib.box((off + 0.003, 0.0, 0.1), (0.008, 0.014, 0.014)))
    cx.patch(m, (0, -off, -0.11), (0, -1, 0), 0.04, GOLD, DARK, name="gps-patch")
    m.add("port", "body", HINGE, lib.box((0.0, off + 0.003, 0.05), (0.02, 0.008, 0.012)))
    zt = Z / 2 + 0.0005
    # nadir: four pop-up UHF plates, hinged at the end's edges, tilted 45 degrees outward
    for k in range(4):
        a = math.radians(90 * k)
        d = V(math.cos(a), math.sin(a), 0)
        t = V(-math.sin(a), math.cos(a), 0)
        hinge = d * (X / 2 - 0.012) + V(0, 0, zt)
        up = lib.unit(d * 0.7 + V(0, 0, 1))
        c = hinge + up * 0.026
        m.add("uhf-plate", "body", ANT, lib.box(c, (0.08, 0.003, 0.045), np.column_stack([t, np.cross(up, t), up])))
        m.add("uhf-hinge", "body", HINGE, lib.rod(hinge - t * 0.03 + V(0, 0, 0.002), hinge + t * 0.03 + V(0, 0, 0.002), 0.003, 6))
    m.add("rf-box", "body", DARK, lib.box((0, 0, zt + 0.004), (0.03, 0.03, 0.01)))
    # zenith: the thruster nozzle
    m.add("thruster", "body", HINGE, lib.frustum((0.0, 0.0, -zt + 0.001), (0.0, 0.0, -zt - 0.012), 0.006, 0.011, 12, caps=False))
    m.add("thruster-throat", "body", DARK, lib.disc((0.0, 0.0, -zt - 0.004), (0, 0, -1), 0.0055, 12))
    # the four two-panel arrays opened flat round the zenith end, cells facing -Z
    zp = -Z / 2 - 0.010
    P, G = 0.1, 0.006
    for k in range(4):
        a = math.radians(90 * k)
        d = V(math.cos(a), math.sin(a), 0)
        t = V(-math.sin(a), math.cos(a), 0)
        if np.dot(np.cross(d, t), V(0, 0, -1)) < 0:
            t = -t
        m.add("array-hinge", "body", HINGE, lib.box(d * (X / 2 + 0.003) + V(0, 0, zp), tuple(abs(d) * 0.008 + abs(t) * 0.07 + V(0, 0, 0.012))))
        for j in range(2):
            c = d * (X / 2 + G + P / 2 + j * (P + G)) + V(0, 0, zp)
            for role, col, mesh in lib.cell_panel(c, d, t, P, P - 0.004, (2, 2), 0.004, SUBST, cell_col=CELL, thick=0.003, back_col=SUBST, border=0.006, flush=True):
                m.add("array", role, col, mesh)
            if j == 0:
                m.add("array-hinge", "body", HINGE, lib.box(d * (X / 2 + G + P + G / 2) + V(0, 0, zp), tuple(abs(d) * (G + 0.004) + abs(t) * 0.06 + V(0, 0, 0.012))))
    return m
