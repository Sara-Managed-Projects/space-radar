"""One builder for the geostationary bus families drawn in models/highorbit (2026-12-22): the DS2000, Boeing 601, A2100A, LM 2100 and GEOStar-3.

Each family's module (ds2000.py, b601.py, a2100a.py, lm2100.py, geostar3.py) only says its sizes, its colours and where its reflectors go, in a dict for
`family()`. The parts are those of geoparts.py and glib.py, rebuilt so that NO TWO FACES OF DIFFERENT COLOURS SHARE A PLANE (the coplanar rule of
tools/stage-builder/coplanar.py, 2026-12-21): every coloured surface on a face is one flat field of tiles and the strips between them, side by side and never
one over the other (`flush_field`); the box behind the walls is smaller than they are; a panel's cells are the front of the panel, not a layer on it; a
reflector's hinge is a collar round its arm, not a cap against the arm's end.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).
"""
import math
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from geoparts import *  # noqa: F401,F403,E402


def flush_field(c, u, v, su, sv, nu, nv, margin=0.04, gap=0.016, crinkle=0.0, seed=0, div=1):
    """One plane, no layers: (elements, strips) meshes side by side on the plane through c with normal u x v. `crinkle` lifts and sinks the elements'
    inner vertices only (their edges stay on the plane), so a crinkled blanket tile never crosses a strip."""
    c, u, v = V(c), unit(V(u)), unit(V(v))
    ew, eh = (su - 2 * margin - (nu - 1) * gap) / nu, (sv - 2 * margin - (nv - 1) * gap) / nv
    us = [-su / 2 + margin + i * (ew + gap) for i in range(nu)]
    vs = [-sv / 2 + margin + j * (eh + gap) for j in range(nv)]

    def rect(a0, a1, b0, b1, k=1, cr=0.0, sd=0):
        return lib.grid(c + u * ((a0 + a1) / 2) + v * ((b0 + b1) / 2), u, v, a1 - a0, b1 - b0, k, k, crinkle=cr, seed=sd)

    cells = [rect(a, a + ew, b, b + eh, div, crinkle, seed + 7 * i + j) for i, a in enumerate(us) for j, b in enumerate(vs)]
    a0, a1, b0, b1 = -su / 2 + margin, su / 2 - margin, -sv / 2 + margin, sv / 2 - margin
    strips = [rect(-su / 2, su / 2, -sv / 2, b0), rect(-su / 2, su / 2, b1, sv / 2), rect(-su / 2, a0, b0, b1), rect(a1, su / 2, b0, b1)]
    strips += [rect(a0, a1, vs[j] + eh, vs[j + 1]) for j in range(nv - 1)]
    strips += [rect(us[i] + ew, us[i + 1], b, b + eh) for b in vs for i in range(nu - 1)]
    return lib.merge(cells), lib.merge(strips)


def _wall(m, label, c, u, v, su, sv, col, tape, tiles, crinkle, seed):
    el, st = flush_field(c, u, v, su, sv, tiles[0], tiles[1], margin=0.03, gap=0.03, crinkle=crinkle, seed=seed, div=3)
    m.add(label, "foil", col, el)
    m.add(label + "-tape", "foil", tape, st)


