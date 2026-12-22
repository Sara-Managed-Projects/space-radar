"""Plazma-A (COSMOS 1818 and COSMOS 1867, 1987; Arsenal with Krasnaya Zvezda): the US-A/US-PM-derived test craft that flew the TOPAZ
(Topol) thermionic nuclear reactor and six SPT-70 plasma thrusters.

Metres, the app's axes: the craft's long axis along X (the reactor end to +X, the far end of the bus to -X), the beam out of the far
end along -X, +Z the Earth face. The origin is the middle of the 9.315 m body.

PUBLISHED: 980 kg, 9.3 m long, 1.3 m across, 16.5 m span, "Cyl + Ant" (J. McDowell, GCAT satcat, COSMOS 1867, 1987-060A, CC BY 4.0);
the TOPAZ reactor about 320 kg, thermionic, NaK-cooled, six SPT-70 stationary plasma thrusters (Wikipedia "TOPAZ nuclear reactor",
"Kosmos 1818"). NASA's Orbital Debris Quarterly News 13-1 (2009), its drawing of Cosmos 1818 and 1867 (public domain; Wikimedia
Commons "Illustration of Cosmos 1818 and Cosmos 1867.jpg"): 9 315 mm overall, the nuclear power source (reactor, shield and
radiator cone) 4 620 mm, a short pale instrument bay at the radiator's wide end, then the long grey cylinder of the bus, and a
7 080 mm beam out of the far end along the axis (so the 16.5 m span is the body and the beam in line).
READ OFF PICTURES: that NASA drawing (open, public domain) for the layout and every length above; the TOPAZ reactor-and-radiator
model in a Moscow museum (Wikimedia Commons "Topaz nuclear reactor.jpg", CC BY-SA 3.0, a photograph): a long black faceted cone of
radiator panels with seams, widening toward the craft, a cage of tubes at its wide end, at its narrow end a silver shield block with
copper coolant pipes, then the dark reactor drum and its white control drums.
REDRAWN 22 Dec 2026 (the licence rule): from the NASA drawing. The earlier build read the span as two side booms and drew an
instrument end with bottles, pods and whips off a drawing from a source this repository no longer uses; now one beam runs out of the
far end along the axis, the instrument bay is the pale band at the radiator, and the far end is a plain plate with the thrusters.
OURS (not published): the radiator's two tapers and 12 facets, the shield and reactor's split of the 4.62 m, the bands, the far
plate and the two pods of three thrusters on it (their place is not published), the beam's root and tip, the sensors, every colour.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "plazma-a"
L = 9.315                 # NASA ODQN 13-1 drawing
R = 0.65
X0 = -L / 2               # the far end of the bus (the beam's root)
XE = L / 2                # the reactor's end
XR = XE - 4.62            # the nuclear power source's 4 620 mm: the radiator's wide end (the cage)
XC = XR - 0.45            # the pale instrument bay, XC..XR
XS = XE - 1.1             # radiator's narrow end -> shield
BEAM = 7.08               # the beam, 7 080 mm, along the axis
BUSGREY = "#A9AFB8"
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

    # --- the far end of the bus: a plain silver plate, the two pods of three SPT-70 thrusters (place ours), the beam along -X
    m.add("end-plate", "body", SILVER, frustum((X0 + 0.04, 0, 0), (X0 - 0.02, 0, 0), R + 0.01, R - 0.04, 28))
    for s in (-1, 1):
        p = V(X0 - 0.02, s * 0.36, -0.1)
        m.add("spt-pod", "body", GREY, box(p + V(-0.04, 0, 0), (0.08, 0.2, 0.46)))
        for k in (-1, 0, 1):
            q = p + V(-0.08, 0, k * 0.15)
            m.add("spt", "body", SILVER, frustum(q, q + V(-0.1, 0, 0), 0.06, 0.06, 12, caps=False))
            m.add("spt-exit", "body", BLACK, disc(q + V(-0.1, 0, 0), -X, 0.058, 12, r_in=0.025))
            m.add("spt-core", "body", SILVER, disc(q + V(-0.1, 0, 0), -X, 0.025, 8))
    zb = R - 0.16
    m.add("beam-root", "body", DARK, box((X0 - 0.1, 0, zb), (0.16, 0.16, 0.16)))
    m.add("beam", "body", SILVER, rod((X0 - 0.18, 0, zb), (X0 - BEAM, 0, zb), 0.022, 6))
    m.add("beam-collar", "body", GREY, merge([frustum((x, 0, zb), (x - 0.05, 0, zb), 0.034, 0.034, 6) for x in (X0 - 1.5, X0 - 3.5, X0 - 5.5)]))
    m.add("beam-tip", "body", DARK, frustum((X0 - BEAM, 0, zb), (X0 - BEAM - 0.2, 0, zb), 0.06, 0.04, 10))
    # small sensors on the bus near the instrument bay
    m.add("earth-sensor", "body", SILVER, frustum((XC - 0.3, 0, R - 0.02), (XC - 0.3, 0, R + 0.18), 0.09, 0.06, 12))
    m.add("earth-sensor-eye", "body", BLACK, disc((XC - 0.3, 0, R + 0.186), (0, 0, 1), 0.05, 10))
    m.add("sensor", "body", WHITE, merge([box((XC - 0.6, s * 0.3, R + 0.03), (0.14, 0.12, 0.12)) for s in (-1, 1)]))
    m.add("sensor-eye", "mirror", "#1A2230", merge([disc((XC - 0.6, s * 0.3, R + 0.096), (0, 0, 1), 0.035, 8) for s in (-1, 1)]))

    # --- the long grey cylinder of the US bus, then the pale instrument bay at the radiator (the NASA drawing)
    m.add("bus", "body", BUSGREY, frustum((X0 + 0.04, 0, 0), (XC, 0, 0), R - 0.02, R - 0.02, 28, caps=False))
    m.add("bus-band", "body", GREY, merge([torus((x, 0, 0), X, R - 0.01, 0.015, 32, 4) for x in (X0 + 1.4, X0 + 2.8)]))
    m.add("cable-trunk", "body", SEAM, box(((X0 + 0.3 + XC) / 2, 0.0, R + 0.0), (XC - X0 - 0.3, 0.08, 0.05)))
    m.add("instrument-bay", "body", CREAM, frustum((XC, 0, 0), (XR, 0, 0), R, R, 28, caps=False))
    m.add("bay-ring", "body", SILVER, merge([torus((x, 0, 0), X, R + 0.005, 0.02, 32, 4) for x in (XC, XR - 0.04)]))
    harness(m, [(XC - 0.2, -0.2, R + 0.0), (XC + 0.2, -0.25, R + 0.04), (XR + 0.4, -0.2, R)], r=0.012, colour=COPPER)
    m.add("bracket", "body", SILVER, merge([box((x, s * (R + 0.0), 0), (0.16, 0.06, 0.1)) for x in (X0 + 0.8, XC - 1.2) for s in (-1, 1)]))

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
    xm = XR + 1.3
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
