"""Parts the geostationary Chinese craft of this pass share (cn_tianlian1, cn_tianlian2, cn_shijian20, cn_shijian17, cn_tjs_qianshao3,
cn_tjs_sast5000, cn_shijian25 and the illustrative forms cn_*_form). Not a model: it has no FILE_ID and builds nothing by itself.

On the part library of tools/bus-builder (geoparts.py and glib.py: the blanketed box, the OSR radiators, the Earth deck, the aft end, the
glib wing, the reflectors) and tools/flatbox-builder/flib.py (blankets, trackers, the gimballed dish). Metres, the app's axes: +Z the
Earth face, wings along X, cells to +Y.
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "bus-builder"))
import flib  # noqa: E402
from flib import V, unit, lib, np, Model, palette, box, rod, frustum, disc, torus, merge, rot  # noqa: E402,F401
import geoparts as gp  # noqa: E402

GOLD, GOLD_D, GOLD_L = gp.GOLD, gp.GOLD_D, gp.GOLD_L
GREY, SILVER_D, WHITE, BLACK, OSR = gp.GREY, gp.SILVER_D, gp.WHITE, gp.BLACK, gp.OSR
CELL = gp.CELL
WHITE_OSR = gp.WHITE_OSR

# the folds every module of this pass makes before its own (a panel's back reads as dark carbon, the inside structure as the strut grey)
FOLDS = {**gp.COMMON_FOLDS, (None, gp.WHITE_OSR_SEAM): gp.OSR_D, (None, gp.BROWN): GREY, (None, gp.SILVER_FOIL): gp.OSR,
         (None, gp.DISH_FRONT): gp.DISH_FRONT, (None, "#7B6A55"): GREY, (None, "#8E959F"): SILVER_D,
         (None, "#E2E5E8"): gp.WHITE_OSR, (None, "#1A2230"): BLACK, (None, "#1E2025"): BLACK, (None, "#2E3238"): BLACK}


# ---- flush parts (no coplanar layers, 21 Dec) -------------------------------------------------------------------------------------
# geoparts.py lays seams, patches, OSR tiles and cell fields a few millimetres over the face they sit on; in the app's log depth buffer two
# faces of different colours that close flicker at map distance. These are the same parts drawn so that no two faces of different colours
# lie in one plane: every pattern is cut INTO its face (flib.blanket, flib.flush_cells), and parts that meet keep their faces apart.
# tools/stage-builder/coplanar.py passes each model of this pass.


def blanket_box(m, sx, sy, sz, colour, patch=(GOLD_L, GOLD_D), seed=3, seams=(3, 5), crinkle=0.012, rails=True):
    """geoparts.blanket_box, flush: the inside structure set well back, the east and west walls and the aft end as taped sheets in the
    film's tones (the tape in the sheets' plane), and corner rails where no radiator edge stands."""
    m.add("structure", "body", gp.STRUCT, lib.box((0, 0, 0), (sx - 0.1, sy - 0.1, sz - 0.1)))
    tones = (colour, patch[0], colour, patch[1], colour)
    for sgn in (-1, 1):
        y = sgn * (sy / 2 + 0.02)
        u, v = ((0, 0, 1), (1, 0, 0)) if sgn > 0 else ((1, 0, 0), (0, 0, 1))
        su, sv = (sz, sx) if sgn > 0 else (sx, sz)
        pu, pv = (seams[1], seams[0]) if sgn > 0 else seams
        flib.blanket(m, "blanket", (0, y, 0), u, v, su * 0.99, sv * 0.99, tones, seed=seed + sgn, crinkle=crinkle, panels=(pu, pv))
    flib.blanket(m, "aft-blanket", (0, 0, -sz / 2 - 0.01), (0, 1, 0), (1, 0, 0), sy * 0.98, sx * 0.98, tones, seed=seed + 9, crinkle=crinkle, panels=(2, 2))
    if rails:
        for ex in (-1, 1):
            for ey in (-1, 1):
                m.add("rail", "body", SILVER_D, lib.box((ex * (sx / 2 + 0.01), ey * (sy / 2 + 0.01), 0), (0.05, 0.05, sz)))


def radiators(m, sx, sy, sz, face=WHITE_OSR, seam=gp.WHITE_OSR_SEAM, over=0.0, wide=0.0, tiles=(5, 10), zc=0.0):
    """geoparts.radiators, flush: the OSR tiles and the lines between them are one face 5 mm off the panel, the edge frame stands clear."""
    for sgn in (-1, 1):
        x = sgn * (sx / 2 + 0.05)
        w, h = sy + wide, sz + over
        m.add("radiator-panel", "body", gp.STRUCT, lib.box((x, 0, zc), (0.04, w, h)))
        if sgn > 0:
            cl, ln, bd = flib.flush_cells((x + 0.025, 0, zc), (0, 1, 0), (0, 0, 1), w, h, tiles, 0.012, 0.012)
        else:
            cl, ln, bd = flib.flush_cells((x - 0.025, 0, zc), (0, 0, 1), (0, 1, 0), h, w, (tiles[1], tiles[0]), 0.012, 0.012)
        m.add("osr", "body", face, cl)
        m.add("osr-seam", "body", seam, merge([p for p in (ln, bd) if p is not None]))
        for k in (-1, 1):
            m.add("radiator-edge", "body", SILVER_D, lib.box((x, k * w / 2, zc), (0.07, 0.035, h + 0.04)))


def earth_deck(m, sx, sy, sz, foil, horns=((0.0, -0.35, 2, 3),), omnis=((-0.6, 0.6), (0.6, 0.6)), sensor=(0.0, 0.7)):
    """geoparts.earth_deck over blanket_box's set-back structure (the deck's folds no longer reach a face under them)."""
    gp.earth_deck(m, sx, sy, sz, foil, horns=horns, omnis=omnis, sensor=sensor)


def panel(m, c, pw, pl, cells, back=gp.CELL_BACK, frame=SILVER_D, thick=0.03, cell_gap=0.012, border=0.03, label="panel"):
    """A solar panel whose cell face is cut flush (cells, the lines between them, the frame) on its +Y face; cells across Z, along X."""
    c = V(c)
    R = np.column_stack([V(0, 0, 1), V(1, 0, 0), V(0, 1, 0)])
    m.add(label, "body", back, lib.box(c, (pw, pl, thick), R, faces="xXyYz"))
    cl, ln, bd = flib.flush_cells(c + V(0, thick / 2, 0), (0, 0, 1), (1, 0, 0), pw, pl, cells, cell_gap, border)
    m.add("solar-panel", "solar-panel", CELL, cl)
    m.add(label, "body", frame, merge([p for p in (ln, bd) if p is not None]))


def wing(m, sgn, x0, n_panels, panel_len, panel_w, cells, yoke_len=0.9, gap=0.07, thick=0.03, z=0.0, sada_r=0.17, sada_len=0.5, rails=True):
    """glib.wing with flush panels (panel()), rails a little short of a panel's ends and hinges thicker than the rails."""
    s = sgn
    m.add("sada", "body", GREY, lib.frustum((x0, 0, z), (x0 + s * sada_len, 0, z), sada_r, sada_r, 14))
    m.add("sada-foil", "foil", GOLD, lib.frustum((x0 + s * 0.08, 0, z), (x0 + s * (sada_len - 0.08), 0, z), sada_r + 0.02, sada_r + 0.02, 14, caps=False))
    m.add("sada-ring", "body", SILVER_D, lib.torus((x0 + s * sada_len, 0, z), (1, 0, 0), sada_r * 0.9, 0.03, 18, 6))
    xe = x0 + s * (sada_len + yoke_len)
    for k in (-1, 1):
        m.add("yoke", "body", SILVER_D, lib.rod((x0 + s * sada_len, 0, z + k * 0.08), (xe, 0, z + k * panel_w * 0.38), 0.03, 6))
    m.add("yoke-brace", "body", SILVER_D, lib.rod((xe, 0, z - panel_w * 0.38), (xe, 0, z + panel_w * 0.38), 0.025, 6))
    xs = xe
    for i in range(n_panels):
        xc = xs + s * (panel_len / 2)
        panel(m, (xc, 0, z), panel_w, panel_len, cells, thick=thick)
        if rails:
            for k in (-1, 1):
                m.add("panel-rail", "body", SILVER_D, lib.box((xc, 0, z + k * (panel_w / 2)), (panel_len - 0.012, thick * 1.5, 0.035)))
        if i < n_panels - 1:
            m.add("hinge", "body", GREY, lib.box((xs + s * (panel_len + gap / 2), 0, z), (gap, thick * 2.2, panel_w * 0.96)))
        xs = xs + s * (panel_len + gap)
    return xs


