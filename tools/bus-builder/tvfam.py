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
