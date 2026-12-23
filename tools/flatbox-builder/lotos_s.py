"""Lotos-S / Lotos-S1 (14F138 / 14F145; TsSKB-Progress bus of the Yantar family, KB Arsenal payload and assembly), the ELINT
component of Russia's Liana naval reconnaissance system; nine on the map (COSMOS 2455, 2502, 2524, 2528, 2549, 2554, 2565, 2570,
2580).

Metres, the app's axes: the stack's axis along Z, the ELINT platform and its cross of lattice arms at +Z (the Earth), the wings
along X, the cells toward +Y. The origin is the stack's middle.

PUBLISHED: GCAT (J. McDowell, planet4589.org, satcat rows of the COSMOS above): 6000-6575 kg, 6.3 m long, 2.7 m across, span 6.3 m,
shape "Cyl + 2 Pan"; the orbit, about 900 km at 67.15 deg (GCAT); the
TsSKB-Progress bus of the Yantar family and KB Arsenal's payload (RussianSpaceWeb, liana.html); RussianSpaceWeb (russianspaceweb.com/liana.html): deployable
panels carrying the ELINT sensors, a propulsion module, a fluid-loop thermal control system.
READ OFF PICTURES, LOOKED AT ONLY (no licence for reuse; nothing of them is in the file): KB Arsenal's render of Lotos-S
(RussianSpaceWeb lotos-s_2.jpg): a stack of white drums, the widest on top with an orange-gold band and two
white domed housings on its far deck, a middle drum with radiators, a cone down to a narrower long lower drum, a strut adapter to a
nadir platform, and from it a cross of four lattice beams with sensor boxes, a rail and small dishes at their ends, a whip; one wing
of four panels a side from the top drum. The Roskosmos line drawing of the Liana sensor section (RussianSpaceWeb id_0001_1.jpg): a
ring frame with a cluster of drum-shaped and conical receiving antennas and a spike under it. TsNIRTI's photograph of the deployable
ELINT panels in test (lotos_payload_1.jpg): four long beams from a central hub, each with sensor blocks along it (red covers on the
ground).
OPEN PHOTOGRAPH, COMPARED WITH: KB Arsenal's model of Lotos-S at MAKS-2021 (Wikimedia Commons, '"Lotos-S" layout on MAKS-2021
airshow.jpg', Kirill Borisenko, CC BY-SA 4.0): the stack of drums widest at the wings' end, the radiator panels round the middle, the
cross of four white lattice arms with boxes at the far end, the two long wings of dark cells; the model is silver and white where the
render shows white drums with an orange-gold band (the render's colours are kept).
REDRAWN 22 Dec 2026 (the licence rule): checked against that photograph and the render on RussianSpaceWeb; no picture from a source this
repository no longer uses is drawn from; the shape is unchanged.
OURS (not published): every section's length and diameter below the 2.7 m top drum, the radiators', thrusters' and housings' sizes,
the horn cluster's layout, the arms' cross-section and sensor blocks (we read GCAT's 6.3 m span as the deployed cross of arms tip to
tip, 3.15 m from the axis), and the wings: four panels of 1.05 x 1.5 m a side, read off the render's proportions (GCAT gives no array
span). The colours are ours, from the render.
"""
import math

import flib
from liana import *  # noqa: F401,F403
import liana

FILE_ID = "lotos-s"


