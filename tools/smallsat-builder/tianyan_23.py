"""Tianyan-23 (smallsat batch, 22 Dec 2026): ILLUSTRATIVE. A ~100 kg sub-metre optical microsatellite of the Tianyan (天雁) series operated with
Beijing Tianlian Cekong, launched 15 Mar 2025 on a Long March 2D (Y100) from Jiuquan as the rideshare of SuperView Neo-3 02 (Siwei Gaojing
3-02). NORAD 63209, COSPAR 2025-051B. On the part library of tools/stage-builder/lib.py.

NO PICTURE OF TIANYAN-23 HAS BEEN FOUND (searched 22 Dec 2026: Xinhua's launch report, CGWIC's launch news, China in Space 'Big Satellite,
Small Satellite Launched for Earth Imaging [Long March 2D Y100]', Wikipedia 'Tianyan (satellite)', MinoSpace's product pages). Its maker is
not settled: China in Space says MinoSpace built it, 'likely' on the MN50 bus, with better than 1 m resolution; GCAT (satcat.tsv and
orgs.tsv, read 22 Dec 2026) gives the maker as ZZQY, Zuizhong Qianyan (Final Frontier, Shandong) Aerospace Tech, with TLCJ, mass 100 kg and
'Box + 2 pan?', all flagged as estimates. So this is an honest form, NOT a photo-matched one: a ~100 kg Earth-imaging microsatellite drawn in
the latest MinoSpace MN50 form, which is MinoSpace's own render of Tianyan-05 (en.minospace.cn/pro_detail.html?id=132, looked at only;
MinoSpace, all rights reserved): a cube-like gold-foil body with one silver side, a body-mounted central panel on its top face, two wings
of two panels each, the camera's gold collar low on its front face, a few rod antennas and small sensor boxes.
Sizes: 100 kg (GCAT, estimate). WHAT IS OURS: everything else: the body 0.52 x 0.46 x 0.52 m (Tianyan-05's 70 kg body scaled to 100 kg),
the panels (central 0.56 x 0.56 m, wing panels 0.50 x 0.50 m: the render's ratios), the camera and every small part.
NAME for the app: 'a ~100 kg Earth-imaging microsatellite (illustrative)'.
Metres, the app's axes: camera face (Earth) +Z, panels' plane XZ above the body with cells +Y, wings out of +/-X.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "tianyan-23"
KIND = "illustrative"
NAME = "a ~100 kg Earth-imaging microsatellite"

GOLD = "#C9A23A"
GOLD_D = "#9E7A2A"
SILVER = "#C3C7CC"
GREY = "#8E9399"
DARK = "#1B1D22"
CELL = "#161A24"
BACK = "#33363C"
WHITE = "#E3E5E7"


class P:
    BX, BY, BZ = 0.52, 0.46, 0.52
    CW, CL = 0.56, 0.56
    WP, GAP = 0.50, 0.012
    T = 0.022
    AP_R = 0.075


def body(m, p):
    # gold foil on -X, +/-Y and +/-Z; the +X face silver (as the render's right side)
    m.add("foil", "foil", GOLD, lib.box((0, 0, 0), (p.BX - 0.002, p.BY - 0.002, p.BZ - 0.002), crinkle=0.004, seed=4, div=0.1, faces="xyYzZ"))
    m.add("side", "body", SILVER, lib.box((p.BX / 2 - 0.005, 0, 0), (0.01, p.BY - 0.012, p.BZ - 0.012), faces="X"))
    rails = [lib.box((sx * p.BX / 2, sy * p.BY / 2, 0), (0.014, 0.014, p.BZ + 0.012)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", GREY, lib.merge(rails))
    # the silver side's gear: two boxes and a round sensor
    x = p.BX / 2
    m.add("side-gear", "body", WHITE, lib.merge([lib.box((x + 0.02, 0.08, 0.1), (0.04, 0.1, 0.08)), lib.box((x + 0.015, -0.1, -0.12), (0.03, 0.08, 0.1)),
                                                 lib.frustum((x, 0.1, -0.1), (x + 0.04, 0.1, -0.1), 0.03, 0.03, 14)]))


def front(m, p):
    z = p.BZ / 2
    c = V(-0.13, -0.08, z)
    m.add("collar", "foil", GOLD, lib.frustum(c - V(0, 0, 0.004), c + V(0, 0, 0.06), p.AP_R + 0.02, p.AP_R + 0.02, 22, caps=False))
    m.add("collar-rim", "body", GOLD_D, lib.disc(c + V(0, 0, 0.06), (0, 0, 1), p.AP_R + 0.02, 22, r_in=p.AP_R))
    m.add("aperture", "body", DARK, lib.disc(c + V(0, 0, 0.006), (0, 0, 1), p.AP_R + 0.01, 22))
    # small units on the front face, and rod antennas sticking out sideways near the foot
    m.add("units", "body", SILVER, lib.merge([lib.box((0.08, -0.12, z + 0.025), (0.08, 0.07, 0.05)), lib.box((0.17, -0.14, z + 0.02), (0.05, 0.05, 0.04)),
                                              lib.frustum((0.12, 0.1, z), (0.12, 0.1, z + 0.06), 0.035, 0.035, 14)]))
    m.add("rods", "body", GREY, lib.merge([lib.rod(V(-p.BX / 2 + 0.01, -p.BY / 2 + 0.04, z - 0.04), V(-p.BX / 2 - 0.18, -p.BY / 2 + 0.04, z - 0.04), 0.004, 5),
                                           lib.rod(V(p.BX / 2 - 0.01, -p.BY / 2 + 0.04, z - 0.04), V(p.BX / 2 + 0.18, -p.BY / 2 + 0.04, z - 0.04), 0.004, 5)]))
    m.add("gnss", "body", GOLD_D, lib.frustum((p.BX / 2 - 0.06, p.BY / 2, p.BZ / 2 - 0.05), (p.BX / 2 - 0.06, p.BY / 2 + 0.03, p.BZ / 2 + 0.03), 0.025, 0.025, 12))


def panels(m, p):
    yp = p.BY / 2 + 0.03 + p.T / 2
    posts = [lib.rod(V(sx * 0.2, p.BY / 2 - 0.01, sz * 0.2), V(sx * 0.2, yp - p.T / 2, sz * 0.2), 0.01, 6) for sx in (-1, 1) for sz in (-1, 1)]
    m.add("posts", "body", GREY, lib.merge(posts))
    for role, col, mesh in lib.cell_panel(V(0, yp, -0.02), (0, 0, 1), (1, 0, 0), p.CL, p.CW, (8, 8), 0.004, BACK, cell_col=CELL, thick=p.T, back_col=BACK, border=0.012, flush=True):
        m.add("panel", role, col, mesh)
    hinges = []
    for sx in (-1, 1):
        for k in range(2):
            xc = sx * (p.CW / 2 + p.GAP + p.WP / 2 + k * (p.WP + p.GAP))
            for role, col, mesh in lib.cell_panel(V(xc, yp, -0.02), (0, 0, 1), (1, 0, 0), p.WP, p.WP, (6, 6), 0.004, BACK, cell_col=CELL, thick=p.T, back_col=BACK, border=0.012, flush=True):
                m.add("wing", role, col, mesh)
            xh = sx * (p.CW / 2 + p.GAP / 2 + k * (p.WP + p.GAP))
            hinges += [lib.box(V(xh, yp, -0.02 + dz), (p.GAP + 0.02, p.T + 0.012, 0.05)) for dz in (-0.16, 0.16)]
    m.add("hinges", "body", SILVER, lib.merge(hinges))


def build():
    m = Model("tianyan-23")
    body(m, P)
    front(m, P)
    panels(m, P)
    return m
