"""KARI Danuri (KPLO, the Korea Pathfinder Lunar Orbiter), in a 100 km polar lunar orbit since December 2022. Batch layers-2.

Metres, the app's axes: attitude law `nadir`. +Z the Moon-viewing face (ShadowCam's aperture, LUTI, PolCam, KGRS, the KMAG boom's tip side),
+X the solar-wing axis (each wing on its own drive, SADA), +Y the side the cells face as drawn (the wings turn; +Y is also the wall ShadowCam is
mounted on). The launch-adapter ring and the four orbit thrusters are on the -Y wall; the high-gain antenna stands on the anti-Moon (-Z) end.

WHAT IS CITED
- 3.18 x 6.3 x 2.67 m deployed; 678 kg; S-band up/down and X-band down; two solar arrays; four orbit-manoeuvre thrusters (OMT) and eight
  attitude thrusters (ACT); two star trackers; KMAG on a 1.2 m boom with three magnetometers, MAG1 at the tip: KARI/NASA KPLO launch press kit,
  August 2022, pp. 2-3 and 7 (https://shadowcam.im-ldi.com/KPLO_english_press_kit.pdf). 6.3 m is drawn as the wing span (X); which of 3.18 and
  2.67 is Z and which Y is OURS (Z = 3.18, HGA top to KMAG tip; Y = 2.67).
- "Cubic shape with two solar panel wings and a parabolic antenna mounted on a boom": eoPortal, https://www.eoportal.org/satellite-missions/kplo
- ShadowCam about 1.18 m long and 0.27 m across, with a sunshade, an orange thermal blanket and a radiator at the back: the press kit p. 6
  (ShadowCam/MSSS photographs of the flight instrument and the labelled ShadowCam drawing) and the caller's brief.
- KMAG deployed at 135 degrees from the top floor, nadir-pointing in orbit: the caller's brief and the press kit p. 7.
- LUTI two push-broom cameras, PolCam two cameras tilted +/-45 degrees: the press kit pp. 2, 4-5.

PICTURES LOOKED AT ONLY (none traced, none in a file)
- The press kit's "KPLO Hardware Locations" figure (p. 3, image credit KARI) and its cover render (p. 2, KARI/NASA): no licence stated.
- The Planetary Society, "KPLO rendering", https://www.planetary.org/space-images/kplo-rendering (KARI render; no licence stated).
- Wikimedia Commons "File:KPLO flight configuration.jpg" (CC BY 4.0; labelled bus units and payloads) and "File:Kplo rendered image.png"
  (KOGL Type 1, Ministry of Science and ICT).
All of them show the bus wrapped in BLACK multi-layer blanket, not gold: so it is drawn black, with silver radiator windows on the wing walls and
pale squares on the anti-Moon end; the wings' substrate is brown-gold with pale blue cells, each wing on a white yoke plate with two cut-outs;
the -Y wall carries a large round adapter with the orbit thrusters in it; ShadowCam runs along the +Y wall in orange blanket; a smaller block
hangs under the Moon face; the high-gain dish stands on a black-wrapped tower; the KMAG boom slants out below a wing.

WHAT IS OURS (ESTIMATED from those pictures)
- The bus box 1.6 x 1.6 x 1.6 m (not published); the block under the Moon face 1.0 x 1.0 x 0.4 m.
- Each wing one panel 1.68 (along X) x 1.3 m on a 0.55 m yoke and a 0.12 m drive, so the span is 6.3 m.
- The high-gain dish 0.6 m across (not published), its tower 0.36 m and its pointing; the low-gain posts; the adapter ring 1.1 m.
- Every instrument's place on the faces, LUTI's, PolCam's and KGRS's sizes, the star trackers, the thrusters' sizes and places.
- The KMAG boom's direction (45 degrees below the floor, out beside the -X wing) and the MAG2/MAG3 positions along it.
"""
import math
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from glib import *  # noqa: F401,F403,E402

FILE_ID = "danuri"

