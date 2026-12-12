# Put a Spacecraft in Your Room: Space Radar's Models in AR

> Every 3D model Space Radar built now has a View in your room button. On an Android phone it stands Lunokhod 1, Curiosity's heat shield or a whole space station on your floor, at real size or shrunk to fit. Here is how it works, what size you are really seeing, and why iPhones have to wait.

By Space Radar. Published 2026-12-02. Category: Missions & Spacecraft. Tags: augmented reality, 3D models, spacecraft, WebXR, Hubble, Lunokhod 1. 7 min read.
Canonical: http://127.0.0.1:8177/view-spacecraft-in-your-room-ar/

Every 3D model Space Radar has built now has a **View in your room** button. Open a model's viewer in Chrome on an Android phone with Google Play Services for AR, press the button, point the phone at the floor and tap: the spacecraft stands in your room through the camera, at its real size or shrunk to fit. Nothing is installed and nothing is sent anywhere. On iPhone and iPad it does not work yet, and the viewer says so.

There are 203 models in the catalogue, from a 1U CubeSat to the Tiangong space station, all made by the project itself from published dimensions and photographs. Until now you could turn them on a screen. The point of AR is different: it is the only way most of us will ever stand next to one and feel how big it is.

## How to do it

1. On an Android phone, open a model's viewer in Chrome: for example [Hubble](https://www.spaceradar.ai/model/?id=hubble), [Lunokhod 1](https://www.spaceradar.ai/model/?id=lunokhod-1) or [Curiosity's entry capsule](https://www.spaceradar.ai/model/?id=msl-entry). Every model's page on [models.spaceradar.ai](https://models.spaceradar.ai/) links its viewer.
2. Press **View in your room**.
3. Point the phone at the floor. A blue ring follows the floor the phone can see.
4. Tap to set the model down there, its base on the floor. Tap somewhere else to move it.
5. For a craft wider than 2 m, choose **Real size** or **Room size**. Press **Done** to leave.

The phone needs Google Play Services for AR, Google's own name for ARCore. On a computer, or a phone without it, the button opens a short note that says where it works.

![Space Radar's 3D model of the Soviet rover Lunokhod 1 in the viewer: a tub on eight wire wheels with its round lid tipped open, a helical antenna on a mast, and a note at the bottom right reading Real size: 2.8 m at its widest](/media/view-spacecraft-in-your-room-ar/lunokhod-1-real-size.jpg)
*Lunokhod 1, lid open, as it is drawn at its landing site on the map. With the lid up the file is 2.8 m at its widest; the rover's body is about 1.7 m long.*

## What real size means here

The glTF format our files use measures everything in metres, and our builders build in metres. So real size is simply the file as it is, drawn at a scale of one. A model is only called real size when the catalogue has a published overall size to back it, and a test checks every file against that number, so a file cannot be ten times off. That is true of 150 of the 203 models; for the others the line says "Size as we built it".

The line reads the file's widest side, and that is not always the number an agency prints. Three examples make the difference clear:

- **Curiosity's entry capsule**: NASA's landing press kit gives the heat shield as 4.5 metres across, and the viewer says "Real size: 4.5 m at its widest". In a living room it will not fit. In a car park, it is the size of the thing that hit the top of the Martian atmosphere in 2012.
- **Lunokhod 1**: the Soviet rover was about 1.7 m long and 1.35 m high. Our model has its lid open, as it stood on the Moon, which makes it 2.8 m at its widest. At real size it is a large table on eight wheels.
- **Hubble**: ESA's fact sheet gives a length of 13.2 m, but our file measures 17 m along its widest side, and the line reads the file. The two should agree more closely than that, and we are looking into why; until we have, treat Hubble's real size as approximate.

![Space Radar's 3D model of Curiosity's entry capsule: a wide dark heat shield on top of a pale cone-shaped back shell, with a note at the bottom right reading Real size: 4.5 m at its widest](/media/view-spacecraft-in-your-room-ar/curiosity-entry-capsule-real-size.jpg)
*Curiosity's entry capsule. The 4.5 m in the note matches NASA's published diameter of the heat shield.*

Anything wider than 2 m gets a **Room size** switch. It shrinks the widest side to 1.5 m and says how many times smaller that is, so a space station fits on a rug and you still know what you are looking at. It never makes a small thing bigger: a CubeSat stays 11 cm wide.

![On a phone screen, Space Radar's model of the Tiangong space station, a T of white modules with long solar wings, above a panel titled In your room that explains AR needs Chrome on an Android phone with Google Play Services for AR, and reads Real size: 56 m at its widest](/media/view-spacecraft-in-your-room-ar/tiangong-phone-note.jpg)
*Tiangong on a phone without AR: the button opens a note instead. At 56 m wide the station needs Room size to fit indoors.*

**Fly there in the 3D map:** [Watch Curiosity's capsule fall to Mars](https://www.spaceradar.ai/#moment=curiosity-edl&t=-30). The same heat shield, in the seven minutes of its landing in 2012.

## Why only Android, for now

There are three ways into AR from a web page, and we took one.

The one we use is WebXR, the web standard for AR and VR. Chrome on Android runs it with Google Play Services for AR. The viewer draws the model with the same three.js code it already uses on the screen, so pressing the button fetches one small script of our own, about 2.4 kB, and nothing from anyone else. The page never sees the camera: the browser lays the camera picture under the drawing and tells the page only where the floor is. Nothing is stored, not even where you put the model.

The second is Google's Scene Viewer, an app opened from a link. We do not offer it, because it would refuse our files. Google's own page lists only two glTF extensions it reads, `KHR_materials_unlit` and `KHR_texture_transform`. Every one of our files uses `KHR_mesh_quantization`, and nearly all use `EXT_meshopt_compression`, which is how a detailed spacecraft fits in a few hundred kilobytes. A link that opens an app which then fails is worse than no link.

The third is Apple's AR Quick Look, the only way into AR from Safari on iPhone and iPad. It reads USDZ files, a different format, and Space Radar does not make them yet. So on an iPhone there is no button that would fail, only a plain note. Making USDZ copies of the catalogue is planned; when it ships, this page will say so.

> **It is new: tell us how it goes.** View in your room has been checked in code and in a desktop browser, but not yet on enough real phones. If it will not start, puts the model in the wrong place or shows the wrong size on your phone, the place to tell us is [our GitHub](https://github.com/Sara-Managed-Projects/space-radar). Please say which phone and which model.

## In your own page

The viewer can be embedded in any web page, a school's or a museum's, in a frame (an iframe). To let AR run inside the frame, add `allow="xr-spatial-tracking"` to it, as the [embedding guide](https://github.com/Sara-Managed-Projects/space-radar/blob/main/docs/EMBEDDING.md) shows. Without that permission, an Android phone gets a link that opens the viewer on its own page, where it is allowed to use the camera. The words follow the page's language, in any of the map's eleven.

The models themselves are free to download and use under the MIT licence; [the article on the models site](https://blog.spaceradar.ai/free-3d-spacecraft-models-download/) explains how they were built, and [sixty more craft](https://blog.spaceradar.ai/sixty-more-craft-with-shapes-of-their-own/) covers the weather satellites, rocket stages and probes added in release 1.4.

> **How this article was checked.** The steps, the sizes and the limits are from the viewer's code and tests in Space Radar's public repository, and the size lines from the live viewer on 25 November 2026. Published sizes are from ESA, NASA and the sources listed below; Scene Viewer's supported extensions from Google's page, read the same day.

**Fly there in the 3D map:** [Find Hubble on the live map](https://www.spaceradar.ai/#at=sat-20580). The real telescope, where it is in orbit right now. Free, in your browser, no account.

## Questions people ask

### How do I see a Space Radar model in augmented reality?

Open a model's viewer, for example www.spaceradar.ai/model/?id=hubble, in Chrome on an Android phone that has Google Play Services for AR. Press View in your room, point the phone at the floor, and tap to set the model down. Tap again to move it, and press Done to leave.

### Does it work on iPhone or iPad?

Not yet. On iPhone and iPad the only way into AR from a web page is Apple's AR Quick Look, which reads USDZ files, and Space Radar does not make those yet. The viewer says so instead of showing a button that would fail.

### Is the model really life-size?

Real size draws the file as it is, and our files are built in metres, so a 4.5 m heat shield is drawn 4.5 m across. The size line reads the file's widest side, which can include an open lid, an aperture door or antennas, so it can be larger than the length an agency publishes. Anything wider than 2 m can also be shrunk to 1.5 m with Room size.

### Do I need to install an app?

No. It runs in the browser with the WebXR standard. The viewer fetches one small script of its own when you press the button and nothing from anyone else.

### Does the page see my camera?

No. The browser draws the camera picture underneath and gives the page only the position of the floor. Nothing is recorded, stored or sent.

## Sources

1. [Scene Viewer: file requirements for models](https://developers.google.com/ar/develop/scene-viewer)
2. [glTF 2.0 specification, section 3.4: coordinate system and units](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
3. [WebXR Device API](https://www.w3.org/TR/webxr/)
4. [Hubble fact sheet](https://esahubble.org/about/general/fact_sheet/)
5. [Mars Science Laboratory landing press kit (July 2012)](https://commons.wikimedia.org/wiki/File:MSL_Press_Kit.pdf)
6. [Lunokhod 1](https://en.wikipedia.org/wiki/Lunokhod_1)
7. [Embedding the map and the model viewer](https://github.com/Sara-Managed-Projects/space-radar/blob/main/docs/EMBEDDING.md)
8. [The model catalogue and its sizes (models.json)](https://www.spaceradar.ai/model/models.json)
