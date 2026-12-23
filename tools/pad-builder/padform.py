"""pad-builder: two honest pad FORMS for Launch Library's 'Unknown Pad' rows, where the pad a launch will use is not named, so no
picture of it can be matched (batch layers-21, 2026-12-23). Each is the kind of pad the listed rocket flies from, at that rocket's
scale, and says so: an illustrative form, not a drawing of any one pad.

  cape-pad-form     'a Falcon 9 pad at Cape Canaveral': the launches Launch Library lists at Cape Canaveral's 'Unknown Pad' are
                    Falcon 9 flights, which leave from SLC-40 or LC-39A. A clean pad of that kind: a hardstand with a flame trench,
                    a launch mount, a transporter-erector lowered along it, four lightning towers and their wires. Its scale is
                    the published Falcon 9 (70 m long, 3.7 m across; Launch Library), the towers about SLC-40's; every size is OURS.
  wallops-pad-form  'a small-rocket pad at Wallops': the launch listed at Wallops Flight Facility's 'Unknown Pad' is Astra's Rocket 4
                    maiden flight, and the pad is not named. A small pad: a concrete pad, a low mount, a light erector lowered, two
                    lightning poles. Its scale is a small launcher's (about 20 m long, 2 m across); every size is OURS.

No rocket on either. No lettering.

    python3 tools/pad-builder/padform.py <cape-pad-form|wallops-pad-form> <out.json>     (tools/pad-builder/build.sh)
"""
import os
import sys

from padkit import V, merge, box, slab_with_hole, mast, beam, catenary, pole, run

CONCRETE = "#C4C0B7"
TRENCH = "#34363B"
MOUNT = "#5A5F66"
ERECTOR = "#8C9096"
LATT = "#A7ACB3"
WIRE = "#55595F"
RAIL = "#6B6F76"


def cape(st):
    st.add("hardstand", "body", CONCRETE, slab_with_hole(-50.0, 50.0, -55.0, 80.0, 0.0, 0.5, -5.0, 5.0, -55.0, 5.0))
    st.add("trench", "body", TRENCH, box((0.0, 0.05, -25.0), (9.98, 0.1, 59.98)))
    st.add("mount", "body", MOUNT, slab_with_hole(-6.0, 6.0, -6.0, 6.0, 4.0, 6.0, -2.5, 2.5, -2.5, 2.5))
    st.add("mount-legs", "body", MOUNT, merge([box((sx * 5.0, 2.25, sz * 5.0), (1.6, 3.5, 1.6), faces="xXYzZ") for sx in (-1, 1) for sz in (-1, 1)]))
    st.add("erector", "body", ERECTOR, merge([beam((0.0, 5.0, 8.0), (0.0, 5.0, 76.0), 6.0, 4.0, 14, 0.3, 0.14),
                                              box((0.0, 2.75, 20.0), (8.0, 4.5, 3.0), faces="xXYzZ"), box((0.0, 2.75, 60.0), (8.0, 4.5, 3.0), faces="xXYzZ")]))
    st.add("rails", "body", RAIL, merge([box((x, 0.65, 40.0), (0.4, 0.3, 70.0)) for x in (-3.5, 3.5)]))
    tops, ms = [], []
    for x, z in ((-45.0, -45.0), (45.0, -45.0), (45.0, 40.0), (-45.0, 40.0)):
        ms.append(mast(x, z, 5.0, 1.5, 90.0, 16, 0.28, 0.12, 2))
        tops.append((x, 89.5, z))
    st.add("lightning-towers", "body", LATT, merge(ms))
    st.add("wires", "body", WIRE, catenary(tops))


def wallops(st):
    st.add("pad", "body", CONCRETE, slab_with_hole(-20.0, 20.0, -25.0, 20.0, 0.0, 0.4, -2.5, 2.5, -25.0, 2.5))
    st.add("trench", "body", TRENCH, box((0.0, 0.05, -11.25), (4.98, 0.1, 27.48)))
    st.add("mount", "body", MOUNT, slab_with_hole(-3.0, 3.0, -3.0, 3.0, 2.0, 3.0, -1.2, 1.2, -1.2, 1.2))
    st.add("mount-legs", "body", MOUNT, merge([box((sx * 2.4, 1.2, sz * 2.4), (0.9, 1.6, 0.9), faces="xXYzZ") for sx in (-1, 1) for sz in (-1, 1)]))
    st.add("erector", "body", ERECTOR, merge([beam((0.0, 2.4, 4.0), (0.0, 2.4, 26.0), 2.4, 1.8, 7, 0.16, 0.08),
                                              box((0.0, 1.4, 10.0), (3.0, 2.0, 1.6), faces="xXYzZ"), box((0.0, 1.4, 22.0), (3.0, 2.0, 1.6), faces="xXYzZ")]))
    st.add("poles", "body", LATT, merge([pole(-16.0, -18.0, 30.0, 0.35), pole(16.0, 16.0, 30.0, 0.35)]))


FORMS = {"cape-pad-form": cape, "wallops-pad-form": wallops}


def build_for(name):
    return run(name, FORMS[name])()


if __name__ == "__main__":
    if len(sys.argv) != 3 or sys.argv[1] not in FORMS:
        print("usage: python3 tools/pad-builder/padform.py <cape-pad-form|wallops-pad-form> <out.json>")
        sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 2)
    os.makedirs(os.path.dirname(sys.argv[2]) or ".", exist_ok=True)
    build_for(sys.argv[1]).export(sys.argv[2], limit=14)
