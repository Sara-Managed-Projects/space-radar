"""SPACEMOBILE-006 and -008 to -013 (S67232, S69589-S69591, S100240-S100242), AST SpaceMobile's Block 2 BlueBirds, built in models/layers-17
(2026-12-22): see bluebird.py for what is published (about 2,400 sq ft, 223 m^2; a micron about 9 sq ft), what was looked at and what is OURS.
The outline is AST's render of BlueBird 6: a square of 17 x 17 microns with a 2 x 3 notch cut from each corner, 265 microns of 0.917 m pitch
(223 m^2 at the published area, 15.6 m across against GCAT's 15.0 m span). The ControlSat 2.3 x 1.8 x 0.7 m is OURS, read off the render."""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bluebird import build_bluebird  # noqa: E402

FILE_ID = "bluebird-block2"
N = 17


def notched(i, j):
    """The corner notches of the render: 2 microns deep along one edge and 3 along the other, turning round the square."""
    a, b = min(i, N - 1 - i), min(j, N - 1 - j)
    left = i < N / 2
    top = j < N / 2
    deep, wide = (2, 3) if left == top else (3, 2)
    return a < deep and b < wide


def build(wings=True):
    cells = [(i, j) for i in range(N) for j in range(N) if not notched(i, j)]
    assert len(cells) == 265, len(cells)
    return build_bluebird(FILE_ID, cells, 0.917, (2.3, 1.8, 0.7))
