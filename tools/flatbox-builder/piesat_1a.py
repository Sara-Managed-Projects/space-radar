"""PIESAT master (1A): see piesat.py. Three panels a wing, the longer box. Routes: PIESAT-1 A, PIESAT-2 A, 09 and 13."""
import flib
from piesat import craft

FILE_ID = "piesat-1a"


def build():
    return craft("piesat-1a", 3, 1.2)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