MLI = "#26282D"        # black multi-layer blanket (KARI renders)
MLI_D = "#3B3E46"      # its seams and patches
ORANGE = "#C4702A"     # ShadowCam's orange thermal blanket
SILVER_R = "#B8BEC7"   # silver radiator windows, ShadowCam brackets, the adapter disc
PALE = "#DFE2E6"       # white yoke plates, pale radiator squares, the dish
METAL = "#6C737E"      # gimbals, mounts, nozzles, sensor housings
DARK = "#1C1E22"       # apertures, nozzle throats, lens faces
CFRP = "#4A4F58"       # the KMAG carbon-fibre boom (dark grey, so it reads against black space)
CELLS = "#6276AC"      # pale blue cells
SUBSTRATE = "#8A6A30"  # brown-gold panel substrate and KMAG actuator

SX = SY = SZ = 1.6
H = SZ / 2
SPAN = 6.3
SADA, YOKE = 0.12, 0.55
PW = 1.3
PL = round((SPAN - SX) / 2 - SADA - YOKE, 3)   # 1.68


def bus(m):
    m.add("blanket", "foil", MLI, lib.box((0, 0, 0), (SX, SY, SZ), crinkle=0.022, seed=5, div=0.2))
    for k, (n, u) in enumerate((((0, 1, 0), (1, 0, 0)), ((0, -1, 0), (1, 0, 0)), ((0, 0, -1), (1, 0, 0)), ((1, 0, 0), (0, 1, 0)), ((-1, 0, 0), (0, 1, 0)))):
        c = V(n) * (SX / 2 + 0.006)
        for col, mesh in lib.patches_on_face(c, n, u, SX * 0.9, SZ * 0.9, 4, 0.35, [MLI_D], 30 + k, lift=0.0, amp=0.02):
            m.add("blanket-patch", "foil", col, mesh)
        m.add("blanket-seam", "foil", MLI_D, lib.seams_on_face(c, n, u, SX * 0.96, SZ * 0.96, 2, 2, width=0.02, lift=0.004))
    # silver radiator windows on the wing walls, beside the drive
    for s in (-1, 1):
        c = (s * (SX / 2 + 0.03), -0.42, 0.0)
        m.add("radiator", "body", SILVER_R, lib.box(c, (0.02, 0.5, 1.2)))
        m.add("radiator-grid", "body", METAL, lib.seams_on_face((s * (SX / 2 + 0.044), -0.42, 0.0), (s, 0, 0), (0, 1, 0), 0.5, 1.2, 3, 6, width=0.01, lift=0.0))
    # pale squares on the anti-Moon end
    for x, y, a, b in ((-0.45, -0.4, 0.4, 0.3), (0.1, -0.5, 0.3, 0.3), (-0.5, 0.15, 0.3, 0.25), (0.55, -0.2, 0.25, 0.4)):
        m.add("top-radiator", "body", PALE, lib.box((x, y, -H - 0.02), (a, b, 0.015)))
    # the block under the Moon face
    m.add("nadir-block", "foil", MLI, lib.box((0.0, -0.15, H + 0.2), (1.0, 1.0, 0.4), crinkle=0.018, seed=9, div=0.2))
    # the -Y wall: the launch-adapter ring and the four orbit-manoeuvre thrusters
    y0 = -SY / 2 - 0.02
    m.add("adapter-disc", "body", SILVER_R, lib.disc((0, y0 - 0.01, 0), (0, -1, 0), 0.53, 32))
    m.add("adapter-ring", "body", METAL, lib.torus((0, y0 - 0.03, 0), (0, 1, 0), 0.55, 0.035, 32, 6))
    for x, z in ((0.17, 0.17), (-0.17, 0.17), (0.17, -0.17), (-0.17, -0.17)):
        p = V(x, y0 - 0.02, z)
        m.add("omt-mount", "body", METAL, lib.frustum(p, p + V(0, -0.05, 0), 0.06, 0.05, 12))
        outer, inner = lib.nozzle(p + V(0, -0.05, 0), (0, -1, 0), 0.14, 0.018, 0.05, 12)
        m.add("omt", "body", METAL, outer)
        m.add("omt-in", "body", DARK, inner)
    # eight attitude thrusters: a pair at each corner of the -Y wall
    for ex in (-1, 1):
        for ez in (-1, 1):
            for d in ((ex, 0, 0), (0, -0.6, ez * 0.8)):
                p = V(ex * (SX / 2 - 0.06), -SY / 2 + 0.06, ez * (H - 0.06)) + unit(V(d)) * 0.07
                outer, inner = lib.nozzle(p, d, 0.07, 0.01, 0.028, 10)
                m.add("act", "body", METAL, outer)
                m.add("act-in", "body", DARK, inner)


