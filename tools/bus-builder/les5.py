"""LES-5 (S02866, 1967-066E), MIT Lincoln Laboratory's UHF experimental satellite, built in models/highorbit-9 (2026-12-22) to its pictures.

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), S02866: 102 kg, 'Length' 1.7 m, 'Diameter' 1.2 m, shape 'Cyl'.
WHAT IS READ OFF PICTURES (LOOKED AT ONLY, nothing of them is in the file): MIT Lincoln Laboratory's history page 'LES' (ll.mit.edu/about/history/les, read 2026-12-22): the photographs 'LES-5 undergoes testing at the Antenna Test Range' and the LES-5 flight unit beside an engineer. A cylinder of many flat sides: a white band at each end with panel seams and small fittings, two broad bands of blue-violet cells between them, a narrow black belt round the middle carrying connectors and red fittings, thin white rings between the bands; the ends open on an inner ring and a central cone; short whiskers (the UHF elements) at both rims.
WHAT IS OURS (ESTIMATED): the 24 sides, the bands' heights (read off the photograph against GCAT's 1.7 m), the whiskers' number and length, the inner cone.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import mast  # noqa: E402


def one_wing(m, x0, s, npn, pl, pw, y=0.0, z=0.0, cells=(4, 6), cell_col=CELL, frame=SILVER_D, back=BLACK):
    """One wing of npn panels from x0 outward along s*X, cells facing +Y (the back box has no +Y face, so nothing is stacked)."""
    gap, th = 0.06, 0.03
    xs = x0
    for i in range(npn):
        xc = xs + s * pl / 2
        m.add("panel-back", "body", back, lib.box((xc, y, z), (pl, th, pw), faces="xXyzZ"))
        el, st = flush_field((xc, y + th / 2, z), (0, 0, 1), (1, 0, 0), pw, pl, cells[0], cells[1], margin=0.03, gap=0.02)
        m.add("cells", "solar-panel", cell_col, el)
        m.add("cell-frame", "body", frame, st)
        if i < npn - 1:
            m.add("hinge", "body", GREY, lib.box((xs + s * (pl + gap / 2), y, z), (gap * 0.8, th * 1.6, pw * 0.9)))
        xs += s * (pl + gap)

FILE_ID = "les-5"
N, R, H = 24, 0.6, 1.7


def band_cells(m, z0, h):
    a = R * math.cos(math.pi / N)
    w = 2 * R * math.sin(math.pi / N)
    for k in range(N):
        th = math.pi * (2 * k + 1) / N
        nrm = (math.cos(th), math.sin(th), 0.0)
        u = (-math.sin(th), math.cos(th), 0.0)
        el, st = flush_field((nrm[0] * a, nrm[1] * a, z0), u, (0, 0, 1), w, h, 1, 7, margin=0.01, gap=0.012)
        m.add("cells", "solar-panel", "#3B3F8C", el)
        m.add("cell-frame", "body", "#C9CDD3", st)


def build(wings=True):
    m = Model(FILE_ID)
    zb, zt = -H / 2, H / 2
    ew = 0.3
    m.add("end-band", "body", "#E8E8E4", lib.frustum((0, 0, zt - ew), (0, 0, zt), R, R, N, caps=False))
    m.add("end-band", "body", "#E8E8E4", lib.frustum((0, 0, zb), (0, 0, zb + ew), R, R, N, caps=False))
    hb = (H - 2 * ew - 0.12) / 2
    band_cells(m, zb + ew + hb / 2, hb)
    band_cells(m, zt - ew - hb / 2, hb)
    m.add("belt", "body", BLANKET_BLACK, lib.frustum((0, 0, -0.06), (0, 0, 0.06), R - 0.015, R - 0.015, N, caps=False))
    m.add("core", "body", BLACK, lib.frustum((0, 0, zb + ew), (0, 0, zt - ew), R - 0.06, R - 0.06, N, caps=False))
    for z in (zb + ew, zt - ew, -0.06, 0.06):
        m.add("ring", "body", WHITE, lib.torus((0, 0, z), (0, 0, 1), R + 0.004, 0.008, N, 4))
    for k in range(6):
        a = k * math.pi / 3 + 0.2
        m.add("fitting", "body", "#C8372D" if k % 2 else "#C9CDD3", lib.box(((R - 0.005) * math.cos(a), (R - 0.005) * math.sin(a), 0.0), (0.04, 0.04, 0.06), R=lib.rot((0, 0, 1), math.degrees(a))))
    for z, sz in ((zt, 1), (zb, -1)):
        m.add("end-ring", "body", "#D9D9D4", lib.disc((0, 0, z), (0, 0, sz), R, N, r_in=R - 0.12))
        m.add("end-inner", "body", "#5A5F68", lib.disc((0, 0, z - sz * 0.25), (0, 0, sz), R - 0.12, N))
        m.add("end-well", "body", "#8F97A3", lib.frustum((0, 0, z - sz * 0.25), (0, 0, z), R - 0.12, R - 0.12, N, caps=False))
        m.add("cone", "body", "#C9CDD3", lib.frustum((0, 0, z - sz * 0.25), (0, 0, z - sz * 0.05), 0.22, 0.06, 16, caps=False))
        for k in range(16):
            a = 2 * math.pi * (k + 0.5) / 16
            c, s = math.cos(a), math.sin(a)
            mast(m, (R * c, R * s, z), ((R + 0.06) * c, (R + 0.06) * s, z + sz * 0.05), r=0.006, col="#B9BEC6", label="whisker")
    return palette(m, {**COMMON_FOLDS})
