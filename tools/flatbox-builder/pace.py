"""PACE (NASA Goddard, the Plankton, Aerosol, Cloud, ocean Ecosystem mission), launched 2024: fourth pass of internal #411.

Metres, the app's axes, kept from the first build: the 3.2 m along Z with the Earth end on +Z (the Ocean Color Instrument, the
polarimeters, the Earth shield), the wing along -X with its cells to +Y.

PUBLISHED (cited in the registry row, unchanged): 1.5 x 1.5 x 3.2 m; one solar array of three panels, 2.54 x 4.39 m; the Ka-band
antenna for the science data (NASA's PACE site and blog).
READ OFF PICTURES, LOOKED AT ONLY (NASA, public domain, Wikimedia Commons): Goddard's photographs of the observatory in its test halls
(2023) and on its payload adapter at Kennedy with the blankets off and on (2024), and NASA's drawing of the Ocean Color Instrument:
the bus wrapped in silver blanket, taped in big sheets, with white radiator plates on one side; the Earth end in crumpled silver and
black blanket round the instrument; the Earth shield a white open wedge standing out to one side at that end; a black grooved plate
under it; the white Ka-band dish on an arm low on a side; the stowed array's edge in gold-framed black; a pale gold adapter ring at
the far end.
OURS (not published): the split of the 3.2 m into a 2.2 m bus and the instrument end, the shield's size, the dish's 0.6 m, both
polarimeters' sizes and places, every radiator's, tracker's and thruster's place and size.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "pace"
B = 1.5
ZB0, ZB1, ZT = -1.45, 0.75, 1.6     # the bus, the instrument end's top
WHITE = "#E9EBEC"
DARK = "#1E2126"
GREY = "#8F97A3"


def build():
    m = Model("pace")
    bc = V(0, 0, (ZB0 + ZB1) / 2)
    bs = (B, B, ZB1 - ZB0)
    m.add("structure", "body", DARK, box(bc, (B - 0.02, B - 0.02, bs[2] - 0.02)))
    # THE BUS in silver blanket, big sheets taped together
    blanket_box(m, "blanket", bc, bs, FOIL_SILVER, faces="xXyYz", seed=7, cut=0.2, crinkle=0.02)
    # white radiator plates on +X (the photographs: tall white plates on one side), in grey frames
    for y, z, w, h in ((-0.35, -0.2, 0.5, 1.4), (0.3, -0.45, 0.45, 0.9), (0.3, 0.35, 0.45, 0.45)):
        x = B / 2 + 0.045   # on the blanket's folds, not in them
        m.add("radiator", "body", WHITE, box((x, y, z), (0.015, w, h)))
        m.add("radiator-frame", "body", GREY, merge([box((x + 0.004, y + s * w / 2, z), (0.015, 0.02, h + 0.02)) for s in (-1, 1)] +
                                                    [box((x + 0.004, y, z + s * h / 2), (0.015, w + 0.02, 0.02)) for s in (-1, 1)]))
    # small boxes and sensors on +X near the top: two sun sensors, the GNSS boxes
    m.add("sensor-box", "foil", FOIL_SILVER[2], merge([box((B / 2 + 0.1, y, 0.55), (0.1, 0.18, 0.14)) for y in (-0.55, 0.55)]))
    m.add("sun-sensor", "body", "#2E3238", merge([box((B / 2 + 0.12, y, 0.55), (0.02, 0.08, 0.06)) for y in (-0.55, 0.55)]))
    # -Y: THE KA-BAND DISH on its arm low on the side, white, looking out; the arm's hinge and a boxed drive
    hb = V(-0.25, -B / 2 - 0.02, ZB0 + 0.55)
    dc = hb + V(-0.45, -0.12, 0.0)
    m.add("dish-arm", "body", "#C7CCD2", rod(hb, dc + V(0.05, 0.03, 0), 0.025, 6))
    m.add("dish-drive", "body", "#2E3238", box(hb + V(0, -0.04, 0), (0.12, 0.09, 0.12)))
    m.add("dish", "body", WHITE, lathe(dc, (0, -1, 0), [(0.08 * (k / 5) ** 2, 0.3 * k / 5) for k in range(6)], 22))
    back = lathe(dc + V(0, 0.006, 0), (0, -1, 0), [(0.08 * (k / 5) ** 2, 0.3 * k / 5) for k in range(6)], 22)
    m.add("dish-back", "body", "#C7CCD2", (back[0], back[1][:, ::-1]))
    m.add("dish-feed", "body", GREY, rod(dc, dc + V(0, -0.2, 0), 0.012, 5))
    # -X: the stowed array's hold-downs and the drive (the wing itself below); a cable run up the side
    harness(m, [(-B / 2 - 0.02, 0.45, ZB0 + 0.1), (-B / 2 - 0.02, 0.45, ZB1 - 0.1), (-B / 2 + 0.2, 0.45, ZB1 + 0.02)], 0.016, "#D6B25C", clips=GREY)
    lugs(m, "hold-down", [(-B / 2 - 0.01, y, z) for y in (-0.5, 0.5) for z in (ZB0 + 0.3, ZB1 - 0.3)], (-1, 0, 0), colour="#2E3238")
    # THE FAR END: the pale gold payload adapter ring with its clamp blocks, four thrusters
    m.add("adapter", "body", "#D8C89A", frustum((0, 0, ZB0 - 0.01), (0, 0, ZB0 - 0.16), 0.62, 0.6, 32, caps=False))
    m.add("adapter-band", "body", "#B5964F", torus((0, 0, ZB0 - 0.1), (0, 0, 1), 0.61, 0.012, 32, 4))
    m.add("adapter-clamps", "body", GREY, merge([box((0.62 * math.cos(a), 0.62 * math.sin(a), ZB0 - 0.05), (0.06, 0.06, 0.07)) for a in np.linspace(0, 2 * math.pi, 8, endpoint=False)]))
    for sx in (-1, 1):
        for sy in (-1, 1):
            p = V(sx * 0.62, sy * 0.62, ZB0 - 0.01)
            m.add("thruster", "body", GREY, frustum(p, p + V(0, 0, -0.1), 0.025, 0.045, 8, caps=False))
    # THE INSTRUMENT END: a dark deck, then the Ocean Color Instrument wrapped in crumpled silver and black blanket
    m.add("deck", "body", DARK, box((0, 0, ZB1 + 0.03), (B + 0.04, B + 0.04, 0.06)))
    oc = V(-0.15, -0.15, (ZB1 + 0.06 + ZT) / 2)
    osz = (1.15, 1.1, ZT - ZB1 - 0.06)
    m.add("oci-core", "body", DARK, box(oc, (osz[0] - 0.02, osz[1] - 0.02, osz[2] - 0.02)))
    blanket_box(m, "oci-blanket", oc, osz, FOIL_SILVER, faces="xyY", seed=31, cut=0.12, crinkle=0.045, panels=(2, 1))
    blanket_box(m, "oci-black", oc, osz, FOIL_BLACK, faces="XZ", seed=37, cut=0.12, crinkle=0.04, panels=(2, 2))
    # the rotating telescope's dark drum at the -X end of the instrument, its slot looking to the Earth
    tc = oc + V(-osz[0] / 2 - 0.05, 0.1, 0.0)
    m.add("telescope", "body", "#2E3238", frustum(tc + V(0, -0.32, 0), tc + V(0, 0.32, 0), 0.24, 0.24, 18))
    m.add("telescope-slot", "body", "#0B0D10", box(tc + V(0, 0, 0.235), (0.12, 0.4, 0.02)))
    m.add("telescope-ring", "body", GREY, merge([torus(tc + V(0, y, 0), (0, 1, 0), 0.245, 0.012, 18, 4) for y in (-0.3, 0.3)]))
    # the solar calibration's gold box and the instrument's radiator on +X
    blanket_box(m, "sca", oc + V(osz[0] / 2 + 0.12, -0.25, 0.1), (0.24, 0.3, 0.3), FOIL_GOLD, faces="xXyYZ", seed=41, cut=0.12, crinkle=0.018, panels=(1, 1))
    # THE POLARIMETERS on the Earth deck's corners: HARP2 a small box with its wide-angle lens, SPEXone a box with two eyes
    m.add("harp2", "foil", FOIL_SILVER[1], box((0.55, -0.6, ZB1 + 0.18), (0.22, 0.22, 0.24)))
    m.add("harp2-lens", "mirror", "#1A2230", disc((0.55, -0.6, ZB1 + 0.306), (0, 0, 1), 0.07, 14))
    m.add("spexone", "foil", FOIL_BLACK[1], box((0.55, -0.15, ZB1 + 0.15), (0.2, 0.28, 0.18)))
    m.add("spexone-eyes", "mirror", "#1A2230", merge([disc((0.55, y, ZB1 + 0.246), (0, 0, 1), 0.035, 10) for y in (-0.22, -0.08)]))
    # the star trackers on the deck, looking away from the shield
    tracker(m, (-0.6, -0.62, ZB1 + 0.06), (-0.3, -0.6, 1), up=(1, 0, 0))
    tracker(m, (-0.35, -0.68, ZB1 + 0.06), (0.3, -0.6, 1), up=(1, 0, 0))
    # THE EARTH SHIELD: a white open wedge standing out past +Y at the instrument end, its top flush with the instrument, two
    # triangular walls and a sloping floor, a dark brace under each wall
    y0, y1 = B / 2 - 0.05, B / 2 + 0.75
    za, zb = ZB1 - 0.1, ZT + 0.05
    for x in (-0.55, 0.55):
        m.add("shield-wall", "body", WHITE, plate([(x, y0, za), (x, y0, zb), (x, y1, zb)], 0.02, n=(1, 0, 0)))
        m.add("shield-brace", "body", "#2E3238", rod((x * 1.055, y0 + 0.02, za + 0.05), (x * 1.055, y1 - 0.05, zb - 0.04), 0.015, 5))  # outside the wall
    m.add("shield-top", "body", WHITE, box((0, (y0 + y1) / 2, zb), (1.1, y1 - y0, 0.02)))
    flo = unit(V(0, y1 - y0, zb - za))
    m.add("shield-floor", "body", "#C7CCD2", box((0, (y0 + y1) / 2, (za + zb) / 2), (1.1, np.linalg.norm([y1 - y0, zb - za]), 0.015),
                                                   np.column_stack([V(1, 0, 0), flo, np.cross(V(1, 0, 0), flo)])))
    # the black grooved plate under the shield's root (the photographs' black fan-shaped plate)
    gc = V(0.45, B / 2 + 0.03, ZB1 + 0.05)
    m.add("grooved-plate", "body", "#15171B", box(gc, (0.4, 0.03, 0.45)))
    m.add("grooves", "body", "#2E3238", merge([box(gc + V(0, 0.02, -0.18 + 0.36 * k / 6), (0.36, 0.01, 0.02)) for k in range(7)]))
    # THE WING: three panels, 4.39 m by 2.54 m in all, off -X on a beam and drive, gold-edged frames, dark cells to +Y
    array_wing(m, -1, -B / 2, 3, 1.43, 2.54, (6, 4), yoke=0.6, cell_col="#26386B", frame_col="#B5964F", back_col="#2A2D33",
               line_col="#8F97A3", z=-0.35)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#3A3F48"): DARK, (None, "#15171B"): DARK,
                       (None, "#9AA1AB"): GREY, (None, "#C7CCD2"): FOIL_SILVER[2], (None, "#1A2230"): "#1A2230", (None, "#8E959F"): GREY,
                       (None, "#D8C89A"): "#D8C89A", (None, "#9AA3B2"): GREY, ("foil", "#33373F"): "#2A2D34", ("foil", "#24272D"): "#2A2D34"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
