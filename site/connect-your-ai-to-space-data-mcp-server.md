# Connect Your AI to Real Space Data: the Space Radar MCP Server

> Claude, ChatGPT, Cursor, Gemini or a model on your own computer can now use Space Radar directly: one address, no key, no account. Here is how to connect it, what it can answer, and what it will not do.

By Space Radar. Published 2026-12-05. Category: How It's Built. Tags: MCP, AI, Claude, ChatGPT, open data, API. 4 min read.
Canonical: http://127.0.0.1:8177/connect-your-ai-to-space-data-mcp-server/

The Space Radar MCP server gives an AI assistant real space data to answer from. Paste one address, `https://mcp.spaceradar.ai/mcp`, into any client that speaks the Model Context Protocol and it can search everything Space Radar publishes, work out where a satellite is, and link each answer to the live 3D map. It is free, read-only, and needs no key.

A language model on its own answers questions about space from memory, and memory has no date on it. It cannot know where the space station is or which catalogue a diameter came from. The server does the looking up. Your assistant does the talking.

## Connect it

In **Claude**, open Settings, then Connectors, press Add custom connector, and paste the address. In **ChatGPT**, turn on developer mode under Apps and connectors if your plan has it, then create a connector with the same address and no authentication. Menu names change; look for connectors, apps or MCP servers.

Command-line tools take one line:

```
claude mcp add --transport http space-radar https://mcp.spaceradar.ai/mcp
codex mcp add space-radar --url https://mcp.spaceradar.ai/mcp
gemini mcp add --transport http space-radar https://mcp.spaceradar.ai/mcp
```

Cursor, VS Code and LM Studio read a small file. The [connect page](https://mcp.spaceradar.ai/connect/) has each one, and a form that runs on your own computer for clients that start their servers themselves.

## What to ask

- Where is the space station right now, and how old is that data?
- When is the next eclipse, and where can it be seen?
- Compare Saturn and Jupiter, with the source of each number.
- Find a simulator about tides, and a trip to go with it, for a class of twelve-year-olds.
- What is the space weather today, and what does the forecast say?

Asked to compare the two planets, the server answers with the facts both pages publish, a mean diameter of 116 464 km for Saturn and 139 822 km for Jupiter, and names the source line of each page. Asked for the space station, it propagates the latest saved elements with SGP4, the standard model for this, and says how old the elements are. If they are more than seven days from the instant you asked about, it refuses, because a position would be a guess.

## Sixteen tools, all of them read-only

The list is short on purpose. `sr_search` finds things and gives the ids the others take. `sr_object` and `sr_compare` read records. `sr_trips`, `sr_lab`, `sr_articles`, `sr_models`, `sr_videos` and `sr_games` browse what we make. `sr_events`, `sr_satellite_position` and `sr_space_weather` answer questions about time and sky. `sr_sources` says where a number comes from, `sr_navigate` gives the exact link, and `search` and `fetch` repeat two of them in the shape ChatGPT's connectors look for. Each is described on the [tools page](https://mcp.spaceradar.ai/tools/), which is generated from the server's own list.

Every answer says what kind of number it holds. **Measured** and **modelled** mean what they say. **Illustrative** means nobody has seen it. **Stated** means the source gives the number without saying how it was got, which is the honest label for most catalogue facts.

## Bring any model

The server runs no model. If your program calls functions, ask `https://mcp.spaceradar.ai/api/v1/tools` for the schemas and post the arguments to the same API:

```
curl -X POST https://mcp.spaceradar.ai/api/v1/sr_satellite_position \
  -H 'content-type: application/json' \
  -d '{"name": "ISS"}'
```

Two more tools, tonight's sky and station passes, need to know where you are. They are only in the version that runs on your own computer, so your place does not leave it. The online server does not take a place at all.

**Fly there in the 3D map:** [Check the answer yourself](https://www.spaceradar.ai/#at=sat-25544). The space station on the live map, where the same elements put it. Free, in your browser.

## What it will not do

- It does not know the weather, your horizon or your account.
- It holds the bright satellites and the stations, not every object the map tracks.
- It takes about three requests a second for everybody together. Past that it says to wait.
- It changes nothing, anywhere.
- It has no promise of uptime: it is a free service of a small project.

> **How this article was checked.** The figures and answers above are from the live server, read on 1 December 2026, and the tool list from its own page. The server was tested from outside with our own client in protocol versions 2026-07-28, 2025-11-25, 2025-06-18 and 2025-03-26. We did not test every app named here.

**Fly there in the 3D map:** [Go and look at Saturn](https://www.spaceradar.ai/#at=saturn). Every answer ends on the map. So does this one.

## Questions people ask

### What is the Space Radar MCP server?

A free, read-only service that lets an AI assistant look things up in Space Radar: objects, guided trips, simulators, articles, 3D models and films, with satellite positions and space weather from the map's own data and calculators. Its address is https://mcp.spaceradar.ai/mcp.

### Do I need an account or an API key?

No. Nothing signs you in, and nothing in it can read a Space Radar account. Your assistant runs on your own plan or your own computer.

### Which assistants can use it?

Any client of the Model Context Protocol over Streamable HTTP, and any program that can call functions over plain JSON. We test with our own client in four protocol versions; we have not tested every app.

### What does Space Radar receive from me?

The tool calls your assistant makes: a search term, an id or a date. We answer and keep none of it. The log holds the tool's name, a status and a time, for seven days.

### Can the AI still get things wrong?

Yes. The server gives it records and computed values with their sources, and says plainly when there is no answer, but a model can misread them. Every answer carries a link: open it and look.

## Sources

1. [Model Context Protocol specification, revision 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28)
2. [The tools of the Space Radar MCP server](https://mcp.spaceradar.ai/tools/)
3. [Where Space Radar's numbers come from](https://www.spaceradar.ai/sources/index.html)
4. [CelesTrak usage policy](https://celestrak.org/usage-policy.php)
