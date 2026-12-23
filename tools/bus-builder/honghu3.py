"""Hongqing Technology's Honghu-03 (NORAD 100370, 2026), a test satellite for a broadband constellation, drawn in models/named-1 (2026-12-23) to the
rendering of it that Science and Technology Daily published with its launch report of 2026-08-20 (all rights reserved, LOOKED AT ONLY), made 'renders'.

Metres, the app's axes: +Z the Earth deck, +X the wing axis, -Z the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S100370: 500 kg, Length 1.5 m, Diameter 3.0 m, Span 10.0 m, bus 'HQ', shape 'Box + 2 pan'.
Xinhua and Science and Technology Daily: the 'Chiyu' large flexible wing, the 'Jinwu' argon Hall thruster, the 'Baize' computer; Fiberhome: a
router and two 100G laser terminals on board.
WHAT THE RENDERING SHOWS: a flat, chamfered, silver body; on its far deck four small turreted terminals and three oval ports; a white radiator flap
hinged at one end; a single mast from the far deck to one long flexible wing of many folds, both halves straight out from the mast, with dark end
plates.
WHAT IS OURS (ESTIMATED): the body's thickness (0.3 m) and chamfers, the Earth face's array tiles (the rendering does not show it), the mast's
height (1.1 m), the wing's width (1.2 m) and fold count, the Hall thruster's place, and every small part's size.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tvfam import *  # noqa: F401,F403,E402

FILE_ID = "honghu-3"


def outline(sx, sy, ch):
    """The body's outline in XY: a rectangle sx x sy with two chamfered corners at +X."""
    hx, hy = sx / 2, sy / 2
    return [(-hx, -hy), (hx - ch, -hy), (hx, -hy + ch), (hx, hy - ch), (hx - ch, hy), (-hx, hy)]


def build(wings=True):
    m = Model(FILE_ID)
    sx, sy, t = 3.0, 1.5, 0.3
    pts = outline(sx, sy, 0.45)
    m.add("body", "body", "#C9CDD3", lib.plate([(x, y, 0.0) for (x, y) in pts], t, n=(0, 0, 1)))
    # the Earth face: a flush field of array tiles inside the outline's rectangle part
    el, st = flush_field((-0.22, 0, t / 2 + 0.006), (1, 0, 0), (0, 1, 0), 2.4, 1.36, 8, 4, margin=0.02, gap=0.014)
    m.add("array-tiles", "body", "#2A2C31", el)
    m.add("array-frame", "body", "#9AA1AC", st)
    # the far deck: four terminal turrets (laser heads on yokes), three oval ports, a deck panel field
    zf = -t / 2
    el, st = flush_field((-0.3, 0, zf - 0.006), (1, 0, 0), (0, -1, 0), 2.2, 1.3, 5, 3, margin=0.02, gap=0.01)
    m.add("far-panels", "body", "#DCDFE3", el)
    m.add("far-seams", "body", "#8F97A3", st)
    for (x, y) in ((0.75, 0.38), (0.75, -0.38), (0.25, 0.42), (-0.3, 0.45)):
        m.add("turret-base", "body", "#8F97A3", lib.frustum((x, y, zf - 0.006), (x, y, zf - 0.1), 0.08, 0.07, 12))
        for k in (-1, 1):
            m.add("turret-yoke", "body", "#5A606A", lib.box((x + k * 0.06, y, zf - 0.16), (0.02, 0.06, 0.12)))
        m.add("laser-head", "body", "#2A2C31", lib.frustum((x - 0.045, y, zf - 0.18), (x + 0.045, y, zf - 0.18), 0.045, 0.045, 12))
        m.add("laser-lens", "body", "#3A4E6A", lib.disc((x + 0.051, y, zf - 0.18), (1, 0, 0), 0.03, 10))
    for (x, y) in ((0.5, -0.05), (0.75, -0.05), (1.0, -0.05)):
        m.add("port", "body", "#2A2C31", lib.xf(lib.disc((0, 0, 0), (0, 0, -1), 0.06, 14), R=None, t=(x, y, zf - 0.013)))
    # the mast and its drive
    m.add("mast-foot", "body", "#8F97A3", lib.box((-0.2, 0, zf - 0.05), (0.2, 0.2, 0.08)))
    m.add("mast", "body", "#B9BEC6", lib.rod((-0.2, 0, zf - 0.09), (-0.2, 0, zf - 1.05), 0.045, 8))
    m.add("mast-brace", "body", "#B9BEC6", lib.rod((0.25, 0.0, zf - 0.01), (-0.2, 0, zf - 0.6), 0.02, 6))
    m.add("drive", "body", "#5A606A", lib.box((-0.2, 0, zf - 1.1), (0.24, 0.16, 0.12)))
    # the radiator flap hinged at the -X end, tilted 25 degrees off the body's plane
    flap = lib.xf(lib.box((-0.45, 0, 0), (0.9, 1.2, 0.03)), R=lib.rot("y", -25.0))
    m.add("radiator-flap", "body", WHITE, lib.xf(flap, t=(-sx / 2 - 0.02, 0, -0.02)))
    m.add("flap-hinge", "body", GREY, lib.rod((-sx / 2 - 0.02, -0.55, -0.02), (-sx / 2 - 0.02, 0.55, -0.02), 0.02, 6))
    # the Hall thruster on the +X chamfer's end
    m.add("hall", "body", "#5A606A", lib.frustum((sx / 2 + 0.006, 0, 0), (sx / 2 + 0.1, 0, 0), 0.08, 0.1, 14, caps=False))
    m.add("hall-face", "body", "#9AA1AC", lib.disc((sx / 2 + 0.1, 0, 0), (1, 0, 0), 0.1, 14, r_in=0.045))
    whip(m, (-1.2, -0.6, zf), (-1.2, -0.6, zf - 0.4), r=0.005)
    if wings:
        zw = zf - 1.17
        nf, fw, W = 11, 0.4, 1.2               # each half: eleven folds of 0.4 m, 1.2 m wide
        for s in (-1, 1):
            x0 = -0.2 + s * 0.14
            m.add("root", "body", "#5A606A", lib.box((x0, 0, zw), (0.06, W + 0.1, 0.06)))
            for i in range(nf):
                xc = x0 + s * (0.03 + fw / 2 + i * fw)
                m.add("blanket", "body", "#3A3F48", lib.box((xc, 0, zw), (fw - 0.01, W, 0.012), faces="xXyYZ"))
                el, st = flush_field((xc, 0, zw - 0.006), (0, 1, 0), (1, 0, 0), W, fw - 0.01, 8, 2, margin=0.015, gap=0.01)
                m.add("cells", "solar-panel", CELL, el)
                m.add("cell-frame", "body", SILVER_D, st)
            xe = x0 + s * (0.03 + nf * fw + 0.04)
            m.add("end-plate", "body", "#2A2C31", lib.box((xe, 0, zw), (0.08, W + 0.12, 0.08)))
            for y in (-W / 2 - 0.03, W / 2 + 0.03):
                m.add("edge-rail", "body", "#9AA1AC", lib.rod((x0, y, zw), (xe, y, zw), 0.008, 5))
    return palette(m, {**COMMON_FOLDS})
