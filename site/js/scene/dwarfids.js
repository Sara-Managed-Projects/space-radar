// The ids of the far dwarf planets that have their own measured look in scene/dwarfs.js (DWARF_LOOKS).
// realmodels.js only needs to know whether an id has one, so it reads this small list and dwarfs.js stays
// out of the boot graph (tests/test_outer_worlds.mjs). tests/test_outer_worlds.mjs keeps the two in step.
export const DWARF_IDS = new Set(["dwarf-eris","dwarf-haumea","dwarf-makemake","dwarf-sedna","dwarf-gonggong","dwarf-quaoar","dwarf-orcus"]);
