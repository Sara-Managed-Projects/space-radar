"""Yunhai-2 (01-06 from December 2018, 07-12 from March 2024), China's clustered GNSS radio-occultation weather and ionosphere
smallsats, built by SAST and launched six at a time on Long March 2D with a Yuanzheng-3 upper stage.

Metres, the app's axes: +Z the Earth face, the two wings along X canted up into a shallow V, the cells to +Y.

PUBLISHED: Gunter's Space Page (yunhai-2.htm): six identical satellites per cluster, contractor SAST, solar arrays and batteries,
100 kg ? each, GNSS-RO for atmosphere, ionosphere, climate and gravity research. GCAT (McDowell, CC BY 4.0): maker DFHS, bus YH-2,
100 kg, "Box + 2 pan?" (its 0.5 m length and 1.0 m span marked doubtful).
READ OFF PICTURES, LOOKED AT ONLY: the launch-broadcast animation frame on Gunter's page (small and blurred): a dark box with a
wing either side, the wings' cells in a light grid, the two wings canted into a shallow roof over the body, small light parts on
the body's end.
OURS (not published): the body's 0.6 x 0.5 x 0.45 m (for ~100 kg), the wings' one 0.6 x 0.9 m panel each and their 20 degree cant,
the occultation antennas fore and aft, every part's size and place. Low-resolution reference: a person who knows the craft from
the animation should recognise the shape, not its details.
"""
import flib
from flib import *  # noqa: F401,F403
from lib import cell_panel

FILE_ID = "yunhai-2"
BX, BY, BZ = 0.6, 0.5, 0.45
DARK = "#1E2126"
GREY = "#8F97A3"
CELL = "#22335F"
SUB = "#2A2D33"
LINE = "#9AA3B2"
WHITE = "#E6E8E6"


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_BLACK, faces="xXyYz", seed=2, cut=0.1, crinkle=0.01, panels=(1, 1))
    # the Earth deck (+Z): a white radiator, the occultation patch arrays on the fore and aft faces (+/-Y), a positioning antenna
    m.add("deck", "body", WHITE, box((0, 0, BZ / 2 + 0.008), (BX - 0.04, BY - 0.04, 0.012)))
    for sy in (-1, 1):
        m.add("ro-array", "body", "#C9CED6", box((0, sy * (BY / 2 + 0.03), 0.0), (0.4, 0.03, 0.25)))
        m.add("ro-patch", "body", GREY, merge([box((-0.15 + 0.1 * i, sy * (BY / 2 + 0.047), -0.06 + 0.12 * j), (0.06, 0.004, 0.08)) for i in range(4) for j in range(2)]))
    m.add("pod", "body", WHITE, frustum((0.0, 0.0, -BZ / 2 - 0.01), (0.0, 0.0, -BZ / 2 - 0.05), 0.07, 0.05, 14))
    m.add("end-parts", "body", "#C9CED6", merge([box((BX / 2 + 0.03, dy, dz), (0.05, 0.08, 0.06)) for dy, dz in ((-0.12, 0.1), (0.12, -0.08))]))
    tracker(m, V(-BX / 2, -0.15, -0.1), (-1, -0.3, -0.5), up=(0, 0, 1), r=0.025)
    m.add("sep-ring", "body", GREY, frustum((0.12, 0.0, -BZ / 2 - 0.005), (0.12, 0.0, -BZ / 2 - 0.04), 0.09, 0.09, 16, caps=False))
    # THE WINGS: one panel each side, canted 20 degrees up, cells to +Y, light lines across
    cant = math.radians(20)
    pw, ph = 0.9, 0.6
    for s in (-1, 1):
        u = V(s * math.cos(cant), 0, math.sin(cant))   # out along the wing
        root = V(s * (BX / 2 + 0.02), 0.0, BZ / 2 - 0.08)
        m.add("hinge", "body", GREY, merge([box(root + V(0, dy, 0), (0.05, 0.05, 0.05)) for dy in (-0.18, 0.18)]))
        c = root + u * (pw / 2 + 0.03)
        uu = u if s > 0 else -u                          # along the panel, +x first, so that uu x b = +Y (cells to +Y)
        b = V(uu[2], 0, -uu[0])
        for role, col, mesh in cell_panel(c, uu, b, pw, ph, (8, 5), 0.01, SUB, cell_col=CELL, thick=0.02, back_col=SUB, border=0.02):
            m.add("solar-panel" if role == "solar-panel" else "panel-frame", role, col, mesh)
        m.add("panel-line", "body", LINE, box(c + V(0, 0.012, 0), (0.008, 0.004, ph - 0.04), R=np.column_stack([uu, V(0, 1, 0), -b])))
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#1A2230"): CELL, (None, "#C9CED6"): "#B9BEC6",
                       (None, FOIL_BLACK[1]): FOIL_BLACK[0], (None, FOIL_BLACK[2]): FOIL_BLACK[0]})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
