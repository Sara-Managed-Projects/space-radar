"""pad-builder: Space One's launch pad at Spaceport Kii, Kushimoto (KAIROS), between launches: no rocket on its stand, the pad service
tower standing over it (batch layers-21, 2026-12-23).

What is drawn: the valley floor's deck, the launch stand on the deck that bridges the flame duct, the duct's dark mouth and its run
between the retaining walls, the green pad service tower (a U-shaped steel frame, open on one side, on its rails), two stair towers and
the rocket integration building up the valley with its blue base band. NOT drawn: a rocket, the motor store, the command building
1.4 km away, the hills, no lettering or logos (the tower's boards are drawn blank).

PUBLISHED (read 2026-12-23):
  * Space One's briefing to the Cabinet Office's committee on space transport (20 Nov 2026): the site's 総合司令棟 / ロケット整備棟、
    モーター保管庫 / 移動式射点組立足場(Pad Service Tower) / ロケット打上げ射点 (command building, rocket integration building and motor store,
    mobile pad service tower, launch point), completed in December 2021; KAIROS 全長 約18 m, 外径 約1.4 m (about 18 m long, 1.4 m across);
  * Mynavi (2024): the pad 海岸からは500mほど陸側に入ったところにある、谷の中 (in a valley about 500 m inland from the coast).
OURS, read off the Geospatial Information Authority of Japan's aerial photograph of the site under construction (5 Oct 2019, Commons,
GSI's terms: reuse with the source named) and Space One's own photographs of the pad (not open-licensed: looked at only, not cited,
nothing of them in the file), scaled by KAIROS's published 18 m, to about twenty-five per cent: the tower (9 by 6 m, 17 m high), the
stand (3 m square), the duct (6 m wide, 40 m), the walls (5 m high), the stair towers, the deck (50 by 30 m), the integration building
(30 by 20 by 22 m, 70 m up the valley).

    python3 tools/pad-builder/kii.py <out.json>     (tools/pad-builder/build.sh kii)
"""
from padkit import V, merge, box, slab_with_hole, light_lattice, sq, tower, building, run, main

DECK = "#CFCBC2"
DUCT = "#2F3135"
WALL = "#9B978E"
STAND = "#2A2D33"
GREEN = "#5E8F3C"
BOARD = "#EEF0F0"
STAIR = "#8E9298"
BUILD = "#EEF0F2"
BAND = "#2A5AA8"
ROOF = "#A9ADB2"


def parts(st):
    st.add("deck", "body", DECK, slab_with_hole(-25.0, 25.0, -12.0, 90.0, 0.0, 0.5, -3.0, 3.0, -12.0, -1.5))
    st.add("duct", "body", DUCT, box((0.0, 0.05, -26.0), (5.98, 0.1, 49.98)))
    st.add("walls", "body", WALL, merge([box((s * 5.5, 2.5, -30.0), (2.0, 5.0, 36.0), faces="xXYzZ") for s in (-1, 1)]))
    st.add("stand", "body", STAND, slab_with_hole(-1.5, 1.5, -1.5, 1.5, 0.5, 2.5, -0.6, 0.6, -0.6, 0.6))
    # the pad service tower over the stand: three framed sides (back +z, two flanks), open to -z, on its rails
    lo = sq(0.0, 1.0, 9.0, 0.5, 6.0)
    st.add("pst", "body", GREEN, merge([light_lattice(sq(0.0, 3.4, 9.0, 0.5, 1.2), sq(0.0, 3.4, 9.0, 17.0, 1.2), 6, 0.25, 0.12),
                                        light_lattice(sq(-4.0, 0.4, 1.0, 0.5, 5.0), sq(-4.0, 0.4, 1.0, 17.0, 5.0), 6, 0.22, 0.1),
                                        light_lattice(sq(4.0, 0.4, 1.0, 0.5, 5.0), sq(4.0, 0.4, 1.0, 17.0, 5.0), 6, 0.22, 0.1),
                                        merge([box((0.0, y, 1.0), (9.4, 0.3, 6.4)) for y in (6.0, 11.5)]),
                                        box((0.0, 17.2, 1.4), (9.6, 0.4, 5.6))]))
    st.add("boards", "body", BOARD, merge([box((0.0, 13.0, 4.3), (7.0, 3.0, 0.2))]))
    st.add("rails", "body", STAIR, merge([box((x, 0.65, 12.0), (0.3, 0.3, 20.0)) for x in (-4.0, 4.0)]))
    st.add("stairs", "body", STAIR, merge([tower(x, -6.0, 3.0, 3.0, 0.5, 9.0, 3, 0.15, 0.08) for x in (-9.0, 9.0)]))
    b, r = building(0.0, 75.0, 30.0, 20.0, 22.0, 0.5, roof=True)
    st.add("building", "body", BUILD, b)
    st.add("building-roof", "body", ROOF, r)
    st.add("band", "body", BAND, box((0.0, 2.0, 75.0), (30.2, 3.0, 20.2)))


build = run("kii", parts)

if __name__ == "__main__":
    main(build, "tools/pad-builder/kii.py")