def xbrace(m, sgn, x0, x1, w, z=0.0):
    """geoparts.xbrace set 6 cm behind the yoke's plane, so the crossing struts never run inside a yoke tube."""
    for k in (-1, 1):
        m.add("yoke-x", "body", SILVER_D, lib.rod((x0, -0.07, z - k * w * 0.18), (x1, -0.07, z + k * w * 0.42), 0.028, 6))


def open_arm_ends(m, suffix="-arm"):
    """glib.reflector's hinge arm is a rod whose end cap lies in the plane of the hinge's cap at the body: drop each arm's two end caps (the
    hinge and the hub close those ends), so the two caps no longer fight. Call it once, after the reflectors."""
    out = []
    for label, role, colour, (Vv, F) in m.parts:
        if label.endswith(suffix) and len(F):
            ax = np.linalg.svd(Vv - Vv.mean(axis=0), full_matrices=False)[2][0]
            t = Vv[F]
            nrm = np.cross(t[:, 1] - t[:, 0], t[:, 2] - t[:, 0])
            nrm /= np.maximum(np.linalg.norm(nrm, axis=1, keepdims=True), 1e-12)
            F = F[np.abs(nrm @ ax) < 0.95]
        out.append((label, role, colour, (Vv, F)))
    m.parts = out


