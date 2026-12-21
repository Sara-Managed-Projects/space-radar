"""Gaofen 14 (China's optical stereo-mapping satellites, GAOFEN-14 01 and 02): forge #174. On the shared gaofen_col.py.

Metres, the app's axes for a satellite: the four lenses' deck to the Earth (+Z), the two wings along X, cells on +Y.

PUBLISHED (Gunter's Space Page, read 2026-12-21): about 6 500 kg (marked uncertain there), CAST (marked uncertain), two deployable solar
arrays; optical stereo mapping for large-scale topographic maps and elevation models; launched 6 December 2020 and 26 October 2025 on
CZ-3B from Xichang.
READ OFF A PICTURE, LOOKED AT ONLY (the rendition as Gunter's Space Page prints it; not free, in no file): a tall octagonal column in
gold foil with a pale cyan band near its top; four round lenses set in the end deck (taken as the Earth end); two long single blue wings out of the band.
OURS (not published): every size: the 1.1 m across-flats radius, the 4.2 m length, the 4.5 x 1.6 m wings.
"""
import flib
from gaofen_col import column
from flib import FOIL_GOLD

FILE_ID = "gaofen-14"


def build():
    return column("gaofen-14", FOIL_GOLD, "#9FD3D6", "#3440A8", 1.1, 4.2, (0.15, 1.1), (1, 4.5, 1.6), deck_lenses=4, earth_lenses=True)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
