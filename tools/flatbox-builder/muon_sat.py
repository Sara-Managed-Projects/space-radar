"""A Muon satellite (MuSat-2, 2024; MUSAT-3ALPHA / VanZyl-2, 2025): forge #174 (families). An illustrative form.

PUBLISHED (GCAT, 2026-12-20, CC BY 4.0): both are built by Muon Space on its own bus; MuSat-2 67 kg, MuSat-3 (VanZyl-2, flown for
Hydrosat) 130 kg. No picture of either as flown was used.
DRAWN AS: Muon's Condor-M as its render shows it (firesat.py's bus), with a plain silver instrument block and a dark aperture on the
Earth deck in place of FireSat's imager: the kind of thing, not these exact craft.
"""
import flib
from flib import *  # noqa: F401,F403
from firesat import H, bus

FILE_ID = "muon-sat"


def build():
    m = Model("muon-sat")
    bus(m, body_col="#3A3F48")
    m.add("instrument", "body", "#B9BEC6", box((0, 0, H / 2 + 0.07), (0.3, 0.26, 0.16), faces="xXyYZ"))
    m.add("aperture", "mirror", "#1A2230", disc((0, 0, H / 2 + 0.155), (0, 0, 1), 0.08, 14))
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