radiators_, xbrace_ = radiators, xbrace  # the names bus() and wings() take, so their own arguments can keep the old names


def bus(m, sx, sy, sz, foil=GOLD, patch=(GOLD_L, GOLD_D), seed=31, rad_tiles=(5, 8), engine_r=(0.08, 0.3, 0.7), ring=0.55, radiators=True, light=False):
    """A geostationary box: blanketed east and west walls and aft end, OSR radiators north and south, the aft adapter, engine and thrusters
    (`light`: the lighter aft end of aft_light, for forms drawn many times)."""
    blanket_box(m, sx, sy, sz, foil, patch=patch, seed=seed, seams=(3, 5), rails=not radiators)
    if radiators:
        radiators_(m, sx, sy, sz, tiles=rad_tiles)
    if light:
        aft_light(m, sx, sy, sz, engine_r=engine_r, ring=min(ring, min(sx, sy) * 0.42))
    else:
        gp.aft(m, sx, sy, sz, foil=foil, engine_r=engine_r, ring=min(ring, min(sx, sy) * 0.42))


def aft_light(m, sx, sy, sz, engine_r=(0.08, 0.3, 0.7), ring=0.55):
    """The aft end in fewer triangles: adapter cone and ring, the engine bell, four corner thrusters, two star trackers."""
    za = -sz / 2
    m.add("adapter-cone", "body", SILVER_D, frustum((0, 0, za), (0, 0, za - 0.3), min(sx, sy) * 0.4, ring, 20, caps=False))
    m.add("adapter-ring", "body", GREY, torus((0, 0, za - 0.31), (0, 0, 1), ring, 0.03, 20, 4))
    m.add("engine-bell", "body", GREY, frustum((0, 0, za + 0.05), (0, 0, za - engine_r[2]), engine_r[0], engine_r[1], 14, caps=False))
    m.add("thruster", "body", GREY, merge([frustum((ex * (sx / 2 - 0.1), ey * (sy / 2 - 0.1), za), (ex * (sx / 2 - 0.05), ey * (sy / 2 - 0.05), za - 0.14), 0.025, 0.06, 8, caps=False)
                                           for ex in (-1, 1) for ey in (-1, 1)]))
    gp.startracker(m, (0.45, sy / 2 + 0.08, -0.6), (0.0, 1.0, 0.3))


