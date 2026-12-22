"""ILLUSTRATIVE: a CAST geostationary satellite of the 10,000 to 12,000 kg class, for TJS-11, TJS-20, TJS-23, TJS-25 and Yaogan-41, which no
picture shows.

Metres, the app's axes: +Z the Earth deck, the wings along X, the cells to +Y.

THIS DRAWS NO ONE CRAFT. It is a form of the published maker, mass and size, drawn by this project from GCAT's numbers alone; the payloads are
not published (GCAT's 'dish?' carries its own question mark), so only one large folded-back reflector stands for it, marked as ours.
PUBLISHED: McDowell's GCAT (CC BY 4.0): S59020, S66142, S67226, S69474 TJS-11, 20, 23, 25: maker CAST, bus 'TJS11', 10,000 kg, 7.0 m long,
4.0 m across, 30 m over the wings, 'Box+ 2 pan+dish?'; S58582 Yaogan-41: maker CAST, bus 'YG41', 12,000 kg, 7.0 m long, 4.0 m across, 40 m
over the wings, 'Box+ 2 pan?'.
OURS: the box's 3.6 x 3.8 x 6.2 m inside GCAT's 7.0 x 4.0 m, two straight wings of five panels to 34 m (between GCAT's 30 and 40 m), no
crossing struts, the deck's omnis, the low tower and its one reflector. No picture was followed for any of it.
"""
import cn_geokit as k
from cn_geokit import palette, FOLDS
import cn_clear  # noqa: E402

FILE_ID = "cast-heavy-form"


def build():
    m = k.Model(FILE_ID)
    k.geo_form(m, 3.6, 3.8, 6.2, 34.0, 5, 3.3, (6, 9), yoke=1.6, xbrace=False, tower=False, seed=137, foil="#B8913E", dishes=((0.3, 0.32, 0.35),))
    # GCAT's 'dish?': one large reflector on a low tower at the deck's -Y edge, tilted out over the Earth face (ours)
    zf = 3.1
    m.add("deck-tower", "foil", "#9A4E2A", k.lib.box((0.0, -0.9, zf + 0.35), (1.6, 1.2, 0.7), crinkle=0.02, seed=7, div=0.3))
    k.small_dish(m, "deck-dish", (0.0, -1.0, zf + 0.7), (0, -0.45, 1), 1.3, post=0.3)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {**FOLDS})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
