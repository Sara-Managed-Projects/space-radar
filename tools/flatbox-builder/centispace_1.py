"""CentiSpace-1 S1 to S6, Future Navigation's test satellites on CAS Microspace's WN-100 bus: forge #174 (families).

PUBLISHED (Gunter's Space Page, read 2026-12-21): 97 kg, built by CAS Microspace on its WN-100 bus, two deployable solar arrays;
S1 launched 2018, S3 and S4 in September 2022, S5 and S6 in October 2022 (S2 failed to reach orbit).
READ OFF A PICTURE: see centispace.py; the S1 rendition: a tall box, short wings of three panels, a white camera barrel on a side.
OURS (not published): the 0.46 x 0.42 x 0.86 m box, the panels' 0.5 x 0.32 m, every antenna's size.
"""
import flib
import centispace
from flib import Model

FILE_ID = "centispace-1"


def build():
    return centispace.build(Model("centispace-1"), 0.46, 0.42, 0.86, plen=0.5, pw=0.32, nwing=3, cells=(4, 7), camera=True)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
