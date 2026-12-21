"""Plazma-A (COSMOS 1818 and COSMOS 1867, 1987; Arsenal with Krasnaya Zvezda): the US-A/US-PM-derived test craft that flew the TOPAZ
(Topol) thermionic nuclear reactor and six SPT-70 plasma thrusters.

Metres, the app's axes: the craft's long axis along X (the reactor end to +X, the instrument end to -X), its two long booms along Y,
+Z the Earth face. The origin is near the middle of the 9.3 m length (the thrusters on the end plate to the reactor's drums).

PUBLISHED: 980 kg, 9.3 m long, 1.3 m across, 16.5 m span, "Cyl + Ant" (J. McDowell, GCAT satcat, COSMOS 1867, 1987-060A); the
TOPAZ reactor about 320 kg, thermionic, NaK-cooled (Wikipedia "TOPAZ nuclear reactor"); six SPT-70 stationary plasma thrusters, the
Topaz-1 reactor on the US bus (Gunter's Space Page, space.skyrocket.de/doc_sdat/plasma-a.htm).
READ OFF PICTURES, LOOKED AT ONLY: the TOPAZ reactor-and-radiator model in a Moscow museum (Wikimedia Commons "Topaz nuclear
reactor.jpg", photograph): a long black faceted cone of radiator panels with seams, widening toward the craft, a cage of tubes at
its wide end, at its narrow end a silver shield block with copper coolant pipes, then the dark reactor drum and its white control
drums; Gunter's drawing of the Plasma-A craft (plasma-a__1.jpg): a long pale cylinder, the dark instrument end with an octagonal
silver end plate and a dark centre, white bottles and small pods round it and long thin rod antennas.
OURS (not published): every length along the axis (instrument end 1.2 m, pale cylinder 2.7 m, radiator 4.04 m, shield and reactor
1.1 m), the radiator's two tapers and 12 facets, the thruster pods' place (two of three on the end plate), the tanks, the booms'
place (the 16.5 m span read as two 7.6 m booms), the small sensors and whips, every colour.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "plazma-a"
L = 9.3
R = 0.65
X0 = -L / 2               # the instrument end
XC = X0 + 1.2             # instrument end -> pale cylinder
XR = XC + 2.7             # pale cylinder -> radiator (its wide end)
XS = XR + 4.04            # radiator's narrow end -> shield
XE = XS + 1.1             # the reactor's end
BLACK = "#1C1E22"
SEAM = "#3A3E46"
CREAM = "#D9D3C0"
DARK = "#3B3F47"
SILVER = "#B9BEC6"
WHITE = "#E6E8E6"
COPPER = "#B8693A"
GREY = "#8F97A3"


def build():
    m = Model("plazma-a")
    X = V(1, 0, 0)

    # --- the instrument end: a dark drum, the octagonal silver end plate with its dark sensor window, gold-wrapped boxes
    m.add("instrument-drum", "body", DARK, frustum((X0 + 0.06, 0, 0), (XC, 0, 0), R, R, 24, caps=False))
    m.add("end-plate", "body", SILVER, prism((X0 + 0.06, 0, 0), -X, 8, 1.22, 0.06, start=(0, 0, 1)))
    m.add("end-window", "mirror", "#1A2230", disc((X0 - 0.005, 0, 0), -X, 0.22, 16))
    m.add("end-window-rim", "body", DARK, frustum((X0, 0, 0), (X0 - 0.04, 0, 0), 0.26, 0.26, 16, caps=False))
    m.add("drum-ring", "body", SILVER, merge([torus((x, 0, 0), X, R + 0.01, 0.02, 32, 4) for x in (X0 + 0.1, XC - 0.04)]))
    # equipment boxes on the drum in gold blanket (four sides of the drum)
    for k, t in enumerate((0.0, 1.5708, 3.1416, 4.7124)):
        n = V(0, math.cos(t), math.sin(t))
        u = np.cross(X, n)
        c = V(X0 + 0.62, 0, 0) + n * (R + 0.09)
        m.add("box", "body", DARK, box(c, (0.42, 0.34, 0.18), np.column_stack([X, u, n])))
        blanket(m, "blanket", c + n * 0.095, u, X, 0.34, 0.42, FOIL_GOLD[:2], seed=11 + k, cut=0.12, crinkle=0.008, panels=(1, 2))
    # the xenon bottles: white spheres between the boxes
    for t in (0.785, 2.356, 3.927, 5.498):
        n = V(0, math.cos(t), math.sin(t))
        m.add("tank", "body", WHITE, sphere(V(X0 + 0.55, 0, 0) + n * (R + 0.12), 0.15, 6, 12, axis=n))
        m.add("tank-strap", "body", GREY, rod(V(X0 + 0.55, 0, 0) + n * R, V(X0 + 0.55, 0, 0) + n * (R + 0.06), 0.03, 6))
    # six SPT-70 thrusters: two pods of three on the end plate, each a short drum with a dark annular exit and a cathode
    for s in (-1, 1):
        p = V(X0 - 0.02, s * 0.42, -0.12)
        m.add("spt-pod", "body", GREY, box(p + V(-0.04, 0, 0), (0.08, 0.2, 0.46)))
        for k in (-1, 0, 1):
            q = p + V(-0.08, 0, k * 0.15)
            m.add("spt", "body", SILVER, frustum(q, q + V(-0.1, 0, 0), 0.06, 0.06, 12, caps=False))
            m.add("spt-exit", "body", BLACK, disc(q + V(-0.1, 0, 0), -X, 0.058, 12, r_in=0.025))
            m.add("spt-core", "body", SILVER, disc(q + V(-0.1, 0, 0), -X, 0.025, 8))
            m.add("spt-cathode", "body", WHITE, rod(q + V(-0.06, 0, 0.065), q + V(-0.16, 0, 0.065), 0.012, 5))
    # sun and Earth sensors and the attitude thruster blocks
    m.add("sensor", "body", WHITE, merge([box((X0 + 0.3, s * 0.3, R + 0.06), (0.14, 0.12, 0.12)) for s in (-1, 1)]))
    m.add("sensor-eye", "mirror", "#1A2230", merge([disc((X0 + 0.3, s * 0.3, R + 0.121), (0, 0, 1), 0.035, 8) for s in (-1, 1)]))
    m.add("earth-sensor", "body", SILVER, frustum((X0 + 0.95, 0, R), (X0 + 0.95, 0, R + 0.2), 0.09, 0.06, 12))
    m.add("earth-sensor-eye", "body", BLACK, disc((X0 + 0.95, 0, R + 0.201), (0, 0, 1), 0.05, 10))
    for s in (-1, 1):
        p = V(X0 + 1.0, s * (R + 0.08), -0.35)
        m.add("rcs", "body", WHITE, sphere(p, 0.08, 5, 10, axis=(0, s, 0)))
        m.add("rcs-nozzle", "body", BLACK, merge([frustum(p + V(0, s * 0.06, dz), p + V(0, s * 0.13, dz), 0.015, 0.03, 8, caps=False) for dz in (-0.04, 0.04)]))
    # the long booms (span 16.5 m, cited), each with its sensor head; rod whips off the end plate as in the drawing
    for s in (-1, 1):
        a = V(X0 + 0.35, s * (R + 0.02), 0.25)
        b = V(X0 + 0.35, s * 8.03, 0.25)
        m.add("boom-root", "body", GREY, box(a + V(0, s * 0.06, 0), (0.12, 0.12, 0.12)))
        m.add("boom", "body", SILVER, rod(a, b, 0.018, 6))
        m.add("boom-head", "body", DARK, frustum(b, b + V(0, s * 0.22, 0), 0.05, 0.05, 10))
    m.add("whip", "body", SILVER, merge([rod((X0 + 0.02, s * 0.3, 0.45), (X0 - 0.05, s * 1.7, 1.4), 0.01, 4) for s in (-1, 1)]
                                         + [rod((X0 + 0.2, 0, -R), (X0 - 0.05, 0, -1.8), 0.01, 4)]))

    # --- the pale cylinder of the US bus: bands, a cable trunk along its top, small brackets
    m.add("bus", "body", CREAM, frustum((XC, 0, 0), (XR, 0, 0), R - 0.02, R - 0.02, 28, caps=False))
    m.add("bus-band", "body", GREY, merge([torus((x, 0, 0), X, R - 0.01, 0.015, 32, 4) for x in (XC + 0.9, XC + 1.8)]))
    m.add("cable-trunk", "body", SEAM, box(((XC + XR) / 2, 0.0, R + 0.02), (XR - XC, 0.08, 0.05)))
    harness(m, [(XC + 0.1, -0.2, R + 0.02), (XC + 0.6, -0.25, R + 0.04), (XR - 0.3, -0.25, R + 0.04), (XR + 0.4, -0.2, R)], r=0.012, colour=COPPER)
    m.add("bracket", "body", SILVER, merge([box((x, s * (R + 0.02), 0), (0.16, 0.06, 0.1)) for x in (XC + 0.5, XR - 0.5) for s in (-1, 1)]))

    # --- the cage of tubes at the radiator's wide end (the museum model): a zigzag of rods between two rings
    xa, xb = XR - 0.05, XR + 0.3
    m.add("cage-ring", "body", SILVER, merge([torus((xa, 0, 0), X, R - 0.01, 0.018, 32, 4), torus((xb, 0, 0), X, R - 0.02, 0.018, 32, 4)]))
    rods = []
    n = 16
    for k in range(n):
        t0, t1 = 2 * math.pi * k / n, 2 * math.pi * (k + 0.5) / n
        rods.append(rod((xa, (R - 0.01) * math.cos(t0), (R - 0.01) * math.sin(t0)), (xb, (R - 0.02) * math.cos(t1), (R - 0.02) * math.sin(t1)), 0.012, 4))
        t2 = 2 * math.pi * (k + 1) / n
        rods.append(rod((xb, (R - 0.02) * math.cos(t1), (R - 0.02) * math.sin(t1)), (xa, (R - 0.01) * math.cos(t2), (R - 0.01) * math.sin(t2)), 0.012, 4))
    m.add("cage", "body", SILVER, merge(rods))

    # --- the radiator: a long black faceted cone (12 panels) in two tapers, with silver seams at the joins
    xm = XR + 1.6
    r0, r1, r2 = R - 0.04, R - 0.12, 0.28
    m.add("radiator", "body", BLACK, prism((XR + 0.25, 0, 0), X, 12, 2 * r0, xm - XR - 0.25, start=(0, 0, 1), across_end=2 * r1))
    m.add("radiator", "body", BLACK, prism((xm, 0, 0), X, 12, 2 * r1, XS - xm, start=(0, 0, 1), across_end=2 * r2))
    seams = []
    for k in range(12):
        t = 2 * math.pi * k / 12
        d = V(0, math.cos(t), math.sin(t))
        f = 1 / math.cos(math.pi / 12)
        seams.append(rod(V(XR + 0.25, 0, 0) + d * r0 * f, V(xm, 0, 0) + d * r1 * f, 0.008, 3))
        seams.append(rod(V(xm, 0, 0) + d * r1 * f, V(XS, 0, 0) + d * r2 * f, 0.008, 3))
    m.add("radiator-seam", "body", SEAM, merge(seams))
    m.add("radiator-band", "body", SEAM, merge([torus((x, 0, 0), X, r + 0.005, 0.012, 24, 4) for x, r in ((XR + 0.27, r0), (xm, r1), (XS - 0.02, r2))]))

    # --- the shield block and the reactor: a silver block with copper NaK pipes, the dark reactor drum ringed by white control drums
    m.add("shield", "body", SILVER, frustum((XS, 0, 0), (XS + 0.55, 0, 0), 0.26, 0.22, 16))
    m.add("shield-box", "body", SILVER, merge([box((XS + 0.28, 0, s * 0.24), (0.42, 0.28, 0.1)) for s in (-1, 1)]))
    m.add("shield-rib", "body", GREY, merge([box((XS + 0.28, 0, s * 0.295), (0.38, 0.24, 0.012)) for s in (-1, 1)]))
    pipes = []
    for t in (0.5, 2.6, 3.7, 5.8):
        a = V(XS - 0.6, 0.31 * math.cos(t), 0.31 * math.sin(t))
        b = V(XS + 0.1, 0.29 * math.cos(t), 0.29 * math.sin(t))
        c = V(XS + 0.65, 0.23 * math.cos(t), 0.23 * math.sin(t))
        pipes += [rod(a, b, 0.018, 5), rod(b, c, 0.018, 5)]
    m.add("nak-pipe", "body", COPPER, merge(pipes))
    m.add("reactor", "body", BLACK, frustum((XS + 0.55, 0, 0), (XE - 0.18, 0, 0), 0.2, 0.2, 16))
    m.add("reactor-band", "body", COPPER, frustum((XS + 0.75, 0, 0), (XS + 0.79, 0, 0), 0.205, 0.205, 16, caps=False))
    drums = []
    for k in range(10):
        t = 2 * math.pi * k / 10
        p = V(0, 0.15 * math.cos(t), 0.15 * math.sin(t))
        drums.append(rod(V(XE - 0.45, 0, 0) + p, V(XE, 0, 0) + p, 0.035, 8))
    m.add("control-drum", "body", WHITE, merge(drums))
    m.add("drum-plate", "body", SILVER, disc((XE - 0.17, 0, 0), X, 0.2, 16))
    return palette(m, {(None, SEAM): DARK, (None, TAPE): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
