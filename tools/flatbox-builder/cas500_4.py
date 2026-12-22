"""CAS500-4 (KARI): forge #174 (families). A wide-area Earth-observation craft on the CAS500 standard bus.

REDRAWN 22 Dec 2026 (the owner's licence rule). THE BUS is read off KARI's own photographs of the CAS500-1 flight model (Korea Open
Government Licence Type 1, Wikimedia Commons, Category:CAS500; credit: Korea Aerospace Research Institute): see cas500.py. It is the
same standard bus (Wikipedia 'CAS500').
PUBLISHED (Wikipedia 'CAS500', read 2026-12-22): a wide-area Earth-observation camera; launched on Falcon 9's Transporter-17 flight on
7 July 2026.
THE PAYLOAD IS OUR FORM: no open picture of CAS500-4's camera was found, so it is drawn as a shorter eight-sided module in the bus's
copper blanket with one round aperture; the aperture's size and place and the module's height are ours.
"""
import flib
import cas500
import cas500_1
from cas500 import *  # noqa: F401,F403

FILE_ID = "cas500-4"


def build():
    m = Model("cas500-4")
    cas500.bus(m, 54)
    ztop = cas500.payload_module(m, 64, height=0.7)
    cas500_1.aperture(m, ztop, r=0.22, well=0.1, x=0.12, y=-0.08)
    cas500.payload_trackers(m, ztop)
    return cas500.finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
