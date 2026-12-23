"""CBAS (Continuous Broadcast Augmenting SATCOM; Boeing): the US military geostationary relays USA 283 (CBAS-1, AFSPC-11, 2018) and
USA 342 (CBAS-2, USSF-67, 2023).
ILLUSTRATIVE (level 4): no picture of either craft is public, and its builder and bus are not disclosed (GCAT: maker and bus
'Unknown'; the Air Force did not name the contractor). The file is a generic geostationary relay at GCAT's size, drawn in the form of
an all-electric box bus (the 702SP's form, a common one, read off an open photograph); the payload is a common layout, not CBAS's.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face). The origin is the
body's centre.

PUBLISHED: GCAT (J. McDowell, CC BY 4.0): "CBAS-SATCOM" and "CBAS 2", maker and bus unknown, 3200 kg, 7.0 m long, 2.5 m across,
span 35 m; the Space and Missile Systems Center (losangeles.spaceforce.mil, 2018) and Air & Space Forces Magazine: a geostationary
relay augmenting military satellite communications, the forward payload of AFSPC-11.
READ OFF PICTURES (the form only, not CBAS): SpaceX's CC0 separation photograph of ABS-3A, a 702SP, as read for this repo's
tools/bus-builder/b702sp.py, OPEN. REDRAWN 22 Dec 2026 (the licence rule): the bus named by a source this repository no longer uses,
and the renders there, are no longer drawn from; the shape is unchanged, and the card no longer names a bus. It shows: a compact box in black
blanket with silver patches, ribbed silver radiators north and south, a single long mast to each wing of six panels with red harness
and hinge lines, four reflectors in an X on splayed arms off the east and west walls, four XIPS thrusters on arms at the aft corners.
OURS (not published): the body 2.5 x 2.3 x 4.6 m (7.0 m with deck antennas and thrusters), the 2.2 m reflectors and their arms, the
six panels of 2.25 x 2.3 m on a 1.6 m mast (span 35 m), the deck horns, every colour.
"""
import flib
from flib import *  # noqa: F401,F403
from glib import dish_parts

FILE_ID = "cbas"
SX, SY, SZ = 2.5, 2.3, 4.6
SPAN, NP, PW, MAST, SADA = 35.0, 6, 2.3, 1.6, 0.35
OSR = "#B3BAC4"
RIB = "#767C86"
FRAME = "#8F97A3"
WHITE = "#E6E9EE"
DARK = "#24272E"
CELL = "#2E4E8C"
RED = "#9A3B2E"


def wing(m, s, x0, z):
    m.add("sada", "body", FRAME, frustum((x0, 0, z), (x0 + s * SADA, 0, z), 0.18, 0.16, 12))
    xm, xe = x0 + s * SADA, x0 + s * (SADA + MAST)
    m.add("mast", "body", WHITE, rod((xm, 0, z), (xe, 0, z), 0.055, 8))
    m.add("mast-fitting", "body", FRAME, box((xe + s * 0.03, 0, z), (0.06, 0.08, PW * 0.5)))
    pl = ((SPAN - SX) / 2 - SADA - MAST - 0.06 - (NP - 1) * 0.06) / NP
    xs = xe + s * 0.06
    frames, backs, tiles, reds = [], [], [], []
    for i in range(NP):
        xc = xs + s * pl / 2
        frames.append(box((xc, 0, z), (pl, 0.035, PW), faces="xXzZ"))
        backs.append(box((xc, 0, z), (pl, 0.035, PW), faces="y"))
        na, nb = 3, 4
        cw, ch = (PW - 0.08) / na, (pl - 0.08) / nb
        # NO LAYERS: the +Y face is the frame and the cells cut from one plane (inlay; u = Z, v = X)
        rects = [(-PW / 2 + 0.04 + cw * (a + 0.5) - (cw - 0.02) / 2, -PW / 2 + 0.04 + cw * (a + 0.5) + (cw - 0.02) / 2,
                  -pl / 2 + 0.04 + ch * (b + 0.5) - (ch - 0.02) / 2, -pl / 2 + 0.04 + ch * (b + 0.5) + (ch - 0.02) / 2) for a in range(na) for b in range(nb)]
        fr, cm = inlay((xc, 0.0175, z), (0, 0, 1), (1, 0, 0), -PW / 2, PW / 2, -pl / 2, pl / 2, [rects])
        frames.append(fr)
        tiles.append(cm)
        reds += [box((xc, 0.024, z + k * PW), (pl * 0.96, 0.004, 0.025), faces="Y") for k in (-0.22, 0.22)]
        if i < NP - 1:
            reds.append(box((xs + s * (pl + 0.03), 0, z), (0.06, 0.05, PW * 0.96)))
        xs += s * (pl + 0.06)
    m.add("panel-frame", "body", FRAME, merge(frames))
    m.add("panel-back", "body", DARK, merge(backs))
    m.add("solar-panel", "solar-panel", CELL, merge(tiles))
    m.add("panel-harness", "body", RED, merge(reds))


