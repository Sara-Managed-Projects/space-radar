"""pad-builder: the Long March 12 series pad at Jiuquan (the commercial pad Long March 12A first flew from in December 2025), between
launches: no rocket and no transporter-erector on it (batch layers-21, 2026-12-23).

What is drawn: the apron with the flame trench's open pit, the mount over the pit's end, the two lightning masts either side of the
rocket's place, the slim lattice tower with its box on top beside one of them, and the white equipment building with its rooftop
plant and the smaller one with the blue band. NOT drawn: a rocket, the transporter-erector (it leaves with the rocket), the pipe racks,
the propellant shed and the flare stack 150 to 250 m away, the assembly hall, no lettering.

PUBLISHED (read 2026-12-23):
  * China in Space, 'Long March 12 series Jiuquan launch pad' (Dec 2025): the pad 'boasts two lightning diversion towers', 'propellant
    tanks and plumbing to load vehicles with liquid methane and liquid oxygen', 'a mount for a rockets transporter-erector above its
    flame diversion trench';
  * China Daily (23 Dec 2025): 'The 70.4-meter-tall Long March 12A ... blasted off ... from a newly constructed service tower at the
    Jiuquan Satellite Launch Center'.
OURS: no open-licensed photograph of the pad was found. The shape is read off photographs published with the news of the pad's
completion and of the first launch (not open-licensed: looked at only, not cited, nothing of them in the file), scaled by the rocket's
published 70.4 m, to about twenty-five per cent: the masts (100 m, 36 m either side), the tower (50 m, 4 m square, its box 6 m), the
pit (15 by 35 m), the mount (12 by 10 m, 5 m high), the buildings (40 by 30 by 9 m; 20 by 14 by 6 m), the apron (130 by 110 m).

    python3 tools/pad-builder/jiuquan_lm12.py <out.json>     (tools/pad-builder/build.sh jiuquan-lm-12)
"""
from padkit import V, merge, box, slab_with_hole, mast, tower, building, run, main

APRON = "#C9C3B6"
PIT = "#2A2A2A"
MOUNT = "#8A8E94"
LATT = "#B5B9BD"
BOX = "#3A3E44"
WHITE = "#ECEEF0"
BAND = "#2A5AA8"
PLANT = "#9EA3A8"
ROOF = "#C4C8CC"


def parts(st):
    st.add("apron", "body", APRON, slab_with_hole(-65.0, 65.0, -60.0, 50.0, 0.0, 0.4, -7.5, 7.5, -38.0, -3.0))
    st.add("pit", "body", PIT, box((0.0, 0.05, -20.5), (14.98, 0.1, 34.98)))
    st.add("mount", "body", MOUNT, slab_with_hole(-6.0, 6.0, -5.0, 5.0, 0.4, 5.4, -2.5, 2.5, -2.5, 2.5))
    st.add("masts", "body", LATT, merge([mast(s * 36.0, 0.0, 7.0, 1.2, 100.0, 18, 0.3, 0.13, 2) for s in (-1, 1)]))
    st.add("tower", "body", LATT, tower(44.0, 10.0, 4.0, 4.0, 0.4, 50.0, 12, 0.22, 0.1))
    st.add("tower-box", "body", BOX, box((44.0, 53.0, 10.0), (6.0, 6.0, 6.0)))
    b1, r1 = building(-20.0, 32.0, 40.0, 30.0, 9.0, 0.4, roof=True)
    b2, r2 = building(25.0, 34.0, 20.0, 14.0, 6.0, 0.4, roof=True)
    st.add("buildings", "body", WHITE, merge([b1, b2]))
    st.add("roofs", "body", ROOF, merge([r1, r2]))
    st.add("plant", "body", PLANT, merge([box((-20.0 + dx, 10.4 + 1.2, 32.0 + dz), (6.0, 2.4, 4.0)) for dx in (-10.0, 0.0, 10.0) for dz in (-6.0, 6.0)]))
    st.add("band", "body", BAND, box((25.0, 4.6, 34.0), (20.2, 1.2, 14.2)))


build = run("jiuquan-lm-12", parts)

if __name__ == "__main__":
    main(build, "tools/pad-builder/jiuquan_lm12.py")
