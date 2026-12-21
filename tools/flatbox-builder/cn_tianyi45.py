"""Tianyi-45 and Tianyi-46 (BUPT-2, BUPT-3), the second pair of the Tiansuan test constellation, built by Spacety (Changsha Tianyi)
and launched on 17 May 2025 on a Zhuque-2E (COSPAR 2025-103E, F).

Metres, the app's axes: +Z the Earth face (the payload deck, the top in the clean-room photograph), the long axis along X, the cells
of the two body-mounted panels to +Y and -Y.

PUBLISHED: Spacety's launch note (en.spacety.com, "SPACETY's 20th Space Mission", June 2025): the two craft are twins, each with a
200 Gbps laser communication payload, space servers, on-board computing units and a Kaufman-type electric thruster (the Xingcheng-II
argon ion thruster on TY45). GCAT (McDowell, CC BY 4.0): Beiyou-2/-3, 50 kg ?, 0.5 m long, 0.3 m across.
READ OFF PICTURES, LOOKED AT ONLY: Spacety's clean-room photograph of the two craft side by side in the same note: a box in gold
blanket on a gold-anodised frame; on each long side a body-mounted panel of black cells (6 x 4) on an amber substrate; at one end a
row of eight tall amber-brown plates in two rows; on the deck a gold-wrapped cylinder with a red cover (the laser terminal), two
arched gold-wrapped tubes, small boxes and harness; on the end face small grey patch antennas; the craft stand on a silver plate
with four feet.
OURS (not published): the 0.70 x 0.48 x 0.42 m body read off the photograph against the table, every part's size and place, the
thruster's place on the far end.
"""
import flib
from flib import *  # noqa: F401,F403
from lib import cell_panel

FILE_ID = "tianyi-45-bupt"
L, W, H = 0.70, 0.48, 0.42
FRAME = "#B08A3E"       # gold alodine frame
AMBER = "#C08A3A"       # panel substrate
CELL = "#14171F"
DARK = "#1E2126"
GREY = "#8F97A3"
SILVER = "#C3C9D0"
RED = "#C23A2E"
PLATE = "#8C6A3A"


