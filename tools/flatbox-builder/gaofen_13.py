"""Gaofen 13 (China's geostationary Earth-observation satellites, GAOFEN-13 01 and 02): forge #174. On the shared gaofen_col.py.

Metres, the app's axes for a satellite: the column's open end to the Earth (+Z), the two wings along X, cells on +Y.

PUBLISHED (Gunter's Space Page, read 2026-12-21): 4 600 kg, geostationary at 117.9 degrees east, two deployable solar arrays; thought
there to be an improved Gaofen 4 with a much larger optical system; CAST (marked uncertain); launched 11 October 2020 and 17 March 2023
on CZ-3B from Xichang.
READ OFF A PICTURE, LOOKED AT ONLY (the rendition as Gunter's Space Page prints it, a frame from a television broadcast; not free, in no
file): a long octagonal column in orange-gold foil with dark facets toward its open end; a silver panel on one side near the top; a
small white dish; two single dark-blue wings out of the upper part.
OURS (not published): every size: the 1.2 m radius, the 5.0 m length, the 3.2 x 1.5 m wings.
"""
import flib
from gaofen_col import column

FILE_ID = "gaofen-13"
ORANGE = ("#D08A3A", "#BF7A30", "#DC9A4C")


def build():
    return column("gaofen-13", ORANGE, "#C27A34", "#34386E", 1.2, 5.0, (0.3, 1.5), (1, 3.2, 1.5), dish=True, side_panel="#C3C9D0", dark_end="#5A4A3C")


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
