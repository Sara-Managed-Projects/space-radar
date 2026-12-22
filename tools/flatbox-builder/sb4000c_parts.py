"""Parts shared by the three Thales Alenia Space Spacebus 4000C builders (spacebus_4000c_cross.py, spacebus_4000c_cross7.py,
spacebus_4000c_straight.py): the box, the deck, the aft end, the reflectors and the three wing forms the makers' renders show.

Metres, the app's axes for a geostationary satellite: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the
cells face). The box stands on its long axis Z, as on the launcher (GCAT 'Length'; Arianespace's kits '5.1 x 2.0 x 2.2 m' for
Eutelsat 21B and '5.5 x 2 x 2.2 m' for Eutelsat 8 West B): 2.0 m along the wing axis, 2.2 m east-west.

The look, read off Thales Alenia Space's renders (looked at only; every module names its own): north and south faces of bright,
blue-silver optical solar reflector radiators that fill the face; east and west walls in gold blanket; the Earth deck in gold with
horns, omnis and a sensor; large white deployed reflectors on arms off the east and west walls, a pair high beside the Earth deck and
more low; smaller fixed dishes on the walls; the apogee engine and the launch ring aft. The wing forms differ and are the reason
for three files:
  `wing_straight` -- a straight line of panels on a long V yoke (Eutelsat 21B, Eutelsat 3D/7B, Eutelsat 8 West B renders),
  `wing_cross`    -- four panels in line and one more each side of the second, a cross (AMC-23, Eutelsat W3B/W3C renders),
  `wing_cross7`   -- three panels in line and one more each side of the second and the third (Eutelsat W7 render).
"""
import math

import flib
from flib import *  # noqa: F401,F403
import geoparts as gp

GOLD_T = flib.FOIL_GOLD                     # the gold film in three tones
COPPER = "#B9853C"
OSR_BLUE = "#A9B8C6"                        # the renders' bright blue-silver radiators: silvered OSR, metal
OSR_SEAM = "#7F8EA0"
DISH = "#E9EBEE"                            # the renders' white reflectors (front and back)
DISH_D = "#D2D5D8"
PANEL_BACK = "#24272E"


def box_body(m, sx, sy, sz, seed=5):
    """The box: a dark structure; east and west walls and the aft end in taped gold blanket; OSR radiators north and south."""
    m.add("structure", "body", gp.STRUCT, box((0, 0, 0), (sx - 0.12, sy - 0.12, sz - 0.12), faces="xX"))  # 6 cm inside; only under the radiators (blankets and the deck foil cover the rest)
    flib.blanket_box(m, "blanket", (0, 0, 0), (sx, sy, sz), GOLD_T, faces="yYz", seed=seed, cut=0.25, crinkle=0.02,
                     panels=None, pad=0.012)
    gp.radiators(m, sx, sy, sz, face=OSR_BLUE, seam=OSR_SEAM, over=0.0, wide=0.0, tiles=(5, 14), zc=0.0)
    for ex in (-1, 1):
        for ey in (-1, 1):
            m.add("rail", "body", gp.SILVER_D, box((ex * (sx / 2 + 0.01), ey * (sy / 2 + 0.01), 0), (0.06, 0.06, sz - 0.08)))  # faces and ends clear of the crinkled blankets
    # equipment bands across the walls: the gold is broken by thin silver seams where the payload shelves meet the walls
    for k in (-0.25, 0.1, 0.35):
        for sgn in (-1, 1):
            m.add("wall-band", "body", gp.SILVER_D, box((0, sgn * (sy / 2 + 0.03), k * sz), (sx * 0.96, 0.02, 0.05)))


def deck(m, sx, sy, sz, horns=((0.0, -0.45, 2, 3),), sensor=(0.55, 0.55)):
    """The Earth deck (+Z): gold blanket, a horn cluster, two TT&C omnis and the Earth sensor."""
    gp.earth_deck(m, sx, sy, sz, COPPER, horns=horns, omnis=((-0.7, 0.75), (0.7, 0.75)), sensor=sensor)