def deck(m, sx, sy, sz, foil=GOLD, omnis=((-0.6, 0.6), (0.6, 0.6)), sensor=(0.0, 0.7), horns=()):
    earth_deck(m, sx, sy, sz, foil, horns=horns, omnis=omnis, sensor=sensor)


def wings(m, sx, span, n, pw, cells, yoke=1.0, sada=0.4, xbrace=False, z=0.0, gap=0.07):
    """Two straight wings of n panels each, sized so the whole spans `span`; with CAST's crossing struts if `xbrace`. Returns the panel length."""
    pl = gp.panel_len(span, sx, n, yoke=yoke, sada=sada, gap=gap)
    for sgn in (-1, 1):
        x0 = sgn * (sx / 2 + 0.05)
        wing(m, sgn, x0, n, pl, pw, cells, yoke_len=yoke, sada_len=sada, z=z, sada_r=0.17, gap=gap)
        if xbrace:
            xbrace_(m, sgn, x0 + sgn * sada, x0 + sgn * (sada + yoke), pw, z=z)
    return pl


def cross_wing(m, sgn, x0, n, pl, pw, cells, at, yoke=1.2, sada=0.4, z=0.0, gap=0.07):
    """A wing of n panels in line with two more panels hinged off the long sides of panel `at` (0-based): the cross shape of the DFH-5's wings."""
    wing(m, sgn, x0, n, pl, pw, cells, yoke_len=yoke, sada_len=sada, z=z, sada_r=0.2, gap=gap)
    xc = x0 + sgn * (sada + yoke + at * (pl + gap) + pl / 2)
    for k in (-1, 1):
        zc = z + k * (pw / 2 + gap + pw / 2)
        panel(m, (xc, 0, zc), pw, pl, cells)
        m.add("hinge", "body", GREY, box((xc, 0, z + k * (pw / 2 + gap / 2)), (pl * 0.96, 0.066, gap)))
        m.add("panel-rail", "body", SILVER_D, box((xc, 0, zc + k * pw / 2), (pl - 0.012, 0.045, 0.035)))


