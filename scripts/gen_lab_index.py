#!/usr/bin/env python3
"""Generate site/lab/index.html, the list of the Space Radar Lab's simulators, from the simulators themselves.

The repository's rule is "registry -> generated": a person edits one source and a script writes the rest. For the
Lab the source is the simulator's own file. Each site/lab/<slug>/index.html carries the three facts the list shows,
in its head, where the page itself reads them:

    <title>Rocket Equation | Space Radar Lab</title>
    <meta name="description" content="One sentence: the lesson.">
    <meta name="sr-lab-category" content="Rockets and spaceflight">

so adding a simulator is adding ONE file, and this script (CI runs it with --check) lists it.

THE LEVELS (forge #159, 2026-11-07). registry/lab-levels.yaml tags each simulator with an age band and the
NGSS, KS3, GCSE (AQA 8463) and IB codes it shows. This script writes those tags onto the list's cards with a
filter above them (age, curriculum code, words; a plain <form> the page's one small script reads, and every
card stays listed with no script), and stamps each simulator's "See this in the 3D map" link from the row's
`app` hash, and writes its header and footer (the site's, between chrome: markers). These stamps are all of a simulator this script writes; --check refuses a stale one. A folder whose name starts
with an underscore (_template) is the starter and is not listed. The list is sorted by category, then by title.

Run:  python3 scripts/gen_lab_index.py           # write site/lab/index.html and stamp the 3D-map links
      python3 scripts/gen_lab_index.py --check   # exit 1 if the checked-in file is stale
Guide: docs/ADD_A_SIMULATOR.md
"""

from __future__ import annotations

import html
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from seo_chrome import footer, header, lab_footer, styles  # noqa: E402
from seo_subscribe import script as subscribe_script  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
LAB = ROOT / "site" / "lab"
HOST = "https://www.spaceradar.ai"
SUFFIX = " | Space Radar Lab"
GUIDE = "https://github.com/Sara-Managed-Projects/space-radar/blob/main/docs/ADD_A_SIMULATOR.md"
PROPOSE = "https://github.com/Sara-Managed-Projects/space-radar/issues/new?template=simulator.yml"
CATEGORIES = ["Orbits and gravity", "Planets and moons", "Scale and distance", "Light and time", "Rockets and spaceflight",
              "Stars and their lives", "Sky from Earth", "Cosmology and black holes", "Stars and galaxies", "Earth, Moon and Sun"]
PAGE_TITLE = "Space Radar Lab: tiny space simulators"
PAGE_DESC = "Small interactive pages, each teaching one idea about space, with every number quoted from its source. Open one, or add your own."


def read(path: Path) -> dict:
    """{slug, title, lesson, category} of one simulator, read from its head."""
    text = path.read_text(encoding="utf-8")
    t = re.search(r"<title>(.*?)</title>", text, re.S)
    d = re.search(r'<meta name="description" content="(.*?)">', text, re.S)
    c = re.search(r'<meta name="sr-lab-category" content="(.*?)">', text, re.S)
    if not (t and d and c):
        raise SystemExit(f"gen_lab_index: {path.relative_to(ROOT)} needs a <title>, a <meta name=\"description\"> and a <meta name=\"sr-lab-category\">")
    title = html.unescape(t.group(1)).strip()
    if not title.endswith(SUFFIX):
        raise SystemExit(f"gen_lab_index: {path.relative_to(ROOT)}: the title must end with {SUFFIX!r}")
    return {"slug": path.parent.name, "title": title[: -len(SUFFIX)], "lesson": html.unescape(d.group(1)).strip(),
            "category": html.unescape(c.group(1)).strip()}


def simulators() -> list[dict]:
    rows = [read(p) for p in sorted(LAB.glob("*/index.html")) if not p.parent.name.startswith("_")]
    for r in rows:
        if r["category"] not in CATEGORIES:
            raise SystemExit(f"gen_lab_index: {r['slug']}: category {r['category']!r} is not one of {CATEGORIES} (add one to scripts/gen_lab_index.py if it is new)")
    return sorted(rows, key=lambda r: (CATEGORIES.index(r["category"]), r["title"].lower()))


