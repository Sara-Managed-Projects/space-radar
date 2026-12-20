"""GPS III and IIIF (Lockheed Martin, on the A2100 bus), launched from 2018: second pass of internal #411.

Metres, the app's axes, kept from the first build: +Z the antenna face (the Earth), +X the wing axis, +Y the side the cells face.

PUBLISHED (cited in the registry row, unchanged): the body 1.8 x 2.5 x 3.4 m and the span 15 m (eoPortal's table); an apogee propulsion
system, unlike IIF; the UHF crosslink and TT&C (eoPortal); laser retroreflector arrays delivered for SV09 and SV10 (US Space Force photograph
'Laser Retroflector Arrays, for GPS III SV9 and SV10, delivered to Lockheed Martin', public domain, looked at).
READ OFF PICTURES, LOOKED AT ONLY (the US Air Force's render 'GPS Block IIIA', public domain, on Wikimedia Commons): a tall box under dark,
glinting blanket, taped in panels, with one tall pale radiator strip in a recess on its broad face; the Earth end a pale deck a little
wider than the box with the helices (eight round four) and short rods; a long thin boom from the deck's corner to a small crossed
antenna; two wings of two broad panels each on long thin V struts.
OURS (not published): which body number lies along which axis (3.4 m along the Earth axis, as before), the deck, every helix, the
retroreflector's place and size, the boom (2 m), the struts' length, the panels and their cells.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "gps-iii"
BX, BY, BZ = 1.8, 2.5, 3.4
SPAN = 15.0
WHITE = "#E3E5E2"
DARK = "#2A2D33"
GREY = "#8F97A3"
SILVER = "#B9C0C9"


def build():
    m = Model("gps-iii")
    zf = BZ / 2
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    # dark glinting blanket: carbon black with a brown-bronze cast, three tones, taped
    tones = ("#3A332D", "#4A4038", "#2E2A27")
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), tones, faces="xXyYz", seed=9, cut=0.2, crinkle=0.016)
    # the tall radiator strip in its recess on each broad face, with its frame and fasteners
    for sy in (-1, 1):
        m.add("radiator", "body", SILVER, box((-BX / 2 + 0.35, sy * (BY / 2 + 0.025), -0.1), (0.42, 0.02, BZ * 0.82)))
        m.add("radiator-frame", "body", DARK, box((-BX / 2 + 0.35, sy * (BY / 2 + 0.018), -0.1), (0.5, 0.012, BZ * 0.82 + 0.08)))
        m.add("radiator-seam", "body", GREY, merge([box((-BX / 2 + 0.35, sy * (BY / 2 + 0.037), -0.1 - BZ * 0.41 + BZ * 0.82 * k / 6), (0.42, 0.006, 0.02)) for k in range(1, 6)]))
    m.add("ttc-omni", "body", WHITE, frustum((BX / 2 - 0.25, BY / 2 - 0.25, -zf - 0.02), (BX / 2 - 0.25, BY / 2 - 0.25, -zf - 0.4), 0.03, 0.06, 10))
    engine(m, (0, 0, -zf - 0.03), r_throat=0.06, r_exit=0.2, length=0.35, foil=FOIL_GOLD[0])
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * (BX / 2 - 0.12), sy * (BY / 2 - 0.12), -zf - 0.03)
            m.add("thruster", "body", GREY, frustum(p, p + V(0, 0, -0.1), 0.025, 0.05, 8, caps=False))
    # the Earth end: a pale deck wider than the box, the helices, short gold rods, a mast, a canister, the retroreflector, sensors
    fz = zf + 0.05
    m.add("deck", "body", WHITE, box((0, 0, zf + 0.025), (BX + 0.2, BY + 0.2, 0.05)))
    m.add("deck-edge", "body", GREY, box((0, 0, zf + 0.005), (BX + 0.24, BY + 0.24, 0.012)))
    m.add("antenna-plate", "body", "#6C737E", prism((0, 0, fz), (0, 0, 1), 8, 1.45, 0.03, start=(1, 0, 0)))
    for k in range(8):
        a = math.radians(22.5 + 45 * k)
        helix(m, (0.55 * math.sin(a), 0.55 * math.cos(a), fz + 0.03), (0, 0, 1), 0.4, 0.05, radome=WHITE, band="#B8553F", cup_col=GREY, bands=2, seg=10)
    for k in range(4):
        a = math.radians(45 + 90 * k)
        helix(m, (0.2 * math.sin(a), 0.2 * math.cos(a), fz + 0.03), (0, 0, 1), 0.5, 0.035, radome=WHITE, band=GREY, cup_col=GREY, bands=2, seg=8)
    m.add("rod", "body", FOIL_GOLD[0], merge([rod((0.78 * math.cos(math.radians(a)), 1.0 * math.sin(math.radians(a)), fz), (0.78 * math.cos(math.radians(a)), 1.0 * math.sin(math.radians(a)), fz + 0.3), 0.012, 5) for a in (10, 70, 110, 190, 250, 290)]))
    m.add("mast", "body", GREY, frustum((0, 0, fz), (0, 0, fz + 0.9), 0.03, 0.012, 8))
    m.add("canister", "body", DARK, frustum((-0.6, -0.95, fz), (-0.6, -0.95, fz + 0.4), 0.09, 0.09, 12))
    m.add("lrr-plate", "body", DARK, box((0.6, -1.0, fz + 0.02), (0.36, 0.3, 0.04)))
    m.add("lrr-cubes", "mirror", "#B7C1CF", merge([disc((0.6 - 0.14 + 0.07 * i, -1.0 - 0.1 + 0.067 * j, fz + 0.042), (0, 0, 1), 0.028, 6) for i in range(5) for j in range(4)]))
    for sx in (-1, 1):
        p = V(sx * 0.75, 1.0, fz)
        m.add("earth-sensor", "body", DARK, box(p + V(0, 0, 0.06), (0.12, 0.12, 0.12)))
        m.add("earth-sensor-eye", "body", GREY, frustum(p + V(0, 0, 0.12), p + V(0, 0, 0.17), 0.035, 0.045, 10, caps=False))
    # the thin boom from the deck's corner to the small crossed antenna
    b0 = V(BX / 2 + 0.1, BY / 2 + 0.1, zf)
    b1 = b0 + V(0.3, 1.9, 0.6)
    m.add("boom", "body", WHITE, rod(b0, b1, 0.018, 6))
    m.add("cross", "body", WHITE, merge([rod(b1 + V(-0.25, 0, 0), b1 + V(0.25, 0, 0), 0.012, 4), rod(b1 + V(0, 0, -0.25), b1 + V(0, 0, 0.25), 0.012, 4), rod(b1, b1 + V(0, 0.35, 0), 0.012, 4)]))
    # two wings of two broad panels on long thin V struts, 15 m tip to tip
    n, yoke = 2, 1.6
    plen = (SPAN / 2 - BX / 2 - 0.22 - yoke - 0.05) / n
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * BX / 2, n, plen, 2.4, (6, 7), yoke=yoke, cell_col="#2B3D6B", frame_col="#C9CED6", back_col="#3A3F48", line_col="#9FAABB", z=0.3)
    return palette(m, {(None, "#C9CED6"): SILVER, (None, "#9FAABB"): SILVER, (None, "#7B6A55"): "#6C737E", (None, "#24272E"): DARK, (None, "#8E959F"): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
