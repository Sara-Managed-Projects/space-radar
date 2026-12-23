"""Strela-3 (14F13 / 17F13; NPO PM, later ISS Reshetnev): the Russian military store-and-forward communications satellite of low orbit,
launched in sixes on Tsyklon-3 and later in threes on Rokot; its civil twin is Gonets-D1. Fourteen on the map.

Metres, the app's axes: the cylinder's axis is Z, +Z the Earth end (the two conical spiral antennas, whose beams leave from their tips),
the gravity-gradient boom and its end mass toward the zenith (-Z). The origin is the centre of the body.

PUBLISHED: J. McDowell's GCAT (planet4589.org, CC BY 4.0): 225 kg, body 1.6 m long and 0.8 m across, span 7.0 m, shape "Cyl + Ant";
RussianSpaceWeb (russianspaceweb.com/strela_comsat.html, rodnik.html): passive attitude by a gravity-gradient boom, spiral antennas with
their own deployment mechanism; Strela-3M (Rodnik) and the civil Gonets-D1/Gonets-M are its successors on the same design.
READ OFF PICTURES: OPEN, the maker's Gonets-M craft in the Zheleznogorsk city museum (Wikimedia Commons, 'Zheleznogorsk city museum
49.jpg', CC BY-SA 4.0, and 'Zheleznogorsk city museum interior 110.jpg', CC BY 4.0, MBH): a cylinder clad in cells in a fine grid, cut
by a gold-blanketed band with small boxes in the gap, an open dark ring at the end with a silver hub, orange conical spiral covers on
struts. LOOKED AT ONLY: A. Zak's rendering of Rodnik on RussianSpaceWeb (rodnik_silo_1.jpg): the cell-clad cylinder with its light
band, the long boom to a white pointed end mass, whips off the rim, three orange-and-white striped cones on struts off the Earth end.
Strela-3 carries two cones (the earlier build, kept).
REDRAWN 22 Dec 2026 (the licence rule): the earlier build took its look from pictures on a source this repository no longer uses; the
shape is now checked against the open museum photographs and the Rodnik rendering, and the cones' stripes are orange and white as on
them (black and white before).
OURS (not published): the split of the body by the band, the 16 facets, the cell grid's pitch, the cones' size (base 0.46 m, 0.58 m long)
and their struts, the whips' length, the end mass's size, the boom's length (set so the whole craft spans the published 7.0 m).
"""
import math

import flib
from flib import *  # noqa: F401,F403

FILE_ID = "strela-3"
R = 0.40            # the body's radius (0.8 m across, GCAT)
Z0, Z1 = -0.80, 0.80  # the zenith end, the Earth end (1.6 m long, GCAT)
N = 16              # facets of the cell cladding
BAND = (0.06, 0.20)  # the light band between the two cell sections (z from, to)
CELL = "#23357E"
LINE = "#C4CAD2"
WHITE = "#E6E8E5"
DARK = "#202329"
GREY = "#8F97A3"
GOLD = "#B8913E"
ORANGE = "#D27A33"     # the spiral covers' orange stripes, as on the family's pictures (Gonets-M in the Zheleznogorsk museum, Commons)


def facets(m, z0, z1, rows, label):
    """Cells on the 16 facets between z0 and z1: a silver skin beneath (its lines show between the cells), the cells in a grid."""
    m.add(label + "-skin", "body", LINE, frustum((0, 0, z0), (0, 0, z1), R - 0.006, R - 0.006, N, caps=False))
    rf = (R - 0.006) * math.cos(math.pi / N) + 0.004
    w = 2 * (R - 0.006) * math.sin(math.pi / N)
    h = (z1 - z0) / rows
    tiles = []
    for k in range(N):
        t = 2 * math.pi * (k + 0.5) / N
        nrm, tan = V(math.cos(t), math.sin(t), 0), V(-math.sin(t), math.cos(t), 0)
        for j in range(rows):
            for i in (-1, 1):  # two cells across a facet
                c = nrm * rf + tan * (i * w / 4) + V(0, 0, z0 + h * (j + 0.5))
                tiles.append(grid(c, tan, (0, 0, 1), w / 2 - 0.01, h - 0.012))
    m.add("solar-cells", "solar-panel", CELL, merge(tiles))