def esc(s: str) -> str:
    return html.escape(s, quote=True)


# b200-f6-learn: begin -- forge #159: the levels, the filter and the way into the 3D map
LEVELS = ROOT / "registry" / "lab-levels.yaml"
BANDS = ["7-11", "11-14", "14-16", "16-18", "18+"]
FRAMEWORKS = [("ngss", "NGSS (US)"), ("ks3", "England KS3"), ("gcse", "GCSE physics (AQA 8463)"), ("ib", "IB Physics (2025)")]
APP_PLAIN = '<a href="../../index.html">Back to the live map</a>'
APP_LINK = re.compile(r'<a (?:id="sr-app" )?href="\.\./\.\./index\.html(?:#[^"]*)?">(?:Back to the live map|See this in the 3D map)</a>')


def levels() -> dict:
    """registry/lab-levels.yaml as {codes, labs}; empty when the file is absent (a fork of the Lab alone)."""
    if not LEVELS.is_file():
        return {"codes": {}, "labs": {}}
    import yaml  # the registry's own reader; only needed once the file exists

    doc = yaml.safe_load(LEVELS.read_text(encoding="utf-8")) or {}
    return {"codes": doc.get("codes") or {}, "labs": doc.get("labs") or {}}


def card_tags(row: dict | None) -> tuple[str, str, str]:
    """(data-band, data-code, the visible line) of one card. Pure: tests/test_lab_levels.py."""
    if not row:
        return "", "", ""
    bands = [str(b) for b in row.get("band") or []]
    codes = [f"{fw}:{c}" for fw, _ in FRAMEWORKS for c in (row.get(fw) or [])]
    words = ["Ages " + ", ".join(bands)] if bands else []
    words += [f"{fw.upper()} {', '.join(str(c) for c in row.get(fw) or [])}" for fw, _ in FRAMEWORKS if row.get(fw)]
    return " ".join(bands), " ".join(codes), " · ".join(words)


# The header and the footer of a simulator are the site's (templates/partials/, scripts/seo_chrome.py), written into the
# file between these markers so the file still opens by itself. The simulator's head links css/tokens.css, css/static.css
# and css/lab.css (the picture, the controls); the Subscribe button goes to the band on this list.
CHROME_HEAD = re.compile(r"<!-- chrome:header[^\n]*-->\n(?:.*?\n)?<!-- /chrome:header -->", re.S)
CHROME_FOOT = re.compile(r"<!-- chrome:footer[^\n]*-->\n(?:.*?\n)?<!-- /chrome:footer -->", re.S)


def stamp_chrome(text: str) -> str:
    """A simulator's file with its header and footer set from the partials. Pure; a file with no markers is unchanged."""
    head = ("<!-- chrome:header (written by scripts/gen_lab_index.py from templates/partials/header.html; do not edit) -->\n"
            + header("../../", current="lab", subscribe="../index.html#subscribe") + "\n<!-- /chrome:header -->")
    foot = ("<!-- chrome:footer (written by scripts/gen_lab_index.py from templates/partials/footer.html; do not edit) -->\n"
            + lab_footer("../../") + "\n<!-- /chrome:footer -->")
    return CHROME_FOOT.sub(lambda _: foot, CHROME_HEAD.sub(lambda _: head, text, count=1), count=1)


