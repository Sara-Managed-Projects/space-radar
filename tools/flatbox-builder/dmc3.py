"""DMC3 / TripleSat (SSTL for DMCii / 21AT, 2015) and SSTL S1-4 (2018), on SSTL's SSTL-300S1 platform: forge #174 (families).

PUBLISHED (SSTL's DMC3/TripleSat page, read 2026-12-22): three SSTL-300S1 platforms, 440 kg, 1 m imagery, 45 degree off-pointing,
launched 10 July 2015 on PSLV-XL into a 650 km sun-synchronous orbit; SSTL S1-4 (2018) is the same platform. No size is published.
LOOKED AT ONLY (SSTL's photograph of the three in its clean room; in no file): a square box with solar cells on its side faces and no
wing; on its top deck the imager's tall barrel wrapped in gold blanket, flaring a little at its foot, with a white rim at its mouth;
small units round the barrel's foot; the adapter under the box.
OURS: every size (scaled by eye from the photograph: the box about 1.0 m, the barrel about 1.5 m tall); the units on the deck.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "dmc3"
B, HB = 1.0, 1.05        # the box's side and height; +Z to the Earth (the barrel's mouth)
HT = 1.5                 # the barrel's height above the deck


def crinkled_barrel(z0, z1, rad, nseg=28, nring=9, seed=3):
    """A turned barrel whose radius wanders a little with angle and height (gold blanket), cut into bands of three tones."""
    rng = [z0 + (z1 - z0) * k / (nring - 1) for k in range(nring)]
    th = [2 * math.pi * i / nseg for i in range(nseg)]
    def p(k, i):
        z = rng[k]
        r = rad(z) * (1 + 0.025 * math.sin(5 * th[i] + 3.1 * z + seed) + 0.018 * math.sin(11 * th[i] - 6.3 * z))
        return (r * math.cos(th[i]), r * math.sin(th[i]), z)
    bands = [[], [], []]
    for k in range(nring - 1):
        for i in range(nseg):
            j = (i + 1) % nseg
            tone = (k + (i // 4)) % 3
            bands[tone].append(quad(p(k, i), p(k, j), p(k + 1, j), p(k + 1, i), 1, 1))
    return [merge(b) for b in bands]


def build():
    m = Model("dmc3")
    # the box: silver edges, cells flush on all four side faces
    m.add("box", "body", "#B9BEC6", box((0, 0, 0), (B, B, HB)))
    for n, u in (((1, 0, 0), (0, 1, 0)), ((-1, 0, 0), (0, -1, 0)), ((0, 1, 0), (-1, 0, 0)), ((0, -1, 0), (1, 0, 0))):
        c = V(n) * (B / 2 + 0.006)
        el, st = flush_field(c, u, (0, 0, 1), B - 0.06, HB - 0.08, 4, 6, margin=0.02, gap=0.012)
        m.add("cells", "body", "#1C2236", el)
        m.add("cell-frame", "body", "#5A5F68", st)
    # the imager's barrel in gold blanket on the Earth deck (+Z), flaring at its foot
    z0, z1 = HB / 2 - 0.01, HB / 2 + HT
    rad = lambda z: 0.36 + 0.1 * max(0.0, 1 - (z - z0) / 0.35)
    for t, mesh in zip(flib.FOIL_GOLD, crinkled_barrel(z0, z1, rad)):
        m.add("barrel", "foil", t, mesh)
    m.add("barrel-rim", "body", "#E8E6DE", frustum((0, 0, z1 - 0.01), (0, 0, z1 + 0.06), 0.37, 0.37, 24, caps=False))
    m.add("barrel-rim-top", "body", "#E8E6DE", disc((0, 0, z1 + 0.06), (0, 0, 1), 0.37, 24, r_in=0.31))
    m.add("aperture", "mirror", "#1A2230", disc((0, 0, z1 - 0.12), (0, 0, 1), 0.31, 24))
    m.add("barrel-inner", "body", "#14171C", frustum((0, 0, z1 - 0.12), (0, 0, z1 + 0.06), 0.31, 0.31, 24, caps=False))
    # units round the barrel's foot
    for x, y in ((0.36, 0.36), (-0.36, 0.36), (0.36, -0.36)):
        m.add("deck-units", "body", "#C9CED4", box((x, y, HB / 2 + 0.06), (0.16, 0.16, 0.14), faces="xXyYZ"))
    flib.tracker_clear(m, (-0.36, -0.36, HB / 2 + 0.01), (-0.4, -0.4, 1), up=(1, 0, 0), r=0.04)
    m.add("antenna", "body", "#E8E6DE", rod((0.45, 0.0, HB / 2), (0.45, 0.0, HB / 2 + 0.18), 0.02, 6))
    m.add("adapter-ring", "body", "#5A5F68", frustum((0, 0, -HB / 2 - 0.01), (0, 0, -HB / 2 - 0.1), 0.4, 0.4, 24, caps=False))
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
