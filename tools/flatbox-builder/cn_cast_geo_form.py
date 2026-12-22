"""ILLUSTRATIVE: a CAST geostationary satellite of the 4,000 to 5,000 kg class (a DFH-4-sized box), for Shijian-23 and Shijian-28, which no
picture shows.

Metres, the app's axes: +Z the Earth deck, the wings along X, the cells to +Y.

THIS DRAWS NO ONE CRAFT. It is a form of the published maker, mass and size; the payloads are not published, so none is drawn (in particular
no communications reflectors: the repository's bus-dfh-4 draws those for the DFH-4 comsats).
PUBLISHED: McDowell's GCAT (CC BY 4.0): S55131 Shijian-23, maker 'CAST?', bus 'DFH-4E?', 5,000 kg; S66549 Shijian-28, maker CAST, bus 'SJ28',
4,000 kg; both 5.0 m long, 2.5 m across, 30 m over the wings, 'Box + 2 Pan'. Gunter's Space Page sj-23 and sj-28: mass '5000 kg ?' (SJ-23),
solar arrays, no bus named.
LOOKED AT ONLY, for the bus family's general look: CAST's renders of the DFH-4 (as in tools/bus-builder/dfh4.py): a big box in gold blanket,
white radiators north and south, two wings of three large panels held off by crossing struts.
OURS: the box's 2.4 x 2.5 x 3.6 m (the DFH-4's), the deck's small dishes, omnis and tower, the panels' 2.5 m width (the length from 30 m).
"""
import cn_geokit as k
from cn_geokit import palette, FOLDS

FILE_ID = "cast-geo-form"


def build():
    m = k.Model(FILE_ID)
    k.geo_form(m, 2.4, 2.5, 3.6, 30.0, 3, 2.5, (8, 12), yoke=1.4, xbrace=True, seed=121,
               dishes=((-0.3, -0.3, 0.5), (0.35, 0.3, 0.3)))
    return palette(m, {**FOLDS})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
