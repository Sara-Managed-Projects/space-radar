"""CAS500-3 (KARI): forge #174 (families). A science craft on the CAS500 standard bus.

REDRAWN 22 Dec 2026 (the owner's licence rule). THE BUS is read off KARI's own photographs of the CAS500-1 flight model (Korea Open
Government Licence Type 1, Wikimedia Commons, Category:CAS500; credit: Korea Aerospace Research Institute): see cas500.py. It is the
same standard bus (Wikipedia 'CAS500').
PUBLISHED (Wikipedia 'CAS500', read 2026-12-22): launched on Nuri on 26 November 2025; not an Earth-observation craft; three science
instruments: a wide-field camera for auroras, a plasma and magnetic field instrument, and a 3D bioprinter (inside).
THE PAYLOAD IS OUR FORM: no open picture of CAS500-3's payload was found, so its module is drawn as a low eight-sided box in the bus's
copper blanket with a small camera barrel and a short boom with a sensor head; their sizes and places are ours.
"""
import flib
import cas500
from cas500 import *  # noqa: F401,F403

FILE_ID = "cas500-3"


def build():
    m = Model("cas500-3")
    cas500.bus(m, 53)
    ztop = cas500.payload_module(m, 63, height=0.55)
    # the wide-field camera: a short black barrel with a bright lip
    c = V(0.18, 0.12, ztop)
    m.add("camera", "body", "#1E2126", frustum(c, c + V(0, 0, 0.2), 0.1, 0.1, 18, caps=False))
    m.add("camera-lip", "body", SILVER, torus(c + V(0, 0, 0.2), (0, 0, 1), 0.1, 0.012, 18, 4))
    m.add("camera-lens", "mirror", "#0B0E13", disc(c + V(0, 0, 0.17), (0, 0, 1), 0.095, 18))
    # the plasma and field instrument: a box on the deck, a short boom with a sensor head
    m.add("instrument", "body", "#D9D6CC", box((-0.22, -0.2, ztop + 0.08), (0.26, 0.2, 0.16)))
    m.add("boom", "body", SILVER, rod((-0.3, -0.3, ztop + 0.08), (-0.75, -0.75, ztop + 0.25), 0.014, 6))
    m.add("sensor-head", "body", "#2A2D33", box((-0.78, -0.78, ztop + 0.26), (0.08, 0.08, 0.08)))
    cas500.payload_trackers(m, ztop)
    return cas500.finish_palette(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
