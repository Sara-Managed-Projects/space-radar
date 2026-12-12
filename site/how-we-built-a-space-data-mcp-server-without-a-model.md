# How We Built a Space Data MCP Server with No Database and No Model

> An AI tool server does not need a vector database, a model or a machine that runs all day. Ours is one index file, one set of calculators, and a gate that says no. Here is the design, the mistakes we found while testing it, and what it is expected to cost.

By Space Radar. Published 2026-12-09. Category: How It's Built. Tags: MCP, architecture, open data, testing, AI. 4 min read.
Canonical: http://127.0.0.1:8177/how-we-built-a-space-data-mcp-server-without-a-model/

The Space Radar MCP server is one index file, one set of calculators and a gate. There is no model, no database and no machine that stays on. This is how it is put together, what went wrong while we tested it, and why we kept it this small.

## The index is what we publish

It would have been easy to point the server at our registries, the files the map is built from. We pointed it at the finished sites instead. Once a day a job reads each site's `llms.txt`, opens every page it lists, and keeps the title, the description, the facts, the source line and the link into the map. A draft cannot get in, because a draft is not published. A dead link cannot get in, because the page was opened to make the record.

If a read comes back short, say 300 objects where there should be more than 400, the job publishes nothing and yesterday's index stays.

## One core, four doors

The search, the tools and the calculators are plain JavaScript modules with no dependencies beyond two open-source libraries the map already uses. The same files run behind the MCP address, behind the JSON API, in the one-file version for your own computer, and inside the [guide on our sites](https://blog.spaceradar.ai/ask-space-radar-guide-without-an-ai-model/). A position on the server is the position the map computes, because it is the same SGP4.

The protocol part is small. In July 2026 MCP became stateless: no handshake, no session, each request complete in itself. That suits a read-only server. Ours answers that revision and three older ones, because most clients still speak those.

## The gate

The server shares an account with the part of Space Radar that signs people in, and that account can run ten functions at once. A flood of tool calls must never be able to take those ten. So in front of the function stands a gate that lets through three requests a second, five at once, and turns the rest away before they cost anything. If six hours look like an attack, a breaker turns the gate down until midnight.

We tried it: forty calls in six seconds and then twenty at once, while timing the sign-in service. The gate turned away 36 of 60. Sign-in answered every time.

## What testing found

- **A film from the future.** Our own video site listed a film dated two days ahead. Being listed is not the same as being out, so the index now checks the date as well.
- **A star as wide as its planet.** The page about TRAPPIST-1 gives each planet's width under the planet's name. Read carelessly, the first one became the star's. A fact now keeps the heading it stands under.
- **A word that meant too much.** We first labelled a record *modelled* when its source line said computed. For Saturn, what is computed is where it is; its diameter is simply stated. Now a source for a position does not label the facts.
- **The wrong answer to the right question.** *Why does Saturn float* found a cartoon about floating. A thing named inside a question now counts as its subject.

None of these were found by a model. They were found by reading answers next to the pages they came from.

## Where a model fits, and why it is off

We also built a small written-answer layer: at most one model call, only from records we hand it, with every number checked against them afterwards. In a first trial of twelve questions it invented no number that got through, and it did add two claims in words that the records did not make. A check on numbers is not a check on sentences. So it is off, for everybody, until that is solved and the privacy questions are settled.

## What it is expected to cost

Idle, almost nothing: three alarms, one stored secret, a little storage. We expect under a dollar a month. The gate, the breaker and published prices put the worst month at about five. We will know better when there is a bill to read.

**Fly there in the 3D map:** [Visit TRAPPIST-1](https://www.spaceradar.ai/#go=trappist-1). Seven planets, each with its own width. The index knows that now.

> **How this article was checked.** The load test, the trial and the faults above are from our own test logs of 30 November and 1 December 2026. Prices are from the AWS price list read on 30 November 2026. The cost is an estimate.

**Fly there in the 3D map:** [See the same orbit the server computes](https://www.spaceradar.ai/#at=sat-25544). The space station, live, on the map.

## Questions people ask

### Why does the server run no model?

Because the caller has one. The server's job is facts with sources: search, records and computed values. With no model on our side there is nothing to invent a number and no bill that grows with each question.

### Why no vector database?

The whole published catalogue is about 1,250 pages. Searching that in memory takes about a millisecond, the same code runs in the browser, and the ranking can be read and tested.

### How are numbers kept honest?

Every number is copied from a published page or comes from a calculator with tests, and travels with its source, the age of the data and a label: measured, modelled, illustrative or stated.

### What does it cost to run?

We expect under a dollar a month at today's use, mostly alarms and one stored secret. The gate and a breaker hold the worst month to about five dollars. These are estimates from published prices, not a bill.

### Can I run it myself?

Yes. One file, spaceradar-mcp.mjs, is the whole server over stdio for Node 18 or newer, with nothing to install.

## Sources

1. [Model Context Protocol specification, revision 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28)
2. [Amazon API Gateway pricing](https://aws.amazon.com/api-gateway/pricing/)
3. [satellite.js](https://github.com/shashwatak/satellite-js)
4. [Astronomy Engine](https://github.com/cosinekitty/astronomy)
5. [The tools of the Space Radar MCP server](https://mcp.spaceradar.ai/tools/)