def wings(m):
    for s in (-1, 1):
        x0 = s * SX / 2
        m.add("sada", "body", METAL, lib.frustum((x0, 0, 0), (x0 + s * (SADA - 0.01), 0, 0), 0.1, 0.1, 14))
        m.add("sada-flange", "body", SILVER_R, lib.frustum((x0 + s * (SADA - 0.02), 0, 0), (x0 + s * SADA, 0, 0), 0.14, 0.14, 14))
        xa, xb = x0 + s * SADA, x0 + s * (SADA + YOKE)
        # the white yoke plate with two cut-outs: drawn as its frame
        for z in (-0.4, 0.4):
            m.add("yoke", "body", PALE, lib.box(((xa + xb) / 2, 0, z), (YOKE, 0.025, 0.1)))
        for x in (xa + s * 0.04, (xa + xb) / 2, xb - s * 0.04):
            m.add("yoke", "body", PALE, lib.box((x, 0, 0), (0.08, 0.025, 0.7)))
        xc = xb + s * PL / 2
        for role, col, mesh in lib.cell_panel((xc, 0, 0), (0, 0, 1), (1, 0, 0), PW, PL, (10, 13), 0.012, SUBSTRATE, cell_col=CELLS, thick=0.03, back_col=SUBSTRATE, border=0.045):
            m.add("panel", role, col, mesh)
        for z in (-PW / 2 - 0.02, PW / 2 + 0.02):  # hold-down brackets on the panel's edge
            for f in (0.15, 0.85):
                m.add("holddown", "body", METAL, lib.box((xb + s * PL * f, 0, z), (0.06, 0.06, 0.05)))


def shadowcam(m):
    """NASA's ShadowCam along the +Y wall: an orange-blanketed tube, aperture toward the Moon, electronics and radiator at the back."""
    x, y = 0.3, SY / 2 + 0.17
    z0, z1 = -0.5, 0.68
    r = 0.135
    m.add("shadowcam", "foil", ORANGE, lib.frustum((x, y, z0), (x, y, z1), r, r, 20, caps=False))
    for k, zz in enumerate(np.linspace(z0 + 0.1, z1 - 0.08, 6)):
        m.add("shadowcam-wrinkle", "foil", ORANGE, lib.torus((x, y, zz), (0, 0, 1), r + 0.003, 0.008, 20, 4))
    m.add("shadowcam-mouth", "body", DARK, lib.disc((x, y, z1 - 0.12), (0, 0, 1), r * 0.95, 20))
    m.add("shadowcam-baffle", "body", DARK, lib.frustum((x, y, z1 - 0.12), (x, y, z1 - 0.002), r * 0.95, r * 0.95, 20, caps=False))
    m.add("shadowcam-rim", "body", SILVER_R, lib.torus((x, y, z1), (0, 0, 1), r, 0.012, 20, 4))
    m.add("shadowcam-back", "body", METAL, lib.frustum((x, y, z0 - 0.12), (x, y, z0), r * 1.05, r * 1.05, 20))
    # the half-ring mounts, bolted to the wall
    for zz in (z0 + 0.05, 0.25):
        m.add("shadowcam-mount", "body", SILVER_R, lib.torus((x, y, zz), (0, 0, 1), r + 0.02, 0.022, 20, 4))
        for dx in (-0.12, 0.12):
            m.add("shadowcam-foot", "body", SILVER_R, lib.box((x + dx, SY / 2 + 0.04, zz), (0.05, 0.08, 0.08)))
    # the radiator plate behind the electronics, facing away from the Moon
    R = up_frame(unit(V(0, 0.5, -0.87)), (1, 0, 0))
    m.add("shadowcam-radiator", "body", PALE, lib.box(V(x, y + 0.08, z0 - 0.2), (0.3, 0.26, 0.015), R))


