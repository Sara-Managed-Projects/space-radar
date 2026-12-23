"""Garpun (14F136; ISS Reshetnev): the Russian military geostationary data-relay satellites, COSMOS 2513 (2015) on the map.
ILLUSTRATIVE (level 4): the craft's appearance is undisclosed (RussianSpaceWeb, garpun.html); this is a form-factor model of the
published bus family with large steerable relay dishes, not a photo-matched build.

Metres, the app's axes for a satellite: +Z the Earth deck (the bus's long axis), +X the wing axis (the north and south radiator
faces), +Y the side the cells face. The origin is the body's centre.

PUBLISHED: GCAT (CC BY 4.0), Kosmos-2513: ISS Reshetnev, about 2500 kg (uncertain), the Ekspress-2000 bus (uncertain), 6.0 m
long, 2.0 m across, 27 m span, 'Cyl + 2 Pan'; a data relay for military satellites in low orbit (RussianSpaceWeb,
garpun.html), its appearance never shown.
THE FAMILY'S LOOK (not Garpun), from an OPEN photograph: the maker's scale model of Blagovest, on the same bus, at the Armiya
2021 exhibition (Wikimedia Commons, Kirill Borisenko, CC BY-SA 4.0), as in this repo's blagovest.py: a long box in gold blanket, framed silver radiators on the north and south faces, wings on long V yokes with
a cross of five panels; the steerable relay dishes on gimbal booms follow the Luch-5 relays' published layout in general terms.
OURS (not published): the body 1.9 x 2.1 x 4.2 m, the two 2.4 m steerable dishes and their booms, the 1.0 m third dish, the deck's
horns, sensors and trackers, panels of 2.6 x 2.2 m on a 2.4 m yoke (span about 23 m), the thruster blocks, every colour.
"""
import flib
from flib import *  # noqa: F401,F403
from glib import dish_parts

FILE_ID = "garpun"
BX, BY, BZ = 1.9, 2.1, 4.2
Z0, Z1 = -2.2, 2.0
GOLD2 = FOIL_GOLD[:2]
WHITE = "#E4E6E8"
OSR = "#C3CAD3"
FRAME = "#8F97A3"
DARK = "#24272E"
CELL = "#24407F"


def relay_dish(m, foot, c, n, r, depth):
    """A large steerable relay dish: a boom from the deck edge to a two-axis gimbal, the dish (pale front, gold back), its feed on struts."""
    foot, c, n = V(foot), V(c), unit(V(n))
    g = c - n * (depth + 0.25)
    m.add("boom", "body", FRAME, merge([rod(foot, g, 0.045, 6), rod(foot + V(0, 0, -0.6), g - n * 0.05, 0.03, 6)]))
    m.add("gimbal", "body", DARK, merge([box(g, (0.22, 0.22, 0.22)), frustum(g, g + n * 0.25, 0.08, 0.08, 10)]))
    front, back, rim, _ = dish_parts(c - n * depth, n, r, r, depth, up=(1, 0, 0), seg=24, rings=4)
    m.add("reflector", "body", WHITE, front)
    m.add("reflector-back", "foil", GOLD2[1], back)
    m.add("reflector-rim", "body", FRAME, rim)
    f = c - n * depth + n * (r * r / (4 * depth))
    m.add("feed", "body", DARK, frustum(f - n * 0.08, f + n * 0.04, 0.05, 0.09, 10))
    u, v = lib.frame(n)
    m.add("feed-strut", "body", FRAME, merge([rod(c - n * 0.02 + (math.cos(t) * u + math.sin(t) * v) * r * 0.95, f, 0.008, 4) for t in (0.3, 2.4, 4.5)]))