def build():
    m = Model(FILE_ID)
    zf = SZ / 2
    m.add("structure", "body", DARK, box((0, 0, 0), (SX - 0.1, SY - 0.1, SZ - 0.1)))
    # east and west walls: black blanket with silver patches; the deck and aft in silver
    for sy in (-1, 1):
        u, v = ((1, 0, 0), (0, 0, 1)) if sy < 0 else ((0, 0, 1), (1, 0, 0))
        su, sv = (SX, SZ) if sy < 0 else (SZ, SX)
        blanket(m, "blanket", (0, sy * (SY / 2 + 0.01), 0), u, v, su, sv, FOIL_BLACK[:2], seed=5 + sy, cut=0.3, crinkle=0.02, seams=False, panels=(2, 3) if sy < 0 else (3, 2))
        for k, (x, z) in enumerate(((-0.55, 1.2), (0.6, -0.3), (-0.3, -1.5))):
            blanket(m, "blanket", (x, sy * (SY / 2 + 0.065), z), (1, 0, 0) if sy < 0 else (0, 0, 1), (0, 0, 1) if sy < 0 else (1, 0, 0), 0.7 if sy < 0 else 0.6, 0.6 if sy < 0 else 0.7,
                    FOIL_SILVER[:2], seed=20 + k + 3 * sy, cut=0.2, crinkle=0.012, seams=False, panels=(1, 1))
    blanket(m, "blanket", (0, 0, zf + 0.01), (1, 0, 0), (0, 1, 0), SX, SY, FOIL_SILVER[:2], seed=31, cut=0.3, crinkle=0.012, panels=(2, 2))
    blanket(m, "blanket", (0, 0, -zf - 0.01), (0, 1, 0), (1, 0, 0), SY, SX, FOIL_SILVER[:2], seed=37, cut=0.3, crinkle=0.012, panels=(2, 2))
    # north and south: ribbed silver radiators
    for sx in (-1, 1):
        x = sx * (SX / 2 + 0.02)
        m.add("radiator", "body", OSR, box((x, 0, 0), (0.02, SY * 0.98, SZ * 0.98)))
        m.add("radiator-rib", "body", RIB, merge([box((x + sx * 0.015, 0, -SZ * 0.47 + SZ * 0.94 * k / 11), (0.015, SY * 0.96, 0.025)) for k in range(12)]))
        for ey in (-1, 1):
            m.add("rail", "body", FRAME, box((sx * (SX / 2 + 0.01), ey * (SY / 2 + 0.01), 0), (0.05, 0.05, SZ)))
    # the Earth deck: a horn array, two omnis, an earth sensor
    fz = zf + 0.02
    horns = [frustum((x, y, fz), (x, y, fz + 0.3), 0.06, 0.11, 10, caps=False) for x in (-0.3, 0.0, 0.3) for y in (-0.55, -0.3)]
    m.add("deck-horn", "body", WHITE, merge(horns))
    m.add("deck-horn-in", "body", DARK, merge([disc((x, y, fz + 0.02), (0, 0, 1), 0.06, 10) for x in (-0.3, 0.0, 0.3) for y in (-0.55, -0.3)]))
    m.add("omni", "body", WHITE, merge([rod((x, 0.75, fz), (x, 0.75, fz + 0.5), 0.025, 6) for x in (-0.9, 0.9)]))
    m.add("earth-sensor", "body", DARK, box((0.0, 0.7, fz + 0.08), (0.22, 0.22, 0.16)))
    tracker_clear(m, (0.8, -0.85, fz), (0.3, -0.4, 1), up=(0, 1, 0))
    # four reflectors in an X on splayed arms, two off the east wall and two off the west, feeds on the walls
    for sy in (-1, 1):
        y0 = sy * SY / 2
        for xs_ in (-1, 1):
            c = V(xs_ * 1.75, y0 + sy * 1.9, zf - 0.3)
            n = unit(V(-xs_ * 0.25, -sy * 0.38, 0.89))
            front, back, rim, _ = dish_parts(c, n, 1.1, 1.1, 0.24, up=(1, 0, 0), seg=22, rings=4)
            m.add("reflector", "body", WHITE, front)
            m.add("reflector-back", "body", "#D8DADD", back)
            m.add("reflector-rim", "body", FRAME, torus(c + n * 0.24, n, 1.1, 0.02, 22, 3))
            root = V(xs_ * 0.6, y0 + sy * 0.05, zf - 0.45)
            m.add("reflector-arm", "body", FRAME, merge([rod(root, c - n * 0.05, 0.035, 6), rod(root - V(0, 0, 0.9), c - n * 0.05 - (c - root) * 0.35, 0.022, 5)]))
            f = V(xs_ * 0.55, y0 + sy * 0.15, -zf + 1.0)
            m.add("feed", "body", WHITE, merge([frustum(f + V(dx, 0, 0), f + V(dx, sy * 0.25, 0.25), 0.05, 0.1, 10, caps=False) for dx in (-0.12, 0.12)]))
    # aft: the launch adapter ring, four XIPS ion thrusters on arms at the corners
    za = -zf
    m.add("adapter", "body", FRAME, frustum((0, 0, za), (0, 0, za - 0.3), 0.75, 0.6, 24, caps=False))
    m.add("adapter-ring", "body", FRAME, torus((0, 0, za - 0.31), (0, 0, 1), 0.6, 0.035, 24, 3))
    for ex in (-1, 1):
        for ey in (-1, 1):
            base = V(ex * (SX / 2 - 0.25), ey * (SY / 2 - 0.25), za)
            p = base + V(ex * 0.15, ey * 0.15, -0.35)
            m.add("xips-arm", "body", FRAME, rod(base, p, 0.04, 6))
            d = unit(V(ex * 0.3, ey * 0.3, -0.9))
            m.add("xips", "body", "#B9BEC6", frustum(p, p + d * 0.2, 0.15, 0.15, 14))
            m.add("xips-grid", "body", DARK, disc(p + d * 0.205, d, 0.13, 14))
    for sgn in (-1, 1):
        wing(m, sgn, sgn * (SX / 2 + 0.05), -0.3)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): FRAME, (None, "#1A2230"): DARK,
                       (None, "#B9BEC6"): FRAME, ("body", "#8E959F"): FRAME, (None, "#D8DADD"): WHITE, (None, "#767C86"): FRAME})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
