"""Shared build for the column-shaped Gaofen 13 and 14 (gaofen_13.py, gaofen_14.py): forge #174.

An octagonal column in foil (the telescope) whose end faces the Earth (+Z), a wider band near the far end where the two wings come out
along X (cells on +Y), the far deck with its fittings.
"""
import flib
from flib import *  # noqa: F401,F403

DARK = "#2A2D33"


def column(name, foil, band_col, cell, r, length, band, wing, deck_lenses=0, dish=False, side_panel=None, earth_lenses=False, dark_end=None):
    """earth_lenses: the lenses are on the Earth end (+Z) and the band is measured from it; else the band is measured from the far end."""
    e = 1 if earth_lenses else -1
    m = Model(name)
    m.add("column-foil", "foil", foil[0], frustum((0, 0, length / 2), (0, 0, -length / 2), r, r, 8, caps=True))
    m.add("column-seam", "foil", foil[1], frustum((0, 0, 0.2), (0, 0, 0.3), r + 0.01, r + 0.01, 8, caps=False))
    m.add("band", "body", band_col, frustum((0, 0, e * (length / 2 - band[0])), (0, 0, e * (length / 2 - band[1])), r + 0.02, r + 0.02, 8, caps=False))
    if deck_lenses:
        q = ((-0.42 * r, -0.42 * r), (0.42 * r, -0.42 * r), (-0.42 * r, 0.42 * r), (0.42 * r, 0.42 * r))
        m.add("deck-lenses", "foil", foil[2], merge([frustum((x, y, length / 2), (x, y, length / 2 + 0.1), r * 0.3, r * 0.28, 14) for x, y in q]))
        m.add("lens-glass", "mirror", "#1A2230", merge([disc((x, y, length / 2 + 0.105), (0, 0, 1), r * 0.22, 14) for x, y in q]))
    else:
        m.add("aperture", "mirror", "#1A2230", disc((0, 0, length / 2 + 0.005), (0, 0, 1), r * 0.8, 16))
    if dark_end:
        m.add("dark-facets", "body", dark_end, frustum((0, 0, length / 2 - 1.2), (0, 0, length / 2), r + 0.008, r + 0.008, 8, caps=False))
    if dish:
        m.add("dish", "body", "#E4E6E3", frustum((-r - 0.05, -0.3, -length / 2 + 1.2), (-r - 0.25, -0.3, -length / 2 + 1.2), 0.08, 0.3, 16))
    if side_panel:
        m.add("side-radiator", "body", side_panel, box((r * 0.93, 0, -length / 2 + 0.8), (0.02, r * 0.75, 1.1)))
    m.add("antennas", "body", DARK, merge([frustum((x, y, -length / 2), (x, y, -length / 2 - 0.2), 0.025, 0.015, 8) for x, y in ((0.6 * r, 0.5 * r), (-0.6 * r, -0.5 * r))]))
    tracker(m, (0.5 * r, -0.6 * r, -length / 2 - 0.01), (0.3, -0.3, -1), up=(1, 0, 0), r=0.05)
    n, plen, pw = wing
    for s in (-1, 1):
        flib.array_wing(m, s, s * r, n, plen, pw, (12, 14), yoke=0.35, gap=0.04, cell_col=cell, frame_col="#C9CED4", back_col="#3A3F48",
                        line_col="#6A78C8", sada_col=DARK, z=e * (length / 2 - (band[0] + band[1]) / 2), thick=0.03, sada_r=0.1)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})
