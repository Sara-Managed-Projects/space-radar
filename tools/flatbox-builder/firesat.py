"""FireSat (Muon Space for Earth Fire Alliance): forge #174 (families).

PUBLISHED (Muon Space, read 2026-12-22): the operational FireSats are "built on Muon's Condor-M platform" (press release of
7 July 2026: the first three, on Transporter-17); Condor-M's bus is 100 kg and carries up to 60 kg of payload; FireSat's payload is a
six-channel multispectral infrared imager. No size is published.
LOOKED AT ONLY (Muon's render of Condor-M on its spacecraft page; in no file): a dark open-frame box, a grid of square elements on one
face and slatted radiators on another, the separation ring on the deck away from the Earth, a gold-wrapped faceted payload with a
teal lens on the Earth deck, two long wings of four panels each with gold frames and white strips, out along one line.
OURS: every size (scaled by eye from the render). FIRESAT 0, the 2025 protoflight, is routed here too: no picture of it as flown
was found, so it wears the operational craft's shape.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "firesat"
B = 0.6          # the body's side (X, Y); +Z to the Earth
H = 0.55         # the body's height
WL, WW = 1.3, 0.36   # one wing's length and width


def bus(m, body_col="#2A2D33"):
    """Condor-M as Muon draws it: the body, its faces, the separation ring and the two wings (vindler.py shares it)."""
    m.add("body", "body", body_col, box((0, 0, 0), (B, B, H)))
    # +X face: a grid of square elements; +Y face: slatted radiators
    el, st = flush_field((B / 2 + 0.006, 0, -0.02), (0, 1, 0), (0, 0, 1), 0.34, 0.34, 6, 6, margin=0.02, gap=0.012)
    m.add("grid-elements", "body", "#B9BEC6", el)
    m.add("grid-frame", "body", "#5A5F68", st)
    m.add("radiator-slats", "body", "#C9CED4", merge([box((0, B / 2 + 0.012, -H / 2 + 0.08 + k * 0.055), (B - 0.08, 0.016, 0.02)) for k in range(8)]))
    m.add("frame-rails", "body", "#4A4F58", merge([rod((sx * (B / 2 + 0.004), sy * (B / 2 + 0.004), -H / 2), (sx * (B / 2 + 0.004), sy * (B / 2 + 0.004), H / 2), 0.012, 4)
                                                   for sx in (-1, 1) for sy in (-1, 1)]))
    # equipment boxes on -X and -Y
    m.add("equipment", "body", "#5A5F68", merge([box((-B / 2 - 0.02, y, -0.12), (0.06, 0.16, 0.2)) for y in (-0.15, 0.15)] + [box((0.1, -B / 2 - 0.02, 0.12), (0.24, 0.06, 0.18))]))
    m.add("equipment-gold", "foil", flib.FOIL_GOLD[1], box((-0.14, -B / 2 - 0.025, -0.12), (0.18, 0.07, 0.2)))
    # the separation ring on the sky deck (-Z)
    m.add("sep-ring", "body", "#C9CED4", frustum((0, 0, -H / 2 - 0.005), (0, 0, -H / 2 - 0.05), 0.2, 0.2, 24, caps=False))
    m.add("sep-ring-lip", "body", "#9AA1AB", disc((0, 0, -H / 2 - 0.05), (0, 0, -1), 0.22, 24, 0.17))
    wings(m)


def build():
    m = Model("firesat")
    bus(m)
    # the imager: a gold-wrapped faceted block with a teal lens, on the Earth deck (+Z)
    m.add("imager", "foil", flib.FOIL_GOLD[0], frustum((0, 0, H / 2), (0, 0, H / 2 + 0.16), 0.2, 0.17, 8))
    m.add("imager-lens", "mirror", "#2E8C8A", disc((0, 0, H / 2 + 0.165), (0, 0, 1), 0.1, 16))
    m.add("lens-hood", "body", "#2A2D33", frustum((0, 0, H / 2 + 0.16), (0, 0, H / 2 + 0.2), 0.115, 0.115, 16, caps=False))
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


def wings(m):
    m.add("gps-patch", "body", "#E8E6DE", box((0.18, -0.18, -H / 2 - 0.015), (0.1, 0.1, 0.02)))
    # two wings of four panels along +-X at the sky edge, cells to the sky (-Z)
    zw = -H / 2 + 0.03
    for s in (-1, 1):
        x0 = s * (B / 2 + 0.06)
        m.add("wing-hinge", "body", "#4A4F58", rod((s * B / 2, 0, zw), (x0, 0, zw), 0.015, 5))
        for k in range(4):
            cx = x0 + s * (WL / 8 + k * WL / 4)
            c = V(cx, 0, zw)
            m.add("wing-back", "body", "#3A3F48", box(c + V(0, 0, 0.008), (WL / 4 - 0.01, WW, 0.014), faces="xXyYZ"))
            el, st = flush_field(c, (1, 0, 0), (0, -1, 0), WL / 4 - 0.01, WW, 2, 4, margin=0.015, gap=0.01)
            m.add("wing-cells", "body", "#1C2236", el)
            m.add("wing-frame", "foil", "#C9A24A", st)
            if k % 2 == 1:
                m.add("wing-strip", "body", "#E2E4E6", box(c + V(0, 0, -0.004), (0.05, WW * 0.7, 0.004), faces="z"))


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
