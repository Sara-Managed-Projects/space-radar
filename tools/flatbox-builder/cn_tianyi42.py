"""Tianyi-42 (Shenqi-2), the C-band radar smallsat that Spacety built with Zhangye Constellation Space Technology, launched on 17 May
2025 on a Zhuque-2E (COSPAR 2025-103D).

Metres, the app's axes: +Z the Earth face (the radar antenna's radiating face), the antenna's length along X, the solar panel's cells
to +Y.

PUBLISHED: Spacety's launch note (en.spacety.com, "SPACETY's 20th Space Mission", June 2025): a lightweight C-band SAR craft with
interferometric (InSAR) capability, flying with Shenqi-1 and Fucheng-1; "solar panels and antennas deploying smoothly". Its
forerunner of the same maker, Hisea-1: an active phased-array antenna of 4.0 x 0.64 m (azimuth x range), 5.4 GHz (the antenna
paper, EUSAR / VDE proceedings, "Active Phased Array Antenna for HISEA-1 Satellite"). GCAT (McDowell, CC BY 4.0): Nanchang hangkong
2 / Tianyi-42, 300 kg ?.
READ OFF PICTURES, LOOKED AT ONLY: Spacety's photograph of the craft being lifted in the hall (same note): a wide flat stack about
1.4 m across; the stowed antenna as three white panels one on another, each with a row of dark radiating slots, on a dark base
plate; above them the bus in crinkled silver blanket with tall corner posts. Three stowed panels 1.4 m across fit the published
4.0 m antenna in three leaves.
OURS (not published): the deployed layout (three leaves in a line, as the stowed stack and the published size imply), the bus's
1.2 x 0.6 x 0.35 m, the one solar panel standing on the bus's +Y edge (its size, place and tilt are not published or seen), the
antenna's 6 cm thickness, every small part.
"""
import flib
from flib import *  # noqa: F401,F403
from lib import cell_panel
import cn_clear  # noqa: E402

FILE_ID = "tianyi-42-shenqi"
AL, AW, AT = 4.0, 0.64, 0.06
WHITE = "#E6E8E6"
SLOT = "#2A2D33"
DARK = "#1E2126"
GREY = "#8F97A3"
CELL = "#1B2440"
SUB = "#3A3F48"


def build():
    m = Model(FILE_ID)
    el = AL / 3
    # THE ANTENNA: three white leaves with hinge seams, rows of dark radiating slots on the Earth face, dark backs
    for k in range(3):
        xc = -AL / 2 + el * (k + 0.5)
        m.add("antenna", "body", WHITE, box((xc, 0, 0), (el - 0.015, AW, AT), faces="xXyYZ"))
        m.add("antenna-back", "body", SLOT, box((xc, 0, 0), (el - 0.015, AW, AT), faces="z"))
        slots = []
        for i in range(4):
            for j in range(2):
                slots.append(box((xc - el / 2 + 0.05 + (el - 0.1) * (i + 0.5) / 4, -AW / 2 + 0.05 + (AW - 0.1) * (j + 0.5) / 2, AT / 2 + 0.002), ((el - 0.1) / 4 - 0.04, (AW - 0.1) / 2 - 0.1, 0.004)))
        m.add("antenna-slots", "body", SLOT, merge(slots))
        m.add("antenna-strip", "body", GREY, box((xc, 0, AT / 2 + 0.003), (el - 0.08, 0.015, 0.003)))
    m.add("hinge", "body", GREY, merge([box((-AL / 2 + el * k, s * 0.22, -AT / 2 - 0.01), (0.04, 0.06, 0.04)) for k in (1, 2) for s in (-1, 1)]))
    # THE BUS behind the middle leaf, in silver blanket, tall corner posts, a radiator on top
    BX, BY, BZ = 1.2, 0.6, 0.35
    bc = V(0, 0, -AT / 2 - 0.02 - BZ / 2)
    m.add("bus", "body", DARK, box(bc, (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", bc, (BX, BY, BZ), FOIL_SILVER, faces="xXyY", seed=3, cut=0.1, crinkle=0.012, panels=(2, 1))
    blanket(m, "blanket", bc + V(0, 0, -BZ / 2 - 0.01), (0, 1, 0), (1, 0, 0), BY - 0.1, BX * 0.5, FOIL_SILVER, seed=8, cut=0.1, crinkle=0.012, panels=(1, 2))
    m.add("radiator", "body", WHITE, box(bc + V(BX * 0.32, 0, -BZ / 2 - 0.015), (BX * 0.32, BY - 0.08, 0.03)))
    m.add("posts", "body", GREY, merge([box(bc + V(sx * (BX / 2 - 0.03), sy * (BY / 2 - 0.03), -0.04), (0.04, 0.04, BZ + 0.1)) for sx in (-1, 1) for sy in (-1, 1)]))
    tracker(m, bc + V(-0.4, -0.2, -BZ / 2), (-0.3, -0.5, -1), up=(1, 0, 0), r=0.03)
    m.add("gnss", "body", WHITE, box(bc + V(-0.15, 0.1, -BZ / 2 - 0.02), (0.1, 0.1, 0.02)))
    m.add("downlink", "body", GREY, frustum(bc + V(0.0, -0.3, 0.05), bc + V(0.0, -0.36, 0.12), 0.03, 0.05, 10, caps=False))
    m.add("thruster", "body", GREY, frustum(bc + V(-BX / 2, 0.15, 0), bc + V(-BX / 2 - 0.06, 0.15, 0), 0.02, 0.035, 8, caps=False))
    # THE SOLAR PANEL: one panel standing off the bus's +Y edge, leaning back, cells to +Y
    lean = math.radians(25)
    up = V(0, math.sin(lean), -math.cos(lean))
    nrm = V(0, math.cos(lean), math.sin(lean))
    pw, ph = 1.3, 0.75
    base = bc + V(0, BY / 2 + 0.02, BZ / 2 - 0.05)
    c = base + up * (ph / 2 + 0.05)
    for role, col, mesh in cell_panel(c, V(1, 0, 0), up, pw, ph, (12, 7), 0.01, SUB, cell_col=CELL, thick=0.02, back_col=SUB, border=0.025):
        m.add("solar-panel" if role == "solar-panel" else "panel-frame", role, col, mesh)
    m.add("panel-strut", "body", GREY, merge([rod(base + V(s * 0.45, 0, 0), c + V(s * 0.45, 0, 0) - up * 0.3 - nrm * 0.02, 0.012, 5) for s in (-1, 1)]))
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#1A2230"): CELL})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
