"""A Tianhui-2 radar satellite (TH 2-01A, 2-01B, 2-02A, 2-02B): an ILLUSTRATIVE form of the two-satellite X-band interferometric
radar pairs, after the broadcast animation of the type. It is NOT a picture of any of them.

Metres, the app's axes: the radar's face on the Earth side (+Z), its length along Y (the flight), the wings along X, the cells to +Y.

PUBLISHED: Tianhui-2 is China's first interferometric radar (InSAR) surveying system and first close-formation pair: two identical
satellites flying in formation, X-band, 3 m resolution, a bistatic transmit-receive mode, 500 km sun-synchronous orbit; about
1,000 kg each (Gunter's Space Page, tianhui-2.htm). GCAT (McDowell, CC BY 4.0): maker SAST, bus "CAST-2000?", 1.0 x 1.0 m, span 3 m.
LOOKED AT ONLY: the animation still Gunter shows (img_sat/tianhui-2__1.jpg; broadcast): two pale box bodies each with two short wings
of bright panels, flying close together. Not detailed enough to measure.
OURS (not published): the body's 1.3 x 1.3 x 1.3 m, the radar plate's 3.2 x 1.0 m and its 15 degree tilt, the formation-link
antennas (a horn and patches on +-Y), the wings' two 1.0 x 1.1 m panels each, trackers and thrusters.
"""
import flib
from flib import *  # noqa: F401,F403
import cn_clear  # noqa: E402

FILE_ID = "tianhui-2-form"
BX, BY, BZ = 1.3, 1.3, 1.3
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
SAR = "#6E737B"
TILE = "#3A3F48"
CELL = "#22356E"


def build():
    m = Model(FILE_ID)
    bc = V(0, 0, BZ / 2)
    m.add("structure", "body", DARK, box(bc, (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", bc, (BX, BY, BZ), FOIL_SILVER, faces="xXz", seed=14, cut=0.2, crinkle=0.012)
    # the pale painted panels on +-Y (the still's pale bodies), with radiator lines
    for s in (-1, 1):
        m.add("side-panel", "body", WHITE, box((0, s * BY / 2, BZ / 2), (BX, 0.02, BZ)))
        m.add("side-lines", "body", GREY, merge([box((-BX / 2 + BX * k / 4, s * (BY / 2 + 0.012), BZ / 2), (0.012, 0.008, BZ - 0.1)) for k in range(1, 4)]))
    e = 0.07
    rails = [cn_clear.rail((sx * BX / 2, sy * BY / 2, BZ / 2), (e, e, BZ + e)) for sx in (-1, 1) for sy in (-1, 1)]
    rails += [cn_clear.rail((sx * BX / 2, 0, z), (e, BY + e, e)) for sx in (-1, 1) for z in (0, BZ)]
    m.add("frame", "body", GREY, merge(rails))
    # THE RADAR: a plate 3.2 x 1.0 m on the Earth face, long along the flight, tilted 15 degrees to -X (side-looking), on a frame
    tilt = math.radians(15)
    nrm = V(-math.sin(tilt), 0, math.cos(tilt))
    acr = V(math.cos(tilt), 0, math.sin(tilt))
    L, W, T = 3.2, 1.0, 0.07
    pc = V(-0.05, 0, BZ + 0.25)
    R = np.column_stack([acr, V(0, 1, 0), nrm])
    m.add("sar-plate", "body", SAR, box(pc, (W, L, T), R))
    tiles = [grid(pc + acr * (-W / 2 + 0.05 + (W - 0.1) * (i + 0.5) / 3) + V(0, -L / 2 + 0.05 + (L - 0.1) * (j + 0.5) / 8, 0) + nrm * (T / 2 + 0.004),
                  acr, (0, 1, 0), (W - 0.1) / 3 - 0.025, (L - 0.1) / 8 - 0.025) for i in range(3) for j in range(8)]
    m.add("sar-tiles", "body", TILE, merge(tiles))
    m.add("sar-hinge", "body", GREY, merge([box(V(0, y, BZ + 0.06), (0.12, 0.08, 0.12)) for y in (-L / 2 + 0.2, L / 2 - 0.2)]))
    legs = [rod(V(sx * 0.45, sy * 0.5, BZ), pc - nrm * (T / 2) + acr * sx * 0.35 + V(0, sy * 1.2, 0), 0.02, 5) for sx in (-1, 1) for sy in (-1, 1)]
    legs += [rod(V(sx * 0.45, 0, BZ), pc - nrm * (T / 2) + acr * sx * 0.35, 0.02, 5) for sx in (-1, 1)]
    m.add("sar-struts", "body", DARK, merge(legs))
    # the formation link: a white horn on +Y and a patch on -Y, so each satellite sees the other ahead and behind
    m.add("link-horn", "body", WHITE, frustum((0.3, BY / 2 + 0.01, 0.4), (0.3, BY / 2 + 0.18, 0.4), 0.04, 0.09, 12, caps=False))
    m.add("link-patch", "body", "#C9CDD2", box((0.3, -BY / 2 - 0.03, 0.4), (0.2, 0.03, 0.2)))
    m.add("gps-patch", "body", WHITE, merge([frustum((x, 0.3, -0.005), (x, 0.3, -0.045), 0.07, 0.06, 10) for x in (-0.35, 0.35)]))
    tracker(m, (BX / 2, 0.35, BZ - 0.2), (1, 0.3, 0.6), up=(0, 0, 1), r=0.04)
    tracker(m, (BX / 2, -0.35, BZ - 0.2), (1, -0.3, 0.6), up=(0, 0, 1), r=0.04)
    # the far face: adapter, thrusters, a downlink horn
    m.add("adapter", "body", GREY, frustum((0, 0, -0.005), (0, 0, -0.15), 0.45, 0.44, 24, caps=False))
    m.add("adapter-flange", "body", GREY, disc((0, 0, -0.15), (0, 0, -1), 0.48, 24, r_in=0.39))
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (BX / 2 - 0.12), sy * (BY / 2 - 0.12), -0.01)
            m.add("thruster", "body", GREY, frustum(p, p + V(0, 0, -0.08), 0.018, 0.038, 8, caps=False))
    m.add("downlink-horn", "body", WHITE, frustum((0.45, -0.5, BZ), (0.45, -0.5, BZ + 0.14), 0.035, 0.07, 10, caps=False))
    harness(m, [(-BX / 2 - 0.02, 0.4, 0.2), (-BX / 2 - 0.02, 0.4, BZ - 0.1), (-BX / 2 + 0.1, 0.4, BZ + 0.02)], 0.012, "#C9C6BC", clips=GREY)
    # THE WINGS: two panels each on short yokes from mid-height
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * BX / 2, 2, 1.0, 1.1, (4, 4), yoke=0.35, cell_col=CELL, frame_col="#2A2D33", back_col=DARK,
                   line_col="#9AA3B2", z=BZ * 0.45, gap=0.04)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#C9C6BC"): WHITE,
                       (None, "#9AA3B2"): GREY, (None, "#1A2230"): CELL})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
