"""Milstar Block II (Milstar-2, flights 3 to 6; USA 157, 164, 169 on the map; Lockheed Martin, launched 1999 to 2003): the Block I
craft of milstar_1.py with the medium-data-rate payload's antennas added. See milstar_1.py's head note for what is published, what
was read off pictures and what is ours; the part this file adds:

PUBLISHED: the MDR antenna coverage subsystem, eight narrow spot beams: two nulling antennas and six distributed user coverage
antennas (Gunter's Space Page; the Space Force fact sheet's "MDR: 2 Nulling, 6 Distributed User Coverage"); GCAT's "Truss + Ant".
READ OFF PICTURES, LOOKED AT ONLY (the US Air Force's painting of Block II, credited USAF on Gunter's Space Page): two gold dishes
hanging on gimbal legs under one of the end boxes.
OURS: the nullers' size (1.1 m) and places, the six user-coverage dishes' size (0.44 m) and places.
"""
import flib
import milstar_1

FILE_ID = "milstar-2"


def build():
    return milstar_1.make(2)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