def body(m, P):
    """The box: a hidden core 5 cm inside every face; east and west (+/-Y) walls of crinkled blanket tiles with taped seams (a lower band in a second
    blanket if P['band']); OSR radiators north and south (+/-X), proud of the box on a backing plate; the Earth deck and the aft end; corner rails."""
    sx, sy, sz = P["box"]
    m.add("structure", "body", STRUCT, lib.box((0, 0, 0), (sx - 0.1, sy - 0.1, sz - 0.1)))
    band = P.get("band")  # (fraction of the height from the aft end, colour, tape)
    for sgn in (-1, 1):
        y = sgn * sy / 2
        u, v = ((0, 0, 1), (1, 0, 0)) if sgn > 0 else ((1, 0, 0), (0, 0, 1))
        if band:
            f, bcol, btape = band
            hb = sz * f
            zt, zb = -sz / 2 + hb + (sz - hb) / 2, -sz / 2 + hb / 2
            for (zc, h, col, tape, nz) in ((zt, sz - hb, P["wall"], P["tape"], 4), (zb, hb, bcol, btape, 2)):
                su, sv = (h, sx) if sgn > 0 else (sx, h)
                tl = (nz, 3) if sgn > 0 else (3, nz)
                _wall(m, "blanket", (0, y, zc), u, v, su, sv, col, tape, tl, P.get("crinkle", 0.03), 40 + sgn * 3 + nz)
        else:
            su, sv = (sz, sx) if sgn > 0 else (sx, sz)
            tl = (5, 3) if sgn > 0 else (3, 5)
            _wall(m, "blanket", (0, y, 0), u, v, su, sv, P["wall"], P["tape"], tl, P.get("crinkle", 0.03), 40 + sgn)
        for k, (ux, zz, w, h) in enumerate(P.get("wall_units", ())):
            m.add("wall-unit", "foil", P.get("unit_col", P["tape"]), lib.box((ux, y + sgn * 0.11, zz), (w, 0.2, h), crinkle=0.015, seed=60 + k, div=0.25))
    # radiators: a backing plate whose outer face is left open, and the OSR tiles and their seams as that face
    rw, rh = sy + P.get("rad_wide", 0.0), sz + P.get("rad_over", 0.0)
    for sgn in (-1, 1):
        x = sgn * (sx / 2 + 0.04)
        m.add("radiator-panel", "body", STRUCT, lib.box((x - sgn * 0.02, 0, P.get("rad_z", 0.0)), (0.04, rw, rh), faces="yYzZ" + ("x" if sgn > 0 else "X")))
        u, v = ((0, 1, 0), (0, 0, 1)) if sgn > 0 else ((0, 0, 1), (0, 1, 0))
        su, sv = (rw, rh) if sgn > 0 else (rh, rw)
        nt = P.get("rad_tiles", (4, 8))
        el, st = flush_field((x, 0, P.get("rad_z", 0.0)), u, v, su, sv, *(nt if sgn > 0 else nt[::-1]), margin=0.04, gap=0.018)
        m.add("osr", "body", P.get("rad", WHITE_OSR), el)
        m.add("osr-seam", "body", P.get("rad_seam", WHITE_OSR_SEAM), st)
    zf = sz / 2
    m.add("earth-deck", "foil", P.get("deck", P["wall"]), lib.grid((0, 0, zf), (1, 0, 0), (0, 1, 0), sx, sy, 6, 6, crinkle=0.02, seed=4))
    m.add("aft-blanket", "foil", P.get("aft", P["wall"]), lib.grid((0, 0, -zf), (0, 1, 0), (1, 0, 0), sy, sx, 6, 6, crinkle=0.02, seed=9))
    for ex in (-1, 1):
        for ey in (-1, 1):
            m.add("rail", "body", SILVER_D, lib.box((ex * (sx / 2 - 0.01), ey * (sy / 2 + 0.012), 0), (0.05, 0.024, sz - 0.12), faces="xXyY"))


def deck(m, P):
    """The Earth deck's furniture: a tower, horns, omnis, an Earth sensor and the deck reflector (P['deck_reflector'] = (x, y, height, d, tilt toward -Y))."""
    sx, sy, sz = P["box"]
    zf = sz / 2
    tw = P.get("tower")
    if tw:
        (tx, ty, w, d, h) = tw
        m.add("deck-tower", "foil", P.get("tower_col", P["wall"]), lib.box((tx, ty, zf + h / 2 + 0.002), (w, d, h), crinkle=0.015, seed=8, div=0.25, faces="xXyYZ"))
    for x, y, r, cc in P.get("horns", ()):
        horn_array(m, "deck-horns", (x, y, zf), (0, 0, 1), (1, 0, 0), r, cc, 0.22, 0.09, 0.26)
    for x, y in P.get("omnis", ((-sx / 2 + 0.3, sy / 2 - 0.3), (sx / 2 - 0.3, sy / 2 - 0.3))):
        omni(m, (x, y, zf), (0, 0, 1), 0.5)
    sxy = P.get("sensor", (0.0, sy / 2 - 0.35))
    m.add("earth-sensor", "body", BLACK, lib.box((sxy[0], sxy[1], zf + 0.08), (0.2, 0.2, 0.16), faces="xXyYZ"))
    m.add("earth-sensor-eye", "body", GREY, lib.frustum((sxy[0], sxy[1], zf + 0.16), (sxy[0], sxy[1], zf + 0.23), 0.05, 0.07, 10, caps=False))
    dr = P.get("deck_reflector")
    if dr:
        x, y, hgt, d, tilt = dr
        n = (0, -math.sin(math.radians(tilt)), math.cos(math.radians(tilt)))
        dish(m, "deck-reflector", (x, y, zf + hgt), n, d, (x, y + 0.3 * (1 if y < 0 else -1), zf + (tw[4] if tw else 0.05)))