def stack(m, top, lower_len, cross_r=3.15, cross=True):
    """The bus and payload stack from the far deck at z=top down to the nadir cross; returns the platform's z."""
    z = top
    top_deck(m, z)
    # the upper drum, 2.7 m across: white rims, the orange-gold blanket band
    drum(m, z, z + 0.95, R_TOP)
    foil_band(m, z + 0.18, z + 0.72, R_TOP + 0.03, seed=2, panels=4, rows=2, crinkle=0.018)
    ring(m, z + 0.18, R_TOP)
    ring(m, z + 0.72, R_TOP)
    thrusters(m, z + 0.85, R_TOP)
    zw = z + 0.45
    for s in (-1, 1):
        wing(m, s, R_TOP + 0.03, zw)
    z += 0.95
    # the middle drum: radiators round it and a gold band
    drum(m, z, z + 1.3, 1.22)
    radiators(m, z + 0.08, z + 0.8, 1.22, 8, 0.62, start=math.pi / 8)
    foil_band(m, z + 0.88, z + 1.22, 1.245, tones=(GOLD,), seed=3, panels=4, rows=1)
    ring(m, z, 1.25)
    z += 1.3
    # the cone down to the long lower drum
    drum(m, z, z + 0.5, 1.22, r2=0.85)
    ring(m, z + 0.5, 0.85)
    z += 0.5
    drum(m, z, z + lower_len, 0.85, seg=28)
    foil_band(m, z + 0.45, z + 1.05, 0.875, seed=4, panels=4, rows=2)
    for k, a in enumerate((0.3, 2.2, 4.0)):
        n = V(math.cos(a), math.sin(a), 0)
        blanket_box(m, "unit", n * 0.97 + V(0, 0, z + 1.5 + 0.2 * k), (0.24, 0.24, 0.34), (GOLD, AMBER), faces="xXyYzZ", seed=10 + k, cut=0.2, crinkle=0.006, panels=(1, 1))
    m.add("whip", "body", GREY, rod((0.6, -0.6, z + 0.8), (0.6, -0.6, z + lower_len + 0.55), 0.012, 4))
    z += lower_len
    ring(m, z, 0.85)
    # the strut adapter and the nadir platform with its horn cluster
    adapter(m, z, z + 0.35, 0.84, 0.74)
    z += 0.35
    horn_cluster(m, z + 0.06, 0.76)
    if not cross:
        return z
    # the cross of four lattice arms with their sensor blocks, rail and tip dishes
    for k in range(4):
        a = k * math.pi / 2
        d = V(math.cos(a), math.sin(a), 0)
        p0 = d * 0.74 + V(0, 0, z + 0.02)
        p1 = d * (cross_r - 0.2) + V(0, 0, z + 0.02)
        t, u, v = truss_arm(m, p0, p1, 0.22, label="arm")
        L = cross_r - 0.2 - 0.74
        for i in range(4):
            c = p0 + t * (0.35 + (L - 0.5) * i / 3) + V(0, 0, -0.17)
            m.add("sensor-block", "body", DARK, box(c, (0.3, 0.2, 0.12), up_frame(V(0, 0, -1), t)))
            m.add("sensor-face", "body", AMBER, box(c + V(0, 0, -0.065), (0.26, 0.16, 0.01), up_frame(V(0, 0, -1), t), faces="Z"))
        # the rail on posts beside the beam
        rail = [rod(p0 + u * 0.22 + t * (L * j / 4) + V(0, 0, 0.0), p0 + u * 0.22 + t * (L * j / 4) + V(0, 0, -0.28), 0.008, 3) for j in range(5)]
        rail.append(rod(p0 + u * 0.22 + V(0, 0, -0.28), p1 + u * 0.22 + V(0, 0, -0.28), 0.01, 4))
        m.add("rail", "body", SILVER, merge(rail))
        tip = d * cross_r + V(0, 0, z + 0.02)
        m.add("tip-box", "body", WHITE, box(tip - d * 0.1, (0.24, 0.24, 0.24), up_frame(V(0, 0, 1), d)))
        if k % 2 == 0:
            gimbal_dish(m, "tip-dish", tip - d * 0.1 + V(0, 0, 0.12), (0, 0, 1), 0.2, 0.06, arm=0.12, dish_col=WHITE, back_col=SILVER, arm_col=DARK, seg=12)
        else:
            m.add("tip-sphere", "body", WHITE, sphere(tip - d * 0.1 + V(0, 0, 0.24), 0.12, 5, 10))
    # the flat rack of the render on one arm (a sensor table on short legs)
    c = V(0, -1.9, z - 0.42)
    m.add("rack", "body", WHITE, box(c, (0.7, 1.2, 0.03)))
    m.add("rack-leg", "body", SILVER, merge([rod(c + V(sx * 0.3, sy * 0.5, 0), c + V(sx * 0.1, sy * 0.5, 0.3), 0.01, 3) for sx in (-1, 1) for sy in (-1, 1)]))
    return z


def build():
    m = Model(FILE_ID)
    stack(m, -2.83, 2.17)
    m.add("sep-ring", "body", GREY, torus((0, 0, -0.27), (0, 0, 1), 0.86, 0.03, 28, 4))
    return palette(m, {(None, "#9AA1AB"): GREY, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#1A2230"): DARK, (None, "#3A3F48"): DARK,
                       (None, "#2A2D33"): DARK, (None, "#B9BEC6"): SILVER, (None, "#8E959F"): GREY, (None, "#E9EBEE"): WHITE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
