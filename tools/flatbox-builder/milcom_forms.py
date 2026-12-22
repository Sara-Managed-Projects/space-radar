"""Illustrative forms for the military catalogue's craft of which nothing but GCAT's sizes and outline is published (models-milcom-8,
22 Dec 2026). Each is labelled illustrative on its card: its look is ours, its sizes and its outline ('Box', 'Cyl + 2 Pan', 'Cyl + Ant')
are J. McDowell's General Catalog of Artificial Space Objects (planet4589.org/space/gcat, satcat.tsv of 2026-12-20, CC BY 4.0).

The parts here obey the no-coplanar rule (BRIEF-3D-ALL.md, 21 Dec): a cell field is cut into the face it lies on (flib.flush_field), a
detail stands 5 mm or more proud of the face under it or is a short raised part, and a hidden face is left out.

App axes: +Z the Earth face, +X the wing axis, cells on +Y where a wing is drawn.
"""
import math

import flib
from flib import *  # noqa: F401,F403

SILVER = "#B9BFC7"
SILVER_D = "#7E858F"
DARK = "#1E2126"
CELL = "#22335F"
WHITE = "#E4E6E3"
GOLD = "#C9A24A"
FRAME = "#2A2D33"


def cell_box(m, size, cells=(3, 4), label="body"):
    """A box (sx, sy, sz) centred on the origin whose four long faces (+-X, +-Y) are cell fields cut into the face itself, the two
    ends (+-Z) bare silver decks."""
    sx, sy, sz = size
    for n, u, su in (((1, 0, 0), (0, 1, 0), sy), ((-1, 0, 0), (0, -1, 0), sy), ((0, 1, 0), (-1, 0, 0), sx), ((0, -1, 0), (1, 0, 0), sx)):
        n, u = V(n), V(u)
        c = n * ((sx if abs(n[0]) else sy) / 2)
        # face u x v must point along n: v = n x u
        v = np.cross(n, u)
        cel, strips = flush_field(c, u, v, su, sz, cells[0], cells[1], margin=min(su, sz) * 0.08, gap=min(su, sz) * 0.03)
        m.add("solar-panel", "solar-panel", CELL, cel)
        m.add(label + "-frame", "body", SILVER_D, strips)
    m.add(label + "-deck", "body", SILVER, box((0, 0, 0), size, faces="zZ"))


def drum(m, length, dia, seg=24, cells=True, label="body"):
    """A cylinder along Z, its side clad in cells between two silver bands (as faces of the side itself), the ends silver decks."""
    r = dia / 2
    z0, z1 = -length / 2, length / 2
    b = min(0.08 * length, 0.25)
    m.add(label + "-band", "body", SILVER, merge([frustum((0, 0, z0), (0, 0, z0 + b), r, r, seg, caps=False),
                                                   frustum((0, 0, z1 - b), (0, 0, z1), r, r, seg, caps=False)]))
    m.add("solar-panel" if cells else label, "solar-panel" if cells else "body", CELL if cells else SILVER_D,
          frustum((0, 0, z0 + b), (0, 0, z1 - b), r, r, seg, caps=False))
    m.add(label + "-deck", "body", SILVER, merge([disc((0, 0, z0), (0, 0, -1), r, seg), disc((0, 0, z1), (0, 0, 1), r, seg)]))


def wing(m, sgn, x0, span, width, cells=(4, 6), z=0.0, thick=0.03):
    """One flat wing out of the +-X side at x0 to the tip at sgn * span: a yoke, then one panel whose +Y face is a cell field cut into it."""
    s = sgn
    yoke = min(0.25, 0.2 * (span - x0))
    m.add("yoke", "body", FRAME, rod((s * x0, 0, z), (s * (x0 + yoke), 0, z), 0.025, 8))
    a, b = x0 + yoke, span
    xc = s * (a + b) / 2
    L = b - a
    m.add("panel-frame", "body", FRAME, box((xc, 0, z), (L, thick, width), faces="xXzZ"))
    cel, strips = flush_field((xc, thick / 2, z), (0, 0, 1), (1, 0, 0), width, L, cells[0], cells[1], margin=0.03, gap=0.012)
    m.add("solar-panel", "solar-panel", CELL, cel)
    m.add("panel-frame", "body", FRAME, strips)
    m.add("panel-back", "body", "#3A3F48", box((xc, 0, z), (L, thick, width), faces="y"))


def whip(m, base, d, length, r=0.006, colour=WHITE):
    base = V(base)
    m.add("whip", "body", colour, rod(base, base + unit(V(d)) * length, r, 5))


def raised_disc(m, label, role, colour, c, n, r, h=0.008, seg=12):
    """A short raised disc (a lens, a patch) standing h out of the face at c: not a decal lying on it."""
    c, n = V(c), unit(V(n))
    m.add(label, role, colour, frustum(c, c + n * h, r, r, seg))


def finish_palette(m):
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): SILVER})
