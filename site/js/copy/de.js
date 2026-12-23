// de: German, the words of site/js/copy/en.js, en.later.js and en.facts.js (public #525, spec 0077 W2-f).
// Fetched by copy/index.js only when the page speaks German (?lang=de). docs/TRANSLATING.md says how it was made.
//
// STATUS (12 Dec 2026): MACHINE-TRANSLATED, read against the English by an agent, NOT yet by a native speaker (META.review
// below says the same). copy/lang.js registers it `offered: true, review: 'machine'`: a browser in this language gets it, and
// the page says, once on the first visit (ui/mtnote.js) and at the head of every static page, that it is translated
// by machine from the English original, with a link to it. A native speaker's review makes it 'native' (docs/TRANSLATING.md).
// The checker prints this status in its table: node scripts/check-translation.mjs --table
//
// CHOICES, so a reviewer can disagree with them:
//   * Register: the informal "du". The app talks to a curious fourteen-year-old and to a family or a class, and the
//     German popular-science sites and programmes for that reader (Wissen macht Ah!, Planet Schule, the museum and
//     planetarium sites for children and families) use "du". Instructions are second-person singular imperatives
//     ("Tippe auf ...", "Lege fest, wo du bist"); where a button names an action it is the bare infinitive ("Teilen", "Hinfliegen").
//   * Honesty words, one word each, everywhere (grep tr/ to check):
//       measured = gemessen          worked out / calculated = berechnet     modelled = modelliert
//       illustrative = illustrativ   reconstructed = rekonstruiert           artist's impression = künstlerische Darstellung
//       sample = Stichprobe          imagined (exoplanet faces) = ausgedacht  estimate / estimated = Schätzung / geschätzt
//       inferred (only where English says "inferred", not "worked out") = erschlossen
//       "about" = etwa              "at least" = mindestens                  "not measured" is never softened.
//     "propagated" (elements carried forward) = fortgeschrieben / weitergerechnet; "a model" = ein Modell.
//   * Names: the Sun, the Moon and the planets take their German names (Merkur, Neptun, Ganymed, Kallisto; Io, Europa, Titan,
//     Enceladus, Triton, Charon are the same). COPY.worlds carries the article in the nominative ("die Sonne", "die Erde",
//     "der Mond") and every template that takes {world} puts it after a colon or as a subject, never after a preposition,
//     because the article of "der Mond" changes with the case. Spacecraft, stars, catalogue entries and agencies keep their names.
//   * Words: "Steckbrief" is a card, "Karte" is the map, "Reise" a trip, "Station" a stop of a trip, "Ebene" a layer,
//     "Bereich" a panel, "Aussehen" the Look panel (Gemessen / Film), "Rundgang" the tour, "Ton" the sound, "Überflug" a pass.
//   * Numbers: the decimal sign is a comma (RULES.decimal), groups of three digits are written with the app's narrow no-break
//     space. Large numbers: Million, Milliarde (10^9), Billion (10^12): English "trillion" is written "Billion".
//     AU is "AE" (Astronomische Einheit), light-year is "Lichtjahr" (Lj), "magnitude" is "Größenklasse" in sentences and "mag" in tight tags.
//   * The compass is written as the dative-after-"im" form so that one string serves "im Südosten", "nach Südosten" and
//     "von Südwesten nach Nordosten": Norden, Nordnordosten, Nordosten, Ostnordosten, Osten ... Short forms are N, NNO, NO, ONO, O ...
//     (German East is O, not E).
//   * Times: "vor 4 Minuten" / "in 4 Minuten" (both take the dative, so COPY.time is written in the dative: "einer Minute", "{n} Tagen").
//
// NOTES, for the reviewer and the lead (things the code or the data cannot carry in German):
//   * COPY.card.articles is ["Die", ""]: withoutLeadingName() ("X ist ..." becomes "Es ist ...") only knows the names it is
//     given; the second entry is the "the" put before a place name, which English place data has and German cannot decline, so it is empty.
//   * COPY.r12Navigate.the / theWord: the English list of names that take "the" cannot carry German case ("zur Sonne",
//     "zum Mond"), and an empty string falls back to English (copy/index.js), which would print "the Sun". the is set to
//     placeholders that never match (∅), so the button reads the registry name alone; theWord stays empty on purpose (same
//     pattern as Portuguese and French).
//   * templates.satellite.leadKind and leadDocked take `kind` from the model registry in English ("a Dragon spacecraft"), which
//     German cannot decline; the template is written so that it still reads ("{name} ist {kind} im Orbit um die Erde").
//   * templates.exoplanet.found puts the data's lowercase English method word inside „...“ ("mit der Methode „transit“ entdeckt").
//   * Catalogue type words (typeText) are translated by RULES.typeWords from a table of the 46 phrases the registry has today;
//     other cards (the "What it is" row, the sky tags) still show the English typeText, which is data.
//   * Record names, trips, the voice and the registry's own descriptions are English: they are not in COPY.
//   * Questions on the English: 070-sentence names "sat-25544": "the ISS" is the only name with an article;
//     tonight.best.dsoLine / markEnds put {dir} after a time ("21:30 Südosten") because the English does.

export const META = {
  code: 'de',
  name: 'Deutsch',
  english: 'German',
  review: { status: 'agent-reviewed', by: [], note: 'Machine-translated, agent-reviewed against the English on 2026-11-14 (terms, numbers, units, names, slots), with the pages a search engine reads. Not native-reviewed yet (docs/TRANSLATING.md, Review).' },
};

// ---- The grammar English had as code (copy/en.js `article`, `typeWords`, `plural`) -------------------------

// The head noun of a phrase decides "ein" or "eine": the LAST word of a compound, the noun before "mit", "in", "der", "von"
// or a comma. Masculine and neuter are both "ein" in the nominative, so only the feminine nouns need listing.
const FEMININE = /(galaxie|galaxy|region|wolke|station|rakete|raketenstufe|sonde|welt|sichel|stufe|rampe|antenne|sternwarte|kuriosität|supernova|eruption|dämmerung|bahn)$/i;

export const RULES = {
  decimal: ',',

  /** German: one only for exactly 1 ("1 Minute", "0 Minuten", "2 Minuten"). */
  plural(n, one, many) {
    return Math.abs(Number(n)) === 1 ? one : many;
  },

  /** "ein" or "eine" for a German type phrase, from its head noun: "eine Galaxie", "ein offener Sternhaufen", "eine Startrampe". */
  article(phrase) {
    let head = String(phrase || '').trim();
    head = head.split(/,| \(| mit | in | der | des | von | und /)[0].trim();
    const last = head.split(/\s+/).pop() || '';
    return FEMININE.test(last) ? 'eine' : 'ein';
  },

  /**
   * The registry's English catalogue type phrases ("Spiral galaxy", "emission nebula in the Large Magellanic Cloud") in German,
   * as they stand after "ist ein/eine ...". German nouns keep their capitals, so nothing is lowercased; a phrase that is not
   * in the table is returned as it came.
   */
  typeWords(text) {
    const s = String(text || '').trim();
    let tail = '';
    let base = s;
    for (const [en, de] of PLACES) {
      if (base.toLowerCase().endsWith(en)) { tail = de; base = base.slice(0, base.length - en.length); break; }
    }
    const hit = TYPES[base.toLowerCase()];
    return hit ? hit + tail : s;
  },
};

const PLACES = [
  [' in the large magellanic cloud', ' in der Großen Magellanschen Wolke'],
  [' in the small magellanic cloud', ' in der Kleinen Magellanschen Wolke'],
  [' in the milky way', ' in der Milchstraße'],
  [' in the local group', ' in der Lokalen Gruppe'],
];

// Every typeText in site/data/dso.json (2026-10-20), lowercased, and the same phrase in German after "ein/eine".
const TYPES = {
  'two-lobed nebula of dust and gas': "zweilappiger Nebel aus Staub und Gas",
  'globular cluster': 'Kugelsternhaufen',
  'open cluster': 'offener Sternhaufen',
  'dwarf spheroidal galaxy': 'sphäroidale Zwerggalaxie',
  'wave of gas clouds in our galaxy': 'Welle aus Gaswolken in der Milchstraße', 'ring galaxy': 'Ringgalaxie', 'spiral galaxy': 'Spiralgalaxie',
  'emission nebula': 'Emissionsnebel',
  'planetary nebula': 'planetarischer Nebel',
  'dwarf irregular galaxy': 'irreguläre Zwerggalaxie',
  'barred spiral galaxy': 'Balkenspiralgalaxie',
  'elliptical galaxy': 'elliptische Galaxie',
  'lenticular galaxy': 'Linsengalaxie',
  'h ii region nebula with cluster': 'H-II-Region mit Sternhaufen',
  'dwarf elliptical galaxy': 'elliptische Zwerggalaxie',
  'h ii region nebula': 'H-II-Region',
  'barred irregular galaxy': 'irreguläre Balkengalaxie',
  'ultra-faint dwarf galaxy': 'extrem lichtschwache Zwerggalaxie',
  'dark nebula': 'Dunkelnebel',
  'young open cluster in an emission nebula': 'junger offener Sternhaufen in einem Emissionsnebel',
  'supernova remnant': 'Supernova-Überrest',
  'pulsar wind nebula': 'Pulsarwindnebel',
  'nebula with cluster': 'Nebel mit Sternhaufen',
  'milky way star cloud': 'Sternwolke der Milchstraße',
  'optical double': 'optischer Doppelstern',
  'asterism': 'Asterismus',
  'diffuse nebula': 'diffuser Nebel',
  'starburst galaxy': 'Starburst-Galaxie',
  'dwarf irregular starburst galaxy': 'irreguläre Starburst-Zwerggalaxie',
  'transition dwarf galaxy, part irregular, part spheroidal': 'Übergangs-Zwerggalaxie, teils irregulär, teils sphäroidal',
  'barred irregular galaxy, seen edge-on': 'irreguläre Balkengalaxie, von der Kante gesehen',
  'ultra-faint dwarf galaxy, or perhaps a star cluster': 'extrem lichtschwache Zwerggalaxie, vielleicht auch ein Sternhaufen',
  'transition dwarf galaxy, part spheroidal, part irregular': 'Übergangs-Zwerggalaxie, teils sphäroidal, teils irregulär',
  'spiral galaxy, seen nearly edge-on and bursting with new stars': 'Spiralgalaxie, fast von der Kante gesehen und voller neuer Sterne',
  'peculiar galaxy with a giant black hole firing radio jets': 'ungewöhnliche Galaxie mit einem riesigen Schwarzen Loch, das Radiojets ausstößt',
  'pair of open clusters': 'Paar offener Sternhaufen',
  'spiral galaxy seen exactly edge-on': 'Spiralgalaxie, genau von der Kante gesehen',
  'reflection nebula': 'Reflexionsnebel',
  'reflection and emission nebula': 'Reflexions- und Emissionsnebel',
  'spiral galaxy seen edge-on': 'Spiralgalaxie, von der Kante gesehen',
  'barred spiral galaxy seen edge-on': 'Balkenspiralgalaxie, von der Kante gesehen',
  'spiral galaxy seen face-on': 'Spiralgalaxie in Draufsicht',
  'barred spiral galaxy seen nearly edge-on': 'Balkenspiralgalaxie, fast von der Kante gesehen',
  'pair of colliding galaxies': 'Paar kollidierender Galaxien',
  'cavity in the interstellar medium': 'Hohlraum im interstellaren Medium',
  'pre-planetary nebula': 'präplanetarischer Nebel',
  'light echo round an erupted star': 'Lichtecho um einen ausgebrochenen Stern',
};

export const COPY = {
  "layerSentence": { "pha": "Die 2557 Asteroiden, deren Bahn der Erdbahn auf weniger als 0,05 AE nahekommt und die größer als etwa 140 Meter sind, jeder dort, wo er heute steht, gerechnet aus der Bahn von JPL vom 9. Juni 2026. Ein Name für Größe und Bahn, keine Vorhersage." },
  "app": {
    "name": "Space Radar",
    "bootSky": "Der Himmel wird aufgebaut…",
    "bootEarth": "Die Erde wird platziert…",
    "bootCatalogues": "Die Kataloge werden gelesen…",
    "tagline": "Alles, was sich rund um die Erde bewegt – dort, wo es wirklich ist, genau jetzt.",
    "sceneSelected": "Eine Karte des Weltraums mit den echten Positionen. Ausgewählt ist {name}: Der Steckbrief im Bereich neben der Karte sagt, was es ist."
  },
  "compareText": {
    "size": [
      "etwa so groß wie ein Toaster",
      "etwa so groß wie eine Waschmaschine",
      "etwa so groß wie ein Auto",
      "etwa so groß wie ein Bus",
      "etwa so groß wie ein Haus",
      "etwa so hoch wie ein Haus mit 15 Stockwerken",
      "etwa so hoch wie ein Haus mit 25 Stockwerken",
      "etwa so groß wie ein Fußballfeld",
      "etwa so hoch wie ein Turm mit 40 Stockwerken",
      "etwa so groß wie ein Kreuzfahrtschiff",
      "etwa so hoch wie das höchste Gebäude der Erde",
      "etwa so groß wie ein kleiner Berg",
      "etwa so groß wie eine Stadt"
    ],
    "magnitude": [
      "so hell wie der Vollmond",
      "heller als jeder Stern und jeder Planet",
      "so hell wie die Venus",
      "so hell wie die hellsten Sterne",
      "so hell wie ein gewöhnlicher Stern",
      "an einem dunklen Ort gerade noch zu sehen",
      "zu schwach, um es ohne Teleskop zu sehen"
    ],
    "speed": [
      "{n} km/h, so schnell wie auf der Autobahn",
      "{n} km/h, etwa so schnell wie ein Verkehrsflugzeug",
      "{n} km/h, schneller als eine Gewehrkugel",
      "{n} km/h, etwa {m} km in jeder Minute"
    ],
    "driving": "{n} km hoch, etwa {h} {word} Autofahrt, wenn die Straße senkrecht nach oben ginge",
    "hour": "Stunde",
    "hours": "Stunden",
    "up": "{n} km hoch",
    "moon": "{ld}× so weit weg wie der Mond",
    "lightMinutes": "{lt} Lichtminuten entfernt",
    "lightHours": "{lh} Lichtstunden entfernt",
    "compass": [
      "Norden",
      "Nordnordosten",
      "Nordosten",
      "Ostnordosten",
      "Osten",
      "Ostsüdosten",
      "Südosten",
      "Südsüdosten",
      "Süden",
      "Südsüdwesten",
      "Südwesten",
      "Westsüdwesten",
      "Westen",
      "Westnordwesten",
      "Nordwesten",
      "Nordnordwesten"
    ]
  },
  "numberWords": [
    "keine",
    "ein",
    "zwei",
    "drei",
    "vier",
    "fünf",
    "sechs",
    "sieben",
    "acht",
    "neun",
    "zehn"
  ],
  "shell": {
    "sideLabel": "Erkunden",
    "backTo": "Zurück zu {where}",
    "backChevron": "‹",
    "openChevron": "›",
    "results": "Ergebnisse für „{q}“",
    "search": "Suche",
    "sources": "Quellen",
    "passport": "Reisepass",
    "find": "Finden",
    "catalogue": "Kataloge",
    "card": "Die Karte",
    "reopen": "Zurück zu {name}",
    "close": "{name} schließen",
    "expand": "Bereich einblenden",
    "collapse": "Bereich ausblenden",
    "panelKey": "[",
    "keyed": "{label} ({key})",
    "topLabel": "Suche und Werkzeuge"
  },
  "tabs": {
    "label": "Wo",
    "earth": "Erde",
    "planets": "Planeten",
    "stars": "Sterne",
    "tonight": "Heute Nacht"
  },
  "rightNow": {
    "title": "Gerade jetzt",
    "storms": "{n} Stürme drehen sich, am stärksten ist {name}.",
    "stormOne": "Ein Sturm dreht sich: {name}.",
    "clouds": "Die Wolken von heute",
    "people": "Menschen im All",
    "iss": "ISS",
    "tiangong": "Tiangong",
    "crewAt": "{n} auf {name}"
  },
  "statusLine": {
    "reading": "Quellen werden gelesen",
    "read": "{n} bei diesem Besuch gelesen",
    "readOne": "Eine bei diesem Besuch gelesen",
    "stale": "{n} veraltet",
    "failed": "{n} nicht lesbar",
    "oldest": "älteste {age}",
    "open": "Quellen öffnen",
    "label": "{text}. Quellen öffnen",
    "offline": "Offline: gespeicherte Kopien ({age})",
    "offlineNone": "Offline: keine gespeicherten Kopien auf diesem Gerät"
  },
  "mission": {
    "title": "Die Mission",
    "count": "{i} von {n}",
    "navLabel": "Die Ereignisse von {name}",
    "prev": "Früheres Ereignis",
    "next": "Späteres Ereignis",
    "when": "{date}, {time} UTC",
    "predicted": "{when} (vorhergesagt)",
    "go": "Zu diesem Zeitpunkt",
    "goTitle": "Die Uhr auf diesen Zeitpunkt stellen und ihn ins Bild holen",
    "here": "Die Uhr steht auf diesem Zeitpunkt. „Live“ bringt sie zurück.",
    "noteSite": "Die Karte kann diesen Ort an jenem Tag zeigen, im Licht dieses Tages.",
    "notePath": "Die Karte kennt den Weg für diesen Tag.",
    "noteCruise": "Für diesen Tag haben wir keinen eigenen Weg: {name} wird auf der geraden Linie zurück von der Stelle gezeichnet, an der es jetzt gemessen wird, auf etwa eine Astronomische Einheit genau.",
    "noteNone": "Die Karte hat für {name} an diesem Tag keinen Weg, deshalb bleibt die Uhr stehen.",
    "noteNoneWorld": "Die Karte hat für {name} an diesem Tag keinen Weg, deshalb bleibt die Uhr stehen. Die Welt, der es begegnet ist, wird für jedes Datum gezeichnet.",
    "seeWorld": "An jenem Tag ansehen: {world}",
    "seeWorldTitle": "Die Uhr auf jenen Tag stellen und hingehen: {world}. {name} selbst wird dort nicht gezeichnet",
    "all": "Alle {n} Ereignisse",
    "fewer": "Liste ausblenden",
    "source": "Daten und Zahlen: ",
    "unknown": "Dieser Link nennt ein Ereignis, das diese Karte nicht hat."
  },
  "tripCard": {
    "title": "Reisen",
    "meta": "{n} Stationen · {m} Min.",
    "metaOne": "1 Station · {m} Min.",
    "planning": "Stationen werden berechnet",
    "starting": "Startet …",
    "cannotRun": "Gerade nicht möglich",
    "offOne": "Eine Reise ist gerade nicht möglich",
    "offMany": "{n} Reisen sind gerade nicht möglich",
    "offWhy": "{line}: {reason}",
    "all": "Alle {n} Reisen",
    "fewer": "Weniger Reisen",
    "onItsOwn": "Von allein laufen",
    "onItsOwnTitle": "Eine Reise nach der anderen, bis du selbst die Steuerung übernimmst",
    "justWatch": "Nur zuschauen",
    "reelLength": "{m} Min. pro Runde",
    "drift": "Treiben",
    "driftLength": "ohne Ende",
    "driftTitle": "Die Kamera wandert von einem Ding zum nächsten"
  },
  "explore": {
    "worldsTitle": "Die Welten, Entfernung von der Erde jetzt",
    "worldsDrawn": "Planeten als Punkte gezeichnet, größer als sie sind.",
    "farTitle": "Ferne Orte",
    "systemsTitle": "Sternsysteme",
    "systemsMild": "Planeten nahe der habitablen Zone",
    "systemsExtreme": "Extreme Systeme",
    "exoRow": "Planeten anderer Sterne",
    "exoShow": "zeigen",
    "exoHide": "ausblenden",
    "exoTitle": "Markiert jeden Stern, von dem Planeten bekannt sind",
    "lightYears": "{n} Lj",
    "au": "{n} AE"
  },
  "rail": {
    "label": "Werkzeuge",
    "show": "Was zeigen (L)",
    "share": "Teilen (P)",
    "more": "Weitere Werkzeuge",
    "moreLabel": "Mehr",
    "menuShare": "Teilen",
    "menuHide": "Bereiche ausblenden",
    "menuGitHub": "Quellcode auf GitHub",
    "blog": "Blog",
    "blogHref": "https://blog.spaceradar.ai/",
    "wiki": "Hilfe und Wiki",
    "wikiHref": "https://wiki.spaceradar.ai/",
    "tree": "Weltraum-Weihnachtsbaum",
    "treeHref": "https://tree.spaceradar.ai/de/",
    "plans": "Sieh, was Pro bietet",
    "plansHref": "https://account.spaceradar.ai/de/plan/",
    "models": "Modelle",
    "modelsHref": "https://models.spaceradar.ai/",
    "video": "Video",
    "videoHref": "https://video.spaceradar.ai/",
    "tour": "Rundgang machen",
    "menuTour": "Rundgang machen",
    "language": "Sprache"
  },
  "timePill": {
    "label": "Zeit",
    "when": "{date} {time} UTC",
    "live": "LIVE · {when}",
    "held": "{when} · angehalten",
    "away": "{when} · {off}",
    "short": {
      "lessThanAMinute": "<1 Min.",
      "minutes": "{n} Min.",
      "hours": "{n} Std.",
      "days": "{n} Tg.",
      "months": "{n} Mon.",
      "years": "{n} J.",
      "inFuture": "+{d}",
      "ago": "−{d}",
    },
    "unknown": "Zeit unbekannt",
    "prev": "‹",
    "next": "›",
    "prevTitle": "Zurück in der Zeit",
    "nextTitle": "Weiter in der Zeit",
    "backToLive": "Live",
    "backToLiveTitle": "Zurück zur echten Zeit, jetzt",
    "rate": "{n}×",
    "rateTitle": "Tempo {n}×. Drücken für {next}×",
    "hold": "Klicken hält die Zeit an, Ziehen bewegt sie",
    "run": "Klicken lässt die Zeit laufen, Ziehen bewegt sie",
    "localTitle": "Deine Zeit: {time}, {zone}. {hold}",
    "readLabel": "{text}. {hold}",
    "units": {
      "minute": "1 Min.",
      "hour": "1 Std.",
      "day": "1 Tag",
      "event": "Ereignis"
    },
    "unitWords": {
      "minute": "eine Minute",
      "hour": "eine Stunde",
      "day": "ein Tag",
      "event": "ein Ereignis"
    },
    "prevEvent": "Das Ereignis davor",
    "nextEvent": "Das nächste Ereignis",
    "noEventBack": "Kein früheres Ereignis auf der Zeitleiste.",
    "noEventOn": "Kein späteres Ereignis auf der Zeitleiste.",
    "moonMark": "Mond: {phase}, {date}",
    "sunMark": "{what} bei dir, {date}",
    "sunMarkGuess": "{what} an dem Ort, den wir für dich vermuten, {date}",
    "sunWords": {
      "sunrise": "Sonnenaufgang",
      "sunset": "Sonnenuntergang"
    },
    "unitTitle": "Schrittweite: {unit}. Drücken: {next}",
    "tapeLabel": "Zeitleiste. Ziehen oder die Pfeiltasten benutzen",
    "tapeTitle": "Ziehen, um durch die Zeit zu fahren",
    "now": "jetzt",
    "nowTitle": "Zurück zu jetzt",
    "rough": "grober",
    "roughTitle": "Nach mehr als einer Woche ist der Ort eines Satelliten auf seiner Bahn nur grob bekannt",
    "roughSay": "So weit von jetzt sind Satellitenorte nur grob.",
    "worlds": "Die Orte von Planeten und Monden stimmen über Jahrhunderte.",
    "markTitle": "{what}. Drücken, um hinzugehen",
    "endTitle": "Hier endet die Zeitleiste: einen Monat zurück, ein Jahr voraus"
  },
  "punctuation": {
    "comma": ", ",
    "dot": ".",
    "separator": " · ",
    "listJoin": ", ",
    "dash": " – ",
    "colon": ": ",
    "ellipsis": "…",
    "sentenceJoin": ". "
  },
  "worlds": {
    "sun": "die Sonne",
    "mercury": "Merkur",
    "venus": "Venus",
    "earth": "die Erde",
    "moon": "der Mond",
    "mars": "Mars",
    "jupiter": "Jupiter",
    "saturn": "Saturn",
    "uranus": "Uranus",
    "neptune": "Neptun",
    "pluto": "Pluto",
    "io": "Io",
    "europa": "Europa",
    "ganymede": "Ganymed",
    "callisto": "Kallisto",
    "phobos": "Phobos",
    "deimos": "Deimos",
    "enceladus": "Enceladus",
    "titan": "Titan",
    "triton": "Triton",
    "charon": "Charon"
  },
  "worldFacts": {
    "cite": {
      "pluto": "Position berechnet mit Astronomy Engine (Don Cross, MIT-Lizenz), die Pluto unter der Anziehung der Sonne und der Riesenplaneten verfolgt; Radius aus dem Pluto-Infokasten von Wikipedia, was es ist, von NASA Science, Farbe und Beobachtungstipps von Wikipedia, alles abgerufen am 22.09.2026",
      "io": "Position berechnet mit Astronomy Engine (Don Cross, MIT-Lizenz): Jupiter plus die Theorie L1.2 für seine Monde (Lainey, Duriez und Vienne); Radius aus dem NASA-Datenblatt zu den Jupitermonden, was es ist, von NASA Science, Farbe und Beobachtungstipps von Wikipedia, alles abgerufen am 22.09.2026",
      "europa": "Position berechnet mit Astronomy Engine (Don Cross, MIT-Lizenz): Jupiter plus die Theorie L1.2 für seine Monde (Lainey, Duriez und Vienne); Radius aus dem NASA-Datenblatt zu den Jupitermonden, was es ist, von NASA Science, Farbe und Beobachtungstipps von Wikipedia, alles abgerufen am 22.09.2026",
      "ganymede": "Position berechnet mit Astronomy Engine (Don Cross, MIT-Lizenz): Jupiter plus die Theorie L1.2 für seine Monde (Lainey, Duriez und Vienne); Radius aus dem NASA-Datenblatt zu den Jupitermonden, was es ist, von NASA Science, Farbe und Beobachtungstipps von Wikipedia, alles abgerufen am 22.09.2026",
      "callisto": "Position berechnet mit Astronomy Engine (Don Cross, MIT-Lizenz): Jupiter plus die Theorie L1.2 für seine Monde (Lainey, Duriez und Vienne); Radius aus dem NASA-Datenblatt zu den Jupitermonden, was es ist, von NASA Science, Farbe und Beobachtungstipps von Wikipedia, alles abgerufen am 22.09.2026",
      "phobos": "Position: Mars aus Astronomy Engine (Don Cross, MIT-Lizenz), dazu eine an JPL Horizons angepasste Bahn, dagegen geprüft: Abweichung höchstens 6 km von 2000 bis 2050; Radius aus den physikalischen Satellitenparametern des JPL, Helligkeit aus dem Mars-Datenblatt der NASA, was es ist und Farbe von NASA Science, alles abgerufen am 22.09.2026",
      "deimos": "Position: Mars aus Astronomy Engine (Don Cross, MIT-Lizenz), dazu eine an JPL Horizons angepasste Bahn, dagegen geprüft: Abweichung höchstens 120 km von 2000 bis 2050; Radius aus den physikalischen Satellitenparametern des JPL, Helligkeit aus dem Mars-Datenblatt der NASA, was es ist und Farbe von NASA Science, alles abgerufen am 22.09.2026",
      "enceladus": "Position: Saturn aus Astronomy Engine (Don Cross, MIT-Lizenz), dazu eine an JPL Horizons angepasste Bahn, dagegen geprüft: Abweichung höchstens 1 480 km von 2000 bis 2050; Radius aus den physikalischen Satellitenparametern des JPL, was es ist und Farbe von NASA Science, Beobachtungstipps von Wikipedia, alles abgerufen am 22.09.2026",
      "titan": "Position: Saturn aus Astronomy Engine (Don Cross, MIT-Lizenz), dazu eine an JPL Horizons angepasste Bahn, dagegen geprüft: Abweichung höchstens 840 km von 2000 bis 2050; Radius aus den physikalischen Satellitenparametern des JPL, was es ist, von NASA Science, die Landung von Huygens, Farbe und Beobachtungstipps von Wikipedia, alles abgerufen am 22.09.2026",
      "triton": "Position: Neptun aus Astronomy Engine (Don Cross, MIT-Lizenz), dazu eine an JPL Horizons angepasste Bahn, dagegen geprüft: Abweichung höchstens 10 km von 2000 bis 2050; Radius aus den physikalischen Satellitenparametern des JPL, was es ist, von NASA Science, Farbe und Helligkeit von Wikipedia, alles abgerufen am 22.09.2026",
      "charon": "Position: Pluto aus Astronomy Engine (Don Cross, MIT-Lizenz), dazu eine an JPL Horizons angepasste Bahn, dagegen geprüft: Abweichung höchstens 1 km von 2000 bis 2050; Radius aus den physikalischen Satellitenparametern des JPL, Helligkeit aus dem Pluto-Datenblatt der NASA, was es ist und Farbe von NASA Science, alles abgerufen am 22.09.2026",
      "mimas": "Position: Saturn aus Astronomy Engine (Don Cross, MIT-Lizenz), dazu eine an JPL Horizons angepasste Bahn, dagegen geprüft: Abweichung höchstens 700 km von 2000 bis 2050; Radius aus den physikalischen Satellitenparametern des JPL, Albedo aus dem NASA-Datenblatt zu den Saturnmonden, was es ist und Farbe von NASA Science, Helligkeit von Wikipedia, alles abgerufen am 22.09.2026",
      "tethys": "Position: Saturn aus Astronomy Engine (Don Cross, MIT-Lizenz), dazu eine an JPL Horizons angepasste Bahn, dagegen geprüft: Abweichung höchstens 120 km von 2000 bis 2050; Radius aus den physikalischen Satellitenparametern des JPL, Albedo aus dem NASA-Datenblatt zu den Saturnmonden, was es ist, von NASA Science, Farbe und Helligkeit von Wikipedia, alles abgerufen am 22.09.2026",
      "dione": "Position: Saturn aus Astronomy Engine (Don Cross, MIT-Lizenz), dazu eine an JPL Horizons angepasste Bahn, dagegen geprüft: Abweichung höchstens 240 km von 2000 bis 2050; Radius aus den physikalischen Satellitenparametern des JPL, Albedo aus dem NASA-Datenblatt zu den Saturnmonden, Farbe von NASA Science, was es ist und Helligkeit von Wikipedia, alles abgerufen am 22.09.2026",
      "rhea": "Position: Saturn aus Astronomy Engine (Don Cross, MIT-Lizenz), dazu eine an JPL Horizons angepasste Bahn, dagegen geprüft: Abweichung höchstens 200 km von 2000 bis 2050; Radius aus den physikalischen Satellitenparametern des JPL, Albedo aus dem NASA-Datenblatt zu den Saturnmonden, was es ist und Farbe von NASA Science, Helligkeit von Wikipedia, alles abgerufen am 22.09.2026",
      "iapetus": "Position: Saturn aus Astronomy Engine (Don Cross, MIT-Lizenz), dazu eine an JPL Horizons angepasste Bahn, dagegen geprüft: Abweichung höchstens 6 800 km von 2000 bis 2050, das sind 0,19 Prozent seiner Bahn; Radius aus den physikalischen Satellitenparametern des JPL, beide Albedowerte aus dem NASA-Datenblatt zu den Saturnmonden, was es ist und Farbe von NASA Science, Helligkeit von Wikipedia, alles abgerufen am 22.09.2026",
      "miranda": "Position: Uranus aus Astronomy Engine (Don Cross, MIT-Lizenz), dazu eine an JPL Horizons angepasste Bahn, dagegen geprüft: Abweichung höchstens 120 km von 2000 bis 2050; Radius aus den physikalischen Satellitenparametern des JPL, Albedo aus dem NASA-Datenblatt zu den Uranusmonden, was es ist, von NASA Science, Farbe und Helligkeit von Wikipedia, alles abgerufen am 22.09.2026",
      "ariel": "Position: Uranus aus Astronomy Engine (Don Cross, MIT-Lizenz), dazu eine an JPL Horizons angepasste Bahn, dagegen geprüft: Abweichung höchstens 120 km von 2000 bis 2050; Radius aus den physikalischen Satellitenparametern des JPL, Albedo aus dem NASA-Datenblatt zu den Uranusmonden, was es ist und Farbe von NASA Science, Helligkeit von Wikipedia, alles abgerufen am 22.09.2026",
      "umbriel": "Position: Uranus aus Astronomy Engine (Don Cross, MIT-Lizenz), dazu eine an JPL Horizons angepasste Bahn, dagegen geprüft: Abweichung höchstens 410 km von 2000 bis 2050; Radius aus den physikalischen Satellitenparametern des JPL, Albedo aus dem NASA-Datenblatt zu den Uranusmonden, was es ist, von NASA Science, Farbe und Helligkeit von Wikipedia, alles abgerufen am 22.09.2026",
      "titania": "Position: Uranus aus Astronomy Engine (Don Cross, MIT-Lizenz), dazu eine an JPL Horizons angepasste Bahn, dagegen geprüft: Abweichung höchstens 1 000 km von 2000 bis 2050; Radius aus den physikalischen Satellitenparametern des JPL, Albedo aus dem NASA-Datenblatt zu den Uranusmonden, was es ist und Farbe von NASA Science, Helligkeit von Wikipedia, alles abgerufen am 22.09.2026",
      "oberon": "Position: Uranus aus Astronomy Engine (Don Cross, MIT-Lizenz), dazu eine an JPL Horizons angepasste Bahn, dagegen geprüft: Abweichung höchstens 1 230 km von 2000 bis 2050; Radius aus den physikalischen Satellitenparametern des JPL, Albedo aus dem NASA-Datenblatt zu den Uranusmonden, was es ist, von NASA Science, Farbe und Helligkeit von Wikipedia, alles abgerufen am 22.09.2026"
    }
  },
  "worldView": {
    "withParent": "Zum Auffinden ist {parent} am Himmel {n}-mal breiter gezeichnet, als es scheint. {name} ist im selben Maßstab darum herum gezeichnet: Sein Abstand zum Zentralkörper ({parent}) ist genauso weit gedehnt.",
    "withParentFloor": "{name} selbst ist noch größer gezeichnet, sonst wäre es zu klein, um es zu sehen.",
    "crowded": "{name} ist nicht so breit gezeichnet: {near} ist an diesem Himmel nur {deg} Grad entfernt, und eine Scheibe dieser Größe würde es verdecken."
  },
  "stars": {
    "unnamed": "Ein Stern ohne Namen (HYG {n})"
  },
  "systems": {
    "mercuryRing": "Die Merkurbahn, als Maßstab"
  },
  "ladder": {
    "title": "Wie weit",
    "rowName": "{label}, {distance}",
    "rowNameLoading": "{label}, lädt noch",
    "weShowTitle": "Was diese Karte von allem Bekannten zeichnet",
    "weShowRow": "{n} {what} – von {of}",
    "edge": "Der Rand der Karte",
    "edgeHow": "hinausfliegen",
    "edgeTitle": "Ein Flug von hier bis an den Rand dessen, was diese Karte zeichnet",
    "home": "Die Erde",
    "homeHow": "nach Hause fliegen",
    "homeTitle": "Ein Flug von hier zurück zur Erde",
    "flightOff": "Nicht von hier: erst zu „Erde“, „Planeten“ oder „Sterne“"
  },
  "sceneNote": {
    "refused": "Satelliten nicht lesbar.",
    "refusedTitle": "CelesTrak, wo die Bahnen veröffentlicht werden, ließ sich von dieser Verbindung aus nicht lesen. Der Mond, die Planeten, die Sterne und die Reisen, die keine Satelliten brauchen, funktionieren weiter.",
    "why": "Quellen",
    "close": "×",
    "closeTitle": "Diesen Hinweis schließen"
  },
  "link": {
    "unknownVersion": "Dieser Link stammt von einer neueren Karte. Es wird die Standardansicht gezeigt.",
    "unknownTrip": "Diese Reise gibt es auf dieser Karte nicht mehr. Es wird die Standardansicht gezeigt.",
    "unknownAt": "Dieses Objekt ist nicht auf dieser Karte. Es wird die Standardansicht gezeigt.",
    "finding": "Das Objekt wird gesucht, während sein Katalog lädt …",
    "notLoaded": "Sein Katalog lud nicht rechtzeitig. Link erneut öffnen.",
    "tOutOfRange": "Datum außerhalb von 1700 bis 2200. Gezeigt wird das nächste.",
    "unknownStage": "Diese Karte kann nicht auf diesen Ort zentrieren. Es wird die Standardansicht gezeigt."
  },
  "share": {
    "link": "Teilen",
    "linkTitle": "Diese Ansicht teilen: die Postkarte, den Link und ein paar Zeilen dazu",
    "title": "Teilen",
    "close": "Schließen",
    "pictureAlt": "Die Postkarte: diese Ansicht in Druckgröße neu gezeichnet, mit ihrer Bildunterschrift",
    "drawing": "Die Postkarte wird gezeichnet …",
    "noPicture": "Die Postkarte ließ sich gerade nicht zeichnen.",
    "withTag": "Etikett an der Auswahl",
    "safe": "Ansicht für kommerzielle Nutzung",
    "safeNote": "Lässt Ebenen ohne Freigabe für kommerzielle Nutzung weg",
    "linkLabel": "Link",
    "copyLink": "Link kopieren",
    "textLabel": "Text",
    "lookingUp": "Wird bei Wikipedia nachgeschlagen …",
    "wikiSource": "Der Wikipedia-Artikel, aus dem hier zitiert wird",
    "noWiki": "Kein Wikipedia-Text hier: Der Beitrag ist kürzer.",
    "attribution": "Aus Wikipedia, CC BY-SA 4.0",
    "native": "Teilen …",
    "nativeTitle": "Das eigene Teilen-Menü deines Geräts, mit der Postkarte, wo es ein Bild annehmen kann",
    "nativeFailed": "Teilen ließ sich nicht öffnen; kopiere oder lade herunter",
    "copy": "Text kopieren",
    "copyTitle": "Text und Link kopieren, bereit zum Einfügen in einen Beitrag",
    "copied": "Text und Link kopiert",
    "linkCopied": "Link kopiert",
    "copyRefused": "Kopieren verweigert; der Text ist zum Kopieren markiert",
    "jpeg": "JPEG herunterladen",
    "jpegTitle": "Die Postkarte als JPEG-Bild speichern, 6 mal 4 Zoll bei 300 Punkten pro Zoll",
    "pdf": "PDF herunterladen",
    "pdfTitle": "Die Postkarte als einseitiges PDF speichern, 6 mal 4 Zoll, zum Drucken",
    "email": "E-Mail",
    "emailTitle": "Eine E-Mail mit dem Text und dem Link schreiben",
    "emailNote": "E-Mail ohne Bild: „Teilen …“ oder herunterladen.",
    "networksLabel": "Posten auf",
    "networkTitle": "{network} mit diesem Beitrag öffnen, in einem neuen Tab",
    "networkLabel": "Auf {network} posten",
    "networks": {
      "x": "X",
      "facebook": "Facebook",
      "linkedin": "LinkedIn",
      "whatsapp": "WhatsApp",
      "telegram": "Telegram",
      "reddit": "Reddit"
    },
    "subject": "{name}, auf Space Radar",
    "failed": "Das Teilen ließ sich gerade nicht öffnen",
    "mark": "spaceradar.ai",
    "photo": "Fotomodus",
    "photoTitle": "Ein Bild gestalten: alles ausgeblendet, ein Rahmen, eine Bildunterschrift",
    "embed": "Einbetten",
    "embedTitle": "Den Code kopieren, der diese Live-Ansicht in eine Webseite setzt",
    "embedCopied": "Einbettungscode kopiert",
    "embedRefused": "Das Kopieren wurde gerade verweigert",
    "embedFrameTitle": "{name}, live auf Space Radar",
    "textRow": "Beitragstext"
  },
  "embed": {
    "open": "In Space Radar öffnen",
    "openTitle": "Diese Ansicht in der ganzen Karte öffnen, in einem neuen Tab",
    "barLabel": "Space Radar, eingebettet",
    "stationUnread": "Gezeigt wird die Erde: Der Ort der Station ließ sich nicht lesen"
  },
  "density": {
    "panelTitle": "Dichte",
    "regular": "Normal",
    "compact": "Kompakt",
    "auto": "Automatisch",
    "autoCompact": "Jetzt kompakt, weil dieses Fenster niedrig ist.",
    "autoRegular": "Jetzt normal; kompakt ab 800 px Fensterhöhe oder weniger."
  },
  "nextList": {
    "justHappened": "Gerade passiert",
    "justHappenedTitle": "Starts und Wiedereintritte der letzten sieben Tage",
    "calendar": "Kalender",
    "calendarTitle": "„{title}“ zu deinem Kalender hinzufügen: lädt eine .ics-Datei herunter",
    "calendarSaved": "{file} gespeichert",
    "calendarFailed": "Die Kalenderdatei ließ sich nicht erstellen",
    "sameName": "{name} ({id})",
    "title": "Demnächst",
    "showAll": "Alle {n} zeigen",
    "showFewer": "Weniger zeigen",
    "now": "etwa jetzt",
    "inMinutes": "in {n} Minuten",
    "inHours": "in {n} Stunden",
    "todayAt": "heute um {time}",
    "tomorrowAt": "morgen um {time}",
    "launch": "Start von {name}: {when}",
    "launchRough": "Start von {name}: {when}, ungefähr – das Datum steht noch nicht fest",
    "approach": "{name} fliegt an der Erde vorbei: {when}, {ld}× so weit weg wie der Mond",
    "approachNoDistance": "{name} passiert die Erde {when}",
    "sizeM": "Durchmesser: {n} m",
    "sizeKm": "Durchmesser: {n} km",
    "sizeRangeM": "Durchmesser etwa {lo} bis {hi} m, aus der Helligkeit geschätzt",
    "sizeRangeKm": "Durchmesser etwa {lo} bis {hi} km, aus der Helligkeit geschätzt",
    "sizeMixed": "Durchmesser etwa {lo} m bis {hi} km, aus der Helligkeit geschätzt",
    "perihelion": "{name} ist der Sonne am nächsten: {when}",
    "pass": "{name} überfliegt dich {when}",
    "train": "Ein Zug aus {n} Satelliten fliegt über dich hinweg: {when}",
    "aurora": "NOAA-Vorhersage ab {when}: {word} (Kp {kp})",
    "auroraNow": "Ein geomagnetischer Sturm ist im Gange: {word} (Kp {kp})",
    "shower": "Meteorstrom {name}: Maximum etwa am {date}, bis zu {zhr} Sternschnuppen pro Stunde unter dunklem Himmel",
    "showerMoon": "Meteorstrom {name}: Maximum etwa am {date}, bis zu {zhr} Sternschnuppen pro Stunde unter dunklem Himmel, der Mond ist in dieser Nacht zu {pct} % beleuchtet",
    "showerNoMoon": "Meteorstrom {name}: Maximum etwa am {date}, bis zu {zhr} Sternschnuppen pro Stunde unter dunklem Himmel, und es ist fast Neumond",
    "radiantHigh": "An deinem Ort steht sein Radiant um {time} am höchsten",
    "radiantLow": "Von deinem Ort aus bleibt sein Radiant die ganze Nacht tief, rechne also mit weit weniger",
    "radiantNeverUp": "Von deinem Ort aus bleibt sein Radiant in dieser Nacht unter dem Horizont",
    "eclipseKinds": {
      "total": "Totale",
      "annular": "Ringförmige",
      "partial": "Partielle",
      "hybrid": "Hybride",
      "penumbral": "Penumbrale"
    },
    "solarEclipseTitle": "{kind} Sonnenfinsternis",
    "lunarEclipseTitle": "{kind} Mondfinsternis",
    "solarEclipse": "{kind} Sonnenfinsternis am {date}: Der Schatten des Mondes fällt am tiefsten {where}",
    "solarEclipseGrazing": "{kind} Sonnenfinsternis am {date}, nur im hohen Norden oder im hohen Süden zu sehen",
    "lunarEclipse": "{kind} Mondfinsternis am {date}: Der Mond steht im Schatten der Erde, für alle, die ihn sehen können",
    "lunarEclipsePenumbral": "{kind} Mondfinsternis am {date}: Der Mond wird nur ein wenig dunkler, im äußeren Schatten der Erde",
    "seasonTitles": {
      "march": "Tagundnachtgleiche im März",
      "june": "Sonnenwende im Juni",
      "september": "Tagundnachtgleiche im September",
      "december": "Sonnenwende im Dezember"
    },
    "seasons": {
      "march": "Tagundnachtgleiche im März am {date}: Tag und Nacht sind fast überall gleich lang",
      "june": "Sonnenwende im Juni am {date}: der längste Tag im Norden, der kürzeste im Süden",
      "september": "Tagundnachtgleiche im September am {date}: Tag und Nacht sind fast überall gleich lang",
      "december": "Sonnenwende im Dezember am {date}: der längste Tag im Süden, der kürzeste im Norden"
    },
    "solstice": "{title} am {date}",
    "equinox": "{title} am {date}",
    "eclipseNear": "bei {city}",
    "eclipseFrom": "etwa {km} km von {city} entfernt",
    "eclipseLocal": "Von deinem Ort aus: Beginn {begin}, Maximum {peak} mit {pct} % der Sonne bedeckt, Ende {end}",
    "eclipseLocalTotal": "Von deinem Ort aus: Beginn {begin}, Totalität {peak}, Ende {end}",
    "eclipseNotVisible": "Von deinem Ort aus nicht zu sehen",
    "eclipseBelowHorizon": "Von deinem Ort aus steht die Sonne währenddessen unter dem Horizont",
    "classOf": {
      "launch": "Ein Plan: die Zeit, die der Startanbieter anpeilt – sie kann sich verschieben",
      "approach": "Vom NASA JPL aus der gemessenen Bahn des Asteroiden berechnet",
      "perihelion": "Aus der veröffentlichten Bahn des Kometen berechnet",
      "shower": "Das übliche Datum im Jahr; das Maximum verschiebt sich um etwa einen Tag",
      "aurora": "Die Vorhersage der NOAA, jeweils für drei Stunden",
      "auroraNow": "Von der NOAA in den letzten Stunden gemessen",
      "pass": "Hier berechnet, aus Bahnelementen, die {age} gemessen wurden",
      "passNoAge": "Hier berechnet, aus Bahnelementen",
      "eclipse": "Hier auf die Minute berechnet, aus der Bewegung von Sonne und Mond",
      "season": "Hier auf die Minute berechnet, aus dem Stand der Sonne",
      "conjunction": "Hier für deinen Ort berechnet, im Moment der größten Nähe, solange beide im Dunkeln am Himmel stehen"
    },
    "row": {
      "conjunctionTitle": "{a} und {b}",
      "conjunction": "{when} · {sep}° Abstand, {height} im {dir}",
      "conjunctionValue": "{sep}°",
      "low": "tief",
      "mid": "mittelhoch",
      "high": "hoch",
      "launch": "Start: {when} · geplant",
      "launchRough": "Etwa {when} · Datum nicht fest",
      "approach": "Vorbeiflug an der Erde: {when}",
      "approachValue": "{ld}× Mondabstand",
      "approachSized": "Vorbeiflug an der Erde: {when} · {size}",
      "sizeM": "{n} m",
      "sizeKm": "{n} km",
      "sizeRangeM": "etwa {lo} bis {hi} m",
      "sizeRangeKm": "etwa {lo} bis {hi} km",
      "perihelion": "Der Sonne am nächsten: {when}",
      "pass": "Überflug: {when}",
      "trainTitle": "Starlink-Zug aus {n} Satelliten",
      "auroraTitle": "Polarlicht-Vorhersage",
      "auroraNowTitle": "Geomagnetischer Sturm jetzt",
      "aurora": "NOAA-Vorhersage, ab {when}",
      "auroraNow": "Von der NOAA in den letzten Stunden gemessen",
      "kp": "Kp {kp}",
      "showerTitle": "Meteore: {name}",
      "shower": "Maximum etwa am {date} · bis zu {zhr} pro Stunde",
      "eclipse": "{date} · auf die Minute berechnet",
      "eclipseHere": "{date} · von hier {begin} bis {end}",
      "eclipseNotHere": "{date} · von hier nicht zu sehen"
    },
    "none": "Nichts Anstehendes in dem, was geladen ist.",
    "notLoaded": "Nicht geladen, deshalb nicht aufgeführt: {layers}."
  },
  "groundTrack": {
    "tick": "+{n} Min.",
    "label": "Verfolgen",
    "rideAlong": "Mitfliegen",
    "rideAlongTitle": "Die Kamera knapp dahinter setzen, mit Blick voraus entlang seiner Bahn. Ziehen zum Anhalten.",
    "lookBeside": "Von der Seite aus schauen",
    "showTrack": "Bodenspur zeichnen",
    "hideTrack": "Bodenspur ausblenden",
    "highNote": "Seine Spur über dem Boden wird in dieser Höhe nicht eigens gezeichnet: Es bewegt sich kaum.",
    "trackNote": "Die Linie auf dem Globus ist der Boden unter ihm, 45 Minuten zurück (gestrichelt) und 90 voraus, mit einer Markierung alle 5 Minuten."
  },
  "spaceWeather": {
    "level": "Kp {kp}, {word}",
    "levelWithScale": "Kp {kp}, {word} ({scale})",
    "measured": "Weltraumwetter: {level} – gemessen {age}, {via}.",
    "forecastOnly": "Weltraumwetter: {level} – eine Vorhersage, keine Messung; {via}.",
    "stale": "Dieser Messwert ist älter, als die NOAA verspricht; nimm ihn als Schätzung.",
    "stormComing": "Die NOAA sagt einen Anstieg auf Kp {kp} voraus.",
    "couldNotLook": "Weltraumwetter: konnte nicht nachgesehen werden – {why}",
    "couldNotLook0": "Weltraumwetter: konnte nicht nachgesehen werden.",
    "justNow": "gerade eben",
    "currentBin": "für den aktuellen Zeitraum von drei Stunden",
    "aMinuteAgo": "vor einer Minute",
    "minutesAgo": "vor {n} Minuten",
    "anHourAgo": "vor einer Stunde",
    "hoursAgo": "vor {n} Stunden",
    "aDayAgo": "vor einem Tag",
    "daysAgo": "vor {n} Tagen",
    "ageUnknown": "zu einer Zeit, die die NOAA nicht nannte",
    "viaLive": "NOAA SWPC, live gelesen",
    "viaSnapshot": "NOAA SWPC, aus unserer Kopie",
    "words": {
      "unknown": "kein Messwert",
      "quiet": "ruhig",
      "unsettled": "unruhig",
      "active": "aktiv",
      "minorStorm": "ein schwacher Sturm – Polarlicht im hohen Norden und Süden möglich",
      "moderateStorm": "ein mäßiger Sturm – Polarlicht in hohen Breiten wahrscheinlich",
      "strongStorm": "ein starker Sturm – Polarlicht weit weg von den Polen, Satelliten werden von ihrer Bahn gedrängt",
      "severeStorm": "ein schwerer Sturm",
      "extremeStorm": "ein extremer Sturm"
    }
  },
  "chooser": {
    "label": "Dinge unter deinem Finger",
    "hint": "{n} hier. Tippe eines an oder tippe auf den Himmel, um zu schließen."
  },
  "card": {
    "photoCredit": "{credit} · {licence}",
    "close": "Schließen",
    "closeTitle": "Diesen Steckbrief schließen (Esc)",
    "it": "Es",
    "articles": [
      "Die",
      ""
    ],
    "leadVerbs": [
      "ist",
      "war"
    ],
    "makeCentre": "{name} zur Mitte der Karte machen",
    "isCentre": "Das ist die Mitte der Karte",
    "centreShort": "Karte hier zentrieren",
    "ownPage": "Eigene Seite",
    "ownPageTitle": "Eine eigene Seite dazu, auf die du verlinken kannst, in einem neuen Tab",
    "isCentreShort": "Hier zentriert",
    "comparisonsLabel": "Damit du ein Gefühl dafür bekommst",
    "rightNowLabel": "Gerade jetzt",
    "seeItLabel": "Von hier aus ansehen",
    "actionsLabel": "Was du tun kannst",
    "unknownName": "Objekt ohne Namen",
    "unknownKind": "{name} ist auf der Karte, aber wir wissen nicht, was für ein Objekt es ist",
    "rows": {
      "altitude": "Höhe über dem Boden",
      "speed": "Tempo",
      "groundPoint": "Fliegt über",
      "below": "Jetzt darunter",
      "fromYou": "Entfernung von dir",
      "fromGuess": "Entfernung von {place}, unsere Vermutung für deinen Ort",
      "distanceFromEarth": "Entfernung von der Erde",
      "distanceFromSun": "Entfernung von der Sonne",
      "distanceToCentre": "Entfernung bis zu seinem Zentrum",
      "lightLeft": "Sein Licht startete",
      "sunlight": "Gerade jetzt",
      "hostStar": "Sein Stern",
      "across": "Durchmesser",
      "mass": "Masse",
      "spin": "Eine Drehung dauert",
      "source": "Gelesen aus",
      "whySource": "Warum man es kennt, gelesen aus",
      "widthSource": "Breite gelesen aus",
      "distanceNote": "Zu dieser Entfernung",
      "objectType": "Was es ist",
      "constellation": "Sternbild",
      "constellationCentre": "Sein Zentrum liegt im Sternbild",
      "distanceRange": "Entfernung, beste Schätzungen",
      "planetRadius": "Breite (Erde = 1)",
      "planetMass": "Masse (Erde = 1)",
      "yearLength": "Ein Jahr dort",
      "found": "Entdeckt",
      "catalogueCopy": "Katalogkopie",
      "spectralType": "Art des Sterns",
      "brightness": "Scheinbare Helligkeit",
      "luminosity": "Lichtleistung im sichtbaren Licht",
      "starWidth": "Durchmesser",
      "catalogue": "Katalog",
      "lightTime": "Funklaufzeit je Richtung",
      "nextPass": "Nächster Überflug",
      "crew": "Menschen an Bord",
      "operator": "Betrieben von",
      "launched": "Gestartet",
      "ended": "Beendet",
      "pathEnds": "Sein Weg endet",
      "pathBegins": "Sein Weg beginnt",
      "period": "Ein Umlauf dauert",
      "location": "Wo es steht",
      "onWorld": "Steht auf",
      "orbiting": "Im Orbit um",
      "heightAbove": "Höhe über dem Boden ({world})",
      "closestApproach": "Der Erde am nächsten",
      "moons": "Monde",
      "perihelion": "Der Sonne am nächsten",
      "magnitude": "Helligkeit",
      "phase": "Phase",
      "liftoff": "Start",
      "pad": "Startplatz",
      "destination": "Ziel",
      "whereabouts": "Wo es ist",
      "lastSeen": "Zuletzt bekannt",
      "stormNow": "Bei der letzten Meldung",
      "stormWind": "Stärkster Wind auf seiner Bahn",
      "stormAdvisory": "Letzte Meldung",
      "stormCentre": "Sein Zentrum",
      "stormAgency": "Gemeldet von",
      "stormAlert": "GDACS-Alarmstufe"
    },
    "values": {
      "km": "{n} km",
      "kmh": "{n} km/h",
      "belowBorder": "nahe der Grenze von {a} und {b}",
      "belowLand": "Land",
      "belowWater": "offenes Wasser",
      "stormWind": "{n} km/h, Vorhersage eingerechnet",
      "stormWindCategory": "{n} km/h, Kategorie {cat}, Vorhersage eingerechnet",
      "stormAdvisory": "{time} UTC, {ago}",
      "stormAdvisoryDated": "{date}, {time} UTC, {ago}",
      "stormStatus": {
        "hurricane": "Hurrikanstärke",
        "typhoon": "Taifunstärke",
        "cyclone": "Zyklonstärke",
        "storm": "tropischer Sturm",
        "depression": "tropisches Tief"
      },
      "stormAlert": {
        "green": "grün",
        "orange": "orange",
        "red": "rot"
      },
      "launchedAgo": "vor {n} Tagen, am {date}",
      "au": "{n} Astronomische Einheiten",
      "lightYears": "{n} Lichtjahre",
      "inSunlight": "im Sonnenlicht",
      "inShadow": "im Schatten der Erde",
      "yearsAgo": "vor {n} Jahren",
      "monthsAgo": "vor {n} Monaten",
      "suns": "{n}× Sonne",
      "sunsWide": "{n}× Sonne, geschätzt",
      "sunsWideMeasured": "{n}× Sonne, gemessen",
      "earths": "{n}× Erde",
      "earthsWide": "{n}× so breit wie die Erde",
      "lightYearsAbout": "etwa {n} Lichtjahre",
      "magnitudeVaries": "Größenklasse etwa {n}, veränderlich",
      "magnitudeSpread": "Größenklasse {n}, verteilt auf {deg}° Himmel",
      "lightYearsRange": "{lo} bis {hi} Lichtjahre",
      "kmRange": "{lo} bis {hi} km",
      "noMoonsKnown": "keine bekannt",
      "sunsRange": "{lo} bis {hi}× Sonne",
      "millionSuns": "{n} Millionen Sonnen",
      "billionSuns": "{n} Milliarden Sonnen",
      "milliseconds": "{n} Millisekunden",
      "billionYearsAgo": "vor {n} Milliarden Jahren",
      "millionYearsAgo": "vor {n} Millionen Jahren",
      "days": "{n} Tage",
      "hours": "{n} Stunden",
      "yearByMethod": "{year}, {method}",
      "asOf": "Stand: {date}",
      "magnitude": "Größenklasse {n}",
      "lunar": "{n}× so weit weg wie der Mond",
      "minutes": "{n} Minuten",
      "seconds": "{n} Sekunden",
      "degrees": "{n}°",
      "people": "{n}",
      "latLon": "{lat}, {lon}",
      "latLonOn": "{lat}, {lon} ({world})",
      "north": "{n}° N",
      "south": "{n}° S",
      "east": "{n}° O",
      "west": "{n}° W"
    },
    "couldNotLook": "Ließ sich nicht berechnen",
    "nobodyKnows": "Das weiß niemand",
    "wouldNeed": "Es würde {wouldNeed} dauern.",
    "endedLine": "Seine Mission endete am {date}. Seine Ereignisse unten führen dorthin zurück.",
    "lastOrbitLine": "Die Mission endete am {date}. Die Karte zeichnet die letzte bekannte Bahn; der Ort darauf ist ungefähr.",
    "lastOrbitUnknownLine": "Die Mission endete am {date}. Die Karte zeichnet die zuletzt verfolgte Bahn; wo sich das Objekt darauf befindet, ist unbekannt.",
    "pathEndedLine": "Der Weg, den das JPL für dieses Objekt hat, endet am {date}. Seine Ereignisse unten führen dorthin zurück.",
    "pathBeginsLine": "Der Weg, den das JPL für dieses Objekt hat, beginnt am {date}. Seine Ereignisse unten führen dorthin zurück.",
    "elementsOutLine": "Keine Position für dieses Datum: Die Bahn ist nur etwa einen Monat um den {date} bekannt.",
    "notLaunchedLine": "Keine Position für dieses Datum: Der Start war {year}.",
    "actions": {
      "flyTo": "Hinfliegen",
      "flyToTitle": "Die Kamera zu diesem Objekt bewegen",
      "flyEnded": "Es endete am {date}. Wähle ein Ereignis seiner Mission, um dorthin zu gehen",
      "flyPathEnded": "Sein Weg endet am {date}. Wähle ein Ereignis seiner Mission, um dorthin zu gehen",
      "flyPathBegins": "Sein Weg beginnt am {date}. Wähle ein Ereignis seiner Mission, um dorthin zu gehen",
      "flyNowhere": "Für dieses Objekt gibt es im Moment keine Position",
      "seeFromHere": "Von hier aus ansehen",
      "seeFromHereTitle": "Von deinem eigenen Ort auf der Erde nach oben schauen",
      "follow": "Folgen",
      "followTitle": "Hinfliegen und es in der Mitte der Ansicht halten",
      "ride": "Mitfliegen",
      "rideShort": "Mitflug",
      "seeShort": "Ansehen",
      "postcard": "Postkarte",
      "share": "Teilen"
    },
    "micro": "{klass} · {regime}",
    "microKlass": {
      "planet": "Planet",
      "moon": "Mond",
      "dwarf": "Zwergplanet",
      "ourStar": "Stern",
      "exoplanet": "Exoplanet"
    },
    "regime": {
      "leo": "Niedriger Erdorbit",
      "meo": "Mittlerer Erdorbit",
      "geo": "Geostationärer Orbit",
      "heo": "Hoher Erdorbit",
      "inner": "Inneres Sonnensystem",
      "outer": "Äußeres Sonnensystem",
      "belt": "Asteroidengürtel",
      "beyondNeptune": "Jenseits des Neptun",
      "round": "Orbit: {world}",
      "passing": "Vorbeiflug: {world}",
      "inCon": "Sternbild {con}",
      "onWorld": "Ort: {world}",
      "centre": "Zentrum des Sonnensystems",
      "nearby": "Unter den nächsten"
    },
    "hero": {
      "label": "In drei Zahlen",
      "missing": "—",
      "million": "Millionen {u}",
      "billion": "Milliarden {u}",
      "captions": {
        "altitude": "{u} hoch",
        "away": "{u} entfernt",
        "toCentre": "{u} bis zu seinem Zentrum",
        "speed": "{u}",
        "period": "{u} pro Runde",
        "distanceFromSun": "{u} von der Sonne",
        "distanceFromEarth": "{u} von der Erde",
        "lightTime": "{u} je Richtung",
        "spin": "{u} für eine Drehung",
        "yearLength": "{u} für einen Umlauf um die Sonne",
        "brightness": "Größenklasse",
        "spectralType": "Sternklasse",
        "across": "{u} breit",
        "lightLeft": "{u} entfernt",
        "launched": "Tage im All",
        "fromYou": "{u} von dir",
        "heightAbove": "{u} hoch",
        "yearLong": "{u} für einen Umlauf um die Sonne, {y} Erdjahre",
        "lightFromSun": "{u}, bis sein Licht uns erreicht",
        "planetRadius": "{u} im Durchmesser",
        "planetMass": "{u} an Masse",
        "mass": "Masse in {u}",
        "other": "{u}"
      },
      "starClass": {
        "line": "{size}, {temp}",
        "temp": { "O": "blau", "B": "blauweiß", "A": "weiß", "F": "gelblich-weiß", "G": "gelb", "K": "orange", "M": "rot" },
        "size": { "V": "Stern in der Lebensmitte", "IV": "Unterriese", "III": "Riese", "II": "heller Riese", "I": "Überriese", "VI": "Unterzwerg", "none": "Stern" },
        "brownDwarf": "Brauner Zwerg",
        "whiteDwarf": "Weißer Zwerg",
      },
      "units": {
        "minutes": "Min.",
        "hours": "Std.",
        "days": "Tage",
        "seconds": "s",
        "milliseconds": "ms",
        "astronomical units": "AE",
        "light-years": "Lj",
        "years ago": "Lj",
        "million years ago": "Mio. Lj",
        "billion years ago": "Mrd. Lj",
        "months ago": "Lichtmonate"
      }
    },
    "sections": {
      "label": "Mehr dazu",
      "see": "Wann man es sehen kann",
      "path": "Sein Weg",
      "aboard": "Wer an Bord ist",
      "ridingOn": "Worauf es mitfliegt",
      "about": "Über dieses Objekt",
      "sources": "Quellen für diesen Eintrag",
      "placeGuessed": "Ort vermutet",
      "needsPlace": "braucht deinen Ort",
      "passAt": "{time} UTC"
    }
  },
  "sun": {
    "spots": "{n} Sonnenfleckengruppen sind gezeichnet, nach der Liste der NOAA vom {date}: jede als ein runder Fleck an ihrem gemeldeten Ort und in ihrer gemeldeten Größe, seither von der Drehung der Sonne weitergetragen.",
    "spotsOne": "Eine Sonnenfleckengruppe ist gezeichnet, nach der Liste der NOAA vom {date}: als ein runder Fleck an ihrem gemeldeten Ort und in ihrer gemeldeten Größe, seither von der Drehung der Sonne weitergetragen.",
    "spotsPaired": "{n} Sonnenfleckengruppen sind gezeichnet, nach der Liste der NOAA vom {date}, seither von der Drehung der Sonne weitergetragen. Bei {pairs} davon mit mehreren Flecken gibt es einen führenden Fleck im Westen und einen folgenden im Osten; der Abstand und die Aufteilung der Fläche auf die beiden sind illustrativ. Die übrigen sind je ein runder Fleck.",
    "spotsPairedOne": "Eine Sonnenfleckengruppe ist gezeichnet, nach der Liste der NOAA vom {date}, seither von der Drehung der Sonne weitergetragen: als ein führender Fleck im Westen und ein folgender im Osten. Der Abstand und die Aufteilung der Fläche auf die beiden sind illustrativ.",
    "regionsCredit": "Die Sonnenfleckengruppen von heute: NOAA Space Weather Prediction Center, Übersicht der Sonnenregionen",
    "flaresCredit": "Sonneneruptionen: NOAA Space Weather Prediction Center, bearbeitete Ereignisliste",
    "cmeCredit": "Koronale Massenauswürfe: NASA DONKI (Moon to Mars Space Weather Analysis Office und CCMC)"
  },
  "clouds": {
    "live": "Wolken: gesehen {when}, {ago}, im Infrarot von {satellites}, über NASA GIBS. Die kältesten Wolkenspitzen, wo Gewitter sind, sind höher und weißer gezeichnet als der Rest. Über Europa, Afrika, dem Indischen Ozean und den Polen, die keiner dieser Satelliten sieht, sind sie illustrativ.",
    "at": "um {time} UTC",
    "between": "zwischen {from} und {to} UTC",
    "atDated": "am {date} um {time} UTC",
    "betweenDated": "am {date} zwischen {from} und {to} UTC",
    "clockElsewhere": " Die Uhr steht auf {time} UTC am {date}; die Wolken bleiben so, wie dieses Bild sie sah.",
    "and": " und ",
    "illustrative": "Wolken: illustrativ. Das ist ein Bild eines vergangenen Tages, das langsam driftet; es ist nicht das Wetter von heute.",
    "illustrativeSaveData": "Wolken: illustrativ. Die heutigen Satellitenbilder werden bei einer Verbindung, die Daten spart, nicht geladen.",
    "illustrativeScrubbed": "Wolken: illustrativ, weil die Uhr mehr als 12 Stunden vom neuesten Satellitenbild entfernt ist, vom {date} um {time} UTC.",
    "gibsAcknowledgement": "Wir danken für die Nutzung von Bildern, die von den Diensten der NASA Global Imagery Browse Services (GIBS) bereitgestellt werden, einem Teil des NASA Earth Science Data and Information System (ESDIS).",
    "satelliteCredit": "Live-Wolken: Infrarotbilder von GOES-East und GOES-West, NOAA; Infrarotbilder von Himawari, Japan Meteorological Agency (JMA)."
  },
  "aurora": {
    "live": "Polarlicht: wo das Modell OVATION der NOAA es in der nächsten Stunde erwartet (seine Vorhersage für {time} UTC, erstellt {ago}), kein Foto. Die feinen Falten darin sind gezeichnet.",
    "liveNoFolds": "Polarlicht: wo das Modell OVATION der NOAA es in der nächsten Stunde erwartet (seine Vorhersage für {time} UTC, erstellt {ago}), kein Foto.",
    "waiting": "Polarlicht: Die Vorhersage der NOAA ist noch nicht eingetroffen.",
    "failed": "Polarlicht: Die Vorhersage der NOAA ließ sich gerade nicht lesen, deshalb wird keines gezeichnet.",
    "far": "Polarlicht: nicht gezeichnet, weil die Uhr mehr als drei Stunden von der neuesten Vorhersage der NOAA entfernt ist.",
    "saveData": "Polarlicht: Die Vorhersage der NOAA wird bei einer Verbindung, die Daten spart, nicht geladen.",
    "switchedOff": "Polarlicht: in den Ebenen ausgeschaltet.",
    "credit": "Polarlicht: Vorhersage mit dem Modell OVATION Prime des NOAA Space Weather Prediction Center (gemeinfrei).",
    "rightNow": "Polarlicht wahrscheinlich nahe den Polen",
    "rightNowReach": "Polarlicht wahrscheinlich bis {lat}° Breite",
    "rightNowValue": "Kp {kp}",
    "showMe": "Zum Polarlicht auf der Nachtseite fliegen"
  },
  "weather": {
    "lightning": {
      "live": "Blitze: etwa {n} Einschläge pro Minute dort, wo die Karte der NOAA reicht, in Amerika und über dem Pazifik (ihre Zählung bis {time}, {ago}). Wo und wie oft, ist gemessen; der Augenblick jedes Blitzes ist gezeichnet, und größer als in Wirklichkeit.",
      "quiet": "Blitze: fast keine dort, wo die Karte der NOAA reicht, in Amerika und über dem Pazifik (ihre Zählung bis {time}, {ago}).",
      "waiting": "Blitze: Die Karte der NOAA ist noch nicht eingetroffen.",
      "failed": "Blitze: Die Karte der NOAA ließ sich gerade nicht lesen, deshalb werden keine gezeichnet.",
      "away": "Blitze: nicht gezeichnet, weil die Uhr mehr als eine Stunde von der neuesten Karte der NOAA entfernt ist.",
      "off": "Blitze: auf diesem Gerät oder dieser Verbindung nicht geladen.",
      "reducedMotion": "Blitze: nicht gezeichnet, weil dieses Gerät weniger Bewegung wünscht.",
      "switchedOff": "Blitze: in den Ebenen ausgeschaltet.",
      "credit": "Blitze: Einschlagsdichte von NOAA nowCOAST, erstellt vom NWS Ocean Prediction Center aus den Bodennetzen NLDN und GLD360 (gemeinfrei)."
    },
    "worlds": {
      "jupiter": "Wetter: Die Bänder gleiten mit den Windgeschwindigkeiten aneinander vorbei, die von Hubble aus gemessen wurden, und der Große Rote Fleck dreht sich. Modellierte Bewegung: Keine Wolke ist dort gezeichnet, wo sie heute wirklich ist.",
      "saturn": "Wetter: Die Bänder bewegen sich mit den Windgeschwindigkeiten, die Cassini gemessen hat. Modellierte Bewegung, nicht die Wolken von heute. Das Sechseck am Nordpol ist an seinem gemessenen Ort gezeichnet; sein Aussehen ist illustrativ.",
      "venus": "Wetter: Die Wolkendecke dreht sich in etwa vier Tagen einmal herum, wie Venus Express gemessen hat, sechzigmal schneller als der Boden. Modellierte Bewegung, nicht die Wolken von heute.",
      "uranus": "Wetter: Die Luft treibt mit den Windgeschwindigkeiten herum, die von Keck und Gemini aus gemessen wurden. Modellierte Bewegung, nicht die Wolken von heute.",
      "neptune": "Wetter: Die Luft strömt mit den Windgeschwindigkeiten herum, die Voyager 2 gemessen hat, den schnellsten auf allen Planeten. Modellierte Bewegung, nicht die Wolken von heute.",
      "mars": "Wetter: Auf dem Mars ist {season}. Die Eiskappen und der Staub in seiner Luft, eine optische Tiefe von etwa {tau}, sind das, was diese Jahreszeit üblicherweise bringt: jahreszeitlich und illustrativ, nicht das Wetter von heute.",
      "titan": "Wetter: Die hellen Streifen im Norden stehen für die Methanwolken, die die Teleskope Webb und Keck dort im November 2022 und im Juli 2023 gesehen haben. Illustrativ: Wo die Wolken des Titan heute sind, ist nicht bekannt."
    },
    "also": {
      "venus": "Für das Auge ist die Venus fast einfarbig und so gezeichnet; die Bänder und das Y der Ultraviolettbilder fehlen, die schwachen Streifen sind illustrativ. Blitze auf der Venus wurden gemeldet und sind noch umstritten; es wird keiner gezeichnet.",
      "uranus": "Die helle Kappe über dem Nordpol ist echt: Ihre Helligkeit und Farbe, Breitengrad für Breitengrad, stammen aus Hubbles Karte vom Oktober 2025, und Hubble hat beobachtet, wie sie Jahr für Jahr heller wird, je näher der Nordsommer 2028 rückt.",
      "neptune": "Das dunkle Oval auf der künstlerischen Karte ist der Große Dunkle Fleck, den Voyager 2 im Jahr 1989 sah und der 1994 verschwunden war: illustrativ, in „Gemessen“ nicht gezeichnet. In „Film“ werfen Methan-Zirren Schatten, sechsmal breiter und höher gezeichnet als gemessen; jeder Streifen stammt von uns."
    },
    "flashes": {
      "jupiter": "Auf seiner Nachtseite stehen seltene Lichtblitze für die Blitze, die Juno gefunden hat, die meisten weit im Norden: Die Breitengrade sind gemessen, jeder Lichtblitz ist illustrativ und größer als in Wirklichkeit gezeichnet.",
      "saturn": "Auf seiner Nachtseite stehen seltene Lichtblitze bei 36 Grad Süd für die Blitze, die Cassini dort 2009 fotografiert hat: illustrativ und größer als in Wirklichkeit, und derzeit hält nichts danach Ausschau."
    },
    "seasons": [
      "Frühling im Norden",
      "Sommer im Norden",
      "Herbst im Norden",
      "Winter im Norden"
    ]
  },
  "drawing": {
    "orbitLine": "Die Linie ist ein Umlauf voraus, berechnet aus denselben Bahnelementen wie der Punkt.",
    "orbitLineYear": "Die Linie ist das kommende Jahr seines Weges, berechnet aus denselben Bahnelementen wie der Punkt.",
    "orbitLineWhole": "Die Linie ist seine ganze Bahn um die Sonne, berechnet aus denselben Bahnelementen wie der Punkt.",
    "orbitLinePassage": "Die Linie ist sein einmaliger Durchgang durchs Sonnensystem, hinein und wieder hinaus, berechnet aus denselben Bahnelementen wie der Punkt.",
    "variant": "gezeichnet nach veröffentlichten Maßen für {name}",
    "family": "gezeichnet als {name} – die Grundform und die Höhe der Familie, nicht genau diese Version",
    "generic": "gezeichnet als allgemeine Rakete; für {name} haben wir keine Maße",
    "genericUnnamed": "gezeichnet als allgemeine Rakete; für dieses Fahrzeug haben wir keine Maße",
    "disputed": "die Quellen sind sich über seine Höhe nicht einig ({disputed})",
    "objectVariant": "gezeichnet nach veröffentlichten Maßen für {name}",
    "objectModel": "gezeichnet nach einem veröffentlichten Modell von {name}",
    "padEmpty": "die Startrampe ist ein gemessener Ort; {name} wird nur um die aufgeführten Starts herum darauf gezeichnet",
    "objectMapped": {
      "dawn": "seine Oberfläche ist das Schwarz-Weiß-Mosaik der Raumsonde Dawn, in einem von uns gewählten Grau getönt; die Schatten in seinen Kratern sind die, die Dawn fotografiert hat, und wandern hier nicht mit der Sonne"
    },
    "objectFamily": "gezeichnet als {name} – die Art von Ding, nicht genau dieses",
    // b200-m2-buses: begin
    "objectBus": "Bus: {bus} ({source}). Mit einem Ersatz-Bus gezeichnet.",
    // b200-m2-buses: end
    "objectOwn": "gezeichnet als {name}",
    "objectMade": {
      "images": "Form aus Fotos gebaut; Proportionen ungefähr",
      "render": "Form nach einer künstlerischen Darstellung gebaut; Proportionen ungefähr",
      "dimensions": "Form aus veröffentlichten Maßen und Bildern gebaut; Einzelheiten vereinfacht",
      // b200-m4-buses: begin -- a geostationary bus built here from published sizes and the maker's renders (registry/geo-buses.yaml `made: renders`), machine-drafted
      "renders": "Form aus veröffentlichten Maßen und Darstellungen des Herstellers gebaut; Einzelheiten geschätzt",
      // b200-m4-buses: end
      // models-milcom-7: an illustrative form of ours (registry kind: illustrative, origin: built; data/familyroutes.js made 'form', always generic)
      "form": "veranschaulichende Form; kein Bild davon ist veröffentlicht"
    },
    "objectWas": {
      "hitomi": "ganz gezeigt, so wie im Februar 2016 gestartet; fünf Wochen später brach es auseinander, und was hier verfolgt wird, ist sein Hauptkörper ohne die Solarflügel",
      "envisat": "in ruhiger Lage gezeigt, die Instrumente zur Erde gerichtet, so wie es flog, als es noch arbeitete; es ist seit 2012 tot, und niemand steuert es",
      "ers1": "in ruhiger Lage gezeigt, die Instrumente zur Erde gerichtet, so wie es flog, als es noch arbeitete; seine Mission endete 2000, und niemand steuert es"
    },
    "sitePlace": "aus der Nähe und bei Tag ist der Boden ringsum (der Hof oder das Startvorfeld, die Straße, die Hügel) illustrativ: die Art Landschaft, in der es steht, kein Bild des Ortes",
    "attitude": {
      "lead": "wohin es zeigt, ist modelliert, nicht gemessen: {rule}",
      "rules": {
        "nadir": "eine Seite zur Welt unter ihm, die Solarflügel zur Sonne gedreht",
        "geo": "eine Seite zur Erde, die Solarflügel in Nord-Süd-Richtung",
        "lvlh": "immer dieselbe Seite nach unten und dasselbe Ende voraus, die ganze Runde lang",
        "sun": "eine Seite zur Sonne, der Blick auf eine feste Stelle am Himmel",
        "earth": "die Antennenschüssel auf die Erde gerichtet",
        "spin": "die Antennenschüssel auf die Erde gerichtet, um diese Achse drehend"
      }
    },
    "objectGeneric": "gezeichnet als allgemeines Objekt; für {name} haben wir keine Form",
    "classShape": {
      "satellite": "ein allgemeiner Satellit",
      "station": "eine allgemeine Raumstation",
      "debris": "ein Trümmerstück",
      "rocket": "eine allgemeine Rakete",
      "probe": "eine allgemeine Sonde",
      "telescope": "ein allgemeines Teleskop",
      "asteroid": "ein allgemeiner Asteroid",
      "dwarf": "ein schlichter runder Körper in seiner gemessenen Größe",
      "comet": "ein allgemeiner Komet",
      "site": "ein allgemeiner Ort am Boden",
      "star": "ein Lichtpunkt, in seiner Größe danach bemessen, wie hell er von deinem Ort aus aussieht",
      "exoplanet": "eine Markierung an seinem Stern – die Bahn selbst ist viel zu klein zum Zeichnen",
      "dso": "ein weiches Leuchten, wie es seiner Art entspricht, in seiner gemessenen Entfernung und so breit, wie es gemessen wird; das Muster darin ist illustrativ, und seine wahre Form wird nicht gezeichnet",
      "exotic": "ein Ring in seiner gemessenen Entfernung; ein Schwarzes Loch hat keine Form, die man zeichnen könnte, und ein Pulsar ist viel zu klein",
      "exoticStar": "ein Ring in seiner gemessenen Entfernung; der Stern selbst ist in diesem Maßstab ein Punkt"
    },
    "storm": "gezeichnet als Markierung an seinem Zentrum; der Sturm selbst ist die Wolke darum herum",
    "feature": "ein benannter Ort: Gezeichnet ist hier nur eine Markierung an seinem Zentrum, gesetzt nach der genannten Quelle; der Boden darunter ist die Karte selbst", // 0077 W3-d
    "objectSpin": { "spin": "er dreht sich um seinen gemessenen Pol mit der gemessenen Geschwindigkeit; welche Seite gerade zur Sonne zeigt, ist keine Vorhersage", "pair": "beide drehen sich um ihren gemessenen Pol mit den gemessenen Geschwindigkeiten, und Dimorphos umkreist ihn in dem Abstand und der Zeit, die nach dem Einschlag von DART gemessen wurden; wo er auf dieser Bahn steht, ist illustrativ", "comet": "er dreht sich um seinen gemessenen Pol mit der 2014 gemessenen Geschwindigkeit, die die Sonne seither bei jedem Vorbeiflug um einige Minuten verändert hat; welche Seite der Sonne in diesem Moment zugewandt ist, ist keine Vorhersage", "still": "er ist in der Ausrichtung seines Radarmodells gezeichnet und dreht sich hier nicht: Das Modell gibt nicht an, wo seine Drehachse liegt", "moonSpin": "er zeigt Saturn immer dieselbe Seite und dreht sich einmal pro Umlauf um den Pol, den die Konstanten der IAU für ihn angeben; welche Seite gerade zur Kamera zeigt, ist das Ergebnis dieser Formel, keine Vorhersage", "moonStill": "er ist in der Ausrichtung seines Modells gezeichnet und dreht sich hier nicht: In den Konstanten, die diese App liest, sind für ihn kein stetiger Pol und keine Drehrate angegeben" }, // 0077 W3-d 0079 B2
    "objectSeen": { "osirisrex": "die Form ist die von OSIRIS-REx, aus den Messungen seines Laseraltimeters über die ganze Oberfläche; die Felsblöcke und der Grat sind gemessen", "donj": "die Form ist aus Lucys Bildern durch Stereophotogrammetrie und durch Anpassen seines Umrisses gebaut; die Seite, die Lucy nicht gesehen hat, stammt aus der Anpassung", "arrokoth": "die Bilder von New Horizons decken die Seite ab, an der die Sonde vorbeiflog; die andere Seite ist erschlossen, nicht fotografiert, und die Farbe ist seine Albedokarte in einem roten Ton", "radar": "die Form ist aus Radarechos gebaut, nicht aus Bildern: Ihr Umriss ist gemessen, ihre feinsten Einzelheiten sind es nicht", "comet": "die Form ist die von Rosetta, aus mehr als 20 000 Bildern über zwei Jahre, und die ganze Oberfläche ist abgedeckt", "cassini": "die Form ist aus Cassinis Bildern gebaut und typischerweise auf deutlich weniger als einen halben Kilometer genau; was Cassini nicht gesehen hat, stammt aus der Anpassung, nicht aus Fotos" }, // 0079 B1 0079 B2
    "objectRelief": "das Modell ist vereinfacht, und das feine Relief darauf ist das des vollständigen Modells, in die Oberfläche eingebrannt", // 0079 B1
    "worldFlat": "gezeichnet als schlichte Kugel: Eine Oberflächenkarte von {name} gibt es hier nicht, und die eine Farbe ist aus veröffentlichten Beschreibungen gewählt, nicht gemessen",
    "worldFlatIrregular": "gezeichnet als schlichte Kugel von der Größe seines mittleren Radius: Eine Oberflächenkarte von {name} gibt es hier nicht, die eine Farbe ist aus veröffentlichten Beschreibungen gewählt, nicht gemessen, und {name} ist in Wirklichkeit ein klumpiger Felsbrocken, dessen wahre Form nicht gezeichnet wird",
    "worldFlatShaped": "gezeichnet in seiner gemessenen Form und in einer Farbe: Eine Oberflächenkarte von {name} gibt es hier nicht, und die Farbe ist aus veröffentlichten Beschreibungen gewählt, nicht gemessen",
    "worldShaped": "gezeichnet in seiner gemessenen Form",
    "worldMap": {
      "tinted": "seine Oberfläche ist ein Schwarz-Weiß-Mosaik, in einer aus veröffentlichten Beschreibungen gewählten Farbe getönt",
      "toned": "seine Farben stammen aus Infrarot-, Grün- und Ultraviolettbildern, abgeschwächt in Richtung dessen, was ein Auge sehen würde",
      "redblue": "seine Farben stammen aus den Rot- und Blaubildern von New Horizons, mit Grün genau zwischen beiden und der Farbe um die Hälfte verstärkt; die Teile, die nur in Schwarz-Weiß fotografiert wurden, bekommen die Durchschnittsfarbe der Karte",
      "enhanced": "seine Farben sind die von der NASA veröffentlichten, zusammengesetzt aus drei Farbfiltern von New Horizons, keiner davon grün: Das sind verstärkte Farben, kräftiger als das, was ein Auge sähe, und nicht dasselbe",
      "balanced": "seine Farben stammen aus Orange-, Grün- und Blaubildern, auf seine veröffentlichte Farbe abgestimmt und abgeschwächt in Richtung dessen, was ein Auge sehen würde",
      "infrared": "seine Oberfläche ist eine Nahinfrarot-Karte, die durch den Dunst hindurch gemacht wurde, getönt und weichgezeichnet; im sichtbaren Licht verbirgt der Dunst den Boden",
      "natural": "seine Farben sind natürliche Farben, aus dem roten und blauen Licht, das die Farbkamera von New Horizons gemessen hat, mit Grün, für das sie keinen Filter hatte, zwischen beiden geschätzt, zweieinhalbmal so kräftig wie die der Kamera, so wie die Bilder der NASA in natürlichen Farben ihn zeigen", // 0078 r14-pluto
      "matched": "seine Farben gehen vom roten und blauen Licht aus, das die Farbkamera von New Horizons gemessen hat, mit Grün, für das sie keinen Filter hatte, zwischen beiden geschätzt, und sind dann Ton für Ton an das eigene Farbbild der NASA von dieser Seite (PIA19952) angeglichen: kräftiger als die der Kamera, so wie die NASA es veröffentlicht hat" // 0078 r14-pluto
    },
    "worldCoverage": {
      "miranda": "nur die südliche Hälfte wurde fotografiert, 1986 von Voyager 2; der Rest bleibt schlicht, nicht geraten",
      "ariel": "nur die südliche Hälfte wurde fotografiert, 1986 von Voyager 2; der Rest bleibt schlicht, nicht geraten",
      "umbriel": "nur die südliche Hälfte wurde fotografiert, 1986 von Voyager 2; der Rest bleibt schlicht, nicht geraten",
      "titania": "nur die südliche Hälfte wurde fotografiert, 1986 von Voyager 2; der Rest bleibt schlicht, nicht geraten",
      "oberon": "nur die südliche Hälfte wurde fotografiert, 1986 von Voyager 2; der Rest bleibt schlicht, nicht geraten",
      "triton": "Voyager 2 hat 1989 einen Teil fotografiert; der Rest bleibt schlicht, nicht geraten",
      "pluto": "der ferne Süden lag in Winterdunkelheit, als New Horizons 2015 vorbeiflog: Der Boden dort ist modelliert, eine schwache Textur in den Farben des Landes darüber, kein Foto", // 0078 r14-pluto
      "charon": "der ferne Süden lag in Winterdunkelheit, als New Horizons 2015 vorbeiflog: Der Boden dort ist modelliert, eine schwache Textur in den Farben des Landes darüber, kein Foto" // 0078 r14-pluto
    },
    "worldLit": "beleuchtet, wie eine Kamera es zeigen würde, die auf sein eigenes Sonnenlicht belichtet ist",
    "worldLight": "von weit weg ist es ein Licht in seiner berechneten Helligkeit: Das Leuchten ist die Art, wie eine Kamera einen Punkt aufzeichnet, der zu hell ist, um aufgelöst zu werden",
    "exoticDeparture": {
      "pulseSlowed": "sein Blinken ist {n}-mal langsamer gezeichnet, als es sich dreht, damit ein Auge ihm folgen kann",
      "pulseTrue": "sein Blinken ist so schnell gezeichnet, wie es sich dreht",
      "beams": "zwei schmale Strahlen kreisen mit jeder Umdrehung wie die eines Leuchtturms: Form, Breite und Neigung sind illustrativ",
      "beamsAxis": "zwei schmale Strahlen kreisen um seine Drehachse, deren Richtung aus dem Ring aus Röntgenlicht um ihn gemessen ist (Ng und Romani 2008); ihre Breite und Neigung zu dieser Achse sind illustrativ",
      "portrait": "solange dieser Steckbrief offen ist, wird an seinem Ort ein Modell gezeichnet, viel größer, als es von hier aus aussähe: Schatten und gebogenes Licht, wie seine Masse sie macht, die Scheibe modelliert",
      "sstars": "die Sterne, die es umkreisen, werden auf ihren gemessenen Bahnen gezeichnet, sobald man sich ihm auf etwa ein Lichtjahr nähert: 39 davon (S2 nach GRAVITYs Fit, die übrigen nach Gillessen u. a., 2017), jeder dort, wo ihn die Uhr auf seiner Bahn hinstellt; ihre Größen und Farben sind illustrativ, und das Bild des Lochs weicht vor ihnen zurück"
    },
    "worldDeparture": {
      "earth": "auf einem größeren Bildschirm stammen seine Berge aus den ETOPO-2022-Höhen der NOAA, {relief}-mal steiler gezeichnet, als sie sind, damit eine tiefstehende Sonne sie zeigt; das Leuchten der Luft um seinen Rand ist {air}-mal höher gezeichnet, als die Luft ist; aus niedriger Umlaufbahn stehen auf einem größeren Bildschirm seine Wolken zum Horizont hin und unter einer tiefstehenden Sonne auf, {clouds}-mal dicker gezeichnet, als sie sind, damit man ihre Neigung, ihre langen Schatten und das letzte Licht auf ihren Spitzen sehen kann (im Aussehen „Gemessen“ in ihrer wahren Dicke), die Höhe jeder Spitze aus ihrer gemessenen Temperatur, wo das heutige Bild sie abdeckt, und sonst aus der Helligkeit der Wolkenkarte",
      "mercury": "auf einem größeren Bildschirm stammt sein Relief aus dem Höhenmodell von MESSENGER, {steep}-mal steiler gezeichnet als gemessen, damit Kraterränder das Licht fangen",
      "pluto": "sein heller und dunkler Boden ist mit dem {plutoContrast}-fachen Kontrast des Kamerabilds gezeichnet, näher an den gemessenen Albedos; die Seite, die New Horizons nur von weitem sah, ist auf ihre eigene Schärfe weichgezeichnet; auf einem größeren Bildschirm stammt sein Relief aus den Stereohöhen von New Horizons, wo es welche gibt, {plutoSteep}-mal steiler gezeichnet als gemessen; der dünne blaue Dunst an seinem Rand ist als Schimmer gezeichnet, am hellsten gegen die Sonne; seine Stärke ist gewählt", // 0078 r14-pluto
      "mars": "auf einem größeren Bildschirm stammt sein Relief aus den Höhen, die der Laserhöhenmesser von Mars Global Surveyor gemessen hat, {mola}-mal steiler und höher gezeichnet, als sie sind, damit eine tiefstehende Sonne sie zeigt: Die Schatten, die der Olympus Mons und die Canyonwände werfen, sind um denselben Faktor zu lang.",
      "venus": "das Leuchten um seinen Rand und über seine Tagseite hinaus steht für einen tiefen Dunst; wie dick er gezeichnet ist und wie weit er reicht, ist illustrativ; seine Wolken sind so gezeichnet, wie ein Auge sie sieht, als blasse cremefarbene Scheibe mit Streifen, deren Kontrast der {uv}-fache der Künstlerkarte ist, von der sie ausgehen, in beiden Aussehen; wo die schwachen Streifen liegen, ist illustrativ, und die kräftigen Bänder und das Y, die Ultraviolettkameras sehen, sind nicht gezeichnet; sein Boden ist per Radar als Relief aus Magellans Höhenmesser gezeichnet, {ground}-mal steiler und höher als gemessen",
      "neptune": "im Aussehen „Film“ sind die fünf Bögen seines äußeren Rings so gezeichnet, wie Voyager 2 sie 1989 sah, und laufen mit ihrer gemessenen Geschwindigkeit herum; wo sie heute im Ring sind, wird nicht berechnet, und zwei von ihnen sind seither verblasst oder gewandert",
      "saturn": "seine Bänder sind mit dem {contrast}-fachen Kontrast seiner Karte gezeichnet, eine Anpassung von uns; „So sah Hubble es“ ist nicht angepasst; auf einem größeren Bildschirm und aus der Nähe liegen die Ringlets und Lücken seiner Ringe dort, wo Cassini sie 2008 im Licht eines Sterns gemessen hat, über die Karte gelegt, und im Aussehen „Film“ ist aus noch größerer Nähe das Funkeln der Körner gezeichnet; innerhalb weniger Kilometer von den Ringen entfernt sind auf einem größeren Bildschirm im Aussehen „Film“ ihre größten Teilchen, zwei bis fünf Meter groß, als Eiskugeln gezeichnet: Wie viele es sind und wie groß, folgt der gemessenen Verteilung der Größen und der optischen Tiefe der Ringe, aber die Lage jedes einzelnen und die Klumpen im A-Ring sind illustrativ, und sie sind ruhend gezeichnet, als würdest du mit ihnen mitfliegen",
      "titan": "knapp über seinem Dunst, etwa 500 km hoch, ist eine dünne, abgelöste Dunstschicht dort gezeichnet, wo Cassini sie 2005 bis 2007 sah; sie sank und verblasste in den Jahren danach, und wo sie jetzt ist, ist nicht bekannt"
    },
    "worldEarthshine": "seine dunkle Seite leuchtet im Erdschein, im eigenen Licht der Erde, {n}-mal heller gezeichnet, als diese Kamera es einfangen würde, etwa so, wie das Auge es sieht",
    "worldAir": "seine Luft ist {n}-mal dicker gezeichnet, als sie ist, damit sie in dieser Größe zu sehen ist, und die Farbe seines Dunstes ist illustrativ",
    "worldAirTrue": "sein Dunst ist in seiner gemessenen Höhe gezeichnet, und seine Farbe ist illustrativ",
    "worldRings": "seine Ringe liegen in ihren gemessenen Abständen, {w}-mal breiter und viel heller gezeichnet, als sie sind, damit man sie sieht: Die echten sind Fäden, so dunkel wie Holzkohle, und vor dem dunklen Himmel wären sie kaum zu sehen",
    "worldRingsDense": "seine Ringe liegen in ihren gemessenen Abständen, {w}-mal breiter, {d}-mal undurchsichtiger und viel heller gezeichnet, als sie sind, damit man sie sieht: Die echten sind schwache Fäden, so dunkel wie Holzkohle, und vor dem dunklen Himmel wären sie kaum zu sehen",
    "worldSun": "es wird weiß gezeichnet, wie ein Auge es sieht, nicht in dem Orange, mit dem viele Fotos es färben: Seine Karte ist die des Herausgebers, auf Weiß gebracht, mit nur einer schwachen Sprenkelung; aus der Nähe verdunkelt und rötet sich sein Rand, so wie ein Modell seiner Atmosphäre es verlangt; die Körnung steht für seine brodelnde Oberfläche: Ihre Zellen entstehen, werden heller und verblassen, wie es echte Granulen tun, gröber gezeichnet, als sie sind (aus ganz großer Nähe in ihrer wahren Größe) und viel schneller, und das helle Netz zum Rand hin ist illustrativ; aus ganz großer Nähe weicht die fotografierte Karte dieser gezeichneten Oberfläche, die ebenfalls illustrativ ist; die Korona ist illustrativ und viel heller gezeichnet, als sie ist, damit man sie sehen kann; die Schleifen und Hecken an seinem Rand stehen dort, wo die aktiven Regionen der NOAA nahe am Rand liegen, und ihre Formen und Höhen sind illustrativ; die Sterne daneben sind verblasst, weil sein Gleißen sie vor jeder Kamera verbirgt",
    "worldMosaic": "Unter der Kamera jetzt: {title}, hier mit etwa {res} pro Pixel gezeichnet.",
    "worldMosaicDetail": "Unter der Kamera jetzt: {title}; damit wird die Farbkarte auf etwa {res} pro Pixel geschärft.",
    "worldRelief": "Sein Relief stammt aus {title}: einer Zeichnung der Hänge unter einem festen Licht. Die Hänge entlang dieses Lichts werden von der Sonne, wo sie jetzt steht, neu beleuchtet, {n}-mal steiler als gemessen; Hänge quer dazu werden nicht gezeichnet.",
    "worldReliefTrue": "Sein Relief stammt aus {title}: einer Zeichnung der Hänge unter einem festen Licht. Die Hänge entlang dieses Lichts werden von der Sonne, wo sie jetzt steht, neu beleuchtet; Hänge quer dazu werden nicht gezeichnet.",
    "worldReliefBaked": "Seine Hügel sind unter einem festen Licht in diese Karte hineingeschattet, nicht von der Sonne, wo sie jetzt steht.",
    "mount": "wo wir es am Modell anbringen, ist unsere eigene Anordnung, und es ist viel größer gezeichnet, als es ist – in wahrer Größe wäre es zu klein, um es zu sehen"
  },
  "padDrawing": {
    "padNight": "nachts steht sie im Dunkeln, darum zeigt Hinfliegen die ganze Erde und den Rand des Tageslichts, nicht die Rakete aus der Nähe. Eine echte Rampe wird mit Scheinwerfern beleuchtet; hier wird nur Sonnenlicht gezeichnet, und Anleuchten zeigt das Modell mit unserer Lampe"
  },
  "trip": {
    "notEnoughStops": "Nur {count} der Stationen dieser Reise lassen sich gerade finden, und sie braucht {min}.",
    "heldBody": "Diese Station ließ sich gerade nicht finden. Alles andere auf der Reise funktioniert weiter.",
    "heldTitle": "Diese Station ließ sich nicht finden",
    "stopOf": "Station {n} von {count}",
    "planning": "Es wird berechnet, was gezeigt werden kann …",
    "shape": "{count} Stationen · {mins} Min.",
    "shapeOneMinute": "{count} Stationen · 1 Min.",
    "startTitle": "Diese Reise fliegen",
    "nextEventLine": "Als Nächstes: {date}",
    "introStart": "Los",
    "introSkip": "Jetzt nicht",
    "introMicro": "Geführte Reise",
    "stopsLabel": "Stationen",
    "startAtTitle": "Die Reise bei Station {n} beginnen",
    "droppedOne": "Eine Station lässt sich heute nicht zeigen und ist oben nicht mitgezählt.",
    "droppedMany": "{n} Stationen lassen sich heute nicht zeigen und sind oben nicht mitgezählt.",
    "clockClamped": "Die Zeit wurde für diese Reise auf normale Geschwindigkeit zurückgesetzt.",
    "clockMoves": "Diese Reise verstellt die Uhr. Beim Verlassen wird sie zurückgestellt.",
    "clockRestored": "Beim Verlassen wird die Uhr dorthin zurückgestellt, wo du sie hattest.",
    "stopTimeNow": "Jetzt gezeigt",
    "stopTimeAt": "Gezeigt: {when}",
    "stopTimeRate": "Gezeigt: {when}, läuft {rate}",
    "stopTimePaused": "Gezeigt: {when}, angehalten, solange die Reise pausiert",
    "shownAtUtc": "{when} UTC",
    "eclipseLine": "Schatten aus den Positionen von Mond und Sonne berechnet; die Zeitangaben von Astronomy Engine, auf etwa eine Minute genau. Die dünnen Linien und das blasse Band markieren die Ränder des Schattens und den Weg seines Kerns: Linien auf einer Karte, kein Licht.",
    "eclipseLineLatched": "Der Schatten wird auf diesem Gerät nicht gezeichnet; die Zeitangabe stimmt.",
    "eclipseColour": "Die Farbe ist eine Illustration; der Schatten ist berechnet.",
    "orbitsLine": "Planeten größer als in Wirklichkeit gezeichnet, als Punkte; ihre Orte und Bahnen sind berechnet.",
    "moonPathLine": "Die Erde und der Mond sind größer als in Wirklichkeit gezeichnet, als Punkte, jeweils auf der Seite beleuchtet, die der Sonne zugewandt ist. Der Ort des Mondes und seine Bahn sind berechnet.",
    "systemLine": "Größen und Bahnen aus dem NASA Exoplanet Archive; die Farben und die Neigung der Bahnen sind illustrativ.",
    "systemLineGuessed": "Größen und Bahnen aus dem NASA Exoplanet Archive; die Farben, die Orte der Planeten auf ihren Bahnen und die Neigung der Bahnen sind illustrativ.",
    "systemPhaseUnknown": ", die Orte der Planeten auf ihren Bahnen",
    "rateWords": {
      "10": "zehnmal schneller als in Wirklichkeit",
      "60": "eine Minute pro Sekunde",
      "600": "zehn Minuten pro Sekunde",
      "3600": "eine Stunde pro Sekunde",
      "36000": "zehn Stunden pro Sekunde",
      "525600": "ein Tag in jeder Sechstelsekunde"
    },
    "rateGeneric": "{n}-mal schneller als in Wirklichkeit",
    "yourPlace": "Dein Ort",
    "observerSet": "Dein Ort: {place}, von dir festgelegt.",
    "observerDevice": "Dein Ort: in der Nähe dessen, was dein Gerät als deinen Standort angibt.",
    "observerGuess": "Dein Ort ist eine Vermutung anhand der Zeitzone deiner Uhr: {place}. Lege ihn unter „Wo du bist“ fest, dann wird er genauer.",
    "needsPlace": "Braucht einen Ort. Lege zuerst fest, wo du bist.",
    "early": "Früher Zugang für Pro bis {date}, danach kostenlos für alle.",
    "stationFromYou": "Gerade ist sie {km} km von dir entfernt.",
    "drawnAtClassSize": "Das Modell wird unabhängig von der Entfernung {px} Pixel breit gezeichnet; die echte Station wäre ein heller Punkt.",
    "passNight": "Bei diesem Überflug wird sie von der Sonne beleuchtet, vor dunklem Himmel: Du könntest sie sehen, wenn das Wetter mitspielt.",
    "passDay": "Diesen Überflug würdest du nicht sehen: Dein Himmel ist zu hell, oder die Station liegt im Schatten der Erde.",
    "lookMoonUp": "Der Mond ist zu {pct} % beleuchtet, {alt}, im {az}.",
    "lookMoonDown": "Der Mond steht zu dieser Stunde unter deinem Horizont. Er geht um {time} auf.",
    "lookMoonDownNoRise": "Der Mond steht zu dieser Stunde unter deinem Horizont.",
    "lookWorldUp": "{name} steht {alt}, im {az}.",
    "lookWorldDown": "{name} steht zu dieser Stunde unter deinem Horizont.",
    "lookPlanet": "Der hellste Planet am Himmel ist zu dieser Stunde {name}: {alt}, im {az}.",
    "lookNoPlanet": "Zu dieser Stunde steht kein Planet am Himmel, den du mit bloßem Auge sehen könntest. Die Ansicht blickt dorthin, wo sie vorbeikommen werden.",
    "lookStar": "Der hellste Stern am Himmel ist zu dieser Stunde {name}: {alt}, im {az}.",
    "lookFigure": "Zu dieser Stunde am besten zu sehen: {name}, {alt}, im {az}.",
    "lookNoFigure": "Keine der bekannten Sternfiguren steht zu dieser Stunde günstig.",
    "lookNoPass": "In der nächsten Woche wurde kein Überflug der Station über deinem Ort gefunden.",
    "lookDaylight": "Dein Himmel ist zu dieser Stunde nicht dunkel, deshalb gibt es noch nichts herauszusuchen.",
    "lookMilkyWay": "Die Ansicht blickt zur Milchstraße, dorthin, wo sie durch {name} verläuft, {alt}, im {az}. Die drei Himmel sind ein Modell einer durchschnittlichen klaren Nacht.",
    "lookNoMilkyWay": "Die Milchstraße steht zu dieser Stunde tief an deinem Horizont, deshalb blickt die Ansicht stattdessen hoch an den Himmel.",
    "lookShower": "Der nächste Meteorstrom ist {name}, am besten um den {date}.",
    "lookShowerUp": "Sein Radiant steht zu dieser Stunde {alt}, im {az}.",
    "lookShowerDown": "Sein Radiant steht zu dieser Stunde unter deinem Horizont; die Ansicht blickt dorthin, wo er aufgehen wird.",
    "lookShowerRate": "Im Maximum, von einem dunklen Ort aus und bei hohem Radianten: etwa {rate} Meteore pro Stunde.",
    "lookShowerMoon": {
      "dark": "Der Mond ist in dieser Nacht zu {pct} % beleuchtet, der Himmel bleibt also dunkel.",
      "some": "Der Mond ist in dieser Nacht zu {pct} % beleuchtet und verdeckt einige der schwachen Meteore.",
      "bright": "Der Mond ist in dieser Nacht zu {pct} % beleuchtet und verdeckt alle bis auf die hellen Meteore."
    },
    "approachNext": "Als Nächstes in der Tabelle des NASA JPL: {name}, am {date}, in {ld}-facher Mondentfernung.",
    "approachNextFar": "Als Nächstes in der Tabelle des NASA JPL: {name}, am {date}.",
    "approachNone": "Die Tabelle des NASA JPL zu nahen Vorbeiflügen wurde nicht geladen, deshalb wird kein nächster Vorbeiflug genannt.",
    "satellitesCount": "{n} aktive Satelliten in dem Katalog, den diese Seite von CelesTrak geladen hat, davon {starlink} von Starlink.",
    "satellitesLoading": "Der Katalog lädt noch; die Zahl erscheint, sobald er da ist.",
    "portraitLine": "Ein Modell, nicht das Foto: Der Schatten und der Lichtring, der um das Schwarze Loch gebogen wird, sind so, wie seine Masse sie macht, die leuchtende Scheibe ist modelliert, und die Sterne dahinter werden nicht gebogen. Es ist viel größer gezeichnet, als es von hier aus aussähe; der Ort ist gemessen. Das Foto des Event Horizon Telescope steht auf seinem Steckbrief: {credit} · {licence}.",
    "tonightUp": "Von {place} aus heute Nacht: am Himmel von {begin} bis {end}, am höchsten um {time}, {alt}, im {az}.",
    "tonightGlare": "Von {place} aus heute Nacht: {name} ist zu nah an der Sonne, um gesehen zu werden.",
    "tonightDown": "Von {place} aus heute Nacht: {name} steht nicht über dem Horizont, solange der Himmel dunkel ist.",
    "frameLabel": "geführte Reise",
    "stopRole": "Station",
    "liveLabel": "Station {n} von {count}: {title}",
    "stopMicro": "Station {n} von {count}",
    "progressShort": "{n} / {count}",
    "pause": "Pause",
    "pauseTitle": "Pause (Leertaste)",
    "play": "Abspielen",
    "resume": "Weiter",
    "resumeTitle": "Zur Station zurückfliegen und weitermachen (Leertaste)",
    "back": "Vorige Station",
    "backTitle": "Vorige Station (←)",
    "next": "Nächste Station",
    "nextTitle": "Nächste Station (→)",
    "replay": "Nochmal",
    "replayTitle": "Diese Bewegung noch einmal fliegen (R)",
    "share": "Teilen",
    "shareTitle": "Einen Link zu dieser Station teilen",
    "collapse": "Ausblenden",
    "collapseTitle": "Den Steckbrief ausblenden und zuschauen (C)",
    "expand": "Einblenden",
    "expandTitle": "Den Steckbrief zurückholen (C)",
    "soundOn": "Ton",
    "volume": "Lautstärke",
    "volumeTitle": "Lautstärke von Musik, Geräuschen und Stimme",
    "volumeValue": "{pct} Prozent",
    "voiceWill": "Eine Stimme liest dies vor. Sie ist synthetisch.",
    "voiceCan": "Eine synthetische Stimme kann dies vorlesen: „Stimme“ drücken.",
    "soundOnTitle": "Musik und Geräusche sind an: ausschalten (M)",
    "soundOffTitle": "Musik und Geräusche sind aus: einschalten (M)",
    "voice": "Stimme",
    "voiceOnTitle": "Eine synthetische Stimme liest jede Station vor: ausschalten und die Musik behalten (V)",
    "voiceOffTitle": "Jede Station von einer synthetischen Stimme vorlesen lassen (V)",
    "present": "Präsentieren",
    "presentTitle": "Diese Reise einem Raum voller Leute zeigen: große Schrift, keine Bereiche, du drückst „Nächste Station“",
    "presentOffTitle": "Den Präsentationsmodus verlassen und die Bereiche zurückbringen",
    "presentAuto": "Automatisch",
    "presentAutoOffTitle": "Jede Station wartet auf „Nächste Station“: die Reise von allein weiterlaufen lassen (A)",
    "presentAutoOnTitle": "Die Reise läuft von allein weiter: jede Station auf „Nächste Station“ warten lassen (A)",
    "fullScreen": "Vollbild",
    "fullScreenTitle": "Den ganzen Bildschirm füllen (F)",
    "fullScreenOffTitle": "Das Vollbild verlassen (F)",
    "leave": "Verlassen",
    "leaveTitle": "Die Reise verlassen. Die Kamera bleibt genau dort, wo sie ist. (Esc)",
    "leaveTitleStage": "Die Reise verlassen. Die Karte geht zurück zu der Welt, auf die sie vorher zentriert war, dabei bewegt sich die Kamera. (Esc)",
    "progressLabel": "Wie weit du in der Reise bist",
    "controlsLabel": "Steuerung der Reise",
    "pausedChip": "Reise pausiert",
    "endMicro": "Ende der Reise",
    "endBody": "Die Kamera bleibt, wo sie ist. Hier wird nichts zurückgesetzt.",
    "endBodyStage": "„Weiterfliegen“ bleibt hier draußen. „Nach Hause“ setzt die Karte wieder auf die Welt, auf die sie vor der Reise zentriert war.",
    "endExplore": "Weiterfliegen",
    "endExploreTitle": "Diese Ansicht behalten und allein weitermachen",
    "endStayTitleStage": "Hier draußen bleiben und von dort weiterfliegen, wo die Reise endete",
    "endHome": "Nach Hause",
    "endExploreTitleStage": "Allein weitermachen, zurück auf der Karte, von der du gestartet bist",
    "endSend": "Bild senden",
    "endSendTitle": "Eine Postkarte von dem Ort machen, an dem die Reise endete, mit ihren Worten und einem Link",
    "endReplay": "Nochmal ansehen",
    "endReplayTitle": "Diese Reise noch einmal von Anfang an ansehen",
    "endShareTitle": "Einen Link zu dieser Reise teilen",
    "endNextMicro": "Nächste Reise",
    "endNext": "Als Nächstes: {title}",
    "docTitle": "Space Radar – {title} – Station {n} von {count}"
  },
  "sky": {
    "radiant": "Radiant: {name}",
    "bodies": {
      "sun": "Sonne",
      "moon": "Mond",
      "mercury": "Merkur",
      "venus": "Venus",
      "mars": "Mars",
      "jupiter": "Jupiter",
      "saturn": "Saturn",
      "uranus": "Uranus",
      "neptune": "Neptun"
    },
    "fov": {
      "degrees": "{deg}° Feld · {name}",
      "arcmin": "{min}′ Feld · {name}",
      "names": {
        "eye": "Auge",
        "binoculars": "Fernglas",
        "telescope": "Teleskop"
      }
    },
    "lines": {
      "sunPath": "Weg der Sonne",
      "equator": "Himmelsäquator",
      "poleNorth": "Himmelsnordpol",
      "poleSouth": "Himmelssüdpol"
    },
    "what": {
      "star": "Stern",
      "starMag": "Stern · {mag} mag",
      "planet": "Planet · {mag} mag",
      "sun": "unser Stern",
      "moon": "Mond der Erde",
      "dso": "Deep Sky",
      "dsoMag": "{kind} · {mag} mag",
      "open": "{name}, {sub}. Steckbrief öffnen.",
      "plain": "{name}, {sub}.",
      "openTitle": "Steckbrief öffnen"
    },
    "compassShort": [
      "N",
      "NNO",
      "NO",
      "ONO",
      "O",
      "OSO",
      "SO",
      "SSO",
      "S",
      "SSW",
      "SW",
      "WSW",
      "W",
      "WNW",
      "NW",
      "NNW"
    ],
    "lookLine": "Schau nach {dir}, {fists}, um {time}. Es bewegt sich etwa {mins} Minuten lang.",
    "lookLineNoDuration": "Schau nach {dir}, {fists}, um {time}.",
    "sunlit": "Es fängt noch Sonnenlicht ein, und deshalb ist es sichtbar.",
    "notSunlit": "Es liegt bei diesem Überflug im Schatten der Erde, du wirst es also nicht sehen.",
    "fistsHorizon": "knapp über dem Horizont",
    "fistsOverhead": "fast genau über dir",
    "fistsOne": "etwa eine Faust über dem Horizont",
    "fistsMany": "etwa {n} Fäuste über dem Horizont",
    "noObserver": "Lege fest, wo du bist, dann sagt dir diese Zeile, wohin du schauen musst.",
    "noPass": "In den nächsten 24 Stunden kommt es nicht über deinen Horizont.",
    "notVisibleFromGround": "Dieses Objekt ist zu weit weg, um es mit bloßem Auge auszumachen.",
    "leftGround": "Die Ansicht hat den Boden verlassen, um dorthin zu fliegen. Den Himmel findest du unter „Heute Nacht“.",
    "nakedEye": "Hell genug, um es von einem dunklen Ort aus mit bloßem Auge zu sehen.",
    "needsTelescope": "Für das Auge zu schwach; ein Teleskop oder ein lang belichtetes Foto zeigt es.",
    "starOnly": "Nur sein Stern ist zu sehen, und nur durch ein Teleskop; der Planet selbst ist viel zu schwach.",
    "onTheGround": "Dieses Objekt steht auf dem Boden, es gibt also nichts, wohin man nach oben schauen könnte.",
    "storm": "Vom Boden aus ist es das Wetter selbst. Aus dem Orbit ist es eine Wolkenspirale, Hunderte Kilometer breit.",
    "onAnotherWorld": "Dieses Objekt steht auf einer anderen Welt ({world}). Du wirst es von hier aus nicht mit bloßem Auge ausmachen, wie klar die Nacht auch ist.",
    "worldRise": "Von deinem Ort aus geht es um {time} auf.",
    "worldHere": "deinem Ort",
    "worldFrom": {
      "down": "Von {place}: geht um {rise} im {riseDir} auf, am höchsten um {highTime}, {highAlt}; geht um {set} im {setDir} unter.",
      "downNoSet": "Von {place}: geht um {rise} im {riseDir} auf, am höchsten um {highTime}, {highAlt}.",
      "up": "Von {place}: steht jetzt am Himmel, {alt}, im {dir}. Am höchsten um {highTime}, {highAlt}; geht um {set} im {setDir} unter.",
      "upPast": "Von {place}: steht jetzt am Himmel, {alt}, im {dir}. Der höchste Punkt ist vorbei; geht um {set} im {setDir} unter.",
      "never": "Von {place} geht es in den nächsten eineinhalb Tagen nicht auf.",
      "always": "Von {place}: steht jetzt am Himmel, {alt}, im {dir}. Es geht heute nicht unter.",
      "honest": "Für einen Horizont auf Meereshöhe berechnet; Hügel und Häuser sind darin nicht enthalten."
    },
    "worldNoRise": "Dieses Objekt kannst du mit eigenen Augen sehen. Gib an, wo du bist, und diese Zeile nennt dir, wann es dort auf- und untergeht.",
    "worldSee": {
      "pluto": "Nicht mit bloßem Auge und nicht mit dem Fernglas: Pluto ist fast 3 000-mal schwächer als der schwächste Stern, den du sehen kannst, man braucht also ein Teleskop.",
      "io": "Ein normales Fernglas zeigt einen Lichtpunkt neben Jupiter; mit bloßem Auge geht er in Jupiters Glanz unter.",
      "europa": "Ein normales Fernglas zeigt einen Lichtpunkt neben Jupiter; mit bloßem Auge geht er in Jupiters Glanz unter.",
      "ganymede": "Ein normales Fernglas zeigt einen Lichtpunkt neben Jupiter; mit bloßem Auge geht er in Jupiters Glanz unter.",
      "callisto": "Ein normales Fernglas zeigt einen Lichtpunkt neben Jupiter; mit bloßem Auge geht er in Jupiters Glanz unter.",
      "titan": "Nicht mit bloßem Auge: Titan hat im hellsten Fall Größenklasse 8,2, man braucht also ein kleines Teleskop oder ein starkes Fernglas, und Saturns Glanz daneben macht selbst das schwer.",
      "enceladus": "Nicht mit bloßem Auge: Enceladus hat Größenklasse 11,7 und steht so nah am hellen Saturn und seinen Ringen, dass er selbst durch ein kleines Teleskop schwer zu sehen ist.",
      "triton": "Nicht mit bloßem Auge und nicht mit dem Fernglas: Triton hat Größenklasse 13,5, ist etwa 600-mal schwächer als der schwächste Stern, den du sehen kannst, man braucht also ein Teleskop.",
      "charon": "Kaum: Charon hat Größenklasse 16,8, ist 13 000-mal schwächer als der schwächste Stern, den du sehen kannst, und steht so nah an Pluto, dass Amateure das Paar 2008 trennten, indem sie es durch ein 14-Zoll-Teleskop fotografierten.",
      "phobos": "Nicht mit bloßem Auge: Phobos hat im besten Fall Größenklasse 11,3 und klebt am Mars, dessen Glanz ihn überstrahlt; entdeckt wurde er 1877 mit einem 26-Zoll-Teleskop.",
      "deimos": "Nicht mit bloßem Auge: Deimos hat im besten Fall Größenklasse 12,4 und steht nah am Mars, dessen Glanz ihn überstrahlt; entdeckt wurde er 1877 mit einem 26-Zoll-Teleskop.",
      "neptune": "Nicht mit bloßem Auge: Neptun hat Größenklasse 7,7 bis 7,9, zu schwach, um ohne Hilfe gesehen zu werden. Ein starkes Fernglas oder ein Teleskop zeigt ihn als kleine blaue Scheibe.",
      "mimas": "Nicht mit bloßem Auge: Mimas hat Größenklasse 12,9 und klebt am Saturn, man braucht also ein großes Teleskop und eine ruhige Nacht.",
      "tethys": "Nicht mit bloßem Auge: Tethys hat Größenklasse 10,2, für ein kleines Teleskop erreichbar, auch wenn Saturns Glanz daneben die Beobachtung erschwert.",
      "dione": "Nicht mit bloßem Auge: Dione hat Größenklasse 10,4, für ein kleines Teleskop erreichbar, auch wenn Saturns Glanz daneben die Beobachtung erschwert.",
      "rhea": "Nicht mit bloßem Auge: Rhea hat Größenklasse 10 und ist nach Titan der hellste der Saturnmonde; ein kleines Teleskop genügt.",
      "iapetus": "Nicht mit bloßem Auge: Iapetus schwankt zwischen Größenklasse 10,2 und 11,9, weil abwechselnd seine helle und seine dunkle Seite zu uns zeigt; ein kleines Teleskop zeigt ihn am besten, wenn die helle Seite zu uns zeigt.",
      "miranda": "Kaum: Miranda hat Größenklasse 16,6, verloren im Glanz des Uranus, und ist für viele Amateurteleskope unsichtbar.",
      "ariel": "Nicht mit bloßem Auge und nicht mit dem Fernglas: Ariel hat Größenklasse 14,8, etwa so schwach wie Pluto in seiner größten Nähe, man braucht also ein gutes Teleskop und einen dunklen Himmel.",
      "umbriel": "Nicht mit bloßem Auge und nicht mit dem Fernglas: Umbriel hat Größenklasse 15,1, der schwächste der vier großen Uranusmonde, man braucht also ein gutes Teleskop und einen dunklen Himmel.",
      "titania": "Nicht mit bloßem Auge: Titania hat Größenklasse 13,9, der hellste der Uranusmonde, und braucht trotzdem ein Teleskop von einiger Größe.",
      "oberon": "Nicht mit bloßem Auge: Oberon hat Größenklasse 14,1 und steht von den fünf am weitesten draußen bei Uranus, man braucht also ein Teleskop und eine ruhige Nacht."
    },
    "couldNotLook": "Von hier aus ließ sich kein Überflug berechnen.",
    "nowhereToLook": "Niemand weiß, wo dieses Objekt ist, also gibt es keine Stelle, wohin man schauen könnte."
  },
  "controls": {
    "title": "Steuerung",
    "layersTitle": "Was zeigen",
    "layerCount": "{n}",
    "layerCountLoading": "zählt",
    "layerHint": {
      "exoplanets": "Standardmäßig aus. Anhaken, um sie zu zeigen."
    },
    "layerName": {
      "worlds": "Planeten und Monde",
      "stars": "Sterne",
      "exoplanets": "Planeten anderer Sterne",
      "systems": "Sternsysteme",
      "deep-sky": "Nebel, Haufen und Galaxien",
      "galaxy": "Die Milchstraße",
      "exotics": "Schwarze Löcher und Extreme",
      "extremes-more": "Magnetare und tote Sterne",
      "pulsars": "Pulsare",
      "beyond-more": "Lokale Gruppe und Haufen",
      "quasars": "Quasare",
      "stations": "Bemannte Stationen",
      "notable": "Wissenswerte Satelliten",
      "starlink-trains": "Frische Starlink-Ketten",
      "just-launched": "Gerade gestartet",
      "active": "Alles Aktive",
      "geo-ring": "Der geostationäre Ring",
      "debris-notable": "Bekannter Weltraumschrott",
      "debris-field": "Aller verfolgte Schrott",
      "launches": "Raketen im Aufstieg",
      "asteroids": "Vorbeiziehende Asteroiden",
      "far-bodies": "Zwergplaneten, ferne Reisende",
      "moons": "Monde der Planeten",
      "companions": "Monde von Asteroiden und TNOs",
      "pha": "Gefährliche Asteroiden",
      "comets": "Kometen",
      "deep-space": "Sonden und Teleskope",
      "visual": "Mit bloßem Auge sichtbar",
      "ground-sites": "Rampen, Antennen, Observatorien",
      "hand-kept-sites": "Antennen, Lander und Rover",
      "storms": "Tropenstürme jetzt",
      "aurora": "Polarlicht",
      "lightning": "Blitze",
      "earth-events": "Brände, Vulkane und Eisberge",
      "reentries": "Was herunterkam",
      "oddities": "Kurioses, das wir schickten",
      "observatories": "Alle Observatorien",
      "launch-sites": "Alle Startplätze",
      "landing-sites": "Alle Lande- und Einschlagorte",
      "meteor-showers": "Meteorströme"
    },
    "layerCountEmpty": "leer",
    "layerCountEmptyTitle": "Diese Ebene kam ohne Inhalt zurück: Quelle nicht lesbar oder gerade leer.",
    "layerWaits": "noch nicht",
    "layerWaitsTitle": "Wird geladen, wenn du sie einschaltest, um Daten zu sparen.",
    "layersFailed": "{n} Ebenen kamen leer zurück.",
    "layersFailedOne": "Eine Ebene kam leer zurück.",
    "layersFailedWhy": "Quellen ansehen",
    "layerCountParts": {
      "onMap": "{n} auf der Karte",
      "riding": "{n} fliegen auf etwas anderem mit",
      "unplaceable": "{n} können wir nicht verorten",
      "auroraPeak": "bis zu {n} % wahrscheinlich",
      "lightningPerMin": "{n} Einschläge pro Minute"
    },
    "layersEmpty": "Es sind noch keine Ebenen geladen.",
    "groups": {
      "around-earth": "Rund um die Erde",
      "earth": "Wetter und Boden",
      "solar-system": "Sonnensystem",
      "beyond": "Sterne und darüber hinaus"
    },
    "groupCount": "{on} von {n}",
    "groupAll": "Alle",
    "groupNone": "Keine",
    "groupAllLabel": "Alle Ebenen zeigen: {group}",
    "groupNoneLabel": "Alle Ebenen ausblenden: {group}",
    "layerFilter": "Ebene suchen",
    "layersKeys": "Ebenen. Pfeile bewegen, die Leertaste schaltet um.",
    "layerFilterEmpty": "Keine Ebene mit diesem Namen.",
    "keysRow": "Tasten",
    "keysRowTouch": "Gesten",
    "keysRowTitle": "Die Tasten zeigen, die die Ansicht bewegen",
    "keysRowTitleTouch": "Die Gesten zeigen, die die Ansicht bewegen",
    "swatchMixed": "In eigenen Farben gezeichnet",
    "keyedNote": "Punkte nach {key} gefärbt: Die Legende steht unten.",
    "localTimeFallback": "lokal",
    "locationPlaceholder": "Stadt suchen",
    "locationSearchLabel": "Stadt suchen",
    "locationUseMine": "Meinen Standort nutzen",
    "locationUseMineTitle": "Den Browser fragen, wo du bist",
    "locationInsecure": "Der Browser teilt deinen Standort nur mit Seiten, die über https ausgeliefert werden. Diese Seite läuft über einfaches http, deshalb ist die Schaltfläche ausgeschaltet. Wähle stattdessen eine Stadt oder öffne die https-Adresse, sobald es eine gibt.",
    "locationUnsupported": "Dieser Browser hat keinen Ortungsdienst. Wähle stattdessen eine Stadt.",
    "locationDenied": "Der Browser hat abgelehnt. Wähle eine Stadt.",
    "locationFailed": "Der Browser fand dich nicht. Wähle eine Stadt.",
    "locationAsking": "Der Browser wird gefragt",
    "locationClear": "Löschen",
    "locationNoMatch": "Keine Stadt in der mitgelieferten Liste passt dazu.",
    "tonightCouldNotLook": "Nicht prüfbar: keine Satelliten geladen."
  },
  "search": {
    "title": "Ein Objekt finden",
    "placeholder": "Planeten, Sterne, Satelliten suchen",
    "placeholderPhone": "Weltraum suchen",
    "inputLabel": "Ein Objekt nach Name oder Katalognummer suchen",
    "listLabel": "Passende Objekte",
    "fly": "Hinfliegen",
    "flyTitle": "Die Kamera zum markierten Objekt bewegen und seinen Steckbrief öffnen",
    "hint": "Zwei Buchstaben reichen. Die Eingabetaste wählt den obersten Treffer.",
    "noMatch": "Kein Treffer für „{q}“.",
    "closest": "Ähnlichste Namen",
    "more": "{n} weitere. Tippe mehr, um einzugrenzen.",
    "searching": "{n} Objekte durchsucht.",
    "searchingOne": "Ein Objekt durchsucht.",
    "searchingBut": "{n} Objekte durchsucht, {m} Ebenen noch nicht.",
    "searchingButOne": "{n} Objekte durchsucht, eine Ebene noch nicht.",
    "empty": "Noch nichts zum Durchsuchen geladen.",
    "inputTitle": "Suche (/)",
    "key": "/",
    "notLoaded": "Nicht geladen, deshalb nicht durchsucht: {layers}.",
    "stillLoading": "Noch nicht fertig geladen, deshalb noch nicht durchsucht: {layers}.",
    "loadsWhenOn": "Nur beim Einschalten geladen, um Daten zu sparen, deshalb noch nicht durchsucht: {layers}.",
    "couldNotRead": "Nicht lesbar, deshalb nicht durchsucht: {layers}.",
    "fallback": "Nichts beginnt damit. Diese enthalten es.",
    "switchedOn": "Eingeschaltet: {layer}.",
    "belowHorizon": "{name} liegt unter dem Horizont.",
    "notLoadedCount": "Wie viele Objekte dadurch fehlen, lässt sich erst sagen, wenn sie geladen sind."
  },
  "quality": {
    "dataSaver": "Datensparmodus an: Die zwei größten Listen warten.",
    "lowered": "Langsam ({ms} ms): einfacheres Bild.",
    "tierPhone": "Oberflächenkarten in 2k, fürs Handy.",
    "tierSaver": "Oberflächenkarten in 2k, um Daten zu sparen.",
    "tierSmall": "Oberflächenkarten in 2k, für dieses Gerät.",
    "tierLatched": "Wieder 2k-Karten: Bilder waren langsam.",
    "tierLow": "Oberflächenkarten in 2k, wie „Niedrig“ es verlangt.",
    "tier1": "Oberflächenkarten 4k, im Leerlauf geladen.",
    "tier2": "Oberflächenkarten 4k, mehr Welten scharf.",
    "promoted": "Nach schnellen Bildern eine Stufe höher.",
    "mapsWorn": "Karten auf diesem Gerät: {credits}.",
    "panelTitle": "Qualität",
    "choices": {
      "auto": "Auto",
      "low": "Niedrig",
      "medium": "Mittel",
      "high": "Hoch",
      "ultra": "Ultra"
    },
    "autoNow": "Auto: {tier}",
    "titles": {
      "auto": "Nach diesem Gerät und seiner Bildrate gewählt",
      "low": "Leichtestes Bild: für Akkubetrieb oder einen alten Laptop",
      "medium": "Schärfere Karten, Relief und Wetter",
      "high": "Mehr Welten gleichzeitig scharf",
      "ultra": "Volle Auflösung und die feinsten Stufen aus der Nähe"
    },
    "fellBack": "Die Bilder waren langsam: Qualität wieder auf Auto.",
    "restore": "Mit voller Qualität neu laden",
    "restoreTitle": "Lade diese Ansicht in der Qualität neu, die dein Gerät schafft."
  },
  "status": {
    "title": "Quellen",
    "intro": "Jede Quelle, die gelesen wird, wie alt ihr gelesener Stand ist und woher sie kommt. Nichts davon ist in einer Fußzeile versteckt.",
    "stateOk": "ok",
    "stateStale": "veraltet",
    "stateUnknown": "nicht lesbar",
    "stateOkTitle": "Kürzlich gelesen und innerhalb ihres Frischefensters.",
    "stateStaleTitle": "Wir haben eine Kopie, aber sie ist älter, als diese Quelle verspricht.",
    "stateUnknownTitle": "Wir haben diese Quelle in diesem Browser noch nie erfolgreich gelesen. Das ist nicht dasselbe wie „in Ordnung“, und es ist nicht dasselbe wie ein Fehler bei einer Kopie, die wir haben.",
    "ageNever": "nie gelesen",
    "ageLabel": "zuletzt gelesen {age}",
    "ageNeverLine": "in diesem Browser noch keine gute Kopie",
    "viaSnapshotLine": "aus unserem Schnappschuss, geholt {age}",
    "viaLiveLine": "live von {publisher} gelesen {age}",
    "snapshotOverdue": "eine frischere Kopie ist überfällig",
    "snapshotChecking": "(es wird nach einer neueren gesucht)",
    "couldNotLookLine": "nicht lesbar: {reason}",
    "reasonNoRoute": "{why}, und ein Browser kann {publisher} nicht direkt lesen",
    "snapshotWhy": {
      "no-index": "unser Schnappschuss-Index ließ sich nicht lesen",
      "not-in-index": "unsere Schnappschüsse enthalten diese Quelle nicht",
      "refused": "der letzte Abruf wurde abgelehnt",
      "error": "der letzte Abruf ist fehlgeschlagen",
      "skipped": "der Abruf hat sie übersprungen",
      "unreadable": "unser Schnappschuss davon ließ sich nicht lesen"
    },
    "harvestUnchecked": "Unsere Schnappschüsse: noch nicht geprüft.",
    "harvestUnavailable": "Unsere Schnappschüsse sind gerade nicht verfügbar, deshalb wird jede Quelle unten live von ihrem Herausgeber gelesen – oder gar nicht.",
    "harvestLine": "Unsere Schnappschüsse: geschrieben {age} · {ok} Feeds ok · {refused} abgelehnt · {error} fehlgeschlagen",
    "errorLabel": "Letzter Fehler",
    "attributionTitle": "Nachweise",
    "attributionIntro": "Die Daten auf dieser Karte sind die Arbeit anderer.",
    "footCreditsIntro": "Bilder und Texturen:",
    "footCreditsTextures": "Solar System Scope",
    "footCreditsTexturesTitle": "Planetentexturen, lizenziert unter CC BY 4.0",
    "footCreditsTexturesHref": "https://www.solarsystemscope.com/textures/",
    "footCreditsNasa": "NASA",
    "footCreditsNasaTitle": "Wolken-, Nachtseiten- und Oberflächenbilder und die 3D-Modelle",
    "footCreditsNasaHref": "https://www.nasa.gov/",
    "footCreditsSep": " · ",
    "cloudsTitle": "Wolken",
    "auroraTitle": "Polarlicht",
    "weatherTitle": "Blitze",
    "layersTitle": "Live oder mitgeliefert",
    "layersIntro": "Was live ist, wird von seinem Herausgeber gelesen oder für diesen Moment berechnet, während du zuschaust. Ein Katalog wird mit der App ausgeliefert: Sterne, Galaxien und die Antennen und Landeplätze am Boden bewegen sich nicht, während du hinsiehst. Eine mitgelieferte Stichprobe ersetzt eine Quelle, die ein Browser gar nicht aufrufen kann.",
    "layerLive": "live",
    "layerCatalogue": "Katalog",
    "layerSample": "mitgelieferte Stichprobe",
    "layerIllustrative": "gezeichnet, nicht verfolgt",
    "layerMixed": "gemischt",
    "layerEmpty": "nichts geladen",
    "layerCountLabel": "{n} gezeigt",
    "sourcesEmpty": "Es wurden keine Quellen angegeben.",
    "notAsked": "{n} weitere Quellen werden nur gelesen, wenn eine Ebene eingeschaltet ist, die sie braucht."
  },
  "time": {
    "justNow": "gerade eben",
    "aMinuteAgo": "vor einer Minute",
    "minutesAgo": "vor {n} Minuten",
    "anHourAgo": "vor einer Stunde",
    "hoursAgo": "vor {n} Stunden",
    "aDayAgo": "vor einem Tag",
    "daysAgo": "vor {n} Tagen",
    "lessThanAMinute": "weniger als einer Minute",
    "aMinute": "einer Minute",
    "minutes": "{n} Minuten",
    "anHour": "einer Stunde",
    "hours": "{n} Stunden",
    "aDay": "einem Tag",
    "days": "{n} Tagen",
    "months": "{n} Monaten",
    "years": "{n} Jahren",
    "inFuture": "in {d}",
    "ago": "vor {d}"
  },
  "sheet": {
    "handle": "Höhe des Bereichs",
    "closed": "geschlossen",
    "peek": "abgesenkt",
    "half": "halb offen",
    "full": "ganz offen",
    "state": "{height}. Die Pfeiltasten hoch und runter ändern sie",
    "title": "Höhe des Bereichs: {height}. Tippen oder ziehen, um sie zu ändern"
  },
  "print": {
    "title": "Diese Ansicht als Postkarte (6 × 4 Zoll) speichern (JPEG)",
    "making": "Die Postkarte wird erstellt",
    "saved": "Postkarte gespeichert",
    "failed": "Die Postkarte ließ sich gerade nicht erstellen",
    "fileName": "space-radar-postcard-{id}-{date}.{ext}",
    "when": "{date}, {time} UTC",
    "mark": "spaceradar.ai",
    "credit": "Karten und Daten: NASA, ESA, Solar System Scope, HYG und andere (CC BY, CC BY-SA). Nachweise: spaceradar.ai/creators",
    "exposure": {
      "eye": "So, wie das Auge es sieht",
      "deep": "Starke Dehnung: schwaches Licht angehoben"
    },
    "look": {
      "measured": "Aussehen „Gemessen“"
    }
  },
  "hud": {
    "fromYou": "von dir",
    "fromPlace": "von {place}",
    "behind": "verdeckt: {world}",
    "offScreen": "{name}, {distance} entfernt, außer Bild: hinfliegen",
    "live": "{name}: {readouts}"
  },
  "clean": {
    "hide": "Alle Bereiche ausblenden (H)",
    "show": "Die Bereiche wieder einblenden (H oder Esc)",
    "hint": "H oder Esc für die Bereiche. Umschalt+H behält Beschriftungen und Zeit"
  },
  "mark": {
    "label": "Quellcode auf GitHub",
    "title": "Quellcode von Space Radar auf GitHub",
    "href": "https://github.com/Sara-Managed-Projects/space-radar",
    "press": "Pressemappe",
    "pressTitle": "Was es ist, Bilder und das Logo zum Verwenden",
    "pressHref": "press/index.html"
  },
  "klass": {
    "station": "Raumstation",
    "satellite": "Satellit",
    "debris": "Trümmer",
    "rocket": "Rakete",
    "probe": "Sonde",
    "telescope": "Teleskop",
    "asteroid": "Asteroid",
    "comet": "Komet",
    "site": "Ort am Boden",
    "world": "Welt",
    "star": "Stern",
    "exoplanet": "Planet eines anderen Sterns",
    "dso": "Deep-Sky-Objekt",
    "exotic": "Extremes Objekt",
    "storm": "Tropischer Wirbelsturm",
    "earthevent": "Ereignis auf der Erde",
    "oddity": "Kuriosität",
    "unknown": "Objekt"
  },
  "cls": {
    "nearEarthApprox": "So nah an der Erde ist sein Ort nur ungefähr: Die gezeichnete Bahn führt allein um die Sonne und lässt die Anziehung der Erde weg.",
    "label": "Woher wir wissen, wo es ist",
    "measured": "gemessene Position",
    "companionOrbit": "Position aus seiner Bahn um A",
    "inferred": "Position fortgeschrieben aus Bahnelementen, die {n} {unit} alt sind",
    "inferredBefore": "Position {n} {unit} vor das Datum der Bahnelemente zurückgerechnet",
    "noPositionForDate": "für dieses Datum wird keine Position gezeichnet",
    "inferredUnknownAge": "Position fortgeschrieben aus Bahnelementen unbekannten Alters",
    "inferredNoElements": "Position berechnet, nicht gemessen",
    "basisTheory": "Position aus der Bahn berechnet",
    "basisComputed": "Position berechnet",
    "basisFitted": "Position aus angepasster Bahn berechnet",
    "basisHorizons": "Position von NASA JPL Horizons",
    "basisLanding": "an der veröffentlichten Landestelle",
    "basisCoordinates": "an den veröffentlichten Koordinaten",
    "basisCatalogue": "Katalogposition",
    "stormAdvisory": "sein Zentrum bei der Meldung von {time} UTC, {ago}; ein Sturm zieht weiter, er hat sich seither also bewegt",
    "stormAdvisoryDated": "sein Zentrum bei der Meldung vom {date}, {time} UTC, {ago}; ein Sturm zieht weiter, er hat sich seither also bewegt",
    "illustrative": "gezeichnet, um zu zeigen, wohin es fliegt; die echte Bahn ist nicht öffentlich",
    "placeIllustrative": "seine echte Bahn aus dem Katalog von CelesTrak, an einem erfundenen Ort darauf; aktuelle Bahnelemente haben wir dafür nicht",
    "sample": "mitgelieferte Stichprobendaten, keine Live-Position",
    "provisional": "noch nicht im öffentlichen Katalog – das sind die eigenen Bahnelemente des Betreibers, über CelesTrak veröffentlicht; eine dauerhafte Nummer kommt, sobald Space-Track es aufführt",
    "unknown": "wir können nicht sagen, wie diese Position bestimmt wurde",
    "unplaced": "niemand weiß, wo dies ist, deshalb wird nichts dafür gezeichnet",
    "inferredArc": "zuletzt hat es jemand am {date} gesehen, und {caveat}",
    "precisionSplit": "{anchorName} ist auf {anchorM} m genau gemessen; dies wurde {how} und ist auf {objectM} m genau platziert",
    "precisionSplitUnknown": "{anchorName} ist auf {anchorM} m genau gemessen; dieses Objekt selbst wurde nie vermessen",
    "precisionSplitHowOnly": "{anchorName} ist auf {anchorM} m genau gemessen; dieses Objekt wurde {how}, und niemand hat veröffentlicht, wie genau",
    "precisionOwn": "auf {objectM} m genau verortet: {how}",
    "aboard": "dies ist die eigene Position von {carrier}, weil das Objekt außen daran festgeschraubt ist und überall mitfliegt",
    "how": {
      "surveyed": "aus dem Orbit vermessen",
      "photogrammetric": "auf Fotos gefunden",
      "orbital_imaging": "auf Orbitalbildern gefunden",
      "unsurveyed": "nie vermessen",
      "map_reference": "einer Karte entnommen"
    },
    "hourWord": "Stunde",
    "hoursWord": "Stunden",
    "dayWord": "Tag",
    "daysWord": "Tage",
    "minuteWord": "Minute",
    "minutesWord": "Minuten",
    "yearWord": "Jahr",
    "yearsWord": "Jahre"
  },
  "unplaced": {
    "why": "{whyUnknown}"
  },
  "earthEvent": {
    "kinds": {
      "wildfire": "Brand",
      "volcano": "Ausbrechender Vulkan",
      "iceberg": "Eisberg"
    },
    "rows": {
      "kind": "Was es ist",
      "reported": "Letzte Meldung",
      "since": "Ausbruch seit",
      "first": "Zuerst gemeldet",
      "size": "Größe",
      "where": "Wo",
      "by": "Gemeldet von"
    },
    "sizeValue": "{n} km²",
    "sizeSmall": "unter 1 km²",
    "by": "{agencies}, über NASA EONET",
    "sky": "Es liegt am Boden. Aus dem Orbit ist ein Feuer eine Rauchfahne, ein Vulkan eine Aschesäule, ein Eisberg eine weiße Platte auf dunklem Wasser.",
    "drawn": "gezeichnet als Markierung an seinem zuletzt gemeldeten Ort; seine Ausdehnung am Boden wird nicht gezeichnet",
    "honesty": "Ein Punkt aus dem EONET der NASA, zuletzt gemeldet am {date} und abgerufen am {read}. Zum Anschauen, kein amtliches Verzeichnis darüber, wo oder wann."
  },
  "deepFacts": {
    "methodRow": "Entfernung bestimmt durch",
    "billionLightYears": "{n} Milliarden Lichtjahre",
    "lessThan": "Weniger als {v}",
    "moreThan": "Mehr als {v}",
    "methods": {
      "parallax": "Parallaxe: die Verschiebung seines Sterns vor dem fernen Himmel",
      "eclipsing-binary": "Bedeckungsveränderliche Sterne darin",
      "cepheid": "Cepheiden (veränderliche Sterne) darin",
      "TRGB": "die hellsten Roten Riesen darin",
      "standard-candle": "Sterne oder Explosionen bekannter Helligkeit",
      "redshift": "seine Rotverschiebung, über ein kosmologisches Modell",
      "kinematic": "wie schnell es sich mit der Drehung der Galaxie bewegt",
      "assumed-member-of-parent": "keine eigene: Es wird in der Entfernung seiner Galaxie platziert"
    },
    "drawnTag": {
      "reconstruction": "· rekonstruiert",
      "model": "· Modell",
      "photograph": "· Foto",
      "catalogue": "· Katalog",
      "illustration": "· Illustration"
    },
    "drawnWords": {
      "reconstruction": "eine 3D-Rekonstruktion nach einer veröffentlichten Studie",
      "model": "ein Modell seiner Art, nicht seine eigenen Sterne",
      "photograph": "ein echtes Foto, von unserer Seite aus",
      "catalogue": "Katalogpositionen",
      "illustration": "ein illustratives Leuchten und eine Markierung seiner Art"
    },
    "drawnLine": "Gezeichnet ist: {drawn}.",
    "drawnJoin": "; anderswo ",
    "records": {
      "dso-milky-way": {
        "drawn": "eine Illustration auf Grundlage von Messungen",
        "split": "Gemessen: die Sterne innerhalb weniger tausend Lichtjahre (Gaia), der Winkel des Balkens, die Richtungen entlang der Arme und die näheren Arme (Reid et al. 2019). Erschlossen: die ferne Seite hinter dem Zentrum, vom Staub verdeckt; ihre Arme sind die nahen, um das Zentrum herum fortgesetzt. Vier Sternströme (Sagittarius, Orphan-Chenab, GD-1, Palomar 5) werden nach der Bibliothek galstreams (Mateu 2023) gezeichnet: Wo jeder am Himmel liegt, ist gemessen, ebenso seine Entfernung, außer bei GD-1, dessen Entfernung angenommen ist; das Band aus Sternen um jede Linie ist illustrativ."
      },
      "dso-local-bubble": {
        "drawn": "Staubpunkte, aus einer gemessenen Karte gezogen",
        "split": "Gemessen: wo der Staub ist und wie dicht, in Zellen von 8 Parsec, aus dem Sternlicht von Gaia (Edenhofer und andere, 2024), und damit die Höhle um die Sonne: kein Staub innerhalb von 40 Parsec und eine Wand bei durchschnittlich 170 Parsec, etwa 35 dick (O’Neill und andere, 2024). Modelliert: Jeder Punkt ist eine Zufallsziehung aus dieser Dichte, kein Korn und keine Wolke, und der Staub dunkelt die Sterne dahinter noch nicht ab. Illustrativ: die warme Farbe, denn Staub ist vor den Sternen dunkel. Hier nicht gemessen: das Gas in der Höhle, ihr Alter und wie sie entstand. Die Arbeit gibt keinen Mittelpunkt an; dieser Eintrag steht in der Mitte, die die Punkte zeigen, auf etwa 10 Parsec genau. Noch nicht von einem Astronomen geprüft."
      }
    }
  },
  "truth": {
    "label": "Woher wir es wissen",
    "hints": {
      "measured": "Gemessen",
      "inferred": "Modelliert",
      "illustrative": "Illustrativ",
      "sample": "Stichprobe",
      "unknown": "Nicht bekannt",
      "unplaced": "Nicht platziert",
      "reconstruction": "Rekonstruiert",
      "model": "Typisch für seine Art",
      "photograph": "Foto",
      "catalogue": "Katalog",
      "illustration": "Illustrativ",
      "placeElements": "Aus Bahnelementen fortgeschrieben",
      "placeTheory": "Aus der Bahn berechnet",
      "placeComputed": "Berechnet",
      "placeFitted": "Aus angepasster Bahn berechnet",
      "placeHorizons": "NASA JPL Horizons",
      "placeLanding": "Veröffentlichte Landestelle",
      "placeCoordinates": "Veröffentlichte Koordinaten",
      "placeCatalogue": "Katalog",
      "placeDirection": "Richtung am Himmel"
    },
    "placeWord": "Ort: {word}",
    "pictureWord": "Bild: {word}",
    "loading": "Die Legende wird geöffnet.",
    "failed": "Die Legende wurde nicht geladen. Die Zeile darunter sagt es kurz."
  },
  "weatherStorms": {
    "turning": {
      "jupiter": "Aus der Nähe rollen kleine Wirbel dort, wo die gemessenen Winde scheren, und im Kielwasser des Großen Roten Flecks, und das Oval BA und drei weiße Ovale drehen sich. Wo die Scherung ist, ist gemessen; jeder Wirbel ist erzeugt, feiner als die Karte: illustrativ."
    },
    "poles": {
      "jupiter": "Die Zyklone um jeden Pol sind nach Junos Beobachtungen von 2017 modelliert, acht rund um einen im Norden und fünf im Süden: eine Rekonstruktion, kein Foto. Die dunklere Wolkendecke in den Lücken ist illustrativ."
    }
  },
  "weatherDetail": "Näher, als die Karte scharf ist, wird eine feine, streifige Wolkentextur erzeugt, die das Bild trägt: Sie bewegt sich mit den gemessenen Winden und behält die eigenen Farben der Karte, und kein einziger Streifen davon ist eine echte Wolke. Illustrativ.",
  "weatherVortex": {
    "turning": {
      "saturn": "Aus der Nähe dreht sich ein kleiner Zyklon im Sechseck: Sein Auge ist 2 000 km breit, und seine Wand läuft mit 150 Metern pro Sekunde herum, wie Cassini 2012 gemessen hat. Die Spirale darum herum ist illustrativ, und derzeit beobachtet ihn niemand."
    },
    "still": {
      "saturn": "Aus der Nähe sitzt ein kleiner Zyklon im Sechseck: Sein Auge ist 2 000 km breit, wie Cassini 2012 gemessen hat, als seine Wand mit 150 Metern pro Sekunde herumlief. Die Spirale darum herum ist illustrativ, und derzeit beobachtet ihn niemand."
    }
  },
  "sunAlive": {
    "prominences": "{n} Protuberanzen stehen an seinem Rand, an den aktiven Regionen, die die NOAA innerhalb von fünfzehn Grad vom Rand aufführt. Die Orte sind gemessen; die Formen, Höhen und die Bewegung sind illustrativ.",
    "prominencesOne": "Eine Protuberanz steht an seinem Rand, an einer aktiven Region, die die NOAA innerhalb von fünfzehn Grad vom Rand aufführt. Der Ort ist gemessen; die Form, die Höhe und die Bewegung sind illustrativ.",
    "flare": "Eine Eruption der Klasse {cls} ist an der Region {region} zu sehen: Sie erreichte ihr Maximum um {time} UTC am {date}, laut Ereignisliste der NOAA. Ihre Zeit, Klasse, Region und ihr Abklingen sind gemessen; wie hell sie gezeichnet ist, ist illustrativ.",
    "cme": "Ein koronaler Massenauswurf, der um {time} UTC am {date} mit {speed} km/s aufbrach, ist so gezeichnet, wie ihn ein Koronograf zeigt: eine helle Schleife, die nach außen wandert, dahinter ein dunklerer Hohlraum und ein heller Kern. Sein Beginn, seine Richtung, Breite und Geschwindigkeit stammen aus dem DONKI-Katalog der NASA; die Wolke behält diese Geschwindigkeit, was echte nicht tun, und ihr Aussehen ist illustrativ."
  },
  "starSystem": {
    "zoneLabel": "Habitable Zone, berechnet",
    "orbitOf": {
      "mercury": "Die Merkurbahn, als Maßstab",
      "earth": "Die Erdbahn, als Maßstab",
      "jupiter": "Die Jupiterbahn, als Maßstab",
      "neptune": "Die Neptunbahn, als Maßstab"
    },
    "rows": {
      "known": "Was bekannt ist",
      "orbit": "Entfernung von seinem Stern",
      "temperature": "Temperatur, berechnet",
      "zone": "Habitable Zone, berechnet",
      "starTemperature": "Oberflächentemperatur",
      "starWidth": "Durchmesser",
      "starGlow": "Leuchten",
      "planetMark": "Gezeichnet",
      "orbitAroundA": "Bahn um A",
      "starMass": "Masse",
      "planets": "Gezeichnete Planeten",
      "stars": "Sterne im System",
      "companion": "Zweite Sonne"
    },
    "unseen": "Niemand hat seine Oberfläche gesehen.",
    "measuredOne": "Gemessen: {what}.",
    "measuredMany": "Gemessen: {what}.",
    "estimatedOne": "Geschätzt: {what}.",
    "estimatedMany": "Geschätzt: {what}.",
    "unmeasuredOne": "Nicht gemessen: {what}.",
    "and": " und ",
    "what": {
      "size": "Größe",
      "year": "Jahr",
      "mass": "Masse",
      "least": "Mindestmasse"
    },
    "au": "{n} AE",
    "auComputed": "{n} AE, berechnet aus seinem Jahr und der Masse seines Sterns",
    "earthsEstimated": "{n}× so breit wie die Erde, Schätzung des Archivs aus der Masse",
    "massEstimated": "{n}× Erde, Schätzung des Archivs aus der Größe",
    "massLeast": "Mindestens {n}× Erde",
    "massLimit": "Weniger als {n}× Erde: eine Obergrenze, keine Messung",
    "massLimitKnown": "Seine Masse ist nur als Obergrenze bekannt.",
    "sizeDefault": "Nicht gemessen: in Erdgröße gezeichnet",
    "temperature": "{k} K ({c} °C), wenn er {pct} % seines Lichts zurückwirft wie die Erde",
    "zone": {
      "inside": "In der Zone",
      "edge": "Am Rand: nur innerhalb der weiteren Grenzen",
      "hotter": "Näher am Stern als die Zone",
      "colder": "Weiter vom Stern weg als die Zone"
    },
    "zoneNone": {
      "too-hot": "Nicht berechnet: Die Formel gilt nicht für einen so heißen Stern",
      "too-cool": "Nicht berechnet: Die Formel gilt nicht für einen so kühlen Stern",
      "no-temperature": "Nicht berechnet: Die Temperatur des Sterns ist nicht gemessen",
      "no-luminosity": "Nicht berechnet: Die Helligkeit des Sterns ist nicht gemessen",
      "twoStars": "Nicht berechnet: Er umkreist zwei Sterne, und der Katalog beschreibt einen"
    },
    "zoneRange": "{a} bis {b} AE vom Stern (Kopparapu et al. 2014)",
    "overlay": {
      "title": "Über die Karte legen",
      "zone": "Habitable Zone",
      "orbits": "Bahnen unserer Planeten",
      "zoneTitle": "Wo flüssiges Wasser auf der Oberfläche eines Planeten bestehen könnte, berechnet aus Temperatur und Helligkeit des Sterns",
      "orbitsTitle": "Die Bahnen der Planeten unseres eigenen Sonnensystems, als Maßstab um diesen Stern gezeichnet",
      "note": {
        "none": "Über das System ist nichts gelegt.",
        "zone": "Das grüne Band ist die habitable Zone, berechnet (Kopparapu et al. 2014), nicht beobachtet.",
        "orbits": "Die gestrichelten Ringe sind Bahnen aus unserem eigenen Sonnensystem, als Maßstab. Nichts hier folgt ihnen.",
        "both": "Das grüne Band ist die habitable Zone, berechnet; die gestrichelten Ringe sind die Bahnen unserer eigenen Planeten, als Maßstab."
      }
    },
    "kelvin": "{n} K",
    "notMeasured": "Nicht gemessen",
    "starPoint": "Nicht gemessen: als Lichtpunkt gezeichnet",
    "starWhite": "Nicht gemessen: weiß gezeichnet",
    "starGlowValue": "Breiter als der Stern gezeichnet, in seiner Farbe, damit man ihn von weit weg sehen kann",
    "planetMarkValue": "Die Scheibe in wahrer Größe; von weit weg zeigt ein Punkt, wo der Planet ist",
    "orbitAroundAValue": "Alle {days} Tage, im Mittel {a} AE entfernt, Exzentrizität {e}",
    "companionSee": "Zu schwach für das Auge und zu nah an seinem anderen Stern, als dass ein einzelnes Teleskop die beiden trennen könnte; man kennt das Paar aus seinen Finsternissen.",
    "starsOne": "{n} im Katalog; einer ist gezeichnet",
    "starsBoth": "Zwei, beide gezeichnet",
    "companionValue": "{width} breit, {mass} schwer, {k} K{derived}",
    "companionDerived": " (ein Modellwert; seine Farbe ist illustrativ)",
    "zoneBoth": "{a} bis {b} AE, das Licht beider Sonnen zusammengezählt",
    "pairLine": "Die beiden Sonnen umkreisen einander alle {days} Tage, im Mittel {a} AE voneinander entfernt, auf der Bahn, die die Fachartikel gemessen haben; der Planet umkreist beide. Ihre Positionen sind aus dieser Bahn berechnet; die Ebene, in der sie gezeichnet sind, die Ebene der Planeten, ist die, die die Himmelsansicht benutzt.",
    "line": "Größen und Jahre aus dem NASA Exoplanet Archive, abgerufen am {date}. Die Bahnen sind als Kreise gezeichnet{computed}; die Farben{phase} und die Neigung der Bahnen sind illustrativ{defaults}.",
    "lineComputed": ", bei {n} davon ist die Größe aus dem Jahr und der Masse des Sterns berechnet",
    "lineDefaults": "; ein Planet ohne gemessene Größe ist in Erdgröße gezeichnet"
  },
  "shells": {
    "radio": "Radiosignale von der Erde sind {n} Lichtjahre weit gekommen"
  },
  "groundDoor": {
    "stand": "Hier stehen",
    "drive": "Hier stehen und fahren",
    "standTitle": "Auf dem vermessenen Boden bei {name} stehen",
    "driveTitle": "Auf dem vermessenen Boden bei {name} stehen und den Rover fahren",
    "noDrive": "Dieser Rover kann hier nicht gefahren werden: Sein Boden ist in der App noch nicht vermessen. Curiosity, Perseverance, Zhurong und Opportunity schon, von ihren eigenen Steckbriefen aus."
  },
  "flood": {
    "on": "Anleuchten",
    "off": "Echtes Licht",
    "title": "Das Modell gleichmäßig beleuchten, damit man es im Schatten sehen kann. Nicht das echte Licht.",
    "note": "Unsere Lampe, nicht das echte Licht."
  },
  "night": {
    "line": "Hier ist es Nacht: Die Sonne steht {deg}° unter dem Horizont und geht {when} auf.",
    "unknown": "später",
    "earthshine": "Bis dahin beleuchtet der Erdschein den Boden, das Licht der Erde selbst, {n}-mal heller gezeichnet, als eine Kamera es einfangen würde, etwa so, wie ein an die Dunkelheit gewöhntes Auge es sieht.",
    "earthshinePlain": "Bis dahin beleuchtet der Erdschein den Boden, das Licht der Erde selbst.",
    "farSide": "Die Erde steht hier unter dem Horizont, daher erreicht kein Erdschein diesen Ort: Die Nacht ist dunkel.",
    "go": "Zum Sonnenaufgang",
    "goTitle": "Die Uhr auf den nächsten Sonnenaufgang an diesem Ort stellen",
    "short": "Hier ist es Nacht: Die Sonne geht {when} auf.",
    "shortUnknown": "Hier ist es Nacht: Die Sonne steht unter dem Horizont."
  },
  "inShadow": {
    "line": "Im Schatten von {planet} bis {time} Ortszeit ({when}): {planet} verdeckt die Sonne, {name} liegt im Dunkeln.",
    "lineLong": "Im Schatten von {planet}: {planet} verdeckt die Sonne, {name} liegt im Dunkeln.",
    "short": "Dunkel: im Schatten von {planet} bis {time} Ortszeit.",
    "shortLong": "Dunkel: im Schatten von {planet}."
  },
  "modelCredits": {
    "line": "Modell: {credit} · {licence}",
    "sources": "Offene Bilder und Seiten, nach denen es gezeichnet oder mit denen es verglichen wurde:",
  },
  "frame": {
    "label": "Mitdrehen",
    "title": "Gedrückt dreht sich die Kamera mit dieser Welt, sodass derselbe Boden im Blick bleibt. Nicht gedrückt bleibt sie gegenüber den Sternen stehen."
  },
  "ephemeris": {
    "drawn": "Nach JPL Horizons gezeichnet, interpoliert: auf etwa {km} km genau an der eigenen Bahn des JPL.",
    "note": "Die Karte kennt den Weg für diesen Tag, von JPL Horizons, auf etwa {km} km genau.",
    "noteLate": "Die Bahn des JPL dafür beginnt {n} Minuten nach diesem Moment, und die Uhr geht dorthin. Auf etwa {km} km genau.",
    "noteDay": "Die Seite der NASA nennt den Tag. Die Uhr geht auf {time} UTC, den Moment der größten Annäherung in der Bahn des JPL an diesem Tag, auf etwa {km} km genau.",
    "failed": "Sein Weg für diesen Tag wurde nicht geladen, deshalb bleibt die Uhr stehen. Wähle ihn noch einmal, um es erneut zu versuchen.",
    "span": "Der Weg des JPL dafür reicht von {from} bis {to}.",
    "before": "Die Uhr steht davor, deshalb hat die Karte keine Position dafür.",
    "after": "Die Uhr steht danach, deshalb hat die Karte keine Position dafür.",
    "go": "Zum nächstmöglichen Datum",
    "goBefore": "Die Uhr auf {date} stellen, wo der Weg des JPL dafür beginnt",
    "goAfter": "Die Uhr auf {date} stellen, wo der Weg des JPL dafür endet"
  },
  "offline": {
    "updateReady": "Eine neuere Version ist bereit",
    "reload": "Neu laden"
  },
  "keepTrip": {
    "keep": "Offline behalten",
    "keepTitle": "Die Stimme, die Modelle und die Karten dieser Reise auf diesem Gerät speichern, damit sie ohne Verbindung läuft",
    "keeping": "{done} von {total} gespeichert",
    "kept": "Offline behalten",
    "keptTitle": "Auf diesem Gerät behalten. Drücken, um es erneut zu holen.",
    "keptNote": "{n} Dateien, {size}, auf diesem Gerät gespeichert. Live-Daten (Wetter, Stürme, Satelliten) werden nicht behalten.",
    "again": "Nochmal versuchen",
    "failedNote": "{done} von {total} Dateien behalten. Prüfe die Verbindung und versuche es noch einmal."
  },
  "autopilot": {
    "mark": "spaceradar.ai",
    "gateTitle": "Drücke eine beliebige Taste, um mit Ton zu starten",
    "gateTitleTouch": "Berühre den Bildschirm, um mit Ton zu starten",
    "gateNote": "Wenn niemand da ist, startet es in {n} Sekunden still, mit Untertiteln.",
    "upNext": "Nächste Reise",
    "shape": "{n} Stationen · {m} Min.",
    "take": "Steuerung übernehmen",
    "takeTitle": "Die Reisen anhalten und die Karte selbst bewegen"
  },
  "drift": {
    "name": "Treiben",
    "pause": "Pause (Leertaste)",
    "resume": "Weiter (Leertaste)",
    "next": "Nächster Ort (N)",
    "options": "Optionen",
    "optionsTitle": "Wodurch man reist, was gezeigt wird und das Tempo",
    "leave": "Das Treiben beenden (Esc)",
    "through": "Reisen durch",
    "cats": {
      "craft": "Raumfahrzeuge",
      "worlds": "Welten",
      "small": "Kleinkörper",
      "stars": "Sterne",
      "deep": "Deep Sky"
    },
    "show": "Zeigen",
    "real": "Echte Modelle",
    "realTitle": "Nur Dinge mit einem echten Modell, einer Karte oder einem Foto",
    "names": "Namen",
    "namesTitle": "Der Name und die Zahlen neben jedem Ort",
    "bare": "Nur das All",
    "bareTitle": "Nichts als der Himmel und die Dinge darin: keine Namen, Markierungen, Linien oder Bereiche",
    "pace": "Tempo",
    "paces": {
      "calm": "Ruhig",
      "steady": "Gleichmäßig",
      "brisk": "Zügig"
    },
    "hint": "Es treibt dahin. Ziehe die Karte, um die Steuerung zu übernehmen",
    "nothing": "Mit diesen Einstellungen gibt es nichts, wodurch man treiben könnte",
    "notFromGround": "Das Treiben beginnt im All, nicht vom Boden aus"
  },
  "tour": {
    "label": "Der Rundgang",
    "micro": "Rundgang",
    "count": "{n} / {of}",
    "next": "Weiter",
    "nextTitle": "Der nächste Schritt (N)",
    "done": "Fertig",
    "doneTitle": "Den Rundgang beenden",
    "skip": "Überspringen",
    "skipTitle": "Den Rundgang verlassen (Esc)",
    "voice": "Stimme",
    "voiceTitle": "Jeden Schritt vorlesen, mit einer synthetischen Stimme",
    "waited": "Sieh dich um, dann geht es weiter.",
    "invite": "Zum ersten Mal hier: Mach den Rundgang",
    "inviteTitle": "Acht Schritte rund um die Karte"
  },
  "undo": {
    "moved": "Zu {name} gewechselt",
    "movedNowhere": "Die Ansicht hat sich bewegt",
    "night": "Nacht in {name}: die weite Ansicht",
    "back": "Zurück dorthin, wo du warst",
    "done": "Wieder dort, wo du warst"
  },
  "searchRows": {
    "kinds": {
      "sun": "Stern",
      "planet": "Planet",
      "moon": "Mond",
      "station": "Raumstation",
      "satellite": "Satellit",
      "telescope": "Weltraumteleskop",
      "probe": "Raumfahrzeug",
      "rocket": "Rakete",
      "launch": "Start",
      "debris": "Trümmer",
      "asteroid": "Asteroid",
      "comet": "Komet",
      "site": "Ort",
      "landing": "Landeplatz",
      "star": "Stern",
      "exoplanet": "Planet eines anderen Sterns",
      "dso": "Deep-Sky-Objekt",
      "storm": "Tropischer Wirbelsturm",
      "oddity": "Kuriosität",
      "earthevent": "Ereignis auf der Erde",
      "blackhole": "Schwarzes Loch",
      "pulsar": "Pulsar",
      "magnetar": "Magnetar",
      "quasar": "Quasar"
    },
    "upNow": "jetzt am Himmel, im {compass}",
    "lowNow": "jetzt tief im {compass}",
    "downNow": "jetzt unter deinem Horizont",
    "trip": "Reise",
    "starPattern": "Sternbild",
    "asterism": "Sternfigur in {name}",
    "fleet": "Satelliten-Konstellation · drücken, um sie auf dem Globus hervorzuheben",
    "mission": "Mission",
    "eventName": "{mission}: {title}",
    "event": "Missionsereignis · {date}",
    "eventNoDate": "Missionsereignis",
    "group": "Satelliten-Konstellation · {n} Satelliten auf der Karte · drücken, um sie aufzulisten",
    "nearMe": "Heute Nacht in meiner Nähe",
    "nearMeSub": "Was an deinem Himmel steht"
  },
  "countdown": {
    "go": "Start freigegeben",
    "tbc": "Zeit noch zu bestätigen",
    "tbd": "Zeit nicht festgelegt",
    "hold": "Angehalten: Der Countdown pausiert",
    "inFlight": "Im Flug",
    "success": "Gestartet",
    "deployed": "Nutzlast ausgesetzt",
    "failure": "Der Start ist fehlgeschlagen",
    "partial": "Ein Teilversagen",
    "byPlan": "Nach Plan. Keine neuere Meldung",
    "byPlanClimbing": "Nach Plan, im Aufstieg. Keine neuere Meldung",
    "age": "gelesen {age}"
  },
  "today": {
    "title": "Heute",
    "moonTitle": "Mond: {phase}",
    "moonLine": "{pct} % beleuchtet · {next} am {date}",
    "moonNext": [
      "Neumond",
      "erstes Viertel",
      "Vollmond",
      "letztes Viertel"
    ],
    "approachLine": "{value} · {detail}",
    "launchedKicker": "Letzte 30 Tage",
    "launched": "{n} neue Objekte im Orbit",
    "launchedLine": "Neuestes: {name}",
    "debris": "Trümmer in Zahlen",
    "debrisClose": "Die Trümmeransicht schließen",
    "debrisTitle": "Zählt alles, was im Orbit verfolgt wird. Liest den ganzen Katalog, etwa 1,5 MB"
  },
  "sentence": {
    "one": "{a}.",
    "two": "{a}; {b}.",
    "title": "Quellen: {sources}. Drücken, um hinzugehen",
    "names": {
      "sat-25544": "die ISS",
      "sat-48274": "Tiangong"
    },
    "pass": "{name} überfliegt dich {when}",
    "launch": "{name} soll {when} starten",
    "showerToday": "heute: Maximum der {name}",
    "showerTomorrow": "morgen: Maximum der {name}",
    "moonName": "Der Mond",
    "moonPhases": [
      "Neumond",
      "",
      "Vollmond",
      ""
    ],
    "moonToday": "heute ist {phase}",
    "moonOne": "bis {phase} ist es noch ein Tag",
    "moonDays": "bis {phase} sind es noch {n} Tage",
    "moonLit": "der Mond ist zu {pct} % beleuchtet",
    "crew": "gerade sind {n} Menschen im Orbit",
    "crewOne": "gerade ist ein Mensch im Orbit",
    "storms": "{n} Stürme drehen sich",
    "stormOne": "ein Sturm dreht sich",
    "approach": "{name} passiert die Erde {when}",
    "launched": "{n} neue Objekte haben in 30 Tagen den Orbit erreicht",
    "dateToday": "heute ist {date}",
    "dateClock": "die Uhr steht auf {date}",
    "sources": {
      "pass": "Bahnelemente von CelesTrak",
      "launch": "Launch Library 2",
      "shower": "der Meteorstrom-Kalender der IMO",
      "moon": "Astronomy Engine",
      "crew": "Launch Library 2",
      "storms": "GDACS",
      "approach": "NASA JPL",
      "launched": "CelesTrak",
      "clock": "die Uhr deines Geräts"
    }
  },
  "wonder": {
    "kicker": "Wunder des Tages",
    "label": "Wunder des Tages: {title}"
  },
  "story": {
    "kicker": "Geschichte dieser Woche · Woche {week}",
    "label": "Geschichte dieser Woche: {title}",
    "ruleTitle": "Wie es berechnet wurde: {rule}",
    "lowest": {
      "title": "Am niedrigsten in unserem Katalog: {name}",
      "line": "Nie höher als {apogee} km, bis hinunter auf {perigee} km, ein Umlauf in {min} Min.",
      "rule": "Niedrigster höchster Punkt von {n} Bahnelementsätzen, die weniger als 7 Tage alt sind"
    },
    "farthest": {
      "title": "Am weitesten draußen in unserem Katalog: {name}",
      "line": "Hinaus bis {apogee} km, zurück bis {perigee} km, ein Umlauf in {lap}.",
      "hours": "{n} Stunden",
      "days": "{n} Tagen",
      "rule": "Höchster Punkt von {n} Bahnelementsätzen, die weniger als 7 Tage alt sind"
    },
    "busiest": {
      "title": "Die belebteste Höhe, die wir kennen: {lo} bis {hi} km",
      "line": "{n} der {total} Objekte, die wir kennen, fliegen dort: {pct} von 100.",
      "rule": "Die vollsten {band} km mittlerer Höhe in {n} Sätzen, die weniger als 7 Tage alt sind"
    },
    "oldest": {
      "title": "Ältester Start in unserem Katalog: {name}",
      "line": "Gestartet {year}, seit {years} Jahren oben, ein Umlauf in {min} Min.",
      "rule": "Frühestes Startjahr von {n} Bahnelementsätzen, die weniger als 7 Tage alt sind"
    }
  },
  "happened": {
    "flown": "Gestartet {age}",
    "lost": "Start fehlgeschlagen {age}"
  },
  "passport": {
    "title": "Reisepass",
    "openTitle": "Wo du gewesen bist, nur in diesem Browser gespeichert",
    "summary": "{places} · {n} von {total} Reisen",
    "places": "{n} Orte",
    "placeOne": "{n} Ort",
    "kept": "Nur in diesem Browser gespeichert, nie gesendet.",
    "notKept": "Hier ist nichts: Dein Browser speichert nichts.",
    "placesTitle": "Orte, die du geöffnet hast",
    "tripsTitle": "Beendete Reisen",
    "outOf": "{n} von {total}",
    "barLabel": "{n} von {total} Reisen beendet",
    "placeTitle": "Zu {name} gehen",
    "noPlaces": "Noch keine Orte. Öffne einen auf der Karte.",
    "noTrips": "Noch keine Reise beendet.",
    "seenTitle": "Mit eigenen Augen gesehen",
    "noSeen": "Noch nichts abgehakt. Ein Steckbrief hat den Knopf „Selbst gesehen“.",
    "seenIt": "Selbst gesehen",
    "toolsLabel": "Mehr zu diesem Objekt",
    "seenOn": "Gesehen am {date}",
    "seenTitleOff": "Abhaken, wenn du es mit eigenen Augen gesehen hast",
    "seenTitleOn": "Als gesehen abgehakt. Drücken, um den Haken zurückzunehmen",
    "seenNotKept": "Dieser Browser speichert nichts, der Haken bleibt nicht",
    "remind": "Erinnere mich",
    "remindTitle": "Lädt eine Kalenderdatei mit einer Erinnerung herunter: {title}",
    "forget": "Vergiss mich",
    "forgetConfirm": "Ja, vergessen",
    "forgetTitle": "Löscht hier Reisepass, Herzen, Punkte, Lernpfad-Haken und Ton-Auswahl",
    "forgotten": "Vergessen. Dieser Browser speichert jetzt nichts mehr.",
    "stamp": "Reise {n} von {total} · {date}",
    "stampPlaces": "bisher {places} geöffnet",
    "resume": "Weiter ab Station {n}"
  },
  "kept": {
    "title": "Was diese Seite auf deinem Gerät speichert",
    "lines": [
      "Dein Reisepass: geöffnete Orte, beendete Reisen, als gesehen abgehakte Dinge.",
      "Deine Herzen: was du als Favoriten behältst.",
      "Deine Punkte bei den drei Fragen jeder Reise und die Schritte der Lernpfade, die du als erledigt markiert hast.",
      "Deine Auswahl für Ton und Stimme und wie du die Bereiche hinterlassen hast.",
      "Eine Kopie der Daten, die zuletzt gelesen wurden, damit sich die Karte ohne Verbindung öffnet.",
      "Während ein Bildschirm von allein läuft, ein kurzes Protokoll seiner Reisen, nur für diesen Tab."
    ],
    "place": "Dein Ort wird auf ein Zehntel Grad gerundet und nur so lange behalten, wie diese Seite offen ist.",
    "none": "Nichts davon wird irgendwohin gesendet. Die Karte braucht kein Konto, und Analysen laufen nur, wenn du zustimmst. „Vergiss mich“ im Reisepass löscht den Reisepass, die Herzen, die Punkte, die Lernpfad-Haken und die Ton-Auswahl."
  },
  "buildInfo": {
    "line": "Gebaut aus {sha}, {date}",
    "title": "Der Commit, aus dem diese Seite gebaut wurde, auf GitHub",
    "href": "https://github.com/Sara-Managed-Projects/space-radar/commit/{sha}"
  },
  "realLook": {
    "title": "Sieht der Weltraum so aus?",
    "lead": "Wo die Dinge sind und wie sie sich bewegen, ist gemessen oder berechnet. Wie sie aussehen, kommt aus drei Arten von Bildern.",
    "kinds": [
      [
        "Ein 3D-Modell",
        "Die Nebel und Galaxien sind 3D-Modelle aus veröffentlichten Messungen, ihr Licht aus Teleskopfotos (lang belichtet); wo es noch kein Modell gibt, ein sanftes Leuchten in seiner Größe. Für das Auge ist dasselbe Gas ein schwaches graues Leuchten. Ein Steckbrief kann das Foto neben dem Modell zeigen."
      ],
      [
        "Eine Karte auf einem Modell",
        "Planeten und Monde sind Kugeln mit Karten, die aus Bildern von Raumsonden gemacht sind, manche davon von einem Künstler geglättet. Raumfahrzeuge sind 3D-Modelle: die veröffentlichten Dateien der NASA, wo es sie gibt, und eigene Nachbauten nach veröffentlichten Maßen und Bildern. Jede Karte sagt, welches. Das Licht darauf ist für den gezeigten Moment berechnet."
      ],
      [
        "Eine künstlerische Darstellung",
        "Niemand hat die Oberfläche eines Planeten bei einem anderen Stern gesehen. Diese Gesichter sind aus einer gemessenen Größe und Temperatur ausgedacht, und ihre Steckbriefe sagen das."
      ]
    ],
    "foot": "Größen und Abstände werden manchmal verändert, damit man ein Ding überhaupt sehen kann. Wo das so ist, sagt es der Steckbrief oder das Bild."
  },
  "debris": {
    "title": "Trümmer im Orbit",
    "reading": "Der Katalog wird gelesen, etwa 1,5 MB",
    "failed": "Der Katalog ließ sich nicht lesen.",
    "retry": "Nochmal versuchen",
    "empty": "Der Katalog führt nichts im Orbit auf.",
    "lead": "{gone} der {total} im Orbit verfolgten Dinge funktionieren nicht mehr.",
    "kinds": {
      "debris": "Trümmerstücke",
      "rocket": "ausgediente Raketenkörper",
      "dead": "tote Satelliten",
      "working": "funktionierende Satelliten"
    },
    "bandsTitle": "Nach Höhe",
    "bands": {
      "low": "Unter 600 km",
      "crowded": "600 bis 1 000 km",
      "upper": "1 000 bis 2 000 km",
      "medium": "2 000 bis 34 000 km",
      "geo": "Um 36 000 km",
      "beyond": "Jenseits von 37 600 km",
      "stretched": "Gestreckte Bahnen"
    },
    "bandAria": "{band}: {total} insgesamt. {debris} Trümmerstücke, {rocket} Raketenkörper, {dead} tote Satelliten, {working} funktionierende.",
    "show": "Auf der Karte zeigen",
    "hide": "Von der Karte ausblenden",
    "showTitle": "Jedes Trümmerstück und jede ausgediente Rakete, nach Art gefärbt",
    "drawn": "{n} Punkte: Grau sind Trümmer, Gelb eine ausgediente Rakete. Jeder liegt in seiner echten Höhe und Neigung, an einem erfundenen Ort auf seiner Bahn.",
    "storiesTitle": "Aus dem Katalog",
    "oneObject": "Ein Objekt",
    "objects": "{n} Objekte",
    "oneLaunch": "einem Start",
    "launches": "{n} Starts",
    "oneThing": "Ein Ding",
    "things": "{n} Dinge",
    "storyLaunched": "In der Woche bis {date} neu im Katalog: {objects} aus {launches}.",
    "storyCameDown": "In dieser Woche wieder in die Atmosphäre eingetreten: {things}.",
    "storyCameDownBiggest": "In dieser Woche wieder in die Atmosphäre eingetreten: {things}, das größte davon {name}.",
    "storyCloud": "Die größte Trümmerwolke stammt von {name}: {pieces} Teile noch im Orbit.",
    "storyClouds": "Die größten Trümmerwolken: {name}, {pieces} Teile noch oben; dann {name2}, {pieces2}, und {name3}, {pieces3}.",
    "storyOldest": "Das älteste Ding, das noch im Orbit ist, ist {name}, gestartet {year}: {years} Jahre voller Umläufe.",
    "untracked": "Zu klein zum Verfolgen, nach dem Modell der ESA: etwa {mid} Millionen Teile von 1 bis 10 cm und {small} Millionen von 1 mm bis 1 cm, Stand {when}. Eine Schätzung, keine Zählung.",
    "untrackedSource": "Statistiken der ESA zur Weltraumumgebung",
    "honesty": "Gezählt nach dem Katalog von CelesTrak, wie er am {date} gelesen wurde: was Radar verfolgen kann, ab etwa 10 cm Größe. Kleinere Teile sind weit zahlreicher und stehen in keinem Katalog. Wo ein Punkt auf seiner Bahn liegt, ist illustrativ.",
    "drawnPlaced": "{n} Punkte: Grau sind Trümmer, Gelb eine ausgediente Rakete. {placed} liegen dort, wo ihr eigener Bahnelementesatz sie hinsetzt; die übrigen {rest} liegen in ihrer echten Höhe und Neigung, an einem erfundenen Ort auf der Bahn.",
    "honestyPlaced": "Gezählt nach dem Katalog von CelesTrak, wie er am {date} gelesen wurde: was Radar verfolgen kann, ab etwa 10 cm Größe. Kleinere Teile sind weit zahlreicher und stehen in keinem Katalog. Die Orte stammen aus den Bahnelementesätzen von CelesTrak vom {built}; ein Punkt ohne veröffentlichten Bahnelementesatz liegt an einem erfundenen Ort auf seiner Bahn, und sein Steckbrief sagt es."
  },
  "klassFar": {
    "dwarf": "Zwergplanet",
    "interstellar": "Interstellares Objekt"
  },
  "moments": {
    "title": "Wofür bist du hier",
    "wonder": {
      "id": "wonder",
      "label": "Staunen",
      "hint": "Flieg herum und tippe auf irgendetwas."
    },
    "now": {
      "id": "now",
      "label": "Jetzt",
      "hint": "Was in dieser Minute über deinem Kopf ist."
    },
    "next": {
      "id": "next",
      "label": "Bald",
      "hint": "Was kommt, und wann."
    }
  },
  "audio": {
    "on": "Ton: an",
    "off": "Ton: aus",
    "toggleTitle": "Musik und Geräusche. Aus, bis du sie einschaltest; auf diesem Gerät gemerkt.",
    "mute": "Stumm",
    "unmute": "Ton",
    "muteTitle": "Musik und Geräusche ausschalten",
    "unmuteTitle": "Musik und Geräusche einschalten",
    "panelTitle": "Ton",
    "panelNote": "Eine leise Musik für die Karte und ihre Reisen. Nichts wird heruntergeladen, bevor du sie einschaltest.",
    "creditsLine": "Musik und Geräusche: {credits}",
    "narrationCredit": "Erzählung: eine synthetische Stimme, Kokoro-82M (af_heart), Apache-2.0"
  },
  "dwarfLook": {
    "colour": "In der Farbe gezeichnet, die an seinem Licht gemessen wurde (B−V {bv}, V−R {vr}), so hell, wie seine Oberfläche Licht zurückwirft (Albedo {albedo}), auf einer gestauchten Skala, damit auch die dunkelste dieser Welten noch zu sehen ist.",
    "colourRed": "In der Farbe gezeichnet, die an seinem Licht gemessen wurde (B−V {bv}, V−R {vr}), eines der rötesten Dinge im Sonnensystem, so hell, wie seine Oberfläche Licht zurückwirft (Albedo {albedo}), auf einer gestauchten Skala, damit auch die dunkelste dieser Welten noch zu sehen ist.",
    "shapeEgg": "Seine Form ist das Ei, das seine Lichtkurve und eine Sternbedeckung von 2017 gemessen haben, {a} × {b} × {c} km.",
    "shapeMeasured": "Seine Form ist die, die Sternbedeckungen gemessen haben.",
    "shapeUnknown": "Seine Form wurde nie gemessen, deshalb ist es rund gezeichnet.",
    "ring": "Sein Ring liegt in seiner gemessenen Entfernung, Breite und Undurchsichtigkeit; wie der Ring am Himmel geneigt ist, wird nicht gezeichnet.",
    "faintRings": "Seine zwei Ringe, 2023 entdeckt, sind bei ihrer echten Undurchsichtigkeit zu schwach zum Sehen, deshalb werden sie nicht gezeichnet.",
    "surface": "Kein Teleskop hat seine Oberfläche aufgelöst: Nichts darauf wird gezeichnet, und es ist ruhend gezeichnet, ohne Drehung.",
    "source": "Zahlen: {src}."
  },
  "worldFace": {
    "titan": {
      "title": "Titan, auf zwei Arten",
      "modes": {
        "own": "Infrarot",
        "radar": "Radar"
      },
      "notes": {
        "own": "Titans Boden, wie ihn Cassinis Kamera durch den Dunst im nahen Infrarotlicht (938 nm) sah, im Orange des Dunstes. Die Meere im Norden sind entlang der Umrisse abgedunkelt, die Cassinis Radar gezeichnet hat, und aus der Nähe, wo sich die Sonne in ihnen spiegelt, glitzern sie: Wo das Glitzern fällt, ist berechnet; seine Größe und Helligkeit sind illustrativ.",
        "radar": "Streifen von Titans Boden, wie ihn Cassinis Radar durch den Dunst sah, 2004 bis 2015: Hell ist rauer Boden oder zum Radar geneigter Boden, dunkel ist glatt, und die Meere aus flüssigem Methan und Ethan sind schwarz. Das Grau stammt von uns: Radar hat keine Farbe. Das Radar sah 61 % von Titan; zwischen seinen Streifen scheint die Infrarotkarte durch, abgedunkelt, in Orange. USGS Astrogeology und NASA/JPL-Caltech, gemeinfrei."
      }
    },
    "venus": {
      "title": "Venus, auf zwei Arten",
      "modes": {
        "own": "Wolken",
        "surface": "Boden"
      },
      "notes": {
        "own": "Die Wolkenobergrenzen, das Einzige, was ein Auge oder ein Teleskop je von der Venus sieht.",
        "surface": "Der Boden unter den Wolken, von der NASA-Sonde Magellan zwischen 1990 und 1992 per Radar aus dem Orbit kartiert. Hell ist rauer Boden und dunkel ist glatt. Das Orange ist hinzugefügt, und die Streifen, die Magellan verpasst hat, sind von ihren Rändern aus aufgefüllt. Er wird von der Sonne beleuchtet, als wären die Wolken nicht da: Seine Berge und Steilhänge aus Magellans Höhenmesser, sechsmal höher gezeichnet, werfen ihre Schatten. Er bewegt sich nicht mit den Wolken."
      }
    },
    "jupiter": {
      "title": "Jupiter, auf zwei Arten",
      "modes": {
        "own": "Künstlerkarte",
        "hubble": "So sah ihn Hubble"
      },
      "notes": {
        "own": "Eine Karte eines Künstlers, aus Bildern von Raumsonden gemacht und geglättet (Solar System Scope). Es ist das Bild, das die meisten Menschen kennen.",
        "hubble": "Jupiter, wie Hubble ihn am 11. Dezember 2025 kartiert hat. Die Bänder sind dort, wo sie an jenem Tag waren, und keine Wolke ist dort, wo sie heute ist. Die Farben sind Hubbles rote, grüne und violette Filter, ein wenig gelber, als ein Auge sie sähe. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, bearbeitet."
      }
    },
    "saturn": {
      "title": "Saturn, auf zwei Arten",
      "modes": {
        "own": "Künstlerkarte",
        "hubble": "So sah ihn Hubble"
      },
      "notes": {
        "own": "Eine Karte eines Künstlers, aus Bildern von Raumsonden gemacht und geglättet (Solar System Scope). Es ist das Bild, das die meisten Menschen kennen.",
        "hubble": "Saturn, wie Hubble ihn am 29. August 2025 kartiert hat, in Hubbles roten, grünen und violetten Filtern, ein wenig gelber, als ein Auge ihn sähe. Der Streifen am Äquator, den die Ringe an jenem Tag verdeckten, ist aus den Wolken auf beiden Seiten aufgefüllt. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, bearbeitet."
      }
    },
    "uranus": {
      "title": "Uranus, auf zwei Arten",
      "modes": {
        "own": "Künstlerkarte",
        "hubble": "So sah ihn Hubble"
      },
      "notes": {
        "own": "Eine Karte eines Künstlers, aus Bildern von Raumsonden gemacht und geglättet (Solar System Scope). Es ist das Bild, das die meisten Menschen kennen.",
        "hubble": "Uranus, wie Hubble ihn am 23. Oktober 2025 kartiert hat. Der Planet liegt auf der Seite, mit dem Nordpol zu uns, deshalb sah Hubble nur die nördliche Hälfte; die südliche Hälfte bekommt die Farbe des Äquators, statt dass etwas geraten wird. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, bearbeitet."
      }
    },
    "neptune": {
      "title": "Neptun, auf zwei Arten",
      "modes": {
        "own": "Künstlerkarte",
        "hubble": "So sah ihn Hubble"
      },
      "notes": {
        "own": "Eine Karte eines Künstlers, aus Bildern von Raumsonden gemacht und geglättet (Solar System Scope). Es ist das Bild, das die meisten Menschen kennen.",
        "hubble": "Neptun, wie Hubble ihn am 24. August 2025 kartiert hat: blasser als die berühmten Bilder. Der ferne Norden lag außerhalb von Hubbles Sicht und bekommt die Farbe der letzten Wolken, die Hubble sah, statt dass etwas geraten wird. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, bearbeitet."
      }
    }
  },
  "exposure": {
    "panelTitle": "Belichtung",
    "modes": {
      "eye": "Auge",
      "camera": "Kamera",
      "deep": "Tief"
    },
    "notes": {
      "eye": "Was du von einem dunklen Ort aus sehen würdest: schwach und grau.",
      "camera": "Eine Langzeitbelichtung: minutenlang gesammeltes Licht, so wie eine Kamera es festhält.",
      "deep": "Die Dehnung einer Sternwarte: das schwächste Gas angehoben."
    },
    "real": "Das Gas ist echt und schwach: Für das Auge am Teleskop ist es ein graues Leuchten, weil das Auge nachts keine Farbe sieht. Die Karte zeichnet es als 3D-Modell; das Foto, das der Schieberegler zeigt, ist eine Langzeitbelichtung.",
    "colours": {
      "broadband": "Es wurde durch breite Farbfilter aufgenommen ({filters}), die Farben sind also nahe an dem, was ein viel empfindlicheres Auge sähe.",
      "mixed": "Es wurde durch breite Farbfilter aufgenommen, dazu ein schmaler für leuchtenden Wasserstoff ({filters}), das rote Gas ist hier also stärker, als ein Auge es fände.",
      "narrowband": "Seine Farben sind zugeordnet: Jede ist das Licht eines einzelnen Gases durch einen schmalen Filter ({filters}), gewählt, um die Struktur zu zeigen, nicht das, was ein Auge sähe.",
      "infrared": "Es wurde in Infrarotlicht aufgenommen, das kein Auge sehen kann ({filters}), deshalb ist jede Farbe hier gewählt: Es zeigt, was da ist, nicht was ein Auge sähe.",
      "unstated": "Sein Archiv sagt nicht, welche Filter benutzt wurden, deshalb sagen wir nicht, ob das die Farben sind, die ein Auge sähe."
    },
    "part": "Es zeigt {part}, nicht das Ganze.",
    "creditLead": "Bild: ",
    "creditTail": " · {licence}, Ränder von uns ausgeblendet und Himmel abgedunkelt"
  },
  "look": {
    "panelTitle": "Aussehen",
    "modes": {
      "measured": "Gemessen",
      "film": "Film"
    },
    "titles": {
      "measured": "Nur das, was gemessen oder modelliert ist, in echter Geschwindigkeit",
      "film": "Fügt erzeugte Details und illustratives Wetter hinzu"
    }
  },
  "lookSaid": {
    "measured": "Aussehen „Gemessen“: Nichts Erzeugtes oder Illustratives wird darauf gezeichnet.",
    "film": "Aussehen „Film“: Erzeugte Details und illustratives Wetter werden gezeichnet.",
    "worlds": {
      "saturn": "Wetter: Die Bänder bewegen sich mit den Windgeschwindigkeiten, die Cassini gemessen hat. Modellierte Bewegung, nicht die Wolken von heute."
    },
    "also": {
      "venus": "Blitze auf der Venus wurden gemeldet und sind noch umstritten; es wird keiner gezeichnet."
    },
    "turning": {
      "jupiter": "Aus der Nähe drehen sich das Oval BA und drei weiße Ovale dort, wo die Karte sie hat."
    },
    "poles": {
      "jupiter": "Die Zyklone um jeden Pol sind nach Junos Beobachtungen von 2017 modelliert, acht rund um einen im Norden und fünf im Süden: eine Rekonstruktion, kein Foto."
    },
    "sun": {
      "measured": "Aussehen „Gemessen“: Die erzeugte Körnung ist aus, und Korona und Protuberanzen stehen still.",
      "film": "Aussehen „Film“: Die Körnung ist erzeugt, und Korona und Protuberanzen bewegen sich wie gezeichnet, nicht wie gemessen."
    }
  },
  "otherLight": {
    "panelTitle": "Anderes Licht",
    "bands": {
      "visible": "Sichtbar",
      "nearinfrared": "Nahes Infrarot",
      "infrared": "Mittleres Infrarot",
      "microwave": "Mikrowellen",
      "gamma": "Gammastrahlen"
    },
    "notes": {
      "visible": "Der Himmel, wie Augen und Kameras ihn sehen.",
      "nearinfrared": "Nahes Infrarot, in Falschfarben: Sternlicht durch den Staub.",
      "infrared": "Mittleres Infrarot, in Falschfarben: warmer Staub und kühle Sterne.",
      "microwave": "Mikrowellen, als Helligkeit: die Galaxis über dem ältesten Licht.",
      "gamma": "Gammastrahlen, in Falschfarben: Pulsare, Blazare, das Leuchten kosmischer Strahlung."
    },
    "colours": {
      "nearinfrared": "Rot ist 2,2 µm, Grün 1,7 µm, Blau 1,2 µm (2MASS)",
      "infrared": "Rot ist 22 µm, Grün 4,6 µm, Blau 3,4 µm (WISE)",
      "microwave": "Ein Band, 94 GHz, als Helligkeit gezeichnet (WMAP)",
      "gamma": "Rot ist 0,3 bis 1 GeV, Grün 1 bis 3, Blau über 3 (Fermi)"
    },
    "mixLabel": "Vom sichtbaren Himmel zu {band}",
    "mixLabelFrom": "Von {from} zu {band}",
    "mixValue": "{pct} % {band}",
    "fromLabel": "Von",
    "fromGroup": "Das Licht, bei dem der Regler beginnt",
    "blink": "Blinken",
    "blinkTitle": "Zum anderen Ende des Reglers springen",
    "whyPair": { "nearinfrared_infrared": "Nahes Infrarot blickt durch den Staub; mittleres sieht ihn leuchten." },
    "whyAny": "Zwei Lichter, ein Himmel: Jedes zeigt, was das andere verbirgt.",
    "loading": "Das Bild des ganzen Himmels wird geholt.",
    "failed": "Dieses Bild ist nicht angekommen. Der Himmel ist, wie er war.",
    "creditLead": "Himmelsdurchmusterung: ",
    "creditAnd": " und ",
    "creditTail": ". Kacheln: CDS, Straßburg."
  },
  "overlay": {
    "panelTitle": "Erddaten",
    "keyTitle": "Jetzt auf dem Globus",
    "keyOff": "Wegnehmen",
    "keyOffTitle": "Die Erde so zeigen, wie sie ist",
    "none": "Keine",
    "loading": "Die NASA wird nach dem Bild gefragt.",
    "failed": "Dieses Bild ist nicht angekommen. Der Globus ist, wie er war.",
    "noEarth": "Wird auf der Erde gezeigt, wenn sie im Bild ist.",
    "line": "{what} {dated} {made} {credit}",
    "dated": {
      "daily": "Das Bild zeigt den {date}.",
      "monthly": "Das Bild ist der Mittelwert von {date}."
    },
    "made": {
      "measured": "Aus dem Orbit gemessen; leer, wo nichts gesehen wurde.",
      "analysed": "Gemessen, mit aufgefüllten Lücken.",
      "modelled": "Ein Wettermodell, mit Messungen gefüttert, kein direktes Bild."
    },
    "credit": "Daten: {credit}, über NASA GIBS. Eine Karte von Daten, kein Foto.",
    "wind": {
      "title": "Wind",
      "loading": "Das Windfeld wird angefragt.",
      "failed": "Das Windfeld ist nicht angekommen. Der Globus ist, wie er war.",
      "what": "Der Wind zehn Meter über dem Boden; die Farbe ist seine Geschwindigkeit.",
      "dated": "Die Vorhersage gilt für den {date}, {time} UTC.",
      "mean": "Im Mittel etwa {mean} m/s, bis zu {max}.",
      "sped": "Die Striche bewegen {n} Stunden Wind in einer Sekunde.",
      "spedDay": "Die Striche bewegen einen Tag Wind in einer Sekunde.",
      "still": "Jeder Strich ist ein Stück der Strömung, stillstehend.",
      "credit": "Daten: {credit}. Ein Wettermodell, keine Messung."
    },
    "currents": {
      "title": "Meeresströmungen",
      "loading": "Die Meeresströmungen werden angefragt.",
      "failed": "Die heutigen Meeresströmungen sind nicht da. Der Globus ist, wie er war.",
      "what": "Strömungen an der Meeresoberfläche; die Farbe ist die Temperatur des Wassers.",
      "dated": "Berechnet aus der Höhe des Meeres, die Satelliten am {date} gemessen haben: die stetige Strömung, ohne Gezeiten und Winddrift, am unsichersten am Äquator.",
      "tempDated": "Temperatur gemessen am {date}, Lücken aufgefüllt.",
      "tempMissing": "Ein grauer Strich ist Wasser ohne Temperatur in den Daten.",
      "sped": "Die Striche bewegen {n} Tage Drift in einer Sekunde; ein langer Strich ist schnelles Wasser.",
      "spedHours": "Die Striche bewegen {n} Stunden Drift in einer Sekunde; ein langer Strich ist schnelles Wasser.",
      "still": "Jeder Strich ist ein Stück der Strömung, stillstehend; ein langer ist schnelles Wasser.",
      "credit": "Daten: {credit}."
    },
    "legendAria": "{title}, von {low} bis {high} {unit}",
    "legendHigh": "{high} {unit}"
  },
  "figures": {
    "line": "Die Figuren sind eine Überlieferung, von uns gezeichnet; die Sterne an ihren Ecken stehen in ihren gemessenen Entfernungen.",
    "lineSky": "Die Figuren sind eine Überlieferung, von uns gezeichnet, über den Sternen, wie man sie von der Erde aus sieht.",
    "ecliptic": "Die gestrichelte Linie ist die Ekliptik, der Weg der Sonne durch das Jahr.",
    "distance": "{n} Lj",
    "namedDistance": "{name}, {n} Lj"
  },
  "colourKey": {
    "title": "Farbe nach",
    "unknown": "für diese nicht bekannt",
    "scope": "Gezählt wird, was von hier aus gezeichnet ist, auf den eingeschalteten Ebenen.",
    "byLayer": "Die Form ist, was es ist; die Farbe ist seine Ebene.",
    "crewed": "davon gebaut, um eine Besatzung zu tragen",
    "swarm": "davon in einer großen Konstellation"
  },
  "trajectory": {
    "label": "Sein Weg, die nächsten eineinhalb Umläufe",
    "ariaLabel": "Höhe über der Zeit und die Bodenspur auf einer flachen Karte",
    "km": "{n} km",
    "now": "jetzt",
    "laps": "1½ Umläufe später",
    "north": "N",
    "south": "S",
    "note": "Berechnet aus denselben Bahnelementen wie der Punkt; die Karte ist der Boden direkt darunter."
  },
  "timeFacts": {
    "label": "Die nächsten 90 Minuten",
    "barLabel": "Sonnenlicht und Schatten in den nächsten 90 Minuten: {parts}",
    "barSunlit": "{mins} Min. im Sonnenlicht",
    "barShadow": "{mins} Min. im Schatten der Erde",
    "now": "jetzt",
    "end": "+90 Min.",
    "entersShadowIn": "Tritt in {mins} in den Schatten der Erde ein",
    "entersSunlightIn": "Kommt in {mins} ins Sonnenlicht",
    "entersShadowAt": "Tritt um {time} in den Schatten der Erde ein",
    "entersSunlightAt": "Kommt um {time} ins Sonnenlicht",
    "allSunlit": "Während der gesamten nächsten 90 Minuten im Sonnenlicht",
    "allShadow": "Während der gesamten nächsten 90 Minuten im Schatten der Erde",
    "minutes": "{n} Min.",
    "underAMinute": "weniger als einer Minute",
    "lapIn": "Beendet diesen Umlauf in {mmss}",
    "lapAt": "Beendet diesen Umlauf um {time}",
    "orbit": "Umlauf {n} seit dem Start",
    "orbitNote": "Erschlossen: die Zählung des Katalogs zum Zeitpunkt der Bahnelemente, plus die Umläufe seither.",
    "launched": "Gestartet {year}",
    "nowSunlit": "Im Sonnenlicht",
    "nowShadow": "Im Schatten der Erde",
    "shadowIn": "Schatten in {mins}",
    "sunlightIn": "Sonnenlicht in {mins}",
    "shadowAt": "Schatten um {time}",
    "sunlightAt": "Sonnenlicht um {time}",
    "lapEndsIn": "Umlauf endet in {mmss}",
    "lapEndsAt": "Umlauf endet um {time}"
  },
  "train": {
    "label": "In einem Satellitenzug",
    "oneOf": "Einer von {n}, die zusammen gestartet sind ({designator}).",
    "youLead": "Dieser führt.",
    "leads": "{name} führt; dieser steht an Position {position} in der Reihe.",
    "stillRaising": "Steigt noch als eine Reihe, etwa {alt} km hoch – die Lichterkette, von der Leute berichten.",
    "spreadOut": "Jetzt verteilt, etwa {alt} km hoch; keine Reihe mehr am Himmel."
  },
  "aboard": {
    "label": "Auch an Bord",
    "openTitle": "Den Steckbrief dazu öffnen",
    "note": "Diese haben keinen eigenen Punkt. Sie sind genau dort, wo dieses Raumfahrzeug ist, weil sie daran festgeschraubt sind.",
    "backTitle": "Den Steckbrief des Raumfahrzeugs öffnen, das dies trägt"
  },
  "myth": {
    "label": "Oft gesagt",
    "line": "{claim} – {correction}",
    "contested": "Oft gesagt und wirklich umstritten: {claim} – {correction}"
  },
  "source": {
    "prefix": "Quelle",
    "unknown": "Quelle nicht verzeichnet",
    "fetched": "gelesen {age}",
    "waypoint": "Position: Wegpunkt der NASA für Sol {sol} ({date})"
  },
  "photo": {
    "title": "Ein Bild gestalten",
    "barLabel": "Bild",
    "shapesLabel": "Format",
    "shapes": {
      "16:9": "16:9",
      "1:1": "1:1",
      "4:5": "4:5",
      "9:16": "9:16"
    },
    "shapeTitle": "Das Bild im Format {shape} rahmen",
    "caption": "Bildunterschrift",
    "captionTitle": "Der Streifen mit Namen, Datum und Adresse",
    "save": "Bild speichern",
    "saveTitle": "Speichern, was im Rahmen liegt, als JPEG",
    "saveTitlePng": "Speichern, was im Rahmen liegt, als PNG",
    "timeLabel": "Zeit",
    "earlier": "Früher",
    "later": "Später",
    "timeTitle": "{dir} um {unit}, wie die Zeitanzeige schaltet",
    "lens": "Objektiv",
    "lensValue": "{n}°",
    "lensTitle": "Blickfeld, {n} Grad. Schmal ist ein langes Objektiv; weit nimmt mehr auf",
    "png": "PNG",
    "pngTitle": "Verlustfrei speichern, als größere Datei",
    "share": "Teilen",
    "shareTitle": "Das Bild dem Teilen-Menü dieses Geräts übergeben",
    "sharedSaved": "Dieses Gerät wollte es nicht teilen. Stattdessen wurde das Bild gespeichert",
    "done": "Fotomodus verlassen",
    "making": "Das Bild wird erstellt",
    "saved": "Bild gespeichert",
    "failed": "Das Bild ließ sich gerade nicht erstellen",
    "honesty": "Aus gemessenen Positionen gezeichnet, kein Foto"
  },
  "tonight": {
    "title": "Heute Nacht",
    "placeGuess": "Nahe {place}, aus deiner Zeitzone geschätzt",
    "placeSet": "Von {place} aus",
    "placeMine": "Aus der Nähe deines Ortes",
    "placeShared": "Von {place} aus, mit dir geteilt",
    "noPlace": "Lege deinen Ort fest, um Überflüge zu sehen.",
    "coords": "{lat}, {lon}",
    "working": "Die Überflüge dieser Nacht werden berechnet …",
    "passLine": "{name} · {time} · von {from} nach {to}, im höchsten Punkt {fists} ({deg}°) · {mins} Min.",
    "startsIn": "Beginnt in {countdown}",
    "startsAt": "Beginnt um {time}",
    "upNow": "Jetzt am Himmel, schau nach {dir}",
    "showMe": "Zeigen",
    "showMeTitle": "Den Himmel von deinem Ort aus öffnen, mit Blick dorthin, wo es aufgeht",
    "guessCaveat": "Geschätzter Ort: Stell deine Stadt ein, dann stimmen die Zeiten.",
    "satLaunched": "ein {year} gestarteter Satellit",
    "rocketLaunched": "eine ausgebrannte Raketenstufe, gestartet {year}",
    "setPlace": "Ort festlegen",
    "unitRises": "geht auf",
    "unitHigh": "am höchsten",
    "unitLong": "Min. sichtbar",
    "degrees": "{deg}°",
    "path": "Von {from} nach {to}",
    "rowDetail": "{time} · {deg} hoch · {mins} Min.",
    "nothingTonight": "Heute Nacht zieht nichts Helles vorbei.",
    "nextPass": "Als Nächstes: {when} · {name}",
    "nothingAtAll": "Drei Tage lang zieht nichts Helles vorbei.",
    "darkFrom": "Dunkel ab {time}",
    "darkUntil": "Dunkel bis {time}",
    "darkNow": "Jetzt dunkel",
    "neverDark": "Heute Nacht wird es nicht dunkel",
    "moonRises": "Mond {pct} %, geht um {time} auf",
    "moonUp": "Mond {pct} %, jetzt am Himmel",
    "moonDown": "Mond {pct} %, unter dem Horizont",
    "more": "Weitere Überflüge",
    "fewer": "Weniger Überflüge",
    "arcLabel": "Sein Weg über den Himmel: geht im {from} auf, am höchsten {deg}° hoch, geht im {to} unter",
    "cardinals": {
      "N": "N",
      "E": "O",
      "S": "S",
      "W": "W"
    },
    "best": {
      "title": "Das Beste heute Nacht",
      "nothing": "Heute Nacht fällt nichts auf.",
      "rowTitle": "Am Himmel zeigen",
      "passLine": "{t0} {d0} · {t1} {deg}° {d1} · {t2} {d2}",
      "mag": "{mag} mag",
      "passAria": "{name}: erscheint {t0} {d0}, am höchsten {t1} bei {deg}° {d1}, verschwindet {t2} {d2}, Größenklasse {mag}.",
      "fades": "Es verblasst im Schatten der Erde, bevor es untergeht.",
      "appears": "Es tritt erst in einiger Höhe aus dem Schatten der Erde.",
      "notVisible": "Nicht sichtbar: Der Himmel ist hell, oder es steht im Schatten.",
      "rocket": "Raketenkörper · {name}",
      "debris": "Trümmer · {name}",
      "planetLine": "am besten {time} · {deg}° hoch, im {dir}",
      "moonTitle": "Mond · {phase} · {pct} %",
      "moonSets": "geht um {time} unter",
      "moonRises": "geht um {time} auf",
      "moonAllNight": "die ganze Nacht am Himmel",
      "phases": {
        "new": "Neumond",
        "waxingCrescent": "zunehmende Sichel",
        "firstQuarter": "erstes Viertel",
        "waxingGibbous": "zunehmender Dreiviertelmond",
        "full": "Vollmond",
        "waningGibbous": "abnehmender Dreiviertelmond",
        "lastQuarter": "letztes Viertel",
        "waningCrescent": "abnehmende Sichel"
      },
      "showerLine": "bis zu {zhr} pro Stunde · am besten {time}, im {dir}",
      "dsoLine": "am besten {time} · {deg}° hoch, im {dir} · {how}",
      "dsoNeeds": {
        "eye": "mit bloßem Auge",
        "binoculars": "mit Fernglas"
      },
      "view": "Meine Blickrichtung",
      "viewHeight": "Wie hoch es stehen muss",
      "facings": {
        "any": "Rundum",
        "n": "Norden",
        "e": "Osten",
        "s": "Süden",
        "w": "Westen"
      },
      "facingTitles": {
        "any": "Der ganze Himmel",
        "n": "Nur das Beste im Norden",
        "e": "Nur das Beste im Osten",
        "s": "Nur das Beste im Süden",
        "w": "Nur das Beste im Westen"
      },
      "heights": {
        "0": "Beliebige Höhe",
        "15": "Über 15°",
        "30": "Über 30°"
      },
      "viewNothing": "Durch diesen Teil des Himmels zieht heute Nacht nichts.",
      "darkHours": "Dunkel {from}–{to}",
      "moonless": "kein Mond, eine dunkle Nacht",
      "moonBright": "Mond {pct} % überstrahlt schwache Sterne",
      "moonFaint": "Mond {pct} %, wenig Licht",
      "neverDark": "Heute Nacht wird es nicht dunkel.",
      "markEnds": "{time} {dir}",
      "markPeak": "{time} {deg}°",
      "honesty": "Für deinen Ort berechnet; Helligkeit geschätzt."
    },
    "settings": "Weitere Himmelseinstellungen",
    "skybar": {
      "title": "Der Himmel",
      "field": "Blickfeld",
      "fields": {
        "eye": "Auge",
        "binoculars": "Fernglas",
        "telescope": "Teleskop"
      },
      "fieldNotes": {
        "eye": "So weit, wie du siehst. Zoom: scrollen oder zwei Finger.",
        "binoculars": "Ein Feld von 7°: Schwächere Sterne treten hervor.",
        "telescope": "Ein Feld von 1°: Planeten werden zu Scheiben."
      },
      "following": "Folgt {name}. Ziehen zum Loslassen.",
      "followSet": "{name} ging unter, die Ansicht ließ los.",
      "show": "Linien und Namen",
      "toggles": {
        "figures": "Figuren",
        "names": "Namen",
        "art": "Bilder",
        "bounds": "Grenzen",
        "sunPath": "Sonnenbahn",
        "equator": "Äquator",
        "grid": "Gitter",
        "starGrid": "Sterngitter",
        "meteors": "Meteore",
        "trails": "Spuren",
        "seeThrough": "Durchsichtiger Boden"
      },
      "toggleTitles": {
        "seeThrough": "Land durchsichtig zeichnen: Was liegt unterm Horizont?",
        "figures": "Die Figuren der Sternbilder",
        "names": "Namen von Sternbildern und hellen Sternen",
        "sunPath": "Der Weg, den Sonne, Mond und Planeten einhalten",
        "equator": "Der Äquator des Himmels, über dem der Erde",
        "grid": "Höhe und Richtung, mit der Nord-Süd-Linie",
        "starGrid": "Das Gitter, auf dem die Sterne kartiert sind",
        "art": "Die westlichen Figuren als Zeichnungen, von Johan Meuris",
        "bounds": "Die offiziellen Grenzen der 88 Sternbilder",
        "meteors": "Leuchtspuren der heute aktiven Ströme, mit heutiger Rate",
        "trails": "Letzte Stunde jedes hellen Sterns, lang belichtet"
      },
      "time": "Zeit am Himmel",
      "timeNow": "Jetzt",
      "timeNowTitle": "Zurück in die Gegenwart",
      "timeDusk": "Abend",
      "timeMidnight": "Mitternacht",
      "timeDawn": "Morgen",
      "timeTitles": {
        "dusk": "Das Ende der bürgerlichen Dämmerung heute Abend",
        "midnight": "Die Mitte der Nacht",
        "dawn": "Der Beginn der bürgerlichen Dämmerung am Morgen"
      },
      "timeStrip": "Ziehen, um den Himmel zu drehen",
      "timeTicks": {
        "dusk": "Abend",
        "midnight": "Mitte",
        "dawn": "Morgen"
      },
      "timeStripAria": "Die Zeit am Himmel: ziehen oder die Pfeiltasten benutzen, zehn Minuten pro Schritt",
      "timeAt": "{time} · {phase}",
      "timePhases": {
        "day": "Tag",
        "golden": "tiefe Sonne",
        "civil": "bürgerliche Dämmerung",
        "nautical": "nautische Dämmerung",
        "astronomical": "letzte Dämmerung",
        "night": "Nacht"
      },
      "timeFar": "Keine Satelliten so weit weg von heute: Ihre Bahnen veralten.",
      "eyepiece": "Okular",
      "eyepieces": {
        "low": "Niedrig · 1°",
        "medium": "Mittel · 30′",
        "high": "Hoch · 12′"
      },
      "eyepieceTitles": {
        "low": "Ein Feld von einem Grad: zwei Vollmonde breit",
        "medium": "Ein halber Grad: der ganze Mond",
        "high": "Ein Fünftel Grad: Planeten als Scheiben"
      },
      "centre": "Was in der Mitte ist",
      "centreTitle": "Benennen, worauf die Mitte der Ansicht liegt; die Eingabetaste öffnet den Steckbrief",
      "con": {
        "kind": "Sternbild",
        "label": "{name}, ein Sternbild.",
        "inside": "in {name}"
      },
      "landscape": {
        "city": "Horizontlinie: eine Stadt, gezeichnet. Nicht deine Straße.",
        "hills": "Horizontlinie: Hügel, gezeichnet. Nicht deine eigenen.",
        "coast": "Meer im {dir}, nach der Wasserkarte. Land gezeichnet.",
        "real": "Horizont: das echte Gelände, nach {what}. Ohne Gebäude und Bäume."
      },
      "artWesternOnly": "Die Bilder gehören zu den westlichen Figuren",
      "culture": "Wessen Himmel",
      "cultures": {
        "western": "Westlich",
        "chinese": "Chinesisch",
        "maori": "Māori",
        "hawaiian": "Hawaiianisch",
        "samoan": "Samoanisch",
        "tongan": "Tongaisch",
        "norse": "Nordisch",
        "boorong": "Boorong"
      },
      "cultureNotes": {
        "western": "Die 88 Sternbilder von 1922, von Astronomen vereinbart.",
        "chinese": "Etwa 300 kleine Asterismen. Eine Lesart eines lebendigen Himmels.",
        "maori": "Sechs Figuren; Namen je nach Iwi. Lebendiger Himmel.",
        "hawaiian": "Sternlinien eines Navigators, bis heute zum Steuern genutzt.",
        "samoan": "Vierzehn Figuren samoanischer Überlieferung. Eine lebendige Tradition.",
        "tongan": "Sternpfade und Figuren Tongas. Eine lebendige Tradition.",
        "norse": "Sechs Figuren, eine Rekonstruktion des nordischen Himmels.",
        "boorong": "Himmel einer Boorong-Familie, erzählt 1857. Noch lebendig."
      },
      "cultureCredits": {
        "western": "Bilder: Johan Meuris, für Stellarium, Free Art License. Carina, Puppis und Vela teilen sich eine Zeichnung; Serpens hat keine.",
        "chinese": "Figuren: Sun Shuwei und Karrie Berglund, für Stellarium, CC BY-SA 4.0. Eine dokumentierte Rekonstruktion.",
        "maori": "Figuren: Dan Smale, für Stellarium, CC BY-SA 4.0. Eine dokumentierte Rekonstruktion.",
        "hawaiian": "Figuren: nach Nainoa Thompson, von den Kamehameha Schools Kapālama, für Stellarium, CC BY-SA 4.0.",
        "samoan": "Figuren: Jake Fitisemanu mit samoanischen Hütern, für Stellarium, CC BY-SA 4.0. Eine dokumentierte Rekonstruktion.",
        "tongan": "Figuren: Dan Smale, für Stellarium, CC BY-SA 4.0. Eine dokumentierte Rekonstruktion aus begrenzten Quellen.",
        "norse": "Figuren: Jonas Persson, für Stellarium, CC BY-SA 4.0. Eine Rekonstruktion, keine Aufzeichnung.",
        "boorong": "Figuren: John Morieson und Alex Cherney, für Stellarium, CC BY-SA 4.0. Eine Lesart eines lebendigen Himmels."
      },
      "meteorNote": "{name}: etwa {n} pro Stunde hier.",
      "meteorFew": "{name}: unter eins pro Stunde hier.",
      "meteorDown": "{name}: Radiant unten, keine Spuren.",
      "meteorHonest": "Die heutige Rate ist ein Modell, die Spuren illustrativ.",
      "meteorSporadic": "Kein Meteorstrom heute Nacht. Antihelion-Quelle: {n} pro Stunde.",
      "darkness": "Dein Himmel",
      "darknessModes": {
        "city": "Stadt",
        "town": "Kleinstadt",
        "dark": "Dunkler Ort"
      },
      "darknessAuto": "Auto",
      "darknessAutoTitle": "Die Art des Himmels aus den nächtlichen Lichtern an deinem Ort ablesen",
      "darknessBy": {
        "place": "Geschätzt aus NASAs Nachtlicht-Karte deines Ortes.",
        "reading": "Die nächtlichen Lichter an deinem Ort werden gelesen.",
        "unread": "Nachtlicht-Karte nicht lesbar: Wähle deinen Himmel.",
        "trip": "Von dieser Station der Reise festgehalten."
      },
      "darknessNotes": {
        "city": "Stadt: Sterne bis Größenklasse 4, keine Milchstraße.",
        "town": "Ortsrand: Sterne bis Größenklasse 5,3.",
        "dark": "Dunkler Ort: Sterne bis 6,5 und die Milchstraße."
      },
      "point": {
        "row": "Handy ausrichten",
        "on": "Handy ausrichten",
        "title": "Das Handy hochhalten: Die Ansicht dreht sich mit",
        "note": "Halte das Handy zum Himmel und drehe dich. Ansicht folgt.",
        "noPlace": "Braucht deinen Ort, um zu wissen, wo Norden ist.",
        "denied": "Bewegungssensor verweigert. Ziehen geht weiter.",
        "deniedHow": "Zum Erlauben neu laden und „Erlauben“ wählen.",
        "none": "Kein Bewegungssensor da. Ziehen geht weiter.",
        "unsupported": "Browser ohne Bewegungssensor. Ziehen geht weiter.",
        "lineUpWith": "Falsch? Ziehe, bis {name} passt.",
        "lineUpPlain": "Falsch? Ziehe, bis ein heller Stern passt.",
        "lined": "Von Hand ausgerichtet, {n}° vom Kompass entfernt.",
        "reset": "Ausrichtung zurücknehmen",
        "resetTitle": "Zurück zum eigenen Norden des Kompasses",
        "accuracy": "Der Kompass gibt an, auf etwa {n}° genau zu sein.",
        "relative": "Kein Kompass. Ziehe den Himmel zurecht.",
        "declination": "Wahrer Norden: Kompass um {n}° nach {dir} korrigiert.",
        "east": "Osten",
        "west": "Westen",
        "honest": "Norden = Handy-Kompass. Metall in der Nähe stört."
      },
      "red": "Rotlicht",
      "redTitle": "Die Seite rot färben, damit deine Augen an die Dunkelheit gewöhnt bleiben",
      "honesty": "Sterne gemessen, Planeten berechnet, Luft modelliert, Land gezeichnet."
    }
  },
  "tripQuiz": {
    "open": "Drei Fragen",
    "openTitle": "Drei Fragen zu dieser Reise, jede beantwortet von einer ihrer Stationen",
    "intro": "Jede Antwort steht an einer Station dieser Reise.",
    "groupLabel": "Frage {n} von {total}",
    "right": "Richtig.",
    "wrong": "Nicht ganz. Die Antwort: {answer}",
    "from": "Wo die Reise es sagt: Station {n}, {title}",
    "score": "{n} von {total} richtig",
    "kept": "Nur in diesem Browser gespeichert.",
    "again": "Noch einmal fragen",
    "trips": {
      "people-in-space": [
        {
          "q": "Wie lange braucht die Raumstation für eine Runde um die Erde?",
          "a": [
            "Etwa einen Tag",
            "Etwa 93 Minuten",
            "Etwa acht Minuten"
          ]
        },
        {
          "q": "Wie viele Sonnenaufgänge sieht die Besatzung der Station am Tag?",
          "a": [
            "Einen, wie wir",
            "Fünfzehn oder sechzehn",
            "Etwa hundert"
          ]
        },
        {
          "q": "Wie viele Menschen leben gleichzeitig auf Tiangong?",
          "a": [
            "Drei",
            "Sieben",
            "Zwölf"
          ]
        }
      ],
      "moon-landings": [
        {
          "q": "Wie lange blieben Neil Armstrong und Buzz Aldrin auf dem Mond?",
          "a": [
            "Etwa zwei Stunden",
            "21 Stunden und 36 Minuten",
            "Drei Tage"
          ]
        },
        {
          "q": "Wer fuhr den Rover Lunochod 1?",
          "a": [
            "Zwei Kosmonauten an Bord",
            "Ein Team aus fünf Fahrern auf der Erde",
            "Niemand: Er fand seinen Weg selbst"
          ]
        },
        {
          "q": "Chang’e 4 landete auf der Seite des Mondes, die uns nie zugewandt ist. Wie sprach er mit der Erde?",
          "a": [
            "Über einen Relaissatelliten, Queqiao",
            "Direkt per Funk zur Erde",
            "Gar nicht"
          ]
        }
      ],
      "outer-solar-system": [
        {
          "q": "Warum hat Io Hunderte Vulkane?",
          "a": [
            "Er ist der sonnennächste Mond",
            "Jupiter und zwei andere Monde kneten ihn ständig durch",
            "Ständig schlagen Kometen auf ihm ein"
          ]
        },
        {
          "q": "Wie dick sind Saturns Ringe an manchen Stellen?",
          "a": [
            "Etwa zehn Meter",
            "Etwa tausend Kilometer",
            "So dick, wie die Erde breit ist"
          ]
        },
        {
          "q": "Wie viele Raumsonden haben Neptun je besucht?",
          "a": [
            "Keine",
            "Eine, Voyager 2",
            "Fünf"
          ]
        }
      ],
      "the-sun-today": [
        {
          "q": "Wie lange braucht das Sonnenlicht bis zur Erde?",
          "a": [
            "Gar keine Zeit",
            "Etwa acht Minuten und zwanzig Sekunden",
            "Etwa einen Tag"
          ]
        },
        {
          "q": "Ungefähr wie oft steigt und fällt die Zahl der Sonnenflecken?",
          "a": [
            "Jedes Jahr",
            "Etwa alle elf Jahre",
            "Etwa alle tausend Jahre"
          ]
        },
        {
          "q": "Wie viele Erden passen in die Sonne?",
          "a": [
            "Etwa zehn",
            "Etwa tausend",
            "Mehr als eine Million"
          ]
        }
      ],
      "life-of-a-star": [
        {
          "q": "Was bringt die Sonne zum Leuchten?",
          "a": [
            "Sie brennt wie ein Kohlefeuer",
            "Tief im Inneren macht sie aus Wasserstoff Helium",
            "Sie wirft das Licht anderer Sterne zurück"
          ]
        },
        {
          "q": "Was bleibt im Zentrum des Helixnebels?",
          "a": [
            "Ein Schwarzes Loch",
            "Ein kleiner, sehr heißer Stern: ein Weißer Zwerg",
            "Gar nichts"
          ]
        },
        {
          "q": "Wer sah im Jahr 1054 die Explosion, die den Krebsnebel hinterließ?",
          "a": [
            "Chinesische Astronomen",
            "Galilei mit seinem Fernrohr",
            "Das Weltraumteleskop Hubble"
          ]
        }
      ],
      "black-holes": [
        {
          "q": "Was ist ein Schwarzes Loch?",
          "a": [
            "Ein leeres Loch im All",
            "Ein Ort, an dem die Schwerkraft so stark ist, dass nichts entkommt, nicht einmal Licht",
            "Ein Stern, der eine Weile ausgeschaltet ist"
          ]
        },
        {
          "q": "Wie viel Masse hat das Schwarze Loch im Zentrum unserer Galaxie?",
          "a": [
            "Etwa so viel wie die Sonne",
            "Etwa viermillionenmal so viel wie die Sonne",
            "So viel wie die ganze Galaxie"
          ]
        },
        {
          "q": "Tauschte man die Sonne gegen ein Schwarzes Loch gleicher Masse, was täten die Planeten?",
          "a": [
            "Hineinfallen",
            "Auf ihren Bahnen bleiben, und es würde viel kälter",
            "Ins All davonfliegen"
          ]
        }
      ],
      "mars-where-we-have-driven": [
        {
          "q": "Wie lang ist ein Tag auf dem Mars?",
          "a": [
            "Vierzig Minuten länger als unserer",
            "Doppelt so lang wie unserer",
            "Halb so lang wie unserer"
          ]
        },
        {
          "q": "Opportunity war für neunzig Marstage gebaut. Wie lange hielt er durch?",
          "a": [
            "Neunzig Tage, wie geplant",
            "Mehr als vierzehn Jahre",
            "Etwa ein Jahr"
          ]
        },
        {
          "q": "Wie viele Flüge machte der kleine Hubschrauber Ingenuity?",
          "a": [
            "Einen",
            "Zwölf",
            "72"
          ]
        }
      ]
    }
  },

  "keyHint": {
    "title": "Steuerung",
    "titleTouch": "Gesten",
    "label": "Tasten, die die Ansicht bewegen",
    "labelTouch": "Gesten, die die Ansicht bewegen",
    "close": "Schließen",
    "closeTitle": "Schließen (Esc)",
    "does": {
      "turn": "Drehen",
      "zoom": "Näher, weiter weg",
      "pan": "Seitlich bewegen",
      "pick": "Ein Ding wählen",
      "search": "Suchen",
      "hide": "Alles ausblenden",
      "show": "Was gezeigt wird",
      "share": "Teilen",
      "esc": "Schließen",
      "keys": "Alle Tasten",
      "tripPlay": "Abspielen, Pause",
      "tripStep": "Zurück, weiter",
      "tripCard": "Steckbrief ausblenden",
      "tripReplay": "Nochmal",
      "tripSound": "Ton",
      "tripLeave": "Verlassen"
    },
    "how": {
      "drag": "Ziehen",
      "wheel": "Scrollen",
      "pinch": "Zusammenziehen",
      "two": "Zwei Finger",
      "tap": "Tippen"
    },
    "caps": {
      "up": "↑",
      "left": "←",
      "down": "↓",
      "right": "→",
      "w": "W",
      "s": "S",
      "plus": "+",
      "minus": "−",
      "slash": "/",
      "pgUp": "Bild↑",
      "pgDn": "Bild↓",
      "h": "H",
      "l": "L",
      "p": "P",
      "esc": "Esc",
      "help": "?",
      "space": "Leertaste",
      "c": "C",
      "r": "R",
      "m": "M"
    },
    "labelAll": "Tastenkürzel",
    "tripTitle": "In einer Reise"
  },
  "render": {
    "eyebrow": "Space Radar · eine Reise",
    "site": "spaceradar.ai",
    "fly": "Selbst fliegen",
    "music": "Musik: John Bartmann, CC0. Alle Nachweise auf spaceradar.ai."
  },
  "glossary": {
    "title": "Wörter auf dieser Seite",
    "hint": "Tippe auf einen Begriff für einen einfachen Satz."
  },
  // forge #571: a Moment's flight data (copy/en.moments.telemetry.js), machine-drafted 2026-11-24, not native-reviewed
  "momentTelemetry": {
    "button": "Flugdaten",
    "buttonTitle": "Die veröffentlichten Höhen und Geschwindigkeiten zeigen oder ausblenden",
    "title": "Flugdaten",
    "rocket": {
      "saturn-v": "Saturn V"
    },
    "flights": {
      "apollo11": "Apollo 11",
      "apollo13": "Apollo 13"
    },
    "legendCompare": "{flight}, dieselbe Rakete",
    "height": "Höhe",
    "speed": "Geschwindigkeit gegenüber der Erde",
    "unitKm": "km",
    "unitKms": "km/s",
    "unitMin": "Min.",
    "events": {
      "liftoff": "Abheben",
      "mach1": "Mach 1",
      "maxQ": "Max Q",
      "sicCeco": "Mitteltriebwerk der ersten Stufe aus",
      "sicOeco": "Triebwerke der ersten Stufe aus",
      "sicSep": "Die erste Stufe fällt ab",
      "siiCeco": "Mitteltriebwerk der zweiten Stufe aus",
      "siiPlannedCeco": "Wann dieses Triebwerk aus sein sollte",
      "siiOeco": "Triebwerke der zweiten Stufe aus",
      "siiSep": "Die zweite Stufe fällt ab",
      "sivbCutoff": "Triebwerk der dritten Stufe aus",
      "orbit": "Im Orbit"
    },
    "markStaging": "Stufentrennung",
    "before": "Warten auf das Abheben",
    "readout": "{event}, {time}: {height} km hoch, {speed} km/s",
    "commanded": "(befohlene Zeit)",
    "after": "Die Tabelle endet im Orbit, {time}",
    "maxQLine": "Max Q {kpa} kPa bei {time}, {height} km hoch",
    "dots": "Die Punkte sind die von der NASA veröffentlichte Tabelle; die Linien dazwischen sind keine Messungen.",
    "truth": "Nach dem Flug aus den Flugberichten berechnet.",
    "source": "Apollo by the Numbers, NASA SP-2000-4029",
    "sourceTitle": "Das Buch, ein PDF der NASA; Tabellen auf seinen Seiten {pages}",
    "tableCaption": "Die veröffentlichten Zeilen von {flight}",
    "colTime": "Zeit",
    "colEvent": "Ereignis",
    "colHeight": "Höhe, km",
    "colSpeed": "Geschwindigkeit, km/s",
    "seekHint": "Wähle einen Punkt, um zu dieser Sekunde zu gehen"
  },
  "templates": {
    "earthevent": {
      "lead": {
        "wildfire": "{name} ist ein Feuer, das bei der letzten Meldung am {date} hier war",
        "volcano": "{name} bricht seit dem {date} aus",
        "iceberg": "{name} war bei der letzten Meldung am {date} hier"
      },
      "size": "bei dieser Meldung etwa {n} km²"
    },
    "storm": {
      "lead": "{name} ist {a} {status}, dessen Zentrum {ago} hier war",
      "leadUnknown": "{name} ist ein tropischer Wirbelsturm, dessen Zentrum {ago} hier war",
      "leadBefore": "{name} ist {a} {status}, dessen Zentrum {ago} hier ankommt",
      "leadBeforeUnknown": "{name} ist ein tropischer Wirbelsturm, dessen Zentrum {ago} hier ankommt",
      "wind": "mit Winden bis zu {n} km/h auf seiner Bahn, Vorhersage eingerechnet",
      "statuses": {
        "hurricane": "Hurrikan",
        "typhoon": "Taifun",
        "cyclone": "tropischer Wirbelsturm",
        "storm": "tropischer Sturm",
        "depression": "tropisches Tief"
      }
    },
    "exotic": {
      "leadBlackhole": "{name} ist ein Schwarzes Loch, {dist} Lichtjahre entfernt",
      "leadPulsar": "{name} ist ein Pulsar, {dist} Lichtjahre entfernt",
      "leadMagnetar": "{name} ist ein Magnetar, {dist} Lichtjahre entfernt",
      "leadQuasar": "{name} ist ein Quasar, {dist} Lichtjahre entfernt",
      "leadStar": "{name} ist ein Stern, {dist} Lichtjahre entfernt",
      "leadRange": "{name} ist {a} {kind}, irgendwo zwischen {lo} und {hi} Lichtjahren entfernt",
      "mass": "so schwer wie {n} Sonnen",
      "massRange": "so schwer wie {lo} bis {hi} Sonnen",
      "massMillions": "so schwer wie {n} Millionen Sonnen",
      "massBillions": "so schwer wie {n} Milliarden Sonnen",
      "spins": "dreht sich {n}-mal pro Sekunde",
      "spinsSlow": "dreht sich einmal alle {n} Sekunden",
      "kinds": {
        "blackhole": "Schwarzes Loch",
        "pulsar": "Pulsar",
        "magnetar": "Magnetar",
        "star": "Stern",
        "quasar": "Quasar"
      }
    },
    "dso": {
      "leadHome": "{name} ist die Galaxie, in der wir leben; ihr Zentrum ist etwa {dist} Lichtjahre entfernt",
      "lead": "{name} ist {a} {type}, {dist} Lichtjahre entfernt",
      "leadRange": "{name} ist {a} {type}, irgendwo zwischen {lo} und {hi} Lichtjahren entfernt",
      "leadUntyped": "{name} ist {dist} Lichtjahre entfernt",
      "size": "etwa {n} Lichtjahre breit",
      "seenAs": "gesehen, wie es vor {n} Jahren war",
      "seenAsMillions": "gesehen, wie es vor {n} Millionen Jahren war",
      "constellation": "im Sternbild {con}",
      "kinds": {
        "galaxy": "Galaxie",
        "nebula": "Nebel",
        "cluster": "Sternhaufen",
        "other": "Deep-Sky-Objekt"
      }
    },
    "exoplanet": {
      "lead": "{name} ist ein Planet um den Stern {host}, {dist} Lichtjahre entfernt",
      "leadNoHost": "{name} ist ein Planet um einen anderen Stern, {dist} Lichtjahre entfernt",
      "size": "etwa {n}-mal so breit wie die Erde",
      "sizeSmaller": "etwa {n} der Breite der Erde",
      "mass": "{n}-mal die Masse der Erde",
      "year": "sein Jahr dauert {n} Tage",
      "yearHours": "sein Jahr dauert {n} Stunden",
      "found": "{year} mit der Methode „{method}“ entdeckt",
      "foundYear": "{year} entdeckt",
      "asOf": "aus einer Kopie des Katalogs, Stand {date}"
    },
    "star": {
      "lead": "{name} ist ein Stern, {dist} Lichtjahre entfernt",
      "leadColour": "{name} ist {a} {colour} Stern, {dist} Lichtjahre entfernt",
      "near": "einer der nächstgelegenen überhaupt",
      "seenAs": "gesehen, wie er vor {n} Jahren war",
      "seenAsMonths": "gesehen, wie er vor {n} Monaten war",
      "luminosity": "im sichtbaren Licht {n}-mal so hell wie die Sonne",
      "dimmer": "mit {n} der Helligkeit der Sonne",
      "colours": {
        "O": "blauer",
        "B": "blauweißer",
        "A": "weißer",
        "F": "gelblich weißer",
        "G": "gelber",
        "K": "orangefarbener",
        "M": "roter"
      }
    },
    "station": {
      "lead": "{name} ist eine bemannte Raumstation, die die Erde umkreist",
      "whyPass": "zieht um {time} über deinen Himmel",
      "crew": "mit {crew} Menschen an Bord",
      "altitude": "{alt} km hoch",
      "speed": "braucht für einen Umlauf {period} Minuten"
    },
    "satellite": {
      "lead": "{name} ist ein Satellit, der die Erde umkreist",
      "leadKind": "{name} ist {kind} im Orbit um die Erde",
      "leadDocked": "{name} ist {kind}, angedockt an der {station}",
      "aSpacecraft": "ein Raumfahrzeug",
      "aTelescope": "ein Weltraumteleskop",
      "whyLaunchedDays": "vor {n} Tagen gestartet",
      "whyLaunchedYear": "{year} gestartet",
      "operator": "betrieben von {operator}",
      "purpose": "{purpose}",
      "altitude": "{alt} km hoch",
      "whyPass": "zieht um {time} über deinen Himmel"
    },
    "debris": {
      "lead": "{name} ist ein verfolgtes Trümmerstück",
      "origin": "übrig geblieben von {origin}",
      "brokeUp": "{year} in Stücke zerbrochen",
      "decay": "wird voraussichtlich etwa am {date} in die Atmosphäre zurückfallen",
      "altitude": "{alt} km hoch",
      "burnsUp": "fast alles davon verglüht auf dem Weg nach unten"
    },
    "rocket": {
      "lead": "{name} ist ein Raketenstart",
      "leadWithPad": "{name} ist ein Raketenstart von {pad}",
      "leadStage": "{name} ist eine ausgediente Raketenstufe, die die Erde umkreist",
      "stageLaunched": "{year} gestartet",
      "whyCountdown": "hebt {when} ab",
      "whyFlown": "{when} abgehoben",
      "destination": "unterwegs zu {destination}",
      "missionType": "eine Mission vom Typ {missionType}",
      "illustrative": "die hier gezeichnete Bahn ist eine Skizze des Aufstiegs, keine gemessene Bahn"
    },
    "probe": {
      "lead": "{name} ist ein Raumfahrzeug draußen im Sonnensystem",
      "leadOrbits": "{name} ist ein Raumfahrzeug im Orbit, Bahnzentrum: {world}",
      "destination": "unterwegs zu {destination}",
      "lightTime": "so weit weg, dass eine Funknachricht {mins} Minuten pro Richtung braucht",
      "lightTimeSeconds": "so nah, dass eine Funknachricht {secs} Sekunden pro Richtung braucht",
      "lightTimeHours": "so weit weg, dass eine Funknachricht {hours} Stunden pro Richtung braucht",
      "distanceSun": "{au} Astronomische Einheiten von der Sonne entfernt",
      "leadPastWas": "{name} war ein Raumfahrzeug, das {was}",
      "leadPast": "{name} war ein Raumfahrzeug, das von {year} bis zum {date} flog",
      "leadPastNoYear": "{name} war ein Raumfahrzeug bis zum {date}",
      "endedWas": {
        "deep-maven": "ab September 2014 den Mars umkreiste, bis am {lost} der Kontakt abriss; die NASA beendete die Mission am {date}",
        "deep-cassini": "von 2004 bis zum {date} um den Saturn flog",
        "deep-galileo": "von 1995 bis zum {date} um den Jupiter flog",
        "deep-messenger": "von März 2011 bis zum {date} um den Merkur flog",
        "deep-mars-2020": "den Rover Perseverance von Florida zum Mars brachte, von 2020 bis zur Ankunft am {date}",
        "deep-dawn": "den Asteroiden Vesta und dann den Zwergplaneten Ceres umkreiste, bis es am {date} verstummte",
        "deep-clementine": "von Februar 1994 an den Mond umkreiste, bis es am {date} dessen Bahn verließ",
      },
      "milestone": "als Nächstes: {milestone} am {date}"
    },
    "telescope": {
      "lead": "{name} ist ein Weltraumteleskop",
      "leadPastWas": "{name} war ein Weltraumteleskop, das {was}",
      "leadPast": "{name} war ein Weltraumteleskop, das von {year} bis zum {date} arbeitete",
      "leadPastNoYear": "{name} war ein Weltraumteleskop bis zum {date}",
      "endedWas": {
        "deep-gaia": "die Positionen und Bewegungen von etwa zwei Milliarden Sternen vermaß, bis es am {date} auf eine Entsorgungsbahn kam",
        "deep-spitzer": "von 2003 bis zur Außerbetriebnahme am {date} im Infraroten beobachtete",
        "deep-kepler": "mehr als 2 600 Planeten bei anderen Sternen fand, bis am {date} der Treibstoff ausging",
      },
      "observing": "diese Woche auf {target} gerichtet",
      "station": "geparkt bei {station}",
      "altitude": "{alt} km hoch",
      "sees": "beobachtet im Bereich: {band}"
    },
    "asteroid": {
      "lead": "{name} ist ein erdnahes Objekt auf seiner eigenen Bahn um die Sonne",
      "leadMainBelt": "{name} ist ein Asteroid im Hauptgürtel, zwischen Mars und Jupiter",
      "leadBeyond": "{name} ist ein kleiner Körper jenseits des Neptun auf einer eigenen Bahn um die Sonne", // 0079 B1
      "leadDwarf": "{name} ist ein Zwergplanet auf seiner eigenen Bahn um die Sonne",
      "leadDwarfBelt": "{name} ist ein Zwergplanet im Asteroidengürtel, zwischen Mars und Jupiter",
      "leadDwarfBeyond": "{name} ist ein Zwergplanet jenseits des Neptun",
      "leadDwarfFarBeyond": "{name} ist ein Zwergplanet weit jenseits des Neptun",
      "leadInterstellarOut": "{name} kam von einem anderen Stern und verlässt gerade das Sonnensystem",
      "leadInterstellarIn": "{name} kam von einem anderen Stern und fällt auf die Sonne zu",
      "distanceSun": "{au} Astronomische Einheiten von der Sonne entfernt",
      "whyApproach": "zieht am {date} an der Erde vorbei, {ld}× so weit weg wie der Mond",
      "size": "{size}",
      "willNotHit": "es wird die Erde nicht treffen"
    },
    "comet": {
      "lead": "{name} ist ein Komet auf einer langen Schleife um die Sonne",
      "leadPeriodic": "{name} ist ein Komet, der alle {n} Jahre zur Sonne zurückkehrt",
      "leadInterstellarOut": "{name} ist ein Komet von einem anderen Stern, auf dem Weg hinaus aus dem Sonnensystem",
      "leadInterstellarIn": "{name} ist ein Komet von einem anderen Stern, der auf die Sonne zufällt",
      "whyPerihelion": "der Sonne am nächsten am {date}",
      "nakedEye": "hell genug, um ihn ohne Teleskop zu finden",
      "faint": "zu schwach, um ihn ohne Teleskop zu sehen",
      "distanceSun": "{au} Astronomische Einheiten entfernt"
    },
    "oddity": {
      "lead": "{fact}",
      "fallback": "{name} ist eines der seltsamen Dinge, die Menschen von unserem Planeten fortgeschickt haben"
    },
    "site": {
      "lead": "{name} ist ein Ort am Boden, der mit Raumfahrzeugen arbeitet",
      "leadKind": "{name} ist {a} {kind}",
      "where": "gelegen in {where}",
      "whyDsn": "spricht gerade mit {spacecraft}",
      "whyLaunch": "{launch} startet {when}",
      "kinds": {
        "pad": "Startrampe",
        "dish": "Parabolantenne",
        "observatory": "Sternwarte",
        "tracking": "Bodenstation"
      }
    },
    "world": {
      "lead": "{name} ist eine Welt im Sonnensystem",
      "leadMoon": "{name} ist der Mond der Erde",
      "leadSun": "{name} ist der Stern im Zentrum des Sonnensystems",
      "distanceKm": "{n} km entfernt",
      "whyPhase": "heute Nacht: {phase}",
      "whyRise": "geht an deinem Ort um {time} auf",
      "distance": "{distance}",
      "diameter": "etwa {n} km Durchmesser",
      "leadWhat": "{name} ist {what}",
      "what": {
        "pluto": "ein Zwergplanet jenseits des Neptun, bis 2006 als neunter Planet gezählt",
        "io": "einer der vier großen Jupitermonde und die vulkanisch aktivste Welt im Sonnensystem",
        "europa": "einer der vier großen Jupitermonde, mit einem Salzwasserozean unter seinem Eis",
        "ganymede": "der größte Mond des Jupiter und der größte im Sonnensystem, größer als der Merkur",
        "callisto": "einer der vier großen Jupitermonde und das am stärksten verkraterte Objekt im Sonnensystem",
        "titan": "der größte Mond des Saturn, unter dichtem orangefarbenem Dunst, mit Methanseen; Huygens landete dort 2005",
        "enceladus": "ein kleiner Eismond des Saturn, dessen Geysire den Ozean unter seinem Eis ins All sprühen",
        "triton": "der größte Mond des Neptun; er läuft rückwärts und ist wahrscheinlich ein eingefangenes Objekt aus dem Kuipergürtel",
        "charon": "der größte Mond des Pluto, halb so groß wie Pluto; die beiden zeigen einander immer dieselbe Seite",
        "phobos": "der größere der beiden Marsmonde, ein klumpiger Felsbrocken, der pro Jahrhundert 1,8 m näher an den Mars heranspiralt",
        "deimos": "der kleinere der beiden Marsmonde, ein kleiner klumpiger Felsbrocken voller Krater",
        "mimas": "der innerste runde Mond des Saturn, geprägt von einem Krater, der ein Drittel so breit ist wie der Mond selbst",
        "tethys": "der fünftgrößte Mond des Saturn, fast reines Wassereis, gespalten von einem Graben und einem riesigen Krater",
        "dione": "ein Eismond des Saturn, dessen nachlaufende Seite von einem Netz heller Eisklippen durchzogen ist",
        "rhea": "der zweitgrößte Mond des Saturn, ein gefrorener schmutziger Schneeball aus Eis und Gestein",
        "iapetus": "der drittgrößte Mond des Saturn: eine Seite so dunkel wie Kohle, die andere zehnmal heller",
        "miranda": "der kleinste der fünf großen Uranusmonde, mit Schluchten, die bis zu zwölfmal so tief sind wie der Grand Canyon",
        "ariel": "der hellste und am jüngsten aussehende der fünf großen Uranusmonde, von Verwerfungstälern durchzogen",
        "umbriel": "der dunkelste der großen Uranusmonde, der etwa ein Fünftel des Lichts zurückwirft, das ihn erreicht",
        "titania": "der größte Mond des Uranus, neutralgrau, von Verwerfungstälern gespalten, die fast 1 600 km lang sind",
        "oberon": "der zweitgrößte Mond des Uranus, dunkel, verkratert, mit einem 6 km hohen Berg"
      }
    }
  },
  "live": {
    "label": "Von der Erde, jetzt",
    "km": "km",
    "light": "Das Licht braucht",
    "lightYears": "Lichtjahre",
    "noteFar": "Berechnet aus der gezeichneten Position, auf drei Stellen genau. Die Zahl tickt nicht.",
    "note": "Berechnet aus der gezeichneten Bahn. Die letzten Ziffern zeigen, dass es sich bewegt, nicht seinen Ort auf den Kilometer genau.",
    "seconds": "{s} s",
    "minSec": "{min} Min. {s} s",
    "hourMinSec": "{h} Std. {min} Min. {s} s",
    "sparkLabel": "Entfernung von der Erde",
    "sparkAria": "Entfernung von der Erde von {from} bis {to}. {closest}",
    "sparkNow": "jetzt",
    "closest": "Am nächsten: {date} · {dist}",
    "closestAbout": "Am nächsten: etwa {date} · {dist}",
    "months": [
      "Jan.",
      "Feb.",
      "März",
      "Apr.",
      "Mai",
      "Juni",
      "Juli",
      "Aug.",
      "Sept.",
      "Okt.",
      "Nov.",
      "Dez."
    ],
    "shortDate": "{day}. {month} {year}",
    "closestTitle": "Die Uhr auf diese größte Annäherung stellen",
    "moonDistances": "{n} Mondentfernungen",
    "au": "{n} AE",
    "sparkNote": "Berechnet aus der gezeichneten Bahn, ein Punkt alle sechs Tage.",
    "sparkApprox": "So nah sind Datum und Entfernung nur ungefähr: Die Anziehung der Erde ist weggelassen.",
    "upYears": "Seit {n} Jahren oben: gestartet {date}",
    "upOneYear": "Seit 1 Jahr oben: gestartet {date}",
    "upUnderAYear": "Seit weniger als einem Jahr oben: gestartet {date}",
    "upSinceYear": "Gestartet {year}: seit etwa {n} Jahren oben",
    "upSinceYearNew": "Gestartet {year}",
    "smallBodyHonest": "Aus seiner Bahn für einen Horizont auf Meereshöhe berechnet. Am Himmel zu stehen heißt nicht, hell genug zum Sehen zu sein: Die meisten brauchen ein Teleskop."
  },
  "crew": {
    "label": "Menschen an Bord",
    "count": "{n} Menschen an Bord",
    "countOne": "1 Mensch an Bord",
    "hint": "{n} an Bord",
    "person": "{agency} · Tage im All: {days}",
    "personNoAgency": "Tage im All: {days}",
    "dockedLabel": "Jetzt angedockt, und seit wann",
    "docked": "{port} · {date}",
    "asOf": "Gelesen {age} aus Launch Library 2 (The Space Devs).",
    "stale": "Gelesen am {date}: mehr als zwei Tage alt, es kann sich also etwas geändert haben.",
    "joined": "Die Namen sind die Besatzungen der Fahrzeuge, die jetzt angedockt sind.",
    "unmatched": "Die gespeicherten Namen passten nicht zu dieser Zahl, deshalb werden keine gezeigt.",
    "otherDate": "Die Besatzungsliste gilt für heute. Die Karte zeigt ein anderes Datum, deshalb wird niemand genannt.",
    "waiting": "Die Besatzungsliste wird gelesen.",
    "none": "Keine Besatzungsliste für diese Station."
  },
  "happened7": {
    "launchesFrom": "von {place}",
    "reached": "erreichte den Orbit",
    "failed": "erreichte den Orbit nicht",
    "partial": "erreichte einen Orbit, aber nicht den geplanten",
    "launchDetail": "{rocket}: {status}, {from}",
    "launchDetailNoPlace": "{rocket}: {status}",
    "cameDown": "Wieder eingetreten am {date} (Wiedereintrittsdatum laut Katalog)",
    "debris": "und {n} Trümmerstücke",
    "debrisOne": "und 1 Trümmerstück",
    "showAll": "Alle {n} zeigen",
    "showFewer": "Weniger zeigen",
    "asOf": "Starts gelesen {age} aus Launch Library 2.",
    "stale": "Starts abgerufen am {date}: mehr als zwei Tage alt.",
    "none": "Für die letzten sieben Tage ist nichts verzeichnet.",
    "waiting": "Es wird gelesen, was passiert ist.",
    "decays": "Was zurückgekommen ist",
    "decaysTitle": "Liest den ganzen Katalog, etwa 1,5 MB",
    "decaysNone": "In den letzten sieben Tagen ist nichts Ganzes zurückgekommen.",
    "decaysFailed": "Der Katalog ließ sich nicht lesen.",
    "flyTitle": "Dorthin fliegen, wo es gestartet ist",
    "ago": "{age}"
  },
  "oldest": {
    "label": "Am längsten oben",
    "row": "{years} Jahre · gestartet {date}",
    "note": "Nutzlasten und Raketenkörper, die noch im Orbit sind, nach Startdatum im Katalog.",
    "showTitle": "Auf der Karte zeigen"
  },
  "links": {
    "row": "{words} · {publisher}",
    "title": "Öffnet die eigene Seite von {publisher} in einem neuen Tab"
  },
  "language": {
    "title": "Sprache",
    "close": "Schließen",
    "listLabel": "Sprachen",
    "note": "Die Seite lädt in dieser Sprache neu, mit derselben Ansicht. Alle Sprachen außer Englisch sind maschinelle Übersetzungen, die gegen das Englische geprüft wurden.",
    "machineNote": "Maschinell aus dem englischen Original übersetzt.",
    "machineEnglish": "Englisches Original",
    "machineEnglishTitle": "Diese Ansicht auf Englisch öffnen"
  },
  "showMemory": {
    "note": "Was du hier wählst, bleibt in diesem Browser gespeichert.",
    "reset": "Auswahl zurücksetzen",
    "resetTitle": "Setzt Ebenen, Farben und die Datenebene auf den Anfang zurück und vergisst die Auswahl"
  },
  "placeKeep": {
    "group": "Wo du bist",
    "change": "Ort ändern",
    "changeTitle": "Eine Stadt oder der Ort, den der Browser für dich angibt",
    "remember": "Diesen Ort merken",
    "rememberTitle": "Speichert ihn nur in diesem Browser, auf 0,1° genau",
    "forget": "Diesen Ort vergessen",
    "forgetTitle": "Entfernt den in diesem Browser gespeicherten Ort",
    "kept": "Nur in diesem Browser gespeichert.",
    "share": "Diesen Ort teilen",
    "shareTitle": "Kopiert einen Link, der diesen Ort auf 0,1° genau enthält",
    "copied": "Link kopiert. Er enthält diesen Ort auf 0,1° genau.",
    "copyFailed": "Der Link ließ sich nicht kopieren."
  },
  "scale": {
    "least": "Planeten mindestens ×{n} größer gezeichnet",
    "one": "{name} ×{n} größer gezeichnet",
    "title": "Die Punkte sind breiter als die Planeten. Drücken für die wahre Größe.",
    "trueLine": "Wahre Größe: {name} ist hier {px} px breit",
    "trueTitle": "Der breiteste Planet, ohne die Punkte. Drücken, um sie wieder zu zeichnen."
  },
  "launchChip": {
    "rocket": "Raketenstart: {name}",
    "opens": "drücken für den Steckbrief",
    "train": "Neuer Starlink-Zug aus {n}: über dir {when}"
  },
  "firstPass": {
    "title": "Der nächste sichtbare Überflug",
    "remind": "Erinnere mich",
    "remindTitle": "Eine Erinnerung per E-Mail oder Mitteilung, 15 Minuten vorher",
    "show": "Zeigen",
    "showTitle": "Öffnet Heute Nacht, mit dem Überflug am Himmel",
    "notMine": "Nicht meine Stadt",
    "notMineTitle": "Wähle deine Stadt für ihre eigenen Zeiten"
  },
  "welcome": {
    "label": "Erster Besuch",
    "title": "Zum ersten Mal hier",
    "dots": "Jeder Punkt ist echt. Drücke auf einen.",
    "move": "Ziehen dreht, Scrollen zoomt heran.",
    "moveTouch": "Ziehen dreht, zwei Finger zoomen.",
    "trips": "Geführte Reise: Geschichte in Minuten.",
    "trip": "Geführte Reise",
    "tripTitle": "Startet die erste Reise auf der Liste",
    "look": "Umsehen",
    "lookTitle": "Räumt diese Zeilen weg"
  },
  "opening": {
    "label": "Eröffnung",
    "from": "Von {source}",
    "wait": "Die Reise wird vorbereitet",
    "skip": "Eine beliebige Taste oder ein Druck überspringt das"
  },
  "base": {
    "label": "Zurück zur Basis",
    "title": "Zurück zur Basis: die Erde, jetzt, nichts ausgewählt",
    "name": "Basis",
    "trip": "Die Reise verlassen und zur Basis zurückkehren"
  },
  "exoface": {
    "tag": "Künstlerische Darstellung",
    "measured": "Gemessen: {parts}.",
    "estimated": "Geschätzt: {parts}.",
    "least": "Mindestens {n} Erdmassen.",
    "radius": "{n} Erdradien",
    "mass": "{n} Erdmassen",
    "a": "ein",
    "an": "ein",
    "yearHours": "{a} {n}-Stunden-Jahr",
    "yearDays": "{a} {n}-Tage-Jahr",
    "yearYears": "ein Umlauf von {n} Jahren",
    "join": ", ",
    "missing": "—",
    "surface": "Die Oberfläche ist ausgedacht.",
    "clouds": "Die Wolkenobergrenzen sind ausgedacht.",
    "nothingMeasured": "Hier ist nichts gemessen.",
    "whole": "Die ganze Welt ist ausgedacht.",
    "imaginedName": "Eine ausgedachte Welt Nr. {n}",
    "another": "Eine andere Welt",
    "back": "Zurück zur Karte",
    "stageLabel": "Eine ausgedachte Welt",
    "why": "Gezeichnet als {cls}, {climate}: berechnet, nicht gesehen.",
    "whyGiant": "Gezeichnet als {cls}: aus seiner Größe berechnet, nicht gesehen.",
    "cls": {
      "rock": "eine Gesteinswelt",
      "superEarth": "eine Supererde",
      "water": "eine Wasserwelt",
      "miniNeptune": "ein Mini-Neptun",
      "iceGiant": "ein Eisriese",
      "gasGiant": "ein Gasriese"
    },
    "climate": {
      "lava": "unter seinem Stern geschmolzen",
      "desert": "heiß und trocken",
      "temperate": "mild genug für Meere",
      "snowball": "ganz zugefroren",
      "eyeball": "eine Seite immer seinem Stern zugewandt"
    }
  },
  "deep": {
    "inside": "Im Inneren von {parent}",
    "companion": "Ein Begleiter von {parent}",
    "kinds": {
      "HII": "Emissionsnebel",
      "PN": "planetarischer Nebel",
      "SNR": "Supernova-Überrest",
      "RfN": "Reflexionsnebel",
      "DrkN": "Dunkelnebel",
      "GCl": "Kugelsternhaufen"
    },
    "back": "Zurück zu {parent}",
    "backTitle": "Hinausfliegen zu {parent}, worin es liegt"
  },
  "deepHelix": {
    "card": {
      "helix": "Sein Licht stammt vom Foto der ESO, seine Form von O’Dell, McCullough und Meixner (2004): eine innere Scheibe, um 23° geneigt, und ein äußerer Ring, um 53° geneigt. Die Knoten sind in ihren gemessenen Entfernungen platziert. Noch nicht von einem Astronomen geprüft."
    },
    "how": "Hubble und Teleskope am Boden zeigen zwei Ellipsen, 499″ mal 459″ und 742″ mal 446″. Als schräg gesehene Kreise gelesen, sind es zwei Ringe, um 23° und 53° geneigt, und die Geschwindigkeiten der Knoten auf uns zu und von uns weg sagen, welche Seite jedes Rings näher ist (O’Dell, McCullough und Meixner 2004)."
  },
  "deepLmc": {
    "card": {
      "lmc": "Dieses Modell ist aus seinem Foto und Gaias Zählungen seiner eigenen Sterne gebaut, geneigt, wie gemessen."
    },
    "rows": {
      "dso-lmc": [
        [
          "Tiefe seiner Sterne",
          "Nicht Stern für Stern gemessen: Bei dieser Entfernung ist die Parallaxe eines Sterns zu klein. Das Modell verteilt seine Sterne über die bekannte Dicke der Scheibe."
        ],
        [
          "Prüfung",
          "Dieses Modell ist noch nicht von einem Astronomen geprüft worden."
        ]
      ],
      "dso-tarantula-nebula": [
        [
          "Tiefe in der LMC",
          "Nicht gemessen: Er ist in der Entfernung der LMC in seiner eigenen Richtung gezeichnet. Auf der geneigten Scheibe kann er etwa 2 000 Lichtjahre näher liegen."
        ],
        [
          "Prüfung",
          "Dieses Modell ist noch nicht von einem Astronomen geprüft worden."
        ]
      ]
    }
  },
  "deepGalaxy": {},
  "deepCosmos": {
    "horizon": "Der Rand des beobachtbaren Universums",
    "horizonNow": "Jetzt etwa {n} Milliarden Lichtjahre entfernt",
    "horizonWhy": "Sein Licht brach vor {age} Milliarden Jahren auf; der Raum hat sich seither gedehnt",
    "edge": "{n} Milliarden Lichtjahre: jenseits von allem, was wir sehen können",
    "edgeWhy": "Das beobachtbare Universum endet etwa {h} Milliarden Lichtjahre entfernt.",
    "edgeNothing": "Hier draußen liegt nichts Gemessenes: Dieses Band ist eine Illustration.",
    "cmbTitle": "Das älteste Licht, wie unser Himmel es zeigt",
    "cmbWhen": "Es brach etwa {k} Jahre nach dem Urknall auf",
    "cmbPainted": "Innen auf die Kugel gemalt, von der es ausging: eine Illustration",
    "cmbElse": "Von irgendwo sonst gesehen, sieht die Karte anders aus",
    "cmbCold": "−{n} µK",
    "cmbMid": "Mittel {t} K",
    "cmbWarm": "+{n} µK",
    "cmbSay": "Farbskala: Blau bis zu {n} Millionstel Grad kälter als {t} Kelvin, Orange bis zu {n} wärmer",
    "cmbSource": "WMAP-Neunjahreskarte, NASA",
    "desiTitle": "Galaxien aus DESI DR1, 1 von {k} · CC BY 4.0",
    "desiSky": "Nur {p} % des Himmels, im Umriss; der Rest unbeobachtet",
    "desiKey": "Blau: helle Galaxien · Orange: rote, weiter entfernt",
    "desiSay": "Galaxien aus DESI Data Release 1 (dem Dark Energy Spectroscopic Instrument), CC BY 4.0: {n} Punkte, 1 von {k} seiner hellen und leuchtkräftigen roten Galaxien mit sicherer Rotverschiebung, jede in ihrer mitbewegten Entfernung nach Planck 2018. Blauweiße Punkte sind die hellen Galaxien, orange die leuchtkräftigen roten, weiter entfernt: Die Farbe zeigt die Stichprobe, nicht die Galaxie. DESI hat etwa {sq} Quadratgrad beobachtet, {p} % des Himmels, im gezeichneten Umriss. Außerhalb wurde nichts beobachtet, was nicht leer bedeutet."
  },
  "deepOrion": {
    "card": {
      "orion": "Eine dünne, leuchtende Gasschicht auf der nahen Seite einer dunklen Wolke, beleuchtet von den Sternen des Trapezes. Ihr Licht stammt aus dem Foto der ESO, ihre Form ist rekonstruiert nach Wen und O’Dell (1995) und O’Dell (2001), mit dem Trapez etwa 0,65 Lichtjahre vor der Schicht. Noch nicht von einem Astronomen geprüft."
    },
    "rows": {
      "dso-m42": [
        [
          "Seine Form in der Tiefe",
          "Rekonstruiert. Nahe dem Trapez ist sie gemessen: Die leuchtende Schicht liegt etwa 0,65 Lichtjahre hinter seinem hellsten Stern. Weiter draußen folgt die Tiefe dem veröffentlichten Bild einer Schale, die sich zu uns hin öffnet, nicht einer Messung."
        ],
        [
          "Dahinter",
          "Die dunkle Molekülwolke, aus der der Nebel herausgeschnitten ist. Von hinten gesehen, ist der Nebel in ihr verborgen."
        ],
        [
          "Prüfung",
          "Dieses Modell ist noch nicht von einem Astronomen geprüft worden."
        ]
      ],
      "dso-m43": [
        [
          "Seine Form in der Tiefe",
          "Rekonstruiert: eine kleinere Mulde in derselben Wolke, beleuchtet vom Stern NU Orionis. Ihre Tiefe ist nicht gemessen."
        ],
        [
          "Prüfung",
          "Dieses Modell ist noch nicht von einem Astronomen geprüft worden."
        ]
      ]
    },
    "how": "Das Leuchten des Nebels kommt von einer dünnen Schicht, wo sich das Licht des hellsten Sterns des Trapezes in eine dunkle Wolke frisst. Wen und O’Dell (1995) haben aus ihrer Helligkeit kartiert, wie weit diese Schicht hinter dem Stern liegt, denn ein näherer Fleck von ihr bekommt mehr Licht."
  },
  "r12Truth": {
    "here": "Auf diesem Steckbrief",
    "words": "Die Wörter, überall",
    "terms": "Wörter auf diesem Steckbrief",
    "rows": {
      "where": "Wo es ist",
      "drawnNow": "Jetzt gezeichnet",
      "drawn": "Was gezeichnet ist",
      "photo": "Foto von",
      "filters": "Filter",
      "colours": "Farben",
      "taken": "Aufgenommen",
      "released": "Veröffentlicht",
      "sky": "Gezeigter Himmel",
      "survey": "Durchmusterung von",
      "look": "Aussehen"
    },
    "span": "{a} bis {b}",
    "notPublished": "Datum nicht veröffentlicht",
    "position": {
      "measured": "Berechnet aus den Daten eines Herausgebers, deren Alter angegeben ist",
      "inferred": "Aus älteren Daten oder aus der Physik vorwärts modelliert",
      "illustrative": "Gezeichnet, um die Idee zu zeigen, nicht gemessen",
      "sample": "Mitgelieferte Stichprobendaten, nicht live"
    },
    "drawn": {
      "photograph": "Echtes Licht, von unserer Seite aus fotografiert",
      "reconstruction": "Eine 3D-Form aus einer veröffentlichten Studie",
      "model": "Ein Modell seiner Art, nicht seine eigenen Sterne",
      "catalogue": "Positionen, die eine Durchmusterung gemessen hat",
      "illustration": "Gezeichnet, um seine Art zu zeigen, nicht es selbst"
    },
    "colours": {
      "broadband": "Breite Farbfilter",
      "mixed": "Farbfilter und Wasserstoff",
      "narrowband": "Gase auf Farben abgebildet",
      "unstated": "Nicht angegeben"
    },
    "falseColour": "{band}, Falschfarben",
    "glossary": [
      {
        "term": "Parsec",
        "match": [
          "kpc"
        ],
        "say": "Etwa 3,26 Lichtjahre: die Entfernung, aus der der Abstand zwischen Erde und Sonne eine Bogensekunde breit erschiene. In Fachtexten steht pc, und kpc für tausend."
      },
      {
        "term": "Millionen Lichtjahre",
        "match": [
          "Millionen Jahren"
        ],
        "say": "Eine Million Lichtjahre, geschrieben Mly. Die Andromedagalaxie, die nächstgelegene große Galaxie, ist etwa 2,5 Millionen entfernt."
      },
      {
        "term": "Milliarden Lichtjahre",
        "match": [
          "Milliarden Jahren"
        ],
        "say": "Tausend Millionen Lichtjahre, geschrieben Gly. Der Rand dessen, was wir sehen können, ist jetzt etwa 46 Milliarden Lichtjahre entfernt."
      },
      {
        "term": "Lichtlaufzeit",
        "match": [
          "Licht startete"
        ],
        "say": "Wie lange das Licht, das wir sehen, schon unterwegs ist. Bei fernen Galaxien sind es Milliarden Jahre: Wir sehen sie, wie sie damals waren."
      },
      {
        "term": "mitbewegte Entfernung",
        "match": [
          "mitbewegt",
          "Milliarden Lichtjahre"
        ],
        "say": "Wie weit etwas jetzt entfernt ist, wenn man mitzählt, wie sehr sich der Raum gedehnt hat, seit sein Licht aufbrach. Weit draußen ist es mehr, als die Laufzeit des Lichts vermuten lässt."
      }
    ],
    "termLine": "{term}: {say}",
    "lookWord": "Aussehen „{mode}“"
  },
  "r12Sun": {
    "image": "Die der Erde zugewandte Hälfte der Sonne ist das Bild des Solar Dynamics Observatory von {time} UTC am {date}, seither mit der Sonne weitergedreht: extremes ultraviolettes Licht bei {wl} Ångström von Gas nahe einer Million Grad in den Schleifen über der Oberfläche, in den Falschfarben von SDO und heller gezeichnet. Die Rückseite, die es nicht sah, ist nach einem Modell in denselben Falschfarben gezeichnet, und beide sind dort ineinander überblendet, wo sie sich treffen. Es ist ein Übersichtsbild, keines für die Wissenschaft. Mit freundlicher Genehmigung von NASA/SDO und den Wissenschaftsteams von AIA, EVE und HMI.",
    "loops": "Die goldenen Schleifen über {n} der heutigen aktiven Regionen sind illustrativ: Ihre Orte stammen von der NOAA, ihre Formen, Höhen und ihre Zahl nicht. Unter „Gemessen“ sind sie abgeschaltet.",
    "loopsOne": "Die goldenen Schleifen über einer der heutigen aktiven Regionen sind illustrativ: Der Ort stammt von der NOAA, die Formen, Höhen und die Zahl nicht. Unter „Gemessen“ sind sie abgeschaltet.",
    "none": "Es ließ sich kein Bild der heutigen Sonne lesen, deshalb ist die ganze Scheibe gezeichnet."
  },
  "r12Nearby": {
    "castShadows": "Seine Schatten werden von den eigenen Höhen des Bodens geworfen, aus {title}, dort, wo die Sonne jetzt steht, und im wahren Maßstab: gemessen, im besten Fall eine Höhe alle 670 m, deshalb wirft ein Krater unter etwa zwei Kilometern keinen.",
    "sunriseModelled": "Seine Farbe bei Sonnenauf- und Sonnenuntergang ist modelliert: Sonnenlicht, von der Luft gerötet, die es streifte, nur Rayleigh-Streuung."
  },
  "r12Giants": {
    "spot": "Bis auf einen: Der Große Rote Fleck liegt bei {l2}° Länge im System II, fortgeschrieben von dort, wo ihn das JUPOS-Team und die British Astronomical Association am {date} gemessen haben ({at}°), mit {rate}° pro Monat, der Mitte der beiden Driften, die sie in jenem Jahr gemessen haben ({lo} und {hi}), sodass er jetzt etwa {pm}° nach beiden Seiten abweichen kann. Die Karte ist so gedreht, dass er dort liegt, und ihre anderen Wolken drehen sich mit.",
    "rings": {
      "uranus": "seine Ringe liegen in ihren gemessenen Abständen und sind so dunkel, wie sie sind: Ihre Teilchen werfen etwa 1,5 % des Lichts zurück, ein Dreißigstel dessen, was seine Wolken tun, vor dem Planeten sind sie also dunkle Fäden; sie sind 10-mal breiter gezeichnet, als sie sind, damit man sie sieht, und die Belichtung „Tief“ hebt sie um das 4-Fache an, wie es eine Langzeitbelichtung tut",
      "jupiter": "sein schwacher Ring liegt in den Entfernungen und mit den optischen Dicken, die das Datenblatt der NASA angibt: der Halo und der Hauptring, Staub und dunkle Körner, die einige Millionstel des Lichts aufhalten; die zwei schwächeren Gossamer-Ringe dahinter sind nicht gezeichnet. Von der Seite der Sonne aus ist er fast nichts; mit der Sonne dahinter wirft der Staub Licht nach vorn, und er zeigt sich, wie er sich Galileo und New Horizons von der Nachtseite aus zeigte. Um überhaupt zu erscheinen, ist er unter der Belichtung „Kamera“ 8 000-mal heller gezeichnet, als er ist, und 40 000-mal unter „Tief“; unter „Auge“ ist er nicht gezeichnet, so würde er auch aussehen, und ebenso wenig in der niedrigsten Qualität. Der Halo ist etwa 10 000 km dick und flach gezeichnet, nicht heller, als seine Dicke es erlaubt; wie der Halo nach innen verblasst und der Hauptring zu seinem scharfen Außenrand hin dichter wird, wie viel vom Licht vom Staub kommt, wie weit er es nach vorn wirft, die rötliche Farbe des Rings und die größte gezeichnete Helligkeit sind illustrativ"
    }
  },
  "r12Plumes": {
    "line": "Fontänen so gezeichnet, wie sie gesehen wurden: {list}.",
    "item": "{name}, etwa {km} km hoch ({by}, {when})",
    "jets": "die Jets der vier Tigerstreifen, mindestens {km} km hoch ({by}, {when})",
    "truth": "Ihre Orte und Höhen sind gemessen; die Bögen der Körner sind ein Modell, und ihr Licht ist gedehnt, damit man sie sehen kann. Sie brechen jetzt vielleicht nicht aus.",
    "stripes": "Die Streifen sind gerade nach den Mittelpunkten und Längen des Ortsverzeichnisses gezeichnet, und die Orte der 101 Jets entlang von ihnen sind ein Modell.",
    "column": "Es sind dunkle Säulen, die der Wind an ihren Spitzen nach Westen getragen hat; wie breit eine Säule ist, ist nicht bekannt und schmal gezeichnet.",
    "hot": "Die orangefarbenen Punkte auf der Nachtseite sind heiße Stellen, an denen Lava glüht ({list}): Ihre Orte sind gemessen, ihre Helligkeit nicht.",
    "film": "Unter „Film“ fliegen die Körner ihre Bögen {k}-mal schneller als die Uhr.",
    "still": "Sie stehen still, wie unter „Gemessen“ oder bei verringerter Bewegung.",
    "review": "Noch nicht von einem Astronomen geprüft.",
    "span": "{a} bis {b}"
  },
  "r12Clusters": {
    "rows": {},
    "templates": {
      "starsLabel": "Seine Sterne",
      "lightLabel": "Ihr Licht",
      "depthLabel": "Ihre Tiefe",
      "reviewLabel": "Prüfung",
      "globularStars": "Ein Modell seiner Art, nicht seine eigenen Sterne: {n} Sterne heller als der Abknickpunkt, nach dem Profil von King mit dem Kernradius von Harris ({rc} Lichtjahre) und dem Gezeitenradius ({rt}) platziert. Ihre Zahl, Helligkeit und Farben sind ein Modell.",
      "globularLight": "Zusammen etwa {pct} % des Lichts des Haufens (absolute Helligkeit {mv}); die schwachen Sterne, für die kein Punkt steht, sind das Leuchten. Bis zur Größenklasse 10 gezeichnet, wie es die Belichtung einer Kamera zeigt.",
      "globularReal": "Seine eigenen Sterne: die {n} hellsten der {of} Mitglieder, die Gaia gemessen hat (Vasiliev und Baumgardt 2021, Zugehörigkeitswahrscheinlichkeit mindestens {p}, innerhalb des Gezeitenradius), bis Größe 10 gezeichnet, wie sie eine Kamerabelichtung zeigt. Gemessen: ihre Orte am Himmel, ihre Helligkeit und Farbe. Gaia kann das dichte Zentrum nicht auflösen, dort fehlen Sterne; das Leuchten steht für sie.",
      "globularRealDepth": "Modelliert: wie weit jeder Stern vor oder hinter dem Zentrum des Haufens liegt. Das kann Gaia in dieser Entfernung nicht messen; er wird aus dem Profil von King mit dem Kernradius von Harris ({rc} Lichtjahre) und dem Gezeitenradius ({rt}) gezogen. Die absolute Helligkeit nutzt die Entfernung der Karte und die Rötung von Harris; die Farben sind ungefähr.",
      "openStars": "{n} Mitglieder aus Gaia (Hunt und Reffert 2023, {name}), jedes mit einer Zugehörigkeitswahrscheinlichkeit von mindestens {p}, innerhalb seines Gezeitenradius. Bis zur Größenklasse 10 gezeichnet, wie es die Belichtung einer Kamera zeigt.",
      "openStarsHyg": "{n} Mitglieder aus Gaia (Hunt und Reffert 2023, {name}), jedes mit einer Zugehörigkeitswahrscheinlichkeit von mindestens {p}, innerhalb seines Gezeitenradius; {h} hellere sind die Katalogsterne der Karte selbst. Bis zur Größenklasse 10 gezeichnet, wie es die Belichtung einer Kamera zeigt.",
      "openDepthSome": "{m} sind nach ihrer eigenen Parallaxe platziert; die anderen {k} in der Entfernung des Haufens, ihre Tiefe darin modelliert.",
      "openDepthNone": "Ihre Richtungen sind gemessen; ihre Tiefe im Haufen ist modelliert, denn bei dieser Entfernung ist die Parallaxe eines einzelnen Sterns nicht genau genug.",
      "review": "Dieses Modell ist noch nicht von einem Astronomen geprüft worden."
    }
  },
  "r12Far": {
    "quasar": {
      "shape": "ein heller Punkt dort, wo seine Rotverschiebung ihn hinsetzt, mit einem Ring, der die Stelle markiert; seine Scheibe und sein Jet sind viel zu klein zum Zeichnen",
      "host": "Seine Wirtsgalaxie ist schwach und rund gezeichnet, in der Winkelgröße, die die Quelle angibt, {size} Bogensekunden breit von hier aus gesehen; in Wahrheit sind das etwa {ly} Lichtjahre. Ihre Abplattung und ihre Neigung sind nicht gezeichnet.",
      "point": "Die Quelle gibt keine Größe für seine Wirtsgalaxie an, deshalb ist keine gezeichnet."
    },
    "cluster": {
      "members": "{n} Mitgliedsgalaxien aus {catalogue}; {own} davon stehen in Entfernungen, die einzeln gemessen wurden.",
      "membersNoOwn": "{n} Mitgliedsgalaxien aus {catalogue}.",
      "distanceSbf": "Der Haufen ist {mpc} Megaparsec ({mly} Millionen Lichtjahre) entfernt, ein Mittel aus Entfernungen, die aus Schwankungen der Flächenhelligkeit gefunden wurden.",
      "distanceZ": "Der Haufen ist {mly} Millionen Lichtjahre entfernt: die mittlere Rotverschiebung seiner Mitglieder ({z}), umgerechnet in eine mitbewegte Entfernung in der einen Kosmologie der Karte.",
      "depthMeasured": "Eine Galaxie ohne eigene Entfernung ist in der Tiefe um die gemessene Streuung des Haufens verteilt, {rms} Megaparsec; diese Platzierung ist ein Modell.",
      "depthModelled": "Keine Galaxie hat hier eine eigene Entfernung, deshalb sind sie in der Tiefe so weit verteilt wie am Himmel, als wäre der Haufen rund; diese Platzierung ist ein Modell.",
      "size": "Jede Galaxie ist so breit, wie ihr Halblichtradius im Katalog sagt, gezeichnet als runde, in der Mitte helle Form; ihre Abplattung und ihre Neigung sind nicht gezeichnet."
    }
  },
  "deepRing": {
    "card": {
      "m27": "Sein Licht stammt aus dem Foto von NOIRLab, in den eigenen Farbtönen seiner Gase; seine Form ist eine Rekonstruktion: die helle Taille ein dicker Ring, fast von der Kante gesehen, die blasseren „Ohren“ seine Keulen, nach den Geschwindigkeiten seiner Schalen, die Meaburn und andere (2005) gemessen haben. Noch nicht von einem Astronomen geprüft.",
      "southern-ring": "Sein Licht stammt aus dem Infrarotfoto von Webb; seine Form folgt Kastner und anderen (2024) und De Marco und anderen (2022): ein Ring, fast entlang seiner Achse gesehen, eine Blase durch ihn hindurch und ein molekularer Halo um beide. Noch nicht von einem Astronomen geprüft.",
      "m57": "Sein Licht stammt vom Foto von Hubble, seine Form von O’Dell, Ferland, Henney und Peimbert (2013): ein dicker Ring, um 13,5° geneigt, fast entlang seiner Achse gesehen, das blauere Gas seiner Mitte so gezeichnet, dass es auf uns zu und von uns weg reicht. Seine Farben sind die des Fotos, durch schmale Filter aufgenommen. Noch nicht von einem Astronomen geprüft."
    },
    "rows": {
      "dso-m27": [["Seine Form in der Tiefe", "Rekonstruiert. Größe, Winkel am Himmel und die Geschwindigkeiten der Schalen sind gemessen; dass die Taille ein Ring fast von der Kante ist und wie die „Ohren“ zu uns hin und von uns weg reichen, ist die übliche Deutung eines Nebels dieses Aussehens, als Illustration gezeichnet."], ["Seine Farben", "Die eigenen Farbtöne seiner Gase, aus den schmalen Filtern des Fotos: Sauerstoff blaugrün, Wasserstoff und Schwefel rot. Wie stark jedes gezeigt wird, haben wir gewählt."], ["Prüfung", "Dieses Modell wurde noch nicht von einem Astronomen geprüft."]],
      "dso-southern-ring-nebula": [["Seine Form in der Tiefe", "Rekonstruiert. Dass sein heller Ring 15–30° von seiner Achse gesehen wird, ist gemessen (Kastner und andere, 2024); welche Seite näher ist, die Dicke des Rings und die Länge der Blase sind illustrativ."], ["Seine Farben", "Infrarotlicht, das kein Auge sieht, von den Bildmachern des Webb-Teleskops eingefärbt."], ["Prüfung", "Dieses Modell wurde noch nicht von einem Astronomen geprüft."]],
      "dso-m57": [
        [
          "Seine Entfernung",
          "Parallaxe (Gaia DR3) seines Zentralsterns, Gaia DR3 2090486618786534784: 1,270 ± 0,044 Millibogensekunden, etwa 2 570 Lichtjahre (2 480 bis 2 660)."
        ],
        [
          "Seine Form in der Tiefe",
          "Rekonstruiert. Die Größe des Rings am Himmel, die Neigung seiner langen Achse und welches Ende näher liegt, sind gemessen. Seine Dicke und die Form des Gases durch seine Mitte sind es nicht: Sie sind als Illustration gezeichnet."
        ],
        [
          "Prüfung",
          "Dieses Modell ist noch nicht von einem Astronomen geprüft worden."
        ]
      ]
    },
    "how": "Hubbles Bilder in einzelnen Lichtfarben, mit den gemessenen Geschwindigkeiten des Gases quer durch den Nebel, zeigen einen dicken Ring fast von oben: Seine lange Achse ist um 13,5° geneigt, sein nordöstliches Ende uns näher. Schnelleres Gas füllt seine Mitte und reicht auf uns zu und von uns weg entlang unserer Blickrichtung (O’Dell, Ferland, Henney und Peimbert 2013)."
  },
  "r12Dust": {
    "card": {
      "m45": "Sein Licht ist das Foto von NOIRLab: eine Staubwolke, die durch den Haufen zieht, knapp vor seinen Sternen, und deren blaues Licht streut (Ritchey und andere, 2006). Seine Tiefe ist rekonstruiert. Noch nicht von einem Astronomen geprüft.",
      "crab": "Ein Käfig aus Filamenten um das Leuchten des Pulsarwinds, auf dem Umriss, den Martin, Milisavljevic und Drissen (2021) gemessen haben. Der Ort jedes Filaments ist modelliert, und die Farben folgen dem Falschfarbenbild von Hubble. Noch nicht von einem Astronomen geprüft.",
      "veil": "Sein Licht stammt vom Foto von NOIRLab, in Falschfarben, getragen von einer dünnen Kugel von 37 Parsec Durchmesser (Fesen und andere, 2018): Die Filamente sind ihr Rand, von der Kante gesehen. Noch nicht von einem Astronomen geprüft.",
      "horsehead": "Seine Dunkelheit ist aus dem Foto von NOIRLab abgelesen: Staub vor dem leuchtenden Gas von IC 434, der schluckt und rötet, was dahinter ist, und kein Licht abgibt. Noch nicht von einem Astronomen geprüft.",
      "coalsack": "Seine Dunkelheit ist aus der Milchstraße um ihn herum abgelesen: eine Staubwolke in etwa 590 Lichtjahren Entfernung, die die Sterne dahinter abdunkelt und rötet. Sein Umriss ist gemessen, seine Tiefe modelliert. Noch nicht von einem Astronomen geprüft.",
      "m78": "Sein Licht ist das Foto von NOIRLab: Staub, der das blaue Licht des Sterns davor streut, auf der Vorderseite einer dunklen Wolke. Seine Tiefe ist rekonstruiert. Noch nicht von einem Astronomen geprüft.",
      "iris": "Sein Licht ist das Foto von NOIRLab: Staub, der das Licht des jungen Sterns HD 200775 in einer Mulde seiner Wolke streut. Seine Tiefe ist rekonstruiert. Noch nicht von einem Astronomen geprüft."
    },
    "rows": {
      "dso-m45": [["Seine Form in der Tiefe", "Rekonstruiert. Das Gas liegt vor den Sternen, wie ihr Licht zeigt; wie weit davor und wie dick der Staub ist, ist illustrativ, und die Tiefen der Sterne im Haufen sind ein festes Modell, nicht gemessen."], ["Was der Staub tut", "Er streut das Licht der Sterne, das blaue am stärksten, und leuchtet daher blau um die hellsten, vor allem Merope und Maia. Es ist eine durchziehende Wolke, nicht die, aus der die Sterne entstanden sind."], ["Prüfung", "Dieses Modell wurde noch nicht von einem Astronomen geprüft."]],
      "dso-m1": [["Seine Form","Ein gemessener Umriss mit modellierten Filamenten. Entlang der Achse des Pulsars liegt kein Gas weiter als 2 Parsec vom Zentrum und keines näher als ein halbes Parsec; die Taille ist eingeschnürt, und zwei Lappen ragen heraus (Martin und andere, 2021). Die Filamente bilden eine Wabe der gemessenen Größe, aber wo jedes einzelne gezeichnet ist, ist modelliert."],["Der Pulsarwind","Gemessene Ringe, modellierte Jets. Zwei Röntgenringe umgeben den Pulsar; der innere ist ein Lichtjahr breit, und sie sind 63 Grad gegen unsere Sichtlinie geneigt. Das Gas verlässt sie mit halber Lichtgeschwindigkeit, deshalb ist die Seite heller, die sich auf den Betrachter zubewegt (Ng und Romani, 2004 und 2008). Die Länge der Jets ist modelliert."],["Seine Farben","Illustrativ. Die Filamente und das Leuchten nehmen ihre Farben aus dem Falschfarbenbild von Hubble an derselben Stelle des Himmels. Der Pulsarwind ist Röntgenlicht, das kein Auge sehen kann, und ist violettblau gezeichnet."],["Auf der Uhr","Der Stern wurde 1054 explodieren gesehen, und die Wolke wächst um etwa ein Zehntelprozent pro Jahr (gemessen). Das Modell wächst mit der Uhr der App ab 1054; wie sich das Wachstum über die Jahrhunderte verändert hat, ist modelliert."],["Prüfung","Dieses Modell ist noch nicht von einem Astronomen geprüft worden."]],
      "dso-veil-nebula": [
        [
          "Seine Form in der Tiefe",
          "Rekonstruiert: eine Kugel von 37 Parsec Durchmesser, in der Größe und Entfernung, die Fesen und andere (2018) gemessen haben. Die Dicke der Hülle ist illustrativ."
        ],
        [
          "Seine Farben",
          "Falschfarben: die Schmalbandfilter des Fotos für Sauerstoff, Schwefel und Wasserstoff, vom Macher des Bildes auf Farben abgebildet."
        ],
        [
          "Prüfung",
          "Dieses Modell ist noch nicht von einem Astronomen geprüft worden."
        ]
      ],
      "dso-horsehead-nebula": [
        [
          "Seine Form in der Tiefe",
          "Rekonstruiert. Der Staub liegt vor dem leuchtenden Gas von IC 434, wie beobachtet; wie weit davor und wie dick er ist, ist illustrativ."
        ],
        [
          "Was der Staub tut",
          "Er schluckt nur: Die Sterne und das Leuchten dahinter sind abgedunkelt, mehr im Blau als im Rot, deshalb sehen sie röter aus. Er gibt kein eigenes Licht ab."
        ],
        [
          "Prüfung",
          "Dieses Modell ist noch nicht von einem Astronomen geprüft worden."
        ]
      ],
      "dso-coalsack": [["Sein Umriss und seine Tiefe","Der Umriss ist auf der Karte der Milchstraße gemessen, die hier gezeichnet wird (NASA, aus den Sternzählungen von Gaia): ein dunkles Gebiet von etwa 7 mal 4 Grad. Dunkle Flecken in der Nähe sind andere Wolken und werden weggelassen. Die Tiefe ist modelliert: eine dünne, unebene Schicht in einer einzigen Entfernung."],["Wie dunkel er ist","Abgelesen daran, wie viel dunkler die Milchstraße hier ist als in gleichem Abstand von ihrer Mittellinie in der Nähe. Das ist eine Schätzung und niedriger, als Infrarotkarten ergeben, weil Sterne vor der Wolke ihr Licht hinzufügen."],["Was der Staub tut","Er schluckt nur: Die Sterne dahinter sind abgedunkelt und gerötet. Sterne davor nicht. Ein Teil der Dunkelheit im Nordosten ist eine zweite Wolke weit dahinter, hier in der nahen Entfernung gezeichnet."],["Prüfung","Dieses Modell ist noch nicht von einem Astronomen geprüft worden."]],
      "dso-m78": [
        [
          "Seine Form in der Tiefe",
          "Rekonstruiert: der beleuchtete Staub als Schicht, mit seinem Stern davor und einer dunklen Wolke dahinter. Die Tiefen sind illustrativ."
        ],
        [
          "Von einer anderen Seite",
          "Modelliert: Staub streut mehr Licht nach vorn als zur Seite, deshalb sieht derselbe Staub von einer anderen Seite heller oder schwächer aus."
        ],
        [
          "Prüfung",
          "Dieses Modell ist noch nicht von einem Astronomen geprüft worden."
        ]
      ],
      "dso-iris-nebula": [
        [
          "Seine Form in der Tiefe",
          "Rekonstruiert: die beleuchteten Wände als Schicht, mit dem Stern davor und einer dunklen Wolke dahinter. Die Tiefen sind illustrativ."
        ],
        [
          "Von einer anderen Seite",
          "Modelliert: Staub streut mehr Licht nach vorn als zur Seite, deshalb sieht derselbe Staub von einer anderen Seite heller oder schwächer aus."
        ],
        [
          "Prüfung",
          "Dieses Modell ist noch nicht von einem Astronomen geprüft worden."
        ]
      ]
    },
    "how": "Das Gas eines Überrests fliegt mit stetiger Geschwindigkeit nach außen, deshalb sagt seine Geschwindigkeit auf uns zu oder von uns weg, wie weit vor oder hinter dem Zentrum es ist. Martin, Milisavljevic und Drissen (2021) haben 310 000 Spektren des Krebsnebels auf diese Weise in seine Form verwandelt."
  },
  "r12Navigate": {
    "chainLabel": "Wo es ist",
    "chainTitle": "Zu {name} fliegen",
    "milkyWay": "Milchstraße",
    "outside": "Außerhalb der Milchstraße",
    "the": [
      "∅",
      "∅",
      "∅"
    ],
    "theWord": "",
    "backParent": "Zurück zu {parent}",
    "backParentTitle": "Hinaus zu {parent} fliegen",
    "legendTitle": "Die Legende öffnen: was jedes dieser Wörter bedeutet",
    "label": "Wo du bist",
    "title": "Wo die Kamera auf der Leiter steht, von der Erde bis zur Lokalen Gruppe",
    "back": "Zurück",
    "backTo": "Zurück zu {name}",
    "sep": "›",
    "rungs": {
      "earth": "Erde",
      "sun": "Sonnensystem",
      "stellar": "Nahe Sterne",
      "galaxy": "Milchstraße",
      "local-group": "Lokale Gruppe"
    },
    "beyond": "Jenseits der Lokalen Gruppe",
    "notes": {
      "sun": "Beschleunigt: Die Sonne ist {distance} entfernt",
      "stellar": "Beschleunigt: Der nächste Stern ist {distance} entfernt",
      "galaxy": "Beschleunigt: Das Zentrum unserer Galaxie ist {distance} entfernt",
      "local-group": "Beschleunigt: Die Andromedagalaxie ist {distance} entfernt"
    }
  },
  "r12Search": {
    "group": "{label} · {n}",
    "groups": {
      "SUN": "Die Sonne",
      "ROCKY_PLANET": "Gesteinsplaneten",
      "GAS_GIANT": "Gasriesen",
      "ICE_GIANT": "Eisriesen",
      "RINGS": "Ringe",
      "VOLCANIC_MOON": "Vulkanischer Mond",
      "ICY_MOON": "Eismonde",
      "TITAN": "Mond mit Atmosphäre",
      "AIRLESS_MOON": "Monde ohne Luft",
      "DWARF_PLANET": "Zwergplaneten",
      "ASTEROID": "Asteroiden",
      "COMET": "Kometen",
      "ARTIFICIAL_SATELLITE": "Satelliten",
      "LAUNCH_AND_ROCKET": "Starts und Raketen",
      "SPACE_PROBE": "Raumsonden",
      "LANDING_SITE": "Landeplätze",
      "EXOPLANET": "Exoplaneten",
      "STAR": "Sterne",
      "BINARY_AND_MULTIPLE": "Doppel- und Mehrfachsterne",
      "COMPACT_REMNANT": "Tote Sterne",
      "BLACK_HOLE": "Schwarze Löcher",
      "OPEN_CLUSTER": "Offene Sternhaufen",
      "GLOBULAR_CLUSTER": "Kugelsternhaufen",
      "EMISSION_NEBULA": "Emissionsnebel",
      "PLANETARY_NEBULA": "Planetarische Nebel",
      "DARK_NEBULA": "Dunkelnebel",
      "REFLECTION_NEBULA": "Reflexionsnebel",
      "SUPERNOVA_REMNANT": "Supernova-Überreste",
      "GALAXY_SPIRAL": "Spiralgalaxien",
      "GALAXY_IRREGULAR": "Irreguläre Galaxien",
      "GALAXY_ELLIPTICAL": "Elliptische Galaxien",
      "GALAXY_INTERACTION": "Wechselwirkende Galaxien",
      "AGN_QUASAR": "Quasare",
      "GALAXY_GROUP": "Galaxiengruppen",
      "GROUND_SITE": "Bodenstationen",
      "ODDITY": "Kuriositäten"
    },
    "other": "Andere Dinge",
    "byName": "Nach Name",
    "of": "{label}: {world}",
    "only": "3D-Modelle",
    "onlyTitle": "Nur das auflisten, was nach einem 3D-Modell gezeichnet ist: ein echtes Modell oder eine Rekonstruktion",
    "real": "echtes 3D-Modell",
    "rebuilt": "3D-Rekonstruktion",
    "noneWithModel": "Keines davon hat ein 3D-Modell.",
    "counting": "zählt …"
  },
  "r12Access": {
    "motion": {
      "panelTitle": "Bewegung",
      "choices": {
        "on": "An",
        "off": "Aus"
      },
      "titles": {
        "on": "Flüge gleiten und Reisen laufen von selbst weiter, wie es für die Karte vorgesehen ist",
        "off": "Jeder Flug ist ein Sprung, nichts bewegt sich, dessen Bewegung nicht gemessen ist, und eine Reise wartet auf „Nächste Station“"
      },
      "device": "Dein Gerät bittet um weniger Bewegung, deshalb ist sie aus."
    },
    "summary": {
      "label": "Was auf dem Bildschirm ist",
      "stage": "Blick auf {stage}.",
      "selected": "{name} ist ausgewählt, {kind}.",
      "nothing": "Nichts ist ausgewählt.",
      "trip": "Reise, Station {n} von {count}: {title}.",
      "tripIntro": "Die Reise {title} ist geöffnet.",
      "measured": "Gezeichnet, wie gemessen."
    }
  }
};

// 1.6.2 (internal #1057): the words of the Moments (copy/en.moments.js and its three story files), German. Machine-drafted like the rest of this file
// (docs/TRANSLATING.md): drafted by a program from the English, NOT read by a native speaker. The spoken lines of the recordings
// (Armstrong's first words) stay in the language they were said in. Added to COPY here; the story files call HOOK.localise after they load.
Object.assign(COPY, {
  "momentPlayer": {
    "micro": "Moment",
    "play": "Abspielen",
    "pause": "Pause",
    "replay": "Nochmal ansehen",
    "close": "Den Moment schließen",
    "chapters": "Kapitel",
    "chaptersTitle": "Zu einem Kapitel springen",
    "share": "Einen Link zu dieser Sekunde kopieren",
    "copied": "Link kopiert",
    "copyFailed": "Diesen Link kopieren: {url}",
    "director": "Regie",
    "directorTitle": "Die Kamera an die Regie zurückgeben",
    "freeNote": "Deine Kamera. Zieh, um dich umzusehen; „Regie“ gibt sie zurück.",
    "scrubber": "Missionszeit",
    "met": "Seit Missionsbeginn vergangene Zeit",
    "rateTitle": "Die Zeit läuft hier {rate} so schnell wie in Wirklichkeit",
    "realTime": "Echtzeit",
    "loading": "Der Moment wird geladen …",
    "missing": "Es gibt keinen Moment namens {id}.",
    "unreachable": "Dieser Moment wurde nicht geladen. Er wird auf diesem Gerät erst gespeichert, nachdem er einmal online geöffnet wurde.",
    "modelMissing": "Das Modell {model} wurde nicht geladen; seine Bahn und seine Flammen werden trotzdem gezeichnet.",
    "chapterOf": "Kapitel {n} von {m}",
    "quoteBy": "{who}, {at}",
    "truthWords": {
      "measured": "Gemessen",
      "reconstructed": "Rekonstruiert",
      "illustrative": "Illustrativ"
    },
    "truthLine": "{truth}: {path}.",
    "cutNote": "Die Stufen sind vorerst aus einem einzigen Modell geschnitten.",
    "drawnNote": "Flammen, Dampf, Fallschirme und das Leuchten beim Wiedereintritt sind gezeichnet.",
    "groundNote": "Der Boden an der Rampe ist illustrativ; Erdkarte von Solar System Scope, CC BY 4.0.",
    "groundNoteMars": "Der Boden am Landeplatz ist illustrativ; Marskarte von Solar System Scope, CC BY 4.0.",
    "keys": "Leertaste startet oder pausiert, Pfeile springen, Esc schließt"
  },
  "momentShelf": {
    "title": "Momente",
    "note": "Missionen, auf einer einzigen Uhr wiederholt, mit den echten Zeiten der Ereignisse. Die Bahnen sind rekonstruiert oder illustrativ und sagen es.",
    "minutes": "{m} Min.",
    "all": "Alle {n} Momente",
    "fewer": "Weniger Momente",
    "replay": "Diesen Moment ansehen",
    "replayTitle": "{title} auf der Missionsuhr ansehen",
    "replayNamed": "{title} ansehen",
    "cards": {
      "apollo-11": {
        "title": "Apollo 11",
        "when": "16. bis 24. Juli 1969",
        "blurb": "Von Rampe 39A über die Tranquility Base zum Pazifik: Start, der Mond, die Landung, der Aufstieg, die Heimkehr."
      },
      "apollo-13": {
        "title": "Apollo 13",
        "when": "11. bis 17. April 1970",
        "blurb": "Von Rampe 39A zum Pazifik: die Mondlandung, die nicht stattfand, ein geplatzter Sauerstofftank und die Mondfähre als Rettungsboot."
      },
      "artemis-ii": {
        "title": "Artemis II",
        "when": "1. bis 10. April 2026",
        "blurb": "Von Rampe 39B zum Pazifik vor San Diego, um die Rückseite des Mondes. Es steht dabei, was geflogen wurde und was geplant war."
      },
      "sputnik-1": {
        "title": "Sputnik 1",
        "when": "4. Oktober 1957",
        "blurb": "Von Baikonur zur ersten Erdumrundung: der erste künstliche Satellit, eine polierte Kugel von 585 mm, und sein Piepen."
      },
      "voskhod-2": {
        "title": "Woschod 2",
        "when": "18. bis 19. März 1965",
        "blurb": "Alexei Leonow steigt zwölf Minuten lang durch eine aufblasbare Schleuse in den Weltraum, und die Besatzung landet von Hand in der Taiga, weit von ihrem Feld entfernt."
      },
      "sts-1": {
        "title": "STS-1",
        "when": "12. bis 14. April 1981",
        "blurb": "Das erste Space Shuttle: Columbia von Rampe 39A, die Booster und der Tank, 54 Stunden im Orbit und ein Gleitflug auf den ausgetrockneten See von Edwards."
      },
      "curiosity-edl": {
        "title": "Curiositys Landung",
        "when": "6. August 2012",
        "blurb": "Die sieben Minuten von der Obergrenze der Marsluft bis zum Gale-Krater: Hitzeschild, Fallschirm, Raketenrucksack und Himmelskran, auf der Uhr des JPL."
      },
      "new-horizons-pluto": {
        "title": "New Horizons am Pluto",
        "when": "14. Juli 2015",
        "blurb": "Der erste Besuch beim Pluto: von sechs Stunden vorher bis zum Vorbeiflug mit 13,8 km/s, auf der Bahn des JPL selbst, Pluto und Charon als Scheiben, die Sichel dahinter."
      },
      "hubble-deployment": {
        "title": "Hubbles Freisetzung",
        "when": "25. April 1990",
        "blurb": "Der Arm der Discovery hebt das Hubble-Weltraumteleskop bei STS-31 aus der Ladebucht, ein Solarflügel bleibt stehen, und um 19:38 UTC wird das Teleskop losgelassen."
      },
      "falcon9-og2-2": {
        "title": "Die erste Landung einer Falcon 9",
        "when": "21. Dezember 2015",
        "blurb": "Falcon 9 Flug 20 bringt 11 ORBCOMM-Satelliten von Cape Canaveral auf den Weg, und ihre erste Stufe fliegt zurück und landet auf der Landing Zone 1: die erste Landung der ersten Stufe einer Orbitalrakete."
      },
      "vostok-1": {
        "title": "Wostok 1",
        "when": "12. April 1961",
        "blurb": "Juri Gagarin, einmal um die Erde in 108 Minuten, von Baikonur zu einem Feld bei Smelowka."
      }
    }
  },
  "momentStories": {
    "demo-saturn": {
      "title": "Saturn V: von der Zündung bis zur Stufentrennung",
      "blurb": "Die ersten drei Minuten von Apollo 11, am 16. Juli 1969, von der Rampe am Startkomplex 39A.",
      "chIgnition": "Zündung",
      "chLiftoff": "Start",
      "chClimb": "Maximaler Staudruck",
      "chStaging": "Stufentrennung",
      "ignition": "T−8,9 s: Die Zündfolge startet die fünf F-1-Triebwerke, das mittlere zuerst, dann die äußeren Paare.",
      "holddown": "Die Haltearme halten die Rakete auf der Rampe, bis alle fünf Triebwerke volle Schubkraft haben.",
      "liftoff": "Start, 13:32:00,6 UTC: fünf F-1, rund 33 800 kN, die fast 3 000 Tonnen heben.",
      "tower": "Frei vom Turm dreht die Rakete auf ihren Flugazimut ein, 72 Grad östlich von Nord.",
      "maxq": "Nach einer Minute die Schallgrenze, dann der maximale Staudruck, wenn die Luft am stärksten drückt: 35 kPa (735 lb/ft²).",
      "ceco": "T+135 s: Das mittlere Triebwerk schaltet ab, damit die Beschleunigung unter 4 g bleibt.",
      "staging": "T+161,7 s: Die äußeren Triebwerke schalten ab. In etwa 67 km Höhe fällt die S-IC ab, ihre Bremsraketen zünden.",
      "sii": "T+163,0 s: Die fünf J-2-Triebwerke der S-II zünden. Wasserstoff brennt blass und fast klar.",
      "interstage": "Der Zwischenstufenring löst sich; bei T+197,9 s geht der Fluchtturm ab. Bis zur Parkbahn sind es noch 8,5 Minuten.",
      "pathAscent": "Zeiten aus dem Apollo-11-Missionsbericht, die Höhen dazwischen angenähert",
      "sources": "Apollo-11-Missionsbericht, NASA MSC-00171, 1969 (Tabelle 3-I, Ereignisfolge; Abschnitt 7.1, Start)"
    },
    "vostok-1": {
      "title": "Wostok 1: der erste Mensch im Weltraum",
      "blurb": "Juri Gagarin, 12. April 1961: von Baikonur einmal um die Erde bis zu einem Feld bei Smelowka, auf der Missionsuhr, in 108 Minuten.",
      "chPad": "Gagarins Start",
      "chAscent": "Aufstieg",
      "chOrbit": "Eine Umlaufbahn",
      "chRetro": "Bremszündung",
      "chEntry": "Wiedereintritt",
      "chEject": "Katapultausstieg",
      "chLand": "Landung",
      "ready": "Baikonur, Startplatz 1, 06:07 UTC. Juri Gagarin, 27, sitzt in der Kapsel oben auf der R-7-Rakete.",
      "korolev": "Sergei Koroljow im Funk: „Vorstufe … Zwischenstufe … Hauptstufe … Abheben!“",
      "liftoff": "Start. Gagarin: „Poyekhali!“, „Los geht’s!“",
      "boosters": "T+119 s: Die vier Seitenbooster brennen aus und fallen ab.",
      "shroud": "T+156 s: Die Verkleidung über der Kapsel wird abgeworfen.",
      "core": "T+300 s: Die Kernstufe ist leer und fällt ab; die letzte Stufe zündet.",
      "earth": "Etwa bei T+6 min, Gagarin: „Ich sehe die Erde. Die Sicht ist gut.“",
      "kosberg": "Etwa bei T+10 min schaltet die letzte Stufe ab. Gagarin: „Kosberg hat funktioniert!“, nach dem Konstrukteur ihres Triebwerks.",
      "orbit": "In der Umlaufbahn: 181 mal 327 km, 64,95 Grad zum Äquator geneigt, 89,1 Minuten pro Umlauf. Die Kapsel trennt sich von der Stufe.",
      "retro": "T+1 h 18 min, über der Westküste Afrikas: Das Bremstriebwerk brennt etwa 42 Sekunden. Zeit und Ort sind veröffentlicht; seine Stärke ist hier an die Landung angepasst.",
      "wires": "Das Instrumentenmodul sollte sich zehn Sekunden nach der Bremszündung lösen. Ein Kabelbündel hält es; beide taumeln zusammen in die Luft.",
      "entry": "Die Kabel brennen durch, und die Kugel richtet sich mit dem Hitzeschild nach vorn aus. Gagarin berichtete später von mehr als 10 g.",
      "eject": "In 7 km Höhe wird die Luke abgesprengt, und der Sitz schießt Gagarin hinaus. Wostoks Kugel landete zu hart für einen Menschen darin.",
      "chutes": "In 2,5 km Höhe öffnet sich der Hauptfallschirm der Kapsel, 27 m breit; der Fallschirm des Piloten hatte sich fast sofort geöffnet. Der Sitz fällt frei.",
      "landing": "T+1 h 48 min: Gagarin landet 26 km südwestlich von Engels im Gebiet Saratow, 108 Minuten nach dem Start. Die Quellen weichen bei der Landung um zehn Minuten ab.",
      "pathAscent": "der Aufstieg sind die veröffentlichten Ereigniszeiten, durch glatte Kurven verbunden; Höhen und Entfernungen dazwischen sind unsere",
      "pathOrbit": "Umlaufbahn, Bremszündung und Wiedereintritt sind Zweikörperbögen, angepasst an die veröffentlichten Zeiten und das Landefeld, keine Bahnverfolgungsdaten",
      "pathPilot": "der Abstieg am Fallschirm des Piloten ist gezeichnet; keine Quelle nennt die Entfernung zur Kapsel",
      "srcWiki": "Wikipedia, Wostok 1 (Ereigniszeiten, Umlaufbahn, Zitate; abgerufen am 2. November 2026)",
      "srcNssdc": "NASA NSSDCA, Wostok 1 (Umlaufbahn, Raumfahrzeug)"
    },
    "apollo-11": {
      "title": "Apollo 11: zum Mond und zurück",
      "blurb": "Vom Startkomplex 39A am 16. Juli 1969 zum Pazifik am 24.: Start, der Mond, die Tranquility Base und die Heimkehr, auf der Missionsuhr.",
      "chIgnition": "Zündung",
      "chLiftoff": "Start",
      "chStaging": "Stufentrennung",
      "chParking": "Parkbahn",
      "chTli": "Aufbruch zum Mond",
      "chCoast": "Drei Tage unterwegs",
      "chLoi": "In die Mondumlaufbahn",
      "chUndock": "Eagle trennt sich",
      "chDescent": "Angetriebener Abstieg",
      "chSurface": "Tranquility Base",
      "chAscent": "Wieder hinauf",
      "chDock": "Ankopplung",
      "chTei": "Heimwärts",
      "chEntry": "Wiedereintritt",
      "chSplash": "Wasserung",
      "ignition": "T−8,9 s: Die Zündfolge startet die fünf F-1-Triebwerke, das mittlere zuerst, dann die äußeren Paare.",
      "liftoff": "Start, 13:32:00 UTC: fünf F-1, rund 33 800 kN, die fast 3 000 Tonnen heben.",
      "tower": "Frei vom Turm dreht die Rakete auf ihren Flugazimut ein, 72 Grad östlich von Nord.",
      "maxq": "Nach einer Minute die Schallgrenze; dann der maximale Staudruck, wenn die Luft am stärksten drückt: 35 kPa.",
      "ceco": "T+135 s: Das mittlere Triebwerk schaltet ab, damit die Beschleunigung unter 4 g bleibt.",
      "staging": "T+161,7 s: Die äußeren Triebwerke schalten ab. In etwa 67 km Höhe fällt die S-IC ab, ihre Bremsraketen zünden.",
      "sii": "T+163,0 s: Die fünf J-2-Triebwerke der S-II zünden. Wasserstoff brennt blass und fast klar.",
      "interstage": "Der Zwischenstufenring löst sich; bei T+197,9 s geht der Fluchtturm ab.",
      "siicut": "T+9 min 13 s: Die S-II schaltet ab und fällt ab; die S-IVB zündet.",
      "parking": "T+11 min 52 s: Parkbahn, 185 km hoch. Zweieinhalb Stunden Kontrollen, anderthalb Runden um die Erde.",
      "tli": "2:44:16: Die S-IVB zündet noch einmal für 5 min 48 s und bringt den Verband auf 10,8 km/s. Das Ziel ist der Mond.",
      "sla": "3:17: Die vier Platten um die Mondfähre klappen auf. Columbia trennt sich, dreht um und koppelt Nase an Nase an Eagle an (nicht gezeichnet).",
      "extract": "Etwa 3:57: Columbia zieht Eagle aus der S-IVB. Die leere Stufe bleibt zurück.",
      "coast": "Drei Tage bis zum Mond, 384 000 km, gezeichnet mit etwa der 8 000-fachen Geschwindigkeit. Das Raumschiff ist 11 Meter lang, also ein Punkt.",
      "loi": "75:49:50, hinter dem Mond und ohne Funkkontakt: Das Servicetriebwerk brennt sechs Minuten, um eingefangen zu werden.",
      "lunarorbit": "Mondumlaufbahn, etwa 100 km hoch, zwei Stunden pro Runde.",
      "undock": "100:12: Eagle mit Armstrong und Aldrin trennt sich von Columbia, wo Collins bleibt.",
      "pdi": "102:33:05: Der angetriebene Abstieg beginnt, 15 km hoch und etwa 500 km vor dem Ziel.",
      "landing": "Der Computer würde in einem Krater voller Felsbrocken landen. Armstrong übernimmt die Steuerung und fliegt weiter, mit weniger als einer Minute Treibstoff.",
      "landed": "102:45:40, 20:17:40 UTC. „Houston, Tranquility Base here. The Eagle has landed.“",
      "step": "109:24:15, 02:56 UTC am 21. Juli: Armstrong steigt von der Leiter.",
      "smallstep": "„That's one small step for [a] man, one giant leap for mankind.“ Armstrong, 109:24:48; der Ausschnitt ist die NASA-Aufnahme.",
      "liftoffe": "124:22: Die Aufstiegsstufe hebt von der Abstiegsstufe ab, die auf dem Mond bleibt. 17:54 UTC am 21. Juli.",
      "rendezvous": "Eagle jagt Columbia von 18 km auf 100 km hinauf. Die Manöver sind als Form gezeichnet, nicht die der Mission.",
      "docked": "128:03, 21:35 UTC: angekoppelt. Die Besatzung und 21,5 kg Mondgestein wechseln hinüber.",
      "jettison": "130:09: Eagles Aufstiegsstufe wird abgeworfen und kreist um den Mond.",
      "tei": "135:23:42, auf der Rückseite: Das Servicetriebwerk zündet für 2 min 30 s. Heimwärts.",
      "home": "Zweieinhalb Tage zurück, dieselben 384 000 km.",
      "smsep": "194:49: Das Servicemodul wird abgetrennt, und die Kapsel dreht ihren Hitzeschild nach vorn.",
      "entry": "195:03, Eintrittsschnittstelle, 122 km hoch bei 11 km/s. Der Schild glüht; bis zu etwa 6 g.",
      "drogue": "Etwa 195:12: zwei Bremsfallschirme, dann drei Hauptfallschirme.",
      "mains": "Drei Hauptfallschirme, 25 m breit, bremsen die Kapsel auf etwa 9 m/s.",
      "splash": "195:18:35, 16:50:35 UTC am 24. Juli: Wasserung im Pazifik, 24 km vom Flugzeugträger USS Hornet entfernt (nicht gezeichnet). Acht Tage, drei Stunden, 18 Minuten.",
      "pathAscent": "die Ereigniszeiten des Missionsberichts, Höhen und Entfernungen dazwischen angenähert",
      "pathTrip": "rekonstruiert aus den Ereigniszeiten des Flugjournals als Zweikörperbögen: ein Kegelschnitt hinaus, ein Kreis um den Mond, ein Kegelschnitt heim; keine Bahnverfolgungsdaten",
      "pathLm": "der Abstieg ist rückwärts von der Tranquility Base aus gezeichnet und das Rendezvous ist eine Form; die Ereigniszeiten sind die der Mission",
      "srcReport": "Apollo-11-Missionsbericht, NASA MSC-00171, 1969 (Ereigniszeiten, Start, Landung)",
      "srcJournal": "Apollo-11-Flugjournal, NASA (Ereigniszeiten auf die Sekunde)",
      "srcClip": "Armstrongs erste Worte auf dem Mond: NASA-Aufnahme, gemeinfrei, von Wikimedia Commons",
      "srcLanding": "Die Landemeldung: NASA-Aufnahme, gemeinfrei, von Wikimedia Commons"
    },
    "artemis-ii": {
      "title": "Artemis II: um den Mond",
      "blurb": "Vom Startkomplex 39B am 1. April 2026 zum Pazifik vor San Diego am 10.: vier Menschen um die Rückseite des Mondes, auf der Missionsuhr.",
      "chPad": "Rampe 39B",
      "chLiftoff": "Start",
      "chStaging": "Booster abgeworfen",
      "chOrbit": "Hohe Erdumlaufbahn",
      "chTli": "Aufbruch zum Mond",
      "chMoon": "Die Rückseite",
      "chHome": "Auf dem Heimweg",
      "chEntry": "Wiedereintritt",
      "chSplash": "Wasserung",
      "ready": "Startkomplex 39B, Kennedy Space Center, 1. April 2026. Wiseman, Glover, Koch und Hansen sind an Bord von Orion, oben auf dem Space Launch System.",
      "cored": "T−6,4 s: Die vier RS-25-Triebwerke der Kernstufe starten. Geflogen, wie geplant.",
      "liftoff": "Start, 22:35:12 UTC (18:35 Uhr EDT): Die beiden Booster mit fünf Segmenten zünden bei null. Geflogen.",
      "srb": "Etwa bei T+2 min: Die Booster brennen aus und trennen sich in 48 km Höhe bei 5 000 km/h. Geflogen; sie stürzen in den Atlantik.",
      "las": "Geplant, T+3 min 22 s: Der Fluchtturm wird abgeworfen. Die berichteten Flüge geben die Sekunde nicht an; dies ist die des Flugplans.",
      "meco": "Geplant, T+8 min: Die Kernstufe schaltet ab, auf einem suborbitalen Bogen mit einem Apogäum bei etwa 2 300 km. Die Zeit des Flugplans.",
      "coresep": "Die Kernstufe wird freigegeben und stürzt etwa zwei Stunden nach dem Start in einem zerstörerischen Wiedereintritt über den Pazifik. Geflogen.",
      "prb": "Etwa bei T+50 min, am höchsten Punkt des Bogens: Die Oberstufe brennt, um den tiefsten Punkt aus der Luft zu heben. Geflogen, die Sekunde ist nicht veröffentlicht.",
      "arb": "Eine Stunde später, am tiefsten Punkt: Ein 15-Minuten-Brennen hebt die ferne Seite der Bahn auf 70 000 km, ein Umlauf von fast einem Tag. Geflogen.",
      "fairings": "Geplant: Die drei Platten um das Servicemodul werden abgeworfen; die vier Solarflächen entfalten sich. Die Zeit des Flugplans, hier schon entfaltet gezeichnet.",
      "arrays": "Orions vier Solarflächen sind draußen: Sie liefern zehn Tage lang seinen Strom.",
      "sep": "Geplant: Orion trennt sich von der Oberstufe; Glover fliegt es dann etwa 70 Minuten lang von Hand neben der Stufe. Die Zeit der Trennung ist nicht veröffentlicht.",
      "tli": "Flugtag 2, etwa 25 Stunden nach dem Start: Das Haupttriebwerk des Servicemoduls brennt 5 min 49 s, zum Mond. Geflogen; die gezeigte Minute ist die des Flugplans.",
      "outbound": "Vier Tage hinaus. Ein Korrekturbrennen auf dem Hinweg wurde geflogen, 17,5 s an Flugtag 5; es ist zu klein zum Zeichnen.",
      "record": "17:56 UTC am 6. April: Orion übertrifft den Entfernungsrekord von Apollo 13 aus dem Jahr 1970, 248 655 Meilen von der Erde. Geflogen.",
      "moon": "Flugtag 6: Orion tritt in den Einflussbereich des Mondes ein. Es geht nicht in eine Umlaufbahn: Es fliegt um die Rückseite und fällt heim.",
      "los": "22:46 UTC: hinter dem Mond, 38 Minuten ohne Kontakt. Geflogen.",
      "closest": "Größte Annäherung, 23:00 UTC am 6. April: 6 545 km über der Rückseite des Mondes. Geflogen.",
      "far": "23:02 UTC: größte Entfernung von der Erde, 406 771 km. Geflogen.",
      "aos": "23:24 UTC: wieder Kontakt von hinter dem Mond. Geflogen.",
      "home": "Vier Tage heim. Drei Korrekturbrennen auf dem Rückweg wurden geflogen, von 15, 9 und 8 Sekunden; sie sind zu klein zum Zeichnen.",
      "esmsep": "Geplant: Das Servicemodul wird etwa 20 Minuten vor dem Wiedereintritt abgetrennt. Die Zeit der Trennung ist nicht veröffentlicht; gezeichnet ist die des Flugplans.",
      "entry": "Eintrittsschnittstelle, geplant etwa 13 Minuten vor der Wasserung: 122 km hoch bei 11 km/s, der Hitzeschild glüht. Ein steilerer direkter Eintritt ersetzte den geplanten Eintritt mit Sprung. Geflogen.",
      "drogue": "Bremsfallschirme, dann Hilfsschirme und drei Hauptfallschirme, 35 m breit. Geflogen; die Zeiten sind die des Flugplans.",
      "mains": "Drei Hauptfallschirme bringen die Kapsel hinunter zum Meer.",
      "splash": "Wasserung, 00:07:27 UTC am 11. April (17:07 Uhr PDT, 10. April), 32,3° N 117,8° W, südwestlich von San Diego; die USS John P. Murtha birgt die Besatzung (Schiff nicht gezeichnet). Neun Tage, eine Stunde, 32 Minuten. Geflogen.",
      "pathAscent": "die Ereigniszeiten des Flugplans, Höhen und Entfernungen dazwischen sind unsere; Start und Boostertrennung sind geflogen",
      "pathTrip": "rekonstruiert aus der geflogenen Bahn, der größten Annäherung und der Wasserung, als Zweikörperbögen und eine Hyperbel um den Mond; keine Bahnverfolgungsdaten",
      "srcWiki": "Wikipedia, Artemis II (was geflogen wurde, mit Zeiten und Entfernungen; abgerufen am 2. November 2026)",
      "srcNasa": "NASA, Artemis II (der Flugplan; Modell der Rakete und der Kapsel: NASA 3D Resources)"
    },
    "apollo-13": {
      "title": "Apollo 13: der Flug nach Hause",
      "blurb": "Vom Startkomplex 39A, 11. April 1970, bis in den Pazifik am 17.: eine Mondlandung, die nicht stattfand, ein geplatzter Sauerstofftank und die Mondfähre als Rettungsboot.",
      "chIgnition": "Zündung",
      "chLiftoff": "Start",
      "chStaging": "Stufentrennung",
      "chParking": "Parkbahn",
      "chTli": "Aufbruch zum Mond",
      "chCoast": "Zwei Tage unterwegs",
      "chBang": "Der Knall",
      "chLifeboat": "Aquarius, das Rettungsboot",
      "chReturn": "Wieder auf Rückkehrbahn",
      "chMoon": "Um die Rückseite",
      "chBurn": "Die Zündung nach Hause",
      "chHome": "Drei Tage heimwärts",
      "chSm": "Das Servicemodul",
      "chUndock": "Aquarius wird abgeworfen",
      "chEntry": "Wiedereintritt",
      "chSplash": "Wasserung",
      "ignition": "Etwa T−9 s: Die fünf F-1-Triebwerke zünden, das mittlere zuerst. Startkomplex 39A, 14:13 Uhr Ostküstenzeit.",
      "liftoff": "Start, 19:13:00 UTC, 11. April 1970: James Lovell, Jack Swigert und Fred Haise, unterwegs zum Hochland von Fra Mauro.",
      "roll": "Bei 12,6 s dreht der Verband auf seinen Flugazimut ein, 72,043 Grad östlich von Nord.",
      "staging": "2:44: Die äußeren Triebwerke der ersten Stufe schalten ab, und die Stufe fällt ab; die zweite Stufe zündet bei 2:45.",
      "tower": "3:21: Der Fluchtturm wird abgeworfen.",
      "pogo": "Bei 5:30 schaltet das mittlere Triebwerk der zweiten Stufe von selbst ab, 132 Sekunden zu früh, nachdem die Stufe zu stark zu vibrieren begann. Die anderen vier brennen 34 Sekunden länger, um das auszugleichen.",
      "siicut": "9:53: Die zweite Stufe schaltet ab und fällt ab; die S-IVB zündet.",
      "parking": "12:30: Parkbahn, 190 mal 185 km hoch. Es folgen zweieinhalb Stunden Kontrollen.",
      "tli": "2:35:46: Die S-IVB zündet noch einmal, 5 min 51 s lang, und schickt das Raumschiff mit fast 11 km/s zum Mond.",
      "sep": "3:06:39: Odyssey trennt sich von der S-IVB, dreht um und koppelt bei 3:19:09 an Aquarius an. Die vier Adapterplatten fallen ab.",
      "extract": "4:01: Odyssey zieht Aquarius aus der leeren Stufe, die zurückbleibt.",
      "coast": "Zwei Tage bis zum Mond, gezeichnet mit etwa der 9 000-fachen Geschwindigkeit. Das Raumschiff ist 11 Meter lang, also ein Punkt.",
      "tv": "55:53:20: Das Kontrollzentrum bittet um ein routinemäßiges Durchrühren der Sauerstofftanks. Eine Fernsehübertragung ist vor wenigen Minuten zu Ende gegangen; die Besatzung räumt auf.",
      "bang": "55:54:53, 03:07 UTC am 14. April: ein Knall. Sauerstofftank 2 ist geplatzt und hat die Außenplatte von Fach 4 des Servicemoduls weggerissen. Der Flug der Platte ist gezeichnet, nicht gemessen.",
      "problem": "55:55:20: „Okay, Houston, we've had a problem here.“ Jack Swigert; die NASA-Aufnahme, abgespielt wie protokolliert.",
      "problem2": "55:55:42: „Houston, we've had a problem.“ James Lovell; die NASA-Aufnahme.",
      "barber": "Binnen Minuten entweicht auch der Sauerstoff aus Tank 1. Die Brennstoffzellen erzeugen aus diesem Sauerstoff Strom und Wasser für das Raumschiff, und sie fallen aus.",
      "lifeboat": "Aquarius wird zum Rettungsboot: gebaut, um zwei Männer zwei Tage am Leben zu halten, muss es nun drei Männer vier Tage lang am Leben halten. Odyssey wird heruntergefahren, damit seine Batterien für den Wiedereintritt reichen.",
      "mcc2": "61:29:43: Das Abstiegstriebwerk der Mondfähre zündet 34 s lang, 11,5 m/s, um das Raumschiff auf eine Bahn zu bringen, die zur Erde zurückführt. Die gezeichnete Bahn knickt dafür nicht ab.",
      "impact": "77:56:40: Die leere S-IVB, vorausgeschickt, schlägt bei 2,4° S 27,9° W auf dem Mond auf, und das Seismometer von Apollo 12 zeichnet es auf (nicht gezeichnet).",
      "farside": "77:08, hinter dem Mond und 25 Minuten ohne Funkkontakt. Die Rückseite zieht im Mindestabstand 254 km darunter vorbei.",
      "closest": "Größte Annäherung, 254 km über der Mondrückseite. Rund 400 000 km von der Erde: weiter weg, als je Menschen gewesen waren.",
      "tei": "79:27:39, zwei Stunden nach dem Mond: Das Abstiegstriebwerk zündet 4 min 24 s lang, 262 m/s, um die Landung von 152 auf 143 Stunden vorzuziehen und in den Pazifik zu legen.",
      "home": "Drei Tage heimwärts, kalt, mit knappem Wasser und das Raumschiff auf das Minimum heruntergefahren.",
      "mcc3": "105:18: Das Abstiegstriebwerk zündet 14 s lang mit 10 Prozent, 2,4 m/s, um den Wiedereintritt etwas steiler zu machen.",
      "mcc4": "137:39:52: eine letzte Korrektur von 0,9 m/s, ausgeführt von den kleinen Triebwerken der Mondfähre (nicht gezeichnet).",
      "smsep": "138:01:48, 4 Stunden 39 Minuten vor dem Wiedereintritt: Das Servicemodul wird abgetrennt. Seine Platte fehlt seit 82 Stunden.",
      "photo": "Die Besatzung fotografiert das Modul, während es davontreibt: eine ganze Platte fehlt, und zerrissene Isolierung ragt heraus. Das Fach ist nach AS13-59-8500 gezeichnet; der Schaden an einer Antennenschüssel nicht.",
      "undock": "141:30: Aquarius, das drei Männer rund 83 Stunden am Leben gehalten hat, wird mit dem Druck im Kopplungstunnel abgeworfen. Die Kommandokapsel ist auf sich allein gestellt.",
      "entry": "142:40:46, Eintrittsschnittstelle, 122 km hoch bei 11 km/s. Die erste Spitze liegt bei etwa 5 g.",
      "drogue": "Etwa 142:48: zwei Bremsfallschirme, dann drei Hauptfallschirme.",
      "mains": "Drei Hauptfallschirme bremsen die Kapsel auf etwa 9 m/s.",
      "splash": "142:54:41, 18:07 UTC am 17. April: Wasserung im Südpazifik, in Sichtweite der USS Iwo Jima. Alle drei sind innerhalb von 45 Minuten an Bord.",
      "pathAscent": "die Ereigniszeiten des Missionsberichts, die Höhen und Entfernungen dazwischen angenähert",
      "pathTrip": "die Zustände und Zeiten des Missionsberichts, eine integrierte Bahn mit einer Anpassung der Einschussgeschwindigkeit und ein Lambert-Bogen nach Hause; keine Bahnverfolgungsdaten",
      "pathLm": "an Odyssey angekoppelt bis 141:30; die Drift nach dem Abkoppeln ist illustrativ",
      "pathSm": "illustrativ: die Driftgeschwindigkeit des leeren Servicemoduls ist unsere",
      "srcReport": "Apollo-13-Missionsbericht, NASA MSC-02680, 1971 (Ereigniszeiten, Zustände, Wiedereintritt)",
      "srcJournal": "Apollo-13-Flugjournal, NASA (der Funk, auf die Sekunde)",
      "srcClip": "Die beiden Funksprüche: NASA-Aufnahme, gemeinfrei, von Wikimedia Commons",
      "srcPhoto": "Fach 4 des Servicemoduls: NASA-Foto AS13-59-8500, gemeinfrei, von Wikimedia Commons"
    },
    "sputnik-1": {
      "title": "Sputnik 1: der erste Satellit",
      "blurb": "Baikonur, 4. Oktober 1957: der erste künstliche Satellit, eine polierte Kugel von 585 mm, von der Rampe bis zu seiner ersten Erdumrundung, mit seinem Piepen.",
      "chPad": "Startplatz 1",
      "chAscent": "Start",
      "chBoosters": "Die Seitenbooster",
      "chCore": "Die Kernstufe",
      "chSep": "PS-1 wird abgeworfen",
      "chOrbit": "Eine Runde",
      "ready": "T−10 s auf Startplatz 1 in Baikonur: die Rakete 8K71PS und, unter ihrer Spitze, eine Kugel von 585 mm. 19:28:34 UTC am 4. Oktober 1957, am Startort schon der 5. Die Lampe an der Rampe ist von uns: Die Rampe war dunkel, und die Rakete wird angestrahlt, damit man sie sieht.",
      "liftoff": "Start. Die Kernstufe und die vier Seitenblöcke der R-7 brennen gemeinsam; der Militärrakete wurde dafür der Sprengkopf abgenommen.",
      "regulator": "Nach etwa 16 s fällt ein Treibstoffregler aus: Die Kernstufe verbrennt das Kerosin zu schnell, und ihr Schub liegt fast den ganzen Flug über 4 Prozent zu hoch. Die Mission übersteht das.",
      "boosters": "T+116 s: Die vier Seitenblöcke fallen ab, wie die Telemetrie zeigt. Die Kernstufe fliegt allein weiter.",
      "core": "T+295,4 s: Die Kernstufe schaltet ab, 223 km hoch bei etwa 7,8 km/s, eine Sekunde früher als vorgesehen, als ein Sensor die leere Kerosinpumpe hochdrehen sieht.",
      "sep": "T+315,3 s, 19,9 s nach dem Abschalten: PS-1 wird abgeworfen. Die Spitze fällt ab, die vier Antennen schwenken aus (hier nicht animiert), und der Sender startet.",
      "beep": "Die ersten Piepsignale sind an der Bodenstation IP-1 zwei Minuten lang zu hören, bis der Satellit unter den Horizont sinkt. Der Ton ist die NASA-Aufnahme des Signals.",
      "shadow": "Der Start war kurz nach Mitternacht am Startort, und in seinen ersten 13 Minuten fliegt PS-1 im Erdschatten, deshalb wird er dunkel gezeichnet. Etwa bei T+13 min tritt er ins Sonnenlicht.",
      "orbit": "Umlaufbahn: 215 mal 939 km, 65,1 Grad, 96,2 Minuten pro Runde. Die Kernstufe folgt ihm auf der Bahn (nicht gezeichnet).",
      "lap": "Eine Runde in dieser Wiedergabe. Die Batterien waren am 26. Oktober nach 326 Umläufen leer; die Kugel stürzte am 4. Januar 1958 nach etwa 1 440 ab.",
      "pathAscent": "die veröffentlichten Ereigniszeiten, die Höhen und Entfernungen dazwischen angenähert",
      "pathOrbit": "die veröffentlichte Bahn als Kegelschnitt ab dem Ende des Starts, eine Runde; das Taumeln des Satelliten ist nicht gezeichnet",
      "srcWiki": "Sputnik 1, Wikipedia (Ereigniszeiten, Umlaufbahn, Abmessungen), nach NASA, NSSDC und den russischen Quellen, die sie nennt",
      "srcNssdc": "Sputnik 1, NASA NSSDCA Master Catalog (Start und Umlaufbahn)",
      "srcClip": "Das Piepen: NASA-Aufnahme, gemeinfrei, von Wikimedia Commons"
    },
    // 1.7.2 (public #528): Voskhod 2 and STS-1. Machine-drafted like the rest of this file (docs/TRANSLATING.md). Young's words stay as he said them.
    "voskhod-2": {
      "title": "Woschod 2: der erste Weltraumspaziergang",
      "blurb": "Baikonur, 18. März 1965: Alexei Leonow verlässt das Schiff zwölf Minuten lang durch eine aufblasbare Schleuse, und einen Tag später landet die Besatzung von Hand in der Taiga, 386 km von dem Ort entfernt, an dem sie hätte landen sollen.",
      "chPad": "Startplatz 1",
      "chAscent": "Start",
      "chOrbit": "Umlaufbahn",
      "chEva": "Die Schleuse und der Ausstieg",
      "chBack": "Der Weg zurück hinein",
      "chFail": "Die automatische Landung scheitert",
      "chRetro": "Bremszündung von Hand",
      "chEntry": "Wiedereintritt",
      "chLand": "Die Taiga",
      "ready": "T−10 s auf Startplatz 1 in Baikonur: die Woschod-Rakete und, unter ihrer Spitze, die Woschod 3KD mit Pawel Beljajew und Alexei Leonow. 07:00:00 UTC am 18. März 1965. Die gezeichnete Rakete ist die der Wostok-K; die echte hatte eine andere dritte Stufe.",
      "liftoff": "Start. Wie bei Woschod 1 gibt es in den ersten Minuten keinen Abbruch, bis die Spitze abfällt.",
      "boosters": "T+119 s: Die vier Seitenblöcke fallen ab.",
      "shroud": "Etwa bei T+2,5 Minuten: Die Spitze wird abgeworfen, und das Raumschiff ist zum ersten Mal zu sehen, mit der Volga-Schleuse an seine Kugel geklappt.",
      "core": "T+301 s: Die Kernstufe wird freigegeben, und die dritte Stufe, der Blok I, übernimmt für weitere 240 Sekunden.",
      "orbit": "Umlaufbahn: 167 mal 475 km, 64,8 Grad, 90,9 Minuten pro Runde. Eine Wostok-Kugel, eine Bremsrakete oben darauf als Reserve, und zwei Besatzungssitze, wo die Wostok einen Schleudersitz hatte.",
      "volga": "Beljajew bläst die Volga-Schleuse auf: Etwa 40 Luftschläuche versteifen in rund sieben Minuten einen Stoffschlauch von 2,5 m Länge und 1,2 m Breite. Der Moment, in dem er es tat, ist von uns; sie ist schon ausgefahren gezeichnet, nicht beim Aufblasen.",
      "depress": "08:28:13 UTC: Leonow, im Berkut-Anzug mit dessen weißem Rucksack, lässt den Druck aus der Schleuse ab. Die Elektronik des Schiffs wurde durch seine Luft gekühlt, deshalb brauchte man überhaupt eine Schleuse.",
      "hatch": "08:32:54: Die äußere Luke der Schleuse wird geöffnet.",
      "out": "08:34:51: Leonow verlässt die Schleuse, hoch über dem nördlichen Zentralafrika, und stößt sich bis ans Ende seines 5,35 m langen Versorgungsschlauchs. Der erste Mensch im Weltraum außerhalb eines Raumschiffs.",
      "tether": "Er befestigt eine Kamera am Rand der Schleuse und blickt von der Straße von Gibraltar bis zum Kaspischen Meer hinunter. Seine Pose hier ist von einem Bild des Films abgelesen.",
      "swell": "Sein Anzug hat sich im Vakuum aufgebläht: Er erreicht den Auslöser an seinem Bein für die Brustkamera nicht, und Handschuhe und Stiefel sind steif geworden. Um wieder hineinzugelangen, muss er Luft aus dem Anzug ablassen.",
      "back": "Er geht entgegen der Vorschrift mit dem Kopf zuerst hinein und bleibt quer im Schlauch stecken, während er sich dreht, um die äußere Luke zu schließen. Er lässt den Anzugdruck unter die Sicherheitsgrenze fallen, um sich biegen zu können.",
      "inside": "08:47:00: zurück in der Schleuse; die Luke wird um 08:48:40 geschlossen. 12 Minuten 9 Sekunden draußen, vom nördlichen Zentralafrika bis Ostsibirien.",
      "repress": "08:51:54: Die Schleuse wird wieder unter Druck gesetzt. Wenig später zündet Beljajew die Bolzen, und die Schleuse wird abgeworfen (der Moment ist von uns).",
      "jettison": "Die Volga wird freigegeben und taumelt davon; das Schiff kann sie nicht noch einmal nutzen.",
      "auto": "In Umlauf 16 wird das automatische Landesystem vom Boden aus programmiert, aber sein Befehl „6“ kommt nicht durch, angeblich ein Fehler im Sonnenausrichtungssystem. Die etwa jetzt geplante Zündung (ihre Uhrzeit ist von uns, ungefähr) findet nicht statt.",
      "manual": "07:16 UTC, 19. März: eine Bodenstation mit dem Rufzeichen Vjezna-3 (so schreibt es Sven Grahn) sagt der Besatzung über Kurzwelle, das Automatiksystem abzuschalten und die manuelle Landung zu nutzen. Beljajew hat noch einen Umlauf zur Vorbereitung.",
      "late": "Die beiden Männer können in ihren Anzügen nicht zu ihren Sitzen zurück, sobald Beljajew das Schiff von Hand mit dem optischen Vzor-Visier gedreht hat. Die Bremszündung kommt 46 Sekunden zu spät.",
      "retro": "Bremszündung von Hand mit dem KTDU-60-Triebwerk. Ihre Uhrzeit und ihr Ort sind von uns: Es war etwa 45 Minuten vor der veröffentlichten Landung, und die Quellen sagen es nicht.",
      "wires": "Das Instrumentenmodul trennt sich nicht sauber; die Kugel taumelt wild, bis die Kabel etwa bei 100 km durchbrennen. (Beim Wiedereintritt schon getrennt gezeichnet, etwas zu früh.)",
      "entry": "Wiedereintritt. Die 46 Sekunden tragen das Schiff etwa 386 km über sein Feld hinaus, in den Wald des Oberen-Kama-Hochlands nördlich von Perm.",
      "chutes": "Die Fallschirme. Anders als bei der Wostok katapultiert sich niemand: Die Besatzung landet in der Kugel, mit einer Feststoffrakete, die etwa einen Meter über dem Boden zündet, um den Aufprall abzufangen (nicht gezeichnet).",
      "landing": "09:02:17 UTC: Aufsetzen bei etwa 59,57° N 55,47° O, im tiefen Schnee der Taiga, etwa 180 km nördlich von Perm.",
      "taiga": "Die Piloten der Suchhubschrauber finden den roten Fallschirm erst Stunden später. Die Besatzung verbringt zwei Nächte im Wald bei minus 5 und kälter, bevor sie auf Skiern zu einem Hubschrauber gelangt.",
      "pathAscent": "die veröffentlichten Ereigniszeiten, die Höhen und Entfernungen dazwischen angenähert",
      "pathOrbit": "die veröffentlichte Bahn mit einer Tagesdrift, die Bremszündung zu einer Uhrzeit und an einem Ort, die von uns sind, und Wiedereintritt und Schirm dazwischen gezeichnet",
      "srcWiki": "Woschod 2, Wikipedia (die Zeiten des Weltraumspaziergangs, die Umlaufbahn, die Landung)",
      "srcRocket": "Woschod (Rakete), Wikipedia (die Brenndauern der drei Stufen)",
      "srcGrahn": "Sven Grahn, „The Voskhod 2 mission revisited“ (das Scheitern der automatischen Landung, der Ruf nach der manuellen, mit Zitat aus dem Tagebuch von General Kamanin)",
      "srcNssdc": "Woschod 2, NASA NSSDCA Master Catalog (Start und Umlaufbahn)"
    },
    "sts-1": {
      "title": "STS-1: Columbias erster Flug",
      "blurb": "Kennedy, 12. April 1981: John Young und Robert Crippen bringen das erste Space Shuttle vom Startkomplex 39A in den Orbit und gleiten es 54 Stunden später auf den ausgetrockneten See von Edwards.",
      "chPad": "Startkomplex 39A",
      "chAscent": "Start",
      "chSrb": "Die Booster",
      "chMeco": "Haupttriebwerke aus",
      "chOrbit": "Umlaufbahn",
      "chHome": "Der Weg nach Hause",
      "chEntry": "Wiedereintritt",
      "chLand": "Piste 23",
      "ready": "T−10 s am Startkomplex 39A, Kennedy Space Center: Columbia, ein weißer Außentank und zwei Feststoffbooster. 12:00:04 UTC am 12. April 1981, auf den Tag genau zwanzig Jahre nach Wostok 1. STS-1 und STS-2 flogen den Tank weiß lackiert.",
      "ignition": "T−6,6 s: Die drei Haupttriebwerke starten, und der ganze Verband kippt nach vorn, zu den Füßen der Besatzung, und wieder zurück.",
      "liftoff": "Start: Die Booster zünden, als der Verband wieder senkrecht steht. Crippen verglich es mit einem Dampfkatapult. Die Rampe ist schlicht gezeichnet, und der Flammengraben ist von uns.",
      "roll": "Frei vom Turm rollt der Verband auf seinen Kurs, 067 Grad, und neigt sich kopfüber, der Orbiter unter dem Tank, um die Flügel zu schonen. (Schon auf dem Kurs gezeichnet.)",
      "maxq": "T+56 s: Max Q, bei Mach 1,06 und 29 kPa. Die Haupttriebwerke wurden auf 65 Prozent zurückgefahren, um hindurchzukommen.",
      "srb": "T+2 min 12 s: Die Booster, die besser liefen als erwartet, werden in 53 km Höhe abgeworfen, 2,8 km höher als geplant. Sie fallen an Fallschirmen in den Atlantik.",
      "meco": "T+8 min 34 s: Abschalten der Haupttriebwerke in 118 km Höhe.",
      "tank": "18 Sekunden später wird der Außentank freigegeben. Er zerbricht in der Luft und fällt in den Indischen Ozean.",
      "oms1": "T+10 min 34 s: die erste OMS-Zündung, 86 Sekunden, mit den beiden Triebwerken in den Heckkapseln des Orbiters (nicht gezeichnet: die Flamme ist fast unsichtbar).",
      "oms2": "T+44 min 2 s: die zweite Zündung, 75 Sekunden, am höchsten Punkt des Aufstiegs: 246 mal 248 km, 40,3 Grad, 89,9 Minuten. Die Uhrzeit des Apogäums ist die des Berichts; die Bahn dorthin ist von uns.",
      "doors": "Die Laderaumtüren öffnen sich, damit die Kühler arbeiten; vor dem Ende des zweiten Umlaufs, sonst hätte die Besatzung heimkehren müssen. Die Uhrzeit ist von uns. Im Fernsehen sehen sie fehlende Kacheln an den OMS-Kapseln.",
      "oms3": "T+6 h 20 min 46 s und 7 h 05 min 32 s: zwei Einzelschub-Zündungen heben die Bahn auf 274 km. Die Besatzung verbringt etwa 53 Stunden im Orbit und prüft die Maschine.",
      "wake": "Tag 3: Frühstück, Verstauen, die Schleudersitzanzüge, und die Laderaumtüren für den Wiedereintritt geschlossen. Young und Crippen schnallen sich an. Ihre Bahn hat 35 Runden gemacht.",
      "deorbit": "Im 36. Umlauf, über dem südlichen Indischen Ozean, eine 160-sekündige Zündung beider OMS-Triebwerke. Ihre Uhrzeit und ihr Ort sind von uns, etwa 55 Minuten vor dem Feld. Young stellt Columbia in die Bug-hoch-Wiedereintrittslage.",
      "entry": "Wiedereintrittsschnittstelle in 120 km Höhe, etwa 8 110 km vom Feld entfernt bei 28 240 km/h. Der Anstellwinkel beträgt 40 Grad, bis das Schlimmste der Erwärmung vorbei ist. Diese Rekonstruktion legt die Schnittstelle über den westlichen Pazifik; der Bericht sagt den östlichen.",
      "blackout": "Ein rosa Schein in 100 km Höhe; beide Männer klappen die Visiere herunter. Etwa 21 Minuten ohne Funk, 16 davon wegen der ionisierten Luft. Den größten Teil des Wiedereintritts fliegen die Computer, mit Rollwenden bei Mach 18,5 und 9,8.",
      "bigsur": "Die kalifornische Küste bei Big Sur bei Mach 7 und 41 km. Columbia ist 583 km quer zu ihrer Bahnspur zum Feld geflogen, das gezeichnet ist.",
      "hac": "Young übernimmt die Steuerung. Wenden bei Mach 4,8 und 2,8 erledigt, eine weite Linkskurve auf die Seebett-Piste 23, ein T-38-Begleitflugzeug schließt auf. Die Größe der Kurve ist von uns.",
      "touch": "T+54 h 20 m 53 s, 18:20:57 UTC: Das Hauptfahrwerk setzt bei 339 km/h auf, langsamer und etwa 800 m weiter die Piste hinunter als geplant, in Edwards, Piste 23. Das Ausfahren des Fahrwerks ist einige Sekunden zuvor gezeichnet.",
      "stop": "Young: „This is the world's greatest all-electric flying machine. I'll tell you that. That was super!“ 36 Umläufe, 1 729 348 km, 2 Tage 6 Stunden 20 Minuten 53 Sekunden.",
      "pathAscent": "die veröffentlichten Ereigniszeiten und Höhen, die Entfernungen dazwischen angenähert",
      "pathOrbit": "die veröffentlichten Zündungen und Bahnen durch Bögen verbunden, die Deorbit-Zündung, Wiedereintritt und Anflug dazwischen gezeichnet; die Uhrzeiten und Orte, die wir gewählt haben, stehen in den Bildunterschriften",
      "srcWiki": "STS-1, Wikipedia (Ereigniszeiten und Höhen, die Umlaufbahnen, die Zündungen, der Wiedereintritt und die Landung), nach den Missionsunterlagen der NASA",
      "srcNssdc": "STS-1 Columbia, NASA NSSDCA Master Catalog (Start und Landung)"
    },
    "hubble-deployment": {
      "title": "Hubbles Freisetzung aus der Discovery",
      "blurb": "STS-31, 25. April 1990: Der Arm hebt das Hubble-Weltraumteleskop aus Discoverys Ladebucht, seine Solarflügel rollen sich aus (einer bleibt stehen), seine Antennen klappen auf, und um 19:38 UTC lässt Steven Hawley es los.",
      "chBay": "In der Ladebucht",
      "chLift": "Aus der Bucht",
      "chArrays": "Die Solarflügel",
      "chStop": "Einer bleibt stehen",
      "chAntennas": "Die Antennen",
      "chSwing": "Zum Freisetzungspunkt",
      "chRelease": "Losgelassen",
      "chAway": "Rückzug",
      "ready": "Flugtag 2, 25. April 1990, 613 km hoch. Discoverys Ladebucht ist offen, und das Hubble-Weltraumteleskop, 13,2 m lang, liegt in seiner Halterung. Wo das Shuttle über der Erde ist und jede Uhrzeit hier außer der Freisetzung, ist von uns gewählt: Die Quellen geben die Freisetzung an und wenig mehr.",
      "grapple": "Der Endeffektor des Arms schließt seine Schlinge um die Greifvorrichtung neben einem der Antennenantriebe des Teleskops. Steven Hawley bedient den Arm vom hinteren Flugdeck. Die Gelenke des Arms sind als zweigliedriger Arm gezeichnet, der jeden Ort erreicht; Telemetrie sind sie nicht.",
      "umbilical": "Das Teleskop schaltet auf eigene Stromversorgung um, und die Versorgung durch das Shuttle wird abgeschaltet (NASA). Die Riegel, die es in der Bucht hielten, zwei an den Rändern und einer am Boden, sind in Form und Zeit von uns.",
      "unberth": "Der Arm hebt das Teleskop senkrecht aus seiner Halterung. Die Uhr und die Höhe sind von uns.",
      "arrays": "Die Solarflügel, für den Start auf Trommeln aufgerollt und am Rohr entlang gefaltet, werden seitlich ausgeschwenkt. Wie sie verstaut waren, ist nach Fotos gezeichnet, nicht nach Konstruktionszeichnungen. Diese ersten Flügel, goldgelb, wurden 1993 ersetzt.",
      "unroll": "Der erste Flügel rollt sich entlang seiner Ausleger auf etwa 7 m mal 2,5 m aus. Wie lange das dauerte, ist von uns.",
      "stop": "Der zweite Flügel kommt ein Stück heraus und bleibt stehen. McCandless und Sullivan warten in der teilweise entlüfteten Luftschleuse, falls ein Weltraumspaziergang nötig ist, um ihn zu lösen. Welcher Flügel es war, wird auf zwei Arten erzählt; der gezeichnete ist von uns gewählt.",
      "wait": "Die Bodenkontrolle versucht es immer wieder, und die Bahn führt durch den Erdschatten und wieder hinaus. Die Freisetzung, für den 19. Umlauf geplant, verschiebt sich um einen. Wie lange es dauerte, und wann, ist von uns.",
      "free": "Der letzte Versuch vom Boden gelingt, und der Flügel rollt sich ganz aus; der Weltraumspaziergang ist nicht nötig. Die Zeit ist von uns.",
      "antennas": "Die beiden Ausleger der Hochgewinnantennen schnellen nach unten und außen heraus, und ihre Schüsseln sind frei. Wie sie gefaltet waren, und wann, ist von uns.",
      "swing": "Der Arm schwenkt das Teleskop in die Freisetzungsposition über der Bucht. Die Route ist von uns.",
      "readyRelease": "Hubbles Lagesysteme werden eingeschaltet und getestet, während der Arm es noch hält. Jedes System wird geprüft, bevor der Arm loslässt (NASA).",
      "release": "19:38 UTC, 25. April 1990, 31 Stunden 4 Minuten nach dem Start: Hawley öffnet die Schlinge, und Hubble ist frei. Jonathan's Space Report gibt 19:38 an; America Space nennt 15:37 Uhr EDT.",
      "away": "Das Teleskop hängt dort, wo man es hingestellt hat, und Discovery weicht zurück. America Space berichtet, auf dem Flugdeck habe man nach einer Kamera gerufen. Der Arm zieht sich zurück.",
      "pulses": "Discovery zündet zweimal kurz ihre Triebwerke, um ihre Bahn etwas anzuheben, sodass sie gleichmäßig zurückbleibt. Die Zeiten und die Stärke der Impulse sind von uns.",
      "trail": "Discovery bleibt etwa zwei Tage lang als Vorsichtsmaßnahme in Hubbles Nähe (NASA); geplant war, ihm in etwa 40 Seemeilen Abstand zu folgen, falls die Blendenklappe Probleme machte.",
      "pathOrbit": "ein Kreis von 613 km bei 28,45 Grad wie veröffentlicht, der Ort darauf von uns gewählt, damit er im Sonnenlicht liegt",
      "pathHst": "das Teleskop ab der Freisetzung, auf der Bahn, in die es entlassen wurde",
      "srcNasa": "STS-31, NASA-Seite im Space-Shuttle-Archiv (Startzeit, Bahn)",
      "srcKit": "STS-31-Pressemappe, NASA (der Einsatzplan, die Aufgaben der Besatzung, der 19. Umlauf, das Folgen)",
      "srcJsr": "Jonathan's Space Report Nr. 36 (Freisetzung um 19:38 UTC, die Verzögerung um einen Umlauf, der Flügel, der sich nicht öffnete)",
      "srcAmerica": "America Space, „Somebody Get a Camera“ (die Flügel, die Antennen, die Triebwerksimpulse, 15:37 Uhr EDT)"
    },
    "falcon9-og2-2": {
      "title": "Die erste Landung einer Falcon 9",
      "blurb": "Cape Canaveral, 21. Dezember 2015: Falcon 9 Flug 20 bringt 11 ORBCOMM-Satelliten auf den Weg, und ihre erste Stufe kehrt zur Landing Zone 1 zurück, die erste Landung der ersten Stufe einer Orbitalrakete.",
      "chPad": "Startkomplex 40",
      "chAscent": "Start",
      "chSep": "Abschaltung und Trennung",
      "chReturn": "Boostback",
      "chEntry": "Der Weg nach unten",
      "chLanding": "Landing Zone 1",
      "ready": "T−10 s, Space Launch Complex 40, Cape Canaveral, 20:29 Uhr am 21. Dezember 2015: Falcon 9 Full Thrust, 70 m hoch, auf ihrem ersten Flug, mit 11 ORBCOMM-Satelliten. Es ist Nacht; die Rakete ist im Licht einer Lampe von uns gezeichnet. SpaceX nennt die Landung „ein zweitrangiges Testziel“.",
      "ignition": "T−3 s: Die neun Merlin-Triebwerke der ersten Stufe zünden.",
      "liftoff": "Start um 01:29:00 UTC am 22. Dezember. Die erste Stufe macht 41 m der 70 aus.",
      "mach1": "T+1:05: Mach 1, wie es die Rekonstruktion der Übertragung angibt.",
      "maxq": "T+1:13: max Q, der Moment, in dem die Luft am stärksten drückt; die Triebwerke wurden dafür gedrosselt.",
      "meco": "T+2:23: Abschaltung der Haupttriebwerke in 75 km Höhe bei 1,67 km/s (die Rekonstruktion der Übertragung; SpaceX hatte T+2:20 geplant).",
      "sep": "T+2:25: Die Stufen trennen sich. Die erste Stufe dreht sich mit ihren Kaltgasdüsen mit dem Heck voran, das ist über etwa eine halbe Minute gezeichnet; wie lange es dauerte, ist von uns.",
      "s2": "T+2:34: Das Vakuumtriebwerk der zweiten Stufe zündet, und sie zieht davon. Ihre Bahn ist nur ein kurzes Stück gezeichnet und ist von uns.",
      "fairing": "T+2:48: Die beiden Hälften der Nutzlastverkleidung, 5,2 m breit, werden abgeworfen.",
      "boostback": "T+3:47: Drei Triebwerke der ersten Stufe zünden für den Boostback-Schub, der ihre Bahn zum Cape zurückdreht. Wie lange sie brennen, ist von uns: in dieser Zeichnung etwa 35 Sekunden.",
      "fins": "Die vier Gitterflossen schwenken aus, um die Stufe durch die Luft zu lenken. Wann das war, ist von uns.",
      "coast": "Die Stufe fliegt über den höchsten Punkt, in dieser Zeichnung etwa 190 km hoch (von uns), und beginnt den Abstieg.",
      "entry": "T+8:01: Drei Triebwerke zünden wieder für den Wiedereintrittsschub, der die Stufe vor der dichten Luft abbremst.",
      "entryEnd": "T+8:21: Der Wiedereintrittsschub ist zu Ende. Beim Fall durch die Luft steuert die Stufe mit ihren Flossen.",
      "landingBurn": "T+9:11: Ein Triebwerk zündet für den Landeschub, der die Stufe auf der Plattform zum Stehen bringen muss. Er dauert 33 Sekunden.",
      "legs": "Die vier Landebeine, für den Flug an der Seite hochgeklappt, schwenken einige Sekunden vor dem Aufsetzen nach unten. Wann, ist von uns.",
      "touch": "T+9:44, 01:38:44 UTC: Die erste Stufe steht auf der Landing Zone 1, einer runden Plattform von 86 m Durchmesser mit einem Kreuz darauf, etwa 9 km südlich der Rampe, die sie verlassen hat. Noch nie war die erste Stufe einer Orbitalrakete gelandet.",
      "sats": "Währenddessen setzt die zweite Stufe die 11 Satelliten aus, von T+14:26 bis T+19:05 (nicht gezeichnet), und zündet dann ihr Triebwerk noch einmal, um zu zeigen, dass sie es kann, für einen späteren Flug.",
      "pathAscent": "die veröffentlichten Ereigniszeiten und die veröffentlichte Höhe und Geschwindigkeit bei der Abschaltung der Haupttriebwerke, der Aufstieg dazwischen ist von uns; die Rakete flog im Dunkeln und ist von einer Lampe beleuchtet gezeichnet",
      "pathBooster": "die veröffentlichten Brennzeiten und der Landeort, der Bogen, seine Geschwindigkeiten und die Länge des Boostbacks von uns als Massepunkt geflogen; von einer Lampe beleuchtet gezeichnet",
      "pathStage2": "die zweite Stufe ab der Trennung, von uns auf dem Weg weitergeschoben, den sie nahm; sie endet, wo das Bild endet",
      "srcKit": "SpaceX, Pressemappe zur ORBCOMM-2-Mission, 21. Dezember 2015 (der Plan: die Zeiten, die Zündungen, die Landung als zweitrangiges Testziel)",
      "srcRecon": "Spaceflight101, „Reconstruction: Milestone Falcon 9 Flight with eleven OG2 Satellites“ (die Ereigniszeiten aus der Übertragung, MECO bei 75 km und 1,67 km/s)",
      "srcWiki": "Falcon 9 Flug 20, Wikipedia (die Startzeit, die Nutzlast, die Wiederzündung der zweiten Stufe)",
      "srcLz": "Landing Zones 1 und 2, Wikipedia (der Ort, und die Plattformen von 282 ft, mit einem X markiert)"
    }
  }
});

// 1.6.3 (internal #995): the sections and strings this file did not have yet (r13Deep, compare, passportKinds, photoCompare, entrances,
// the 1.5 strings and the gaps in card, drawing, cls, templates and the rest), de. Machine-drafted like the rest of this file (docs/TRANSLATING.md):
// drafted by a program from the English, NOT read by a native speaker. A key this file already has is left as it is.
{
  const topUp = (dst, src) => {
    for (const k of Object.keys(src)) {
      if (src[k] && typeof src[k] === 'object' && !Array.isArray(src[k]) && dst[k] && typeof dst[k] === 'object') topUp(dst[k], src[k]);
      else if (!(k in dst)) dst[k] = src[k];
    }
  };
  topUp(COPY, {
    "card": {
      "rows": {
        "iauName": "Von der IAU anerkannter Name",
        "onBody": "Auf",
        "whenSite": "Wann"
      }
    },
    "drawing": {
      "markOnly": "eine Markierung an seinem Ort; dort gibt es nichts zu zeichnen",
      "noPlace": "nicht gezeichnet: Für ihn lässt sich kein Ort markieren",
      "shower": "ein Name an dem Punkt, aus dem seine Meteore zu kommen scheinen, in der Himmelsansicht nahe dem Maximum; eine Richtung, kein Ort im Raum"
    },
    "klass": {
      "shower": "Meteorstrom"
    },
    "cls": {
      "shower": "eine Richtung am Himmel: der Median der von der IAU veröffentlichten Lösungen für diesen Meteorstrom",
      "noPlace": "für ihn wird kein Ort gezeichnet: Der Körper, auf dem er liegt, ist in dieser App keine Welt",
      "approxPlace": "nach veröffentlichten Koordinaten platziert, auf etwa {n} Grad genau"
    },
    "unplaced": {
      "noDistanceRow": "Nicht gemessen: Der Katalog hat keine Parallaxe dafür",
      "iauApproved": "{name}, anerkannt am {date}"
    },
    "starSystem": {
      "auYearComputed": "{n} AE; das Jahr dort, etwa {y} Jahre, ist daraus und aus der Masse des Sterns berechnet"
    },
    "searchRows": {
      "kinds": {
        "galaxy": "Galaxie",
        "cluster": "Galaxienhaufen",
        "browndwarf": "Brauner Zwerg",
        "whitedwarf": "Weißer Zwerg"
      }
    },
    "templates": {
      "exotic": {
        "kinds": {
          "galaxy": "Galaxie",
          "cluster": "Galaxienhaufen",
          "browndwarf": "Brauner Zwerg",
          "whitedwarf": "Weißer Zwerg"
        },
        "leadGalaxy": "{name} ist eine Galaxie, {dist} Lichtjahre entfernt, dort, wo sie jetzt ist",
        "leadCluster": "{name} ist ein Galaxienhaufen, {dist} Lichtjahre entfernt, dort, wo er jetzt ist",
        "leadBrowndwarf": "{name} ist ein Brauner Zwerg, {dist} Lichtjahre entfernt",
        "leadWhitedwarf": "{name} ist ein Weißer Zwerg, {dist} Lichtjahre entfernt"
      },
      "site": {
        "mpc": "sein Code beim Minor Planet Center ist {code}",
        "closed": "{year} geschlossen",
        "kinds": {
          "launch-site": "Startplatz",
          "landing-site": "Landeplatz"
        }
      },
      "shower": {
        "lead": "{name} ist ein Meteorstrom",
        "peak": "mit dem Maximum etwa am {date}",
        "speed": "mit Meteoren, die mit {n} km pro Sekunde in die Luft eintreten",
        "parent": "aus dem Staub von {parent}"
      }
    },
    "a45": {
      "farNote": "wie weit er jetzt entfernt ist ({how}), aus seiner Rotverschiebung von {z} in der Kosmologie von Planck 2018",
      "comoving": "mitbewegte Entfernung",
      "pulsarDistance": [
        "aus der Parallaxe des Pulsars selbst",
        "die Entfernung des Kugelsternhaufens, Supernova-Überrests oder anderen Objekts, zu dem er gehört",
        "die Schätzung eines Modells aus dem Radiosignal (das Modell YMW16 für die freien Elektronen der Galaxis), keine Messung: Sie kann weit danebenliegen"
      ],
      "shape": {
        "galaxy": "eine Markierung in der Entfernung, die ihre Rotverschiebung ergibt; eine so ferne Galaxie ist höchstens ein paar Pixel groß, ihre Form wird also nicht gezeichnet",
        "browndwarf": "ein Ring in seiner gemessenen Entfernung; ein Brauner Zwerg ist in diesem Maßstab ein Punkt und gibt fast kein sichtbares Licht ab",
        "whitedwarf": "ein Ring in seiner gemessenen Entfernung; der Weiße Zwerg selbst ist in diesem Maßstab ein Punkt",
        "cluster": "eine Markierung im Röntgenzentrum des Haufens; die Mitgliedsgalaxien werden nur für Virgo, Coma, Fornax und Perseus gezeichnet (die Stufe der Lokalen Gruppe)"
      },
      "quasarZ7": "Ein Quasar, gesehen, wie er etwa {age} Millionen Jahre nach dem Urknall war: einer von {n} bekannten jenseits der Rotverschiebung 7.",
      "unplaced": {
        "unnamed": "HYG-Stern {id}",
        "lead": "{name} ist ein Stern in der Richtung, in die du schaust; niemand hat gemessen, wie weit er entfernt ist",
        "leadColour": "{name} ist {a} {colour} Stern in der Richtung, in die du schaust; niemand hat gemessen, wie weit er entfernt ist",
        "note": "Auf den Himmel gezeichnet und nirgends im Raum, denn ein Ort braucht eine Entfernung.",
        "cite": "HYG Stellar Database v4.4 (CC BY-SA 4.0): nur Richtung und Helligkeit"
      }
    },
    "r13Deep": {
      "card": {
        "dso-tarantula-nebula": "Sein Licht nahe unserer Blickrichtung ist das Foto von Webb; sein Gas ist ein Modell einer Höhle um den Haufen R136 in einer Hülle aus leuchtendem Gas, die von Molekülwolken eingefasst wird, nach Pellegrini, Baldwin und Ferland (2011). Noch nicht von einem Astronomen geprüft.",
        "dso-m43": "Sein Licht stammt aus dem Foto der ESO, seine Form ist rekonstruiert als kleinere Mulde in derselben dunklen Wolke wie der Orionnebel, beleuchtet vom Stern NU Orionis. Noch nicht von einem Astronomen geprüft.",
        "dso-m51": "Gebaut aus ihrer veröffentlichten Neigung und Struktur: eine Spirale mit zwei Armen, fast von oben gesehen, ihre Begleiterin NGC 5195 hinter dem Ende ihres Nordarms und der Arm, der sie erreicht; die Tiefen sind ein Modell. Noch nicht von einem Astronomen geprüft.",
        "dso-m81": "Gebaut aus ihrer veröffentlichten Neigung und Struktur: ein großer, alter Bulge und zwei eng gewundene Arme mit Staub an der Innenseite. Noch nicht von einem Astronomen geprüft.",
        "dso-m101": "Gebaut aus ihrer veröffentlichten Neigung und Struktur: eine große Scheibe, fast von oben gesehen, viele Arme und ihre riesigen Sternentstehungsgebiete dort, wo der Himmel sie zeigt. Noch nicht von einem Astronomen geprüft.",
        "dso-m104": "Gebaut aus ihrer veröffentlichten Neigung und Struktur: ein riesiger runder Bulge und eine dünne Scheibe, fast von der Kante gesehen, mit ihrem Staubring davor. Noch nicht von einem Astronomen geprüft.",
        "dso-antennae-galaxies": "Zwei zusammenstoßende Galaxien dort, wo der Himmel sie zeigt, und ihre beiden Gezeitenschweife; wie weit jeder Teil davor oder dahinter liegt, ist ein Modell nach den Simulationen des Zusammenstoßes. Noch nicht von einem Astronomen geprüft.",
        "dso-m83": "Gebaut aus ihrer veröffentlichten Neigung und Struktur: eine Balkenspirale, fast von oben gesehen, ihre Arme reich an jungen Sternen und leuchtendem Wasserstoff. Noch nicht von einem Astronomen geprüft.",
        "dso-ngc-1300": "Gebaut aus ihrer veröffentlichten Struktur: ein langer Balken mit Staubbändern an seinen vorderen Kanten und zwei Armen, die von seinen Enden ausgehen, ihre Form dem Foto von Hubble angepasst. Noch nicht von einem Astronomen geprüft.",
        "dso-centaurus-a": "Gebaut aus veröffentlichten Zahlen: eine riesige elliptische Galaxie, von einer verbogenen Scheibe aus Staub und jungen Sternen durchzogen, nach einem Modell, das an die Bilder von Spitzer angepasst ist; ihre beiden Jets sind in Falschfarben gezeichnet, denn sie leuchten im Röntgen- und Radiolicht, nicht im sichtbaren Licht. Noch nicht von einem Astronomen geprüft."
      }
    },
    "compare": {
      "row": "Vergleichen",
      "hint": "maßstabsgetreu",
      "missing": "—",
      "none": "Keine",
      "yes": "Ja",
      "no": "Nein",
      "range": "{a} bis {b}",
      "numUnit": "{num} {unit}",
      "modeLabel": "Ansicht",
      "modes": {
        "pair": "Nebeneinander",
        "lab": "Alle Welten"
      },
      "withLabel": "Vergleichen mit",
      "scaleLabel": "Maßstab",
      "scales": {
        "true": "Maßstabsgetreu",
        "same": "Gleiche Breite"
      },
      "propLabel": "Alle Welten sortieren nach",
      "props": {
        "across": "Breite",
        "mass": "Masse",
        "gravity": "Schwerkraft",
        "temp": "Temperatur",
        "spin": "Dauer einer Drehung",
        "year": "Länge eines Jahres",
        "dist": "Abstand zur Sonne",
        "moons": "Zahl der Monde"
      },
      "names": {
        "sun": "Die Sonne",
        "mercury": "Merkur",
        "venus": "Venus",
        "earth": "Erde",
        "moon": "Der Mond",
        "mars": "Mars",
        "jupiter": "Jupiter",
        "saturn": "Saturn",
        "uranus": "Uranus",
        "neptune": "Neptun",
        "pluto": "Pluto"
      },
      "the": {
        "sun": "die Sonne",
        "moon": "der Mond"
      },
      "wider": "{big} ist {n}-mal so breit wie {small}.",
      "same": "{a} und {b} sind etwa gleich breit.",
      "figure": "{a} und {b}, gezeichnet {how}.",
      "figureTrue": "in einem Maßstab",
      "figureSame": "in gleicher Breite, nicht maßstabsgetreu",
      "tableLabel": "{a} und {b} im Vergleich",
      "rows": {
        "across": "Durchmesser",
        "mass": "Masse",
        "gravity": "Schwerkraft",
        "temp": "Temperatur",
        "spin": "Eine Drehung dauert",
        "year": "Ein Jahr dort",
        "dist": "Von der Sonne",
        "air": "Atmosphäre",
        "pressure": "Luftdruck",
        "moons": "Monde",
        "rings": "Ringe"
      },
      "units": {
        "km": "km",
        "earthOne": "Erde",
        "earths": "Erden",
        "g": "m/s²",
        "c": "°C",
        "hours": "Stunden",
        "days": "Tage",
        "years": "Jahre",
        "au": "AE",
        "bar": "bar",
        "microbar": "µbar"
      },
      "notes": {
        "average": "Mittelwert",
        "flattened": "im Mittel; die Welt ist abgeplattet",
        "range": "ihr Bereich",
        "bar1": "auf der Ebene von 1 bar",
        "edge": "am sichtbaren Rand",
        "photosphere": "die sichtbare Oberfläche",
        "retro": "dreht sich rückwärts",
        "sunSpin": "bei 16° Breite; am Äquator dauert sie etwa 25 Tage, an den Polen etwa 34",
        "withEarth": "mit der Erde",
        "exosphere": "eine dünne Exosphäre",
        "photosphereAir": "in der Photosphäre, nach Zahl der Atome",
        "airVolume": "nach Volumen"
      },
      "air": {
        "part": "{share} % {gas}",
        "join": ", ",
        "almostNone": "Fast keine",
        "noSurface": "Keine Oberfläche"
      },
      "gas": {
        "hydrogen": "Wasserstoff",
        "helium": "Helium",
        "methane": "Methan",
        "nitrogen": "Stickstoff",
        "oxygen": "Sauerstoff",
        "argon": "Argon",
        "carbon dioxide": "Kohlendioxid"
      },
      "source": "Planetary Fact Sheets der NASA, abgerufen am {date}.",
      "giantNote": "Ein Riese hat keine Oberfläche: Seine Schwerkraft und seine Temperatur gelten auf der Ebene von 1 bar.",
      "moonsNote": "Die Zahl der Monde stammt aus der JPL-Liste der bekannten Monde, abgerufen am {date}; sie wächst, wenn neue bestätigt werden.",
      "spinNote": "Die Sonne dreht sich nicht als ein Körper: Der Wert des Datenblatts gilt bei 16° Breite, und der Äquator dreht sich schneller als die Pole.",
      "drawnTrue": "In einem Maßstab aus dem mittleren Radius jeder Welt gezeichnet, keine Fotos.",
      "drawnSame": "Gleiche Breite, also nicht maßstabsgetreu. Ringe behalten ihren Anteil daran.",
      "tiny": "{name} ist hier kleiner als ein Pixel und wird als Punkt gezeichnet.",
      "ringsDrawn": "Die Ringe sind für das Bild gekippt; ihre Radien sind die der NASA.",
      "labLog": "Die Balken sind logarithmisch, damit kleine Werte sichtbar bleiben.",
      "labLinear": "Die Balken sind proportional zur Anzahl.",
      "labTitle": "Vergleich: {name}",
      "thisCard": "Die Welt auf diesem Steckbrief"
    },
    "passportKinds": {
      "kindsTitle": "Geöffnet, nach Art",
      "noKinds": "Noch nichts, was sich nach Art zählen lässt.",
      "kinds": {
        "worlds": "Planeten, Monde und die Sonne",
        "stations": "Raumstationen",
        "satellites": "Satelliten und ihre Raketen",
        "spacecraft": "Sonden und Weltraumteleskope",
        "small": "Kometen und Asteroiden",
        "stars": "Sterne",
        "exoplanets": "Planeten anderer Sterne",
        "deep": "Nebel, Galaxien und der tiefe Himmel",
        "earth": "Orte und Wetter auf der Erde"
      },
      "notedTitle": "Vermerkt",
      "noNoted": "Noch nichts vermerkt. Öffne einen Ort auf der Karte.",
      "notedFine": "Der Tag, an dem in diesem Browser zum ersten Mal zu sehen war, dass ein Vermerk gilt. Er bleibt hier, kommt in keine Rangliste und wird nie gesendet.",
      "noted": {
        "first": {
          "name": "Ein erster Ort",
          "said": "Du hast einen Ort auf der Karte geöffnet."
        },
        "planets": {
          "name": "Alle acht Planeten",
          "said": "Du hast jeden Planeten geöffnet, von Merkur bis Neptun."
        },
        "station": {
          "name": "Eine Raumstation",
          "said": "Du hast eine Station im Orbit geöffnet."
        },
        "craft": {
          "name": "Ein Raumfahrzeug da draußen",
          "said": "Du hast eine Sonde oder ein Weltraumteleskop geöffnet."
        },
        "small": {
          "name": "Ein Komet oder ein Asteroid",
          "said": "Du hast einen kleinen Körper des Sonnensystems geöffnet."
        },
        "star": {
          "name": "Ein Stern",
          "said": "Du hast einen Stern jenseits der Sonne geöffnet."
        },
        "exoplanet": {
          "name": "Der Planet eines anderen Sterns",
          "said": "Du hast einen Planeten geöffnet, der einen anderen Stern umkreist."
        },
        "deep": {
          "name": "Der tiefe Himmel",
          "said": "Du hast einen Nebel, eine Galaxie oder einen Haufen geöffnet."
        },
        "trip": {
          "name": "Eine Reise bis zum Ende",
          "said": "Du hast eine geführte Reise beendet."
        },
        "eyes": {
          "name": "Mit eigenen Augen gesehen",
          "said": "Du hast etwas als gesehen abgehakt."
        },
        "every": {
          "name": "Eins von jeder Art",
          "said": "Du hast von jeder Art oben mindestens eins geöffnet."
        }
      }
    },
    "photoCompare": {
      "title": "Mit dem Foto vergleichen",
      "reconstruction": "Rekonstruktion",
      "photograph": "Foto",
      "valueText": "{n} % Foto",
      "flying": "Flug zu dem Ort, von dem aus das Foto aufgenommen wurde.",
      "note": "Die Karte zeichnet ein 3D-Modell. Das Foto wird nur hier gezeigt: flach und der Sonne zugewandt, dreh dich also weg, und es blendet aus."
    },
    "entrances": {
      "label": "Drei Wege hinein",
      "tonight": "Heute Nacht",
      "tonightTitle": "Was heute Nacht über dir steht, von deinem Ort aus",
      "explore": "Erkunden",
      "exploreTitle": "Die ganze Karte ansehen",
      "trip": "Geführte Reise",
      "tripTitle": "Startet die erste geführte Reise der Liste"
    }
  });
}
// 1.6.3: end

// b200-f2-worlds: begin (forge #144, #145, #148) -- the Size and Distance sliders, the cutaways and the heliosphere (copy/en.later.js orrery, cutaway, helio). Machine-drafted like the rest of this file, not read by a native speaker.
Object.assign(COPY, {
  // forge #572 (Name the stars in your photo): begin
  "skyPhoto": {
    "pick": "Foto auswählen",
    "drop": "oder hier ablegen",
    "private": "Dein Foto wird auf diesem Gerät gelesen und nie hochgeladen. Nichts davon wird gespeichert oder gesendet.",
    "loading": "Foto wird gelesen …",
    "notImage": "Diese Datei ist kein Bild, das dieser Browser öffnen kann.",
    "tooBig": "Das Foto wird mit {w} × {h} Pixeln gezeigt: groß genug, um seine Sterne zu benennen, klein genug für dieses Gerät.",
    "another": "Anderes Foto",
    "modeLabel": "Wie es ausgerichtet wird",
    "modeStars": "Zwei Sterne",
    "modeRough": "Zeit und Richtung",
    "howStars": "Tippe auf einen Stern im Foto, den du kennst, und sag, welcher es ist. Zwei Sterne richten den Himmel aus; ein dritter prüft es.",
    "howRough": "Gib an, wann, wo und wohin die Kamera zeigte, für einen ersten, groben Himmel. Dann heftest du ihn mit zwei Sternen fest.",
    "tapStar": "Tippe auf Stern {n} im Foto",
    "whichStar": "Welcher Stern ist das?",
    "allStars": "Alle hellen Sterne",
    "starMark": "Stern {n}: {name}",
    "undo": "Letzten Stern zurücknehmen",
    "aligned": "An {count} Sternen ausgerichtet: Das Foto ist {w}° breit.",
    "alignedTwo": "An zwei Sternen ausgerichtet. Nimm einen dritten dazu, um die Passung zu prüfen.",
    "fit": "Die Sterne liegen im Mittel {px} Pixel neben ihrem Platz.",
    "fitPoor": "Die Sterne verfehlen ihren Platz im Mittel um {px} Pixel: Ein Weitwinkel- oder Fischaugenobjektiv biegt den Himmel, oder ein Stern wurde falsch benannt.",
    "mirrored": "Dieses Foto ist gespiegelt, wie es eine Frontkamera aufnimmt. Es wird so gelesen.",
    "snap": "An den Sternen im Foto einrasten",
    "snapped": "An {count} Sternen im Foto eingerastet.",
    "snapNone": "Kein Stern hob sich deutlich genug ab, um daran einzurasten. Die benannten Sterne gelten weiter.",
    "when": "Wann es aufgenommen wurde",
    "whenNote": "In der Zeitzone dieses Geräts.",
    "whenFromPhoto": "Aus dem Foto gelesen, auf diesem Gerät.",
    "whenNone": "Ohne Zeit keine Planeten und kein Mond: Sie wandern vor den Sternen.",
    "where": "Wo es aufgenommen wurde",
    "whereNone": "Irgendwo auf der Erde",
    "whereNote": "Eine Stadt in der Nähe reicht. Ohne sie kann der Mond bis zu einem Grad danebenliegen.",
    "facing": "Die Kamera zeigte nach",
    "height": "Höhe über dem Horizont",
    "heightValue": "{n}°",
    "field": "Breite des Fotos",
    "fieldValue": "{n}°",
    "fieldNote": "Die Hauptkamera eines Handys erfasst etwa 65°, ihr Zoom 25 bis 35°.",
    "drawRough": "Himmel zeichnen",
    "roughDone": "Ein grober Himmel aus Zeit und Richtung. Tippe auf zwei Sterne, um ihn festzuheften.",
    "roughNeeds": "Wähle zuerst eine Zeit und einen Ort.",
    "compass": {
      "n": "N",
      "ne": "NO",
      "e": "O",
      "se": "SO",
      "s": "S",
      "sw": "SW",
      "w": "W",
      "nw": "NW"
    },
    "show": "Zeigen",
    "showLines": "Sternbildlinien",
    "showNames": "Sternbildnamen",
    "showStars": "Sternnamen",
    "showBodies": "Planeten und Mond",
    "save": "Bild speichern",
    "saved": "Gespeichert als {file}.",
    "saveFailed": "Das Bild konnte auf diesem Gerät nicht erstellt werden.",
    "credit": "Sterne und Sternbilder benannt von Space Radar, spaceradar.ai/sky-photo",
    "creditData": "Sterne: HYG und d3-celestial. Planeten: Astronomy Engine.",
    "canvasLabel": "Dein Foto mit benannten Sternen",
    "planetsFailed": "Die Planeten konnten hier nicht berechnet werden.",
    "bodies": {
      "moon": "Mond",
      "mercury": "Merkur",
      "venus": "Venus",
      "mars": "Mars",
      "jupiter": "Jupiter",
      "saturn": "Saturn",
      "uranus": "Uranus",
      "neptune": "Neptun"
    }
  },
  // forge #572: end
  "orrery": {
    "title": "Größe und Abstand",
    "size": "Zusatzgröße",
    "sizeTrue": "keine",
    "sizeValue": "×{n}",
    "sizeTitle": "Um wie viel größer die Welten zusätzlich gezeichnet werden, über die ohnehin übergroßen Punkte hinaus, von keiner bis ×{max}",
    "dist": "Abstand",
    "distTrue": "echt",
    "distLog": "logarithmisch",
    "distSome": "{p} % des Wegs zu logarithmisch",
    "distTitle": "Wie stark die Abstände zur Sonne zusammengestaucht werden, von echt bis logarithmisch. Die Richtungen bleiben gemessen.",
    "presets": "Fertige Ansichten",
    "presetTrue": "Echter Maßstab",
    "presetTrueTitle": "Jede Welt in ihrer echten Größe und in ihrem echten Abstand",
    "presetClass": "Klassenzimmer",
    "presetClassTitle": "Welten ×{n} und logarithmische Abstände, wie bei einem Planetenmodell",
    "held": "Eine Reise zeichnet alles echt. Die Regler kommen zurück, wenn sie zu Ende ist.",
    "note": "Wo jede Welt am Himmel steht, ist immer gemessen. Die Plakette sagt, wie viel größer sie gezeichnet ist.",
    "noteSize": "{name}: ×{n} größer gezeichnet als in Wirklichkeit (Regler „Größe“).",
    "noteDist": "Gezeichnet {drawn} AE von der Sonne entfernt, in Wirklichkeit sind es {au} AE, in der echten Richtung (Regler „Abstand“).",
    "noteMoon": "Abstand zu {parent}: {n}-mal so weit gezeichnet wie in Wirklichkeit, in der echten Richtung, damit der Mond außerhalb des vergrößerten Planeten bleibt.",
    "noteSun": "Die Sonne ist ×{n} größer gezeichnet, als sie ist (Regler „Größe“), und hält Abstand zu Merkur.",
    "badgeSun": "Sonne ×{n}",
    "badgeLog": "log. Abstände",
    "badgeSome": "Abstände {p} % zu log.",
    "badgeJoin": " · ",
    "badgeTitle": "Die Regler „Größe“ und „Abstand“ im Bereich Planeten zeichnen diese Ansicht."
  },
  "cutaway": {
    "button": "Hineinschauen",
    "buttonTitle": "Ins Innere schauen: {name}, Schicht für Schicht, in den Tiefen, die die Messungen ergeben",
    "title": "Im Inneren: {name}",
    "close": "Schnitt schließen",
    "model": "Schichten nach {model}.",
    "source": "Quelle",
    "layers": "Schichten, von der Oberfläche nach unten",
    "depthRange": "{top}–{bottom} km",
    "toCentre": "{top} km bis zum Mittelpunkt",
    "cls": {
      "measured": "gemessen",
      "modelled": "modelliert",
      "inferred": "erschlossen"
    },
    "clsTitle": "{cls}: {source}",
    "probe": "Tiefe",
    "probeTitle": "Schiebe von der Oberfläche hinunter bis zum Mittelpunkt",
    "depth": "{km} km tief",
    "atCentre": "der Mittelpunkt",
    "layer": "Schicht",
    "pressure": "Druck",
    "temperature": "Temperatur",
    "density": "Dichte",
    "valueCls": "{value} ({cls})",
    "note": "Die Tiefen stammen aus den Quellen, die Farben sind ausgesucht. Zwischen Ober- und Unterkante einer Schicht zeigt die Sonde Zwischenwerte.",
    "unknown": "Von dieser Welt gibt es noch keinen Schnitt.",
    "units": {
      "gpa": "{n} GPa",
      "mpa": "{n} MPa",
      "kpa": "{n} kPa",
      "millionGpa": "{n} Millionen GPa",
      "k": "{n} K",
      "millionK": "{n} Millionen K",
      "rho": "{n} g/cm³"
    },
    "kinds": {
      "crust": "Kruste",
      "mantle": "Mantel",
      "upper-mantle": "Oberer Mantel",
      "lower-mantle": "Unterer Mantel",
      "outer-core": "Flüssiger äußerer Kern",
      "inner-core": "Fester innerer Kern",
      "liquid-core": "Flüssiger Kern",
      "iron-core": "Eisenkern",
      "molten-silicate": "Schicht aus geschmolzenem Gestein",
      "partial-melt": "Teilweise geschmolzene Schicht",
      "ice-shell": "Eispanzer",
      "ocean": "Ozean",
      "hp-ice": "Hochdruckeis",
      "rock-mantle": "Gesteinsmantel",
      "rock-core": "Gesteinskern",
      "hydrated-core": "Kern aus Gestein und Eis",
      "molecular": "Wasserstoff und Helium",
      "metallic": "Metallischer Wasserstoff",
      "dilute-core": "Verdünnter Kern",
      "ice-mantle": "Wasser, Ammoniak und Methan",
      "convective": "Konvektionszone",
      "radiative": "Strahlungszone",
      "solar-core": "Kern"
    }
  },
  "helio": {
    "chip": "Heliosphäre · modelliert",
    "chipTitle": "Woraus die Blase um das Sonnensystem gezeichnet ist",
    "legendTitle": "Die Heliosphäre",
    "rowTs": "Terminationsschock: Hier wird der Sonnenwind langsamer als der Schall. Modellierte Form durch die beiden Durchgänge: Voyager 1 bei {a} AE, Voyager 2 bei {b} AE (gemessen).",
    "rowHp": "Heliopause: Hier trifft der Wind der Sonne auf das interstellare Gas. Modellierte Form (Parker 1961) durch die Durchgänge: Voyager 1 bei {a} AE, Voyager 2 bei {b} AE (gemessen).",
    "rowBow": "Bugwelle: Hier staut sich das interstellare Gas vorne auf. Illustrativ: doppelt so weit wie die Heliopause (McComas et al. 2012).",
    "rowRibbon": "IBEX-Band: ein helles Band, das IBEX am Himmel gemessen hat (Funsten et al. 2013). Seine Entfernung ist nicht gemessen: Es ist in {au} AE gezeichnet.",
    "rowMotion": "Der Weg der Sonne durch das lokale interstellare Gas, {v} km/s (IBEX, McComas et al. 2015). Der Pfeil zeigt {years} Jahre davon, {au} AE.",
    "sources": "Orte der Durchgänge aus den Bahnen der Voyager-Sonden in JPL Horizons, an den Daten, die die NASA für die Durchgänge nennt. Formen: Parker 1961, Wilkin 1996, nach Izmodenov & Alexashov 2015 und Opher et al. 2015.",
    "crossing": "{craft}: {surface}, {au} AE, {date}",
    "motion": "Weg der Sonne, {v} km/s",
    "craft": {
      "deep-voyager-1": "Voyager 1",
      "deep-voyager-2": "Voyager 2"
    },
    "surface": {
      "ts": "Terminationsschock",
      "hp": "Heliopause"
    },
    "surfaceLabel": {
      "ts": "Terminationsschock (modelliert)",
      "hp": "Heliopause (modelliert)",
      "bow": "Bugwelle (illustrativ)",
      "ribbon": "IBEX-Band (am Himmel gemessen)"
    },
    "date": "{d}. {m} {y}",
    "months": [
      "Jan.",
      "Feb.",
      "März",
      "Apr.",
      "Mai",
      "Juni",
      "Juli",
      "Aug.",
      "Sept.",
      "Okt.",
      "Nov.",
      "Dez."
    ]
  }
});
// b200-f2-worlds: end

// 2.0.x (internal #300, #302, #303): the glossary's star and deep-sky words (glossaryMore), the paragraphs of the Sun, Moon and planets, and the planets' lead lines. de: machine-drafted
// like the rest of this file (docs/TRANSLATING.md). A key this file already has is left as it is.
{
  const topUp = (dst, src) => {
    for (const k of Object.keys(src)) {
      if (src[k] && typeof src[k] === 'object' && !Array.isArray(src[k]) && dst[k] && typeof dst[k] === 'object') topUp(dst[k], src[k]);
      else if (!(k in dst)) dst[k] = src[k];
    }
  };
  topUp(COPY, {
    "glossaryMore": {
      "black hole": "Ein Ort, an dem die Schwerkraft so stark ist, dass nichts herauskommt, nicht einmal Licht. Es ist kein Loch, sondern sehr viel Materie auf kleinem Raum.",
      "neutron star": "Das kann ein massereicher Stern hinterlassen, wenn er stirbt: mehr als die Masse der Sonne, zusammengepresst zu einer Kugel so breit wie eine Stadt.",
      "pulsar": "Ein Neutronenstern, der sich schnell dreht und Strahlen aussendet wie ein Leuchtturm. Wir sehen jedes Mal ein Aufblitzen, wenn ein Strahl über uns hinwegstreicht.",
      "white dwarf": "Der heiße Kern, der übrig bleibt, wenn ein Stern wie die Sonne seine äußeren Schichten abgeworfen hat. Er ist etwa so groß wie die Erde, erzeugt keine neue Wärme und kühlt langsam ab.",
      "brown dwarf": "Ein Objekt, das zu groß für einen Planeten und zu klein ist, um wie ein Stern zu leuchten: etwa 13- bis 80-mal so schwer wie Jupiter. Es gibt fast kein sichtbares Licht ab.",
      "nebula": "Eine Wolke aus Gas und Staub im All. Manche leuchten, manche verdecken die Sterne dahinter, und in manchen entstehen neue Sterne.",
      "galaxy": "Eine riesige Familie aus Sternen, Gas und Staub, von der Schwerkraft zusammengehalten. Unsere, die Milchstraße, ist eine Spirale von etwa 100 000 Lichtjahren Durchmesser.",
      "globular cluster": "Eine Kugel aus Zehntausenden bis Millionen Sternen, von der Schwerkraft eng zusammengepackt, in der Mitte am dichtesten.",
      "habitable zone": "Der Bereich von Abständen zu einem Stern, in dem ein Planet flüssiges Wasser an der Oberfläche haben könnte. Er sagt, dass dort Leben möglich sein könnte, nicht, dass dort welches lebt.",
      "exoplanet": "Ein Planet, der einen anderen Stern als die Sonne umkreist.",
      "redshift": "Licht, das zu längeren, röteren Wellen gedehnt ist, weil sich seine Quelle entfernt oder der Raum auf dem Weg gedehnt wurde. Bei fernen Galaxien bedeutet mehr Rotverschiebung: weiter weg.",
      "supernova": "Die Explosion eines Sterns am Ende seines Lebens oder eines Weißen Zwergs. Einige Wochen lang kann sie so hell leuchten wie eine ganze Galaxie.",
      "light curve": "Ein Diagramm, wie hell etwas im Lauf der Zeit ist. Ein Puls oder eine Delle darin kann einen Stern zeigen, der anschwillt und schrumpft, oder etwas, das davorzieht."
    },
    "worldAbout": {
      "about": {
        "sun": "Die Sonne ist ein Stern: eine Kugel aus sehr heißem, leuchtendem Gas, vor allem Wasserstoff und Helium, etwa 4,5 Milliarden Jahre alt. Sie ist etwa 100-mal so breit wie die Erde. Ihr Kern ist etwa 15 Millionen Grad Celsius heiß, heiß genug für Kernfusion, und die Energie, die herauskommt, ist das, wovon das meiste Leben auf der Erde abhängt. Ihre Schwerkraft hält das ganze Sonnensystem zusammen.",
        "moon": "Der Mond ist der einzige natürliche Satellit der Erde, weniger als ein Drittel so breit wie sie. Er ist eine Kugel aus Gestein voller Krater, im Durchschnitt etwa 384 000 km entfernt. Er umrundet die Erde in etwa 27 Tagen und dreht sich in derselben Zeit einmal um sich selbst, deshalb sehen wir immer dieselbe Seite. Die dunklen Flecken sind Ebenen aus altem Lavagestein. Er ist die einzige Welt außerhalb der Erde, die Menschen bisher besucht haben.",
        "mercury": "Merkur ist der kleinste Planet und der Sonne am nächsten, nur ein wenig größer als der Mond. Sein felsiger Boden ist voller Krater. Er hat fast keine Luft, die die Wärme hält, und schwankt deshalb von etwa 430 °C am Tag bis etwa minus 180 °C in der Nacht. Er umrundet die Sonne in 88 Tagen, schneller als jeder andere Planet.",
        "venus": "Die Venus ist fast so groß wie die Erde: 12 104 km breit, gegen 12 742. Ihre dicke Luft besteht vor allem aus Kohlendioxid, mit Wolken aus Schwefelsäure, und sie hält die Wärme fest. Der Boden ist etwa 464 °C heiß, heißer als auf dem Merkur und heiß genug, um Blei zu schmelzen, und die Luft drückt etwa 92-mal stärker auf ihn als auf der Erde. Die Venus dreht sich langsam und rückwärts: Eine Drehung dauert 243 Erdentage, länger als ihr Jahr mit 225.",
        "earth": "Die Erde ist der einzige Ort, von dem wir wissen, dass es dort Lebewesen gibt. Sie ist der einzige Planet mit flüssigem Wasser an der Oberfläche, und der größte Teil davon ist von Ozean bedeckt. Eine Drehung dauert 23,9 Stunden und ein Umlauf um die Sonne 365,25 Tage, deshalb fügen wir alle vier Jahre einen Schalttag ein. Das Sonnenlicht braucht etwa acht Minuten bis hierher.",
        "mars": "Der Mars ist eine kalte, staubige Wüste, etwa halb so breit wie die Erde. Das Eisen in seinem Gestein und Staub ist gerostet, deshalb sieht er rot aus. Hier liegt der größte Vulkan des Sonnensystems, der Olympus Mons, und ein Canyon-System, die Valles Marineris, mehr als zehnmal länger und breiter als der Grand Canyon. Früher flossen hier Flüsse und lagen Seen; heute ist die Luft dünn, und sein Wasser ist Eis oder sehr salzig.",
        "jupiter": "Jupiter ist der größte Planet: 11-mal so breit wie die Erde, mit Platz für etwa tausend Erden. Er besteht vor allem aus Wasserstoff und Helium und hat keinen festen Boden, auf dem man stehen könnte. Seine Streifen sind kalte, stürmische Wolken aus Ammoniak und Wasser. Der Große Rote Fleck ist ein Sturm, der breiter ist als die Erde und den Menschen seit mehr als 300 Jahren beobachten. Eine Drehung dauert nur 9,9 Stunden, der kürzeste Tag aller Planeten.",
        "saturn": "Saturn ist eine Kugel vor allem aus Wasserstoff und Helium, 9-mal so breit wie die Erde. Seine Ringe bestehen aus Milliarden Stücken Eis und Gestein, von Staubkörnern bis zu Brocken so groß wie Häuser. Sie reichen etwa 282 000 km weit hinaus, sind aber meist nur etwa 10 Meter dick. Saturn ist der einzige Planet, der weniger dicht ist als Wasser; eine ausreichend große Badewanne ließe ihn schwimmen.",
        "uranus": "Uranus ist ein Eisriese, viermal so breit wie die Erde, 1781 von William Herschel mit einem Teleskop entdeckt. Der größte Teil besteht aus einer heißen, dichten Flüssigkeit aus Wasser, Methan und Ammoniak. Das Methan in seiner Lufthülle schluckt rotes Licht, das gibt ihm die blaugrüne Farbe. Er ist um etwa 98 Grad gekippt und rollt deshalb auf der Seite um die Sonne, und an jedem Pol herrscht etwa 21 Jahre lang dunkler Winter.",
        "neptune": "Neptun ist ein Eisriese, viermal so breit wie die Erde, und der einzige Planet, den man mit bloßem Auge nicht sehen kann. Der Mittag dort ist so dunkel wie bei uns die Dämmerung. Ein Jahr dauert etwa 165 Erdjahre. Entdeckt wurde er 1846 zuerst durch Rechnung: Urbain Le Verrier berechnete aus der seltsamen Bewegung des Uranus, wo er sein muss, und Johann Galle sah ihn in der ersten Nacht, in der er nachschaute."
      },
      "source": "NASA Science, {page} (science.nasa.gov/{path}/), abgerufen am 15. November 2026"
    },
    "templates": {
      "world": {
        "what": {
          "earth": "der dritte Planet von der Sonne, die einzige Welt, von der wir wissen, dass es dort Leben gibt",
          "mercury": "der kleinste Planet und der Sonne am nächsten",
          "venus": "der zweite Planet von der Sonne, fast so groß wie die Erde",
          "mars": "der vierte Planet von der Sonne, eine kalte Wüstenwelt",
          "jupiter": "der fünfte Planet von der Sonne und der größte von allen",
          "saturn": "der sechste Planet von der Sonne, berühmt für seine Ringe",
          "uranus": "der siebte Planet von der Sonne, auf die Seite gekippt",
          "neptune": "der achte Planet von der Sonne und der am weitesten entfernte"
        }
      }
    }
  });
}

export const GLOSSARY = {
  "orbit": "Ein Weg um etwas herum, von der Schwerkraft gehalten. Wer seitlich schnell genug ist, fällt immer wieder an der Erde vorbei, statt auf sie.",
  "low Earth orbit": "Die belebte Schale in etwa 200 bis 2 000 km Höhe. Die Station, die meisten Satelliten und die meisten Trümmer sind hier.",
  "geostationary": "Eine Umlaufbahn in 35 786 km Höhe, auf der ein Umlauf so lange dauert, wie die Erde für eine Drehung braucht, 23 Stunden 56 Minuten. So scheint der Satellit über einem Ort stillzustehen.",
  "polar orbit": "Eine Umlaufbahn über die Pole. Die Erde dreht sich darunter weg, deshalb sieht der Satellit irgendwann jeden Teil von ihr.",
  "elements": "Sechs Zahlen und ein Datum, die eine Umlaufbahn beschreiben (Bahnelemente). Gibt man sie in die richtige Mathematik, bekommt man eine Position.",
  "epoch": "Der Moment, in dem ein Satz von Bahnelementen stimmte. Je weiter man davon entfernt ist, desto ungenauer wird die Antwort.",
  "apogee": "Das Apogäum ist der höchste Punkt einer Umlaufbahn um die Erde.",
  "perigee": "Das Perigäum ist der tiefste Punkt einer Umlaufbahn um die Erde.",
  "perihelion": "Das Perihel ist der Punkt, an dem etwas, das die Sonne umkreist, ihr am nächsten kommt.",
  "inclination": "Wie stark eine Umlaufbahn gegenüber dem Äquator geneigt ist (Bahnneigung). Neunzig Grad führen über die Pole.",
  "propagated": "Von einer älteren Messung aus weitergerechnet („fortgeschrieben“). Keine frische Beobachtung, und sie driftet.",
  "lunar distance": "Die Entfernung von der Erde zum Mond, etwa 384 000 km (eine Mondentfernung). Ein praktisches Lineal für Asteroiden-Vorbeiflüge.",
  "astronomical unit": "Die Entfernung von der Erde zur Sonne, etwa 150 Millionen km (eine Astronomische Einheit, AE).",
  "light-time": "Wie lange Licht braucht, um eine Strecke zu durchqueren (Lichtlaufzeit). So lange braucht auch eine Funknachricht.",
  "light-year": "Die Strecke, die das Licht in einem julianischen Jahr zurücklegt, etwa 9,46 Billionen km. Ein Lineal für die Lücken zwischen den Sternen.",
  "magnitude": "Wie hell etwas aussieht (Größenklasse oder Magnitude). Die Skala läuft rückwärts: Kleinere Zahlen sind heller.",
  "azimuth": "Eine Himmelsrichtung in Grad (Azimut). Null ist Norden, 90 ist Osten.",
  "elevation": "Wie hoch etwas über dem Horizont steht, in Grad (Höhe). Neunzig ist senkrecht nach oben.",
  "terminator": "Die Linie zwischen Tag und Nacht auf einer Welt (Terminator).",
  "twilight": "Die Zeit nach Sonnenuntergang, in der der Himmel noch nicht ganz dunkel ist (Dämmerung). Dann sind Satelliten am leichtesten zu sehen.",
  "sunlit": "Noch vom Sonnenlicht getroffen, obwohl der Boden darunter dunkel ist. Das macht einen Satelliten sichtbar.",
  "radiant": "Der Punkt am Himmel, aus dem ein Meteorstrom zu kommen scheint (Radiant).",
  "ZHR": "Ungefähr, wie viele Meteore pro Stunde du unter einem vollkommen dunklen Himmel sehen würdest, wenn der Radiant genau über dir steht. Meistens siehst du weniger.",
  "close approach": "Wenn ein Asteroid nah an der Erde vorbeifliegt. Nah heißt in der Astronomie meist: weiter weg als der Mond.",
  "near-Earth object": "Ein Asteroid oder Komet, dessen Bahn ihn in die Nähe der Erdbahn bringt (erdnahes Objekt).",
  "reentry": "Wenn etwas wieder in die Atmosphäre fällt (Wiedereintritt). Das meiste verglüht auf dem Weg nach unten.",
  "debris": "Tote Satelliten, ausgediente Raketenstufen und Bruchstücke (Weltraumschrott). Zehntausende Teile werden verfolgt.",
  "constellation": "Ein Muster aus Sternen, das Menschen vor langer Zeit benannt haben (Sternbild). Die Sterne darin liegen meist weit voneinander entfernt.",
  "L1": "Ein Gleichgewichtspunkt zwischen Erde und Sonne, etwa 1,5 Millionen km sonnenwärts. Gut, um die Sonne zu beobachten.",
  "L2": "Ein Gleichgewichtspunkt 1,5 Millionen km von der Erde entfernt, auf der sonnenabgewandten Seite, wo ein Teleskop Erde und Sonne hinter sich lassen und kalt bleiben kann.",
  "transit": "Wenn von deinem Standort aus gesehen ein Ding vor einem anderen vorbeizieht (Transit).",
  "conjunction": "Wenn zwei Dinge am Himmel dicht beieinander erscheinen (Konjunktion). Im Raum sind sie nicht nah.",
  "ephemeris": "Eine Tabelle, wo etwas sein wird, im Voraus berechnet (Ephemeride).",
  "umbra": "Der dunkle Kern eines Schattens, in dem das Licht ganz abgeschirmt ist. Im Kernschatten des Mondes verschwindet die Sonne.",
  "penumbra": "Der hellere äußere Teil eines Schattens, in dem nur ein Teil des Lichts abgeschirmt ist. Ein Mond im Halbschatten der Erde wird nur ein wenig dunkler.",
  "totality": "Die Minuten einer totalen Finsternis, in denen die Sonne ganz bedeckt ist. Der Himmel wird so dunkel, dass man Sterne sieht.",
  "annular": "Ringförmig. Bei einer ringförmigen Finsternis ist der Mond zu weit entfernt, um die ganze Sonne zu bedecken, und um ihn bleibt ein heller Ring."
};

// b200-f1-find: begin -- Find, the owners, the clouds and the date field (copy/en.find.js, forge #150, #152, #153, #154), machine-drafted
COPY.timePill.dateJump = "Zu einem Datum (UTC)";
Object.assign(COPY, {
  "findEntry": {
    "title": "Finden",
    "property": "Nach Eigenschaften finden",
    "countries": "Satelliten nach Land",
    "operators": "Nach Betreiber",
    "clouds": "Trümmerwolken",
    "chartOurs": "Unsere Planeten nebeneinander"
  },
  "find": {
    "title": "Finden",
    "label": "Nach Eigenschaften, nach Land und nach Trümmerwolke finden",
    "tabs": {
      "property": "Eigenschaften",
      "country": "Nach Land",
      "clouds": "Trümmer und Flotten"
    },
    "kindsLabel": "Was du suchst",
    "kinds": {
      "stars": "Sterne",
      "exoplanets": "Planeten",
      "satellites": "Satelliten",
      "comets": "Kometen"
    },
    "presetsLabel": "Fragen",
    "refine": "Verfeinern",
    "presets": {
      "rockyHz50": "Gesteinsplaneten in der habitablen Zone, bis 50 Lichtjahre entfernt",
      "nearStars": "Sterne bis 20 Lichtjahre entfernt",
      "temperate": "Planeten, etwa so warm wie die Erde",
      "hotJupiters": "Heiße Riesen",
      "cometsSoon": "Kometen, die der Sonne bis 2030 am nächsten kommen",
      "geo": "Aktive Satelliten im geostationären Ring",
      "low": "Aktive Satelliten unter 400 km"
    },
    "fields": {
      "within": "Bis (Lichtjahre)",
      "fromHere": "Von der Kamera aus gemessen, nicht von der Sonne",
      "radius": "Radius (Erden)",
      "mass": "Masse (Erden)",
      "teq": "Temperatur (K)",
      "insol": "Sternenlicht (Erde = 1)",
      "height": "Höhe (km)",
      "year": "Gestartet (Jahr)",
      "perihelion": "Sonnennächster Punkt (Jahr)",
      "from": "von",
      "to": "bis",
      "zone": "In der habitablen Zone",
      "zoneWide": "Darin oder an ihrem Rand",
      "rocky": "Gesteinsplanet",
      "working": "Nur aktive",
      "owner": "Eigentümer",
      "operator": "Betreiber",
      "any": "Alle",
      "range": "{label}: {word}"
    },
    "columns": {
      "name": "Name",
      "dist": "Entfernung (Lj)",
      "radius": "Radius (Erden)",
      "teq": "Temp. (K)",
      "insol": "Licht",
      "zone": "Zone",
      "spect": "Typ",
      "mag": "Helligkeit",
      "owner": "Eigentümer",
      "height": "Höhe (km)",
      "year": "Start",
      "perihelion": "Perihel",
      "qAu": "Sonnennähe (AE)"
    },
    "zones": {
      "inside": "innen",
      "edge": "Rand",
      "hotter": "zu heiß",
      "colder": "zu kalt"
    },
    "sortTitle": "Nach {col} sortieren",
    "tableLabel": "Was passt, eine Zeile pro Treffer: Tippe auf eine Zeile, um hinzufliegen",
    "status": "{n} gefunden",
    "statusSome": "{n} gefunden; die ersten {shown} stehen hier",
    "none": "Nichts passt. Erweitere einen Bereich oder nimm ein Häkchen weg.",
    "looking": "Suche…",
    "loading": "Lade, was durchsucht wird…",
    "failed": "Die Suche ist nicht gelaufen. Versuch es gleich noch einmal.",
    "rowTitle": "Zu {name}",
    "noRecord": "Nicht auf der Karte gezeichnet",
    "modelled": "Über eine geschätzte Sternmasse berechnet: modelliert",
    "copyLink": "Link zu dieser Frage kopieren",
    "copied": "Link kopiert",
    "honesty": {
      "stars": "Die benannten Sterne aus HYG v4.4, 3 390 Stück, in ihren gemessenen Entfernungen. Gemessen.",
      "exoplanets": "Radius, Masse, Umlaufzeit und Stern: gemessen, NASA Exoplanet Archive. Bahngröße, Sternenlicht, Temperatur und Zone: berechnet; mit * markiert, wo die Masse des Sterns aus seinem Licht geschätzt ist, modelliert. Gesteinsplanet: höchstens 1,6 Erdradien, oder 3 Erdmassen, wenn kein Radius bekannt ist (Rogers 2015).",
      "satellites": "Katalog von CelesTrak, abgerufen am {date}. Die Höhe ist das Mittel aus höchstem und tiefstem Bahnpunkt. Gemessen.",
      "comets": "Perihel-Daten aus der Small-Body Database des JPL. Aus gemessenen Bahnen berechnet."
    },
    "chart": {
      "open": "Nebeneinander",
      "openTitle": "Die Planeten von {host} nebeneinander, maßstabsgetreu",
      "title": "{host}, maßstabsgetreu",
      "ours": "Das Sonnensystem",
      "label": "Die Planeten von {host} nebeneinander in ihrer wahren Größe, geordnet vom Stern aus",
      "note": "Ein Maßstab für alle Planeten; die Lücken sind keine Entfernungen. Ein Planet ohne gemessenen Radius ist gestrichelt in mittlerer Größe gezeichnet.",
      "close": "Diagramm schließen"
    },
    "pill": "{name}: {n} hervorgehoben",
    "pillClear": "Hervorhebung aufheben"
  },
  "owners": {
    "modesLabel": "Gruppieren nach",
    "modes": {
      "countries": "Länder",
      "operators": "Betreiber",
      "points": "Lagrange-Punkte",
      "nopath": "Ohne öffentliche Bahn"
    },
    "reading": "Lese den Katalog von CelesTrak (7 MB)…",
    "failed": "Der Katalog wurde nicht geladen.",
    "retry": "Noch einmal versuchen",
    "lead": "{n} Eigentümer haben etwas im Orbit: {total} verfolgte Objekte.",
    "row": "{n} oben",
    "rowSub": "{working} aktiv · {debris} Trümmer",
    "rowTitle": "Hervorheben, was {name} im Orbit hat",
    "joint": "{a} und {b}",
    "ussr": "Der Katalog zählt die Sowjetunion und Russland als einen Eigentümer.",
    "unknown": "Noch unbekannt",
    "byName": "nach Name",
    "byNameTitle": "Gezählt nach den Namen, die seine Satelliten im Katalog tragen",
    "kinds": "{working} aktiv, {dead} außer Betrieb, {rocket} Raketenstufen, {debris} Trümmerteile.",
    "lit": "{n} davon sind auf der Karte gezeichnet und hervorgehoben.",
    "litNone": "Keines davon ist auf der Karte gezeichnet.",
    "show": "Hervorheben",
    "clear": "Aufheben",
    "page": "Seite zu {name}",
    "noPathTitle": "Ohne öffentliche Bahn: {n}",
    "noPathNone": "Jede seiner Nutzlasten im Orbit hat eine öffentliche Bahn.",
    "why": {
      "no-elements": "Keine öffentliche Bahn: Der Katalog führt es, aber es werden keine Bahnelemente veröffentlicht",
      "deep-space": "Jenseits der Erdumlaufbahn, und hier gibt es keine Bahn dafür",
      "deep-drawn": "Jenseits der Erdumlaufbahn: nach seiner JPL-Bahn gezeichnet"
    },
    "points": {
      "sel1": "Sonne–Erde L1",
      "sel2": "Sonne–Erde L2",
      "eml2": "Erde–Mond L2",
      "sel1Why": "1,5 Millionen km zur Sonne hin: ein Blick auf die Sonne, die nie untergeht.",
      "sel2Why": "1,5 Millionen km von der Sonne weg: kalt und dunkel, für Teleskope.",
      "eml2Why": "Hinter der Rückseite des Mondes: ein Relais, das die Rückseite und die Erde zugleich sieht.",
      "empty": "Hier ist derzeit nichts verzeichnet."
    },
    "nopathLead": "{n} Nutzlasten im Orbit haben keine öffentliche Bahn. Die neuesten zuerst:",
    "source": "Satellitenkatalog von CelesTrak, abgerufen am {date}: gemessen. Flaggen: Wikimedia Commons, gemeinfrei."
  },
  "breakups": {
    "cloudsTitle": "Trümmerwolken",
    "fleetsTitle": "Konstellationen",
    "names": {
      "fy1c": "Fengyun-1C",
      "cosmos1408": "Cosmos 1408",
      "iridium33": "Iridium 33",
      "cosmos2251": "Cosmos 2251"
    },
    "why": {
      "fy1c": "Ein chinesischer Wettersatellit, am 11. Januar 2007 in 865 km Höhe von einer chinesischen Antisatellitenrakete zerstört: die größte Wolke, die je entstanden ist.",
      "cosmos1408": "Ein toter sowjetischer Satellit, am 15. November 2021 in etwa 480 km Höhe von einer russischen Antisatellitenrakete zerstört.",
      "iridium33": "Ein aktiver Telefonsatellit, am 10. Februar 2009 in 789 km Höhe über Sibirien vom toten Cosmos 2251 getroffen: der erste Zusammenstoß zweier ganzer Satelliten.",
      "cosmos2251": "Ein toter russischer Satellit, der am 10. Februar 2009 in 789 km Höhe Iridium 33 traf."
    },
    "counts": "{up} der {catalogued} katalogisierten Teile sind noch im Orbit.",
    "lit": "{n} auf der Karte hervorgehoben.",
    "spreadTitle": "Zusehen, wie sie sich ausbreitet",
    "steps": {
      "event": "Beim Ereignis",
      "week": "Eine Woche später",
      "year": "Ein Jahr später",
      "today": "Heute"
    },
    "play": "Ab dem Ereignis abspielen",
    "stop": "Anhalten",
    "places": "Zurück zu den heutigen Orten",
    "spreadNote": "Modelliert: Jedes Teil startet an einem Punkt, auf der Bahn, die es heute hat, und driftet, während der Äquatorwulst der Erde seine Bahnebene dreht. Teile, die abgestürzt sind, werden nicht gezeichnet.",
    "source": "Quelle:",
    "fleets": {
      "starlink": "Starlink",
      "oneweb": "OneWeb",
      "kuiper": "Kuiper",
      "qianfan": "Qianfan",
      "gps": "GPS",
      "glonass": "GLONASS",
      "galileo": "Galileo",
      "beidou": "BeiDou",
      "iridium": "Iridium"
    },
    "fleetLit": "{n} auf der Karte hervorgehoben.",
    "fleetNote": "Erkannt an den Namen, die ihre Betreiber ihnen im Katalog geben.",
    "loadingActive": "Lade zuerst alle aktiven Satelliten (7 MB)…",
    "loadingDebris": "Lade zuerst alle verfolgten Trümmerteile (7 MB)…",
    "moment": "2007: Fengyun-1C",
    "momentTitle": "Zur Minute, in der Fengyun-1C zerstört wurde, und seine Wolke hervorheben"
  },
  "dateJump": {
    "title": "Zu einem Datum",
    "field": "Datum und Uhrzeit (UTC)",
    "text": "Oder tippe es ein",
    "placeholder": "1969-07-20 20:17, next total eclipse",
    "go": "Los",
    "hint": "Jeder Zeitpunkt von 1700 bis 2200, in UTC.",
    "errors": {
      "unknown": "Dieses Datum verstehe ich nicht. Versuch 1969-07-20 20:17, 20 July 1969 oder next total eclipse.",
      "range": "Außerhalb von 1700 bis 2200.",
      "empty": "Gib zuerst ein Datum ein.",
      "eclipse": "Keine solche Finsternis zwischen 1700 und 2200."
    },
    "searching": "Suche…",
    "gone": "Jetzt {when}.",
    "eclipse": "{what}, {when}.",
    "eclipses": {
      "sunTotal": "Totale Sonnenfinsternis",
      "sunAnnular": "Ringförmige Sonnenfinsternis",
      "sunPartial": "Partielle Sonnenfinsternis",
      "moonTotal": "Totale Mondfinsternis",
      "moonPartial": "Partielle Mondfinsternis",
      "moonPenumbral": "Halbschatten-Mondfinsternis"
    },
    "rangesTitle": "Wie genau, und wann",
    "ranges": {
      "worlds": "Sonne, Mond und Planeten: 1700 bis 2200, berechnet (astronomy-engine).",
      "satellites": "Satelliten: genau innerhalb einer Woche um heute; nach einem Monat verblasst.",
      "craft": "Raumsonden: nur innerhalb ihrer eigenen JPL-Bahnen.",
      "stars": "Sterne: in der Himmelsansicht um ihre gemessenen Bewegungen versetzt, sobald das Datum mehr als 50 Jahre von heute entfernt ist."
    },
    "quick": {
      "total": "Nächste totale Sonnenfinsternis",
      "lunar": "Nächste Mondfinsternis"
    },
    "missionsTitle": "Aus unseren Missionen",
    "momentsTitle": "Momente",
    "presetsLabel": "Daten zum Hinspringen",
    "faded": "Satelliten verblasst: Ihre Bahnen sind für heute gemessen, nicht für {year}.",
    "close": "Schließen"
  }
});
// b200-f1-find: end
// b200-f4-cards: begin -- a card's Wikipedia block and Read aloud (copy/en.cards.js, forge #151), machine-drafted
Object.assign(COPY, {
  "wikiCard": {
    "label": "Aus Wikipedia",
    "quotedLive": "Zitiert aus Wikipedia, wie es heute dort steht, von uns nicht geprüft.",
    "quotedBaked": "Zitiert aus Wikipedia, wie es am {date} dort stand, von uns nicht geprüft.",
    "textCredit": "Text: Wikipedia-Autorinnen und -Autoren, CC BY-SA 4.0.",
    "readArticle": "Den ganzen Artikel lesen",
    "inEnglish": "In dieser Sprache gibt es noch keinen Artikel, deshalb ist dies der englische.",
    "family": "Über {fleet} als Ganzes: Für diesen einen Satelliten gibt es keinen Artikel.",
    "photo": "Foto: {artist}, {licence}, über Wikimedia Commons.",
    "photoNoArtist": "Foto: {licence}, über Wikimedia Commons.",
    "photoAlt": "Das Bild oben im Wikipedia-Artikel {title}",
    "loading": "Wikipedia wird gefragt…",
    "read": "Vorlesen",
    "readTitle": "Liest diesen Steckbrief mit der Stimme deines Geräts vor",
    "stop": "Vorlesen beenden",
    "reading": "Wird vorgelesen"
  }
});
// b200-f4-cards: end
// b200-f3-stars: begin -- deep time, the variable stars and the turning black holes (copy/en.stars.js, forge #141, #142, #149), machine-drafted
Object.assign(COPY, {
  "companions": {
    "sirius-b": "Ein Weißer Zwerg von der Größe der Erde mit der Masse der Sonne, der Sirius alle 50 Jahre umkreist. Sein Ort ist die gemessene Bahn; seine Tiefe ist nicht gemessen.",
    "procyon-b": "Ein kühler Weißer Zwerg, der Prokyon alle 41 Jahre umkreist: 0,6 Sonnenmassen in einer Kugel etwas größer als die Erde. Seine Tiefe entlang unserer Sichtlinie ist nicht gemessen.",
    "40-eri-b": "Ein Weißer Zwerg und sein Partner, ein Roter Zwerg, die einander alle 230 Jahre umkreisen, 415 AE von 40 Eridani A. Ihre Tiefe entlang unserer Sichtlinie ist nicht gemessen.",
    "algol-b": "Ein kühler Unterriese, der Algol A alle 2,87 Tage in 0,06 AE umkreist: zieht er davor, wird Algol stundenlang eine Größenklasse dunkler. Die Bedeckung ist gezeichnet, wie sie geschieht.",
    "bet-lyr-gainer": "Ein heißer Stern, verborgen im Gas, das er seinem Partner entreißt: eine undurchsichtige Scheibe, 60 Sonnen breit. Ihre Größe ist gemessen; der Stern darin und das Licht der Scheibe sind modelliert.",
  },
  "beDisc": {
    "row": "Scheibe",
    "value": "Mit Interferometrie gemessen: Größe und Neigung; ihr Leuchten ist gezeichnet",
  },
  "dimmingVeil": {
    "row": "Große Verdunkelung",
    "value": "2019–20 verdunkelte eine Staubwolke seine Südhälfte (VLT/SPHERE, Montargès et al. 2021); als Schleier gezeichnet, die Form illustrativ",
  },
  "rotators": {
    "widthEq": "Durchmesser am Äquator",
    "widthPole": "Durchmesser von Pol zu Pol",
    "spin": "Drehung",
    "spinShape": "Durch schnelle Drehung abgeplattet: Pole etwa {pole} K, Äquator etwa {eq} K (ein an Teleskopbilder angepasstes Modell)",
  },
  "starSurface": {
    "row": "Oberfläche",
    "value": "Illustrativ: nach seiner Art gezeichnet, aus Temperatur und Größe",
  },
  "deepTime": {
    "title": "Tiefe Zeit",
    "back": "−{n} Jahre",
    "on": "+{n} Jahre",
    "backTitle": "{n} Jahre zurück, Datum und Uhrzeit bleiben",
    "onTitle": "{n} Jahre voraus, Datum und Uhrzeit bleiben",
    "presetsLabel": "Andere Polarsterne",
    "presets": {
      "thuban": "Thuban, 2800 v. Chr.",
      "vega": "Wega, 13 700 n. Chr.",
      "far": "50 000 n. Chr."
    },
    "presetTitles": {
      "thuban": "Als die Pyramiden gebaut wurden, war Thuban im Drachen der Polarstern",
      "vega": "Um 13 700 n. Chr. kommt der Pol der Wega bis auf 6,5° nahe",
      "far": "Der Himmel in fünfzigtausend Jahren"
    },
    "yearAd": "{n} n. Chr.",
    "yearBc": "{n} v. Chr.",
    "moved": "Der Himmel von {year}: jeder Stern um seine eigene gemessene Bewegung versetzt.",
    "far": "So weit von heute werden weder Mond noch Planeten gezeichnet, und die Sonne steht, wo der Kalender sie hinstellt.",
    "pole": "Polarstern: {name}, {deg}° vom Pol.",
    "noPole": "Kein heller Stern markiert den Pol: Der nächste, {name}, ist {deg}° entfernt.",
    "unnamed": "ein Stern der Größenklasse {mag}",
    "honest": "Die Bewegungen sind gemessen (Hipparcos und Gaia, über HYG); sie über Jahrtausende geradlinig fortzuschreiben, ist modelliert. Die Drehung der Erdachse: Vondrák, Capitaine und Wallace 2011."
  },
  "variables": {
    "label": "Wie sich sein Licht ändert",
    "types": {
      "eclipse": "Ein Bedeckungspaar: zwei Sterne, die voreinander vorbeiziehen.",
      "binary": "Ein enges Paar, aus der Kugelform gezogen, sodass sein Licht nie stillsteht.",
      "pulse": "Ein pulsierender Stern: Er bläht sich auf und schrumpft.",
      "sine": "Ein kleiner, schnell pulsierender Stern.",
      "sr": "Ein halbregelmäßiger Riese: Periode und Spanne sind gemessen, nicht aber, wo im Zyklus er steht, darum ist die Kurve eine Skizze.",
      "irregular": "Ein unregelmäßiger Veränderlicher: Keine Uhr kann sagen, wie hell er ist, darum behält der Himmel die Helligkeit des Katalogs."
    },
    "periodDays": "Periode {n} Tage.",
    "periodYears": "Periode {n} Jahre.",
    "aria": "Lichtkurve von {name}, von Größenklasse {bright} bis {faint}; jetzt {now}.",
    "now": "jetzt",
    "nowLine": "Jetzt Größenklasse {mag} ({band}); Spanne von {bright} bis {faint}.",
    "range": "Spanne von Größenklasse {bright} bis {faint} ({band}).",
    "far": "Die Kurve wird nicht mehr als {years} Jahre von heute fortgeschrieben; Spanne von Größenklasse {bright} bis {faint} ({band}).",
    "nextMin": "Nächstes Minimum: {when}",
    "measured": "Gemessen: die datierten Helligkeiten der Großen Verdunkelung. Elemente: {cite}.",
    "modelled": "Modelliert: Die Form ist aus Periode, Epoche und Spanne des Katalogs gezeichnet ({cite}).",
    "notes": {
      "alf-ori": "2019 und 2020 verblasste er auf Größenklasse 1,6, die Große Verdunkelung: Eine ausgestoßene Staubwolke verdeckte einen Teil von ihm. Die 6,4 Jahre oben sind sein langer, langsamer Zyklus; der Puls, den die meisten Beobachter kennen, dauert etwa 400 Tage.",
      "omi-cet": "Miras Maxima kommen von Zyklus zu Zyklus Wochen zu früh oder zu spät, so weit können diese Daten danebenliegen.",
      "bet-lyr": "Seine Periode wächst um 19 Sekunden im Jahr; die Kurve folgt der quadratischen Ephemeride von Harmanec und Scholz (1993).",
      "bet-per": "Algols Bedeckungen sind auf die Minute genau: Alle 2,87 Tage wird er etwa zehn Stunden lang schwächer.",
      "eps-aur": "Alle 27 Jahre fast zwei Jahre lang bedeckt, von einer dunklen Scheibe um seinen Begleiter; die letzte Bedeckung lief von 2009 bis 2011.",
      "eta-car": "In seinem Großen Ausbruch der 1840er-Jahre wurde er zum zweithellsten Stern am Himmel.",
      "t-crb": "Eine wiederkehrende Nova: 1866 und 1946 flammte sie bis Größenklasse 2 auf."
    }
  },
  "blackHoleSpin": {
    "spin": "Drehend gezeichnet, mit Spin a = {a}: Der Schatten hat die Form, die ein drehendes Loch wirft (Bardeen 1973), weggeschoben von der Seite, die auf uns zukommt. {why} Das Licht um ihn wird weiter ohne Spin verfolgt, darum ist die Form modelliert.",
    "spinWhy": {
      "m87-star": "Der Spin ist gewählt: Die am besten passenden Modelle von EHT 2019, Teil V, drehen mit 0,94.",
      "sgr-a-star": "Der Spin ist gewählt: EHT 2022, Teil V, bevorzugt 0,5 bis 0,94."
    }
  }
});
// b200-f3-stars: end
// b200-c1-culture: begin -- a sky figure's story and the other cultures' pictures (copy/en.later.js skyLore, forge #143), machine-drafted
Object.assign(COPY, {
  "skyLore": {
    "figure": "eine Figur des {culture} Himmels",
    "figureLabel": "{name}, eine Figur des {culture} Himmels. Drücken für ihre Geschichte.",
    "openTitle": "Drücken für die Geschichte",
    "sub": "Der {culture} Himmel",
    "close": "Geschichte schließen",
    "loading": "Die Geschichte wird geladen…",
    "failed": "Die Geschichte wurde nicht geladen. Bitte gleich noch einmal versuchen.",
    "fromStellarium": "Aus Stellariums Beschreibung dieser Himmelskultur. {credit}.",
    "ours": "In unseren eigenen Worten, nach: {cite}.",
    "honesty": "Illustrativ: eine Erzählung, wie ihre Quelle sie festhält. Namen und Geschichten unterscheiden sich zwischen Völkern und Erzählenden.",
    "none": "Zu dieser Figur ist in den Quellen, die wir weitergeben dürfen, keine Geschichte überliefert. Es sind lebendige Traditionen; darum sagen wir das, statt zu raten.",
    "inEnglish": "Die Geschichte steht auf Englisch, der Sprache ihrer Quelle: Eine lizenzierte Übersetzung gibt es nicht.",
    "artTitles": {
      "maori": "Die Māori-Figuren als Zeichnungen, aus Stellariums Māori-Himmelskultur, CC BY-SA 4.0",
      "hawaiian": "Die hawaiischen Sternlinien als Zeichnungen von Kealoha Kaneakua, für Stellarium, CC BY-SA 4.0",
      "boorong": "Die Boorong-Figuren als Zeichnungen, aus Stellariums Boorong-Himmelskultur, CC BY-SA 4.0"
    },
    "artNone": "Keine Zeichnungen dieses Himmels unter einer Lizenz, die wir weitergeben dürfen: Seine Figuren bleiben Linien."
  }
});
// b200-c1-culture: end
// b200-f5-make: begin -- the flight editor, Record and Dome and 360 (copy/en.make.js, forge #155, #156, #157), machine-drafted
Object.assign(COPY, {
  "plugins": {
    "close": "Dieses Fenster schließen",
    "sheet": "{title}: zum Ändern der Größe ziehen"
  },
  "make": {
    "flight": "Flugbahn",
    "flightTitle": "Eine Kamerabahn zwischen Ansichten planen, vorab ansehen und als Link teilen",
    "record": "Aufnehmen",
    "recordTitle": "Diese Ansicht, eine Flugbahn oder eine Reise als Video aufnehmen",
    "dome": "Kuppel und 360",
    "domeTitle": "Den Himmel als Planetariumskuppel oder als 360-Grad-Bild zeigen",
    "failed": "Das wurde nicht geladen. Versuch es gleich noch einmal."
  },
  "flight": {
    "title": "Flugbahn",
    "sheet": "Flugbahn: zum Ändern der Größe ziehen",
    "close": "Flugbahn schließen",
    "play": "Abspielen",
    "playTitle": "Die Bahn ab der Stelle des Reglers fliegen",
    "stop": "Stopp",
    "stopTitle": "Den Flug hier anhalten",
    "scrub": "Stelle auf der Bahn",
    "scrubAt": "{at} von {total}",
    "hint": "Flieg die Karte zu einer Ansicht, die dir gefällt, und drücke dann „Diese Ansicht hinzufügen“. Zwei Ansichten ergeben eine Bahn.",
    "hintOne": "Eine Ansicht. Flieg woandershin und füge eine weitere hinzu.",
    "hintMany": "{n} Ansichten. Drücke „Abspielen“ oder zieh den Regler, um die Bahn entlangzuschauen.",
    "add": "Diese Ansicht hinzufügen",
    "addTitle": "Festhalten, wo die Kamera steht, was sie ansieht, und die Uhr",
    "keysLabel": "Die Ansichten der Bahn, der Reihe nach",
    "keyName": "{n}. {name}",
    "goTitle": "Zu dieser Ansicht gehen",
    "keyLive": "die Uhr, wie sie läuft",
    "point": "Ein Punkt im Raum",
    "duration": "Flug",
    "seconds": "{n} s",
    "ease": "Verlauf",
    "eases": {
      "smooth": "Sanft anfahren und anhalten",
      "cruise": "Reiseflug",
      "constant": "Gleichmäßig"
    },
    "rate": "Uhr",
    "rateLive": "Echtzeit",
    "up": "↑",
    "upLabel": "Ansicht {n} nach vorn",
    "down": "↓",
    "downLabel": "Ansicht {n} nach hinten",
    "replace": "Diese Ansicht nehmen",
    "replaceLabel": "Ansicht {n} durch die jetzige ersetzen",
    "remove": "Entfernen",
    "removeLabel": "Ansicht {n} entfernen",
    "copyLink": "Link kopieren",
    "copyLinkTitle": "Die ganze Bahn in einem Link: nichts wird irgendwo gespeichert",
    "linkCopied": "Link kopiert ({n} Zeichen). Wer ihn öffnet, sieht diesen Flug.",
    "linkInBar": "Der Link steht in der Adresszeile: Kopiere ihn dort.",
    "draft": "Reiseentwurf speichern",
    "draftTitle": "Ein Entwurf einer Reisedatei für die Reisen der Karte, von einem Menschen fertigzustellen",
    "draftSaved": "Reiseentwurf gespeichert. Die Steckbriefe schreibst du selbst.",
    "record": "Diesen Flug aufnehmen",
    "recordTitle": "Den Flug als Video aufnehmen",
    "clear": "Leeren",
    "clearTitle": "Alle Ansichten entfernen",
    "needTwo": "Eine Bahn braucht mindestens zwei Ansichten.",
    "full": "Eine Bahn fasst höchstens {n} Ansichten.",
    "noView": "Diese Ansicht lässt sich nicht festhalten: Schau zuerst etwas an.",
    "badLink": "Dieser Fluglink ließ sich nicht lesen.",
    "honesty": "Jede Ansicht zeigt die Dinge dort, wo sie zu ihrer Uhrzeit sind. Die Flüge dazwischen sind Kamerafahrten, die wir zeichnen, nicht die Bahn eines Raumfahrzeugs."
  },
  "record": {
    "title": "Aufnehmen",
    "sheet": "Aufnehmen: zum Ändern der Größe ziehen",
    "close": "Aufnehmen schließen",
    "whatLabel": "Was aufgenommen wird",
    "sourceView": "Diese Ansicht",
    "sourcePath": "Die Flugbahn",
    "sourceTrip": "Die Reise bis zum Ende",
    "length": "Länge",
    "seconds": "{n} Sekunden",
    "shapeLabel": "Format",
    "crops": {
      "wide": "16:9 (YouTube)",
      "square": "Quadratisch",
      "tall": "Hochformat 9:16 (Reels, TikTok, Shorts)"
    },
    "smooth": "Bild für Bild (auf jedem Gerät flüssig)",
    "smoothNote": "Die Seite lädt diese Ansicht mit einer eigenen Uhr neu und zeichnet jedes Bild fertig, bevor es aufgenommen wird: Ein langsames Gerät nimmt langsam auf, aber nie ruckelig.",
    "silent": "Bild für Bild wird kein Ton aufgenommen.",
    "withSound": "Der Ton, den du hörst, wird mit aufgenommen.",
    "noSound": "Der Ton ist aus, das Video bleibt stumm. Schalte den Ton zuerst ein, um Stimme und Musik der Reise mitzunehmen.",
    "start": "Aufnahme starten",
    "stop": "Stopp",
    "save": "Video speichern",
    "share": "Video teilen",
    "saved": "Video gespeichert.",
    "cannot": "Dieser Browser kann kein Video aufnehmen. Aktuelle Versionen von Chrome, Edge, Safari und Firefox können es.",
    "rolling": "Aufnahme: {at} s",
    "made": "Fertig: {mb} MB. Speichere oder teile es.",
    "empty": "Der Browser hat nichts aufgenommen. Versuch es noch einmal oder wähle Bild für Bild.",
    "date": "{when} UTC",
    "credit": "spaceradar.ai · Karten und Daten: NASA, ESA, Solar System Scope, HYG und andere (CC BY, CC BY-SA)",
    "endTitle": "Schau selbst",
    "endLine": "Space Radar: kostenlos, im Browser.",
    "endCredit": "Karten und Daten: NASA, ESA, USGS, Solar System Scope, HYG und andere, unter ihren eigenen Lizenzen (CC BY, CC BY-SA). Nachweise auf spaceradar.ai.",
    "filmTitle": "Aufnahme Bild für Bild",
    "filmWarming": "Die Ansicht wird vorbereitet…",
    "filmFrame": "Bild {n} von {total}",
    "filmDone": "Fertig: {mb} MB, {s} Sekunden. Die Datei ist gespeichert.",
    "filmFailed": "Die Aufnahme wurde abgebrochen: {why}",
    "back": "Zurück zur Karte"
  },
  "dome": {
    "title": "Kuppel und 360",
    "sheet": "Kuppel und 360: zum Ändern der Größe ziehen",
    "close": "Kuppel und 360 schließen",
    "kindLabel": "Wie der Himmel gezeichnet wird",
    "normal": "Normal",
    "dome": "Kuppel, 180 Grad (Planetarium)",
    "wide": "360 Grad (YouTube 360)",
    "tilt": "Neigung der Kuppel",
    "tiltDeg": "{n}°",
    "size": "Größe",
    "px": "{n} px",
    "pxSquare": "{n} × {n} px",
    "pxWide": "{w} × {h} px",
    "saveFrame": "Dieses Bild speichern",
    "skySize": "Skybox-Seite",
    "saveSky": "Eine Skybox speichern",
    "saved": "Gespeichert: {w} × {h} px.",
    "saveFailed": "Das Bild ließ sich nicht zeichnen.",
    "intro": "Ein Kuppelbild oder ein 360-Grad-Bild dessen, was die Kamera sieht, live. Solange es an ist, sind die Namen ausgeblendet.",
    "live": "Live, {n} px je Seite.",
    "livePhone": "Live mit {n} px je Seite: Auf einem Telefon ist das eine Vorschau. Speichere ein Einzelbild für ein scharfes Bild.",
    "noGpu": "Die Grafik dieses Geräts kann es nicht zeichnen.",
    "busy": "Schließe zuerst die ausgedachte Welt oder den Moment: Er zeichnet sein eigenes Bild.",
    "off": "Zurück zum normalen Bild.",
    "credit": "Frei nutzbar, auch kommerziell, mit diesem Nachweis: Space Radar, spaceradar.ai. Karten und Daten: NASA, ESA, USGS, Solar System Scope, HYG und andere, jeweils unter eigener Lizenz (die Quellenliste nennt sie). Einige Ebenen sind nicht für die kommerzielle Nutzung freigegeben: spaceradar.ai/creators.",
    "how": "Für eine Kuppel hängst du #proj=dome,30 an den Link einer Reise und öffnest ihn im Vollbild. docs/PLANETARIUMS.md beschreibt die Schritte."
  }
});
// b200-f5-make: end
// b200-f6-learn: begin -- the daily challenges (copy/en.play.js, forge #160), machine-drafted
Object.assign(COPY, {
  "play": {
    "label": "Tägliche Herausforderung",
    "close": "Schließen",
    "day": "Das Rätsel vom {day} (UTC), heute für alle dasselbe.",
    "games": {
      "find-earth": {
        "title": "Finde die Erde",
        "blurb": "Von den Galaxien hinunter zu unserem Planeten, mit so wenigen Tipps wie möglich."
      },
      "which-world": {
        "title": "Welche Welt ist das?",
        "blurb": "Ein Ausschnitt einer echten Karte: Wähle die Welt aus vier."
      },
      "guess-distance": {
        "title": "Schätze die Entfernung",
        "blurb": "Schiebe auf die Zahl der Lichtjahre bis dorthin."
      }
    },
    "other": "Weitere Herausforderungen",
    "loading": "Die Karte lädt noch; die Herausforderung beginnt, sobald sie bereit ist.",
    "failed": "Die Herausforderung konnte ihre Entfernungen nicht laden.",
    "retry": "Erneut versuchen",
    "rung": "Schritt {n} von {of}: {where}",
    "rungs": {
      "local-group": "die Lokale Gruppe",
      "galaxy": "die Milchstraße",
      "stellar": "die Nachbarschaft der Sonne",
      "sun": "das Sonnensystem"
    },
    "ask": {
      "local-group": "Welche Markierung ist unsere Galaxie, die Milchstraße?",
      "galaxy": "Welche Markierung ist die Sonne?",
      "stellar": "Welche Markierung ist die Sonne?",
      "sun": "Welche Markierung ist die Erde?"
    },
    "hints": {
      "local-group": "Unsere hat zwei kleine Begleiter dicht neben sich, die Magellanschen Wolken.",
      "galaxy": "Die Sonne ist etwa 27 000 Lichtjahre vom Schwarzen Loch im Zentrum entfernt, draußen in einem ruhigen Arm.",
      "stellar": "Die nächsten Sterne der Sonne sind lichtschwache Rote Zwerge und Alpha Centauri, 4,4 Lichtjahre entfernt.",
      "sun": "Die Erde ist die dritte Welt von der Sonne aus."
    },
    "hint": "Hinweis (kostet einen Versuch)",
    "mark": "Markierung {letter}, {where}",
    "places": {
      "tl": "oben links",
      "tc": "oben",
      "tr": "oben rechts",
      "ml": "links",
      "mc": "Mitte",
      "mr": "rechts",
      "bl": "unten links",
      "bc": "unten",
      "br": "unten rechts"
    },
    "milkyWay": "die Milchstraße",
    "sunName": "die Sonne",
    "tries": "Tipp {n} von {max}",
    "wrong": "Nicht diese: {letter} ist {name}.",
    "right": "Ja: {name}. Es geht näher heran.",
    "found": "Du hast die Erde mit {n} Tipps gefunden.",
    "lost": "Keine Tipps mehr. Die Erde war die dritte Welt von der Sonne aus.",
    "honest": "Die Markierungen sitzen dort, wo die Karte jedes Objekt zeichnet. Im Schritt Sonnensystem sind die Welten näher gezeichnet, als sie sind, wie überall in dieser Stufe.",
    "round": "Runde {n} von {of}",
    "worldAsk": "Von welcher Welt ist dieser Ausschnitt?",
    "more": "Mehr von der Karte zeigen",
    "worldRight": "Ja: {name}.",
    "worldWrong": "Nein: Es war {name}.",
    "credit": "Karte: {credit}",
    "worldPicture": "Ein Ausschnitt einer echten Karte einer Welt im Sonnensystem",
    "distAsk": "Wie weit ist {name} entfernt?",
    "slider": "Entfernung in Lichtjahren",
    "guess": "Schätzen",
    "reveal": "{name} ist {value} entfernt: Du lagst {off}.",
    "offs": {
      "hit": "innerhalb eines Viertels",
      "near": "innerhalb des Zweifachen",
      "far": "innerhalb des Fünffachen",
      "miss": "mehr als fünffach daneben"
    },
    "source": "Entfernung: {source}",
    "units": {
      "ly": "{n} Lichtjahre",
      "kly": "{n} Tausend Lichtjahre",
      "mly": "{n} Millionen Lichtjahre",
      "bly": "{n} Milliarden Lichtjahre"
    },
    "next": "Weiter",
    "scores": {
      "find-earth": "{n} von 10 Tipps",
      "which-world": "{n} von 3 Welten",
      "guess-distance": "{n} von 3 innerhalb des Zweifachen"
    },
    "shareTitle": "Space Radar: {game}",
    "share": "Ergebnis teilen",
    "copied": "Kopiert. Füge es irgendwo ein.",
    "copyFailed": "Kopieren ging nicht: Markiere den Text oben.",
    "played": "Für heute fertig. Um Mitternacht UTC kommt ein neues.",
    "streak": "{n} Tage in Folge"
  }
});
// b200-f6-learn: end
// b200-f8-xr: begin -- the gamepad and the headset (copy/en.xr.js, forge #164, #158), machine-drafted
Object.assign(COPY, {
  "pad": {
    "title": "Gamepad",
    "label": "Gamepad-Steuerung",
    "close": "Gamepad-Steuerung schließen",
    "capStickL": "Linker Stick",
    "capStickR": "Rechter Stick",
    "capTriggers": "RT · LT",
    "capA": "A · Kreuz",
    "capX": "X · Quadrat",
    "capB": "B · Kreis",
    "capY": "Y · Dreieck",
    "capDpad": "Steuerkreuz ↑ ↓",
    "capView": "Ansicht · Share",
    "turn": "Umsehen",
    "fly": "Hinein- und hinausfliegen, seitwärts gleiten",
    "speed": "Schneller, langsamer",
    "choose": "Wählen, was im Ring ist",
    "go": "Dorthin fliegen",
    "back": "Zurück",
    "ship": "Schiffsphysik an oder aus",
    "ladder": "Auf der Entfernungsleiter hinaus und hinein",
    "controls": "Diese Steuerung (auch Menü)",
    "shipToggle": "Schiffsphysik",
    "shipHow": "Du treibst weiter, wenn du loslässt. Drück einen Stick hinein, um anzuhalten.",
    "notStandard": "Dieses Gamepad sagt nicht, wo seine Tasten sind: Der linke Stick dreht die Ansicht, die Tasten werden nicht genutzt.",
    "connected": "Gamepad verbunden. Drück Y für die Steuerung.",
    "disconnected": "Gamepad getrennt.",
    "shipOn": "Schiffsphysik an: Du treibst weiter, wenn du loslässt.",
    "shipOff": "Schiffsphysik aus.",
    "nothing": "Im Ring ist nichts zum Auswählen.",
    "chooseFirst": "Wähle zuerst etwas: A nimmt, was im Ring ist.",
    "rung": "{label}, {distance}",
    "home": "Die Erde",
    "trip": "Eine Reise steuert die Kamera. Ihre eigenen Tasten sind auf dem Bildschirm."
  },
  "headset": {
    "enter": "Headset starten",
    "enterTitle": "Unter dem Himmel stehen oder die Entfernungsleiter hinauffahren, in einem VR-Headset",
    "noteTitle": "Bevor du es aufsetzt",
    "comfort": "Bewegungen sind Sprünge, kein Gleiten, und Drehungen sind Schritte von 30 Grad, damit der Horizont gerade bleibt. Setz dich oder räume den Platz um dich frei.",
    "seizure": "Einige wenige Menschen bekommen durch blinkende Lichter oder Muster Anfälle. Wenn dir schwindlig oder übel wird oder du etwas Seltsames siehst, hör auf und nimm das Headset ab.",
    "how": "Schau etwas an und drück A oder den rechten Trigger, um es zu wählen. X fliegt dorthin, B geht zurück, Y zeigt die Steuerung, wie beim Gamepad. In einem Moment spielt und pausiert A, B führt zurück zur Karte. Halte B eine Sekunde lang gedrückt, um das Headset zu verlassen.",
    "untried": "Neu und noch nicht auf einem echten Headset ausprobiert: Sag uns, was du siehst.",
    "go": "Starten",
    "cancel": "Jetzt nicht",
    "busy": "Schließe zuerst die ausgedachte Welt, Kuppel und 360 oder die Aufnahme: Jedes zeichnet sein eigenes Bild.",
    "failed": "Das Headset ist nicht gestartet.",
    "left": "Zurück auf dem Bildschirm.",
    "panelHelp": "A wählen   X hin   B zurück   Y Steuerung",
    "panelMove": "Linker Stick: herum und die Leiter entlang   Rechter Stick: drehen, hinein und hinaus",
    "panelLeave": "B halten zum Verlassen",
    "chosen": "Gewählt: {name}",
    "nothing": "Nichts direkt voraus",
    "momentHelp": "A abspielen oder pausieren   B zurück zur Karte   Y Steuerung",
    "frame": "Bild {ms} ms, {fps} pro Sekunde (Ziel: 72)",
    "lighter": "Die Bilder dauerten zu lange: Es wird weniger gezeichnet."
  }
});
// b200-f8-xr: end
// b200-f9-reach: begin -- the real recordings' panel (copy/en.sound.js, forge #163), machine-drafted
Object.assign(COPY, {
  "realSound": {
    "region": "Echte Aufnahmen von hier",
    "play": "{name} anhören",
    "stop": "Stopp",
    "hide": "Die Aufnahmen hier ausblenden",
    "sonified": "Echte Messdaten, in Klang verwandelt",
    "microphone": "Echter Klang, von einem Mikrofon",
    "playing": "Läuft: {name}. {how}.",
    "failed": "Diese Aufnahme wurde nicht geladen.",
    "names": {
      "real-voyager-plasma": "Voyager 1 im interstellaren Raum",
      "real-juno-ganymede": "Juno beim Vorbeiflug an Ganymed",
      "real-cassini-saturn": "Saturns Radiowellen",
      "real-insight-impact": "einen Meteoriteneinschlag auf dem Mars",
      "real-insight-wind": "den Wind auf dem Mars",
      "real-perseverance-dust-devil": "eine Staubhose auf dem Mars"
    }
  }
});
// b200-f9-reach: end
// b200-f7-ground: begin -- standing on another world and its sky (copy/en.ground.js, forge #146, #147), machine-drafted
Object.assign(COPY, {
  "ground": {
    "stageLabel": "Auf einer anderen Welt stehen",
    "tagGround": "Auf dem Boden · {world}",
    "tagSky": "Der Himmel · {world}",
    "kindMeasured": "gemessener Boden",
    "kindPlain": "Boden nicht gemessen",
    "kindModelled": "modelliert",
    "placeAt": "{world}, {lat}°, {lon}° Ost",
    "worlds": {
      "moon": "Mond",
      "mars": "Mars",
      "titan": "Titan",
      "europa": "Europa",
      "earth": "Erde",
      "proxima-b": "Proxima Centauri b",
      "trappist-1e": "TRAPPIST-1 e"
    },
    "measuredGround": "Gemessen: Die Höhen stammen aus dem Stereo-Geländemodell in wahrem Maßstab, der Boden ist das eigene Bild des Orbiters (seine Schatten sind die vom Tag der Aufnahme). Kein Felsbrocken und kein Krater ist erfunden.",
    "plainGround": "Der Boden hier ist nicht aus Messungen gezeichnet: eine Ebene bis zum Horizont. Der Himmel ist berechnet.",
    "modelLine": "An den Landekoordinaten: {what}. Die Ausrichtung stammt nicht aus einem Bild.",
    "timeLine": "{local} lokale Sonnenzeit · {utc} · Sonne {sun}° hoch",
    "timeLineStar": "{utc} · {star} {sun}° hoch, immer an derselben Stelle",
    "drive": "Den Rover fahren",
    "walk": "Gehen",
    "driving": "Fahren, etwa {x}-mal schneller, als der Rover fahren kann.",
    "walking": "Zu Fuß.",
    "skyOpen": "Der Himmel",
    "skyClose": "Himmel ausblenden",
    "leave": "Verlassen",
    "sources": "Quellen und Lizenzen",
    "padLabel": "Gehen: den Daumen in die gewünschte Richtung schieben",
    "keys": "W A S D oder die Pfeiltasten zum Gehen, Q und E zum Drehen, R und F zum Auf- und Abblicken, Shift zum Laufen, + und - zum Zoomen, Esc zum Verlassen.",
    "padDrive": "Fahren: den Daumen nach oben schieben zum Fahren, nach unten zum Zurücksetzen, zur Seite zum Lenken",
    "keysDrive": "W oder Pfeil hoch zum Fahren, S oder runter zum Zurücksetzen, A und D oder die seitlichen Pfeile zum Lenken, R und F zum Auf- und Abblicken, Shift für Tempo, Esc zum Verlassen.",
    "howtoKeys": "Du fährst. W oder ↑ vorwärts, S oder ↓ zurück, A und D oder ← und → lenken. Ziehen, um dich umzusehen.",
    "howtoTouch": "Du fährst. Das runde Feld nach oben schieben zum Fahren, nach unten zurück, zur Seite zum Lenken. Den Himmel ziehen, um dich umzusehen.",
    "driveHint": "Dieser Rover lässt sich fahren: „Den Rover fahren“ drücken.",
    "tripDriveTitle": "Die Reise hier verlassen und diesen Rover fahren",
    "skyTitle": "Dieser Himmel",
    "poleStar": "Polarstern: {name}, {sep}° vom Pol entfernt (Größenklasse {mag}).",
    "noPoleStar": "Kein Stern heller als Größenklasse 4,5 innerhalb von 10° um den Pol dieser Welt.",
    "unnamedStar": "ein Stern ohne gebräuchlichen Namen",
    "poleLabel": "{name} (Polarstern)",
    "rises": "{name} geht um {local} lokaler Sonnenzeit auf ({utc}).",
    "sets": "{name} geht um {local} lokaler Sonnenzeit unter ({utc}).",
    "neverSets": "{name} geht von hier aus weder auf noch unter, sondern steht immer im selben Teil des Himmels.",
    "notToday": "{name} geht im durchsuchten Zeitraum weder auf noch unter.",
    "transit": "{front} zieht um {local} lokaler Sonnenzeit ({utc}) {s} Sekunden lang vor der Sonnenscheibe vorbei.",
    "noTransit": "Von hier aus zieht in den nächsten {days} Sols weder Phobos noch Deimos vor der Sonne vorbei.",
    "working": "Auf- und Untergänge werden berechnet…",
    "earthNow": "Die Erde: {alt}° hoch, Richtung {az}°, zu {lit} % beleuchtet, Größenklasse {mag}.",
    "airNotes": {
      "mars": "Gemessene Farben: der Taghimmel aus dem Echtfarbenpanorama von Spirit (PIA07882), der blaue Sonnenuntergang aus der Aufnahme von Curiosity im Gale-Krater (PIA19400).",
      "moon": "Keine Luft, daher ist der Himmel auch mittags schwarz. Ein echtes Auge, geblendet vom sonnenbeschienenen Boden, sähe nur wenige dieser Sterne.",
      "europa": "Keine Luft, daher ist der Himmel auch mittags schwarz. Jupiter steht reglos am Himmel der Seite, die ihm zugewandt ist.",
      "titan": "Farbe zur Veranschaulichung: Der orange Dunst verbirgt die Sterne und Saturn vor dem Auge; sie sind schwach dort gezeichnet, wo sie stehen.",
      "earth": "",
      "proxima-b": "Modelliert: Für Proxima b wird angenommen, dass er seinem Stern immer dieselbe Seite zuwendet, wie seine Entdecker erwarten (Anglada-Escudé et al. 2016); die Neigung seiner Bahn und wo er und Proxima d auf ihren Bahnen stehen, sind nicht bekannt und daher angenommen. Die Farbe des Himmels dient der Veranschaulichung: Niemand weiß, ob es dort Luft gibt. Alpha Centauri A und B stehen an ihren wirklichen Orten; die übrigen Sterne sind so gezeichnet, wie die Sonne sie sieht.",
      "trappist-1e": "Modelliert: Für TRAPPIST-1 e wird angenommen, dass er seinem Stern immer dieselbe Seite zuwendet (Gillon et al. 2017); seine Schwesterplaneten stehen dort, wo ihre gemessenen Transitzeiten sie hinsetzen, auf Kreisbahnen in einer Ebene, die auf eine angenommene Weise um unsere Sichtlinie gedreht ist. Die Farbe des Himmels dient der Veranschaulichung: Niemand weiß, ob es dort Luft gibt. Die übrigen Sterne sind so gezeichnet, wie die Sonne sie sieht."
    },
    "parentNote": "Dieser Mond wendet seinem Planeten immer dieselbe Seite zu, deshalb geht der Planet weder auf noch unter.",
    "starNote": "Für diesen Planeten wird angenommen, dass er seinem Stern immer dieselbe Seite zuwendet, deshalb geht der Stern weder auf noch unter.",
    "discNote": "Die Sonne, die Erde, Phobos und die anderen ausgedehnten Körper sind Scheiben in ihrer wahren Größe und Phase, in schlichten Farben, nicht ihre Karten oder Formen.",
    "frameNote": "Rotation: der Bericht IAU WGCCRE 2015 (Archinal et al. 2018). Positionen: die eigene Ephemeride der App.",
    "compass": {
      "N": "N",
      "E": "O",
      "S": "S",
      "W": "W"
    },
    "bodies": {
      "sun": "Die Sonne",
      "mercury": "Merkur",
      "venus": "Venus",
      "earth": "Die Erde",
      "moon": "Der Mond",
      "mars": "Mars",
      "phobos": "Phobos",
      "deimos": "Deimos",
      "jupiter": "Jupiter",
      "io": "Io",
      "europa": "Europa",
      "ganymede": "Ganymed",
      "callisto": "Kallisto",
      "saturn": "Saturn",
      "titan": "Titan",
      "uranus": "Uranus",
      "neptune": "Neptun",
      "proxima": "Proxima Centauri",
      "proxima-d": "Proxima d",
      "alpha-cen-a": "Alpha Centauri A",
      "alpha-cen-b": "Alpha Centauri B",
      "trappist-1": "TRAPPIST-1",
      "trappist-1b": "TRAPPIST-1 b",
      "trappist-1c": "TRAPPIST-1 c",
      "trappist-1d": "TRAPPIST-1 d",
      "trappist-1f": "TRAPPIST-1 f",
      "trappist-1g": "TRAPPIST-1 g",
      "trappist-1h": "TRAPPIST-1 h"
    },
    "earthAndMoon": "Die Erde und der Mond",
    "nightOpened": "Hier ist gerade Nacht, deshalb steht die Uhr auf {local} Ortszeit (Sonnenzeit), die Sonne {sun}° hoch. Mit der Uhr geht es zurück zu jetzt.",
    "unknownGround": "Für diesen Ort gibt es noch kein Geländemodell.",
    "unknownSky": "An diesem Ort kann man auf dieser Karte noch nicht stehen. Möglich sind der Mond, der Mars, Titan, Europa, Proxima b und TRAPPIST-1 e."
  }
});
// b200-f7-ground: end
// b200-c3-learn: begin -- the Fengyun-1C Moment (copy/en.moments.fengyun.js and its shelf card, forge #153), machine-drafted
COPY.momentShelf.cards['fengyun-1c'] = {
  "title": "2007: Fengyun-1C",
  "when": "11. Januar 2007 bis heute",
  "blurb": "Eine chinesische Rakete zerstört einen alten Wettersatelliten in 865 km Höhe, und seine 3 531 katalogisierten Trümmer breiten sich von einem Punkt zu einer Schale um die Erde aus, erzählt von einer Stimme."
};
COPY.momentStories['fengyun-1c'] = {
  "title": "2007: Fengyun-1C",
  "blurb": "Eine chinesische Rakete zerstört einen alten Wettersatelliten in 865 km Höhe, und seine Trümmer breiten sich von einem Punkt zu einer Schale um die Erde aus, die bis heute da ist.",
  "chBefore": "Fengyun-1C",
  "chHit": "Der Test",
  "chRing": "Ein Ring",
  "chMonths": "Zwei Monate",
  "chYear": "Das erste Jahr",
  "chShell": "Eine Schale",
  "chToday": "Heute",
  "v1a": "Der Abend des 11. Januar 2007. Fengyun-1C, ein ausgemusterter chinesischer Wettersatellit von 960 kg, umkreist die Erde über die Pole, 845 bis 865 km hoch.",
  "v1b": "Eine Rakete, gestartet bei Xichang, steigt ihm entgegen. Ihre Bahn wurde nie veröffentlicht, darum ist sie nicht gezeichnet.",
  "v2a": "22:26 UTC: Der Abfangkörper trifft den Satelliten frontal, bei einer Annäherungsgeschwindigkeit von etwa 8 km/s, und zerbricht ihn in Tausende Teile.",
  "v2b": "Jedes Teil fliegt etwas schneller oder langsamer weiter als die anderen, also jedes auf einer eigenen Bahn.",
  "v3a": "Eine höhere Bahn braucht länger für eine Runde. Runde um Runde ziehen sich die Teile entlang der alten Bahn auseinander, und nach Tagen schließen sie sich zu einem Ring.",
  "v4a": "Die Abplattung der Erde dreht die Ebene jeder Bahn, für jede Höhe und Neigung etwas schneller oder langsamer, und so fächert sich der Ring auf.",
  "v4b": "Zwei Monate nach dem Test waren mehr als 1 200 Teile katalogisiert, und fast 400 weitere wurden verfolgt, berichteten die Orbital Debris Quarterly News der NASA.",
  "v5a": "Ende 2007 enthielt der Katalog 2 317 Teile, und erst 22 waren zurückgefallen. Die NASA schätzte mindestens 150 000 Teile von einem Zentimeter oder mehr, zu klein, um sie zu verfolgen.",
  "v6a": "Jahr für Jahr verteilen sich die Ebenen ganz herum. Im Januar 2013 ist die Wolke eine Schale um die Erde: 3 378 Teile katalogisiert, 3 076 noch im Orbit.",
  "v6b": "Satelliten müssen ihnen ausweichen. Die Internationale Raumstation wich im Januar 2012 einem davon aus.",
  "v7a": "Heute enthält der Katalog 3 531 Teile von Fengyun-1C, und 2 310 sind noch oben, fast zwanzig Jahre danach. Am 10. November 2021 wich die Station erneut einem aus.",
  "v7b": "Die Zahlen sind gemessen. Das Bild ist ein Modell: die heutigen Überlebenden auf ihren heutigen Bahnen, zurückverteilt auf den Augenblick des Tests.",
  "pathSat": "die Bahn von Fengyun-1C, 845 mal 865 km bei 98,6 Grad (NASA ODQN, April 2007), als Kegelschnitt; wo auf ihr der Satellit getroffen wurde, ist illustrativ",
  "cloudNote": "Die Teile sind die 2 310, die der Katalog noch führt, auf den Bahnen, die er heute angibt, von einem Punkt aus durch ein Modell verteilt (Zweikörperbewegung und die Drift durch die Abplattung der Erde); herabgefallene Teile sind nicht gezeichnet, und die Zahlen in den Untertiteln sind gemessen. Beim Test beginnt jedes Stück an seinem heutigen tiefsten Punkt, deshalb beginnt die Wolke als Linie unter dem Satelliten und nicht als Punkt: Die Luftreibung hat seit 2007 viele Bahnen abgesenkt.",
  "drawnNote": "Zur Veranschaulichung: Fengyun-1C ist eine Ringmarke und jedes Stück ein Punkt gleicher Größe, beides nicht maßstäblich; der Treffer selbst wird nicht gezeichnet.",
  "footMore": "Mehr",
  "footLess": "Weniger",
  "srcOdqn07": "NASA Orbital Debris Quarterly News 11(2), April 2007: der Satellit, seine Bahn, die ersten Zahlen",
  "srcOdqn08": "NASA Orbital Debris Quarterly News 12(1), Januar 2008: die Zahl Ende 2007",
  "srcOdqn13": "NASA Orbital Debris Quarterly News 17(1), Januar 2013: katalogisiert, verglüht und noch im Orbit",
  "srcOdqn14": "NASA Orbital Debris Quarterly News 18(1), Januar 2014: das Ausweichmanöver der Station im Januar 2012",
  "srcOdqn22": "NASA Orbital Debris Quarterly News 26(1), März 2022: das Ausweichmanöver der Station am 10. November 2021",
  "srcCelestrak": "CelesTrak, Chinese ASAT test: der wahrscheinlichste Zeitpunkt des Ereignisses, 22:26:10 UTC",
  "srcSatcat": "CelesTrak-Satellitenkatalog (SATCAT), abgerufen am 2026-11-07: die heutige Zahl und die Bahn jedes Teils",
  "srcWiki": "Wikipedia, 2007 Chinese anti-satellite missile test: die Annäherungsgeschwindigkeit"
};
// b200-c3-learn: end
// research train (ops): the Iridium-Cosmos Moment: begin -- copy/en.moments.iridium.js and its shelf card (forge #561), machine-drafted
COPY.momentShelf.cards['iridium-cosmos-2009'] = {
  "title": "2009: Iridium 33 und Kosmos 2251",
  "when": "10. Februar 2009 bis heute",
  "blurb": "Ein arbeitender Telefonsatellit und ein toter russischer stoßen 789 km über Sibirien zusammen, und ihre 2 370 katalogisierten Trümmer werden zu zwei Wolken um die Erde."
};
COPY.momentStories['iridium-cosmos-2009'] = {
  "title": "2009: Iridium 33 und Kosmos 2251",
  "blurb": "Zwei Satelliten treffen sich zufällig 789 km über Sibirien, und jeder wird zu einer Wolke aus Trümmern, die noch heute die Erde umkreist.",
  "chBefore": "Zwei Satelliten",
  "chClose": "Die Annäherung",
  "chHit": "Der Zusammenstoß",
  "chRing": "Zwei Ringe",
  "chDays": "Tage",
  "chFan": "Aufgefächert",
  "chShell": "Drei Jahre später",
  "chToday": "Heute",
  "c1a": "10. Februar 2009, eine Viertelstunde vorher. Iridium 33, ein arbeitender Satellit des Iridium-Telefonnetzes, 556 kg, fliegt in etwa 789 km Höhe nach Norden über die Arktis.",
  "c1b": "Kosmos 2251, ein russischer Militärsatellit von 900 kg, fliegt nach Süden auf einer um 74 Grad geneigten Bahn. Er war seit 1995 außer Dienst und hatte kein Triebwerk, um auszuweichen.",
  "c2a": "Ihre Wege kreuzen sich über der Halbinsel Taimyr in Sibirien. Die Vorhersage von CelesTrak an diesem Tag sagte einen Abstand von 584 m voraus, und das war nicht der knappste Vorbeiflug auf ihrer Liste.",
  "c2b": "Das ist die Form der Iridium-Familie in echter Größe: ein Körper von 3,1 m Länge mit Flügeln von 9,4 m Spannweite. Von Kosmos 2251 gibt es hier kein Modell; von Weitem ist er eine Markierung mit Ring.",
  "c3a": "16:55:59 UTC: Sie treffen fast im rechten Winkel aufeinander, mit etwa 11,7 km/s, und beide zerbrechen.",
  "c4a": "Zwei Wolken, nicht eine: Die Trümmer jedes Satelliten bleiben nahe seiner eigenen Bahn, so entstehen zwei Ringe, die sich dort kreuzen, wo sich die Satelliten trafen.",
  "c5a": "Ein höheres Trümmerstück braucht länger für eine Runde. Runde um Runde zieht sich jede Wolke entlang ihrer Bahn auseinander.",
  "c6a": "Die Abplattung der Erde dreht jede Bahnebene in einem Tempo, das von Höhe und Neigung abhängt. Die Trümmer von Kosmos 2251, um 74 Grad geneigt, fächern sich etwa viermal schneller auf als die des polaren Iridium.",
  "c7a": "Am 22. Juni 2012 zählte CelesTrak 598 Trümmer von Iridium 33, 93 davon schon abgestürzt, und 1 603 von Kosmos 2251, 222 abgestürzt.",
  "c8a": "Heute enthält der Katalog 656 Trümmer von Iridium 33 und 1 714 von Kosmos 2251; 115 und 604 sind noch im Orbit, mehr als siebzehn Jahre danach.",
  "c8b": "Die Zahlen sind gemessen. Das Bild ist ein Modell: die Überlebenden von heute auf ihren heutigen Bahnen, zurückgerechnet bis zum Moment des Zusammenstoßes.",
  "pathIridium": "Iridium 33 als Kreis in 789 km Höhe (NASA ODQN 13(2)), um 86,4 Grad geneigt und nach Norden (CelesTrak), durch einen von uns gewählten Punkt auf der Halbinsel Taimyr; seine wirkliche Bahn lag etwa 15 km davon entfernt",
  "pathKosmos": "Kosmos 2251 als Kreis in derselben Höhe, um 74,0 Grad geneigt und nach Süden, durch denselben Punkt: Die beiden treffen sich unter 101,5 Grad mit 11,55 km/s, nahe den veröffentlichten 11,7",
  "cloudNote": "Die Trümmer sind die 115 von Iridium 33 und die 604 von Kosmos 2251, die der Katalog noch führt, auf den Bahnen, die er heute angibt, vom Punkt des Zusammenstoßes aus durch ein Modell verteilt (Zweikörperbewegung und die Drift durch die Abplattung der Erde); abgestürzte Trümmer werden nicht gezeichnet, und die Zahlen in den Untertiteln sind gemessen. Im Moment des Zusammenstoßes beginnt jedes Stück an seinem eigenen heutigen tiefsten Punkt, daher beginnt jede Wolke als kurze Linie und nicht als Punkt: Der Luftwiderstand hat seit 2009 viele Bahnen gesenkt.",
  "drawnNote": "Veranschaulichung: Iridium 33 trägt die Form der Iridium-Familie (der Körper der ersten Satelliten sah anders aus), Kosmos 2251 ist eine Markierung mit Ring und jedes Trümmerstück ein Punkt gleicher Größe; der Zusammenstoß selbst wird nicht gezeichnet.",
  "drawnNoteLamp": "Veranschaulichung: Der Zusammenstoß geschah im Erdschatten, deshalb wird Iridium 33 von einer Lampe beleuchtet, damit man ihn sieht; er trägt die Form der Iridium-Familie (der Körper der ersten Satelliten sah anders aus), Kosmos 2251 ist eine Markierung mit Ring und jedes Trümmerstück ein Punkt gleicher Größe; der Zusammenstoß selbst wird nicht gezeichnet.",
  "footMore": "Mehr",
  "footLess": "Weniger",
  "srcOdqn09": "NASA Orbital Debris Quarterly News 13(2), April 2009: der Zusammenstoß und seine Höhe",
  "srcCelestrak": "CelesTrak, Iridium 33/Cosmos 2251 Collision: die Sekunde, die Flugrichtung beider, die Massen, der vorhergesagte Abstand, die Zahlen von 2012",
  "srcJsr": "Jonathan’s Space Report 606: die Halbinsel Taimyr, und Kosmos 2251 seit 1995 außer Dienst und ohne Triebwerk",
  "srcSatcat": "Satellitenkatalog von CelesTrak (SATCAT), abgerufen am 2026-11-23: die heutigen Zahlen und die Bahn jedes Trümmerstücks",
  "srcWiki": "Wikipedia, Satellitenkollision 2009: die Annäherungsgeschwindigkeit von etwa 11,7 km/s"
};
// research train (ops): the Iridium-Cosmos Moment: end
// b200-c2-deep: begin -- the 3D stars over deep time, the variable stars worth going out for, the black holes against the EHT's pictures and the cards in the trips' voice (copy/en.deep.js, forge #141, #142, #149, #151), machine-drafted
Object.assign(COPY, {
  "depthNote": { "modelled": "Tiefe modelliert: nur die Entfernungen der Sterne sind gemessen." },
  "starDeep": {
    "moved": "Die Sterne von {year}: jeder um seine eigene gemessene Bewegung versetzt (Hipparcos und Gaia, über HYG); sie so lange geradlinig fortzuschreiben, ist modelliert.",
    "hidden": "Sterne ohne gemessene Bewegung werden so weit von heute nicht gezeichnet.",
    "noPluto": "Pluto und seine Monde werden so weit von heute nicht gezeichnet: Ihre Ephemeride (astronomy-engine) hat nur für die Jahre 0 bis 4000 eine Tabelle.",
    "selected": "{name} ist dann {d} Lichtjahre von der Sonne entfernt (modelliert); Steckbrief und Beschriftung nennen den heutigen Wert, {today}."
  },
  "varEvents": {
    "min": "{name} im Minimum",
    "max": "{name} nahe seiner größten Helligkeit",
    "minLine": "Bis Größenklasse {mag}, {alt}° hoch im {dir}.",
    "maxLine": "Etwa Größenklasse {mag}, {alt}° hoch im {dir}.",
    "minClass": "Aus seinen gemessenen Minima (Kreiner 2004) mit seiner Periode fortgeschrieben: etwa auf die Viertelstunde genau.",
    "maxClass": "Modelliert aus Periode und Epoche des Katalogs: Die Maxima eines Mira-Sterns kommen Wochen zu früh oder zu spät.",
    "aria": "{title}, {when}. {line}"
  },
  "holeCompare": {
    "fromEarth": "Von der Erde aus",
    "fromEarthTitle": "Auf die Linie vom Loch zur Erde stellen, Norden oben und Osten links, wie die EHT-Bilder gedruckt werden",
    "compare": "Mit dem EHT-Bild vergleichen",
    "compareTitle": "Das Bild des Event Horizon Telescope neben dem gezeichneten Loch zeigen, beide von der Erde aus mit Norden oben",
    "hide": "EHT-Bild ausblenden",
    "caption": "EHT, {date}",
    "orient": "Norden oben, Osten links, wie das Loch jetzt gezeichnet ist.",
    "credit": "Bilder: EHT Collaboration, CC BY 4.0.",
    "source": "Quelle",
    "alt": "Das Bild des Event Horizon Telescope von {name}, {date}: ein oranger Lichtring um ein dunkles Zentrum.",
    "brightest": "Von der Erde aus mit Norden oben ist der gezeichnete Ring bei einem Positionswinkel von etwa {ours}° am hellsten (an der Zeichnung gemessen); das EHT-Bild vom {date} ist bei etwa {theirs}° am hellsten.",
    "approx": {
      "m87-star": "Abgestimmt: Die Neigung (17° zu unserer Sichtlinie) und der Winkel des Jets am Himmel (288°) sind gemessen (Walker et al. 2018), und da der Fluss im Uhrzeigersinn dreht (EHT 2019, Teil V), liegt die herankommende, durch ihre Bewegung aufgehellte Seite im Süden. In linearer Helligkeit um den Ring gemessen ist unsere helle Seite etwa 2,5-mal so hell wie die schwache (2,1, auf die 20 µas des EHT verwaschen); ihre 2,7 im Jahr 2017 und 4,2 im Jahr 2018, unsere passt also zu 2017. Genähert: Das Licht wird wie um ein nicht rotierendes Loch verfolgt, und das Gas ist eine dünne Scheibe auf Kreisbahnen statt des heißen, dicken Flusses der EHT-Modelle. Ihr heller Fleck wanderte in einem Jahr um etwa 30°; unserer wandert nicht.",
      "sgr-a-star": "Abgestimmt: aus 30° zu seiner Achse gesehen, wie die am besten passenden Modelle von EHT 2022, Teil V, im Uhrzeigersinn drehend wie die GRAVITY-Flares. Gewählt: wohin die Achse am Himmel zeigt, was niemand gemessen hat; sie ist so gedreht, dass die hellere Seite dort liegt, wo das EHT-Bild am hellsten ist. Genähert: Das Licht wird um ein nicht rotierendes Loch und eine dünne Scheibe verfolgt; das EHT-Bild ist ein Mittel über eine Nacht eines Flusses, der sich binnen Minuten ändert, und seine drei hellen Knoten sind nicht alle echt, sagen seine Macher. Unsere helle Seite ist etwa fünfmal so hell wie die schwache (4,5 auf die 20 µas des EHT verwaschen), ihre 1,7: Bei 30° hellen die Kreisbahnen die nahe Seite viel stärker auf, als das nächtliche Mittel des EHT zeigt."
    }
  },
  "cardVoice": {
    "readTitle": "Diesen Steckbrief vorlesen: der zitierte Wikipedia-Text in der synthetischen Stimme der Reisen",
    "credit": "Stimme: Kokoro-82M (af_heart), eine synthetische Stimme, Apache-2.0; die Worte sind die der Wikipedia (CC BY-SA 4.0)."
  }
});
// b200-c2-deep: end

// b200-s1-fixes: begin -- the long mission clock's units (copy/en.moments.js momentPlayer metYears, metDays), machine-drafted
COPY.momentPlayer.metYears = "{y} J. {d} T.";
COPY.momentPlayer.metDays = "{d} T.";
COPY.truth.exoPacked = "unsere gepackte Kopie vom {date}"; // forge #88: which list an exoplanet came from
COPY.truth.exoLive = "die Liste des Archivs, abgerufen am {date}";
// b200-s1-fixes: end
// b200-f10-stars3d: begin -- the 3D star map's AT-HYG tier (copy/en.startiers.js, forge #140), machine-drafted
Object.assign(COPY, {
  "starTiers": {
    "unnamed": "Ein unbenannter Stern (AT-HYG {n})",
    "cite": "AT-HYG v4.0 (CC BY-SA 4.0, David Nash): Ort und Helligkeit aus Tycho-2, Entfernung aus {dist}",
    "from": {
      "gaia-dr3": "Gaia DR3",
      "gaia-dr2": "Gaia DR2",
      "hipparcos": "Hipparcos",
      "gliese": "dem Gliese-Katalog",
      "other": "einem älteren Katalog"
    },
    "error": "Entfernung auf etwa ±{pct} % genau (Parallaxe durch ihren Fehler etwa {poe}): modelliert aus dem typischen Fehler der Mission bei dieser Helligkeit ({mas} Millibogensekunden), weil AT-HYG den eigenen Fehler dieses Sterns nicht enthält",
    "noError": "AT-HYG nennt für diese Entfernung keinen Fehler",
    "guess": "Diese Entfernung ist eine Schätzung: Jenseits von 3 kpc (etwa 10 000 Lichtjahre) ist eine Parallaxe nur wenige Zehntel Millibogensekunden groß, und der eigene Fehler des Sterns fehlt in AT-HYG, das nur Parallaxen behält, die größer als ihr Fehler sind",
    "lineHyg": "Sterne in 3D: die 109 389 von HYG.",
    "lineAthyg": "Sterne in 3D: die 109 389 von HYG und {n} Millionen von AT-HYG, auf einer Sprosse der Leiter rund um die Kamera geladen (bis zu {k} Millionen auf einmal) und bis zur Größenklasse {lim} von der Kamera aus gezeichnet, schwächer als ein Auge sieht, zum Ende hin verblassend.",
    "shell": "Auf der Bühne einer Welt sind die 3D-Sterne nur die von HYG: {n} AT-HYG-Sterne der Größenklasse 7,5 oder heller, von der Sonne aus gesehen, werden dort nicht gezeichnet.",
    "why": {
      "low": "Niedrige Qualität zeichnet nur HYG.",
      "latched": "Die Bildrate war niedrig: nur HYG.",
      "saver": "Datensparmodus: nur HYG.",
      "none": ""
    },
    "gaiaHeld": "Gaia DR3 ist keine Stufe: Die ESA gibt die Daten ihres Archivs nur für nichtkommerzielle Nutzung frei (CC BY-NC 3.0 IGO).",
    "farTime": "Die AT-HYG-Sterne werden nur zum heutigen Datum gezeichnet: Die Ansicht ferner Zeiten nutzt nur HYG."
  }
});
// b200-f10-stars3d: end
// b200-s4a-look: begin -- how a world is drawn (its card's note), the Earth in a card's breadcrumb and our missions' event titles in the date field (copy/en.js worldView, sky.bodies; copy/en.find.js dateJump.eventTitles; 2.0.0 look finding 8) and what a tap no figure of another sky reaches says (copy/en.later.js skyLore; finding 10), machine-drafted
COPY.worldView.nearer = "Die Richtung von {name} stimmt; gezeichnet ist der Körper aber näher und größer als in Wirklichkeit, damit du ihn findest.";
COPY.worldView.asIs = "Ort und Größe von {name} sind so gezeichnet, wie sie sind.";
COPY.sky.bodies.earth = "Erde";
COPY.dateJump.eventTitles = {
  "Into orbit round Mars": "In die Umlaufbahn um den Mars",
  "Into orbit round Venus": "In die Umlaufbahn um die Venus",
  "Radar mapping begins": "Die Radarkartierung beginnt",
  "Aerobraking": "Aerobraking",
  "First flyby of Venus": "Erster Vorbeiflug an der Venus",
  "Second flyby of Venus": "Zweiter Vorbeiflug an der Venus",
  "First flyby of Mercury": "Erster Vorbeiflug an Merkur",
  "Second flyby of Mercury": "Zweiter Vorbeiflug an Merkur",
  "Third flyby of Mercury": "Dritter Vorbeiflug an Merkur",
  "Into orbit round Mercury": "In die Umlaufbahn um Merkur",
  "Down on Mercury": "Auf Merkur niedergegangen",
  "Over the Sun's south pole": "Über dem Südpol der Sonne",
  "Over the Sun's north pole": "Über dem Nordpol der Sonne",
  "Contact lost": "Kontakt verloren",
  "Past asteroid Braille": "Am Asteroiden Braille vorbei",
  "Past comet Borrelly": "Am Kometen Borrelly vorbei",
  "Switched off": "Abgeschaltet",
  "Down on the Moon": "Auf dem Mond niedergegangen",
  "Leaves the Moon": "Verlässt den Mond",
  "Mission ended": "Mission beendet",
  "Launch": "Start",
  "Closest to Jupiter": "Jupiter am nächsten",
  "Closest to Saturn": "Saturn am nächsten",
  "The Pale Blue Dot": "Der blassblaue Punkt",
  "The most distant thing we made": "Das fernste Ding, das wir gebaut haben",
  "The termination shock": "Der Terminationsschock",
  "Into interstellar space": "In den interstellaren Raum",
  "Closest to Uranus": "Uranus am nächsten",
  "Closest to Neptune": "Neptun am nächsten",
  "Jupiter's push": "Schwung von Jupiter",
  "Saturn's orbit": "Die Saturnbahn",
  "Closest to Pluto": "Pluto am nächsten",
  "Arrokoth": "Arrokoth",
  "The first full-colour pictures": "Die ersten Farbbilder",
  "The first big batch of data": "Der erste große Datensatz",
  "Back past Earth": "Wieder an der Erde vorbei",
  "Into orbit round Jupiter": "In die Umlaufbahn um Jupiter",
  "Past Venus": "An der Venus vorbei",
  "Past Venus again": "Noch einmal an der Venus vorbei",
  "Past Jupiter": "An Jupiter vorbei",
  "Arrival at Saturn": "Ankunft am Saturn",
  "Huygens let go": "Huygens wird abgetrennt",
  "Huygens lands on Titan": "Huygens landet auf Titan",
  "Earth, seen from Saturn": "Die Erde, vom Saturn aus gesehen",
  "The Grand Finale begins": "Das Große Finale beginnt",
  "Into Saturn": "In den Saturn",
  "Out of the shuttle": "Aus dem Shuttle",
  "The first asteroid visit": "Der erste Besuch bei einem Asteroiden",
  "Past Earth a second time": "Ein zweites Mal an der Erde vorbei",
  "Ida and its moon": "Ida und ihr Mond",
  "Into Jupiter": "In den Jupiter",
  "Past Mars": "Am Mars vorbei",
  "Into orbit round Vesta": "In die Umlaufbahn um Vesta",
  "Leaving Vesta": "Abschied von Vesta",
  "Into orbit round Ceres": "In die Umlaufbahn um Ceres",
  "The last contact": "Der letzte Kontakt",
  "Into the asteroid belt": "In den Asteroidengürtel",
  "Past the farthest planet": "Am fernsten Planeten vorbei",
  "The last signal": "Das letzte Signal",
  "The first craft at Saturn": "Die erste Sonde am Saturn",
  "Past the orbit of Neptune": "Über die Neptunbahn hinaus",
  "Arrival at L2": "Ankunft an L2",
  "The first pictures": "Die ersten Bilder",
  "Into orbit round the Moon": "In die Mondumlaufbahn",
  "The Eagle has landed": "Eagle ist gelandet",
  "One small step": "Ein kleiner Schritt",
  "Leaving the Moon": "Abflug vom Mond",
  "Splashdown": "Wasserung",
  "Apollo 8 leaves for the Moon": "Apollo 8 bricht zum Mond auf",
  "Apollo 11 leaves for the Moon": "Apollo 11 bricht zum Mond auf",
  "Apollo 17, at night": "Apollo 17, bei Nacht",
  "Flying again": "Wieder im Flug",
  "Hubble goes up": "Hubble fliegt hinauf",
  "The last Shuttle from 39B": "Das letzte Shuttle von 39B",
  "Past Mathilde": "An Mathilde vorbei",
  "A first pass of Eros": "Ein erster Vorbeiflug an Eros",
  "Into orbit round Eros": "In die Umlaufbahn um Eros",
  "Down on Eros": "Gelandet auf Eros",
  "Through the coma of Wild 2": "Durch die Koma von Wild 2",
  "The capsule lands": "Die Kapsel landet",
  "Past Tempel 1": "An Tempel 1 vorbei",
  "The impact": "Der Einschlag",
  "Earth and Moon flyby": "Vorbeiflug an Erde und Mond",
  "Past Hartley 2": "An Hartley 2 vorbei",
  "The course correction": "Die Kurskorrektur",
  "Let go": "Abgetrennt",
  "Europa and Io, on the way in": "Europa und Io, auf dem Weg hinein",
  "Into Jupiter’s air": "In die Lufthülle des Jupiter",
  "Landing in Jezero": "Landung im Jezero-Krater",
  "The first flight": "Der erste Flug",
  "The first rock core": "Der erste Bohrkern",
  "Two become one": "Aus zwei wird eins",
  "People move in": "Menschen ziehen ein",
  "The last shuttle sets off": "Das letzte Shuttle startet",
  "Discovered": "Entdeckt",
  "Past Earth": "An der Erde vorbei",
};
// 2.0.0 look finding 10: a tap no figure of another people's sky reaches (copy/en.later.js skyLore)
COPY.skyLore.notHereTitle = "Keine Figur des {culture} Himmels hier";
COPY.skyLore.notHere = "Wo du getippt hast, ist keine Figur des {culture} Himmels gezeichnet. Die nächste ist {name}, {deg}° entfernt.";
COPY.skyLore.notHereNone = "Wo du getippt hast, ist keine Figur des {culture} Himmels gezeichnet.";
COPY.skyLore.nearest = "Die Geschichte von {name}";
// b200-s4a-look: end

// redesign 2026-11-10: begin -- machine-drafted: the Games link of the explore panel (copy/en.js games), the rail's
// email updates (rail.subscribe), their popover and the row under Coming up (copy/en.subscribe.js emailUpdates;
// comingUp is the old subscribe.heading, moved)
COPY.rail.subscribe = "E-Mail-Neuigkeiten";
COPY.rail.coffee = "Spendiere uns einen Kaffee";
COPY.rail.coffeeLabel = "Space Radar auf Buy Me a Coffee unterstützen";
COPY.games = {"label": "Spiele", "title": "Weltraumspiele des Space-Radar-Teams (öffnet in einem neuen Tab)", "href": "https://games.spaceradar.ai/"};
COPY.emailUpdates = {
  "title": "Kostenlose Neuigkeiten per E-Mail",
  "text": "Wähle, worüber du hören willst. Nichts wird gesendet, bevor du bestätigst.",
  "pick": "Wähle mindestens eine",
  "news": "Space-Radar-Neuigkeiten",
  "journal": "Das Journal",
  "games": "Weltraumspiele",
  "sky": "Himmelsalarme",
  "models": "Space-Radar-Modelle",
  "video": "Space-Radar-Videos",
  "email": "E-Mail-Adresse",
  "placeholder": "du@example.org",
  "button": "Abonnieren",
  "sending": "Wird gesendet…",
  "retry": "Erneut versuchen",
  "check": "Sieh in dein Postfach: Wir haben einen Link an {email} geschickt. Nichts wird gesendet, bevor du ihn anklickst.",
  "invalidEmail": "Diese Adresse sieht nicht richtig aus.",
  "rateLimited": "Zu viele Versuche von hier. Versuche es in ein paar Minuten erneut.",
  "busy": "Heute gibt es viele Anmeldungen. Bitte versuche es morgen erneut.",
  "sendFailed": "Wir konnten die E-Mail nicht senden. Bitte versuche es später erneut.",
  "invalidLists": "Wähle mindestens eine Liste.",
  "other": "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
  "unreachable": "Der Server war nicht erreichbar.",
  "privacy": "Wir speichern deine Adresse und die gewählten Listen, sonst nichts. Keine Zählpixel, keine umgeschriebenen Links. Jede E-Mail hat eine Abmeldung mit einem Klick.",
  "privacyLink": "Datenschutz",
  "honeypot": "Dieses Feld leer lassen",
  "close": "Schließen",
  "comingUp": "Was kommt, per E-Mail",
  "skyButton": "Himmelsalarme erhalten"
};
// redesign 2026-11-10: end

// internal #442: begin -- the seven sections the checker did not count (it read a hand-kept list of English files): moon cards, nebula and Carina/SMC texts, confidence, share views and presets
COPY.klass.moon = "Mond";
COPY.klassFar.candidate = "Zwergplanet-Kandidat";
COPY.templates.asteroid.leadCandidate = "{name} ist ein großes Objekt jenseits des Neptun, das ein Zwergplanet sein könnte; die IAU hat darüber noch nicht entschieden";
COPY.momentStories["curiosity-edl"] = {
  "title": "Curiosity: sieben Minuten bis zum Mars",
  "blurb": "6. August 2012: das Mars Science Laboratory von der Oberkante der Marsatmosphäre bis zum Gale-Krater: der Hitzeschild, der Fallschirm, der Raketenrucksack und der Sky Crane, nach der eigenen Uhr des JPL.",
  "chEntry": "Die Atmosphäre",
  "chHeat": "Maximale Erhitzung",
  "chChute": "Der Fallschirm",
  "chPowered": "Angetriebener Abstieg",
  "chCrane": "Der Sky Crane",
  "chLanded": "Aufsetzen",
  "ready": "Mars, 30 s vor der Atmosphäre. Die Reisestufe wurde vor zehn Minuten abgetrennt; Curiosity fliegt in ihrer Aeroshell, Hitzeschild voraus, mit etwa 5.9 km/s. Uhr: Sekunden seit dem Eintritt, 05:10:45.7 UTC am 6. August 2012.",
  "entry": "Eintritt, 05:10:45.7 UTC: 131 km über dem Boden des Landeplatzes (Angabe der NASA; der Eintrittspunkt liegt weit stromaufwärts des Platzes), mit 5.9 km/s. Das Fahrzeug fliegt schräg, mit etwas Auftrieb, damit es gesteuert werden kann.",
  "guided": "Kleine Triebwerke an der hinteren Schale steuern den Auftrieb in S-Kurven, um am Ziel zu landen (nicht gezeichnet). Mehr als neun Zehntel des Abbremsens vor dem Fallschirm übernimmt die Luft.",
  "heating": "Etwa 80 s nach dem Eintritt: maximale Erhitzung, rund 2 100 °C auf der Vorderseite des Schilds. Die stärkste Verzögerung folgt etwa zehn Sekunden später; in dieser Rekonstruktion beträgt sie etwa 9.6 g.",
  "slow": "Das Leuchten erlischt, während die Luft dichter wird und die Geschwindigkeit sinkt. Neun Minuten vor dem Eintritt warf das Fahrzeug zwei Wolframblöcke zu je 75 kg ab, um seinen Schwerpunkt für den Flug mit Auftrieb aus der Achse zu verschieben (nicht gezeichnet).",
  "weights": "Etwa 20 s vor dem Fallschirm fällt der letzte Ballast ab: sechs Blöcke zu je 25 kg, um das Gewicht für den Abstieg unter dem Schirm wieder auf die Achse zu bringen (nicht gezeichnet).",
  "chute": "259.2 s, 05:15:04.9 UTC: der Fallschirm öffnet sich, 11 km hoch bei etwa 405 m/s: ein Schirm von rund 16 m Durchmesser an 80 Leinen, jede über 50 m lang. Er ist in den Farben des Fluges gezeichnet.",
  "shield": "278.9 s, 05:15:24.6 UTC: der Hitzeschild wird abgeworfen, etwa 8 km hoch bei 125 m/s, und fällt weg. Die Abstiegskamera des Rovers beginnt, den Boden zu filmen, und das Radar der Stufe, ihn zu vermessen.",
  "radar": "Unter dem Fallschirm hängt der Rover in der hinteren Schale, unter seinem Raketenrucksack verstaut. Das Radar misst Höhe und Geschwindigkeit; der Bordcomputer wartet auf den Augenblick, sich zu lösen.",
  "backshell": "Etwa 80 s nach dem Schild, bei rund 1.6 km und 80 m/s, löst die hintere Schale den Rover und seinen Raketenrucksack. Alle acht Landetriebwerke, je 400 bis 3 100 N, zünden.",
  "divert": "Die Abstiegsstufe taucht seitlich weg und fliegt ein 300-m-Manöver, um von der hinteren Schale und dem Fallschirm fernzubleiben, die weitertreiben (ihr Fall ist hier illustrativ). Sie bremst auf 0.75 m/s.",
  "skycrane": "412.9 s, 05:17:38.6 UTC: etwa 20 m hoch lässt der Rover die Stufe los, und vier ihrer acht Triebwerke schalten ab. Die Stufe senkt ihn an einem 7.6 m langen Seil aus drei Strängen ab; die Räder klappen aus.",
  "touchdown": "431.6 s, 05:17:57.3 UTC: Aufsetzen mit etwa 0.75 m/s im Gale-Krater, 2.4 km von der Mitte der Zielellipse entfernt. Sieben Minuten und elf Sekunden nach dem Eintritt in die Luft.",
  "cut": "Der Rover wartet zwei Sekunden, spürt sein Gewicht auf den Rädern und zündet dann die Pyrotechnik, die die Seile durchtrennt. Die Stufe gibt Schub.",
  "flyaway": "Die Stufe fliegt davon und stürzt etwa 650 m entfernt ab, damit sie nicht auf den Rover fällt (ihr Weg ist hier illustrativ).",
  "earth": "Das Signal brauchte 13 Min. 48 s bis zur Erde: 05:31:45.4 UTC, 22:31 Uhr in Pasadena. „Aufsetzen bestätigt. Wir sind sicher auf dem Mars!“ (Allen Chen, JPL).",
  "pathEdl": "die veröffentlichten Ereigniszeiten, Höhen und Geschwindigkeiten, verbunden durch einen an sie angepassten Massepunkt; der Kompasskurs ist unserer",
  "pathDescent": "die veröffentlichten Geschwindigkeiten und Zeiten, die letzten 135 m der Stufe und der Sky Crane dazwischen verbunden; der Absturz der Stufe ist illustrativ",
  "pathBackshell": "unser: die hintere Schale und ihr Fallschirm treiben und fallen; eine Bahn von ihnen ist in dem Gelesenen nicht veröffentlicht",
  "pathRover": "die Zeiten des JPL und die 20 m und 0.75 m/s der NASA, das Seil läuft in den 18.7 s dazwischen ab",
  "srcJpl": "JPL, „Timeline of Major Mission Events During Curiosity’s Landing“ (die Zeiten von Eintritt, Fallschirm, Hitzeschild, Abtrennung des Rovers und Aufsetzen)",
  "srcKit": "NASA, Mars Science Laboratory Landing Press Kit, Juli 2012 (Eintritt in 131 km Höhe mit 5.9 km/s, Höhen und Geschwindigkeiten von Fallschirm, Schild und hinterer Schale; gemeinfrei)",
  "srcPowered": "Sell u. a., „Powered Flight Design and Reconstructed Performance Summary for the Mars Science Laboratory Mission“, AAS 13-424 (das 300-m-Manöver)",
  "srcWiki": "Mars Science Laboratory, Wikipedia (Fallschirm, Seil, Triebwerke, Absturz der Stufe)"
};
COPY.momentStories["new-horizons-pluto"] = {
  "title": "New Horizons am Pluto",
  "blurb": "14. Juli 2015: der erste Besuch am Pluto, von sechs Stunden vorher bis zum Vorbeiflug mit 13.8 km/s, nach der Bahn des JPL: Pluto und Charon als Scheiben, dahinter die Sichel.",
  "chApproach": "Der Anflug",
  "chClosest": "Größte Annäherung",
  "chAway": "Rückblick",
  "chCharon": "Charon",
  "ready": "05:48 UTC, sechs Stunden vorher: 300 000 km vom Pluto entfernt, nach mehr als neun Jahren und 3 Milliarden Meilen (NASA). Pluto und Charon sind noch Punkte. Die Uhr zählt Sekunden ab der größten Annäherung nach der Horizons-Bahn des JPL, 11:48:29 UT.",
  "approach": "Pluto misst rund 2 380 km im Durchmesser und Charon rund 1 210 km; sie umkreisen einander alle 6.4 Tage. In dieser Wiedergabe steht Charon über der Länge 0 des Plutoäquators, in 19 591 km Entfernung, dort, wo beide einander ihre Seite zuwenden (unsere Zeichnung).",
  "last": "Die Sonde ist auf sich allein gestellt: Für einen großen Teil des Tages richtet sie ihre Instrumente auf Pluto und hat keinen Kontakt zur Missionskontrolle (NASA). Sie ist von der Sonnenseite beleuchtet und hält auf die Linie zu, an der auf Pluto der Tag endet.",
  "closest": "Größte Annäherung an Pluto: 12 490 km über der Oberfläche, mit 13.78 km/s nach der JPL-Bahn um 11:48:29 UT. Der Zeitplan der NASA nennt etwa 7:49 Uhr EDT, 11:49:57 UTC, 12 500 km Höhe und 30 800 mph; die 88 s zwischen beiden Uhren sind hier nicht abgeglichen.",
  "pluto": "Die Sonde fliegt jetzt über die Nachtseite des Pluto: Sie hat vor etwa fünf Minuten die Linie zwischen Tag und Nacht überquert und blickt auf den besonnten Planeten zurück. Gegenlicht würde den Dunst des Pluto leuchten lassen (nicht gezeichnet: nur der Planetenrand wird gezeichnet).",
  "away": "Dahinter ist Pluto eine Sichel, die dünner wird, je weiter die Sonde sich entfernt. Die Erde ist 4.77 Milliarden km entfernt, 4 Stunden 25 Minuten per Funk (unsere Summe aus den Planetenpositionen).",
  "charon": "Etwa 14 Minuten nach Pluto: Charon, auf unter 28 860 km (NASA). In dieser Wiedergabe ist er am nächsten um 12:02:36 UT, Plutos Sekunde des JPL plus 14 Min. 7 s; Wikipedia gibt 12:02:22 an.",
  "clock": "Was die Sonde jetzt sieht, erreicht die Erde 4 Stunden 25 Minuten zu spät, und eine Antwort bräuchte ebenso lange zurück: Vom Boden aus ließe sich nichts steuern.",
  "home": "Gegen 00:53 UTC am 15. Juli (20:53 Uhr EDT am 14.) kam das Signal „Phone home“ an: New Horizons hatte den Vorbeiflug überstanden und war wohlauf (Zeitschrift Astronomy, nach NASA).",
  "pathFlyby": "Die Bahn der Sonde um den Pluto nach der Horizons-Datei des JPL, wie sie diese Website besitzt; ihre Lage ist nasenvoran gezeichnet und ist unsere",
  "srcTimetable": "Der Zeitplan der Begegnung vom 14. Juli 2015, wie von der NASA veröffentlicht, „Pluto’s time to shine just hours away“ (größte Annäherung, 30 800 mph, Charon 14 Minuten später)",
  "srcHorizons": "JPL Horizons, Raumsonde -98 um Pluto (die Bahn: die Entfernungsänderungsrate wechselt zwischen 11:48 und 11:49 UT das Vorzeichen), und die Datei dieser Website",
  "srcWiki": "New Horizons, Wikipedia (größte Annäherung an Charon, 12:02:22 UTC)",
  "srcPhone": "„Phoning home from Pluto“, Zeitschrift Astronomy (das Signal um 20:53 Uhr EDT)"
};
Object.assign(COPY, {
  "deepCarina": {
    "card": {
      "carina": "Sein Licht stammt von ESOs Fotografie, seine Form ist nach Smith u. a. (2000) und Smith und Brooks (2008) rekonstruiert: eine Höhlung aus zwei Lappen, von seinen Sternhaufen ausgeblasen, mit der leuchtenden Wand hinter Eta Carinae und dem dunklen V-förmigen Staubband davor. Noch nicht von einem Astronomen geprüft."
    },
    "rows": {
      "dso-carina-nebula": [
        [
          "Seine Form in der Tiefe",
          "Rekonstruiert. Im größten Maßstab ist der Nebel eine Höhlung aus zwei Lappen von etwa 40 Parsec Breite, entlang einer Achse senkrecht zur Ebene der Milchstraße. Das Leuchten ist auf die ferne Wand der Höhlung gezeichnet; wie tief jeder Lappen ist, wurde nicht gemessen."
        ],
        [
          "Davor",
          "Das dunkle V-förmige Band ist Staub und molekulares Gas vor dem leuchtenden Gas, wie beobachtet. Wie weit davor, ist nicht gemessen: Es ist 20 Lichtjahre vor den Sternhaufen gezeichnet."
        ],
        [
          "Seine Sterne",
          "Eta Carinae und vierzehn seiner hellsten heißen Sterne an ihren gemessenen Orten; ihre Tiefen sind nicht gemessen, daher stehen sie in einer Ebene. Die Sternhaufen Trumpler 14 und 16 sind eine gesäte Auswahl ihrer Sterne."
        ],
        [
          "Prüfung",
          "Dieses Modell wurde noch nicht von einem Astronomen geprüft."
        ]
      ]
    },
    "how": "Infrarotaufnahmen des ganzen Nebels zeigen eine einzige Struktur, eine Blase mit zwei Lappen, die von den Sternhaufen in seiner Mitte aus der Ebene der Milchstraße geblasen wurden (Smith u. a., 2000). Eta Carinae liegt darin: Ihr Licht wird durch den Keyhole hindurch reflektiert, und der Staub um sie verbirgt das leuchtende Gas hinter ihr, nicht aber davor."
  },
  "deepSmc": {
    "card": {
      "smc": "Dieses Modell ist aus seiner Fotografie und Gaias Zählungen seiner eigenen Sterne aufgebaut, mit der Tiefe entlang unserer Sichtlinie, wie sie für seine pulsierenden Cepheiden und alten roten Riesen gemessen wird (Ripepi u. a., 2017; Scowcroft u. a., 2016; Tatton u. a., 2021). Noch nicht von einem Astronomen geprüft."
    },
    "rows": {
      "dso-smc": [
        [
          "Seine Form in der Tiefe",
          "Keine flache Scheibe: Seine jungen Sterne erstrecken sich über mehr als 25 000 Parsec entlang unserer Sichtlinie, mit dem nordöstlichen Ende am nächsten zu uns, und seine alten Sterne liegen nahe einer um etwa 40° geneigten Ebene. Als Trends gemessen; die Tiefe jedes gezeichneten Sterns ist ein Modell, nie eine Messung."
        ],
        [
          "Rundherum",
          "Die Magellansche Brücke und der Strom: Wasserstoffgas, das aus den Wolken herausgezogen wurde, kartiert nach seinem Radioleuchten (HI4PI). Kein Auge und keine Kamera sehen es, daher ist es schwach und in Falschfarben gezeichnet. Wo es entlang unserer Sichtlinie liegt, ist ein Modell: Nur sein Ende bei den Wolken ist verankert."
        ],
        [
          "Prüfung",
          "Dieses Modell wurde noch nicht von einem Astronomen geprüft."
        ]
      ]
    },
    "how": "Astronomen haben die Entfernungen von Hunderten seiner Cepheiden gemessen, Sternen, deren Pulsation verrät, wie hell sie sind. Sie liegen auf einer mehr als 25 000 Parsec langen Spur, die fast auf uns zeigt, mit dem nordöstlichen Ende am nächsten: Die Kleine Wolke wird von der Großen auseinandergezerrt (Ripepi u. a., 2017)."
  },
  "moonCard": {
    "lead": "{name} ist ein Mond von {planet}",
    "leadBackwards": "{name} ist ein Mond von {planet}, der {planet} entgegen dessen eigener Bahn um die Sonne umläuft (rückläufig)",
    "leadFar": "{name} ist ein Mond von {parent}",
    "leadFarKnown": "{name} ist ein Mond von {parent}, entdeckt {year}",
    "leadAsteroid": "{name} ist ein Mond des Asteroiden {parent}",
    "leadAsteroidKnown": "{name} ist ein Mond des Asteroiden {parent}, entdeckt {year}",
    "leadFarWorld": "{name} ist ein Mond der fernen Welt {parent}",
    "across": "etwa {n} km im Durchmesser",
    "acrossRange": "etwa {lo} bis {hi} km im Durchmesser",
    "acrossAtMost": "unter {n} km im Durchmesser",
    "lap": "braucht {n} für einen Umlauf",
    "lapDays": "{n} Tage",
    "lapYears": "{n} Jahre",
    "lapHours": "{n} Stunden",
    "distance": "im Mittel {n} km vom Mittelpunkt von {planet} entfernt",
    "found": "entdeckt {year}",
    "size": "seine Größe ist nicht gemessen",
    "clsIllustrative": "Bahn nach der Ephemeride des JPL, die Position auf ihr ist illustrativ",
    "rows": {
      "orbits": "Umläuft",
      "lap": "Ein Umlauf",
      "mean": "Mittlerer Abstand zum Mittelpunkt von {planet}",
      "shape": "Form der Bahn",
      "across": "Durchmesser",
      "found": "Entdeckt",
      "designation": "Vorläufige Bezeichnung",
      "place": "Seine Position auf der Bahn",
      "moonOf": "Mond von",
      "separation": "Mittlerer Abstand zu seinem Hauptkörper",
      "reported": "Gemeldet von",
      "lapKnown": "Ein Umlauf, nach dem Bericht"
    },
    "values": {
      "km": "{n} km",
      "days": "{n} Tage",
      "years": "{n} Jahre",
      "hours": "{n} Stunden",
      "shapeNear": "fast ein Kreis (Exzentrizität {e})",
      "shape": "eine Ellipse (Exzentrizität {e})",
      "shapeLong": "eine lange Ellipse (Exzentrizität {e})",
      "acrossMeasured": "{n} km",
      "acrossRange": "{lo} bis {hi} km",
      "acrossAtMost": "unter {n} km",
      "acrossNone": "nicht gemessen",
      "foundBy": "{year}, durch {by}",
      "foundYear": "{year}",
      "placeGood": "lag innerhalb von {deg}° der Position des JPL bei den {n} geprüften Monden seiner Art, zehn und zweiundzwanzig Monate nach {epoch}",
      "placeLost": "nicht bekannt: Monde seiner Art lagen im Jahr nach {epoch} bis zu {deg}° von der Position des JPL entfernt",
      "placeUnchecked": "nicht bekannt: Das JPL hat derzeit keine Position für ihn",
      "sameAsParent": "am Hauptkörper gezeichnet: Das JPL führt keine Bahn um ihn",
      "backwards": "entgegen der eigenen Bahn des Planeten um die Sonne (rückläufig)",
      "forwards": "in Richtung der eigenen Bahn des Planeten um die Sonne"
    },
    "orbitKnown": "die Bahn ist die des JPL für {epoch}, aus der Satelliten-Ephemeride, und der Mond wird mit der mittleren Periode des JPL auf ihr mitgeführt; Monde dieser Art (ein Umlauf von 100 Tagen oder mehr, eine Bahn, die die Sonne kaum krümmt) wurden am {days} mit dem JPL verglichen, {n} davon, und keiner lag mehr als {deg}° von dem Ort entfernt, den das JPL angibt",
    "orbitKnownLost": "die Bahn ist die des JPL für {epoch}, aus der Satelliten-Ephemeride, und sie ist real; mit der mittleren Periode des JPL mitgeführt, lagen Monde dieser Art (ein schneller Umlauf oder eine Bahn, die die Sonne stark krümmt) im Jahr danach bis zu {deg}° von dem Ort entfernt, an dem das JPL sie angibt; wo dieser Mond auf seiner Bahn steht, ist uns daher nicht bekannt, und die Markierung darauf ist illustrativ",
    "orbitKnownUnchecked": "die Bahn ist die mittlere Bahn des JPL für {epoch}, weil das JPL für diesen Mond am 1. Januar 2026 keine Position hat; der Mond wird mit der mittleren Periode des JPL auf ihr mitgeführt; nichts konnte geprüft werden, daher ist seine Lage auf der Bahn illustrativ",
    "orbitFar": "Größe, Form und Umlauf der Bahn stammen aus der unten genannten Arbeit; ihre Neigung und die Lage des Mondes auf ihr sind uns nicht bekannt, daher ist der Ring flach in der Ekliptik gezeichnet und die Markierung darauf illustrativ",
    "orbitFarTilted": "Größe, Form, Umlauf und Neigung der Bahn stammen aus der unten genannten Arbeit; wo der Mond auf ihr steht, ist uns nicht bekannt, daher ist die Markierung illustrativ",
    "orbitFull": "die Bahn und die Lage des Mondes auf ihr stammen aus der unten genannten Arbeit, datiert auf {epoch}; je weiter die Uhr von diesem Tag entfernt ist, desto weniger verlässlich ist die Lage",
    "atParent": "Das JPL führt für ihn keine Bahn um {parent}: Er ist an der Stelle von {parent} gezeichnet, und sein Abstand zu {parent} wird nicht gezeichnet",
    "drawn": "als Punkt auf seiner Bahn gezeichnet: Niemand hat seine Form fotografiert, daher wird keine gezeichnet",
    "drawnBig": "als Punkt auf seiner Bahn gezeichnet: Seine Größe ist gemessen, seine Form nicht, daher wird keine gezeichnet",
    "candidate": "{name} ist ein großes Objekt jenseits des Neptun, das ein Zwergplanet sein könnte; die IAU hat noch nicht entschieden",
    "candidateWhy": "Größe: {src}.",
    "sourceMoons": "NASA/JPL Solar System Dynamics, mittlere Elemente der Planetenmonde und Entdeckungsumstände (ssd.jpl.nasa.gov/sats), abgerufen am {read}; die Bahn am {epoch} aus JPL Horizons",
    "sourceCompanion": "NASA/JPL Small-Body Database, Monde von {parent} (ssd-api.jpl.nasa.gov/sbdb.api), abgerufen am {read}",
    "sourceFar": "{ref}; abgerufen über den Wikipedia-Artikel zu {name} (CC BY-SA 4.0) am {read}",
    "sourceBody": "NASA/JPL Small-Body Database, {name} (Bahn gelöst {solution}), abgerufen am {read}",
    "layerMoons": "Jeder Mond von Jupiter, Saturn, Uranus, Neptun und Pluto, zu dem die Karte keinen Eintrag hatte, jeweils auf seiner Bahn am 1. Januar 2026.",
    "layerCompanions": "Die Monde der Asteroiden und der fernen Welten, darunter die Monde der Zwergplaneten, und die großen Objekte jenseits des Neptun, die Zwergplaneten sein könnten."
  },
  "deepNebulae": {
    "card": {
      "m8": "Sein Licht ist das seiner Fotografie (ESO); seine Form ist rekonstruiert: leuchtendes Gas auf der nahen Seite seiner dunklen Wolke, die Sanduhr um Herschel 36, das dunkle Band davor und der Sternhaufen NGC 6530 vor ihm (nach Tothill u. a., 2008). Noch nicht von einem Astronomen geprüft.",
      "m20": "Sein Licht ist das seiner Fotografie (Rubin-Observatorium); seine Form ist rekonstruiert: eine junge Blase aus leuchtendem Gas um seinen O-Stern, durch drei dunkle Bänder davor zerschnitten, im blauen Licht, das seine Sterne am Staub um ihn streuen (nach Lefloch und Cernicharo, 2000). Noch nicht von einem Astronomen geprüft.",
      "m16": "Sein Licht ist das seiner Fotografie (ESO); seine Form ist rekonstruiert: die Höhlung, die der Sternhaufen NGC 6611 in seine Wolke geblasen hat, ihre leuchtende ferne Wand und die Säulen der Schöpfung davor, mit ihren Spitzen zum Sternhaufen (nach Hester u. a., 1996, und McLeod u. a., 2015). Noch nicht von einem Astronomen geprüft.",
      "m17": "Sein Licht ist das seiner Fotografie (ESO); seine Form ist rekonstruiert: leuchtendes Gas am Rand einer riesigen dunklen Wolke, sein heller Balken eine fast von der Kante gesehene Front (nach Pellegrini u. a., 2007). Noch nicht von einem Astronomen geprüft.",
      "rosette": "Sein Licht ist das seiner Fotografie (NOIRLab); seine Form ist rekonstruiert: ein dicker Ring aus leuchtendem Gas um die Höhlung, die die Winde des Sternhaufens NGC 2244 in eine dünne, blattartige Wolke geblasen haben (nach Wareing u. a., 2018). Noch nicht von einem Astronomen geprüft.",
      "california": "Sein Licht ist das seiner Fotografie (NOIRLab); seine Form in der Tiefe ist nicht gemessen: Er ist als langes, flaches Blatt aus Wasserstoff gezeichnet, das von Xi Persei beleuchtet wird. Noch nicht von einem Astronomen geprüft.",
      "north-america": "Sein Licht ist das seiner Fotografie (NOIRLab); seine Form ist rekonstruiert: eine Region leuchtenden Gases um den Bajamar-Stern, die die davorliegende dunkle Wolke LDN 935 in Nordamerika und Pelikan teilt (nach Kuhn und Hillenbrand, 2020). Noch nicht von einem Astronomen geprüft.",
      "cats-paw": "Sein Licht ist das seiner Fotografie (ESO); seine Form ist rekonstruiert: Blasen leuchtenden Gases, entlang eines dunklen, rund 50 Parsec langen Filaments geblasen, die Ballen der Pfote (nach Arzoumanian u. a., 2022). Noch nicht von einem Astronomen geprüft."
    },
    "rows": {
      "dso-m8": [
        [
          "Seine Form in der Tiefe",
          "Rekonstruiert. Das leuchtende Gas liegt auf der nahen Seite seiner dunklen Wolke, am tiefsten um die Sanduhr; wie tief, ist nicht gemessen."
        ],
        [
          "Davor",
          "Das dunkle Band, das ihm seinen Namen gibt, und die kleinen dunklen Globulen sind Staub vor dem Glühen; wie weit davor, ist nicht gemessen. Der Sternhaufen NGC 6530 ist eine gesäte Auswahl seiner Sterne."
        ],
        [
          "Sein Licht",
          "Gemessen: Das Licht jedes Punktes ist das seiner Fotografie, mit herausgerechneten Sternen (die hellen sind als Sterne gezeichnet). Von unserer Seite zeigt das Modell genau dieses Licht; gedreht liegt dasselbe Licht auf den rekonstruierten Wänden."
        ],
        [
          "Prüfung",
          "Dieses Modell wurde noch nicht von einem Astronomen geprüft."
        ]
      ],
      "dso-m20": [
        [
          "Seine Form in der Tiefe",
          "Rekonstruiert. Eine Blase leuchtenden Gases um seinen O-Stern; ein Teil seines Lichts ist auf der fernen Seite gezeichnet, ein Teil auf der nahen; keine der beiden Tiefen ist gemessen. Das blaue Licht ist auf die Wolke dahinter gezeichnet."
        ],
        [
          "Davor",
          "Die drei dunklen Bänder sind Staub, vor dem Glühen gesehen; wie weit davor, ist nicht gemessen."
        ],
        [
          "Sein Licht",
          "Gemessen: Das Licht jedes Punktes ist das seiner Fotografie, mit herausgerechneten Sternen (die hellen sind als Sterne gezeichnet). Von unserer Seite zeigt das Modell genau dieses Licht; gedreht liegt dasselbe Licht auf den rekonstruierten Wänden."
        ],
        [
          "Prüfung",
          "Dieses Modell wurde noch nicht von einem Astronomen geprüft."
        ]
      ],
      "dso-m16": [
        [
          "Seine Form in der Tiefe",
          "Rekonstruiert. Das Leuchten ist auf die ferne Wand der Höhlung hinter dem Sternhaufen gezeichnet; wie tief die Höhlung ist, ist nicht gemessen."
        ],
        [
          "Die Säulen",
          "Säulen aus Staub und Gas, deren Spitzen das Licht des Sternhaufens abträgt, wie beobachtet. Sie sind als Staub vor der leuchtenden Wand gezeichnet; ihre Tiefen sind nicht gemessen."
        ],
        [
          "Sein Licht",
          "Gemessen: Das Licht jedes Punktes ist das seiner Fotografie, mit herausgerechneten Sternen (die hellen sind als Sterne gezeichnet). Von unserer Seite zeigt das Modell genau dieses Licht; gedreht liegt dasselbe Licht auf den rekonstruierten Wänden."
        ],
        [
          "Prüfung",
          "Dieses Modell wurde noch nicht von einem Astronomen geprüft."
        ]
      ],
      "dso-m17": [
        [
          "Seine Form in der Tiefe",
          "Rekonstruiert. Leuchtendes Gas am Rand einer riesigen dunklen Wolke im Westen; sein heller Balken ist die Stelle, an der das Gas auf die Wolke trifft, fast von der Kante gesehen, wie beobachtet. Die Tiefen sind nicht gemessen."
        ],
        [
          "Seine Sterne",
          "Sein Sternhaufen, NGC 6618, ist größtenteils vom Staub verborgen: Einige seiner heißen Sterne sind an ihren gemessenen Orten gezeichnet, der Rest ist eine gesäte Auswahl."
        ],
        [
          "Sein Licht",
          "Gemessen: Das Licht jedes Punktes ist das seiner Fotografie, mit herausgerechneten Sternen (die hellen sind als Sterne gezeichnet). Von unserer Seite zeigt das Modell genau dieses Licht; gedreht liegt dasselbe Licht auf den rekonstruierten Wänden."
        ],
        [
          "Prüfung",
          "Dieses Modell wurde noch nicht von einem Astronomen geprüft."
        ]
      ],
      "dso-rosette-nebula": [
        [
          "Seine Form in der Tiefe",
          "Rekonstruiert. Ein dicker Ring um eine Höhlung, die die Winde seines Sternhaufens in einer dünnen, blattartigen Wolke geblasen haben; ein Teil seines Lichts ist auf der fernen Fläche des Rings gezeichnet, ein Teil auf der nahen. Keine der beiden Tiefen ist gemessen."
        ],
        [
          "Seine Sterne",
          "Die heißen Sterne des Sternhaufens NGC 2244 an ihren gemessenen Orten, der Rest ist eine gesäte Auswahl; ihre Tiefen sind nicht gemessen."
        ],
        [
          "Sein Licht",
          "Gemessen: Das Licht jedes Punktes ist das seiner Fotografie, mit herausgerechneten Sternen (die hellen sind als Sterne gezeichnet). Von unserer Seite zeigt das Modell genau dieses Licht; gedreht liegt dasselbe Licht auf den rekonstruierten Wänden."
        ],
        [
          "Prüfung",
          "Dieses Modell wurde noch nicht von einem Astronomen geprüft."
        ]
      ],
      "dso-california-nebula": [
        [
          "Seine Form in der Tiefe",
          "Nicht gemessen. Gezeichnet als langes, flaches Blatt leuchtenden Wasserstoffs, dessen Relief seiner Helligkeit folgt: eine Veranschaulichung seiner Tiefe, keine Messung."
        ],
        [
          "Sein Stern",
          "Xi Persei, der heiße Stern, der ihn leuchten lässt, an seinem gemessenen Ort."
        ],
        [
          "Sein Licht",
          "Gemessen: Das Licht jedes Punktes ist das seiner Fotografie, mit herausgerechneten Sternen (die hellen sind als Sterne gezeichnet). Von unserer Seite zeigt das Modell genau dieses Licht; gedreht liegt dasselbe Licht auf den rekonstruierten Wänden."
        ],
        [
          "Prüfung",
          "Dieses Modell wurde noch nicht von einem Astronomen geprüft."
        ]
      ],
      "dso-north-america-nebula": [
        [
          "Seine Form in der Tiefe",
          "Rekonstruiert. Nordamerika und der Pelikan sind eine einzige Region leuchtenden Gases um den Bajamar-Stern; das Glühen ist auf seine ferne Seite gezeichnet, in einer nicht gemessenen Tiefe."
        ],
        [
          "Davor",
          "Die dunkle Wolke LDN 935 liegt vor dem Glühen und teilt es an unserem Himmel in zwei; wie weit davor, ist nicht gemessen."
        ],
        [
          "Sein Licht",
          "Gemessen: Das Licht jedes Punktes ist das seiner Fotografie, mit herausgerechneten Sternen (die hellen sind als Sterne gezeichnet). Von unserer Seite zeigt das Modell genau dieses Licht; gedreht liegt dasselbe Licht auf den rekonstruierten Wänden."
        ],
        [
          "Prüfung",
          "Dieses Modell wurde noch nicht von einem Astronomen geprüft."
        ]
      ],
      "dso-cats-paw-nebula": [
        [
          "Seine Form in der Tiefe",
          "Rekonstruiert. Jeder Ballen ist eine Blase leuchtenden Gases entlang eines dunklen Filaments; ihre Größen sind am Himmel gemessen, ihre Tiefen nicht."
        ],
        [
          "Sein Licht",
          "Gemessen: Das Licht jedes Punktes ist das seiner Fotografie, mit herausgerechneten Sternen (die hellen sind als Sterne gezeichnet). Von unserer Seite zeigt das Modell genau dieses Licht; gedreht liegt dasselbe Licht auf den rekonstruierten Wänden."
        ],
        [
          "Prüfung",
          "Dieses Modell wurde noch nicht von einem Astronomen geprüft."
        ]
      ]
    },
    "how": "Eine Fotografie zeigt, wie viel Licht von jedem Punkt eines Nebels kommt, nicht aber, wie weit entlang unserer Sichtlinie er liegt. Diese Modelle behalten das Licht jedes Nebels und legen es auf Wände, deren Form dem folgt, was Astronomen gemessen haben: eine Blase, eine Höhlung, ein Ring oder Blasen, mit dem Staub, den sie davor sahen."
  },
  "confidence": {
    "title": "Woher wir das wissen",
    "onlyMeasured": "Nur gemessene",
    "onlyMeasuredTitle": "Nur die Punkte zeigen, die ein Instrument zu einer bekannten Zeit gesehen hat",
    "all": "Alle",
    "allTitle": "Alle Punkte wieder zeigen",
    "status": "{n} von {m} Punkten werden angezeigt",
    "scope": "Filtert die Punkte; das Sternfeld bleibt unverändert.",
    "railNote": "Einige Punkte sind ausgeblendet: Woher wir das wissen"
  },
  "views": {
    "row": "Ankunftsansichten",
    "label": "Ansichten dieses Ortes",
    "curatedLabel": "Aus der Liste",
    "savedLabel": "Hier gespeichert",
    "act": "{act}: {what}",
    "go": "Los",
    "copy": "Kopieren",
    "remove": "Entfernen",
    "save": "Diese Ansicht speichern",
    "saveTitle": "Hält fest, wo die Kamera steht, nur in diesem Browser",
    "saved": "Ansicht in diesem Browser gespeichert.",
    "savedPage": "Bleibt erhalten, bis diese Seite geschlossen wird.",
    "full": "Zwölf Ansichten sind gespeichert. Entfernen Sie zuerst eine.",
    "copied": "Link zu dieser Ansicht kopiert.",
    "copyRefused": "Kopieren nicht möglich. Der Link steht in der Adressleiste.",
    "none": "Noch nichts gespeichert.",
    "goTitle": "Dorthin fliegen und dort stehen, wo der Ausschnitt war",
    "copyTitle": "Ein Link, der diese Ansicht öffnet",
    "removeTitle": "Diese Ansicht vergessen",
    "pose": "{az}° Drehung, {pol}° vom Pol, {km} km",
    "away": "{km} km entfernt",
    "curated": {
      "above": "Von oberhalb der Ebene",
      "inPlane": "In der Ebene"
    },
    "aboveTitle": "Von oberhalb der Ebene der Planeten: Blick hinab auf die Nordseite des Sonnensystems",
    "inPlaneTitle": "In der Ebene der Planeten: auf der Höhe ihrer Bahnen, von der Seite"
  },
  "presets": {
    "row": "Foto-Voreinstellungen",
    "label": "Foto-Voreinstellungen",
    "go": "Öffnen",
    "science": "Wissenschaftlicher Rahmen",
    "scienceNote": "Gemessene Ansicht, Beschriftung an",
    "cinematic": "Kinematografischer Rahmen",
    "cinematicNote": "Weit, langes Objektiv, lange Belichtung",
    "telescope": "Teleskopansicht",
    "telescopeNote": "Engstes Objektiv, quadratisch",
    "card": "Objektkarte",
    "cardNote": "Hochformat, Etikett auf dem gespeicherten Bild",
    "title": "{name}: {note}"
  }
});
// internal #442: end
// ds2: begin -- the words of the Homunculus Nebula and Cassiopeia A (copy/en.deepdata.js), machine-drafted
Object.assign(COPY, {
  "deepHomunculus": {
    "card": {
      "homunculus": "Ihre Form ist ein veröffentlichtes 3D-Modell, gebaut aus der gemessenen Geschwindigkeit jedes Teils des Nebels (Steffen u. a., 2014), gedreht und skaliert nach Smiths Messungen (2006). Helligkeit und Fleckigkeit sind illustrativ. Modell: NASA Goddard Space Flight Center/Ed Campion und UNAM/W. Steffen, über ESO. Noch nicht von einem Astronomen geprüft."
    },
    "rows": {
      "dso-homunculus-nebula": [
        [
          "Ihre Form",
          "Gemessen. Ein 3D-Modell aus der Doppler-Verschiebung ihres Wasserstoffgases, gelesen entlang von 92 Streifen über den Nebel mit dem Very Large Telescope der ESO (Steffen u. a., 2014). Das Loch an jedem Pol, der Graben darum und die beiden Beulen nahe der Taille stehen in den Daten."
        ],
        [
          "Neigung und Größe",
          "Gemessen. Der ferne Lappen zeigt nach Nordwesten, 41° von unserer Blickrichtung weg; der nahe zeigt ebenso weit auf uns zu. 2005 war jeder Pol 21 690-mal so weit vom Stern entfernt wie die Erde von der Sonne (Smith, 2006)."
        ],
        [
          "Sie wächst",
          "Jeder Teil fliegt seit dem Ausbruch der 1840er Jahre geradlinig mit eigener Geschwindigkeit nach außen, ihre Größe folgt also dem Datum der Uhr. Vor dem Ausbruch wird sie nicht gezeichnet."
        ],
        [
          "Ihre Oberfläche",
          "Illustrativ. Helligkeit und Fleckigkeit stehen für Staub, den der Stern von innen beleuchtet; das Modell enthält nur die Form. Der Look „Gemessen“ nimmt die Fleckigkeit weg."
        ],
        [
          "3D-Modell",
          "NASA Goddard Space Flight Center/Ed Campion und UNAM/W. Steffen, über ESO (CC BY 4.0). Kein Punkt wurde verschoben."
        ],
        [
          "Prüfung",
          "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
        ]
      ]
    },
    "how": "Gas, das auf uns zukommt, verschiebt sein Licht ins Blaue, Gas, das sich entfernt, ins Rote, und der Homunculus dehnt sich seit den 1840er Jahren gleichmäßig aus; die Geschwindigkeit eines Punkts entlang unserer Sichtlinie sagt also auch, wie weit er vor oder hinter dem Stern liegt. Astronomen lasen die Geschwindigkeit seines Wasserstoffs entlang von 92 Streifen über den Nebel und bauten daraus seine Form (Steffen u. a., 2014)."
  },
  "deepSn1987a": {
    "card": {
      "sn1987a": "Die Ringe sind in den Größen und Neigungen gezeichnet, die Astronomen aus den Lichtechos der Explosion und der Bewegung der Ringe selbst gemessen haben (Sugerman u. a., 2005; Panagia, 2003; Tziamtzis u. a., 2011). Die Punkte, die sie markieren, und die Farben sind illustrativ. Noch nicht von einem Astronomen geprüft."
    },
    "rows": {
      "dso-sn-1987a": [
        [
          "Äquatorialring",
          "Gemessen. Etwa 0,8 Bogensekunden Radius, bei 51,4 Tausend Parsec rund zwei Drittel eines Lichtjahres, um 43° gegen die Draufsicht geneigt, sein Nordrand uns am nächsten (Panagia, 2003; Sugerman u. a., 2005)."
        ],
        [
          "Äußere Ringe",
          "Gemessen. Zwei größere Ringe von etwa 1,4 und 1,6 Lichtjahren Radius, auf jeder Seite der Sternebene einer, um etwa 45° und 38° geneigt (Sugerman u. a., 2005; Tziamtzis u. a., 2011). Der südliche ist nicht genau eine Ellipse."
        ],
        [
          "Wie weit entfernt",
          "Die Verzögerung des Leuchtens des inneren Rings nach der Explosion ergibt seine wahre Größe; seine Größe am Himmel ergibt dann die Entfernung der Supernova: 51,4 ± 1,2 Tausend Parsec (Panagia, 2003)."
        ],
        [
          "Nicht gezeichnet",
          "Die hellen Knoten des Rings, die Trümmer in seinem Inneren, die größeren Nebel weiter draußen und das langsame Wachstum des Rings (etwa 10 km/s)."
        ],
        [
          "Punkte und Farben",
          "Illustrativ. Jeder Ring ist als ebene Ellipse aus Punkten gezeichnet; die warme und die hellblaue Farbe unterscheiden die Ringe nur."
        ],
        [
          "Prüfung",
          "Diese Zeichnung ist noch nicht von einem Astronomen geprüft worden."
        ]
      ]
    },
    "how": "Der Blitz der Explosion beleuchtete die Ringe, und sein Leuchten erreichte uns von der fernen Seite des Rings später als von der nahen. Diese Verzögerung ergibt die wahre Größe des Rings, und die Größe, die er am Himmel einnimmt, die Entfernung. Die äußeren Ringe sind nach Echos des Blitzes am nahen Gas platziert (Sugerman u. a., 2005)."
  },
  "deepCasA": {
    "card": {
      "casa": "Jeder Punkt ist ein Ort, an dem dieses Gas gemessen wurde: Seine Geschwindigkeit auf uns zu oder von uns weg ergibt seine Tiefe (DeLaney u. a., 2010). Die Farben sind eine Legende, nicht das, was ein Auge sähe. Modell: NASA/CXC/MIT/T. Delaney u. a. Noch nicht von einem Astronomen geprüft."
    },
    "rows": {
      "dso-cassiopeia-a": [
        [
          "Grün",
          "Eisen, im Röntgenlicht vom Chandra-Teleskop gesehen. Gemessene Orte."
        ],
        [
          "Gelb",
          "Argon und Silizium, in Röntgen- und Infrarotlicht gesehen, mit den beiden Jets und den äußeren Knoten im sichtbaren Licht. Gemessene Orte."
        ],
        [
          "Rot",
          "Kaltes Silizium in der Mitte, im Infrarotlicht vom Spitzer-Teleskop gesehen: Trümmer, die die nach innen laufende Stoßfront noch nicht erhitzt hat. Gemessene Orte."
        ],
        [
          "Blaue Schale",
          "Die äußere Stoßwelle, 153 Bogensekunden vom Zentrum. Modelliert: eine glatte Kugel der gemessenen Größe als Ersatz für die wirklichen Filamente, wie in Chandras eigenem Modell."
        ],
        [
          "Weißer Punkt",
          "Der Neutronenstern, den die Explosion hinterließ. Sein Ort am Himmel ist gemessen; seine Tiefe nicht."
        ],
        [
          "Wie seine Tiefe bekannt ist",
          "Die Trümmer sind seit der Explosion geradlinig von einem Punkt ausgeflogen; Gas, das sich auf uns zubewegt, liegt also vor diesem Punkt, Gas, das sich entfernt, dahinter: je 1 000 km/s sind 22 Bogensekunden Tiefe."
        ],
        [
          "Sie wächst",
          "Auf der Uhr wächst jeder Teil mit seiner eigenen gemessenen Rate: 0,3 % im Jahr die freien Trümmer, 0,2 % das abgebremste Röntgengas, etwa 4 900 km/s die Stoßwelle. Vor 1671 wird sie nicht gezeichnet."
        ],
        [
          "Helligkeit",
          "Nicht im Modell. Jeder Punkt einer Farbe ist gleich hell, und seine Größe ist die Schärfe der Daten, nicht die Größe eines Klumpens."
        ],
        [
          "3D-Modell",
          "NASA/CXC/MIT/T. Delaney u. a., aus den Dateien des Chandra X-ray Center. Auf 24 219 Punkte ausgedünnt."
        ],
        [
          "Prüfung",
          "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
        ]
      ]
    },
    "how": "Jedes chemische Element leuchtet in eigenen Farben, und Gas, das näher kommt oder sich entfernt, verschiebt sie; ein Teleskop, das das Licht zerlegt, findet so, wie schnell sich jeder Fleck aus Eisen, Silizium oder Argon entlang unserer Sichtlinie bewegt. Da alles vor rund 350 Jahren von einem Punkt ausging, ist diese Geschwindigkeit auch eine Entfernung vor oder hinter diesem Punkt: Chandras Röntgenlicht und Spitzers Infrarotlicht ergaben zusammen die erste 3D-Karte eines explodierten Sterns (DeLaney u. a., 2010)."
  }
});
// ds2: end
// ds3: begin -- the words of the Vela pulsar wind nebula and the Cat's Eye (copy/en.deepdata.js), machine-drafted
Object.assign(COPY, {
  "deepVela": {
    "card": {
      "vela": "Zwei Ringe aus Röntgenlicht und zwei Jets, gezeichnet nach der an Chandras Bild angepassten Geometrie (Ng und Romani, 2004 und 2008). Die Länge der Jets und welches Achsenende uns näher ist, sind modelliert; die Farbe ist illustrativ. Noch nicht von einem Astronomen geprüft."
    },
    "rows": {
      "dso-vela-pulsar-wind-nebula": [
        [
          "Die zwei Ringe",
          "Gemessen. An Chandras Röntgenbild angepasst: jeder Ring 21,25 Bogensekunden im Radius, die Drehachse 63,6° gegen unsere Blickrichtung geneigt und im Positionswinkel 130,6° am Himmel, die Ringe von uns aus gesehen 11,61 Bogensekunden voneinander entfernt (Ng und Romani, 2004, 2008)."
        ],
        [
          "Warum eine Seite heller ist",
          "Gemessen. Die Strömung entlang jedes Rings bewegt sich mit 0,44 Lichtgeschwindigkeit, was die Seite aufhellt, die auf die Kamera zukommt; das Muster ändert sich, wenn sich der Blick dreht."
        ],
        [
          "Die Jets",
          "Ihre Geschwindigkeit ist gemessen (0,45 der Lichtgeschwindigkeit). Länge und Helligkeit sind modelliert: der echte Jet biegt sich und ändert sich von Jahr zu Jahr."
        ],
        [
          "Welches Ende nah ist",
          "Modelliert. Die Arbeiten sagen nicht, welches Ende der Achse auf uns zeigt."
        ],
        [
          "Farbe",
          "Illustrativ. Röntgenstrahlen sind kein Licht, das ein Auge sieht; sie sind violettblau gezeichnet."
        ],
        [
          "Prüfung",
          "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
        ]
      ]
    }
  },
  "deepCatsEye": {
    "card": {
      "catseye": "Ihre Teile, Winkel und Geschwindigkeiten stammen aus einem veröffentlichten 3D-Modell (Clairmont, Steffen und Koning, 2022); die Größen sind aus Hubbles Bild abgelesen. Die Farben sind illustrativ. Noch nicht von einem Astronomen geprüft."
    },
    "rows": {
      "dso-cats-eye-nebula": [
        [
          "Ihre Teile",
          "Gemessen. Eine eiförmige innere Hülle in einer äußeren Hülle aus zwei runden Lappen, ein Ring um die Taille, zwei Klumpen auf der Achse und zwei Jets: ein Modell, angepasst an Hubbles Bild und fünf Karten der Gasgeschwindigkeit (Clairmont u. a., 2022)."
        ],
        [
          "Die zwei Teilringe",
          "Gemessen. Jeder ist die Basis eines Kegels 38° von der Achse, um 17° geneigt, offen über 300° seiner Drehung: die Spur eines Jets, der taumelte und nie einen ganzen Kreis vollendete. Wo jede Lücke liegt, ist modelliert."
        ],
        [
          "Geschwindigkeiten",
          "Gemessen. Alles bewegt sich geradlinig nach außen: die äußere Hülle mit 25 bis 33,5 km/s, der Taillenring mit 24, die Klumpen mit 44, die Jets mit 72. Das Alter des Modells beträgt 2 136 Jahre, bei 4 272 Lichtjahren (Gaia)."
        ],
        [
          "Größen und Achse",
          "Von Space Radar aus Hubbles Bild abgelesen, auf etwa ein Zehntel genau: die Arbeit zeigt ihr Modell in Bildern, nicht in einer Tabelle."
        ],
        [
          "Neigung",
          "Modelliert. Die Arbeit sagt nur, dass die Achse leicht geneigt ist; gezeichnet ist sie 80° gegen unsere Blickrichtung, das Nordende uns zugewandt."
        ],
        [
          "Farbe",
          "Illustrativ. Hubbles Falschfarben, die das Modell nicht hat. Der Look „Gemessen“ zeigt Grau."
        ],
        [
          "Prüfung",
          "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
        ]
      ]
    }
  },
  "deepV838": {
    "card": {
      "v838": "Das Licht des Ausbruchs des Sterns von 2002, vom Staub um ihn gestreut und auf der Fläche gezeichnet, die die Arbeiten über Lichtechos beschreiben (Sparks und andere, 2008; Bond und andere, 2003). Der Staub ist modelliert, die Farben sind illustrativ. Noch nicht von einem Astronomen geprüft."
    },
    "rows": {
      "dso-v838-monocerotis": [
        [
          "Das Echo",
          "Physik. Der Staub, der jetzt leuchtet, liegt auf einem Paraboloid um den Stern: sein Abstand vom Stern minus sein Abstand zu uns entlang der Blickrichtung ist die Lichtgeschwindigkeit mal die Zeit seit dem Eintreffen des Ausbruchs (Sparks und andere, 2008). Die Ringe scheinen schneller als das Licht zu wachsen, weil sich diese Fläche bewegt, nicht der Staub (Bond und andere, 2003)."
        ],
        [
          "Die Zeit",
          "Gemessen. Der Ausbruch begann Anfang Januar 2002; gezählt wird ab seinem mittleren Datum, dem 9. März 2002, und die Lichtkurve reichte von 36 Tagen davor bis 61 Tage danach (Sparks und andere, 2008). Auf der Uhr wächst das Echo ab da; davor gibt es keines, und nach Mitte 2008 bleibt es stehen, weil der modellierte Staub dort endet."
        ],
        [
          "Die Entfernung",
          "Gemessen. 6,1 ± 0,6 Kiloparsec, etwa 19 900 Lichtjahre, aus dem Ring polarisierten Lichts, den das Echo bildet (Sparks und andere, 2008). Der Hauptzweifel ist systematisch."
        ],
        [
          "Der Staub",
          "Modelliert. Die Arbeiten sagen, der Staub sei klumpig, und geben für keinen Teil eine Tiefe an. Er ist als sieben Schalen aus Klumpen um eine leere Mitte von 0,15 Parsec gezeichnet (gemessen), bis 2 Parsec, dem fernsten gesehenen Staub (Bond und andere, 2003). Wo ein Ring leuchtet und wie hell, ist modelliert; dass ein Ring dieser Größe an diesem Datum leuchtet, ist Physik."
        ],
        [
          "Farbe und Helligkeit",
          "Illustrativ. Das frühe Licht war blauer als das späte (Sparks und andere, 2008); hier läuft es von Blau zu Rot, und die Helligkeit ist ein schlichtes Fenster."
        ],
        [
          "Hubbles Bilder",
          "Nicht mitgeliefert: Sie liegen bei ESA/Hubble, heic0304a (NASA, ESA und H. E. Bond (STScI), März 2003) und heic0503a (NASA, ESA und das Hubble Heritage Team (AURA/STScI), Februar 2005), CC BY 4.0."
        ],
        [
          "Prüfung",
          "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
        ]
      ]
    }
  }
});
// ds3: end
// A constellation seen from the side (ui/figureside.js, copy/en.side.js): begin
COPY.figureSide = {
  "open": "Von der Seite ansehen",
  "openTitle": "Verlass die Sonne und sieh zu, wie {name} zerfällt",
  "searchRow": "{name} von der Seite",
  "searchSub": "Verlass die Sonne und sieh zu, wie die Figur zerfällt",
  "title": "{name} von der Seite",
  "loading": "Die Entfernungen der Sterne werden geladen …",
  "lede": "Von der Sonne aus bilden diese Sterne eine Figur. Jeder steht in seiner eigenen Entfernung, deshalb zerfällt die Figur von der Seite.",
  "angle": "Wie weit zur Seite",
  "where": "{deg}° zur Seite, {ly} Lichtjahre von der Sonne",
  "home": "An der Sonne: die Figur, wie wir sie sehen",
  "range": "Ihre Sterne sind {near} bis {far} Lichtjahre entfernt.",
  "play": "Losfliegen",
  "playTitle": "Verlass die Sonne und schwenke in zwanzig Sekunden zur Seite",
  "pause": "Pause",
  "jump": "Zur Seite gehen",
  "back": "Zurück zur Sonne",
  "another": "Eine andere Figur",
  "honest": "Gemessen: wo jeder Stern steht, aus seiner Parallaxe (Hipparcos und Gaia, HYG-Katalog); die fernsten sind am unsichersten. Überlieferung: die Linien dazwischen.",
  "unplaced": "{n} ihrer Ecken haben keinen Stern mit gemessener Entfernung: Sie sind in der mittleren Entfernung der Figur gezeichnet.",
  "close": "Seitenansicht schließen",
  "unknown": "Eine Sternfigur mit diesem Namen wird hier nicht gezeichnet.",
  "inTrip": "Verlass zuerst die Reise, um eine Figur von der Seite zu sehen.",
  "failed": "Die Entfernungen der Sterne wurden nicht geladen. Versuch es gleich noch einmal.",
  "names": {
    "bigDipper": "Großer Wagen"
  },
  "notes": {
    "bigDipper": "Fünf seiner sieben Sterne ziehen tatsächlich gemeinsam, etwa 80 Lichtjahre entfernt. Die beiden an den Enden, Dubhe und Alkaid, nicht."
  }
};
// A constellation seen from the side: end

// research train (ops): begin -- machine-translated, agent-reviewed 2026-11-24 (not native-reviewed): forge #558, #561, #562, #563.
// The live operations view (copy/en.ops.js), and the two kinds an Earth event card gains (copy/en.facts.js, en.later.js).
COPY.ops = {
  "label": "Live-Betrieb",
  "tabs": {
    "state": "Zahlen",
    "reentry": "Beinahe",
    "dsn": "Tiefraum",
    "events": "Erde"
  },
  "titles": {
    "state": "Lage im All",
    "reentry": "Wiedereintritte und Beinahe-Zusammenstöße",
    "dsn": "Wer mit wem funkt",
    "events": "Ereignisse auf der Erde"
  },
  "loading": "Unsere Kopie wird gelesen…",
  "couldNot": "Konnte nicht nachsehen: Unsere Kopie davon ist noch nicht da.",
  "retry": "Nochmal versuchen",
  "asOf": "Stand {date}",
  "read": "gelesen {ago}",
  "source": "Quelle: {source}",
  "flyTo": "Hinfliegen",
  "openCard": "Steckbrief öffnen",
  "entry": {
    "title": "Live",
    "state": "Lage im All",
    "reentry": "Wiedereintritte und Beinahe-Zusammenstöße",
    "dsn": "Deep Space Network jetzt",
    "events": "Brände, Stürme, Vulkane, Fluten"
  },
  "state": {
    "lead": "Was dort oben ist, gezählt aus öffentlichen Katalogen.",
    "live": "Live",
    "frozen": "Eingefroren {quarter}",
    "quarter": "Q{n} {year}",
    "heroLabel": "Die drei Zahlen",
    "labels": {
      "earth_orbit": "Objekte in der Erdumlaufbahn",
      "payloads": "Satelliten in der Erdumlaufbahn",
      "working_payloads": "Satelliten, die noch arbeiten",
      "rocket_bodies": "Ausgebrannte Raketenstufen",
      "debris": "Verfolgte Trümmerteile",
      "starlink": "Starlink-Satelliten im Orbit",
      "owners": "Länder und Gruppen mit eigenem Satelliten",
      "launches_year": "Orbitalstarts {year}",
      "beyond_earth": "Raumsonden jenseits der Erdumlaufbahn",
      "beyond_working": "Davon noch in Betrieb",
      "came_down_30d": "In den letzten 30 Tagen abgestürzt",
      "people": "Menschen auf den Raumstationen",
      "dsn_now": "Sonden, die gerade mit dem DSN funken"
    },
    "short": {
      "earth_orbit": "Objekte in der Erdumlaufbahn",
      "people": "Menschen auf den Stationen",
      "launches_year": "Orbitalstarts {year}"
    },
    "ownersHead": "Satelliten nach Eigentümer",
    "ownersOther": "Alle anderen",
    "sparkHead": "Seit 2016, ein Punkt je Quartal",
    "sparkPayloads": "Satelliten im Orbit",
    "sparkDebris": "Verfolgte Trümmer",
    "sparkLaunches": "Starts je Quartal",
    "howLive": "Gezählt aus dem Katalog von CelesTrak, gelesen am {date}.",
    "howBack": "Aus dem heutigen Katalog auf den {date} zurückgerechnet.",
    "peopleSource": "Launch Library 2, The Space Devs",
    "dsnSource": "DSN Now der NASA",
    "cite": "Zitieren",
    "citeText": "Space Radar, „Lage im All“, {quarter}, eingefroren am {frozen}, spaceradar.ai/state-of-space/ (Daten: CelesTrak SATCAT).",
    "copied": "Kopiert",
    "pageLink": "Die Seite mit jedem Quartal",
    "owners": {
      "US": "Vereinigte Staaten",
      "PRC": "China",
      "CIS": "Russland und die frühere UdSSR",
      "UK": "Vereinigtes Königreich",
      "JPN": "Japan",
      TBD: "Eigentümer noch unbekannt",
      "FR": "Frankreich",
      "IND": "Indien",
      "IT": "Italien",
      "GER": "Deutschland",
      "ITSO": "Intelsat",
      "ESA": "Europäische Weltraumorganisation",
      "CA": "Kanada",
      "SKOR": "Südkorea"
    },
    "note": "Ein Start zählt, wenn er die Umlaufbahn erreicht hat. In Betrieb heißt: CelesTrak führt ihn als in Betrieb."
  },
  "reentry": {
    "recentHead": "In den letzten 30 Tagen abgestürzt",
    "recentNone": "Nichts aus dem Katalog ist in den letzten 30 Tagen abgestürzt.",
    "recentRow": "{kind}, {owner} · abgestürzt am {date}",
    "lowestHead": "Am tiefsten jetzt",
    "lowestLead": "Die {n} tiefsten von {total} ganzen Bahnen unter {km} km: Sie stürzen als Nächste ab.",
    "lowestRow": "{peri} bis {apo} km",
    "noPrediction": "Kein Datum: Der Katalog sagt, wie tief, nicht wann. Die Zeitfenster von Space-Track brauchen ein Konto.",
    "closeHead": "Engste Begegnungen dieser Woche",
    "closeLead": "Die Vorhersagen von CelesTrak, höchste Wahrscheinlichkeit zuerst. Wir berechnen keine.",
    "closeRow": "{range} m Abstand · {speed} km/s",
    "closeWhen": "{date} UTC",
    "closeChance": "1 zu {n}",
    "closeChanceHigh": "mehr als 1 zu 10",
    "closeNote": "Die Wahrscheinlichkeit von CelesTrak nimmt an, dass niemand ausweicht. Die meisten Paare in Betrieb sind Starlinks, die ausweichen können.",
    "closePro": "Pro kann dich alarmieren, wenn für einen Satelliten, dem du folgst, eine Annäherung vorhergesagt ist.",
    "closeProLink": "Pro ansehen",
    "approachNote": "Größte Annäherung am {when} UTC: {m} m Abstand, laut Vorhersage von CelesTrak SOCRATES.",
    "approachNoteNoRange": "Größte Annäherung am {when} UTC, laut Vorhersage von CelesTrak SOCRATES.",
    "approachMissing": "NORAD {n} ist nicht auf dieser Karte.",
    "approachNone": "Keines der beiden Objekte ist auf dieser Karte.",
    "approachOld": "Das ist Tage her; die Bahnen haben sich seitdem verändert.",
    "approachDrawn": "Die Karte zeichnet beide nach öffentlichen Bahndaten, die um Kilometer danebenliegen können.",
    "approachShadow": "Beide stehen in diesem Moment im Erdschatten.",
    "approachEpoch": "Bahnelemente von NORAD {n}: CelesTrak, {when}.",
    "approachOther": "{name} · NORAD {n}",
    "approachRange": "{m} m",
    "approachBad": "Diese Karte kann den Annäherungslink nicht lesen.",
    "filters": {
      "all": "Alle",
      "debris": "Mit Trümmern",
      "rocket": "Mit Raketenstufe",
      "working": "Zwei in Betrieb"
    },
    "filterLabel": "Begegnungen zeigen",
    "closeNone": "Keine dieser Art in der Liste von CelesTrak.",
    "closeCouldNot": "Konnte nicht nachsehen: Unsere Kopie der Liste von CelesTrak ist noch nicht da.",
    "kinds": {
      "payload": "Satellit",
      "rocket_body": "Raketenstufe",
      "debris": "Trümmer",
      "unknown": "Unbekannt"
    },
    "momentHead": "2009: der erste Zusammenstoß zweier Satelliten",
    "moment": "Iridium 33 und Kosmos 2251 ansehen",
    "momentHint": "Ein Moment: der Aufprall und die zwei Wolken über die Jahre",
    "sources": "Der Katalog: CelesTrak SATCAT, gelesen am {date}. Begegnungen: CelesTrak SOCRATES Plus, gelesen am {close}."
  },
  "dsn": {
    "lead": "Welche Antenne mit welcher Sonde funkt, laut DSN Now der NASA.",
    "lines": "Linien auf der Karte",
    "linesTitle": "Eine Linie von jeder Antenne zu der Sonde ziehen, die sie hört",
    "linesNote": "Linien gibt es nur zu Sonden, die die Karte zeigt; dafür muss Sonden und Teleskope an sein.",
    "none": "Gerade hat keine Sonde Kontakt.",
    "stale": "Die Daten sind {ago} alt: Diese Kontakte können vorbei sein.",
    "row": "{dishes} · {dir}",
    "both": "in beide Richtungen",
    "down": "sendet zur Erde",
    "up": "hört die Erde",
    "light": "{t} für eine Richtung",
    "lightS": "{n} s",
    "lightMin": "{m} min {s} s",
    "lightH": "{h} h {m} min",
    "notDrawn": "nicht auf dieser Karte",
    "sites": {
      "gdscc": "Goldstone",
      "mdscc": "Madrid",
      "cdscc": "Canberra"
    },
    "sources": "Deep Space Network der NASA, DSN Now, gelesen {ago}. Ein inoffizieller Datenstrom ohne eigene Bedingungen."
  },
  "events": {
    "lead": "Offene Ereignisse, die die NASA verfolgt, mit dem zuletzt gemeldeten Ort.",
    "filterLabel": "Ereignisse zeigen",
    "kinds": {
      "all": "Alle",
      "wildfire": "Brände",
      "storm": "Stürme",
      "volcano": "Vulkane",
      "flood": "Fluten"
    },
    "kindOne": {
      "wildfire": "Brand",
      "storm": "Sturm",
      "volcano": "Vulkan",
      "flood": "Flut"
    },
    "row": "{kind} · {date}",
    "none": "Kein offenes Ereignis dieser Art in der Liste der NASA.",
    "map": "Mit der Karte {map}",
    "noMap": "Dafür gibt es hier keine Tageskarte",
    "mapOff": "Karte aus",
    "disclaimer": "EONET der NASA: zum Anschauen, kein amtlicher Nachweis von Ort oder Zeit.",
    "sources": "NASA EONET, gelesen {ago}. Karten: NASA GIBS."
  }
};
COPY.earthEvent.kinds.storm = "Schwerer Sturm";
COPY.earthEvent.kinds.flood = "Flut";
COPY.templates.earthevent.lead.storm = "{name} ist ein schwerer Sturm, dessen Zentrum bei der letzten Meldung am {date} hier war";
COPY.templates.earthevent.lead.flood = "{name} ist eine hier gemeldete Flut, zuletzt am {date}";
// research train (ops): end
// The platform bridge (copy/en.js favs, copy/en.later.js account): begin -- machine-drafted, agent-read, not native-reviewed
COPY.favs = {"add": "Zu deinen Favoriten hinzufügen", "remove": "In deinen Favoriten. Drücke, um es zu entfernen", "addTrip": "{name} zu deinen Favoriten hinzufügen", "removeTrip": "{name} ist in deinen Favoriten. Drücke, um es zu entfernen"};
COPY.account = {"signIn": "Anmelden", "open": "Dein Konto", "openNamed": "Dein Konto, {name}"};
// The platform bridge: end

// research train (live): begin -- machine-translated, agent-reviewed 2026-11-24 (not native-reviewed): forge #544, #546, #547, #548.
// A catalogue's day in Coming up (copy/en.js nextList), and the four sections of copy/en.live.js.
COPY.nextList.dataRelease = "{name} wird am {date} veröffentlicht: der Tag, den die Agentur nennt, ohne Uhrzeit";
COPY.nextList.classOf.dataRelease = "Der Tag, den die Agentur nennt; eine Uhrzeit veröffentlicht sie nicht";
COPY.nextList.row.dataReleaseTitle = "{name} wird veröffentlicht";
COPY.nextList.row.dataRelease = "{date} · Tag der Agentur";
COPY.releaseDay = {
  "chipDays": "{name} · in {n} Tagen",
  "chipTomorrow": "{name} · morgen",
  "chipToday": "{name} · heute",
  "chipOut": "{name} ist erschienen",
  "chipLabel": "{name} wird am {date} veröffentlicht. Öffnet den Steckbrief von {object}",
  "section": "{name}, {date}",
  "inDays": "Erscheint in {n} Tagen, am {date}, dem Tag, den die Agentur nennt. Eine Uhrzeit ist nicht veröffentlicht.",
  "tomorrow": "Erscheint morgen, am {date}, dem Tag, den die Agentur nennt. Eine Uhrzeit ist nicht veröffentlicht.",
  "today": "Erscheint heute, am {date}. Die Agentur nennt keine Uhrzeit.",
  "out": "Seit dem {date} verfügbar.",
  "hintDays": "in {n} Tagen",
  "hintTomorrow": "morgen",
  "hintToday": "heute",
  "hintOut": "erschienen",
  "sources": "Datum und Inhalt: {publisher}, abgerufen am {date}.",
  "sourceLink": "Die Seite der Agentur",
  "journal": "Mehr dazu im Journal",
  "dates": {
    "gaia-dr4": {
      "what": "Gaia DR4 ist der vierte Gaia-Katalog der ESA: 66 Monate Messungen, von Juli 2014 bis Januar 2020, an etwa 2,8 Milliarden Sternen und anderen Quellen. Der größte Teil seiner 400 Terabyte sind die einzelnen Messungen hinter den Mittelwerten.",
      "stars": "An diesem Tag ändert sich auf dieser Karte nichts. Ihre 2,5 Millionen Sterne in 3D stammen aus den Katalogen HYG und AT-HYG, deren Entfernungen größtenteils aus Gaia DR3 kommen, der Veröffentlichung davor.",
      "after": "Nach dem Tag lesen wir die neuen Daten und ihre Nutzungsbedingungen und entscheiden dann, was wir erneuern, zuerst die Entfernungen und Bewegungen der Sterne. Bis das erledigt ist und hier steht, bleiben die Sterne, wie sie sind.",
      "where": "Die Raumsonde Gaia selbst wurde im März 2025 abgeschaltet und von L2 weg auf eine eigene Bahn um die Sonne geschoben. Dieser Steckbrief zeigt, wo sie jetzt ist.",
      "publisher": "ESA"
    }
  }
};
COPY.spacePanel = {
  "section": "Weltraumwetter",
  "hintKp": "Kp {kp}",
  "hintNone": "Kp-Index der NOAA",
  "measuredHead": "Gemessen",
  "forecastHead": "Vorhersage, nächste drei Tage",
  "day": "{day}",
  "dayValue": "bis Kp {kp}",
  "dayWords": "{word}",
  "noForecast": "Die Datei der NOAA enthält keine Vorhersage für die nächsten Tage.",
  "kindNote": "„Gemessen“ ist der Messwert der NOAA für die letzten Abschnitte von drei Stunden; die nächsten Tage sind ihre Vorhersage, in Schritten von drei Stunden erstellt, und sie können sich ändern.",
  "stormHead": "Was ein Sturm bewirkt",
  "storm": {
    "satellites": "Satelliten: Ab G2 ändert sich die Bremswirkung der Luft in niedrigen Bahnen, und ihre vorhergesagten Wege verschieben sich; ab G3 sinken niedrige Satelliten schneller.",
    "navigation": "Navigation: Ab G3 kann die Satellitennavigation ab und zu ausfallen; bei G4 und G5 ist sie stundenlang, sogar tagelang gestört.",
    "radio": "Funk: Ab G2 wird die Kurzwelle nahe den Polen schwächer, und bei G5 kann sie für einen oder zwei Tage ganz ausfallen.",
    "aurora": "Polarlicht: Einen G1-Sturm sieht man im hohen Norden und Süden; jede Stufe bringt es etwa 5 Grad magnetischer Breite näher an den Äquator, bis etwa 40 Grad bei G5."
  },
  "aurora": "Polarlicht auf dem Globus zeigen",
  "auroraTitle": "Die Polarlicht-Ebene: die Vorhersage der NOAA für die nächsten 30 bis 90 Minuten",
  "sources": "Kp: NOAA SWPC, gemeinfrei. Was ein Sturm bewirkt: die Weltraumwetter-Skalen der NOAA, abgerufen am {date}.",
  "scalesLink": "Die Skalen der NOAA",
  "none": "Das Weltraumwetter der NOAA ließ sich gerade nicht lesen."
};
COPY.issCam = {
  "section": "Livekamera",
  "hint": "Stream der NASA",
  "lead": "Die NASA streamt das Bild von Kameras auf der Raumstation. Es lädt erst, wenn du es willst, von YouTube.",
  "watch": "Live von der Raumstation ansehen",
  "watchTitle": "Öffnet das Livevideo der NASA neben der Karte; es verbindet sich mit YouTube",
  "privacy": "Ein Druck darauf verbindet dich mit YouTube im erweiterten Datenschutzmodus; ab dann gelten die Nutzungsbedingungen und die Datenschutzerklärung von YouTube.",
  "dark": "Das Bild ist oft schwarz, blau oder ein Testbild: Die Raumstation verbringt auf den meisten Umläufen mehr als ein Drittel der Zeit im Erdschatten, und der Stream bricht ab, wenn sie den Kontakt zum Boden verliert.",
  "sunlit": "Gerade ist die Raumstation im Sonnenlicht: Wenn der Stream läuft, zeigt er vielleicht die Tagseite.",
  "shadow": "Gerade ist die Raumstation im Erdschatten: Rechne mit einem dunklen Bild, bestenfalls mit den Lichtern von Städten.",
  "title": "Live von der Raumstation",
  "close": "Livekamera schließen",
  "frameTitle": "Livevideo der NASA von der Internationalen Raumstation, auf YouTube",
  "loading": "YouTube wird nach dem Stream der NASA gefragt…",
  "credit": "Video: NASA, auf YouTube. Der Globus daneben ist unsere Karte, nicht die Kamera.",
  "onYoutube": "Auf YouTube öffnen",
  "nasaLive": "NASA Live",
  "checked": "Stream-Link geprüft am {date}."
};
COPY.dayCard = {
  "thisDayKicker": "An diesem Tag · {year}",
  "nearKicker": "{date} {year}",
  "thisDayTitle": "{mission}: {event}",
  "earthKicker": "Die Erde heute",
  "earthTitleNorth": "Die Sonne steht senkrecht über {deg}° N",
  "earthTitleSouth": "Die Sonne steht senkrecht über {deg}° S",
  "earthLine": "Noch {n} Tage bis zur {season}.",
  "earthLineOne": "Die {season} ist morgen.",
  "earthLineToday": "Heute ist die {season}.",
  "skyKicker": "Der Himmel heute",
  "skyTitle": "Mond: {phase}, zu {pct} % beleuchtet",
  "skyMorning": "Vor der Morgendämmerung: {list}.",
  "skyEvening": "Nach der Abenddämmerung: {list}.",
  "skyNoPlanets": "Kein heller Planet steht weit genug aus dem Glanz der Sonne heraus.",
  "share": "Steckbrief von heute teilen",
  "shareTitle": "Den Steckbrief von heute teilen: den Link, den Text und ein Bild",
  "shareName": "Heute im Weltraum, {date}",
  "sources": "Quellen: {list}.",
  "sourceMission": "{name}",
  "sourceSky": "Sonne, Mond und Planeten, hier berechnet (Astronomy Engine)"
};
// research train (live): end
// A card's Pictures and news (ui/cardmedia.js, copy/en.media.js; forge internal #556), machine-drafted: begin
COPY.media = {
  "pictures": "Fotos",
  "journal": "Aus dem Journal",
  "reads": "Lange Texte",
  "pages": "Offizielle Seiten",
  "archives": "In den Archiven suchen",
  "credit": "{credit}, {licence}",
  "photoAlt": "{name}, fotografiert von {by}",
  "photoAltPlain": "Ein Foto von {name}",
  "photoOpen": "Das Bild auf {site}",
  "own": "Unser eigenes Bild",
  "posted": "Veröffentlicht am {date}",
  "readOnTitle": "Der lange Text mit seinen Bildern, auf dieser Website",
  "onJournal": "Im Journal",
  "pageTitle": "{name}: die eigene Seite der Raumfahrtagentur, in einem neuen Tab",
  "nasa": "NASA-Bild- und Videobibliothek",
  "nasaTitle": "Bilder, Filme und Töne der NASA zu {name}, in einem neuen Tab",
  "esahubble": "ESA/Hubble-Bilder",
  "esahubbleTitle": "Die ESA/Hubble-Bilder von {name}, in einem neuen Tab",
  "esawebb": "ESA/Webb-Bilder",
  "esawebbTitle": "Die ESA/Webb-Bilder von {name}, in einem neuen Tab",
  "archivesNote": "Diese Links öffnen die eigene Suche des jeweiligen Archivs nach dem Namen; ihre Bedingungen stehen auf ihren Seiten, und wir zeigen hier nichts von ihnen.",
  "empty": "Zu {name} haben wir noch kein Foto, keinen Beitrag und keinen langen Text. Die Archive unten haben vielleicht etwas."
};
COPY.mediaRow = {
  "row": "Bilder und Neuigkeiten",
  "loading": "Wir sammeln, was wir haben…",
  "failed": "Die Liste wurde nicht geladen. Schließe diese Zeile und öffne sie erneut."
};
// A card's Pictures and news: end

// The train of 2026-11-24 (forge internal #545, #554, #555): begin -- the Embed tab of the share sheet (copy/en.embedtab.js), the star of your year (copy/en.yourstar.js), the network chips (copy/en.networks.js) and the search's new rows (copy/en.later.js searchRows), machine-drafted
COPY.embedTab = {
  "tabsLabel": "Teilen oder einbetten",
  "share": "Teilen",
  "embed": "Einbetten",
  "lede": "Setz diese Live-Ansicht in deine eigene Seite: eine Klassenseite, einen Blog oder eine Folie.",
  "size": "Größe",
  "sizes": {
    "small": "Klein",
    "medium": "Mittel",
    "large": "Groß"
  },
  "sizeTitle": "{w} mal {h} Pixel; auf dem Handy wird sie schmaler",
  "credit": "Eine Quellenzeile darunter setzen",
  "creditLine": "Live-Ansicht von {link}",
  "code": "Code zum Einfügen",
  "copy": "Einbettungscode kopieren",
  "copyTitle": "Kopiert den Code, der diese Live-Ansicht in eine Webseite setzt",
  "preview": "Vorschau",
  "previewTitle": "Öffnet die Einbettung allein in einem neuen Tab",
  "note": "Leser sehen die Live-Ansicht und einen Link „In Space Radar öffnen“. Auf ihrem Gerät wird nichts gespeichert: kein Cookie, kein Tracker.",
  "docs": "Mehr Größen, Reisen und die ganze Karte: die Seite zum Einbetten"
};
COPY.yourStar = {
  "title": "Der Stern deines Jahres",
  "close": "Den Stern deines Jahres schließen",
  "lede": "Licht braucht ein Jahr für ein Lichtjahr. Den Stern, der so viele Lichtjahre entfernt ist, wie du Jahre alt bist, siehst du heute Nacht also in Licht, das ihn bei deiner Geburt verlassen hat.",
  "dateLabel": "Geburtstag",
  "placeLabel": "Ort, für den Himmel jener Nacht (freiwillig)",
  "placeHint": "Berlin, Wien, Zürich…",
  "placeUnknown": "Dieser Ort ist nicht in der Liste, daher wird der Himmel für 21 Uhr nach deiner Uhr berechnet.",
  "go": "Meinen Stern finden",
  "finding": "Die benannten Sterne werden durchsucht…",
  "needDate": "Gib zuerst einen Geburtstag ein.",
  "badDate": "Diesen Tag kann das Feld nicht lesen. Wähle einen zwischen 1900 und heute.",
  "future": "Dieser Tag ist noch nicht gekommen. Wähle einen Tag in der Vergangenheit.",
  "noStars": "Die Sterne sind nicht geladen. Versuch es gleich noch einmal.",
  "eyebrow": "Der Stern deines Jahres",
  "eyebrowOnWay": "Das Licht deines Sterns ist unterwegs",
  "where": "Im Sternbild {constellation}, {ly} Lichtjahre entfernt",
  "distance": "{ly} Lichtjahre entfernt",
  "left": "Das Licht, das du heute Nacht von ihm siehst, hat ihn im {when} verlassen, als du geboren wurdest.",
  "leftYear": "Das Licht, das du heute Nacht von ihm siehst, hat ihn im {when} verlassen, etwa als du {year} geboren wurdest.",
  "band": "Seine Entfernung ist auf etwa {err} Lichtjahre in jede Richtung bekannt, also ist das Licht zwischen {from} und {to} aufgebrochen.",
  "monthsIn": "",
  "monthsFrom": "",
  "monthYear": "{month} {year}",
  "onItsWay": "So nah ist noch kein Stern. Das Licht, das {name} an deinem Geburtstag verlassen hat, ist noch auf den {ly} Lichtjahren unterwegs: Es kommt im {when} an.",
  "errFrom": {
    "gaia": "Der Fehler ist der von Gaia: die Parallaxe des Sterns und ihre eigene Unsicherheit.",
    "range": "Der Fehler ist der Bereich, den der Katalog für diesen Stern angibt.",
    "modelled": "Der Fehler ist aus der Genauigkeit von Hipparcos modelliert (eine halbe Millibogensekunde); der Katalog gibt für diesen Stern keinen an."
  },
  "moon": "Der Mond: {phase}, zu {pct} % beleuchtet",
  "planetsPlace": "Nach der Dämmerung über {place} zu sehen: {list}",
  "planetsClock": "Am Abendhimmel: {list}",
  "planetsNone": "Kein heller Planet stand am Abendhimmel.",
  "formatLabel": "Form der Karte",
  "formats": {
    "landscape": "Breit",
    "square": "Quadrat",
    "story": "Story"
  },
  "share": "Teilen",
  "shareTitle": "Teilt die Karte und ihren Link",
  "download": "Herunterladen",
  "downloadTitle": "Speichert die Karte als PNG-Bild",
  "copyLink": "Link kopieren",
  "copyLinkTitle": "Ein Link, der diese Karte wieder öffnet",
  "fly": "Zum Stern fliegen",
  "flyTitle": "Schließt dies und fliegt in der 3D-Karte zum Stern",
  "sky": "Jene Nacht ansehen",
  "skyTitle": "Stell dich auf den Boden und schau dir den Himmel jenes Abends an",
  "copied": "Link kopiert",
  "copyRefused": "Kopieren wurde gerade verweigert",
  "shareFailed": "Teilen hat hier nicht geklappt. Lade die Karte stattdessen herunter.",
  "cardAlt": "Eine Karte: {name}, der Stern, dessen Licht im Jahr deiner Geburt aufgebrochen ist, mit den Sternen um ihn herum.",
  "privacy": "Nichts wird gespeichert oder gesendet. Das Datum bleibt auf dieser Seite und im Link nur, wenn du ihn teilst; der Ort nie.",
  "footer": "SPACERADAR.AI · EINE LIVE-KARTE DES WELTRAUMS"
};
COPY.networks = {
  "title": "Satellitennetze",
  "names": {
    "starlink": "Starlink",
    "oneweb": "OneWeb",
    "gps": "GPS",
    "glonass": "GLONASS",
    "galileo": "Galileo",
    "beidou": "BeiDou",
    "iridium": "Iridium",
    "kuiper": "Kuiper",
    "qianfan": "Qianfan",
    "stations": "Stationen",
    "debris": "Trümmer",
    "geo": "Geostationär"
  },
  "chipCount": "{name}: jetzt {n} auf der Karte. Hervorheben",
  "chipNoCount": "{name}: auf der Karte hervorheben",
  "clear": "Zurücksetzen",
  "clearTitle": "Alle Punkte wieder zeigen",
  "noteLoad": "Die Zahlen erscheinen, sobald die Satelliten geladen sind: Tippe ein Netz an (7 MB).",
  "noteCounted": "Gezählt im jetzt geladenen Katalog (CelesTrak), nach den Namen, die die Betreiber ihnen geben."
};
Object.assign(COPY.searchRows, {
  "yourStar": "Der Stern deines Jahres",
  "yourStarSub": "Sein Licht ging bei deiner Geburt los",
  "yourStarWords": "geburtstag geboren geburt jahr mein stern stern meines jahres stern deines jahres alter lichtjahre",
  "ask": "Verstanden: {what}",
  "askSub": "Drücken, um es auf der Karte hervorzuheben",
  "askJoin": " · ",
  "askGroups": {
    "starlink": "Starlink",
    "oneweb": "OneWeb",
    "kuiper": "Kuiper",
    "qianfan": "Qianfan",
    "gps": "GPS",
    "glonass": "GLONASS",
    "galileo": "Galileo",
    "beidou": "BeiDou",
    "iridium": "Iridium",
    "stations": "bemannte Stationen",
    "debris": "Weltraumschrott",
    "geo": "der geostationäre Ring",
    "sats": "Satelliten"
  },
  "askPlace": "über {place}",
  "askOwner": "aus {owner}",
  "askToday": "heute gestartet",
  "askDays": "in den letzten {n} Tagen gestartet",
  "askYear": "{year} gestartet",
  "askWords": {
    "over": "über|oberhalb|in",
    "from": "aus|von",
    "launched": "gestartet|start|gestartete|neue",
    "today": "heute",
    "week": "diese woche|woche",
    "month": "diesen monat|monat",
    "year": "dieses jahr",
    "groups": {
      "stations": "stationen|raumstationen|raumstation",
      "debris": "trümmer|weltraumschrott|schrott",
      "geo": "geostationär|geostationäre",
      "sats": "satelliten|satellit"
    }
  }
});
COPY.yourStar.skyOn = "Der Himmel am {date}";
COPY.yourStar.leftNear = "Das Licht, das du heute Nacht von ihm siehst, ist im {when} losgegangen: Kein benannter Stern ist genau so viele Lichtjahre entfernt, wie du alt bist, und dieser kommt am nächsten.";
// The train of 2026-11-24: end
// research train (catalogues): begin -- machine-translated, agent-reviewed 2026-11-24 (not native-reviewed): forge #551, #553, #560, #564.
// The catalogues' shared words (copy/en.catalogues.js); each catalogue's own words sit between its markers below.
COPY.catalogueEntry = {
  "title": "Kataloge",
  "launches": "Jeder Orbital- und Tiefraumstart seit 1957",
  "calendar": "Himmelskalender",
  "eclipse": "Finsternis am 2. August 2027: Sehe ich sie?",
  "asteroids": "Erdnahe Asteroiden",
  "exoplanets": "Exoplaneten-Explorer"
};
COPY.catalogue = {
  "label": "Kataloge",
  "titles": {
    "launches": "Jeder Orbital- und Tiefraumstart seit 1957",
    "calendar": "Himmelskalender",
    "eclipse": "Finsternis am 2. August 2027",
    "asteroids": "Erdnahe Asteroiden",
    "exoplanets": "Exoplaneten-Explorer"
  },
  "loading": "Der Katalog wird gelesen…",
  "failed": "Dieser Katalog ließ sich nicht laden. Versuch es später noch einmal.",
  "retry": "Noch einmal",
  "sortTitle": "Nach {col} sortieren",
  "rowTitle": "Zu {name}",
  "showing": "{shown} von {n} angezeigt",
  "showingAll": "{n} Zeilen",
  "none": "Nichts passt zu diesen Filtern.",
  "more": "{n} weitere zeigen",
  "all": "Alle",
  "search": "Nach Namen filtern",
  "clear": "Filter zurücksetzen",
  "sourceLabel": "Quelle",
  "licenceLabel": "Lizenz",
  "sourceTail": ". {text}",
  "asOf": "Stand {date}",
  "savedCopy": "Unsere gespeicherte Kopie, gelesen am {date}",
  "bundledCopy": "Die mit der Karte gelieferte Kopie, gelesen am {date}",
  "unknown": "—"
};
// research train (catalogues): launch archive: begin
COPY.launchArchive = {
  "lead": "{n} Startversuche seit Sputnik 1, in die Erdumlaufbahn und darüber hinaus. Wähle einen, um zu seinem Startplatz zu fliegen.",
  "tableLabel": "Startversuche",
  "columns": {
    "date": "Datum (UTC)",
    "vehicle": "Rakete",
    "site": "Startplatz",
    "payload": "Nutzlast",
    "outcome": "Ergebnis"
  },
  "outcome": {
    "S": "Erfolg",
    "F": "Fehlschlag",
    "P": "Teilerfolg",
    "E": "Explosion auf der Startrampe",
    "A": "Abbruch auf der Startrampe",
    "U": "Unbekannt"
  },
  "partial": "Teilerfolg, {pct} %",
  "outcomeTitle": "GCAT rechnet ihn in seiner Zuverlässigkeitsstatistik mit {pct} % an",
  "filters": {
    "outcome": "Ergebnis",
    "when": "Wann",
    "country": "Startplatz in",
    "text": "Rakete, Nutzlast oder Startplatz"
  },
  "outcomeChips": {
    "all": "Alle",
    "S": "Erfolg",
    "F": "Fehlschlag",
    "P": "Teilerfolg",
    "other": "Andere"
  },
  "whenAny": "Jedes Jahr",
  "decades": "Jahrzehnte",
  "years": "Jahre",
  "decade": "Die {d}er",
  "countryAll": "Überall",
  "elsewhere": "Anderswo",
  "soviet": "Sowjetunion",
  "noPlace": "GCAT nennt für diesen Startplatz noch keinen Ort, daher kann der Globus nicht dorthin.",
  "flewTo": "Auf dem Globus: {site}, Rampe {pad}",
  "flewToNoPad": "Auf dem Globus: {site}",
  "replay": {
    "title": "Wiedergabe auf dem Globus",
    "play": "Abspielen",
    "pause": "Pause",
    "playTitle": "Spielt jeden Start ab {year} ab, zwei Jahre pro Sekunde",
    "year": "Jahr",
    "yearValue": "{year}: {n} Startversuche",
    "reduced": "Bewegung ist reduziert: Schieb den Regler, um durch die Jahre zu gehen.",
    "note": "Bögen zur Veranschaulichung: Jeder beginnt am echten Startplatz und zeigt in die Richtung, die die geplante Bahn erlaubt, zum Äquator hin; genau nach Osten, wo GCAT keine Bahn nennt. Ein Fehlschlag endet früher."
  },
  "sourceName": "GCAT, Jonathan McDowell",
  "licence": "CC BY 4.0"
};
// research train (catalogues): launch archive: end

// research train (catalogues): sky calendar: begin
COPY.skyCalendar = {
  "lead": "Die datierten Ereignisse am Himmel, berechnet mit der Astronomie der Karte selbst. Zeiten in UTC.",
  "prev": "Vorheriger Monat",
  "next": "Nächster Monat",
  "filterLabel": "Zeigen",
  "cats": {
    "all": "Alle",
    "eclipses": "Finsternisse",
    "showers": "Sternschnuppenströme",
    "moons": "Vollmonde",
    "planets": "Planeten",
    "seasons": "Sonnenwenden",
    "missions": "Missionen",
    "launches": "Starts"
  },
  "titles": {
    "shower": "Maximum der {shower}",
    "solarTotal": "Totale Sonnenfinsternis",
    "solarAnnular": "Ringförmige Sonnenfinsternis",
    "solarPartial": "Partielle Sonnenfinsternis",
    "lunarTotal": "Totale Mondfinsternis",
    "lunarPartial": "Partielle Mondfinsternis",
    "fullMoon": "Vollmond",
    "conjunction": "{a} und {b} dicht beieinander",
    "juneSolstice": "Junisonnenwende",
    "decemberSolstice": "Dezembersonnenwende",
    "missionOrbit": "{mission} schwenkt in eine Umlaufbahn um {world} ein"
  },
  "details": {
    "shower": "Bis zu etwa {zhr} pro Stunde unter einem perfekt dunklen Himmel",
    "conjunction": "Am nächsten {deg}° voneinander entfernt",
    "fullMoon": "{km} km von der Erde entfernt",
    "eclipse": "Größte Finsternis zu dieser Zeit",
    "mission": "Das Datum der Agentur, ganztägig",
    "launch": "So, wie Launch Library 2 ihn jetzt führt",
    "launchRough": "Noch keine genaue Uhrzeit angekündigt"
  },
  "when": "{date}, {time} UTC",
  "allDay": "{date}, ganztägig",
  "open": "Die Karte zu diesem Zeitpunkt öffnen: {name}",
  "add": "Zum Kalender hinzufügen",
  "addTitle": "{name} zu deinem Kalender hinzufügen (eine .ics-Datei)",
  "more": "Mehr lesen",
  "moreTitle": "Die Seite über {name}",
  "empty": "Diesen Monat steht nichts in unserem Kalender.",
  "count": "{n} in diesem Monat",
  "subscribe": "Abonnieren",
  "subscribeLead": "Eine Kalender-App, die abonniert, schaut einmal am Tag nach.",
  "subscribeAll": "Alle Himmelsereignisse abonnieren",
  "subscribeTitle": "{name} in deiner Kalender-App abonnieren",
  "sourceName": "Das Register der /events/-Seiten, berechnet mit Astronomy Engine",
  "checked": "von einem Menschen geprüft am {date}",
  "launchesSource": "Starts: Launch Library 2 (The Space Devs), so wie die Karte sie hat",
  "showers": {
    "quadrantids": "Quadrantiden",
    "lyrids": "Lyriden",
    "eta-aquariids": "Eta-Aquariiden",
    "alpha-capricornids": "Alpha-Capricorniden",
    "southern-delta-aquariids": "Südliche Delta-Aquariiden",
    "perseids": "Perseiden",
    "draconids": "Draconiden",
    "orionids": "Orioniden",
    "southern-taurids": "Südliche Tauriden",
    "northern-taurids": "Nördliche Tauriden",
    "leonids": "Leoniden",
    "geminids": "Geminiden",
    "ursids": "Ursiden"
  },
  "feeds": {
    "sky-events.ics": "Alle Himmelsereignisse",
    "eclipses.ics": "Sonnen- und Mondfinsternisse",
    "showers.ics": "Sternschnuppenströme",
    "moons.ics": "Vollmonde",
    "planets.ics": "Planeten dicht beieinander",
    "seasons.ics": "Sonnenwenden",
    "missions.ics": "Ereignisse von Missionen",
    "sky.ics": "Sonnenwenden, Planetenbegegnungen und Missionen"
  }
};
// research train (catalogues): sky calendar: end

// research train (catalogues): eclipse checker: begin
COPY.eclipseCheck = {
  "lead": "Am 2. August 2027 zieht der Schatten des Mondes über Südspanien, Nordafrika und Arabien. Wähle einen Ort, um zu sehen, was man dort sieht.",
  "placeLabel": "Ort",
  "placeholder": "Ein Ort oder eine Stadt",
  "check": "Prüfen",
  "useMine": "Meinen Standort verwenden",
  "locating": "Dein Browser wird gefragt…",
  "denied": "Dein Browser hat keinen Ort mitgeteilt.",
  "noMatch": "Kein Ort dieses Namens in unserer Liste. Versuch es mit einer größeren Stadt in der Nähe.",
  "suggestions": "Orte",
  "placeRow": "{name}, {country}",
  "yours": "Dein Ort",
  "at": "In {place}",
  "total": "Total: {dur} Dunkelheit",
  "annular": "Ringförmig: ein Sonnenring für {dur}",
  "partial": "Partiell: {pct} der Sonne bedeckt",
  "none": "Von hier nicht zu sehen: Der Schatten des Mondes verfehlt diesen Ort.",
  "below": "Von hier nicht zu sehen: Die Sonne steht unter dem Horizont.",
  "rises": "Die Sonne geht auf, wenn die Finsternis schon begonnen hat.",
  "sets": "Die Sonne geht unter, bevor die Finsternis vorbei ist.",
  "low": "Die Sonne steht tief: Du brauchst freie Sicht bis zum Horizont.",
  "rows": {
    "obscuration": "Sonne bedeckt",
    "magnitude": "Größe",
    "c1": "Beginn",
    "c2": "Beginn der Totalität",
    "max": "Maximum",
    "c3": "Ende der Totalität",
    "c4": "Ende",
    "duration": "Dauer der Totalität",
    "sunAlt": "Sonnenhöhe beim Maximum"
  },
  "rowsAnnular": {
    "c2": "Beginn des Rings",
    "c3": "Ende des Rings",
    "duration": "Dauer des Rings"
  },
  "time": "{utc} UTC · {local} deine Zeit",
  "dur": "{m} min {s} s",
  "pct": "{n} %",
  "deg": "{n}°",
  "openMap": "Auf dem Globus ansehen",
  "openTitle": "Die Karte beim Maximum öffnen, über der Erde",
  "safety": "Schau nur durch Finsternisbrillen nach ISO 12312-2. Nimm sie nur ab, solange die Sonne ganz bedeckt ist.",
  "method": "Hier aus den Bessel-Elementen der NASA berechnet (ΔT 71,7 s), auf etwa eine Sekunde genau.",
  "sourceName": "Finsternisvorhersagen des GSFC der NASA, von Fred Espenak",
  "licence": "Inhalt der NASA, in den USA nicht urheberrechtlich geschützt",
  "placesNote": "Orte von Natural Earth (gemeinfrei) und die Städte der Karte selbst. Was du eingibst, bleibt auf dieser Seite."
};
// research train (catalogues): eclipse checker: end

// research train (catalogues): asteroids: begin
COPY.neo = {
  "lead": "{rows} der {neo} bekannten erdnahen Asteroiden: alle gefährlichen, alle ab etwa einem Kilometer Größe und alle, die in den nächsten zehn Jahren näher als 0,05 AE vorbeikommen.",
  "tableLabel": "Erdnahe Asteroiden",
  "whichLabel": "Welche",
  "which": {
    "all": "Alle",
    "pha": "Gefährlich",
    "km": "Ein Kilometer oder mehr",
    "close": "Nahe Vorbeiflüge"
  },
  "classLabel": "Bahn",
  "classes": {
    "APO": "Apollo",
    "ATE": "Aten",
    "AMO": "Amor",
    "IEO": "Atira"
  },
  "classTitles": {
    "APO": "Kreuzt die Erdbahn von außen",
    "ATE": "Kreuzt die Erdbahn von innen",
    "AMO": "Kommt der Erdbahn von außen nahe, kreuzt sie nie",
    "IEO": "Die ganze Bahn liegt innerhalb der Erdbahn"
  },
  "searchPlaceholder": "Apophis, 2024 YR4, 433",
  "columns": {
    "name": "Name",
    "size": "Größe",
    "next": "Nächster Vorbeiflug",
    "dist": "Abstand",
    "cls": "Bahn",
    "dv": "Delta-v",
    "moid": "MOID"
  },
  "km": "{n} km",
  "m": "{n} m",
  "range": "{min} bis {max}",
  "estimated": "{range} (geschätzt)",
  "sizeMeasured": "Vom JPL gemessen",
  "sizeEstimated": "Aus der Helligkeit geschätzt (H {h}): ein heller Brocken ist die kleinere Größe, ein dunkler die größere",
  "ld": "{n} LD",
  "ldTitle": "{n}-mal der Mondabstand, {au} AE, mit {kms} km/s",
  "kms": "{n} km/s",
  "au": "{n} AE",
  "moidTitle": "Wie nah sich die beiden Bahnen höchstens kommen, kein Vorbeiflug",
  "passes": "{n} Vorbeiflüge in den nächsten zehn Jahren",
  "notes": {
    "size": "Größen sind Messungen des JPL, wo es eine gibt, sonst ein Bereich aus der Helligkeit, für einen Brocken so hell wie ein Steinasteroid oder so dunkel wie ein kohlenstoffreicher.",
    "dv": "Delta-v schätzt, wie schwer ein Brocken zu erreichen ist: die Geschwindigkeitsänderung von einer niedrigen Erdumlaufbahn bis zum Treffen (Shoemaker und Helin, 1978, wie Lance Benners Tabelle rechnet). Eine echte Mission wartet auf ihr Startfenster.",
    "place": "Eine Zeile wählen fliegt hin und zeichnet die Bahn. Der Ort wird aus der JPL-Bahn mit der Zweikörperbewegung berechnet, ist also abgeleitet und entfernt sich mit den Monaten seit dem Datum der Bahn von dem des JPL.",
    "hazard": "„Gefährlich“ bezeichnet eine Bahn, die der Erdbahn näher als 0,05 AE kommt, und einen Brocken größer als etwa 140 Meter. Es ist keine Vorhersage."
  },
  "recordWhy": "Im Katalog der erdnahen Asteroiden, weil {reasons}. Die Bahn ist die Anpassung des JPL an echte Beobachtungen; wo er auf ihr steht, wird hier mit der Zweikörperbewegung berechnet, der Ort ist also abgeleitet.",
  "reasonJoin": " und ",
  "reasons": {
    "pha": "das JPL ihn als potenziell gefährlich führt",
    "km": "er etwa einen Kilometer groß oder größer ist",
    "close": "er in den nächsten zehn Jahren näher als 0,05 AE an der Erde vorbeikommt"
  },
  "recordSource": "NASA/JPL Small-Body Database und CNEOS-Annäherungen, gelesen am {date}",
  "cloud": {
    "title": "Alle nummerierten Asteroiden",
    "toggle": "Die hellsten nummerierten Asteroiden als Punkte zeigen",
    "shown": "{shown} von {numbered} nummerierten Asteroiden, die hellsten zuerst (H {h} oder heller)",
    "loading": "Die Punkte werden gelesen…",
    "failed": "Die Punkte ließen sich nicht laden.",
    "more": "{n} weitere",
    "all": "Alle Stufen, die wir haben, sind an",
    "legend": {
      "neo": "Erdnah",
      "belt": "Hauptgürtel",
      "trojan": "Jupiter-Trojaner",
      "far": "Jenseits von Jupiter"
    },
    "note": "Nur Punkte, aus den Bahnen des JPL mit der Zweikörperbewegung berechnet und auf ein Zehntausendstel ihres Sonnenabstands gerundet. Nicht jeder Asteroid: die lichtschwachen fehlen."
  },
  "sourceSbdb": "NASA/JPL Small-Body Database (die Bahnen)",
  "sourceCad": "NASA/JPL CNEOS, Annäherungen (die Vorbeiflüge)",
  "licence": "Gemeinfrei (NASA/JPL)"
};
// research train (catalogues): asteroids: end

// research train (catalogues): exoplanets: begin
COPY.exoExplorer = {
  "lead": "Jeder bestätigte Planet um einen anderen Stern, zwei beliebige Zahlen gegeneinander. Tippe auf einen Punkt, um hinzufliegen.",
  "views": "Ansichten",
  "presets": {
    "periodRadius": "Jahreslänge und Größe",
    "zone": "Sternlicht und Stern (habitable Zone)",
    "massRadius": "Masse und Größe",
    "years": "Funde pro Jahr"
  },
  "xLabel": "Waagrecht",
  "yLabel": "Senkrecht",
  "scaleLabel": "Skala für {axis}",
  "linear": "Linear",
  "log": "Log",
  "axes": {
    "period": "Jahreslänge",
    "radius": "Größe",
    "mass": "Masse",
    "distance": "Entfernung",
    "year": "Fundjahr",
    "starTeff": "Sterntemperatur",
    "starRadius": "Sterngröße",
    "aAu": "Bahngröße",
    "insol": "Empfangenes Licht",
    "teq": "Planetentemperatur",
    "starMass": "Sternmasse"
  },
  "units": {
    "period": "Tage",
    "radius": "Erden",
    "mass": "Erden",
    "distance": "Lj",
    "year": "",
    "starTeff": "K",
    "starRadius": "Sonnen",
    "aAu": "AE",
    "insol": "Erde = 1",
    "teq": "K",
    "starMass": "Sonnen"
  },
  "axisTitle": "{name} ({unit})",
  "methods": "Gefunden durch",
  "method": {
    "transit": "Transit",
    "rv": "Wackeln",
    "microlensing": "Mikrolinse",
    "imaging": "Direktaufnahme",
    "other": "Andere Wege"
  },
  "methodTitle": "Die durch {method} gefundenen Planeten zeigen oder verbergen",
  "drawn": "{n} Planeten gezeichnet.",
  "missing": "{n} haben auf einer der beiden Achsen keinen Wert.",
  "nonPositive": "{n} haben einen Wert von null oder weniger, den eine logarithmische Skala nicht setzen kann.",
  "hidden": "{n} sind durch die Chips „Gefunden durch“ ausgeblendet.",
  "canvasLabel": "{y} gegen {x}: {n} Planeten. Die Pfeiltasten gehen sie durch, Enter öffnet einen.",
  "readout": "{name}: {x}, {y}. {method}",
  "readoutHint": "Zeig auf einen Punkt, oder fokussiere das Diagramm und nutze die Pfeiltasten.",
  "open": "{name} öffnen",
  "noRecord": "{name} ist noch nicht auf der Karte.",
  "zoneBoth": "Grünes Band: wo flüssiges Wasser bestehen könnte, für jede Sterntemperatur (Kopparapu et al. 2014). Heller: das breitere, optimistische Band.",
  "zoneSun": "Grünes Band: die habitable Zone eines Sterns wie der Sonne (Kopparapu et al. 2014). Bei kühleren Sternen liegt sie bei weniger Licht.",
  "zoneNone": "Wähle Empfangenes Licht auf einer Achse, um die habitable Zone zu sehen.",
  "zoneLab": "Probier die habitable Zone im Labor aus",
  "honesty": "Gemessene Werte aus der zusammengeführten Tabelle des Archivs; Bahngröße, Licht, Planetentemperatur und Sternmasse sind die eigenen Werte des Archivs, manche davon hat es aus den anderen berechnet. Massen und Größen, die nur als Grenzen angegeben sind, bleiben weg.",
  "extraMissing": "Die zusätzlichen Spalten ließen sich nicht lesen: Bahngröße, Licht, Planetentemperatur und Sternmasse haben keine Werte.",
  "source": "NASA Exoplanet Archive, zusammengeführte Tabelle (DOI 10.26133/NEA13)",
  "licence": "Öffentlich; das Archiv bittet um Nennung",
  "fresh": {
    "chip": "Neu in diesem Monat",
    "lead": "Planeten, die das NASA Exoplanet Archive vom {from} bis {to} veröffentlicht hat, die neuesten zuerst. Tippe auf einen, um hinzufliegen.",
    "meaning": "Veröffentlicht: der Tag, an dem das Archiv die Werte aus dem Entdeckungsartikel des Planeten herausgab. Der Artikel selbst erschien oft Wochen oder Monate früher.",
    "tableLabel": "Planeten, die das Archiv in den letzten 30 Tagen veröffentlicht hat",
    "colPlanet": "Planet",
    "colReleased": "Veröffentlicht",
    "releasedTitle": "Der Tag, an dem das NASA Exoplanet Archive die Werte aus dem Entdeckungsartikel von {name} veröffentlicht hat",
    "empty": "Keine neuen Planeten in den letzten 30 Tagen.",
    "emptyRead": "Keine neuen Planeten in den letzten 30 Tagen. Unsere Kopie des Archivs wurde am {date} gelesen.",
    "noDates": "Keine Veröffentlichungsdaten: Sie kommen mit unserer wöchentlich gespeicherten Kopie des Archivs, und diese hat keine.",
    "source": "NASA Exoplanet Archive, Tabelle der Planetensysteme (DOI 10.26133/NEA12)"
  }
};
// research train (catalogues): exoplanets: end

// research train (catalogues): end

// Morpho-kinematic planetary nebulae and Wolf-Rayet bubbles (2026-11-30)
Object.assign(COPY, {
  "deepButterfly": {
    "card": {
      "butterfly": "Nach einem echten Foto gezeichnet: Licht, Farben und Orte am Himmel stammen vom Foto. Die Tiefe ist ein Modell von Space Radar. Noch nicht von einem Astronomen geprüft."
    },
    "rows": {
      "dso-butterfly-nebula": [
        [
          "Das Licht",
          "Vom Foto, ohne seine Sterne: Ort am Himmel, Farbe und Helligkeit jedes Punktes."
        ],
        [
          "Die Tiefe",
          "Modelliert. Ein Foto hat keine Tiefe: Space Radar hat die Punkte auf eine Form gelegt, die veröffentlichte Studien nahelegen. Von der Seite gesehen ist es unser bestes Bild, keine Messung."
        ],
        [
          "Das Foto",
          "NASA, ESA and the Hubble SM4 ERO Team · public domain"
        ],
        [
          "Prüfung",
          "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
        ]
      ]
    },
    "how": "Der Vergleich von Hubble-Aufnahmen im Abstand eines Jahrzehnts mit hochauflösenden Echelle-Spektren zeigt, dass jeder Knoten in den Flügeln des Schmetterlingsnebels geradlinig mit einer Geschwindigkeit proportional zum Abstand von der Taille nach außen fliegt, was sowohl seine Entfernung von 3 800 Lichtjahren als auch seine 3D-Neigung festlegt (Szyszka und andere, 2011; Meaburn und andere, 2005, 2008)."
  },
  "deepSaturnNebula": {
    "card": {
      "saturn-nebula": "Nach einem echten Foto gezeichnet: Licht, Farben und Orte am Himmel stammen vom Foto. Die Tiefe ist ein Modell von Space Radar. Noch nicht von einem Astronomen geprüft."
    },
    "rows": {
      "dso-saturn-nebula": [
        [
          "Das Licht",
          "Vom Foto, ohne seine Sterne: Ort am Himmel, Farbe und Helligkeit jedes Punktes."
        ],
        [
          "Die Tiefe",
          "Modelliert. Ein Foto hat keine Tiefe: Space Radar hat die Punkte auf eine Form gelegt, die veröffentlichte Studien nahelegen. Von der Seite gesehen ist es unser bestes Bild, keine Messung."
        ],
        [
          "Das Foto",
          "NASA/ESA Hubble data, processed by Judy Schmidt · CC BY 2.0"
        ],
        [
          "Prüfung",
          "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
        ]
      ]
    },
    "how": "Langspalt-Echelle-Spektroskopie über zwölf Positionswinkel kartierte die Dopplergeschwindigkeit jedes Ions in NGC 7009, sodass Astronomen den Nebel tomographisch in seinen inneren länglichen Rand, die äußere Tonne und die polaren Ansae zerlegen konnten (Sabbadin und andere, 2004; Steffen und andere, 2009)."
  },
  "deepEskimo": {
    "card": {
      "eskimo": "Nach einem echten Foto gezeichnet: Licht, Farben und Orte am Himmel stammen vom Foto. Die Tiefe ist ein Modell von Space Radar. Noch nicht von einem Astronomen geprüft."
    },
    "rows": {
      "dso-eskimo-nebula": [
        [
          "Das Licht",
          "Vom Foto, ohne seine Sterne: Ort am Himmel, Farbe und Helligkeit jedes Punktes."
        ],
        [
          "Die Tiefe",
          "Modelliert. Ein Foto hat keine Tiefe: Space Radar hat die Punkte auf eine Form gelegt, die veröffentlichte Studien nahelegen. Von der Seite gesehen ist es unser bestes Bild, keine Messung."
        ],
        [
          "Das Foto",
          "NASA, ESA, Andrew Fruchter (STScI), and the ERO team (STScI + ST-ECF) · public domain"
        ],
        [
          "Prüfung",
          "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
        ]
      ]
    },
    "how": "Da der Eskimonebel fast genau entlang seiner Polachse gesehen wird, blieb seine wahre 3D-Form verborgen, bis Doppler-Geschwindigkeitsschnitte das schnelle, mit 115 km/s vom Pol gesehene innere Ellipsoid vom langsamen, mit 24 km/s rotierenden äquatorialen Ring radialer Streifen trennten (García-Díaz und andere, 2012)."
  },
  "deepThorsHelmet": {
    "card": {
      "thors-helmet": "Nach einem echten Foto gezeichnet: Licht, Farben und Orte am Himmel stammen vom Foto. Die Tiefe ist ein Modell von Space Radar. Noch nicht von einem Astronomen geprüft."
    },
    "rows": {
      "dso-thors-helmet": [
        [
          "Das Licht",
          "Vom Foto, ohne seine Sterne: Ort am Himmel, Farbe und Helligkeit jedes Punktes."
        ],
        [
          "Die Tiefe",
          "Modelliert. Ein Foto hat keine Tiefe: Space Radar hat die Punkte auf eine Form gelegt, die veröffentlichte Studien nahelegen. Von der Seite gesehen ist es unser bestes Bild, keine Messung."
        ],
        [
          "Das Foto",
          "SSRO/PROMPT/CTIO and NOIRLab/NSF/AURA · CC BY 4.0"
        ],
        [
          "Prüfung",
          "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
        ]
      ]
    },
    "how": "Radio-21-cm-Karten und optische Emissionslinien-Kinematik um den Wolf-Rayet-Stern WR 7 zeigen sowohl die sich mit 26 km/s ausdehnende kugelförmige Windblase als auch das Dichtegefälle, an dem die Schale auf einer Seite an einer Molekülwolke abgebremst wird und auf der anderen in zwei geschwungene Hörner ausbricht (Cappa und andere, 1999; Toalá und andere, 2015)."
  }
});

// batch b: begin (the galaxies and the Bullet Cluster read off their photographs, 2026-11-30; machine-drafted)
Object.assign(COPY, {
  "deepPhotoGalaxies": {
    "card": {
      "cartwheel": "Nach einem echten Foto gezeichnet: Licht, Farben und Orte am Himmel stammen vom Foto. Die Tiefe ist ein Modell von Space Radar. Noch nicht von einem Astronomen geprüft.",
      "hoag": "Nach einem echten Foto gezeichnet: Licht, Farben und Orte am Himmel stammen vom Foto. Die Tiefe ist ein Modell von Space Radar. Noch nicht von einem Astronomen geprüft.",
      "ngc4565": "Nach einem echten Foto gezeichnet: Licht, Farben und Orte am Himmel stammen vom Foto. Die Tiefe ist ein Modell von Space Radar. Noch nicht von einem Astronomen geprüft.",
      "bullet-cluster": "Nach einem echten Foto gezeichnet: Licht, Farben und Orte am Himmel stammen vom Foto. Die Tiefe ist ein Modell von Space Radar. Noch nicht von einem Astronomen geprüft.",
      "m82": "Nach zwei echten Fotos gezeichnet, von Hubble und Webb. Abseits der Sicht von der Erde sind die Scheibe und die Tiefe des Windes ein Modell von Space Radar. Noch nicht von einem Astronomen geprüft.",
      "el-gordo": "Nach Webbs Foto der Galaxien und Chandras Röntgenbild des Gases gezeichnet. Die Tiefe ist ein Modell von Space Radar. Noch nicht von einem Astronomen geprüft.",
      "radcliffe-wave": "Nach gemessenen Orten von Wolken und jungen Sternhaufen gezeichnet. Das Gas dazwischen und die Farben sind eine Illustration von Space Radar. Noch nicht von einem Astronomen geprüft."
    },
    "rows": {
      "dso-cartwheel-galaxy": [
        [
          "Das Licht",
          "Vom Foto, ohne seine Sterne: Ort am Himmel, Farbe und Helligkeit jedes Punktes."
        ],
        [
          "Die Tiefe",
          "Modelliert. Ein Foto hat keine Tiefe: Space Radar hat die Punkte auf eine Form gelegt, die veröffentlichte Studien nahelegen. Von der Seite gesehen ist es unser bestes Bild, keine Messung."
        ],
        [
          "Das Foto",
          "NASA, ESA, CSA, STScI · public domain"
        ],
        [
          "Prüfung",
          "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
        ]
      ],
      "dso-hoags-object": [
        [
          "Das Licht",
          "Vom Foto, ohne seine Sterne: Ort am Himmel, Farbe und Helligkeit jedes Punktes."
        ],
        [
          "Die Tiefe",
          "Modelliert. Ein Foto hat keine Tiefe: Space Radar hat die Punkte auf eine Form gelegt, die veröffentlichte Studien nahelegen. Von der Seite gesehen ist es unser bestes Bild, keine Messung."
        ],
        [
          "Das Foto",
          "NASA and The Hubble Heritage Team (STScI/AURA) · public domain"
        ],
        [
          "Prüfung",
          "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
        ]
      ],
      "dso-needle-galaxy": [
        [
          "Das Licht",
          "Vom Foto, ohne seine Sterne: Ort am Himmel, Farbe und Helligkeit jedes Punktes."
        ],
        [
          "Die Tiefe",
          "Modelliert. Ein Foto hat keine Tiefe: Space Radar hat die Punkte auf eine Form gelegt, die veröffentlichte Studien nahelegen. Von der Seite gesehen ist es unser bestes Bild, keine Messung."
        ],
        [
          "Das Foto",
          "KPNO/NOIRLab/NSF/AURA/Bruce Hugo and Leslie Gaul/Adam Block · CC BY 4.0"
        ],
        [
          "Prüfung",
          "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
        ]
      ],
      "exotic-cl-bullet-cluster": [
        [
          "Das Licht",
          "Vom Foto, ohne seine Sterne: Ort am Himmel, Farbe und Helligkeit jedes Punktes."
        ],
        [
          "Die Tiefe",
          "Modelliert. Ein Foto hat keine Tiefe: Space Radar hat die Punkte auf eine Form gelegt, die veröffentlichte Studien nahelegen. Von der Seite gesehen ist es unser bestes Bild, keine Messung."
        ],
        [
          "Das Gas",
          "Aus Chandras Röntgenbild. Röntgenlicht hat für das Auge keine Farbe: Das Rosa ist eine Falschfarbe."
        ],
        [
          "Dunkle Materie",
          "Nicht gezeichnet. Sie leuchtet nicht: Astronomen erschließen sie daraus, wie sie das Licht der Galaxien dahinter ablenkt."
        ],
        [
          "Das Foto",
          "NASA, ESA, CSA, STScI, J. Jee, S. Cha, K. Finner · CC BY 4.0; NASA/CXC/CfA/M. Markevitch et al."
        ],
        [
          "Prüfung",
          "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
        ]
      ],
      "dso-m82": [
        [
          "Das Licht",
          "Gemessen: Auf der Sichtlinie von der Erde stammen Ort, Farbe und Helligkeit jedes Punktes von den Fotos, ohne die hellen Sterne."
        ],
        [
          "Der Wind",
          "Gas und Staub, aus dem Kern geblasen. Hubbles Wasserstofflicht und Webbs Infrarotleuchten des Staubs, zusammen in Rot gezeichnet: eine Falschfarbe."
        ],
        [
          "Die Tiefe",
          "Modelliert. Die Fäden des Windes liegen auf einem hohlen Doppelkegel, und abseits der Sicht von der Erde ist die Scheibe ein Modell mit veröffentlichter Neigung, Balken und Armen. Staubbänder und Knoten sind von uns, nach Hubbles Bild."
        ],
        [
          "Das Foto",
          "NASA, ESA and The Hubble Heritage Team (STScI/AURA) · public domain; NASA, ESA, CSA, A. Smercina (STScI), T. Williams (University of Manchester), A. Pagan (STScI) · CC BY 4.0"
        ],
        [
          "Prüfung",
          "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
        ]
      ],
      "exotic-cl-el-gordo": [
        [
          "Das Licht",
          "Gemessen: Ort, Farbe und Helligkeit der Galaxien, aus Webbs Bild, etwas wärmer gemacht. Welche zum Haufen gehören, wurde nach Farbe und Form beurteilt, nicht nach einzelnen Rotverschiebungen."
        ],
        [
          "Die Tiefe",
          "Modelliert: Jede Galaxie steht in einer zufällig gewählten Tiefe in ihrem Haufen, und das Gas ist so tief wie breit."
        ],
        [
          "Das Gas",
          "Aus Chandras Röntgenbild, geformt wie ein Komet. Röntgenlicht hat für das Auge keine Farbe: Das Blau ist eine Falschfarbe."
        ],
        [
          "Nicht gezeichnet",
          "Die roten Bögen in Webbs Bild sind weit entfernte Galaxien dahinter, verzerrt von der Schwerkraft des Haufens. Sie fehlen hier, ebenso die Sterne und Galaxien davor. Auch die Dunkle Materie ist nicht gezeichnet: Sie leuchtet nicht."
        ],
        [
          "Das Foto",
          "NASA, ESA, CSA, J. Diego, B. Frye, P. Kamieneski, T. Carleton, R. Windhorst, A. Pagan, J. Summers, J. D’Silva, A. Koekemoer, A. Robotham · CC BY 4.0; NASA/CXC/Rutgers/J. Hughes et al."
        ],
        [
          "Prüfung",
          "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
        ]
      ],
      "dso-radcliffe-wave": [
        [
          "Gemessen",
          "128 Sichtlinien zu Wolken, 54 zum dünnen Gas dazwischen und 89 junge Sternhaufen, jeweils in der Entfernung, die ihre Sterne ergeben (Zucker u. a. 2020; Alves u. a. 2020; Konietzka u. a. 2024)."
        ],
        [
          "Modelliert",
          "Die Kurve, der das Gas folgt, ist die veröffentlichte beste Anpassung: etwa 9 000 Lichtjahre lang, rund 500 Lichtjahre über und unter der Ebene der Milchstraße."
        ],
        [
          "Illustration",
          "Jeder Gasfaden entlang der Kurve, wie dick er wirkt, und die Farben: warm für die Wolken, blau für dünnes Gas. Es ist kein Foto, und das Auge sähe fast nichts davon."
        ],
        [
          "Daneben",
          "Der Staub um die Sonne stammt aus einer anderen Karte derselben Wolken (Edenhofer u. a. 2024), auf denselben Achsen."
        ],
        [
          "Prüfung",
          "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
        ]
      ]
    }
  }
});
// batch b: end

// Batch A of objects read off photographs (2026-11-30): IC 443, Tycho, SN 1006, the Boomerang and the Bubble
Object.assign(COPY, {
 "deepPhotoA": {
  "card": {
   "ic443": "Nach einem echten Foto gezeichnet: Licht, Farben und Orte am Himmel stammen vom Foto. Die Tiefe ist ein Modell von Space Radar. Noch nicht von einem Astronomen geprüft.",
   "tycho": "Nach einem echten Foto gezeichnet: Licht, Farben und Orte am Himmel stammen vom Foto. Die Tiefe ist ein Modell von Space Radar. Noch nicht von einem Astronomen geprüft.",
   "sn1006": "Nach einem echten Foto gezeichnet: Licht, Farben und Orte am Himmel stammen vom Foto. Die Tiefe ist ein Modell von Space Radar. Noch nicht von einem Astronomen geprüft.",
   "boomerang": "Nach einem echten Foto gezeichnet: Licht, Farben und Orte am Himmel stammen vom Foto. Die Tiefe ist ein Modell von Space Radar. Noch nicht von einem Astronomen geprüft.",
   "bubble": "Nach einem echten Foto gezeichnet: Licht, Farben und Orte am Himmel stammen vom Foto. Die Tiefe ist ein Modell von Space Radar. Noch nicht von einem Astronomen geprüft."
  },
  "rows": {
   "dso-ic-443": [
    [
     "Das Licht",
     "Vom Foto, ohne seine Sterne: Ort am Himmel, Farbe und Helligkeit jedes Punktes."
    ],
    [
     "Die Farben",
     "Das Leuchten verschiedener Gase, dem die Urheber des Fotos je eine Farbe gegeben haben. Ein Auge sähe es anders."
    ],
    [
     "Die Tiefe",
     "Modelliert. Ein Foto hat keine Tiefe: Space Radar hat die Punkte auf eine Form gelegt, die veröffentlichte Studien nahelegen. Von der Seite gesehen ist es unser bestes Bild, keine Messung."
    ],
    [
     "Das Foto",
     "Carsten Frenzl · CC BY 2.0"
    ],
    [
     "Prüfung",
     "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
    ]
   ],
   "dso-tycho-remnant": [
    [
     "Das Licht",
     "Vom Foto, ohne seine Sterne: Ort am Himmel, Farbe und Helligkeit jedes Punktes."
    ],
    [
     "Die Farben",
     "Röntgenstrahlung, die kein Auge sieht, als Farben gezeigt: Rot für die energieärmste, Blau für die energiereichste."
    ],
    [
     "Die Tiefe",
     "Modelliert. Ein Foto hat keine Tiefe: Space Radar hat die Punkte auf eine Form gelegt, die veröffentlichte Studien nahelegen. Von der Seite gesehen ist es unser bestes Bild, keine Messung."
    ],
    [
     "Das Foto",
     "NASA/CXC/Chinese Academy of Sciences/F. Lu et al. · public domain"
    ],
    [
     "Prüfung",
     "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
    ]
   ],
   "dso-sn-1006": [
    [
     "Das Licht",
     "Vom Foto, ohne seine Sterne: Ort am Himmel, Farbe und Helligkeit jedes Punktes."
    ],
    [
     "Die Farben",
     "Röntgenstrahlung, die kein Auge sieht, als Farben gezeigt: Rot für die energieärmste, Blau für die energiereichste."
    ],
    [
     "Die Tiefe",
     "Modelliert. Ein Foto hat keine Tiefe: Space Radar hat die Punkte auf eine Form gelegt, die veröffentlichte Studien nahelegen. Von der Seite gesehen ist es unser bestes Bild, keine Messung."
    ],
    [
     "Das Foto",
     "NASA/CXC/Middlebury College/F. Winkler · public domain"
    ],
    [
     "Prüfung",
     "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
    ]
   ],
   "dso-boomerang-nebula": [
    [
     "Das Licht",
     "Vom Foto, ohne seine Sterne: Ort am Himmel, Farbe und Helligkeit jedes Punktes."
    ],
    [
     "Die Farben",
     "Das Licht eines einzigen Filters, von den Urhebern des Fotos blau gefärbt. Ein Auge sähe es anders."
    ],
    [
     "Die Tiefe",
     "Modelliert. Ein Foto hat keine Tiefe: Space Radar hat die Punkte auf eine Form gelegt, die veröffentlichte Studien nahelegen. Von der Seite gesehen ist es unser bestes Bild, keine Messung."
    ],
    [
     "Das Foto",
     "European Space Agency, NASA · public domain"
    ],
    [
     "Prüfung",
     "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
    ]
   ],
   "dso-bubble-nebula": [
    [
     "Das Licht",
     "Vom Foto, ohne seine Sterne: Ort am Himmel, Farbe und Helligkeit jedes Punktes."
    ],
    [
     "Die Farben",
     "Das Leuchten verschiedener Gase, dem die Urheber des Fotos je eine Farbe gegeben haben. Ein Auge sähe es anders."
    ],
    [
     "Die Tiefe",
     "Modelliert. Ein Foto hat keine Tiefe: Space Radar hat die Punkte auf eine Form gelegt, die veröffentlichte Studien nahelegen. Von der Seite gesehen ist es unser bestes Bild, keine Messung."
    ],
    [
     "Das Foto",
     "NASA, ESA, Hubble Heritage Team · public domain"
    ],
    [
     "Prüfung",
     "Diese Zeichnung wurde noch nicht von einem Astronomen geprüft."
    ]
   ]
  }
 }
});
// batch A: end
// The search's miss while a layer is not loaded (copy/en.searchwait.js, live fault of 2026-12-02), machine-drafted, agent-reviewed
COPY.searchWait = {
  "network": "Noch nicht geladen: Hebe {name} hervor, um seine Satelliten zu durchsuchen.",
  "light": "{name} hervorheben",
  "lightTitle": "{name} auf dem Globus hervorheben und neu suchen",
  "lighting": "{name} wird geladen …",
  "deferred": "„{q}“ ist nicht in dem, was bisher geladen ist.",
  "loadRest": "Den Rest laden",
  "loadRestTitle": "Die Ebenen laden, die aufs Einschalten warten, und neu suchen",
  "loadingRest": "Der Rest wird geladen …",
  "loading": "„{q}“ ist nicht in dem, was schon da ist. Mehr kommt noch.",
  "unread": "„{q}“ ist nicht in dem, was geladen wurde. Einige Ebenen ließen sich nicht lesen."
};

// research train (ops), Compare dates (forge #563): begin -- machine-translated, agent-reviewed 2026-12-03 (not native-reviewed).
// The Earth events pane's swipe between two days of NASA GIBS's true-colour photograph (copy/en.ops.js ops.events.compare).
COPY.ops.events.compare = {
  "open": "Daten vergleichen",
  "title": "Dieser Ort an zwei Tagen",
  "close": "Datumsvergleich schließen",
  "lead": "Das tägliche Satellitenfoto der NASA von {name}, etwa {km} km breit.",
  "first": "Erster Tag",
  "second": "Zweiter Tag",
  "range": "Jeder Tag vom {min} bis zum {max}.",
  "swipe": "Zwischen den beiden Tagen wischen",
  "only": "Nur {date}",
  "split": "{date} über {n} % des Bildes",
  "side": "{side}: {date}, {credit}",
  "left": "Links der Linie",
  "right": "Rechts der Linie",
  "credit": "NASA GIBS, VIIRS auf NOAA-20, Echtfarben",
  "defaults": "Geöffnet mit dem Tag vor der ersten Meldung der NASA und dem neuesten vollständigen Tag.",
  "early": "Die erste Meldung der NASA ist älter als diese Fotos, deshalb ist der erste Tag ihr erster.",
  "mark": "Der Ring ist der zuletzt gemeldete Ort des Ereignisses.",
  "honest": "Echte Fotos von einem Überflug am Tag: Die Wolken sind echt und können den Boden verdecken; schwarze Streifen sind Lücken zwischen den Überflügen.",
  "loading": "Die beiden Fotos werden bei der NASA abgefragt …",
  "blank": "Die NASA hat kein Foto dieses Ortes vom {date}.",
  "failed": "NASA GIBS hat für den {date} nicht geantwortet. Versuch einen anderen Tag."
};
COPY.eventCompareCard = {"open": "Daten vergleichen", "openTitle": "Dieser Ort auf den täglichen Fotos der NASA an zwei Tagen"};
// research train (ops), Compare dates: end

// The rung's key of its marks (copy/en.stagekey.js, forge internal #285), machine-drafted, agent-reviewed (not native-reviewed)
COPY.stageKey = {
  "title": "Was die Zeichen bedeuten",
  "close": "Legende schließen",
  "note": "Jede Ebene und ihre Farbe findest du unter Was zeigen.",
  "marks": {
    "planets": "Ein Stern mit Planeten",
    "extremes": "Schwarzes Loch, toter Stern oder Brauner Zwerg",
    "named": "Nebel, Haufen oder Galaxie: die Form sagt, was",
    "clusters": "Sternhaufen: graublau, aus der Nähe ein Ring aus Punkten",
    "galaxies": "Galaxie mit eigenem Steckbrief",
    "typed": "Galaxie, nach Typ gefärbt: warm, weiß, blau",
    "inferred": "Galaxie mit erschlossener, nicht gemessener Entfernung"
  }
};

// models/layers-3: what of a small body's shape was measured (copy/en.later.js objectSeenLater), machine-drafted, agent-reviewed (not native-reviewed)
COPY.objectSeenLater = {
  "lutetiaAo": "die Form ist aus Bildern von der Erde mit adaptiver Optik gebaut und an seine Helligkeitsschwankungen angepasst, bevor Rosetta vorbeiflog: sein Umriss ist gemessen, feinere Einzelheiten sind es nicht",
  "form67p": "gezeichnet als Kometenkern, als die Art von Ding, nicht genau dieser: zwei Teile in den Größen, die die ESA veröffentlicht hat, etwa 4,1 und 2,6 km lang, durch einen Hals verbunden; die Form ist unsere",
  "phoebe": "die Form beruht auf Cassinis Bildern vom Vorbeiflug im Juni 2004; diese hier vereinfachte Fassung zeigt Formen von einigen Kilometern und nichts Feineres, und was Cassini nicht gesehen hat, stammt aus der Anpassung, nicht aus Fotos",
  "pallas": "die Form beruht auf Bildern, die von der Erde aus mit der adaptiven Optik des Very Large Telescope aufgenommen wurden, angepasst an seine Helligkeitsschwankungen: die großen Krater sind gesehen, feinere Einzelheiten nicht",
  "convex": "die Form ist an seine Helligkeitsschwankungen beim Drehen angepasst, nicht fotografiert: eine konvexe Anpassung, daher ist keine Mulde gezeichnet, die er haben mag; skaliert auf seine gemessene Größe",
  "apophis": "die Form ist an seine Helligkeitsschwankungen angepasst, nicht fotografiert: eine konvexe Anpassung, daher ist keine Mulde gezeichnet, die er haben mag. Apophis taumelt, mit zwei Perioden von etwa 27,4 und 262 Stunden; hier ist er still gezeichnet, in den Achsen seines Modells",
  "halley": "gezeichnet als ein Kometenkern – die Art von Ding, nicht genau dieser: die Proportionen sind die des Halley, etwa 15 mal 8 mal 8 km, die Form ist unsere. Halleys eigene Form, aus den Bildern von Giotto und Vega von 1986 vermessen, ist hier nicht gezeichnet",
  "axes": "seine gemessene Größe und seine Proportionen, die drei Achsen wie veröffentlicht; die Oberfläche ist unsere, ebenso die Ausrichtung",
  "axesProlate": "seine gemessene Größe und seine Proportionen: Länge und Breite wie veröffentlicht, die Dicke gleich der Breite gesetzt, wie es die Messung tat; die Oberfläche ist unsere, ebenso die Ausrichtung",
  "axesLobes": "seine gemessene Größe und seine Proportionen und die zwei Teile, die New Horizons sah, in ihren Größen; die Oberfläche ist unsere, ebenso die Stelle, an der sich die Teile berühren, und die Ausrichtung",
  "oumuamua": "gezeichnet als langer, dünner Felsen, sechsmal so lang wie breit: die Form ist aus dem Steigen und Fallen seines Lichts beim Drehen erschlossen, nicht gesehen. Es kann auch eine flache Scheibe sein, und es ist irgendwo zwischen 100 und 1000 m lang; die Oberfläche ist unsere"
};
