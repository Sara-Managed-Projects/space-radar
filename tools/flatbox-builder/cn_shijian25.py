"""Shijian-25 (SJ-25), SAST's geostationary refuelling and servicing craft of 2025 (it docked with Shijian-21 in GEO).

Metres, the app's axes: the docking face on +Y (the side the cells face), the wings along X, +Z the deck with the small sensor.

PUBLISHED: McDowell's GCAT (CC BY 4.0, S62485): maker SAST?, bus 'SJ21', 5,000 kg, 5.0 m long, 2.5 m across, 'Box + 2 Pan'. Xinhua (Jan 2025):
SAST built it to verify refuelling and life-extension servicing. SAST at Airshow China 2021 (Xinhua, Global Times): its refuelling service
vehicle carries up to 1.3 t of propellant, finds its client with radar and cameras and docks to its refuelling port with a robotic arm.
READ OFF PICTURES, LOOKED AT ONLY (all rights reserved; nothing of it is in any file): the Global Times photograph of 27 Sep 2021 of SAST's
exhibition model of that refuelling service vehicle at the airshow, which is the vehicle type SJ-25 flew: an eight-sided body in crinkled
gold film; on its front face a large silver dish with the docking and refuelling mechanism in its middle; two yellow arms of three
segments, one rising from the upper right corner, one folded down from the lower left, each with a white end tool; small white sensor
boxes and whips on the front face's rim; each wing TWO tall blue panels side by side on a dark V frame from the middle of the side face.
OURS (not published): the body's 2.6 m across the flats and 2.2 m depth, the dish's 2.0 m, the arms' segment lengths, the panels' 1.25 x
1.75 m and the 9.8 m span read off the model's proportions (GCAT's 30 m is its usual figure for the type, not a measurement); the small
parts and their places. Drawn from the maker's exhibition model of the vehicle type, not from a picture of the flown craft: the card
says so.
"""
import math

import cn_geokit as k
from cn_geokit import V, palette, FOLDS

FILE_ID = "shijian-25"
R8, DY = 1.4, 2.2          # the eight-sided body: radius to the corners, depth along Y
YELLOW = "#D9B640"
SILVER = "#C7CCD2"


