"""Parts shared by the flat-box second pass (internal #411, #79): the craft that were a plain coloured box with wings, rebuilt with
the features a person who knows them looks for -- blankets drawn as blankets, the Earth deck's instruments, radiators, thrusters,
star trackers, harness, true-colour varied materials.

On the part library of tools/stage-builder/lib.py and the helpers of tools/weak-builder/wlib.py (which brings comms-builder/clib.py
and bus-builder/glib.py). Metres, the app's axes for a satellite: +Z the Earth face, +X the wing axis, +Y the side the cells face.

THE SHARED FOIL (#79). A blanket here is geometry and a name: a rumpled sheet (lib.grid with `crinkle`, cut about every 0.15 to
0.25 m), in the `foil` role, in one of a few tones of the same film, with taped seams between its panels. The app's physically
based look (site/js/scene/pbr.js) reads the role and the colour and draws gold, silver, black and other films as crinkled metal or
cloth with its one shared fold texture; `blanket()` and `blanket_box()` below are the one place these builders make such a sheet,
so every craft of this pass wears the same foil.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "weak-builder"))
import wlib  # noqa: E402
from wlib import *  # noqa: F401,F403,E402
import lib  # noqa: E402
from lib import V, unit, rot, box, frustum, rod, lathe, sphere, disc, torus, merge, xf, grid, quad, plate, prism, Model  # noqa: E402,F401

# ---- tones of film (sRGB, ours): each film in three tones, so a blanket reads as panels taped together ------------------------------
FOIL_GOLD = ("#C9A24A", "#B8913E", "#D6B25C")
FOIL_AMBER = ("#C27A34", "#AE6A2C", "#CF8A42")      # aluminised Kapton seen from the film side: amber to copper
FOIL_SILVER = ("#C3C9D0", "#B1B8C1", "#D1D6DC")
FOIL_BLACK = ("#2A2D34", "#33373F", "#24272D")      # carbon-loaded Kapton, black blanket
FOIL_DARKBLUE = ("#2B3142", "#343B4F", "#262B3A")   # germanium-coated black Kapton reads blue-black
TAPE = "#8E959F"


def blanket(m, label, c, u, v, su, sv, tones, seed=1, cut=0.22, crinkle=0.012, seams=True, lift=0.0, panels=(2, 2)):
    """One face of blanket: `panels` sheets taped together (each its own tone of the film and its own folds), on a face centred on c,
    spanning su along u and sv along v; the face looks along u x v. Seams are thin tape strips over the joins."""
    c, u, v = V(c), unit(u), unit(v)
    n = np.cross(u, v)
    pu, pv = panels
    # The tape is FLUSH (no coplanar layers, 2026-12-21): each sheet stops 15 mm short of a seam, and the 30 mm tape fills the strip between
    # sheets in the sheets' own plane (where the crinkle is zero, at a sheet's edge), so no tape lies over a sheet. Where two tapes cross
    # they are one square.
    t = 0.015 if seams else 0.0
    k = 0
    for i in range(pu):
        for j in range(pv):
            u0 = -su / 2 + su * i / pu + (t if i > 0 else 0)
            u1 = -su / 2 + su * (i + 1) / pu - (t if i < pu - 1 else 0)
            v0 = -sv / 2 + sv * j / pv + (t if j > 0 else 0)
            v1 = -sv / 2 + sv * (j + 1) / pv - (t if j < pv - 1 else 0)
            w, h = u1 - u0, v1 - v0
            m.add(label, "foil", tones[k % len(tones)], grid(c + u * (u0 + w / 2) + v * (v0 + h / 2) + n * lift, u, v, w, h, max(2, int(w / cut)), max(2, int(h / cut)), crinkle=crinkle, seed=seed * 31 + k))
            k += 1
    if seams and (pu > 1 or pv > 1):
        tape = []
        for i in range(1, pu):
            tape.append(grid(c + u * (-su / 2 + su * i / pu) + n * lift, u, v, 2 * t, sv))
        for j in range(1, pv):
            for i in range(pu):  # along v's seams, cut at the u seams so the strips never overlap
                u0 = -su / 2 + su * i / pu + (t if i > 0 else 0)
                u1 = -su / 2 + su * (i + 1) / pu - (t if i < pu - 1 else 0)
                tape.append(grid(c + u * ((u0 + u1) / 2) + v * (-sv / 2 + sv * j / pv) + n * lift, u, v, u1 - u0, 2 * t))
        m.add(label + "-tape", "body", TAPE, merge(tape))


def blanket_box(m, label, c, size, tones, faces="xXyYzZ", seed=1, cut=0.22, crinkle=0.012, panels=None, pad=0.01):
    """A box wrapped in blanket on the named faces (as lib.box: lower = minus), each face its own taped panels."""
    c = V(c)
    sx, sy, sz = size
    spec = {"X": ((1, 0, 0), (0, 1, 0), (0, 0, 1), sy, sz, sx), "x": ((-1, 0, 0), (0, 0, 1), (0, 1, 0), sz, sy, sx),
            "Y": ((0, 1, 0), (0, 0, 1), (1, 0, 0), sz, sx, sy), "y": ((0, -1, 0), (1, 0, 0), (0, 0, 1), sx, sz, sy),
            "Z": ((0, 0, 1), (1, 0, 0), (0, 1, 0), sx, sy, sz), "z": ((0, 0, -1), (0, 1, 0), (1, 0, 0), sy, sx, sz)}
    for k, f in enumerate(faces):
        n, u, v, su, sv, sn = spec[f]
        pn = panels or (max(1, int(round(su / 0.9))), max(1, int(round(sv / 0.9))))
        blanket(m, label, c + V(n) * (sn / 2 + pad), u, v, su, sv, tones, seed=seed + 7 * k, cut=cut, crinkle=crinkle, panels=pn)


def harness(m, pts, r=0.012, colour="#E8E6DE", seg=4, label="harness", clips=None):
    """A cable bundle along a polyline (a list of points), with small clamps at the corners."""
    P = [V(p) for p in pts]
    segs = [rod(P[i], P[i + 1], r, seg) for i in range(len(P) - 1)]
    m.add(label, "body", colour, merge(segs))
    if clips:
        m.add(label + "-clip", "body", clips, merge([box(p, (r * 3.2, r * 3.2, r * 3.2)) for p in P[1:-1]]))


def isogrid(m, label, c, u, v, su, sv, nu, nv, rib=0.02, height=0.03, colour="#D7DAD9", diag=True):
    """A machined isogrid pocket field on a face: ribs (only their tops and sides) in a grid, one diagonal across each pocket."""
    c, u, v = V(c), unit(u), unit(v)
    n = np.cross(u, v)
    R = np.column_stack([u, v, n])
    ribs = []
    for i in range(nu + 1):
        x = -su / 2 + su * i / nu
        ribs.append(box(c + u * x + n * height / 2, (rib, sv, height), R, faces="xXZ"))
    for j in range(nv + 1):
        y = -sv / 2 + sv * j / nv
        ribs.append(box(c + v * y + n * height / 2, (su, rib, height), R, faces="yYZ"))
    if diag:
        for i in range(nu):
            for j in range(nv):
                a = c + u * (-su / 2 + su * i / nu) + v * (-sv / 2 + sv * j / nv)
                b = a + u * (su / nu) + v * (sv / nv)
                if (i + j) % 2:
                    a, b = a + v * (sv / nv), b - v * (sv / nv)
                d = b - a
                L = np.linalg.norm(d)
                Rd = np.column_stack([unit(d), np.cross(n, unit(d)), n])
                ribs.append(box((a + b) / 2 + n * height * 0.4, (L, rib * 0.8, height * 0.8), Rd, faces="yYZ"))
    m.add(label, "body", colour, merge(ribs))


def lugs(m, label, pts, n, size=(0.06, 0.05, 0.04), colour="#1C1E22"):
    """Small hold-down lugs (release points) at points, standing out along n."""
    n = unit(V(n))
    R = up_frame(n, (0, 0, 1)) if abs(n[2]) < 0.9 else up_frame(n, (1, 0, 0))
    m.add(label, "body", colour, merge([box(V(p) + n * size[2] / 2, size, R) for p in pts]))


def gimbal_dish(m, label, base, axis, r, depth, arm=0.18, dish_col="#C9CED6", back_col="#E9EBEE", arm_col="#2A2D33", seg=20, mirror=False):
    """A gimballed reflector: a two-axis gimbal block on a post, a yoke, the paraboloid with its back and a feed on three struts."""
    base, w = V(base), unit(V(axis))
    u, v = lib.frame(w)
    m.add(label + "-post", "body", arm_col, frustum(base, base + w * arm * 0.5, 0.05, 0.04, 10))
    m.add(label + "-gimbal", "body", arm_col, box(base + w * arm * 0.6, (0.11, 0.09, 0.09), np.column_stack([u, v, w])))
    m.add(label + "-motor", "body", "#8F97A3", frustum(base + w * arm * 0.6 - u * 0.09, base + w * arm * 0.6 + u * 0.09, 0.032, 0.032, 10))
    vtx = base + w * (arm * 0.6 + 0.05)
    m.add(label + "-yoke", "body", arm_col, merge([rod(base + w * arm * 0.6 + k * u * 0.06, vtx + k * u * r * 0.55 + w * depth * 0.4, 0.012, 5) for k in (-1, 1)]))
    m.add(label + "-dish", "mirror" if mirror else "body", dish_col, lathe(vtx, w, [(depth * (k / 5) ** 2, r * k / 5) for k in range(6)], seg))
    back = lathe(vtx - w * 0.008, w, [(depth * (k / 5) ** 2, r * k / 5) for k in range(6)], seg)
    m.add(label + "-back", "body", back_col, (back[0], back[1][:, ::-1]))
    f = vtx + w * (r * r / (4 * depth))
    m.add(label + "-feed", "body", "#3A3F48", frustum(f - w * 0.04, f + w * 0.02, 0.025, 0.04, 10))
    m.add(label + "-strut", "body", "#B9BEC6", merge([rod(vtx + (math.cos(t) * u + math.sin(t) * v) * r * 0.92 + w * depth * 0.92, f, 0.005, 4) for t in (0.4, 2.5, 4.6)]))


def tracker(m, c, n, up=(0, 0, 1), r=0.045, body_col="#1E2025", baffle_col="#2E3238", label="star-tracker"):
    """A star tracker: a small electronics box, the optical head and its long black baffle."""
    c, n = V(c), unit(V(n))
    R = up_frame(n, up)
    m.add(label, "body", body_col, box(c + n * 0.04, (r * 2.6, r * 2.2, 0.08), R))
    # the head is an open tube and the lens is its top (no cap under the lens): a disc 1 mm over a cap fought it in the app's depth buffer
    m.add(label + "-head", "body", "#9AA1AB", frustum(c + n * 0.08, c + n * 0.12, r * 0.9, r * 0.9, 10, caps=False))
    m.add(label + "-baffle", "body", baffle_col, frustum(c + n * 0.12, c + n * 0.3, r * 0.95, r * 1.5, 12, caps=False))
    m.add(label + "-lens", "mirror", "#1A2230", disc(c + n * 0.12, n, r * 0.9, 10))



def flush_field(c, u, v, su, sv, nu, nv, margin=0.04, gap=0.016):
    """ONE PLANE, NO LAYERS (the coplanar rule of 21 Dec): a face su x sv (normal u x v) cut into an nu x nv field of elements and the
    strips around and between them, none overlapping. Returns (elements, strips) as two meshes on the same plane, to be added in two
    colours: cells and their frame, tiles and their lines. tools/stage-builder/coplanar.py finds nothing to fight between them."""
    c, u, v = V(c), unit(V(u)), unit(V(v))
    ew, eh = (su - 2 * margin - (nu - 1) * gap) / nu, (sv - 2 * margin - (nv - 1) * gap) / nv
    us = [-su / 2 + margin + i * (ew + gap) for i in range(nu)]
    vs = [-sv / 2 + margin + j * (eh + gap) for j in range(nv)]
    rect = lambda a0, a1, b0, b1: grid(c + u * ((a0 + a1) / 2) + v * ((b0 + b1) / 2), u, v, a1 - a0, b1 - b0)
    cells = [rect(a, a + ew, b, b + eh) for a in us for b in vs]
    a0, a1, b0, b1 = -su / 2 + margin, su / 2 - margin, -sv / 2 + margin, sv / 2 - margin
    strips = [rect(-su / 2, su / 2, -sv / 2, b0), rect(-su / 2, su / 2, b1, sv / 2), rect(-su / 2, a0, b0, b1), rect(a1, su / 2, b0, b1)]
    strips += [rect(a0, a1, vs[j] + eh, vs[j + 1]) for j in range(nv - 1)]
    strips += [rect(us[i] + ew, us[i + 1], b, b + eh) for b in vs for i in range(nu - 1)]
    return merge(cells), merge(strips)


def tracker_clear(m, c, n, up=(0, 0, 1), r=0.045, body_col="#1E2025", baffle_col="#2E3238", label="star-tracker"):
    """tracker() with no layers: the optical head's outer cap is left open and the lens is the head's end, so no two faces lie on one
    plane (tracker() puts its lens 1 mm over the head's cap, which coplanar.py reports)."""
    c, n = V(c), unit(V(n))
    R = up_frame(n, up)
    m.add(label, "body", body_col, box(c + n * 0.04, (r * 2.6, r * 2.2, 0.08), R))
    m.add(label + "-head", "body", "#9AA1AB", frustum(c + n * 0.08, c + n * 0.12, r * 0.9, r * 0.9, 10, caps=False))
    m.add(label + "-baffle", "body", baffle_col, frustum(c + n * 0.12, c + n * 0.3, r * 0.95, r * 1.5, 12, caps=False))
    m.add(label + "-lens", "mirror", "#1A2230", disc(c + n * 0.12, n, r * 0.9, 10))

FLUSH_TRACKER = False  # kept so the milcom-1 modules that set it still import; tracker() is flush for every model since main's own fix
FLATBOX = os.path.dirname(os.path.abspath(__file__))


def finish(model, fid):
    return wlib.finish(model, fid, out=os.path.join(FLATBOX, "out"))


def helix(m, base, axis, length, r, cup=None, label="helix", radome="#D9DBD6", band="#8E8A80", cup_col="#B9BEC6", tip=True, bands=3, seg=10, band_r=1.04):
    """A navigation helix: a cup on the deck, the radome over the winding (pale, with darker bands where the winding shows), a pointed tip."""
    b, w = V(base), unit(V(axis))
    cr = cup if cup is not None else r * 1.9
    m.add(label + "-cup", "body", cup_col, frustum(b, b + w * 0.05, cr * 0.7, cr, seg, caps=True))
    m.add(label, "body", radome, frustum(b + w * 0.05, b + w * length, r, r * 0.9, seg, caps=not tip))
    for k in range(bands):
        s = 0.05 + (length - 0.05) * (k + 0.6) / (bands + 0.4)
        m.add(label + "-band", "body", band, frustum(b + w * s, b + w * (s + 0.025), r * band_r, r * band_r, seg, caps=False))
    if tip:
        m.add(label, "body", radome, frustum(b + w * length, b + w * (length + r * 1.6), r * 0.9, 0.0, seg, caps=False))


def flush_cells(c, u, v, su, sv, cells, gap, bd):
    """A FLUSH cell face (no coplanar layers, 2026-12-21): the su x sv rectangle centred on c, in the plane u x v, cut into three meshes that
    never overlap: the cells, the lines between them, and the border round the field. Cut in strips (a row of cells and the short lines
    between them, then one long line to the next row), so a field of nu x nv cells costs 2 nu nv + nv + 3 quads. Returns (cells, lines, border)."""
    c, u, v = V(c), unit(u), unit(v)
    nu, nv = cells
    cu = (su - 2 * bd - (nu - 1) * gap) / nu
    cv = (sv - 2 * bd - (nv - 1) * gap) / nv

    def q(u0, u1, v0, v1):
        return grid(c + u * ((u0 + u1) / 2) + v * ((v0 + v1) / 2), u, v, u1 - u0, v1 - v0)
    U0, U1, V0, V1 = -su / 2 + bd, su / 2 - bd, -sv / 2 + bd, sv / 2 - bd
    border = [q(-su / 2, su / 2, -sv / 2, V0), q(-su / 2, su / 2, V1, sv / 2), q(-su / 2, U0, V0, V1), q(U1, su / 2, V0, V1)]
    cl, ln = [], []
    for b in range(nv):
        v0 = V0 + b * (cv + gap)
        for a in range(nu):
            u0 = U0 + a * (cu + gap)
            cl.append(q(u0, u0 + cu, v0, v0 + cv))
            if a < nu - 1:
                ln.append(q(u0 + cu, u0 + cu + gap, v0, v0 + cv))
        if b < nv - 1:
            ln.append(q(U0, U1, v0 + cv, v0 + cv + gap))
    return merge(cl), (merge(ln) if ln else None), merge(border)


def array_wing(m, sgn, x0, n, plen, pw, cells, yoke=0.8, gap=0.05, cell_col="#2B4580", frame_col="#2A2D33", back_col="#3A3F48", line_col="#9AA3B2",
               sada_col="#2A2D33", z=0.0, thick=0.03, label="panel", sada_r=0.13, flush=False):
    """One wing out of the +/-X face at x0: a drive, an A-frame yoke, then n panels each a dark frame round a field of cells (the cells
    on +Y), the cell field cut by light lines (`cells` = across, along). Returns the tip's x."""
    s = sgn
    m.add("sada", "body", sada_col, frustum((x0, 0, z), (x0 + s * 0.22, 0, z), sada_r, sada_r * 0.85, 12))
    xe = x0 + s * (0.22 + yoke)
    for k in (-1, 1):
        m.add("yoke", "body", frame_col, rod((x0 + s * 0.22, 0, z), (xe, 0, z + k * pw * 0.42), 0.025, 6))
    m.add("yoke", "body", frame_col, rod((xe, 0, z - pw * 0.45), (xe, 0, z + pw * 0.45), 0.022, 6))
    xs = xe
    for i in range(n):
        xc = xs + s * plen / 2
        m.add(label + "-frame", "body", frame_col, box((xc, 0, z), (plen, thick, pw), faces="xXzZ"))
        m.add(label + "-back", "body", back_col, box((xc, 0, z), (plen, thick, pw), faces="y"))
        # the +Y face itself cut into cells, light lines and the dark border (flush_cells): nothing stands on anything, so nothing fights
        cm, lm, bm = flush_cells((xc, thick / 2, z), (0, 0, 1), (1, 0, 0), pw, plen, cells, 0.012, 0.046)
        m.add("solar-panel", "solar-panel", cell_col, cm)
        if lm is not None:
            m.add(label + "-line", "body", line_col, lm)
        m.add(label + "-frame", "body", frame_col, bm)
        if i < n - 1:
            m.add("hinge", "body", frame_col, merge([box((xs + s * (plen + gap / 2), 0, z + k * pw * 0.3), (gap + 0.02, thick * 1.4, 0.08)) for k in (-1, 1)]))
        xs += s * (plen + gap)
    return xs


# models-milcom-6: begin -- NO LAYERS for the flat-box builders (the coplanar rule of 21 Dec, tools/stage-builder/coplanar.py)
def inlay(c, u, v, a0, a1, b0, b1, groups):
    """ONE PLANE, NO LAYERS: the rectangle [a0, a1] x [b0, b1] of the plane through c (coordinates along u and v, face u x v) cut along
    every edge of the rectangles in `groups` (a list of lists of (a0, a1, b0, b1)). Returns [base, group 1, group 2, ...] as meshes on
    that one plane: each piece belongs to the first group whose rectangle holds it, or to the base. Cells on a board, a patch on a
    deck, a plate on a face: each colour a face of the surface itself, none over another."""
    c, u, v = V(c), unit(V(u)), unit(V(v))
    As = sorted({a0, a1} | {min(max(r[0], a0), a1) for g in groups for r in g} | {min(max(r[1], a0), a1) for g in groups for r in g})
    Bs = sorted({b0, b1} | {min(max(r[2], b0), b1) for g in groups for r in g} | {min(max(r[3], b0), b1) for g in groups for r in g})
    out = [[] for _ in range(len(groups) + 1)]
    for i in range(len(As) - 1):
        for j in range(len(Bs) - 1):
            w, h = As[i + 1] - As[i], Bs[j + 1] - Bs[j]
            if w <= 1e-9 or h <= 1e-9:
                continue
            ma, mb = (As[i] + As[i + 1]) / 2, (Bs[j] + Bs[j + 1]) / 2
            k = next((g + 1 for g, rs in enumerate(groups) if any(r[0] < ma < r[1] and r[2] < mb < r[3] for r in rs)), 0)
            out[k].append(grid(c + u * ma + v * mb, u, v, w, h))
    return [merge(p) for p in out]


def add_some(m, label, role, colour, mesh):
    """m.add, skipping an empty mesh (an inlay group with no piece)."""
    if mesh is not None and len(mesh[1]):
        m.add(label, role, colour, mesh)


def cell_rects(a0, a1, b0, b1, nu, nv, gap):
    """nu x nv cells filling [a0, a1] x [b0, b1] with `gap` between them, as rectangles for inlay()."""
    cw, ch = (a1 - a0 - (nu - 1) * gap) / nu, (b1 - b0 - (nv - 1) * gap) / nv
    return [(a0 + i * (cw + gap), a0 + i * (cw + gap) + cw, b0 + j * (ch + gap), b0 + j * (ch + gap) + ch) for i in range(nu) for j in range(nv)]


def array_wing_flush(m, sgn, x0, n, plen, pw, cells, yoke=0.8, gap=0.05, cell_col="#2B4580", frame_col="#2A2D33", back_col="#3A3F48",
                     line_col="#9AA3B2", sada_col="#2A2D33", z=0.0, thick=0.03, label="panel", sada_r=0.13):
    """array_wing() with no layers: each panel's +Y face is the dark border, the light lines and the cells cut from one plane (inlay)."""
    s = sgn
    m.add("sada", "body", sada_col, frustum((x0, 0, z), (x0 + s * 0.22, 0, z), sada_r, sada_r * 0.85, 12))
    xe = x0 + s * (0.22 + yoke)
    for k in (-1, 1):
        m.add("yoke", "body", frame_col, rod((x0 + s * 0.22, 0, z), (xe, 0, z + k * pw * 0.42), 0.025, 6))
    m.add("yoke", "body", frame_col, rod((xe, 0, z - pw * 0.45), (xe, 0, z + pw * 0.45), 0.022, 6))
    xs = xe
    bd = 0.04
    for i in range(n):
        xc = xs + s * plen / 2
        m.add(label + "-frame", "body", frame_col, box((xc, 0, z), (plen, thick, pw), faces="xXzZ"))
        m.add(label + "-back", "body", back_col, box((xc, 0, z), (plen, thick, pw), faces="y"))
        nu, nv = cells
        inner = [(-pw / 2 + bd, pw / 2 - bd, -plen / 2 + bd, plen / 2 - bd)]
        border, cellm, linem = inlay((xc, thick / 2, z), (0, 0, 1), (1, 0, 0), -pw / 2, pw / 2, -plen / 2, plen / 2,
                                   [cell_rects(-pw / 2 + bd + 0.006, pw / 2 - bd - 0.006, -plen / 2 + bd + 0.006, plen / 2 - bd - 0.006, nu, nv, 0.012), inner])
        add_some(m, label + "-frame", "body", frame_col, border)
        add_some(m, label + "-line", "body", line_col, linem)
        add_some(m, "solar-panel", "solar-panel", cell_col, cellm)
        if i < n - 1:
            m.add("hinge", "body", frame_col, merge([box((xs + s * (plen + gap / 2), 0, z + k * pw * 0.3), (gap + 0.02, thick * 1.4, 0.08)) for k in (-1, 1)]))
        xs += s * (plen + gap)
    return xs

def inlay_poly(c, u, v, poly, groups):
    """inlay() inside a CONVEX outline: `poly` the outline's corners (a, b) along u and v, in either turn. Each piece of the cut is
    clipped to the outline. Returns [base, group 1, ...] as meshes on the one plane, each face looking along u x v."""
    c, u, v = V(c), unit(V(u)), unit(V(v))
    P = [tuple(map(float, q)) for q in poly]
    area = sum(P[i][0] * P[(i + 1) % len(P)][1] - P[(i + 1) % len(P)][0] * P[i][1] for i in range(len(P)))
    if area < 0:
        P = P[::-1]

    def clip(pts):
        for i in range(len(P)):
            (ax, ay), (bx, by) = P[i], P[(i + 1) % len(P)]
            side = lambda q: (bx - ax) * (q[1] - ay) - (by - ay) * (q[0] - ax)
            out, n = [], len(pts)
            for k in range(n):
                p0, p1 = pts[k], pts[(k + 1) % n]
                s0, s1 = side(p0), side(p1)
                if s0 >= 0:
                    out.append(p0)
                if (s0 >= 0) != (s1 >= 0):
                    t = s0 / (s0 - s1)
                    out.append((p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t))
            pts = out
            if not pts:
                break
        return pts
    a0, a1 = min(q[0] for q in P), max(q[0] for q in P)
    b0, b1 = min(q[1] for q in P), max(q[1] for q in P)
    As = sorted({a0, a1} | {min(max(x, a0), a1) for g in groups for r in g for x in r[:2]})
    Bs = sorted({b0, b1} | {min(max(y, b0), b1) for g in groups for r in g for y in r[2:]})
    out = [[] for _ in range(len(groups) + 1)]
    for i in range(len(As) - 1):
        for j in range(len(Bs) - 1):
            if As[i + 1] - As[i] <= 1e-9 or Bs[j + 1] - Bs[j] <= 1e-9:
                continue
            ma, mb = (As[i] + As[i + 1]) / 2, (Bs[j] + Bs[j + 1]) / 2
            k = next((g + 1 for g, rs in enumerate(groups) if any(r[0] < ma < r[1] and r[2] < mb < r[3] for r in rs)), 0)
            q = clip([(As[i], Bs[j]), (As[i + 1], Bs[j]), (As[i + 1], Bs[j + 1]), (As[i], Bs[j + 1])])
            if len(q) < 3:
                continue
            Vv = np.array([c + u * x + v * y for x, y in q])
            F = np.array([[0, t, t + 1] for t in range(1, len(q) - 1)], dtype=np.int64)
            out[k].append((Vv, F))
    return [merge(p) for p in out]
# models-milcom-6: end
def flat_cells(c, u, v, su, sv, cells, gap, border):
    """One flat face (centre c, spanning su along u and sv along v, facing u x v) cut into three NON-OVERLAPPING meshes: the border ring,
    the cells (cells = (along u, along v)) and the lines between them. For a cell field with no layer over another (the no-coplanar rule)."""
    c, u, v = V(c), unit(u), unit(v)
    nu, nv = cells
    iu, iv = su - 2 * border, sv - 2 * border
    cu, cv = (iu - (nu + 1) * gap) / nu, (iv - (nv + 1) * gap) / nv
    ring = merge([grid(c + v * (sv / 2 - border / 2), u, v, su, border), grid(c - v * (sv / 2 - border / 2), u, v, su, border),
                  grid(c + u * (su / 2 - border / 2), u, v, border, iv), grid(c - u * (su / 2 - border / 2), u, v, border, iv)])
    def cuts(span, n, cl):
        xs, k = [-span / 2], []
        x = -span / 2
        for i in range(n):
            x += gap; xs.append(x); k.append(False)
            x += cl; xs.append(x); k.append(True)
        xs.append(span / 2); k.append(False)
        return xs, k
    us, uk = cuts(iu, nu, cu)
    vs, vk = cuts(iv, nv, cv)
    cel, rest = [], []
    for a in range(len(uk)):
        for b in range(len(vk)):
            w, h = us[a + 1] - us[a], vs[b + 1] - vs[b]
            if w > 1e-9 and h > 1e-9:
                (cel if uk[a] and vk[b] else rest).append(grid(c + u * (us[a] + w / 2) + v * (vs[b] + h / 2), u, v, w, h))
    return ring, merge(cel), merge(rest)
