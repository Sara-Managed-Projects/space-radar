# Free 3D Models of Real Spacecraft: 203 Satellites, Probes and Rovers to Download

> models.spaceradar.ai is a free catalog of the 3D models the Space Radar team built itself, from published dimensions and photographs. Search them, filter by class, see each one from four sides, read where its numbers came from, and download the glTF.

By Space Radar. Published 2026-11-17. Category: Missions & Spacecraft. Tags: 3D models, spacecraft, satellites, glTF, open source, free download. 6 min read.
Canonical: http://127.0.0.1:8177/free-3d-spacecraft-models-download/

Yes, you can download free 3D models of real spacecraft. [models.spaceradar.ai](https://models.spaceradar.ai/) has 203 of them, satellites, space stations, space telescopes, deep-space probes, landers and rovers, and rocket stages, each a glTF file under the MIT licence. The Space Radar team built every one itself, from published dimensions and photographs. You may use them, change them and share them, commercially too, as long as you keep the credit line.

Space Radar is a free, open-source 3D map of everything in orbit. Where no agency publishes a 3D model of a craft under a free licence, we build one, so the map can draw the real shape instead of a dot. Over a few releases those models added up, and now they have a home of their own. The agencies’ own models that the map also uses, such as NASA 3D Resources, are not in the catalog: they are their makers’, and the best place to get them is from those makers.

## What is in the catalog

| Class | Models |
|---|---|
| Satellites | 130 |
| Stations and crewed craft | 18 |
| Space telescopes | 15 |
| Deep-space probes | 10 |
| Landers and rovers | 18 |
| Rockets and stages | 12 |

Together they come to 2,179,441 triangles. The smallest is a 1U CubeSat of 900 triangles; the most detailed is Hubble as it was released from the Space Shuttle in 1990, at 44,097. In between are weather satellites and navigation satellites, Lunokhod and Zhurong, Tiangong and Sputnik 1, Mars Express and Hayabusa2, and a dozen rocket stages.

## Find a model

The home page has a search box (try “Hubble”, “GPS”, “lander” or “Sentinel”) and filters beside it: by class, by mission (human spaceflight, navigation, weather and climate, Earth observation, communications, astronomy, planetary science and more), by look (physically based or flat colours), by size and by date added. The filters work in place and keep their state in the address, so a filtered list can be shared as a link. Every class and mission also has a page of its own, such as [3D models of landers and rovers](https://models.spaceradar.ai/class/site/).

## What each model page has

- **One honest line** under the name, such as “Shape built from published dimensions and pictures; details simplified.”
- **Four rendered views:** three-quarter, from the side, from behind and from above.
- **A 3D viewer:** turn the model with a finger or mouse, zoom in, or let it spin. It loads only when you ask (about 700 kB the first time), and the page gives the code to embed the same viewer in your own site.
- **The facts:** class, mission, triangle count, file size, look, size at full scale and the day it was added.
- **The dimensions with their sources**, and the references the shape was compared with.
- **How it was made**, in plain words.
- **Download .glb**, from the project’s GitHub repository, with Space Radar’s own forge as a mirror, and the credit line to copy.
- **See it live on the map**, when the map draws a real object with the model. 122 of the 203 are drawn that way today; the rest are in the map’s library.

![Space Radar’s 3D model of the Hubble Space Telescope on a black background: a silver foil-wrapped tube with its aperture door open and two blue solar panels](/media/free-3d-spacecraft-models-download/hubble-model.jpg)
*Hubble Space Telescope: 43,257 triangles, 408 kB, drawn for the real telescope on the live map.*

![Space Radar’s 3D model of Lunokhod 1: a tub-shaped rover on eight wire wheels with its round lid raised and a short antenna mast](/media/free-3d-spacecraft-models-download/lunokhod-1-model.jpg)
*Lunokhod 1, the first rover on the Moon: 19,716 triangles.*

![Space Radar’s 3D model of the Zhurong Mars rover: a gold box body on six wheels with four solar wings spread and a camera mast](/media/free-3d-spacecraft-models-download/zhurong-model.jpg)
*Zhurong, China’s Mars rover: 7,937 triangles.*

![Space Radar’s 3D model of the Tiangong space station: white cylindrical modules joined together with long solar wings reaching out to each side](/media/free-3d-spacecraft-models-download/tiangong-model.jpg)
*Tiangong: 26,734 triangles, drawn for the real station on the live map.*

## How the models were made

199 of the 203 say “Built from dimensions”: drawn in code from published numbers and photographs, with no image-to-3D generator and no one else’s mesh. The other four say “Generated, then repaired”: the body began as a mesh that [TRELLIS](https://github.com/microsoft/TRELLIS), an MIT-licensed model from Microsoft Research, made from one or two public-domain NASA pictures, and it was then measured, repaired and completed in code. None of the reference pictures is inside any file.

They are not perfect replicas, and the pages do not pretend they are. The one line under each name says what was simplified or guessed. Seven satellite buses, for example, are drawn from their makers’ renders and published sizes and say “details estimated”; three craft drawn from an artist’s render say “proportions approximate”.

> **Using a model.** The files are glTF 2.0 binaries (.glb) compressed with meshopt, so they are small: Sputnik 1 is 25 kB, Hubble 408 kB. Your tool needs meshopt support to open them (three.js has it). Keep the credit line from the page, such as “Hubble Space Telescope 3D model by Space Radar (spaceradar.ai), MIT License”.

## Readable by people and by machines

Every page is plain HTML that needs no script, and every model is also Markdown at its address with .md added. [llms.txt](https://models.spaceradar.ai/llms.txt) lists all the models, llms-full.txt holds the full text, and there are RSS, Atom and JSON feeds. Search and AI crawlers are welcome. The site sets no cookie and runs no tracker.

The catalog is rebuilt from the map’s own registry every time the map is deployed, so a new model appears on models.spaceradar.ai with no page written by hand. If you want to hear when that happens, the “models” email list sends a note about new models: the form is on every page of the catalog. You confirm by a link first, every email has a one-click unsubscribe, and there are no tracking pixels.

Start with one you know. [Hubble’s page](https://models.spaceradar.ai/hubble/) has its four views, its dimensions from NASA and ESA, and a link to where it is right now. Or open it straight in the [3D viewer](https://www.spaceradar.ai/model/?id=hubble) and turn it round.

**Fly there in the 3D map:** [See Hubble’s model where Hubble is now](https://www.spaceradar.ai/#at=sat-20580). Free, in your browser, no account.

## Questions people ask

### Where can I download free 3D models of satellites and spacecraft?

models.spaceradar.ai lists 203 free 3D models of real spacecraft: 130 satellites, 18 stations and crewed craft, 15 space telescopes, 10 deep-space probes, 18 landers and rovers and 12 rockets and stages. Each page has a Download button for the glTF file, with no account and no sign-up.

### Can I use the Space Radar 3D models commercially?

Yes. They are under the MIT licence of the Space Radar repository, so you can use, change and share them, commercially too. Keep the credit line each model page gives, for example “Hubble Space Telescope 3D model by Space Radar (spaceradar.ai), MIT License”.

### What file format are the models?

glTF 2.0 binary files (.glb), compressed with meshopt. They are small: Sputnik 1 is 25 kB and Hubble 408 kB. A tool needs meshopt support to open them; three.js has it.

### Are these NASA’s 3D models?

No. The catalog lists only models the Space Radar team made itself, built in code where no agency publishes a model of the craft under a free licence. The agencies’ own models, such as NASA 3D Resources, belong to their makers and are best downloaded from them.

### How accurate are the models?

Each one is built from published dimensions and compared with photographs, and its page says how close it is in one line, such as “details simplified” or, for a model drawn from a maker’s renders, “details estimated”. The page lists every dimension with its source and the references the shape was checked against.

## Sources

1. [Space Radar Models](https://models.spaceradar.ai/)
2. [About Space Radar Models](https://models.spaceradar.ai/about/)
3. [The model list for machines (llms.txt)](https://models.spaceradar.ai/llms.txt)
4. [Space Radar on GitHub (MIT licence)](https://github.com/Sara-Managed-Projects/space-radar)
5. [glTF 2.0 specification](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
6. [TRELLIS](https://github.com/microsoft/TRELLIS)
