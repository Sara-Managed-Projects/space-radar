"""ESPASat (Orbital ATK, now Northrop Grumman): the small geostationary free-flyers USA 285 and USA 286, carried on the EAGLE ESPA
ring of AFSPC-11 (Atlas V, April 2018); one of these is taken to be AFRL's Mycroft.
ILLUSTRATIVE (level 4): no picture of an ESPASat is public; this is a form-factor model of what is published.

Metres, the app's axes: the box's long side along Z (+Z the sensor face, toward the Earth), the one wing along +X with its cells toward
+Y, the separation ring (the ESPA port face) on -X. The origin is the box's centre.

PUBLISHED: GCAT (J. McDowell): "ESPASat 1/2", about 100 kg, a 0.7 x 0.6 m box; Gunter's Space Page (space.skyrocket.de/doc_sdat/
mycroft.htm): Orbital ATK's ESPASat bus, about 100 kg, a deployable solar array, geostationary; satnews (15 April 2018, after Orbital
ATK's release): ESPASat "an affordable GEO bus that can be launched as a secondary payload from an ESPAStar platform"; Mycroft a
separable fly-away space situational awareness experiment (AFRL). The ESPA port is 15 in (381 mm) across (Wikipedia, ESPA ring).
READ OFF PICTURES, LOOKED AT ONLY: Orbital ATK's render of the ESPAStar ring (satnews, "Image of ESPA is courtesy of Orbital ATK"): small
boxy payloads in silver and white blanket mounted radially on the ring's ports; it does not show an ESPASat on its own.
OURS (not published): the blanket tones, the one wing of two 0.6 x 0.55 m panels on a short yoke, the 15 in separation ring on -X,
the sensor head (a camera with a long baffle, as an SSA craft would carry), the patch and whip antennas, the four thrusters, the tracker.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "espasat"
SX, SY, SZ = 0.6, 0.6, 0.7
WHITE = "#E4E6E3"
FRAME = "#8F97A3"
DARK = "#24272E"
CELL = "#22407F"


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (SX - 0.01, SY - 0.01, SZ - 0.01)))
    blanket_box(m, "blanket", (0, 0, 0), (SX, SY, SZ), FOIL_SILVER, faces="yYzZ", seed=3, cut=0.18, crinkle=0.008, panels=(1, 1))
    # the +X and -X faces: white radiator panels (the wing and the ring port leave from them)
    for sx in (-1, 1):
        m.add("radiator", "body", WHITE, box((sx * (SX / 2 + 0.006), 0, 0), (0.012, SY * 0.92, SZ * 0.92)))
        m.add("edge", "body", FRAME, merge([box((sx * (SX / 2), ey * (SY / 2 + 0.03), 0), (0.025, 0.025, SZ)) for ey in (-1, 1)]))
    # -X: the 15 in separation ring (the ESPA port interface)
    m.add("sep-ring", "body", FRAME, frustum((-SX / 2 - 0.01, 0, 0), (-SX / 2 - 0.07, 0, 0), 0.2, 0.19, 24, caps=False))
    m.add("sep-ring", "body", FRAME, torus((-SX / 2 - 0.07, 0, 0), (1, 0, 0), 0.19, 0.012, 24, 4))
    # +Z: the sensor head (a camera with a long black baffle), a star tracker, a patch antenna
    zt = SZ / 2 + 0.01
    m.add("camera", "body", WHITE, box((0.08, 0.05, zt + 0.06), (0.16, 0.16, 0.12)))
    m.add("baffle", "body", DARK, frustum((0.08, 0.05, zt + 0.12), (0.08, 0.05, zt + 0.38), 0.065, 0.085, 14, caps=False))
    m.add("lens", "mirror", "#1A2230", disc((0.08, 0.05, zt + 0.13), (0, 0, 1), 0.06, 14))
    tracker_clear(m, (-0.15, -0.15, zt), (-0.3, -0.4, 1), r=0.03, up=(1, 0, 0))
    m.add("patch", "body", WHITE, box((-0.15, 0.18, zt + 0.01), (0.12, 0.12, 0.02)))
    # -Z: four thrusters at the corners, the tank's dome, two whips
    m.add("tank", "body", FRAME, lathe((0, 0, -SZ / 2), (0, 0, -1), [(0.05 * math.sin(math.pi / 2 * k / 4), 0.14 * math.cos(math.pi / 2 * k / 4)) for k in range(5)], 14))
    m.add("nozzle", "body", DARK, merge([frustum((sx * 0.22, sy * 0.22, -SZ / 2), (sx * 0.22, sy * 0.22, -SZ / 2 - 0.05), 0.01, 0.025, 8, caps=False) for sx in (-1, 1) for sy in (-1, 1)]))
    m.add("whip", "body", WHITE, merge([rod((0.25, sy * 0.28, -SZ / 2), (0.25, sy * 0.45, -SZ / 2 - 0.3), 0.004, 4) for sy in (-1, 1)]))
    # +X: the one deployable wing, two panels on a short yoke
    x0 = SX / 2 + 0.012
    m.add("sada", "body", DARK, frustum((x0, 0, 0), (x0 + 0.06, 0, 0), 0.04, 0.035, 10))
    xe = x0 + 0.25
    m.add("yoke", "body", FRAME, merge([rod((x0 + 0.06, 0, 0), (xe, 0, k * 0.24), 0.01, 4) for k in (-1, 1)] + [rod((xe, 0, -0.26), (xe, 0, 0.26), 0.01, 4)]))
    PL, PW = 0.6, 0.55
    xs = xe + 0.02
    frames, backs, tiles = [], [], []
    for i in range(2):
        xc = xs + PL / 2
        frames.append(box((xc, 0, 0), (PL, 0.02, PW), faces="xXzZ"))
        backs.append(box((xc, 0, 0), (PL, 0.02, PW), faces="y"))
        # NO LAYERS: the +Y face is the frame and the cells cut from one plane (inlay; u = Z, v = X)
        rects = []
        for a in range(3):
            for b in range(4):
                x, z = -PL / 2 + 0.025 + (PL - 0.05) * (b + 0.5) / 4, -PW / 2 + 0.025 + (PW - 0.05) * (a + 0.5) / 3
                hz, hx = ((PW - 0.05) / 3 - 0.01) / 2, ((PL - 0.05) / 4 - 0.01) / 2
                rects.append((z - hz, z + hz, x - hx, x + hx))
        fr, cm = inlay((xc, 0.01, 0), (0, 0, 1), (1, 0, 0), -PW / 2, PW / 2, -PL / 2, PL / 2, [rects])
        frames.append(fr)
        tiles.append(cm)
        xs += PL + 0.03
    m.add("panel-frame", "body", FRAME, merge(frames))
    m.add("panel-back", "body", DARK, merge(backs))
    m.add("solar-panel", "solar-panel", CELL, merge(tiles))
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): FRAME, (None, "#1A2230"): DARK, ("body", "#8E959F"): FRAME})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
