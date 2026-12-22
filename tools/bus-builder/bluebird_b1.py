"""SPACEMOBILE-001 to -005 (S61045-S61049, 2024-163), AST SpaceMobile's five Block 1 BlueBirds, built in models/layers-17 (2026-12-22): see bluebird.py
for what is published (the 693 sq ft array, 64 m^2), what was looked at and what is OURS. Block 1's own outline was not found in a picture: the
array is drawn as a plain square of 8 x 8 microns of 1.0 m (64 m^2, OURS), the ControlSat 1.1 x 1.1 x 0.45 m (OURS, from the stowed photograph)."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bluebird import build_bluebird  # noqa: E402

FILE_ID = "bluebird-block1"


def build(wings=True):
    cells = [(i, j) for i in range(8) for j in range(8)]
    return build_bluebird(FILE_ID, cells, 1.0, (1.1, 1.1, 0.45))
