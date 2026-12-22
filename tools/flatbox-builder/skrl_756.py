"""SKRL-756 No.1 and No.2: the two Russian radar calibration spheres launched with Aist-1 on the first Soyuz-2-1v (28 December 2013,
Plesetsk), COSMOS 2493 and 2494 on the map (Gunter's Space Page numbers them 2492 and 2493).
ILLUSTRATIVE (level 4): no picture of a bare SKRL-756 sphere is public; this is a form-factor model of what is published.

Metres, the app's axes: the sphere's centre at the origin, the mounting interface on -Y (the face that sat against the adaptor).

PUBLISHED: GCAT (J. McDowell): a 0.8 m sphere, about 50 kg; Gunter's Space Page (space.skyrocket.de/doc_sdat/skrl-756.htm): "radar
calibration spheres", about 50 kg (marked uncertain), side-mounted on the large cylindrical adaptor that carried Aist-1 on top.
READ OFF PICTURES, LOOKED AT ONLY: the payload-stack photograph on Gunter's page (skrl-756__2.jpg, credited kosmonavtika.com): the two
spheres are two bulges on opposite sides of the adaptor, under the stack's silver blanket, so the sphere's own surface is not seen.
OURS (not published): the bare polished-aluminium skin, the two hemispheres' equatorial weld band, the mounting boss with its
separation pads and the small ring around it, the antipodal fill port.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "skrl-756"
R = 0.4                    # 0.8 m sphere (GCAT)
ALU = "#C9CED4"
ALU_D = "#9EA5AE"
DARK = "#2A2D33"


def build():
    m = Model(FILE_ID)
    m.add("sphere", "body", ALU, sphere((0, 0, 0), R, nlat=18, nlon=32, axis=(0, 1, 0)))
    # the weld band where the two hemispheres meet, square to the mounting axis
    m.add("weld", "body", ALU_D, torus((0, 0, 0), (0, 1, 0), R, 0.008, 40, 4))
    # the mounting boss on -Y: a short drum, a flange, three separation pads, a pyro-bolt cup
    b = V(0, -R + 0.03, 0)
    m.add("boss", "body", ALU_D, frustum(b, b + V(0, -0.06, 0), 0.09, 0.075, 18))
    m.add("boss-flange", "body", ALU_D, torus(b + V(0, -0.005, 0), (0, 1, 0), 0.11, 0.01, 24, 4))
    m.add("pad", "body", DARK, merge([box(V(0.06 * math.cos(t), -R - 0.045, 0.06 * math.sin(t)), (0.03, 0.03, 0.03)) for t in (0.5, 2.6, 4.7)]))
    m.add("pad", "body", DARK, disc(b + V(0, -0.0605, 0), (0, -1, 0), 0.03, 12))
    # the antipodal fill and vent port
    p = V(0, R - 0.005, 0)
    m.add("port", "body", ALU_D, frustum(p, p + V(0, 0.02, 0), 0.03, 0.025, 12))
    return m


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
