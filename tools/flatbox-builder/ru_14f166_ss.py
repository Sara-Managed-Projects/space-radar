"""COSMOS 2590: the subsatellite released by COSMOS 2589 (14F166A No.1) on 26 June 2025, registered in September 2025.
ILLUSTRATIVE (level 4): no picture of it is public; this is a form-factor model of what is published.

Metres, the app's axes: a cube on the origin, the sensor face toward +Z, the face that sat in the parent's cradle toward +Y.

PUBLISHED: GCAT (J. McDowell): about 200 kg, a 0.5 m box; The Space Review (article 5138): released as Object D from COSMOS 2589,
close approaches with it within about 5 km in July 2025, later more than 200 km apart.
READ OFF PICTURES: none.
OURS (everything about the look): body-mounted cells on four faces (200 kg in a 0.5 m box leaves no room for wings in the cradle),
a camera and rangefinder on +Z, the cradle's latch plate on +Y, a thruster cluster and tank dome on -Z, whip and patch antennas.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "ru-14f166-ss"
S = 0.5
WHITE = "#E3E5E2"
OSR = "#C3CAD3"
FRAME = "#8F97A3"
DARK = "#24272E"
CELL = "#22407F"


def build():
    m = Model(FILE_ID)
    h = S / 2
    m.add("structure", "body", FRAME, box((0, 0, 0), (S, S, S)))
    # cells on +X, -X, -Y (a 3 x 3 field each); the +Y face is the latch plate
    for n, u in (((1, 0, 0), (0, 1, 0)), ((-1, 0, 0), (0, -1, 0)), ((0, -1, 0), (1, 0, 0))):
        n, u = V(n), V(u)
        v = np.cross(n, u)
        c = n * (h + 0.004)
        m.add("solar-panel", "solar-panel", CELL, merge([grid(c + u * (S - 0.06) * (i - 1) / 3 + v * (S - 0.06) * (j - 1) / 3, u, v, (S - 0.06) / 3 - 0.01, (S - 0.06) / 3 - 0.01) for i in range(3) for j in range(3)]))
    m.add("latch-plate", "body", OSR, box((0, h + 0.008, 0), (S - 0.08, 0.016, S - 0.08)))
    m.add("latch", "body", DARK, merge([box((sx * 0.15, h + 0.03, sz * 0.15), (0.05, 0.03, 0.05)) for sx in (-1, 1) for sz in (-1, 1)]))
    # +Z: camera with hood, rangefinder pair, a star tracker, a patch
    blanket(m, "blanket", (0, 0, h + 0.006), (1, 0, 0), (0, 1, 0), S - 0.02, S - 0.02, FOIL_GOLD[:2], seed=3, cut=0.2, crinkle=0.006, panels=(1, 1))
    m.add("camera", "body", DARK, frustum((0.07, 0, h), (0.07, 0, h + 0.12), 0.07, 0.08, 14))
    m.add("lens", "mirror", "#1A2230", disc((0.07, 0, h + 0.1), (0, 0, 1), 0.065, 14))
    m.add("rangefinder", "body", WHITE, box((-0.12, 0.1, h + 0.04), (0.09, 0.07, 0.08)))
    m.add("lens", "mirror", "#1A2230", merge([disc((-0.12, 0.1 + d, h + 0.081), (0, 0, 1), 0.016, 8) for d in (-0.018, 0.018)]))
    tracker(m, (-0.12, -0.12, h), (-0.3, -0.3, 1), r=0.03, up=(1, 0, 0))
    # -Z: tank dome, four thrusters at the corners, whips
    m.add("tank", "body", OSR, lathe((0, 0, -h), (0, 0, -1), [(0.06 * math.sin(math.pi / 2 * k / 4), 0.15 * math.cos(math.pi / 2 * k / 4)) for k in range(5)], 16))
    m.add("nozzle", "body", DARK, merge([frustum((sx * 0.19, sy * 0.19, -h), (sx * 0.19, sy * 0.19, -h - 0.05), 0.01, 0.025, 8, caps=False) for sx in (-1, 1) for sy in (-1, 1)]))
    m.add("whip", "body", WHITE, merge([rod((sx * 0.22, -0.22, -h + 0.02), (sx * 0.4, -0.45, -h - 0.25), 0.004, 4) for sx in (-1, 1)]))
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): FRAME, (None, "#1A2230"): DARK, ("body", "#8E959F"): FRAME})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
