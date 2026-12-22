"""BUFENG-1A and -1B (Bufeng yi hao, 'wind-catcher 1'; smallsat batch, 22 Dec 2026): China's first GNSS-reflectometry (GNSS-R) sea-surface wind
pair, built by CAST (DFH Satellite Co.) for the China Meteorological Administration's typhoon work, launched 5 Jun 2019 on the first sea launch
of a Long March 11 (CZ-11H) from a barge in the Yellow Sea (NORAD 44310 and 44311, 2019-032A and B in CelesTrak's names), on the part library of
tools/stage-builder/lib.py.

ILLUSTRATIVE FORM, NOT PHOTO-MATCHED. No photograph, render or drawing of the craft was found that may be looked at: Wikipedia and Commons
carry none; the mission paper (Remote Sensing 11(24) 3013, CC BY 4.0) has no picture of the satellite; the CAST and Chinese press reports found
show the launch only. So this is an honest form from published numbers and the payload description.
NAME (for the label): 'a small GNSS-reflectometry wind satellite'.
Sizes and facts: GCAT (J. McDowell, satcat.tsv, read 22 Dec 2026): 10 kg each, length 0.3 m, diameter 0.2 m, span 0.3 m, 'Box', maker CAST,
bus 'BF' (GCAT tags them 2019-032C and E and gives NORAD 44312 and 44314: GCAT and CelesTrak disagree on which object is which; this model
fits whatever the app shows as BUFENG 1A/1B). Payload: Jing C. et al., 'Sea Surface Wind Speed Retrieval from the First Chinese GNSS-R Mission:
Technique and Preliminary Results', Remote Sensing 2019, 11(24), 3013, https://www.mdpi.com/2072-4292/11/24/3013 (CC BY 4.0, read 22 Dec 2026):
each platform carries two nadir GNSS-R antennas pointing left and right of the track at 26 degrees, one navigation (zenith) antenna, one auxiliary
antenna, GPS L1 and BeiDou B1, antenna gain >= 14 dBi; 579 km, 45 degrees.
WHAT IS OURS (all of the shape): the box at GCAT's 0.30 x 0.20 x 0.30 m, the body-mounted cells on its four side faces, the two nadir antennas
as white panels of 2 x 2 patches each, tilted 26 degrees to either side of the track on the Earth face (true to the paper's pointing, not to any
picture), the zenith and auxiliary patches, the S-band patch, every size and colour. (The paper's receiver alone may weigh up to 10 kg, so
GCAT's 10 kg is probably low: the true craft may be larger than drawn.)
Metres, the app's axes: Earth face +Z, flight direction +Y, the nadir antennas leaning to +/-X.
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
import cn_kit as K  # noqa: E402

FILE = "bufeng-1"
KIND = "illustrative"
NAME = "a small GNSS-reflectometry wind satellite"

SIZE = (0.30, 0.20, 0.30)
TILT = 26.0
PATCH = "#E8E2D2"       # antenna radomes
TRAY = "#5D636C"        # antenna ground plane


def nadir_antenna(m, s):
    """A flat 2 x 2 patch array (0.13 x 0.17 m) leaning 26 degrees toward s*X, on two posts from the Earth face."""
    sx, sy, sz = SIZE
    n = V(s * np.sin(np.radians(TILT)), 0, np.cos(np.radians(TILT)))
    u = V(np.cos(np.radians(TILT)), 0, -s * np.sin(np.radians(TILT))) * s
    v = V(0, 1, 0)
    if np.dot(np.cross(u, v), n) < 0:
        u = -u
    c = V(s * sx * 0.24, 0, sz / 2 + 0.03)
    R = np.column_stack([u, v, n])
    m.add("ant-tray", "body", TRAY, lib.box(c, (0.13, 0.17, 0.01), R))
    pads = [lib.box(c + u * du + v * dv + n * 0.008, (0.05, 0.06, 0.006), R) for du in (-0.032, 0.032) for dv in (-0.042, 0.042)]
    m.add("ant-patches", "body", PATCH, lib.merge(pads))
    posts = [lib.rod(V(c[0] + s * dx, dy, sz / 2), c - n * 0.004 + V(s * dx, dy, 0) * 0.5, 0.005, 6) for dx in (-0.03, 0.03) for dy in (-0.05, 0.05)]
    m.add("ant-posts", "body", K.ALU, lib.merge(posts))


def build():
    m = Model("bufeng-1")
    sx, sy, sz = SIZE
    for key in "xXyY":
        K.cells_on(m, SIZE, key, 0.042, 0.014)
    K.plain_faces(m, SIZE, "zZ", K.ALU)
    K.rails(m, SIZE, 0.010, K.ALU)
    for s in (-1, 1):
        nadir_antenna(m, s)
    # the Earth face between the antennas: the auxiliary antenna and an S-band patch
    K.patch(m, (0, 0.06, sz / 2), (0, 0, 1), 0.05, col=PATCH, label="aux-patch")
    K.patch(m, (0, -0.06, sz / 2), (0, 0, 1), 0.04, col=K.WHITE, label="s-patch")
    # the zenith face: the navigation antenna (a round radome), a sun sensor, a UHF whip
    m.add("nav-ant", "body", PATCH, lib.frustum((0.05, 0, -sz / 2), (0.05, 0, -sz / 2 - 0.018), 0.04, 0.036, 18))
    m.add("sun-sensor", "body", K.DARK, lib.box((-0.08, 0.04, -sz / 2 - 0.008), (0.03, 0.03, 0.016)))
    K.whip(m, (-sx / 2 + 0.03, -sy / 2 + 0.03, -sz / 2), (-0.3, -0.2, -1), 0.17)
    return m
