"""pad-builder: Pad No. 2 of the Hainan commercial launch site at Wenchang, the Long March 12 pad, between launches: no rocket and no
transporter-erector on it (batch layers-21, 2026-12-23).

What is drawn: the apron, the orange launch mount over the universal flame trench and the trench as a dark channel, the fixed umbilical
tower (an open square frame of blue columns with white braces and floors, a cap on its top), the four lightning masts round the pad and
the two low service buildings with their blue bands. NOT drawn: a rocket, the transporter-erector and its carrier (they go back to the
horizontal assembly building between launches), the pipe runs, Pad No. 1, no lettering.

PUBLISHED (read 2026-12-23):
  * CGTN (30 Nov 2024), 'China's first commercial launch site debut with maiden flight of Long March 12': 'China's first
    general-purpose medium-sized liquid launch pad', for rockets 'with diameters ranging from 3.35 to 5 meters', 'three-flat'
    (horizontal assembly, test and transport);
  * Chinese Wikipedia, 'Hainan commercial launch site': the second pad uses a general-purpose flame trench and fits the transporter-
    erector-launchers of several rockets; China Daily (11 June 2024): 'Construction of the No 2 tower started in October 2022';
  * Launch Library 2: Long March 12 62.6 m (the rocket the photographs are scaled by).
OURS, read off China News Service's photographs of the second and first Long March 12 launches from this pad ('长征十二号运载火箭（遥二）
点火起飞', CC BY-SA 3.0, and '长征十二号运载火箭（遥一）起飞', CC BY-SA 4.0) and 罗弘扬's '正在起竖的长征十二号运载火箭' (CC BY-SA 3.0),
all Commons, looked at only, scaled by the rocket's 62.6 m, to about twenty per cent: the tower (15 m square, 92 m), its bays, the mount
(28 by 14 m, 9 m high), the trench (12 m wide), the masts (120 m, at the corners of a rhombus 120 m across), the buildings (25 by 15 by
8 m), the apron (150 by 100 m).

    python3 tools/pad-builder/wenchang_clc2.py <out.json>     (tools/pad-builder/build.sh wenchang-clc-2)
"""
import numpy as np

from padkit import V, merge, box, slab_with_hole, light_lattice, sq, mast, building, rods, run, main

APRON = "#CFCFCA"
TRENCH = "#34363B"
ORANGE = "#E8661E"
ORANGE_D = "#B44E18"
BLUE = "#2A5DB8"
WHITE = "#E6ECF2"
LATT = "#B8BCC0"
BUILD = "#EEEFF0"
BAND = "#1F4FA0"
ROOF = "#8E9296"


def parts(st):
    st.add("apron", "body", APRON, slab_with_hole(-75.0, 75.0, -60.0, 40.0, 0.0, 0.4, -6.0, 6.0, -60.0, 7.0))
    st.add("trench", "body", TRENCH, box((0.0, 0.05, -26.5), (11.98, 0.1, 66.98)))
    # the mount: two orange blocks either side of the trench's head, a deck over them with its opening, stair frames
    st.add("mount", "body", ORANGE, merge([box((sx * 10.5, 4.5, 0.0), (7.0, 8.2, 14.0), faces="xXYzZ") for sx in (-1, 1)]
                                          + [slab_with_hole(-14.0, 14.0, -7.0, 7.0, 8.6, 9.6, -3.5, 3.5, -3.5, 3.5)]))
    st.add("mount-frames", "body", ORANGE_D, merge([light_lattice(sq(sx * 15.6, 0.0, 2.6, 0.4, 5.0), sq(sx * 15.6, 0.0, 2.6, 9.4, 5.0), 3, 0.15, 0.08) for sx in (-1, 1)]))
    # the umbilical tower north of the mount (+z): blue columns and white bracing, floors every 9 m, a cap
    tz, W, H = 17.0, 15.0, 92.0
    cols = [(V(tz * 0 + sx * W / 2, 0.4, tz + sz * W / 2), V(sx * W / 2, H, tz + sz * W / 2)) for sx in (-1, 1) for sz in (-1, 1)]
    st.add("tower-columns", "body", BLUE, rods(cols, 0.7, 4))
    br = []
    lv = np.linspace(0.4, H, 11)
    for j in range(10):
        a = [V(sx * W / 2, lv[j], tz + sz * W / 2) for sx, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        b = [V(sx * W / 2, lv[j + 1], tz + sz * W / 2) for sx, sz in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        for k in range(4):
            br += [(a[k], b[(k + 1) % 4]), (a[(k + 1) % 4], b[k])]
    st.add("tower-braces", "body", WHITE, merge([rods(br, 0.22, 3)] + [box((0.0, y, tz), (W - 1.0, 0.5, W - 1.0)) for y in lv[1:-1]]))
    st.add("tower-cap", "body", BLUE, box((0.0, H + 1.2, tz), (W + 1.6, 2.4, W + 1.6)))
    st.add("masts", "body", LATT, merge([mast(x, z, 9.0, 1.4, 120.0, 20, 0.32, 0.14, 2) for x, z in ((60.0, 0.0), (-60.0, 0.0), (0.0, 60.0), (0.0, -60.0))]))
    bs = [building(x, 30.0, 25.0, 15.0, 8.0, 0.4, roof=True) for x in (-42.0, 42.0)]
    st.add("buildings", "body", BUILD, merge([b for b, r in bs]))
    st.add("roofs", "body", ROOF, merge([r for b, r in bs]))
    st.add("bands", "body", BAND, merge([box((x, 7.0, 30.0), (25.2, 1.4, 15.2)) for x in (-42.0, 42.0)]))


build = run("wenchang-clc-2", parts)

if __name__ == "__main__":
    main(build, "tools/pad-builder/wenchang_clc2.py")
