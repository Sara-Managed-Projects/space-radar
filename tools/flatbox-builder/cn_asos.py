"""ASO-S (Kuafu-1, the Advanced Space-based Solar Observatory), CAST for the Chinese Academy of Sciences, launched in 2022.

Metres, the app's axes: the payload's apertures and the cells on +Y (the Sun side), the wings along X, the payload box on +Z (up in
the team's model; the craft keeps its instruments on the Sun from a dawn-dusk orbit, so no face is held to the Earth).

PUBLISHED: China Daily (10 Oct 2022): 859 kg, 2,105 x 9,184 x 2,456 mm in orbit (the 9.18 m across the wings); NSR (2023, PMC10804221):
857 kg, a 720 km dawn-dusk Sun-synchronous orbit; three instruments: the full-disc magnetograph (FMG), the Lyman-alpha solar telescope
(LST, three sub-telescopes) and the hard X-ray imager (HXI). GCAT (McDowell, CC BY 4.0): CAST, 888 kg, 'Box + 2 pan'.
READ OFF PICTURES, LOOKED AT ONLY: Xinhua's photograph of the team's scale model (news.cn, 9 Oct 2022): a silver payload box on top with
round and square apertures on its Sun face; under it an open strut frame holding a gridded block (read here as HXI's collimator, not
labelled); a lower bus box with pale gold-white walls; two wings of two blue panels on black triangular yokes, the cells to the Sun.
OURS (not published): which aperture is which instrument, every part's size inside the published envelope (the bus 1.3 x 1.2 x 1.0 m,
the frame 0.45 m tall, the payload box 1.6 x 1.0 x 0.55 m), the panels' 1.6 x 1.45 m (the 9.18 m span). The published 2.1 m depth is
not reached: nothing in the model's photograph stands that far out, and ours is 1.35 m. The model's metal finish is drawn as silver
film and pale gold blanket; the craft's own colours are not published.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import wing, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK
import cn_eoparts as e
import cn_clear  # noqa: E402

FILE_ID = "aso-s"
BX, BY, BZ = 1.3, 1.2, 1.0
PALE = ("#D9CFA8", "#CFC49A", "#E2D9B5")


def build():
    m = Model(FILE_ID)
    e.body(m, BX, BY, BZ, foil=PALE, faces="xXyYzZ", seed=281)
    top = BZ / 2
    # the open frame: four corner posts and two diagonals a side, the HXI block inside
    fz0, fz1 = top + 0.01, top + 0.46
    posts = [rod(V(sx * 0.6, sy * 0.5, fz0), V(sx * 0.55, sy * 0.45, fz1), 0.022, 6) for sx in (-1, 1) for sy in (-1, 1)]
    diag = [rod(V(-0.6, sy * 0.5, fz0), V(0.55, sy * 0.45, fz1), 0.016, 5) for sy in (-1, 1)]
    m.add("frame", "body", GREY, merge(posts + diag))
    hx = V(0.0, 0.05, top + 0.23)
    m.add("hxi-block", "body", "#C3C9D0", box(hx, (0.55, 0.5, 0.42)))
    m.add("hxi-grid", "body", DARK, merge([box(hx + V(-0.2 + 0.08 * i, 0.255, 0), (0.025, 0.012, 0.38)) for i in range(6)]
                                          + [box(hx + V(0, 0.255, -0.16 + 0.08 * j), (0.5, 0.012, 0.025)) for j in range(5)]))
    # the payload box with its Sun-face apertures
    pb = V(0.0, 0.0, fz1 + 0.285)
    m.add("payload-core", "body", DARK, box(pb, (1.58, 0.98, 0.53)))
    blanket_box(m, "payload-film", pb, (1.6, 1.0, 0.55), FOIL_SILVER, faces="xXyYzZ", seed=283, cut=0.2, crinkle=0.008, panels=(2, 1))
    sun = pb + V(0, 0.5 + 0.012, 0)
    for x, z, r in ((-0.45, 0.05, 0.08), (0.42, 0.06, 0.09), (0.2, -0.12, 0.05)):
        m.add("aperture-rim", "body", "#8E959F", frustum(sun + V(x, 0, z), sun + V(x, 0.04, z), r * 1.25, r * 1.2, 18))
        m.add("aperture", "mirror", e.PORT, disc(sun + V(x, 0.046, z), (0, 1, 0), r, 18))
    m.add("lst-door", "body", "#2A2D33", box(sun + V(-0.05, 0.02, 0.07), (0.3, 0.04, 0.22)))
    m.add("lst-window", "mirror", e.PORT, box(sun + V(-0.05, 0.045, 0.04), (0.18, 0.01, 0.12)))
    for x in (-0.82, 0.82):
        m.add("boss", "body", GREY, rod(pb + V(x * 0.98, 0, 0), pb + V(x * 1.05, 0, 0), 0.03, 6))
    tracker(m, V(-0.55, -0.45, top), (-0.3, -0.3, 1), r=0.04)
    whip(m, V(0.6, -0.55, -BZ / 2), (0.3, -0.3, -1), 0.45)
    sensor(m, V(0.5, BY / 2 + 0.01, -0.3), (0, 1, 0), r=0.035)
    ring(m, -BZ / 2 - 0.02, 0.45, 0.08)
    thrusters(m, [V(sx * 0.55, sy * 0.5, -BZ / 2 - 0.02) for sx in (-1, 1) for sy in (-1, 1)], (0, 0, -1), r=0.015)
    for s in (-1, 1):
        wing(m, s, s * BX / 2, 2, 1.6, 1.45, (7, 7), z=0.0, yoke=0.55, sada_r=0.07)
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#C9C6BC"): WHITE, (None, "#C5CCD6"): "#E2E5E8"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
