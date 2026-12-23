"""Capella Space's third-generation radar satellite, Acadia (CAPELLA-11 to -22 in today's catalogue).

Metres, the app's axes for a satellite: the reflector's concave face toward the Earth (+Z), the bus at its rim on +X, the six solar
panels in a plane over the rim with their cells on +Z, as the maker's render has them on the reflector's side.

PUBLISHED: McDowell's GCAT (CC BY 4.0): bus 'Acadia', maker Capella Space, 180 kg (flagged uncertain), a 0.5 m by 0.3 m body, a
3.5 m span, shape 'Box + pan + Dish + boom'.
READ OFF A PICTURE, LOOKED AT ONLY (Capella Space's 2022 render of Acadia, as SpaceNews and Capella's own announcement print it;
all rights reserved, nothing of it is in the file; redrawn 22 Dec 2026 to follow it instead of a copy on a site whose terms forbid
reuse): a deep gold mesh reflector faceted into triangles, held at its rim by about ten dark posts standing behind it with a net
strung between their tips; the small silver bus at the rim, stepped, a white turret and a cyan window on it; six flat dark panels,
each with pale rectangles on its cells, three a side of the bus in two staggered rows; a long square boom out of the bus with an elbow
near its end and a small box at its tip.
OURS (not published): the reflector's 0.6 m depth and its facets, the posts' 0.55 m, the bus's steps, the 0.8 x 0.6 m panels and
their places, the boom's lengths.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "capella-acadia"
R, D = 1.75, 0.60                 # the reflector's rim radius (GCAT's 3.5 m span) and our depth
VX = -1.95                        # the reflector's vertex on the X axis; the rim's +X point lands at the bus
MESH = "#B8913E"
NET = "#4A4232"
POST = "#1E2025"
SILVER = "#C3C8CE"
GREY = "#8E959F"
WHITE = "#E4E6E3"
CYAN = "#3FB6C8"
CELL = "#1B2130"
PATCH = "#7E8794"
FRAME = "#5A616D"
BACK = "#2E3238"


def dish_point(r, a):
    return V(VX + r * math.cos(a), r * math.sin(a), D * (r / R) ** 2)


def reflector(m):
    seg, rings = 18, 5
    prof = [(D * (k / rings) ** 2, R * k / rings) for k in range(rings + 1)]
    front = lathe((VX, 0, 0), (0, 0, 1), prof, seg=seg)
    P, F = front
    F = np.asarray(F)
    # face the concave side to +Z (the inside of the bowl): flip if the winding points outward
    n0 = np.cross(P[F[0, 1]] - P[F[0, 0]], P[F[0, 2]] - P[F[0, 0]])
    c0 = P[F[0]].mean(0)
    inward = np.dot(n0, V(VX, 0, 0) + V(0, 0, 1.0) - c0) > 0
    if not inward:
        F = F[:, ::-1]
    m.add("reflector", "body", MESH, (P, F))
    m.add("reflector-back", "body", NET, (P - V(0, 0, 0.012), F[:, ::-1]))
    # the rim posts standing behind, the ring through their tips, the net back to a hub behind the vertex
    n = 10
    rim = [dish_point(R, 2 * math.pi * (k + 0.5) / n) for k in range(n)]
    tips = [p + V(0, 0, -0.55) for p in rim]
    hub = V(VX, 0, -0.75)
    m.add("posts", "body", POST, merge([rod(p, t + V(0, 0, -0.03), 0.02, 4) for p, t in zip(rim, tips)]))
    m.add("net", "body", NET, merge([rod(tips[k], tips[(k + 1) % n], 0.006, 3) for k in range(n)] + [rod(t, hub, 0.005, 3) for t in tips]
                                    + [rod(p, hub, 0.004, 3) for p in rim[::2]]))
    m.add("rim", "body", POST, merge([rod(rim[k], rim[(k + 1) % n], 0.012, 4) for k in range(n)]))


def panel(m, c, su, sv):
    """A flat panel centred on c, cells on +Z: frame, pale patches and cells cut from its top face."""
    t = 0.03
    m.add("panel-edge", "body", FRAME, box(c, (su, sv, t), faces="xXyY"))
    m.add("panel-back", "body", BACK, box(c, (su, sv, t), faces="z"))
    patches = [(-su / 2 + 0.06, -su / 2 + 0.24, -0.05, 0.1), (0.04, 0.2, -sv / 2 + 0.06, -sv / 2 + 0.18), (0.08, 0.24, 0.08, 0.18)]
    base, gp, gc = inlay(c + V(0, 0, t / 2), (1, 0, 0), (0, 1, 0), -su / 2, su / 2, -sv / 2, sv / 2,
                         [patches, [(-su / 2 + 0.025, su / 2 - 0.025, -sv / 2 + 0.025, sv / 2 - 0.025)]])
    m.add("panel-frame", "body", FRAME, base)
    m.add("panel-patch", "body", PATCH, gp)
    add_some(m, "solar-panel", "solar-panel", CELL, gc)


def build():
    m = Model(FILE_ID)
    reflector(m)
    # the bus at the rim's +X point, stepped: a lower box, a narrower upper box, the white turret with its cyan window
    bx = VX + R + 0.3
    m.add("bus", "body", SILVER, box((bx, 0, 0.25), (0.5, 0.3, 0.3)))
    m.add("bus-upper", "body", GREY, box((bx - 0.02, 0, 0.0), (0.34, 0.26, 0.2), faces="xXyYz"))
    m.add("turret", "body", WHITE, frustum((bx - 0.02, 0, -0.1), (bx - 0.02, 0, -0.34), 0.09, 0.075, 14))
    m.add("turret-window", "mirror", CYAN, box((bx - 0.11, 0, -0.24), (0.03, 0.08, 0.06)))
    m.add("bus-arm", "body", GREY, box((bx - 0.21, 0, 0.32), (0.22, 0.08, 0.06)))
    # six panels in the plane z = -0.12, three a side of the bus in two staggered rows, on struts to the bus
    pz = -0.12
    su, sv = 0.8, 0.6
    spots = [(bx - 0.3, 0.47), (bx - 0.3, 1.09), (bx - 1.12, 0.78), (bx + 0.25, -0.47), (bx + 0.25, -1.09), (bx + 1.07, -0.78)]
    for x, y in spots:
        panel(m, V(x, y, pz), su, sv)
    m.add("panel-struts", "body", GREY, merge([rod((bx, math.copysign(0.13, y), 0.05), (x, y - math.copysign(sv / 2, y), pz - 0.035), 0.012, 4)
                                                for x, y in spots if abs(y) < 0.5]
                                               + [rod((x, y - math.copysign(sv / 2, y), pz - 0.035), (x, y + math.copysign(0.06 - sv / 2, y) + math.copysign(0.46, y), pz - 0.035), 0.008, 4)
                                                  for x, y in spots if abs(y) < 0.5]))
    # the long square boom out of the bus toward the Earth, its elbow and the tip box
    b0, b1 = V(bx + 0.1, -0.1, 0.4), V(bx + 0.35, -0.9, 2.0)
    b2 = b1 + V(-0.75, -0.15, 0.1)
    m.add("boom", "body", GREY, merge([rod(b0, b1, 0.05, 4), rod(b1, b2, 0.045, 4)]))
    m.add("boom-elbow", "body", POST, box(b1, (0.09, 0.09, 0.09)))
    m.add("boom-tip", "body", SILVER, box(b2 + V(-0.05, 0, 0.03), (0.12, 0.1, 0.12)))
    return palette(m, {(None, "#3A3F48"): POST})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
