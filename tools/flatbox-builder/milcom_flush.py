"""Flush faces for the milcom builders (models-milcom-2, 2026-12-21): a cell field and the lines between its cells as NON-OVERLAPPING
faces of one plane, so that nothing lies a few mm over anything else (a cell layer over its board fights it under the app's log depth
buffer). `tiled_face` is the same cut as tools/stage-builder/lib.py `tiled_face` of the smallsat-1 review; it is here until that lands."""
import numpy as np

import lib  # noqa: F401
from lib import V, unit, grid, merge


def tiled_face(c, u, v, su, sv, cells, gap, border=None, split_rim=False):
    """The rectangle centred on c (sides su along u, sv along v) cut along every cell edge: returns (cells mesh, the rest mesh). `gap` and
    `border` are one number or one per axis (u, v)."""
    c, u, v = V(c), unit(u), unit(v)
    nu, nv = cells
    gu, gv = (gap, gap) if np.isscalar(gap) else gap
    border = (gu, gv) if border is None else border
    bu, bv = (border, border) if np.isscalar(border) else border
    cu = (su - 2 * bu - (nu - 1) * gu) / nu
    cv = (sv - 2 * bv - (nv - 1) * gv) / nv

    def cuts(s, n, cl, gap, bd):
        xs, kinds = [-s / 2], []
        x = -s / 2 + bd
        xs.append(x); kinds.append(False)
        for i in range(n):
            x += cl; xs.append(x); kinds.append(True)
            if i < n - 1:
                x += gap; xs.append(x); kinds.append(False)
        xs.append(s / 2); kinds.append(False)
        return xs, kinds
    us, uk = cuts(su, nu, cu, gu, bu)
    vs, vk = cuts(sv, nv, cv, gv, bv)
    cell, rest, rim = [], [], []
    for i in range(len(uk)):
        for j in range(len(vk)):
            w, h = us[i + 1] - us[i], vs[j + 1] - vs[j]
            if w <= 1e-9 or h <= 1e-9:
                continue
            q = grid(c + u * (us[i] + w / 2) + v * (vs[j] + h / 2), u, v, w, h)
            if uk[i] and vk[j]:
                cell.append(q)
            elif i in (0, len(uk) - 1) or j in (0, len(vk) - 1):
                rim.append(q)
            else:
                rest.append(q)
    if split_rim:
        return merge(cell), (merge(rest) if rest else None), (merge(rim) if rim else None)
    rest += rim
    return merge(cell), (merge(rest) if rest else None)


def flush_cells(m, c, u, v, su, sv, cells, gap, border, cell_col, line_col, label="panel", rim_col=None):
    """The cell side of a panel whose box was built WITHOUT that face: the cells (role solar-panel) and the frame and lines between them
    (role body), one plane. `u x v` must point out of the panel (the side the cells face)."""
    cm, rest, rim = tiled_face(c, u, v, su, sv, cells, gap, border, split_rim=True)
    m.add("solar-panel", "solar-panel", cell_col, cm)
    if rim_col is None and rim is not None:
        rest = rim if rest is None else merge([rest, rim])
        rim = None
    if rest is not None:
        m.add(label + "-line", "body", line_col, rest)
    if rim is not None:
        m.add(label + "-rim", "body", rim_col, rim)


def tracker(m, c, n, up=(0, 0, 1), r=0.045, body_col="#1E2025", baffle_col="#2E3238", label="star-tracker"):
    """flib.tracker with its lens AS the head's top face (flib's lies 1 mm over the head's cap and fights it): the box, the open head,
    its floor, the lens filling its top, the baffle."""
    import flib
    from lib import box, frustum, disc
    c, n = V(c), unit(V(n))
    R = flib.up_frame(n, up)
    m.add(label, "body", body_col, box(c + n * 0.04, (r * 2.6, r * 2.2, 0.08), R))
    m.add(label + "-head", "body", "#9AA1AB", frustum(c + n * 0.08, c + n * 0.12, r * 0.9, r * 0.9, 10, caps=False))
    m.add(label + "-lens", "mirror", "#1A2230", disc(c + n * 0.12, n, r * 0.9, 10))
    m.add(label + "-baffle", "body", baffle_col, frustum(c + n * 0.12, c + n * 0.3, r * 0.95, r * 1.5, 12, caps=False))


def array_wing(m, sgn, x0, n, plen, pw, cells, yoke=0.8, gap=0.05, cell_col="#2B4580", frame_col="#2A2D33", back_col="#3A3F48", line_col="#9AA3B2",
               sada_col="#2A2D33", z=0.0, thick=0.03, label="panel", sada_r=0.13):
    """flib.array_wing with the cell side FLUSH: the panel box has no +Y face, and the cells, the light lines between them and the dark
    rim are faces of the panel's own +Y plane (flib's lie 2 and 4 mm over a line plate and fight it). Returns the tip's x."""
    from lib import box, frustum, rod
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
        flush_cells(m, (xc, thick / 2, z), (0, 0, 1), (1, 0, 0), pw, plen, cells, 0.012, 0.04, cell_col, line_col, label=label, rim_col=frame_col)
        if i < n - 1:
            m.add("hinge", "body", frame_col, merge([box((xs + s * (plen + gap / 2), 0, z + k * pw * 0.3), (gap + 0.02, thick * 1.4, 0.08)) for k in (-1, 1)]))
        xs += s * (plen + gap)
    return xs


