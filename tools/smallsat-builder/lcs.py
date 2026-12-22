"""Lincoln Calibration Sphere (smallsat batch 6, 22 Dec 2026): MIT Lincoln Laboratory's 1.1 m hollow aluminium radar calibration spheres,
LCS 1 (NORAD 1361, 1965-034C, Titan IIIA, 1965) and Rigidsphere 2 / LCS 4 (NORAD 5398, 1971-067E, from OV1-21, 1971), on the part library
of tools/stage-builder/lib.py and `ball()` of tools/smallsat-builder/calsphere.py.

WHAT MAKES IT LCS (written down before building, and read off Lincoln Laboratory's photograph of LCS 1 beside a man):
  1. a big plain ball, 1.12 m across, chest-high to a man, nothing standing proud of it;
  2. a mirror finish: the photograph shows the room and the photographer in it;
  3. two spun hemispheres meeting at one girth, held to an inner hoop by 440 countersunk screws, then milled and polished: a fine seam
     line with a ring of flush screw heads round the equator.
Sizes and sources (read 22 Dec 2026):
  - LCS 1: Wikipedia 'Lincoln Calibration Sphere 1' (https://en.wikipedia.org/wiki/Lincoln_Calibration_Sphere_1): 'a hollow sphere 1.12 m
    (3 ft 8 in) in diameter', 34 kg, 'a wall thickness of 3.2 mm', two hemispheres 'fastened to an internal, circumferential hoop by 440
    countersunk screws, then milled and polished', surface roughness under 10 micrometres. NASA NSSDCA 1965-034C (Internet Archive copy):
    'an aluminum sphere used for radar calibration', 34 kg. GCAT: 1.1 m, 34 kg, maker ROHR/MITLL, bus LCS.
  - Rigidsphere 2 (LCS 4): NASA NSSDCA 1971-067E (Internet Archive copy): 'a 1.11-m-diameter rigid aluminum sphere. It was one of seven
    spherical research satellites that were ejected from OV1-21', radar cross section 1 m2, 34 kg. GCAT: 1.0 m, 38 kg?, ROHR/MITLL, LCS.
Picture, looked at only (nothing traced, nothing shipped): 'Lincoln_Calibration_Sphere.jpg' on English Wikipedia (Lincoln Laboratory; fair
use there), https://en.wikipedia.org/wiki/File:Lincoln_Calibration_Sphere.jpg.
WHAT IS OURS: one file for both (1.12 m; Rigidsphere 2's 1.11 m differs by 1 %, and NSSDCA and GCAT give it the same maker and bus); the
seam band's width (8 mm) and its duller shade standing for the line and its 440 screw heads (8 mm apart, too small to draw at map scale);
no lifting lug or separation fitting (none shows in the photograph; how either sphere was held on its carrier is not in any source read).
Metres, the app's axes: the seam's axis is Z (a passive ball has no Earth face).
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
from lib import Model  # noqa: E402
import calsphere  # noqa: E402

FILE = "lincoln-calibration-sphere"

ALU = "#B8BEC6"        # polished aluminium, opaque: a structure part of a light grey, which the app draws as bare metal
                       # (pbr.js bare-metal). Not the mirror role: in a black sky that drew it as a glass bubble.
SEAM = "#8E959E"       # the girth seam and its ring of screw heads

R = 1.12 / 2
SEAM_W = 0.008


def build():
    m = Model("lincoln-calibration-sphere")
    calsphere.ball(m, R, 30, 48, ALU, seam=SEAM, seam_w=SEAM_W, role="body", seam_role="body")
    return m
