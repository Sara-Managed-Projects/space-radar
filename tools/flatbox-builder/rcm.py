"""The RADARSAT Constellation Mission's three satellites (MDA for the Canadian Space Agency, launched June 2019): NORAD 44322 to 44324.

Metres, the app's axes: the radar antenna's face toward the Earth (+Z), its length along X, the bus standing up from its back toward -Z,
the one deployed solar panel on the +Y flank with its cells toward +Y.

PUBLISHED: the Canadian Space Agency's comparison of the RADARSAT missions (facts): a bus of 3.6 m by 1.1 m; a SAR antenna of 6.75 m
by 1.38 m with a simple strut deployment; one main solar panel of 2.2 m by 1.7 m and a keep-alive panel of 0.5 m by 1.6 m; 1 400 kg
at launch. McDowell's GCAT (CC BY 4.0): maker Ball/Maxar for MDA, bus MAC-200, 1 450 kg, length 5.0 m, diameter 1.4 m, span 7.0 m,
shape 'Box+2 panels'.
READ OFF A PICTURE, LOOKED AT ONLY (the Canadian Space Agency's render of an RCM satellite over North America on its RADARSAT page;
all rights reserved, nothing of it is in the file; redrawn 23 Dec 2026 to follow it instead of drawings on a site whose terms forbid
reuse): a tall box in copper-coloured foil standing on the middle of a long antenna in crinkled silver foil; on its sky end a deep
copper ring with the round top of a tank inside; a narrow black cell strip on one flank; one grey-backed panel hinged out from the
other flank near the sky end; dark fittings along the antenna's edges and a whip at its end.
OURS (not published): the 1.1 m read as the box's side, the antenna's 0.1 m depth and its two halves, the struts, the ring's depth,
the panel's hinge and its 55 degree lean, every fitting, thruster and whip.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "rcm"
B, H = 1.1, 3.6                # the bus (CSA)
AL, AW, AT = 6.75, 1.38, 0.1   # the antenna (CSA's 6.75 x 1.38 m; the depth ours)
ZB = H / 2
ZA = ZB + 0.12
COPPER = ("#B86A33", "#A65C2B", "#C9793D")
SILVERF = ("#C3C9D0", "#ADB4BD", "#D3D8DE")
DARK = "#1F2227"
GREYB = "#8C939D"
CELL = "#1B2236"
LINE = "#4A5368"
WHITE = "#E6E7E6"
TILE = "#5C636E"


def build():
    m = Model(FILE_ID)
    # the bus: copper blanket on its four flanks, a dark deck at each end
    blanket_box(m, "bus", (0, 0, 0), (B, B, H), COPPER, faces="xXY", seed=5, crinkle=0.014, panels=(2, 4))
    m.add("deck", "body", DARK, box((0, 0, 0), (B, B, H), faces="zZ"))
    # the -Y flank carries the keep-alive strip (0.5 x 1.6 m), cut from the flank's own plane, the rest copper foil sheets
    c = V(0, -B / 2 - 0.01, 0)
    base, strip, lines = inlay(c, (1, 0, 0), (0, 0, 1), -B / 2, B / 2, -H / 2, H / 2,
                               [cell_rects(-0.23, 0.23, -0.68, 0.88, 2, 12, 0.012), [(-0.25, 0.25, -0.7, 0.9)]])
    m.add("flank", "body", COPPER[1], base)
    m.add("keep-alive", "solar-panel", CELL, strip)
    m.add("keep-alive-line", "body", LINE, lines)
    # radiator windows on the X flanks, 20 mm proud
    m.add("radiator", "body", WHITE, merge([box((s * (B / 2 + 0.03), y, z), (0.02, 0.36, 0.5)) for s in (-1, 1) for (y, z) in ((-0.22, -0.4), (0.22, 0.45))]))
    # the sky end: the deep copper ring (the launch-vehicle adapter) with the round top of a tank inside it, six attach blocks
    zt = -H / 2
    m.add("ring", "foil", COPPER[0], frustum((0, 0, zt), (0, 0, zt - 0.34), 0.52, 0.55, 36, caps=False))
    m.add("ring-lip", "body", "#D9B48A", disc((0, 0, zt - 0.34), (0, 0, -1), 0.55, 36, r_in=0.5))
    m.add("ring-in", "body", DARK, frustum((0, 0, zt - 0.34), (0, 0, zt), 0.5, 0.47, 36, caps=False))
    m.add("tank", "body", "#C27A43", lathe((0, 0, zt - 0.02), (0, 0, -1), [(0.0, 0.36), (0.08, 0.33), (0.15, 0.24), (0.19, 0.12), (0.2, 0.0)], 24))
    m.add("attach", "body", GREYB, merge([box((0.55 * math.cos(a), 0.55 * math.sin(a), zt - 0.3), (0.08, 0.08, 0.1)) for a in np.linspace(0, 2 * math.pi, 6, endpoint=False)]))
    m.add("whips", "body", WHITE, merge([rod((sx * 0.45, -0.45, zt), (sx * 0.52, -0.52, zt - 0.6), 0.008, 4) for sx in (-1, 1)]))
    m.add("thrusters", "body", GREYB, merge([frustum((sx * 0.42, sy * 0.42, zt), (sx * 0.42, sy * 0.42, zt - 0.1), 0.025, 0.045, 10, caps=False) for sx in (-1, 1) for sy in (-1, 1)]))
    tracker(m, (-0.35, 0.4, zt), (-0.3, 0.2, -1), up=(1, 0, 0), r=0.035)
    # the main panel (2.2 x 1.7 m) hinged on the +Y flank at the sky end, hanging toward the Earth and leaning out 55 degrees, cells to +Y
    lean = math.radians(55)
    hz = zt + 0.05
    d = V(0, math.sin(lean), math.cos(lean))        # down the panel from its hinge
    nrm = V(0, math.cos(lean), -math.sin(lean))     # the cell side
    hinge = V(0, B / 2 + 0.06, hz)
    pc = hinge + d * (2.2 / 2 + 0.05)
    R = np.column_stack([V(1, 0, 0), d, nrm])
    m.add("panel-edge", "body", DARK, box(pc, (1.7, 2.2, 0.03), R, faces="xXyY"))
    m.add("panel-back", "body", GREYB, grid(pc - nrm * 0.015, V(1, 0, 0), d, 1.7, 2.2))
    border, cm = inlay(pc + nrm * 0.015, d, V(1, 0, 0), -1.1, 1.1, -0.85, 0.85, [cell_rects(-1.07, 1.07, -0.82, 0.82, 12, 9, 0.012)])
    m.add("panel-line", "body", LINE, border)
    m.add("solar-panel", "solar-panel", CELL, cm)
    m.add("hinge", "body", DARK, merge([box(V(x, B / 2 + 0.04, hz), (0.12, 0.06, 0.08)) for x in (-0.6, 0.6)]))
    m.add("panel-strut", "body", GREYB, merge([rod(V(x, B / 2 + 0.01, zt + 1.2), pc + d * 0.2 + V(x * 0.9, 0, 0), 0.015, 5) for x in (-0.5, 0.5)]))
    # the antenna: two halves of 3.375 m deployed flat on the Earth end, crinkled silver on the back, a dark radiating face of tiles
    for s in (-1, 1):
        cx = s * (AL / 4 + 0.01)
        hl = AL / 2 - 0.02
        blanket(m, "antenna-back", V(cx, 0, ZA - 0.005), V(0, 1, 0), V(1, 0, 0), AW, hl, SILVERF, seed=11 + s, crinkle=0.012, panels=(1, 2))
        m.add("antenna-edge", "body", DARK, box(V(cx, 0, ZA + AT / 2), (hl, AW, AT), faces="xXyY"))
        tiles, strips = flush_field(V(cx, 0, ZA + AT), (1, 0, 0), (0, 1, 0), hl, AW, 8, 2, margin=0.05, gap=0.025)
        m.add("antenna-face", "body", TILE, tiles)
        m.add("antenna-lines", "body", DARK, strips)
        # fittings along both edges, the hold-downs
        m.add("fittings", "body", DARK, merge([box(V(cx + k * hl / 3, y * (AW / 2 + 0.03), ZA + AT / 2), (0.1, 0.06, 0.08)) for k in (-1, 0, 1) for y in (-1, 1)]))
        # the struts: an A-frame a side from the bus's flank out to the half's middle and end
        m.add("strut", "body", DARK, merge([rod(V(s * B / 2, y * 0.4, ZB - 0.9), V(s * x, y * 0.6, ZA - 0.02), 0.02, 6) for y in (-1, 1) for x in (1.6, 3.0)]))
        m.add("strut-root", "body", GREYB, merge([box(V(s * 0.45, y * 0.45, ZB + 0.06), (0.12, 0.12, 0.12)) for y in (-1, 1)]))
        # a whip at each end (AIS)
        m.add("ais", "body", WHITE, merge([rod(V(s * (AL / 2 - 0.1), y * 0.5, ZA + AT), V(s * (AL / 2 + 0.35), y * 0.62, ZA + AT + 0.75), 0.008, 4) for y in (-1, 1)]))
    # the downlink and TT&C antennas at the bus's foot on -Y
    m.add("x-band", "body", WHITE, frustum(V(0.25, -B / 2 - 0.01, ZB - 0.3), V(0.25, -B / 2 - 0.16, ZB - 0.3), 0.08, 0.12, 14))
    m.add("s-band", "body", WHITE, merge([frustum(V(x, -B / 2 - 0.01, ZB - 0.25), V(x, -B / 2 - 0.08, ZB - 0.25), 0.05, 0.04, 10) for x in (-0.3,)]))
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREYB, (None, "#1A2230"): DARK,
                       (None, TAPE): GREYB, (None, "#C3C9D0"): SILVERF[0], (None, "#ADB4BD"): SILVERF[0], (None, "#D3D8DE"): SILVERF[2]})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
