"""NRL Calsphere (smallsat batch 6, 22 Dec 2026): the US Naval Research Laboratory's 14-inch hollow aluminium calibration spheres of
1964-67 that are still in orbit, on the part library of tools/stage-builder/lib.py. This file is the BARE (polished) aluminium finish;
tools/smallsat-builder/calsphere_white.py builds the white-painted one (Calsphere 4A) on `craft()` here. Also the shared `ball()` used by
lcs.py and popacs.py.

WHAT MAKES IT A CALSPHERE (written down before building):
  1. a plain ball 14 inches (0.356 m) across, nothing standing proud of it: no antenna, no cell, no boom (a passive radar target);
  2. bare aluminium that still shines (Calsphere 2 is 1.6 magnitudes brighter than a diffuse ball of its size in 2018 photometry);
  3. two spun hemispheres meeting at one equator: a fine seam line round the middle.
Sizes and finish, with their sources (read 22 Dec 2026):
  - 14-inch diameter: NASA NSSDCA Master Catalog entries 1965-065E (TEMPSAT 1: 'a surveillance calibration, 14-inch in diameter sphere') and
    1965-065H (Calsphere 4A: 'a white, 14-inch diameter sphere'), read through the Internet Archive copy of
    https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=<cospar> (the live catalogue answers 'An error has occurred');
    GCAT (planet4589.org satcat, local copy) gives bus 'NRL 14"', shape 'Sphere', 0.4 m for 900, 902, 1512, 1520 and 2872.
  - masses (not visible): NSSDCA 0.98 kg (Calsphere 1), 9.8 kg (Calsphere 2), 9 kg (TEMPSAT 1), 2 kg (Calsphere 4A), 3.8 kg (SURCAL 159).
  - finish: P. Zimmer, J.T. McGraw, M.R. Ackermann, 'Real-time optical space situational awareness of low-Earth orbit with small telescopes',
    AMOS 2018 (https://amostech.com/TechnicalPapers/2018/Poster/Zimmer.pdf): 'CALSPHERE 2 is smaller, a 0.355-m diameter bare aluminum sphere',
    the surface finish 'is not clear' from the few surviving black-and-white pictures, and their photometry shows Calsphere 2 'is still shiny'.
Pictures: none of a Calsphere was found that we could look at (the AMOS paper says the few that exist are poor copies). So the form is from
published numbers, and honest as such.
WHAT IS OURS: the equatorial seam (spun hemispheres joined at one girth, as Lincoln Laboratory's own calibration sphere was built; NRL's
construction is not described in any source read) and its 4 mm width; the bare finish for Calsphere 1, TEMPSAT 1, SURCAL 159 and
OPS 5712 (P/L 160), where no source read states one (only Calsphere 2's is measured, only Calsphere 4A's is stated: white).
Metres, the app's axes: the seam's axis is Z (a passive ball has no Earth face).
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "nrl-calsphere"

ALU = "#C9CED5"        # bare, polished aluminium (the app's mirror role: metal, smooth)
SEAM = "#8C939C"       # the girth seam, a duller line

R = 0.356 / 2          # 14 inches
SEAM_W = 0.004         # width of the seam band (ours)


def band(r, lat0, lat1, nlat, nlon, axis=(0, 0, 1), c=(0, 0, 0)):
    """The part of a ball of radius r between two latitudes (degrees, -90 .. 90) about `axis`, as a lathe."""
    prof = []
    for k in range(nlat + 1):
        la = math.radians(lat0 + (lat1 - lat0) * k / nlat)
        prof.append((r * math.sin(la), r * math.cos(la)))
    return lib.lathe(V(c), axis, prof, nlon, closed=False)


def ball(m, r, nlat, nlon, skin, seam=None, seam_w=0.0, role="body", seam_role="body", axis=(0, 0, 1), c=(0, 0, 0)):
    """A ball of `nlat` latitude steps pole to pole and `nlon` round, in colour `skin`; with `seam` a flush band of that colour
    `seam_w` wide round the equator, part of the same surface (no plate laid on it, so no depth fight)."""
    if seam is None:
        m.add("skin", role, skin, band(r, -90, 90, nlat, nlon, axis, c))
        return
    half = math.degrees(seam_w / 2 / r)
    n2 = nlat // 2
    m.add("skin", role, skin, band(r, -90, -half, n2, nlon, axis, c))
    m.add("skin", role, skin, band(r, half, 90, n2, nlon, axis, c))
    m.add("seam", seam_role, seam, band(r, -half, half, 1, nlon, axis, c))


def craft(name, skin, role, seam):
    m = Model(name)
    ball(m, R, 24, 32, skin, seam=seam, seam_w=SEAM_W, role=role, seam_role="body")
    return m


def build():
    return craft("nrl-calsphere", ALU, "mirror", SEAM)
