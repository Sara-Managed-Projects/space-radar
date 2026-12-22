"""Gaofen 7 (CAST's stereo-mapping imagers, GAOFEN-7 01 and 02): forge #174, redrawn 22 Dec 2026.

Metres, the app's axes for a satellite: the camera hoods to the Earth (+Z), the two wings along X, cells on +Y.

PUBLISHED: two 0.8 m panchromatic cameras and 2.5 m multispectral (Wikipedia, 'Gaofen', CC BY-SA 4.0, read 2026-12-22); 01 launched
3 November 2019 on a CZ-4B from Taiyuan (2019-072A, NORAD 44703). Mass and size: see `dimensions` in registry/models.yaml (GCAT).
DRAWN FROM TWO OPEN PHOTOGRAPHS (Wikimedia Commons, CC BY-SA 4.0, LOOKED AT, NOT REPRODUCED): the 1:5 model of GF-7 at the China
Space booth of the 2026 Zhuhai air show, and the model at the Hong Kong InnoTech Expo of December 2022: a tall box in gold foil with
silver panels and small gold fittings; on its Earth end a stepped camera block carrying two big hoods side by side, a square one and a
rounder one, each cut off on a slant and leaning a little apart (the forward and backward views of the stereo pair); a black lens
barrel out of the broad face under them; two wings of two dark panels on V-struts out of the sides.
OURS: every size (the 1:5 model gives proportions only: the 1.4 x 1.2 x 1.6 m box, the 0.95 m camera block, the 1.1 x 1.0 m panels).
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "gaofen-7"
DARK = "#2A2D33"
CELL = "#22252E"


def hood(m, base, axis, w, h, length, round_=False, seed=1, label="hood"):
    """A camera hood: a square or eight-sided tube in gold foil along `axis` from base, its open end cut on a slant, dark inside."""
    b, a = V(base), unit(V(axis))
    up = V(0, 1, 0) if abs(a[1]) < 0.9 else V(1, 0, 0)
    u = unit(np.cross(up, a)); v = np.cross(a, u)
    n = 8 if round_ else 4
    ring = [(np.cos(2 * np.pi * (k + 0.5) / n) * w / 2 / np.cos(np.pi / n), np.sin(2 * np.pi * (k + 0.5) / n) * h / 2 / np.cos(np.pi / n)) for k in range(n)]
    for k in range(n):
        (x0, y0), (x1, y1) = ring[k], ring[(k + 1) % n]
        # the slant: the +v side runs longer than the -v side
        l0, l1 = length * (1 + 0.3 * y0 / h), length * (1 + 0.3 * y1 / h)
        p0, p1 = b + u * x0 + v * y0, b + u * x1 + v * y1
        m.add(label, "foil", FOIL_GOLD[k % 3], quad(p0, p1, p1 + a * l1, p0 + a * l0, 1, 3, crinkle=0.01, seed=seed * 10 + k,
                                                    outward=u * (x0 + x1) + v * (y0 + y1)))
        q0, q1 = b + (u * x0 + v * y0) * 0.9, b + (u * x1 + v * y1) * 0.9   # the inner wall 10 % in from the film, never in its plane
        m.add(label + "-inner", "body", "#14171C", quad(q0 + a * l0 * 0.97, q1 + a * l1 * 0.97, q1 + a * 0.08, q0 + a * 0.08, 1, 1,
                                                        outward=-(u * (x0 + x1) + v * (y0 + y1))))
    m.add(label + "-lens", "mirror", "#1A2230", disc(b + a * 0.08, a, min(w, h) * 0.42, 16))
    rim = [b + (u * x + v * y) * 0.9 + a * (length * (1 + 0.3 * y / h)) * 0.97 for x, y in ring]
    m.add(label + "-rim", "body", FOIL_GOLD[1], merge([quad(rim[k], rim[(k + 1) % n], b + u * ring[(k + 1) % n][0] + v * ring[(k + 1) % n][1] + a * length * (1 + 0.3 * ring[(k + 1) % n][1] / h),
                                                            b + u * ring[k][0] + v * ring[k][1] + a * length * (1 + 0.3 * ring[k][1] / h), 1, 1, outward=a) for k in range(n)]))


def build():
    m = Model("gaofen-7")
    BX, BY, BZ = 1.4, 1.2, 1.6
    flib.blanket_box(m, "body-foil", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, seed=71, panels=(2, 2), crinkle=0.016)
    # silver panels on the broad faces, standing clear of the film
    m.add("silver-panels", "body", "#C3C9D0", merge([box((x, -BY / 2 - 0.03, z), (w, 0.02, h), faces="yxXzZ") for x, z, w, h in ((-0.35, -0.45, 0.5, 0.5), (0.35, 0.4, 0.45, 0.35), (0.3, -0.2, 0.4, 0.25))]
                                                    + [box((x, BY / 2 + 0.03, z), (w, 0.02, h), faces="YxXzZ") for x, z, w, h in ((0.4, -0.5, 0.4, 0.4), (-0.4, -0.1, 0.35, 0.3))]))
    m.add("fittings", "foil", FOIL_GOLD[2], merge([frustum((x, -BY / 2 - 0.01, z), (x, -BY / 2 - 0.09, z), 0.025, 0.02, 8) for x, z in ((-0.55, 0.0), (-0.55, 0.3), (0.55, -0.6), (0.55, 0.15))]))
    # the black lens barrel out of the +Y face (the side the cells face), high up
    m.add("barrel", "body", "#1C1E22", frustum((0.05, BY / 2 + 0.01, 0.45), (0.05, BY / 2 + 0.32, 0.45), 0.17, 0.16, 18, caps=False))
    m.add("barrel-rings", "body", "#3A3F48", merge([frustum((0.05, BY / 2 + y, 0.45), (0.05, BY / 2 + y + 0.03, 0.45), 0.175, 0.175, 18, caps=False) for y in (0.1, 0.2)]))
    m.add("barrel-lens", "mirror", "#1A2230", disc((0.05, BY / 2 + 0.25, 0.45), (0, 1, 0), 0.15, 18))
    # the stepped camera block on the Earth end and its two hoods
    flib.blanket_box(m, "camera-block", (0, 0.05, BZ / 2 + 0.2), (0.95, 0.9, 0.38), FOIL_GOLD, faces="xXyYZ", seed=72, panels=(1, 1), crinkle=0.012)
    flib.blanket_box(m, "camera-step", (-0.1, 0.1, BZ / 2 + 0.47), (0.7, 0.65, 0.16), FOIL_GOLD, faces="xXyYZ", seed=73, panels=(1, 1), crinkle=0.01)
    zt = BZ / 2 + 0.56
    hood(m, (-0.2, 0.05, zt), (0, 0.42, 1), 0.54, 0.54, 0.75, round_=False, seed=1, label="hood")
    hood(m, (0.3, 0.0, zt), (0, 0.1, 1), 0.46, 0.46, 0.66, round_=True, seed=2, label="hood")
    m.add("block-boxes", "body", "#C3C9D0", merge([box((0.42, -0.25, BZ / 2 + 0.2), (0.1, 0.25, 0.2)), box((-0.42, 0.3, BZ / 2 + 0.25), (0.1, 0.2, 0.25))]))
    tracker(m, (0.45, 0.45, BZ / 2 + 0.4), (0.4, 0.5, 1), up=(1, 0, 0), r=0.04)
    # the sky end: two small dark dishes on posts and whips
    for x, y in ((-0.35, -0.3), (0.3, 0.25)):
        m.add("dish-post", "body", "#C9CED4", rod((x, y, -BZ / 2 - 0.01), (x, y, -BZ / 2 - 0.16), 0.02, 6))
        m.add("dish", "body", "#1C1E22", frustum((x, y, -BZ / 2 - 0.16), (x, y, -BZ / 2 - 0.23), 0.05, 0.12, 14))
    m.add("whips", "body", "#E4E6E3", merge([rod((x, y, -BZ / 2 - 0.01), (x, y, -BZ / 2 - 0.28), 0.012, 4) for x, y in ((0.5, -0.45), (-0.5, 0.45))]))
    # two wings of two dark panels on V-struts out of the sides
    for s in (-1, 1):
        flib.array_wing(m, s, s * BX / 2, 2, 1.1, 1.0, (8, 7), yoke=0.45, gap=0.04, cell_col=CELL, frame_col="#B9BEC6", back_col="#3A3F48",
                        line_col="#4A5070", sada_col=DARK, z=0.15, thick=0.03, sada_r=0.07)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
