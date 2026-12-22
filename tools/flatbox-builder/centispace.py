"""Future Navigation's CentiSpace navigation-augmentation satellites, shared by centispace_1.py and centispace_2.py: forge #174,
REDRAWN 22 Dec 2026.

Metres, the app's axes for a satellite: the navigation antennas on the Earth face (+Z), the two wings along X with their cells on +Y.

NO PICTURE: no open picture of these craft was found, and none on reachable operator or maker pages. This is OUR OWN ILLUSTRATIVE
FORM of a small navigation-augmentation satellite of GCAT's envelope (1.0 m long, 0.5 m across, 2.0 m span, a box and two panels):
tools/flatbox-builder/cn_smallsat.py nav_smallsat, an L-band patch array round a GNSS choke ring on the Earth face, a GNSS receive
patch on the sky end, two wings of two panels. The card names it as a kind ('a CentiSpace navigation satellite').
"""
import cn_smallsat


def build(m, seed=1):
    # GCAT: 1.0 m long, 0.5 m across, 2.0 m span: a 0.5 x 0.5 x 1.0 m box (its length along Z), two wings of two 0.19 x 0.5 m panels
    cn_smallsat.nav_smallsat(m, 0.5, 0.5, 1.0, wings=2, plen=0.19, pw=0.5, seed=seed)
    return m
