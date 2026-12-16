"""Where the held Gaia-derived data lives (the Gaia hold: site/js/data/safe.js GAIA_HOLD, registry esa-gaia `hold:`).

While ESA's answer on commercial use is awaited, the data files of the held layers are not in this repository: they
are kept in the internal repository, and tests/test_release_zip.py (item 7) refuses a held/ folder here. The build
scripts that make them (build_deep_catalogue.py's second file, build_deep_clusters.py, build_globular_members.py,
build_deep_lmc.py, build_deep_smc.py, build_deep_localdust.py) write them to, and their --check reads them from, the
folder that SPACE_RADAR_HELD_GAIA names, or by default ~/.cache/space-radar/held/gaia, outside the repository. A
--check whose held files are absent says so and passes: the layers are off, so there is nothing of them to check here.
"""
from __future__ import annotations

import os
from pathlib import Path

ENV = "SPACE_RADAR_HELD_GAIA"
DEFAULT = Path.home() / ".cache" / "space-radar" / "held" / "gaia"
PREFIX = "held/gaia/"  # how the registry's pins name a held file (registry/asset_sources.yaml, registry/models.yaml)


def held_dir() -> Path:
    """The folder of the held files: $SPACE_RADAR_HELD_GAIA, or ~/.cache/space-radar/held/gaia."""
    v = os.environ.get(ENV, "").strip()
    return Path(v).expanduser() if v else DEFAULT


def held_path(name: str) -> Path:
    """A held file by its name (`clusters.bin`) or by the registry's name for it (`held/gaia/clusters.bin`)."""
    return held_dir() / (name[len(PREFIX):] if name.startswith(PREFIX) else name)


def absent(*paths: Path) -> bool:
    """Whether any of these held files is not here."""
    return any(not Path(p).exists() for p in paths)


def skip(what: str) -> int:
    """Say that a check of held data was skipped because the data is not here, and pass (0)."""
    print(f"{what}: skipped, the held Gaia data is not here ({held_dir()}; it is kept in the internal repository "
          f"while ESA's answer is awaited; set {ENV} to its held/gaia folder to check it)")
    return 0