# THE PLATFORM BRIDGE (the platform contract, js/ui/platform-bridge.js). Between the chrome:head markers, before </head>:
# js/platform-boot.js, which adds the Space Radar platform's script on spaceradar.ai only, and css/controls.css for the
# heart. Between the chrome:fav markers, first in the links under the simulator: the heart, `lab:<slug>`, which keeps the
# simulator in this browser's favourites (sr:favs) with or without the platform. A file without the markers gets them.
CHROME_PLATFORM = re.compile(r"<!-- chrome:head[^\n]*-->\n(?:.*?\n)?<!-- /chrome:head -->\n", re.S)
CHROME_FAV = re.compile(r"<!-- chrome:fav[^\n]*-->(?:.*?)<!-- /chrome:fav -->", re.S)
# THE TOOLS' PLACE (docs/PLUGINS.md "The Lab"): an empty, hidden div[data-sr-tools="lab"] after the controls, where a script on
# the page (the platform's Lab exports) puts its buttons; the page's own hook, window.srLab, is in its shared script part.
CHROME_TOOLS = re.compile(r"<!-- chrome:tools[^\n]*-->(?:.*?)<!-- /chrome:tools -->\n", re.S)
TOOLS_SLOT = ('<!-- chrome:tools (written by scripts/gen_lab_index.py; do not edit) --><div class="lab-tools" data-sr-tools="lab" hidden>'
              "</div><!-- /chrome:tools -->\n")
FAV_ADD = "Add this simulator to your favourites"
FAV_REMOVE = "This simulator is in your favourites. Press to take it out"
HEART_SVG = ('<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" '
             'stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>')


def stamp_platform(text: str, slug: str) -> str:
    """A simulator's file with the platform bridge in its head and its heart under it. Pure; idempotent."""
    head = ("<!-- chrome:head (written by scripts/gen_lab_index.py: the platform bridge, js/ui/platform-bridge.js; do not edit) -->\n"
            '<link rel="stylesheet" href="../../css/controls.css">\n'
            '<script type="module" src="../../js/platform-boot.js"></script>\n'
            "<!-- /chrome:head -->\n")
    if CHROME_PLATFORM.search(text):
        text = CHROME_PLATFORM.sub(lambda _: head, text, count=1)
    elif "</head>" in text:
        text = text.replace("</head>", head + "</head>", 1)
    fav = ("<!-- chrome:fav (written by scripts/gen_lab_index.py; do not edit) -->"
           f'<button type="button" class="ui-btn ui-btn--icon ui-btn--sm sr-heart" data-sr-fav="lab:{esc(slug)}" aria-pressed="false" '
           f'aria-label="{FAV_ADD}" title="{FAV_ADD}" data-sr-add="{FAV_ADD}" data-sr-remove="{FAV_REMOVE}">{HEART_SVG}</button>'
           "<!-- /chrome:fav -->")
    if CHROME_TOOLS.search(text):
        text = CHROME_TOOLS.sub(lambda _: TOOLS_SLOT, text, count=1)
    else:
        text = text.replace('<p class="honest">', TOOLS_SLOT + '<p class="honest">', 1)
    if CHROME_FAV.search(text):
        return CHROME_FAV.sub(lambda _: fav, text, count=1)
    return text.replace('<p class="more">', '<p class="more">' + fav, 1)


def stamp_app_link(text: str, app: str | None) -> str:
    """A simulator's file with its way into the 3D map set from its row (or put back to the plain one). Pure."""
    want = f'<a id="sr-app" href="../../index.html{esc(app)}">See this in the 3D map</a>' if app else APP_PLAIN
    return APP_LINK.sub(want, text, count=1)


# THE FILTER ROWS ARE EVERY SITE'S (2026-11-30): static.css `.filters` and `.orbits`, byte for byte the kit's block (the
# journal's, the games', the models' and the video rows), so nothing here restyles a pill. A pill has an icon, its words and
# a count; the curriculum and the words are the same capsule field (.find__i) on the same left edge.
# Every word stays in the HTML, so the ten other languages translate it (registry/seo-i18n); the script writes numbers only.
def _svg(body: str) -> str:
    """A Lucide-style icon, the guide's way: the 24 box, stroke 1.75, round caps and joins, hidden from a screen reader."""
    return ('<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" '
            f'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">{body}</svg>')