def aft_end(m, sx, sy, sz):
    """The aft end: the adapter cone and ring, the apogee engine, thruster pairs, star trackers, and the two plasma thrusters'
    pods (plasma station-keeping thrusters; their number and place are ours) on the north and south radiator edges."""
    gp.aft(m, sx, sy, sz, foil=GOLD_T[0], engine_r=(0.08, 0.3, 0.7), ring=0.6)
    za = -sz / 2
    for sgn in (-1, 1):
        p = (sgn * (sx / 2 + 0.1), 0.0, za + 0.35)
        m.add("spt-pod", "body", gp.GREY, box(p, (0.16, 0.3, 0.22)))
        for k in (-1, 1):
            q = (sgn * (sx / 2 + 0.2), k * 0.08, za + 0.35)
            m.add("spt", "body", gp.SILVER_D, frustum(q, (q[0] + sgn * 0.08, q[1], q[2] - 0.04), 0.05, 0.05, 10))


def big_reflector(m, label, sgn, sy, sz, x, out, z, d, tilt, arm_z=None):
    """A deployed reflector off the east (+1) or west (-1) wall: white shell, ribs, rim, a gold arm and a brace; its feed cluster
    on the wall below it (geoparts.side_reflector, as the 4000B build)."""
    gp.side_reflector(m, label, sgn, sy, sz, x, out, z, d, tilt, front=DISH, back=DISH, feed=(2, 2), feed_z=arm_z)


def wall_dish(m, label, sgn, sy, x, z, d, look=(0.35, 0.94)):
    """A smaller fixed dish on the east or west wall, standing off it on a short tripod, its aperture turned to the Earth."""
    n = (0.0, sgn * look[0], look[1])
    c = (x, sgn * (sy / 2 + d * 0.45), z)
    gp.reflector(m, label, c, n, d / 2, d / 2, d * 0.12, up=(1, 0, 0), arm_from=(x, sgn * (sy / 2 + 0.02), z - 0.2), feed=True,
                 ribs=6, front_col=DISH, back_col=DISH, seg=22)


def _panel(m, c, pl, pw, cells, thick=0.035):
    """One panel of cells centred on c, along X (pl) and Z (pw), cells to +Y, the back dark. FLUSH (coplanar review of #1762): the +Y face is
    cut into cells and the silver gaps between them, the substrate box has no +Y face, so nothing lies on anything."""
    c = V(c)
    n = V(0, 1, 0)
    R = np.column_stack([V(0, 0, 1), V(1, 0, 0), n])
    m.add("panel", "body", PANEL_BACK, box(c, (pw, pl, thick), R, faces="xXyYz"))
    cm, gm = tiled_face(c + n * (thick / 2), (0, 0, 1), (1, 0, 0), pw, pl, cells, 0.012, 0.03)
    m.add("panel", "solar-panel", gp.CELL, cm)
    m.add("panel", "body", gp.SILVER_D, gm)


def _drive(m, sgn, x0, sada, yoke, pw, z=0.0):
    """The array drive out of the radiator face, its foil sleeve and a V yoke of two tubes and a cross bar. Returns the root of the first panel."""
    m.add("sada", "body", gp.GREY, frustum((x0, 0, z), (x0 + sgn * sada, 0, z), 0.16, 0.16, 14))
    m.add("sada-foil", "foil", GOLD_T[1], frustum((x0 + sgn * 0.06, 0, z), (x0 + sgn * (sada - 0.06), 0, z), 0.18, 0.18, 14, caps=False))
    xe = x0 + sgn * (sada + yoke)
    for k in (-1, 1):
        m.add("yoke", "body", gp.SILVER_D, rod((x0 + sgn * sada, 0, z + k * 0.07), (xe, 0, z + k * pw * 0.4), 0.03, 6))
    m.add("yoke-brace", "body", gp.SILVER_D, rod((xe, 0, z - pw * 0.42), (xe, 0, z + pw * 0.42), 0.025, 6))
    return xe


def _hinges(m, x, z, pw, gap, along=True):
    """Two hinge blocks across a gap: between panels in line (along X) or between a centre panel and a side one (along Z)."""
    if along:
        m.add("hinge", "body", gp.GREY, merge([box((x, 0, z + k * pw * 0.3), (gap + 0.03, 0.062, 0.09)) for k in (-1, 1)]))
    else:
        m.add("hinge", "body", gp.GREY, merge([box((x + k * pw * 0.3, 0, z), (0.09, 0.062, gap + 0.03)) for k in (-1, 1)]))


