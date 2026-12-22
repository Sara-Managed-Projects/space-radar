"""Shijian-9B (2012), the DFH / SAST small technology satellite on the CAST-100 bus carrying a long-wave infrared camera, drawn from
its published drawing.

Metres, the app's axes: the Earth face (the camera) on +Z, the one wing along +X, its cells to +Y.

PUBLISHED: Gunter's Space Page (sj-9b.htm): about 260 kg, bus CAST-100, a long-wave infrared (LWIR) camera with a Stirling
cryocooler as its technology payload, "Deployable solar array". GCAT (McDowell, CC BY 4.0), 2012-056B: DFHZ, bus CAST-100, 260 kg,
1.5 m long, 1.9 m across, 4.0 m span, "Box + 1 Pan?".
READ OFF PICTURES, LOOKED AT ONLY: the CAD drawing on Gunter's Space Page (sj-9b__1.jpg, credited DFHSat): a grey box; on the
far face a round disc and a cone; on one side two small sensor heads and a white horn; under the box (the Earth side) a smaller
grey box carrying a camera barrel and its cooler; ONE wing of four panels out of one side on a short yoke, angled up from the body.
The drawing's orange, yellow, green and magenta are a CAD drawing's part colours, not the craft's (no photograph is public): those parts
are drawn in neutral greys and black here.
OURS (not published): the body 1.0 x 1.0 x 0.9 m, the panels 0.64 x 0.6 m and the wing's 20 degree angle, every part's size.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import panel, whip, thrusters, sensor, ring, WHITE, GREY, DARK

FILE_ID = "shijian-9b"
B = 1.0
BZ = 0.9
BODY = "#A9B0B9"
DISC = "#C5CCD6"      # neutral: the drawing's colours are CAD part colours (head note)
CONE = "#8F97A3"
HEAD = "#1E2126"
CAMERA = "#2A2D33"
COOLER = "#B9BEC6"


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", BODY, box((0, 0, 0), (B, B, BZ)))
    m.add("seam", "body", GREY, merge([box((s * (B / 2 + 0.003), 0, 0), (0.006, B - 0.1, 0.012)) for s in (-1, 1)] + [box((0, s * (B / 2 + 0.003), 0), (B - 0.1, 0.006, 0.012)) for s in (-1, 1)]))
    # the anti-Earth face (-Z): the disc and the cone
    bot = -BZ / 2
    m.add("disc", "body", DISC, frustum(V(0, 0.05, bot), V(0, 0.05, bot - 0.06), 0.3, 0.3, 24))
    m.add("disc-rim", "body", CONE, torus(V(0, 0.05, bot - 0.06), (0, 0, -1), 0.3, 0.02, 24, 4))
    m.add("cone", "body", CONE, frustum(V(-0.35, -0.3, bot), V(-0.35, -0.3, bot - 0.2), 0.03, 0.08, 12, caps=False))
    # the sensor side (+Y... -X): two sensor heads and a white horn
    m.add("sensor-head", "body", HEAD, merge([frustum(V(-B / 2, y, z), V(-B / 2 - 0.12, y, z + 0.05), 0.05, 0.06, 10) for y, z in ((-0.25, 0.1), (0.1, 0.25))]))
    m.add("horn", "body", WHITE, frustum(V(-B / 2, -0.3, -0.15), V(-B / 2 - 0.18, -0.35, -0.15), 0.04, 0.09, 12, caps=False))
    # the Earth side: the camera's grey box and the camera barrel with its cooler
    top = BZ / 2
    cb = V(0.15, -0.15, top + 0.22)
    m.add("cam-box", "body", BODY, box(cb, (0.5, 0.45, 0.44)))
    m.add("camera", "body", CAMERA, frustum(cb + V(0.05, 0.0, 0.22), cb + V(0.05, 0.0, 0.52), 0.13, 0.13, 16))
    m.add("camera-lens", "mirror", "#1A2230", disc(cb + V(0.05, 0.0, 0.527), (0, 0, 1), 0.1, 16))
    m.add("cooler", "body", COOLER, box(cb + V(-0.17, 0.12, 0.32), (0.12, 0.12, 0.22)))
    m.add("cooler-fin", "body", GREY, merge([box(cb + V(-0.17, 0.12, 0.24 + 0.04 * k), (0.18, 0.18, 0.01)) for k in range(4)]))
    whip(m, V(0.42, 0.42, top), (0.2, 0.2, 1), 0.4)
    sensor(m, V(-0.3, 0.3, top), (0, 0, 1), r=0.04)
    thrusters(m, [V(sx * 0.42, sy * 0.42, bot) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.014)
    # THE WING: one wing of four panels out of +X, angled up 20 degrees, cells up and to +Y
    a = math.radians(20)
    u = V(math.cos(a), 0, math.sin(a))
    x0 = V(B / 2, 0, 0.1)
    m.add("sada", "body", DARK, frustum(x0, x0 + V(0.1, 0, 0), 0.06, 0.05, 10))
    m.add("yoke", "body", DARK, merge([rod(x0 + V(0.1, 0, 0), x0 + V(0.1, 0, 0) + u * 0.25 + V(0, 0, k * 0.25), 0.014, 5) for k in (-1, 1)]))
    p0 = x0 + V(0.1, 0, 0) + u * 0.25
    for i in range(4):
        panel(m, p0 + u * (0.33 + i * 0.67), u, V(math.sin(a), 0, -math.cos(a)), 0.64, 0.6, (5, 4))
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
