"""The six unidentified Russian craft of 2026-083 (COSMOS 2609 to 2614). ILLUSTRATIVE: nothing about them is published but GCAT's
numbers; this is a form-factor model of them, and the card says so.

PUBLISHED: GCAT (J. McDowell, CC BY 4.0, satcat.tsv of 2026-12-20): 'Unk 1' to 'Unk 6', maker unknown, 6.3 m long, 2.7 m across, span
6.3 m, shape 'Cyl + 2 Pan', mass about 500 kg. (GCAT gives the same 6.3 x 2.7 m to every Yantar-family craft; with a mass of 500 kg these
are not read here as Yantar craft, and no Yantar file is put on them.)
READ OFF PICTURES: none.
OURS (everything about the look): the cell-clad drum, the silver ends, the two wings' size (each 1.6 m by 2.0 m, so the craft spans
GCAT's 6.3 m), the dish, the nozzles.
"""
import flib  # noqa: F401
from milcom_forms import *  # noqa: F401,F403

FILE_ID = "ru-unk-b"
L, D, SPAN = 6.3, 2.7, 6.3


def build():
    m = Model(FILE_ID)
    drum(m, L, D, seg=32)
    for s in (-1, 1):
        wing(m, s, D / 2, SPAN / 2, 2.0, cells=(5, 6))
    m.add("dish", "body", WHITE, frustum((0.5, 0.0, L / 2), (0.5, 0.0, L / 2 + 0.3), 0.08, 0.45, 20, caps=False))
    raised_disc(m, "patch", "body", WHITE, (-0.6, 0.4, L / 2), (0, 0, 1), 0.2)
    m.add("nozzle", "body", DARK, merge([frustum((x, 0, -L / 2), (x, 0, -L / 2 - 0.25), 0.06, 0.14, 12, caps=False) for x in (-0.5, 0.5)]))
    return finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
