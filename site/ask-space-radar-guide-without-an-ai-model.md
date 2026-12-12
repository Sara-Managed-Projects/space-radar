# Ask Space Radar: a Space Guide That Runs in Your Browser, with No AI Model

> There is a new button on the map and on every Space Radar site. Ask it about a planet, tonight's sky or a simulator, and it answers with facts, a source and a way to go there. Nothing you type leaves the page. Here is how that works, and where it stops.

By Space Radar. Published 2026-12-07. Category: How It's Built. Tags: Space Radar, guide, search, privacy, accessibility. 4 min read.
Canonical: http://127.0.0.1:8177/ask-space-radar-guide-without-an-ai-model/

Ask Space Radar is a guide that answers in your browser. Press the round question mark in the map's corner, type *saturn* or *what is up tonight*, and it shows what we publish on it: the facts, where they come from, and a button that flies you there. There is no language model in it, and nothing you type leaves the page.

On a phone there is no floating button to get in the way. It is a row in the map's menu, and it opens as a sheet. On the other sites it sits in the footer.

## What it can answer

- **A thing.** A planet, a star, a nebula, a spacecraft: its description, its facts, its source, and Take me there.
- **A subject.** *Black holes* brings back the trip, the simulators and the articles, and lets you choose.
- **Tonight.** The bright planets, the Moon and a few showpieces, with the time, how high and which way to look.
- **This.** With something open on the map, ask it to explain what you are looking at.

When one answer is clearly right, you get it. When several are close, you get the list. It does not guess between two things with the same name.

## How it works without a server

Once a day a small job reads every page our sites publish and writes an index: about 1,250 records with titles, descriptions, facts, sources and links. The first time you open the guide, your browser downloads that file, about 150 kilobytes, and searches it there. The words you type are compared with the index on your own device and then forgotten.

Tonight's sky is worked out the same way. The page loads Astronomy Engine, an open-source library, and computes rise, height and direction for your place. If the map does not know your place, it uses the city of your time zone and tells you it is a guess. It never asks for your location and never reads your address.

## Why not a chatbot

A chatbot writes fluent sentences, and some of them are wrong. For a map that says where every number comes from, that is a poor trade for most questions. Most questions have a page that already answers them. Finding that page, showing its figures beside its source, and taking you there is faster, costs nothing to run, and cannot invent a diameter.

It has a price. It does not reason: ask *why* and you get the page about the thing, not an essay. It does not hold a conversation. If you want those, [connect your own assistant](https://mcp.spaceradar.ai/connect/) to the same index, where it can do the talking and we supply the facts.

## The small things

- It works with a keyboard and a screen reader: the panel takes the focus, announces its answers, and gives the focus back when it closes.
- It does not move if your device asks for reduced motion.
- It reads right to left in Arabic and Hebrew.
- If the index does not load, it offers plain links instead of an empty box.
- The Buy Me a Coffee button it replaced on the map is still there, in the panel's foot and the phone's menu.

> **How this article was checked.** The panel was used on the live map and journal on 1 December 2026, at desktop and phone size, and the picture is from the map. The index held 1,246 records when it was counted; the number changes as pages are added.

**Fly there in the 3D map:** [Open the map and ask](https://www.spaceradar.ai/#at=saturn). The question mark is in the bottom corner, or in the menu on a phone.

## Questions people ask

### What is Ask Space Radar?

A guide on the map, the journal, games, models, video and account pages. You ask about something in space and it shows what we publish on it: the facts, their source, a button that takes you there, and related trips, simulators, articles and models.

### Is it an AI chatbot?

No. No language model is involved. It matches your words against an index of our published pages, in your browser, and shows what they say.

### Does it send what I type anywhere?

No. The first time you open it, the page downloads the index. Everything after that happens on your device. Nothing you type is sent, stored or counted.

### Do I need an account?

No, and there is no age limit on it: it is a search of public pages.

### Which languages does it speak?

Its buttons and labels come in the map's 11 languages, and it knows the names of objects in them. The descriptions are in English for now, and it says so; the pages it links to are in your language.

## Sources

1. [Where Space Radar's numbers come from](https://www.spaceradar.ai/sources/index.html)
2. [How accurate is Space Radar](https://www.spaceradar.ai/accuracy/index.html)
3. [Astronomy Engine](https://github.com/cosinekitty/astronomy)
4. [The public index](https://mcp.spaceradar.ai/data/index.json)
