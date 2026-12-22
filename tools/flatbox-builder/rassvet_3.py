"""Rassvet-3 (Bureau 1440, Russia), the first operational broadband low-orbit craft, launched sixteen at a time on Soyuz-2.1b from
Plesetsk from 23 March 2026 (the map's RASSVET-3 1 to 48): a new build for the milcom batch.

Metres, the app's axes, as starlink_v1.py: +Z the Earth face, the one wing along -Z (it stands up from the chassis's zenith face,
square to it, away from the Earth), its cells to +Y, the chassis's long side along X. Origin at the chassis's centre.

PUBLISHED: RussianSpaceWeb (russianspaceweb.com/spacecraft-2026-0323.html): around 370 kg each, sixteen to a launch, released as a cluster from the Soyuz third stage (RussianSpaceWeb). Ukraine's Defence Intelligence,
as reported by Janes (Dec 2026), gives about 280 kg and 2.7 x 1.8 x 0.6 m: an outside estimate, taken here as the stowed envelope
(the chassis's 2.7 m length; its 1.8 m and 0.6 m as the chassis plus the folded wing and the stowed dishes).
READ OFF PICTURES, LOOKED AT ONLY (nothing traced, no picture in a file):
  - Bureau 1440's clean-room photograph on its own site (1440.space, 'file_KUvxYP5.FACikh', all rights reserved, looked at only):
    the stowed craft upright on its stand, the Earth face out: two white boxes with gold-wrapped ends and red discs (the user-link
    antennas), a gold-blanketed middle with cable runs and small boxes, a large red-faced dish disc stowed at one end, the folded
    cell stack on top;
  - Bureau 1440's clean-room photograph (RussianSpaceWeb, buro1440_rassvet3_1.jpg, 'Pre-launch processing of a Rassvet-3
    satellite'): the stowed craft, a slab with the folded wing's black cells over one broad face, gold film round the panel edges,
    thick gold cable bundles looping round the ends, a white disc (a stowed dish) at the end;
  - Bureau 1440's separation video stills (RussianSpaceWeb, raasvet3_1_separation_1 / _B_1 / _C_1.jpg): the top craft of the stack,
    a pale grey machined face with cable runs, small boxes and a gold-mesh square, the folded cell stack on the end, round stowed
    reflectors under the ends.
OURS (not published): the chassis's 2.7 x 1.3 x 0.32 m, the wing's 2.6 x 4.1 m and its 0.35 m posts, the panels' cell pattern, the
dishes' 0.5 m and arms, the domes' and boxes' sizes, which Earth-face unit does what (the two gold-ended boxes read as the user-link
antennas, the tank as the propellant tank of an electric thruster, the small nozzle on the -X end as the thruster), the trackers and the harness runs.
REDRAWN 22 Dec 2026 (the licence rule): a render on a source this repository no longer uses is no longer drawn from. The body and the
Earth-face units stand on the maker's photographs above; the deployed wing (one wing standing from the zenith face on posts, four rows
of two panels, a row of dark domes at its foot) and the dishes on jointed arms are OURS, the usual form for a flat-packed broadband
craft, unfolded from the stowed cell stack the photographs show.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "rassvet-3"
flib.FLUSH_TRACKER = True  # the no-coplanar rule: flush star-tracker lenses
CX, CY, CZ = 2.7, 1.3, 0.32
WHITE = "#E4E5E2"        # the chassis, white paint / pale machined metal
PALE = "#C9CDD1"         # the machined grey of the face, the dishes' backs
GREY = "#8F97A3"         # every metal fitting
BLACK = "#1C1E22"
CELL = "#15181F"         # the near-black cells of the render and the photograph
GOLD = "#B8913E"         # the panels' gold frames, the gold-ended units
SILVER = "#B9BEC6"       # the tank, the dishes


def build():
    m = Model("rassvet-3")
    zt = CZ / 2
    # --- the chassis: a white slab with a pale machined Earth face, ribs on the face, the zenith face white
    m.add("chassis", "body", WHITE, box((0, 0, 0), (CX, CY, CZ), faces="xXyYz"))
    m.add("earth-face", "body", PALE, box((0, 0, 0), (CX, CY, CZ), faces="Z"))
    isogrid(m, "face-rib", (0, 0, zt), (1, 0, 0), (0, 1, 0), CX * 0.97, CY * 0.94, 6, 3, rib=0.03, height=0.03, colour=WHITE, diag=False)
    # edge rails along the long sides (the slab reads as a beam in the render)
    m.add("rail", "body", WHITE, merge([box((0, s * (CY / 2 + 0.03), -zt + 0.05), (CX, 0.06, 0.1)) for s in (-1, 1)]))

    # --- the Earth face: two white boxes with gold ends (user-link antennas, ours), the lying tank between them, a gold-mesh square
    for sx in (-1, 1):
        x = sx * 0.72
        m.add("link-box", "body", WHITE, box((x, 0, zt + 0.17), (0.5, 0.55, 0.3), faces="xXyY"))  # its top is the gold blanket itself
        blanket_box(m, "link-foil", (x, 0, zt + 0.17), (0.5, 0.55, 0.3), FOIL_GOLD, faces="Z", panels=(1, 1), cut=0.25, pad=0.0)
        m.add("link-aperture", "body", GOLD, box((x, 0, zt + 0.36), (0.36, 0.4, 0.06)))
    tank = lathe((-0.3, 0, zt + 0.15), (1, 0, 0), [(0, 0.0), (0.04, 0.1), (0.12, 0.14), (0.48, 0.14), (0.56, 0.1), (0.6, 0.0)], 14)
    m.add("tank", "body", SILVER, tank)
    m.add("tank-band", "body", GREY, merge([box((x, 0, zt + 0.06), (0.05, 0.22, 0.12)) for x in (-0.15, 0.15)]))
    m.add("mesh", "body", GOLD, box((0, 0.48, zt + 0.02), (0.3, 0.26, 0.03)))
    # upright white cylinders at the ends of the front long side, through the chassis and below it
    m.add("upright", "body", WHITE, merge([frustum((sx * 1.15, -CY / 2 - 0.09, -zt - 0.02), (sx * 1.15, -CY / 2 - 0.09, zt + 0.3), 0.08, 0.08, 12)
                                           for sx in (-1, 1)]))
    m.add("upright-cap", "body", GREY, merge([frustum((sx * 1.15, -CY / 2 - 0.09, zt + 0.3), (sx * 1.15, -CY / 2 - 0.09, zt + 0.308), 0.06, 0.06, 10) for sx in (-1, 1)]))
    # the electric thruster on the -X end, low (ours), and a black unit on the +X end
    m.add("thruster-box", "body", BLACK, box((-CX / 2 - 0.07, 0.3, 0.02), (0.14, 0.24, 0.2)))
    m.add("thruster-ring", "body", GREY, torus((-CX / 2 - 0.15, 0.3, 0.02), (1, 0, 0), 0.075, 0.014, 14, 4))
    m.add("thruster-face", "body", BLACK, disc((-CX / 2 - 0.148, 0.3, 0.02), (-1, 0, 0), 0.065, 12))
    m.add("end-unit", "body", BLACK, box((CX / 2 + 0.06, 0.35, 0.03), (0.12, 0.3, 0.18)))
    tracker(m, (CX / 2 + 0.04, -0.3, 0.05), (1, 0, 0.5), up=(0, 0, 1))
    tracker(m, (-CX / 2 - 0.04, -0.3, -0.05), (-1, 0, -0.5), up=(0, 0, 1))

    # --- the zenith face: a row of dark domes (the laser terminals, read off the render) along the wing's foot
    for x in (-0.75, -0.25, 0.25, 0.75):
        m.add("terminal-base", "body", GREY, frustum((x, 0.3, -zt), (x, 0.3, -zt - 0.06), 0.11, 0.1, 12))
        m.add("terminal", "body", BLACK, lathe((x, 0.3, -zt - 0.06), (0, 0, -1), [(0, 0.1), (0.06, 0.095), (0.11, 0.06), (0.135, 0.0)], 12))
    # cable bundles in gold film looping over the ends (the clean-room photograph)
    for sx in (-1, 1):
        harness(m, [(sx * 1.2, -0.5, -zt - 0.02), (sx * 1.33, -0.45, -zt - 0.05), (sx * 1.38, 0.0, -0.05), (sx * 1.38, 0.45, 0.05), (sx * 1.25, 0.55, zt + 0.02)],
                r=0.022, colour=GOLD, clips=GREY)

    # --- the two dishes on jointed arms beyond the short ends, near the zenith level, looking toward the Earth
    for sx in (-1, 1):
        b = (sx * (CX / 2 - 0.1), -0.35, -zt - 0.02)
        e = (sx * (CX / 2 + 0.25), -0.35, -zt - 0.3)
        k = (sx * (CX / 2 + 0.55), -0.35, -zt - 0.22)
        m.add("arm-hinge", "body", GREY, box(b, (0.14, 0.14, 0.1)))
        m.add("arm", "body", WHITE, merge([rod(b, e, 0.03, 6), rod(e, k, 0.03, 6)]))
        m.add("arm-joint", "body", GREY, merge([sphere(e, 0.045, 4, 8), sphere(k, 0.045, 4, 8)]))
        gimbal_dish(m, "dish", k, (sx * 0.35, 0, 1), 0.25, 0.07, arm=0.12, dish_col=SILVER, back_col=WHITE, arm_col=GREY, seg=18)

    # --- the wing: on three thin posts from the middle of the zenith face; four rows of two panels, black cells in gold frames
    W, rows, gap = 2.6, 4, 0.06
    ph = 0.95
    z0 = -zt - 0.35            # the wing's foot
    yw = 0.0
    m.add("post", "body", GREY, merge([rod((x, yw, -zt), (x, yw, z0), 0.018, 6) for x in (-0.9, 0.0, 0.9)]))
    m.add("post-foot", "body", GREY, merge([box((x, yw, -zt - 0.03), (0.1, 0.1, 0.06)) for x in (-0.9, 0.0, 0.9)]))
    m.add("wing-root", "body", GREY, box((0, yw, z0 - 0.02), (W * 0.9, 0.05, 0.04)))
    pw = (W - gap) / 2
    frames, cells, hinges, dots, backs = [], [], [], [], []
    ch = 0.12                  # the clipped outer corners
    for j in range(rows):
        cz = z0 - 0.04 - ph / 2 - j * (ph + gap)
        for i in (-1, 1):
            cx = i * (gap / 2 + pw / 2)
            xo = cx + i * pw / 2   # the outer edge
            xi = cx - i * pw / 2
            pts = [(xi, cz - ph / 2), (xo - i * ch, cz - ph / 2), (xo, cz - ph / 2 + ch), (xo, cz + ph / 2 - ch), (xo - i * ch, cz + ph / 2), (xi, cz + ph / 2)]
            if i < 0:
                pts = pts[::-1]
            frames.append(plate([(x, yw, z) for x, z in pts], 0.03, n=(0, 1, 0)))
            # the cell field: 6 x 3 blocks, the gold frame between them reading as the render's grid
            fw, fh = pw - 0.08, ph - 0.08
            nu, nv = 8, 4
            for a in range(nu):
                for b in range(nv):
                    cells.append(grid((cx - fw / 2 + fw * (a + 0.5) / nu, yw + 0.02, cz - fh / 2 + fh * (b + 0.5) / nv), (0, 0, 1), (1, 0, 0),
                                      fh / nv - 0.007, fw / nu - 0.007))
            backs.append(grid((cx, yw - 0.02, cz), (1, 0, 0), (0, 0, 1), pw - 0.04, ph - 0.04))
            dots += [(cx + sx * (pw / 2 - 0.05), yw + 0.02, cz + sz * (ph / 2 - 0.05)) for sx in (-1, 1) for sz in (-1, 1)]
        if j < rows - 1:
            zh = cz - ph / 2 - gap / 2
            hinges += [box((x, yw, zh), (0.1, 0.05, gap + 0.03)) for x in (-1.0, -0.3, 0.3, 1.0)]
    m.add("panel-frame", "body", GOLD, merge(frames))
    m.add("solar-panel", "solar-panel", CELL, merge(cells))
    m.add("panel-back", "body", BLACK, merge(backs))   # the panels' dark backs (ours: the render does not show them)
    m.add("hinge", "body", BLACK, merge(hinges + [box((0, yw, z0 - 0.04 - rows * (ph + gap) / 2), (gap, 0.05, rows * (ph + gap)))]))
    m.add("hold-down", "body", BLACK, merge([box(p, (0.04, 0.012, 0.04)) for p in dots]))
    # NINE COLOURS: forty-six of these craft are on the map, so every small dark unit takes the one black, every fitting the one grey.
    return palette(m, {(None, c): BLACK for c in ("#1E2025", "#2E3238", "#3A3F48")} | {(None, "#9AA1AB"): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
