"""a Tianqi IoT satellite: Tianqi 12 and 16 to 40 in today's catalogue (TIANQI-12, -16 ... -40), Guodian Gaoke's store-and-forward IoT constellation; forge #174, REDRAWN 22 Dec 2026.

Metres, the app's axes for a satellite: the UHF helix to the Earth (+Z), cells on the four long sides.

PUBLISHED (GCAT, J. McDowell, CC BY 4.0, read 2026-12-22): Tianqi Xingzuo, maker ASES, StarLightB bus, 40 kg, 0.5 m long, 0.3 m
across, no deployed panels ('Box'). Operator and role: Guodian Gaoke's low-orbit IoT data-relay constellation (news reports, facts only).
NO PICTURE: no open picture of these craft was found, and none on the operator's or maker's pages; this is OUR OWN DRAWING of a 40 kg
IoT satellite of that size (tools/flatbox-builder/cn_smallsat.py iot_box), and the card says it is the kind of thing, not this one.
OURS: every part and colour inside GCAT's envelope: the 0.3 x 0.3 x 0.5 m box, the helix, the patches, the whips.
"""
import flib
import cn_smallsat
from flib import Model

FILE_ID = "tianqi"


def build():
    m = Model("tianqi")
    cn_smallsat.iot_box(m, 0.3, 0.3, 0.5, seed=4)
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
