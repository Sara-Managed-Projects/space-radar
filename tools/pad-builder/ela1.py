"""pad-builder: ELA-1, the Vega and Vega-C launch zone at Europe's Spaceport in Kourou, with its mobile gantry rolled back and no rocket
on the pad (batch layers-21, 2026-12-23).

What is drawn: the long raised launch platform kept from ELA-1's earlier rockets, with the launch table, the flame ducts' openings and
the new umbilical mast at its east end; the mobile gantry (a clad building 50 m tall with its cantilever) rolled back west along its
rails; the four lightning protection masts and the wires between their tops. NOT drawn: a rocket, the water tower (about 200 m west),
the floodlight poles, the roads, no lettering (the gantry's ESA and Vega panels are not drawn).

PUBLISHED (read 2026-12-23):
  * ESA, 'Vega launch site' (esa.int): the mobile building '50 m tall and weighs more than 1000 tonnes'; 'An hour or so before launch
    the whole building rolls away'; 'The original flame ducts that channel Vega's exhaust gases during liftoff have been kept'; 'A
    new umbilical mast provides power and air conditioning connections to the launcher and its payloads';
  * Wikipedia, 'ELA-1': 'four lighting protection masts and a new launch tower for the rocket'.
OURS, read off Camille Gevaudan's photograph 'Ensemble de lancement Vega' (2017) and Don-vip's 'Zone de lancement Vega' and 'Zone de
lancement Vega 2' (2022; all Commons, CC BY-SA 4.0, looked at only), scaled by the gantry's published 50 m, to about fifteen per cent:
the platform (110 by 30 m, 8 m high), the table (14 by 12 m), the ducts' openings, the mast (6 by 5 m, 36 m), the gantry's plan (25 by
20 m and a 7 m cantilever) and its place rolled back (60 m from the table), the rails, the lightning masts (lattice to 68 m, at the
corners of a 120 by 70 m rectangle).

    python3 tools/pad-builder/ela1.py <out.json>     (tools/pad-builder/build.sh ela-1)
"""
import numpy as np

from padkit import V, merge, box, slab_with_hole, mast, catenary, tower, run, main

PLATFORM = "#E6D6A0"
TRIM = "#B99A4E"
CONCRETE = "#C9C5BB"
DUCT = "#35373C"
TABLE = "#B7B3AA"
MAST = "#9FA4AA"
MAST_D = "#6C7178"
GANTRY = "#E4E4DF"
GANTRY_D = "#8E9298"
RAIL = "#6B6F76"
LATT = "#9AA0A6"
WIRE = "#55595F"
H = 8.0


def parts(st):
    # the platform: walls, its top with the ducts' openings at the table (x 0)
    st.add("platform", "body", PLATFORM, box((-40.0, (H - 0.4) / 2, 0.0), (110.0, H - 0.4, 30.0), faces="xXzZ"))
    st.add("platform-top", "body", CONCRETE, slab_with_hole(-95.0, 15.0, -15.0, 15.0, H - 0.4, H, -4.0, 4.0, -12.0, 12.0))
    st.add("ducts", "body", DUCT, box((0.0, H - 0.35, 0.0), (7.98, 0.1, 23.98)))
    st.add("trim", "body", TRIM, merge([box((-40.0, H + 0.5, s * 14.8), (110.0, 1.0, 0.25)) for s in (-1, 1)]))
    # the table over the ducts, the umbilical mast east of it
    st.add("table", "body", TABLE, slab_with_hole(-7.0, 7.0, -6.0, 6.0, H + 2.0, H + 4.0, -2.0, 2.0, -2.0, 2.0))
    st.add("table-legs", "body", MAST_D, merge([box((sx * 5.5, H + 1.0, sz * 4.5), (2.0, 2.0, 2.0), faces="xXYzZ") for sx in (-1, 1) for sz in (-1, 1)]))
    st.add("mast", "body", MAST, box((10.5, H + 18.0, 0.0), (6.0, 36.0, 5.0), faces="xXYzZ"))
    st.add("mast-arms", "body", MAST_D, merge([box((6.5, H + y, 0.0), (2.0, 1.2, 2.4)) for y in (14.0, 24.0, 32.0)]))
    # the gantry rolled back west: clad on three sides, its open face to the table, the cantilever over it
    gx, W, D, Hg = -60.0, 25.0, 20.0, 50.0
    y0 = H + 1.0
    st.add("gantry", "body", GANTRY, merge([box((gx - D / 2 + 1.0, y0 + Hg / 2, 0.0), (2.0, Hg, W), faces="xXYzZ"),
                                            box((gx, y0 + Hg / 2, -W / 2 + 1.0), (D - 4.0, Hg, 2.0), faces="xXYzZ"),
                                            box((gx, y0 + Hg / 2, W / 2 - 1.0), (D - 4.0, Hg, 2.0), faces="xXYzZ"),
                                            box((gx + D / 2 + 3.0, y0 + Hg - 6.0, 0.0), (7.0, 12.0, W))]))
    st.add("gantry-dark", "body", GANTRY_D, merge([box((gx, y0 + Hg + 0.6, 0.0), (D + 0.6, 1.2, W + 0.6)),
                                                   box((gx, y0 - 0.45, 0.0), (D + 1.0, 0.9, W - 2.0))]
                                                  + [box((gx + 1.0, y, 0.0), (D - 4.0, 0.5, W - 4.0)) for y in np.arange(y0 + 8.0, y0 + Hg - 14.0, 8.0)]))
    st.add("rails", "body", RAIL, merge([box((-38.0, H + 0.15, z), (64.0, 0.3, 0.5)) for z in (-11.0, 11.0)]))
    # the four lightning masts round the platform, and the wires between their tops
    tops = []
    ms = []
    for x, z in ((-110.0, -35.0), (10.0, -35.0), (10.0, 35.0), (-110.0, 35.0)):
        ms.append(mast(x, z, 7.0, 1.2, 68.0, 14, 0.3, 0.13, 2))
        tops.append((x, 67.5, z))
    st.add("lightning-masts", "body", LATT, merge(ms))
    st.add("wires", "body", WIRE, catenary(tops))


build = run("ela-1", parts)

if __name__ == "__main__":
    main(build, "tools/pad-builder/ela1.py")
