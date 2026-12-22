"""HEAD-3A to HEAD-3E (smallsat batch, 21 Dec 2026): the five VDES / AIS / ADS-B microsatellites HEAD Aerospace launched on a
Kuaizhou-1A from Xichang on 14 Aug 2023 (GCAT 2023-121A..E, also Jiaotong-6 to -10; bus WN100 by IMICAS, the CAS Innovation Academy
for Microsatellites), drawn ILLUSTRATIVELY in the HEAD family's form, on the shared parts of tools/smallsat-builder/head_1.py.

NO PICTURE OF THE CRAFT WAS FOUND (21 Dec 2026): not of HEAD-3, not of the WN100 bus, not of its other users (HEAD-2H / Jiaotong-5,
CentiSpace-1 S1, S3..S6). HEAD's own site (head-aerospace.com) now serves a bare web-server page, head-aerospace.eu is an unrelated
blog, the Internet Archive was offline, and the launch coverage (Xinhua, CGTN, China Daily, People's Daily, SatNews, MundoGEO) shows
only the rocket. So this is an honest form from the published numbers, in the look of HEAD's earlier satellite (HEAD-1, whose operator
CAD view and booth model we have): it is NOT photo-matched.

WHAT MAKES IT A HEAD SATELLITE (from HEAD-1's pictures, carried over as the family look):
  1. a long gold-foil box with a pale end module and a star tracker's white sun-shade on that end;
  2. two wings of two panels, each held off its side face by a V of black yoke rods from one hinge bracket;
  3. round white patch-antenna caps on the anti-Earth face;
  4. a splay of VHF whips on the Earth face (AIS / VDES), here with a flat ADS-B / S-band patch plate beside them.
Sizes, published: 40 kg, 0.5 m x 0.2 m, span 2.0 m, 'Box + 2 Pan', 2 deployable solar arrays (GCAT, via KeepTrack's WN100 page, read
21 Dec 2026); payloads VDES, ADS-B and a remote-sensing payload on the same family's HEAD-2H (MundoGEO, 13 Dec 2022, 46 kg); VDES
system (Xinhua, 14 Aug 2023).
WHAT IS OURS (all of the form): the body's 0.2 x 0.5 x 0.22 m (GCAT's 0.5 x 0.2 read as length x width; note GCAT gives the very same
0.5 x 0.2 m and 2.0 m for HEAD-1, whose operator says 876 x 410 x 436 mm, so the figures may be placeholders), the panels' 0.40 x 0.36 m
(to make GCAT's 2.0 m span with HEAD-1's two-panel wings), the yokes, the caps' count (two), the whips' count (four) and length
(0.45 m), the ADS-B / S-band plate, every small part, and the colours (HEAD-1's). The wings are turned about X so the cells face +Y,
the app's convention.
Metres, the app's axes: Earth face (whips) +Z, long axis Y, wings out of +/-X, cells +Y.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
import head_1 as h  # noqa: E402

FILE = "head-wn100"


class P(h.P):
    BX, BY, BZ = 0.20, 0.50, 0.22
    END = 0.13
    PW, PL = 0.40, 0.36
    GAP, YOKE = 0.02, 0.08
    CELLS = (9, 10)
    WHIP_L, WHIPS = 0.45, 4
    CAPS = 2
    DISC_R = 0.045


def earth_plate(m, p):
    """A flat patch plate on the Earth face (ADS-B / S-band), toward the end module; ours."""
    z = p.BZ / 2
    y = -p.BY / 2 + p.END + 0.08
    m.add("patch-plate", "body", h.WHITE, lib.box((0, y, z + 0.005), (0.13, 0.1, 0.01)))
    # the elements sink into the plate and stand 6 mm over it (a 1.5 mm layer fought the plate)
    m.add("patch-elems", "body", h.GOLD_D, lib.merge([lib.box((dx, y + dy, z + 0.012), (0.035, 0.035, 0.008)) for dx in (-0.032, 0.032) for dy in (-0.025, 0.025)]))


def build():
    m = Model("head-wn100")
    h.body(m, P)
    h.star_tracker(m, P)
    h.zenith(m, P)
    h.whips(m, P)
    earth_plate(m, P)
    h.wings(m, P)
    return m
