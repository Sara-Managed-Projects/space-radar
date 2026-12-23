"""PIESAT's interferometric radar formation (one master and three companions a group), shared by piesat_1a.py and piesat_1b.py:
forge #174, REDRAWN 22 Dec 2026.

Metres, the app's axes for a satellite: the radar antenna on the Earth face (+Z), two wings along X, cells on +Y.

NO PICTURE: no open picture of these craft was found, and none on reachable operator or maker pages. This is OUR OWN ILLUSTRATIVE
FORM of a small X-band radar satellite of GCAT's envelope (YINHE's Piesat bus; 1.0 m long, 1.0 m across, 4.0 m span, a box and two
panels; 320 kg for the master, 270 kg for a companion): tools/flatbox-builder/cn_smallsat.py sar_smallsat. The card names it as a kind.
"""
import cn_smallsat


def build(m, master, seed=1):
    # GCAT: 1.0 x 1.0 m, 4.0 m span: a 0.9 x 0.9 x 1.0 m box, two wings of two 0.57 x 0.8 m panels
    cn_smallsat.sar_smallsat(m, 0.9, 0.9, 1.0, ant=(0.88, 0.88), wings=2, plen=0.57, pw=0.8, seed=seed, transmit=master)
    return m