def dish(m, label, c, n, d, arm_from, ribs=8, front=DISH_FRONT, back=DISH_BACK, hub_back=False, drop_hub=False):
    """glib.reflector with its rim in the front's tone, its hinge as a collar round the arm (no cap against the arm's end) and the hub kept off the shell's vertex."""
    k0 = len(m.parts)
    reflector(m, label, c, n, d / 2, d / 2, d * 0.11, up=(1, 0, 0), arm_from=None, feed=False, ribs=ribs, front_col=front, back_col=back)
    # the rim rod in the front's tone: it touches the shell's edge, so two tones there would fight
    m.parts[k0:] = [(lb, rl, front if lb == label + "-rim" else col, mesh) for lb, rl, col, mesh in m.parts[k0:]]
    if drop_hub:  # the hub's cap lies in the shell's vertex and fights the front; the arm's collar stands in for it (models/highorbit, e2000plus)
        m.parts[k0:] = [p for p in m.parts[k0:] if p[0] != label + "-hub"]
    if hub_back:  # a small, deep dish: the hub's cap lies on the shell's back, so it takes the back's tone (models/highorbit, i1k)
        m.parts[k0:] = [(lb, rl, back if lb == label + "-hub" else col, mesh) for lb, rl, col, mesh in m.parts[k0:]]
    hub = V(c) - unit(V(n)) * 0.04
    ap = V(arm_from)
    w = unit(hub - ap)
    m.add(label + "-arm", "foil", GOLD, lib.frustum(ap, hub - w * 0.06, 0.035, 0.035, 8, caps=False))
    m.add(label + "-hinge", "body", GREY, lib.frustum(ap + w * 0.03, ap + w * 0.15, 0.06, 0.05, 10, caps=False))


def side_dishes(m, P):
    """The deployed reflectors off the east and west walls: P['reflectors'] = [(x, out, z, d, tilt), ...] each drawn on both sides, with a brace and
    a feed cluster low on the wall."""
    sx, sy, sz = P["box"]
    zf = sz / 2
    for sgn in (-1, 1):
        y0 = sgn * sy / 2
        for i, (x, out, z, d, tilt) in enumerate(P.get("reflectors", ())):
            n = (0, -sgn * math.sin(math.radians(tilt)), math.cos(math.radians(tilt)))
            c = (x, y0 + sgn * out, z)
            dish(m, "reflector", c, n, d, (x, y0 + sgn * 0.06, min(z, zf - 0.2)), ribs=10, front=P.get("dish_front", DISH_FRONT), back=P.get("dish_back", DISH_BACK), hub_back=P.get("hub_back", False), drop_hub=P.get("drop_hub", False))
            m.add("reflector-brace", "body", GREY, lib.rod((x, y0 + sgn * 0.06, min(z, zf - 0.2) - 0.9), (x, y0 + sgn * out * 0.7, z - 0.15), 0.022, 5))
            fz = -zf + 0.7 + 0.9 * i
            horn_array(m, "feed", (x * 0.5, y0 + sgn * 0.22, fz), (0, sgn * 0.5, 0.86), (1, 0, 0), 2, 3, 0.2, 0.08, 0.26, plate_col=SILVER_D, horn_col=WHITE)