def relay_dish(m, label, base, axis, r, depth, mast=0.6, ribs=12, front="#E9EBEE", back="#D2D5D8"):
    """A large steerable relay antenna on a two-axis gimbal: a mast from the deck, the gimbal block and its motors, the white shell with its
    back ribs and rim, and the feed on a tripod at the focus."""
    base, w = V(base), unit(V(axis))
    up = V(0, 0, 1)
    top = base + up * mast
    m.add(label + "-mast", "body", GREY, frustum(base, top, 0.11, 0.08, 12))
    m.add(label + "-gimbal", "body", BLACK, box(top + up * 0.08, (0.3, 0.26, 0.2)))
    m.add(label + "-motor", "body", SILVER_D, merge([frustum(top + up * 0.08 + V(k * 0.15, 0, 0), top + up * 0.08 + V(k * 0.24, 0, 0), 0.08, 0.08, 10) for k in (-1, 1)]))
    vtx = top + up * 0.2 + w * 0.15
    m.add(label + "-yoke", "body", GREY, rod(top + up * 0.15, vtx, 0.05, 8))
    u, v = lib.frame(w)
    prof = [(depth * (k / 6) ** 2, r * k / 6) for k in range(7)]
    m.add(label + "-dish", "body", front, lib.lathe(vtx, w, prof, 32))
    bk = lib.lathe(vtx - w * 0.012, w, prof, 32)
    m.add(label + "-back", "body", back, (bk[0], bk[1][:, ::-1]))
    rim = vtx + w * depth
    m.add(label + "-rim", "body", back, torus(rim, w, r, 0.025, 32, 4))
    m.add(label + "-rib", "body", back, merge([rod(vtx - w * 0.02, vtx + w * (depth - 0.015) + (math.cos(t) * u + math.sin(t) * v) * r * 0.98 - w * 0.03, 0.014, 4)
                                              for t in np.linspace(0, 2 * math.pi, ribs, endpoint=False)]))
    f = vtx + w * (r * r / (4 * depth)) * 0.92
    m.add(label + "-feed", "body", WHITE, frustum(f - w * 0.12, f + w * 0.05, 0.06, 0.12, 12))
    m.add(label + "-strut", "body", GREY, merge([rod(rim + (math.cos(t) * u + math.sin(t) * v) * r * 0.97, f - w * 0.05, 0.012, 4) for t in (0.5, 2.6, 4.7)]))


def small_dish(m, label, base, axis, r, post=0.3, col="#E2E5E8"):
    base, w = V(base), unit(V(axis))
    m.add(label + "-post", "body", GREY, frustum(base, base + V(0, 0, post), 0.04, 0.035, 8))
    c = base + V(0, 0, post)
    prof = [(r * 0.3 * (k / 4) ** 2, r * k / 4) for k in range(5)]
    m.add(label, "body", col, lib.lathe(c, w, prof, 18))
    bk = lib.lathe(c - w * 0.008, w, prof, 18)
    m.add(label + "-back", "body", "#D2D5D8", (bk[0], bk[1][:, ::-1]))
    m.add(label + "-feed", "body", GREY, rod(c, c + w * r * 0.75, 0.012, 4))


def finish(model, fid):
    return flib.finish(model, fid)


def geo_form(m, sx, sy, sz, span, n, pw, cells, foil=GOLD, dishes=((-0.35, -0.3, 0.45), (0.45, 0.35, 0.35)), yoke=1.0, xbrace=False, tower=True, seed=101):
    """An ILLUSTRATIVE geostationary form: a box of the published size in blanket, OSR radiators north and south, an Earth deck with TT&C
    omnis, an Earth sensor, a blanketed equipment tower and small dishes (`dishes` = (x, y, r) as fractions of the box and metres), the aft
    adapter, engine and thrusters, two wings of n panels to the published span. It draws a satellite of that maker's size class, not any
    one craft: no payload is drawn that is not published."""
    zf = sz / 2
    bus(m, sx, sy, sz, foil=foil, seed=seed, rad_tiles=(max(3, int(sy * 2)), max(4, int(sz * 2.5))), engine_r=(0.08, 0.3, 0.7), ring=0.6, light=True)
    deck(m, sx, sy, sz, foil=foil, omnis=((-sx * 0.38, sy * 0.38), (sx * 0.38, -sy * 0.38)), sensor=(0.0, sy * 0.38))
    if tower:
        m.add("deck-tower", "foil", GOLD_D, lib.box((0.0, 0.0, zf + 0.3), (sx * 0.45, sy * 0.4, 0.6), crinkle=0.02, seed=seed, div=0.25))
    for (fx, fy, r) in dishes:
        small_dish(m, "deck-dish", (fx * sx, fy * sy, zf), (fx * 0.6, fy * 0.6, 1.0), r, post=0.3)
    flib.tracker(m, V(sx * 0.3, -sy / 2 - 0.02, -sz * 0.2), (0.2, -1.0, 0.4))
    return wings(m, sx, span, n, pw, cells, yoke=yoke, sada=0.4, xbrace=xbrace)