def payloads(m):
    zf = H
    # LUTI: two push-broom cameras beside ShadowCam's mouth
    for x in (-0.05, -0.32):
        p = V(x, 0.58, zf)
        # the lens is the barrel's end face itself: an open barrel, a metal ring and the dark lens in one plane
        m.add("luti", "body", METAL, lib.frustum(p, p + V(0, 0, 0.26), 0.095, 0.085, 16, open_top=True))
        m.add("luti", "body", METAL, lib.disc(p + V(0, 0, 0.26), (0, 0, 1), 0.085, 16, r_in=0.075))
        m.add("luti-hood", "foil", MLI, lib.frustum(p + V(0, 0, 0.26), p + V(0, 0, 0.34), 0.09, 0.1, 16, caps=False))
        m.add("luti-lens", "body", DARK, lib.disc(p + V(0, 0, 0.26), (0, 0, 1), 0.075, 16))
    # PolCam: two small cameras tilted +/-45 degrees along track (Y)
    for s in (-1, 1):
        p = V(0.6, 0.45 + s * 0.12, zf)
        d = unit(V(0, s, 1))
        m.add("polcam", "body", METAL, lib.box(p + V(0, 0, 0.06), (0.12, 0.12, 0.12)))
        m.add("polcam-lens", "body", METAL, lib.frustum(p + V(0, 0, 0.08) + d * 0.04, p + V(0, 0, 0.08) + d * 0.13, 0.035, 0.045, 12, open_top=True))
        m.add("polcam-lens", "body", METAL, lib.disc(p + V(0, 0, 0.08) + d * 0.13, d, 0.045, 12, r_in=0.035))
        m.add("polcam-eye", "body", DARK, lib.disc(p + V(0, 0, 0.08) + d * 0.13, d, 0.035, 12))
    # KGRS: the gamma-ray spectrometer's cylinder
    p = V(-0.62, -0.35, zf)
    m.add("kgrs", "body", METAL, lib.frustum(p, p + V(0, 0, 0.28), 0.12, 0.12, 18, open_top=True))
    m.add("kgrs", "body", METAL, lib.disc(p + V(0, 0, 0.28), (0, 0, 1), 0.12, 18, r_in=0.11))
    m.add("kgrs-cap", "body", DARK, lib.disc(p + V(0, 0, 0.28), (0, 0, 1), 0.11, 18))
    # DTNPL: a small electronics box on the anti-Moon end
    m.add("dtnpl", "foil", MLI_D, lib.box((-0.45, 0.55, -H - 0.07), (0.3, 0.22, 0.14)))
    # the black block on the +Y wall with its six pale radiator squares
    c = V(-0.38, SY / 2 + 0.13, -0.38)
    m.add("wall-block", "foil", MLI, lib.box(c, (0.48, 0.26, 0.62), crinkle=0.012, seed=17, div=0.15))
    for i in range(2):
        for j in range(3):
            m.add("wall-squares", "body", PALE, lib.box(c + V(-0.11 + 0.22 * i, 0.135, -0.19 + 0.19 * j), (0.17, 0.01, 0.15)))
    # two star trackers on the anti-Moon end, looking away from the Moon and outward
    for x, y, d in ((0.62, 0.55, (0.35, 0.3, -0.9)), (0.62, -0.62, (0.35, -0.3, -0.9))):
        p, d = V(x, y, -H), unit(V(d))
        m.add("star-tracker", "body", DARK, lib.box(p + V(0, 0, -0.07), (0.14, 0.14, 0.14)))
        m.add("star-tracker-baffle", "body", METAL, lib.frustum(p + V(0, 0, -0.1) + d * 0.04, p + V(0, 0, -0.1) + d * 0.22, 0.05, 0.08, 12, caps=False))


