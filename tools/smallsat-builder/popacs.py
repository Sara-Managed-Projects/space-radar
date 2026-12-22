"""POPACS (smallsat batch 6, 22 Dec 2026): the Polar Orbiting Passive Atmospheric Calibration Spheres, three 10 cm white aluminium balls
dispensed from a Planetary Systems 3U Canisterized Satellite Dispenser on the first Falcon 9 v1.1 (with CASSIOPE, 29 Sep 2013); POPACS 2
(NORAD 39269) and POPACS 3 (39270) are still in orbit. On the part library of tools/stage-builder/lib.py and `ball()` of
tools/smallsat-builder/calsphere.py.

WHAT MAKES IT POPACS (written down before building, and read off the team's photograph and section drawing):
  1. a small ball, 10 cm across, nothing standing proud of it;
  2. flat white paint (AZ-93), so that amateurs could follow it by telescope;
  3. two machined hemispheres of 1 cm wall closed by a stepped lap joint at the equator: a fine seam line round the middle.
Sizes and sources (read 22 Dec 2026):
  - W. Holemans (Planetary Systems Corp.), R.G. Moore (Project POPACS), J. Kang (US Naval Academy), 'Counting down to the launch of POPACS',
    26th AIAA/USU Conference on Small Satellites, SSC12-X-3, 2012
    (https://rocketlabcorp.com/assets/Uploads/PSC/SSC12-X-3-Counting-Down-to-the-Launch-of-POPACS-Polar-Orbiting-Passive-Atmospheric-Calibration-Spheres.pdf):
    'three 10-cm-diameter, Aluminum spheres, weighing 1, 1.5 and 2 kg, respectively, and painted with AZ-93 white paint'; the shell
    machined 'to a thickness of one cm and a mass of 680 gm from Aluminum 6061-T6'; Figure 1 (three white painted spheres on a tray with a
    ruler), Figure 9 (section: two hemispheres with a stepped joint), Figure 10 (the bare machined hemispheres).
  - Wikipedia 'CASSIOPE' (launch companions): 'each a 10 cm (4 in) white aluminum sphere'. NSSDCA 2013-055E: 'three 10cm diameter
    spherical satellites'. GCAT: POPACS 2 1.5 kg, POPACS 3 2 kg, 0.1 m, maker PSC; POPACS 1 (39268) re-entered 26 Jan 2026.
WHAT IS OURS: the seam's width (1.5 mm) and its pale grey (the painted photograph hardly shows it; the section shows the joint is there),
the paint's shade.
Metres, the app's axes: the seam's axis is Z (a passive ball has no Earth face).
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
from lib import Model  # noqa: E402
import calsphere  # noqa: E402

FILE = "popacs"

WHITE = "#ECEDE9"      # AZ-93 flat white
SEAM = "#B9BDC0"       # the lap joint line

R = 0.10 / 2
SEAM_W = 0.0015


def build():
    m = Model("popacs")
    calsphere.ball(m, R, 18, 28, WHITE, seam=SEAM, seam_w=SEAM_W, role="body", seam_role="body")
    return m
