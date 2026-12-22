"""A small geostationary communications satellite's form, for the illustrative files of models-milcom-9 (22 Dec 2026): a box with its
radiators on the two faces the wings come out of (north and south), blanket on the other two (east and west), reflectors on the east
and west edges of the Earth deck, and two wings of n panels. Everything here obeys the no-coplanar rule (BRIEF-3D-ALL.md, 21 Dec): the
radiator tiles and the cells are cut into the face they lie on (flib.flush_field), every other part stands proud, hidden faces are left out.

App axes: +Z the Earth deck, the wings along X with cells on +Y, the radiators on +-X, the reflectors on the +-Y edges.
"""
import flib  # noqa: F401
from flib import *  # noqa: F401,F403

GOLD = "#C9A24A"
SILVER = "#B9BFC7"
SILVER_D = "#7E858F"
WHITE = "#E4E6E3"
DARK = "#1E2126"
FRAME = "#2A2D33"
CELL = "#22335F"
OSR = "#D7DCE2"


def geo_box(m, BX, BY, BZ, tiles=(5, 8), drive_r=0.12):
    m.add("blanket", "foil", GOLD, box((0, 0, 0), (BX, BY, BZ), faces="yY"))
    m.add("deck", "body", SILVER_D, box((0, 0, 0), (BX, BY, BZ), faces="zZ"))
    for s in (1, -1):
        n = V(s, 0, 0)
        u = V(0, s, 0)            # u x v = n with v = +Z
        t, lines = flush_field(n * (BX / 2), u, (0, 0, 1), BY, BZ, tiles[0], tiles[1], margin=0.08, gap=0.02)
        m.add("radiator", "body", OSR, t)
        m.add("radiator-frame", "body", SILVER_D, lines)


def reflector(m, base, s, r, tilt=0.6, tower=0.3):
    """A reflector on the Earth deck's +-Y edge (s = +-1): a tower, the dish looking out and down at the Earth, its feed on a strut."""
    x, y, z = base
    m.add("tower", "body", SILVER, box((x, y, z + tower / 2), (0.3, 0.3, tower), faces="xXyYZ"))
    c = V(x, y + s * (0.1 + r * 0.3), z + tower + r * 0.9)
    a = unit(V(0, -s * tilt, 1))
    m.add("reflector", "body", WHITE, frustum(c - a * r * 0.24, c, r * 0.16, r, 24, caps=False))
    m.add("reflector-back", "body", SILVER_D, frustum(c - a * r * 0.24, c - a * r * 0.28, r * 0.16, r * 0.12, 24))
    f = c + a * r * 1.1
    m.add("feed", "body", DARK, frustum(f, f - a * 0.12, 0.03, 0.07, 10, caps=False))
    m.add("strut", "body", SILVER, rod(V(x, y, z + tower), f, 0.015, 5))


def wings(m, x0, span, npan, pw, cells=(6, 4), z=0.0, gap=0.05, T=0.03):
    """Two wings out of +-X at x0, n panels each, tip at span/2; cells cut into each panel's +Y face."""
    yoke = 0.6
    pl = (span / 2 - x0 - yoke - (npan - 1) * gap) / npan
    for s in (1, -1):
        m.add("drive", "body", FRAME, frustum((s * x0, 0, z), (s * (x0 + 0.1), 0, z), 0.12, 0.12, 12, caps=False))
        m.add("drive", "body", FRAME, disc((s * (x0 + 0.1), 0, z), (s, 0, 0), 0.12, 12))   # its outer end; the inner end on the radiator is hidden
        m.add("yoke", "body", FRAME, merge([rod((s * (x0 + 0.1), 0, z), (s * (x0 + yoke), 0, z + dz), 0.02, 5) for dz in (-pw * 0.35, pw * 0.35)]))
        for k in range(npan):
            a = x0 + yoke + k * (pl + gap)
            xc = s * (a + pl / 2)
            m.add("panel-frame", "body", FRAME, box((xc, 0, z), (pl, T, pw), faces="xXzZ"))
            m.add("panel-back", "body", "#3A3F48", box((xc, 0, z), (pl, T, pw), faces="y"))
            c, st = flush_field((xc, T / 2, z), (0, 0, 1), (1, 0, 0), pw, pl, cells[0], cells[1], margin=0.03, gap=0.012)
            m.add("solar-panel", "solar-panel", CELL, c)
            m.add("panel-frame", "body", FRAME, st)
            if k:
                m.add("hinge", "body", FRAME, merge([box((s * (a - gap / 2), 0, z + dz), (gap, 0.04, 0.08)) for dz in (-pw * 0.3, pw * 0.3)]))


def aft(m, BX, BY, zb, pods=True, ring=0.6):
    if pods:
        m.add("pod", "body", SILVER_D, merge([box((sx * (BX / 2 - 0.2), sy * (BY / 2 - 0.2), zb - 0.08), (0.18, 0.18, 0.16), faces="xXyYz") for sx in (-1, 1) for sy in (-1, 1)]))
        m.add("nozzle", "body", DARK, merge([frustum((sx * (BX / 2 - 0.2), sy * (BY / 2 - 0.2), zb - 0.16), (sx * (BX / 2 - 0.2), sy * (BY / 2 - 0.2), zb - 0.24), 0.02, 0.04, 8, caps=False)
                                             for sx in (-1, 1) for sy in (-1, 1)]))
    m.add("sep-ring", "body", SILVER, frustum((0, 0, zb), (0, 0, zb - 0.1), ring, ring, 24, caps=False))