def cone_antenna(m, base, axis, rb, length, bands=7):
    """A conical spiral antenna: a cone striped orange and white along its winding (the family's open museum photograph and the maker's
    pictures of its successor), its base a dark disc with light spokes."""
    b, w = V(base), unit(V(axis))
    u, v = lib.frame(w)
    for k in range(bands):
        s0, s1 = length * k / bands, length * (k + 1) / bands
        r0, r1 = rb * (1 - s0 / length), rb * (1 - s1 / length)
        sm = (s0 + s1) / 2
        rm = rb * (1 - sm / length)
        m.add("spiral", "body", WHITE, frustum(b + w * s0, b + w * sm, r0, rm, 16, caps=False))
        m.add("spiral-gap", "body", ORANGE, frustum(b + w * sm, b + w * s1, rm * 0.97, r1, 16, caps=False))
    m.add("spiral-base", "body", DARK, disc(b - w * 0.002, -w, rb, 16))
    m.add("spiral-spoke", "body", LINE, merge([rod(b - w * 0.006, b - w * 0.006 + (math.cos(t) * u + math.sin(t) * v) * rb * 0.95, 0.008, 4)
                                               for t in [2 * math.pi * k / 8 for k in range(8)]]))
    m.add("spiral-hub", "body", GREY, frustum(b - w * 0.03, b - w * 0.002, 0.03, 0.03, 8))


def whip(m, a, d, length, r=0.006, knob=0.016):
    a, d = V(a), unit(V(d))
    m.add("whip-foot", "body", GREY, frustum(a - d * 0.01, a + d * 0.05, 0.022, 0.016, 8))
    m.add("whip", "body", LINE, rod(a + d * 0.05, a + d * length, r, 5))
    m.add("whip-tip", "body", GREY, sphere(a + d * length, knob, 3, 6, axis=tuple(d)))


