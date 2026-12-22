"""WFOV (USA 332, S52940, 2022-073A), the Space Force's Wide Field of View missile-warning testbed, built by Millennium Space Systems on its Aquila M8 bus
with an L3Harris sensor; built in models/highorbit-10 (2026-12-22).

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), S52940: 3 000 kg, 'Length' 4.0 m, 'Diameter' 2.0 m, 'Span' 10 m,
bus 'Aquila M8', shape 'Box+ 2 pan'.
WHAT IS READ OFF PICTURES (LOOKED AT ONLY, nothing of them is in the file): Millennium Space Systems' photograph of the satellite in integration in 2020 (published
with Via Satellite's 'Space Force Wide Field of View Testbed is Online', 23 Aug 2022): the body in black blanket with aluminised silver panels and gold tape, a
lower band of silver blanket over a ring, a wide polished conical adapter with a bolted rim below, and panels of dark octagonal cells on a brown substrate with
orange interconnects and white harness runs.
WHAT IS OURS (ESTIMATED): the layout the photograph does not show: the box's 1.8 x 1.8 x 2.6 m, the cone's 1.0 m, the sensor's barrel and sunshade on the Earth face,
two wings of two 2.0 x 1.8 m panels, the S-band omnis.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "wfov"
OCT = "#1B1E3A"
SUB = "#5A3A2A"


def octo_panel(m, c, pl, pw):
    """One panel of dark octagonal cells (drawn as squares with the corners cut, flush) on a brown substrate, cells facing +Y."""
    x, y, z = c
    m.add("panel-back", "body", SUB, lib.box((x, y, z), (pl, 0.03, pw)))
    # the back: an aluminium frame and two hinge lines, 5 mm off the substrate
    for zz in (z - pw / 2 + 0.02, z + pw / 2 - 0.02):
        m.add("back-frame", "body", "#9AA1AC", lib.box((x, y - 0.026, zz), (pl, 0.012, 0.04)))
    for xx in (x - pl / 2 + 0.02, x + pl / 2 - 0.02):
        m.add("back-frame", "body", "#9AA1AC", lib.box((xx, y - 0.026, z), (0.04, 0.012, pw - 0.08)))
    for xx in (x - pl / 6, x + pl / 6):
        m.add("back-hinge-line", "body", GREY, lib.box((xx, y - 0.024, z), (0.02, 0.008, pw - 0.1)))
    n_u, n_v = 6, 5
    du, dv = pl / n_u, pw / n_v
    for i in range(n_u):
        for j in range(n_v):
            cx, cz = x - pl / 2 + du * (i + 0.5), z - pw / 2 + dv * (j + 0.5)
            m.add("cells", "solar-panel", OCT, lib.prism((cx, y + 0.019, cz), (0, 1, 0), 8, min(du, dv) * 0.86, 0.004))


def build(wings=True):
    m = Model(FILE_ID)
    SX, SY, SZ = 1.8, 1.8, 2.6
    body(m, {"id": FILE_ID, "box": (SX, SY, SZ), "wall": BLANKET_BLACK, "tape": GOLD, "deck": BLANKET_BLACK, "aft": SILVER_FOIL, "rad_tiles": (3, 5), "crinkle": 0.04})
    m.add("silver-band", "foil", SILVER_FOIL, lib.box((0, 0, -SZ / 2 + 0.2), (SX + 0.14, SY + 0.14, 0.4), faces="xXyY"))
    m.add("ring", "body", "#B9BEC6", lib.frustum((0, 0, -SZ / 2 - 0.12), (0, 0, -SZ / 2), 0.95, 0.95, 32))
    m.add("cone", "body", "#C9CDD3", lib.frustum((0, 0, -SZ / 2 - 0.62), (0, 0, -SZ / 2 - 0.12), 1.1, 0.8, 32, caps=False))
    m.add("cone-rim", "body", "#9AA1AC", lib.torus((0, 0, -SZ / 2 - 0.62), (0, 0, 1), 1.1, 0.03, 32, 5))
    m.add("sensor-mount", "body", SILVER_D, lib.box((0.2, 0.1, SZ / 2 + 0.15), (0.8, 0.8, 0.3)))
    m.add("sensor-barrel", "body", BLACK, lib.frustum((0.2, 0.1, SZ / 2 + 0.3), (0.2, 0.1, SZ / 2 + 0.95), 0.3, 0.3, 24, caps=False))
    m.add("sensor-shade", "body", "#2A2C31", lib.frustum((0.2, 0.1, SZ / 2 + 0.95), (0.2, 0.1, SZ / 2 + 1.15), 0.3, 0.38, 24, caps=False))
    m.add("sensor-window", "body", "#3A4A6A", lib.disc((0.2, 0.1, SZ / 2 + 0.6), (0, 0, 1), 0.28, 24))
    for s in (-1, 1):
        omni(m, (-0.6 * s, -0.6, SZ / 2), (0, 0, 1), 0.35)
    if wings:
        for s in (-1, 1):
            x0 = s * (SX / 2 + 0.06)
            m.add("sada", "body", GREY, lib.frustum((x0, 0, 0.2), (x0 + s * 0.3, 0, 0.2), 0.12, 0.12, 12))
            m.add("yoke", "body", SILVER_D, lib.rod((x0 + s * 0.3, 0, 0.2), (x0 + s * 0.6, 0, 0.2), 0.035, 8))
            for i in range(2):
                octo_panel(m, (x0 + s * (0.6 + 1.0 + i * 2.06), 0, 0.2), 2.0, 1.8)
    return palette(m, {**COMMON_FOLDS})