def wings(m, P):
    """Two wings: a drive, a yoke (tubes, a cross-brace, optional stand-off struts or a crossing X), n panels whose cell face IS the panel's front."""
    sx, sy, sz = P["box"]
    span, npn, pw = P["span"], P["panels"], P["panel_w"]
    yoke, sada, gap, th = P.get("yoke", 1.0), 0.4, 0.07, 0.03
    pl = round(((span - sx) / 2 - 0.05 - sada - yoke - (npn - 1) * gap) / npn, 2)
    z = P.get("wing_z", 0.0)
    cells = P.get("cells", (4, 6))
    for s in (-1, 1):
        x0 = s * (sx / 2 + 0.08)
        m.add("sada", "body", GREY, lib.frustum((x0, 0, z), (x0 + s * sada, 0, z), 0.17, 0.17, 14))
        m.add("sada-foil", "foil", GOLD, lib.frustum((x0 + s * 0.08, 0, z), (x0 + s * (sada - 0.08), 0, z), 0.19, 0.19, 14, caps=False))
        xe = x0 + s * (sada + yoke)
        for k in (-1, 1):
            m.add("yoke", "body", SILVER_D, lib.rod((x0 + s * sada, 0, z + k * 0.08), (xe - s * 0.04, 0, z + k * pw * 0.38), 0.03, 6))
        m.add("yoke-brace", "body", SILVER_D, lib.rod((xe - s * 0.04, 0, z - pw * 0.38), (xe - s * 0.04, 0, z + pw * 0.38), 0.025, 6))
        if P.get("xbrace"):
            for k in (-1, 1):
                m.add("yoke-x", "body", SILVER_D, lib.rod((x0 + s * sada, 0.06, z - k * pw * 0.18), (xe - s * 0.04, 0.06, z + k * pw * 0.42), 0.028, 6))
        if P.get("standoff"):
            for k in (-1, 1):
                m.add("standoff-strut", "body", SILVER_D, lib.rod((x0 - s * 0.05, -0.08, z + k * min(1.2, sz * 0.3)), (xe - s * 0.04, -0.08, z + k * pw * 0.38), 0.03, 6))
        xs = xe
        for i in range(npn):
            xc = xs + s * pl / 2
            # the substrate: every face but the cell face (+Y), which is the cells and the frame between them
            m.add("panel-back", "body", BLACK, lib.box((xc, 0, z), (pl, th, pw), faces="xXyzZ"))
            el, st = flush_field((xc, th / 2, z), (0, 0, 1), (1, 0, 0), pw, pl, cells[0], cells[1], margin=0.03, gap=0.02)
            m.add("cells", "solar-panel", CELL, el)
            m.add("cell-frame", "body", SILVER_D, st)
            if i < npn - 1:
                m.add("hinge", "body", GREY, lib.box((xs + s * (pl + gap / 2), 0, z), (gap * 0.8, th * 1.6, pw * 0.9)))
            xs = xs + s * (pl + gap)
    return pl


def aft(m, P):
    """The aft (-Z) end: adapter cone and ring, the apogee engine, thrusters, star trackers on the walls."""
    sx, sy, sz = P["box"]
    za = -sz / 2
    ring = P.get("ring", 0.6)
    m.add("adapter-cone", "body", SILVER_D, lib.frustum((0, 0, za - 0.002), (0, 0, za - 0.3), min(sx, sy) * 0.4, ring, 28, caps=False))
    m.add("adapter-ring", "body", GREY, lib.torus((0, 0, za - 0.31), (0, 0, 1), ring, 0.032, 36, 6))
    if P.get("engine", True):
        outer, inner = lib.nozzle(V(0, 0, za - 0.02), (0, 0, -1), 0.7, 0.08, 0.3, 24)
        m.add("engine-bell", "body", "#7B6A55", outer)
        m.add("engine-bell-in", "body", BLACK, inner)
    for ex in (-1, 1):
        for ey in (-1, 1):
            thrusters(m, [((ex * (sx / 2 - 0.15), ey * (sy / 2 - 0.15), za - 0.02), (ex * 0.35, ey * 0.35, -0.87))])
    for sgn in (-1, 1):
        c, n = V(sgn * min(0.5, sx / 2 - 0.15), sgn * (sy / 2 + 0.04), max(-0.8, -sz / 2 + 0.25)), unit(V(0.0, sgn * 1.0, 0.3))
        R = up_frame(n, (0, 0, 1))
        m.add("star-tracker", "body", BLACK, lib.box(c + n * 0.06, (0.12, 0.12, 0.1), R))
        m.add("star-tracker-baffle", "body", GREY, lib.frustum(c + n * 0.11, c + n * 0.3, 0.055, 0.085, 12, caps=False))


def family(P, wings_on=True):
    m = Model(P["id"])
    body(m, P)
    deck(m, P)
    side_dishes(m, P)
    aft(m, P)
    if wings_on:
        wings(m, P)
    if P.get("extra"):
        P["extra"](m, P)
    return palette(m, {**COMMON_FOLDS, **P.get("folds", {})})
