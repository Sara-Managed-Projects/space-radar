"""SCISAT-1 (ACE), the Canadian Space Agency's atmospheric-chemistry minisatellite, NORAD 27858 (public #1106).

REDRAWN 22 Dec 2026 (the owner's licence rule): the earlier file was drawn after a labelled drawing on a site whose terms forbid reuse.
This drawing is read off NASA's own photographs of the flight craft at Vandenberg in 2003 (public domain, NASA Image and Video Library):
  KSC-03pd2110 (the craft unwrapped on its stand), KSC-03pd2934 and KSC-03pd2936 (the solar array tested before it was fitted).
READ OFF THEM: a round plate of solar cells on a copper-coloured board, the cells in a stepped circle, a round window high in it with a
bright rim (the sun port) and a small framed port below; three fittings on its rim; behind it a drum in gold blanket; on the drum's far
end the instrument boxes, one of them with a silvered face round a pale disc, and a frame of gold-wrapped tubes carrying two small boxes;
a blue and white disc on the drum's side.
PUBLISHED: 'approximately 330 pounds' (NASA's captions); 'about 150 kg', 'partly drum shaped', the ACE-FTS spectrometer and MAESTRO
(Wikipedia 'SCISAT-1', read 2026-12-22).
OURS (read off the photographs with the people in them for scale): the plate's 1.12 m, the drum's 1.0 m and 0.45 m, every box's size
and place, the tubes. Metres, the app's axes: the plate's normal (the Sun) on +Y, the cells to +Y, the instruments to -Y.
No coplanar layers: the cell tiles stand on the board's plane and the board shows only in the gaps, 6 mm behind them.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "scisat-1"
R = 0.56
BOARD = "#B9773A"
CELL = "#1B2030"
GOLD = "#C9A24A"
SILVER = "#C3C8CE"
WHITE = "#E6E7E2"
DARK = "#22252B"


def plate(m):
    """The round plate: a copper board 6 mm behind a field of square tiles (cells, a few bare board tiles), a rim, two ports."""
    m.add("board", "body", BOARD, disc((0, -0.006, 0), (0, 1, 0), R - 0.02, 48))
    m.add("rim", "body", BOARD, disc((0, 0, 0), (0, 1, 0), R, 48, r_in=R - 0.03))
    m.add("rim-edge", "body", "#9C6A34", frustum((0, -0.03, 0), (0, 0, 0), R, R, 48, caps=False))
    m.add("plate-back", "body", "#C7CACC", disc((0, -0.03, 0), (0, -1, 0), R, 48))
    fts = V(0.04, 0, 0.2)
    mae = V(0.0, 0, -0.16)
    cells, bare = [], []
    p, s = 0.062, 0.054
    n = int(R / p) + 1
    for i in range(-n, n + 1):
        for j in range(-n, n + 1):
            x, z = i * p, j * p
            corners = [math.hypot(x + a * s / 2, z + b * s / 2) for a in (-1, 1) for b in (-1, 1)]
            if max(corners) > R - 0.035:
                continue
            if math.hypot(x - fts[0], z - fts[2]) < 0.15 or (abs(x - mae[0]) < 0.09 and abs(z - mae[2]) < 0.1):
                continue
            q = grid(V(x, 0.0, z), (1, 0, 0), (0, 0, -1), s, s)
            ring = math.hypot(x, z)
            # the stepped outer rows and a few tiles in the field are bare board, as on the photographs
            if ring > R - 0.1 or (i * 7 + j * 3) % 23 == 0:
                bare.append(q)
            else:
                cells.append(q)
    m.add("cells", "solar-panel", CELL, merge(cells))
    m.add("bare-tiles", "body", BOARD, merge(bare))
    # the sun port: a pale window in a bright rim, proud of the plate
    m.add("sun-port", "body", SILVER, frustum(fts, fts + V(0, 0.03, 0), 0.13, 0.12, 28))
    m.add("sun-window", "mirror", "#5E7896", disc(fts + V(0, 0.036, 0), (0, 1, 0), 0.095, 28))
    # MAESTRO's small port: a gold frame round a dark window
    m.add("maestro-port", "body", GOLD, box(mae + V(0, 0.012, 0), (0.12, 0.024, 0.14)))
    m.add("maestro-window", "mirror", "#10141A", box(mae + V(0, 0.026, 0), (0.06, 0.006, 0.08)))
    # three fittings on the rim and a small sensor
    for a in (90, 210, 330):
        t = math.radians(a)
        d = V(math.cos(t), 0, math.sin(t))
        m.add("rim-fittings", "body", SILVER, box(d * (R - 0.01) + V(0, 0.02, 0), (0.08, 0.04, 0.08)))
    m.add("sensor", "body", SILVER, box((0.4, 0.02, -0.32), (0.06, 0.03, 0.05)))


def body(m):
    """The drum in gold blanket behind the plate, in three bands of the film, and its instruments."""
    tones = FOIL_GOLD
    y0, y1 = -0.035, -0.48
    for k in range(3):
        a, b = y0 + (y1 - y0) * k / 3, y0 + (y1 - y0) * (k + 1) / 3
        m.add("drum-foil", "foil", tones[k], frustum((0, a, 0), (0, b, 0), 0.5, 0.5, 28, caps=False))
    m.add("drum-end", "foil", tones[1], disc((0, y1, 0), (0, -1, 0), 0.5, 28))
    # a blue and white disc on the drum's side (as on KSC-03pd2110)
    sd = V(0.506, -0.3, -0.12)
    m.add("side-disc", "body", WHITE, merge([disc(sd, (1, 0, 0), 0.09, 18, r_in=0.075), disc(sd, (1, 0, 0), 0.055, 18)]))
    m.add("side-disc-ring", "body", "#3D6FA8", disc(sd, (1, 0, 0), 0.075, 18, r_in=0.055))
    # the spectrometer: a tall box in gold blanket with a silvered face round a pale disc (the cooler's radiator)
    c = V(0.18, -0.68, 0.05)
    flib.blanket_box(m, "fts-foil", c, (0.42, 0.38, 0.42), FOIL_GOLD, faces="xyYzZ", seed=7, panels=(1, 1))
    m.add("fts-mirror", "mirror", "#B8C0C8", box(c + V(0.22, 0, 0), (0.012, 0.36, 0.38)))
    m.add("cryo-radiator", "body", WHITE, disc(c + V(0.232, 0, 0), (1, 0, 0), 0.13, 24))
    # MAESTRO and the electronics: two smaller boxes
    flib.blanket_box(m, "box-foil", (-0.22, -0.6, -0.12), (0.3, 0.22, 0.3), FOIL_GOLD, faces="xXyzZ", seed=9, panels=(1, 1))
    m.add("box-top", "body", "#D3D6D8", box((-0.22, -0.72, 0.15), (0.2, 0.02, 0.16)))
    # the frame of gold-wrapped tubes, an A over the instruments, a small box at each end of its top bar
    feet = [V(-0.38, -0.5, -0.3), V(-0.38, -0.5, 0.3), V(0.42, -0.5, -0.3), V(0.42, -0.5, 0.3)]
    top = [V(-0.3, -0.98, 0.0), V(0.34, -0.98, 0.0)]
    tubes = [rod(feet[0], top[0], 0.018, 6), rod(feet[1], top[0], 0.018, 6), rod(feet[2], top[1], 0.018, 6), rod(feet[3], top[1], 0.018, 6),
             rod(top[0], top[1], 0.02, 6), rod(feet[1], V(0.18, -0.9, 0.0), 0.014, 6)]
    m.add("frame-tubes", "body", GOLD, merge(tubes))
    for t in top:
        m.add("frame-boxes", "body", "#B8913E", box(t + V(0, -0.06, 0), (0.15, 0.12, 0.13)))
        m.add("frame-box-face", "body", DARK, box(t + V(0, -0.125, 0), (0.1, 0.01, 0.08)))
    # the star tracker and a magnetometer on a short boom
    flib.tracker_clear(m, (-0.3, -0.5, 0.33), (-0.2, -0.5, 1), up=(1, 0, 0), r=0.03)
    m.add("mag-boom", "body", SILVER, rod((-0.48, -0.4, -0.2), (-0.85, -0.45, -0.35), 0.01, 5))
    m.add("magnetometer", "body", DARK, box((-0.87, -0.45, -0.36), (0.05, 0.05, 0.05)))


def build():
    m = Model(FILE_ID)
    plate(m)
    body(m)
    fold = {"#1E2025": DARK, "#2E3238": DARK, "#2A2D33": DARK, "#9AA1AB": SILVER, "#1A2230": "#10141A", "#8E959F": SILVER,
            "#D3D6D8": SILVER, "#9C6A34": BOARD, "#B8913E": GOLD}
    return palette(m, {(None, k): v for k, v in fold.items()})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
