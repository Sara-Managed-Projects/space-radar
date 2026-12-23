"""pad-builder: the launch ship Dong Fang Hang Tian Gang (东方航天港号), Haiyang Oriental Spaceport's sea launch platform for Smart
Dragon 3 (Jielong-3), as it sails out with no rocket on its deck (batch layers-21, 2026-12-23). Launch Library's 'Haiyang offshore
launch location'.

What is drawn: the hull above the waterline (red, its bulwark along the deck's edges), the flat steel deck, the white superstructure
at the bow with its red band, its windows, the mast and two funnels, the lifeboats, the launch station near the stern with its mount and
the flame duct's two outlets in the hull's sides, and the lattice lightning mast forward of the station. NOT drawn: a rocket, the
inflatable heated shelter and the deck's loose equipment, the hull below the waterline, the support ship, no lettering.

PUBLISHED (read 2026-12-23):
  * Global Times (31 Oct 2021): '162.5 meters long with a 40-meter-width'; 大众新闻 (17 Dec 2026): 总长162.5米，型宽40米 (162.5 m long,
    40 m in moulded beam), 载重能力达2.2万吨 (22,000 t), and its 气膜式移动保温厂房 (inflatable heated shelter);
  * 36Kr (18 Dec 2026): the deck 平坦空旷 (flat and open), no cranes; a W型集成导流槽 (a W-shaped flame duct built into the hull);
  * Wikipedia, 'Jielong-3': flights 4 to 13 (Sept 2024 to Dec 2026) from 'Dong Fang Hang Tian Gang'; Smart Dragon 3 '31 meters tall,
    2.65 meters in diameter'.
OURS: no open-licensed photograph of the ship was found. The shape is read off photographs published with the news (not open-licensed:
looked at only, not cited, nothing of them in the file), scaled by the published 162.5 by 40 m, to about twenty per cent: the
freeboard (6 m over the waterline), the superstructure (38 m of the length, 15 m high, at the bow), its mast and funnels (to 24 m), the
launch station (20 m from the stern, the mount 8 m square and 3 m high), the duct's outlets, the lightning mast (50 m above the deck,
55 m from the stern).

    python3 tools/pad-builder/haiyang_ship.py <out.json>     (tools/pad-builder/build.sh haiyang-ship)
"""
from padkit import V, merge, box, frustum, loft, slab_with_hole, mast, run, main

HULL = "#C4232B"
DECK = "#7A6E62"
WHITE = "#F2F2F2"
BAND = "#B81F27"
GLASS = "#2E3A46"
MOUNT = "#6E7378"
DUCT = "#2B2C30"
LATT = "#A9AEB3"
BOAT = "#F08A1C"
FUNNEL = "#3A3E44"
FB = 6.0          # freeboard: the deck over the waterline (y = 0)
L, B = 162.5, 40.0


def outline(y, inset=0.0):
    """The hull's plan at height y, the stern at x = 0, the bow at x = L: straight sides, a bow rounded in four facets."""
    h = B / 2 - inset
    return [(inset, y, -h), (L - 22.0, y, -h), (L - 8.0, y, -h * 0.7), (L - inset, y, -h * 0.25),
            (L - inset, y, h * 0.25), (L - 8.0, y, h * 0.7), (L - 22.0, y, h), (inset, y, h)]


def parts(st):
    # the hull: a loft from a slightly narrower waterline to the deck; the deck a slab inside the bulwark
    st.add("hull", "body", HULL, merge([loft(outline(0.0, 1.0), outline(FB - 0.3, 0.0), caps=False),
                                        merge([box((L / 2 - 11.0, FB + 0.6, s * (B / 2 - 0.25)), (L - 22.0, 1.2, 0.5)) for s in (-1, 1)]
                                              + [box((0.25, FB + 0.6, 0.0), (0.5, 1.2, B - 1.0))])]))
    st.add("deck", "body", DECK, loft(outline(FB - 0.3, 0.0), outline(FB, 0.0), caps=True))
    # the superstructure at the bow
    x0, x1 = L - 60.0, L - 22.0
    st.add("superstructure", "body", WHITE, merge([box(((x0 + x1) / 2, FB + 7.5, 0.0), (x1 - x0, 15.0, B - 4.0), faces="xXYzZ"),
                                                   box(((x0 + x1) / 2 + 4.0, FB + 15.0 + 2.0, 0.0), (16.0, 4.0, 14.0), faces="xXYzZ")]))
    st.add("band", "body", BAND, box(((x0 + x1) / 2, FB + 12.0, 0.0), (x1 - x0 + 0.2, 1.4, B - 3.8)))
    st.add("windows", "body", GLASS, box(((x0 + x1) / 2 + 4.0, FB + 17.6, 0.0), (16.2, 1.2, 14.2)))
    st.add("funnels", "body", FUNNEL, merge([box((x0 + 6.0, FB + 15.0 + 2.5, s * 6.0), (3.0, 5.0, 2.4), faces="xXYzZ") for s in (-1, 1)]
                                            + [frustum(V((x0 + x1) / 2 + 4.0, FB + 19.0, 0.0), V((x0 + x1) / 2 + 4.0, FB + 24.0, 0.0), 0.3, 0.2, 6, caps=False)]))
    st.add("lifeboats", "body", BOAT, merge([box((x0 + 2.0, FB + 9.0, s * (B / 2 - 2.6)), (7.0, 2.4, 2.4)) for s in (-1, 1)]))
    # the launch station near the stern: the mount and the duct's two outlets in the hull's sides
    sx = 20.0
    st.add("mount", "body", MOUNT, slab_with_hole(sx - 4.0, sx + 4.0, -4.0, 4.0, FB, FB + 3.0, sx - 1.5, sx + 1.5, -1.5, 1.5))
    st.add("duct", "body", DUCT, merge([box((sx, FB - 2.2, s * (B / 2 + 0.05)), (8.0, 3.2, 0.3)) for s in (-1, 1)]
                                       + [box((sx, FB + 0.05, 0.0), (2.9, 0.1, 2.9))]))
    st.add("lightning-mast", "body", LATT, _raised(55.0, B / 2 - 4.0))


def _raised(x, z):
    import numpy as np
    P, F = mast(x, z, 3.0, 0.6, 50.0, 10, 0.22, 0.1, 2)
    P = P + np.array([0.0, FB, 0.0])
    return P, F


build = run("haiyang-ship", parts)

if __name__ == "__main__":
    main(build, "tools/pad-builder/haiyang_ship.py")