def blanket(m, label, c, u, v, su, sv, tones, seed=1, cut=0.22, crinkle=0.012, seams=True, lift=0.0, panels=(2, 2)):
    """flib.blanket with its folds kept OFF what it wraps: the sheet's plane is raised by `crinkle`, so a fold that sinks by `crinkle`
    lands on the plane given and never within a few mm of the face under it, and the seam tape rides clear of the highest fold
    (flib's sheet sinks into the face it was put 10 mm over, and its tape lies inside the folds: both fight)."""
    import flib
    from lib import box
    c, u, v = V(c), unit(u), unit(v)
    n = np.cross(u, v)
    pu, pv = panels
    k = 0
    for i in range(pu):
        for j in range(pv):
            cu = -su / 2 + su * (i + 0.5) / pu
            cv = -sv / 2 + sv * (j + 0.5) / pv
            w, h = su / pu, sv / pv
            m.add(label, "foil", tones[k % len(tones)], grid(c + u * cu + v * cv + n * (lift + crinkle), u, v, w, h, max(2, int(w / cut)),
                                                            max(2, int(h / cut)), crinkle=crinkle, seed=seed * 31 + k))
            k += 1
    if seams and (pu > 1 or pv > 1):
        R = np.column_stack([u, v, n])
        up = lift + 2 * crinkle + 0.008
        tape = []
        for i in range(1, pu):
            tape.append(box(c + u * (-su / 2 + su * i / pu) + n * up, (0.03, sv, 0.004), R, faces="Z"))
        for j in range(1, pv):
            tape.append(box(c + v * (-sv / 2 + sv * j / pv) + n * up, (su, 0.03, 0.004), R, faces="Z"))
        m.add(label + "-tape", "body", flib.TAPE, merge(tape))


def blanket_box(m, label, c, size, tones, faces="xXyYzZ", seed=1, cut=0.22, crinkle=0.012, panels=None, pad=0.006):
    """flib.blanket_box on this module's blanket: the sheets' lowest fold `pad` clear of the box."""
    c = V(c)
    sx, sy, sz = size
    spec = {"X": ((1, 0, 0), (0, 1, 0), (0, 0, 1), sy, sz, sx), "x": ((-1, 0, 0), (0, 0, 1), (0, 1, 0), sz, sy, sx),
            "Y": ((0, 1, 0), (0, 0, 1), (1, 0, 0), sz, sx, sy), "y": ((0, -1, 0), (1, 0, 0), (0, 0, 1), sx, sz, sy),
            "Z": ((0, 0, 1), (1, 0, 0), (0, 1, 0), sx, sy, sz), "z": ((0, 0, -1), (0, 1, 0), (1, 0, 0), sy, sx, sz)}
    for k, f in enumerate(faces):
        n, u, v, su, sv, sn = spec[f]
        pn = panels or (max(1, int(round(su / 0.9))), max(1, int(round(sv / 0.9))))
        blanket(m, label, c + V(n) * (sn / 2 + pad), u, v, su, sv, tones, seed=seed + 7 * k, cut=cut, crinkle=crinkle, panels=pn)


def gimbal_dish(m, label, base, axis, r, depth, arm=0.18, dish_col="#C9CED6", back_col="#E9EBEE", arm_col="#2A2D33", seg=20, mirror=False):
    """flib.gimbal_dish with the reflector's back 7 mm clear of the gimbal block (flib's back starts 3 mm under the block's top and
    fights it)."""
    import math
    import lib
    from lib import frustum, box, rod, lathe
    base, w = V(base), unit(V(axis))
    u, v = lib.frame(w)
    m.add(label + "-post", "body", arm_col, frustum(base, base + w * arm * 0.5, 0.05, 0.04, 10))
    m.add(label + "-gimbal", "body", arm_col, box(base + w * arm * 0.6, (0.11, 0.09, 0.09), np.column_stack([u, v, w])))
    m.add(label + "-motor", "body", "#8F97A3", frustum(base + w * arm * 0.6 - u * 0.09, base + w * arm * 0.6 + u * 0.09, 0.032, 0.032, 10))
    vtx = base + w * (arm * 0.6 + 0.06)
    m.add(label + "-yoke", "body", arm_col, merge([rod(base + w * arm * 0.6 + k * u * 0.06, vtx + k * u * r * 0.55 + w * depth * 0.4, 0.012, 5) for k in (-1, 1)]))
    m.add(label + "-dish", "mirror" if mirror else "body", dish_col, lathe(vtx, w, [(depth * (k / 5) ** 2, r * k / 5) for k in range(6)], seg))
    back = lathe(vtx - w * 0.008, w, [(depth * (k / 5) ** 2, r * k / 5) for k in range(6)], seg)
    m.add(label + "-back", "body", back_col, (back[0], back[1][:, ::-1]))
    f = vtx + w * (r * r / (4 * depth))
    m.add(label + "-feed", "body", "#3A3F48", frustum(f - w * 0.04, f + w * 0.02, 0.025, 0.04, 10))
    m.add(label + "-strut", "body", "#B9BEC6", merge([rod(vtx + (math.cos(t) * u + math.sin(t) * v) * r * 0.92 + w * depth * 0.92, f, 0.005, 4) for t in (0.4, 2.5, 4.6)]))
