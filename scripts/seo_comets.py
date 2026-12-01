#!/usr/bin/env python3
"""/comets/index.html: which comets are predicted bright now, and how little that promises (internal #668). Built by scripts/seo_pages.py.

The numbers are worked out in the visitor's browser (site/js/pages/comets.js, comets-core.js) from our own saved copy of JPL's Small-Body Database,
data/v1/jpl-sbdb-comets.json, whose day is on the page. Nothing else is asked for. The words are here so the languages carry them; the scripts hold none.
"""
from __future__ import annotations

from seo_common import Page, webpage
from seo_share import Spec


def pages(host: str) -> list[Page]:
    title = "Comets by brightness, and how sure"
    desc = "Which comets are predicted brightest now, where they are in the sky and round the Sun, and why a prediction can be whole magnitudes off."
    reach = ('<span data-reach="eye" hidden>Perhaps for the naked eye, in a dark sky</span><span data-reach="binoculars" hidden>Perhaps in binoculars</span>'
             '<span data-reach="telescope" hidden>Perhaps in a telescope</span><span data-reach="big" hidden>Only for large telescopes and cameras</span>')
    body = (
        '<p class="eyebrow">Comets</p>\n<h1>The brightest comets, as predicted</h1>\n'
        '<p class="lead">A comet\'s brightness is a forecast, and a weak one: it can be wrong by whole magnitudes. Here is the forecast, and the day of its numbers.</p>\n'
        '<div class="cta"><a class="btn btn--map" href="../">See the comets on the map</a><p>Free, with no account and no advertising.</p></div>\n'
        '<div class="wide near comets" data-comets>\n<canvas id="comets-sky" class="near__sky" role="img" aria-label="The Sun, the planets\' orbits and the comets of the list below where they are now"></canvas>\n'
        '<div class="near__card" aria-live="polite"><p class="near__name" id="comet-name" translate="no"></p>\n'
        f'<p class="comets__reach">{reach}</p>\n<p class="comets__sun" data-nearsun hidden>Too close to the Sun in the sky to look for</p>\n<p class="comets__sun" data-steep hidden>Its brightness law is unusually steep, so this is even less certain</p>\n'
        '<div class="comets__bar" id="comet-bar" aria-hidden="true"></div>\n'
        '<dl><div><dt>Predicted magnitude, about</dt><dd id="comet-mag" translate="no"></dd></div><div><dt>Two magnitudes either way</dt><dd id="comet-span" translate="no"></dd></div>'
        '<div><dt>Constellation</dt><dd id="comet-con" translate="no"></dd></div><div><dt>From the Sun (au)</dt><dd id="comet-r" translate="no"></dd></div><div><dt>From the Earth (au)</dt><dd id="comet-d" translate="no"></dd></div>'
        '<div><dt>Closest to the Sun on</dt><dd id="comet-t" translate="no"></dd></div><div><dt>Orbit worked out for</dt><dd id="comet-e" translate="no"></dd></div></dl>\n'
        '<div class="near__step"><button type="button" class="ui-btn ui-btn--secondary" id="comet-prev">Brighter</button><button type="button" class="ui-btn ui-btn--secondary" id="comet-next">Fainter</button></div></div>\n'
        '<div class="near__ctl"><label>Turn the picture <input class="ui-range" id="comet-turn" type="range" min="0" max="360" step="1" value="205"></label>\n'
        '<label>Look from above or from the side <input class="ui-range" id="comet-tilt" type="range" min="4" max="90" step="1" value="34"></label>\n'
        '<label>Come closer <input class="ui-range" id="comet-zoom" type="range" min="0" max="100" step="1" value="0"></label></div>\n</div>\n'
        '<p id="comet-date" hidden>Numbers from <strong>JPL\'s Small-Body Database</strong>, saved on <time id="comet-fetched" translate="no"></time>. Positions are for <time id="comet-now" translate="no"></time>.</p>\n'
        '<p id="comet-old" hidden><strong>These numbers are more than a week old, so treat them as history.</strong></p>\n'
        '<p id="comet-failed" hidden>The saved numbers could not be read. Nothing is shown rather than something old.</p>\n'
        '<noscript><p>The list is worked out in your browser, so it needs JavaScript.</p></noscript>\n'
        '<p>Drag the picture to turn it, or press a comet. Orbits and places are worked out from the elements; the tails are drawn, not measured, and point away from the Sun.</p>\n'
        '<h2>The list</h2>\n<div class="tbl__s"><table id="comets-table"><thead><tr><th>Comet</th><th>Predicted magnitude, about</th><th>Constellation</th><th>From the Sun (au)</th><th>From the Earth (au)</th></tr></thead><tbody></tbody></table></div>\n'
        '<div class="callout callout--note"><p><strong>Modelled, and weak.</strong> The estimate is JPL\'s formula, M1 + 5 log(distance from the Earth) + K1 log(distance from the Sun). '
        'M1 and K1 are fitted to past observations, sometimes a few, and comets flare, fade and fall apart. The bar shows two magnitudes either way. That width is our choice, not a measured error: the real error can be larger.</p>'
        '<p><strong>What is missing.</strong> About half of the comets in the database have no brightness numbers, so a bright comet can be absent. Also left out: orbits worked out more than 400 days from now, comets listed as gone, and those that graze the Sun.</p>'
        '<p>For what observers really see this week, look at the reports of comet observers before you go out.</p></div>\n')
    page = Page(path="comets/index.html", title=title, description=desc, body=body, og_title=title,
                foot='<p>Orbits and brightness numbers: <a href="https://ssd.jpl.nasa.gov/">NASA/JPL Small-Body Database</a> and Horizons. Planets and constellations: Astronomy Engine (MIT).</p>\n',
                extra_script='<link rel="stylesheet" href="../css/controls.css">\n<link rel="stylesheet" href="../css/comets.css">\n<script type="module" src="../js/pages/comets.js"></script>\n')
    page.jsonld = [webpage(host, page, [(title, "")])]
    page.share = Spec(key="comets/index", name="Comets by brightness", number="a weak forecast, dated", caption="Comets", kind="plain", colour="#63e0a4", alt="Rings and a dot, captioned Comets by brightness.")
    return [page]