def antennas(m):
    # the high-gain antenna: a black-wrapped tower (the folded boom), a two-axis gimbal, a 0.6 m dish with its subreflector
    base = V(0.3, 0.32, -H)
    top = base + V(0, 0, -0.36)
    m.add("hga-tower", "foil", MLI, lib.box((base + top) / 2, (0.26, 0.26, 0.36), crinkle=0.015, seed=21, div=0.13))
    m.add("hga-gimbal", "body", METAL, lib.frustum(top, top + V(0, 0, -0.08), 0.09, 0.09, 14))
    m.add("hga-yoke", "body", METAL, lib.box(top + V(0, 0, -0.12), (0.2, 0.06, 0.08)))
    n = unit(V(-0.25, 0.55, -0.8))
    vx = top + V(0, 0, -0.16) + n * 0.04
    front, back, rim, R = dish_parts(vx, n, 0.3, 0.3, 0.1, up=(1, 0, 0), seg=28, rings=5)
    m.add("hga-front", "body", PALE, front)
    m.add("hga-back", "body", PALE, back)
    m.add("hga-rim", "body", PALE, rim)
    m.add("hga-hub", "body", METAL, lib.frustum(vx - n * 0.06, vx, 0.07, 0.06, 12))
    sub = vx + n * 0.26
    m.add("hga-feed", "body", METAL, lib.frustum(vx, vx + n * 0.17, 0.035, 0.03, 10))
    m.add("hga-sub", "body", PALE, lib.disc(sub, -n, 0.07, 14))
    m.add("hga-sub-back", "body", METAL, lib.disc(sub + n * 0.004, n, 0.07, 14))
    for k in range(3):
        a = 2 * math.pi * k / 3
        e = V(math.cos(a) * 0.24, math.sin(a) * 0.24, 0.064) @ R.T + vx
        m.add("hga-strut", "body", METAL, lib.rod(e, sub, 0.006, 4))
    # the two S-band low-gain antennas: A on the anti-Moon end, B on the Moon end, on slanting posts
    for p, d in ((V(-0.72, -0.72, -H), V(-0.4, -0.45, -0.8)), (V(0.72, 0.5, H), V(0.45, 0.35, 0.82))):
        d = unit(d)
        m.add("lga-post", "body", METAL, lib.rod(p, p + d * 0.32, 0.018, 6))
        m.add("lga", "body", DARK, lib.frustum(p + d * 0.32, p + d * 0.42, 0.045, 0.045, 12, open_top=True))
        m.add("lga-cap", "body", PALE, lib.disc(p + d * 0.42, d, 0.045, 12))


def kmag(m):
    """KMAG: the 1.2 m CFRP boom from its actuator at the Moon-face edge, 45 degrees below the floor, three fluxgates (MAG1 at the tip)."""
    p0 = V(-SX / 2 - 0.02, 0.45, H - 0.08)
    d = unit(V(-0.68, 0.2, 0.7))
    m.add("kmag-hinge", "body", SUBSTRATE, lib.box(p0, (0.12, 0.12, 0.12)))
    tip = p0 + d * 1.2
    m.add("kmag-boom", "body", CFRP, lib.rod(p0, tip, 0.022, 10))
    m.add("kmag-collar", "body", SILVER_R, lib.frustum(p0 + d * 0.55, p0 + d * 0.6, 0.03, 0.03, 10))
    for f in (0.72, 0.84):
        m.add("kmag-mag", "body", METAL, lib.frustum(p0 + d * (1.2 * f - 0.03), p0 + d * (1.2 * f + 0.03), 0.028, 0.028, 10))
    m.add("kmag-mag1", "body", METAL, lib.frustum(tip - d * 0.02, tip + d * 0.07, 0.034, 0.03, 10))


def build(wings_on=True, **kw):
    if "wings" in kw:
        wings_on = kw["wings"]
    m = Model(FILE_ID)
    bus(m)
    shadowcam(m)
    payloads(m)
    antennas(m)
    kmag(m)
    if wings_on:
        wings(m)
    return m
