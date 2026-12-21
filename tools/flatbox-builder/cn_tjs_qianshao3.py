"""TJS-1, TJS-4 and TJS-9 (Tongxin Jishu Shiyan, 'communications technology test'; called Qianshao-3 with a question mark by Gunter's
Space Page), CAST's geostationary craft of 2015, 2019 and 2021.

Metres, the app's axes: +Z the Earth deck, the wings along X, the cells to +Y.

PUBLISHED: maker CAST, about 4,000 kg, two deployable arrays (Gunter's Space Page tjs-1, which lists TJS 1, 4 and 9 as one series; its
application 'SIGINT ?'); McDowell's GCAT (CC BY 4.0, S40892, S44637, S50574): maker CAST, bus 'DFH-4?', 4,000 kg, 5.0 m long, 2.5 m across,
32 m over the wings, 'Box+ 2 panels +dish'.
READ OFF PICTURES, LOOKED AT ONLY: the CCTV still of TJS-4 on Gunter's Space Page tjs-1 (tjs-4__1, captioned 'main reflector not
deployed', copyright held by its owner): a tall box in bright gold blanket, one wall a white radiator; beside the box a long dark-green
cylinder (the main reflector, stowed); under the box a cluster of white upright rods (helical antennas); a black-capped antenna on the
deck; two wings of three panels.
OURS (not published): the box's 2.4 x 2.5 x 3.6 m (a DFH-4-sized box, GCAT 'DFH-4?'), the stowed reflector's 0.7 x 3.4 m, the rods' number
and size, the panels' 2.4 m width (the length from the 32 m span). The main reflector is drawn stowed, as the only picture shows it: its
deployed size and shape are not published.
"""
import cn_geokit as k
from cn_geokit import V, palette, FOLDS, GOLD

FILE_ID = "tjs-qianshao-3"
SX, SY, SZ = 2.4, 2.5, 3.6
SPAN = 32.0
GREEN = "#4A5A3A"
GREEN_D = "#36432B"


def build():
    m = k.Model(FILE_ID)
    zf = SZ / 2
    k.bus(m, SX, SY, SZ, foil=k.GOLD_L, patch=(GOLD, k.GOLD_D), seed=71, rad_tiles=(5, 8), engine_r=(0.09, 0.32, 0.7), ring=0.6)
    k.deck(m, SX, SY, SZ, omnis=((-0.9, 0.95), (0.9, 0.95)), sensor=(-0.5, -0.9))
    # the black-capped antenna on the deck
    m.add("deck-mast", "body", k.GREY, k.frustum((0.2, 0.1, zf), (0.2, 0.1, zf + 0.35), 0.18, 0.15, 16))
    m.add("deck-cap", "body", k.BLACK, k.frustum((0.2, 0.1, zf + 0.35), (0.2, 0.1, zf + 0.6), 0.3, 0.22, 18))
    # the main reflector, stowed: a long dark-green cylinder on brackets beside the west wall, its feed tower beside it
    yc = -(SY / 2 + 0.45)
    m.add("stowed-reflector", "foil", GREEN, k.frustum((0.3, yc, -zf - 0.6), (0.3, yc, zf - 0.3), 0.42, 0.42, 20))
    m.add("stowed-reflector-band", "body", GREEN_D, k.merge([k.frustum((0.3, yc, z), (0.3, yc, z + 0.08), 0.44, 0.44, 20, caps=False) for z in (-1.8, -0.6, 0.6)]))
    m.add("stowed-reflector-cap", "body", k.SILVER_D, k.disc((0.3, yc, zf - 0.29), (0, 0, 1), 0.4, 20))
    m.add("reflector-bracket", "body", k.SILVER_D, k.merge([k.box((0.3, -(SY / 2 + 0.03 + 0.012), z), (0.25, 0.06, 0.2)) for z in (-1.2, 0.0, 1.1)] +
                                                         [k.rod((0.3, -SY / 2, z), (0.3, yc + 0.4, z), 0.03, 5) for z in (-1.2, 0.0, 1.1)]))
    # the helical antennas: white upright rods under a plate at the aft end of the east wall
    m.add("helix-plate", "body", k.SILVER_D, k.box((0.0, SY / 2 + 0.35, -zf + 0.1), (1.6, 0.7, 0.05)))
    rods = []
    for i in range(5):
        for j in range(2):
            p = V(-0.64 + 0.32 * i, SY / 2 + 0.17 + 0.35 * j, -zf + 0.08)
            rods.append(k.frustum(p, p + V(0, 0, -1.1), 0.06, 0.05, 8))
    m.add("helix", "body", k.WHITE, k.merge(rods))
    k.wings(m, SX, SPAN, 3, 2.4, (8, 12), yoke=1.4, sada=0.4, xbrace=True)
    return palette(m, {**FOLDS, (None, GREEN_D): k.BLACK})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
