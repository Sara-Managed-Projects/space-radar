"""Shared finishes for the transfer vehicles and hosted buses (models/transfer-1, 2026-12-22): painted or anodised panels with panel lines,
quilted blanket, radiator tiles with heat pipes, thruster pods with nozzles, dispensers with doors and their hinge, ports with a bolt ring."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402


def panelled(m, size, faces, col, seam="#7C838E", tile=0.3, c=(0, 0, 0), label="panels", out=0.0):
    """Painted or anodised panels with panel lines on the chosen faces of a box (`out` lifts them off the face)."""
    for f in faces:
        n, u, v = (V(a) for a in AX[f])
        half = abs(n @ V(size)) / 2 + out
        su, sv = abs(u @ V(size)), abs(v @ V(size))
        el, st = flush_field(tuple(V(c) + n * half), tuple(u), tuple(v), su, sv, max(1, round(su / tile)), max(1, round(sv / tile)),
                             margin=0.01, gap=0.008)
        m.add(label, "body", col, el)
        m.add(label + "-lines", "body", seam, st)


def radiator(m, c, n, u, v, su, sv, nu=3, pipes=3, label="radiator"):
    """White radiator tiles on a face (centre c, normal n = u x v) with heat pipes laid across them."""
    c, n, u, v = V(c), unit(V(n)), unit(V(u)), unit(V(v))
    el, st = flush_field(tuple(c), tuple(u), tuple(v), su, sv, nu, 1, margin=0.015, gap=0.01)
    m.add(label, "body", "#EEF0F2", el)
    m.add(label + "-frame", "body", "#9AA1AC", st)
    for k in range(pipes):
        t = (k + 0.5) / pipes - 0.5
        a = c + n * 0.008 + u * (t * su * 0.85) - v * (sv * 0.45)
        b = c + n * 0.008 + u * (t * su * 0.85) + v * (sv * 0.45)
        m.add(label + "-pipe", "body", "#B9BEC6", lib.rod(tuple(a), tuple(b), 0.005, 5))


def pod(m, c, d, w=0.08, n=2, label="thruster-pod"):
    """A thruster pod: a small box on the face, n nozzles along d (unit axis) splayed a little."""
    c, d = V(c), unit(V(d))
    m.add(label, "body", "#8F97A3", lib.box(tuple(c), (w, w, w)))
    side = unit(V((d[1], d[2], d[0])) - d * (d @ V((d[1], d[2], d[0]))))
    for k in range(n):
        o = c + d * (w / 2) + side * ((k - (n - 1) / 2) * w * 0.45)
        m.add(label + "-nozzle", "body", "#3A3F48", lib.frustum(tuple(o), tuple(o + d * 0.035), 0.008, 0.016, 8, caps=False))


def port(m, c, n, r, label="port"):
    """A payload port: a dark disc with a bolt ring 6 mm off the face."""
    c, n = V(c), unit(V(n))
    m.add(label, "body", "#2A2C31", lib.disc(tuple(c + n * 0.006), tuple(n), r, 14))
    m.add(label + "-ring", "body", "#C3C9D0", lib.torus(tuple(c + n * 0.006), tuple(n), r + 0.012, 0.006, 14, 4))


def prism(m, n, r, h, z0=0.0, col="#E9EBEE", seam="#7C838E", tile=0.4, mli=None, ends=("#8F97A3", "#8F97A3"), label="prism"):
    """An n-sided prism along Z (flat-to-flat radius r, height h, centred on z0): a dark core, each wall in painted panels with panel
    lines (or, where `mli` names a colour, quilted blanket) 6 mm off the core, and end decks."""
    import numpy as np
    side = 2 * r * math.tan(math.pi / n)
    R = lib.rot("z", 180.0 / n)  # the frustum puts a vertex on +X; turn it so its flats face the walls
    m.add(label + "-core", "body", BLACK, lib.xf(lib.frustum((0, 0, z0 - h / 2), (0, 0, z0 + h / 2), (r - 0.03) / math.cos(math.pi / n), (r - 0.03) / math.cos(math.pi / n), n), R=R))
    for k in range(n):
        a = 2 * math.pi * k / n
        nrm = np.array([math.cos(a), math.sin(a), 0.0])
        t = np.array([-math.sin(a), math.cos(a), 0.0])
        c = tuple(nrm * (r + 0.006) + np.array([0, 0, z0]))
        nu, nv = max(1, round(side / tile)), max(1, round(h / tile))
        if mli and k % 2:
            el, st = flush_field(c, tuple(t), (0, 0, 1), side - 0.02, h - 0.02, nu, nv, margin=0.015, gap=0.02, crinkle=0.012, seed=k * 13, div=3)
            m.add(label + "-mli", "foil", mli, el)
            m.add(label + "-mli-seams", "foil", "#7A5E22", st)
        else:
            el, st = flush_field(c, tuple(t), (0, 0, 1), side - 0.02, h - 0.02, nu, nv, margin=0.01, gap=0.008)
            m.add(label + "-panels", "body", col, el)
            m.add(label + "-lines", "body", seam, st)
    for s, cz in ((1, ends[0]), (-1, ends[1])):
        m.add(label + "-deck", "body", cz, lib.xf(lib.disc((0, 0, z0 + s * (h / 2 + 0.004)), (0, 0, s), r / math.cos(math.pi / n) - 0.01, n), R=R))


def star_wings(m, n, z, r0, pl, pw, cells=(4, 3), tilt=0.0, label="wing"):
    """n panels fanned round the Z axis at height z, from radius r0 out, cells facing -Z (sunward when the Earth deck is +Z), framed backs."""
    import numpy as np
    for k in range(n):
        a = 2 * math.pi * k / n + math.pi / 2
        u = np.array([math.cos(a), math.sin(a), 0.0])
        v = np.array([-math.sin(a), math.cos(a), 0.0])
        c = u * (r0 + pl / 2) + np.array([0, 0, z])
        m.add(label + "-back", "body", BLACK, lib.xf(lib.box((r0 + pl / 2, 0, z), (pl, pw, 0.025), faces="xXyYZ"), R=lib.rot("z", math.degrees(a))))
        el, st = flush_field(tuple(c - np.array([0, 0, 0.0125])), tuple(v), tuple(u), pw, pl, cells[1], cells[0], margin=0.02, gap=0.015)
        m.add(label + "-cells", "solar-panel", CELL, el)
        m.add(label + "-cell-frame", "body", SILVER_D, st)
        panel_back(m, tuple(c), (0, 0, -1), tuple(v), tuple(u), pw, pl, 0.025, 1, 2)
        m.add(label + "-hinge", "body", "#9AA1AC", lib.rod(tuple(u * (r0 - 0.08) + np.array([0, 0, z])), tuple(u * r0 + np.array([0, 0, z])), 0.02, 6))


def standard(m, P):
    """A form from a short spec (models/big-2 on): body, finishes, Earth-deck payloads, aft-end parts and wings; every face carries
    panels, blanket, tiles or a radiator, every small part sits at least 5 mm proud of what it stands on.
    P: body ('box', (sx, sy, sz)) | ('prism', n, r, h); white: faces in panels; mli: (faces, colour); payload: list of
    ('camera', x, y, r, l) | ('sar', w, l) | ('array', w, l, nu, nv) | ('dish', x, y, r) | ('box', x, y, (a, b, c), colour) | ('dome', x, y, r);
    wings: ('side', pl, pw, n, (cu, cv)[, sides]) | ('star', n, pl, pw) | None; engine: True for a main engine aft."""
    kind = P["body"][0]
    if kind == "box":
        S = P["body"][1]
        sx, sy, sz = S
        m.add("core", "body", BLACK, lib.box((0, 0, 0), (sx - 0.06, sy - 0.06, sz - 0.06)))
        tile = P.get("tile", max(0.2, min(sx, sy, sz) / 3))
        if P.get("white"):
            panelled(m, S, P["white"], P.get("wall", "#E9EBEE"), tile=tile, label="panels")
        if P.get("mli"):
            quilt(m, S, P["mli"][0], P["mli"][1], "#7A5E22" if P["mli"][1] == "#C9A23A" else "#5A606A", cushion=tile, crinkle=0.012, seed=5, label="mli")
        for f in P.get("cells", ""):
            n_, u_, v_ = (V(q) for q in AX[f])
            half = abs(n_ @ V(S)) / 2 + 0.006
            su, sv = abs(u_ @ V(S)), abs(v_ @ V(S))
            el, st = flush_field(tuple(n_ * half), tuple(u_), tuple(v_), su, sv, max(1, round(su / 0.25)), max(1, round(sv / 0.25)), margin=0.02, gap=0.012)
            m.add("body-cells", "solar-panel", CELL, el)
            m.add("body-cell-frame", "body", SILVER_D, st)
        if "Y" in P.get("white", ""):
            radiator(m, (0, sy / 2 + 0.006, 0), (0, 1, 0), (0, 0, 1), (1, 0, 0), sz * 0.7, sx * 0.7, nu=4, pipes=4)
        top, bot, rx, ry = sz / 2, -sz / 2, sx / 2, sy / 2
        for (x, y) in ((rx + 0.012, ry + 0.012), (-rx - 0.012, ry + 0.012), (rx + 0.012, -ry - 0.012), (-rx - 0.012, -ry - 0.012)):
            m.add("corner-rail", "body", "#B9BEC6", lib.box((x, y, 0), (0.024, 0.024, sz)))
        m.add("earth-deck", "body", "#8F97A3", lib.box((0, 0, top + 0.006), (sx, sy, 0.012)))
        m.add("aft-deck", "body", "#8F97A3", lib.box((0, 0, bot - 0.006), (sx, sy, 0.012)))
        top, bot = top + 0.012, bot - 0.012
    else:
        _, n, r, h = P["body"]
        prism(m, n, r, h, z0=0.0, mli=P.get("mli", (None, None))[1], tile=P.get("tile", max(0.3, h / 4)))
        sx = sy = 2 * r
        sz = h
        top, bot, rx, ry = h / 2 + 0.008, -h / 2 - 0.008, r * 0.7, r * 0.7
    for p in P.get("payload", []):
        t = p[0]
        if t == "camera":
            _, x, y, r_, l_ = p
            m.add("camera-barrel", "body", "#E9EBEE", lib.frustum((x, y, top), (x, y, top + l_), r_, r_, 18))
            m.add("camera-baffle", "body", BLACK, lib.frustum((x, y, top + l_), (x, y, top + l_ + r_ * 0.3), r_, r_ * 1.1, 18, caps=False))
            m.add("barrel-ring", "body", "#9AA1AC", lib.torus((x, y, top + l_ * 0.5), (0, 0, 1), r_ + 0.006, 0.012, 18, 4))
        elif t == "sar":
            _, w, l_ = p
            m.add("sar-back", "body", "#3A3F48", lib.box((0, 0, top + 0.2), (w, l_, 0.06), faces="xXyYz"))
            el, st = flush_field((0, 0, top + 0.232), (1, 0, 0), (0, 1, 0), w, l_, max(2, round(w / 0.35)), max(2, round(l_ / 0.35)), margin=0.02, gap=0.012)
            m.add("sar-tiles", "body", "#C3C9D0", el)
            m.add("sar-tile-lines", "body", "#5A606A", st)
            for (x, y) in ((rx * 0.6, ry * 0.6), (-rx * 0.6, ry * 0.6), (rx * 0.6, -ry * 0.6), (-rx * 0.6, -ry * 0.6)):
                m.add("sar-strut", "body", "#9AA1AC", lib.rod((x, y, top), (x, y, top + 0.17), 0.025, 6))
        elif t == "array":
            _, w, l_, nu, nv = p
            el, st = flush_field((0, 0, top + 0.006), (1, 0, 0), (0, 1, 0), w, l_, nu, nv, margin=0.02, gap=0.012)
            m.add("array-tiles", "body", "#2A2C31", el)
            m.add("array-frame", "body", "#9AA1AC", st)
        elif t == "dish":
            _, x, y, r_ = p
            m.add("dish-boom", "body", "#9AA1AC", lib.rod((x, y, top), (x, y, top + r_ * 1.2), 0.02, 6))
            m.add("dish", "body", WHITE, lib.frustum((x, y, top + r_ * 1.2), (x, y, top + r_ * 1.5), 0.04, r_, 16, caps=False))
        elif t == "box":
            _, x, y, size, col = p
            m.add("instrument", "foil" if col == "#C9A23A" else "body", col, lib.box((x, y, top + size[2] / 2), size, crinkle=0.006 if col == "#C9A23A" else 0.0, seed=4))
        elif t == "dome":
            _, x, y, r_ = p
            m.add("dome", "body", WHITE, lib.sphere((x, y, top), r_, 6, 12))
    # the aft end: two star trackers with baffles, two thruster pods, a GPS patch, a whip, a main engine if asked
    for (x, y) in ((rx * 0.5, ry * 0.5), (-rx * 0.5, ry * 0.5)):
        m.add("star-tracker", "body", "#2A2C31", lib.box((x, y, bot - 0.05), (0.1, 0.1, 0.1)))
        m.add("tracker-baffle", "body", BLACK, lib.frustum((x, y, bot - 0.1), (x, y, bot - 0.2), 0.035, 0.06, 10, caps=False))
    for (x, y) in ((rx * 0.6, -ry * 0.6), (-rx * 0.6, -ry * 0.6)):
        pod(m, (x, y, bot - 0.045), (0, 0, -1), w=0.09)
    m.add("gps-patch", "body", WHITE, lib.box((0.0, -ry * 0.3, bot - 0.006), (0.08, 0.08, 0.012)))
    whip(m, (0.0, ry * 0.5, bot), (0.0, ry * 0.5, bot - 0.5), r=0.004)
    if P.get("engine"):
        m.add("engine", "body", "#3A3F48", lib.frustum((0, 0, bot), (0, 0, bot - 0.25), 0.06, 0.15, 12, caps=False))
    w = P.get("wings")
    if w and w[0] == "side":
        side_panels(m, (sx, sy, sz), w[1], w[2], n=w[3], cells=w[4], sides=w[5] if len(w) > 5 else (-1, 1))
    elif w and w[0] == "star":
        star_wings(m, w[1], bot - 0.3, max(sx, sy) / 2 + 0.05, w[2], w[3], cells=(6, 3))
