"""Axelspace's GRUS microsatellites, shared by grus_1.py and grus_3.py: forge #174 (families).

Metres, the app's axes for a satellite: the long axis along Z with the telescope's end on +Z (the Earth), the black funnel on the
sky end -Z; the craft has no wings, so the cells are on the body's four long faces.

READ OFF PICTURES, LOOKED AT ONLY (Axelspace's own mission sheets, axelspace.com/assets/pdf/missions/, all rights reserved;
nothing of them is in the file; redrawn 22 Dec 2026 with the cells cut flush and the citations to Axelspace's own pages only): a bare aluminium box whose four long faces are covered in near-black cells in modules, each cell
edged in gold, in rows between aluminium strips; a band lower down where a second, shorter field of cells starts; a black funnel
standing on the sky end; dark round apertures at the Earth end; thin whips at the corners of the sky end (GRUS-1).
"""
import flib
from flib import *  # noqa: F401,F403

ALU = "#C9CDD2"
ALU2 = "#AEB4BB"
EDGE = "#8F97A3"
CELL = "#221C2A"
GOLDLINE = "#C9A24A"
BLACK = "#15171B"
WHITE = "#E6E8E6"


def cell_field(m, c, u, v, su, sv, nu, nv, rows_split=0):
    """Cells on a face, ONE PLANE (the coplanar rule of 21 Dec): modules of `rows_split` rows in two columns, each module's
    near-black cells edged in gold (flib.flush_cells), aluminium strips between the modules and down the middle, none overlapping."""
    c, u, v = V(c), unit(u), unit(v)
    st = 0.016
    rows = rows_split or nv
    groups = [rows] * (nv // rows) + ([nv % rows] if nv % rows else [])
    ng = len(groups)
    cw = (su - st) / 2
    unit_h = (sv - (ng - 1) * st) / nv
    cells, lines, strips = [], [], []
    vb = -sv / 2
    for k, g in enumerate(groups):
        gh = g * unit_h
        for side in (-1, 1):
            cc = c + u * (side * (st / 2 + cw / 2)) + v * (vb + gh / 2)
            cm, lm, bm = flush_cells(cc, u, v, cw, gh, (nu // 2, g), 0.006, 0.005)
            cells.append(cm)
            lines += [x for x in (lm, bm) if x is not None]
        strips.append(grid(c + v * (vb + gh / 2), u, v, st, gh))
        vb += gh
        if k < ng - 1:
            strips.append(grid(c + v * (vb + st / 2), u, v, su, st))
            vb += st
    m.add("solar-panel", "solar-panel", CELL, merge(cells))
    m.add("cell-line", "body", GOLDLINE, merge(lines))
    m.add("cell-strip", "body", ALU, merge(strips))


def body(m, W, D, H, band, upper, lower, funnel_r, apertures, whips=False):
    """The bare box W x D x H, the cell fields on the four long faces (upper and lower, split by a band at `band` from the Earth
    end), the funnel on the sky end, the apertures on the Earth end."""
    m.add("structure", "body", ALU2, box((0, 0, 0), (W, D, H)))
    # the frame: aluminium rails at the twelve edges, a band round the box where the lower field starts
    e = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            e.append(box((sx * W / 2, sy * D / 2, 0), (0.025, 0.025, H + 0.01)))
    for sz in (-1, 1):
        e.append(box((0, 0, sz * H / 2), (W + 0.012, D + 0.012, 0.02), faces="xXyY"))
    zb = H / 2 - band
    e.append(box((0, 0, zb), (W + 0.012, D + 0.012, 0.03), faces="xXyY"))
    m.add("rails", "body", ALU, merge(e))
    # the four long faces: the long field (sky side of the band, -Z) and the short one (Earth side, +Z)
    for n, u in (((1, 0, 0), (0, 1, 0)), ((-1, 0, 0), (0, -1, 0)), ((0, 1, 0), (-1, 0, 0)), ((0, -1, 0), (1, 0, 0))):
        n, u = V(n), V(u)
        v = np.cross(n, u)                      # so that u x v = n
        half = (W if abs(n[0]) else D) / 2 + 0.004
        sw = D if abs(n[0]) else W
        for (z0, z1), (nu, nv) in (((-H / 2 + 0.03, zb - 0.02), upper), ((zb + 0.02, H / 2 - 0.03), lower)):
            cell_field(m, n * half + V(0, 0, (z0 + z1) / 2), u, v, sw - 0.06, z1 - z0, nu, nv, rows_split=2)
    # the sky end (-Z): a bare plate, the black funnel on a short neck
    m.add("sky-plate", "body", ALU, box((0, 0, -H / 2 - 0.004), (W - 0.03, D - 0.03, 0.008)))
    fc = V(0, 0, -H / 2 - 0.008)
    m.add("funnel-neck", "body", BLACK, frustum(fc, fc + V(0, 0, -0.04), funnel_r * 0.45, funnel_r * 0.45, 12))
    m.add("funnel", "body", BLACK, frustum(fc + V(0, 0, -0.04), fc + V(0, 0, -0.04 - funnel_r * 1.3), funnel_r * 0.45, funnel_r, 4, caps=False))
    m.add("funnel-rim", "body", "#2E3238", frustum(fc + V(0, 0, -0.04 - funnel_r * 1.3), fc + V(0, 0, -0.05 - funnel_r * 1.3), funnel_r, funnel_r * 1.02, 4))
    if whips:
        m.add("whip", "body", WHITE, merge([rod((sx * W / 2, sy * D / 2, -H / 2), (sx * (W / 2 + 0.12), sy * (D / 2 + 0.12), -H / 2 - 0.22), 0.003, 4)
                                             for sx, sy in ((1, 1), (-1, -1))]))
    # the Earth end (+Z): a dark plate, the telescope apertures with their rims, the downlink antenna, a lug at each corner
    m.add("earth-plate", "body", "#2A2D33", box((0, 0, H / 2 + 0.004), (W - 0.03, D - 0.03, 0.008)))
    for (x, y, r) in apertures:
        c = V(x, y, H / 2 + 0.008)
        m.add("aperture-rim", "body", BLACK, frustum(c, c + V(0, 0, 0.05), r + 0.015, r + 0.01, 20, caps=False))
        m.add("aperture", "mirror", "#1A2230", disc(c + V(0, 0, 0.01), (0, 0, 1), r, 20))
    m.add("x-band", "body", WHITE, frustum((W / 2 - 0.1, -D / 2 + 0.1, H / 2 + 0.008), (W / 2 - 0.1, -D / 2 + 0.1, H / 2 + 0.05), 0.035, 0.03, 10))
    m.add("lugs", "body", "#2A2D33", merge([box((sx * (W / 2 - 0.05), sy * (D / 2 - 0.05), H / 2 + 0.015), (0.05, 0.05, 0.02)) for sx in (-1, 1) for sy in (-1, 1)]))
    return m


def finish_palette(m):
    return palette(m, {(None, "#1A2230"): "#1A2230", (None, "#2E3238"): "#2A2D33"})
