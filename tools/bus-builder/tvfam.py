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
