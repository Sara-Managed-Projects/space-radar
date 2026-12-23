"""pad-builder: Rocket Lab's Launch Complex 1, Pad B, on the Mahia Peninsula, New Zealand: the Electron pad with its strongback lowered
and no rocket on it (batch layers-21, 2026-12-23). Launch Library's 'Unknown Pad' at Launch Complex 1 wears the same file as the kind
of thing: Pad B is 'basically a replica of Pad A'.

What is drawn: the pad's apron, the launch mount (a dark steel table on its pedestal), the strongback lowered along the apron on its
cradle, three upright tanks and two spheres of the pad's own propellant store, the pad's dark plant building, two white sheds and the
pad's mast. NOT drawn: a rocket, the integration hangar 115 m away, the road to it, Pad A, no lettering or logo.

PUBLISHED (read 2026-12-23):
  * Spaceflight Now (28 Feb 2022): 'The new Pad B site lies 383 feet (117 meters) from Launch Complex 1A', 'basically a replica of Pad A
    with some slight improvements', 'Launch Complex 1B has its own storage tanks for kerosene and liquid oxygen';
  * Satnews (23 Feb 2022), Rocket Lab's release: 'a 66-ton launch platform and 7.6-ton strongback customized to the Electron launch
    vehicle', 'all on a concrete area smaller than the average tennis court';
  * NZ Herald (26 Sep 2016): 'a 50-tonne platform standing over 15m tall, which will tilt forward to lift the rocket into launch
    position'; Wikipedia, 'Rocket Lab Launch Complex 1': Electron 18 m (Launch Library: 18.0 m long, 1.2 m across).
OURS, read off Land Information New Zealand's survey photograph of the complex (17 Sep 2022, Commons, CC BY 4.0, 0.3 m pixels, checked
against the published 117 m between the pads) and NASA's photographs of the pad (KSC-20230426-PH-NAS01_0003, KSC-20240530-PH-RKL01_0002,
Commons, public domain), all looked at only, to about fifteen per cent: the apron (44 by 34 m), the mount (6 by 5 m, 3 m high), the
strongback (17 m long, 1.6 m across at its foot), the tanks (3.8 m across, 7 m high), the spheres (3 m), the building (8 by 6 by 4 m),
the sheds (12 by 4 m), the mast (22 m).

    python3 tools/pad-builder/mahia_lc1b.py <out.json>     (tools/pad-builder/build.sh mahia-lc-1b)
"""
from padkit import V, merge, box, frustum, loft, slab_with_hole, tank_v, sphere, building, pole, run, main

APRON = "#C9C6BF"
MOUNT = "#1B1F2A"
PED = "#9C988F"
BACK = "#22262F"
CRADLE = "#5A5F66"
TANK = "#2E3238"
SHED = "#E9EAE8"
ROOF = "#B7BBC0"
POLE = "#D5D8DB"


def parts(st):
    st.add("apron", "body", APRON, slab_with_hole(-22.0, 22.0, -17.0, 17.0, 0.0, 0.3, -1.5, 1.5, -1.5, 1.5))
    st.add("pit", "body", BACK, box((0.0, 0.05, 0.0), (2.98, 0.1, 2.98)))
    st.add("pedestal", "body", PED, merge([box((sx * 2.2, 1.0, 0.0), (1.2, 1.4, 4.0), faces="xXYzZ") for sx in (-1, 1)]))
    st.add("mount", "body", MOUNT, slab_with_hole(-3.0, 3.0, -2.5, 2.5, 1.7, 3.2, -0.9, 0.9, -0.9, 0.9))
    # the strongback lowered south-east along the apron: a tapered box beam on its cradle, its clamp arms folded
    lo = [(1.0, 1.7, -0.8), (1.0, 3.3, -0.8), (1.0, 3.3, 0.8), (1.0, 1.7, 0.8)]
    hi = [(18.0, 2.4, -0.45), (18.0, 3.2, -0.45), (18.0, 3.2, 0.45), (18.0, 2.4, 0.45)]
    st.add("strongback", "body", BACK, merge([loft(lo, hi), box((12.0, 3.6, 0.0), (0.8, 0.6, 2.4)), box((16.0, 3.5, 0.0), (0.8, 0.6, 2.2))]))
    st.add("cradle", "body", CRADLE, merge([box((x, 1.2, 0.0), (0.8, 1.8, 2.2), faces="xXYzZ") for x in (9.0, 15.0)]))
    st.add("tanks", "body", TANK, merge([tank_v(x, z, 1.9, 7.0, 0.3) for x, z in ((-12.0, -12.0), (-7.5, -12.0), (-12.0, -7.5))]
                                       + [sphere(x, 1.8 + 0.3, z, 1.5) for x, z in ((-14.0, 11.0), (-10.0, 11.0))]
                                       + [building(-6.0, 11.5, 8.0, 6.0, 4.0, 0.3)]))
    b1, r1 = building(14.0, -12.0, 12.0, 4.0, 3.0, 0.3, roof=True)
    b2, r2 = building(14.0, 12.0, 12.0, 4.0, 3.0, 0.3, roof=True)
    st.add("sheds", "body", SHED, merge([b1, b2]))
    st.add("shed-roofs", "body", ROOF, merge([r1, r2]))
    st.add("mast", "body", POLE, pole(-18.0, 0.0, 22.0, 0.3))


build = run("mahia-lc-1b", parts)

if __name__ == "__main__":
    main(build, "tools/pad-builder/mahia_lc1b.py")