def build():
    m = Model(FILE_ID)
    zc = (Z0 + Z1) / 2
    m.add("structure", "body", DARK, box((0, 0, zc), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    for sy in (-1, 1):
        u, v = ((1, 0, 0), (0, 0, 1)) if sy < 0 else ((0, 0, 1), (1, 0, 0))
        su, sv = (BX, BZ) if sy < 0 else (BZ, BX)
        blanket(m, "blanket", (0, sy * (BY / 2 + 0.01), zc), u, v, su, sv, GOLD2, seed=11 + sy, cut=0.3, crinkle=0.016, panels=(2, 3) if sy < 0 else (3, 2))
    blanket(m, "blanket", (0, 0, Z1 + 0.01), (1, 0, 0), (0, 1, 0), BX, BY, GOLD2, seed=31, cut=0.3, crinkle=0.012, panels=(2, 2))
    blanket(m, "blanket", (0, 0, Z0 - 0.01), (0, 1, 0), (1, 0, 0), BY, BX, GOLD2, seed=37, cut=0.3, crinkle=0.012, panels=(2, 2))
    # the north and south radiators: framed silver panels, a little wider than the box
    RY = BY / 2 + 0.1
    for sx in (-1, 1):
        x = sx * (BX / 2 + 0.02)
        out = [V(x, -RY, Z0 + 0.05), V(x, RY, Z0 + 0.05), V(x, RY, Z1 - 0.05), V(x, -RY, Z1 - 0.05)]
        m.add("radiator", "body", OSR, plate(out, 0.025, (sx, 0, 0)))
        fr = [rod(out[i], out[(i + 1) % 4], 0.02, 4) for i in range(4)]
        fr += [rod(V(x + sx * 0.015, -RY, z), V(x + sx * 0.015, RY, z), 0.01, 4) for z in (-1.3, -0.4, 0.5, 1.3)]
        m.add("radiator-frame", "body", FRAME, merge(fr))
        m.add("radiator-unit", "body", DARK, merge([box(V(x + sx * 0.06, y, z), (0.1, 0.22, 0.18)) for y, z in ((-0.4, 1.1), (0.5, -1.4))]))
    # the far end: adapter, plasma thruster blocks at the corners
    m.add("adapter", "body", FRAME, frustum((0, 0, Z0 - 0.02), (0, 0, Z0 - 0.22), 0.62, 0.66, 24, caps=False))
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * 0.68, sy * 0.8, Z0 - 0.02)
            m.add("spt-block", "body", FRAME, box(p + V(0, 0, -0.07), (0.3, 0.2, 0.14)))
            d = unit(V(sx * 0.3, sy * 0.2, -1))
            m.add("spt", "body", WHITE, merge([frustum(p + V(k * 0.08, 0, -0.14), p + V(k * 0.08, 0, -0.14) + d * 0.12, 0.05, 0.055, 8) for k in (-1, 1)]))
    harness(m, [(-0.7, -BY / 2 - 0.03, Z0 + 0.1), (-0.7, -BY / 2 - 0.03, 0.0), (-0.3, -BY / 2 - 0.03, Z1 - 0.2)], r=0.018, colour=FRAME)

    # the Earth deck: horns, earth sensors, trackers, a fixed 1.0 m dish (the downlink to the ground)
    fz = Z1 + 0.02
    for x in (-0.5, 0.5):
        p = V(x, 0.45, fz)
        m.add("deck-horn", "body", WHITE, frustum(p, p + V(0, 0, 0.45), 0.08, 0.2, 12, caps=False))
        m.add("deck-feed", "body", DARK, disc(p + V(0, 0, 0.02), (0, 0, 1), 0.08, 10))
    m.add("earth-sensor", "body", WHITE, merge([box((x, -0.1, fz + 0.07), (0.16, 0.16, 0.14)) for x in (-0.35, 0.35)]))
    tracker(m, (0.7, -0.85, fz), (0.3, -0.4, 1), up=(0, 1, 0))
    tracker(m, (-0.7, -0.85, fz), (-0.3, -0.4, 1), up=(0, 1, 0))
    front, back, rim, _ = dish_parts(V(0, -0.45, fz + 0.5), unit(V(0, 0.2, 1)), 0.5, 0.5, 0.14, up=(1, 0, 0), seg=18, rings=3)
    m.add("reflector", "body", WHITE, front)
    m.add("reflector-back", "foil", GOLD2[1], back)
    m.add("deck-dish-strut", "body", FRAME, merge([rod((k * 0.2, -0.45, fz), (k * 0.2, -0.45, fz + 0.45), 0.02, 4) for k in (-1, 1)]))
    # the two large steerable relay dishes on booms off the east and west faces near the Earth end, looking up and out
    for sy in (-1, 1):
        relay_dish(m, (0.0, sy * (BY / 2 + 0.02), Z1 - 0.4), (0.0, sy * (BY / 2 + 1.55), Z1 + 0.9), (0, sy * 0.45, 1.0), 1.2, 0.3)

    # two wings out of the radiator faces: a drive, a long V yoke, a cross of five panels
    PL, PW, GAP, YOKE, zw = 2.6, 2.2, 0.06, 2.4, -0.1
    for sgn in (-1, 1):
        x0 = sgn * (BX / 2 + 0.04)
        m.add("sada", "body", DARK, frustum((x0, 0, zw), (x0 + sgn * 0.22, 0, zw), 0.14, 0.11, 12))
        xe = x0 + sgn * (0.22 + YOKE)
        m.add("yoke", "body", FRAME, merge([rod((x0 + sgn * 0.22, 0, zw), (xe, 0, zw + k * PW * 0.42), 0.025, 6) for k in (-1, 1)] + [rod((xe, 0, zw - PW * 0.45), (xe, 0, zw + PW * 0.45), 0.022, 6)]))
        cs, xs = [], xe
        for i in range(3):
            cs.append((xs + sgn * PL / 2, zw))
            if i == 1:
                cs += [(xs + sgn * PL / 2, zw + k * (PW + GAP)) for k in (-1, 1)]
            xs += sgn * (PL + GAP)
        frames, backs, tiles, lines = [], [], [], []
        for xc, z in cs:
            frames.append(box((xc, 0, z), (PL, 0.03, PW), faces="xXzZY"))
            backs.append(box((xc, 0, z), (PL, 0.03, PW), faces="y"))
            na, nb = 3, 4
            cw, ch = (PW - 0.08) / na, (PL - 0.08) / nb
            tiles += [grid((xc - PL / 2 + 0.04 + ch * (b + 0.5), 0.02, z - PW / 2 + 0.04 + cw * (a + 0.5)), (0, 0, 1), (1, 0, 0), cw - 0.025, ch - 0.025) for a in range(na) for b in range(nb)]
        m.add("panel-frame", "body", DARK, merge(frames))
        m.add("panel-back", "body", DARK, merge(backs))
        m.add("solar-panel", "solar-panel", CELL, merge(tiles))
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#1C1E22"): DARK, (None, "#9AA1AB"): FRAME,
                       (None, "#3A3F48"): DARK, (None, "#1A2230"): DARK, (None, "#B9BEC6"): FRAME, ("body", "#8E959F"): FRAME, (None, "#E8E6DE"): WHITE})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
