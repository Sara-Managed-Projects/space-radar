"""Shijian-17 (SJ-17, 2016), CAST's geostationary technology satellite: drawn as A CAST geostationary technology satellite, the kind of
thing and not this exact one, for no picture of the craft was found that this project may follow.

Metres, the app's axes: +Z the Earth deck, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0, S41838): maker CAST, bus 'DFH-4?', 3,000 kg (2,500 kg dry), 4.0 m long, 2.0 m across, 10 m over the
wings, 'Box+ 2 pan'. Wikipedia (CC BY-SA, Shijian): communications and debris inspection; it carries a robotic arm.
OURS (not published; no picture followed): the box's 2.0 x 2.0 x 2.8 m inside GCAT's 4.0 m; gold blanket on the east and west walls,
OSR radiators north and south; on the Earth deck a small dish, omnis and an Earth sensor; the robotic arm Wikipedia names, drawn stowed along the deck's +Y edge
(its segments, joints and end tool are ours); two short wings of two panels to GCAT's
10 m; every size and place. No payload is drawn that is not published.
"""
import cn_geokit as k
from cn_geokit import V, palette, FOLDS

FILE_ID = "shijian-17"
SX, SY, SZ = 2.0, 2.0, 2.8
SPAN = 10.0


def build():
    m = k.Model(FILE_ID)
    zf = SZ / 2
    k.bus(m, SX, SY, SZ, foil=k.GOLD, seed=63, rad_tiles=(4, 6), engine_r=(0.08, 0.28, 0.6), ring=0.5)
    k.deck(m, SX, SY, SZ, omnis=((-0.7, -0.75), (0.7, 0.75)), sensor=(0.0, -0.75))
    k.small_dish(m, "deck-dish", (-0.35, 0.3, zf), (-0.2, 0.2, 1), 0.4, post=0.25)
    m.add("deck-box", "foil", k.GOLD_D, k.lib.box((0.45, -0.2, zf + 0.15), (0.6, 0.6, 0.3), crinkle=0.02, seed=4, div=0.2))
    k.flib.tracker(m, V(0.5, -SY / 2 - 0.02, zf - 0.35), (0.2, -1.0, 0.4))
    # the robotic arm, stowed: two white booms with grey joints along the deck's +Y edge, the end tool folded back
    pts = [V(-0.75, 0.75, zf + 0.12), V(0.55, 0.75, zf + 0.2), V(-0.45, 0.6, zf + 0.3)]
    m.add("arm", "body", k.WHITE, k.merge([k.rod(pts[i], pts[i + 1], 0.05, 8) for i in range(2)]))
    m.add("arm-joint", "body", k.GREY, k.merge([k.box(p, (0.14, 0.14, 0.14)) for p in pts]))
    m.add("arm-tool", "body", k.SILVER_D, k.frustum(pts[2], pts[2] + V(-0.2, 0, 0), 0.07, 0.04, 10))
    k.wings(m, SX, SPAN, 2, 1.7, (7, 7), yoke=0.8, sada=0.3)
    return palette(m, {**FOLDS})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
