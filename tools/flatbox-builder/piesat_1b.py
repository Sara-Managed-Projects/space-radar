"""PIESAT auxiliary (1B): see piesat.py. Two panels a wing. Routes: PIESAT-1 B to D, PIESAT-2 B to D, 10 to 12, 14 to 16."""
import flib
from piesat import craft

FILE_ID = "piesat-1b"


def build():
    return craft("piesat-1b", 2, 1.1)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
