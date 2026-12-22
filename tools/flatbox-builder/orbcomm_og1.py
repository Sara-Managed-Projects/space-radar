"""ORBCOMM's first generation (OG1, Orbital Sciences' MicroStar), FM04 to FM32 still in today's catalogue: forge #174 (families).

Metres, the app's axes for a satellite: the long gateway antenna boom on +Z (the Earth), the disc in the X-Z plane with its face on
+/-Y, the two round solar panels out to +/-X with their cells on +Y.

PUBLISHED (Microwave Journal, 'Architecture of ORBCOMM little LEO global satellite system', read 2026-12-21): stowed, a circular disc
about 1 m across and 16 cm deep, about 43 kg, with the panels and antennas folded into it; in orbit two circular panels unfold from
the sides and turn on one axis to follow the Sun (160 W), about 3.6 m end to end with a 2.3 m span across the panel discs, the long
boom being a 2.6 m VHF/UHF gateway antenna. Gunter's Space Page: MicroStar, 40 to 45 kg, two deployable arrays.
READ OFF A PICTURE, LOOKED AT ONLY (ORBCOMM's rendering as Gunter's Space Page prints it; not free, in no file): a gold disc, two
round blue cell panels hinged at its top edge and leaning back, a segmented gold boom from the bottom edge.
OURS (not published): the panels' 0.98 m diameter and 28 degree lean, the boom's two sections and radius, every small fitting.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "orbcomm-og1"
R, T = 0.5, 0.16
GOLD = "#C9A24A"
GOLD_D = "#A9843A"
CELL = "#2A3B8C"
FRAME = "#B9A060"
GREY = "#9AA1AB"
DARK = "#2A2D33"


def build():
    m = Model("orbcomm-og1")
    # the disc: a gold-foil drum with a darker rim band and a pale centre plate on each face
    m.add("disc-foil", "foil", GOLD, frustum((0, -T / 2, 0), (0, T / 2, 0), R, R, 40))
    m.add("disc-rim", "body", GOLD_D, merge([torus((0, y, 0), (0, 1, 0), R, 0.012, 40, 4) for y in (-T / 2, T / 2)]))
    for s in (-1, 1):
        m.add("face-ring", "body", FRAME, disc((0, s * (T / 2 + 0.006), 0), (0, s, 0), 0.36, 32, r_in=0.33))
        m.add("face-plate", "body", GREY, disc((0, s * (T / 2 + 0.003), 0), (0, s, 0), 0.12, 20))
    # the two round panels on short arms from the top edge (-Z), leaning back towards -Y, cells on +Y
    lean = math.radians(28)
    nrm = unit(V(0, math.cos(lean), -math.sin(lean)))
    up = unit(np.cross(nrm, V(1, 0, 0)))
    for s in (-1, 1):
        pc = V(s * 0.62, -0.1, -0.78)
        hinge = V(s * 0.1, 0, -R * 0.96)
        m.add("panel-arm", "body", GREY, rod(hinge, pc - V(s * 0.45, 0, 0), 0.015, 6))
        m.add("panel-hinge", "body", DARK, box(hinge, (0.06, 0.05, 0.05)))
        m.add("panel-back", "body", "#3A3F48", disc(pc - nrm * 0.008, -nrm, 0.49, 32))
        m.add("panel-rim", "body", FRAME, frustum(pc - nrm * 0.008, pc + nrm * 0.004, 0.49, 0.49, 32, caps=False))
        t = []
        for i in range(-4, 5):
            for j in range(-4, 5):
                c = pc + nrm * 0.006 + V(1, 0, 0) * (i * 0.1) + up * (j * 0.1)
                if (i * 0.1) ** 2 + (j * 0.1) ** 2 < 0.43 ** 2:
                    t.append(grid(c, V(1, 0, 0), up, 0.092, 0.092))
        m.add("solar-panel", "solar-panel", CELL, merge(t))
    # the gateway boom from the bottom edge: a base fitting and two ribbed sections
    b0 = V(0, 0, R - 0.01)
    m.add("boom-base", "body", DARK, frustum(b0, b0 + V(0, 0, 0.08), 0.07, 0.06, 12))
    m.add("boom", "body", "#C2A55A", merge([frustum(b0 + V(0, 0, 0.08), b0 + V(0, 0, 1.3), 0.055, 0.05, 10),
                                            frustum(b0 + V(0, 0, 1.36), b0 + V(0, 0, 2.6), 0.045, 0.04, 10)]))
    m.add("boom-bands", "body", GOLD_D, merge([frustum(b0 + V(0, 0, z), b0 + V(0, 0, z + 0.025), 0.07 if z < 1.3 else 0.06, None, 10, caps=False)
                                               for z in [0.2 + 0.12 * k for k in range(10)] + [1.3, 1.45 + 0.12 * 0] + [1.5 + 0.12 * k for k in range(9)]]))
    m.add("boom-joint", "body", DARK, frustum(b0 + V(0, 0, 1.3), b0 + V(0, 0, 1.36), 0.065, 0.065, 10))
    # small subscriber antennas and a GPS patch on the disc's edge
    m.add("whip", "body", "#D9DBD6", merge([rod((s * R * 0.7, 0, R * 0.7), (s * 0.9, 0, 1.05), 0.005, 4) for s in (-1, 1)]))
    m.add("gps", "body", "#E4E6E3", box((0, T / 2 + 0.01, -0.22), (0.08, 0.016, 0.08)))
    return palette(m, {(None, "#3A3F48"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
