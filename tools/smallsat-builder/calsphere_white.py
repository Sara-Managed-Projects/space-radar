"""NRL Calsphere, white (smallsat batch 6, 22 Dec 2026): the one 14-inch NRL calibration sphere a source calls white, Calsphere 4A
(NORAD 1520, 1965-065H), built on `craft()` of tools/smallsat-builder/calsphere.py (read its docstring for the family, sizes and sources).

Source of the finish (read 22 Dec 2026): NASA NSSDCA Master Catalog 1965-065H, 'It was a white, 14-inch diameter sphere' (Internet Archive
copy of https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1965-065H, captured 24 May 2024).
WHAT IS OURS: the paint's shade (a flat white), the equatorial seam drawn as a pale grey line (calsphere.py says why it is there at all).
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import calsphere  # noqa: E402

FILE = "nrl-calsphere-white"

WHITE = "#E4E6E8"      # flat white paint
SEAM = "#B7BCC2"       # the girth seam


def build():
    return calsphere.craft("nrl-calsphere-white", WHITE, "body", SEAM)
