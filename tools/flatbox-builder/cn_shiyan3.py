"""Shiyan-3 and Shiyan-4 (2008, 2011), the follow-on Harbin / DFH experimental imaging microsatellites, drawn from a model's photograph.

Metres, the app's axes: the Earth face on +Z, the two fixed panels along X, their cells up and to +Y.

PUBLISHED: Gunter's Space Page (sy-3.htm, one page for SY-3 and SY-4): experimental digital stereo-imaging satellites, "2
deployable fixed solar arrays", 204 kg. GCAT (McDowell, CC BY 4.0): 2008-056A DFHZ / HARB 237 kg, 2011-068B DFHS / HARB 200 kg, bus
"SY", 1.0 m long, 1.0 m across, 3.0 m span, "Box + 2 Pan".
READ OFF PICTURES, LOOKED AT ONLY: the photograph on Gunter's Space Page (sy-3__1.jpg) of a desk model: a near-cubic body of bright
polished metal, a broad dark panel hinged at one upper edge and swung up and out, a second at the opposite edge, and on one face a
cluster of gold parts: a gold box low on the face, gold rods (antennas) and small gold cylinders standing out from it.
OURS (not published): the body 0.9 m cube, the panels 1.0 x 0.8 m tilted up 30 degrees, every gold part's size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import panel, whip, thrusters, sensor, ring, WHITE, GREY, DARK
import cn_clear  # noqa: E402

FILE_ID = "shiyan-3"
B = 0.9
GOLDP = "#C9A24A"
SILV = "#C3C9D0"


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", SILV, box((0, 0, 0), (B, B, B), div=0.3))
    # panel seams on the polished skin
    seams = [box((0, s * (B / 2 + 0.003), 0), (0.01, 0.006, B - 0.02)) for s in (-1, 1)] + [box((s * (B / 2 + 0.003), 0, 0), (0.006, 0.01, B - 0.02)) for s in (-1, 1)]
    m.add("seam", "body", GREY, merge(seams))
    top = B / 2
    # the gold cluster on the -Y face: a box, rods and small cylinders
    f = -B / 2
    m.add("gold-box", "body", GOLDP, box((0.15, f - 0.095, -0.25), (0.35, 0.2, 0.22)))
    rods = [rod(V(x, f, z), V(x, f - 0.32, z + 0.05), 0.012, 6) for x, z in ((-0.25, 0.25), (-0.1, 0.3), (0.05, 0.22), (0.3, 0.15))]
    m.add("gold-rod", "body", GOLDP, merge(rods))
    m.add("gold-can", "body", "#D6B25C", merge([frustum(V(x, f, z), V(x, f - 0.14, z), 0.035, 0.035, 10) for x, z in ((-0.3, -0.05), (-0.15, 0.0), (0.33, -0.05))]))
    m.add("gold-tip", "body", "#D6B25C", merge([lib.sphere(V(x, f - 0.32, z + 0.05), 0.025, 4, 8) for x, z in ((-0.25, 0.25), (-0.1, 0.3), (0.05, 0.22), (0.3, 0.15))]))
    # the Earth face: a camera port pair and a sensor
    m.add("port", "body", DARK, merge([frustum(V(dx, 0.1, top), V(dx, 0.1, top + 0.06), 0.07, 0.07, 14) for dx in (-0.15, 0.15)]))
    m.add("lens", "mirror", "#1A2230", merge([disc(V(dx, 0.1, top + 0.067), (0, 0, 1), 0.05, 14) for dx in (-0.15, 0.15)]))
    sensor(m, V(0.3, -0.3, top), (0, 0, 1), r=0.04)
    whip(m, V(-0.4, 0.4, top), (-0.2, 0.2, 1), 0.4)
    thrusters(m, [V(sx * 0.35, sy * 0.35, -B / 2) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.014)
    ring(m, -B / 2, 0.25, 0.06)
    # THE TWO FIXED PANELS: hinged at the +/-X upper edges, swung out and up 30 degrees
    up = math.radians(30)
    for s in (-1, 1):
        u = V(s * math.cos(up), 0, math.sin(up))
        hinge = V(s * B / 2, 0, top - 0.02)
        panel(m, hinge + u * 0.52, u, (0, s, 0), 1.0, 0.8, (6, 5), cell_col="#1F2A44", frame_col="#2A2D33", back_col="#3A3F48")
        m.add("hinge", "body", GREY, box(hinge, (0.05, 0.5, 0.04)))
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
