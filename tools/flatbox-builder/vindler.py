"""Vindlér 2.0 (Sierra Nevada Corporation; built by Muon Space): forge #174 (families).

PUBLISHED (Muon Space's release on the Transporter-16 launch, read 2026-12-22): three Vindlér 2.0 satellites, built on Muon's Condor-M
platform, for SNC's constellation that finds and locates radio emissions. No size is published.
LOOKED AT ONLY (Muon's photograph of the three in the clean room, wings stowed; and its render of Condor-M; in no file): the same
Condor-M body as FireSat's but with silver-white sides, pairs of red radio antennas standing off its decks, the separation ring,
and wings of four panels with gold frames.
OURS: every size (scaled by eye, the same as firesat.glb's bus); where the antennas sit.
"""
import flib
from flib import *  # noqa: F401,F403
from firesat import B, H, bus

FILE_ID = "vindler"


def build():
    m = Model("vindler")
    bus(m, body_col="#D6D9DE")
    # pairs of red radio antennas: on the Earth deck (+Z) and off the -X face
    ants = []
    for x, y in ((0.15, 0.15), (-0.15, 0.15), (0.15, -0.15), (-0.15, -0.15)):
        ants.append(frustum((x, y, H / 2 - 0.01), (x, y, H / 2 + 0.12), 0.035, 0.03, 8, caps=False))
    for z in (0.12, 0.2):
        ants.append(frustum((-B / 2 - 0.045, -0.05, z), (-B / 2 - 0.16, -0.05, z), 0.03, 0.025, 8))
    m.add("rf-antennas", "body", "#B8322E", merge(ants))
    m.add("rf-tips", "body", "#E8E6DE", merge([disc((x, y, H / 2 + 0.12), (0, 0, 1), 0.03, 8) for x, y in ((0.15, 0.15), (-0.15, 0.15), (0.15, -0.15), (-0.15, -0.15))]))
    m.add("rf-mount", "body", "#5A5F68", box((-B / 2 - 0.02, -0.05, 0.16), (0.06, 0.08, 0.16)))
    m.add("nadir-plate", "body", "#9AA1AB", box((0, 0, H / 2 + 0.005), (0.2, 0.2, 0.03), faces="xXyYZ"))
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
