"""Göktürk-2 (TÜBİTAK UZAY and TUSAŞ, 2012), Turkey's high-resolution imaging satellite: forge #174 (families).

PUBLISHED (Wikipedia, Göktürk-2, CC BY-SA 4.0, read 2026-12-22): 400 kg; three solar panels; 2.5 m panchromatic, 10 m multispectral
and 20 m SWIR; launched 18 December 2012 on a Long March 2D.
READ OFF A PHOTOGRAPH, LOOKED AT ONLY (a full-size model on TAI's stand at IDEF 2015, Wikimedia Commons File:TaiIDEF2015_(8).JPG,
CC BY-SA 4.0, by CeeGee; in no file): a six-sided body wrapped in copper-orange blanket; three flat black panels hinged at one end of
alternate faces, swept back; at the other end the camera's short wide black barrel set straight on the body; small white cones and
square sensor windows round the body.
OURS: every size: the body's 0.7 m corner radius and 1.3 m length, the 1.3 x 0.9 m panels and their lean, the barrel's 0.28 m radius.
Shared parts: satreci.py.
"""
import math
import flib
import satreci
from satreci import *  # noqa: F401,F403

FILE_ID = "gokturk-2"
R, HB = 0.7, 1.3
COPPER = ("#C8682C", "#B85A24", "#D47838")


def build():
    m = Model("gokturk-2")
    satreci.body_blanket(m, R, HB, COPPER, seed=40, end_col="#8A4A22")
    satreci.panels(m, R, HB, (0, 2, 4), 1.3, 0.9, 55, (7, 5), cell_col="#15181E", line_col="#2A2E36")
    satreci.camera(m, HB, 0.28, 0.34, 0.0, struts=False)
    ap = R * math.cos(math.pi / 6)
    # white cones at the body's corners of the camera end, standing clear of the blanket
    m.add("cones", "body", "#E6E8EA", merge([frustum(((R + 0.03) * math.cos(t), (R + 0.03) * math.sin(t), HB / 2 - 0.12), ((R + 0.13) * math.cos(t), (R + 0.13) * math.sin(t), HB / 2 - 0.12), 0.04, 0.0, 8)
                                             for t in (math.radians(60), math.radians(180), math.radians(300))]))
    # square sensor windows, each on a block standing off the face
    wins = []
    for i, z in ((1, 0.25), (3, -0.1), (5, 0.3)):
        a = math.radians(30 + 60 * i)
        o, u = V(math.cos(a), math.sin(a), 0), V(-math.sin(a), math.cos(a), 0)
        Rm = np.column_stack([u, V(0, 0, 1), o])
        wins.append(box(o * (ap + 0.045) + V(0, 0, z), (0.16, 0.16, 0.05), Rm, faces="xXyYZ"))
    m.add("sensor-blocks", "body", "#D9DCDF", merge(wins))
    flib.tracker_clear(m, (0.15, -0.3, -HB / 2 - 0.05), (0.3, -0.3, -1), up=(1, 0, 0), r=0.035)
    return satreci.finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
