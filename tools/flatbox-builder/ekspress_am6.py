"""Ekspress-AM6 (ISS Reshetnev, Ekspress-2000 bus, MDA payload), at 53 E from October 2014: EUTELSAT 53A / EXPRESS-AM6 (40277).

Built by ekspress_2000.py (see its head for what is published, read off pictures and ours) with am6=True: the same bus, reflectors and
wings as Ekspress-AM5, plus the second steerable Ku-band dish on the Earth deck ("two steerable antennas (one more than on
Ekspress-AM5)", RussianSpaceWeb, russianspaceweb.com/ekspress-am6.html) and panels 3.5 m long for its published 88 m2 of arrays.
"""
import flib
import ekspress_2000

FILE_ID = "ekspress-am6"


def build():
    return ekspress_2000.build(am6=True)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
