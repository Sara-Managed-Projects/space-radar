"""A CAST geostationary satellite of the 10,000 to 12,000 kg class (TJS-11, TJS-20, TJS-23, TJS-25 and Yaogan-41), drawn as A CAST heavy
geostationary satellite, the kind of thing and not any one craft: no picture of these craft is public, so the body follows the one public
photograph of CAST's heaviest published geostationary bus, Shijian-20 (the DFH-5 platform's first flight), in the clean room with its
wings folded.

Metres, the app's axes: +Z the Earth deck, the wings along X, the cells to +Y.

READ OFF A PHOTOGRAPH, LOOKED AT ONLY (all rights reserved; nothing of it is in any file): the photo captioned 'Shijian-20 satellite'
(all the report's photos credited to one photographer) in The Paper's report of 27 Dec 2019 as ifeng.com carries it, the craft standing on its adapter as the fairing comes down:
a wide, nearly square box about as wide as the fairing's inside; the folded wings flat on the two wing walls as dark slabs down to a
band about a sixth of the height above the aft end; in that band a white plate over one half of the wall and small grey boxes beside it.
The upper body, the deck and its antennas are inside the fairing in the photo.
PUBLISHED: McDowell's GCAT (CC BY 4.0): S59020, S66142, S67226, S69474 TJS-11, 20, 23, 25: maker CAST, bus 'TJS11', 10,000 kg, 7.0 m long,
4.0 m across, 30 m over the wings, 'Box+ 2 pan+dish?'; S58582 Yaogan-41: maker CAST, bus 'YG41', 12,000 kg, 40 m over the wings.
China News (30 Dec 2019): the DFH-5 platform, 8-9 t at launch, more than 28 kW, a deployable radiator. CAST via Huanqiu (6 Jan 2020):
electric propulsion pointed by four two-axis vector mechanisms.
OURS (GCAT does not name these craft's bus; that they fly the DFH-5 is this project's reading of their mass): the box's 3.6 x 3.8 x 6.2 m
inside GCAT's 7.0 x 4.0 m; the copper and gold blankets (the photo shows only the folded wings); the deployed wings, two straight wings of
five panels to 34 m (between GCAT's 30 and 40 m); GCAT's 'dish?' drawn as one large reflector on a low tower, two small deck dishes, the
four thrusters' places.
"""
import cn_geokit as k
from cn_geokit import V, palette, FOLDS
import cn_clear  # noqa: E402

FILE_ID = "cast-heavy-form"
SX, SY, SZ = 3.6, 3.8, 6.2
COPPER = "#C27A34"
COPPER_D = "#9A4E2A"


def build():
    m = k.Model(FILE_ID)
    zf = SZ / 2
    k.bus(m, SX, SY, SZ, foil=COPPER, patch=(k.GOLD, COPPER_D), seed=137, rad_tiles=(7, 12), engine_r=(0.1, 0.38, 0.9), ring=0.8)
    k.deck(m, SX, SY, SZ, foil=k.GOLD, omnis=((-1.3, 1.5), (1.3, -1.5)), sensor=(1.2, 1.4))
    # the aft band of the two wing walls (the photo): a white plate over one half, small grey boxes on the other
    zb = -zf + 0.55
    for s in (-1, 1):
        x = s * (SX / 2 + 0.04)
        m.add("band-plate", "body", k.WHITE, k.box(V(x, s * 0.9, zb), (0.03, 1.7, 0.9)))
        m.add("band-box", "body", k.GREY, k.merge([k.box(V(s * (SX / 2 + 0.09), -s * dy, zb + dz), (0.14, 0.3, 0.25)) for dy, dz in ((0.4, 0.15), (1.0, -0.2), (1.4, 0.2))]))
    # GCAT's 'dish?': one large reflector on a low tower at the deck's -Y edge, tilted out (ours); two small dishes on the deck
    m.add("deck-tower", "foil", COPPER_D, k.lib.box((0.0, -1.0, zf + 0.35), (1.6, 1.2, 0.7), crinkle=0.02, seed=7, div=0.3))
    k.small_dish(m, "deck-dish", (0.0, -1.1, zf + 0.7), (0, -0.45, 1), 1.4, post=0.3)
    k.small_dish(m, "deck-dish", (-1.0, 1.1, zf), (-0.2, 0.2, 1), 0.45, post=0.3)
    k.small_dish(m, "deck-dish", (0.9, 1.2, zf), (0.2, 0.25, 1), 0.4, post=0.3)
    # four electric thrusters on two-axis vector mechanisms at the aft corners (as CAST describes for the platform's first flight)
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (SX / 2 - 0.4), sy * (SY / 2 - 0.5), -zf - 0.05)
            m.add("vector-mount", "body", k.GREY, k.merge([k.box(p + V(0, 0, -0.08), (0.22, 0.22, 0.16)), k.box(p + V(0, 0, -0.2), (0.06, 0.3, 0.1))]))
            q = p + V(sx * 0.03, sy * 0.03, -0.25)
            m.add("ion-thruster", "body", k.GREY, k.frustum(q, q + V(sx * 0.04, sy * 0.04, -0.2), 0.14, 0.14, 16, caps=False))
            m.add("ion-grid", "body", k.BLACK, k.disc(q + V(sx * 0.04, sy * 0.04, -0.2), V(sx * 0.04, sy * 0.04, -0.2) / 0.2078, 0.14, 16))
    k.wings(m, SX, 34.0, 5, 3.3, (6, 9), yoke=1.6, xbrace=False)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {**FOLDS})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
