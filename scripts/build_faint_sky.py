#!/usr/bin/env python3
"""The fainter stars of the sky sphere (the stars-next package): site/data/faintsky-a.bin and faintsky-b.bin from site/data/stars3d.bin.

WHY. The sky sphere (scene/starfield.js) draws the 5 044 stars of data/stars.bin, to magnitude 6.0, over the Milky Way panorama.
Its 2k panorama used to carry thousands of painted stars, which sat beside the catalogue's; since 2026-12-11 it is NASA SVS's
starless background, and the faint richness comes back from the catalogue: HYG's stars between magnitude 6.0 and 7.5 (the same
HYG v4.4 the 3D stars are, read from data/stars3d.bin, so no second copy of the catalogue), as faint points on the same sphere.

FILES. Sorted by magnitude. `a`: 6.0 < V <= 7.0 (every device); `b`: 7.0 < V <= 7.5 (tier 1 and up). Header: b"SRFS", uint32
version, uint32 count, uint32 0. Each star 6 bytes: uint16 ra (degrees x 65536 / 360), int16 dec (degrees x 32767 / 90),
uint8 (V - 6.0) x 100, int8 B-V x 50 (-128: none). Directions to 0.006 degrees, magnitudes to 0.01.

Run:  python3 scripts/build_faint_sky.py           # write them
      python3 scripts/build_faint_sky.py --check   # exit 1 if they differ from what this would write
"""
from __future__ import annotations

import math
import struct
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "site/data/stars3d.bin"
OUT = {"a": ROOT / "site/data/faintsky-a.bin", "b": ROOT / "site/data/faintsky-b.bin"}
OB = math.radians(23.4392911)
BRIGHT_LIMIT = 6.0   # data/stars.bin draws to here
SPLIT = 7.0
FAINT_LIMIT = 7.5


def build() -> dict:
    buf = SRC.read_bytes()
    magic, version, count, _unplaced = struct.unpack_from("<4sIII", buf, 0)
    assert magic == b"SR3D", magic
    rows = []
    for i in range(count):
        x, y, z, _absmag, app, ci, _name = struct.unpack_from("<5fhH", buf, 16 + i * 24)
        if not (BRIGHT_LIMIT < app <= FAINT_LIMIT):
            continue
        # ecliptic -> equatorial: about +X by minus the obliquity
        ye = y * math.cos(OB) - z * math.sin(OB)
        ze = y * math.sin(OB) + z * math.cos(OB)
        r = math.sqrt(x * x + ye * ye + ze * ze)
        if r <= 0:
            continue
        ra = math.degrees(math.atan2(ye, x)) % 360.0
        dec = math.degrees(math.asin(max(-1.0, min(1.0, ze / r))))
        rows.append((app, ra, dec, None if ci == -32768 else ci / 1000.0))
    rows.sort(key=lambda t: (t[0], t[1], t[2]))
    out = {}
    for key, lo, hi in (("a", BRIGHT_LIMIT, SPLIT), ("b", SPLIT, FAINT_LIMIT)):
        part = [t for t in rows if lo < t[0] <= hi]
        body = bytearray(struct.pack("<4sIII", b"SRFS", 1, len(part), 0))
        for app, ra, dec, bv in part:
            body += struct.pack("<HhBb", int(round(ra * 65536 / 360)) % 65536, int(round(dec * 32767 / 90)),
                                int(round((app - BRIGHT_LIMIT) * 100)), -128 if bv is None else max(-127, min(127, int(round(bv * 50)))))
        out[key] = bytes(body)
    return out


def main() -> int:
    out = build()
    if "--check" in sys.argv:
        bad = [k for k, b in out.items() if not OUT[k].exists() or OUT[k].read_bytes() != b]
        if bad:
            print(f"faint sky: stale {', '.join(str(OUT[k].relative_to(ROOT)) for k in bad)}: run python3 scripts/build_faint_sky.py")
            return 1
        print("faint sky ok: " + ", ".join(f"{OUT[k].name} {len(b)} B ({(len(b) - 16) // 6} stars)" for k, b in out.items()))
        return 0
    for k, b in out.items():
        OUT[k].write_bytes(b)
        print(f"wrote {OUT[k].relative_to(ROOT)}: {len(b)} B ({(len(b) - 16) // 6} stars)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