def wing_straight(m, sgn, x0, n, pl, pw, cells=(8, 12), sada=0.4, yoke=2.2, gap=0.07):
    xs = _drive(m, sgn, x0, sada, yoke, pw)
    for i in range(n):
        xc = xs + sgn * pl / 2
        _panel(m, (xc, 0, 0), pl, pw, cells)
        for k in (-1, 1):
            m.add("panel-rail", "body", gp.SILVER_D, box((xc, 0, k * pw / 2), (pl - 0.012, 0.05, 0.035)))
        if i < n - 1:
            _hinges(m, xs + sgn * (pl + gap / 2), 0, pw, gap)
        xs += sgn * (pl + gap)
    return xs


def wing_cross(m, sgn, x0, inline, crossed, pl, pw, cells=(7, 9), sada=0.4, yoke=2.0, gap=0.07):
    """`inline` panels along X; for every index in `crossed`, one more panel above (+Z) and one below (-Z) of that panel, hinged
    to its long edges: the cross the renders of AMC-23, W3B/W3C and W7 show."""
    xs = _drive(m, sgn, x0, sada, yoke, pw)
    for i in range(inline):
        xc = xs + sgn * pl / 2
        _panel(m, (xc, 0, 0), pl, pw, cells)
        if i in crossed:
            for k in (-1, 1):
                zc = k * (pw + gap)
                _panel(m, (xc, 0, zc), pl, pw, cells)
                _hinges(m, xc, k * (pw + gap) / 2, pl, gap, along=False)
        if i < inline - 1:
            _hinges(m, xs + sgn * (pl + gap / 2), 0, pw, gap)
        xs += sgn * (pl + gap)
    # the tie-down rails along the line's two long edges
    x_in = x0 + sgn * (sada + yoke)
    for k in (-1, 1):
        m.add("panel-rail", "body", gp.SILVER_D, box(((x_in + xs) / 2, 0, k * pw / 2), (abs(xs - x_in) - gap, 0.05, 0.024)))  # thinner than the hinges' reach: no shared face
    return xs


FOLDS = {**gp.COMMON_FOLDS, (None, gp.SILVER): gp.SILVER_D, (None, gp.OSR_D): OSR_SEAM, (None, flib.TAPE): gp.SILVER_D,
         (None, gp.WHITE): DISH, (None, gp.BLACK): PANEL_BACK, (None, COPPER): GOLD_T[1], (None, gp.GOLD): GOLD_T[0],
         (None, gp.GOLD_D): GOLD_T[1], (None, gp.GOLD_L): GOLD_T[2], (None, gp.STRUCT): gp.GREY, (None, gp.BROWN): "#7B6A55",
         (None, "#1E2025"): PANEL_BACK, (None, "#2E3238"): PANEL_BACK, (None, "#9AA1AB"): gp.SILVER_D, (None, "#1A2230"): PANEL_BACK,
         (None, "#3A3F48"): PANEL_BACK, (None, "#B9BEC6"): gp.SILVER_D, (None, gp.SILVER_FOIL): DISH}


def finish_palette(m):
    return gp.palette(m, FOLDS)


def tiled_face(c, u, v, su, sv, cells, gap, border=None):
    """A FLUSH cell face (as the smallsat-1 review's lib.tiled_face, kept here so this module does not wait for it): the rectangle centred on
    c (face u x v) cut along every cell edge, so the cells and the gaps between them are separate, non-overlapping faces of one plane.
    Returns (cells mesh, gaps mesh)."""
    c, u, v = V(c), unit(u), unit(v)
    nu, nv = cells
    bd = gap if border is None else border
    cu = (su - 2 * bd - (nu - 1) * gap) / nu
    cv = (sv - 2 * bd - (nv - 1) * gap) / nv

    def cuts(s, n, cl):
        xs, kinds = [-s / 2], []
        x = -s / 2 + bd
        xs.append(x); kinds.append(False)
        for i in range(n):
            x += cl; xs.append(x); kinds.append(True)
            if i < n - 1:
                x += gap; xs.append(x); kinds.append(False)
        xs.append(s / 2); kinds.append(False)
        return xs, kinds
    us, uk = cuts(su, nu, cu)
    vs, vk = cuts(sv, nv, cv)
    cell, rest = [], []
    for i in range(len(uk)):
        for j in range(len(vk)):
            w, h = us[i + 1] - us[i], vs[j + 1] - vs[j]
            if w <= 1e-9 or h <= 1e-9:
                continue
            q = grid(c + u * (us[i] + w / 2) + v * (vs[j] + h / 2), u, v, w, h)
            (cell if uk[i] and vk[j] else rest).append(q)
    return merge(cell), merge(rest)