def panel(m, c, u, v, su, sv, cells, gap=0.012):
    for role, col, mesh in cell_panel(c, u, v, su, sv, cells, gap, AMBER, cell_col=CELL, thick=0.012, back_col=AMBER, border=0.02):
        m.add("solar-panel" if role == "solar-panel" else "panel-frame", role, col, mesh)


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (L - 0.02, W - 0.02, H - 0.02)))
    # the gold-anodised frame along the box's edges
    e = 0.025
    rails = []
    for sy in (-1, 1):
        for sz in (-1, 1):
            rails.append(box((0, sy * (W / 2 - e / 2), sz * (H / 2 - e / 2)), (L, e, e)))
    for sx in (-1, 1):
        for sy in (-1, 1):
            rails.append(box((sx * (L / 2 - e / 2), sy * (W / 2 - e / 2), 0), (e, e, H)))
        for sz in (-1, 1):
            rails.append(box((sx * (L / 2 - e / 2), 0, sz * (H / 2 - e / 2)), (e, W, e)))
    m.add("frame", "body", FRAME, merge(rails))
    # gold blanket on the deck, the -X end and round the panels on the long sides
    blanket(m, "blanket", (0, 0, H / 2 + 0.006), (1, 0, 0), (0, 1, 0), L - 0.05, W - 0.05, FOIL_GOLD, seed=3, cut=0.08, crinkle=0.008, panels=(2, 1))
    blanket(m, "blanket", (-L / 2 - 0.006, 0, 0), (0, 0, 1), (0, 1, 0), H - 0.05, W - 0.05, FOIL_GOLD, seed=5, cut=0.08, crinkle=0.008, panels=(1, 1))
    for sy in (-1, 1):
        n = (0, sy, 0)
        blanket(m, "blanket", (-0.27, sy * (W / 2 + 0.006), 0), (0, 0, sy), (1, 0, 0), H - 0.05, 0.11, FOIL_GOLD, seed=7 + sy, cut=0.07, crinkle=0.007, panels=(1, 1))
        # the body-mounted panel: 6 x 4 black cells on amber
        panel(m, (0.07, sy * (W / 2 + 0.008), 0), (1, 0, 0), (0, 0, -sy), 0.5, H - 0.06, (6, 4))
        # a grey box and harness on the side, a small patch antenna
        m.add("side-box", "body", GREY, box((-0.27, sy * (W / 2 + 0.03), 0.06), (0.06, 0.04, 0.08)))
        harness(m, [(-0.3, sy * (W / 2 + 0.015), 0.15), (-0.25, sy * (W / 2 + 0.02), 0.0), (-0.3, sy * (W / 2 + 0.015), -0.15)], 0.006, "#D8D4C8")
    # +X end: eight tall amber-brown plates in two rows
    plates = []
    for i in range(4):
        for j in range(2):
            plates.append(box((L / 2 + 0.008, -W / 2 + 0.04 + (W - 0.08) * (i + 0.5) / 4, -H / 2 + 0.03 + (H - 0.06) * (j + 0.5) / 2), (0.01, (W - 0.08) / 4 - 0.012, (H - 0.06) / 2 - 0.012)))
    m.add("end-plates", "body", PLATE, merge(plates))
    # the laser terminal on the deck: gold-wrapped cylinder with a red cover
    lt = V(0.18, 0.08, H / 2 + 0.01)
    m.add("laser-terminal", "foil", FOIL_GOLD[2], frustum(lt, lt + V(0, 0, 0.13), 0.06, 0.06, 14, caps=False))
    m.add("laser-cover", "body", RED, frustum(lt + V(0, 0, 0.13), lt + V(0, 0, 0.16), 0.055, 0.05, 14))
    m.add("laser-base", "body", GREY, box(lt + V(0, 0, 0.02), (0.15, 0.15, 0.04)))
    # two arched gold-wrapped tubes across the deck
    arcs = []
    for x0 in (-0.22, 0.02):
        pts = [V(x0, -0.16, H / 2) + V(0, 0.32 * t, 0.12 * math.sin(math.pi * t)) for t in np.linspace(0, 1, 7)]
        arcs += [rod(pts[k], pts[k + 1], 0.016, 6) for k in range(6)]
    m.add("arches", "foil", FOIL_GOLD[1], merge(arcs))
    # deck boxes, star tracker, GNSS patch
    m.add("deck-box", "body", GREY, merge([box((-0.1, 0.14, H / 2 + 0.04), (0.1, 0.08, 0.07)), box((0.27, -0.15, H / 2 + 0.03), (0.08, 0.08, 0.05))]))
    tracker(m, V(-0.27, -0.12, H / 2 + 0.005), (0, -0.4, 1), up=(1, 0, 0), r=0.025)
    m.add("patch", "body", "#E6E8E6", box((-0.12, -0.04, H / 2 + 0.015), (0.07, 0.07, 0.012)))
    # patch antennas on the -X end
    m.add("end-patch", "body", "#B9BEC6", merge([box((-L / 2 - 0.02, sy * 0.13, -0.1), (0.015, 0.07, 0.07)) for sy in (-1, 1)]))
    # the ion thruster on the -X end
    tc = V(-L / 2 - 0.01, 0, 0.06)
    m.add("thruster", "body", GREY, frustum(tc, tc + V(-0.07, 0, 0), 0.045, 0.05, 14))
    m.add("thruster-grid", "body", DARK, disc(tc + V(-0.071, 0, 0), (-1, 0, 0), 0.042, 14))
    # the separation plate and four feet on the bottom (-Z)
    m.add("sep-plate", "body", SILVER, box((0, 0, -H / 2 - 0.012), (L - 0.04, W - 0.06, 0.016)))
    m.add("feet", "body", GREY, merge([frustum((sx * 0.25, sy * 0.15, -H / 2 - 0.02), (sx * 0.25, sy * 0.15, -H / 2 - 0.06), 0.025, 0.025, 8) for sx in (-1, 1) for sy in (-1, 1)]))
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#1A2230"): CELL,
                       (None, "#D8D4C8"): "#E6E8E6", (None, "#B9BEC6"): SILVER})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