_BOOK = '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>'
# One icon and one tint an age, Lucide's drawings: people, a smile, a backpack, an open book, a mortarboard, one person.
AGE_LOOK = {
    "": ("grey", '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
    "7-11": ("gold", '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01"/><path d="M15 9h.01"/>'),
    "11-14": ("mint", '<path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6"/><path d="M8 10h8"/>'),
    "14-16": ("sky", _BOOK),
    "16-18": ("violet", '<path d="m2 9 10-5 10 5-10 5z"/><path d="M22 9v6"/><path d="M6 11.5V16a6 3 0 0 0 12 0v-4.5"/>'),
    "18+": ("rose", '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
}
# One icon and one tint a topic. Lucide's own drawings (lucide.dev, ISC: CREDITS.md) where it has the thing: orbit, ruler,
# clock, rocket, star, eye, sun-moon; a ringed planet, a black hole's disc and a two-armed galaxy drawn in the same hand.
TOPIC_LOOK = {
    "Orbits and gravity": ("sky", '<path d="M20.341 6.484A10 10 0 0 1 10.266 21.85"/><path d="M3.659 17.516A10 10 0 0 1 13.74 2.152"/><circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/>'),
    "Planets and moons": ("gold", '<circle cx="12" cy="12" r="6"/><path d="M6.6 15.2C3.6 17 2 18.6 2.5 19.4c.8 1.3 6-.6 11.1-4.3s8.6-8.1 7.9-9.4c-.4-.7-2-.6-4.1.3"/>'),
    "Scale and distance": ("mint", '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>'),
    "Light and time": ("cyan", '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
    "Rockets and spaceflight": ("ember", '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>'),
    "Stars and their lives": ("rose", '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>'),
    "Sky from Earth": ("blue", '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>'),
    "Cosmology and black holes": ("violet", '<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="3.5"/><path d="M12 5.5a6.5 6.5 0 0 1 6.5 6.5"/><path d="M12 18.5A6.5 6.5 0 0 1 5.5 12"/>'),
    "Stars and galaxies": ("lilac", '<circle cx="12" cy="12" r="1.5"/><path d="M13.5 12a4 4 0 0 1-7.7 1.5A7 7 0 0 1 12 4"/><path d="M10.5 12a4 4 0 0 1 7.7-1.5A7 7 0 0 1 12 20"/>'),
    "Earth, Moon and Sun": ("silver", '<path d="M12 8a2.83 2.83 0 0 0 4 4 4 4 0 1 1-4-4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m17.7 17.7 1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.3 17.7-1.4 1.4"/><path d="m19.1 4.9-1.4 1.4"/>'),
}


def orbit_pill(tag: str, attrs: str, tint: str, icon: str, label: str, count: int | None = None) -> str:
    """One pill of the filter row (static.css .orbits): the disc, the label, the count. `attrs` are the element's own (href, data-band, aria-pressed). Pure."""
    n = f'<small>{count}</small>' if count is not None else ""
    return (f'<{tag} {attrs} style="--a:var(--tint-{tint})"><span class="orb">{icon}</span>'
            f'<span>{esc(label)}</span>{n}</{tag}>')


def filter_row(key: str, inner: str, rid: str, cls: str = "") -> str:
    """One labelled row of pills (static.css .filters__r and .orbits)."""
    return (f'<div class="filters__r"><p class="filters__k" id="{rid}">{key}</p><div class="orbits{cls}" role="group" aria-labelledby="{rid}">'
            f'<ul>{inner}</ul></div></div>')


def age_pills(tags: list[str]) -> str:
    """The age row's pills, each with how many of `tags` (one space-separated string of bands a thing) carry it."""
    return "".join("<li>" + orbit_pill("button", f'type="button" data-band="{esc(b)}" aria-pressed="{"false" if b else "true"}"',
                                       AGE_LOOK[b][0], _svg(AGE_LOOK[b][1]), f"Ages {b}" if b else "All ages",
                                       sum(1 for t in tags if not b or b in t.split())) + "</li>" for b in ["", *BANDS])


def filter_form(codes: dict, topics: str = "", tags: list[str] | None = None) -> str:
    """The filter above the cards: the age, the curriculum and the words, the topics under them, and a count, each row
    labelled for a screen reader. `topics` is the row of topic pills (build() counts them); `tags` each card's bands."""
    groups = "".join(
        f'<optgroup label="{esc(label)}">' + "".join(f'<option value="{fw}:{esc(str(c))}">{esc(str(c))}: {esc(str(t))[:70]}</option>'
                                                     for c, t in (codes.get(fw) or {}).items()) + "</optgroup>" for fw, label in FRAMEWORKS)
    return ('<form class="filters" id="lfilter" role="search" aria-label="Filter the simulators">'
            + filter_row("Age", age_pills(tags or []), "lf-band") + '<input type="hidden" name="band" value="">'
            '<div class="filters__r"><label class="filters__k" for="lf-code">Curriculum</label><div class="filters__f">'
            '<select class="find__i" id="lf-code" name="code"><option value="">Any curriculum</option>' + groups + "</select></div></div>"
            '<div class="filters__r"><label class="filters__k" for="lf-q">Words</label><div class="filters__f">'
            '<input class="find__i" id="lf-q" type="search" name="q" placeholder="gravity, Moon, light" autocomplete="off" spellcheck="false" enterkeyhint="search"></div></div>'
            + topics + '<p class="lcount" id="lcount" role="status" aria-live="polite"></p></form>')


def topic_row(chips: list[str]) -> str:
    """The fourth row: a pill a topic, a link to its shelf below with how many simulators it holds."""
    return ('<div class="filters__r"><p class="filters__k" id="lf-topic">Topic</p><nav class="orbits topics" aria-labelledby="lf-topic">'
            f'<ul>{"".join(chips)}</ul></nav></div>')


# One small script, no library: hides the cards (and the empty topics) that do not match, counts the topic pills again (the number only), and keeps the choice in the
# address (#band=11-14&code=gcse:4.8.1.3) so /teachers/ can link to one level. Nothing is fetched.
FILTER_JS = """(function(){var f=document.getElementById('lfilter');if(!f)return;var cards=[].slice.call(document.querySelectorAll('.grid>li'));
function read(){var h={};location.hash.slice(1).split('&').forEach(function(p){var i=p.indexOf('=');if(i>0)h[p.slice(0,i)]=decodeURIComponent(p.slice(i+1))});
['band','code','q'].forEach(function(k){if(h[k]!=null&&f.elements[k])f.elements[k].value=h[k]});pills()}
function pills(){var v=f.elements.band.value;[].forEach.call(f.querySelectorAll('[data-band]'),function(c){c.setAttribute('aria-pressed',c.dataset.band===v?'true':'false')})}
function run(write){var b=f.elements.band.value,c=f.elements.code.value,q=f.elements.q.value.trim().toLowerCase(),n=0;
cards.forEach(function(li){var a=li.firstElementChild,ok=(!b||(' '+a.dataset.band+' ').indexOf(' '+b+' ')>=0)&&(!c||(' '+a.dataset.code+' ').indexOf(' '+c+' ')>=0)&&(!q||a.textContent.toLowerCase().indexOf(q)>=0);li.hidden=!ok;if(ok)n++});
[].forEach.call(document.querySelectorAll('h2.cat'),function(h){var ul=h.nextElementSibling,k=[].filter.call(ul.children,function(li){return!li.hidden}).length,chip=document.querySelector('.topics a[href="#'+h.id+'"]');h.hidden=ul.hidden=!k;if(chip){chip.querySelector('small').textContent=k;chip.parentNode.hidden=!k}});
var all=!b&&!c&&!q;document.getElementById('lcount').textContent=all?'':(n===1?'1 simulator matches':n+' simulators match');
if(write){var p=[];if(b)p.push('band='+encodeURIComponent(b));if(c)p.push('code='+encodeURIComponent(c));if(q)p.push('q='+encodeURIComponent(q));history.replaceState(null,'',p.length?'#'+p.join('&'):location.pathname)}}
f.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('button[data-band]');if(!c)return;f.elements.band.value=c.dataset.band;pills();run(true)});f.addEventListener('input',function(){run(true)});f.addEventListener('submit',function(e){e.preventDefault()});read();run(false)})();"""
# b200-f6-learn: end


LAB_CSS = """
#lfilter,#pfilter{margin:0 0 1.4rem}
.lcount{flex-basis:100%;margin:0;font-size:.9rem;color:var(--dim);min-height:1.3rem}
.lab h2.cat{font:600 clamp(1.6rem,2.8vw,2.2rem)/1.08 var(--head);letter-spacing:-.012em;margin:2.8rem 0 1.1rem;scroll-margin-top:5.5rem}
.lab ul.grid{list-style:none;margin:0;padding:0}
.lab .grid>li{display:flex}
.lab a.card{flex:1;gap:.6rem;padding:1.15rem 1.3rem 1.3rem;color:var(--tx);text-decoration:none}
.lab a.card h3{margin:0;font:600 1.35rem/1.12 var(--head);letter-spacing:-.008em;text-wrap:balance}
.lab a.card p{margin:0;color:#b9c2d0;font-size:.95rem;line-height:1.55}
.lab a.card .tags{margin-top:auto;padding-top:.3rem;font:400 .76rem/1.5 var(--mono);color:#8f9aab}
.add{margin-top:3.5rem;padding:clamp(1.3rem,3vw,2rem);border-radius:20px;background:radial-gradient(120% 140% at 100% 0,color-mix(in oklab,var(--a) 16%,transparent),transparent 60%),var(--panel);box-shadow:0 0 0 1px color-mix(in oklab,var(--a) 30%,var(--line))}
.add h2{margin:0 0 .6rem;font:600 clamp(1.4rem,2.6vw,1.9rem)/1.1 var(--head)}
.add p{color:#c5cdda;max-width:44rem}
"""


def anchor(cat: str) -> str:
    return "cat-" + re.sub(r"[^a-z0-9]+", "-", cat.lower()).strip("-")


def card(s: dict, row: dict | None) -> str:
    """One simulator's card on the list, with its levels when registry/lab-levels.yaml has a row for it."""
    band, code, line = card_tags(row)
    data = f' data-band="{esc(band)}" data-code="{esc(code)}"' if row else ' data-band="" data-code=""'
    tags = f'<p class="tags">{esc(line)}</p>' if line else ""
    return f'<li><a class="card" href="{esc(s["slug"])}/index.html"{data}><h3>{esc(s["title"])}</h3><p>{esc(s["lesson"])}</p>{tags}</a></li>'


def build() -> str:
    sims = simulators()
    lv = levels()  # b200-f6-learn
    sections = []
    chips = []
    for cat in CATEGORIES:
        mine = [s for s in sims if s["category"] == cat]
        if not mine:
            continue
        cards = "\n".join(card(s, lv["labs"].get(s["slug"])) for s in mine)
        sections.append(f'<h2 class="cat" id="{anchor(cat)}">{esc(cat)}</h2>\n<ul class="grid">\n{cards}\n</ul>')
        tint, art = TOPIC_LOOK[cat]
        chips.append('<li>' + orbit_pill("a", f'href="#{anchor(cat)}"', tint, _svg(art), cat, len(mine)) + '</li>')
    icon = ("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='12.5' fill='%230B0E14'/>"
            "<circle cx='32' cy='32' r='14.38' fill='%232E6FB8'/></svg>")
    return f"""<!doctype html>
<!-- GENERATED by scripts/gen_lab_index.py from the head of each site/lab/<slug>/index.html. Do not edit: add or change a simulator and run the script. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(PAGE_TITLE)}</title>
<meta name="description" content="{esc(PAGE_DESC)}">
<link rel="canonical" href="{HOST}/lab/index.html">
<meta name="color-scheme" content="dark">
<meta name="theme-color" content="#0b0e14">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Space Radar">
<meta property="og:title" content="{esc(PAGE_TITLE)}">
<meta property="og:description" content="{esc(PAGE_DESC)}">
<meta property="og:image" content="{HOST}/og/default.png">
<meta property="og:url" content="{HOST}/lab/index.html">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="{HOST}/og/default.png">
<link rel="icon" href="{icon}">
{styles("../")}
<link rel="stylesheet" href="../css/controls.css">
<style>
{LAB_CSS}</style>
</head>
<body>
<a class="skip" href="#main">Skip to the content</a>
{header("../", current="lab")}
<main id="main" class="lab">
<header class="ph"><div class="wrap ph__in">
<p class="eyebrow">Space Radar Lab</p>
<h1>Tiny space simulators</h1>
<p class="lead">{len(sims)} small pages, each teaching one idea about space. Every number is quoted from its source, and every page says what is and is not to scale. Open one and move the slider.</p>
<ul class="tagcloud"><li><a href="paths/index.html">Learning paths: the Lab in course order</a></li></ul>
</div></header>
<div class="wrap">
{filter_form(lv["codes"], topic_row(chips), [card_tags(lv["labs"].get(x["slug"]))[0] for x in sims])}
{chr(10).join(sections)}
<section class="add" aria-labelledby="add-h">
<h2 id="add-h">Add your own simulator</h2>
<p>One HTML file, no libraries, no network, about ten minutes. Copy the starter, change the numbers, quote your source, open a pull request.</p>
<ul class="tagcloud"><li><a href="{GUIDE}">Read the guide</a></li><li><a href="{PROPOSE}">Propose or build a simulator</a></li><li><a href="https://github.com/Sara-Managed-Projects/space-radar/labels/track%3Alab">Open tasks</a></li></ul>
</section>
</div>
</main>
{footer("../", f"{HOST}/lab/index.html")}
<script>{FILTER_JS}</script>
{subscribe_script("../")}</body>
</html>
"""


def stamped() -> list[tuple[Path, str, str]]:
    """(file, its text now, its text with the app link from registry/lab-levels.yaml and the site's header and footer) of
    every simulator, and of the starter (_template), which has no row and so keeps the plain link."""
    labs = levels()["labs"]
    out = []
    for p in sorted(LAB.glob("*/index.html")):
        text = p.read_text(encoding="utf-8")
        out.append((p, text, stamp_platform(stamp_chrome(stamp_app_link(text, (labs.get(p.parent.name) or {}).get("app"))), p.parent.name)))
    return out


def main(argv: list[str]) -> int:
    out = LAB / "index.html"
    new = build()
    stale_links = [p for p, now, want in stamped() if now != want]  # b200-f6-learn
    if "--check" in argv:
        if not out.is_file() or out.read_text(encoding="utf-8") != new:
            print("site/lab/index.html is stale: run python3 scripts/gen_lab_index.py and commit it", file=sys.stderr)
            return 1
        if stale_links:
            print(f"{len(stale_links)} simulator(s) carry a stale 3D-map link, header, footer or platform bridge ({stale_links[0].parent.name} ...): run python3 scripts/gen_lab_index.py", file=sys.stderr)
            return 1
        print(f"site/lab/index.html is current ({len(simulators())} simulators)")
        return 0
    out.write_text(new, encoding="utf-8")
    for p, _, want in stamped():
        if p in stale_links:
            p.write_text(want, encoding="utf-8")
    print(f"wrote site/lab/index.html ({len(simulators())} simulators; {len(stale_links)} simulator(s) re-stamped: 3D-map link, header, footer)")
    return 0


if __name__ == "__main__":
    from _cli import usage_if_asked

    usage_if_asked(__doc__)
    sys.exit(main(sys.argv[1:]))