def build():
    m = k.Model(FILE_ID)
    rot8 = k.rot((0, 1, 0), 22.5)
    body = k.frustum(V(0, -DY / 2, 0), V(0, DY / 2, 0), R8, R8, 8)
    m.add("structure", "foil", k.GOLD, (body[0] @ rot8.T, body[1]))
    # crinkled blanket over the front and back faces
    for sgn in (-1, 1):
        k.flib.blanket(m, "blanket", V(0, sgn * (DY / 2 + 0.03), 0), (1, 0, 0) if sgn < 0 else (0, 0, 1), (0, 0, 1) if sgn < 0 else (1, 0, 0),
                       2.0, 2.0, k.flib.FOIL_GOLD, seed=90 + sgn, cut=0.22, crinkle=0.0)
    for a in range(8):
        t = math.radians(22.5 + 45 * a)
        m.add("rail", "body", k.SILVER_D, k.box(V(R8 * math.cos(t) * 0.99, 0, R8 * math.sin(t) * 0.99), (0.05, DY - 0.012, 0.05)))
    # the docking cone and its mechanism on the front face
    y0 = DY / 2 + 0.05
    m.add("dock-cone", "body", SILVER, k.frustum(V(0, y0, 0), V(0, y0 + 0.45, 0), 0.6, 1.0, 32, caps=False, open_top=True))
    inner = k.frustum(V(0, y0 + 0.01, 0), V(0, y0 + 0.44, 0), 0.58, 0.98, 32, caps=False, open_top=True)
    m.add("dock-cone-in", "body", "#A9B0B9", (inner[0], inner[1][:, ::-1]))
    m.add("dock-rim", "body", k.SILVER_D, k.torus(V(0, y0 + 0.45, 0), (0, 1, 0), 1.0, 0.04, 32, 4))
    m.add("dock-floor", "body", k.GREY, k.disc(V(0, y0 + 0.02, 0), (0, 1, 0), 0.6, 24))
    m.add("dock-mechanism", "body", k.BLACK, k.merge([k.box(V(0, y0 + 0.2, 0), (0.55, 0.35, 0.45)), k.frustum(V(0.12, y0 + 0.35, 0.05), V(0.12, y0 + 0.55, 0.05), 0.07, 0.05, 10)]))
    m.add("dock-latch", "body", k.SILVER_D, k.merge([k.box(V(0.45 * math.cos(t), y0 + 0.15, 0.45 * math.sin(t)), (0.1, 0.25, 0.1)) for t in (0.3, 2.4, 4.5)]))
    # the arms: yellow segments, dark joints
    def arm(pts, tool=False):
        segs = [k.rod(V(*pts[i]), V(*pts[i + 1]), 0.055, 8) for i in range(len(pts) - 1)]
        m.add("arm", "body", YELLOW, k.merge(segs))
        m.add("arm-joint", "body", k.GREY, k.merge([k.frustum(V(*p) - V(0.09, 0, 0), V(*p) + V(0.09, 0, 0), 0.09, 0.09, 10) for p in pts]))
        if tool:
            e = V(*pts[-1])
            m.add("arm-tool", "body", k.WHITE, k.box(e + V(0, 0, -0.2), (0.22, 0.22, 0.3)))
    arm([(1.0, 0.9, 0.95), (1.35, 0.9, 1.5), (2.2, 0.8, 1.6), (2.25, 0.9, 0.9)], tool=True)
    arm([(-0.95, 0.9, -1.0), (-1.3, 0.7, -1.9), (-0.9, 0.9, -2.7)], tool=True)
    m.add("arm-base", "body", k.GREY, k.merge([k.box(V(1.0, 0.9, 0.95), (0.25, 0.25, 0.25)), k.box(V(-0.95, 0.9, -1.0), (0.25, 0.25, 0.25))]))
    # the sensor box and a small dish on top, the engine and a thruster ring on the back
    m.add("sensor-box", "foil", k.GOLD_L, k.box(V(-0.2, 0.3, R8 * 0.92 + 0.15), (0.5, 0.4, 0.3)))
    k.flib.tracker(m, V(0.45, 0.6, R8 * 0.92), (0.3, 0.3, 1.0))
    k.small_dish(m, "dish", (-0.6, -0.5, R8 * 0.92), (0, -0.3, 1), 0.25, post=0.2)
    m.add("engine", "body", k.GREY, k.frustum(V(0, -DY / 2, 0), V(0, -DY / 2 - 0.5, 0), 0.1, 0.32, 16, caps=False))
    k.gp.thrusters(m, [(V(sx * 0.8, -DY / 2, sz * 0.8), V(sx * 0.3, -1, sz * 0.3)) for sx in (-1, 1) for sz in (-1, 1)])
    # the wings: two tall panels side by side on a V frame from the side face's middle, cells to +Y (the exhibition model)
    sx = 2 * R8 * math.cos(math.radians(22.5))
    for sgn in (-1, 1):
        k.wing(m, sgn, sgn * (sx / 2 + 0.02), 2, 1.25, 1.75, (6, 9), yoke_len=0.75, sada_len=0.25, sada_r=0.12, gap=0.06)
    # the white sensor boxes and whips on the front face's rim
    y1 = DY / 2 + 0.05
    m.add("rim-sensor", "body", k.WHITE, k.merge([k.box(V(1.05 * math.cos(t), y1 + 0.06, 1.05 * math.sin(t)), (0.16, 0.12, 0.16)) for t in (0.5, 2.0, 3.6, 5.2)]))
    m.add("whip", "body", k.WHITE, k.merge([k.rod(V(x, y1, 1.2), V(x, y1 + 0.05, 1.55), 0.012, 4) for x in (-0.35, 0.35)]))
    return palette(m, {**FOLDS, (None, "#A9B0B9"): k.SILVER_D, (None, "#C7CCD2"): k.OSR})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