def build():
    m = Model(FILE_ID)
    # --- the body: two cell sections either side of the band, end rings
    m.add("core", "body", DARK, frustum((0, 0, Z0 + 0.03), (0, 0, Z1 - 0.03), R - 0.03, R - 0.03, N, caps=False))
    facets(m, Z0 + 0.04, BAND[0], 6, "cells-zenith")
    facets(m, BAND[1], Z1 - 0.04, 4, "cells-earth")
    for z in (Z0 + 0.02, Z1 - 0.02):
        m.add("end-ring", "body", LINE, frustum((0, 0, z - 0.025), (0, 0, z + 0.025), R + 0.012, R + 0.012, 32, caps=False))
    # the band: a gold-blanketed gap, a white collar at either edge, small gold boxes round it
    rb = R - 0.018
    for k in range(N):
        t = 2 * math.pi * (k + 0.5) / N
        nrm, tan = V(math.cos(t), math.sin(t), 0), V(-math.sin(t), math.cos(t), 0)
        blanket(m, "band-foil", nrm * rb * math.cos(math.pi / N) + V(0, 0, sum(BAND) / 2), tan, (0, 0, 1),
                2 * rb * math.sin(math.pi / N), BAND[1] - BAND[0], (FOIL_GOLD[0], FOIL_GOLD[1]), seed=k + 2, cut=0.05,
                crinkle=0.006, seams=False, panels=(1, 1))
    for z in BAND:
        m.add("band-collar", "body", WHITE, torus((0, 0, z), (0, 0, 1), R + 0.004, 0.018, 32, 5))
    m.add("band-box", "body", GOLD, merge([box(V(math.cos(t), math.sin(t), 0) * (rb + 0.02) + V(0, 0, sum(BAND) / 2), (0.05, 0.07, 0.06),
                                                np.column_stack([V(math.cos(t), math.sin(t), 0), V(-math.sin(t), math.cos(t), 0), V(0, 0, 1)]))
                                            for t in [2 * math.pi * (k + 0.25) / 8 for k in range(8)]]))

    # --- the zenith end: a dark deck, four cell panels round a silver hub, the boom's canister
    m.add("zenith-deck", "body", DARK, disc((0, 0, Z0), (0, 0, -1), R, 32))
    pan = []
    for k in range(4):
        t0, t1 = 2 * math.pi * k / 4 + 0.12, 2 * math.pi * (k + 1) / 4 - 0.12
        pts = [V(math.cos(t), math.sin(t), 0) * rr + V(0, 0, Z0 - 0.006) for rr, t in ((0.15, t0), (R - 0.04, t0), (R - 0.04, (t0 + t1) / 2), (R - 0.04, t1), (0.15, t1))]
        pan.append(plate(pts, 0.006, (0, 0, -1)))
    m.add("end-cells", "solar-panel", CELL, merge(pan))
    m.add("hub", "body", LINE, frustum((0, 0, Z0), (0, 0, Z0 - 0.09), 0.13, 0.11, 20))
    m.add("hub-ring", "body", GREY, torus((0, 0, Z0 - 0.09), (0, 0, 1), 0.10, 0.012, 20, 4))
    m.add("canister", "body", WHITE, frustum((0, 0, Z0 - 0.09), (0, 0, Z0 - 0.2), 0.055, 0.045, 12))
    # four whips slanting out from the zenith rim
    for k in range(4):
        t = 2 * math.pi * (k + 0.5) / 4
        rr = V(math.cos(t), math.sin(t), 0)
        whip(m, rr * (R + 0.01) + V(0, 0, Z0 + 0.02), rr * 0.55 + V(0, 0, -0.84), 0.62)
    # a whip standing out from the band
    whip(m, V(R + 0.01, 0, sum(BAND) / 2), (1, 0, -0.08), 0.85, knob=0.022)

    # --- the gravity-gradient boom and its end mass (the craft spans 7.0 m, GCAT)
    TIP_E = Z1 + 0.20 + 0.58   # the cones' tips
    ZM = TIP_E - 7.0          # the far end of the end mass
    zb = ZM + 0.34
    m.add("boom", "body", GREY, rod((0, 0, Z0 - 0.2), (0, 0, zb + 0.05), 0.011, 6))
    m.add("boom-collar", "body", LINE, merge([frustum((0, 0, z), (0, 0, z - 0.04), 0.018, 0.018, 6) for z in (Z0 - 0.21, -2.2, -3.6, zb + 0.1)]))
    m.add("end-mass", "body", WHITE, lathe((0, 0, zb + 0.05), (0, 0, -1), [(0.0, 0.0), (0.0, 0.05), (0.03, 0.075), (0.17, 0.08), (0.22, 0.07), (0.39, 0.0)], 16))

    # --- the Earth end: an open dark ring, a gold hub, two small white plates, struts to the two conical spiral antennas
    m.add("earth-deck", "body", DARK, disc((0, 0, Z1 - 0.06), (0, 0, 1), R - 0.03, 32))
    m.add("earth-rim", "body", GOLD, frustum((0, 0, Z1 - 0.02), (0, 0, Z1 + 0.02), R - 0.02, R - 0.02, 32, caps=False))
    m.add("earth-hub", "body", GOLD, frustum((0, 0, Z1 - 0.06), (0, 0, Z1 + 0.01), 0.12, 0.10, 20))
    m.add("earth-hub-ring", "body", DARK, torus((0, 0, Z1 + 0.01), (0, 0, 1), 0.06, 0.012, 16, 4))
    m.add("earth-spokes", "body", GREY, merge([rod((0, 0, Z1 - 0.04), (R * 0.93 * math.cos(t), R * 0.93 * math.sin(t), Z1 - 0.04), 0.008, 4)
                                               for t in [2 * math.pi * (k + 0.5) / 6 for k in range(6)]]))
    for t in (1.9, 4.3):
        c = V(0.27 * math.cos(t), 0.27 * math.sin(t), Z1 + 0.03)
        m.add("plate", "body", WHITE, box(c + V(0, 0, 0.05), (0.09, 0.012, 0.13), np.column_stack([V(-math.sin(t), math.cos(t), 0), V(math.cos(t), math.sin(t), 0), V(0, 0, 1)])))
    for sx in (-1, 1):
        base = V(sx * 0.66, 0, Z1 + 0.2)
        foot = V(sx * (R - 0.02), 0, Z1 - 0.02)
        m.add("cone-strut", "body", GREY, rod(foot, base - V(0, 0, 0.03), 0.013, 6))
        m.add("cone-strut", "body", GREY, rod(foot + V(0, 0, -0.18), base - V(0, 0, 0.03), 0.01, 5))
        m.add("cone-bracket", "body", DARK, box(foot + V(sx * 0.02, 0, -0.08), (0.04, 0.08, 0.2)))
        cone_antenna(m, base, (0, 0, 1), 0.23, 0.58)
    return palette(m, {(None, TAPE): GREY})
