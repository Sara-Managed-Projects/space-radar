// he: Hebrew, the words of site/js/copy/en.js, en.later.js, en.facts.js and the Moments files (release 1.6.3, public translation issues).
// Fetched by copy/index.js only when the page speaks Hebrew (?lang=he); hidden until a native reader has signed off (docs/TRANSLATING.md).
//
// STATUS (12 Dec 2026): MACHINE-TRANSLATED, read against the English by an agent, NOT yet by a native speaker (META.review
// below says the same). copy/lang.js registers it `offered: true, review: 'machine'`: a browser in this language gets it, and
// the page says, once on the first visit (ui/mtnote.js) and at the head of every static page, that it is translated
// by machine from the English original, with a link to it. A native speaker's review makes it 'native' (docs/TRANSLATING.md).
//
// CHOICES, so a reviewer can disagree with them:
//   * Register: modern standard Hebrew, no niqqud, masculine/neutral imperative or infinitive (חקור, לחץ, גרור); no RLM/LRM or HTML.
//   * Honesty words: measured = נמדד; worked out = חושב; modelled = ממודל (a model = מודל); illustrative = להמחשה; reconstructed = משוחזר; artist's impression = הדמיית אמן; sample = דגימה.
//   * Plural: dual in `many` as "dual|plural" for hours, days, minutes, years (שעתיים|שעות, יומיים|ימים, דקותיים|דקות, שנתיים|שנים); "2 שעתיים" reads redundant when code prints the digit.
//   * Planets and moons in standard Hebrew (נוגה, כוכב חמה, צדק, איו, אירופה, גנימד, טיטאן, כארון, פלוטו); spacecraft, stars, agencies, catalogues stay in Latin script.
//   * Look names: Measured = נמדד, Film = קולנועי (panel "מראה"); habitable zone = אזור המגורים; Where tab = איפה; Explore = חקור.
//   * Ambiguous: numberWords.0 "no" = אפס; compass short codes (צ, מ-צ-מ ...) and cardinals (צ מ ד מע) are terse; card.articles/leadVerbs are placeholders because Hebrew has no copula.
//   * Templates use a dash lead ("{name} — ...") to avoid gender agreement; gender of later clauses is masculine by default (storms use feminine nouns).
//   * Slots followed by Hebrew prefixes (ב-, מ-, ו, ל-) were attached to words, not to slots, except where a place or name slot takes מ/ב directly (e.g. מ{place}).
//   * Gagarin's "Poyekhali!" kept in transliteration with a Hebrew gloss; Armstrong's quotes kept in English; GIBS acknowledgement kept in English (official wording).
//   * {position} in train.leads and {parent} in deep.* may arrive in English from code; not checked.

export const META = {
  code: "he",
  name: "עברית",
  english: "Hebrew",
  review: { status: 'agent-reviewed', by: [], note: 'Machine-translated, agent-reviewed against the English on 2026-11-14 (terms, numbers, units, names, slots), with the pages a search engine reads. Not native-reviewed yet (docs/TRANSLATING.md, Review).' },
};

export const RULES = {
  decimal: '.',
  /** Hebrew has no indefinite article. */
  article() {
    return '';
  },
  /**
   * one for n = 1; for n = 2 the dual if the noun has one; otherwise the plural.
   * `many` is "dual|plural" (שעתיים|שעות, יומיים|ימים, שנתיים|שנים, דקותיים|דקות).
   */
  plural(n, one, many) {
    const abs = Math.abs(n);
    if (abs === 1) return one;
    const parts = String(many).split('|');
    if (abs === 2 && parts.length > 1) return parts[0];
    return parts.length > 1 ? parts[1] : parts[0];
  },
};

export const COPY = {
  "layerSentence": { "pha": "2557 האסטרואידים שמסלולם מתקרב למסלול כדור הארץ עד פחות מ-0.05 יחידות אסטרונומיות ושגודלם עולה על כ-140 מטר, כל אחד במקום שבו הוא נמצא היום, מחושב מהמסלול של JPL מ-9 ביוני 2026. זה שם לפי גודל ומסלול, לא תחזית." },
  "app": {
    "name": "Space Radar",
    "bootSky": "בונים את השמיים…",
    "bootEarth": "ממקמים את כדור הארץ…",
    "bootCatalogues": "קוראים את הקטלוגים…",
    "tagline": "כל מה שנע סביב כדור הארץ, במקום האמיתי שלו, ממש עכשיו.",
    "sceneSelected": "מפת חלל שמסומנים בה מיקומים אמיתיים, כש-{name} נבחר. הכרטיס שלו, בלוח לצד המפה, מספר מה הוא."
  },
  "compareText": {
    "size": [
      "בערך בגודל של מצנם",
      "בערך בגודל של מכונת כביסה",
      "בערך בגודל של מכונית",
      "בערך בגודל של אוטובוס",
      "בערך בגודל של בית",
      "בערך בגובה של בניין בן 15 קומות",
      "בערך בגובה של בניין בן 25 קומות",
      "בערך בגודל של מגרש כדורגל",
      "בערך בגובה של מגדל בן 40 קומות",
      "בערך בגודל של ספינת שייט",
      "בערך בגובה של הבניין הגבוה בעולם",
      "בערך בגודל של הר קטן",
      "בערך בגודל של עיר"
    ],
    "magnitude": [
      "בהיר כמו הירח המלא",
      "בהיר יותר מכל כוכב או כוכב לכת",
      "בהיר כמו נוגה",
      "בהיר כמו הכוכבים הבהירים ביותר",
      "בהיר כמו כוכב רגיל",
      "בקושי נראה ממקום חשוך",
      "עמום מכדי להיראות בלי טלסקופ"
    ],
    "speed": [
      "{n} קמ״ש, מהירות של כביש מהיר",
      "{n} קמ״ש, בערך מהירות של מטוס נוסעים",
      "{n} קמ״ש, מהר יותר מכדור של רובה",
      "{n} קמ״ש, בערך {m} ק״מ בכל דקה"
    ],
    "driving": "{n} ק״מ כלפי מעלה, בערך {h} {word} נסיעה אילו הכביש היה עולה ישר למעלה",
    "hour": "שעה",
    "hours": "שעתיים|שעות",
    "up": "{n} ק״מ כלפי מעלה",
    "moon": "{ld}× המרחק לירח",
    "lightMinutes": "במרחק {lt} דקות אור",
    "lightHours": "במרחק {lh} שעות אור",
    "compass": [
      "צפון",
      "צפון-צפון-מזרח",
      "צפון-מזרח",
      "מזרח-צפון-מזרח",
      "מזרח",
      "מזרח-דרום-מזרח",
      "דרום-מזרח",
      "דרום-דרום-מזרח",
      "דרום",
      "דרום-דרום-מערב",
      "דרום-מערב",
      "מערב-דרום-מערב",
      "מערב",
      "מערב-צפון-מערב",
      "צפון-מערב",
      "צפון-צפון-מערב"
    ]
  },
  "numberWords": [
    "אפס",
    "אחד",
    "שניים",
    "שלושה",
    "ארבעה",
    "חמישה",
    "שישה",
    "שבעה",
    "שמונה",
    "תשעה",
    "עשרה"
  ],
  "shell": {
    "sideLabel": "לחקור",
    "backTo": "חזרה אל {where}",
    "backChevron": "›",
    "openChevron": "‹",
    "results": "תוצאות עבור „{q}”",
    "search": "חיפוש",
    "sources": "מקורות",
    "passport": "דרכון",
    "find": "מציאה",
    "catalogue": "קטלוגים",
    "card": "הכרטיס",
    "reopen": "חזרה אל {name}",
    "close": "סגירת {name}",
    "expand": "הצגת הלוח",
    "collapse": "הסתרת הלוח",
    "panelKey": "[",
    "keyed": "{label} ({key})",
    "topLabel": "חיפוש וכלים"
  },
  "tabs": {
    "label": "איפה",
    "earth": "כדור הארץ",
    "planets": "כוכבי לכת",
    "stars": "כוכבים",
    "tonight": "הלילה"
  },
  "rightNow": {
    "title": "ממש עכשיו",
    "storms": "{n} סופות מסתובבות כרגע, והחזקה שבהן היא {name}.",
    "stormOne": "סופה אחת מסתובבת כרגע: {name}.",
    "clouds": "העננים של היום",
    "people": "אנשים בחלל",
    "iss": "ISS",
    "tiangong": "Tiangong",
    "crewAt": "{n} ב-{name}"
  },
  "statusLine": {
    "reading": "קורא את המקורות",
    "read": "{n} נקראו בביקור הזה",
    "readOne": "אחד נקרא בביקור הזה",
    "stale": "{n} ישנים",
    "failed": "{n} לא הצלחנו לקרוא",
    "oldest": "הישן ביותר: {age}",
    "open": "פתיחת המקורות",
    "label": "{text}. פתיחת המקורות",
    "offline": "לא מחובר: מוצגים עותקים שמורים מלפני {age}",
    "offlineNone": "לא מחובר: אין עותקים שמורים במכשיר הזה"
  },
  "mission": {
    "title": "המשימה שלו",
    "count": "{i} מתוך {n}",
    "navLabel": "האירועים של {name}",
    "prev": "האירוע הקודם",
    "next": "האירוע הבא",
    "when": "{date}, {time} UTC",
    "predicted": "{when} (חזוי)",
    "go": "מעבר לרגע הזה",
    "goTitle": "כוונון השעון לרגע הזה והצגתו במרכז",
    "here": "השעון נמצא ברגע הזה. לחיצה על חי מחזירה אותו להווה.",
    "noteSite": "המפה יכולה להראות את המקום הזה באותו יום, באור של אותו יום.",
    "notePath": "במפה יש את המסלול שלו לאותו יום.",
    "noteCruise": "אין לנו מסלול לאותו יום: {name} מצויר על הקו הישר אחורה מהמקום שבו הוא נמדד עכשיו, עם טעות של עד יחידה אסטרונומית אחת בערך.",
    "noteNone": "במפה אין מסלול של {name} לאותו יום, ולכן השעון נשאר במקומו.",
    "noteNoneWorld": "במפה אין מסלול של {name} לאותו יום, ולכן השעון נשאר במקומו. העולם שהוא פגש מצויר לכל תאריך.",
    "seeWorld": "לראות את {world} באותו יום",
    "seeWorldTitle": "כוונון השעון לאותו יום ומעבר אל {world}. {name} עצמו אינו מצויר שם",
    "all": "כל {n} האירועים",
    "fewer": "הסתרת הרשימה",
    "source": "תאריכים ומספרים: ",
    "unknown": "הקישור הזה מצביע על אירוע שאין במפה."
  },
  "tripCard": {
    "title": "מסעות",
    "meta": "{n} תחנות · {m} דק׳",
    "metaOne": "תחנה אחת · {m} דק׳",
    "planning": "מחשב את התחנות",
    "starting": "מתחיל…",
    "cannotRun": "אי אפשר להפעיל כרגע",
    "offOne": "מסע אחד לא יכול לרוץ כרגע",
    "offMany": "{n} מסעות לא יכולים לרוץ כרגע",
    "offWhy": "{line}: {reason}",
    "all": "כל {n} המסעות",
    "fewer": "פחות מסעות",
    "onItsOwn": "הפעלה אוטומטית",
    "onItsOwnTitle": "מסע אחרי מסע, עד שלוקחים את השליטה",
    "justWatch": "רק לצפות",
    "reelLength": "{m} דק׳ לסיבוב",
    "drift": "שיטוט",
    "driftLength": "בלי סוף",
    "driftTitle": "המצלמה משוטטת מדבר אחד לבא אחריו"
  },
  "explore": {
    "worldsTitle": "העולמות, המרחק מכדור הארץ עכשיו",
    "worldsDrawn": "כוכבי לכת מצוירים כנקודות, גדולים יותר מכפי שהם.",
    "farTitle": "מקומות רחוקים",
    "systemsTitle": "מערכות כוכבים",
    "systemsMild": "כוכבי לכת ליד אזור המגורים",
    "systemsExtreme": "מערכות קיצוניות",
    "exoRow": "כוכבי לכת של כוכבים אחרים",
    "exoShow": "הצגה",
    "exoHide": "הסתרה",
    "exoTitle": "מסמן כל כוכב שידוע שיש לו כוכבי לכת",
    "lightYears": "{n} שנות אור",
    "au": "{n} י״א"
  },
  "rail": {
    "label": "כלים",
    "show": "מה להציג (L)",
    "share": "שיתוף (P)",
    "more": "עוד כלים",
    "moreLabel": "עוד",
    "menuShare": "שיתוף",
    "menuHide": "הסתרת הלוחות",
    "menuGitHub": "קוד המקור ב-GitHub",
    "blog": "בלוג",
    "blogHref": "https://blog.spaceradar.ai/",
    "wiki": "עזרה וויקי",
    "wikiHref": "https://wiki.spaceradar.ai/",
    "tree": "עץ חג המולד בחלל",
    "treeHref": "https://tree.spaceradar.ai/he/",
    "plans": "מה Pro מוסיף",
    "plansHref": "https://account.spaceradar.ai/he/plan/",
    "models": "מודלים",
    "modelsHref": "https://models.spaceradar.ai/",
    "video": "וידאו",
    "videoHref": "https://video.spaceradar.ai/",
    "tour": "סיור מודרך",
    "menuTour": "סיור מודרך",
    "language": "שפה"
  },
  "timePill": {
    "label": "זמן",
    "when": "\u2067{date} \u2066{time} UTC\u2069\u2069",
    "live": "חי · {when}",
    "held": "{when} · מוקפא",
    "away": "{when} · {off}",
    "short": {
      "lessThanAMinute": "פחות מדקה",
      "minutes": "{n} דק׳",
      "hours": "{n} שע׳",
      "days": "{n} ימ׳",
      "months": "{n} חוד׳",
      "years": "{n} שנ׳",
      "inFuture": "\u2066+{d}\u2069",
      "ago": "\u2066\u2212{d}\u2069",
    },
    "unknown": "הזמן לא ידוע",
    "prev": "›",
    "next": "‹",
    "prevTitle": "אחורה בזמן",
    "nextTitle": "קדימה בזמן",
    "backToLive": "חי",
    "backToLiveTitle": "חזרה לזמן האמיתי, עכשיו",
    "rate": "{n}×",
    "rateTitle": "מהירות {n}×. לחיצה למעבר ל-{next}×",
    "hold": "לחצו כדי לעצור את הזמן, גררו כדי לנוע בו",
    "run": "לחצו כדי להפעיל את הזמן, גררו כדי לנוע בו",
    "localTitle": "השעה המקומית {time}, {zone}. {hold}",
    "readLabel": "{text}. {hold}",
    "units": {
      "minute": "דקה",
      "hour": "שעה",
      "day": "יום",
      "event": "אירוע"
    },
    "unitWords": {
      "minute": "דקה אחת",
      "hour": "שעה אחת",
      "day": "יום אחד",
      "event": "אירוע אחד"
    },
    "prevEvent": "האירוע הקודם",
    "nextEvent": "האירוע הבא",
    "noEventBack": "אין אירוע מוקדם יותר על ציר הזמן.",
    "noEventOn": "אין אירוע מאוחר יותר על ציר הזמן.",
    "moonMark": "הירח {phase}, {date}",
    "sunMark": "{what} במקום שבו אתם נמצאים, {date}",
    "sunMarkGuess": "{what} במקום שנוחש עבורכם, {date}",
    "sunWords": {
      "sunrise": "זריחה",
      "sunset": "שקיעה"
    },
    "unitTitle": "צעדים של {unit}. לחיצה מעבירה ל{next}",
    "tapeLabel": "ציר הזמן. גררו אותו, או השתמשו בחצים במקלדת",
    "tapeTitle": "גררו כדי לנוע בזמן",
    "now": "עכשיו",
    "nowTitle": "חזרה לעכשיו",
    "rough": "גס יותר",
    "roughTitle": "אחרי שבוע מהיום, המקום של לוויין על המסלול שלו הוא קירוב גס",
    "roughSay": "כשמתרחקים כל כך מהיום, המקומות של הלוויינים הם קירוב גס.",
    "worlds": "כוכבי הלכת והירחים נשארים מדויקים במשך מאות שנים.",
    "markTitle": "{what}. לחצו כדי להגיע לשם",
    "endTitle": "ציר הזמן נגמר כאן: חודש אחורה, שנה קדימה"
  },
  "punctuation": {
    "comma": ", ",
    "dot": ".",
    "separator": " · ",
    "listJoin": ", ",
    "dash": " — ",
    "colon": ": ",
    "ellipsis": "…",
    "sentenceJoin": ". "
  },
  "worlds": {
    "sun": "השמש",
    "mercury": "כוכב חמה",
    "venus": "נוגה",
    "earth": "כדור הארץ",
    "moon": "הירח",
    "mars": "מאדים",
    "jupiter": "צדק",
    "saturn": "שבתאי",
    "uranus": "אורנוס",
    "neptune": "נפטון",
    "pluto": "פלוטו",
    "io": "איו",
    "europa": "אירופה",
    "ganymede": "גנימד",
    "callisto": "קליסטו",
    "phobos": "פובוס",
    "deimos": "דימוס",
    "enceladus": "אנקלדוס",
    "titan": "טיטאן",
    "triton": "טריטון",
    "charon": "כארון"
  },
  "worldFacts": {
    "cite": {
      "pluto": "המיקום חושב באמצעות Astronomy Engine (Don Cross, רישיון MIT), שעוקבת אחרי פלוטו תחת משיכת השמש וכוכבי הלכת הענקיים; הרדיוס מתיבת המידע של פלוטו בוויקיפדיה, מה הוא מ-NASA Science, הצבע שלו ואיך רואים אותו מוויקיפדיה, הכול נקרא ב-2026-09-22",
      "io": "המיקום חושב באמצעות Astronomy Engine (Don Cross, רישיון MIT): צדק, ועליו תורת L1.2 של ירחיו (Lainey, Duriez ו-Vienne); הרדיוס מגיליון הנתונים של NASA על ירחי צדק, מה הוא מ-NASA Science, הצבע שלו ואיך רואים אותו מוויקיפדיה, הכול נקרא ב-2026-09-22",
      "europa": "המיקום חושב באמצעות Astronomy Engine (Don Cross, רישיון MIT): צדק, ועליו תורת L1.2 של ירחיו (Lainey, Duriez ו-Vienne); הרדיוס מגיליון הנתונים של NASA על ירחי צדק, מה הוא מ-NASA Science, הצבע שלו ואיך רואים אותו מוויקיפדיה, הכול נקרא ב-2026-09-22",
      "ganymede": "המיקום חושב באמצעות Astronomy Engine (Don Cross, רישיון MIT): צדק, ועליו תורת L1.2 של ירחיו (Lainey, Duriez ו-Vienne); הרדיוס מגיליון הנתונים של NASA על ירחי צדק, מה הוא מ-NASA Science, הצבע שלו ואיך רואים אותו מוויקיפדיה, הכול נקרא ב-2026-09-22",
      "callisto": "המיקום חושב באמצעות Astronomy Engine (Don Cross, רישיון MIT): צדק, ועליו תורת L1.2 של ירחיו (Lainey, Duriez ו-Vienne); הרדיוס מגיליון הנתונים של NASA על ירחי צדק, מה הוא מ-NASA Science, הצבע שלו ואיך רואים אותו מוויקיפדיה, הכול נקרא ב-2026-09-22",
      "phobos": "המיקום: מאדים מ-Astronomy Engine (Don Cross, רישיון MIT), ועליו מסלול שהותאם ל-JPL Horizons ונבדק מולו עד סטייה של 6 ק״מ בשנים 2000 עד 2050; הרדיוס מנתוני הפיזיקה של הלוויינים של JPL, הבהירות מגיליון הנתונים של NASA על מאדים, מה הוא והצבע שלו מ-NASA Science, הכול נקרא ב-2026-09-22",
      "deimos": "המיקום: מאדים מ-Astronomy Engine (Don Cross, רישיון MIT), ועליו מסלול שהותאם ל-JPL Horizons ונבדק מולו עד סטייה של 120 ק״מ בשנים 2000 עד 2050; הרדיוס מנתוני הפיזיקה של הלוויינים של JPL, הבהירות מגיליון הנתונים של NASA על מאדים, מה הוא והצבע שלו מ-NASA Science, הכול נקרא ב-2026-09-22",
      "enceladus": "המיקום: שבתאי מ-Astronomy Engine (Don Cross, רישיון MIT), ועליו מסלול שהותאם ל-JPL Horizons ונבדק מולו עד סטייה של 1 480 ק״מ בשנים 2000 עד 2050; הרדיוס מנתוני הפיזיקה של הלוויינים של JPL, מה הוא והצבע שלו מ-NASA Science, איך רואים אותו מוויקיפדיה, הכול נקרא ב-2026-09-22",
      "titan": "המיקום: שבתאי מ-Astronomy Engine (Don Cross, רישיון MIT), ועליו מסלול שהותאם ל-JPL Horizons ונבדק מולו עד סטייה של 840 ק״מ בשנים 2000 עד 2050; הרדיוס מנתוני הפיזיקה של הלוויינים של JPL, מה הוא מ-NASA Science, הנחיתה של Huygens, הצבע שלו ואיך רואים אותו מוויקיפדיה, הכול נקרא ב-2026-09-22",
      "triton": "המיקום: נפטון מ-Astronomy Engine (Don Cross, רישיון MIT), ועליו מסלול שהותאם ל-JPL Horizons ונבדק מולו עד סטייה של 10 ק״מ בשנים 2000 עד 2050; הרדיוס מנתוני הפיזיקה של הלוויינים של JPL, מה הוא מ-NASA Science, הצבע והבהירות שלו מוויקיפדיה, הכול נקרא ב-2026-09-22",
      "charon": "המיקום: פלוטו מ-Astronomy Engine (Don Cross, רישיון MIT), ועליו מסלול שהותאם ל-JPL Horizons ונבדק מולו עד סטייה של 1 ק״מ בשנים 2000 עד 2050; הרדיוס מנתוני הפיזיקה של הלוויינים של JPL, הבהירות מגיליון הנתונים של NASA על פלוטו, מה הוא והצבע שלו מ-NASA Science, הכול נקרא ב-2026-09-22",
      "mimas": "המיקום: שבתאי מ-Astronomy Engine (Don Cross, רישיון MIT), ועליו מסלול שהותאם ל-JPL Horizons ונבדק מולו עד סטייה של 700 ק״מ בשנים 2000 עד 2050; הרדיוס מנתוני הפיזיקה של הלוויינים של JPL, החזרתיות (אלבדו) מגיליון הנתונים של NASA על ירחי שבתאי, מה הוא והצבע שלו מ-NASA Science, הבהירות מוויקיפדיה, הכול נקרא ב-2026-09-22",
      "tethys": "המיקום: שבתאי מ-Astronomy Engine (Don Cross, רישיון MIT), ועליו מסלול שהותאם ל-JPL Horizons ונבדק מולו עד סטייה של 120 ק״מ בשנים 2000 עד 2050; הרדיוס מנתוני הפיזיקה של הלוויינים של JPL, החזרתיות (אלבדו) מגיליון הנתונים של NASA על ירחי שבתאי, מה הוא מ-NASA Science, הצבע והבהירות שלו מוויקיפדיה, הכול נקרא ב-2026-09-22",
      "dione": "המיקום: שבתאי מ-Astronomy Engine (Don Cross, רישיון MIT), ועליו מסלול שהותאם ל-JPL Horizons ונבדק מולו עד סטייה של 240 ק״מ בשנים 2000 עד 2050; הרדיוס מנתוני הפיזיקה של הלוויינים של JPL, החזרתיות (אלבדו) מגיליון הנתונים של NASA על ירחי שבתאי, הצבע שלו מ-NASA Science, מה הוא והבהירות שלו מוויקיפדיה, הכול נקרא ב-2026-09-22",
      "rhea": "המיקום: שבתאי מ-Astronomy Engine (Don Cross, רישיון MIT), ועליו מסלול שהותאם ל-JPL Horizons ונבדק מולו עד סטייה של 200 ק״מ בשנים 2000 עד 2050; הרדיוס מנתוני הפיזיקה של הלוויינים של JPL, החזרתיות (אלבדו) מגיליון הנתונים של NASA על ירחי שבתאי, מה הוא והצבע שלו מ-NASA Science, הבהירות מוויקיפדיה, הכול נקרא ב-2026-09-22",
      "iapetus": "המיקום: שבתאי מ-Astronomy Engine (Don Cross, רישיון MIT), ועליו מסלול שהותאם ל-JPL Horizons ונבדק מולו עד סטייה של 6 800 ק״מ בשנים 2000 עד 2050, שהם 0.19 אחוז מהמסלול שלו; הרדיוס מנתוני הפיזיקה של הלוויינים של JPL, שני ערכי ההחזרתיות (אלבדו) מגיליון הנתונים של NASA על ירחי שבתאי, מה הוא והצבע שלו מ-NASA Science, הבהירות מוויקיפדיה, הכול נקרא ב-2026-09-22",
      "miranda": "המיקום: אורנוס מ-Astronomy Engine (Don Cross, רישיון MIT), ועליו מסלול שהותאם ל-JPL Horizons ונבדק מולו עד סטייה של 120 ק״מ בשנים 2000 עד 2050; הרדיוס מנתוני הפיזיקה של הלוויינים של JPL, החזרתיות (אלבדו) מגיליון הנתונים של NASA על ירחי אורנוס, מה הוא מ-NASA Science, הצבע והבהירות שלו מוויקיפדיה, הכול נקרא ב-2026-09-22",
      "ariel": "המיקום: אורנוס מ-Astronomy Engine (Don Cross, רישיון MIT), ועליו מסלול שהותאם ל-JPL Horizons ונבדק מולו עד סטייה של 120 ק״מ בשנים 2000 עד 2050; הרדיוס מנתוני הפיזיקה של הלוויינים של JPL, החזרתיות (אלבדו) מגיליון הנתונים של NASA על ירחי אורנוס, מה הוא והצבע שלו מ-NASA Science, הבהירות מוויקיפדיה, הכול נקרא ב-2026-09-22",
      "umbriel": "המיקום: אורנוס מ-Astronomy Engine (Don Cross, רישיון MIT), ועליו מסלול שהותאם ל-JPL Horizons ונבדק מולו עד סטייה של 410 ק״מ בשנים 2000 עד 2050; הרדיוס מנתוני הפיזיקה של הלוויינים של JPL, החזרתיות (אלבדו) מגיליון הנתונים של NASA על ירחי אורנוס, מה הוא מ-NASA Science, הצבע והבהירות שלו מוויקיפדיה, הכול נקרא ב-2026-09-22",
      "titania": "המיקום: אורנוס מ-Astronomy Engine (Don Cross, רישיון MIT), ועליו מסלול שהותאם ל-JPL Horizons ונבדק מולו עד סטייה של 1 000 ק״מ בשנים 2000 עד 2050; הרדיוס מנתוני הפיזיקה של הלוויינים של JPL, החזרתיות (אלבדו) מגיליון הנתונים של NASA על ירחי אורנוס, מה הוא והצבע שלו מ-NASA Science, הבהירות מוויקיפדיה, הכול נקרא ב-2026-09-22",
      "oberon": "המיקום: אורנוס מ-Astronomy Engine (Don Cross, רישיון MIT), ועליו מסלול שהותאם ל-JPL Horizons ונבדק מולו עד סטייה של 1 230 ק״מ בשנים 2000 עד 2050; הרדיוס מנתוני הפיזיקה של הלוויינים של JPL, החזרתיות (אלבדו) מגיליון הנתונים של NASA על ירחי אורנוס, מה הוא מ-NASA Science, הצבע והבהירות שלו מוויקיפדיה, הכול נקרא ב-2026-09-22"
    }
  },
  "worldView": {
    "withParent": "{parent} מצויר רחב פי {n} ממה שהוא נראה בשמיים, כדי שאפשר יהיה למצוא אותו, ו-{name} מצויר סביבו באותו קנה מידה: המרחק שלו מ-{parent} מורחב באותו יחס בדיוק.",
    "withParentFloor": "{name} עצמו מצויר גדול אפילו יותר, אחרת היה קטן מדי מכדי לראות.",
    "crowded": "{name} לא מצויר רחב כל כך: {near} נמצא רק {deg} מעלות ממנו בשמיים האלה, ועיגול בגודל כזה היה מכסה אותו."
  },
  "stars": {
    "unnamed": "כוכב ללא שם (HYG {n})"
  },
  "systems": {
    "mercuryRing": "המסלול של כוכב חמה, לקנה מידה"
  },
  "ladder": {
    "title": "כמה רחוק",
    "rowName": "{label}, {distance}",
    "rowNameLoading": "{label}, עדיין נטען",
    "weShowTitle": "כמה ממה שידוע מצויר במפה הזאת",
    "weShowRow": "{n} {what} — מתוך {of}",
    "edge": "קצה המפה",
    "edgeHow": "לעוף החוצה",
    "edgeTitle": "טיסה אחת מכאן עד קצה מה שהמפה הזאת מציירת",
    "home": "כדור הארץ",
    "homeHow": "לעוף הביתה",
    "homeTitle": "טיסה אחת מכאן בחזרה אל כדור הארץ",
    "flightOff": "לא מהמקום הזה: עברו קודם אל כדור הארץ, כוכבי לכת או כוכבים"
  },
  "sceneNote": {
    "refused": "לא הצלחנו לקרוא את הלוויינים.",
    "refusedTitle": "לא הצלחנו לקרוא את CelesTrak, שמפרסם את המסלולים, מהחיבור הזה. הירח, כוכבי הלכת, הכוכבים והמסעות שלא צריכים לוויינים ממשיכים לעבוד.",
    "why": "מקורות",
    "close": "×",
    "closeTitle": "סגירת ההערה"
  },
  "link": {
    "unknownVersion": "הקישור הזה הגיע ממפה חדשה יותר. מוצגת תצוגת ברירת המחדל.",
    "unknownTrip": "המסע הזה כבר לא קיים במפה. מוצגת תצוגת ברירת המחדל.",
    "unknownAt": "האובייקט הזה לא נמצא במפה; מוצגת תצוגת ברירת המחדל.",
    "finding": "מחפשים את האובייקט בזמן שהקטלוג שלו נטען…",
    "notLoaded": "הקטלוג שלו לא נטען בזמן. נסו את הקישור שוב.",
    "tOutOfRange": "התאריך מחוץ ל-1700 עד 2200. מוצג התאריך הקרוב ביותר.",
    "unknownStage": "המפה לא יכולה להתמקד במקום הזה. מוצגת ברירת המחדל."
  },
  "share": {
    "link": "שיתוף",
    "linkTitle": "שיתוף התצוגה הזאת: גלויה, קישור ומשפטים מעטים עליה",
    "title": "שיתוף",
    "close": "סגירה",
    "pictureAlt": "הגלויה: התצוגה הזאת מצוירת מחדש בגודל להדפסה, עם הכיתוב שלה",
    "drawing": "מצייר את הגלויה…",
    "noPicture": "לא הצלחנו לצייר את הגלויה כרגע.",
    "withTag": "תווית על הפריט הנבחר",
    "safe": "תצוגה בטוחה לשימוש מסחרי",
    "safeNote": "משמיטה שכבות שלא אושרו לשימוש מסחרי",
    "linkLabel": "קישור",
    "copyLink": "העתקת הקישור",
    "textLabel": "טקסט",
    "lookingUp": "מחפש בוויקיפדיה…",
    "wikiSource": "הערך בוויקיפדיה שהטקסט מצטט",
    "noWiki": "אין כאן טקסט מוויקיפדיה: הפוסט קצר יותר.",
    "attribution": "מוויקיפדיה, CC BY-SA 4.0",
    "native": "שיתוף…",
    "nativeTitle": "השיתוף של המכשיר, עם הגלויה במקומות שמקבלים תמונה",
    "nativeFailed": "השיתוף לא נפתח; אפשר להעתיק או להוריד במקום זה",
    "copy": "העתקת טקסט",
    "copyTitle": "העתקת הטקסט והקישור, מוכנים להדבקה בפוסט",
    "copied": "הטקסט והקישור הועתקו",
    "linkCopied": "הקישור הועתק",
    "copyRefused": "ההעתקה נדחתה; הטקסט מסומן להעתקה",
    "jpeg": "הורדת JPEG",
    "jpegTitle": "שמירת הגלויה כתמונת JPEG, 6 על 4 אינץ׳ ב-300 נקודות לאינץ׳",
    "pdf": "הורדת PDF",
    "pdfTitle": "שמירת הגלויה כ-PDF של עמוד אחד, 6 על 4 אינץ׳, להדפסה",
    "email": "אימייל",
    "emailTitle": "כתיבת אימייל עם הטקסט והקישור",
    "emailNote": "אימייל לא מצרף תמונה: אפשר להשתמש ב״שיתוף…״ או להוריד אותה.",
    "networksLabel": "פרסום ב",
    "networkTitle": "פתיחת {network} עם הפוסט הזה, בלשונית חדשה",
    "networkLabel": "פרסום ב-{network}",
    "networks": {
      "x": "X",
      "facebook": "Facebook",
      "linkedin": "LinkedIn",
      "whatsapp": "WhatsApp",
      "telegram": "Telegram",
      "reddit": "Reddit"
    },
    "subject": "{name}, ב-Space Radar",
    "failed": "השיתוף לא הצליח להיפתח כרגע",
    "mark": "spaceradar.ai",
    "photo": "מצב צילום",
    "photoTitle": "הרכבת תמונה: הכול מוסתר, מסגרת וכיתוב",
    "embed": "הטמעה",
    "embedTitle": "העתקת הקוד שמציב את התצוגה החיה הזאת בדף אינטרנט",
    "embedCopied": "קוד ההטמעה הועתק",
    "embedRefused": "ההעתקה נדחתה כרגע",
    "embedFrameTitle": "{name}, חי ב-Space Radar",
    "textRow": "טקסט הפוסט"
  },
  "embed": {
    "open": "פתיחה ב-Space Radar",
    "openTitle": "פתיחת התצוגה הזאת במפה המלאה, בלשונית חדשה",
    "barLabel": "Space Radar, מוטמע",
    "stationUnread": "מוצג כדור הארץ: לא הצלחנו לקרוא את מיקום התחנה"
  },
  "density": {
    "panelTitle": "צפיפות",
    "regular": "רגילה",
    "compact": "דחוסה",
    "auto": "אוטומטית",
    "autoCompact": "דחוסה עכשיו, כי החלון הזה נמוך.",
    "autoRegular": "רגילה עכשיו; דחוסה כשהחלון בגובה 800 פיקסלים או פחות."
  },
  "nextList": {
    "justHappened": "קרה זה עתה",
    "justHappenedTitle": "שיגורים וחזרות לאטמוספירה בשבעת הימים האחרונים",
    "calendar": "יומן",
    "calendarTitle": "הוספת “{title}” ליומן: יורד קובץ ics אחד",
    "calendarSaved": "נשמר {file}",
    "calendarFailed": "לא הצלחנו ליצור את קובץ היומן",
    "sameName": "{name} ({id})",
    "title": "בקרוב",
    "showAll": "הצג את כל {n}",
    "showFewer": "הצג פחות",
    "now": "בערך עכשיו",
    "inMinutes": "בעוד {n} דקות",
    "inHours": "בעוד {n} שעות",
    "todayAt": "היום ב-{time}",
    "tomorrowAt": "מחר ב-{time}",
    "launch": "{name} ממריא {when}",
    "launchRough": "{name} ממריא {when}, פחות או יותר — התאריך עדיין לא נקבע",
    "approach": "{name} חולף ליד כדור הארץ {when}, במרחק של {ld}× המרחק לירח",
    "approachNoDistance": "{name} חולף ליד כדור הארץ {when}",
    "sizeM": "רוחבו {n} מטר",
    "sizeKm": "רוחבו {n} ק״מ",
    "sizeRangeM": "רוחבו בערך {lo} עד {hi} מטר, מוערך לפי הבהירות שלו",
    "sizeRangeKm": "רוחבו בערך {lo} עד {hi} ק״מ, מוערך לפי הבהירות שלו",
    "sizeMixed": "רוחבו בערך {lo} מטר עד {hi} ק״מ, מוערך לפי הבהירות שלו",
    "perihelion": "{name} הכי קרוב לשמש {when}",
    "pass": "{name} עובר מעליכם {when}",
    "train": "רכבת של {n} לוויינים עוברת מעליכם {when}",
    "aurora": "NOAA צופה {word}, החל מ-{when} (Kp {kp})",
    "auroraNow": "סערה גאומגנטית מתרחשת עכשיו: {word} (Kp {kp})",
    "shower": "ממטר המטאורים {name} מגיע לשיאו בסביבות {date}, עד {zhr} בשעה מתחת לשמיים חשוכים",
    "showerMoon": "ממטר המטאורים {name} מגיע לשיאו בסביבות {date}, עד {zhr} בשעה מתחת לשמיים חשוכים, כשהירח מואר ב-{pct}% באותו לילה",
    "showerNoMoon": "ממטר המטאורים {name} מגיע לשיאו בסביבות {date}, עד {zhr} בשעה מתחת לשמיים חשוכים, והירח כמעט חדש",
    "radiantHigh": "מהמקום שבו אתם נמצאים, נקודת הקרינה שלו גבוהה ביותר בסביבות {time}",
    "radiantLow": "מהמקום שבו אתם נמצאים, נקודת הקרינה שלו נשארת נמוכה כל הלילה, ולכן צפויים הרבה פחות מטאורים",
    "radiantNeverUp": "מהמקום שבו אתם נמצאים, נקודת הקרינה שלו נשארת מתחת לאופק באותו לילה",
    "eclipseKinds": {
      "total": "מלא",
      "annular": "טבעתי",
      "partial": "חלקי",
      "hybrid": "היברידי",
      "penumbral": "חצי-צל"
    },
    "solarEclipseTitle": "ליקוי חמה {kind}",
    "lunarEclipseTitle": "ליקוי ירח {kind}",
    "solarEclipse": "ליקוי חמה {kind} ב-{date}: הצל של הירח עמוק ביותר {where}",
    "solarEclipseGrazing": "ליקוי חמה {kind} ב-{date}, שנראה רק מהצפון הרחוק או מהדרום הרחוק",
    "lunarEclipse": "ליקוי ירח {kind} ב-{date}, הירח בצל של כדור הארץ לכל מי שרואה אותו",
    "lunarEclipsePenumbral": "ליקוי ירח {kind} ב-{date}: הירח רק מתעמעם מעט, בצל החיצוני של כדור הארץ",
    "seasonTitles": {
      "march": "שוויון מרץ",
      "june": "היפוך יוני",
      "september": "שוויון ספטמבר",
      "december": "היפוך דצמבר"
    },
    "seasons": {
      "march": "שוויון מרץ ב-{date}: היום והלילה כמעט שווים בכל מקום",
      "june": "היפוך יוני ב-{date}: היום הארוך ביותר בצפון, הקצר ביותר בדרום",
      "september": "שוויון ספטמבר ב-{date}: היום והלילה כמעט שווים בכל מקום",
      "december": "היפוך דצמבר ב-{date}: היום הארוך ביותר בדרום, הקצר ביותר בצפון"
    },
    "solstice": "{title} ב-{date}",
    "equinox": "{title} ב-{date}",
    "eclipseNear": "ליד {city}",
    "eclipseFrom": "בערך {km} ק״מ מ{city}",
    "eclipseLocal": "מהמקום שבו אתם נמצאים: מתחיל {begin}, עמוק ביותר {peak} כשהשמש מכוסה ב-{pct}%, מסתיים {end}",
    "eclipseLocalTotal": "מהמקום שבו אתם נמצאים: מתחיל {begin}, כיסוי מלא ב-{peak}, מסתיים {end}",
    "eclipseNotVisible": "לא נראה מהמקום שבו אתם נמצאים",
    "eclipseBelowHorizon": "מהמקום שבו אתם נמצאים השמש מתחת לאופק בזמן שזה קורה",
    "classOf": {
      "launch": "תוכנית: הזמן שספק השיגור מכוון אליו, והוא יכול להשתנות",
      "approach": "חושב ב-NASA JPL מהמסלול הנמדד של האסטרואיד",
      "perihelion": "חושב מהמסלול המפורסם של השביט",
      "shower": "התאריך הרגיל בכל שנה; השיא זז בערך ביום אחד",
      "aurora": "התחזית של NOAA, שלוש שעות בכל פעם",
      "auroraNow": "נמדד על ידי NOAA בשעות האחרונות",
      "pass": "חושב כאן מרכיבי מסלול שנמדדו {age}",
      "passNoAge": "חושב כאן מרכיבי מסלול",
      "eclipse": "חושב כאן עד הדקה מתנועת השמש והירח",
      "season": "חושב כאן עד הדקה ממקום השמש בשמיים",
      "conjunction": "חושב כאן עבור המקום שבו אתם נמצאים, כשהם קרובים ביותר ושניהם מעל האופק בחושך"
    },
    "row": {
      "conjunctionTitle": "{a} ו{b}",
      "conjunction": "{when} · במרחק {sep}° זה מזה, {height} ב{dir}",
      "conjunctionValue": "{sep}°",
      "low": "נמוך",
      "mid": "בגובה בינוני",
      "high": "גבוה",
      "launch": "ממריא {when} · מתוכנן",
      "launchRough": "בסביבות {when} · התאריך לא נקבע",
      "approach": "חולף ליד כדור הארץ {when}",
      "approachValue": "{ld}× הירח",
      "approachSized": "חולף ליד כדור הארץ {when} · {size}",
      "sizeM": "{n} מ׳",
      "sizeKm": "{n} ק״מ",
      "sizeRangeM": "בערך {lo} עד {hi} מ׳",
      "sizeRangeKm": "בערך {lo} עד {hi} ק״מ",
      "perihelion": "הכי קרוב לשמש {when}",
      "pass": "עובר מעליכם {when}",
      "trainTitle": "רכבת Starlink של {n}",
      "auroraTitle": "תחזית זוהר קוטבי",
      "auroraNowTitle": "סערה גאומגנטית עכשיו",
      "aurora": "תחזית NOAA, החל מ-{when}",
      "auroraNow": "נמדד על ידי NOAA בשעות האחרונות",
      "kp": "Kp {kp}",
      "showerTitle": "מטאורים של {name}",
      "shower": "שיא בסביבות {date} · עד {zhr} בשעה",
      "eclipse": "{date} · חושב עד הדקה",
      "eclipseHere": "{date} · מכאן {begin} עד {end}",
      "eclipseNotHere": "{date} · לא נראה מכאן"
    },
    "none": "אין שום דבר בקרוב בנתונים שנטענו.",
    "notLoaded": "לא נטענו, ולכן לא ברשימה: {layers}."
  },
  "groundTrack": {
    "tick": "+{n} דק׳",
    "label": "לעקוב אחריו",
    "rideAlong": "לטוס איתו",
    "rideAlongTitle": "מציב את המצלמה ממש מאחוריו, מביטה קדימה לאורך המסלול שלו. גררו כדי לעצור.",
    "lookBeside": "להביט מהצד שלו",
    "showTrack": "לצייר את המסלול שלו מעל הקרקע",
    "hideTrack": "להסתיר את המסלול שלו מעל הקרקע",
    "highNote": "המסלול שלו מעל הקרקע לא מצויר מעצמו כשהוא גבוה כל כך: הוא כמעט לא זז.",
    "trackNote": "הקו על הגלובוס הוא הקרקע שמתחתיו, 45 דקות אחורה (מקווקו) ו-90 קדימה, עם סימן כל 5 דקות."
  },
  "spaceWeather": {
    "level": "Kp {kp}, {word}",
    "levelWithScale": "Kp {kp}, {word} ({scale})",
    "measured": "מזג אוויר בחלל: {level} — נמדד {age}, {via}.",
    "forecastOnly": "מזג אוויר בחלל: {level} — תחזית, לא מדידה; {via}.",
    "stale": "הקריאה הזאת ישנה יותר ממה ש-NOAA מבטיחה; התייחסו אליה כאל ניחוש.",
    "stormComing": "NOAA צופה שהוא יעלה ל-Kp {kp}.",
    "couldNotLook": "מזג אוויר בחלל: לא הצלחנו לבדוק — {why}",
    "couldNotLook0": "מזג אוויר בחלל: לא הצלחנו לבדוק.",
    "justNow": "הרגע",
    "currentBin": "לפרק שלוש השעות הנוכחי",
    "aMinuteAgo": "לפני דקה",
    "minutesAgo": "לפני {n} דקות",
    "anHourAgo": "לפני שעה",
    "hoursAgo": "לפני {n} שעות",
    "aDayAgo": "לפני יום",
    "daysAgo": "לפני {n} ימים",
    "ageUnknown": "בזמן ש-NOAA לא ציינה",
    "viaLive": "NOAA SWPC, נקרא בזמן אמת",
    "viaSnapshot": "NOAA SWPC, מהעותק שלנו",
    "words": {
      "unknown": "אין קריאה",
      "quiet": "רגוע",
      "unsettled": "לא יציב",
      "active": "פעיל",
      "minorStorm": "סערה קלה — זוהר קוטבי אפשרי בצפון הרחוק ובדרום הרחוק",
      "moderateStorm": "סערה בינונית — זוהר קוטבי צפוי בקווי רוחב גבוהים",
      "strongStorm": "סערה חזקה — זוהר קוטבי רחוק מהקטבים, לוויינים נדחפים מהמסלול",
      "severeStorm": "סערה קשה",
      "extremeStorm": "סערה קיצונית"
    }
  },
  "chooser": {
    "label": "דברים מתחת לאצבע",
    "hint": "{n} כאן. הקישו על אחד, או על השמיים כדי לסגור."
  },
  "card": {
    "photoCredit": "{credit} · {licence}",
    "close": "סגירה",
    "closeTitle": "סגירת הכרטיס הזה (Escape)",
    "it": "זה",
    "articles": [
      "\u200b",
      "\u200b"
    ],
    "leadVerbs": [
      "הוא",
      "היה"
    ],
    "makeCentre": "להפוך את {name} למרכז המפה",
    "isCentre": "זה מרכז המפה",
    "centreShort": "למרכז את המפה כאן",
    "ownPage": "הדף שלו",
    "ownPageTitle": "דף עליו שאפשר לקשר אליו, בלשונית חדשה",
    "isCentreShort": "במרכז",
    "comparisonsLabel": "כדי לקבל תחושה",
    "rightNowLabel": "ממש עכשיו",
    "seeItLabel": "איך רואים אותו מכאן",
    "actionsLabel": "מה אפשר לעשות",
    "unknownName": "אובייקט ללא שם",
    "unknownKind": "{name} נמצא במפה, אבל אנחנו לא יודעים איזה סוג של אובייקט הוא",
    "rows": {
      "altitude": "גובה מעל הקרקע",
      "speed": "מהירות",
      "groundPoint": "עובר מעל",
      "below": "מתחתיו עכשיו",
      "fromYou": "מרחק מכם",
      "fromGuess": "מרחק מ{place}, הניחוש שלנו למקום שלכם",
      "distanceFromEarth": "מרחק מכדור הארץ",
      "distanceFromSun": "מרחק מהשמש",
      "distanceToCentre": "מרחק למרכז שלה",
      "lightLeft": "האור שלו יצא ממנו",
      "sunlight": "ממש עכשיו הוא",
      "hostStar": "הכוכב שלו",
      "across": "רוחב",
      "mass": "מסה",
      "spin": "סיבוב אחד אורך",
      "source": "נקרא מתוך",
      "whySource": "למה זה ידוע, נקרא מתוך",
      "widthSource": "הרוחב נקרא מתוך",
      "distanceNote": "בערך המרחק הזה",
      "objectType": "מה הוא",
      "constellation": "קבוצת כוכבים",
      "constellationCentre": "המרכז שלה נמצא בקבוצת הכוכבים",
      "distanceRange": "מרחק, ההערכות הטובות ביותר",
      "planetRadius": "רוחב, ביחידות של כדור הארץ",
      "planetMass": "מסה, ביחידות של כדור הארץ",
      "yearLength": "שנה אחת שם",
      "found": "התגלה",
      "catalogueCopy": "עותק מהקטלוג",
      "spectralType": "סוג הכוכב",
      "brightness": "כמה בהיר הוא נראה",
      "luminosity": "עוצמת האור הנראה",
      "starWidth": "רוחב",
      "catalogue": "קטלוג",
      "iauName": "שם מאושר על ידי IAU",
      "lightTime": "זמן אות הרדיו לכל כיוון",
      "nextPass": "המעבר הבא מעליכם",
      "crew": "אנשים על הסיפון",
      "operator": "מופעל על ידי",
      "launched": "שוגר",
      "ended": "הסתיים",
      "pathEnds": "המסלול שלו נגמר",
      "pathBegins": "המסלול שלו מתחיל",
      "period": "הקפה אחת אורכת",
      "location": "איפה הוא עומד",
      "onBody": "על",
      "whenSite": "מתי",
      "onWorld": "עומד על",
      "orbiting": "במסלול סביב",
      "heightAbove": "גובה מעל {world}",
      "closestApproach": "הכי קרוב לכדור הארץ",
      "moons": "ירחים",
      "perihelion": "הכי קרוב לשמש",
      "magnitude": "בהירות",
      "phase": "שלב",
      "liftoff": "המראה",
      "pad": "משטח שיגור",
      "destination": "בדרך אל",
      "whereabouts": "איפה הוא",
      "lastSeen": "המקום הידוע האחרון",
      "stormNow": "בעדכון האחרון",
      "stormWind": "הרוח החזקה ביותר במסלול שלה",
      "stormAdvisory": "העדכון האחרון",
      "stormCentre": "המרכז שלה",
      "stormAgency": "מעדכן",
      "stormAlert": "רמת ההתראה של GDACS"
    },
    "values": {
      "km": "{n} ק״מ",
      "kmh": "{n} קמ״ש",
      "belowBorder": "ליד הגבול בין {a} ל{b}",
      "belowLand": "יבשה",
      "belowWater": "מים פתוחים",
      "stormWind": "{n} קמ״ש, כולל התחזית",
      "stormWindCategory": "{n} קמ״ש, קטגוריה {cat}, כולל התחזית",
      "stormAdvisory": "{time} UTC, {ago}",
      "stormAdvisoryDated": "{date}, {time} UTC, {ago}",
      "stormStatus": {
        "hurricane": "בעוצמת הוריקן",
        "typhoon": "בעוצמת טייפון",
        "cyclone": "בעוצמת ציקלון",
        "storm": "סופה טרופית",
        "depression": "שפל טרופי"
      },
      "stormAlert": {
        "green": "ירוקה",
        "orange": "כתומה",
        "red": "אדומה"
      },
      "launchedAgo": "לפני {n} ימים, ב-{date}",
      "au": "{n} יחידות אסטרונומיות",
      "lightYears": "{n} שנות אור",
      "inSunlight": "באור השמש",
      "inShadow": "בצל של כדור הארץ",
      "yearsAgo": "לפני {n} שנים",
      "monthsAgo": "לפני {n} חודשים",
      "suns": "{n}× השמש",
      "sunsWide": "{n}× השמש, הערכה",
      "sunsWideMeasured": "{n}× השמש, נמדד",
      "earths": "{n}× כדור הארץ",
      "earthsWide": "{n}× רוחב כדור הארץ",
      "lightYearsAbout": "כ-{n} שנות אור",
      "magnitudeVaries": "בהירות של כ-{n}, משתנה",
      "magnitudeSpread": "בהירות {n}, פרוסה על פני {deg}° של שמיים",
      "lightYearsRange": "{lo} עד {hi} שנות אור",
      "kmRange": "{lo} עד {hi} ק״מ",
      "noMoonsKnown": "אין ידועים",
      "sunsRange": "{lo} עד {hi}× השמש",
      "millionSuns": "{n} מיליון שמשות",
      "billionSuns": "{n} מיליארד שמשות",
      "milliseconds": "{n} אלפיות שנייה",
      "billionYearsAgo": "לפני {n} מיליארד שנים",
      "millionYearsAgo": "לפני {n} מיליון שנים",
      "days": "{n} ימים",
      "hours": "{n} שעות",
      "yearByMethod": "{year}, {method}",
      "asOf": "נכון ל-{date}",
      "magnitude": "בהירות {n}",
      "lunar": "{n}× המרחק לירח",
      "minutes": "{n} דקות",
      "seconds": "{n} שניות",
      "degrees": "{n}°",
      "people": "{n}",
      "latLon": "{lat}, {lon}",
      "latLonOn": "{lat}, {lon} על {world}",
      "north": "{n}° צפון",
      "south": "{n}° דרום",
      "east": "{n}° מזרח",
      "west": "{n}° מערב"
    },
    "couldNotLook": "לא הצלחנו לחשב את זה",
    "nobodyKnows": "אף אחד לא יודע",
    "wouldNeed": "זה ידרוש {wouldNeed}.",
    "endedLine": "המשימה שלו הסתיימה ב-{date}. האירועים שלו, למטה, חוזרים עד אליה.",
    "lastOrbitLine": "המשימה הסתיימה ב-{date}. המפה מציירת את המסלול הידוע האחרון, ולכן המיקום עליו משוער.",
    "lastOrbitUnknownLine": "המשימה הסתיימה ב-{date}. המפה מציירת את המסלול האחרון שנעקב; המיקום עליו לא ידוע.",
    "pathEndedLine": "המסלול ש-JPL מחזיק עבורו נגמר ב-{date}. האירועים שלו, למטה, חוזרים עד אליו.",
    "pathBeginsLine": "המסלול ש-JPL מחזיק עבורו מתחיל ב-{date}. האירועים שלו, למטה, חוזרים עד אליו.",
    "elementsOutLine": "אין מיקום לתאריך הזה: המסלול שלו ידוע רק בטווח של כחודש מ-{date}.",
    "notLaunchedLine": "אין מיקום לתאריך הזה: הוא שוגר ב-{year}.",
    "actions": {
      "flyTo": "לעוף אליו",
      "flyToTitle": "להזיז את המצלמה אל האובייקט הזה",
      "flyEnded": "הוא הסתיים ב-{date}. אפשר לבחור אירוע מהמשימה שלו כדי להגיע לשם",
      "flyPathEnded": "המסלול שלו נגמר ב-{date}. אפשר לבחור אירוע מהמשימה שלו כדי להגיע לשם",
      "flyPathBegins": "המסלול שלו מתחיל ב-{date}. אפשר לבחור אירוע מהמשימה שלו כדי להגיע לשם",
      "flyNowhere": "אין מיקום לאובייקט הזה ברגע הזה",
      "seeFromHere": "לראות אותו מכאן",
      "seeFromHereTitle": "להביט למעלה מהמקום שלכם על כדור הארץ",
      "follow": "לעקוב",
      "followTitle": "לעוף אליו ולהשאיר אותו באמצע התצוגה",
      "ride": "לטוס איתו",
      "rideShort": "לטוס",
      "seeShort": "לראות",
      "postcard": "גלויה",
      "share": "שיתוף"
    },
    "micro": "{klass} · {regime}",
    "microKlass": {
      "planet": "כוכב לכת",
      "moon": "ירח",
      "dwarf": "כוכב לכת ננסי",
      "ourStar": "כוכב",
      "exoplanet": "כוכב לכת חוץ-שמשי"
    },
    "regime": {
      "leo": "מסלול נמוך סביב כדור הארץ",
      "meo": "מסלול בינוני סביב כדור הארץ",
      "geo": "מסלול גאוסטציונרי",
      "heo": "מסלול גבוה סביב כדור הארץ",
      "inner": "מערכת השמש הפנימית",
      "outer": "מערכת השמש החיצונית",
      "belt": "חגורת האסטרואידים",
      "beyondNeptune": "מעבר לנפטון",
      "round": "סביב {world}",
      "passing": "חולף ליד {world}",
      "inCon": "ב{con}",
      "onWorld": "על {world}",
      "centre": "מרכז מערכת השמש",
      "nearby": "בין הקרובים ביותר"
    },
    "hero": {
      "label": "בשלושה מספרים",
      "missing": "—",
      "million": "מיליון {u}",
      "billion": "מיליארד {u}",
      "captions": {
        "altitude": "{u} למעלה",
        "away": "במרחק {u}",
        "toCentre": "{u} עד המרכז",
        "speed": "{u}",
        "period": "{u} להקפה",
        "distanceFromSun": "{u} מהשמש",
        "distanceFromEarth": "{u} מכדור הארץ",
        "lightTime": "{u} לכל כיוון",
        "spin": "{u} לסיבוב אחד",
        "yearLength": "{u} להקפת השמש",
        "brightness": "בהירות",
        "spectralType": "מחלקת הכוכב",
        "across": "{u} רוחב",
        "lightLeft": "במרחק {u}",
        "launched": "ימים בחלל",
        "fromYou": "{u} מכם",
        "heightAbove": "{u} למעלה",
        "yearLong": "{u} להקפת השמש, {y} שנות כדור הארץ",
        "lightFromSun": "{u} עד שהאור שלו מגיע אלינו",
        "planetRadius": "{u} ברוחב",
        "planetMass": "{u} במסה",
        "mass": "מסה, ב{u}",
        "other": "{u}"
      },
      "starClass": {
        "line": "{size}, {temp}",
        "temp": { "O": "כחול", "B": "כחול-לבן", "A": "לבן", "F": "צהבהב-לבן", "G": "צהוב", "K": "כתום", "M": "אדום" },
        "size": { "V": "כוכב בגיל העמידה", "IV": "תת-ענק", "III": "ענק", "II": "ענק בהיר", "I": "על-ענק", "VI": "תת-ננס", "none": "כוכב" },
        "brownDwarf": "ננס חום",
        "whiteDwarf": "ננס לבן",
      },
      "units": {
        "minutes": "דק׳",
        "hours": "ש׳",
        "days": "ימים",
        "seconds": "שנ׳",
        "milliseconds": "אלפיות שנ׳",
        "astronomical units": "י״א",
        "light-years": "ש״א",
        "years ago": "ש״א",
        "million years ago": "מיליון ש״א",
        "billion years ago": "מיליארד ש״א",
        "months ago": "חודשי אור"
      }
    },
    "sections": {
      "label": "עוד עליו",
      "see": "מתי אפשר לראות אותו",
      "path": "המסלול שלו",
      "aboard": "מי על הסיפון",
      "ridingOn": "על מה הוא רכוב",
      "about": "עליו",
      "sources": "מקורות לרשומה הזאת",
      "placeGuessed": "מקום מנוחש",
      "needsPlace": "צריך לדעת את המקום שלכם",
      "passAt": "{time} UTC"
    }
  },
  "sun": {
    "spots": "{n} קבוצות כתמי שמש מצוירות, לפי הרשימה של NOAA ל-{date}: כל אחת ככתם עגול אחד במקום ובגודל שדווחו, ומוזזת לפי סיבוב השמש מאז.",
    "spotsOne": "קבוצת כתמי שמש אחת מצוירת, לפי הרשימה של NOAA ל-{date}: ככתם עגול אחד במקום ובגודל שדווחו, ומוזזת לפי סיבוב השמש מאז.",
    "spotsPaired": "{n} קבוצות כתמי שמש מצוירות, לפי הרשימה של NOAA ל-{date}, ומוזזות לפי סיבוב השמש מאז. {pairs} מהן, שיש בהן כמה כתמים, מצוירות ככתם מוביל במערב וככתם עוקב במזרח; הרווח ביניהם והחלוקה של השטח בין השניים הם להמחשה. כל השאר הן כתם עגול אחד.",
    "spotsPairedOne": "קבוצת כתמי שמש אחת מצוירת, לפי הרשימה של NOAA ל-{date}, ומוזזת לפי סיבוב השמש מאז: ככתם מוביל במערב וככתם עוקב במזרח. הרווח ביניהם והחלוקה של השטח בין השניים הם להמחשה.",
    "regionsCredit": "קבוצות כתמי השמש של היום: NOAA Space Weather Prediction Center, סיכום אזורי השמש",
    "flaresCredit": "התפרצויות שמש: NOAA Space Weather Prediction Center, רשימת אירועים ערוכה",
    "cmeCredit": "פליטות מסה מהכתר: NASA DONKI (Moon to Mars Space Weather Analysis Office ו-CCMC)"
  },
  "clouds": {
    "live": "עננים: נראו {when}, {ago}, באינפרא-אדום על ידי {satellites}, דרך NASA GIBS. הפסגות הקרות ביותר, שם יש סופות רעמים, מצוירות גבוהות ולבנות יותר משאר העננים. מעל אירופה, אפריקה, האוקיינוס ההודי והקטבים, שאף אחד מהלוויינים האלה לא רואה, הם להמחשה.",
    "at": "ב-{time} UTC",
    "between": "בין {from} ל-{to} UTC",
    "atDated": "ב-{date} ב-{time} UTC",
    "betweenDated": "ב-{date} בין {from} ל-{to} UTC",
    "clockElsewhere": " השעון מורה {time} UTC ב-{date}; העננים נשארים כפי שהתמונה ההיא ראתה אותם.",
    "and": " ו-",
    "illustrative": "עננים: להמחשה. זו תמונה אחת של יום בעבר, שנודדת לאט; זה לא מזג האוויר של היום.",
    "illustrativeSaveData": "עננים: להמחשה. תמונות הלוויין של היום לא נטענות בחיבור שחוסך נתונים.",
    "illustrativeScrubbed": "עננים: להמחשה, כי השעון רחוק יותר מ-12 שעות מתמונת הלוויין האחרונה, מ-{date} ב-{time} UTC.",
    "gibsAcknowledgement": "אנו מודים על השימוש בתמונות שסופקו על ידי שירותי Global Imagery Browse Services (GIBS) של NASA, חלק מ-Earth Science Data and Information System (ESDIS) של NASA.",
    "satelliteCredit": "עננים בשידור חי: תצלומי אינפרא-אדום של GOES-East ו-GOES-West, NOAA; תצלומי אינפרא-אדום של Himawari, הסוכנות המטאורולוגית של יפן (JMA)."
  },
  "aurora": {
    "live": "זוהר קוטבי: איפה שמודל OVATION של NOAA צופה אותו בשעה הקרובה (התחזית שלו ל-{time} UTC, שנעשתה {ago}), לא תצלום. הקפלים העדינים שבו מצוירים.",
    "liveNoFolds": "זוהר קוטבי: איפה שמודל OVATION של NOAA צופה אותו בשעה הקרובה (התחזית שלו ל-{time} UTC, שנעשתה {ago}), לא תצלום.",
    "waiting": "זוהר קוטבי: התחזית של NOAA עדיין לא הגיעה.",
    "failed": "זוהר קוטבי: לא הצלחנו לקרוא את התחזית של NOAA כרגע, ולכן שום זוהר לא מצויר.",
    "far": "זוהר קוטבי: לא מצויר, כי השעון רחוק יותר משלוש שעות מהתחזית האחרונה של NOAA.",
    "saveData": "זוהר קוטבי: התחזית של NOAA לא נטענת בחיבור שחוסך נתונים.",
    "switchedOff": "זוהר קוטבי: כבוי בשכבות.",
    "credit": "זוהר קוטבי: תחזית של מודל OVATION Prime של NOAA Space Weather Prediction Center (נחלת הכלל).",
    "rightNow": "זוהר קוטבי צפוי ליד הקטבים",
    "rightNowReach": "זוהר קוטבי צפוי עד קו רוחב {lat}°",
    "rightNowValue": "Kp {kp}",
    "showMe": "לעוף אל הזוהר בצד הלילה"
  },
  "weather": {
    "lightning": {
      "live": "ברקים: בערך {n} פגיעות בדקה במקום שמפת NOAA מגיעה אליו, אמריקה והאוקיינוס השקט (הספירה שלה עד {time}, {ago}). המקום והתדירות נמדדים; הרגע של כל הבזק מצויר, והוא גדול מהמציאות.",
      "quiet": "ברקים: כמעט אין במקום שמפת NOAA מגיעה אליו, אמריקה והאוקיינוס השקט (הספירה שלה עד {time}, {ago}).",
      "waiting": "ברקים: המפה של NOAA עדיין לא הגיעה.",
      "failed": "ברקים: לא הצלחנו לקרוא את המפה של NOAA כרגע, ולכן שום ברק לא מצויר.",
      "away": "ברקים: לא מצוירים, כי השעון רחוק יותר משעה מהמפה האחרונה של NOAA.",
      "off": "ברקים: לא נטענים במכשיר או בחיבור הזה.",
      "reducedMotion": "ברקים: לא מצוירים, כי המכשיר הזה מבקש פחות תנועה.",
      "switchedOff": "ברקים: כבויים בשכבות.",
      "credit": "ברקים: צפיפות פגיעות מ-NOAA nowCOAST, שהכין NWS Ocean Prediction Center מרשתות הקרקע NLDN ו-GLD360 (נחלת הכלל)."
    },
    "worlds": {
      "jupiter": "מזג אוויר: הרצועות מחליקות זו על פני זו במהירויות הרוח שנמדדו מ-Hubble, והכתם האדום הגדול מסתובב. תנועה ממודלת: שום ענן לא מצויר במקום שבו הוא נמצא היום.",
      "saturn": "מזג אוויר: הרצועות נעות במהירויות הרוח ש-Cassini מדד. תנועה ממודלת, לא העננים של היום. המשושה בקוטב הצפוני מצויר במקום שנמדד; המראה שלו להמחשה.",
      "venus": "מזג אוויר: שכבת העננים מקיפה את הכוכב בערך בארבעה ימים, כפי ש-Venus Express מדד, פי שישים מהר יותר מהקרקע. תנועה ממודלת, לא העננים של היום.",
      "uranus": "מזג אוויר: האוויר נסחף סביב במהירויות הרוח שנמדדו מ-Keck ומ-Gemini. תנועה ממודלת, לא העננים של היום.",
      "neptune": "מזג אוויר: האוויר זורם סביב במהירויות הרוח ש-Voyager 2 מדד, המהירות ביותר מבין כוכבי הלכת. תנועה ממודלת, לא העננים של היום.",
      "mars": "מזג אוויר: עכשיו {season} על מאדים. כיפות הכפור והאבק באוויר שלו, בעומק אופטי של בערך {tau}, הם מה שהעונה הזאת מביאה בדרך כלל: עונתי ולהמחשה, לא מזג האוויר של היום.",
      "titan": "מזג אוויר: הפסים החיוורים בצפון מייצגים את ענני המתאן שטלסקופי Webb ו-Keck ראו שם בנובמבר 2022 וביולי 2023. להמחשה: איפה העננים של טיטאן היום לא ידוע."
    },
    "also": {
      "venus": "לעין נוגה כמעט חלקה והיא מצוירת כך; רצועות האולטרה-סגול וה-Y אינן מצוירות, והפסים הקלושים להמחשה. על ברקים בנוגה דווח והם עדיין שנויים במחלוקת; שום ברק לא מצויר.",
      "uranus": "הכיפה הבהירה מעל הקוטב הצפוני אמיתית: הבהירות והצבע שלה, קו רוחב אחרי קו רוחב, נלקחו ממפה של Hubble מאוקטובר 2025, ו-Hubble צפה בה מבהיקה משנה לשנה ככל שמתקרב הקיץ הצפוני של 2028.",
      "neptune": "הסגלגל הכהה במפת האמן הוא הכתם הכהה הגדול של Voyager 2 מ-1989, שנעלם עד 1994: להמחשה, לא מצויר במראה נמדד. במראה קולנועי, עננים דקים של מתאן מטילים צללים, מצוירים רחבים וגבוהים פי שישה ממה שנמדד; כל פס כזה הוא ציור שלנו."
    },
    "flashes": {
      "jupiter": "בצד הלילה שלו, הבזקים נדירים מייצגים את הברקים ש-Juno מצא, רובם הרחק בצפון: קווי הרוחב נמדדו, כל הבזק הוא להמחשה ומצויר גדול מהמציאות.",
      "saturn": "בצד הלילה שלו, הבזקים נדירים בקו רוחב 36 מעלות דרום מייצגים את הברקים ש-Cassini צילם שם ב-2009: להמחשה וגדולים מהמציאות, ואיש לא צופה בהם עכשיו."
    },
    "seasons": [
      "אביב בחצי הכדור הצפוני",
      "קיץ בחצי הכדור הצפוני",
      "סתיו בחצי הכדור הצפוני",
      "חורף בחצי הכדור הצפוני"
    ]
  },
  "drawing": {
    "orbitLine": "הקו הוא הקפה אחת קדימה, שחושבה מאותם מרכיבים כמו הנקודה.",
    "orbitLineYear": "הקו הוא השנה הקרובה של המסלול שלו, שחושבה מאותם מרכיבים כמו הנקודה.",
    "orbitLineWhole": "הקו הוא כל המסלול שלו סביב השמש, שחושב מאותם מרכיבים כמו הנקודה.",
    "orbitLinePassage": "הקו הוא המעבר היחיד שלו דרך מערכת השמש, פנימה והחוצה, שחושב מאותם מרכיבים כמו הנקודה.",
    "variant": "מצויר לפי מידות שפורסמו עבור {name}",
    "family": "מצויר כ-{name} — הצורה והגובה של המשפחה, לא הגרסה המדויקת הזאת",
    "generic": "מצויר כטיל כללי; אין לנו מידות של {name}",
    "genericUnnamed": "מצויר כטיל כללי; אין לנו מידות של הרכב הזה",
    "disputed": "המקורות חלוקים לגבי הגובה שלו ({disputed})",
    "objectVariant": "מצויר לפי מידות שפורסמו עבור {name}",
    "objectModel": "מצויר לפי מודל שפורסם של {name}",
    "padEmpty": "המשטח הוא מקום שנמדד; {name} מצויר עליו רק בסביבות השיגורים שברשימה",
    "objectMapped": {
      "dawn": "פני השטח שלו הם פסיפס בשחור-לבן של החללית Dawn, צבוע באפור שבחרנו; הצללים במכתשים שלו הם אלה ש-Dawn צילמה, והם לא זזים כאן עם השמש"
    },
    "objectFamily": "מצויר כ-{name} — הסוג, לא הפריט המדויק הזה",
    // b200-m2-buses: begin
    "objectBus": "פלטפורמה: {bus} ({source}). מצויר עם פלטפורמה חלופית.",
    // b200-m2-buses: end
    "objectOwn": "מצויר כ-{name}",
    "objectMade": {
      "images": "הצורה נבנתה מצילומים; היחסים משוערים",
      "render": "הצורה נבנתה מהדמיית אמן; היחסים בערך",
      "dimensions": "הצורה נבנתה ממידות ותמונות שפורסמו; הפרטים פושטו",
      // b200-m4-buses: begin -- a geostationary bus built here from published sizes and the maker's renders (registry/geo-buses.yaml `made: renders`), machine-drafted
      "renders": "הצורה נבנתה ממידות שפורסמו ומהדמיות היצרן; הפרטים משוערים",
      // b200-m4-buses: end
      // models-milcom-7: an illustrative form of ours (registry kind: illustrative, origin: built; data/familyroutes.js made 'form', always generic)
      "form": "צורה להמחשה; אין תמונה ציבורית שלו"
    },
    "objectWas": {
      "hitomi": "מוצג שלם, כפי ששוגר בפברואר 2016; הוא התפרק כעבור חמישה שבועות, ומה שעוקבים אחריו כאן הוא הגוף הראשי שלו בלי לוחות השמש",
      "envisat": "מוצג יציב, כשהמכשירים שלו פונים אל כדור הארץ, כפי שטס בזמן שעבד; הוא אינו פעיל מאז 2012 ואיש לא מנווט אותו",
      "ers1": "מוצג יציב, כשהמכשירים שלו פונים אל כדור הארץ, כפי שטס בזמן שעבד; המשימה שלו הסתיימה ב-2000 ואיש לא מנווט אותו"
    },
    "sitePlace": "מקרוב וביום, הקרקע סביבו (הרחבה או משטח השיגור, הכביש, הגבעות) היא המחשה: סוג הנוף שבו הוא עומד, לא תמונה של המקום",
    "attitude": {
      "lead": "הכיוון שאליו הוא פונה ממודל, לא נמדד: {rule}",
      "rules": {
        "nadir": "צד אחד אל העולם שמתחתיו, והלוחות הסולריים מופנים אל השמש",
        "geo": "צד אחד אל כדור הארץ, והלוחות הסולריים לאורך ציר צפון–דרום",
        "lvlh": "אותו צד כלפי מטה ואותו קצה קדימה, לאורך כל ההקפה",
        "sun": "צד אחד אל השמש, והמבט אל נקודה אחת בשמיים",
        "earth": "צלחת האנטנה מכוונת אל כדור הארץ",
        "spin": "צלחת האנטנה מכוונת אל כדור הארץ, והוא מסתובב סביב הקו הזה"
      }
    },
    "objectGeneric": "מצויר כאובייקט כללי; אין לנו צורה של {name}",
    "classShape": {
      "satellite": "לוויין כללי",
      "station": "תחנת חלל כללית",
      "debris": "פיסת פסולת",
      "rocket": "טיל כללי",
      "probe": "גשושית כללית",
      "telescope": "טלסקופ כללי",
      "asteroid": "אסטרואיד כללי",
      "dwarf": "גוף עגול פשוט בגודל שנמדד",
      "comet": "שביט כללי",
      "site": "אתר כללי על הקרקע",
      "star": "נקודת אור, בגודל שנקבע לפי כמה בהיר הוא נראה מהמקום שבו אתם נמצאים",
      "exoplanet": "סימן ליד הכוכב שלו — המסלול עצמו קטן מכדי לצייר",
      "dso": "זוהר רך כמקובל בעצמים מסוגו, במרחק שנמדד, ברוחב שנמדד; הדוגמה שבתוכו להמחשה והצורה האמיתית שלו לא מצוירת",
      "exotic": "טבעת במרחק שנמדד; לחור שחור אין צורה שאפשר לצייר, ופולסר קטן מכדי לצייר",
      "exoticStar": "טבעת במרחק שנמדד; הכוכב עצמו הוא נקודה בקנה המידה הזה"
    },
    "storm": "מצויר כסימן במרכזה; הסופה עצמה היא הענן שסביבו",
    "feature": "מקום עם שם: לא מצויר כאן דבר מלבד סימן במרכזו, שהוצב לפי המקור המצוטט; הקרקע שתחתיו היא המפה עצמה",
    "markOnly": "סימן במקומו; אין שם דבר שאפשר לצייר",
    "noPlace": "לא מצויר: אין לו מקום שאפשר לסמן",
    "shower": "שם בנקודה שממנה נדמה שהמטאורים שלו באים, בתצוגת השמיים ליד שיאו; כיוון, לא מקום בחלל",
    "objectSpin": {
      "spin": "הוא מסתובב סביב הקוטב הנמדד שלו בקצב הנמדד; איזה צד פונה אל השמש ברגע הזה איננו תחזית",
      "pair": "שניהם מסתובבים סביב הקוטב הנמדד שלהם בקצבים הנמדדים, ו-Dimorphos מקיף במרחק ובזמן שנמדדו אחרי ש-DART פגעה בו; איפה הוא על המסלול הזה להמחשה",
      "comet": "הוא מסתובב סביב הקוטב הנמדד שלו בקצב הנמדד ב-2014, שהשמש שינתה בדקות בכל מעבר מאז; איזה צד פונה אל השמש ברגע הזה איננו תחזית",
      "still": "הוא מצויר בכיוון של מודל המכ״ם שלו ואינו מסתובב כאן: המודל לא קובע לאיזה כיוון מצביע ציר הסיבוב שלו",
      "moonSpin": "הוא נשאר עם פן אחד מופנה אל שבתאי ומסתובב סביב הקוטב שקבועי האיגוד האסטרונומי הבין-לאומי נותנים לו פעם אחת בכל הקפה; איזה צד פונה למצלמה ברגע זה נקבע לפי אותה נוסחה, וזו אינה תחזית",
      "moonStill": "הוא מצויר בכיוון של הדגם שלו ואינו מסתובב כאן: הקבועים שהאפליקציה קוראת אינם נותנים לו קוטב וקצב סיבוב יציבים"
    },
    "objectSeen": { "osirisrex": "הצורה היא של OSIRIS-REx, ממדידות מד-הגובה הלייזרי שלה על פני כל השטח; הסלעים והרכס נמדדו",
      "donj": "הצורה נבנתה מהתמונות של Lucy בפוטוגרמטריה סטריאו ובהתאמת קו המתאר שלו; הצד ש-Lucy לא ראתה הוא פרי ההתאמה",
      "arrokoth": "התמונות של New Horizons מכסות את הצד שלידו היא טסה; הצד השני משוער, לא צולם, והצבע הוא מפת ההחזרתיות שלו בגוון אדום",
      "radar": "הצורה נבנתה מהד מכ״ם, לא מתמונות: קו המתאר שלו נמדד והפרטים הדקים ביותר שלו לא",
      "comet": "הצורה היא של Rosetta, ממעל ל-20 000 תמונות במשך שנתיים, וכל פני השטח מכוסים",
      "cassini": "הצורה בנויה מתמונות של Cassini, ואי-הוודאות בה בדרך כלל קטנה בהרבה מחצי קילומטר; מה ש-Cassini לא ראה בה הוא מהתאמה, לא צולם"
    },
    "objectRelief": "המודל מפושט, והבליטה הדקה עליו היא של המודל המלא עצמו, שהוטמעה בפני השטח",
    "worldFlat": "מצויר ככדור פשוט: אין כאן מפת פני שטח של {name}, והצבע האחד שלו נבחר מתיאורים שפורסמו, לא נמדד",
    "worldFlatIrregular": "מצויר ככדור פשוט בגודל הרדיוס הממוצע שלו: אין כאן מפת פני שטח של {name}, הצבע האחד שלו נבחר מתיאורים שפורסמו, לא נמדד, ו{name} הוא באמת סלע מגושם שהצורה האמיתית שלו לא מצוירת",
    "worldFlatShaped": "מצויר בצורה שנמדדה ובצבע אחד: אין כאן מפת פני שטח של {name}, והצבע נבחר מתיאורים שפורסמו, לא נמדד",
    "worldShaped": "מצויר בצורה שנמדדה",
    "worldMap": {
      "tinted": "פני השטח שלו הם פסיפס בשחור-לבן, צבוע בצבע שנבחר מתיאורים שפורסמו",
      "toned": "הצבעים שלו באים מתמונות אינפרא-אדום, ירוק ואולטרה-סגול, ומרוככים לעבר מה שהעין הייתה רואה",
      "redblue": "הצבעים שלו באים מהתמונות האדומות והכחולות של New Horizons, כשהירוק נלקח באמצע ביניהן והצבע חזק פי אחד וחצי; החלקים שצולמו רק בשחור-לבן קיבלו את הצבע הממוצע של המפה",
      "enhanced": "הצבעים שלו הם אלה ש-NASA פרסמה, שהורכבו משלושה ממסנני הצבע של New Horizons, שאף אחד מהם אינו ירוק: זה צבע מוגבר, חזק יותר ושונה ממה שהעין הייתה רואה",
      "balanced": "הצבעים שלו באים מתמונות כתומות, ירוקות וכחולות, מאוזנים לצבע שפורסם שלו ומרוככים לעבר מה שהעין הייתה רואה",
      "infrared": "פני השטח שלו הם מפת אינפרא-אדום קרוב שנעשתה דרך הערפל, צבועה ומרוככת; באור נראה הערפל מסתיר את הקרקע",
      "natural": "הצבעים שלו הם צבע טבעי, מהאור האדום והכחול שמצלמת הצבע של New Horizons מדדה, כשהירוק, שלא היה לה מסנן עבורו, מוערך בין השניים וחזק פי שניים וחצי מזה של המצלמה עצמה, כפי שתמונות הצבע הטבעי של NASA מראות אותו",
      "matched": "הצבעים שלו מתחילים באור האדום והכחול שמצלמת הצבע של New Horizons מדדה, כשהירוק, שלא היה לה מסנן עבורו, מוערך בין השניים, ואז הם מותאמים, גוון אחר גוון, לתמונת הצבע של NASA עצמה של הפנים האלה (PIA19952): חזקים מאלה של המצלמה, כפי ש-NASA פרסמה"
    },
    "worldCoverage": {
      "miranda": "רק החצי הדרומי צולם, על ידי Voyager 2 ב-1986; השאר נשאר חלק, לא מנוחש",
      "ariel": "רק החצי הדרומי צולם, על ידי Voyager 2 ב-1986; השאר נשאר חלק, לא מנוחש",
      "umbriel": "רק החצי הדרומי צולם, על ידי Voyager 2 ב-1986; השאר נשאר חלק, לא מנוחש",
      "titania": "רק החצי הדרומי צולם, על ידי Voyager 2 ב-1986; השאר נשאר חלק, לא מנוחש",
      "oberon": "רק החצי הדרומי צולם, על ידי Voyager 2 ב-1986; השאר נשאר חלק, לא מנוחש",
      "triton": "Voyager 2 צילמה חלק ממנו ב-1989; השאר נשאר חלק, לא מנוחש",
      "pluto": "הדרום הרחוק היה בחשכת חורף כש-New Horizons חלפה ב-2015: הקרקע המצוירת שם ממודלת, מרקם קלוש בצבעי הקרקע שמעליה, לא תצלום",
      "charon": "הדרום הרחוק היה בחשכת חורף כש-New Horizons חלפה ב-2015: הקרקע המצוירת שם ממודלת, מרקם קלוש בצבעי הקרקע שמעליה, לא תצלום"
    },
    "worldLit": "מואר כפי שמצלמה שנחשפה לאור השמש שלו הייתה מראה אותו",
    "worldLight": "מרחוק הוא נקודת אור בבהירות שחושבה: הזוהר הוא הדרך שבה מצלמה מתעדת נקודה בהירה מכדי להבחין בה",
    "exoticDeparture": {
      "pulseSlowed": "ההבהוב שלו מצויר איטי פי {n} מהסיבוב שלו, כדי שהעין תוכל לעקוב",
      "pulseTrue": "ההבהוב שלו מצויר בקצב הסיבוב שלו",
      "beams": "שתי אלומות דקות מסתובבות בכל סיבוב, כמו של מגדלור: צורתן, רוחבן ונטייתן להמחשה",
      "beamsAxis": "שתי אלומות דקות מסתובבות סביב ציר הסיבוב שלו, שכיוונו נמדד מטבעת אור הרנטגן סביבו (Ng ו-Romani 2008); רוחבן ונטייתן מציר זה להמחשה",
      "portrait": "כל עוד הכרטיס הזה פתוח, מודל שלו מצויר במקומו, גדול בהרבה ממה שהיה נראה מכאן: הצל והאור מתעקמים סביבו כפי שהמסה שלו גורמת להם, והדיסק ממודל",
      "sstars": "הכוכבים המקיפים אותו מצוירים על מסלוליהם הנמדדים כשמתקרבים אליו עד כשנת אור: 39 מהם (S2 לפי ההתאמה של GRAVITY, היתר לפי גיליסן ואחרים, 2017), כל אחד במקום שבו השעון מציב אותו על מסלולו; גדלם וצבעיהם להמחשה בלבד, ותמונת החור מפנה להם מקום"
    },
    "worldDeparture": {
      "earth": "במסך גדול יותר ההרים שלו הם מגבהי ETOPO 2022 של NOAA, מצוירים תלולים פי {relief} ממה שהם כדי ששמש נמוכה תראה אותם; הזוהר של האוויר סביב השפה שלו מצויר גבוה פי {air} מהאוויר; ממסלול נמוך במסך גדול יותר העננים שלו מזדקרים לעבר האופק ותחת שמש נמוכה, מצוירים עבים פי {clouds} ממה שהם כדי שאפשר יהיה לראות את ההטיה שלהם, את הצללים הארוכים שלהם ואת האור האחרון על פסגותיהם (בעובי האמיתי שלהם במראה נמדד), וגובה כל פסגה נקבע לפי הטמפרטורה שנמדדה שלה היכן שתמונת היום מכסה, ולפי בהירות מפת העננים בשאר המקומות",
      "mercury": "במסך גדול יותר הבליטה שלו היא ממודל הגבהים של MESSENGER, מצוירת תלולה פי {steep} ממה שנמדד כדי שקצוות המכתשים יתפסו את האור",
      "pluto": "הקרקע הבהירה והכהה שלו מצוירת בניגודיות גבוהה פי {plutoContrast} מזו של תמונת המצלמה, קרוב יותר להחזרתיות שנמדדה; הצד ש-New Horizons ראתה רק מרחוק מרוכך לחדות שלו עצמו; במסך גדול יותר הבליטה שלו היא מגבהי הסטריאו של New Horizons, היכן שיש כאלה, מצוירת תלולה פי {plutoSteep} ממה שנמדד; הערפל הכחול הדק בשפה שלו מצויר כזוהר, בהיר ביותר מול השמש, ועוצמתו נבחרה",
      "mars": "במסך גדול יותר הבליטה שלו היא מהגבהים שמד הגבהים בלייזר של Mars Global Surveyor מדד, מצוירת תלולה וגבוהה פי {mola} ממה שהם כדי ששמש נמוכה תראה אותם: הצללים ש-Olympus Mons וקירות הקניונים מטילים ארוכים מדי באותו מספר פעמים.",
      "venus": "הזוהר סביב השפה שלו ומעבר לצד היום שלו מייצג ערפל עמוק; עד כמה עבה הוא מצויר ועד כמה הוא מגיע: שני אלה להמחשה; העננים שלו מצוירים כפי שהעין רואה אותם, דיסקה בצבע שמנת חיוור, ברצועות שניגודיותן היא ניגודיות מפת האמן שממנה הן נגזרות כפול {uv}, בשני המראות; מקום הרצועות הקלושות להמחשה, והרצועות הבולטות וה-Y שמצלמות אולטרה-סגול רואות אינן מצוירות; הקרקע שלו, לפי מכ״ם, בבליטה ממד הגבהים של Magellan, מצוירת תלולה וגבוהה פי {ground} ממה שנמדד",
      "neptune": "במראה קולנועי חמש הקשתות של הטבעת החיצונית שלו מצוירות כפי ש-Voyager 2 ראתה אותן ב-1989, מסתובבות במהירות שנמדדה; איפה הן סביב הטבעת היום לא מחושב, ושתיים מהן דהו או זזו מאז",
      "saturn": "הרצועות שלו מצוירות בניגודיות גבוהה פי {contrast} מזו של המפה שלו, התאמה שלנו; “כפי ש-Hubble ראה” לא מותאם; במסך גדול יותר ומקרוב, הטבעות הדקות והפערים בטבעות שלו נמצאים היכן ש-Cassini מדדה אותם דרך האור של כוכב ב-2008, מונחים על המפה, ובמראה קולנועי מצויר הנצנוץ של גרגרים קרובים עוד יותר; בתוך כמה קילומטרים מהטבעות במסך גדול יותר, במראה קולנועי, החלקיקים הגדולים ביותר שלהן, ברוחב שניים עד חמישה מטרים, מצוירים ככדורי קרח: כמה יש וכמה גדולים נובע מפיזור הגדלים שנמדד ומהעומק האופטי של הטבעות, אבל איפה כל אחד נמצא, והגושים בטבעת A הם להמחשה, והם מצוירים נייחים, כאילו טסים איתם",
      "titan": "ממש מעל הערפל שלו, בגובה של בערך 500 ק״מ, מצוירת שכבת ערפל דקה ומנותקת במקום ש-Cassini ראתה אותה ב-2005 עד 2007; היא שקעה ודהתה בשנים שאחר כך, ואיפה היא עכשיו לא ידוע"
    },
    "worldEarthshine": "הצד החשוך שלו זוהר באור כדור הארץ, האור של כדור הארץ עצמו, מצויר בהיר פי {n} ממה שהמצלמה הזאת הייתה קולטת, בערך כפי שהעין רואה אותו",
    "worldAir": "האוויר שלו מצויר עבה פי {n} ממה שהוא כדי שיהיה נראה בגודל הזה, והצבע של הערפל שלו להמחשה",
    "worldAirTrue": "הערפל שלו מצויר בגובה שנמדד, והצבע שלו להמחשה",
    "worldRings": "הטבעות שלו נמצאות במרחקים שנמדדו, מצוירות רחבות פי {w} ובהירות הרבה יותר ממה שהן כדי שיהיו נראות: האמיתיות הן חוטים כהים כמו פחם, ומול השמיים החשוכים הן כמעט לא היו נראות",
    "worldRingsDense": "הטבעות שלו נמצאות במרחקים שנמדדו, מצוירות רחבות פי {w}, אטומות פי {d} ובהירות הרבה יותר ממה שהן כדי שיהיו נראות: האמיתיות הן חוטים קלושים כהים כמו פחם, ומול השמיים החשוכים הן כמעט לא היו נראות",
    "worldSun": "הוא מצויר לבן, כפי שהעין רואה אותו, ולא בכתום שבו הרבה תצלומים צובעים אותו: המפה שלו היא של המפרסם, הובאה ללבן, עם כתמים קלושים בלבד; מקרוב, השפה שלו מתכהה ומאדימה כפי שמודל האטמוספרה שלו אומר שצריך; הגרגיר מייצג את פני השטח הגועשים שלו: התאים שלו נולדים, מבהיקים ודועכים כמו גרגירים אמיתיים, מצוירים גסים מכפי שהם (עד הגודל האמיתי שלהם מקרוב מאוד) ומהירים הרבה יותר, והרשת הבהירה לעבר השפה להמחשה; מקרוב מאוד המפה המצולמת מפנה את מקומה לפני השטח המצויר, שגם הוא להמחשה; הכתר להמחשה, ומצויר בהיר בהרבה ממה שהוא כדי שאפשר יהיה לראות אותו; הלולאות והמשוכות על השפה שלו עומדות היכן שהאזורים הפעילים של NOAA קרובים לקצה, והצורות והגבהים שלהן להמחשה; הכוכבים לידו דהויים, כי הבוהק שלו מסתיר אותם מכל מצלמה",
    "worldMosaic": "מתחת למצלמה עכשיו: {title}, מצויר כאן בערך ב-{res} לפיקסל.",
    "worldMosaicDetail": "מתחת למצלמה עכשיו: {title}, מחדד את מפת הצבעים בערך ב-{res} לפיקסל.",
    "worldRelief": "הבליטה שלו היא מ-{title}: ציור של שיפועים תחת אור קבוע אחד. השיפועים לאורך האור הזה מוארים מחדש על ידי השמש היכן שהיא עכשיו, תלולים פי {n} ממה שנמדד; השיפועים לרוחבו לא מצוירים.",
    "worldReliefTrue": "הבליטה שלו היא מ-{title}: ציור של שיפועים תחת אור קבוע אחד. השיפועים לאורך האור הזה מוארים מחדש על ידי השמש היכן שהיא עכשיו; השיפועים לרוחבו לא מצוירים.",
    "worldReliefBaked": "הגבעות שלו מוצללות במפה הזאת תחת אור קבוע, לא על ידי השמש היכן שהיא עכשיו.",
    "mount": "המקום שבו אנחנו תולים אותו על המודל הוא סידור שלנו, והוא מצויר גדול בהרבה ממה שהוא — בגודל אמיתי הוא קטן מכדי לראות"
  },
  "padDrawing": {
    "padNight": "בלילה היא עומדת בחושך, ולכן „לעוף אליו” מראה את כדור הארץ כולו ואת קצה אור היום, לא את הטיל מקרוב. כן שיגור אמיתי מואר בזרקורים; כאן מצויר רק אור השמש, ו„להאיר” מראה את המודל עם המנורה שלנו"
  },
  "trip": {
    "notEnoughStops": "רק {count} מהתחנות במסע הזה אפשר למצוא כרגע, והוא צריך {min}.",
    "heldBody": "לא הצלחנו למצוא את זה כרגע. כל השאר במסע ממשיך לעבוד.",
    "heldTitle": "לא הצלחנו למצוא את זה",
    "stopOf": "תחנה {n} מתוך {count}",
    "planning": "מחשב מה אפשר להציג…",
    "shape": "{count} תחנות · {mins} דק׳",
    "shapeOneMinute": "{count} תחנות · דקה",
    "startTitle": "לטוס במסע הזה",
    "nextEventLine": "הבא: {date}",
    "introStart": "להתחיל",
    "introSkip": "לא עכשיו",
    "introMicro": "מסע מודרך",
    "stopsLabel": "תחנות",
    "startAtTitle": "להתחיל את המסע בתחנה {n}",
    "droppedOne": "תחנה אחת לא יכולה להיות מוצגת היום ואינה נספרת למעלה.",
    "droppedMany": "{n} תחנות לא יכולות להיות מוצגות היום ואינן נספרות למעלה.",
    "clockClamped": "הזמן הוחזר למהירות רגילה בשביל המסע הזה.",
    "clockMoves": "המסע הזה מזיז את השעון. הוא יוחזר ביציאה.",
    "clockRestored": "העזיבה מחזירה את השעון למקום שבו היה.",
    "stopTimeNow": "מוצג עכשיו",
    "stopTimeAt": "מוצג ב-{when}",
    "stopTimeRate": "מוצג ב-{when}, רץ {rate}",
    "stopTimePaused": "מוצג ב-{when}, מוקפא כל עוד המסע מושהה",
    "shownAtUtc": "{when} UTC",
    "eclipseLine": "הצל חושב ממיקומי הירח והשמש; התזמון מ-Astronomy Engine, בדיוק של כדקה. הקווים הדקים והרצועה החיוורת מסמנים את קצות הצל ואת מסלול הליבה שלו: קווים על מפה, לא אור.",
    "eclipseLineLatched": "הצל לא מצויר במכשיר הזה; התזמון נכון.",
    "eclipseColour": "הצבע הוא להמחשה; הצל חושב.",
    "orbitsLine": "כוכבי הלכת מצוירים גדולים ממה שהם, כנקודות; המקומות והמסלולים שלהם חושבו.",
    "moonPathLine": "כדור הארץ והירח מצוירים גדולים ממה שהם, כנקודות, כל אחד מואר בצד הפונה אל השמש. המקום של הירח והמסלול שלו חושבו.",
    "systemLine": "הגדלים והמסלולים מ-NASA Exoplanet Archive; הצבעים והשיפוע של המסלולים הם להמחשה.",
    "systemLineGuessed": "הגדלים והמסלולים מ-NASA Exoplanet Archive; הצבעים, המקומות של כוכבי הלכת על המסלולים שלהם והשיפוע של המסלולים הם להמחשה.",
    "systemPhaseUnknown": ", המקומות של כוכבי הלכת על המסלולים שלהם",
    "rateWords": {
      "10": "פי עשרה מהר מהחיים",
      "60": "דקה בשנייה",
      "600": "עשר דקות בשנייה",
      "3600": "שעה בשנייה",
      "36000": "עשר שעות בשנייה",
      "525600": "יממה בכל שישית של שנייה"
    },
    "rateGeneric": "פי {n} מהר מהחיים",
    "yourPlace": "המקום שלכם",
    "observerSet": "המקום שלכם: {place}, כפי שהוגדר.",
    "observerDevice": "המקום שלכם: ליד המקום שהמכשיר שלכם מדווח שאתם נמצאים בו.",
    "observerGuess": "המקום שלכם הוא ניחוש לפי אזור הזמן של השעון שלכם: {place}. אפשר להגדיר אותו תחת ״איפה אתם״ כדי לקבל מקום מדויק יותר.",
    "needsPlace": "צריך מקום. צריך להגדיר קודם איפה אתם.",
    "early": "גישה מוקדמת למנויי Pro עד {date}, ואז בחינם לכולם.",
    "stationFromYou": "ממש עכשיו היא במרחק {km} ק״מ מכם.",
    "drawnAtClassSize": "המודל מצויר ברוחב {px} פיקסלים בכל מרחק; התחנה האמיתית הייתה נקודה בהירה.",
    "passNight": "במעבר הזה היא מוארת בשמש על רקע שמיים חשוכים: אפשר לראות אותה, אם מזג האוויר מאפשר.",
    "passDay": "לא תראו את המעבר הזה: השמיים שלכם בהירים מדי, או שהתחנה בצל של כדור הארץ.",
    "lookMoonUp": "הירח מואר ב-{pct}%, {alt} בכיוון {az}.",
    "lookMoonDown": "הירח מתחת לאופק שלכם בשעה הזאת. הוא עולה ב-{time}.",
    "lookMoonDownNoRise": "הירח מתחת לאופק שלכם בשעה הזאת.",
    "lookWorldUp": "{name} נמצא {alt} בכיוון {az}.",
    "lookWorldDown": "{name} מתחת לאופק שלכם בשעה הזאת.",
    "lookPlanet": "כוכב הלכת הבהיר ביותר שמעל האופק בשעה הזאת הוא {name}: {alt} בכיוון {az}.",
    "lookNoPlanet": "אין כרגע כוכב לכת שאפשר לראות בעין בלתי מזוינת מעל האופק. התצוגה פונה לאן שהם יעברו.",
    "lookStar": "הכוכב הבהיר ביותר שמעל האופק בשעה הזאת הוא {name}: {alt} בכיוון {az}.",
    "lookFigure": "במיקום הטוב ביותר בשעה הזאת: {name}, {alt} בכיוון {az}.",
    "lookNoFigure": "אף אחת מהדמויות המוכרות אינה במיקום טוב בשעה הזאת.",
    "lookNoPass": "לא נמצא מעבר של התחנה מעל המקום שלכם בשבוע הקרוב.",
    "lookDaylight": "השמיים שלכם לא חשוכים בשעה הזאת, ולכן עדיין אין מה לזהות.",
    "lookMilkyWay": "התצוגה פונה אל שביל החלב במקום שבו הוא עובר דרך {name}, {alt} בכיוון {az}. שלושת השמיים הם מודל של לילה בהיר ממוצע.",
    "lookNoMilkyWay": "שביל החלב נמוך על האופק שלכם בשעה הזאת, ולכן התצוגה פונה גבוה בשמיים.",
    "lookShower": "ממטר המטאורים הבא הוא {name}, במיטבו בסביבות {date}.",
    "lookShowerUp": "נקודת המוצא שלו נמצאת {alt} בכיוון {az} בשעה הזאת.",
    "lookShowerDown": "נקודת המוצא שלו מתחת לאופק שלכם בשעה הזאת; התצוגה פונה לאן שתעלה.",
    "lookShowerRate": "בשיא, ממקום חשוך כשנקודת המוצא גבוהה: בערך {rate} מטאורים בשעה.",
    "lookShowerMoon": {
      "dark": "הירח מואר ב-{pct}% באותו לילה, ולכן השמיים נשארים חשוכים.",
      "some": "הירח מואר ב-{pct}% באותו לילה ויסתיר חלק מהעמומים.",
      "bright": "הירח מואר ב-{pct}% באותו לילה ויסתיר את כולם חוץ מהבהירים."
    },
    "approachNext": "הבא בטבלה של NASA JPL: {name}, ב-{date}, במרחק של פי {ld} מהמרחק לירח.",
    "approachNextFar": "הבא בטבלה של NASA JPL: {name}, ב-{date}.",
    "approachNone": "הטבלה של NASA JPL של מעברים קרובים לא נטענה, ולכן לא מוצג המעבר הבא.",
    "satellitesCount": "{n} לוויינים פעילים בקטלוג שהדף הזה טען מ-CelesTrak, {starlink} מהם של Starlink.",
    "satellitesLoading": "הקטלוג עדיין נטען; המספר יופיע כשיסתיים.",
    "portraitLine": "מודל, לא תצלום: הצל וטבעת האור שמתעקמת סביבו הם מה שהמסה שלו גורמת להם להיות, הדיסק הזוהר ממודל, והכוכבים שמאחור לא מתעקמים. הוא מצויר גדול בהרבה ממה שהיה נראה מכאן; המקום נמדד. התצלום של Event Horizon Telescope נמצא בכרטיס שלו: {credit} · {licence}.",
    "tonightUp": "מ{place} הלילה: מעל האופק מ-{begin} עד {end}, הכי גבוה ב-{time}, {alt} בכיוון {az}.",
    "tonightGlare": "מ{place} הלילה: {name} קרוב מדי לשמש מכדי שאפשר יהיה לראות אותו.",
    "tonightDown": "מ{place} הלילה: {name} אינו מעל האופק בזמן שהשמיים חשוכים.",
    "frameLabel": "מסע מודרך",
    "stopRole": "תחנה",
    "liveLabel": "תחנה {n} מתוך {count}: {title}",
    "stopMicro": "תחנה {n} מתוך {count}",
    "progressShort": "{n} / {count}",
    "pause": "השהיה",
    "pauseTitle": "השהיה (רווח)",
    "play": "הפעלה",
    "resume": "המשך",
    "resumeTitle": "לחזור לתחנה ולהמשיך (רווח)",
    "back": "התחנה הקודמת",
    "backTitle": "התחנה הקודמת (→)",
    "next": "התחנה הבאה",
    "nextTitle": "התחנה הבאה (←)",
    "replay": "שוב",
    "replayTitle": "להפעיל את התנועה הזאת שוב (R)",
    "share": "שיתוף",
    "shareTitle": "שיתוף קישור לתחנה הזאת",
    "collapse": "הסתרת כרטיס",
    "collapseTitle": "הסתרת הכרטיס לצפייה (C)",
    "expand": "הצגת כרטיס",
    "expandTitle": "החזרת הכרטיס (C)",
    "soundOn": "צליל",
    "volume": "עוצמה",
    "volumeTitle": "עוצמת המוזיקה, הצלילים והקול",
    "volumeValue": "{pct} אחוז",
    "voiceWill": "קול יקריא את זה. הוא סינתטי.",
    "voiceCan": "קול סינתטי יכול להקריא את זה: לחצו על קול.",
    "soundOnTitle": "המוזיקה והצלילים פועלים: לכבות אותם (M)",
    "soundOffTitle": "המוזיקה והצלילים כבויים: להפעיל אותם (M)",
    "voice": "קול",
    "voiceOnTitle": "קול סינתטי מקריא כל תחנה: לכבות אותו ולהשאיר את המוזיקה (V)",
    "voiceOffTitle": "להקריא כל תחנה בקול סינתטי (V)",
    "present": "הצגה",
    "presentTitle": "להציג את המסע בפני חדר: מילים גדולות, בלי לוחות, ולוחצים על הבא",
    "presentOffTitle": "לצאת ממצב הצגה ולהחזיר את הלוחות",
    "presentAuto": "אוטומטי",
    "presentAutoOffTitle": "כל תחנה ממתינה ללחיצה על הבא: לתת למסע להתקדם מעצמו (A)",
    "presentAutoOnTitle": "המסע מתקדם מעצמו: לתת לכל תחנה להמתין ללחיצה על הבא (A)",
    "fullScreen": "מסך מלא",
    "fullScreenTitle": "למלא את כל המסך (F)",
    "fullScreenOffTitle": "לצאת ממסך מלא (F)",
    "leave": "יציאה",
    "leaveTitle": "לצאת מהמסע. המצלמה נשארת בדיוק במקומה. (Escape)",
    "leaveTitleStage": "לצאת מהמסע. המפה חוזרת אל העולם שהיה במרכזה קודם, וזה מזיז את המצלמה. (Escape)",
    "progressLabel": "התקדמות במסע",
    "controlsLabel": "כפתורי המסע",
    "pausedChip": "המסע מושהה",
    "endMicro": "סוף המסע",
    "endBody": "המצלמה נשארת במקומה. שום דבר כאן לא חוזר אחורה.",
    "endBodyStage": "״להמשיך לטוס״ נשאר כאן בחוץ. ״הביתה״ מחזיר את המפה אל העולם שהיה במרכזה לפני המסע.",
    "endExplore": "להמשיך לטוס",
    "endExploreTitle": "לשמור את התצוגה הזאת ולהמשיך בעצמכם",
    "endStayTitleStage": "להישאר כאן בחוץ ולהמשיך לטוס מהמקום שבו המסע הסתיים",
    "endHome": "הביתה",
    "endExploreTitleStage": "להמשיך בעצמכם, בחזרה במפה שממנה התחלתם",
    "endSend": "שליחת תמונה",
    "endSendTitle": "להכין גלויה מהמקום שבו המסע הסתיים, עם המילים שלו וקישור",
    "endReplay": "לצפות שוב",
    "endReplayTitle": "לצפות במסע הזה שוב מההתחלה",
    "endShareTitle": "שיתוף קישור למסע הזה",
    "endNextMicro": "המסע הבא",
    "endNext": "הבא: {title}",
    "docTitle": "Space Radar — {title} — תחנה {n} מתוך {count}"
  },
  "sky": {
    "radiant": "נקודת המוצא של {name}",
    "bodies": {
      "sun": "שמש",
      "moon": "ירח",
      "mercury": "כוכב חמה",
      "venus": "נוגה",
      "mars": "מאדים",
      "jupiter": "צדק",
      "saturn": "שבתאי",
      "uranus": "אורנוס",
      "neptune": "נפטון"
    },
    "fov": {
      "degrees": "שדה {deg}° · {name}",
      "arcmin": "שדה {min}′ · {name}",
      "names": {
        "eye": "עין",
        "binoculars": "משקפת",
        "telescope": "טלסקופ"
      }
    },
    "lines": {
      "sunPath": "מסלול השמש",
      "equator": "קו המשווה של השמיים",
      "poleNorth": "הקוטב הצפוני של השמיים",
      "poleSouth": "הקוטב הדרומי של השמיים"
    },
    "what": {
      "star": "כוכב",
      "starMag": "כוכב · בהירות {mag}",
      "planet": "כוכב לכת · בהירות {mag}",
      "sun": "הכוכב שלנו",
      "moon": "הירח של כדור הארץ",
      "dso": "עמוק בשמיים",
      "dsoMag": "{kind} · בהירות {mag}",
      "open": "{name}, {sub}. לפתוח את הכרטיס שלו.",
      "plain": "{name}, {sub}.",
      "openTitle": "לפתוח את הכרטיס שלו"
    },
    "compassShort": [
      "צ",
      "צ-צ-מ",
      "צ-מ",
      "מ-צ-מ",
      "מ",
      "מ-ד-מ",
      "ד-מ",
      "ד-ד-מ",
      "ד",
      "ד-ד-מע",
      "ד-מע",
      "מע-ד-מע",
      "מע",
      "מע-צ-מע",
      "צ-מע",
      "צ-צ-מע"
    ],
    "lookLine": "להסתכל לכיוון {dir}, {fists}, ב-{time}. הוא נע במשך כ-{mins} דקות.",
    "lookLineNoDuration": "להסתכל לכיוון {dir}, {fists}, ב-{time}.",
    "sunlit": "הוא עדיין תופס אור שמש, וזה מה שמאפשר לראות אותו.",
    "notSunlit": "הוא בצל של כדור הארץ במעבר הזה, ולכן לא תראו אותו.",
    "fistsHorizon": "ממש מעל האופק",
    "fistsOverhead": "כמעט ישר למעלה",
    "fistsOne": "בערך אגרוף אחד מעל האופק",
    "fistsMany": "בערך {n} אגרופים מעל האופק",
    "noObserver": "אפשר להגדיר איפה אתם, והשורה הזאת תגיד לאן להסתכל.",
    "noPass": "הוא לא עולה מעל האופק שלכם ב-24 השעות הקרובות.",
    "notVisibleFromGround": "זה רחוק מדי מכדי לזהות בעין.",
    "leftGround": "עזבנו את הקרקע כדי לעוף לשם. את השמיים אפשר למצוא ב״הלילה״.",
    "nakedEye": "בהיר מספיק כדי לראות בעיניים שלכם ממקום חשוך.",
    "needsTelescope": "עמום מדי לעין; טלסקופ, או צילום ארוך, יראו אותו.",
    "starOnly": "אפשר לראות רק את הכוכב שלו, ורק בטלסקופ; כוכב הלכת עצמו עמום מדי בהרבה.",
    "onTheGround": "זה עומד על הקרקע, ולכן אין מה להסתכל למעלה.",
    "storm": "מהקרקע זה מזג האוויר עצמו. ממסלול זו ספירלה של עננים ברוחב מאות קילומטרים.",
    "onAnotherWorld": "זה עומד על {world}. לא תזהו אותו בעין מכאן, גם בלילה בהיר.",
    "worldRise": "מהמקום שבו אתם נמצאים הוא עולה ב-{time}.",
    "worldHere": "המקום שבו אתם",
    "worldFrom": {
      "down": "מ{place}: עולה {rise} בכיוון {riseDir}, הכי גבוה {highTime}, {highAlt}; שוקע {set} בכיוון {setDir}.",
      "downNoSet": "מ{place}: עולה {rise} בכיוון {riseDir}, הכי גבוה {highTime}, {highAlt}.",
      "up": "מ{place}: מעל האופק עכשיו, {alt}, בכיוון {dir}. הכי גבוה {highTime}, {highAlt}; שוקע {set} בכיוון {setDir}.",
      "upPast": "מ{place}: מעל האופק עכשיו, {alt}, בכיוון {dir}. עבר את הנקודה הגבוהה ביותר; שוקע {set} בכיוון {setDir}.",
      "never": "מ{place} הוא לא עולה ביום וחצי הקרובים.",
      "always": "מ{place}: מעל האופק עכשיו, {alt}, בכיוון {dir}. הוא לא שוקע היום.",
      "honest": "חושב לאופק בגובה פני הים; גבעות ובתים לא נכללים בו."
    },
    "worldNoRise": "אפשר לראות אותו בעיניים שלכם. קבעו איפה אתם, והשורה הזאת תאמר מתי הוא עולה ושוקע משם.",
    "worldSee": {
      "pluto": "לא בעין, ולא במשקפת: פלוטו כמעט פי 3 000 עמום יותר מהכוכב העמום ביותר שאפשר לראות, ולכן צריך טלסקופ.",
      "io": "משקפת רגילה מראה אותו כנקודת אור ליד צדק; בעין הוא אובד בבוהק של צדק.",
      "europa": "משקפת רגילה מראה אותו כנקודת אור ליד צדק; בעין הוא אובד בבוהק של צדק.",
      "ganymede": "משקפת רגילה מראה אותו כנקודת אור ליד צדק; בעין הוא אובד בבוהק של צדק.",
      "callisto": "משקפת רגילה מראה אותו כנקודת אור ליד צדק; בעין הוא אובד בבוהק של צדק.",
      "titan": "לא בעין: טיטאן בבהירות 8.2 במיטבו, ולכן צריך טלסקופ קטן או משקפת חזקה, והבוהק של שבתאי לידו מקשה גם על זה.",
      "enceladus": "לא בעין: אנקלדוס בבהירות 11.7, וקרוב כל כך לשבתאי הבהיר ולטבעות שלו שקשה לראות אותו אפילו בטלסקופ קטן.",
      "triton": "לא בעין ולא במשקפת: טריטון בבהירות 13.5, עמום פי 600 בערך מהכוכב העמום ביותר שאפשר לראות, ולכן צריך טלסקופ.",
      "charon": "בקושי: כארון בבהירות 16.8, עמום פי 13 000 מהכוכב העמום ביותר שאפשר לראות, וקרוב כל כך לפלוטו שחובבים הפרידו בין הזוג ב-2008 בצילום דרך טלסקופ של 14 אינץ׳.",
      "phobos": "לא בעין: פובוס בבהירות 11.3 במיטבו וצמוד למאדים, שהבוהק שלו מטביע אותו; הוא התגלה ב-1877 בטלסקופ של 26 אינץ׳.",
      "deimos": "לא בעין: דימוס בבהירות 12.4 במיטבו וקרוב למאדים, שהבוהק שלו מטביע אותו; הוא התגלה ב-1877 בטלסקופ של 26 אינץ׳.",
      "neptune": "לא בעין: נפטון בבהירות 7.7 עד 7.9, עמום מדי כדי לראות בלי עזרה. משקפת חזקה או טלסקופ מראים אותו כדיסק כחול קטן.",
      "mimas": "לא בעין: מימס בבהירות 12.9 וצמוד לשבתאי, ולכן צריך טלסקופ גדול ולילה יציב.",
      "tethys": "לא בעין: תטיס בבהירות 10.2, בהישג של טלסקופ קטן, אם כי הבוהק של שבתאי לידו מקשה.",
      "dione": "לא בעין: דיוני בבהירות 10.4, בהישג של טלסקופ קטן, אם כי הבוהק של שבתאי לידו מקשה.",
      "rhea": "לא בעין: ריאה בבהירות 10, הבהיר מירחי שבתאי אחרי טיטאן, וטלסקופ קטן יראה אותו.",
      "iapetus": "לא בעין: יאפטוס נע בין בהירות 10.2 ל-11.9 כשהצד הבהיר והצד הכהה שלו מתחלפים בפנייה אלינו, ולכן טלסקופ קטן תופס אותו במיטבו.",
      "miranda": "בקושי: מירנדה בבהירות 16.6, אבודה בבוהק של אורנוס, ובלתי נראית בהרבה טלסקופים של חובבים.",
      "ariel": "לא בעין ולא במשקפת: אריאל בבהירות 14.8, בערך עמום כמו פלוטו כשהוא קרוב ביותר אלינו, ולכן צריך טלסקופ טוב ושמיים חשוכים.",
      "umbriel": "לא בעין ולא במשקפת: אומבריאל בבהירות 15.1, העמום מבין ארבעת הגדולים של אורנוס, ולכן צריך טלסקופ טוב ושמיים חשוכים.",
      "titania": "לא בעין: טיטניה בבהירות 13.9, הבהיר מירחי אורנוס, ועדיין צריך טלסקופ בגודל מסוים.",
      "oberon": "לא בעין: אוברון בבהירות 14.1 ורחוק ביותר מאורנוס מבין החמישה, ולכן צריך טלסקופ ולילה יציב."
    },
    "couldNotLook": "לא הצלחנו לחשב מעבר מכאן.",
    "nowhereToLook": "אף אחד לא יודע איפה זה נמצא, ולכן אין לאן להסתכל."
  },
  "controls": {
    "title": "בקרים",
    "layersTitle": "מה להציג",
    "layerCount": "{n}",
    "layerCountLoading": "סופר",
    "layerHint": {
      "exoplanets": "כבוי. אפשר לסמן כדי להציג אותם."
    },
    "layerName": {
      "worlds": "כוכבי לכת וירחים",
      "stars": "כוכבים",
      "exoplanets": "כוכבי לכת של כוכבים אחרים",
      "systems": "מערכות כוכבים",
      "deep-sky": "ערפיליות, צבירים וגלקסיות",
      "galaxy": "שביל החלב",
      "exotics": "חורים שחורים וקיצוניים אחרים",
      "extremes-more": "מגנטרים וכוכבים מתים",
      "pulsars": "פולסרים",
      "beyond-more": "הקבוצה המקומית וצבירים",
      "quasars": "קוואזרים",
      "stations": "תחנות מאוישות",
      "notable": "לוויינים שכדאי להכיר",
      "starlink-trains": "רכבות סטארלינק טריות",
      "just-launched": "שוגרו זה עתה",
      "active": "כל הפעילים",
      "geo-ring": "הטבעת הגאוסטציונרית",
      "debris-notable": "פסולת חלל מפורסמת",
      "debris-field": "כל הפסולת שבמעקב",
      "launches": "טילים בדרך למעלה",
      "asteroids": "אסטרואידים חולפים",
      "far-bodies": "כוכבי לכת ננסיים ונוסעים רחוקים",
      "moons": "ירחי כוכבי הלכת",
      "companions": "ירחי אסטרואידים ו-TNO",
      "pha": "אסטרואידים מסוכנים",
      "comets": "שביטים",
      "deep-space": "גשושיות וטלסקופים",
      "visual": "בהירים דיים לראות בעין",
      "ground-sites": "כני שיגור, צלחות ומצפים",
      "hand-kept-sites": "צלחות, נחתות ורכבי שטח",
      "storms": "סופות טרופיות עכשיו",
      "aurora": "זוהר קוטבי",
      "lightning": "ברקים",
      "earth-events": "שריפות, הרי געש וקרחונים",
      "reentries": "דברים שנפלו חזרה",
      "oddities": "דברים מוזרים ששלחנו",
      "observatories": "כל המצפים",
      "launch-sites": "כל אתרי השיגור",
      "landing-sites": "כל אתרי הנחיתה והפגיעה",
      "meteor-showers": "מטרי מטאורים"
    },
    "layerCountEmpty": "ריק",
    "layerCountEmptyTitle": "השכבה הזאת חזרה ריקה: לא הצלחנו לקרוא את המקור שלה, או שאין בו כלום עכשיו.",
    "layerWaits": "עדיין לא",
    "layerWaitsTitle": "נטענת כשמפעילים אותה, כדי לחסוך נתונים.",
    "layersFailed": "{n} שכבות חזרו ריקות.",
    "layersFailedOne": "שכבה אחת חזרה ריקה.",
    "layersFailedWhy": "לראות מקורות",
    "layerCountParts": {
      "onMap": "{n} על המפה",
      "riding": "{n} רכובים על משהו אחר",
      "unplaceable": "{n} שאי אפשר למקם",
      "auroraPeak": "עד {n} % סבירות",
      "lightningPerMin": "{n} פגיעות בדקה"
    },
    "layersEmpty": "עדיין לא נטענו שכבות.",
    "groups": {
      "around-earth": "סביב כדור הארץ",
      "earth": "מזג אוויר וקרקע",
      "solar-system": "מערכת השמש",
      "beyond": "כוכבים ומעבר להם"
    },
    "groupCount": "{on} מתוך {n}",
    "groupAll": "הכול",
    "groupNone": "כלום",
    "groupAllLabel": "הצגת כל השכבות בקבוצה {group}",
    "groupNoneLabel": "הסתרת כל השכבות בקבוצה {group}",
    "layerFilter": "חיפוש שכבה",
    "layersKeys": "שכבות. החצים למעלה ולמטה מזיזים; רווח מפעיל או מכבה שכבה.",
    "layerFilterEmpty": "אין שכבה בשם הזה.",
    "keysRow": "מקשים",
    "keysRowTouch": "מחוות",
    "keysRowTitle": "להציג את המקשים שמזיזים את התצוגה",
    "keysRowTitleTouch": "להציג את המחוות שמזיזות את התצוגה",
    "swatchMixed": "מצויר בצבעים שלו",
    "keyedNote": "נקודות צבועות לפי {key}: המקרא למטה.",
    "localTimeFallback": "מקומי",
    "locationPlaceholder": "הקלדת עיר",
    "locationSearchLabel": "חיפוש עיר",
    "locationUseMine": "שימוש במיקום שלי",
    "locationUseMineTitle": "לשאול את הדפדפן איפה אתם",
    "locationInsecure": "הדפדפן משתף את המיקום שלכם רק עם דפים שמוגשים ב-https. הדף הזה הוא ב-http רגיל, ולכן הכפתור כבוי. אפשר לבחור עיר במקום זה, או לפתוח את כתובת ה-https כשתהיה כזאת.",
    "locationUnsupported": "בדפדפן הזה אין שירות מיקום. אפשר לבחור עיר במקום זה.",
    "locationDenied": "הדפדפן סירב. אפשר לבחור עיר במקום זה.",
    "locationFailed": "הדפדפן לא הצליח למצוא אתכם. אפשר לבחור עיר במקום זה.",
    "locationAsking": "שואל את הדפדפן",
    "locationClear": "ניקוי",
    "locationNoMatch": "אף עיר ברשימה המובנית לא מתאימה לזה.",
    "tonightCouldNotLook": "לא הצלחנו לבדוק: לא נטענו לוויינים."
  },
  "search": {
    "title": "חיפוש אובייקט",
    "placeholder": "חיפוש כוכבי לכת, כוכבים, לוויינים",
    "placeholderPhone": "חיפוש בחלל",
    "inputLabel": "חיפוש אובייקט לפי שם או מספר קטלוג",
    "listLabel": "אובייקטים מתאימים",
    "fly": "לעוף אליו",
    "flyTitle": "להזיז את המצלמה אל האובייקט המסומן ולפתוח את הכרטיס שלו",
    "hint": "שתי אותיות מספיקות. Enter בוחר את הראשון.",
    "noMatch": "אין כאן שום דבר בשם “{q}”.",
    "closest": "השמות הקרובים ביותר",
    "more": "עוד {n} תוצאות מתאימות. כדאי להקליד עוד כדי לצמצם.",
    "searching": "נחפשו {n} אובייקטים.",
    "searchingOne": "אובייקט אחד נכלל בחיפוש.",
    "searchingBut": "נחפשו {n} אובייקטים, {m} שכבות עדיין לא.",
    "searchingButOne": "נחפשו {n} אובייקטים, שכבה אחת עדיין לא.",
    "empty": "עדיין לא נטען כלום לחיפוש.",
    "inputTitle": "חיפוש (/)",
    "key": "/",
    "notLoaded": "לא נטענו, ולכן לא נחפשו: {layers}.",
    "stillLoading": "עדיין נטענים, ולכן עדיין לא נחפשו: {layers}.",
    "loadsWhenOn": "נטענים רק כשמפעילים אותם, כדי לחסוך נתונים, ולכן עדיין לא נחפשו: {layers}.",
    "couldNotRead": "לא הצלחנו לקרוא אותם, ולכן לא נחפשו: {layers}.",
    "fallback": "שום דבר לא מתחיל בזה. אלה מכילים את זה.",
    "switchedOn": "הופעלה: {layer}.",
    "belowHorizon": "{name} מתחת לאופק.",
    "notLoadedCount": "אי אפשר לדעת כמה אובייקטים זה משאיר בחוץ עד שייטענו."
  },
  "quality": {
    "dataSaver": "חיסכון בנתונים פועל: שתי הרשימות הגדולות ביותר ממתינות.",
    "lowered": "פריימים איטיים ({ms} אלפיות שנייה): תמונה פשוטה יותר.",
    "tierPhone": "מפות פני שטח ב-2k, בגודל מתאים לטלפון.",
    "tierSaver": "מפות פני שטח ב-2k, כדי לחסוך נתונים.",
    "tierSmall": "מפות פני שטח ב-2k, בגודל מתאים למכשיר הזה.",
    "tierLatched": "מפות פני שטח חזרו ל-2k: הפריימים היו איטיים.",
    "tierLow": "מפות פני שטח ב-2k, כפי שמבקשת איכות נמוכה.",
    "tier1": "מפות פני שטח ב-4k, נטענות בזמן ההמתנה.",
    "tier2": "מפות פני שטח ב-4k, עוד עולמות נשארים חדים.",
    "promoted": "עלתה דרגה אחרי פריימים מהירים.",
    "mapsWorn": "מפות במכשיר הזה: {credits}.",
    "panelTitle": "איכות",
    "choices": {
      "auto": "אוטומטית",
      "low": "נמוכה",
      "medium": "בינונית",
      "high": "גבוהה",
      "ultra": "אולטרה"
    },
    "autoNow": "אוטומטית: {tier}",
    "titles": {
      "auto": "נבחרת לפי המכשיר הזה וקצב הפריימים שלו",
      "low": "התמונה הקלה ביותר: לסוללה או למחשב נייד ישן",
      "medium": "מפות, בליטה ומזג אוויר חדים יותר",
      "high": "עוד עולמות נשארים חדים בו זמנית",
      "ultra": "רזולוציה מלאה והצעדים העדינים ביותר מקרוב"
    },
    "fellBack": "הפריימים היו איטיים: האיכות חזרה לאוטומטית.",
    "restore": "טעינה מחדש באיכות מלאה",
    "restoreTitle": "טענו את התצוגה מחדש באיכות שהמכשיר שלכם מסוגל לה."
  },
  "status": {
    "title": "מקורות",
    "intro": "כל מקור שהאתר קורא, כמה ישנה הקריאה שלו ומאיפה הוא בא. שום דבר כאן לא מוסתר בתחתית הדף.",
    "stateOk": "תקין",
    "stateStale": "ישן",
    "stateUnknown": "לא הצלחנו לבדוק",
    "stateOkTitle": "נקרא לאחרונה ובתוך חלון הטריות שלו.",
    "stateStaleTitle": "יש לנו עותק, אבל הוא ישן יותר ממה שהמקור הזה מבטיח.",
    "stateUnknownTitle": "מעולם לא הייתה לנו קריאה טובה מהמקור הזה בדפדפן הזה. זה לא אותו דבר כמו תקין, וזה לא אותו דבר כמו שגיאה בעותק שברשותנו.",
    "ageNever": "מעולם לא נקרא",
    "ageLabel": "נקרא לאחרונה {age}",
    "ageNeverLine": "עדיין אין עותק טוב בדפדפן הזה",
    "viaSnapshotLine": "מהצילום שלנו, נטען {age}",
    "viaLiveLine": "נקרא בשידור חי מ-{publisher} {age}",
    "snapshotOverdue": "עותק חדש יותר מתעכב",
    "snapshotChecking": "(בודק אם יש חדש יותר)",
    "couldNotLookLine": "לא הצלחנו לבדוק: {reason}",
    "reasonNoRoute": "{why}, ודפדפן לא יכול לקרוא את {publisher} ישירות",
    "snapshotWhy": {
      "no-index": "לא הצלחנו לקרוא את אינדקס הצילומים שלנו",
      "not-in-index": "הצילומים שלנו לא כוללים את המקור הזה",
      "refused": "האיסוף האחרון שלו נדחה",
      "error": "האיסוף האחרון שלו נכשל",
      "skipped": "כלי האיסוף דילג עליו",
      "unreadable": "לא הצלחנו לקרוא את הצילום שלנו שלו"
    },
    "harvestUnchecked": "הצילומים שלנו: עדיין לא נבדקו.",
    "harvestUnavailable": "הצילומים שלנו לא זמינים כרגע, ולכן כל מקור למטה נקרא בשידור חי ממפרסם או לא נקרא בכלל.",
    "harvestLine": "הצילומים שלנו: נכתבו {age} · {ok} עדכונים תקינים · {refused} נדחו · {error} נכשלו",
    "errorLabel": "השגיאה האחרונה",
    "attributionTitle": "קרדיטים",
    "attributionIntro": "הנתונים במפה הזאת הם עבודה של אנשים אחרים.",
    "footCreditsIntro": "תמונות ומרקמים:",
    "footCreditsTextures": "Solar System Scope",
    "footCreditsTexturesTitle": "מרקמים של כוכבי לכת, ברישיון CC BY 4.0",
    "footCreditsTexturesHref": "https://www.solarsystemscope.com/textures/",
    "footCreditsNasa": "NASA",
    "footCreditsNasaTitle": "תמונות עננים, צד הלילה ופני השטח, והמודלים התלת-ממדיים",
    "footCreditsNasaHref": "https://www.nasa.gov/",
    "footCreditsSep": " · ",
    "cloudsTitle": "עננים",
    "auroraTitle": "זוהר קוטבי",
    "weatherTitle": "ברקים",
    "layersTitle": "חי או מובנה",
    "layersIntro": "חי נקרא ממפרסם שלו, או מחושב לרגע הזה, בזמן שצופים בו. קטלוג מגיע עם האפליקציה: כוכבים, גלקסיות וצלחות האנטנה ואתרי הנחיתה על הקרקע לא זזים בזמן שמסתכלים. דגימה מובנית ממלאת מקום של מקור שדפדפן לא יכול לפנות אליו בכלל.",
    "layerLive": "חי",
    "layerCatalogue": "קטלוג",
    "layerSample": "דגימה מובנית",
    "layerIllustrative": "מצויר, לא במעקב",
    "layerMixed": "מעורב",
    "layerEmpty": "לא נטען כלום",
    "layerCountLabel": "{n} מוצגים",
    "sourcesEmpty": "לא הוצהר על שום מקור.",
    "notAsked": "עוד {n} מקורות נקראים רק כשמפעילים שכבה שזקוקה להם."
  },
  "time": {
    "justNow": "הרגע",
    "aMinuteAgo": "לפני דקה",
    "minutesAgo": "לפני {n} דקות",
    "anHourAgo": "לפני שעה",
    "hoursAgo": "לפני {n} שעות",
    "aDayAgo": "לפני יום",
    "daysAgo": "לפני {n} ימים",
    "lessThanAMinute": "פחות מדקה",
    "aMinute": "דקה",
    "minutes": "{n} דקות",
    "anHour": "שעה",
    "hours": "{n} שעות",
    "aDay": "יום",
    "days": "{n} ימים",
    "months": "{n} חודשים",
    "years": "{n} שנים",
    "inFuture": "בעוד {d}",
    "ago": "לפני {d}"
  },
  "sheet": {
    "handle": "גובה הלוח",
    "closed": "סגור",
    "peek": "מונמך",
    "half": "פתוח למחצה",
    "full": "פתוח לגמרי",
    "state": "{height}. החצים למעלה ולמטה משנים אותו",
    "title": "גובה הלוח: {height}. הקישו או גררו כדי לשנות"
  },
  "print": {
    "title": "שמירת התצוגה הזאת כגלויה בגודל 6 על 4 אינץ׳ (JPEG)",
    "making": "מכין את הגלויה",
    "saved": "הגלויה נשמרה",
    "failed": "לא הצלחנו להכין את הגלויה כרגע",
    "fileName": "space-radar-postcard-{id}-{date}.{ext}",
    "when": "{date}, {time} UTC",
    "mark": "spaceradar.ai",
    "credit": "מפות ונתונים: NASA,‏ ESA,‏ Solar System Scope,‏ HYG ואחרים (CC BY,‏ CC BY-SA). קרדיטים: spaceradar.ai/creators",
    "exposure": {
      "eye": "כפי שהעין רואה",
      "deep": "מתיחה עמוקה: אור קלוש מוגבר"
    },
    "look": {
      "measured": "מראה נמדד"
    }
  },
  "hud": {
    "fromYou": "מכם",
    "fromPlace": "מ{place}",
    "behind": "מאחורי {world}",
    "offScreen": "{name}, במרחק {distance}, מחוץ למסך: אפשר לעוף אליו",
    "live": "{name}: {readouts}"
  },
  "clean": {
    "hide": "הסתרת כל הלוחות (H)",
    "show": "הצגת הלוחות שוב (H או Escape)",
    "hint": "H או Escape ללוחות. Shift+H משאיר תוויות וזמן"
  },
  "mark": {
    "label": "קוד המקור ב-GitHub",
    "title": "קוד המקור של Space Radar ב-GitHub",
    "href": "https://github.com/Sara-Managed-Projects/space-radar",
    "press": "ערכת עיתונות",
    "pressTitle": "מה זה, תמונות והסימן לשימוש",
    "pressHref": "press/index.html"
  },
  "klass": {
    "station": "תחנה",
    "satellite": "לוויין",
    "debris": "פסולת",
    "rocket": "טיל",
    "probe": "גשושית",
    "telescope": "טלסקופ",
    "asteroid": "אסטרואיד",
    "comet": "שביט",
    "site": "אתר קרקע",
    "world": "עולם",
    "star": "כוכב",
    "exoplanet": "כוכב לכת של כוכב אחר",
    "dso": "אובייקט בחלל העמוק",
    "exotic": "אובייקט קיצוני",
    "storm": "ציקלון טרופי",
    "earthevent": "אירוע בכדור הארץ",
    "oddity": "תופעה מוזרה",
    "shower": "ממטר מטאורים",
    "unknown": "אובייקט"
  },
  "cls": {
    "nearEarthApprox": "כל כך קרוב לכדור הארץ המקום שלו משוער: המסלול המצויר הוא סביב השמש בלבד ומשמיט את המשיכה של כדור הארץ.",
    "label": "איך אנחנו יודעים איפה הוא",
    "measured": "מיקום נמדד",
    "companionOrbit": "מיקום לפי מסלולו סביב A",
    "inferred": "מיקום שחושב ממרכיבי מסלול בני {n} {unit}",
    "inferredBefore": "מיקום שחושב לאחור, {n} {unit} לפני תאריך מרכיבי המסלול",
    "noPositionForDate": "לא מוצג מיקום לתאריך הזה",
    "inferredUnknownAge": "מיקום שחושב ממרכיבי מסלול בגיל לא ידוע",
    "inferredNoElements": "מיקום שחושב ולא נמדד",
    "basisTheory": "מיקום שחושב ממסלולו",
    "basisComputed": "מיקום מחושב",
    "basisFitted": "מיקום שחושב ממסלולו המותאם",
    "basisHorizons": "מיקום מ-NASA JPL Horizons",
    "basisLanding": "באתר הנחיתה שפורסם",
    "basisCoordinates": "בקואורדינטות שפורסמו",
    "basisCatalogue": "מיקום מקטלוג",
    "stormAdvisory": "המרכז שלה בעדכון של {time} UTC, {ago}; סופה נעה, ולכן היא זזה מאז",
    "stormAdvisoryDated": "המרכז שלה בעדכון של {time} UTC מ-{date}, {ago}; סופה נעה, ולכן היא זזה מאז",
    "illustrative": "מצויר כדי להראות לאן הוא הולך; המסלול האמיתי אינו פומבי",
    "placeIllustrative": "המסלול האמיתי שלו, מהקטלוג של CelesTrak, במקום מומצא לאורכו; אין בידינו מרכיבי מסלול עדכניים שלו",
    "sample": "נתוני דגימה מובנים, לא מיקום חי",
    "provisional": "עדיין לא בקטלוג הציבורי — אלה מרכיבי המסלול של המפעיל עצמו, שפורסמו דרך CelesTrak; מספר קבוע יגיע כש-Space-Track יפרסם אותו",
    "unknown": "אנחנו לא יכולים לומר איך חושב המיקום הזה",
    "unplaced": "אף אחד לא יודע איפה זה נמצא, ולכן שום דבר לא מצויר עבורו",
    "shower": "כיוון בשמיים: החציון של הפתרונות שפרסם IAU עבור הממטר הזה",
    "noPlace": "לא מצויר עבורו מקום: הגוף שהוא נמצא עליו אינו עולם באפליקציה הזאת",
    "approxPlace": "ממוקם לפי קואורדינטות שפורסמו, בדיוק של כ-{n} מעלות",
    "inferredArc": "הפעם האחרונה שמישהו ראה אותו הייתה {date}, ו{caveat}",
    "precisionSplit": "{anchorName} נמדד בדיוק של {anchorM} מ׳; זה {how} וממוקם בדיוק של {objectM} מ׳",
    "precisionSplitUnknown": "{anchorName} נמדד בדיוק של {anchorM} מ׳; האובייקט הזה עצמו מעולם לא נסקר",
    "precisionSplitHowOnly": "{anchorName} נמדד בדיוק של {anchorM} מ׳; האובייקט הזה {how}, ואיש לא פרסם באיזה דיוק",
    "precisionOwn": "ממוקם בדיוק של {objectM} מ׳, {how}",
    "aboard": "זה המיקום של {carrier} עצמו, כי האובייקט מוברג אל החלק החיצוני שלו ונע איתו",
    "how": {
      "surveyed": "נסקר ממסלול",
      "photogrammetric": "נמצא בצילומים",
      "orbital_imaging": "נמצא בתמונות ממסלול",
      "unsurveyed": "מעולם לא נסקר",
      "map_reference": "נלקח ממפה"
    },
    "hourWord": "שעה",
    "hoursWord": "שעתיים|שעות",
    "dayWord": "יום",
    "daysWord": "יומיים|ימים",
    "minuteWord": "דקה",
    "minutesWord": "דקותיים|דקות",
    "yearWord": "שנה",
    "yearsWord": "שנתיים|שנים"
  },
  "unplaced": {
    "why": "{whyUnknown}",
    "noDistanceRow": "לא נמדד: לקטלוג אין פרלקסה עבורו",
    "iauApproved": "{name}, אושר ב-{date}"
  },
  "earthEvent": {
    "kinds": {
      "wildfire": "שריפה",
      "volcano": "הר געש מתפרץ",
      "iceberg": "קרחון צף"
    },
    "rows": {
      "kind": "מה זה",
      "reported": "הדיווח האחרון",
      "since": "מתפרץ מאז",
      "first": "דווח לראשונה",
      "size": "גודל",
      "where": "איפה",
      "by": "דווח על ידי"
    },
    "sizeValue": "{n} קמ״ר",
    "sizeSmall": "פחות מקמ״ר אחד",
    "by": "{agencies}, דרך NASA EONET",
    "sky": "זה על הקרקע. ממסלול שריפה היא עמוד עשן, הר געש הוא עמוד אפר, וקרחון צף הוא לוח לבן על מים כהים.",
    "drawn": "מצויר כסימן במקום שדווח לאחרונה; היקפו על הקרקע לא מצויר",
    "honesty": "נקודה אחת מ-EONET של NASA, דווחה לאחרונה ב-{date} ונקראה {read}. לצפייה, לא רשומה רשמית של איפה או מתי."
  },
  "deepFacts": {
    "methodRow": "המרחק נמצא באמצעות",
    "billionLightYears": "{n} מיליארד שנות אור",
    "lessThan": "פחות מ־{v}",
    "moreThan": "יותר מ־{v}",
    "methods": {
      "parallax": "פרלקסה: ההיסט של הכוכב שלו ביחס לשמיים הרחוקים",
      "eclipsing-binary": "כוכבים כפולים מסתירים שבתוכו",
      "cepheid": "כוכבים משתנים מסוג צפאיד שבתוכו",
      "TRGB": "הענקים האדומים הבהירים ביותר שבתוכו",
      "standard-candle": "כוכבים או פיצוצים בבהירות ידועה",
      "redshift": "ההסחה לאדום שלו, דרך קוסמולוגיה",
      "kinematic": "באיזו מהירות הוא נע עם סיבוב הגלקסיה",
      "assumed-member-of-parent": "אין לו משלו: הוא ממוקם במרחק של הגלקסיה שלו"
    },
    "drawnTag": {
      "reconstruction": "· משוחזר",
      "model": "· מודל",
      "photograph": "· תצלום",
      "catalogue": "· קטלוג",
      "illustration": "· איור"
    },
    "drawnWords": {
      "reconstruction": "שחזור תלת-ממדי ממחקר שפורסם",
      "model": "מודל של הסוג שלו, לא הכוכבים שלו עצמו",
      "photograph": "תצלום אמיתי, מהצד שלנו",
      "catalogue": "מיקומים מהקטלוג",
      "illustration": "זוהר וסימן להמחשה מהסוג שלו"
    },
    "drawnLine": "מה שמצויר: {drawn}.",
    "drawnJoin": "; במקומות אחרים, ",
    "records": {
      "dso-milky-way": {
        "drawn": "איור שנבנה על מדידות",
        "split": "נמדד: הכוכבים בטווח של כמה אלפי שנות אור (Gaia), הזווית של הפס, הכיוונים לאורך הזרועות והזרועות הקרובות (Reid et al. 2019). מוסק: הצד הרחוק מעבר למרכז, שמוסתר על ידי אבק; הזרועות שלו הן הקרובות שהועברו סביב. ארבעה זרמי כוכבים (קשת, אורפן-צ׳נאב, GD-1, פלומר 5) מצוירים לפי הספרייה galstreams‏ (Mateu 2023): מקומו של כל אחד בשמיים נמדד, וכך גם מרחקו, פרט ל-GD-1 שמרחקו מוּשׁעָר; סרט הכוכבים סביב כל קו הוא להמחשה בלבד."
      },
      "dso-local-bubble": {
        "drawn": "נקודות אבק שנדגמו ממפה שנמדדה",
        "split": "נמדד: איפה האבק וכמה הוא צפוף, בתאים של 8 פרסק, מאור הכוכבים של Gaia (אדנהופר ואחרים, 2024), ואיתו החלל החלול סביב השמש: אין אבק בתוך 40 פרסק, וקיר בממוצע ב-170 פרסק, בעובי של כ-35 (אוניל ואחרים, 2024). ממודל: כל נקודה היא דגימה אקראית מהצפיפות הזו, לא גרגר ולא ענן, והאבק עדיין לא מעמעם את הכוכבים שמאחוריו. להמחשה: הצבע החם, כי אבק כהה על רקע הכוכבים. לא נמדד כאן: הגז בתוך החלל, גילו ואיך נוצר. המאמר אינו נותן מרכז; הרשומה הזו עומדת באמצע שהנקודות מראות, בדיוק של כ-10 פרסק. עדיין לא נבדק על ידי אסטרונום."
      }
    }
  },
  "truth": {
    "label": "איך אנחנו יודעים",
    "hints": {
      "measured": "נמדד",
      "inferred": "ממודל",
      "illustrative": "להמחשה",
      "sample": "דגימה",
      "unknown": "לא ידוע",
      "unplaced": "ללא מקום",
      "reconstruction": "משוחזר",
      "model": "אופייני לסוגו",
      "photograph": "תצלום",
      "catalogue": "קטלוג",
      "illustration": "להמחשה",
      "placeElements": "מחושב מאלמנטי מסלול",
      "placeTheory": "מחושב ממסלולו",
      "placeComputed": "מחושב",
      "placeFitted": "מחושב ממסלולו המותאם",
      "placeHorizons": "NASA JPL Horizons",
      "placeLanding": "אתר נחיתה שפורסם",
      "placeCoordinates": "קואורדינטות שפורסמו",
      "placeCatalogue": "מקטלוג",
      "placeDirection": "כיוון בשמיים"
    },
    "placeWord": "מיקום: {word}",
    "pictureWord": "תמונה: {word}",
    "loading": "פתיחת המקרא.",
    "failed": "המקרא לא נטען. השורה למטה אומרת אותו בקצרה."
  },
  "weatherStorms": {
    "turning": {
      "jupiter": "מקרוב, מערבולות קטנות מתגלגלות במקום שבו יש גזירה בין הרוחות שנמדדו ובעקבות הכתם האדום הגדול, והסגלגל BA ושלושה סגלגלים לבנים מסתובבים. מקום הגזירה נמדד; כל מערבולת נוצרת, עדינה יותר מהמפה: להמחשה."
    },
    "poles": {
      "jupiter": "הציקלונים סביב כל קוטב ממודלים מהתצפיות של Juno מ-2017, שמונה סביב אחד בצפון וחמישה בדרום: שחזור, לא תצלום. שכבת העננים הכהה יותר ברווחים היא להמחשה."
    }
  },
  "weatherDetail": "מקרוב יותר ממה שהמפה חדה, נוצר מרקם עננים עדין ומפוספס שנושא את התמונה: הוא נע עם הרוחות שנמדדו ושומר על הצבעים של המפה, ואף פס בו אינו ענן אמיתי. להמחשה.",
  "weatherVortex": {
    "turning": {
      "saturn": "מקרוב, ציקלון קטן מסתובב בתוך המשושה: העין שלו ברוחב 2 000 ק״מ והדופן שלו מקיפה במהירות של 150 מטר בשנייה, כפי ש-Cassini מדדה ב-2012. הספירלה המצוירת סביבו להמחשה, ואיש לא צופה בו עכשיו."
    },
    "still": {
      "saturn": "מקרוב, ציקלון קטן נמצא בתוך המשושה: העין שלו ברוחב 2 000 ק״מ, כפי ש-Cassini מדדה ב-2012, כשהדופן שלו הקיפה במהירות של 150 מטר בשנייה. הספירלה המצוירת סביבו להמחשה, ואיש לא צופה בו עכשיו."
    }
  },
  "sunAlive": {
    "prominences": "{n} בליטות עומדות על שפת השמש, באזורים הפעילים ש-NOAA מונה בטווח של חמש עשרה מעלות מהקצה. המקומות נמדדו; הצורות, הגבהים והתנועה להמחשה.",
    "prominencesOne": "בליטה אחת עומדת על שפת השמש, באזור פעיל ש-NOAA מונה בטווח של חמש עשרה מעלות מהקצה. המקום נמדד; הצורה, הגובה והתנועה להמחשה.",
    "flare": "התפרצות ממחלקה {cls} נראית באזור {region}: היא הגיעה לשיאה ב-{time} UTC ב-{date}, לפי רשימת האירועים של NOAA. הזמן, המחלקה, האזור והדעיכה שלה נמדדו; בהירותה בציור היא להמחשה.",
    "cme": "פליטת מסה מהכתר שיצאה ב-{time} UTC ב-{date} במהירות {speed} ק״מ בשנייה מצוירת כפי שקורונוגרף מראה אותה: לולאה בהירה שנעה החוצה, חלל כהה יותר מאחוריה וליבה בהירה. ההתחלה, הכיוון, הרוחב והמהירות שלה מהקטלוג DONKI של NASA; הענן שומר על המהירות הזאת, מה שאמיתיים לא עושים, והמראה שלו להמחשה."
  },
  "starSystem": {
    "zoneLabel": "אזור המגורים, חושב",
    "orbitOf": {
      "mercury": "המסלול של כוכב חמה, לקנה מידה",
      "earth": "המסלול של כדור הארץ, לקנה מידה",
      "jupiter": "המסלול של צדק, לקנה מידה",
      "neptune": "המסלול של נפטון, לקנה מידה"
    },
    "rows": {
      "known": "מה ידוע",
      "orbit": "מרחק מהכוכב שלו",
      "temperature": "טמפרטורה, חושבה",
      "zone": "אזור המגורים, חושב",
      "starTemperature": "טמפרטורת פני השטח",
      "starWidth": "רוחב",
      "starGlow": "זוהר",
      "planetMark": "ציור",
      "orbitAroundA": "מסלול סביב A",
      "starMass": "מסה",
      "planets": "כוכבי לכת מצוירים",
      "stars": "כוכבים במערכת",
      "companion": "שמש שנייה"
    },
    "unseen": "איש לא ראה את פני השטח שלו.",
    "measuredOne": "נמדד: {what}.",
    "measuredMany": "נמדדו: {what}.",
    "estimatedOne": "הערכה: {what}.",
    "estimatedMany": "הערכות: {what}.",
    "unmeasuredOne": "לא נמדד: {what}.",
    "and": " ו",
    "what": {
      "size": "הגודל",
      "year": "השנה",
      "mass": "המסה",
      "least": "המסה המזערית האפשרית"
    },
    "au": "{n} י״א",
    "auComputed": "{n} י״א, חושב מהשנה שלו ומהמסה של הכוכב שלו",
    "auYearComputed": "{n} י״א; השנה שלו, בערך {y} שנים, חושבה מזה ומהמסה של הכוכב שלו",
    "earthsEstimated": "{n}× רוחב כדור הארץ, הערכת הארכיון לפי המסה שלו",
    "massEstimated": "{n}× כדור הארץ, הערכת הארכיון לפי הגודל שלו",
    "massLeast": "לפחות {n}× כדור הארץ",
    "massLimit": "פחות מ־{n}× כדור הארץ: גבול עליון, לא מדידה",
    "massLimitKnown": "המסה שלו ידועה רק כגבול עליון.",
    "sizeDefault": "לא נמדד: מצויר בגודל של כדור הארץ",
    "temperature": "{k} K ({c} °C), אם הוא מחזיר {pct} % מהאור שלו כמו כדור הארץ",
    "zone": {
      "inside": "בתוכו",
      "edge": "בקצה שלו: רק בתוך הגבולות הרחבים יותר",
      "hotter": "קרוב לכוכב יותר ממנו",
      "colder": "רחוק מהכוכב יותר ממנו"
    },
    "zoneNone": {
      "too-hot": "לא חושב: הנוסחה לא מכסה כוכב חם כל כך",
      "too-cool": "לא חושב: הנוסחה לא מכסה כוכב קריר כל כך",
      "no-temperature": "לא חושב: הטמפרטורה של הכוכב לא נמדדה",
      "no-luminosity": "לא חושב: הבהירות של הכוכב לא נמדדה",
      "twoStars": "לא חושב: הוא מקיף שני כוכבים והקטלוג מתאר אחד"
    },
    "zoneRange": "{a} עד {b} י״א מהכוכב (Kopparapu et al. 2014)",
    "overlay": {
      "title": "להניח על המפה",
      "zone": "אזור המגורים",
      "orbits": "המסלולים של כוכבי הלכת שלנו",
      "zoneTitle": "איפה מים נוזליים יכולים להישאר על פני כוכב לכת, מחושב מהטמפרטורה והבהירות של הכוכב",
      "orbitsTitle": "המסלולים של כוכבי הלכת של מערכת השמש שלנו, מצוירים סביב הכוכב הזה לקנה מידה",
      "note": {
        "none": "שום דבר לא מונח על המערכת.",
        "zone": "הרצועה הירוקה היא אזור המגורים, מחושב (Kopparapu et al. 2014), לא נצפה.",
        "orbits": "הטבעות המקווקוות הן מסלולים ממערכת השמש שלנו, לקנה מידה. שום דבר כאן לא עוקב אחריהן.",
        "both": "הרצועה הירוקה היא אזור המגורים, מחושב; הטבעות המקווקוות הן המסלולים של כוכבי הלכת שלנו, לקנה מידה."
      }
    },
    "kelvin": "{n} K",
    "notMeasured": "לא נמדד",
    "starPoint": "לא נמדד: מצויר כנקודת אור",
    "starWhite": "לא נמדד: מצויר לבן",
    "starGlowValue": "מצויר רחב מהכוכב, בצבע שלו, כדי שאפשר יהיה לראות אותו מרחוק",
    "planetMarkValue": "הדיסקה בגודלה האמיתי; מרחוק, נקודה מסמנת היכן היא",
    "orbitAroundAValue": "כל {days} ימים, במרחק ממוצע של {a} יח״א, אקסצנטריות {e}",
    "companionSee": "חלש מדי לעין, וקרוב מדי לכוכב השני שלו כדי שטלסקופ יחיד יפריד ביניהם; הזוג ידוע מהליקויים שלו.",
    "starsOne": "{n} בקטלוג; אחד מצויר",
    "starsBoth": "שניים, שניהם מצוירים",
    "companionValue": "רוחב {width}, מסה {mass}, {k} K{derived}",
    "companionDerived": " (ערך ממודל; הצבע שלו להמחשה)",
    "zoneBoth": "{a} עד {b} י״א, האור של שתי השמשות מסוכם",
    "pairLine": "שתי השמשות מקיפות זו את זו כל {days} ימים, במרחק ממוצע של {a} י״א, על המסלול שהמאמרים מדדו; כוכב הלכת מקיף את שתיהן. המיקומים שלהן חושבו מהמסלול הזה; המישור שבו הן מצוירות, מישור כוכבי הלכת, הוא זה שתצוגת השמיים משתמשת בו.",
    "line": "גדלים ושנים מ-NASA Exoplanet Archive, נקרא ב-{date}. המסלולים מצוירים כעיגולים{computed}; הצבעים{phase} והשיפוע של המסלולים להמחשה{defaults}.",
    "lineComputed": ", {n} מהם בגודל שחושב מהשנה ומהמסה של הכוכב",
    "lineDefaults": "; כוכב לכת שגודלו לא נמדד מצויר בגודל של כדור הארץ"
  },
  "shells": {
    "radio": "גלי הרדיו מכדור הארץ הגיעו למרחק של {n} שנות אור"
  },
  "groundDoor": {
    "stand": "לעמוד כאן",
    "drive": "לעמוד כאן ולנהוג",
    "standTitle": "לעמוד על הקרקע המדודה ב{name}",
    "driveTitle": "לעמוד על הקרקע המדודה ב{name} ולנהוג ברובר",
    "noDrive": "אי אפשר לנהוג ברובר הזה כאן: הקרקע שלו עוד לא נמדדה באפליקציה. אפשר לנהוג ב-Curiosity, ב-Perseverance, ב-Zhurong וב-Opportunity, מהכרטיסים שלהם."
  },
  "flood": {
    "on": "להאיר",
    "off": "אור אמיתי",
    "title": "להאיר את המודל באופן אחיד, כדי שאפשר יהיה לראות אותו בצל. לא האור האמיתי.",
    "note": "המנורה שלנו, לא האור האמיתי."
  },
  "night": {
    "line": "באתר הזה לילה: השמש {deg}° מתחת לאופק ותזרח {when}.",
    "unknown": "מאוחר יותר",
    "earthshine": "עד אז הקרקע מוארת באור הארץ, האור של כדור הארץ עצמו, המצויר בהיר פי {n} ממה שמצלמה הייתה קולטת, בערך כפי שעין שהתרגלה לחושך רואה אותו.",
    "earthshinePlain": "עד אז הקרקע מוארת באור הארץ, האור של כדור הארץ עצמו.",
    "farSide": "כדור הארץ מתחת לאופק של האתר הזה, ואור הארץ אינו מגיע אליו: הלילה חשוך.",
    "go": "לזריחה",
    "goTitle": "להעביר את השעון לזריחה הבאה באתר הזה",
    "short": "באתר הזה לילה: השמש תזרח {when}.",
    "shortUnknown": "באתר הזה לילה: השמש מתחת לאופק."
  },
  "inShadow": {
    "line": "בצל של {planet} עד {time} לפי השעון שלך ({when}): {planet} מסתיר את השמש, ולכן {name} חשוך.",
    "lineLong": "בצל של {planet}: {planet} מסתיר את השמש, ולכן {name} חשוך.",
    "short": "חשוך: בצל של {planet} עד {time} לפי השעון שלך.",
    "shortLong": "חשוך: בצל של {planet}."
  },
  "modelCredits": {
    "line": "מודל: {credit} · {licence}",
    "sources": "תמונות ודפים פתוחים שלפיהם צויר או שאליהם הושווה:",
  },
  "frame": {
    "label": "להסתובב איתו",
    "title": "כשהמתג לחוץ, המצלמה מסתובבת עם העולם הזה, כך שאותה קרקע נשארת בתמונה. כשאינו לחוץ, המצלמה נשארת במקומה ביחס לכוכבים."
  },
  "ephemeris": {
    "drawn": "מצויר מ-JPL Horizons, באינטרפולציה: בטווח של כ-{km} ק״מ מהמסלול של JPL עצמו.",
    "note": "במפה יש את המסלול שלו לאותו יום, מ-JPL Horizons, בדיוק של כ-{km} ק״מ.",
    "noteLate": "המסלול של JPL שלו מתחיל {n} דקות אחרי הרגע הזה, והשעון עובר לשם. בדיוק של כ-{km} ק״מ.",
    "noteDay": "הדף של NASA נותן את היום. השעון עובר ל-{time} UTC, המעבר הקרוב ביותר במסלול של JPL באותו יום, בדיוק של כ-{km} ק״מ.",
    "failed": "המסלול שלו לאותו יום לא נטען, ולכן השעון נשאר במקומו. בחרו בו שוב כדי לנסות מחדש.",
    "span": "המסלול של JPL שלו נמשך מ-{from} עד {to}.",
    "before": "השעון לפני זה, ולכן אין במפה מיקום שלו.",
    "after": "השעון אחרי זה, ולכן אין במפה מיקום שלו.",
    "go": "מעבר לתאריך הקרוב ביותר שזמין",
    "goBefore": "להזיז את השעון ל-{date}, שבו המסלול של JPL שלו מתחיל",
    "goAfter": "להזיז את השעון ל-{date}, שבו המסלול של JPL שלו נגמר"
  },
  "offline": {
    "updateReady": "גרסה חדשה יותר מוכנה",
    "reload": "טעינה מחדש"
  },
  "keepTrip": {
    "keep": "שמירה לשימוש ללא חיבור",
    "keepTitle": "לשמור את הקול, המודלים והמפות של המסע הזה במכשיר הזה כדי שיתנגן בלי חיבור",
    "keeping": "שומר {done} מתוך {total}",
    "kept": "נשמר ללא חיבור",
    "keptTitle": "נשמר במכשיר הזה. לחצו כדי להוריד אותו שוב.",
    "keptNote": "{n} קבצים, {size}, נשמרו במכשיר הזה. נתונים חיים (מזג אוויר, סופות, לוויינים) לא נשמרים.",
    "again": "לנסות שוב",
    "failedNote": "נשמרו {done} מתוך {total} קבצים. כדאי לבדוק את החיבור ולנסות שוב."
  },
  "autopilot": {
    "mark": "spaceradar.ai",
    "gateTitle": "לחצו על מקש כלשהו כדי להתחיל עם צליל",
    "gateTitleTouch": "געו במסך כדי להתחיל עם צליל",
    "gateNote": "כשאין כאן אף אחד, זה מתחיל בשקט, עם כתוביות, בעוד {n} שניות.",
    "upNext": "המסע הבא",
    "shape": "{n} תחנות · {m} דק׳",
    "take": "לקחת את השליטה",
    "takeTitle": "לעצור את המסעות ולהזיז את המפה בעצמכם"
  },
  "drift": {
    "name": "שיטוט",
    "pause": "השהיה (רווח)",
    "resume": "המשך (רווח)",
    "next": "המקום הבא (N)",
    "options": "אפשרויות",
    "optionsTitle": "דרך מה לנסוע, מה להציג והקצב",
    "leave": "להפסיק לשוטט (Escape)",
    "through": "לנסוע דרך",
    "cats": {
      "craft": "חלליות",
      "worlds": "עולמות",
      "small": "גופים קטנים",
      "stars": "כוכבים",
      "deep": "החלל העמוק"
    },
    "show": "הצגה",
    "real": "מודלים אמיתיים",
    "realTitle": "רק דברים שיש להם מודל, מפה או תצלום אמיתיים",
    "names": "שמות",
    "namesTitle": "השם והמספרים ליד כל מקום",
    "bare": "רק חלל",
    "bareTitle": "רק השמיים והדברים שבהם: בלי שמות, סימנים, קווים או לוחות",
    "pace": "קצב",
    "paces": {
      "calm": "רגוע",
      "steady": "יציב",
      "brisk": "ממהר"
    },
    "hint": "שיטוט פעיל. גררו את המפה כדי לקחת את השליטה",
    "nothing": "אין דרך לשוטט עם הבחירות האלה",
    "notFromGround": "השיטוט מתחיל מהחלל, לא מהקרקע"
  },
  "tour": {
    "label": "הסיור",
    "micro": "סיור",
    "count": "{n} / {of}",
    "next": "הבא",
    "nextTitle": "הצעד הבא (N)",
    "done": "סיום",
    "doneTitle": "סיום הסיור",
    "skip": "דילוג",
    "skipTitle": "יציאה מהסיור (Escape)",
    "voice": "קול",
    "voiceTitle": "להקריא כל צעד בקול סינתטי",
    "waited": "אפשר להסתכל סביב, ואז להמשיך.",
    "invite": "פעם ראשונה כאן: לצאת לסיור",
    "inviteTitle": "שמונה צעדים סביב המפה"
  },
  "undo": {
    "moved": "עברנו אל {name}",
    "movedNowhere": "התצוגה זזה",
    "night": "לילה ב{name}: התצוגה הרחבה",
    "back": "חזרה למקום הקודם",
    "done": "חזרנו למקום הקודם"
  },
  "searchRows": {
    "kinds": {
      "sun": "כוכב",
      "planet": "כוכב לכת",
      "moon": "ירח",
      "station": "תחנת חלל",
      "satellite": "לוויין",
      "telescope": "טלסקופ חלל",
      "probe": "חללית",
      "rocket": "טיל",
      "launch": "שיגור",
      "debris": "פסולת",
      "asteroid": "אסטרואיד",
      "comet": "שביט",
      "site": "מקום",
      "landing": "אתר נחיתה",
      "star": "כוכב",
      "exoplanet": "כוכב לכת של כוכב אחר",
      "dso": "אובייקט בחלל העמוק",
      "storm": "ציקלון טרופי",
      "oddity": "תופעה מוזרה",
      "earthevent": "אירוע בכדור הארץ",
      "blackhole": "חור שחור",
      "pulsar": "פולסר",
      "magnetar": "מגנטר",
      "quasar": "קוואזר",
      "galaxy": "גלקסיה",
      "cluster": "צביר גלקסיות",
      "browndwarf": "ננס חום",
      "whitedwarf": "ננס לבן"
    },
    "upNow": "מעל האופק עכשיו, {compass}",
    "lowNow": "נמוך בכיוון {compass} עכשיו",
    "downNow": "מתחת לאופק שלכם עכשיו",
    "trip": "מסע",
    "starPattern": "קבוצת כוכבים",
    "asterism": "צורת כוכבים ב-{name}",
    "fleet": "קונסטלציית לוויינים · לחצו כדי להאיר אותה על הגלובוס",
    "mission": "משימה",
    "eventName": "{mission}: {title}",
    "event": "אירוע במשימה · {date}",
    "eventNoDate": "אירוע במשימה",
    "group": "קבוצה · {n} לוויינים על המפה · לחצו כדי להציג אותם ברשימה",
    "nearMe": "לידי הלילה",
    "nearMeSub": "מה מעל האופק בשמיים שלכם"
  },
  "countdown": {
    "go": "אור ירוק לשיגור",
    "tbc": "הזמן ממתין לאישור",
    "tbd": "הזמן לא נקבע",
    "hold": "בהמתנה: הספירה מושהית",
    "inFlight": "בטיסה",
    "success": "שוגר",
    "deployed": "המטען שוחרר",
    "failure": "השיגור נכשל",
    "partial": "כישלון חלקי",
    "byPlan": "לפי התוכנית. אין עדכון חדש יותר",
    "byPlanClimbing": "לפי התוכנית, בעלייה. אין עדכון חדש יותר",
    "age": "נקרא {age}"
  },
  "today": {
    "title": "היום",
    "moonTitle": "ירח {phase}",
    "moonLine": "{pct} % מואר · {next} ב-{date}",
    "moonNext": [
      "ירח חדש",
      "רבע ראשון",
      "ירח מלא",
      "רבע אחרון"
    ],
    "approachLine": "{value} · {detail}",
    "launchedKicker": "30 הימים האחרונים",
    "launched": "{n} אובייקטים חדשים במסלול",
    "launchedLine": "החדש ביותר: {name}",
    "debris": "פסולת במספרים",
    "debrisClose": "סגירת תצוגת הפסולת",
    "debrisTitle": "סופר כל מה שנעקב במסלול. קורא את כל הקטלוג, כ-1.5 MB"
  },
  "sentence": {
    "one": "{a}.",
    "two": "{a}, ו{b}.",
    "title": "מ-{sources}. לחצו כדי להגיע לשם",
    "names": {
      "sat-25544": "ה-ISS",
      "sat-48274": "Tiangong"
    },
    "pass": "{name} עובר מעליכם {when}",
    "launch": "{name} אמור להמריא {when}",
    "showerToday": "שיא ממטר {name} היום",
    "showerTomorrow": "שיא ממטר {name} מחר",
    "moonName": "הירח",
    "moonPhases": [
      "חדש",
      "",
      "מלא",
      ""
    ],
    "moonToday": "היום הירח {phase}",
    "moonOne": "הירח נמצא יום אחד מהירח ה{phase}",
    "moonDays": "הירח נמצא {n} ימים מהירח ה{phase}",
    "moonLit": "הירח מואר ב-{pct} %",
    "crew": "{n} אנשים נמצאים במסלול ממש עכשיו",
    "crewOne": "אדם אחד נמצא במסלול ממש עכשיו",
    "storms": "{n} סופות מסתובבות",
    "stormOne": "סופה אחת מסתובבת",
    "approach": "{name} חולף ליד כדור הארץ {when}",
    "launched": "{n} אובייקטים חדשים הגיעו למסלול ב-30 ימים",
    "dateToday": "היום הוא {date}",
    "dateClock": "השעון מכוון ל-{date}",
    "sources": {
      "pass": "מרכיבי המסלול של CelesTrak",
      "launch": "Launch Library 2",
      "shower": "לוח ממטרי המטאורים של IMO",
      "moon": "Astronomy Engine",
      "crew": "Launch Library 2",
      "storms": "GDACS",
      "approach": "NASA JPL",
      "launched": "CelesTrak",
      "clock": "השעון של המכשיר שלכם"
    }
  },
  "wonder": {
    "kicker": "פלא היום",
    "label": "פלא היום: {title}"
  },
  "story": {
    "kicker": "הסיפור של השבוע · שבוע {week}",
    "label": "הסיפור של השבוע: {title}",
    "ruleTitle": "איך זה חושב: {rule}",
    "lowest": {
      "title": "הנמוך ביותר בקטלוג שלנו: {name}",
      "line": "לא עולה מעל {apogee} ק״מ, ויורד עד {perigee} ק״מ, הקפה ב-{min} דק׳.",
      "rule": "הנקודה הגבוהה הנמוכה ביותר מבין {n} קבוצות מרכיבי מסלול בנות פחות מ-7 ימים"
    },
    "farthest": {
      "title": "הרחוק ביותר בקטלוג שלנו: {name}",
      "line": "עד {apogee} ק״מ, וחזרה עד {perigee} ק״מ, הקפה אחת ב-{lap}.",
      "hours": "{n} שעות",
      "days": "{n} ימים",
      "rule": "הנקודה הגבוהה ביותר מבין {n} קבוצות מרכיבי מסלול בנות פחות מ-7 ימים"
    },
    "busiest": {
      "title": "הגובה הצפוף ביותר שאנחנו מכירים: {lo} עד {hi} ק״מ",
      "line": "{n} מתוך {total} האובייקטים שבידינו טסים שם: {pct} מתוך 100.",
      "rule": "פס הגבהים הממוצעים המלא ביותר ברוחב {band} ק״מ מתוך {n} קבוצות בנות פחות מ-7 ימים"
    },
    "oldest": {
      "title": "השיגור הוותיק ביותר בקטלוג שלנו: {name}",
      "line": "שוגר ב-{year}, {years} שנים למעלה, הקפה ב-{min} דק׳.",
      "rule": "שנת השיגור המוקדמת ביותר מבין {n} קבוצות מרכיבי מסלול בנות פחות מ-7 ימים"
    }
  },
  "happened": {
    "flown": "המריא {age}",
    "lost": "השיגור נכשל {age}"
  },
  "passport": {
    "title": "דרכון",
    "openTitle": "איפה הייתם, נשמר בדפדפן הזה בלבד",
    "summary": "{places} · {n} מתוך {total} מסעות",
    "places": "{n} מקומות",
    "placeOne": "{n} מקום",
    "kept": "נשמר בדפדפן הזה בלבד, אף פעם לא נשלח.",
    "notKept": "הדפדפן הזה לא שומר כלום, ולכן אין כאן כלום.",
    "placesTitle": "מקומות שנפתחו",
    "tripsTitle": "מסעות שהושלמו",
    "outOf": "{n} מתוך {total}",
    "barLabel": "{n} מתוך {total} מסעות הסתיימו",
    "placeTitle": "מעבר אל {name}",
    "noPlaces": "עדיין אין מקומות. אפשר לפתוח אחד במפה.",
    "noTrips": "עדיין לא הושלמו מסעות.",
    "seenTitle": "ראיתם בעיניים שלכם",
    "noSeen": "עדיין לא סומן כלום. בכרטיס יש כפתור ״ראיתי״.",
    "seenIt": "ראיתי",
    "toolsLabel": "עוד לאובייקט הזה",
    "seenOn": "נראה ב-{date}",
    "seenTitleOff": "אפשר לסמן כשראיתם אותו בעיניים שלכם",
    "seenTitleOn": "מסומן כנראה. לחצו כדי לבטל את הסימון",
    "seenNotKept": "הדפדפן הזה לא שומר כלום, ולכן הסימון לא יישאר",
    "remind": "להזכיר לי",
    "remindTitle": "מוריד קובץ יומן עם תזכורת: {title}",
    "forget": "לשכוח אותי",
    "forgetConfirm": "כן, לשכוח",
    "forgetTitle": "מוחק מכאן את הדרכון, הלבבות, הציונים, מסלולי הלמידה ובחירת הצליל",
    "forgotten": "נשכח. הדפדפן הזה לא מחזיק כלום עכשיו.",
    "stamp": "מסע {n} מתוך {total} · {date}",
    "stampPlaces": "{places} נפתחו עד עכשיו",
    "resume": "להמשיך מתחנה {n}"
  },
  "kept": {
    "title": "מה האתר הזה שומר במכשיר שלכם",
    "lines": [
      "הדרכון שלכם: מקומות שנפתחו, מסעות שהסתיימו, דברים שסומנו כנראו.",
      "הלבבות שלכם: הדברים ששמרתם כמועדפים.",
      "הציון שלכם בשלוש השאלות של כל מסע, והשלבים במסלולי הלמידה שסימנתם שבוצעו.",
      "בחירת הצליל והקול שלכם, והאופן שבו השארת את הלוחות.",
      "עותק של הנתונים האחרונים שנקראו, כדי שהמפה תיפתח בלי חיבור.",
      "כשמסך מנגן בעצמו, יומן קצר של המסעות שלו, ללשונית הזאת בלבד."
    ],
    "place": "המקום שלכם מעוגל לעשירית מעלה ונשמר רק כל עוד הדף הזה פתוח.",
    "none": "שום דבר מזה לא נשלח לשום מקום. המפה לא צריכה חשבון, וניתוח נתונים פועל רק אם תסכימו. ״לשכוח אותי״, בדרכון, מוחק את הדרכון, הלבבות, הציונים, הסימונים במסלולי הלמידה ואת בחירת הצליל."
  },
  "buildInfo": {
    "line": "נבנה מ-{sha}, {date}",
    "title": "הקומיט שממנו נבנה האתר הזה, ב-GitHub",
    "href": "https://github.com/Sara-Managed-Projects/space-radar/commit/{sha}"
  },
  "realLook": {
    "title": "ככה נראה החלל?",
    "lead": "איפה הדברים נמצאים ואיך הם נעים נמדד או חושב. איך הם נראים בא משלושה סוגי תמונות.",
    "kinds": [
      [
        "מודל תלת-ממדי",
        "הערפיליות והגלקסיות הן מודלים תלת-ממדיים שנבנו ממדידות שפורסמו, והאור שלהם נלקח מתצלומי טלסקופ (חשיפות ארוכות); אחת שעדיין אין לה מודל היא זוהר רך בגודלה. לעין אותו גז הוא זוהר אפרפר קלוש. כרטיס יכול להראות את התצלום ליד המודל שלו."
      ],
      [
        "מפה על מודל",
        "כוכבי לכת וירחים הם כדורים שלבושים במפות שנעשו מתמונות של חלליות, חלקן מוחלקות על ידי אמן. חלליות הן מודלים תלת-ממדיים: הקבצים ש-NASA פרסמה, היכן שהם קיימים, ומודלים שבנינו בעצמנו לפי מידות ותמונות שפורסמו. כל כרטיס אומר איזה מהם. האור עליהם מחושב לרגע המוצג."
      ],
      [
        "הדמיית אמן",
        "איש לא ראה את פני השטח של כוכב לכת סביב כוכב אחר. פני השטח האלה מדומיינים מגודל וטמפרטורה שנמדדו, והכרטיסים שלהם אומרים זאת."
      ]
    ],
    "foot": "גדלים ומרחקים משתנים לפעמים כדי שאפשר יהיה לראות דבר בכלל. כשהם משתנים, הכרטיס או התמונה אומרים זאת."
  },
  "debris": {
    "title": "פסולת במסלול",
    "reading": "קורא את הקטלוג, כ-1.5 MB",
    "failed": "לא הצלחנו לקרוא את הקטלוג.",
    "retry": "לנסות שוב",
    "empty": "הקטלוג לא מונה שום דבר במסלול.",
    "lead": "{gone} מתוך {total} הדברים שנעקבים במסלול כבר לא עובדים.",
    "kinds": {
      "debris": "חתיכות פסולת",
      "rocket": "גופי טילים משומשים",
      "dead": "לוויינים מתים",
      "working": "לוויינים פעילים"
    },
    "bandsTitle": "לפי גובה",
    "bands": {
      "low": "מתחת ל-600 ק״מ",
      "crowded": "600 עד 1 000 ק״מ",
      "upper": "1 000 עד 2 000 ק״מ",
      "medium": "2 000 עד 34 000 ק״מ",
      "geo": "בסביבות 36 000 ק״מ",
      "beyond": "מעל 37 600 ק״מ",
      "stretched": "מסלולים מוארכים"
    },
    "bandAria": "{band}: {total} בסך הכול. {debris} פסולת, {rocket} גופי טילים, {dead} לוויינים מתים, {working} פעילים.",
    "show": "להציג על המפה",
    "hide": "להסתיר מהמפה",
    "showTitle": "כל חתיכת פסולת וכל טיל משומש, צבועים לפי סוג",
    "drawn": "{n} נקודות: אפור הוא פסולת, צהוב הוא טיל משומש. כל אחת בגובה ובשיפוע האמיתיים שלה, במקום מומצא על המסלול שלה.",
    "storiesTitle": "מהקטלוג",
    "oneObject": "אובייקט אחד",
    "objects": "{n} אובייקטים",
    "oneLaunch": "שיגור אחד",
    "launches": "{n} שיגורים",
    "oneThing": "דבר אחד",
    "things": "{n} דברים",
    "storyLaunched": "{objects} מ{launches} הצטרפו לקטלוג בשבוע שעד {date}.",
    "storyCameDown": "בשבוע ההוא ירדו אל האטמוספירה: {things}.",
    "storyCameDownBiggest": "בשבוע ההוא ירדו אל האטמוספירה: {things}, הגדול ביניהם {name}.",
    "storyCloud": "ענן הפסולת הגדול ביותר הוא של {name}: {pieces} חתיכות עדיין במסלול.",
    "storyClouds": "ענני הפסולת הגדולים ביותר: {name}, {pieces} חתיכות עדיין למעלה; אחריו {name2}, {pieces2}, ו{name3}, {pieces3}.",
    "storyOldest": "הדבר הוותיק ביותר שעדיין במסלול הוא {name}, ששוגר ב-{year}: {years} שנים של הקפות.",
    "untracked": "קטנים מדי למעקב, לפי המודל של ESA: בערך {mid} מיליון חתיכות בגודל 1 עד 10 ס״מ ו-{small} מיליון בגודל 1 מ״מ עד 1 ס״מ, נכון ל-{when}. הערכה, לא ספירה.",
    "untrackedSource": "סטטיסטיקות סביבת החלל של ESA",
    "honesty": "נספר מהקטלוג של CelesTrak כפי שנקרא ב-{date}: מה שמכ״ם יכול לעקוב אחריו, מגודל של כ-10 ס״מ. חתיכות קטנות יותר רבות בהרבה ואינן בשום קטלוג. איפה נקודה נמצאת לאורך המסלול שלה להמחשה.",
    "drawnPlaced": "{n} נקודות: אפור הוא פסולת, צהוב הוא טיל משומש. {placed} נמצאות במקום שקובעת להן קבוצת מרכיבי המסלול שלהן; {rest} האחרות בגובה ובשיפוע האמיתיים שלהן, במקום מומצא על המסלול.",
    "honestyPlaced": "נספר מהקטלוג של CelesTrak כפי שנקרא ב-{date}: מה שמכ״ם יכול לעקוב אחריו, מגודל של כ-10 ס״מ. חתיכות קטנות יותר רבות בהרבה ואינן בשום קטלוג. המקומות לקוחים ממרכיבי המסלול של CelesTrak מ-{built}; נקודה ללא מרכיבי מסלול שפורסמו נמצאת במקום מומצא על המסלול שלה, והכרטיס שלה אומר זאת."
  },
  "klassFar": {
    "dwarf": "כוכב לכת ננסי",
    "interstellar": "אובייקט בין-כוכבי"
  },
  "moments": {
    "title": "בשביל מה באתם",
    "wonder": {
      "id": "wonder",
      "label": "פלא",
      "hint": "טוסו מסביב והקישו על כל דבר."
    },
    "now": {
      "id": "now",
      "label": "עכשיו",
      "hint": "מה מעל הראש שלכם ברגע הזה."
    },
    "next": {
      "id": "next",
      "label": "בקרוב",
      "hint": "מה מגיע, ומתי."
    }
  },
  "audio": {
    "on": "צליל: פועל",
    "off": "צליל: כבוי",
    "toggleTitle": "מוזיקה וצלילים. כבויים עד שיופעלו; נשמר במכשיר הזה.",
    "mute": "השתקה",
    "unmute": "צליל",
    "muteTitle": "כיבוי המוזיקה והצלילים",
    "unmuteTitle": "הפעלת המוזיקה והצלילים",
    "panelTitle": "צליל",
    "panelNote": "מוזיקה שקטה למפה ולמסעות שלה. שום דבר לא יורד עד שתופעל.",
    "creditsLine": "מוזיקה וצלילים: {credits}",
    "narrationCredit": "קריינות: קול סינתטי, Kokoro-82M (af_heart), Apache-2.0"
  },
  "dwarfLook": {
    "colour": "מצויר בצבע שהאור שלו מראה במדידה (B−V {bv}, V−R {vr}), בהיר כפי שפני השטח שלו מחזירים (החזרתיות {albedo}) בסולם מכווץ, כדי שהכהה מבין העולמות האלה עדיין יופיע.",
    "colourRed": "מצויר בצבע שהאור שלו מראה במדידה (B−V {bv}, V−R {vr}), אחד הדברים האדומים ביותר במערכת השמש, בהיר כפי שפני השטח שלו מחזירים (החזרתיות {albedo}) בסולם מכווץ, כדי שהכהה מבין העולמות האלה עדיין יופיע.",
    "shapeEgg": "הצורה שלו היא הביצה שעקום האור שלו וכיסוי כוכב ב-2017 מדדו, {a} × {b} × {c} ק״מ.",
    "shapeMeasured": "הצורה שלו היא זו שכיסויי כוכבים מדדו.",
    "shapeUnknown": "הצורה שלו מעולם לא נמדדה, ולכן הוא מצויר עגול.",
    "ring": "הטבעת שלו נמצאת במרחק, ברוחב ובאטימות שנמדדו; איך הטבעת נטויה בשמיים לא מצויר.",
    "faintRings": "שתי הטבעות שלו, שנמצאו ב-2023, קלושות מכדי להיראות באטימות האמיתית שלהן, ולכן הן לא מצוירות.",
    "surface": "שום טלסקופ לא הצליח להבחין בפני השטח שלו: שום דבר עליו לא מצויר, והוא מצויר נייח, בלי להסתובב.",
    "source": "מספרים: {src}."
  },
  "worldFace": {
    "titan": {
      "title": "טיטאן, בשתי דרכים",
      "modes": {
        "own": "אינפרא-אדום",
        "radar": "מכ״ם"
      },
      "notes": {
        "own": "הקרקע של טיטאן כפי שהמצלמה של Cassini ראתה אותה דרך הערפל באור אינפרא-אדום קרוב (938 ננומטר), בכתום של הערפל. הימים בצפון כהים לאורך קווי המתאר ש-Cassini שרטט במכ״ם, ומקרוב, שם השמש משתקפת בהם, הם נוצצים: היכן הנצנוץ נופל חושב; הגודל והבהירות שלו להמחשה.",
        "radar": "רצועות של הקרקע של טיטאן כפי שהמכ״ם של Cassini ראה אותן דרך הערפל, 2004 עד 2015: בהיר הוא קרקע מחוספסת או קרקע נטויה לעבר המכ״ם, כהה הוא חלק, והימים של מתאן ואתאן נוזליים שחורים. האפור הוא שלנו: למכ״ם אין צבע. המכ״ם ראה 61 % מטיטאן; בין הרצועות שלו נראית מפת האינפרא-אדום, עמומה, בכתום. USGS Astrogeology ו-NASA/JPL-Caltech, נחלת הכלל."
      }
    },
    "venus": {
      "title": "נוגה, בשתי דרכים",
      "modes": {
        "own": "עננים",
        "surface": "קרקע"
      },
      "notes": {
        "own": "פסגות העננים, וזה כל מה שעין או טלסקופ רואים אי פעם מנוגה.",
        "surface": "הקרקע שמתחת לעננים, ממופה במכ״ם ממסלול על ידי Magellan של NASA בין 1990 ל-1992. בהיר הוא קרקע מחוספסת וכהה הוא חלק. הכתום נוסף, והרצועות ש-Magellan החמיצה מולאו מהקצוות שלהן. היא מוארת על ידי השמש כאילו העננים לא היו שם: ההרים והמדרונות התלולים שלה ממד הגבהים של Magellan, מצוירים גבוהים פי שישה, מטילים צללים. היא לא נעה עם העננים."
      }
    },
    "jupiter": {
      "title": "צדק, בשתי דרכים",
      "modes": {
        "own": "מפת אמן",
        "hubble": "כפי ש-Hubble ראה"
      },
      "notes": {
        "own": "מפת אמן, שנעשתה מתמונות של חלליות והוחלקה (Solar System Scope). זו התמונה שרוב האנשים מכירים.",
        "hubble": "צדק כפי ש-Hubble מיפה אותו ב-11 בדצמבר 2025. הרצועות נמצאות היכן שהיו באותו יום, ושום ענן לא נמצא היכן שהוא היום. הצבעים הם מסנני האדום, הירוק והסגול של Hubble, צהובים מעט יותר ממה שהעין הייתה רואה. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, בעיבוד."
      }
    },
    "saturn": {
      "title": "שבתאי, בשתי דרכים",
      "modes": {
        "own": "מפת אמן",
        "hubble": "כפי ש-Hubble ראה"
      },
      "notes": {
        "own": "מפת אמן, שנעשתה מתמונות של חלליות והוחלקה (Solar System Scope). זו התמונה שרוב האנשים מכירים.",
        "hubble": "שבתאי כפי ש-Hubble מיפה אותו ב-29 באוגוסט 2025, במסנני האדום, הירוק והסגול שלו, צהוב מעט יותר ממה שהעין הייתה רואה. הרצועה שבקו המשווה שהטבעות הסתירו באותו יום מולאה מהעננים משני צדיה. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, בעיבוד."
      }
    },
    "uranus": {
      "title": "אורנוס, בשתי דרכים",
      "modes": {
        "own": "מפת אמן",
        "hubble": "כפי ש-Hubble ראה"
      },
      "notes": {
        "own": "מפת אמן, שנעשתה מתמונות של חלליות והוחלקה (Solar System Scope). זו התמונה שרוב האנשים מכירים.",
        "hubble": "אורנוס כפי ש-Hubble מיפה אותו ב-23 באוקטובר 2025. כוכב הלכת שוכב על צדו והקוטב הצפוני שלו פונה אלינו, ולכן Hubble ראה רק את החצי הצפוני; החצי הדרומי קיבל את הצבע של קו המשווה, לא ניחוש. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, בעיבוד."
      }
    },
    "neptune": {
      "title": "נפטון, בשתי דרכים",
      "modes": {
        "own": "מפת אמן",
        "hubble": "כפי ש-Hubble ראה"
      },
      "notes": {
        "own": "מפת אמן, שנעשתה מתמונות של חלליות והוחלקה (Solar System Scope). זו התמונה שרוב האנשים מכירים.",
        "hubble": "נפטון כפי ש-Hubble מיפה אותו ב-24 באוגוסט 2025: חיוור יותר מהתמונות המפורסמות. הצפון הרחוק היה מחוץ לטווח הראייה של Hubble וקיבל את הצבע של העננים האחרונים שהוא ראה, לא ניחוש. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, בעיבוד."
      }
    }
  },
  "exposure": {
    "panelTitle": "חשיפה",
    "modes": {
      "eye": "עין",
      "camera": "מצלמה",
      "deep": "עמוקה"
    },
    "notes": {
      "eye": "מה שהעין רואה ממקום חשוך: קלוש ואפור.",
      "camera": "חשיפה ארוכה: דקות של אור, כפי שמצלמה שומרת אותו.",
      "deep": "מתיחה של מצפה כוכבים: הגז העמום ביותר מוגבר."
    },
    "real": "הגז אמיתי, וקלוש: לעין שליד טלסקופ הוא זוהר אפור, כי עין הלילה לא רואה צבע. המפה מציירת אותו כמודל תלת-ממדי; התצלום שהמחוון מראה הוא חשיפה ארוכה.",
    "colours": {
      "broadband": "הוא צולם דרך מסנני צבע רחבים ({filters}), ולכן הצבעים קרובים למה שעין רגישה בהרבה הייתה רואה.",
      "mixed": "הוא צולם דרך מסנני צבע רחבים בתוספת מסנן צר למימן זוהר ({filters}), ולכן הגז האדום חזק כאן יותר מכפי שהעין הייתה מוצאת אותו.",
      "narrowband": "הצבעים שלו ממופים: כל אחד הוא האור של גז אחד דרך מסנן צר ({filters}), שנבחרו כדי להראות את המבנה, לא מה שהעין הייתה רואה.",
      "infrared": "הוא צולם באור אינפרא-אדום, שאף עין לא רואה ({filters}), ולכן כל צבע כאן נבחר: הוא מראה מה יש שם, לא מה שהעין הייתה רואה.",
      "unstated": "הארכיון שלו לא אומר באילו מסננים השתמשו, ולכן אנחנו לא אומרים אם אלה הצבעים שעין הייתה רואה."
    },
    "part": "הוא מראה את {part}, לא את כולו.",
    "creditLead": "תמונה: ",
    "creditTail": " · {licence}, הקצוות דהו והשמיים הוחשכו על ידינו"
  },
  "look": {
    "panelTitle": "מראה",
    "modes": {
      "measured": "נמדד",
      "film": "קולנועי"
    },
    "titles": {
      "measured": "רק מה שנמדד או ממודל, בקצב אמיתי",
      "film": "מוסיף פרטים שנוצרו ומזג אוויר להמחשה"
    }
  },
  "lookSaid": {
    "measured": "מראה נמדד: שום דבר שנוצר או להמחשה לא מצויר עליו.",
    "film": "מראה קולנועי: פרטים שנוצרו ומזג אוויר להמחשה מצוירים.",
    "worlds": {
      "saturn": "מזג אוויר: הרצועות נעות במהירויות הרוח ש-Cassini מדד. תנועה ממודלת, לא העננים של היום."
    },
    "also": {
      "venus": "על ברקים בנוגה דווח והם עדיין שנויים במחלוקת; שום ברק לא מצויר."
    },
    "turning": {
      "jupiter": "מקרוב, הסגלגל BA ושלושה סגלגלים לבנים מסתובבים היכן שהמפה מציבה אותם."
    },
    "poles": {
      "jupiter": "הציקלונים סביב כל קוטב ממודלים מהתצפיות של Juno מ-2017, שמונה סביב אחד בצפון וחמישה בדרום: שחזור, לא תצלום."
    },
    "sun": {
      "measured": "מראה נמדד: הגרגיר שנוצר כבוי, והכתר והבליטות נשארים נייחים.",
      "film": "מראה קולנועי: הגרגיר נוצר, והכתר והבליטות נעים כפי שהם מצוירים, לא כפי שנמדדו."
    }
  },
  "otherLight": {
    "panelTitle": "אור אחר",
    "bands": {
      "visible": "נראה",
      "nearinfrared": "אינפרא-אדום קרוב",
      "infrared": "אינפרא-אדום בינוני",
      "microwave": "מיקרוגל",
      "gamma": "קרני גמא"
    },
    "notes": {
      "visible": "השמיים כפי שעיניים ומצלמות רואות אותם.",
      "nearinfrared": "אינפרא-אדום קרוב, בצבעים מלאכותיים: אור כוכבים מבעד לאבק.",
      "infrared": "אינפרא-אדום בינוני, בצבעים מלאכותיים: אבק חם וכוכבים קרירים.",
      "microwave": "מיקרוגל, כבהירות: הגלקסיה מעל האור הקדום ביותר.",
      "gamma": "קרני גמא, בצבעים מלאכותיים: פולסרים, בלזארים, זוהר של קרניים קוסמיות."
    },
    "colours": {
      "nearinfrared": "אדום הוא 2.2 µm, ירוק 1.7 µm, כחול 1.2 µm (2MASS)",
      "infrared": "אדום הוא 22 µm, ירוק 4.6 µm, כחול 3.4 µm (WISE)",
      "microwave": "פס אחד, 94 GHz, מצויר כבהירות (WMAP)",
      "gamma": "אדום הוא 0.3 עד 1 GeV, ירוק 1 עד 3, כחול מעל 3 (Fermi)"
    },
    "mixLabel": "מהשמיים הנראים אל {band}",
    "mixLabelFrom": "מ־{from} אל {band}",
    "mixValue": "{pct} % {band}",
    "fromLabel": "התחלה",
    "fromGroup": "האור שממנו מתחיל המחוון",
    "blink": "הבהוב",
    "blinkTitle": "קפיצה לקצה השני של המחוון",
    "whyPair": { "nearinfrared_infrared": "אינפרא-אדום קרוב רואה מבעד לאבק; הבינוני רואה אותו זוהר." },
    "whyAny": "שני אורות, שמיים אחד: כל אחד מראה את מה שהשני מסתיר.",
    "loading": "מוריד את התמונה של כל השמיים.",
    "failed": "התמונה הזאת לא הגיעה. השמיים כפי שהיו.",
    "creditLead": "סקר: ",
    "creditAnd": " ו־",
    "creditTail": ". אריחים: CDS, שטרסבורג."
  },
  "overlay": {
    "panelTitle": "נתוני כדור הארץ",
    "keyTitle": "על הגלובוס עכשיו",
    "keyOff": "להסיר",
    "keyOffTitle": "להציג את כדור הארץ כמות שהוא",
    "none": "כלום",
    "loading": "מבקש מ-NASA את התמונה.",
    "failed": "התמונה הזאת לא הגיעה. הגלובוס כפי שהיה.",
    "noEarth": "מוצג על כדור הארץ, כשהוא בטווח הראייה.",
    "line": "{what} {dated} {made} {credit}",
    "dated": {
      "daily": "התמונה היא של {date}.",
      "monthly": "התמונה היא הממוצע של {date}."
    },
    "made": {
      "measured": "נמדד ממסלול; ברור היכן שלא נראה דבר.",
      "analysed": "נמדד, והפערים מולאו.",
      "modelled": "מודל מזג אוויר שהוזנו בו מדידות, לא תמונה ישירה."
    },
    "credit": "נתונים: {credit}, דרך NASA GIBS. מפה של נתונים, לא תצלום.",
    "wind": {
      "title": "רוח",
      "loading": "מבקש את שדה הרוח.",
      "failed": "שדה הרוח לא הגיע. הגלובוס כפי שהיה.",
      "what": "הרוח עשרה מטרים מעל הקרקע; הצבע הוא המהירות שלה.",
      "dated": "התחזית היא ל-{date}, {time} UTC.",
      "mean": "בערך {mean} מ׳/שנ׳ בממוצע, עד {max}.",
      "sped": "הפסים מזיזים {n} שעות של רוח בשנייה.",
      "spedDay": "הפסים מזיזים יממה של רוח בשנייה.",
      "still": "כל פס הוא חתיכה מהזרימה, עומדת במקומה.",
      "credit": "נתונים: {credit}. מודל מזג אוויר, לא מדידה."
    },
    "currents": {
      "title": "זרמי האוקיינוס",
      "loading": "מבקש את זרמי האוקיינוס.",
      "failed": "זרמי האוקיינוס של היום לא כאן. הגלובוס כפי שהיה.",
      "what": "זרמים על פני הים; הצבע הוא הטמפרטורה של המים.",
      "dated": "חושב מגובה הים שלוויינים מדדו ב-{date}: הזרימה היציבה, בלי גאות ושפל או סחף של רוח, והכי פחות בטוחה בקו המשווה.",
      "tempDated": "הטמפרטורה נמדדה ב-{date}, הפערים מולאו.",
      "tempMissing": "פס אפור הוא מים שאין להם טמפרטורה בנתונים.",
      "sped": "הפסים מזיזים {n} ימים של סחף בשנייה; פס ארוך הוא מים מהירים.",
      "spedHours": "הפסים מזיזים {n} שעות של סחף בשנייה; פס ארוך הוא מים מהירים.",
      "still": "כל פס הוא חתיכה מהזרימה, עומדת במקומה; פס ארוך הוא מים מהירים.",
      "credit": "נתונים: {credit}."
    },
    "legendAria": "{title}, מ-{low} עד {high} {unit}",
    "legendHigh": "{high} {unit}"
  },
  "figures": {
    "line": "הדמויות הן מסורת, שצוירה על ידינו; הכוכבים בפינות שלהן נמצאים במרחקים שנמדדו.",
    "lineSky": "הדמויות הן מסורת, שצוירה על ידינו, מעל הכוכבים כפי שרואים אותם מכדור הארץ.",
    "ecliptic": "הקו המקווקו הוא האקליפטיקה, מסלול השמש במשך השנה.",
    "distance": "{n} ש״א",
    "namedDistance": "{name}, {n} ש״א"
  },
  "colourKey": {
    "title": "צבע לפי",
    "unknown": "לא ידוע עבורם",
    "scope": "סופר את מה שמצויר מכאן, בשכבות שפועלות.",
    "byLayer": "הצורה היא מה שהוא; הצבע הוא השכבה שלו.",
    "crewed": "מהם, נבנו לשאת צוות",
    "swarm": "מהם, בקבוצת לוויינים גדולה"
  },
  "trajectory": {
    "label": "המסלול שלו, ההקפה וחצי הבאות",
    "ariaLabel": "גובה לאורך זמן, והמסלול מעל הקרקע על מפה שטוחה",
    "km": "{n} ק״מ",
    "now": "עכשיו",
    "laps": "1½ הקפות אחר כך",
    "north": "צ",
    "south": "ד",
    "note": "חושב מאותם מרכיבים כמו הנקודה; המפה היא הקרקע שמתחתיו ישירות."
  },
  "timeFacts": {
    "label": "90 הדקות הבאות",
    "barLabel": "אור שמש וצל ב-90 הדקות הבאות: {parts}",
    "barSunlit": "{mins} דק׳ באור השמש",
    "barShadow": "{mins} דק׳ בצל של כדור הארץ",
    "now": "עכשיו",
    "end": "+90 דק׳",
    "entersShadowIn": "נכנס לצל של כדור הארץ בעוד {mins}",
    "entersSunlightIn": "יוצא לאור השמש בעוד {mins}",
    "entersShadowAt": "נכנס לצל של כדור הארץ ב-{time}",
    "entersSunlightAt": "יוצא לאור השמש ב-{time}",
    "allSunlit": "באור השמש בכל 90 הדקות הבאות",
    "allShadow": "בצל של כדור הארץ בכל 90 הדקות הבאות",
    "minutes": "{n} דק׳",
    "underAMinute": "פחות מדקה",
    "lapIn": "משלים את ההקפה הזאת בעוד {mmss}",
    "lapAt": "משלים את ההקפה הזאת ב-{time}",
    "orbit": "הקפה {n} מאז השיגור",
    "orbitNote": "מוסק: הספירה של הקטלוג בזמן הייחוס של מרכיבי המסלול, ועוד ההקפות מאז.",
    "launched": "שוגר ב-{year}",
    "nowSunlit": "באור השמש",
    "nowShadow": "בצל של כדור הארץ",
    "shadowIn": "צל בעוד {mins}",
    "sunlightIn": "אור שמש בעוד {mins}",
    "shadowAt": "צל ב-{time}",
    "sunlightAt": "אור שמש ב-{time}",
    "lapEndsIn": "ההקפה מסתיימת בעוד {mmss}",
    "lapEndsAt": "ההקפה מסתיימת ב-{time}"
  },
  "train": {
    "label": "ברכבת",
    "oneOf": "אחד מתוך {n} ששוגרו יחד ({designator}).",
    "youLead": "זה מוביל.",
    "leads": "{name} מוביל; זה נמצא במקום {position} בשורה.",
    "stillRaising": "עדיין עולים כשורה אחת, בגובה של כ-{alt} ק״מ — שרשרת האורות שאנשים מדווחים עליה.",
    "spreadOut": "מפוזרים עכשיו, בגובה של כ-{alt} ק״מ; כבר לא שורה בשמיים."
  },
  "aboard": {
    "label": "גם על הסיפון",
    "openTitle": "לפתוח את הכרטיס של זה",
    "note": "לאלה אין נקודה משלהם. הם בדיוק היכן שהחללית הזאת נמצאת, כי הם מוברגים אליה.",
    "backTitle": "לפתוח את הכרטיס של החללית שנושאת את זה"
  },
  "myth": {
    "label": "אומרים הרבה",
    "line": "{claim} — {correction}",
    "contested": "אומרים הרבה, והדבר באמת שנוי במחלוקת: {claim} — {correction}"
  },
  "source": {
    "prefix": "מקור",
    "unknown": "המקור לא תועד",
    "fetched": "נקרא {age}",
    "waypoint": "מיקום: נקודת הציון של NASA לסול {sol} ({date})"
  },
  "photo": {
    "title": "הרכב תמונה",
    "barLabel": "תמונה",
    "shapesLabel": "צורה",
    "shapes": {
      "16:9": "16:9",
      "1:1": "1:1",
      "4:5": "4:5",
      "9:16": "9:16"
    },
    "shapeTitle": "מסגור התמונה ב-{shape}",
    "caption": "כיתוב",
    "captionTitle": "הרצועה עם השם, התאריך והכתובת",
    "save": "לשמור תמונה",
    "saveTitle": "לשמור את מה שבתוך המסגרת כ-JPEG",
    "saveTitlePng": "לשמור את מה שבתוך המסגרת כ-PNG",
    "timeLabel": "זמן",
    "earlier": "מוקדם יותר",
    "later": "מאוחר יותר",
    "timeTitle": "{dir} ב-{unit}, כפי שכפתור הזמן מתקדם",
    "lens": "עדשה",
    "lensValue": "{n}°",
    "lensTitle": "שדה ראייה, {n} מעלות. צר הוא עדשה ארוכה; רחב קולט יותר",
    "png": "PNG",
    "pngTitle": "שמירה בלי אובדן, כקובץ גדול יותר",
    "share": "שיתוף",
    "shareTitle": "להעביר את התמונה לתפריט השיתוף של המכשיר הזה",
    "sharedSaved": "המכשיר הזה לא הצליח לשתף אותה. התמונה נשמרה במקום זה",
    "done": "לצאת ממצב צילום",
    "making": "מכין את התמונה",
    "saved": "התמונה נשמרה",
    "failed": "לא הצלחנו להכין את התמונה כרגע",
    "honesty": "מצויר ממיקומים שנמדדו, לא תצלום"
  },
  "tonight": {
    "title": "הלילה",
    "placeGuess": "ליד {place}, מנוחש לפי אזור הזמן שלכם",
    "placeSet": "מ{place}",
    "placeMine": "מליד המקום שלכם",
    "placeShared": "מ{place}, שותף איתכם",
    "noPlace": "אפשר להגדיר איפה אתם נמצאים כדי לראות מה עובר מעליכם.",
    "coords": "{lat}, {lon}",
    "working": "מחשב את המעברים של הלילה…",
    "passLine": "{name} · {time} · מ{from} אל {to}, {fists} בשיא ({deg}°) · {mins} דק׳",
    "startsIn": "מתחיל בעוד {countdown}",
    "startsAt": "מתחיל ב-{time}",
    "upNow": "מעל האופק עכשיו, להביט לכיוון {dir}",
    "showMe": "להראות לי",
    "showMeTitle": "לפתוח את השמיים מהמקום שלכם, כשהם פונים לאן שהוא עולה",
    "guessCaveat": "המיקום נוחש: קבעו את העיר שלכם כדי לקבל זמנים נכונים.",
    "satLaunched": "לוויין ששוגר ב-{year}",
    "rocketLaunched": "שלב טיל משומש ששוגר ב-{year}",
    "setPlace": "קביעת המיקום שלכם",
    "unitRises": "עולה",
    "unitHigh": "בשיא",
    "unitLong": "דק׳ בטווח הראייה",
    "degrees": "{deg}°",
    "path": "מ{from} אל {to}",
    "rowDetail": "{time} · {deg} למעלה · {mins} דק׳",
    "nothingTonight": "שום דבר בהיר לא עובר מעליכם הלילה.",
    "nextPass": "הבא: {when} · {name}",
    "nothingAtAll": "שום דבר בהיר לא עובר מעליכם במשך שלושה ימים.",
    "darkFrom": "חשוך מ-{time}",
    "darkUntil": "חשוך עד {time}",
    "darkNow": "חשוך עכשיו",
    "neverDark": "לא נהיה חשוך הלילה",
    "moonRises": "ירח {pct} %, עולה ב-{time}",
    "moonUp": "ירח {pct} %, מעל האופק עכשיו",
    "moonDown": "ירח {pct} %, מתחת לאופק",
    "more": "עוד מעברים",
    "fewer": "פחות מעברים",
    "arcLabel": "המסלול שלו בשמיים: עולה בכיוון {from}, הכי גבוה {deg}° למעלה, שוקע בכיוון {to}",
    "cardinals": {
      "N": "צ",
      "E": "מ",
      "S": "ד",
      "W": "מע"
    },
    "best": {
      "title": "הכי טוב הלילה",
      "nothing": "שום דבר לא בולט הלילה.",
      "rowTitle": "להראות אותו בשמיים",
      "passLine": "{t0} {d0} · {t1} {deg}° {d1} · {t2} {d2}",
      "mag": "בהירות {mag}",
      "passAria": "{name}: מופיע {t0} {d0}, הכי גבוה {t1} ב-{deg}° {d1}, נעלם {t2} {d2}, בהירות {mag}.",
      "fades": "הוא דועך אל הצל של כדור הארץ לפני שהוא שוקע.",
      "appears": "הוא יוצא מהצל של כדור הארץ באמצע הדרך למעלה.",
      "notVisible": "לא נראה: השמיים בהירים או שהוא בצל.",
      "rocket": "גוף טיל · {name}",
      "debris": "פסולת · {name}",
      "planetLine": "הכי טוב {time} · {deg}° למעלה, {dir}",
      "moonTitle": "ירח · {phase} · {pct} %",
      "moonSets": "שוקע ב-{time}",
      "moonRises": "עולה ב-{time}",
      "moonAllNight": "מעל האופק כל הלילה",
      "phases": {
        "new": "חדש",
        "waxingCrescent": "סהר גדל",
        "firstQuarter": "רבע ראשון",
        "waxingGibbous": "גיבוני גדל",
        "full": "מלא",
        "waningGibbous": "גיבוני פוחת",
        "lastQuarter": "רבע אחרון",
        "waningCrescent": "סהר פוחת"
      },
      "showerLine": "עד {zhr} בשעה · הכי טוב {time}, {dir}",
      "dsoLine": "הכי טוב {time} · {deg}° למעלה, {dir} · {how}",
      "dsoNeeds": {
        "eye": "בעין",
        "binoculars": "במשקפת"
      },
      "view": "התצוגה שלי",
      "viewHeight": "כמה גבוה הוא צריך להיות",
      "facings": {
        "any": "מכל כיוון",
        "n": "צפון",
        "e": "מזרח",
        "s": "דרום",
        "w": "מערב"
      },
      "facingTitles": {
        "any": "כל השמיים",
        "n": "רק מה שהכי טוב בצפון",
        "e": "רק מה שהכי טוב במזרח",
        "s": "רק מה שהכי טוב בדרום",
        "w": "רק מה שהכי טוב במערב"
      },
      "heights": {
        "0": "כל גובה",
        "15": "מעל 15°",
        "30": "מעל 30°"
      },
      "viewNothing": "שום דבר לא עובר בחלק הזה של השמיים הלילה.",
      "darkHours": "חשוך {from} עד {to}",
      "moonless": "בלי ירח, לילה חשוך",
      "moonBright": "ירח {pct} % מסתיר כוכבים עמומים",
      "moonFaint": "ירח {pct} %, מעט אור",
      "neverDark": "לא נהיה חשוך הלילה.",
      "markEnds": "{time} {dir}",
      "markPeak": "{time} {deg}°",
      "honesty": "חושב למקום שלכם. הבהירות היא הערכה."
    },
    "settings": "עוד הגדרות שמיים",
    "skybar": {
      "title": "השמיים",
      "field": "שדה ראייה",
      "fields": {
        "eye": "עין",
        "binoculars": "משקפת",
        "telescope": "טלסקופ"
      },
      "fieldNotes": {
        "eye": "רחב כמו מה שרואים. גללו או צבטו כדי להתקרב.",
        "binoculars": "שדה של 7°: כוכבים עמומים יותר מופיעים.",
        "telescope": "שדה של 1°: כוכבי לכת הופכים לדיסקות."
      },
      "following": "עוקב אחרי {name}. גררו את השמיים כדי לעזוב.",
      "followSet": "{name} שקע, ולכן התצוגה עזבה.",
      "show": "קווים ושמות",
      "toggles": {
        "figures": "דמויות",
        "names": "שמות",
        "art": "ציורים",
        "bounds": "גבולות",
        "sunPath": "מסלול השמש",
        "equator": "קו המשווה",
        "grid": "רשת",
        "starGrid": "רשת כוכבים",
        "meteors": "מטאורים",
        "trails": "שובלים",
        "seeThrough": "קרקע שקופה"
      },
      "toggleTitles": {
        "seeThrough": "לצייר את היבשה שקופה, כדי למצוא מה נמצא מתחת לאופק",
        "figures": "דמויות קבוצות הכוכבים",
        "names": "שמות של קבוצות כוכבים וכוכבים בהירים",
        "sunPath": "המסלול שהשמש, הירח וכוכבי הלכת נצמדים אליו",
        "equator": "קו המשווה של השמיים, מעל זה של כדור הארץ",
        "grid": "גובה וכיוון, עם הקו צפון-דרום",
        "starGrid": "הרשת שעליה ממופים הכוכבים",
        "art": "הדמויות המערביות כציורים, מאת Johan Meuris",
        "bounds": "הגבולות הרשמיים של 88 קבוצות הכוכבים",
        "meteors": "פסים מהממטרים הפעילים הלילה, בקצב של הלילה",
        "trails": "השעה האחרונה של כל כוכב בהיר, כחשיפה ארוכה"
      },
      "time": "הזמן בשמיים",
      "timeNow": "עכשיו",
      "timeNowTitle": "חזרה להווה",
      "timeDusk": "ערב",
      "timeMidnight": "חצות",
      "timeDawn": "שחר",
      "timeTitles": {
        "dusk": "סוף הדמדומים האזרחיים הערב",
        "midnight": "אמצע הלילה",
        "dawn": "תחילת הדמדומים האזרחיים בבוקר"
      },
      "timeStrip": "גררו כדי לסובב את השמיים",
      "timeTicks": {
        "dusk": "ערב",
        "midnight": "חצות",
        "dawn": "שחר"
      },
      "timeStripAria": "הזמן של השמיים: גררו, או השתמשו בחצים במקלדת, עשר דקות בצעד",
      "timeAt": "{time} · {phase}",
      "timePhases": {
        "day": "יום",
        "golden": "שמש נמוכה",
        "civil": "דמדומים אזרחיים",
        "nautical": "דמדומים ימיים",
        "astronomical": "דמדומים אסטרונומיים",
        "night": "לילה"
      },
      "timeFar": "אין לוויינים כל כך רחוק מהיום: המסלולים שלהם מתיישנים.",
      "eyepiece": "עינית",
      "eyepieces": {
        "low": "נמוכה · 1°",
        "medium": "בינונית · 30′",
        "high": "גבוהה · 12′"
      },
      "eyepieceTitles": {
        "low": "שדה של מעלה אחת: ברוחב שני ירחים מלאים",
        "medium": "חצי מעלה: הירח כולו",
        "high": "חמישית מעלה: כוכבי לכת כדיסקות"
      },
      "centre": "מה במרכז",
      "centreTitle": "לקרוא בשם את מה שמרכז התצוגה נמצא עליו; Enter פותח את הכרטיס שלו",
      "con": {
        "kind": "קבוצת כוכבים",
        "label": "{name}, קבוצת כוכבים.",
        "inside": "ב{name}"
      },
      "landscape": {
        "city": "קו רקיע: של עיר, מצויר. לא הרחוב שלכם.",
        "hills": "קו רקיע: גבעות, מצויר. לא שלכם.",
        "coast": "ים בכיוון {dir}, ממפת המים. היבשה מצוירת.",
        "real": "קו האופק: פני השטח האמיתיים, לפי {what}. בלי בניינים ועצים."
      },
      "artWesternOnly": "הציורים שייכים לדמויות המערביות",
      "culture": "השמיים של מי",
      "cultures": {
        "western": "מערביים",
        "chinese": "סיניים",
        "maori": "מאורים",
        "hawaiian": "הוואיים",
        "samoan": "סמואיים",
        "tongan": "טונגיים",
        "norse": "נורדיים",
        "boorong": "בורונג"
      },
      "cultureNotes": {
        "western": "88 קבוצות הכוכבים שאסטרונומים הסכימו עליהן ב-1922.",
        "chinese": "כ-300 אסטריזמים קטנים. קריאה אחת של שמיים חיים.",
        "maori": "שש דמויות. השמות שונים בין שבטי האיווי; השמיים חיים.",
        "hawaiian": "קווי הכוכבים של מנווט, שעדיין משתמשים בהם כדי לנווט.",
        "samoan": "ארבע עשרה דמויות מהמסורת הסמואית. מסורת חיה.",
        "tongan": "שבילי כוכבים ודמויות של טונגה. מסורת חיה.",
        "norse": "שש דמויות, שחזור אחד של השמיים הנורדיים.",
        "boorong": "השמיים של משפחת בורונג, כפי שסופרו ב-1857. עדיין חיים."
      },
      "cultureCredits": {
        "western": "ציורים: Johan Meuris, עבור Stellarium, Free Art License. Carina, Puppis ו-Vela חולקות ציור אחד; ל-Serpens אין.",
        "chinese": "דמויות: Sun Shuwei ו-Karrie Berglund, עבור Stellarium, CC BY-SA 4.0. שחזור מתועד.",
        "maori": "דמויות: Dan Smale, עבור Stellarium, CC BY-SA 4.0. שחזור מתועד.",
        "hawaiian": "דמויות: על פי Nainoa Thompson, מאת Kamehameha Schools Kapālama, עבור Stellarium, CC BY-SA 4.0.",
        "samoan": "דמויות: Jake Fitisemanu עם שומרי המסורת הסמואית, עבור Stellarium, CC BY-SA 4.0. שחזור מתועד.",
        "tongan": "דמויות: Dan Smale, עבור Stellarium, CC BY-SA 4.0. שחזור מתועד ממקורות מועטים.",
        "norse": "דמויות: Jonas Persson, עבור Stellarium, CC BY-SA 4.0. שחזור, לא תיעוד.",
        "boorong": "דמויות: John Morieson ו-Alex Cherney, עבור Stellarium, CC BY-SA 4.0. קריאה אחת של שמיים חיים."
      },
      "meteorNote": "{name}: כ-{n} בשעה בשמיים האלה.",
      "meteorFew": "{name}: פחות מאחד בשעה בשמיים האלה.",
      "meteorDown": "{name}: נקודת המוצא מתחת לאופק, אין פסים.",
      "meteorHonest": "הקצב של הלילה הוא מודל. הפסים להמחשה.",
      "meteorSporadic": "אין ממטר הלילה. מקור האנטי-שמש: {n} בשעה.",
      "darkness": "השמיים שלכם",
      "darknessModes": {
        "city": "עיר",
        "town": "יישוב",
        "dark": "מקום חשוך"
      },
      "darknessAuto": "אוטומטי",
      "darknessAutoTitle": "לקרוא את סוג השמיים מאורות הלילה במקום שלכם",
      "darknessBy": {
        "place": "מוערך ממפת אורות הלילה של NASA במקום שלכם.",
        "reading": "קורא את אורות הלילה במקום שלכם.",
        "unread": "לא הצלחנו לקרוא את מפת אורות הלילה: בחרו את השמיים שלכם.",
        "trip": "קבוע על ידי התחנה הזאת של המסע."
      },
      "darknessNotes": {
        "city": "עיר: כוכבים עד בהירות 4, בלי שביל החלב.",
        "town": "שולי יישוב: כוכבים עד בהירות 5.3.",
        "dark": "מקום חשוך: כוכבים עד 6.5 ושביל החלב."
      },
      "point": {
        "row": "לכוון את הטלפון",
        "on": "לכוון את הטלפון",
        "title": "הרימו את הטלפון: התצוגה מסתובבת איתו",
        "note": "הרימו את הטלפון אל השמיים והסתובבו. התצוגה עוקבת.",
        "noPlace": "צריך את המקום שלכם, כדי לדעת לאן צפון.",
        "denied": "הטלפון סירב לתת את חיישן התנועה. גרירה עדיין עובדת.",
        "deniedHow": "כדי לאפשר: טענו מחדש, ואז בחרו ״אפשר״ כשישאלו.",
        "none": "שום חיישן תנועה לא ענה כאן. גרירה עדיין עובדת.",
        "unsupported": "הדפדפן הזה לא נותן חיישן תנועה. גרירה עדיין עובדת.",
        "lineUpWith": "השמיים לא מתאימים? גררו עד ש-{name} מתיישר.",
        "lineUpPlain": "השמיים לא מתאימים? גררו עד שכוכב בהיר מתיישר.",
        "lined": "יושר ביד, {n}° מהמצפן.",
        "reset": "לבטל יישור",
        "resetTitle": "לחזור לצפון של המצפן עצמו",
        "accuracy": "המצפן אומר שהוא מדויק עד כ-{n}°.",
        "relative": "אין כאן מצפן. גררו את השמיים כדי ליישר אותם.",
        "declination": "צפון אמיתי: המצפן תוקן ב-{n}° {dir}.",
        "east": "מזרחה",
        "west": "מערבה",
        "honest": "הצפון הוא המצפן של הטלפון. מתכת בקרבת מקום מסיטה אותו."
      },
      "red": "אור אדום",
      "redTitle": "לצבוע את הדף באדום כדי לשמור על העיניים רגילות לחושך",
      "honesty": "כוכבים נמדדו, כוכבי לכת חושבו, אוויר ממודל, יבשה מצוירת."
    }
  },
  "tripQuiz": {
    "open": "שלוש שאלות",
    "openTitle": "שלוש שאלות על המסע הזה, ולכל אחת התשובה באחת התחנות שלו",
    "intro": "כל תשובה נמצאת באחת התחנות של המסע הזה.",
    "groupLabel": "שאלה {n} מתוך {total}",
    "right": "נכון.",
    "wrong": "לא בדיוק. התשובה: {answer}",
    "from": "איפה המסע אומר את זה: תחנה {n}, {title}",
    "score": "{n} מתוך {total} נכונות",
    "kept": "נשמר רק בדפדפן הזה.",
    "again": "לשאול שוב",
    "trips": {
      "people-in-space": [
        {
          "q": "כמה זמן לוקח לתחנת החלל להקיף את כדור הארץ פעם אחת?",
          "a": [
            "בערך יום",
            "בערך 93 דקות",
            "בערך שמונה דקות"
          ]
        },
        {
          "q": "כמה זריחות רואה צוות התחנה ביום?",
          "a": [
            "אחת, כמונו",
            "חמש־עשרה או שש־עשרה",
            "בערך מאה"
          ]
        },
        {
          "q": "כמה אנשים גרים בטיאנגונג בבת אחת?",
          "a": [
            "שלושה",
            "שבעה",
            "שנים־עשר"
          ]
        }
      ],
      "moon-landings": [
        {
          "q": "כמה זמן שהו ניל ארמסטרונג ובאז אולדרין על הירח?",
          "a": [
            "בערך שעתיים",
            "21 שעות ו־36 דקות",
            "שלושה ימים"
          ]
        },
        {
          "q": "מי נהג ברכב הירח לונוחוד 1?",
          "a": [
            "שני קוסמונאוטים שישבו בו",
            "צוות של חמישה מפעילים על כדור הארץ",
            "אף אחד: הוא בחר את דרכו לבד"
          ]
        },
        {
          "q": "צ׳אנג־אה 4 נחתה בצד של הירח שלעולם אינו פונה אלינו. איך היא דיברה עם כדור הארץ?",
          "a": [
            "דרך לוויין ממסר, צ׳ואה־צ׳יאו",
            "ישר לכדור הארץ ברדיו",
            "היא לא יכלה"
          ]
        }
      ],
      "outer-solar-system": [
        {
          "q": "למה יש באיו מאות הרי געש?",
          "a": [
            "הוא הירח הקרוב ביותר לשמש",
            "צדק ושני ירחים אחרים לשים אותו בלי הפסקה",
            "שביטים מתנגשים בו כל הזמן"
          ]
        },
        {
          "q": "מה עובי הטבעות של שבתאי במקומות מסוימים?",
          "a": [
            "בערך עשרה מטרים",
            "בערך אלף קילומטרים",
            "כרוחב כדור הארץ"
          ]
        },
        {
          "q": "כמה חלליות ביקרו אי פעם בנפטון?",
          "a": [
            "אף אחת",
            "אחת, וויאג׳ר 2",
            "חמש"
          ]
        }
      ],
      "the-sun-today": [
        {
          "q": "כמה זמן לוקח לאור השמש להגיע לכדור הארץ?",
          "a": [
            "בכלל לא לוקח זמן",
            "בערך שמונה דקות ועשרים שניות",
            "בערך יום"
          ]
        },
        {
          "q": "בערך כל כמה זמן עולה ויורד מספר כתמי השמש?",
          "a": [
            "כל שנה",
            "בערך כל אחת־עשרה שנים",
            "בערך כל אלף שנים"
          ]
        },
        {
          "q": "כמה כדורי ארץ ייכנסו בתוך השמש?",
          "a": [
            "בערך עשרה",
            "בערך אלף",
            "יותר ממיליון"
          ]
        }
      ],
      "life-of-a-star": [
        {
          "q": "מה גורם לשמש לזרוח?",
          "a": [
            "היא בוערת כמו אש פחמים",
            "עמוק בפנים היא הופכת מימן להליום",
            "היא מחזירה אור של כוכבים אחרים"
          ]
        },
        {
          "q": "מה נשאר במרכז ערפילית הסליל?",
          "a": [
            "חור שחור",
            "כוכב קטן וחם מאוד: ננס לבן",
            "כלום"
          ]
        },
        {
          "q": "מי ראה בשנת 1054 את הפיצוץ שהשאיר את ערפילית הסרטן?",
          "a": [
            "אסטרונומים סינים",
            "גלילאו, בטלסקופ שלו",
            "טלסקופ החלל האבל"
          ]
        }
      ],
      "black-holes": [
        {
          "q": "מהו חור שחור?",
          "a": [
            "חור ריק בחלל",
            "מקום שבו הכבידה חזקה כל כך ששום דבר לא יוצא ממנו, אפילו לא אור",
            "כוכב שכבה לזמן מה"
          ]
        },
        {
          "q": "מה המסה של החור השחור במרכז הגלקסיה שלנו?",
          "a": [
            "בערך כמו של השמש",
            "בערך ארבעה מיליון פעמים מסת השמש",
            "כמו של הגלקסיה כולה"
          ]
        },
        {
          "q": "אילו החליפו את השמש בחור שחור באותה מסה, מה היו עושים כוכבי הלכת?",
          "a": [
            "נופלים פנימה",
            "נשארים במסלוליהם, ונהיה הרבה יותר קר",
            "עפים אל החלל"
          ]
        }
      ],
      "mars-where-we-have-driven": [
        {
          "q": "כמה זמן נמשך יום על מאדים?",
          "a": [
            "ארבעים דקות יותר משלנו",
            "פי שניים משלנו",
            "חצי משלנו"
          ]
        },
        {
          "q": "אופורטוניטי נבנה כדי לפעול תשעים ימי מאדים. כמה זמן הוא המשיך?",
          "a": [
            "תשעים יום, כמתוכנן",
            "יותר מארבע־עשרה שנים",
            "בערך שנה"
          ]
        },
        {
          "q": "כמה טיסות עשה המסוק הקטן אינג׳נואיטי?",
          "a": [
            "אחת",
            "שתים־עשרה",
            "72"
          ]
        }
      ]
    }
  },

  "keyHint": {
    "title": "בקרים",
    "titleTouch": "מחוות",
    "label": "מקשים שמזיזים את התצוגה",
    "labelTouch": "מחוות שמזיזות את התצוגה",
    "close": "סגירה",
    "closeTitle": "סגירה (Escape)",
    "does": {
      "turn": "סיבוב",
      "zoom": "קרוב, רחוק",
      "pan": "הזזה הצידה",
      "pick": "בחירה",
      "search": "חיפוש",
      "hide": "להסתיר הכול",
      "show": "מה להציג",
      "share": "שיתוף",
      "esc": "סגירה",
      "keys": "כל המקשים",
      "tripPlay": "הפעלה, השהיה",
      "tripStep": "אחורה, קדימה",
      "tripCard": "להסתיר כרטיס",
      "tripReplay": "שוב",
      "tripSound": "צליל",
      "tripLeave": "יציאה"
    },
    "how": {
      "drag": "גרירה",
      "wheel": "גלילה",
      "pinch": "צביטה",
      "two": "שתי אצבעות",
      "tap": "הקשה"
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
      "pgUp": "PgUp",
      "pgDn": "PgDn",
      "h": "H",
      "l": "L",
      "p": "P",
      "esc": "Esc",
      "help": "?",
      "space": "רווח",
      "c": "C",
      "r": "R",
      "m": "M"
    },
    "labelAll": "קיצורי מקלדת",
    "tripTitle": "במסע"
  },
  "render": {
    "eyebrow": "Space Radar · מסע",
    "site": "spaceradar.ai",
    "fly": "לטוס בעצמכם",
    "music": "מוזיקה: John Bartmann, CC0. הקרדיטים המלאים ב-spaceradar.ai."
  },
  "glossary": {
    "title": "מילים בדף הזה",
    "hint": "הקישו על מונח כדי לקבל משפט פשוט."
  },
  // forge #571: a Moment's flight data (copy/en.moments.telemetry.js), machine-drafted 2026-11-24, not native-reviewed
  "momentTelemetry": {
    "button": "נתוני טיסה",
    "buttonTitle": "הצגה או הסתרה של הגבהים והמהירויות שפורסמו",
    "title": "נתוני טיסה",
    "rocket": {
      "saturn-v": "סטורן 5"
    },
    "flights": {
      "apollo11": "אפולו 11",
      "apollo13": "אפולו 13"
    },
    "legendCompare": "{flight}, אותו טיל",
    "height": "גובה",
    "speed": "מהירות ביחס לכדור הארץ",
    "unitKm": "ק״מ",
    "unitKms": "ק״מ/ש׳",
    "unitMin": "דק׳",
    "events": {
      "liftoff": "המראה",
      "mach1": "מאך 1",
      "maxQ": "Max Q",
      "sicCeco": "המנוע המרכזי של השלב הראשון כבה",
      "sicOeco": "מנועי השלב הראשון כבו",
      "sicSep": "השלב הראשון ניתק",
      "siiCeco": "המנוע המרכזי של השלב השני כבה",
      "siiPlannedCeco": "מתי המנוע הזה היה אמור לכבות",
      "siiOeco": "מנועי השלב השני כבו",
      "siiSep": "השלב השני ניתק",
      "sivbCutoff": "מנוע השלב השלישי כבה",
      "orbit": "במסלול"
    },
    "markStaging": "הפרדת שלבים",
    "before": "מחכים להמראה",
    "readout": "{event}, {time}: בגובה {height} ק״מ, {speed} ק״מ/ש׳",
    "commanded": "(הזמן שנקבע בפקודה)",
    "after": "הטבלה נגמרת בכניסה למסלול, {time}",
    "maxQLine": "Max Q {kpa} kPa ב-{time}, בגובה {height} ק״מ",
    "dots": "הנקודות הן הטבלה שנאס״א פרסמה; הקווים ביניהן אינם מדידות.",
    "truth": "חושב אחרי הטיסה מדוחות הטיסה.",
    "source": "Apollo by the Numbers, NASA SP-2000-4029",
    "sourceTitle": "הספר, קובץ PDF של נאס״א; הטבלאות בעמודים {pages}",
    "tableCaption": "השורות שפורסמו של {flight}",
    "colTime": "זמן",
    "colEvent": "אירוע",
    "colHeight": "גובה, ק״מ",
    "colSpeed": "מהירות, ק״מ/ש׳",
    "seekHint": "בחרו נקודה כדי לעבור לשנייה הזו"
  },
  "templates": {
    "earthevent": {
      "lead": {
        "wildfire": "{name} — שריפה שהייתה כאן בדיווח האחרון, {date}",
        "volcano": "{name} — הר געש שמתפרץ מאז {date}",
        "iceberg": "{name} — היה כאן בדיווח האחרון, {date}"
      },
      "size": "בערך {n} קמ״ר בדיווח ההוא"
    },
    "storm": {
      "lead": "{name} — {a} {status}; המרכז שלה היה כאן {ago}",
      "leadUnknown": "{name} — ציקלון טרופי; המרכז שלו היה כאן {ago}",
      "leadBefore": "{name} — {a} {status}; המרכז שלה מגיע לכאן {ago}",
      "leadBeforeUnknown": "{name} — ציקלון טרופי; המרכז שלו מגיע לכאן {ago}",
      "wind": "הרוחות החזקות ביותר בנתיב שלה, כולל התחזית, מגיעות ל-{n} קמ״ש",
      "statuses": {
        "hurricane": "סופת הוריקן",
        "typhoon": "סופת טייפון",
        "cyclone": "סופה ציקלונית טרופית",
        "storm": "סערה טרופית",
        "depression": "מערכת לחץ נמוך טרופית"
      }
    },
    "exotic": {
      "leadBlackhole": "{name} — חור שחור במרחק {dist} שנות אור",
      "leadPulsar": "{name} — פולסר במרחק {dist} שנות אור",
      "leadMagnetar": "{name} — מגנטר במרחק {dist} שנות אור",
      "leadQuasar": "{name} — קוואזר במרחק {dist} שנות אור",
      "leadStar": "{name} — כוכב במרחק {dist} שנות אור",
      "leadRange": "{name} — {a} {kind} במרחק של בין {lo} ל-{hi} שנות אור",
      "mass": "במסה של {n} שמשות",
      "massRange": "במסה של בין {lo} ל-{hi} שמשות",
      "massMillions": "במסה של {n} מיליון שמשות",
      "massBillions": "במסה של {n} מיליארד שמשות",
      "spins": "מסתובב {n} פעמים בשנייה",
      "spinsSlow": "מסתובב פעם אחת כל {n} שניות",
      "kinds": {
        "blackhole": "חור שחור",
        "pulsar": "פולסר",
        "magnetar": "מגנטר",
        "star": "כוכב",
        "quasar": "קוואזר",
        "galaxy": "גלקסיה",
        "cluster": "צביר גלקסיות",
        "browndwarf": "ננס חום",
        "whitedwarf": "ננס לבן"
      },
      "leadGalaxy": "{name} — גלקסיה במרחק {dist} שנות אור, היכן שהיא נמצאת עכשיו",
      "leadCluster": "{name} — צביר גלקסיות במרחק {dist} שנות אור, היכן שהוא נמצא עכשיו",
      "leadBrowndwarf": "{name} — ננס חום במרחק {dist} שנות אור",
      "leadWhitedwarf": "{name} — ננס לבן במרחק {dist} שנות אור"
    },
    "dso": {
      "leadHome": "{name} היא הגלקסיה שאנחנו חיים בה; המרכז שלה במרחק של כ-{dist} שנות אור",
      "lead": "{name} — {a} {type} במרחק {dist} שנות אור",
      "leadRange": "{name} — {a} {type} במרחק של בין {lo} ל-{hi} שנות אור",
      "leadUntyped": "{name} נמצא במרחק {dist} שנות אור",
      "size": "ברוחב של כ-{n} שנות אור",
      "seenAs": "נראה כפי שהיה לפני {n} שנים",
      "seenAsMillions": "נראה כפי שהיה לפני {n} מיליון שנים",
      "constellation": "ב{con}",
      "kinds": {
        "galaxy": "גלקסיה",
        "nebula": "ערפילית",
        "cluster": "צביר כוכבים",
        "other": "אובייקט בחלל העמוק"
      }
    },
    "exoplanet": {
      "lead": "{name} — כוכב לכת סביב הכוכב {host}, במרחק {dist} שנות אור",
      "leadNoHost": "{name} — כוכב לכת סביב כוכב אחר, במרחק {dist} שנות אור",
      "size": "בערך פי {n} רחב מכדור הארץ",
      "sizeSmaller": "בערך {n} מהרוחב של כדור הארץ",
      "mass": "פי {n} מהמסה של כדור הארץ",
      "year": "השנה שלו נמשכת {n} ימים",
      "yearHours": "השנה שלו נמשכת {n} שעות",
      "found": "התגלה ב-{year} בשיטת {method}",
      "foundYear": "התגלה ב-{year}",
      "asOf": "מעותק של הקטלוג נכון ל-{date}"
    },
    "star": {
      "lead": "{name} — כוכב במרחק {dist} שנות אור",
      "leadColour": "{name} — כוכב {a} {colour} במרחק {dist} שנות אור",
      "near": "אחד הקרובים ביותר שיש",
      "seenAs": "נראה כפי שהיה לפני {n} שנים",
      "seenAsMonths": "נראה כפי שהיה לפני {n} חודשים",
      "luminosity": "מאיר באור הנראה פי {n} מהשמש",
      "dimmer": "מאיר ב-{n} מהבהירות של השמש",
      "colours": {
        "O": "כחול",
        "B": "כחול-לבן",
        "A": "לבן",
        "F": "צהוב-לבן",
        "G": "צהוב",
        "K": "כתום",
        "M": "אדום"
      }
    },
    "station": {
      "lead": "{name} — תחנת חלל מאוישת שמקיפה את כדור הארץ",
      "whyPass": "חוצה את השמיים שלכם ב-{time}",
      "crew": "עם {crew} אנשים על הסיפון",
      "altitude": "{alt} ק״מ למעלה",
      "speed": "משלימה הקפה אחת כל {period} דקות"
    },
    "satellite": {
      "lead": "{name} — לוויין שמקיף את כדור הארץ",
      "leadKind": "{name} — {kind} שמקיף את כדור הארץ",
      "leadDocked": "{name} — {kind} שעגן ב{station}",
      "aSpacecraft": "חללית",
      "aTelescope": "טלסקופ חלל",
      "whyLaunchedDays": "שוגר לפני {n} ימים",
      "whyLaunchedYear": "שוגר ב-{year}",
      "operator": "מופעל על ידי {operator}",
      "purpose": "{purpose}",
      "altitude": "{alt} ק״מ למעלה",
      "whyPass": "חוצה את השמיים שלכם ב-{time}"
    },
    "debris": {
      "lead": "{name} — חתיכת פסולת במעקב",
      "origin": "שנשארה מ{origin}",
      "brokeUp": "שהתפרק ב-{year}",
      "decay": "צפוי ליפול בחזרה לאטמוספירה בסביבות {date}",
      "altitude": "{alt} ק״מ למעלה",
      "burnsUp": "כמעט כולו נשרף בדרך למטה"
    },
    "rocket": {
      "lead": "{name} — שיגור של טיל",
      "leadWithPad": "{name} — שיגור של טיל מ{pad}",
      "leadStage": "{name} — שלב טיל משומש שמקיף את כדור הארץ",
      "stageLaunched": "שוגר ב-{year}",
      "whyCountdown": "ממריא {when}",
      "whyFlown": "שהמריא {when}",
      "destination": "בדרך אל {destination}",
      "missionType": "משימת {missionType}",
      "illustrative": "המסלול המצויר כאן הוא סקיצה של העלייה, לא מסלול שנמדד"
    },
    "probe": {
      "lead": "{name} — חללית בחלל של מערכת השמש",
      "leadOrbits": "{name} — חללית שמקיפה את {world}",
      "destination": "בדרך אל {destination}",
      "lightTime": "רחוקה מספיק כך שהודעת רדיו לוקחת {mins} דקות לכל כיוון",
      "lightTimeSeconds": "קרובה מספיק כך שהודעת רדיו לוקחת {secs} שניות לכל כיוון",
      "lightTimeHours": "רחוקה מספיק כך שהודעת רדיו לוקחת {hours} שעות לכל כיוון",
      "distanceSun": "{au} יחידות אסטרונומיות מהשמש",
      "leadPastWas": "{name} הייתה חללית ש{was}",
      "leadPast": "{name} הייתה חללית שטסה מ-{year} עד {date}",
      "leadPastNoYear": "{name} הייתה חללית עד {date}",
      "endedWas": {
        "deep-maven": "הקיפה את מאדים מספטמבר 2014 עד שהקשר איתה אבד ב-{lost}; נאס״א סיימה את המשימה ב-{date}",
        "deep-cassini": "הקיפה את שבתאי מ-2004 עד {date}",
        "deep-galileo": "הקיפה את צדק מ-1995 עד {date}",
        "deep-messenger": "הקיפה את חמה ממרץ 2011 עד {date}",
        "deep-mars-2020": "נשאה את הרובר פרסוורנס מפלורידה למאדים, מ-2020 עד שהגיעה למאדים ב-{date}",
        "deep-dawn": "הקיפה את האסטרואיד וסטה ואחר כך את כוכב הלכת הננסי קרס עד שדממה ב-{date}",
        "deep-clementine": "הקיפה את הירח מפברואר 1994 עד שעזבה את מסלולו ב-{date}",
      },
      "milestone": "ו-{milestone} צפוי ב-{date}"
    },
    "telescope": {
      "lead": "{name} — טלסקופ חלל",
      "leadPastWas": "{name} היה טלסקופ חלל ש{was}",
      "leadPast": "{name} היה טלסקופ חלל שעבד מ-{year} עד {date}",
      "leadPastNoYear": "{name} היה טלסקופ חלל עד {date}",
      "endedWas": {
        "deep-gaia": "מדד את המיקומים והתנועות של כשני מיליארד כוכבים עד שהועבר למסלול סילוק ב-{date}",
        "deep-spitzer": "צפה באינפרא-אדום מ-2003 עד שהוצא משימוש ב-{date}",
        "deep-kepler": "מצא יותר מ-2 600 כוכבי לכת סביב כוכבים אחרים עד שהדלק אזל ב-{date}",
      },
      "observing": "מכוון השבוע אל {target}",
      "station": "חונה ב{station}",
      "altitude": "{alt} ק״מ למעלה",
      "sees": "הוא רואה ב{band}"
    },
    "asteroid": {
      "lead": "{name} — אובייקט קרוב לכדור הארץ על מסלול משלו סביב השמש",
      "leadMainBelt": "{name} — אסטרואיד בחגורה הראשית, בין מאדים לצדק",
      "leadBeyond": "{name} — גוף קטן מעבר לנפטון, על מסלול משלו סביב השמש",
      "leadDwarf": "{name} — כוכב לכת ננסי על מסלול משלו סביב השמש",
      "leadDwarfBelt": "{name} — כוכב לכת ננסי בחגורת האסטרואידים, בין מאדים לצדק",
      "leadDwarfBeyond": "{name} — כוכב לכת ננסי מעבר לנפטון",
      "leadDwarfFarBeyond": "{name} — כוכב לכת ננסי הרחק מעבר לנפטון",
      "leadInterstellarOut": "{name} הגיע מכוכב אחר והוא בדרכו החוצה ממערכת השמש",
      "leadInterstellarIn": "{name} הגיע מכוכב אחר והוא נופל פנימה לעבר השמש",
      "distanceSun": "{au} יחידות אסטרונומיות מהשמש",
      "whyApproach": "חולף ליד כדור הארץ ב-{date} במרחק של {ld}× המרחק לירח",
      "size": "{size}",
      "willNotHit": "הוא לא יפגע בכדור הארץ"
    },
    "comet": {
      "lead": "{name} — שביט בלולאה ארוכה סביב השמש",
      "leadPeriodic": "{name} — שביט שחוזר סביב השמש כל {n} שנים",
      "leadInterstellarOut": "{name} — שביט מכוכב אחר, בדרכו החוצה ממערכת השמש",
      "leadInterstellarIn": "{name} — שביט מכוכב אחר, נופל פנימה לעבר השמש",
      "whyPerihelion": "הכי קרוב לשמש ב-{date}",
      "nakedEye": "בהיר מספיק כדי למצוא אותו בלי טלסקופ",
      "faint": "עמום מכדי לראות בלי טלסקופ",
      "distanceSun": "{au} יחידות אסטרונומיות החוצה"
    },
    "oddity": {
      "lead": "{fact}",
      "fallback": "{name} — אחד הדברים המוזרים שאנשים שלחו אל מחוץ לכדור הארץ"
    },
    "site": {
      "lead": "{name} — מקום על הקרקע שעובד עם חלליות",
      "leadKind": "{name} — {a} {kind}",
      "where": "ב{where}",
      "whyDsn": "מדבר עכשיו עם {spacecraft}",
      "whyLaunch": "ושיגור {launch} צפוי {when}",
      "mpc": "הקוד שלו ב-Minor Planet Center הוא {code}",
      "closed": "נסגר ב-{year}",
      "kinds": {
        "pad": "משטח שיגור",
        "dish": "צלחת רדיו",
        "observatory": "מצפה כוכבים",
        "tracking": "תחנת מעקב",
        "launch-site": "אתר שיגור",
        "landing-site": "אתר נחיתה"
      }
    },
    "shower": {
      "lead": "{name} — ממטר מטאורים",
      "peak": "מגיע לשיאו בסביבות {date}",
      "speed": "עם מטאורים שפוגעים באוויר במהירות {n} ק״מ בשנייה",
      "parent": "מהאבק של {parent}"
    },
    "world": {
      "lead": "{name} — עולם במערכת השמש",
      "leadMoon": "{name} הוא הירח של כדור הארץ עצמו",
      "leadSun": "{name} הוא הכוכב במרכז מערכת השמש",
      "distanceKm": "{n} ק״מ משם",
      "whyPhase": "{phase} הלילה",
      "whyRise": "עולה מהמקום שבו אתם נמצאים ב-{time}",
      "distance": "{distance}",
      "diameter": "בערך {n} ק״מ רוחב",
      "leadWhat": "{name} — {what}",
      "what": {
        "pluto": "כוכב לכת ננסי מעבר לנפטון, שנחשב כוכב הלכת התשיעי עד 2006",
        "io": "אחד מארבעת הירחים הגדולים של צדק, והעולם הגעשי ביותר במערכת השמש",
        "europa": "אחד מארבעת הירחים הגדולים של צדק, עם אוקיינוס של מים מלוחים מתחת לקרח שלו",
        "ganymede": "הירח הגדול ביותר של צדק והגדול ביותר במערכת השמש, גדול מכוכב חמה",
        "callisto": "אחד מארבעת הירחים הגדולים של צדק, והגוף המכותש ביותר במערכת השמש",
        "titan": "הירח הגדול ביותר של שבתאי, מתחת לערפל כתום עבה, עם אגמי מתאן; Huygens נחתה עליו ב-2005",
        "enceladus": "ירח קטן וקפוא של שבתאי שהגייזרים שלו מתיזים את האוקיינוס מתחת לקרח שלו אל החלל",
        "triton": "הירח הגדול ביותר של נפטון; הוא מקיף לאחור וכנראה גוף שנלכד מחגורת קוויפר",
        "charon": "הירח הגדול ביותר של פלוטו, חצי מהגודל של פלוטו; שניהם מפנים תמיד את אותם הפנים זה אל זה",
        "phobos": "הגדול מבין שני הירחים של מאדים, סלע מגושם שמתקרב בספירלה אל מאדים ב-1.8 מטר למאה",
        "deimos": "הקטן מבין שני הירחים של מאדים, סלע קטן ומגושם מכוסה מכתשים",
        "mimas": "הירח העגול הפנימי ביותר של שבתאי, שנושא מכתש ברוחב שליש מרוחב הירח עצמו",
        "tethys": "הירח החמישי בגודלו של שבתאי, כמעט קרח מים טהור, שסדוק בבקע ובמכתש ענק",
        "dione": "ירח קפוא של שבתאי שהצד האחורי שלו שזור ברשת של מצוקי קרח בהירים",
        "rhea": "הירח השני בגודלו של שבתאי, כדור שלג מלוכלך וקפוא של קרח וסלע",
        "iapetus": "הירח השלישי בגודלו של שבתאי: צד אחד כהה כמו פחם, והשני בהיר פי עשרה",
        "miranda": "הקטן מבין חמשת הירחים הגדולים של אורנוס, עם קניונים עמוקים עד פי 12 מהגראנד קניון",
        "ariel": "הבהיר והצעיר למראה מבין חמשת הירחים הגדולים של אורנוס, חתוך על ידי עמקי העתקים",
        "umbriel": "הכהה מבין הירחים הגדולים של אורנוס, שמחזיר בערך חמישית מהאור שמגיע אליו",
        "titania": "הירח הגדול ביותר של אורנוס, אפור ניטרלי, סדוק בעמקי העתקים באורך של כמעט 1 600 ק״מ",
        "oberon": "הירח השני בגודלו של אורנוס, כהה, מכותש, ונושא הר בגובה 6 ק״מ"
      }
    }
  },
  "live": {
    "label": "מכדור הארץ עכשיו",
    "km": "ק״מ",
    "light": "האור לוקח",
    "lightYears": "שנות אור",
    "noteFar": "חושב מהמיקום המצויר, בשלוש ספרות. הוא לא מתעדכן ברצף.",
    "note": "חושב מהמסלול המצויר. הספרות האחרונות מראות שהוא נע, לא את מקומו עד קילומטר.",
    "seconds": "{s} שנ׳",
    "minSec": "{min} דק׳ {s} שנ׳",
    "hourMinSec": "{h} ש׳ {min} דק׳ {s} שנ׳",
    "sparkLabel": "מרחק מכדור הארץ",
    "sparkAria": "מרחק מכדור הארץ מ-{from} עד {to}. {closest}",
    "sparkNow": "עכשיו",
    "closest": "הכי קרוב: {date} · {dist}",
    "closestAbout": "הכי קרוב: בערך {date} · {dist}",
    "months": [
      "ינו׳",
      "פבר׳",
      "מרץ",
      "אפר׳",
      "מאי",
      "יוני",
      "יולי",
      "אוג׳",
      "ספט׳",
      "אוק׳",
      "נוב׳",
      "דצמ׳"
    ],
    "shortDate": "{day} {month} {year}",
    "closestTitle": "לכוונן את השעון למעבר הקרוב ביותר הזה",
    "moonDistances": "{n} מרחקי ירח",
    "au": "{n} י״א",
    "sparkNote": "חושב מהמסלול המצויר, נקודה כל שישה ימים.",
    "sparkApprox": "כשהוא קרוב כל כך, התאריך והמרחק משוערים: המשיכה של כדור הארץ מושמטת.",
    "upYears": "במסלול {n} שנים: שוגר {date}",
    "upOneYear": "במסלול שנה אחת: שוגר {date}",
    "upUnderAYear": "במסלול פחות משנה: שוגר {date}",
    "upSinceYear": "שוגר ב-{year}: בערך {n} שנים במסלול",
    "upSinceYearNew": "שוגר ב-{year}",
    "smallBodyHonest": "חושב ממסלולו לאופק בגובה פני הים. להיות מעל האופק זה לא להיות בהיר מספיק כדי לראות: רובם צריכים טלסקופ."
  },
  "crew": {
    "label": "אנשים על הסיפון",
    "count": "{n} אנשים על הסיפון",
    "countOne": "אדם אחד על הסיפון",
    "hint": "{n} על הסיפון",
    "person": "{agency} · {days} ימים בחלל",
    "personNoAgency": "{days} ימים בחלל",
    "dockedLabel": "מעוגנים עכשיו, ומאז מתי",
    "docked": "{port} · {date}",
    "asOf": "נקרא {age} מ-Launch Library 2 (The Space Devs).",
    "stale": "נקרא ב-{date}: ישן מיומיים, ולכן ייתכן שהשתנה.",
    "joined": "השמות הם הצוותים של הרכבים המעוגנים עכשיו.",
    "unmatched": "השמות ברשומה לא תאמו את המספר הזה, ולכן אף אחד לא מוצג.",
    "otherDate": "רשימת הצוות היא של היום. המפה מציגה תאריך אחר, ולכן אף אחד לא מופיע.",
    "waiting": "קורא את רשימת הצוות.",
    "none": "אין רשימת צוות לתחנה הזאת."
  },
  "happened7": {
    "launchesFrom": "מ{place}",
    "reached": "הגיע למסלול",
    "failed": "לא הגיע למסלול",
    "partial": "הגיע למסלול, אבל לא לזה שתוכנן",
    "launchDetail": "{rocket}: {status}, {from}",
    "launchDetailNoPlace": "{rocket}: {status}",
    "cameDown": "ירד ב-{date} (תאריך הדעיכה בקטלוג)",
    "debris": "ו-{n} חתיכות פסולת",
    "debrisOne": "וחתיכת פסולת אחת",
    "showAll": "להציג את כל {n}",
    "showFewer": "להציג פחות",
    "asOf": "השיגורים נקראו {age} מ-Launch Library 2.",
    "stale": "השיגורים נקראו ב-{date}: ישנים מיומיים.",
    "none": "אין שום דבר ברשומה לשבעת הימים האחרונים.",
    "waiting": "קורא מה קרה.",
    "decays": "מה ירד",
    "decaysTitle": "קורא את כל הקטלוג, כ-1.5 MB",
    "decaysNone": "שום דבר שלם לא ירד בשבעת הימים האחרונים.",
    "decaysFailed": "לא הצלחנו לקרוא את הקטלוג.",
    "flyTitle": "לעוף למקום שממנו שוגר",
    "ago": "{age}"
  },
  "oldest": {
    "label": "הכי הרבה זמן למעלה",
    "row": "{years} שנים · שוגר {date}",
    "note": "מטענים וגופי טילים שעדיין במסלול, לפי תאריך שיגור בקטלוג.",
    "showTitle": "להציג אותו על המפה"
  },
  "links": {
    "row": "{words} · {publisher}",
    "title": "פותח את הדף של {publisher} עצמו בלשונית חדשה"
  },
  "language": {
    "title": "שפה",
    "close": "סגירה",
    "listLabel": "שפות",
    "note": "הדף ייטען מחדש בשפה הזאת, באותה תצוגה. כל השפות מלבד אנגלית הן תרגום מכונה שנבדק מול האנגלית.",
    "machineNote": "תורגם במכונה מהמקור באנגלית.",
    "machineEnglish": "המקור באנגלית",
    "machineEnglishTitle": "לפתוח את התצוגה הזאת באנגלית"
  },
  "showMemory": {
    "note": "מה שתבחרו כאן נשמר בדפדפן הזה.",
    "reset": "איפוס הבחירות",
    "resetTitle": "מחזיר את השכבות, הצבעים ושכבת הנתונים למצב ההתחלתי ושוכח את הבחירות"
  },
  "placeKeep": {
    "group": "איפה אתם",
    "change": "לשנות מקום",
    "changeTitle": "עיר, או המקום שהדפדפן אומר שאתם בו",
    "remember": "לזכור את המקום הזה",
    "rememberTitle": "שומר אותו בדפדפן הזה בלבד, בדיוק של 0.1°",
    "forget": "לשכוח את המקום הזה",
    "forgetTitle": "מסיר את המקום ששמור בדפדפן הזה",
    "kept": "נשמר בדפדפן הזה בלבד.",
    "share": "לשתף את המקום הזה",
    "shareTitle": "מעתיק קישור שנושא את המקום הזה בדיוק של 0.1°",
    "copied": "הקישור הועתק. הוא נושא את המקום הזה בדיוק של 0.1°.",
    "copyFailed": "לא הצלחנו להעתיק את הקישור."
  },
  "scale": {
    "least": "כוכבי לכת מצוירים גדולים לפחות פי {n}",
    "one": "{name} מצויר גדול פי {n}",
    "title": "הנקודות רחבות מכוכבי הלכת. לחצו לגודל אמיתי.",
    "trueLine": "גודל אמיתי: {name} ברוחב {px} פיקסלים כאן",
    "trueTitle": "כוכב הלכת הרחב ביותר, כשהנקודות מוסרות. לחצו כדי לצייר אותן שוב."
  },
  "launchChip": {
    "rocket": "שיגור רקטה: {name}",
    "opens": "לחצו לכרטיס שלו",
    "train": "רכבת Starlink חדשה של {n}, מעליכם {when}"
  },
  "firstPass": {
    "title": "המעבר הבא שאפשר לראות",
    "remind": "להזכיר לי",
    "remindTitle": "תזכורת במייל או בהתראה, 15 דקות לפני",
    "show": "להראות לי",
    "showTitle": "פותח את הלילה, עם המעבר בשמיים",
    "notMine": "זו לא העיר שלי",
    "notMineTitle": "בחרו את העיר שלכם לזמנים שלה"
  },
  "welcome": {
    "label": "ביקור ראשון",
    "title": "פעם ראשונה כאן",
    "dots": "כל נקודה היא דבר אמיתי. לחצו על אחת.",
    "move": "גררו כדי לסובב. גללו כדי להתקרב.",
    "moveTouch": "גררו כדי לסובב. צבטו כדי להתקרב.",
    "trips": "מסע מודרך הוא סיפור אחד בכמה דקות.",
    "trip": "מסע מודרך",
    "tripTitle": "מתחיל את המסע הראשון ברשימה",
    "look": "להסתכל מסביב",
    "lookTitle": "מסיר את השורות האלה"
  },
  "opening": {
    "label": "פתיחה",
    "from": "מאת {source}",
    "wait": "מכין את המסע",
    "skip": "מקש כלשהו או לחיצה מדלגים על זה"
  },
  "base": {
    "label": "חזרה לבסיס",
    "title": "חזרה לבסיס: כדור הארץ, עכשיו, בלי שום דבר נבחר",
    "name": "בסיס",
    "trip": "לצאת מהמסע ולחזור לבסיס"
  },
  "exoface": {
    "tag": "הדמיית אמן",
    "measured": "נמדד: {parts}.",
    "estimated": "מוערך: {parts}.",
    "least": "לפחות {n} מסות של כדור הארץ.",
    "radius": "{n} רדיוסים של כדור הארץ",
    "mass": "{n} מסות של כדור הארץ",
    "a": "\u200b",
    "an": "\u200b",
    "yearHours": "{a} שנה בת {n} שעות",
    "yearDays": "{a} שנה בת {n} ימים",
    "yearYears": "הקפה של {n} שנים",
    "join": ", ",
    "missing": "—",
    "surface": "פני השטח מדומיינים.",
    "clouds": "פסגות העננים מדומיינות.",
    "nothingMeasured": "שום דבר כאן לא נמדד.",
    "whole": "כל העולם מדומיין.",
    "imaginedName": "עולם מדומיין מס׳ {n}",
    "another": "עולם אחר",
    "back": "חזרה למפה",
    "stageLabel": "עולם מדומיין",
    "why": "מצויר כ{cls}, {climate}: חושב, לא נראה.",
    "whyGiant": "מצויר כ{cls}: חושב מהגודל שלו, לא נראה.",
    "cls": {
      "rock": "עולם סלעי",
      "superEarth": "סופר-ארץ",
      "water": "עולם מים",
      "miniNeptune": "מיני-נפטון",
      "iceGiant": "ענק קרח",
      "gasGiant": "ענק גזים"
    },
    "climate": {
      "lava": "מותך תחת הכוכב שלו",
      "desert": "חם ויבש",
      "temperate": "מתון מספיק לימות",
      "snowball": "קפוא לגמרי",
      "eyeball": "צד אחד תמיד אל הכוכב שלו"
    }
  },
  "deep": {
    "inside": "בתוך {parent}",
    "companion": "בן לוויה של {parent}",
    "kinds": {
      "HII": "ערפילית פליטה",
      "PN": "ערפילית פלנטרית",
      "SNR": "שריד סופרנובה",
      "RfN": "ערפילית החזר",
      "DrkN": "ערפילית אפלה",
      "GCl": "צביר כדורי"
    },
    "back": "חזרה אל {parent}",
    "backTitle": "לעוף החוצה אל {parent} שמסביבו"
  },
  "deepHelix": {
    "card": {
      "helix": "האור שלה נלקח מהתצלום של ESO, הצורה שלה מ-O’Dell, McCullough ו-Meixner (2004): דיסק פנימי נטוי ב-23° וטבעת חיצונית נטויה ב-53°. הגושים ממוקמים במרחקים שנמדדו. עדיין לא נבדקה על ידי אסטרונום."
    },
    "how": "Hubble וטלסקופים על הקרקע מראים שתי אליפסות, 499″ על 459″ ו-742″ על 446″. כשקוראים אותן כעיגולים הנראים בשיפוע, הן שתי טבעות נטויות ב-23° וב-53°, והמהירויות של הגושים לעברנו ומאיתנו אומרות איזה צד של כל אחת קרוב יותר (O’Dell, McCullough ו-Meixner 2004)."
  },
  "deepLmc": {
    "card": {
      "lmc": "המודל הזה נבנה מהתצלום שלו ומהספירות של Gaia של הכוכבים שלו עצמו, נטוי כפי שנמדד."
    },
    "rows": {
      "dso-lmc": [
        [
          "העומק של הכוכבים שלו",
          "לא נמדד כוכב אחרי כוכב: במרחק הזה הפרלקסה של כוכב קטנה מדי. המודל מפזר את הכוכבים שלו לאורך העובי הידוע של הדיסק."
        ],
        [
          "בדיקה",
          "המודל הזה עדיין לא נבדק על ידי אסטרונום."
        ]
      ],
      "dso-tarantula-nebula": [
        [
          "עומק בתוך ה-LMC",
          "לא נמדד: היא מצוירת במרחק של ה-LMC בכיוון שלה עצמה. על הדיסק הנטוי היא עשויה להיות קרובה יותר בכ-2 000 שנות אור."
        ],
        [
          "בדיקה",
          "המודל הזה עדיין לא נבדק על ידי אסטרונום."
        ]
      ]
    }
  },
  "deepGalaxy": {},
  "deepCosmos": {
    "horizon": "קצה היקום הנצפה",
    "horizonNow": "בערך {n} מיליארד שנות אור משם עכשיו",
    "horizonWhy": "האור שלו יצא לדרך לפני {age} מיליארד שנים; החלל נמתח מאז",
    "edge": "{n} מיליארד שנות אור: מעבר לכל מה שאנחנו יכולים לראות",
    "edgeWhy": "היקום הנצפה נגמר במרחק של כ-{h} מיליארד שנות אור.",
    "edgeNothing": "שום דבר שנמדד לא נמצא כאן בחוץ: הרצועה הזאת היא איור.",
    "cmbTitle": "האור הקדום ביותר, כפי שהשמיים שלנו מראים אותו",
    "cmbWhen": "הוא יצא כ-{k} שנים אחרי המפץ הגדול",
    "cmbPainted": "צבוע בתוך הכדור שממנו יצא: איור",
    "cmbElse": "מכל מקום אחר, המפה שונה",
    "cmbCold": "−{n} µK",
    "cmbMid": "ממוצע {t} K",
    "cmbWarm": "+{n} µK",
    "cmbSay": "סולם צבעים: כחול עד {n} מיליונית מעלה קר יותר מ-{t} קלווין, כתום עד {n} חם יותר",
    "cmbSource": "מפת תשע השנים של WMAP, NASA",
    "desiTitle": "גלקסיות DESI DR1, אחת מכל {k} · CC BY 4.0",
    "desiSky": "רק {p} % מהשמיים, בתוך קו המתאר; השאר לא נצפה",
    "desiKey": "כחול: גלקסיות בהירות · כתום: אדומות, רחוקות יותר",
    "desiSay": "גלקסיות מגרסת הנתונים הראשונה של DESI (מכשיר ספקטרוסקופי לאנרגיה אפלה), CC BY 4.0: {n} נקודות, אחת מכל {k} מהגלקסיות הבהירות והאדומות הזוהרות שלו עם היסט לאדום אמין, כל אחת במרחקה הנע־יחד לפי Planck 2018. הנקודות הכחלחלות־לבנות הן הגלקסיות הבהירות, הכתומות הן האדומות הזוהרות, הרחוקות יותר: הצבע מסמן את המדגם, לא את צבע הגלקסיה. DESI צפה בכ־{sq} מעלות רבועות, {p} % מהשמיים, בתוך קו המתאר המצויר. מחוצה לו לא נצפה דבר, ואין פירוש הדבר שהוא ריק."
  },
  "deepOrion": {
    "card": {
      "orion": "שכבה דקה וזוהרת של גז על הפנים הקרובות של ענן אפל, מוארת על ידי כוכבי הטרפז. האור שלה נלקח מהתצלום של ESO והצורה שלה משוחזרת לפי Wen ו-O’Dell (1995) ו-O’Dell (2001), כשהטרפז נמצא כ-0.65 שנות אור לפני השכבה. עדיין לא נבדקה על ידי אסטרונום."
    },
    "rows": {
      "dso-m42": [
        [
          "הצורה שלה בעומק",
          "משוחזר. ליד הטרפז הוא נמדד: השכבה הזוהרת נמצאת כ-0.65 שנות אור מאחורי הכוכב הבהיר ביותר שלה. רחוק יותר העומק עוקב אחרי התמונה שפורסמה של קערה שנפתחת לעברנו, לא אחרי מדידה."
        ],
        [
          "מאחוריה",
          "הענן המולקולרי האפל שממנו הערפילית נחצבה. כשרואים מאחור, הערפילית מוסתרת בו."
        ],
        [
          "בדיקה",
          "המודל הזה עדיין לא נבדק על ידי אסטרונום."
        ]
      ],
      "dso-m43": [
        [
          "הצורה שלה בעומק",
          "משוחזרת: חלל קטן יותר על אותו ענן, מואר על ידי הכוכב NU Orionis. העומק שלה לא נמדד."
        ],
        [
          "בדיקה",
          "המודל הזה עדיין לא נבדק על ידי אסטרונום."
        ]
      ]
    },
    "how": "הזוהר של הערפילית בא משכבה דקה שבה האור של הכוכב הבהיר ביותר בטרפז אוכל לתוך ענן אפל. Wen ו-O’Dell (1995) מיפו כמה רחוק השכבה הזאת נמצאת מאחורי הכוכב לפי כמה היא בהירה, כי חלק קרוב יותר ממנה מקבל יותר אור."
  },
  "r12Truth": {
    "here": "בכרטיס הזה",
    "words": "המילים, בכל מקום",
    "terms": "מילים בכרטיס הזה",
    "rows": {
      "where": "איפה הוא",
      "drawnNow": "מצויר עכשיו",
      "drawn": "מה מצויר",
      "photo": "צילום",
      "filters": "מסננים",
      "colours": "צבעים",
      "taken": "צולם",
      "released": "פורסם",
      "sky": "השמיים המוצגים",
      "survey": "סקר של",
      "look": "מראה"
    },
    "span": "{a} עד {b}",
    "notPublished": "התאריך לא פורסם",
    "position": {
      "measured": "חושב מנתוני המפרסם, שגילם צוין",
      "inferred": "ממודל קדימה מנתונים ישנים יותר או מהפיזיקה",
      "illustrative": "מצויר כדי להראות את הרעיון, לא נמדד",
      "sample": "נתוני דגימה מובנים, לא חיים"
    },
    "drawn": {
      "photograph": "אור אמיתי, מצולם מהצד שלנו",
      "reconstruction": "צורה תלת-ממדית ממחקר שפורסם",
      "model": "מודל של הסוג שלו, לא הכוכבים שלו עצמו",
      "catalogue": "מיקומים שסקר מדד",
      "illustration": "מצויר כדי להראות את הסוג שלו, לא אותו"
    },
    "colours": {
      "broadband": "מסנני צבע רחבים",
      "mixed": "מסנני צבע ומימן",
      "narrowband": "גזים ממופים לצבעים",
      "unstated": "לא צוין"
    },
    "falseColour": "{band}, צבע מלאכותי",
    "glossary": [
      {
        "term": "פרסק",
        "match": [
          "kpc"
        ],
        "say": "בערך 3.26 שנות אור: המרחק שממנו המרחק בין כדור הארץ לשמש היה נראה ברוחב שנייה קשת אחת. במאמרים כותבים pc, ו-kpc לאלף."
      },
      {
        "term": "מיליון שנות אור",
        "match": [
          "מיליון שנים"
        ],
        "say": "מיליון שנות אור, נכתב Mly. אנדרומדה, הגלקסיה הגדולה הקרובה ביותר, נמצאת במרחק של כ-2.5 מיליון."
      },
      {
        "term": "מיליארד שנות אור",
        "match": [
          "מיליארד שנים"
        ],
        "say": "אלף מיליון שנות אור, נכתב Gly. קצה מה שאנחנו יכולים לראות נמצא עכשיו במרחק של כ-46 מיליארד שנות אור."
      },
      {
        "term": "זמן מבט לאחור",
        "match": [
          "האור שלו יצא"
        ],
        "say": "כמה זמן עבר מאז שהאור שאנחנו רואים יצא ממשהו. מגלקסיות רחוקות מדובר במיליארדי שנים: אנחנו רואים אותן כפי שהיו אז."
      },
      {
        "term": "מרחק נלווה",
        "match": [
          "נלווה",
          "מיליארד שנות אור"
        ],
        "say": "כמה רחוק משהו נמצא עכשיו, כשסופרים כמה החלל נמתח מאז שהאור שלו יצא. הרחק החוצה זה יותר ממה שזמן הנסיעה של האור מרמז."
      }
    ],
    "termLine": "{term}: {say}",
    "lookWord": "מראה {mode}"
  },
  "r12Sun": {
    "image": "החצי של השמש שפנה אל כדור הארץ הוא התמונה של Solar Dynamics Observatory שצולמה ב-{time} UTC ב-{date}, מסובבת עם השמש מאז: אור אולטרה-סגול קיצוני ב-{wl} אנגסטרם מגז בחום של כמעט מיליון מעלות בלולאות מעל פני השטח, בצבע המלאכותי של SDO ומצויר בהיר יותר. הצד הרחוק, שהיא לא ראתה, מצויר ממודל באותו צבע מלאכותי, והשניים מעורבבים היכן שהם נפגשים. זו תמונת עיון, לא לשימוש מדעי. באדיבות NASA/SDO וצוותי המדע של AIA, EVE ו-HMI.",
    "loops": "הלולאות הזהובות מעל {n} מהאזורים הפעילים של היום הן להמחשה: המקומות שלהן הם של NOAA, הצורות, הגבהים והמספר שלהן לא. במראה נמדד הן מוסרות.",
    "loopsOne": "הלולאות הזהובות מעל אחד מהאזורים הפעילים של היום הן להמחשה: המקום הוא של NOAA, הצורות, הגבהים והמספר לא. במראה נמדד הן מוסרות.",
    "none": "לא הצלחנו לקרוא שום תמונה של השמש של היום, ולכן הדיסק כולו מצויר."
  },
  "r12Nearby": {
    "castShadows": "הצללים שלו מוטלים לפי הגבהים של הקרקע עצמה, מ-{title}, היכן שהשמש נמצאת עכשיו ובקנה מידה אמיתי: נמדד, גובה אחד כל 670 מ׳ במקרה הטוב, ולכן מכתש קטן מכשני קילומטרים בערך לא מטיל צל.",
    "sunriseModelled": "הצבע שלו בזריחה ובשקיעה ממודל: אור שמש שהאדים בגלל האוויר שהוא החליק עליו, פיזור ריילי בלבד."
  },
  "r12Giants": {
    "spot": "חוץ מאחד: הכתם האדום הגדול ממוקם באורך {l2}° במערכת II, מועבר מהמקום שבו צוות JUPOS והאגודה האסטרונומית הבריטית מדדו אותו ב-{date} ({at}°) בקצב {rate}° בחודש, האמצע בין שני הסחפים שהם מדדו באותה שנה ({lo} ו-{hi}), כך שעד עכשיו הוא עשוי להיות {pm}° לכל צד. המפה מסובבת כדי להציב אותו שם, והעננים האחרים שלה מסתובבים איתו.",
    "rings": {
      "uranus": "הטבעות שלו נמצאות במרחקים שנמדדו וכהות כפי שהן: החלקיקים שלהן מחזירים בערך 1.5 % מהאור, חלק משלושים ממה שהעננים שלו מחזירים, ולכן מול כוכב הלכת הן חוטים כהים; הן מצוירות רחבות פי 10 ממה שהן כדי שיהיו נראות, והחשיפה העמוקה מגבירה אותן פי 4, כפי שחשיפה ארוכה עושה",
      "jupiter": "הטבעת הקלושה שלו נמצאת במרחקים ובעומקים האופטיים שגיליון הנתונים של NASA נותן: ההילה והטבעת הראשית, אבק וגרגירים כהים שעוצרים כמה מיליונית מהאור; שתי טבעות הגוסמר הקלושות יותר שמעבר להן לא מצוירות. מצד השמש היא כמעט כלום; כשהשמש מאחוריה האבק זורק אור קדימה והיא נראית, כפי שנראתה ל-Galileo ול-New Horizons מצד הלילה. כדי שתיראה בכלל היא מצוירת בהירה פי 8 000 ממה שהיא בחשיפת מצלמה ופי 40 000 בחשיפה עמוקה; בחשיפת עין היא לא מצוירת, וכך היא הייתה נראית, וגם לא באיכות הנמוכה ביותר. ההילה בעובי של כ-10 000 ק״מ ומצוירת שטוחה, לא בהירה יותר ממה שהעובי שלה מאפשר; איך ההילה דועכת פנימה והטבעת הראשית מעמיקה לעבר הקצה החיצוני החד שלה, כמה מהאור הוא של האבק, כמה קדימה הוא זורק אותו, הצבע האדמדם של הטבעת והבהירות המרבית שבה היא מצוירת הם להמחשה"
    }
  },
  "r12Plumes": {
    "line": "עמודי אדים מצוירים כפי שנראו: {list}.",
    "item": "{name}, בגובה של כ-{km} ק״מ ({by}, {when})",
    "jets": "הסילונים של ארבעת פסי הנמר, בגובה של לפחות {km} ק״מ ({by}, {when})",
    "truth": "המקומות והגבהים שלהם נמדדו; הקשתות של הגרגירים הן מודל, והאור שלהם נמתח כדי שאפשר יהיה לראות אותם. ייתכן שהם לא מתפרצים עכשיו.",
    "stripes": "הפסים מצוירים ישרים ממרכזי האתרים ומהאורכים שלהם במילון המקומות, והמקומות של 101 הסילונים לאורכם הם מודל.",
    "column": "הם עמודים כהים שהרוח נשאה מערבה בראשיהם; עד כמה עמוד רחב לא ידוע, והוא מצויר צר.",
    "hot": "הנקודות הכתומות בצד הלילה הן נקודות חמות שבהן לבה זוהרת ({list}): המקומות שלהן נמדדו, הבהירות שלהן לא.",
    "film": "במראה קולנועי הגרגירים עפים בקשתות שלהם מהר פי {k} מהשעון.",
    "still": "הם מוחזקים נייחים, כמו במראה נמדד או בתנועה מופחתת.",
    "review": "עדיין לא נבדק על ידי אסטרונום.",
    "span": "{a} עד {b}"
  },
  "r12Clusters": {
    "rows": {},
    "templates": {
      "starsLabel": "הכוכבים שלו",
      "lightLabel": "האור שלהם",
      "depthLabel": "העומק שלהם",
      "reviewLabel": "בדיקה",
      "globularStars": "מודל של הסוג שלו, לא הכוכבים שלו עצמו: {n} כוכבים בהירים מנקודת הפנייה, ממוקמים לפי הפרופיל של King עם רדיוס הליבה של Harris ({rc} שנות אור) ורדיוס הגאות ({rt}). המספר, הבהירות והצבעים שלהם הם מודל.",
      "globularLight": "יחד בערך {pct}% מהאור של הצביר (בהירות מוחלטת {mv}); הכוכבים העמומים שאף נקודה לא מייצגת הם הזוהר. מצויר עד בהירות 10, כפי שחשיפה של מצלמה מראה אותו.",
      "globularReal": "הכוכבים שלו עצמו: {n} הבהירים ביותר מבין {of} החברים ש-Gaia מדד (Vasiliev ו-Baumgardt 2021, הסתברות חברות של לפחות {p}, בתוך רדיוס הגאות), מצוירים עד בהירות 10 כפי שחשיפת מצלמה מראה אותם. נמדד: מקומם בשמיים, בהירותם וצבעם. Gaia אינו מפריד את המרכז הצפוף, ולכן חסרים שם כוכבים; ההילה מייצגת אותם.",
      "globularRealDepth": "ממודל: כמה רחוק כל כוכב לפני מרכז הצביר או מאחוריו. Gaia אינו יכול למדוד זאת במרחק הזה, ולכן העומק נשלף מהפרופיל של King עם רדיוס הליבה של Harris ({rc} שנות אור) ורדיוס הגאות ({rt}). הבהירות המוחלטת משתמשת במרחק של המפה ובהאדמה של Harris; הצבעים מקורבים.",
      "openStars": "{n} חברים מ-Gaia (Hunt ו-Reffert 2023, {name}), לכל אחד הסתברות חברות של לפחות {p}, בתוך רדיוס הגאות שלו. מצוירים עד בהירות 10, כפי שחשיפה של מצלמה מראה אותם.",
      "openStarsHyg": "{n} חברים מ-Gaia (Hunt ו-Reffert 2023, {name}), לכל אחד הסתברות חברות של לפחות {p}, בתוך רדיוס הגאות שלו; {h} בהירים יותר הם כוכבי הקטלוג של המפה עצמה. מצוירים עד בהירות 10, כפי שחשיפה של מצלמה מראה אותם.",
      "openDepthSome": "{m} ממוקמים לפי הפרלקסה שלהם עצמם; ה-{k} האחרים במרחק הצביר, והעומק שלהם בתוכו ממודל.",
      "openDepthNone": "הכיוונים שלהם נמדדו; העומק שלהם בתוך הצביר ממודל, כי במרחק הזה הפרלקסה של כוכב אחד לא מדויקת מספיק.",
      "review": "המודל הזה עדיין לא נבדק על ידי אסטרונום."
    }
  },
  "a45": {
    "farNote": "כמה רחוק הוא עכשיו ({how}), מההסחה לאדום שלו של {z} בקוסמולוגיה של Planck 2018",
    "comoving": "מרחק נלווה",
    "pulsarDistance": [
      "מהפרלקסה של הפולסר עצמו",
      "המרחק של הצביר הכדורי, שריד הסופרנובה או האובייקט האחר שהוא שייך אליו",
      "הערכה של מודל מאות הרדיו (המודל YMW16 של האלקטרונים החופשיים בגלקסיה), לא מדידה: היא יכולה לסטות בהרבה"
    ],
    "shape": {
      "galaxy": "סימן במרחק שההסחה לאדום שלה נותנת; גלקסיה רחוקה כל כך היא כמה פיקסלים ברוחב לכל היותר, ולכן הצורה שלה לא מצוירת",
      "browndwarf": "טבעת במרחק שנמדד; ננס חום הוא נקודה בקנה המידה הזה ופולט כמעט אפס אור נראה",
      "whitedwarf": "טבעת במרחק שנמדד; הננס הלבן עצמו הוא נקודה בקנה המידה הזה",
      "cluster": "סימן במרכז קרני ה-X של הצביר; הגלקסיות החברות מצוירות רק עבור Virgo, Coma, Fornax ו-Perseus (שלב הקבוצה המקומית)"
    },
    "quasarZ7": "קוואזר שנראה כפי שהיה כ-{age} מיליון שנים אחרי המפץ הגדול: אחד מ-{n} הידועים מעבר להסחה לאדום 7.",
    "unplaced": {
      "unnamed": "כוכב HYG {id}",
      "lead": "{name} — כוכב בכיוון שאליו מסתכלים; איש לא מדד כמה רחוק הוא",
      "leadColour": "{name} — כוכב {a} {colour} בכיוון שאליו מסתכלים; איש לא מדד כמה רחוק הוא",
      "note": "מצויר על השמיים ובשום מקום בחלל, כי מקום צריך מרחק.",
      "cite": "HYG Stellar Database v4.4 (CC BY-SA 4.0): כיוון ובהירות בלבד"
    }
  },
  "r12Far": {
    "quasar": {
      "shape": "נקודה בהירה היכן שההסחה לאדום שלו מציבה אותו, עם טבעת שמסמנת את המקום; הדיסק והסילון שלו קטנים מדי בהרבה מכדי לצייר",
      "host": "גלקסיית האם שלו מצוירת קלושה ועגולה בגודל הזוויתי שהמקור נותן, {size} שניות קשת ברוחב כשרואים מכאן; באמת זה כ-{ly} שנות אור. השיטוח והשיפוע שלה לא מצוירים.",
      "point": "המקור לא נותן גודל לגלקסיית האם שלו, ולכן שום גודל לא מצויר."
    },
    "cluster": {
      "members": "{n} גלקסיות חברות מ-{catalogue}; {own} מהן נמצאות במרחקים שנמדדו אחת אחת.",
      "membersNoOwn": "{n} גלקסיות חברות מ-{catalogue}.",
      "distanceSbf": "הצביר נמצא במרחק {mpc} מגה-פרסק ({mly} מיליון שנות אור), ממוצע של מרחקים שנמצאו משינויים בבהירות פני השטח.",
      "distanceZ": "הצביר נמצא במרחק {mly} מיליון שנות אור: ההסחה לאדום הממוצעת של חבריו ({z}), מועברת למרחק נלווה בקוסמולוגיה האחת של המפה.",
      "depthMeasured": "גלקסיה בלי מרחק משלה מפוזרת בעומק לפי הפיזור שנמדד של הצביר, {rms} מגה-פרסק; ההצבה הזאת היא מודל.",
      "depthModelled": "לאף גלקסיה כאן אין מרחק משלה, ולכן הן מפוזרות בעומק רחב כמו שהן מפוזרות על פני השמיים, כאילו הצביר עגול; ההצבה הזאת היא מודל.",
      "size": "כל גלקסיה רחבה כפי שרדיוס חצי האור שלה בקטלוג אומר, מצוירת כצורה עגולה בהירה במרכזה; השיטוח והשיפוע שלה לא מצוירים."
    }
  },
  "deepRing": {
    "card": {
      "m57": "האור שלה נלקח מהתצלום של Hubble, הצורה שלה מ-O’Dell, Ferland, Henney ו-Peimbert (2013): טבעת עבה נטויה ב-13.5°, הנראית כמעט לאורך הציר שלה, והגז הכחלחל יותר של האמצע שלה מצויר מגיע לעברנו וממנו. הצבעים שלה הם של התצלום, שצולם דרך מסננים צרים. עדיין לא נבדקה על ידי אסטרונום.",
      "m27": "האור שלה נלקח מהתצלום של NOIRLab, מוצג בגוונים של הגזים עצמם; הצורה שלה שחזור: המותן הבהיר טבעת עבה שנראית כמעט מהקצה, האוזניים העמומות יותר הן הפיקות שלה, לפי המהירויות של הקליפות ש-Meaburn ואחרים (2005) מדדו. עדיין לא נבדקה על ידי אסטרונום.",
      "southern-ring": "האור שלה נלקח מהתצלום האינפרא-אדום של Webb; הצורה שלה עוקבת אחרי Kastner ואחרים (2024) ו-De Marco ואחרים (2022): טבעת הנראית כמעט לאורך הציר שלה, בועה דרכה והילה מולקולרית סביב שתיהן. עדיין לא נבדקה על ידי אסטרונום."
    },
    "rows": {
      "dso-m57": [
        [
          "המרחק שלה",
          "פרלקסה (Gaia DR3) של הכוכב המרכזי שלה, Gaia DR3 2090486618786534784: 1.270 ± 0.044 מילי-שנייה קשת, כ-2 570 שנות אור (2 480 עד 2 660)."
        ],
        [
          "הצורה שלה בעומק",
          "משוחזרת. הגודל של הטבעת בשמיים, השיפוע של הציר הארוך שלה ואיזה קצה קרוב יותר נמדדו. העובי שלה והצורה של הגז באמצע שלה לא: הם מצוירים כאיור."
        ],
        [
          "בדיקה",
          "המודל הזה עדיין לא נבדק על ידי אסטרונום."
        ]
      ],
      "dso-m27": [
        [
          "הצורה שלה בעומק",
          "משוחזרת. הגודל שלה, הזווית שלה בשמיים והמהירויות של הקליפות שלה נמדדו; שהמותן הוא טבעת הנראית כמעט מהקצה, ואיך האוזניים שלה מגיעות לעברנו וממנו, היא הקריאה הרגילה של ערפילית במראה כזה, מצוירת כאיור."
        ],
        [
          "הצבעים שלה",
          "הגוונים של הגזים עצמם, ממסנני התצלום הצרים: חמצן טורקיז, מימן וגופרית אדום. עד כמה כל אחד מוצג היא בחירה שלנו."
        ],
        [
          "בדיקה",
          "המודל הזה עדיין לא נבדק על ידי אסטרונום."
        ]
      ],
      "dso-southern-ring-nebula": [
        [
          "הצורה שלה בעומק",
          "משוחזרת. שהטבעת הבהירה שלה נראית 15 עד 30° מהציר שלה נמדד (Kastner ואחרים, 2024); איזה צד קרוב יותר, העובי של הטבעת והאורך של הבועה הם להמחשה."
        ],
        [
          "הצבעים שלה",
          "אור אינפרא-אדום שאף עין לא רואה, שיוצרי התמונות של Webb נתנו לו צבעים."
        ],
        [
          "בדיקה",
          "המודל הזה עדיין לא נבדק על ידי אסטרונום."
        ]
      ]
    },
    "how": "התמונות של Hubble בצבעי אור בודדים, עם מהירויות הגז שנמדדו לאורך הערפילית, מראות טבעת עבה כמעט מהחזית: הציר הארוך שלה נטוי ב-13.5°, והקצה הצפון-מזרחי שלה קרוב אלינו יותר. גז מהיר יותר ממלא את האמצע שלה ונמתח לעברנו וממנו לאורך קו הראייה שלנו (O’Dell, Ferland, Henney ו-Peimbert 2013)."
  },
  "r12Dust": {
    "card": {
      "crab": "כלוב של חוטים סביב הזוהר של רוח הפולסר, על קו המתאר ש-Martin, Milisavljevic ו-Drissen מדדו (2021). המקום של כל חוט ממודל, והצבעים הולכים לפי התמונה בצבע מלאכותי של Hubble. עדיין לא נבדקה על ידי אסטרונום.",
      "veil": "האור שלה נלקח מהתצלום של NOIRLab, בצבע מלאכותי, שנישא על כדור דק ברוחב 37 פרסק (Fesen ואחרים, 2018): החוטים הם השפה שלו הנראית מהקצה. עדיין לא נבדקה על ידי אסטרונום.",
      "horsehead": "החשכה שלה נקראת מהתצלום של NOIRLab: אבק לפני הגז הזוהר של IC 434, שסופג ומאדים את מה שמאחוריו ולא פולט אור. עדיין לא נבדקה על ידי אסטרונום.",
      "coalsack": "החשכה שלה נקראת משביל החלב שסביבה: ענן אבק במרחק של כ-590 שנות אור שמעמעם ומאדים את הכוכבים שמאחוריו. קו המתאר שלה מדוד, והעומק שלה ממודל. עדיין לא נבדקה על ידי אסטרונום.",
      "m78": "האור שלה הוא התצלום של NOIRLab: אבק שמפזר את האור הכחול של הכוכב שלפניו, על פני ענן אפל. העומק שלה משוחזר. עדיין לא נבדקה על ידי אסטרונום.",
      "iris": "האור שלה הוא התצלום של NOIRLab: אבק שמפזר את האור של הכוכב הצעיר HD 200775 בחלל של הענן שלו. העומק שלה משוחזר. עדיין לא נבדקה על ידי אסטרונום.",
      "m45": "האור שלה הוא התצלום של NOIRLab: ענן אבק שסוחף דרך הצביר, ממש לפני הכוכבים שלו, ומפזר את האור הכחול שלהם (Ritchey ואחרים, 2006). העומק שלה משוחזר. עדיין לא נבדקה על ידי אסטרונום."
    },
    "rows": {
      "dso-m1": [["הצורה שלה","קו מתאר מדוד עם חוטים ממודלים. לאורך הציר של הפולסר אין גז רחוק יותר מ-2 פרסק מהמרכז ואין גז קרוב יותר מחצי פרסק; המותן צרה ושתי אונות בולטות (Martin ואחרים, 2021). החוטים יוצרים חלת דבש בגודל שנמדד, אבל המקום שבו כל אחד מצויר ממודל."],["רוח הפולסר","טבעות מדודות, סילונים ממודלים. שתי טבעות של קרני רנטגן מקיפות את הפולסר; הפנימית ברוחב שנת אור אחת, והן נטויות 63 מעלות מקו הראייה שלנו. הגז עוזב אותן בחצי ממהירות האור, ולכן הצד שנע לכיוון הצופה בהיר יותר (Ng ו-Romani, 2004 ו-2008). האורך של הסילונים ממודל."],["הצבעים שלה","להמחשה. החוטים והזוהר לוקחים את הצבעים שלהם מהתמונה בצבע מלאכותי של Hubble, באותו מקום בשמיים. רוח הפולסר היא אור בקרני רנטגן, שאף עין לא רואה, והיא מצוירת בכחול-סגול."],["על השעון","הכוכב נראה מתפוצץ בשנת 1054, והענן גדל בערך בעשירית האחוז בשנה (נמדד). המודל גדל עם השעון של האפליקציה החל מ-1054; איך הגדילה השתנתה לאורך המאות ממודל."],["בדיקה","המודל הזה עדיין לא נבדק על ידי אסטרונום."]],
      "dso-veil-nebula": [
        [
          "הצורה שלה בעומק",
          "משוחזרת: כדור ברוחב 37 פרסק, הגודל והמרחק ש-Fesen ואחרים (2018) מדדו. העובי של הקליפה להמחשה."
        ],
        [
          "הצבעים שלה",
          "צבע מלאכותי: המסננים הצרים של התצלום לחמצן, גופרית ומימן, ממופים לצבעים על ידי יוצר התמונה."
        ],
        [
          "בדיקה",
          "המודל הזה עדיין לא נבדק על ידי אסטרונום."
        ]
      ],
      "dso-horsehead-nebula": [
        [
          "הצורה שלה בעומק",
          "משוחזרת. האבק נמצא לפני הגז הזוהר של IC 434, כפי שנצפה; כמה רחוק לפניו, וכמה הוא עבה, הם להמחשה."
        ],
        [
          "מה האבק עושה",
          "הוא רק סופג: הכוכבים והזוהר שמאחוריו מעומעמים, ויותר בכחול מאשר באדום, ולכן הם נראים אדומים יותר. הוא לא פולט אור משלו."
        ],
        [
          "בדיקה",
          "המודל הזה עדיין לא נבדק על ידי אסטרונום."
        ]
      ],
      "dso-coalsack": [["קו המתאר והעומק שלה","קו המתאר נמדד על מפת שביל החלב שמצוירת כאן (NASA, מספירות הכוכבים של Gaia): אזור חשוך אחד של בערך 7 על 4 מעלות. כתמים חשוכים לידו הם עננים אחרים והם לא מצוירים. העומק ממודל: שכבה דקה ולא חלקה במרחק אחד."],["כמה היא חשוכה","נקרא לפי כמה שביל החלב כהה כאן יותר מאשר באותו מרחק מקו האמצע שלו בקרבת מקום. זו הערכה, והיא נמוכה ממה שמפות אינפרא-אדום נותנות, כי כוכבים שלפני הענן מוסיפים את האור שלהם."],["מה האבק עושה","הוא רק סופג: הכוכבים שמאחוריו מעומעמים ומאדימים. כוכבים שלפניו לא. חלק מהחשכה בצפון-מזרח הוא ענן שני הרחק מאחור, מצויר כאן במרחק הקרוב."],["בדיקה","המודל הזה עדיין לא נבדק על ידי אסטרונום."]],
      "dso-m78": [
        [
          "הצורה שלה בעומק",
          "משוחזרת: האבק המואר כיריעה עם הכוכב שלו לפניה וענן אפל מאחוריה. העומקים להמחשה."
        ],
        [
          "מצד אחר",
          "ממודל: אבק מפזר יותר אור קדימה מאשר הצידה, ולכן מצד אחר אותו אבק נראה בהיר יותר או עמום יותר."
        ],
        [
          "בדיקה",
          "המודל הזה עדיין לא נבדק על ידי אסטרונום."
        ]
      ],
      "dso-iris-nebula": [
        [
          "הצורה שלה בעומק",
          "משוחזרת: הקירות המוארים כיריעה עם הכוכב לפניה וענן אפל מאחוריה. העומקים להמחשה."
        ],
        [
          "מצד אחר",
          "ממודל: אבק מפזר יותר אור קדימה מאשר הצידה, ולכן מצד אחר אותו אבק נראה בהיר יותר או עמום יותר."
        ],
        [
          "בדיקה",
          "המודל הזה עדיין לא נבדק על ידי אסטרונום."
        ]
      ],
      "dso-m45": [
        [
          "הצורה שלו בעומק",
          "משוחזרת. הגז נמצא לפני הכוכבים, כפי שהאור שלהם מראה; כמה רחוק לפניהם וכמה האבק עבה הם להמחשה, והעומקים של הכוכבים עצמם בתוך הצביר הם מודל קבוע, לא נמדדו."
        ],
        [
          "מה האבק עושה",
          "הוא מפזר את האור של הכוכבים, את הכחול יותר מכול, ולכן הוא זוהר בכחול סביב הבהירים שבהם, Merope ו-Maia יותר מכולם. זה ענן חולף, לא מה שהכוכבים נולדו ממנו."
        ],
        [
          "בדיקה",
          "המודל הזה עדיין לא נבדק על ידי אסטרונום."
        ]
      ]
    },
    "how": "הגז של השריד עף החוצה במהירות קבועה, ולכן המהירות שלו לעברנו או ממנו אומרת כמה רחוק לפני המרכז או מאחוריו הוא נמצא. Martin, Milisavljevic ו-Drissen (2021) הפכו 310 000 ספקטרום של Crab לצורה שלו בדרך הזאת."
  },
  "r12Navigate": {
    "chainLabel": "איפה הוא",
    "chainTitle": "לעוף אל {name}",
    "milkyWay": "שביל החלב",
    "outside": "מחוץ לשביל החלב",
    "the": [
      "השמש",
      "הירח",
      "שביל החלב"
    ],
    "theWord": "\u200b",
    "backParent": "חזרה אל {parent}",
    "backParentTitle": "לעוף החוצה אל {parent}",
    "legendTitle": "לפתוח את המקרא: מה כל אחת מהמילים האלה אומרת",
    "label": "איפה אתם",
    "title": "איפה המצלמה על הסולם, מכדור הארץ ועד הקבוצה המקומית",
    "back": "חזרה",
    "backTo": "חזרה אל {name}",
    "sep": "‹",
    "rungs": {
      "earth": "כדור הארץ",
      "sun": "מערכת השמש",
      "stellar": "כוכבים קרובים",
      "galaxy": "שביל החלב",
      "local-group": "הקבוצה המקומית"
    },
    "beyond": "מעבר לקבוצה המקומית",
    "notes": {
      "sun": "מואץ: השמש במרחק {distance}",
      "stellar": "מואץ: הכוכב הקרוב ביותר במרחק {distance}",
      "galaxy": "מואץ: מרכז הגלקסיה שלנו במרחק {distance}",
      "local-group": "מואץ: אנדרומדה במרחק {distance}"
    }
  },
  "r12Search": {
    "group": "{label} · {n}",
    "groups": {
      "SUN": "השמש",
      "ROCKY_PLANET": "כוכבי לכת סלעיים",
      "GAS_GIANT": "ענקי גזים",
      "ICE_GIANT": "ענקי קרח",
      "RINGS": "טבעות",
      "VOLCANIC_MOON": "ירחים געשיים",
      "ICY_MOON": "ירחים קפואים",
      "TITAN": "ירח עם אטמוספירה",
      "AIRLESS_MOON": "ירחים בלי אוויר",
      "DWARF_PLANET": "כוכבי לכת ננסיים",
      "ASTEROID": "אסטרואידים",
      "COMET": "שביטים",
      "ARTIFICIAL_SATELLITE": "לוויינים",
      "LAUNCH_AND_ROCKET": "שיגורים וטילים",
      "SPACE_PROBE": "גשושיות חלל",
      "LANDING_SITE": "אתרי נחיתה",
      "EXOPLANET": "כוכבי לכת חוץ-שמשיים",
      "STAR": "כוכבים",
      "BINARY_AND_MULTIPLE": "כוכבים כפולים ומרובים",
      "COMPACT_REMNANT": "כוכבים מתים",
      "BLACK_HOLE": "חורים שחורים",
      "OPEN_CLUSTER": "צבירים פתוחים",
      "GLOBULAR_CLUSTER": "צבירים כדוריים",
      "EMISSION_NEBULA": "ערפיליות פליטה",
      "PLANETARY_NEBULA": "ערפיליות פלנטריות",
      "DARK_NEBULA": "ערפיליות אפלות",
      "REFLECTION_NEBULA": "ערפיליות החזר",
      "SUPERNOVA_REMNANT": "שרידי סופרנובה",
      "GALAXY_SPIRAL": "גלקסיות ספירליות",
      "GALAXY_IRREGULAR": "גלקסיות בלתי סדירות",
      "GALAXY_ELLIPTICAL": "גלקסיות אליפטיות",
      "GALAXY_INTERACTION": "גלקסיות מתקשרות",
      "AGN_QUASAR": "קוואזרים",
      "GALAXY_GROUP": "קבוצות גלקסיות",
      "GROUND_SITE": "תחנות קרקע",
      "ODDITY": "תופעות מוזרות"
    },
    "other": "דברים אחרים",
    "byName": "לפי שם",
    "of": "{label} של {world}",
    "only": "מודלים תלת-ממדיים",
    "onlyTitle": "להציג ברשימה רק מה שמצויר ממודל תלת-ממדי: מודל אמיתי או שחזור",
    "real": "מודל תלת-ממדי אמיתי",
    "rebuilt": "שחזור תלת-ממדי",
    "noneWithModel": "לאף אחד מאלה אין מודל תלת-ממדי.",
    "counting": "סופר…"
  },
  "r12Access": {
    "motion": {
      "panelTitle": "תנועה",
      "choices": {
        "on": "פועלת",
        "off": "כבויה"
      },
      "titles": {
        "on": "טיסות מחליקות ומסעות מתקדמים מעצמם, כפי שהמפה נעשתה",
        "off": "כל טיסה היא קפיצה מיידית, שום דבר לא זז אם לא נמדד שהוא זז, ומסע ממתין ללחיצה על הבא"
      },
      "device": "המכשיר שלכם מבקש פחות תנועה, ולכן היא כבויה."
    },
    "summary": {
      "label": "מה על המסך",
      "stage": "מסתכלים על {stage}.",
      "selected": "{name} נבחר, {kind}.",
      "nothing": "לא נבחר דבר.",
      "trip": "תחנה {n} מתוך {count} במסע: {title}.",
      "tripIntro": "המסע {title} פתוח.",
      "measured": "מצויר כפי שנמדד."
    }
  },
  "r13Deep": {
    "card": {
      "dso-tarantula-nebula": "האור שלה ליד הקו שלנו הוא התצלום של Webb; הגז שלה הוא מודל של חלל סביב הצביר R136 בתוך קליפה של גז זוהר שמוגבלת על ידי עננים מולקולריים, לפי Pellegrini, Baldwin ו-Ferland (2011). עדיין לא נבדקה על ידי אסטרונום.",
      "dso-m43": "האור שלה נלקח מהתצלום של ESO, הצורה שלה משוחזרת כחלל קטן יותר על אותו ענן אפל כמו ערפילית אוריון, מואר על ידי הכוכב NU Orionis. עדיין לא נבדקה על ידי אסטרונום.",
      "dso-m51": "נבנתה מהשיפוע והמבנה שלה שפורסמו: ספירלה בעלת שתי זרועות הנראית כמעט מהחזית, בת הלוויה שלה NGC 5195 מאחורי קצה הזרוע הצפונית שלה, והזרוע שמגיעה אליה; העומקים הם מודל. עדיין לא נבדקה על ידי אסטרונום.",
      "dso-m81": "נבנתה מהשיפוע והמבנה שלה שפורסמו: בליטה ישנה גדולה, שתי זרועות מלופפות בחוזקה עם אבק בקצוות הפנימיים שלהן. עדיין לא נבדקה על ידי אסטרונום.",
      "dso-m101": "נבנתה מהשיפוע והמבנה שלה שפורסמו: דיסק גדול הנראה כמעט מהחזית, זרועות רבות ואזורי היווצרות הכוכבים הענקיים שלה היכן ששמיים מציבים אותם. עדיין לא נבדקה על ידי אסטרונום.",
      "dso-m104": "נבנתה מהשיפוע והמבנה שלה שפורסמו: בליטה עגולה עצומה ודיסק דק הנראה כמעט מהקצה, וטבעת האבק שלה לפניו. עדיין לא נבדקה על ידי אסטרונום.",
      "dso-antennae-galaxies": "שתי גלקסיות מתנגשות היכן ששמיים מציבים אותן, ושני זנבות הגאות שלהן; כמה רחוק כל חלק לפנים או לאחור הוא מודל לפי הסימולציות של ההתנגשות. עדיין לא נבדקה על ידי אסטרונום.",
      "dso-m83": "נבנתה מהשיפוע והמבנה שלה שפורסמו: ספירלה עם פס הנראית כמעט מהחזית, הזרועות שלה עשירות בכוכבים צעירים ובמימן זוהר. עדיין לא נבדקה על ידי אסטרונום.",
      "dso-ngc-1300": "נבנתה מהמבנה שלה שפורסם: פס ארוך עם נתיבי אבק בקצוות המובילים שלו ושתי זרועות מהקצוות שלו, הצורה שלהן הותאמה לתצלום של Hubble. עדיין לא נבדקה על ידי אסטרונום.",
      "dso-centaurus-a": "נבנתה ממספרים שפורסמו: גלקסיה אליפטית ענקית שחוצה אותה דיסק מעוקם של אבק וכוכבים צעירים, לפי מודל שהותאם לתמונות של Spitzer; שני הסילונים שלה מצוירים בצבע מלאכותי, כי הם זוהרים בקרני X ובגלי רדיו, לא באור נראה. עדיין לא נבדקה על ידי אסטרונום."
    }
  },
  "compare": {
    "row": "השוואה",
    "hint": "בקנה מידה",
    "missing": "—",
    "none": "אין",
    "yes": "כן",
    "no": "לא",
    "range": "{a} עד {b}",
    "numUnit": "{num} {unit}",
    "modeLabel": "תצוגה",
    "modes": {
      "pair": "זה לצד זה",
      "lab": "כל העולמות"
    },
    "withLabel": "להשוות עם",
    "scaleLabel": "קנה מידה",
    "scales": {
      "true": "בקנה מידה",
      "same": "אותו רוחב"
    },
    "propLabel": "לסדר את כל העולמות לפי",
    "props": {
      "across": "רוחב",
      "mass": "מסה",
      "gravity": "כוח משיכה",
      "temp": "טמפרטורה",
      "spin": "אורך סיבוב",
      "year": "אורך שנה",
      "dist": "מרחק מהשמש",
      "moons": "מספר ירחים"
    },
    "names": {
      "sun": "השמש",
      "mercury": "כוכב חמה",
      "venus": "נוגה",
      "earth": "כדור הארץ",
      "moon": "הירח",
      "mars": "מאדים",
      "jupiter": "צדק",
      "saturn": "שבתאי",
      "uranus": "אורנוס",
      "neptune": "נפטון",
      "pluto": "פלוטו"
    },
    "the": {
      "sun": "השמש",
      "moon": "הירח"
    },
    "wider": "{big} רחב פי {n} מ{small}.",
    "same": "{a} ו{b} בערך באותו רוחב.",
    "figure": "{a} ו{b}, מצוירים {how}.",
    "figureTrue": "בקנה מידה אחד",
    "figureSame": "באותו רוחב, לא בקנה מידה",
    "tableLabel": "{a} ליד {b}",
    "rows": {
      "across": "רוחב",
      "mass": "מסה",
      "gravity": "כוח משיכה",
      "temp": "טמפרטורה",
      "spin": "סיבוב אחד אורך",
      "year": "שנה אחת שם",
      "dist": "מהשמש",
      "air": "אטמוספירה",
      "pressure": "לחץ אוויר",
      "moons": "ירחים",
      "rings": "טבעות"
    },
    "units": {
      "km": "ק״מ",
      "earthOne": "כדור הארץ",
      "earths": "כדורי ארץ",
      "g": "מ׳/שנ׳²",
      "c": "°C",
      "hours": "שעות",
      "days": "ימים",
      "years": "שנים",
      "au": "י״א",
      "bar": "בר",
      "microbar": "µבר"
    },
    "notes": {
      "average": "ממוצע",
      "flattened": "בממוצע; הוא מכווץ בקטבים",
      "range": "הטווח שלו",
      "bar1": "ברמת בר אחד",
      "edge": "בקצה הנראה",
      "photosphere": "פני השטח הנראים",
      "retro": "מסתובב לאחור",
      "sunSpin": "בקו רוחב 16°; בקו המשווה הסיבוב אורך כ-25 ימים, ובקטבים כ-34",
      "withEarth": "עם כדור הארץ",
      "exosphere": "אקסוספירה דקה",
      "photosphereAir": "בפוטוספירה, לפי מספר האטומים",
      "airVolume": "לפי נפח"
    },
    "air": {
      "part": "{share}% {gas}",
      "join": ", ",
      "almostNone": "כמעט אין",
      "noSurface": "אין פני שטח"
    },
    "gas": {
      "hydrogen": "מימן",
      "helium": "הליום",
      "methane": "מתאן",
      "nitrogen": "חנקן",
      "oxygen": "חמצן",
      "argon": "ארגון",
      "carbon dioxide": "פחמן דו-חמצני"
    },
    "source": "גיליונות הנתונים של NASA על כוכבי לכת, נקראו ב-{date}.",
    "giantNote": "לענק אין פני שטח: כוח המשיכה והטמפרטורה שלו ברמת בר אחד.",
    "moonsNote": "מספרי הירחים לקוחים מרשימת הירחים הידועים של JPL, שנקראה ב-{date}; הם גדלים ככל שירחים חדשים מאושרים.",
    "spinNote": "השמש אינה מסתובבת כגוף אחד: הערך בגיליון הוא בקו רוחב 16°, וקו המשווה מסתובב מהר יותר מהקטבים.",
    "drawnTrue": "מצויר בקנה מידה אחד מכל רדיוס ממוצע, לא תצלומים.",
    "drawnSame": "אותו רוחב, ולכן לא בקנה מידה. הטבעות שומרות על החלק שלהן בו.",
    "tiny": "{name} קטן מפיקסל כאן ומצויר כנקודה.",
    "ringsDrawn": "הטבעות נטויות בשביל התמונה; הרדיוסים שלהן הם של NASA.",
    "labLog": "העמודות לוגריתמיות, כדי שערכים קטנים יישארו נראים.",
    "labLinear": "העמודות ביחס למספר.",
    "labTitle": "להשוות עם {name}",
    "thisCard": "העולם בכרטיס הזה"
  },
  "passportKinds": {
    "kindsTitle": "נפתחו, לפי סוג",
    "noKinds": "עדיין אין מה לספור לפי סוג.",
    "kinds": {
      "worlds": "כוכבי לכת, ירחים והשמש",
      "stations": "תחנות חלל",
      "satellites": "לוויינים והטילים שלהם",
      "spacecraft": "גשושיות וטלסקופי חלל",
      "small": "שביטים ואסטרואידים",
      "stars": "כוכבים",
      "exoplanets": "כוכבי לכת של כוכבים אחרים",
      "deep": "ערפיליות, גלקסיות והחלל העמוק",
      "earth": "מקומות ומזג אוויר בכדור הארץ"
    },
    "notedTitle": "צוין",
    "noNoted": "עדיין לא צוין דבר. פתחו מקום במפה.",
    "notedFine": "היום שבו נראה לראשונה שציון מתקיים בדפדפן הזה. נשמר כאן, לעולם לא מדורג ולא נשלח.",
    "noted": {
      "first": {
        "name": "מקום ראשון",
        "said": "פתחת מקום במפה."
      },
      "planets": {
        "name": "כל שמונת כוכבי הלכת",
        "said": "פתחת כל כוכב לכת, מכוכב חמה עד נפטון."
      },
      "station": {
        "name": "תחנת חלל",
        "said": "פתחת תחנה במסלול."
      },
      "craft": {
        "name": "כלי שם בחוץ",
        "said": "פתחת גשושית או טלסקופ חלל."
      },
      "small": {
        "name": "שביט או אסטרואיד",
        "said": "פתחת גוף קטן של מערכת השמש."
      },
      "star": {
        "name": "כוכב",
        "said": "פתחת כוכב מעבר לשמש."
      },
      "exoplanet": {
        "name": "כוכב לכת של כוכב אחר",
        "said": "פתחת כוכב לכת שמקיף כוכב אחר."
      },
      "deep": {
        "name": "החלל העמוק",
        "said": "פתחת ערפילית, גלקסיה או צביר."
      },
      "trip": {
        "name": "מסע עד סופו",
        "said": "סיימת מסע מודרך."
      },
      "eyes": {
        "name": "ראיתם בעיניים",
        "said": "סימנתם משהו כנצפה."
      },
      "every": {
        "name": "אחד מכל סוג",
        "said": "פתחת לפחות דבר אחד מכל סוג שלמעלה."
      }
    }
  },
  "photoCompare": {
    "title": "להשוות לתצלום",
    "reconstruction": "שחזור",
    "photograph": "תצלום",
    "valueText": "{n}% תצלום",
    "flying": "עובר למקום שממנו צולם התצלום.",
    "note": "המפה מציירת מודל תלת-ממדי. התצלום מוצג רק כאן: שטוח ופונה אל השמש, ולכן כשמסתובבים ממנו הוא דוהה."
  },
  "entrances": {
    "label": "שלוש דרכים להיכנס",
    "tonight": "הלילה",
    "tonightTitle": "מה מעל הראש הלילה, מהמקום שלכם",
    "explore": "לחקור",
    "exploreTitle": "להסתכל סביב על כל המפה",
    "trip": "מסע מודרך",
    "tripTitle": "להתחיל את המסע המודרך הראשון ברשימה"
  },
  "momentPlayer": {
    "micro": "רגע",
    "play": "להפעיל",
    "pause": "להשהות",
    "replay": "להפעיל שוב",
    "close": "לסגור את הרגע",
    "chapters": "פרקים",
    "chaptersTitle": "לקפוץ לפרק",
    "share": "להעתיק קישור לשנייה הזאת",
    "copied": "הקישור הועתק",
    "copyFailed": "אפשר להעתיק את הקישור הזה: {url}",
    "director": "במאי",
    "directorTitle": "להחזיר את המצלמה לבמאי",
    "freeNote": "המצלמה שלכם. גררו כדי להסתכל מסביב; ״במאי״ מחזיר אותה.",
    "scrubber": "זמן המשימה",
    "met": "זמן שחלף מתחילת המשימה",
    "rateTitle": "הזמן כאן רץ במהירות של {rate} ביחס לזמן האמיתי",
    "realTime": "זמן אמיתי",
    "loading": "טוען את הרגע…",
    "missing": "אין רגע בשם {id}.",
    "unreachable": "הרגע הזה לא נטען. הוא נשמר במכשיר הזה רק אחרי שנפתח פעם אחת בחיבור.",
    "modelMissing": "המודל {model} לא נטען; המסלול והלהבות שלו עדיין מצוירים.",
    "chapterOf": "פרק {n} מתוך {m}",
    "quoteBy": "{who}, {at}",
    "truthWords": {
      "measured": "נמדד",
      "reconstructed": "משוחזר",
      "illustrative": "להמחשה"
    },
    "truthLine": "{truth}: {path}.",
    "cutNote": "שלבים נחתכו ממודל אחד בינתיים.",
    "drawnNote": "להבות, אדים, מצנחים והזוהר של כניסה לאטמוספרה מצוירים.",
    "groundNote": "הקרקע ליד המשטח להמחשה; מפת כדור הארץ Solar System Scope, CC BY 4.0.",
    "groundNoteMars": "הקרקע ליד האתר להמחשה; מפת מאדים Solar System Scope, CC BY 4.0.",
    "keys": "רווח מפעיל או משהה, חצים מתקדמים, Escape סוגר"
  },
  "momentShelf": {
    "title": "רגעים",
    "note": "משימות שמושמעות מחדש על שעון אחד, עם הזמנים האמיתיים של האירועים. המסלולים משוחזרים או להמחשה, ואומרים זאת.",
    "minutes": "{m} דק׳",
    "all": "כל {n} הרגעים",
    "fewer": "פחות רגעים",
    "replay": "להפעיל מחדש את הרגע הזה",
    "replayTitle": "להפעיל מחדש את {title} על שעון המשימה",
    "replayNamed": "הפעלה חוזרת של {title}",
    "cards": {
      // 1.7.2: — machine-translated and agent-checked 12 Dec 2026 (they were English until then)
      "voskhod-2": {
        "title": "Voskhod 2",
        "when": "18 עד 19 במרץ 1965",
        "blurb": "אלכסיי לאונוב יוצא לחלל דרך תא לחץ מתנפח לשתים עשרה דקות, והצוות נוחת ידנית בטייגה, הרחק מאזור הנחיתה שלו."
      },
      "sts-1": {
        "title": "STS-1",
        "when": "12 עד 14 באפריל 1981",
        "blurb": "מעבורת החלל הראשונה: Columbia מכן השיגור 39A, המאיצים והמכל, 54 שעות במסלול ודאייה אל קרקעית האגם היבש באדוארדס."
      },
      "hubble-deployment": {
        "title": "שחרור Hubble",
        "when": "25 April 1990",
        "blurb": "הזרוע של Discovery מרימה את טלסקופ החלל Hubble מתא המטען ב-STS-31, אחד מלוחות השמש נעצר, וב-19:38 UTC הטלסקופ משוחרר."
      },
      "falcon9-og2-2": {
        "title": "הנחיתה הראשונה של Falcon 9",
        "when": "21 December 2015",
        "blurb": "טיסה 20 של Falcon 9 מרימה 11 לווייני ORBCOMM מקייפ קנוורל, והשלב הראשון שלה טס בחזרה ונוחת ב-Landing Zone 1: הנחיתה הראשונה של שלב ראשון של רקטה מסלולית."
      },
      "apollo-11": {
        "title": "Apollo 11",
        "when": "16 עד 24 ביולי 1969",
        "blurb": "ממשטח 39A אל האוקיינוס השקט דרך בסיס השלווה: ההמראה, הירח, הנחיתה, העלייה, הבית."
      },
      "apollo-13": {
        "title": "Apollo 13",
        "when": "11–17 באפריל 1970",
        "blurb": "ממשטח 39A אל האוקיינוס השקט: הנחיתה שלא הייתה, מכל חמצן שהתפוצץ, והרכב הירחי כסירת הצלה."
      },
      "artemis-ii": {
        "title": "Artemis II",
        "when": "1 עד 10 באפריל 2026",
        "blurb": "ממשטח 39B אל האוקיינוס השקט ליד סן דייגו, סביב הצד הרחוק של הירח. מה שטס נאמר כטס, ומה שתוכנן נאמר כמתוכנן."
      },
      "sputnik-1": {
        "title": "Sputnik 1",
        "when": "4 באוקטובר 1957",
        "blurb": "מבייקונור אל ההקפה הראשונה סביב כדור הארץ: הלוויין המלאכותי הראשון, כדור מלוטש בקוטר 585 מ״מ, והצפצוף שלו."
      },
      "curiosity-edl": {
        "title": "הנחיתה של Curiosity",
        "when": "6 August 2012",
        "blurb": "שבע הדקות מראש האוויר של מאדים עד מכתש גייל: מגן החום, המצנח, תרמיל הרקטות ומנוף השמיים, על השעון של JPL עצמה."
      },
      "new-horizons-pluto": {
        "title": "New Horizons בפלוטו",
        "when": "14 July 2015",
        "blurb": "הביקור הראשון בפלוטו: משש שעות לפני ועד המעבר ב-13.8 ק״מ בשנייה, על המסלול של JPL עצמה; פלוטו וכארון כדיסקות, והסהר שנשאר מאחור."
      },
      "vostok-1": {
        "title": "Vostok 1",
        "when": "12 באפריל 1961",
        "blurb": "יורי גגרין, הקפה אחת סביב כדור הארץ ב-108 דקות, מבייקונור אל שדה ליד סמלובקה."
      }
    }
  },
  "momentStories": {
    // 1.7.2: Apollo 13 and Sputnik 1 — machine-translated and agent-checked 12 Dec 2026 (they were English until then)
    "apollo-13": {
      "title": "Apollo 13: הטיסה הביתה",
      "blurb": "Launch Complex 39A, 11 באפריל 1970, עד האוקיינוס השקט ב-17 בו: נחיתה על הירח שלא התקיימה, מכל חמצן שהתפוצץ, ומודול הנחיתה כסירת הצלה.",
      "chIgnition": "Ignition",
      "chLiftoff": "המראה",
      "chStaging": "Staging",
      "chParking": "מסלול המתנה",
      "chTli": "יוצאים לירח",
      "chCoast": "יומיים בדרך",
      "chBang": "הפיצוץ",
      "chLifeboat": "Aquarius, סירת ההצלה",
      "chReturn": "שוב בנתיב חזרה",
      "chMoon": "סביב הצד הרחוק",
      "chBurn": "ההצתה הביתה",
      "chHome": "שלושה ימים הביתה",
      "chSm": "מודול השירות",
      "chUndock": "Aquarius משוחרר",
      "chEntry": "Entry",
      "chSplash": "Splashdown",
      "ignition": "בערך T−9 שנ׳: חמשת מנועי ה-F-1 נדלקים, קודם המרכזי. Launch Complex 39A, 2:13 אחר הצהריים לפי שעון החוף המזרחי.",
      "liftoff": "המראה, 19:13:00 UTC, 11 באפריל 1970: ג׳יימס לאבל, ג׳ק סוויגרט ופרד הייז, בדרך לרמות פרה מאורו.",
      "roll": "ב-12.6 שנ׳ הערימה מתגלגלת אל כיוון הטיסה שלה, 72.043 מעלות ממזרח לצפון.",
      "staging": "2:44: המנועים החיצוניים של השלב הראשון נכבים והשלב נושר; השלב השני נדלק ב-2:45.",
      "tower": "3:21: מגדל הבריחה משוחרר.",
      "pogo": "ב-5:30 המנוע המרכזי של השלב השני מכבה את עצמו, 132 שניות מוקדם מדי, אחרי שהשלב התחיל לרעוד חזק מדי. ארבעת האחרים בוערים 34 שניות יותר כדי לפצות.",
      "siicut": "9:53: השלב השני נכבה ונושר; ה-S-IVB נדלק.",
      "parking": "12:30: מסלול המתנה, בגובה 190 על 185 ק״מ. אחריו שעתיים וחצי של בדיקות.",
      "tli": "2:35:46: ה-S-IVB נדלק שוב, ל-5 דקות ו-51 שניות, ושולח את הכלי לעבר הירח בכמעט 11 ק״מ בשנייה.",
      "sep": "3:06:39: Odyssey נפרדת מה-S-IVB, מסתובבת ועוגנת ב-Aquarius ב-3:19:09. ארבעת לוחות המתאם נושרים.",
      "extract": "4:01: Odyssey שולפת את Aquarius מהשלב המוצה, שנשאר מאחור.",
      "coast": "יומיים אל הירח, מצוירים במהירות של כ-9 000 פעמים המהירות האמיתית. הכלי באורך 11 מטרים, ולכן הוא נקודה.",
      "tv": "55:53:20: בקרת המשימה מבקשת ערבול שגרתי של מכלי החמצן. שידור טלוויזיה הסתיים לפני דקות; הצוות מסדר.",
      "bang": "55:54:53, 03:07 UTC ב-14 באפריל: פיצוץ. מכל החמצן 2 התפוצץ ועקר את הלוח החיצוני של תא 4 במודול השירות. מעוף הלוח מצויר, לא נמדד.",
      "problem": "55:55:20: “Okay, Houston, we've had a problem here.” ג׳ק סוויגרט; ההקלטה של NASA, מושמעת כפי שתועדה.",
      "problem2": "55:55:42: “Houston, we've had a problem.” ג׳יימס לאבל; ההקלטה של NASA.",
      "barber": "תוך דקות גם החמצן של מכל 1 דולף החוצה. תאי הדלק מפיקים מהחמצן הזה את החשמל והמים של הכלי, והם קורסים.",
      "lifeboat": "Aquarius הופך לסירת ההצלה: הוא נבנה כדי להחזיק שני אנשים בחיים יומיים, ועכשיו עליו להחזיק שלושה ארבעה ימים. Odyssey מושבתת כדי לשמור את הסוללות שלה לכניסה.",
      "mcc2": "61:29:43: מנוע הירידה של מודול הנחיתה יורה 34 שנ׳, 11.5 מ׳ בשנייה, כדי להעמיד את הכלי על נתיב שחוזר לכדור הארץ. הנתיב המצויר לא מתעקם בשבילו.",
      "impact": "77:56:40: ה-S-IVB המוצה, שנשלח קדימה, פוגע בירח ב-2.4 מעלות דרום, 27.9 מעלות מערב, והסייסמומטר של Apollo 12 רושם זאת (לא מצויר).",
      "farside": "77:08, מאחורי הירח וללא קשר רדיו במשך 25 דקות. הצד הרחוק חולף 254 ק״מ מתחת, בנקודה הקרובה ביותר.",
      "closest": "הגישה הקרובה ביותר, 254 ק״מ מעל הצד הרחוק. כ-400 000 ק״מ מכדור הארץ: רחוק יותר משהגיעו אי פעם בני אדם.",
      "tei": "79:27:39, שעתיים אחרי הירח: מנוע הירידה יורה 4 דקות ו-24 שניות, 262 מ׳ בשנייה, כדי להקדים את הנחיתה מ-152 שעות ל-143 ולהביא אותה לאוקיינוס השקט.",
      "home": "שלושה ימים הביתה, בקור, במחסור במים ועם הכלי מופעל במינימום.",
      "mcc3": "105:18: מנוע הירידה יורה 14 שנ׳ ב-10 אחוזים, 2.4 מ׳ בשנייה, כדי להפוך את הכניסה לתלולה מעט יותר.",
      "mcc4": "137:39:52: תיקון אחרון של 0.9 מ׳ בשנייה, בעזרת המדחפים הקטנים של מודול הנחיתה (לא מצויר).",
      "smsep": "138:01:48, 4 שעות ו-39 דקות לפני הכניסה: מודול השירות נחתך. הלוח שלו חסר כבר 82 שעות.",
      "photo": "הצוות מצלם את המודול בזמן שהוא מתרחק: לוח שלם חסר ובידוד קרוע בולט החוצה. התא מצויר לפי AS13-59-8500; הנזק לצלחת אנטנה לא מצויר.",
      "undock": "141:30: Aquarius, שהחזיק שלושה אנשים בחיים כ-83 שעות, משוחרר בעזרת הלחץ במנהרת העגינה. מודול הפיקוד לבדו.",
      "entry": "142:40:46, ממשק הכניסה, בגובה 122 ק״מ ב-11 ק״מ בשנייה. השיא הראשון הוא כ-5 g.",
      "drogue": "בערך 142:48: שני מצנחי בלימה, ואחר כך שלושה ראשיים.",
      "mains": "שלושה מצנחים ראשיים מאטים את הקפסולה לכ-9 מ׳ בשנייה.",
      "splash": "142:54:41, 18:07 UTC ב-17 באפריל: נחיתה בדרום האוקיינוס השקט, בטווח ראייה מ-USS Iwo Jima. שלושתם על הסיפון תוך 45 דקות.",
      "pathAscent": "זמני האירועים של דו״ח המשימה, עם גבהים ומרחקים ביניהם משוערים",
      "pathTrip": "המצבים והזמנים של דו״ח המשימה, נתיב מחושב באינטגרציה עם כוונון של מהירות ההזרקה, וקשת למברט הביתה; לא נתוני מעקב",
      "pathLm": "מעוגן ל-Odyssey עד 141:30; הסחיפה אחרי ההתנתקות להמחשה בלבד",
      "pathSm": "להמחשה: מהירות הסחיפה של מודול השירות המושלך היא שלנו",
      "srcReport": "דו״ח משימת Apollo 13, NASA MSC-02680, 1971 (זמני אירועים, מצבים, כניסה)",
      "srcJournal": "יומן הטיסה של Apollo 13, NASA (הרדיו, עד השנייה)",
      "srcClip": "שני משפטי הרדיו: הקלטה של NASA, נחלת הכלל, מ-Wikimedia Commons",
      "srcPhoto": "תא 4 של מודול השירות: צילום NASA AS13-59-8500, נחלת הכלל, מ-Wikimedia Commons"
    },
    "sputnik-1": {
      "title": "Sputnik 1: הלוויין הראשון",
      "blurb": "בייקונור, 4 באוקטובר 1957: הלוויין המלאכותי הראשון, כדור מלוטש בקוטר 585 מ״מ, מכן השיגור ועד ההקפה הראשונה שלו סביב כדור הארץ, עם הצפצוף שלו.",
      "chPad": "Site 1",
      "chAscent": "המראה",
      "chBoosters": "הבלוקים הצדדיים",
      "chCore": "שלב הליבה",
      "chSep": "PS-1 משוחרר",
      "chOrbit": "הקפה אחת",
      "ready": "T−10 שנ׳ באתר 1, בייקונור: רקטת 8K71PS, ומתחת לחרוט שלה כדור בקוטר 585 מ״מ. 19:28:34 UTC ב-4 באוקטובר 1957, באתר השיגור כבר ה-5 בו. הפנס על כן השיגור הוא שלנו: הכן היה חשוך, והרקטה מוארת כדי שאפשר יהיה לראות אותה.",
      "liftoff": "המראה. שלב הליבה וארבעת הבלוקים הצדדיים של ה-R-7 בוערים יחד; מהטיל הצבאי הוסר לשם כך ראש הקרב.",
      "regulator": "בערך 16 שנ׳ אחרי ההמראה ווסת דלק כושל: שלב הליבה שורף קרוסין מהר מדי, והדחף שלו גבוה ב-4 אחוזים ברוב הטיסה. המשימה שורדת זאת.",
      "boosters": "T+116 שנ׳: ארבעת הבלוקים הצדדיים נושרים, כפי שהטלמטריה מראה. שלב הליבה ממשיך לבדו.",
      "core": "T+295.4 שנ׳: שלב הליבה נכבה, בגובה 223 ק״מ ובכ-7.8 ק״מ בשנייה, שנייה לפני המתוכנן, כשחיישן מזהה שמשאבת הקרוסין הריקה מסתחררת.",
      "sep": "T+315.3 שנ׳, 19.9 שנ׳ אחרי הכיבוי: PS-1 משוחרר. החרוט נושר, ארבע האנטנות השוטיות נפתחות (לא מונפש כאן) והמשדר מתחיל לפעול.",
      "beep": "הצפצופים הראשונים נשמעים בתחנת המעקב IP-1 במשך שתי דקות, עד שהלוויין שוקע מתחת לאופק. הצליל הוא ההקלטה של NASA של האות.",
      "shadow": "השיגור היה מעט אחרי חצות באתר, וב-13 הדקות הראשונות PS-1 טס בצל כדור הארץ, ולכן הוא מצויר כהה. הוא יוצא לאור השמש בערך ב-T+13 דק׳.",
      "orbit": "מסלול: 215 על 939 ק״מ, 65.1 מעלות, 96.2 דקות להקפה. שלב הליבה מקיף אחריו (לא מצויר).",
      "lap": "הקפה אחת בהדמיה הזו. הסוללות התרוקנו ב-26 באוקטובר, אחרי 326 הקפות; הכדור נפל ב-4 בינואר 1958, אחרי כ-1 440.",
      "pathAscent": "זמני האירועים שפורסמו, עם גבהים ומרחקים ביניהם משוערים",
      "pathOrbit": "המסלול שפורסם כחתך חרוט מסוף השיגור, הקפה אחת; הסחרור של הלוויין לא מצויר",
      "srcWiki": "Sputnik 1, Wikipedia (זמני אירועים, מסלול, ממדים), על פי NASA, NSSDC והמקורות הרוסיים שהיא מצטטת",
      "srcNssdc": "Sputnik 1, NASA NSSDCA Master Catalog (שיגור ומסלול)",
      "srcClip": "הצפצוף: הקלטה של NASA, נחלת הכלל, מ-Wikimedia Commons"
    },
    // 1.7.2: Voskhod 2 and STS-1 — machine-translated and agent-checked 12 Dec 2026 (they were English until then)
    "voskhod-2": {
      "title": "Voskhod 2: ההליכה הראשונה בחלל",
      "blurb": "בייקונור, 18 במרץ 1965: אלכסיי לאונוב יוצא מהחללית דרך תא לחץ מתנפח ל-12 דקות, ויום אחר כך הצוות נוחת ידנית בטייגה, 386 ק״מ מהמקום שבו היה אמור לנחות.",
      "chPad": "Site 1",
      "chAscent": "המראה",
      "chOrbit": "Orbit",
      "chEva": "תא הלחץ וההליכה",
      "chBack": "הדרך חזרה פנימה",
      "chFail": "הנחיתה האוטומטית נכשלת",
      "chRetro": "הצתת בלימה ידנית",
      "chEntry": "Entry",
      "chLand": "הטייגה",
      "ready": "T−10 שנ׳ באתר 1, בייקונור: רקטת Voskhod, ומתחת לכיסוי שלה Voskhod 3KD עם פאבל בליאייב ואלכסיי לאונוב. 07:00:00 UTC ב-18 במרץ 1965. הרקטה המצוירת היא של Vostok-K; לרקטה האמיתית היה שלב שלישי אחר.",
      "liftoff": "המראה. כמו ב-Voskhod 1, אין דרך לבטל בדקות הראשונות, עד שהכיסוי נזרק.",
      "boosters": "T+119 שנ׳: ארבעת הבלוקים הצדדיים נושרים.",
      "shroud": "בערך T+2.5 דקות: הכיסוי נזרק, והחללית נראית לראשונה, עם תא הלחץ Volga מקופל אל הכדור שלה.",
      "core": "T+301 שנ׳: שלב הליבה משוחרר, והשלב השלישי, Blok I, ממשיך עוד 240 שניות.",
      "orbit": "מסלול: 167 על 475 ק״מ, 64.8 מעלות, 90.9 דקות להקפה. כדור של Vostok, רקטת בלימה רזרבית מעליו, ושני מושבי צוות במקום שבו ל-Vostok היה כיסא מפלט.",
      "volga": "בליאייב מנפח את תא הלחץ Volga: כ-40 צינורות אוויר מקשיחים שרוול בד באורך 2.5 מ׳ וברוחב 1.2 מ׳ בתוך כשבע דקות. הרגע שבו עשה זאת הוא שלנו; התא מצויר כבר פרוש, לא מתנפח.",
      "depress": "08:28:13 UTC: לאונוב, בחליפת Berkut עם התרמיל הלבן שלה, מוריד את הלחץ בתא הלחץ. האלקטרוניקה של החללית קוררה באוויר שלה, ולכן בכלל היה צורך בתא לחץ.",
      "hatch": "08:32:54: הפתח החיצוני של תא הלחץ נפתח.",
      "out": "08:34:51: לאונוב יוצא מתא הלחץ, גבוה מעל צפון-מרכז אפריקה, ומתרחק עד קצה הטבור שלו, באורך 5.35 מ׳. האדם הראשון שהיה בחלל מחוץ לחללית.",
      "tether": "הוא מקבע מצלמה על שפת תא הלחץ ומביט למטה, ממצר גיברלטר ועד הים הכספי. התנוחה שלו כאן נלקחה מפריים של הסרט.",
      "swell": "החליפה שלו התנפחה בריק: הוא לא מגיע לכפתור הצילום שעל רגלו, של מצלמת החזה, והכפפות והמגפיים שלו התקשו. כדי לחזור פנימה הוא יצטרך להוציא אוויר מהחליפה.",
      "back": "הוא נכנס ראש קודם, בניגוד לנוהל, ונתקע לרוחב בשרוול כשהוא מסתובב לסגור את הפתח החיצוני. הוא מוריד את הלחץ בחליפה אל מתחת לגבול הבטיחות כדי שיוכל להתכופף.",
      "inside": "08:47:00: בחזרה בתא הלחץ; הפתח נסגר ב-08:48:40. 12 דקות ו-9 שניות בחוץ, מעל צפון-מרכז אפריקה ועד מזרח סיביר.",
      "repress": "08:51:54: הלחץ בתא הלחץ מוחזר. מעט אחר כך בליאייב מפעיל את הברגים, ותא הלחץ משוחרר (הרגע הוא שלנו).",
      "jettison": "ה-Volga משוחרר ומתגלגל הרחק; אין לחללית דרך להשתמש בו שוב.",
      "auto": "בהקפה 16 מערכת הנחיתה האוטומטית מתוכנתת מהקרקע, אבל הפקודה שלה “6” לא עוברת, לפי הדיווחים בגלל תקלה במערכת ההתמצאות לפי השמש. ההצתה שתוכננה בערך עכשיו (השעה שלה שלנו, בקירוב) לא מתרחשת.",
      "manual": "07:16 UTC, 19 במרץ: תחנת קרקע עם אות הקריאה Vjezna-3 (בכתיב של Sven Grahn) מורה לצוות בגלים קצרים לכבות את המערכת האוטומטית ולעבור לירידה ידנית. לבליאייב יש עוד הקפה להתכונן.",
      "late": "שני האנשים, בחליפותיהם, לא מצליחים לחזור למושביהם אחרי שבליאייב סובב את החללית ידנית בעזרת הכוונת האופטית Vzor. הצתת הבלימה מאחרת ב-46 שניות.",
      "retro": "הצתת בלימה ידנית במנוע KTDU-60. השעה והמקום שלה הם שלנו: היא הייתה כ-45 דקות לפני הנחיתה שפורסמה, והמקורות לא מציינים זאת.",
      "wires": "מודול המכשירים לא נפרד בצורה נקייה; הכדור מסתחרר בפראות עד שהחוטים נשרפים בגובה של כ-100 ק״מ. (מצויר נפרד בכניסה, מעט מוקדם מדי.)",
      "entry": "כניסה. 46 השניות מביאות את החללית כ-386 ק״מ מעבר לאזור הנחיתה, אל היער של רמת קאמה העליונה, צפונית לפרם.",
      "chutes": "המצנחים. בניגוד ל-Vostok, איש לא נפלט: הצוות נוחת בתוך הכדור, ורקטת דלק מוצק יורה בגובה של כמטר כדי לרכך את הנגיעה בקרקע (לא מצויר).",
      "landing": "09:02:17 UTC: נגיעה בקרקע בערך ב-59.57 מעלות צפון, 55.47 מעלות מזרח, בשלג עמוק בטייגה, כ-180 ק״מ צפונית לפרם.",
      "taiga": "טייסי מסוקי החיפוש מוצאים את המצנח האדום רק כעבור שעות. הצוות מבלה שני לילות ביער, במינוס 5 ובקור גדול יותר, לפני שהם גולשים בסקי אל מסוק.",
      "pathAscent": "זמני האירועים שפורסמו, עם גבהים ומרחקים ביניהם משוערים",
      "pathOrbit": "המסלול שפורסם, נסחף במשך יום, הצתת הבלימה בשעה ובמקום שהם שלנו, והכניסה והמצנח מצוירים ביניהם",
      "srcWiki": "Voskhod 2, Wikipedia (זמני ההליכה בחלל, המסלול, הנחיתה)",
      "srcRocket": "Voskhod (rocket), Wikipedia (זמני הבעירה של שלושת השלבים)",
      "srcGrahn": "סוון גראהן, “The Voskhod 2 mission revisited” (הירידה האוטומטית שנכשלה, ההוראה לעבור לירידה ידנית, בציטוט מיומנו של הגנרל קמנין)",
      "srcNssdc": "Voskhod 2, NASA NSSDCA Master Catalog (שיגור ומסלול)"
    },
    "sts-1": {
      "title": "STS-1: הטיסה הראשונה של Columbia",
      "blurb": "קנדי, 12 באפריל 1981: ג׳ון יאנג ורוברט קריפן מטיסים את מעבורת החלל הראשונה מ-Launch Complex 39A למסלול, וכעבור 54 שעות מנחיתים אותה בדאייה על קרקעית האגם היבש באדוארדס.",
      "chPad": "Launch Complex 39A",
      "chAscent": "המראה",
      "chSrb": "המאיצים",
      "chMeco": "כיבוי המנועים הראשיים",
      "chOrbit": "Orbit",
      "chHome": "הדרך הביתה",
      "chEntry": "Entry",
      "chLand": "Runway 23",
      "ready": "T−10 שנ׳ ב-Launch Complex 39A, מרכז החלל קנדי: Columbia, מכל חיצוני לבן ושני מאיצי דלק מוצק. 12:00:04 UTC ב-12 באפריל 1981, עשרים שנה בדיוק אחרי Vostok 1. ב-STS-1 וב-STS-2 המכל היה צבוע לבן.",
      "ignition": "T−6.6 שנ׳: שלושת המנועים הראשיים נדלקים, וכל הערימה מתנדנדת קדימה, לכיוון רגלי הצוות, ובחזרה.",
      "liftoff": "המראה: המאיצים נדלקים כשהערימה חוזרת לאנך. קריפן השווה זאת למעוט קיטור. כן השיגור מצויר פשוט, ותעלת הלהבות היא שלנו.",
      "roll": "אחרי שהיא מתרחקת מהמגדל, הערימה מתגלגלת אל הכיוון שלה, 067 מעלות, ועוברת למצב ראש למטה, המעבורת מתחת למכל, כדי לחסוך מהכנפיים עומס. (מצויר כבר על הכיוון.)",
      "maxq": "T+56 שנ׳: Max Q, במאך 1.06 וב-29 kPa. המנועים הראשיים הונמכו ל-65 אחוזים כדי לעבור אותו.",
      "srb": "T+2 דקות ו-12 שניות: המאיצים, שביצועיהם היו טובים מהצפוי, משוחררים בגובה 53 ק״מ, 2.8 ק״מ גבוה מהמתוכנן. הם נופלים לאוקיינוס האטלנטי במצנחים.",
      "meco": "T+8 דקות ו-34 שניות: כיבוי המנועים הראשיים בגובה 118 ק״מ.",
      "tank": "18 שניות אחר כך המכל החיצוני משוחרר. הוא מתפרק באוויר ונופל לאוקיינוס ההודי.",
      "oms1": "T+10 דקות ו-34 שניות: הצתת ה-OMS הראשונה, 86 שניות, בשני המנועים שבתרמילי הזנב של המעבורת (לא מצויר: הלהבה כמעט בלתי נראית).",
      "oms2": "T+44 דקות ו-2 שניות: ההצתה השנייה, 75 שניות, בשיא הטיפוס: 246 על 248 ק״מ, 40.3 מעלות, 89.9 דקות. שעת נקודת הרום היא של הדו״ח; הנתיב אליה הוא שלנו.",
      "doors": "דלתות תא המטען נפתחות כדי שהרדיאטורים יוכלו לפעול, לפני סוף ההקפה השנייה, אחרת הצוות היה צריך לחזור הביתה. השעה היא שלנו. בטלוויזיה הם רואים אריחים שנשרו מתרמילי ה-OMS.",
      "oms3": "T+6 שע׳ 20 דק׳ 46 שנ׳ ו-7 שע׳ 05 דק׳ 32 שנ׳: שתי הצתות במנוע יחיד מעלות את המסלול ל-274 ק״מ. הצוות מבלה כ-53 שעות במסלול בבדיקת המכונה.",
      "wake": "יום 3: ארוחת בוקר, אחסון, חליפות המפלט, ודלתות התא נסגרות לקראת הכניסה. יאנג וקריפן נחגרים. המסלול שלהם השלים 35 הקפות.",
      "deorbit": "בהקפה ה-36, מעל דרום האוקיינוס ההודי, הצתה של 160 שניות בשני מנועי ה-OMS. השעה והמקום שלה הם שלנו, כ-55 דקות לפני השדה. יאנג מרים את חרטום Columbia אל זווית הכניסה, חרטום למעלה.",
      "entry": "ממשק הכניסה בגובה 120 ק״מ, כ-8 110 ק״מ מהשדה, ב-28 240 קמ״ש. זווית ההתקפה היא 40 מעלות עד שהחלק הקשה של החימום עובר. השחזור הזה מציב את הממשק מעל מערב האוקיינוס השקט; הדו״ח אומר מעל מזרחו.",
      "blackout": "זוהר ורוד בגובה 100 ק״מ; שני האנשים מורידים את מגני הקסדה. כ-21 דקות ללא רדיו, 16 מהן בגלל האוויר המיונן. את רוב הכניסה מטיסים המחשבים, עם היפוכי גלגול במאך 18.5 ו-9.8.",
      "bigsur": "חוף קליפורניה ליד ביג סור, במאך 7 ובגובה 41 ק״מ. Columbia טסה 583 ק״מ לרוחב קו המסלול שלה כדי להגיע לשדה, וזה מצויר.",
      "hac": "יאנג לוקח את הבקרים. היפוכי הגלגול במאך 4.8 ו-2.8 הושלמו, פנייה רחבה שמאלה אל מסלול 23 על קרקעית האגם, ומטוס ליווי T-38 מצטרף. גודל הפנייה הוא שלנו.",
      "touch": "T+54 שע׳ 20 דק׳ 53 שנ׳, 18:20:57 UTC: הגלגלים הראשיים נוגעים בקרקע ב-339 קמ״ש, לאט יותר ובערך 800 מ׳ הלאה לאורך המסלול מהמתוכנן, באדוארדס, מסלול 23. הורדת כן הנסע מצוירת כמה שניות לפני כן.",
      "stop": "יאנג: “זו מכונת הטיסה החשמלית לגמרי הגדולה בעולם. זה מה שאני אומר לך. זה היה סופר!” 36 הקפות, 1 729 348 ק״מ, 2 ימים, 6 שעות, 20 דקות ו-53 שניות.",
      "pathAscent": "זמני האירועים והגבהים שפורסמו, עם המרחקים ביניהם משוערים",
      "pathOrbit": "ההצתות והמסלולים שפורסמו, מחוברים בקשתות; הצתת היציאה מהמסלול, הכניסה והגישה מצוירות ביניהם; השעות והמקומות שבחרנו מצוינים בכיתובים",
      "srcWiki": "STS-1, Wikipedia (זמני אירועים וגבהים, המסלולים, ההצתות, הכניסה והנחיתה), על פי מסמכי המשימה של NASA",
      "srcNssdc": "STS-1 Columbia, NASA NSSDCA Master Catalog (שיגור ונחיתה)"
    },
    // 1.7.7: Hubble's deployment and the first Falcon 9 landing — machine-translated and agent-checked 12 Dec 2026 (they were English until then)
    "hubble-deployment": {
      "title": "שחרור Hubble מ-Discovery",
      "blurb": "STS-31, 25 באפריל 1990: הזרוע מרימה את טלסקופ החלל Hubble מתא המטען של Discovery, לוחות השמש שלו נפרשים (אחד מהם נעצר), האנטנות שלו נפתחות, וב-19:38 UTC סטיבן הוולי משחרר אותו.",
      "chBay": "בתא המטען",
      "chLift": "החוצה מהתא",
      "chArrays": "לוחות השמש",
      "chStop": "אחד נעצר",
      "chAntennas": "האנטנות",
      "chSwing": "אל נקודת השחרור",
      "chRelease": "שחרור",
      "chAway": "מתרחקים לאחור",
      "ready": "יום טיסה 2, 25 באפריל 1990, בגובה 613 ק״מ. תא המטען של Discovery פתוח, וטלסקופ החלל Hubble, באורך 13.2 מ׳, יושב בעריסה שלו. המקום שבו המעבורת נמצאת מעל כדור הארץ, וכל שעה כאן מלבד השחרור, הם שלנו: המקורות נותנים את השחרור ומעט מאוד מעבר לו.",
      "grapple": "מפעיל הקצה של הזרוע סוגר את הלולאה שלו על נקודת האחיזה, ליד אחד ממנגנוני האנטנה של הטלסקופ. סטיבן הוולי מפעיל את הזרוע מסיפון הטיסה האחורי. מפרקי הזרוע מצוירים כזרוע בת שתי חוליות שמגיעה לכל מקום; הם אינם נתוני טלמטריה.",
      "umbilical": "הטלסקופ עובר לחשמל משלו, ואספקת החשמל מהמעבורת אליו נכבית (NASA). התפסים שהחזיקו אותו בתא, שניים על הדפנות ואחד ברצפה, הם שלנו בצורתם ובתזמונם.",
      "unberth": "הזרוע מרימה את הטלסקופ ישר למעלה מהעריסה. השעה והגובה הם שלנו.",
      "arrays": "לוחות השמש, מגולגלים על תופים ומקופלים לאורך הגוף לשיגור, מונפים החוצה מהצדדים. אופן אחסונם מצויר לפי תצלומים, לא לפי שרטוטים. הלוחות הראשונים האלה, בצבע צהוב-זהוב, הוחלפו ב-1993.",
      "unroll": "הלוח הראשון נפרש לאורך המוטות שלו לכ-7 מ׳ על 2.5 מ׳. כמה זמן זה לקח הוא שלנו.",
      "stop": "הלוח השני נפרש חלקית ונעצר. מקנדלס וסאליבן ממתינים בתא הלחץ, שהלחץ בו הופחת חלקית, למקרה שתידרש הליכה בחלל כדי לשחרר אותו. איזה לוח זה היה מסופר בשתי דרכים; זה שמצויר הוא שלנו.",
      "wait": "הבקרים מנסים שוב ושוב, והמסלול עובר דרך צל כדור הארץ ויוצא ממנו. השחרור, שתוכנן להקפה ה-19, נדחה בהקפה אחת. כמה זמן זה לקח, ומתי, הוא שלנו.",
      "free": "הניסיון האחרון מהקרקע מצליח, והלוח נפרש עד הסוף; אין צורך בהליכה בחלל. הזמן הוא שלנו.",
      "antennas": "שני מוטות האנטנות בעלות ההגבר הגבוה נפתחים בקפיצה, כלפי מטה והחוצה, והצלחות שלהן משתחררות. אופן קיפולן, ומתי, הם שלנו.",
      "swing": "הזרוע מניפה את הטלסקופ למעלה אל נקודת השחרור, מעל התא. הדרך היא שלנו.",
      "readyRelease": "מערכות הכיוון של Hubble מופעלות ונבדקות כשהזרוע עדיין מחזיקה בו. כל מערכת נבדקת לפני שהזרוע משחררת (NASA).",
      "release": "19:38 UTC, 25 באפריל 1990, 31 שעות ו-4 דקות אחרי ההמראה: הוולי פותח את הלולאה ו-Hubble חופשי. Jonathan's Space Report נותן 19:38; America Space אומר 3:37 אחר הצהריים EDT.",
      "away": "הטלסקופ נשאר תלוי במקום שבו הונח, ו-Discovery נסוגה ממנו. לפי America Space, בסיפון הטיסה צעקו שיביאו מצלמה. הזרוע נסוגה.",
      "pulses": "Discovery מפעילה את המדחפים שלה פעמיים בפולסים כדי להעלות מעט את המסלול, כך שהיא נסחפת בהתמדה מאחור. הזמנים וגודל הפולסים הם שלנו.",
      "trail": "Discovery נשארת ליד Hubble כיומיים, כאמצעי זהירות (NASA); התוכנית הייתה לעקוב אחריו במרחק של כ-40 מיילים ימיים, למקרה שדלת הצמצם תעשה בעיות.",
      "pathOrbit": "מעגל בגובה 613 ק״מ ב-28.45 מעלות, כפי שפורסם; המקום לאורכו נבחר על ידינו כך שיהיה באור השמש",
      "pathHst": "הטלסקופ מרגע השחרור, במסלול שבו שוחרר",
      "srcNasa": "STS-31, דף הארכיון של NASA על מעבורות החלל (שעת השיגור, מסלול)",
      "srcKit": "ערכת העיתונות של STS-31, NASA (תוכנית הפריסה, משימות הצוות, ההקפה ה-19, המעקב)",
      "srcJsr": "Jonathan's Space Report מס׳ 36 (שחרור ב-19:38 UTC, עיכוב של הקפה, הלוח שלא נפתח)",
      "srcAmerica": "America Space, “Somebody Get a Camera” (הלוחות, האנטנות, פולסי המדחפים, 3:37 אחר הצהריים EDT)"
    },
    "falcon9-og2-2": {
      "title": "הנחיתה הראשונה של Falcon 9",
      "blurb": "קייפ קנוורל, 21 בדצמבר 2015: טיסה 20 של Falcon 9 מרימה 11 לווייני ORBCOMM, והשלב הראשון שלה חוזר ל-Landing Zone 1, הנחיתה הראשונה של שלב ראשון של רקטה מסלולית.",
      "chPad": "Launch Complex 40",
      "chAscent": "המראה",
      "chSep": "כיבוי והיפרדות",
      "chReturn": "Boostback",
      "chEntry": "הדרך למטה",
      "chLanding": "Landing Zone 1",
      "ready": "T−10 שנ׳, Space Launch Complex 40, קייפ קנוורל, 8:29 בערב ב-21 בדצמבר 2015: Falcon 9 Full Thrust, בגובה 70 מ׳, בטיסתה הראשונה, נושאת 11 לווייני ORBCOMM. לילה; הרקטה מצוירת באור של פנס שלנו. SpaceX מכנה את הנחיתה “מטרת ניסוי משנית”.",
      "ignition": "T−3 שנ׳: תשעת מנועי ה-Merlin של השלב הראשון נדלקים.",
      "liftoff": "המראה ב-01:29:00 UTC ב-22 בדצמבר. השלב הראשון הוא 41 מ׳ מתוך ה-70.",
      "mach1": "T+1:05: מאך 1, לפי השחזור של השידור.",
      "maxq": "T+1:13: max Q, הרגע שבו האוויר לוחץ הכי חזק; המנועים הונמכו לשם כך.",
      "meco": "T+2:23: כיבוי המנועים הראשיים בגובה 75 ק״מ וב-1.67 ק״מ בשנייה (לפי השחזור של השידור; SpaceX תכננה T+2:20).",
      "sep": "T+2:25: השלבים נפרדים. השלב הראשון מסתובב, זנב קדימה, בעזרת מדחפי הגז הקר שלו, וזה מצויר על פני כחצי דקה; כמה זמן זה לקח הוא שלנו.",
      "s2": "T+2:34: מנוע הוואקום של השלב השני נדלק, והשלב מתרחק. הנתיב שלו מצויר רק לקטע קצר, והוא שלנו.",
      "fairing": "T+2:48: שני חצאי כיסוי המטען, בקוטר 5.2 מ׳, משוחררים.",
      "boostback": "T+3:47: שלושה ממנועי השלב הראשון נדלקים להצתת החזרה, שמסובבת את הנתיב שלו בחזרה לעבר הכף. משך הבעירה הוא שלנו: כ-35 שניות בציור הזה.",
      "fins": "ארבעת סנפירי הסבכה נפתחים כדי לנווט את השלב באוויר. מתי זה קרה הוא שלנו.",
      "coast": "השלב חולף על פני השיא, בגובה של כ-190 ק״מ בציור הזה (שלנו), ומתחיל לרדת.",
      "entry": "T+8:01: שלושה מנועים נדלקים שוב להצתת הכניסה, כדי להאט את השלב לפני האוויר הסמיך.",
      "entryEnd": "T+8:21: הצתת הכניסה הסתיימה. בנפילה דרך האוויר, השלב מנווט בעזרת הסנפירים.",
      "landingBurn": "T+9:11: מנוע אחד נדלק להצתת הנחיתה, שצריכה לעצור את השלב על המשטח. היא נמשכת 33 שניות.",
      "legs": "ארבע רגלי הנחיתה, שהיו מקופלות לאורך הצד במהלך הטיסה, נפתחות למטה כמה שניות לפני הנגיעה. מתי, זה שלנו.",
      "touch": "T+9:44, 01:38:44 UTC: השלב הראשון עומד על Landing Zone 1, משטח עגול בקוטר 86 מ׳ עם צלב עליו, כ-9 ק״מ דרומית לכן שממנו יצא. אף שלב ראשון של רקטה מסלולית לא נחת לפני כן.",
      "sats": "בינתיים השלב השני משחרר את 11 הלוויינים, מ-T+14:26 עד T+19:05 (לא מצויר), ואחר כך מצית שוב את המנוע שלו כדי להראות שהוא מסוגל, לקראת טיסה עתידית.",
      "pathAscent": "זמני האירועים שפורסמו, והגובה והמהירות שפורסמו בכיבוי המנועים הראשיים, עם הטיפוס ביניהם שלנו; הרקטה טסה בחושך ומצוירת מוארת בפנס",
      "pathBooster": "זמני הבעירה ומקום הנחיתה שפורסמו, עם הקשת, מהירויותיה ואורך הצתת החזרה שהטסנו בעצמנו כמסה נקודתית; מצויר מואר בפנס",
      "pathStage2": "השלב השני מרגע ההיפרדות, נדחף על ידינו בכיוון שבו נע; הוא נעצר במקום שבו התמונה נעצרת",
      "srcKit": "SpaceX, ערכת העיתונות של משימת ORBCOMM-2, 21 בדצמבר 2015 (התוכנית: הזמנים, ההצתות, הנחיתה כמטרת ניסוי משנית)",
      "srcRecon": "Spaceflight101, “Reconstruction: Milestone Falcon 9 Flight with eleven OG2 Satellites” (זמני האירועים מהשידור, MECO ב-75 ק״מ וב-1.67 ק״מ בשנייה)",
      "srcWiki": "Falcon 9 flight 20, Wikipedia (שעת השיגור, המטען, ההצתה החוזרת של השלב השני)",
      "srcLz": "Landing Zones 1 and 2, Wikipedia (המקום, והמשטחים בקוטר 282 רגל המסומנים ב-X)"
    },
    "demo-saturn": {
      "title": "Saturn V: מההצתה ועד ניתוק השלב",
      "blurb": "שלוש הדקות הראשונות של Apollo 11, 16 ביולי 1969, ממשטח השיגור Launch Complex 39A.",
      "chIgnition": "הצתה",
      "chLiftoff": "המראה",
      "chClimb": "דרך max Q",
      "chStaging": "ניתוק שלב",
      "ignition": "T−8.9 שנ׳: רצף ההצתה מפעיל את חמשת מנועי ה-F-1, קודם המרכזי, ואחר כך הזוגות החיצוניים.",
      "holddown": "זרועות העיגון מחזיקות את הערימה על המשטח עד שכל חמשת המנועים בדחף מלא.",
      "liftoff": "המראה, 13:32:00.6 UTC: חמישה מנועי F-1, כ-33 800 קילו-ניוטון, מרימים כמעט 3 000 טון.",
      "tower": "אחרי שהערימה מתרחקת מהמגדל, היא מתגלגלת אל כיוון הטיסה שלה, 72 מעלות ממזרח לצפון.",
      "maxq": "אחרי דקה היא חוצה את מהירות הקול; אחר כך max Q, כשהאוויר דוחף חזק ביותר: 35 kPa (735 lb/ft²).",
      "ceco": "T+135 שנ׳: המנוע המרכזי נכבה, כדי לשמור את התאוצה מתחת ל-4 g.",
      "staging": "T+161.7 שנ׳: המנועים החיצוניים נכבים. בגובה של כ-67 ק״מ ה-S-IC נופל, ורקטות הבלימה שלו יורות.",
      "sii": "T+163.0 שנ׳: חמשת מנועי ה-J-2 של ה-S-II נדלקים. מימן בוער חיוור וכמעט שקוף.",
      "interstage": "טבעת הביניים נושרת; ב-T+197.9 שנ׳ מגדל הבריחה נזרק. מסלול ההמתנה בעוד 8.5 דקות.",
      "pathAscent": "זמני הדו״ח של משימת Apollo 11, הגבהים ביניהם משוערים",
      "sources": "דו״ח משימת Apollo 11, NASA MSC-00171, 1969 (טבלה 3-I, רצף אירועים; סעיף 7.1, שיגור)"
    },
    "vostok-1": {
      "title": "Vostok 1: האדם הראשון בחלל",
      "blurb": "יורי גגרין, 12 באפריל 1961: מבייקונור, הקפה אחת סביב כדור הארץ, אל שדה ליד סמלובקה, על שעון המשימה, ב-108 דקות.",
      "chPad": "הזינוק של גגרין",
      "chAscent": "עלייה",
      "chOrbit": "הקפה אחת",
      "chRetro": "ירי הבלימה",
      "chEntry": "כניסה",
      "chEject": "פליטת הטייס",
      "chLand": "נחיתה",
      "ready": "בייקונור, אתר 1, 06:07 UTC. יורי גגרין, בן 27, בקפסולה שעל גבי הטיל R-7.",
      "korolev": "סרגיי קורולב ברדיו: ״שלב מקדים… ביניים… ראשי… המראה!״",
      "liftoff": "המראה. גגרין: ״Poyekhali!״, ״יוצאים לדרך!״",
      "boosters": "T+119 שנ׳: ארבע רקטות העזר שמסביב נכבות ונושרות.",
      "shroud": "T+156 שנ׳: המעטפת שמעל הקפסולה נזרקת.",
      "core": "T+300 שנ׳: שלב הליבה מוצה ונושר; השלב האחרון נדלק.",
      "earth": "בערך T+6 דקות, גגרין: ״אני רואה את כדור הארץ. הראות טובה.״",
      "kosberg": "בערך T+10 דקות השלב האחרון נכבה. גגרין: ״קוסברג עבד!״, על שם מתכנן המנוע שלו.",
      "orbit": "במסלול: 181 על 327 ק״מ, נטוי 64.95 מעלות לקו המשווה, 89.1 דקות להקפה. הקפסולה מתנתקת מהשלב.",
      "retro": "T+שעה ו-18 דקות, מעל החוף המערבי של אפריקה: רקטת הבלימה יורה כ-42 שניות. הזמן והמקום שלה פורסמו; הגודל שלה כאן מותאם לנחיתה.",
      "wires": "מודול המכשירים אמור להיפרד עשר שניות אחרי ירי הבלימה. צרור חוטים מחזיק אותו; השניים מתגלגלים יחד באוויר.",
      "entry": "החוטים נשרפים והכדור מתיישב כשמגן החום קדימה. גגרין דיווח אחר כך על יותר מ-10 g.",
      "eject": "בגובה 7 ק״מ הפתח נפתח בפיצוץ והכיסא יורה את גגרין החוצה. הכדור של Vostok נחת חזק מדי בשביל אדם שבתוכו.",
      "chutes": "בגובה 2.5 ק״מ החופה הראשית של הקפסולה נפתחת, ברוחב 27 מ׳; החופה של הטייס עצמו נפתחה כמעט מיד. הכיסא נופל חופשי.",
      "landing": "T+שעה ו-48 דקות: גגרין נוחת 26 ק״מ דרום-מערבית לאנגלס, מחוז סרטוב, 108 דקות אחרי השיגור. המקורות חלוקים בעשר דקות לגבי הנחיתה.",
      "pathAscent": "העלייה היא זמני האירועים שפורסמו, מחוברים בעקומות חלקות; הגבהים והמרחקים ביניהם שלנו",
      "pathOrbit": "המסלול, ירי הבלימה והכניסה הם קשתות של שני גופים שהותאמו לזמנים שפורסמו ולשדה הנחיתה, לא נתוני מעקב",
      "pathPilot": "הירידה מתחת לחופה של הטייס מצוירת; שום מקור לא נותן את המרחק לקפסולה",
      "srcWiki": "ויקיפדיה, Vostok 1 (זמני אירועים, מסלול, ציטוטים; נקרא ב-2 בנובמבר 2026)",
      "srcNssdc": "NASA NSSDCA, Vostok 1 (מסלול, חללית)"
    },
    "apollo-11": {
      "title": "Apollo 11: אל הירח וחזרה",
      "blurb": "Launch Complex 39A, 16 ביולי 1969, עד האוקיינוס השקט ב-24 בו: ההמראה, הירח, בסיס השלווה והבית, על שעון המשימה.",
      "chIgnition": "הצתה",
      "chLiftoff": "המראה",
      "chStaging": "ניתוק שלב",
      "chParking": "מסלול המתנה",
      "chTli": "יוצאים לירח",
      "chCoast": "שלושה ימים בדרך",
      "chLoi": "אל מסלול הירח",
      "chUndock": "Eagle מתנתק",
      "chDescent": "ירידה בהנעה",
      "chSurface": "בסיס השלווה",
      "chAscent": "בחזרה למעלה",
      "chDock": "עגינה",
      "chTei": "הביתה",
      "chEntry": "כניסה",
      "chSplash": "נחיתה בים",
      "ignition": "T−8.9 שנ׳: רצף ההצתה מפעיל את חמשת מנועי ה-F-1, קודם המרכזי, ואחר כך הזוגות החיצוניים.",
      "liftoff": "המראה, 13:32:00 UTC: חמישה מנועי F-1, כ-33 800 קילו-ניוטון, מרימים כמעט 3 000 טון.",
      "tower": "אחרי שהערימה מתרחקת מהמגדל, היא מתגלגלת אל כיוון הטיסה שלה, 72 מעלות ממזרח לצפון.",
      "maxq": "אחרי דקה היא חוצה את מהירות הקול; אחר כך max Q, כשהאוויר דוחף חזק ביותר: 35 kPa.",
      "ceco": "T+135 שנ׳: המנוע המרכזי נכבה, כדי לשמור את התאוצה מתחת ל-4 g.",
      "staging": "T+161.7 שנ׳: המנועים החיצוניים נכבים. בגובה של כ-67 ק״מ ה-S-IC נופל, ורקטות הבלימה שלו יורות.",
      "sii": "T+163.0 שנ׳: חמשת מנועי ה-J-2 של ה-S-II נדלקים. מימן בוער חיוור וכמעט שקוף.",
      "interstage": "טבעת הביניים נושרת; ב-T+197.9 שנ׳ מגדל הבריחה נזרק.",
      "siicut": "T+9 דקות ו-13 שניות: ה-S-II נכבה ונושר; ה-S-IVB נדלק.",
      "parking": "T+11 דקות ו-52 שניות: מסלול המתנה, בגובה 185 ק״מ. שעתיים וחצי של בדיקות, הקפה וחצי סביב כדור הארץ.",
      "tli": "2:44:16: ה-S-IVB נדלק שוב ל-5 דקות ו-48 שניות ומביא את הערימה ל-10.8 ק״מ בשנייה. היעד הוא הירח.",
      "sla": "3:17: ארבעת הלוחות סביב מודול הנחיתה נפתחים. Columbia מתנתקת, מסתובבת ומתחברת אף אל אף עם Eagle (לא מצויר).",
      "extract": "בערך 3:57: Columbia שולפת את Eagle מה-S-IVB. השלב המוצה נשאר מאחור.",
      "coast": "שלושה ימים אל הירח, 384 000 ק״מ, מצוירים במהירות של כ-8 000 פעמים המהירות האמיתית. הכלי באורך 11 מטרים, ולכן הוא נקודה.",
      "loi": "75:49:50, מאחורי הירח וללא קשר רדיו: מנוע השירות בוער שש דקות כדי להילכד.",
      "lunarorbit": "מסלול סביב הירח, בגובה של כ-100 ק״מ, שעתיים להקפה.",
      "undock": "100:12: Eagle, עם ארמסטרונג ואולדרין, מתנתק מ-Columbia, שבה נשאר קולינס.",
      "pdi": "102:33:05: הירידה בהנעה מתחילה, בגובה 15 ק״מ וכ-500 ק״מ לפני האתר.",
      "landing": "המחשב היה נוחת במכתש זרוע סלעים. ארמסטרונג לוקח את הבקרים וממשיך לטוס, עם דלק פחות מדקה.",
      "landed": "102:45:40, 20:17:40 UTC. “Houston, Tranquility Base here. The Eagle has landed.”",
      "step": "109:24:15, 02:56 UTC ב-21 ביולי: ארמסטרונג יורד מהסולם.",
      "smallstep": "“That's one small step for [a] man, one giant leap for mankind.” ארמסטרונג, 109:24:48; הקליפ הוא ההקלטה של NASA.",
      "liftoffe": "124:22: שלב העלייה ממריא משלב הירידה, שנשאר על הירח. 17:54 UTC ב-21 ביולי.",
      "rendezvous": "Eagle רודף אחרי Columbia למעלה, מ-18 ק״מ עד 100 ק״מ. התמרונים מצוירים כצורה, לא כתמרוני המשימה עצמה.",
      "docked": "128:03, 21:35 UTC: עגינה. הצוות ו-21.5 ק״ג של סלעי ירח עוברים.",
      "jettison": "130:09: שלב העלייה של Eagle משוחרר כדי להמשיך להקיף את הירח.",
      "tei": "135:23:42, בצד הרחוק: מנוע השירות יורה 2 דקות ו-30 שניות. הביתה.",
      "home": "יומיים וחצי חזרה, אותם 384 000 ק״מ.",
      "smsep": "194:49: מודול השירות נחתך והקפסולה מסובבת את מגן החום שלה קדימה.",
      "entry": "195:03, ממשק הכניסה, בגובה 122 ק״מ ב-11 ק״מ בשנייה. המגן זוהר; עד כ-6 g.",
      "drogue": "בערך 195:12: שני מצנחי בלימה, ואחר כך שלושה ראשיים.",
      "mains": "שלושה מצנחים ראשיים, ברוחב 25 מ׳, מאטים את הקפסולה לכ-9 מ׳ בשנייה.",
      "splash": "195:18:35, 16:50:35 UTC ב-24 ביולי: נחיתה באוקיינוס השקט, 24 ק״מ מנושאת המטוסים USS Hornet (לא מצוירת). שמונה ימים, שלוש שעות, 18 דקות.",
      "pathAscent": "זמני האירועים של דו״ח המשימה, עם גבהים ומרחקים ביניהם משוערים",
      "pathTrip": "משוחזר מזמני האירועים של יומן הטיסה כקשתות של שני גופים: חרוט החוצה, מעגל סביב הירח, חרוט הביתה; לא נתוני מעקב",
      "pathLm": "הירידה מצוירת לאחור מבסיס השלווה והמפגש הוא צורה; זמני האירועים הם של המשימה",
      "srcReport": "דו״ח משימת Apollo 11, NASA MSC-00171, 1969 (זמני אירועים, שיגור, נחיתה)",
      "srcJournal": "יומן הטיסה של Apollo 11, NASA (זמני אירועים עד השנייה)",
      "srcClip": "המילים הראשונות של ארמסטרונג על הירח: הקלטה של NASA, נחלת הכלל, מ-Wikimedia Commons",
      "srcLanding": "הודעת הנחיתה: הקלטה של NASA, נחלת הכלל, מ-Wikimedia Commons"
    },
    "artemis-ii": {
      "title": "Artemis II: סביב הירח",
      "blurb": "Launch Complex 39B, 1 באפריל 2026, עד האוקיינוס השקט ליד סן דייגו ב-10 בו: ארבעה אנשים סביב הצד הרחוק של הירח, על שעון המשימה.",
      "chPad": "משטח 39B",
      "chLiftoff": "המראה",
      "chStaging": "הרקטות הצדדיות נפרדות",
      "chOrbit": "מסלול גבוה סביב כדור הארץ",
      "chTli": "יוצאים לירח",
      "chMoon": "הצד הרחוק",
      "chHome": "חוזרים הביתה",
      "chEntry": "כניסה",
      "chSplash": "נחיתה בים",
      "ready": "Launch Complex 39B, מרכז החלל קנדי, 1 באפריל 2026. Wiseman, Glover, Koch ו-Hansen על סיפון Orion, שעל גבי Space Launch System.",
      "cored": "T−6.4 שנ׳: ארבעת מנועי ה-RS-25 של שלב הליבה מתניעים. טס, כמתוכנן.",
      "liftoff": "המראה, 22:35:12 UTC (6:35 אחר הצהריים EDT): שתי הרקטות הצדדיות בנות חמשת הקטעים נדלקות באפס. טס.",
      "srb": "בערך T+2 דקות: הרקטות הצדדיות נכבות ונפרדות בגובה 48 ק״מ, ב-5 000 קמ״ש. טס; הן נוחתות באוקיינוס האטלנטי.",
      "las": "מתוכנן, T+3 דקות ו-22 שניות: מגדל הבריחה נזרק. הטיסות שדווחו לא נותנות את השנייה; זו של תוכנית הטיסה.",
      "meco": "מתוכנן, T+8 דקות: שלב הליבה נכבה, בקשת תת-מסלולית עם אפוגאה ליד 2 300 ק״מ. הזמן של תוכנית הטיסה.",
      "coresep": "שלב הליבה משוחרר ונופל לכניסה הרסנית מעל האוקיינוס השקט, כשעתיים אחרי השיגור. טס.",
      "prb": "בערך T+50 דקות, בראש הקשת: השלב העליון בוער כדי להרים את הנקודה הנמוכה מתוך האוויר. טס, השנייה לא פורסמה.",
      "arb": "שעה אחר כך, בנקודה הנמוכה: בעירה של 15 דקות מרימה את הצד הרחוק של המסלול ל-70 000 ק״מ, הקפה של כמעט יום. טס.",
      "fairings": "מתוכנן: שלושת הלוחות סביב מודול השירות נזרקים; ארבעת מערכי השמש נפתחים. הזמן של תוכנית הטיסה, מצויר כאן פרוס.",
      "arrays": "ארבעת המערכים של Orion בחוץ: הם יפיקו את החשמל שלה במשך עשרה ימים.",
      "sep": "מתוכנן: Orion נפרדת מהשלב העליון; אחר כך Glover מטיס אותה ביד לצד השלב כ-70 דקות. זמן ההיפרדות לא פורסם.",
      "tli": "יום טיסה 2, כ-25 שעות מההתחלה: המנוע הראשי של מודול השירות בוער 5 דקות ו-49 שניות, אל הירח. טס; הדקה המוצגת היא של תוכנית הטיסה.",
      "outbound": "ארבעה ימים בדרך החוצה. בעירת תיקון אחת בדרך החוצה בוצעה, 17.5 שניות ביום טיסה 5; היא קטנה מדי לצייר.",
      "record": "17:56 UTC ב-6 באפריל: Orion עוברת את שיא המרחק של Apollo 13 מ-1970, 248 655 מיילים מכדור הארץ. טס.",
      "moon": "יום טיסה 6: Orion נכנסת לתחום ההשפעה של הירח. היא לא תקיף: היא טסה סביב הצד הרחוק ונופלת הביתה.",
      "los": "22:46 UTC: מאחורי הירח, בלי קשר במשך 38 דקות. טס.",
      "closest": "הקרבה הגדולה ביותר, 23:00 UTC ב-6 באפריל: 6 545 ק״מ מעל הצד הרחוק של הירח. טס.",
      "far": "23:02 UTC: הכי רחוק מכדור הארץ, 406 771 ק״מ. טס.",
      "aos": "23:24 UTC: קשר שוב מאחורי הירח. טס.",
      "home": "ארבעה ימים הביתה. שלוש בעירות תיקון בדרך חזרה בוצעו, של 15, 9 ו-8 שניות; הן קטנות מדי לצייר.",
      "esmsep": "מתוכנן: מודול השירות משוחרר כ-20 דקות לפני הכניסה. זמן השחרור לא פורסם; מצויר זה של תוכנית הטיסה.",
      "entry": "ממשק הכניסה, מתוכנן כ-13 דקות לפני הנחיתה בים: בגובה 122 ק״מ ב-11 ק״מ בשנייה, מגן החום זוהר. כניסה ישירה תלולה יותר החליפה את כניסת הקפיצה המתוכננת. טס.",
      "drogue": "מצנחי בלימה, ואחר כך מצנחי טייס ושלוש חופות ראשיות, ברוחב 35 מ׳. טס; הזמנים הם של תוכנית הטיסה.",
      "mains": "שלושה מצנחים ראשיים מורידים את הקפסולה אל הים.",
      "splash": "נחיתה בים, 00:07:27 UTC ב-11 באפריל (5:07 אחר הצהריים PDT, 10 באפריל), 32.3 צפון 117.8 מערב, דרום-מערב לסן דייגו; USS John P. Murtha אוספת את הצוות (הספינה לא מצוירת). תשעה ימים, שעה אחת, 32 דקות. טס.",
      "pathAscent": "זמני האירועים של תוכנית הטיסה עם גבהים ומרחקים ביניהם שלנו; ההמראה והיפרדות הרקטות הצדדיות טסו",
      "pathTrip": "משוחזר מהמסלול שטס, מהקרבה הגדולה ביותר וממקום הנחיתה בים, כקשתות של שני גופים והיפרבולה סביב הירח; לא נתוני מעקב",
      "srcWiki": "ויקיפדיה, Artemis II (מה שטס, עם זמנים ומרחקים; נקרא ב-2 בנובמבר 2026)",
      "srcNasa": "NASA, Artemis II (תוכנית הטיסה; מודל הטיל והקפסולה: NASA 3D Resources)"
    }
  }
};

// b200-f2-worlds: begin (forge #144, #145, #148) -- the Size and Distance sliders, the cutaways and the heliosphere (copy/en.later.js orrery, cutaway, helio). Machine-drafted like the rest of this file, not read by a native speaker.
Object.assign(COPY, {
  // forge #572 (Name the stars in your photo): begin
  "skyPhoto": {
    "pick": "לבחור תמונה",
    "drop": "או לגרור אותה לכאן",
    "private": "התמונה נקראת במכשיר הזה ואף פעם לא מועלית. שום דבר ממנה לא נשמר ולא נשלח.",
    "loading": "קוראים את התמונה…",
    "notImage": "הקובץ הזה אינו תמונה שהדפדפן הזה יכול לפתוח.",
    "tooBig": "התמונה מוצגת ב־{w} × {h} פיקסלים: גדולה מספיק כדי לתת שמות לכוכבים, קטנה מספיק למכשיר הזה.",
    "another": "תמונה אחרת",
    "modeLabel": "איך ליישר",
    "modeStars": "שני כוכבים",
    "modeRough": "זמן וכיוון",
    "howStars": "לגעת בתמונה בכוכב מוכר ולומר איזה כוכב הוא. שני כוכבים מיישרים את השמיים; שלישי בודק.",
    "howRough": "לומר מתי, איפה ולאן כוונה המצלמה, בשביל שמיים ראשונים ומקורבים. אחר כך לקבע אותם בשני כוכבים.",
    "tapStar": "לגעת בכוכב {n} בתמונה",
    "whichStar": "איזה כוכב זה?",
    "allStars": "כל הכוכבים הבהירים",
    "starMark": "כוכב {n}: {name}",
    "undo": "לבטל את הכוכב האחרון",
    "aligned": "יושר לפי {count} כוכבים: רוחב התמונה {w}°.",
    "alignedTwo": "יושר לפי שני כוכבים. אפשר להוסיף שלישי כדי לבדוק את ההתאמה.",
    "fit": "הכוכבים רחוקים בממוצע {px} פיקסלים ממקומם.",
    "fitPoor": "הכוכבים מחטיאים את מקומם ב־{px} פיקסלים בממוצע: עדשה רחבה או עין דג מעקמת את השמיים, או שכוכב נבחר בטעות.",
    "mirrored": "התמונה הזאת הפוכה כמו במראה, כמו שמצלמה קדמית מצלמת. היא נקראת כך.",
    "snap": "להצמיד לכוכבים שבתמונה",
    "snapped": "הוצמד ל־{count} כוכבים שנמצאו בתמונה.",
    "snapNone": "אף כוכב לא בלט מספיק כדי להצמיד אליו. הכוכבים שבחרת עדיין תקפים.",
    "when": "מתי צולמה",
    "whenNote": "באזור הזמן של המכשיר הזה.",
    "whenFromPhoto": "נקרא מהתמונה, במכשיר הזה.",
    "whenNone": "בלי שעה אין כוכבי לכת וירח: הם נעים על רקע הכוכבים.",
    "where": "איפה צולמה",
    "whereNone": "איפשהו על כדור הארץ",
    "whereNote": "מספיקה עיר קרובה. בלעדיה הירח עלול לסטות עד מעלה אחת.",
    "facing": "המצלמה כוונה אל",
    "height": "גובה מעל האופק",
    "heightValue": "{n}°",
    "field": "רוחב התמונה",
    "fieldValue": "{n}°",
    "fieldNote": "המצלמה הראשית של טלפון רואה כ־65°; הזום שלה 25 עד 35°.",
    "drawRough": "לצייר את השמיים",
    "roughDone": "שמיים מקורבים לפי הזמן והכיוון. לגעת בשני כוכבים כדי לקבע אותם.",
    "roughNeeds": "קודם לבחור זמן ומקום.",
    "compass": {
      "n": "צפון",
      "ne": "צפון-מזרח",
      "e": "מזרח",
      "se": "דרום-מזרח",
      "s": "דרום",
      "sw": "דרום-מערב",
      "w": "מערב",
      "nw": "צפון-מערב"
    },
    "show": "להציג",
    "showLines": "קווי קבוצות הכוכבים",
    "showNames": "שמות קבוצות הכוכבים",
    "showStars": "שמות הכוכבים",
    "showBodies": "כוכבי לכת וירח",
    "save": "לשמור את התמונה",
    "saved": "נשמרה בשם {file}.",
    "saveFailed": "לא ניתן היה ליצור את התמונה במכשיר הזה.",
    "credit": "כוכבים וקבוצות כוכבים קיבלו שמות מ־Space Radar, spaceradar.ai/sky-photo",
    "creditData": "כוכבים: HYG ו־d3-celestial. כוכבי לכת: Astronomy Engine.",
    "canvasLabel": "התמונה שלך עם שמות הכוכבים",
    "planetsFailed": "לא ניתן היה לחשב כאן את כוכבי הלכת.",
    "bodies": {
      "moon": "ירח",
      "mercury": "כוכב חמה",
      "venus": "נוגה",
      "mars": "מאדים",
      "jupiter": "צדק",
      "saturn": "שבתאי",
      "uranus": "אורנוס",
      "neptune": "נפטון"
    }
  },
  // forge #572: end
  "orrery": {
    "title": "גודל ומרחק",
    "size": "גודל נוסף",
    "sizeTrue": "אין",
    "sizeValue": "×{n}",
    "sizeTitle": "בכמה העולמות מצוירים גדולים יותר מעבר לנקודות שכבר גדולות מהמציאות, מכלום ועד ×{max}",
    "dist": "מרחק",
    "distTrue": "אמיתי",
    "distLog": "לוגריתמי",
    "distSome": "{p}% מהדרך ללוגריתמי",
    "distTitle": "כמה המרחקים מהשמש מכווצים, מאמיתי ועד לוגריתמי. הכיוונים נשארים נמדדים.",
    "presets": "תצוגות מוכנות",
    "presetTrue": "קנה מידה אמיתי",
    "presetTrueTitle": "כל עולם בגודלו האמיתי ובמרחקו האמיתי",
    "presetClass": "כיתה",
    "presetClassTitle": "עולמות ×{n} ומרחקים לוגריתמיים, כמו במודל מכני של מערכת השמש",
    "held": "במסע הכול מצויר בגודל ובמרחק אמיתיים. המחוונים יחזרו כשהמסע ייגמר.",
    "note": "המקום של כל עולם בשמיים תמיד נמדד. התג אומר פי כמה הוא מצויר גדול יותר.",
    "noteSize": "{name} — מצויר פי {n} מגודלו האמיתי, לפי מחוון הגודל.",
    "noteDist": "הוא מצויר במרחק {drawn} יחידות אסטרונומיות מהשמש, ובמציאות הוא במרחק {au} יחידות אסטרונומיות, בכיוונו האמיתי (מחוון המרחק).",
    "noteMoon": "המרחק שלו מ-{parent} מצויר פי {n} מהאמיתי, בכיוונו האמיתי, כדי שיישאר מחוץ לכוכב הלכת המוגדל.",
    "noteSun": "השמש מצוירת פי {n} מגודלה האמיתי, לפי מחוון הגודל, ובלי לכסות את כוכב חמה.",
    "badgeSun": "השמש ×{n}",
    "badgeLog": "מרחקים לוגריתמיים",
    "badgeSome": "מרחקים {p}% ללוגריתמי",
    "badgeJoin": " · ",
    "badgeTitle": "מחווני הגודל והמרחק בלשונית כוכבי לכת מציירים את התצוגה הזו."
  },
  "cutaway": {
    "button": "הצצה פנימה",
    "buttonTitle": "פתיחת {name} לשכבות, בעומקים שהמדידות נותנות",
    "title": "בתוך {name}",
    "close": "סגירת החתך",
    "model": "השכבות לפי {model}.",
    "source": "מקור",
    "layers": "שכבות, מפני השטח ומטה",
    "depthRange": "{top}–{bottom} ק״מ",
    "toCentre": "{top} ק״מ עד המרכז",
    "cls": {
      "measured": "נמדד",
      "modelled": "ממודל",
      "inferred": "מוסק"
    },
    "clsTitle": "{cls}: {source}",
    "probe": "עומק",
    "probeTitle": "גררו מטה מפני השטח אל המרכז",
    "depth": "בעומק {km} ק״מ",
    "atCentre": "המרכז",
    "layer": "שכבה",
    "pressure": "לחץ",
    "temperature": "טמפרטורה",
    "density": "צפיפות",
    "valueCls": "{value} ({cls})",
    "note": "העומקים לקוחים מהמקורות; הצבעים נבחרו. בין החלק העליון של שכבה לחלק התחתון שלה החיישן מראה ערכים שבאמצע.",
    "unknown": "עדיין אין חתך של העולם הזה.",
    "units": {
      "gpa": "{n} GPa",
      "mpa": "{n} MPa",
      "kpa": "{n} kPa",
      "millionGpa": "{n} מיליון GPa",
      "k": "{n} K",
      "millionK": "{n} מיליון K",
      "rho": "{n} g/cm³"
    },
    "kinds": {
      "crust": "קרום",
      "mantle": "מעטפת",
      "upper-mantle": "מעטפת עליונה",
      "lower-mantle": "מעטפת תחתונה",
      "outer-core": "גלעין חיצוני נוזלי",
      "inner-core": "גלעין פנימי מוצק",
      "liquid-core": "גלעין נוזלי",
      "iron-core": "גלעין ברזל",
      "molten-silicate": "שכבת סלע מותך",
      "partial-melt": "שכבה מותכת בחלקה",
      "ice-shell": "מעטה קרח",
      "ocean": "אוקיינוס",
      "hp-ice": "קרח בלחץ גבוה",
      "rock-mantle": "מעטפת סלע",
      "rock-core": "גלעין סלע",
      "hydrated-core": "גלעין של סלע וקרח",
      "molecular": "מימן והליום",
      "metallic": "מימן מתכתי",
      "dilute-core": "גלעין מדולל",
      "ice-mantle": "מים, אמוניה ומתאן",
      "convective": "אזור ההסעה",
      "radiative": "אזור הקרינה",
      "solar-core": "גלעין"
    }
  },
  "helio": {
    "chip": "ההליוספרה · ממודל",
    "chipTitle": "ממה מצוירת הבועה סביב מערכת השמש",
    "legendTitle": "ההליוספרה",
    "rowTs": "הלם הסיום, שבו רוח השמש מאטה אל מתחת למהירות הקול. צורה ממודלת שעוברת דרך שתי החציות: Voyager 1 ב-{a} יחידות אסטרונומיות, Voyager 2 ב-{b} יחידות אסטרונומיות (נמדד).",
    "rowHp": "ההליופאוזה, שבה רוח השמש פוגשת את הגז הבין-כוכבי. צורה ממודלת (Parker 1961) שעוברת דרך החציות: Voyager 1 ב-{a} יחידות אסטרונומיות, Voyager 2 ב-{b} יחידות אסטרונומיות (נמדד).",
    "rowBow": "גל החרטום, שבו הגז הבין-כוכבי נערם מלפנים. להמחשה: פי שניים ממרחק ההליופאוזה (McComas et al. 2012).",
    "rowRibbon": "סרט IBEX, רצועה בהירה ש-IBEX מדד בשמיים (Funsten et al. 2013). המרחק שלו לא נמדד: הוא מצויר במרחק {au} יחידות אסטרונומיות.",
    "rowMotion": "הדרך של השמש דרך הגז הבין-כוכבי המקומי, {v} ק״מ לשנייה (IBEX, McComas et al. 2015). החץ הוא {years} שנים ממנה, {au} יחידות אסטרונומיות.",
    "sources": "מקומות החצייה לקוחים מהמסלולים של Voyager ב-JPL Horizons, בתאריכי החצייה של NASA. צורות: Parker 1961, Wilkin 1996, בעקבות Izmodenov & Alexashov 2015 ו-Opher et al. 2015.",
    "crossing": "{craft}: {surface}, {au} יחידות אסטרונומיות, {date}",
    "motion": "הדרך של השמש, {v} ק״מ לשנייה",
    "craft": {
      "deep-voyager-1": "Voyager 1",
      "deep-voyager-2": "Voyager 2"
    },
    "surface": {
      "ts": "הלם הסיום",
      "hp": "ההליופאוזה"
    },
    "surfaceLabel": {
      "ts": "הלם הסיום (ממודל)",
      "hp": "ההליופאוזה (ממודל)",
      "bow": "גל החרטום (להמחשה)",
      "ribbon": "סרט IBEX (נמדד בשמיים)"
    },
    "date": "{d} {m} {y}",
    "months": [
      "ינו׳",
      "פבר׳",
      "מרץ",
      "אפר׳",
      "מאי",
      "יוני",
      "יולי",
      "אוג׳",
      "ספט׳",
      "אוק׳",
      "נוב׳",
      "דצמ׳"
    ]
  }
});
// b200-f2-worlds: end

// 2.0.x (internal #300, #302, #303): the glossary's star and deep-sky words (glossaryMore), the paragraphs of the Sun, Moon and planets, and the planets' lead lines. he: machine-drafted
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
      "black hole": "מקום שבו כוח המשיכה חזק כל כך שדבר לא יכול לצאת ממנו, אפילו לא אור. זה לא חור אלא הרבה חומר דחוס בחלל קטן.",
      "neutron star": "מה שכוכב כבד יכול להשאיר אחריו כשהוא מת: יותר ממסת השמש, מכווצת לכדור ברוחב של עיר.",
      "pulsar": "כוכב נייטרונים שמסתובב מהר ושולח קרניים כמו מגדלור. אנחנו רואים הבהוב בכל פעם שקרן עוברת עלינו.",
      "white dwarf": "הליבה החמה שנשארת אחרי שכוכב כמו השמש השיל את השכבות החיצוניות שלו. בגודל של כדור הארץ בערך, הוא לא יוצר חום חדש ומתקרר לאט.",
      "brown dwarf": "עצם גדול מדי להיות כוכב לכת וקטן מדי כדי לזהור כמו כוכב: בערך פי 13 עד 80 ממסת צדק. הוא פולט כמעט שום אור נראה.",
      "nebula": "ענן של גז ואבק בחלל. יש שזוהרים, יש שמסתירים את הכוכבים שמאחוריהם, ובחלק מהם נוצרים כוכבים חדשים.",
      "galaxy": "משפחה ענקית של כוכבים, גז ואבק שמוחזקים יחד על ידי כוח המשיכה. שביל החלב שלנו הוא ספירלה ברוחב של כ-100 000 שנות אור.",
      "globular cluster": "כדור של עשרות אלפי כוכבים עד מיליונים, צפופים מאוד זה לצד זה בגלל כוח המשיכה, וצפוף ביותר במרכז.",
      "habitable zone": "טווח המרחקים מכוכב שבו לכוכב לכת יכולים להיות מים נוזליים על פני השטח. זה אומר שחיים אולי אפשריים שם, לא שמישהו חי שם.",
      "exoplanet": "כוכב לכת שמקיף כוכב אחר שאינו השמש.",
      "redshift": "אור שנמתח לגלים ארוכים ואדומים יותר, כי המקור שלו מתרחק או כי המרחב נמתח בדרך. בגלקסיות רחוקות, יותר הסחה לאדום פירושה רחוק יותר.",
      "supernova": "פיצוץ של כוכב בסוף חייו, או של ננס לבן. במשך כמה שבועות הוא יכול לזרוח בבהירות של גלקסיה שלמה.",
      "light curve": "גרף של עד כמה משהו בהיר לאורך הזמן. פעימה או שקע בו יכולים להראות כוכב שמתנפח ומתכווץ, או משהו שעובר לפניו."
    },
    "worldAbout": {
      "about": {
        "sun": "השמש היא כוכב: כדור של גז לוהט מאוד וזוהר, בעיקר מימן והליום, בן כ-4.5 מיליארד שנים. היא רחבה בערך פי 100 מכדור הארץ. הליבה שלה חמה בכ-15 מיליון מעלות צלזיוס, חם מספיק להיתוך גרעיני, והאנרגיה שיוצאת משם היא מה שרוב החיים בכדור הארץ תלויים בו. כוח המשיכה שלה מחזיק יחד את כל מערכת השמש.",
        "moon": "הירח הוא הלוויין הטבעי היחיד של כדור הארץ, ברוחב של פחות משליש מכדור הארץ. זהו כדור סלעי מלא מכתשים, במרחק ממוצע של כ-384 000 ק״מ. הוא מקיף את כדור הארץ פעם אחת בכ-27 ימים ומסתובב סביב עצמו פעם אחת באותו זמן, ולכן תמיד רואים את אותו צד. הכתמים הכהים הם מישורים של לבה עתיקה. זה העולם היחיד מעבר לכדור הארץ שבני אדם ביקרו בו עד היום.",
        "mercury": "כוכב חמה הוא כוכב הלכת הקטן ביותר והקרוב ביותר לשמש, גדול רק מעט מהירח. הקרקע הסלעית שלו מכוסה מכתשים. כמעט אין לו אוויר שישמור על החום, ולכן הטמפרטורה קופצת מכ-430 °C ביום ועד כמינוס 180 °C בלילה. הוא מקיף את השמש ב-88 ימים, מהר יותר מכל כוכב לכת אחר.",
        "venus": "נוגה היא כמעט בגודל כדור הארץ: 12 104 ק״מ ברוחב, לעומת 12 742. האוויר העבה שלה עשוי בעיקר מפחמן דו-חמצני, עם עננים של חומצה גופרתית, והוא לוכד חום. הקרקע חמה בכ-464 °C, יותר מכוכב חמה וחם מספיק כדי להמיס עופרת, והאוויר לוחץ עליה בערך פי 92 חזק יותר מאשר בכדור הארץ. נוגה מסתובבת לאט ובכיוון ההפוך: סיבוב אחד נמשך 243 ימים ארציים, יותר משנה שלה, שאורכה 225.",
        "earth": "כדור הארץ הוא המקום היחיד שאנחנו יודעים שיש בו יצורים חיים. הוא כוכב הלכת היחיד עם מים נוזליים על פני השטח, ורובו מכוסה באוקיינוס. סיבוב אחד נמשך 23.9 שעות, ומסע אחד סביב השמש 365.25 ימים, ולכן מוסיפים יום מעובר אחת לארבע שנים. לאור השמש לוקח כשמונה דקות להגיע לכאן.",
        "mars": "מאדים הוא מדבר קר ומאובק ברוחב של כמחצית מכדור הארץ. הברזל בסלעים ובאבק שלו החליד, ולכן הוא נראה אדום. יש בו את הר הגעש הגדול ביותר במערכת השמש, אולימפוס מונס, ומערכת קניונים, ואלס מרינריס, ארוכה ורחבה פי יותר מעשרה מהגרנד קניון. פעם זרמו שם נהרות ואגמים; עכשיו האוויר דליל והמים שלו הם קרח או מים מלוחים מאוד.",
        "jupiter": "צדק הוא כוכב הלכת הגדול ביותר: רחב פי 11 מכדור הארץ, ויש בו מקום לכאלף כדורי ארץ. הוא עשוי בעיקר ממימן והליום, ואין בו קרקע מוצקה לעמוד עליה. הפסים שלו הם עננים קרים וסוערים של אמוניה ומים. הכתם האדום הגדול הוא סופה רחבה יותר מכדור הארץ, שצופים בה כבר יותר מ-300 שנים. סיבוב אחד נמשך רק 9.9 שעות, היום הקצר ביותר מכל כוכבי הלכת.",
        "saturn": "שבתאי הוא כדור שעשוי בעיקר ממימן והליום, רחב פי 9 מכדור הארץ. הטבעות שלו הן מיליארדי חתיכות של קרח וסלע, מגרגרי אבק ועד גושים גדולים כמו בתים. הן משתרעות לאורך כ-282 000 ק״מ, אבל בדרך כלל העובי שלהן הוא רק כ-10 מטרים. שבתאי הוא כוכב הלכת היחיד שצפוף פחות ממים, ולכן אמבטיה גדולה מספיק הייתה מצפה אותו.",
        "uranus": "אורנוס הוא ענק קרח ברוחב פי ארבעה מכדור הארץ, שוויליאם הרשל גילה ב-1781 בעזרת טלסקופ. רובו נוזל חם וצפוף של מים, מתאן ואמוניה. המתאן באוויר שלו סופג אור אדום, וזה נותן לו צבע כחול-ירקרק. הוא מוטה בכ-98 מעלות, ולכן הוא מתגלגל סביב השמש על צידו, ובכל קוטב יש כ-21 שנים של חורף חשוך.",
        "neptune": "נפטון הוא ענק קרח ברוחב פי ארבעה מכדור הארץ, וכוכב הלכת היחיד שאי אפשר לראות בעין בלבד. הצהריים שם עמומים כמו הדמדומים שלנו. שנה אחת נמשכת כ-165 שנים של כדור הארץ. הוא התגלה ב-1846 קודם כול בחישוב: אורבן לה ורייה חישב איפה הוא חייב להיות לפי התנועה המוזרה של אורנוס, ויוהן גלה ראה אותו בלילה הראשון שהסתכל."
      },
      "source": "NASA Science, {page} (science.nasa.gov/{path}/), נקרא ב-15 בנובמבר 2026"
    },
    "templates": {
      "world": {
        "what": {
          "earth": "הכוכב השלישי מהשמש, העולם היחיד שאנחנו יודעים שיש בו חיים",
          "mercury": "כוכב הלכת הקטן ביותר, והקרוב ביותר לשמש",
          "venus": "הכוכב השני מהשמש, כמעט בגודל כדור הארץ",
          "mars": "הכוכב הרביעי מהשמש, עולם מדברי וקר",
          "jupiter": "הכוכב החמישי מהשמש, והגדול מכולם",
          "saturn": "הכוכב השישי מהשמש, מפורסם בטבעות שלו",
          "uranus": "הכוכב השביעי מהשמש, מוטה על צידו",
          "neptune": "הכוכב השמיני מהשמש, והרחוק ביותר"
        }
      }
    }
  });
}

export const GLOSSARY = {
  "orbit": "נתיב סביב משהו, שמוחזק על ידי כוח המשיכה. אם מהירים מספיק הצידה, ממשיכים ליפול על פני כדור הארץ במקום לתוכו.",
  "low Earth orbit": "הקליפה העמוסה שבגובה של כ-200 עד 2000 ק״מ. התחנה, רוב הלוויינים ורוב הפסולת נמצאים כאן.",
  "geostationary": "מסלול בגובה 35 786 ק״מ שבו הקפה אחת אורכת כמו סיבוב אחד של כדור הארץ, 23 שעות ו-56 דקות. לכן נדמה שהלוויין תלוי מעל נקודה אחת.",
  "polar orbit": "מסלול מעל הקטבים. כדור הארץ מסתובב מתחתיו, ולכן הלוויין רואה בסוף כל חלק ממנו.",
  "elements": "שישה מספרים ועוד תאריך שמתארים מסלול. אם מזינים אותם לחישוב הנכון, מקבלים מיקום.",
  "epoch": "הרגע שבו קבוצת מרכיבי מסלול הייתה נכונה. ככל שמתרחקים ממנו, התשובה פחות מדויקת.",
  "apogee": "הנקודה הגבוהה של מסלול סביב כדור הארץ.",
  "perigee": "הנקודה הנמוכה של מסלול סביב כדור הארץ.",
  "perihelion": "הנקודה שבה משהו שמקיף את השמש מתקרב אליה הכי הרבה.",
  "inclination": "עד כמה מסלול נטוי ביחס לקו המשווה. תשעים מעלות עובר מעל הקטבים.",
  "propagated": "חושב קדימה ממדידה ישנה יותר. לא תצפית חדשה, והוא סוטה עם הזמן.",
  "lunar distance": "המרחק מכדור הארץ לירח, כ-384 000 ק״מ. סרגל נוח למעברים של אסטרואידים.",
  "astronomical unit": "המרחק מכדור הארץ לשמש, כ-150 מיליון ק״מ.",
  "light-time": "כמה זמן לוקח לאור לחצות מרחק. זה גם הזמן שלוקח להודעת רדיו.",
  "light-year": "המרחק שאור עובר בשנה יוליאנית אחת, כ-9.46 טריליון ק״מ. סרגל לפער בין כוכבים.",
  "magnitude": "כמה בהיר משהו נראה. הסולם הפוך: מספרים קטנים יותר הם בהירים יותר.",
  "azimuth": "כיוון במצפן במעלות. אפס הוא צפון, 90 הוא מזרח.",
  "elevation": "כמה גבוה משהו מעל האופק, במעלות. תשעים הוא ישר למעלה.",
  "terminator": "הקו בין יום ללילה על עולם.",
  "twilight": "הזמן אחרי השקיעה שבו השמיים עדיין לא חשוכים לגמרי. אז הכי קל לראות לוויינים.",
  "sunlit": "עדיין תופס אור שמש למרות שהקרקע שמתחתיו חשוכה. זה מה שהופך לוויין לנראה.",
  "radiant": "הנקודה בשמיים שממנה נדמה שבא ממטר מטאורים.",
  "ZHR": "בערך כמה מטאורים בשעה הייתם רואים תחת שמיים חשוכים לגמרי כשנקודת המוצא מעל הראש. בדרך כלל רואים פחות.",
  "close approach": "כשאסטרואיד עובר ליד כדור הארץ. ״ליד״ באסטרונומיה בדרך כלל אומר רחוק יותר מהירח.",
  "near-Earth object": "אסטרואיד או שביט שהמסלול שלו מביא אותו קרוב למסלול של כדור הארץ.",
  "reentry": "כשמשהו נופל בחזרה אל האטמוספירה. רובו נשרף בדרך למטה.",
  "debris": "לוויינים מתים, שלבי טילים משומשים ורסיסים. עשרות אלפי חתיכות נעקבות.",
  "constellation": "דגם של כוכבים שאנשים נתנו לו שם לפני הרבה זמן. הכוכבים בו בדרך כלל לא קרובים זה לזה בכלל.",
  "L1": "נקודת איזון בין כדור הארץ לשמש, כ-1.5 מיליון ק״מ לכיוון השמש. מתאימה לצפייה בשמש.",
  "L2": "נקודת איזון במרחק 1.5 מיליון ק״מ מכדור הארץ בצד הרחוק מהשמש, שבה טלסקופ יכול להשאיר את כדור הארץ ואת השמש מאחוריו ולהישאר קר.",
  "transit": "כשדבר אחד עובר לפני דבר אחר, כפי שרואים מהמקום שבו אתם עומדים.",
  "conjunction": "כששני דברים נראים קרובים זה לזה בשמיים. הם לא קרובים בחלל.",
  "ephemeris": "טבלה של איפה משהו יהיה, שחושבה מראש.",
  "umbra": "החלק הכהה שבמרכז הצל, שבו האור נחסם לגמרי. מי שעומד בצל המלא של הירח לא רואה את השמש.",
  "penumbra": "החלק החיצוני והבהיר יותר של הצל, שבו רק חלק מהאור נחסם. ירח בצל החלקי של כדור הארץ מתעמעם רק מעט.",
  "totality": "הדקות של ליקוי מלא שבהן השמש מכוסה לגמרי. השמיים מחשיכים מספיק כדי לראות כוכבים.",
  "annular": "בצורת טבעת. בליקוי טבעתי הירח רחוק מדי כדי לכסות את כל השמש, ונשארת סביבו טבעת בהירה."
};

// b200-f1-find: begin -- Find, the owners, the clouds and the date field (copy/en.find.js, forge #150, #152, #153, #154), machine-drafted
COPY.timePill.dateJump = "מעבר לתאריך (UTC)";
Object.assign(COPY, {
  "findEntry": {
    "title": "חיפוש",
    "property": "חיפוש לפי תכונות",
    "countries": "לוויינים לפי מדינה",
    "operators": "לפי מפעיל",
    "clouds": "ענני פסולת",
    "chartOurs": "כוכבי הלכת שלנו זה לצד זה"
  },
  "find": {
    "title": "חיפוש",
    "label": "חיפוש לפי תכונות, לפי מדינה ולפי ענן פסולת",
    "tabs": {
      "property": "לפי תכונות",
      "country": "לפי מדינה",
      "clouds": "פסולת וצי לוויינים"
    },
    "kindsLabel": "מה לחפש",
    "kinds": {
      "stars": "כוכבים",
      "exoplanets": "כוכבי לכת",
      "satellites": "לוויינים",
      "comets": "שביטים"
    },
    "presetsLabel": "שאלות",
    "refine": "חידוד",
    "presets": {
      "rockyHz50": "כוכבי לכת סלעיים באזור המגורים, עד 50 שנות אור מכאן",
      "nearStars": "כוכבים עד 20 שנות אור מכאן",
      "temperate": "כוכבי לכת חמים בערך כמו כדור הארץ",
      "hotJupiters": "ענקים לוהטים",
      "cometsSoon": "שביטים שיהיו הכי קרובים לשמש עד 2030",
      "geo": "לוויינים פעילים בטבעת הגאוסטציונרית",
      "low": "לוויינים פעילים מתחת ל-400 ק״מ"
    },
    "fields": {
      "within": "בטווח של (שנות אור)",
      "fromHere": "נמדד מהמצלמה, לא מהשמש",
      "radius": "רדיוס (כדורי ארץ)",
      "mass": "מסה (כדורי ארץ)",
      "teq": "טמפרטורה (K)",
      "insol": "אור הכוכב (כדור הארץ = 1)",
      "height": "גובה (ק״מ)",
      "year": "שוגר (שנה)",
      "perihelion": "הכי קרוב לשמש (שנה)",
      "from": "מ-",
      "to": "עד",
      "zone": "באזור המגורים",
      "zoneWide": "בתוכו או בשוליו",
      "rocky": "סלעי",
      "working": "פעילים בלבד",
      "owner": "בעלים",
      "operator": "מפעיל",
      "any": "הכול",
      "range": "{label}: {word}"
    },
    "columns": {
      "name": "שם",
      "dist": "מרחק (ש״א)",
      "radius": "רדיוס (כדורי ארץ)",
      "teq": "טמפ׳ (K)",
      "insol": "אור",
      "zone": "אזור",
      "spect": "סוג",
      "mag": "בהירות",
      "owner": "בעלים",
      "height": "גובה (ק״מ)",
      "year": "שוגר",
      "perihelion": "פריהליון",
      "qAu": "הכי קרוב (י״א)"
    },
    "zones": {
      "inside": "בפנים",
      "edge": "בשוליים",
      "hotter": "חם מדי",
      "colder": "קר מדי"
    },
    "sortTitle": "מיון לפי {col}",
    "tableLabel": "מה שמתאים, שורה לכל אחד: לחצו על שורה כדי לטוס אליו",
    "status": "נמצאו {n}",
    "statusSome": "נמצאו {n}; מוצגים {shown} הראשונים",
    "none": "שום דבר לא מתאים. הרחיבו טווח או הסירו סימון.",
    "looking": "מחפש…",
    "loading": "טוען במה לחפש…",
    "failed": "החיפוש לא רץ. נסו שוב בעוד רגע.",
    "rowTitle": "מעבר אל {name}",
    "noRecord": "לא מצויר במפה",
    "modelled": "חושב דרך מסת כוכב מוערכת: ממודל",
    "copyLink": "העתקת הקישור לשאלה הזו",
    "copied": "הקישור הועתק",
    "honesty": {
      "stars": "הכוכבים בעלי השם ב-HYG v4.4, 3 390 במספר, במרחקים שנמדדו. נמדד.",
      "exoplanets": "רדיוס, מסה, זמן מחזור וכוכב: נמדדו, NASA Exoplanet Archive. גודל המסלול, אור הכוכב, טמפרטורה ואזור: חושבו; מסומנים * היכן שמסת הכוכב הוערכה לפי האור שלו, מודל. סלעי: עד 1.6 רדיוסי כדור הארץ, או עד 3 מסות כדור הארץ כשאין רדיוס (Rogers 2015).",
      "satellites": "הקטלוג של CelesTrak, נקרא ב-{date}. הגובה הוא ממוצע הנקודה הגבוהה והנמוכה של המסלול. נמדד.",
      "comets": "תאריכי פריהליון מה-Small-Body Database של JPL, חושבו ממסלולים שנמדדו."
    },
    "chart": {
      "open": "זה לצד זה",
      "openTitle": "כוכבי הלכת של {host} זה לצד זה, בקנה מידה",
      "title": "{host}, בקנה מידה",
      "ours": "מערכת השמש",
      "label": "כוכבי הלכת של {host} מצוירים זה לצד זה בגודלם האמיתי, לפי הסדר מהכוכב",
      "note": "קנה מידה אחד לכל כוכבי הלכת; הרווחים אינם מרחקים. כוכב לכת בלי רדיוס מדוד מצויר בקו מקווקו, בגודל האמצעי.",
      "close": "סגירת התרשים"
    },
    "pill": "{name}: {n} מודגשים",
    "pillClear": "ביטול ההדגשה"
  },
  "owners": {
    "modesLabel": "קיבוץ לפי",
    "modes": {
      "countries": "מדינות",
      "operators": "מפעילים",
      "points": "נקודות לגראנז׳",
      "nopath": "בלי מסלול ציבורי"
    },
    "reading": "קורא את הקטלוג של CelesTrak (7 MB)…",
    "failed": "הקטלוג לא נטען.",
    "retry": "לנסות שוב",
    "lead": "ל-{n} בעלים יש משהו במסלול: {total} עצמים במעקב.",
    "row": "{n} במסלול",
    "rowSub": "{working} פעילים · {debris} פסולת",
    "rowTitle": "להדגיש את מה ש-{name} מחזיקה במסלול",
    "joint": "{a} ו-{b}",
    "ussr": "הקטלוג סופר את ברית המועצות ואת רוסיה כבעלים אחד.",
    "unknown": "עדיין לא ידוע",
    "byName": "לפי שם",
    "byNameTitle": "נספר לפי השמות שהלוויינים שלו נושאים בקטלוג",
    "kinds": "{working} פעילים, {dead} שכבר אינם פועלים, {rocket} שלבי טיל, {debris} חלקי פסולת.",
    "lit": "{n} מהם מצוירים ומודגשים במפה.",
    "litNone": "אף אחד מהם אינו מצויר במפה.",
    "show": "להדגיש אותם",
    "clear": "ניקוי",
    "page": "הדף של {name}",
    "noPathTitle": "בלי מסלול ציבורי: {n}",
    "noPathNone": "לכל המטענים שלו במסלול יש מסלול ציבורי.",
    "why": {
      "no-elements": "אין מסלול ציבורי: הקטלוג מונה אותו, אבל לא מתפרסמים רכיבי מסלול",
      "deep-space": "מעבר למסלול סביב כדור הארץ, ואין כאן מסלול בשבילו",
      "deep-drawn": "מעבר למסלול סביב כדור הארץ: מצויר לפי המסלול של JPL"
    },
    "points": {
      "sel1": "שמש–ארץ L1",
      "sel2": "שמש–ארץ L2",
      "eml2": "ארץ–ירח L2",
      "sel1Why": "1.5 מיליון ק״מ לכיוון השמש: מבט על שמש שאף פעם לא שוקעת.",
      "sel2Why": "1.5 מיליון ק״מ הרחק מהשמש: קר וחשוך, לטלסקופים.",
      "eml2Why": "מעבר לצד הרחוק של הירח: ממסר שרואה גם את הצד הרחוק וגם את כדור הארץ.",
      "empty": "אין כאן כרגע דבר."
    },
    "nopathLead": "ל-{n} מטענים במסלול אין מסלול ציבורי. החדשים קודם:",
    "source": "קטלוג הלוויינים של CelesTrak, נקרא ב-{date}: נמדד. דגלים: Wikimedia Commons, נחלת הכלל."
  },
  "breakups": {
    "cloudsTitle": "ענני פסולת",
    "fleetsTitle": "קבוצות לוויינים",
    "names": {
      "fy1c": "Fengyun-1C",
      "cosmos1408": "Cosmos 1408",
      "iridium33": "Iridium 33",
      "cosmos2251": "Cosmos 2251"
    },
    "why": {
      "fy1c": "לוויין מזג אוויר סיני שהושמד בידי טיל נגד לוויינים סיני בגובה 865 ק״מ ב-11 בינואר 2007: הענן הגדול ביותר שנוצר אי פעם.",
      "cosmos1408": "לוויין סובייטי מת שהושמד בידי טיל נגד לוויינים רוסי בגובה של כ-480 ק״מ ב-15 בנובמבר 2021.",
      "iridium33": "לוויין טלפון פעיל שנפגע מ-Cosmos 2251 המת בגובה 789 ק״מ מעל סיביר ב-10 בפברואר 2009: ההתנגשות הראשונה בין שני לוויינים שלמים.",
      "cosmos2251": "לוויין רוסי מת שפגע ב-Iridium 33 בגובה 789 ק״מ ב-10 בפברואר 2009."
    },
    "counts": "{up} מתוך {catalogued} החלקים שנרשמו בקטלוג עדיין במסלול.",
    "lit": "{n} מודגשים במפה.",
    "spreadTitle": "לראות אותו מתפזר",
    "steps": {
      "event": "ברגע האירוע",
      "week": "שבוע אחר כך",
      "year": "שנה אחר כך",
      "today": "היום"
    },
    "play": "להפעיל מהאירוע",
    "stop": "עצירה",
    "places": "חזרה למקומות של היום",
    "spreadNote": "מודל: כל חלק יוצא מנקודה אחת, על המסלול שיש לו היום, ונסחף כשהבליטה של כדור הארץ מסובבת את מישור המסלול. חלקים שכבר נפלו אינם מצוירים.",
    "source": "מקור:",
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
    "fleetLit": "{n} מודגשים במפה.",
    "fleetNote": "זוהו לפי השמות שהמפעילים שלהם נותנים להם בקטלוג.",
    "loadingActive": "טוען קודם את כל הלוויינים הפעילים (7 MB)…",
    "loadingDebris": "טוען קודם את כל חלקי הפסולת שבמעקב (7 MB)…",
    "moment": "2007: Fengyun-1C",
    "momentTitle": "מעבר לדקה שבה Fengyun-1C הושמד, והדגשת הענן שלו"
  },
  "dateJump": {
    "title": "מעבר לתאריך",
    "field": "תאריך ושעה (UTC)",
    "text": "או הקלידו",
    "placeholder": "1969-07-20 20:17, next total eclipse",
    "go": "מעבר",
    "hint": "כל רגע מ-1700 עד 2200, ב-UTC.",
    "errors": {
      "unknown": "לא הבנתי את התאריך. נסו 1969-07-20 20:17,‏ 20 July 1969 או next total eclipse.",
      "range": "מחוץ לטווח 1700 עד 2200.",
      "empty": "הקלידו קודם תאריך.",
      "eclipse": "אין ליקוי כזה בין 1700 ל-2200."
    },
    "searching": "מחפש…",
    "gone": "עכשיו {when}.",
    "eclipse": "{what}, {when}.",
    "eclipses": {
      "sunTotal": "ליקוי חמה מלא",
      "sunAnnular": "ליקוי חמה טבעתי",
      "sunPartial": "ליקוי חמה חלקי",
      "moonTotal": "ליקוי ירח מלא",
      "moonPartial": "ליקוי ירח חלקי",
      "moonPenumbral": "ליקוי ירח בצל-למחצה"
    },
    "rangesTitle": "כמה מדויק, ומתי",
    "ranges": {
      "worlds": "שמש, ירח וכוכבי לכת: 1700 עד 2200, חושב (astronomy-engine).",
      "satellites": "לוויינים: מדויקים עד שבוע מהיום; מעומעמים אחרי חודש.",
      "craft": "חלליות: רק בתוך מסלולי ה-JPL שלהן.",
      "stars": "כוכבים: בתצוגת השמיים הם מוזזים בתנועותיהם הנמדדות כשהתאריך רחוק יותר מ־50 שנה מהיום."
    },
    "quick": {
      "total": "ליקוי החמה המלא הבא",
      "lunar": "ליקוי הירח הבא"
    },
    "missionsTitle": "מהמשימות שלנו",
    "momentsTitle": "רגעים",
    "presetsLabel": "תאריכים לעבור אליהם",
    "faded": "הלוויינים עומעמו: המסלולים שלהם נמדדו להיום, לא ל-{year}.",
    "close": "סגירה"
  }
});
// b200-f1-find: end
// b200-f4-cards: begin -- a card's Wikipedia block and Read aloud (copy/en.cards.js, forge #151), machine-drafted
Object.assign(COPY, {
  "wikiCard": {
    "label": "מוויקיפדיה",
    "quotedLive": "מצוטט מוויקיפדיה כפי שהיא כתובה היום, לא נבדק על ידינו.",
    "quotedBaked": "מצוטט מוויקיפדיה כפי שהיה כתוב ב־{date}, לא נבדק על ידינו.",
    "textCredit": "טקסט: תורמי ויקיפדיה, CC BY-SA 4.0.",
    "readArticle": "לקריאת הערך המלא",
    "inEnglish": "עדיין אין ערך בשפה הזאת, לכן זה הערך באנגלית.",
    "family": "על {fleet} כולו: אין ערך על הלוויין הבודד הזה.",
    "photo": "צילום: {artist}, {licence}, דרך Wikimedia Commons.",
    "photoNoArtist": "צילום: {licence}, דרך Wikimedia Commons.",
    "photoAlt": "התמונה בראש ערך הוויקיפדיה {title}",
    "loading": "שואלים את ויקיפדיה…",
    "read": "הקראה",
    "readTitle": "הקראת הכרטיס בקול של המכשיר שלכם",
    "stop": "עצירת ההקראה",
    "reading": "מקריא"
  }
});
// b200-f4-cards: end
// b200-f3-stars: begin -- deep time, the variable stars and the turning black holes (copy/en.stars.js, forge #141, #142, #149), machine-drafted
Object.assign(COPY, {
  "companions": {
    "sirius-b": "ננס לבן בגודל כדור הארץ ובמסת השמש, המקיף את סיריוס כל 50 שנה. מקומו הוא המסלול שנמדד; עומקו לא נמדד.",
    "procyon-b": "ננס לבן קר המקיף את פרוקיון כל 41 שנה: 0.6 מסות שמש בכדור מעט גדול מכדור הארץ. עומקו לאורך קו הראייה שלנו לא נמדד.",
    "40-eri-b": "ננס לבן ובן זוגו, ננס אדום, המקיפים זה את זה כל 230 שנה, במרחק 415 יחידות אסטרונומיות מ-40 אריד A. עומקם לאורך קו הראייה שלנו לא נמדד.",
    "algol-b": "תת-ענק קריר המקיף את אלגול A כל 2.87 ימים, במרחק 0.06 יחידות אסטרונומיות: כשהוא עובר לפניו, אלגול מתעמעם בגודל אחד למשך שעות. הליקוי מצויר כפי שהוא מתרחש.",
    "bet-lyr-gainer": "כוכב חם החבוי בגז שהוא מושך מבן זוגו: דיסקה אטומה ברוחב 60 שמשות. גודלה נמדד; הכוכב שבתוכה ואור הדיסקה לקוחים ממודל.",
  },
  "beDisc": {
    "row": "דיסקה",
    "value": "נמדדה באינטרפרומטריה: גודלה ונטייתה; זוהרה מצויר",
  },
  "dimmingVeil": {
    "row": "ההתעמעמות הגדולה",
    "value": "ב-2019–20 ענן אבק האפיל על חציו הדרומי (VLT/SPHERE, Montargès et al. 2021); מצויר כצעיף, צורתו להמחשה",
  },
  "rotators": {
    "widthEq": "רוחב בקו המשווה",
    "widthPole": "רוחב מקוטב לקוטב",
    "spin": "סיבוב",
    "spinShape": "מעוך מסיבוב מהיר: הקטבים כ-{pole} K, קו המשווה כ-{eq} K (מודל שהותאם לתמונות טלסקופ)",
  },
  "starSurface": {
    "row": "פני השטח",
    "value": "להמחשה: מצויר לפי סוג הכוכב, על פי הטמפרטורה והגודל שלו",
  },
  "deepTime": {
    "title": "זמן עמוק",
    "back": "−{n} שנים",
    "on": "+{n} שנים",
    "backTitle": "{n} שנים אחורה, באותו תאריך ובאותה שעה",
    "onTitle": "{n} שנים קדימה, באותו תאריך ובאותה שעה",
    "presetsLabel": "כוכבי קוטב אחרים",
    "presets": {
      "thuban": "תובאן, 2800 לפנה״ס",
      "vega": "וגה, 13 700 לספירה",
      "far": "50 000 לספירה"
    },
    "presetTitles": {
      "thuban": "כשנבנו הפירמידות, תובאן שבקבוצת הדרקון היה כוכב הקוטב",
      "vega": "בסביבות 13 700 לספירה הקוטב מתקרב לוגה עד 6.5°",
      "far": "השמיים בעוד חמישים אלף שנה"
    },
    "yearAd": "{n} לספירה",
    "yearBc": "{n} לפנה״ס",
    "moved": "השמיים של {year}: כל כוכב הוזז בתנועתו הנמדדת שלו.",
    "far": "כל כך רחוק מהיום לא מצוירים הירח וכוכבי הלכת, והשמש נמצאת במקום שהלוח שם אותה.",
    "pole": "כוכב הקוטב: {name}, {deg}° מהקוטב.",
    "noPole": "אין כוכב בהיר שמסמן את הקוטב: הקרוב ביותר, {name}, נמצא {deg}° ממנו.",
    "unnamed": "כוכב בבהירות {mag}",
    "honest": "התנועות נמדדו (היפרכוס וגאיה, דרך HYG); המשך התנועות בקווים ישרים לאורך אלפי שנים הוא מודל. סיבוב ציר כדור הארץ: ונדראק, קפיטן ווואלאס 2011."
  },
  "variables": {
    "label": "איך האור שלו משתנה",
    "types": {
      "eclipse": "זוג מכסה: שני כוכבים שעוברים זה לפני זה.",
      "binary": "זוג צמוד שנמתח מצורתו העגולה, ולכן אורו לעולם אינו נח.",
      "pulse": "כוכב פועם: הוא מתנפח ומתכווץ.",
      "sine": "כוכב קטן הפועם במהירות.",
      "sr": "ענק חצי־סדיר: המחזור והטווח שלו נמדדו, אבל לא היכן הוא במחזור, ולכן העקומה היא סקיצה.",
      "irregular": "משתנה לא סדיר: שום שעון לא יכול לומר כמה הוא בהיר, ולכן השמיים שומרים על בהירות הקטלוג."
    },
    "periodDays": "מחזור {n} ימים.",
    "periodYears": "מחזור {n} שנים.",
    "aria": "עקומת האור של {name}, מבהירות {bright} עד {faint}; עכשיו {now}.",
    "now": "עכשיו",
    "nowLine": "עכשיו בהירות {mag} ({band}); הטווח מ־{bright} עד {faint}.",
    "range": "הטווח מבהירות {bright} עד {faint} ({band}).",
    "far": "העקומה אינה מומשכת יותר מ־{years} שנים מהיום; הטווח מבהירות {bright} עד {faint} ({band}).",
    "nextMin": "המינימום הבא: {when}",
    "measured": "נמדד: הבהירויות המתוארכות של ההתעמעמות הגדולה. אלמנטים: {cite}.",
    "modelled": "מודל: הצורה משורטטת מהמחזור, מהאפוכה ומהטווח של הקטלוג ({cite}).",
    "notes": {
      "alf-ori": "ב-2019 וב-2020 הוא דעך לבהירות 1.6, ההתעמעמות הגדולה: ענן אבק שהוא פלט הסתיר חלק ממנו. 6.4 השנים שלמעלה הן המחזור הארוך והאיטי שלו; הפעימה שרוב הצופים מכירים נמשכת בערך 400 ימים.",
      "omi-cet": "המקסימומים של מירה מקדימים או מאחרים בשבועות ממחזור למחזור, ולכן התאריכים כאן עשויים לסטות באותה מידה.",
      "bet-lyr": "המחזור שלו מתארך ב־19 שניות בשנה; העקומה הולכת לפי האפמריס הריבועי של הרמנץ ושולץ (1993).",
      "bet-per": "ליקויי אלגול מדויקים לדקה: הוא דועך כעשר שעות כל 2.87 ימים.",
      "eps-aur": "מוסתר כמעט שנתיים כל 27 שנה בידי דסקה כהה סביב בן לווייתו; הליקוי האחרון נמשך מ־2009 עד 2011.",
      "eta-car": "בהתפרצות הגדולה של שנות ה־40 של המאה ה־19 הוא הפך לכוכב השני בבהירותו בשמיים.",
      "t-crb": "נובה חוזרת: התלקחה לבהירות 2 ב־1866 וב־1946."
    }
  },
  "blackHoleSpin": {
    "spin": "מצויר מסתובב, עם ספין a = {a}: לצל יש הצורה שמטיל חור שחור מסתובב (ברדין 1973), והוא דחוק הרחק מהצד שמתקרב אלינו. {why} האור סביבו עדיין מחושב בלי ספין, ולכן הצורה היא מודל.",
    "spinWhy": {
      "m87-star": "הספין נבחר: המודלים המתאימים ביותר במאמר V של EHT 2019 מסתובבים ב־0.94.",
      "sgr-a-star": "הספין נבחר: מאמר V של EHT 2022 מעדיף 0.5 עד 0.94."
    }
  }
});
// b200-f3-stars: end
// b200-c1-culture: begin -- a sky figure's story and the other cultures' pictures (copy/en.later.js skyLore, forge #143), machine-drafted
Object.assign(COPY, {
  "skyLore": {
    "figure": "דמות בשמי {culture}",
    "figureLabel": "{name}, דמות בשמי {culture}. לחצו לקריאת הסיפור שלה.",
    "openTitle": "לחצו לקריאת הסיפור",
    "sub": "השמיים: {culture}",
    "close": "סגירת הסיפור",
    "loading": "טוען את הסיפור…",
    "failed": "הסיפור לא נטען. נסו שוב בעוד רגע.",
    "fromStellarium": "מתוך התיאור של תרבות השמיים הזאת ב-Stellarium. {credit}.",
    "ours": "במילים שלנו, על פי: {cite}.",
    "honesty": "להמחשה: סיפור אחד, כפי שמקורו מתעד אותו. שמות וסיפורים משתנים בין עמים ומספרים.",
    "none": "במקורות שמותר לנו לשתף לא נרשם סיפור לדמות הזאת. אלה מסורות חיות, ולכן אנחנו אומרים זאת במקום לנחש.",
    "inEnglish": "הסיפור באנגלית, שפת המקור שלו: אין תרגום ברישיון.",
    "artTitles": {
      "maori": "דמויות המאורי כציורים, מתרבות השמיים המאורית ב-Stellarium, CC BY-SA 4.0",
      "hawaiian": "קווי הכוכבים ההוואיים כציורים של Kealoha Kaneakua, עבור Stellarium, CC BY-SA 4.0",
      "boorong": "דמויות הבורונג כציורים, מתרבות השמיים של הבורונג ב-Stellarium, CC BY-SA 4.0"
    },
    "artNone": "אין ציורים של השמיים האלה ברישיון שמותר לנו לשתף: הדמויות שלהם נשארות קווים."
  }
});
// b200-c1-culture: end
// b200-f5-make: begin -- the flight editor, Record and Dome and 360 (copy/en.make.js, forge #155, #156, #157), machine-drafted
Object.assign(COPY, {
  "plugins": {
    "close": "סגירת החלונית",
    "sheet": "{title}: גררו כדי לשנות גודל"
  },
  "make": {
    "flight": "מסלול טיסה",
    "flightTitle": "לתכנן מסלול מצלמה בין מבטים, לצפות בו מראש ולשתף אותו כקישור",
    "record": "הקלטה",
    "recordTitle": "להקליט את המבט הזה, מסלול טיסה או מסע כווידאו",
    "dome": "כיפה ו־360",
    "domeTitle": "להציג את השמיים ככיפת פלנטריום או כתמונת 360 מעלות",
    "failed": "זה לא נטען. נסו שוב בעוד רגע."
  },
  "flight": {
    "title": "מסלול טיסה",
    "sheet": "מסלול טיסה: גררו כדי לשנות גודל",
    "close": "סגירת מסלול הטיסה",
    "play": "ניגון",
    "playTitle": "לטוס במסלול מהמקום שבו נמצא המחוון",
    "stop": "עצירה",
    "stopTitle": "לעצור את הטיסה כאן",
    "scrub": "מקום במסלול",
    "scrubAt": "{at} מתוך {total}",
    "hint": "הטיסו את המפה למבט שאתם אוהבים ולחצו על \"הוספת המבט הזה\". שני מבטים הם מסלול.",
    "hintOne": "מבט אחד. טוסו למקום אחר והוסיפו עוד אחד.",
    "hintMany": "{n} מבטים. לחצו על ניגון, או גררו את המחוון כדי להביט לאורך המסלול.",
    "add": "הוספת המבט הזה",
    "addTitle": "לשמור איפה המצלמה, במה היא מביטה, ואת השעון",
    "keysLabel": "מבטי המסלול, לפי הסדר",
    "keyName": "{n}. {name}",
    "goTitle": "מעבר למבט הזה",
    "keyLive": "השעון כפי שהוא רץ",
    "point": "נקודה בחלל",
    "duration": "טיסה",
    "seconds": "{n} שנ׳",
    "ease": "האצה",
    "eases": {
      "smooth": "התחלה ועצירה רכות",
      "cruise": "שיוט",
      "constant": "מהירות קבועה"
    },
    "rate": "שעון",
    "rateLive": "זמן אמת",
    "up": "↑",
    "upLabel": "להקדים את מבט {n}",
    "down": "↓",
    "downLabel": "לאחר את מבט {n}",
    "replace": "שימוש במבט הזה",
    "replaceLabel": "החלפת מבט {n} במבט הנוכחי",
    "remove": "הסרה",
    "removeLabel": "הסרת מבט {n}",
    "copyLink": "העתקת קישור",
    "copyLinkTitle": "כל המסלול בקישור אחד: שום דבר לא נשמר בשום מקום",
    "linkCopied": "הקישור הועתק ({n} תווים). מי שיפתח אותו יראה את הטיסה הזו.",
    "linkInBar": "הקישור בשורת הכתובת: העתיקו אותו משם.",
    "draft": "שמירת טיוטת מסע",
    "draftTitle": "טיוטה של קובץ מסע למסעות המפה, שאדם ישלים",
    "draftSaved": "טיוטת המסע נשמרה. את הכרטיסים כותבים אתם.",
    "record": "הקלטת הטיסה הזו",
    "recordTitle": "הקלטת הטיסה כווידאו",
    "clear": "ניקוי",
    "clearTitle": "הסרת כל המבטים",
    "needTwo": "מסלול צריך לפחות שני מבטים.",
    "full": "מסלול מחזיק {n} מבטים לכל היותר.",
    "noView": "אי אפשר לשמור את המבט הזה: הביטו קודם במשהו.",
    "badLink": "לא ניתן היה לקרוא את קישור הטיסה הזה.",
    "honesty": "כל מבט מראה את הדברים במקום שבו הם נמצאים לפי השעון שלו. הטיסות בין המבטים הן תנועות מצלמה שאנחנו מציירים, לא נתיב של חללית."
  },
  "record": {
    "title": "הקלטה",
    "sheet": "הקלטה: גררו כדי לשנות גודל",
    "close": "סגירת ההקלטה",
    "whatLabel": "מה להקליט",
    "sourceView": "המבט הזה",
    "sourcePath": "מסלול הטיסה",
    "sourceTrip": "המסע, עד סופו",
    "length": "אורך",
    "seconds": "{n} שניות",
    "shapeLabel": "צורה",
    "crops": {
      "wide": "16:9 (YouTube)",
      "square": "ריבוע",
      "tall": "אנכי 9:16 (Reels, TikTok, Shorts)"
    },
    "smooth": "פריים אחר פריים (חלק בכל מכשיר)",
    "smoothNote": "הדף טוען מחדש את המבט הזה על שעון משלו ומצייר כל פריים עד הסוף לפני שהוא מצלם אותו: מכשיר איטי מקליט לאט, אבל אף פעם לא בקפיצות.",
    "silent": "פריים אחר פריים לא מקליט קול.",
    "withSound": "גם הקול שאתם שומעים מוקלט.",
    "noSound": "הקול כבוי, כך שהסרטון יהיה שקט. הפעילו קודם את הקול כדי לשמור על הקריינות והמוזיקה של המסע.",
    "start": "התחלת הקלטה",
    "stop": "עצירה",
    "save": "שמירת הסרטון",
    "share": "שיתוף הסרטון",
    "saved": "הסרטון נשמר.",
    "cannot": "הדפדפן הזה לא יכול להקליט וידאו. גרסאות עדכניות של Chrome,‏ Edge,‏ Safari ו־Firefox יכולות.",
    "rolling": "מקליט: {at} שנ׳",
    "made": "מוכן: {mb} MB. שמרו או שתפו.",
    "empty": "הדפדפן לא הקליט דבר. נסו שוב, או סמנו פריים אחר פריים.",
    "date": "{when} UTC",
    "credit": "spaceradar.ai · מפות ונתונים: NASA,‏ ESA,‏ Solar System Scope,‏ HYG ואחרים (CC BY,‏ CC BY-SA)",
    "endTitle": "ראו בעצמכם",
    "endLine": "Space Radar: חינם, בדפדפן שלכם.",
    "endCredit": "מפות ונתונים: NASA,‏ ESA,‏ USGS,‏ Solar System Scope,‏ HYG ואחרים, לפי הרישיונות שלהם (CC BY,‏ CC BY-SA). קרדיטים ב־spaceradar.ai.",
    "filmTitle": "מקליט פריים אחר פריים",
    "filmWarming": "מכינים את המבט…",
    "filmFrame": "פריים {n} מתוך {total}",
    "filmDone": "מוכן: {mb} MB, {s} שניות. הקובץ נשמר.",
    "filmFailed": "ההקלטה נעצרה: {why}",
    "back": "חזרה למפה"
  },
  "dome": {
    "title": "כיפה ו־360",
    "sheet": "כיפה ו־360: גררו כדי לשנות גודל",
    "close": "סגירת כיפה ו־360",
    "kindLabel": "איך השמיים מצוירים",
    "normal": "רגיל",
    "dome": "כיפה, 180 מעלות (פלנטריום)",
    "wide": "360 מעלות (YouTube 360)",
    "tilt": "הטיית הכיפה",
    "tiltDeg": "{n}°",
    "size": "גודל",
    "px": "{n} px",
    "pxSquare": "{n} × {n} px",
    "pxWide": "{w} × {h} px",
    "saveFrame": "שמירת הפריים הזה",
    "skySize": "פאת סקייבוקס",
    "saveSky": "שמירת סקייבוקס",
    "saved": "נשמר: {w} × {h} px.",
    "saveFailed": "לא ניתן היה לצייר את התמונה.",
    "intro": "תמונת כיפה או תמונת 360 מעלות של מה שהמצלמה רואה, בזמן אמת. השמות מוסתרים כל עוד היא פועלת.",
    "live": "בזמן אמת, {n} px לפאה.",
    "livePhone": "בזמן אמת, {n} px לפאה: בטלפון זו תצוגה מקדימה. שמרו פריים כדי לקבל תמונה חדה.",
    "noGpu": "הגרפיקה של המכשיר הזה לא יכולה לצייר את זה.",
    "busy": "סגרו קודם את העולם המדומיין או את הרגע: הוא מצייר תמונה משלו.",
    "off": "חזרה לתמונה הרגילה.",
    "credit": "מותר לשימוש חופשי, גם מסחרי, עם הקרדיט הזה: Space Radar,‏ spaceradar.ai. מפות ונתונים: NASA,‏ ESA,‏ USGS,‏ Solar System Scope,‏ HYG ואחרים, כל אחד לפי הרישיון שלו (לוח המקורות מפרט אותם). כמה שכבות אינן מאושרות לשימוש מסחרי: spaceradar.ai/creators.",
    "how": "לכיפה, הוסיפו ‎#proj=dome,30 אחרי הקישור של מסע ופתחו אותו במסך מלא. השלבים ב־docs/PLANETARIUMS.md."
  }
});
// b200-f5-make: end
// b200-f6-learn: begin -- the daily challenges (copy/en.play.js, forge #160), machine-drafted
Object.assign(COPY, {
  "play": {
    "label": "האתגר היומי",
    "close": "סגירה",
    "day": "החידה של {day} (UTC), אותה חידה לכולם היום.",
    "games": {
      "find-earth": {
        "title": "מצאו את כדור הארץ",
        "blurb": "מהגלקסיות ועד לכוכב שלנו, בכמה שפחות בחירות."
      },
      "which-world": {
        "title": "איזה עולם זה?",
        "blurb": "תקריב של מפה אמיתית: בחרו את העולם מתוך ארבעה."
      },
      "guess-distance": {
        "title": "נחשו את המרחק",
        "blurb": "הזיזו את המחוון למספר שנות האור עד אליו."
      }
    },
    "other": "אתגרים נוספים",
    "loading": "המפה עדיין נטענת; האתגר יתחיל כשהיא תהיה מוכנה.",
    "failed": "האתגר לא הצליח לטעון את המרחקים.",
    "retry": "לנסות שוב",
    "rung": "שלב {n} מתוך {of}: {where}",
    "rungs": {
      "local-group": "הקבוצה המקומית",
      "galaxy": "שביל החלב",
      "stellar": "השכונה של השמש",
      "sun": "מערכת השמש"
    },
    "ask": {
      "local-group": "איזה סימן הוא הגלקסיה שלנו, שביל החלב?",
      "galaxy": "איזה סימן הוא השמש?",
      "stellar": "איזה סימן הוא השמש?",
      "sun": "איזה סימן הוא כדור הארץ?"
    },
    "hints": {
      "local-group": "לגלקסיה שלנו יש שתי בנות לוויה קטנות צמודות, ענני מגלן.",
      "galaxy": "השמש נמצאת כ־27,000 שנות אור מהחור השחור שבמרכז, בזרוע שקטה.",
      "stellar": "הכוכבים הקרובים ביותר לשמש הם ננסים אדומים חיוורים ואלפא קנטאורי, במרחק 4.4 שנות אור.",
      "sun": "כדור הארץ הוא העולם השלישי מהשמש."
    },
    "hint": "רמז (עולה בניסיון)",
    "mark": "סימן {letter}, {where}",
    "places": {
      "tl": "למעלה משמאל",
      "tc": "למעלה",
      "tr": "למעלה מימין",
      "ml": "משמאל",
      "mc": "באמצע",
      "mr": "מימין",
      "bl": "למטה משמאל",
      "bc": "למטה",
      "br": "למטה מימין"
    },
    "milkyWay": "שביל החלב",
    "sunName": "השמש",
    "tries": "בחירה {n} מתוך {max}",
    "wrong": "לא זה: {letter} הוא {name}.",
    "right": "כן: {name}. מתקרבים.",
    "found": "מצאתם את כדור הארץ ב־{n} בחירות.",
    "lost": "נגמרו הבחירות. כדור הארץ היה העולם השלישי מהשמש.",
    "honest": "הסימנים נמצאים במקום שבו המפה מציירת כל עצם. בשלב מערכת השמש העולמות מצוירים קרוב יותר ממה שהם באמת, כמו בכל מקום בבמה הזו.",
    "round": "סיבוב {n} מתוך {of}",
    "worldAsk": "של איזה עולם התקריב הזה?",
    "more": "הצגת עוד מהמפה",
    "worldRight": "כן: {name}.",
    "worldWrong": "לא: זה היה {name}.",
    "credit": "מפה: {credit}",
    "worldPicture": "תקריב של מפה אמיתית של אחד העולמות במערכת השמש",
    "distAsk": "כמה רחוק {name}?",
    "slider": "מרחק בשנות אור",
    "guess": "ניחוש",
    "reveal": "{name} נמצא במרחק {value}: טעיתם {off}.",
    "offs": {
      "hit": "בפחות מרבע",
      "near": "בפחות מפי שניים",
      "far": "בפחות מפי חמישה",
      "miss": "ביותר מפי חמישה"
    },
    "source": "מרחק: {source}",
    "units": {
      "ly": "{n} שנות אור",
      "kly": "{n} אלף שנות אור",
      "mly": "{n} מיליון שנות אור",
      "bly": "{n} מיליארד שנות אור"
    },
    "next": "הבא",
    "scores": {
      "find-earth": "{n} מתוך 10 בחירות",
      "which-world": "{n} מתוך 3 עולמות",
      "guess-distance": "{n} מתוך 3 בטווח פי שניים"
    },
    "shareTitle": "Space Radar: {game}",
    "share": "שיתוף התוצאה",
    "copied": "הועתק. הדביקו בכל מקום.",
    "copyFailed": "ההעתקה נכשלה: סמנו את הטקסט למעלה.",
    "played": "סיימתם להיום. אתגר חדש מגיע בחצות UTC.",
    "streak": "{n} ימים ברצף"
  }
});
// b200-f6-learn: end
// b200-f8-xr: begin -- the gamepad and the headset (copy/en.xr.js, forge #164, #158), machine-drafted
Object.assign(COPY, {
  "pad": {
    "title": "שלט משחק",
    "label": "פקדי שלט המשחק",
    "close": "סגירת פקדי שלט המשחק",
    "capStickL": "ידית שמאלית",
    "capStickR": "ידית ימנית",
    "capTriggers": "RT · LT",
    "capA": "A · איקס",
    "capX": "X · ריבוע",
    "capB": "B · עיגול",
    "capY": "Y · משולש",
    "capDpad": "לחצני כיוון ↑ ↓",
    "capView": "תצוגה · Share",
    "turn": "להסתובב מסביב",
    "fly": "להתקרב ולהתרחק, לגלוש הצידה",
    "speed": "מהר יותר, לאט יותר",
    "choose": "לבחור את מה שבטבעת",
    "go": "לטוס לשם",
    "back": "חזרה",
    "ship": "פיזיקת חללית: מופעלת או כבויה",
    "ladder": "החוצה ופנימה בסולם המרחקים",
    "controls": "הפקדים האלה (גם תפריט)",
    "shipToggle": "פיזיקת חללית",
    "shipHow": "ממשיכים להיסחף גם אחרי שמרפים. לחצו על ידית כדי לעצור.",
    "notStandard": "שלט זה לא מוסר היכן הלחצנים שלו: הידית השמאלית מסובבת את התצוגה, והלחצנים לא בשימוש.",
    "connected": "שלט המשחק מחובר. לחצו Y כדי לראות את הפקדים.",
    "disconnected": "שלט המשחק נותק.",
    "shipOn": "פיזיקת החללית מופעלת: ממשיכים להיסחף גם אחרי שמרפים.",
    "shipOff": "פיזיקת החללית כבויה.",
    "nothing": "אין בטבעת מה לבחור.",
    "chooseFirst": "בחרו משהו קודם: A לוקח את מה שבטבעת.",
    "rung": "{label}, {distance}",
    "home": "כדור הארץ",
    "trip": "מסע מחזיק במצלמה. הלחצנים שלו על המסך."
  },
  "headset": {
    "enter": "כניסה למשקפת",
    "enterTitle": "לעמוד תחת השמיים או לעלות בסולם המרחקים במשקפת מציאות מדומה",
    "noteTitle": "לפני שחובשים",
    "comfort": "התנועות הן קפיצות ולא גלישה, והסיבובים הם צעדים של 30 מעלות, כך שהאופק נשאר ישר. שבו, או פנו את המקום סביבכם.",
    "seizure": "מעט אנשים חווים התקפים בגלל אורות או דפוסים מהבהבים. אם יש סחרחורת או בחילה, או שרואים משהו משונה, הפסיקו והסירו את המשקפת.",
    "how": "הביטו במשהו ולחצו A או על ההדק הימני כדי לבחור אותו. X טס לשם, B חוזר, Y מציג את הפקדים, כמו בשלט משחק. בתוך רגע, A מנגן ומשהה ו־B חוזר למפה. החזיקו את B שנייה כדי לצאת.",
    "untried": "חדש, ועוד לא נוסה על משקפת אמיתית: ספרו לנו מה אתם רואים.",
    "go": "כניסה",
    "cancel": "לא עכשיו",
    "busy": "סגרו קודם את העולם המדומיין, את כיפה ו־360 או את ההקלטה: כל אחד מהם מצייר תמונה משלו.",
    "failed": "המשקפת לא הופעלה.",
    "left": "חזרה למסך.",
    "panelHelp": "A בחירה   X טיסה   B חזרה   Y פקדים",
    "panelMove": "ידית שמאלית: מסביב ולאורך הסולם   ידית ימנית: סיבוב, התקרבות והתרחקות",
    "panelLeave": "החזיקו B כדי לצאת",
    "chosen": "נבחר: {name}",
    "nothing": "אין דבר ישר לפנים",
    "momentHelp": "A ניגון או השהיה   B חזרה למפה   Y פקדים",
    "frame": "פריים {ms} ms, {fps} בשנייה (היעד 72)",
    "lighter": "הפריימים התארכו: מציירים פחות כדי לעמוד בקצב."
  }
});
// b200-f8-xr: end
// b200-f9-reach: begin -- the real recordings' panel (copy/en.sound.js, forge #163), machine-drafted
Object.assign(COPY, {
  "realSound": {
    "region": "הקלטות אמיתיות מכאן",
    "play": "להאזין ל{name}",
    "stop": "עצירה",
    "hide": "להסתיר את ההקלטות כאן",
    "sonified": "נתונים אמיתיים שהפכו לצליל",
    "microphone": "צליל אמיתי, ממיקרופון",
    "playing": "מתנגן: {name}. {how}.",
    "failed": "ההקלטה לא נטענה.",
    "names": {
      "real-voyager-plasma": "וויאג'ר 1 בחלל הבין-כוכבי",
      "real-juno-ganymede": "ג'ונו חולפת ליד גנימד",
      "real-cassini-saturn": "שידורי הרדיו של שבתאי",
      "real-insight-impact": "מטאורואיד פוגע במאדים",
      "real-insight-wind": "הרוח על מאדים",
      "real-perseverance-dust-devil": "שד אבק על מאדים"
    }
  }
});
// b200-f9-reach: end
// b200-f7-ground: begin -- standing on another world and its sky (copy/en.ground.js, forge #146, #147), machine-drafted
Object.assign(COPY, {
  "ground": {
    "stageLabel": "לעמוד על עולם אחר",
    "tagGround": "על הקרקע · {world}",
    "tagSky": "השמיים מ{world}",
    "kindMeasured": "קרקע מדודה",
    "kindPlain": "קרקע לא מדודה",
    "kindModelled": "ממודל",
    "placeAt": "{world}, {lat}°, {lon}° מזרח",
    "worlds": {
      "moon": "הירח",
      "mars": "מאדים",
      "titan": "טיטאן",
      "europa": "אירופה",
      "earth": "כדור הארץ",
      "proxima-b": "Proxima Centauri b",
      "trappist-1e": "TRAPPIST-1 e"
    },
    "measuredGround": "נמדד: הגבהים הם מודל השטח הסטריאוסקופי בקנה מידה אמיתי, והקרקע היא התמונה של החללית המקיפה עצמה (הצללים בה הם של היום שבו צולמה). אף סלע ואף מכתש לא הומצאו.",
    "plainGround": "הקרקע כאן אינה משורטטת לפי מדידות: מישור עד האופק. השמיים מחושבים.",
    "modelLine": "בקואורדינטות הנחיתה: {what}. הכיוון שאליו הוא פונה אינו לקוח מתמונה.",
    "timeLine": "{local} שעון שמש מקומי · {utc} · השמש בגובה {sun}°",
    "timeLineStar": "{utc} · {star} בגובה {sun}°, תמיד באותו מקום",
    "drive": "לנהוג ברובר",
    "walk": "ללכת",
    "driving": "בנסיעה, מהר פי {x} בערך ממה שהרובר מסוגל.",
    "walking": "בהליכה.",
    "skyOpen": "השמיים",
    "skyClose": "הסתרת השמיים",
    "leave": "יציאה",
    "sources": "מקורות ורישיונות",
    "padLabel": "הליכה: דחפו את הידית לכיוון התנועה",
    "keys": "W A S D או החיצים להליכה, Q ו-E לסיבוב, R ו-F להבטה למעלה ולמטה, Shift לריצה, + ו-- לזום, Esc ליציאה.",
    "padDrive": "נהיגה: דחפו את הידית למעלה כדי לנסוע, למטה כדי לנסוע לאחור, הצידה כדי לפנות",
    "keysDrive": "W או החץ למעלה לנסיעה, S או למטה לנסיעה לאחור, A ו־D או החצים הצדדיים לפנייה, R ו־F להסתכל למעלה ולמטה, Shift למהירות, Esc ליציאה.",
    "howtoKeys": "אתם נוהגים. W או ↑ קדימה, S או ↓ אחורה, A ו־D או ← ו־→ לפנייה. גררו כדי להסתכל מסביב.",
    "howtoTouch": "אתם נוהגים. דחפו את המשטח העגול למעלה כדי לנסוע, למטה לאחור, הצידה כדי לפנות. גררו את השמיים כדי להסתכל מסביב.",
    "driveHint": "אפשר לנהוג ברובר הזה: לחצו על „לנהוג ברובר”.",
    "tripDriveTitle": "לצאת מהמסע כאן ולנהוג ברובר הזה",
    "skyTitle": "השמיים האלה",
    "poleStar": "כוכב הקוטב: {name}, במרחק {sep}° מהקוטב (בהירות {mag}).",
    "noPoleStar": "אין כוכב בהיר מבהירות 4.5 בטווח 10° מהקוטב של העולם הזה.",
    "unnamedStar": "כוכב ללא שם מקובל",
    "poleLabel": "{name} (כוכב הקוטב)",
    "rises": "{name}: זריחה בשעה {local} שעון שמש מקומי ({utc}).",
    "sets": "{name}: שקיעה בשעה {local} שעון שמש מקומי ({utc}).",
    "neverSets": "{name}: אין זריחה ואין שקיעה מכאן, המיקום נשאר באותו חלק של השמיים.",
    "notToday": "{name}: אין זריחה ואין שקיעה בטווח הזמן שנבדק.",
    "transit": "{front} חולף על פני דסקת השמש בשעה {local} שעון שמש מקומי ({utc}), במשך {s} שניות.",
    "noTransit": "אין מעבר של פובוס או דימוס על פני השמש מכאן ב-{days} הסולים הבאים.",
    "working": "מחשב זריחות ושקיעות…",
    "earthNow": "כדור הארץ: בגובה {alt}°, בכיוון {az}°, מואר ב-{lit} %, בהירות {mag}.",
    "airNotes": {
      "mars": "צבעים מדודים: שמי היום מתוך הפנורמה בצבעים אמיתיים של Spirit (PIA07882), והשקיעה הכחולה מתוך זו של Curiosity בגייל (PIA19400).",
      "moon": "אין אוויר, ולכן השמיים שחורים בצהריים. עין אמיתית, מסונוורת מהקרקע המוארת בשמש, הייתה רואה מעט מהכוכבים האלה.",
      "europa": "אין אוויר, ולכן השמיים שחורים בצהריים. צדק תלוי ללא תנועה בשמי הצד הפונה אליו.",
      "titan": "צבע להמחשה: האובך הכתום מסתיר מהעין את הכוכבים ואת שבתאי; הם משורטטים חיוורים במקומם.",
      "earth": "",
      "proxima-b": "ממודל: ההנחה היא ש-Proxima b מפנה תמיד את אותו צד לכוכב שלו, כפי שמצפים מגליו (Anglada-Escudé et al. 2016); הנטייה של מסלולו והמיקום שלו ושל Proxima d במסלוליהם אינם ידועים, ולכן הם מונחים. צבע השמיים הוא להמחשה: איש אינו יודע אם יש בו אוויר. Alpha Centauri A ו-B נמצאים במקומם האמיתי; שאר הכוכבים משורטטים כפי שהשמש רואה אותם.",
      "trappist-1e": "ממודל: ההנחה היא ש-TRAPPIST-1 e מפנה תמיד את אותו צד לכוכב שלו (Gillon et al. 2017); כוכבי הלכת האחים שלו נמצאים היכן שזמני המעבר המדודים שלהם ממקמים אותם, במסלולים מעגליים במישור אחד המסובב בזווית משוערת סביב קו הראייה שלנו. צבע השמיים הוא להמחשה: איש אינו יודע אם יש בו אוויר. שאר הכוכבים משורטטים כפי שהשמש רואה אותם."
    },
    "parentNote": "הירח הזה מפנה תמיד את אותו צד לכוכב הלכת שלו, ולכן כוכב הלכת אינו זורח ואינו שוקע.",
    "starNote": "ההנחה היא שכוכב הלכת הזה מפנה תמיד את אותו צד לכוכב שלו, ולכן הכוכב אינו זורח ואינו שוקע.",
    "discNote": "השמש, כדור הארץ, פובוס ושאר הגופים הרחבים הם דסקות בגודל ובמופע האמיתיים שלהם בצבעים פשוטים, לא המפות או הצורות שלהם.",
    "frameNote": "סיבוב: דוח IAU WGCCRE 2015 (Archinal et al. 2018). מיקומים: האפמריס של האפליקציה עצמה.",
    "compass": {
      "N": "צ",
      "E": "מז",
      "S": "ד",
      "W": "מע"
    },
    "bodies": {
      "sun": "השמש",
      "mercury": "כוכב חמה",
      "venus": "נוגה",
      "earth": "כדור הארץ",
      "moon": "הירח",
      "mars": "מאדים",
      "phobos": "פובוס",
      "deimos": "דימוס",
      "jupiter": "צדק",
      "io": "איו",
      "europa": "אירופה",
      "ganymede": "גנימד",
      "callisto": "קליסטו",
      "saturn": "שבתאי",
      "titan": "טיטאן",
      "uranus": "אורנוס",
      "neptune": "נפטון",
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
    "earthAndMoon": "כדור הארץ והירח",
    "nightOpened": "באתר הזה עכשיו לילה, ולכן השעון הוגדר ל-{local} שעון שמש מקומי, כשהשמש בגובה {sun}°. השעון מחזיר אותך אל עכשיו.",
    "unknownGround": "עדיין אין מודל שטח לאתר הזה.",
    "unknownSky": "במקום הזה אי אפשר עדיין לעמוד במפה: רק על הירח, מאדים, טיטאן, אירופה, Proxima b או TRAPPIST-1 e."
  }
});
// b200-f7-ground: end
// b200-c3-learn: begin -- the Fengyun-1C Moment (copy/en.moments.fengyun.js and its shelf card, forge #153), machine-drafted
COPY.momentShelf.cards['fengyun-1c'] = {
  "title": "2007: פנג-יון 1C",
  "when": "מ-11 בינואר 2007 ועד היום",
  "blurb": "טיל סיני משמיד לוויין מזג אוויר ישן בגובה 865 km, ו-3 531 השברים המקוטלגים שלו מתפשטים מנקודה אחת לקליפה סביב כדור הארץ, בקריינות."
};
COPY.momentStories['fengyun-1c'] = {
  "title": "2007: פנג-יון 1C",
  "blurb": "טיל סיני משמיד לוויין מזג אוויר ישן בגובה 865 km, והשברים שלו מתפשטים מנקודה אחת לקליפה סביב כדור הארץ שעדיין נמצאת שם.",
  "chBefore": "פנג-יון 1C",
  "chHit": "הניסוי",
  "chRing": "טבעת",
  "chMonths": "חודשיים",
  "chYear": "השנה הראשונה",
  "chShell": "קליפה",
  "chToday": "היום",
  "v1a": "ערב 11 בינואר 2007. פנג-יון 1C, לוויין מזג אוויר סיני שיצא משירות, במשקל 960 kg, מקיף את כדור הארץ מעל הקטבים, בגובה 845 עד 865 km.",
  "v1b": "טיל ששוגר ליד שיצ'אנג מטפס לקראתו. המסלול שלו מעולם לא פורסם, ולכן הוא לא מצויר.",
  "v2a": "22:26 UTC: המיירט פוגע בלוויין חזיתית, במהירות התקרבות של כ-8 km/s, ומנפץ אותו לאלפי חלקים.",
  "v2b": "כל חלק ממשיך מעט מהר יותר או לאט יותר מהאחרים, ולכן כל אחד נמצא במסלול משלו.",
  "v3a": "מסלול גבוה יותר אורך זמן רב יותר להקפה. הקפה אחר הקפה החלקים נמתחים לאורך המסלול הישן, ותוך ימים הם נסגרים לטבעת.",
  "v4a": "הבליטה של כדור הארץ מסובבת את המישור של כל מסלול, מעט מהר יותר או לאט יותר לכל גובה ונטייה, והטבעת מתחילה להיפתח כמניפה.",
  "v4b": "חודשיים אחרי הניסוי קוטלגו יותר מ-1 200 חלקים, וכמעט 400 נוספים היו במעקב, כך דיווח ה-Orbital Debris Quarterly News של נאס\"א.",
  "v5a": "עד סוף 2007 הקטלוג כלל 2 317 חלקים, ורק 22 נפלו בחזרה. נאס\"א העריכה לפחות 150 000 חלקים בגודל סנטימטר ומעלה, קטנים מכדי לעקוב אחריהם.",
  "v6a": "שנה אחר שנה המישורים מתפשטים מסביב. עד ינואר 2013 הענן הוא קליפה סביב כדור הארץ: 3 378 חלקים מקוטלגים, 3 076 עדיין במסלול.",
  "v6b": "לוויינים נאלצים להתחמק מהם. תחנת החלל הבינלאומית זזה מדרכו של אחד מהם בינואר 2012.",
  "v7a": "היום הקטלוג כולל 3 531 חלקים של פנג-יון 1C, ו-2 310 עדיין למעלה, כמעט עשרים שנה אחרי. ב-10 בנובמבר 2021 התחנה זזה שוב כדי להתחמק מאחד מהם.",
  "v7b": "המספרים נמדדו. התמונה היא מודל: השורדים של היום במסלולים של היום, מפוזרים לאחור עד רגע הניסוי.",
  "pathSat": "המסלול של פנג-יון 1C, 845 על 865 km בנטייה של 98.6 מעלות (NASA ODQN, אפריל 2007), כחתך חרוט; המקום במסלול שבו הלוויין נפגע הוא להמחשה",
  "cloudNote": "החלקים הם 2 310 שהקטלוג עדיין מחזיק, במסלולים שהוא נותן היום, מפוזרים מנקודה אחת בידי מודל (תנועת שני גופים והסחיפה שגורמת הבליטה של כדור הארץ); חלקים שנפלו לא מצוירים, והמספרים בכתוביות נמדדו. ברגע הפגיעה כל רסיס מתחיל בנקודה הנמוכה ביותר שלו כיום, ולכן הענן מתחיל כקו מתחת ללוויין ולא כנקודה: גרר האוויר הנמיך מסלולים רבים מאז 2007.",
  "drawnNote": "להמחשה: פנג-יון 1C מסומן בטבעת וכל רסיס בנקודה בגודל אחד, לא בקנה מידה; הפגיעה עצמה אינה מצוירת.",
  "footMore": "עוד",
  "footLess": "פחות",
  "srcOdqn07": "NASA Orbital Debris Quarterly News 11(2), אפריל 2007: הלוויין, המסלול שלו, הספירות הראשונות",
  "srcOdqn08": "NASA Orbital Debris Quarterly News 12(1), ינואר 2008: הספירה בסוף 2007",
  "srcOdqn13": "NASA Orbital Debris Quarterly News 17(1), ינואר 2013: מקוטלגים, נפלו ועדיין במסלול",
  "srcOdqn14": "NASA Orbital Debris Quarterly News 18(1), ינואר 2014: התמרון של התחנה בינואר 2012",
  "srcOdqn22": "NASA Orbital Debris Quarterly News 26(1), מרץ 2022: התמרון של התחנה ב-10 בנובמבר 2021",
  "srcCelestrak": "CelesTrak, Chinese ASAT test: הזמן הסביר ביותר של האירוע, 22:26:10 UTC",
  "srcSatcat": "קטלוג הלוויינים של CelesTrak (SATCAT), נקרא ב-2026-11-07: הספירה של היום והמסלול של כל חלק",
  "srcWiki": "ויקיפדיה, 2007 Chinese anti-satellite missile test: מהירות ההתקרבות"
};
// b200-c3-learn: end
// research train (ops): the Iridium-Cosmos Moment: begin -- copy/en.moments.iridium.js and its shelf card (forge #561), machine-drafted
COPY.momentShelf.cards['iridium-cosmos-2009'] = {
  "title": "2009: אירידיום 33 וקוסמוס 2251",
  "when": "מ-10 בפברואר 2009 ועד היום",
  "blurb": "לוויין טלפוניה פעיל ולוויין רוסי מת מתנגשים בגובה 789 ק״מ מעל סיביר, ו-2 370 החלקים שלהם שנרשמו בקטלוג הופכים לשני ענני פסולת סביב כדור הארץ."
};
COPY.momentStories['iridium-cosmos-2009'] = {
  "title": "2009: אירידיום 33 וקוסמוס 2251",
  "blurb": "שני לוויינים נפגשים במקרה בגובה 789 ק״מ מעל סיביר, וכל אחד הופך לענן של חלקים שעדיין מקיף את כדור הארץ.",
  "chBefore": "שני לוויינים",
  "chClose": "מתקרבים",
  "chHit": "ההתנגשות",
  "chRing": "שתי טבעות",
  "chDays": "ימים",
  "chFan": "נפתחים כמניפה",
  "chShell": "שלוש שנים אחר כך",
  "chToday": "היום",
  "c1a": "10 בפברואר 2009, רבע שעה לפני. אירידיום 33, לוויין פעיל של רשת הטלפוניה אירידיום, 556 ק״ג, טס צפונה מעל הארקטי בגובה של כ-789 ק״מ.",
  "c1b": "קוסמוס 2251, לוויין צבאי רוסי של 900 ק״ג, טס דרומה במסלול בנטייה של 74 מעלות. הוא הפסיק לפעול ב-1995 ולא היה לו מנוע לזוז בעזרתו.",
  "c2a": "הנתיבים שלהם נחצים מעל חצי האי טיימיר בסיביר. הסינון של CelesTrak באותו יום חזה שיעברו במרחק 584 מ׳, וזה לא היה המעבר הקרוב ביותר ברשימה שלו.",
  "c2b": "זו צורת משפחת אירידיום, בגודל אמיתי: גוף באורך 3.1 מ׳ עם כנפיים שמוטת 9.4 מ׳. לקוסמוס 2251 אין כאן דגם; ממרחק הוא סימון עם טבעת.",
  "c3a": "16:55:59 UTC: הם נפגשים כמעט בזווית ישרה, במהירות התקרבות של כ-11.7 ק״מ לשנייה, ושניהם מתפרקים.",
  "c4a": "שני עננים, לא אחד: החלקים של כל לוויין נשארים קרוב למסלול שלו, ולכן נוצרות שתי טבעות שנחצות במקום שבו נפגשו הלוויינים.",
  "c5a": "לחלק גבוה יותר לוקח יותר זמן להשלים הקפה. הקפה אחרי הקפה כל ענן נמתח לאורך המסלול שלו.",
  "c6a": "הבליטה של כדור הארץ מסובבת כל מישור מסלול בקצב שנקבע לפי הגובה והנטייה. החלקים של קוסמוס 2251, בנטייה של 74 מעלות, נפתחים כמניפה בערך פי ארבעה מהר יותר מאלה של אירידיום הקוטבי.",
  "c7a": "עד 22 ביוני 2012 ספר CelesTrak‏ 598 חלקים של אירידיום 33, מהם 93 שכבר נפלו, ו-1 603 של קוסמוס 2251, מהם 222 שנפלו.",
  "c8a": "היום בקטלוג יש 656 חלקים של אירידיום 33 ו-1 714 של קוסמוס 2251; 115 ו-604 עדיין במסלול, יותר משבע-עשרה שנים אחרי.",
  "c8b": "הספירות נמדדו. התמונה היא מודל: השורדים של היום במסלולים של היום, פרושים לאחור עד רגע ההתנגשות.",
  "pathIridium": "אירידיום 33 כמעגל בגובה 789 ק״מ (NASA ODQN 13(2)), בנטייה של 86.4 מעלות ובכיוון צפון (CelesTrak), דרך נקודה שבחרנו בחצי האי טיימיר; המסלול האמיתי שלו היה במרחק של כ-15 ק״מ ממנו",
  "pathKosmos": "קוסמוס 2251 כמעגל באותו גובה, בנטייה של 74.0 מעלות ובכיוון דרום, דרך אותה נקודה: השניים נפגשים בזווית 101.5 מעלות ובמהירות 11.55 ק״מ לשנייה, קרוב ל-11.7 שפורסמו",
  "cloudNote": "החלקים הם 115 של אירידיום 33 ו-604 של קוסמוס 2251 שהקטלוג עדיין מחזיק, במסלולים שהוא נותן היום, פרושים מנקודת ההתנגשות על ידי מודל (תנועת שני גופים והסחיפה שגורמת הבליטה של כדור הארץ); חלקים שנפלו לא מצוירים, והספירות בכתוביות נמדדו. ברגע ההתנגשות כל חלק יוצא מהנקודה הנמוכה ביותר שלו של היום, ולכן כל ענן מתחיל כקו קצר ולא כנקודה: חיכוך האוויר הנמיך מסלולים רבים מאז 2009.",
  "drawnNote": "להמחשה: אירידיום 33 מצויר בצורת משפחת אירידיום (הגוף של הלוויינים הראשונים היה שונה), קוסמוס 2251 הוא סימון עם טבעת וכל חלק הוא נקודה בגודל אחד; ההתנגשות עצמה לא מצוירת.",
  "drawnNoteLamp": "להמחשה: ההתנגשות קרתה בצל של כדור הארץ, ולכן אירידיום 33 מואר במנורה כדי שיראו אותו; הוא מצויר בצורת משפחת אירידיום (הגוף של הלוויינים הראשונים היה שונה), קוסמוס 2251 הוא סימון עם טבעת וכל חלק הוא נקודה בגודל אחד; ההתנגשות עצמה לא מצוירת.",
  "footMore": "עוד",
  "footLess": "פחות",
  "srcOdqn09": "NASA Orbital Debris Quarterly News 13(2), אפריל 2009: ההתנגשות והגובה שלה",
  "srcCelestrak": "CelesTrak, Iridium 33/Cosmos 2251 Collision: השנייה, הכיוון של כל אחד, המסות, המרחק החזוי, הספירות של 2012",
  "srcJsr": "Jonathan's Space Report 606: חצי האי טיימיר, וקוסמוס 2251 שלא פעל מאז 1995 ולא היה לו מנוע",
  "srcSatcat": "קטלוג הלוויינים של CelesTrak (SATCAT), נקרא ב-2026-11-23: הספירות של היום והמסלול של כל חלק",
  "srcWiki": "ויקיפדיה, התנגשות הלוויינים ב-2009: מהירות ההתקרבות של כ-11.7 ק״מ לשנייה"
};
// research train (ops): the Iridium-Cosmos Moment: end
// b200-c2-deep: begin -- the 3D stars over deep time, the variable stars worth going out for, the black holes against the EHT's pictures and the cards in the trips' voice (copy/en.deep.js, forge #141, #142, #149, #151), machine-drafted
Object.assign(COPY, {
  "depthNote": { "modelled": "העומק ממודל: רק המרחקים של הכוכבים נמדדו." },
  "starDeep": {
    "moved": "הכוכבים של {year}: כל אחד הוזז בתנועה המדודה שלו (היפרכוס וגאיה, דרך HYG); המשך התנועות בקו ישר לזמן כה ארוך הוא מודל.",
    "hidden": "כוכבים ללא תנועה מדודה אינם מצוירים כה רחוק מהיום.",
    "noPluto": "פלוטו וירחיו אינם מצוירים כה רחוק מהיום: לאפמריס שלהם (astronomy-engine) יש טבלה רק לשנים 0 עד 4000.",
    "selected": "{name} נמצא אז {d} שנות אור מהשמש (מודל); הכרטיס והתווית נותנים את המרחק של היום, {today}."
  },
  "varEvents": {
    "min": "{name} במינימום",
    "max": "{name} סמוך לבהירותו המרבית",
    "minLine": "עד בהירות {mag}, בגובה {alt}° ב{dir}.",
    "maxLine": "בערך בהירות {mag}, בגובה {alt}° ב{dir}.",
    "minClass": "מתוזמן לפי המינימומים המדודים שלו (Kreiner 2004), מוארך לפי מחזורו: נכון בערך לרבע שעה.",
    "maxClass": "מודל לפי המחזור והאפוכה של הקטלוג: שיאי מירה מקדימים או מאחרים בשבועות.",
    "aria": "{title}, {when}. {line}"
  },
  "holeCompare": {
    "fromEarth": "במבט מכדור הארץ",
    "fromEarthTitle": "לעמוד על הקו מהחור לכדור הארץ, צפון למעלה ומזרח משמאל, כפי שמודפסות תמונות ה-EHT",
    "compare": "השוואה לתמונת ה-EHT",
    "compareTitle": "להציג את תמונת טלסקופ אופק האירועים לצד החור המצויר, שניהם במבט מכדור הארץ עם צפון למעלה",
    "hide": "הסתרת תמונת ה-EHT",
    "caption": "EHT, {date}",
    "orient": "צפון למעלה, מזרח משמאל, כפי שהחור מצויר עכשיו.",
    "credit": "תמונות: EHT Collaboration, CC BY 4.0.",
    "source": "מקור",
    "alt": "תמונת {name} של טלסקופ אופק האירועים, {date}: טבעת אור כתומה סביב מרכז כהה.",
    "brightest": "במבט מכדור הארץ עם צפון למעלה, הטבעת המצוירת בהירה ביותר בזווית מיקום של כ-{ours}° (נמדד על הציור); תמונת ה-EHT מ-{date} בהירה ביותר בכ-{theirs}°.",
    "approx": {
      "m87-star": "מותאם: הנטייה (17° מקו הראייה שלנו) וזווית הסילון בשמיים (288°) מדודות (Walker et al. 2018), ומאחר שהזרימה מסתובבת עם כיוון השעון (EHT 2019, מאמר V), הצד המתקרב, שתנועתו מבהירה אותו, נופל בדרום. במדידה בבהירות לינארית סביב הטבעת, הצד הבהיר שלנו בהיר בערך פי 2.5 מהחלש (פי 2.1 כשמטשטשים ל-20 µas כמו ב-EHT); שלהם פי 2.7 ב-2017 ופי 4.2 ב-2018, כך ששלנו תואם את 2017. מקורב: האור מחושב כמו סביב חור שאינו מסתובב, והגז הוא דסקה דקה במסלולים מעגליים ולא הזרימה החמה והעבה של מודלי ה-EHT. הכתם הבהיר שלהם זז בכ-30° בשנה; שלנו אינו זז.",
      "sgr-a-star": "מותאם: נראה מזווית של 30° לצירו, כמו המודלים המתאימים ביותר של מאמר V של EHT 2022, ומסתובב עם כיוון השעון כמו ההתפרצויות שראה GRAVITY. נבחר: לאן הציר מצביע בשמיים, דבר שאיש לא מדד; הוא סובב כך שהצד הבהיר ייפול היכן שתמונת ה-EHT בהירה ביותר. מקורב: האור מחושב סביב חור שאינו מסתובב וסביב דסקה דקה; תמונת ה-EHT היא ממוצע של לילה של זרימה המשתנה בתוך דקות, ושלושת הקשרים הבהירים בה אינם כולם אמיתיים, כך אומרים יוצריה. הצד הבהיר שלנו בהיר בערך פי חמישה מהחלש (פי 4.5 בטשטוש ל-20 µas), שלהם פי 1.7: ב-30° המסלולים המעגליים מבהירים את הצד הקרוב הרבה יותר ממה שמראה הממוצע הלילי של ה-EHT."
    }
  },
  "cardVoice": {
    "readTitle": "הקראת הכרטיס: הטקסט המצוטט מוויקיפדיה בקול הסינתטי של המסעות",
    "credit": "קול: Kokoro-82M ‏(af_heart), קול סינתטי, Apache-2.0; המילים של ויקיפדיה (CC BY-SA 4.0)."
  }
});
// b200-c2-deep: end

// b200-s1-fixes: begin -- the long mission clock's units (copy/en.moments.js momentPlayer metYears, metDays), machine-drafted
COPY.momentPlayer.metYears = "{y} שנ׳ {d} ימ׳";
COPY.momentPlayer.metDays = "{d} ימ׳";
COPY.truth.exoPacked = "העותק הדחוס שלנו מ־{date}"; // forge #88: which list an exoplanet came from
COPY.truth.exoLive = "הרשימה של הארכיון, נקראה ב־{date}";
// The deep-sky catalogue's type phrases (data/dso.json `typeText`), lowercased, in this language: the card's lead and its
// "What it is" row read them through RULES.typeWords; a phrase not here stays English, which is data.
const S1_TYPES = {"pre-planetary nebula": "ערפילית קדם־פלנטרית", "two-lobed nebula of dust and gas": "ערפילית דו־אונית של אבק וגז", "globular cluster": "צביר כדורי", "open cluster": "צביר פתוח", "dwarf spheroidal galaxy": "גלקסיה ננסית ספרואידלית", "wave of gas clouds in our galaxy": "גל של ענני גז בשביל החלב", "ring galaxy": "גלקסיית טבעת", "spiral galaxy": "גלקסיה ספירלית", "emission nebula": "ערפילית פליטה", "planetary nebula": "ערפילית פלנטרית", "dwarf irregular galaxy": "גלקסיה ננסית אי־סדירה", "barred spiral galaxy": "גלקסיה ספירלית מוטה", "elliptical galaxy": "גלקסיה אליפטית", "lenticular galaxy": "גלקסיה עדשתית", "h ii region nebula with cluster": "אזור H II עם צביר", "dwarf elliptical galaxy": "גלקסיה ננסית אליפטית", "h ii region nebula": "אזור H II", "barred irregular galaxy": "גלקסיה אי־סדירה מוטה", "ultra-faint dwarf galaxy": "גלקסיה ננסית חיוורת במיוחד", "dark nebula": "ערפילית אפלה", "young open cluster in an emission nebula": "צביר פתוח צעיר בתוך ערפילית פליטה", "supernova remnant": "שארית סופרנובה", "pulsar wind nebula": "ערפילית רוח פולסר", "nebula with cluster": "ערפילית עם צביר", "milky way star cloud": "ענן כוכבים של שביל החלב", "optical double": "כפולה אופטית", "asterism": "אסטריזם", "diffuse nebula": "ערפילית מפוזרת", "starburst galaxy": "גלקסיית התפרצות כוכבים", "dwarf irregular starburst galaxy": "גלקסיה ננסית אי־סדירה עם התפרצות כוכבים", "transition dwarf galaxy, part irregular, part spheroidal": "גלקסיה ננסית מעבר, חלקה אי־סדירה וחלקה ספרואידלית", "barred irregular galaxy, seen edge-on": "גלקסיה אי־סדירה מוטה, נראית מהצד", "ultra-faint dwarf galaxy, or perhaps a star cluster": "גלקסיה ננסית חיוורת במיוחד, ואולי צביר כוכבים", "transition dwarf galaxy, part spheroidal, part irregular": "גלקסיה ננסית מעבר, חלקה ספרואידלית וחלקה אי־סדירה", "spiral galaxy, seen nearly edge-on and bursting with new stars": "גלקסיה ספירלית, נראית כמעט מהצד ומלאה בכוכבים חדשים", "peculiar galaxy with a giant black hole firing radio jets": "גלקסיה חריגה עם חור שחור ענק שיורה סילוני רדיו", "pair of open clusters": "זוג צבירים פתוחים", "spiral galaxy seen exactly edge-on": "גלקסיה ספירלית הנראית בדיוק מהצד", "reflection nebula": "ערפילית החזרה", "reflection and emission nebula": "ערפילית החזרה ופליטה", "spiral galaxy seen edge-on": "גלקסיה ספירלית הנראית מהצד", "barred spiral galaxy seen edge-on": "גלקסיה ספירלית מוטה הנראית מהצד", "spiral galaxy seen face-on": "גלקסיה ספירלית הנראית מלפנים", "barred spiral galaxy seen nearly edge-on": "גלקסיה ספירלית מוטה הנראית כמעט מהצד", "pair of colliding galaxies": "זוג גלקסיות מתנגשות", "cavity in the interstellar medium": "חלל חלול במדיום הבין-כוכבי", "light echo round an erupted star": "הד אור סביב כוכב שהתפרץ"};
const S1_PLACES = [[" in the large magellanic cloud", " בענן מגלן הגדול"], [" in the small magellanic cloud", " בענן מגלן הקטן"], [" in the milky way", " בשביל החלב"], [" in the local group", " בקבוצה המקומית"]];
RULES.typeWords = (text) => {
  let base = String(text || '').trim();
  let tail = '';
  for (const [en, here] of S1_PLACES) if (base.toLowerCase().endsWith(en)) { tail = here; base = base.slice(0, base.length - en.length); break; }
  const hit = S1_TYPES[base.toLowerCase()];
  return hit ? hit + tail : String(text || '');
};
// b200-s1-fixes: end
// b200-f10-stars3d: begin -- the 3D star map's AT-HYG tier (copy/en.startiers.js, forge #140), machine-drafted
Object.assign(COPY, {
  "starTiers": {
    "unnamed": "כוכב ללא שם (AT-HYG {n})",
    "cite": "AT-HYG v4.0 (CC BY-SA 4.0, David Nash): מיקום ובהירות מ-Tycho-2, מרחק מ-{dist}",
    "from": {
      "gaia-dr3": "Gaia DR3",
      "gaia-dr2": "Gaia DR2",
      "hipparcos": "היפרכוס",
      "gliese": "קטלוג גליזה",
      "other": "קטלוג ישן יותר"
    },
    "error": "המרחק מדויק לכ-±{pct} % (היחס בין ההיסט לשגיאתו כ-{poe}): ממודל לפי השגיאה הטיפוסית של המשימה בבהירות זו ({mas} מילי-שניות קשת), כי AT-HYG אינו כולל את השגיאה של הכוכב עצמו",
    "noError": "AT-HYG אינו נותן שגיאה למרחק הזה",
    "guess": "המרחק הזה הוא ניחוש: מעבר ל-3 קילופרסק (כ-10 000 שנות אור) ההיסט הוא כמה עשיריות של מילי-שנייה קשת, והשגיאה של הכוכב עצמו אינה ב-AT-HYG, ששומר רק היסט הגדול משגיאתו",
    "lineHyg": "כוכבים בתלת-ממד: 109 389 של HYG.",
    "lineAthyg": "כוכבים בתלת-ממד: 109 389 של HYG ו-{n} מיליון של AT-HYG, נטענים סביב המצלמה על שלב בסולם (עד {k} מיליון בבת אחת) ומצוירים עד בהירות {lim} מהמצלמה, חלשים ממה שעין רואה, ודועכים בהדרגה.",
    "shell": "בבמה של עולם, הכוכבים בתלת-ממד הם של HYG בלבד: {n} כוכבי AT-HYG בבהירות 7.5 או יותר כפי שנראים מהשמש אינם מצוירים שם.",
    "why": {
      "low": "איכות נמוכה מציירת רק את HYG.",
      "latched": "קצב הפריימים היה נמוך: רק HYG.",
      "saver": "חיסכון בנתונים: רק HYG.",
      "none": ""
    },
    "gaiaHeld": "Gaia DR3 אינה רמה: סוכנות החלל האירופית מעניקה רישיון לנתוני הארכיון שלה לשימוש לא מסחרי בלבד (CC BY-NC 3.0 IGO).",
    "farTime": "כוכבי AT-HYG מצוירים בתאריך של היום בלבד: התצוגה של זמנים רחוקים משתמשת רק ב-HYG."
  }
});
// b200-f10-stars3d: end
// b200-s4a-look: begin -- how a world is drawn (its card's note), the Earth in a card's breadcrumb and our missions' event titles in the date field (copy/en.js worldView, sky.bodies; copy/en.find.js dateJump.eventTitles; 2.0.0 look finding 8) and what a tap no figure of another sky reaches says (copy/en.later.js skyLore; finding 10), machine-drafted
COPY.worldView.nearer = "{name} מצויר בכיוון האמיתי שלו, אבל קרוב וגדול יותר ממה שהוא באמת, כדי שתמצאו אותו.";
COPY.worldView.asIs = "{name} מצויר במקום שבו הוא נמצא, בגודל האמיתי שלו.";
COPY.sky.bodies.earth = "כדור הארץ";
COPY.dateJump.eventTitles = {
  "Into orbit round Mars": "למסלול סביב מאדים",
  "Into orbit round Venus": "למסלול סביב נוגה",
  "Radar mapping begins": "מיפוי המכ״ם מתחיל",
  "Aerobraking": "בלימה אווירית",
  "First flyby of Venus": "מעבר ראשון ליד נוגה",
  "Second flyby of Venus": "מעבר שני ליד נוגה",
  "First flyby of Mercury": "מעבר ראשון ליד כוכב חמה",
  "Second flyby of Mercury": "מעבר שני ליד כוכב חמה",
  "Third flyby of Mercury": "מעבר שלישי ליד כוכב חמה",
  "Into orbit round Mercury": "למסלול סביב כוכב חמה",
  "Down on Mercury": "נפילה על כוכב חמה",
  "Over the Sun's south pole": "מעל הקוטב הדרומי של השמש",
  "Over the Sun's north pole": "מעל הקוטב הצפוני של השמש",
  "Contact lost": "הקשר אבד",
  "Past asteroid Braille": "ליד האסטרואיד בריל",
  "Past comet Borrelly": "ליד שביט בורלי",
  "Switched off": "כובתה",
  "Down on the Moon": "נפילה על הירח",
  "Leaves the Moon": "עוזבת את הירח",
  "Mission ended": "המשימה הסתיימה",
  "Launch": "שיגור",
  "Closest to Jupiter": "הכי קרוב לצדק",
  "Closest to Saturn": "הכי קרוב לשבתאי",
  "The Pale Blue Dot": "הנקודה הכחולה החיוורת",
  "The most distant thing we made": "הדבר הרחוק ביותר שבנינו",
  "The termination shock": "הלם הסיום",
  "Into interstellar space": "אל החלל הבין־כוכבי",
  "Closest to Uranus": "הכי קרוב לאורנוס",
  "Closest to Neptune": "הכי קרוב לנפטון",
  "Jupiter's push": "הדחיפה של צדק",
  "Saturn's orbit": "מסלול שבתאי",
  "Closest to Pluto": "הכי קרוב לפלוטו",
  "Arrokoth": "ארוקות׳",
  "The first full-colour pictures": "התמונות הצבעוניות הראשונות",
  "The first big batch of data": "קבוצת הנתונים הגדולה הראשונה",
  "Back past Earth": "שוב ליד כדור הארץ",
  "Into orbit round Jupiter": "למסלול סביב צדק",
  "Past Venus": "ליד נוגה",
  "Past Venus again": "שוב ליד נוגה",
  "Past Jupiter": "ליד צדק",
  "Arrival at Saturn": "הגעה לשבתאי",
  "Huygens let go": "הויגנס מתנתק",
  "Huygens lands on Titan": "הויגנס נוחת על טיטאן",
  "Earth, seen from Saturn": "כדור הארץ כפי שנראה משבתאי",
  "The Grand Finale begins": "הגמר הגדול מתחיל",
  "Into Saturn": "אל תוך שבתאי",
  "Out of the shuttle": "מחוץ למעבורת",
  "The first asteroid visit": "הביקור הראשון באסטרואיד",
  "Past Earth a second time": "ליד כדור הארץ בפעם השנייה",
  "Ida and its moon": "אידה והירח שלה",
  "Into Jupiter": "אל תוך צדק",
  "Past Mars": "ליד מאדים",
  "Into orbit round Vesta": "למסלול סביב וסטה",
  "Leaving Vesta": "עוזבים את וסטה",
  "Into orbit round Ceres": "למסלול סביב קרס",
  "The last contact": "הקשר האחרון",
  "Into the asteroid belt": "אל חגורת האסטרואידים",
  "Past the farthest planet": "מעבר לכוכב הלכת הרחוק ביותר",
  "The last signal": "האות האחרון",
  "The first craft at Saturn": "החללית הראשונה בשבתאי",
  "Past the orbit of Neptune": "מעבר למסלול של נפטון",
  "Arrival at L2": "הגעה ל־L2",
  "The first pictures": "התמונות הראשונות",
  "Into orbit round the Moon": "למסלול סביב הירח",
  "The Eagle has landed": "הנשר נחת",
  "One small step": "צעד קטן אחד",
  "Leaving the Moon": "עוזבים את הירח",
  "Splashdown": "נחיתה במים",
  "Apollo 8 leaves for the Moon": "אפולו 8 יוצאת לירח",
  "Apollo 11 leaves for the Moon": "אפולו 11 יוצאת לירח",
  "Apollo 17, at night": "אפולו 17, בלילה",
  "Flying again": "שוב בטיסה",
  "Hubble goes up": "האבל עולה",
  "The last Shuttle from 39B": "המעבורת האחרונה מ־39B",
  "Past Mathilde": "ליד מתילדה",
  "A first pass of Eros": "מעבר ראשון ליד ארוס",
  "Into orbit round Eros": "למסלול סביב ארוס",
  "Down on Eros": "נחיתה על ארוס",
  "Through the coma of Wild 2": "דרך הקומה של וילד 2",
  "The capsule lands": "הקפסולה נוחתת",
  "Past Tempel 1": "ליד טמפל 1",
  "The impact": "הפגיעה",
  "Earth and Moon flyby": "מעבר ליד כדור הארץ והירח",
  "Past Hartley 2": "ליד הרטלי 2",
  "The course correction": "תיקון המסלול",
  "Let go": "התנתקות",
  "Europa and Io, on the way in": "אירופה ואיו, בדרך פנימה",
  "Into Jupiter’s air": "אל אוויר צדק",
  "Landing in Jezero": "נחיתה בג׳זרו",
  "The first flight": "הטיסה הראשונה",
  "The first rock core": "גלעין הסלע הראשון",
  "Two become one": "שניים נעשים אחד",
  "People move in": "אנשים עוברים לגור",
  "The last shuttle sets off": "המעבורת האחרונה יוצאת",
  "Discovered": "התגלה",
  "Past Earth": "ליד כדור הארץ",
};
// 2.0.0 look finding 10: a tap no figure of another people's sky reaches (copy/en.later.js skyLore)
COPY.skyLore.notHereTitle = "אין כאן דמות משמי {culture}";
COPY.skyLore.notHere = "במקום שבו לחצתם לא מצוירת אף דמות משמי {culture}. הקרובה ביותר היא {name}, במרחק {deg}°.";
COPY.skyLore.notHereNone = "במקום שבו לחצתם לא מצוירת אף דמות משמי {culture}.";
COPY.skyLore.nearest = "הסיפור של {name}";
// b200-s4a-look: end

// redesign 2026-11-10: begin -- machine-drafted: the Games link of the explore panel (copy/en.js games), the rail's
// email updates (rail.subscribe), their popover and the row under Coming up (copy/en.subscribe.js emailUpdates;
// comingUp is the old subscribe.heading, moved)
COPY.rail.subscribe = "עדכונים במייל";
COPY.rail.coffee = "קנו לנו קפה";
COPY.rail.coffeeLabel = "תמכו ב-Space Radar ב-Buy Me a Coffee";
COPY.games = {"label": "משחקים", "title": "משחקי חלל של צוות Space Radar (נפתח בכרטיסייה חדשה)", "href": "https://games.spaceradar.ai/"};
COPY.emailUpdates = {
  "title": "עדכונים בחינם במייל",
  "text": "בחרו על מה תרצו לשמוע. דבר לא נשלח עד שתאשרו.",
  "pick": "בחרו לפחות אחת",
  "news": "חדשות Space Radar",
  "journal": "היומן",
  "games": "משחקי חלל",
  "sky": "התראות שמיים",
  "models": "מודלים של Space Radar",
  "video": "וידאו של Space Radar",
  "email": "כתובת מייל",
  "placeholder": "you@example.org",
  "button": "להרשמה",
  "sending": "שולח…",
  "retry": "לנסות שוב",
  "check": "בדקו את תיבת הדואר: שלחנו קישור אל {email}. דבר לא נשלח עד שתלחצו עליו.",
  "invalidEmail": "הכתובת הזו לא נראית תקינה.",
  "rateLimited": "יותר מדי ניסיונות מכאן. נסו שוב בעוד כמה דקות.",
  "busy": "הרבה הרשמות היום. נסו שוב מחר.",
  "sendFailed": "לא הצלחנו לשלוח את המייל. נסו שוב מאוחר יותר.",
  "invalidLists": "בחרו לפחות רשימה אחת.",
  "other": "משהו השתבש. נסו שוב.",
  "unreachable": "לא ניתן להגיע לשרת.",
  "privacy": "אנחנו שומרים את הכתובת שלכם ואת הרשימות שבחרתם, ותו לא. בלי פיקסלי מעקב, בלי קישורים משוכתבים. בכל מייל יש הסרה בלחיצה אחת.",
  "privacyLink": "פרטיות",
  "honeypot": "השאירו ריק",
  "close": "סגירה",
  "comingUp": "לשלוח לי אימייל על מה שמגיע בקרוב",
  "skyButton": "לקבל התראות שמיים"
};
// redesign 2026-11-10: end

// internal #442: begin -- the seven sections the checker did not count (it read a hand-kept list of English files): moon cards, nebula and Carina/SMC texts, confidence, share views and presets
COPY.klass.moon = "ירח";
COPY.klassFar.candidate = "מועמד לכוכב לכת ננסי";
COPY.templates.asteroid.leadCandidate = "{name} הוא עצם גדול מעבר לנפטון שעשוי להיות כוכב לכת ננסי, והאיחוד האסטרונומי הבינלאומי עדיין לא החליט בעניין";
COPY.momentStories["curiosity-edl"] = {
  "title": "קיוריוסיטי: שבע דקות עד מאדים",
  "blurb": "6 באוגוסט 2012: מעבדת המדע של מאדים מראש האטמוספירה המאדימית עד למכתש גייל: מגן החום, המצנח, תרמיל הרקטה והמנוף השמיימי, לפי השעון של JPL עצמו.",
  "chEntry": "האטמוספירה",
  "chHeat": "שיא החימום",
  "chChute": "המצנח",
  "chPowered": "ירידה מונעת",
  "chCrane": "המנוף השמיימי",
  "chLanded": "נגיעה בקרקע",
  "ready": "מאדים, 30 שניות לפני האטמוספירה. שלב השיוט שוחרר לפני עשר דקות; קיוריוסיטי רוכבת בתוך מעטפת האווירודינמיקה שלה, מגן החום קדימה, במהירות של כ-5.9 km/s. שעון: שניות מרגע הכניסה, 05:10:45.7 UTC ב-6 באוגוסט 2012.",
  "entry": "כניסה, 05:10:45.7 UTC: 131 km מעל הקרקע של אתר הנחיתה (נתון של NASA; נקודת הכניסה רחוקה במעלה הזרם מהאתר), ב-5.9 km/s. הרכב טס בשיפוע, עם מעט עילוי, כך שניתן להנחותו.",
  "guided": "מנועי דחף קטנים על המעטפת האחורית מכוונים את העילוי בקווים בצורת S כדי לנחות על המטרה (לא מצויר). יותר מתשעה עשיריות מההאטה לפני המצנח נעשית על ידי האוויר.",
  "heating": "בערך בשנייה ה-80: שיא חימום, כ-2 100 C על פני מגן החום. שיא ההאטה מגיע כעשר שניות מאוחר יותר; בשחזור זה הוא כ-9.6 g.",
  "slow": "הזוהר דועך ככל שהאוויר מתעבה והמהירות יורדת. תשע דקות לפני הכניסה השיל הרכב שני בלוקים של טונגסטן של 75 kg כדי להסיט את מרכז המסה שלו מהציר לטיסה עם עילוי (לא מצויר).",
  "weights": "כ-20 שניות לפני המצנח נשלט המשקל האחרון: שישה בלוקים של 25 kg, כדי להחזיר את המשקל לציר לירידה תחת הכיפה (לא מצויר).",
  "chute": "259.2 שניות, 05:15:04.9 UTC: המצנח נפתח, בגובה 11 km ובמהירות של כ-405 m/s: כיפה בקוטר של כ-16 m על 80 חוטים, שכל אחד מהם באורך של יותר מ-50 m. היא מצוירת בצבעי הטיסה האמיתית.",
  "shield": "278.9 שניות, 05:15:24.6 UTC: מגן החום מושלך, בגובה של כ-8 km ובמהירות של 125 m/s, ונופל מהמסלול. מצלמת הירידה של הרובר מתחילה לצלם את הקרקע והמכ״ם של השלב מתחיל למדוד אותה.",
  "radar": "תחת המצנח, הרובר תלוי בתוך המעטפת האחורית, מכווץ מתחת לתרמיל הרקטה שלו. המכ״ם מודד את הגובה והמהירות; מחשב הטיסה ממתין לרגע לשחרר את עצמו.",
  "backshell": "כ-80 שניות אחרי מגן החום, בגובה של כ-1.6 km ובמהירות של 80 m/s, המעטפת האחורית משחררת את הרובר ואת תרמיל הרקטה שלו. שמונת מנועי הנחיתה, בכל אחד 400 עד 3,100 N, נדלקים.",
  "divert": "שלב הירידה צולל הצידה ועורך תמרון של 300 m כדי להישאר רחוק מהמעטפת האחורית ומהמצנח, שנסחפים הלאה (נפילתם כאן להמחשה בלבד). הוא מאט עד 0.75 m/s.",
  "skycrane": "412.9 שניות, 05:17:38.6 UTC: בגובה של כ-20 m, הרובר משתחרר מהשלב, וארבעה משמונת המנועים שלו כבים. השלב מוריד אותו על חבל של 7.6 m משלושה חוטים; הגלגלים נפתחים למקומם.",
  "touchdown": "431.6 שניות, 05:17:57.3 UTC: נגיעה בקרקע במהירות של כ-0.75 m/s, במכתש גייל, במרחק של 2.4 km ממרכז האליפסה המיועדת. שבע דקות ואחת-עשרה שניות מרגע הכניסה לאוויר.",
  "cut": "הרובר ממתין שתי שניות, חש את משקלו על הגלגלים, ואז מפעיל את הפירוטכניקה שחותכת את החוטים. השלב מגביר הספק.",
  "flyaway": "השלב טס משם ומתרסק במרחק של כ-650 m, כדי שלא ייפול על הרובר (מסלולו כאן להמחשה בלבד).",
  "earth": "האות לקח 13 דקות ו-48 שניות להגיע לכדור הארץ: 05:31:45.4 UTC, 22:31 בפסדינה. ״הנחיתה אושרה. אנחנו בטוחים על מאדים!״ (Allen Chen, JPL).",
  "pathEdl": "זמני האירועים, הגבהים והמהירויות שפורסמו, מחוברים על ידי נקודת מסה שהותאמה אליהם; כיוון המצפן הוא שלנו",
  "pathDescent": "המהירויות והזמנים שפורסמו, 135 המטרים האחרונים של השלב ומנוף השמיים מחוברים ביניהם; הנפילה הרחק משם היא להמחשה",
  "pathBackshell": "שלנו: המעטפת האחורית והמצנח שלה נסחפים ונופלים; לא פורסם מסלול שלהם בחומר שנקרא",
  "pathRover": "זמני JPL וה-20 m וה-0.75 m/s של NASA, והחבל נפרש במשך 18.7 השניות שביניהם",
  "srcJpl": "JPL, ״Timeline of Major Mission Events During Curiosity's Landing״ (זמני הכניסה, המצנח, מגן החום, ההפרדה של הרובר והנחיתה)",
  "srcKit": "NASA, Mars Science Laboratory Landing press kit, יולי 2012 (כניסה בגובה 131 km וב-5.9 km/s, גבהים ומהירויות של המצנח, מגן החום והמעטפת האחורית; נחלת הכלל)",
  "srcPowered": "Sell ואחרים, ״Powered Flight Design and Reconstructed Performance Summary for the Mars Science Laboratory Mission״, AAS 13-424 (התמרון של 300 m)",
  "srcWiki": "Mars Science Laboratory, Wikipedia (המצנח, החבל, המנועים, התרסקות השלב)"
};
COPY.momentStories["new-horizons-pluto"] = {
  "title": "New Horizons בפלוטו",
  "blurb": "14 ביולי 2015: הביקור הראשון בפלוטו, משש שעות לפני ועד המעבר במהירות של 13.8 km/s, לפי המסלול של JPL עצמו: פלוטו וכארון כדיסקים, הסהר מאחור.",
  "chApproach": "ההתקרבות",
  "chClosest": "הגישה הקרובה ביותר",
  "chAway": "מבט לאחור",
  "chCharon": "כארון",
  "ready": "05:48 UTC, שש שעות לפני: במרחק של 300,000 km מפלוטו, אחרי יותר מתשע שנים ו-3 מיליארד מייל (NASA). פלוטו וכארון עדיין נקודות. השעון סופר שניות מהגישה הקרובה ביותר לפי המסלול של JPL Horizons, 11:48:29 UT.",
  "approach": "פלוטו רחבה כ-2,380 km וכארון כ-1,210 km; הם מקיפים זה את זה כל 6.4 ימים. בשידור החוזר הזה כארון נמצא מעל קו האורך 0 של קו המשווה של פלוטו, במרחק של 19,591 km, שם שניהם שומרים את אותו פנים זה לזה (הציור שלנו).",
  "last": "החללית לבדה: במשך רוב היום היא מכוונת את מכשיריה לעבר פלוטו ואינה בקשר עם בקרת המשימה (NASA). היא מוארת מצד השמש ופונה אל הקו שבו היום מסתיים על פלוטו.",
  "closest": "הגישה הקרובה ביותר לפלוטו: 12,490 km מעל פני השטח, במהירות של 13.78 km/s לפי המסלול של JPL בשעה 11:48:29 UT. לוח הזמנים של NASA נותן בערך 7:49 EDT, 11:49:57 UTC, בגובה 12,500 km ובמהירות של 30,800 mph; 88 השניות בין שני השעונים לא מותאמות כאן.",
  "pluto": "החללית טסה כעת מעל צד הלילה של פלוטו: לפני כחמש דקות היא חצתה את הקו שבין יום ללילה, ומביטה לאחור אל הכוכב המואר. כשהאור מאחור, ערפל פלוטו היה זוהר (לא מצויר: רק שפת הכוכב מצוירת).",
  "away": "מאחוריה פלוטו היא סהר שמתדלדל ככל שהחללית מתרחקת. כדור הארץ נמצא במרחק של 4.77 מיליארד km, 4 שעות ו-25 דקות ברדיו (החישוב שלנו לפי מיקומי הכוכבים).",
  "charon": "כ-14 דקות אחרי פלוטו, כארון: במרחק של פחות מ-28,860 km (NASA). בשידור חוזר זה הוא הקרוב ביותר ב-12:02:36 UT, שניית הפלוטו של JPL בתוספת 14 דקות ו-7 שניות; ויקיפדיה נותנת 12:02:22.",
  "clock": "מה שהחללית רואה עכשיו מגיע לכדור הארץ באיחור של 4 שעות ו-25 דקות, ותשובה תחזור לחללית באותו זמן: אי אפשר לנווט אותה מהקרקע.",
  "home": "בערך ב-00:53 UTC ב-15 ביולי (בשעה 20:53 EDT ב-14 בו) הגיע אות ה״phone home״: New Horizons שרדה את המעבר והייתה במצב טוב (מגזין Astronomy, מטעם NASA).",
  "pathFlyby": "מסלול החללית סביב פלוטו לפי קובץ JPL Horizons שיש לאתר זה; הפניה שלה מצוירת כשהאף קדימה, והיא שלנו",
  "srcTimetable": "לוח הזמנים של המפגש ב-14 ביולי 2015 כפי שהודפס על ידי NASA, ״Pluto's time to shine just hours away״ (הגישה הקרובה ביותר, 30,800 mph, כארון 14 דקות מאוחר יותר)",
  "srcHorizons": "JPL Horizons, חללית -98 סביב פלוטו (המסלול: קצב שינוי המרחק מחליף סימן בין 11:48 ל-11:49 UT), והקובץ של האתר הזה",
  "srcWiki": "New Horizons, ויקיפדיה (הגישה הקרובה ביותר של כארון, 12:02:22 UTC)",
  "srcPhone": "״Phoning home from Pluto״, מגזין Astronomy (האות בשעה 20:53 EDT)"
};
Object.assign(COPY, {
  "deepCarina": {
    "card": {
      "carina": "האור לקוח מתמונתו של ESO, והצורה שוחזרה לפי Smith ואחרים (2000) ו-Smith ו-Brooks (2008): חלל דו-אונתי שנפח האשכולות שלו, קיר זוהר מאחורי Eta Carinae ורצועת אבק כהה בצורת V לפניה. טרם נבדק על ידי אסטרונום."
    },
    "rows": {
      "dso-carina-nebula": [
        [
          "צורתה בעומק",
          "שוחזר. בקנה המידה הגדול ביותר, הערפילית היא חלל בן שתי אונות ברוחב של כ-40 פרסק, לאורך ציר הניצב למישור שביל החלב. הזוהר מצויר על הקיר הרחוק של החלל; עומקה של כל אונה לא נמדד."
        ],
        [
          "לפניה",
          "רצועת ה-V הכהה היא אבק וגז מולקולרי לפני הגז הזוהר, כפי שנצפה. המרחק שלפניה לא נמדד: היא מצוירת 20 שנות אור לפני האשכולות."
        ],
        [
          "הכוכבים שבה",
          "Eta Carinae וארבעה-עשר מכוכביה החמים והבהירים ביותר במקומותיהם הנמדדים; עומקם לא נמדד, ולכן הם עומדים במישור אחד. אשכולות Trumpler 14 ו-16 הם מדגם זרוע של כוכביה."
        ],
        [
          "בדיקה",
          "מודל זה טרם נבדק על ידי אסטרונום."
        ]
      ]
    },
    "how": "תמונות אינפרא-אדום של הערפילית כולה מראות מבנה אחד: בועה ובה שתי אונות שנפחו מחוץ למישור שביל החלב על ידי האשכולות באמצעה (Smith ואחרים, 2000). Eta Carinae נמצאת בתוכה: אורה מוחזר דרך Keyhole, והאבק שסביבה מסתיר את הגז הזוהר שמאחוריה, אך לא את זה שלפניה."
  },
  "deepSmc": {
    "card": {
      "smc": "מודל זה נבנה מתמונתו ומספירות הכוכבים שלו של Gaia, כאשר העומק לאורך קו הראייה שלנו נמדד לפי הצפאידים הפועמים שלה וענקיות אדומות ישנות (Ripepi ואחרים, 2017; Scowcroft ואחרים, 2016; Tatton ואחרים, 2021). טרם נבדק על ידי אסטרונום."
    },
    "rows": {
      "dso-smc": [
        [
          "צורתה בעומק",
          "לא דיסק שטוח: כוכביה הצעירים משתרעים על פני יותר מ-25,000 פרסק לאורך קו הראייה שלנו, כשהקצה הצפון-מזרחי הקרוב ביותר אלינו, וכוכביה הישנים שוכנים סמוך למישור נטוי בכ-40°. נמדד כמגמות; עומקו של כל כוכב מצויר הוא מודל, לעולם לא מדידה."
        ],
        [
          "סביבה",
          "הגשר והזרם של מגלן: גז מימן שנמשך מהענני, ממופה לפי זוהר הרדיו שלו (HI4PI). אף עין או מצלמה אינן רואות אותו, ולכן הוא מצויר עמום ובצבעי שווא. היכן הוא נמצא לאורך קו הראייה שלנו הוא מודל: רק קצהו בענני מעוגן."
        ],
        [
          "בדיקה",
          "מודל זה טרם נבדק על ידי אסטרונום."
        ]
      ]
    },
    "how": "אסטרונומים מדדו את המרחקים של מאות מהצפאידים שלה, כוכבים שפעימתם מגלה כמה הם בהירים. הם מסתדרים ברצועה שארכה יותר מ-25,000 פרסק, הפונה כמעט אלינו, כשהקצה הצפון-מזרחי הקרוב ביותר: הענן הקטן נמשך לאורך הענן הגדול (Ripepi ואחרים, 2017)."
  },
  "moonCard": {
    "lead": "{name} הוא ירח של {planet}",
    "leadBackwards": "{name} הוא ירח של {planet}, שמקיף בכיוון ההפוך למסלולו של {planet} עצמו סביב השמש (רטרוגרדי)",
    "leadFar": "{name} הוא ירח של {parent}",
    "leadFarKnown": "{name} הוא ירח של {parent}, שנמצא ב-{year}",
    "leadAsteroid": "{name} הוא ירח של האסטרואיד {parent}",
    "leadAsteroidKnown": "{name} הוא ירח של האסטרואיד {parent}, שנמצא ב-{year}",
    "leadFarWorld": "{name} הוא ירח של העולם הרחוק {parent}",
    "across": "בקוטר של כ-{n} km",
    "acrossRange": "בקוטר של כ-{lo} עד {hi} km",
    "acrossAtMost": "בקוטר של פחות מ-{n} km",
    "lap": "מקיף תוך {n}",
    "lapDays": "{n} ימים",
    "lapYears": "{n} שנים",
    "lapHours": "{n} שעות",
    "distance": "{n} km ממרכז {planet} בממוצע",
    "found": "נמצא ב-{year}",
    "size": "גודלו לא נמדד",
    "clsIllustrative": "מסלול לפי האפמריס של JPL, המיקום עליו להמחשה",
    "rows": {
      "orbits": "מקיף",
      "lap": "הקפה אחת",
      "mean": "מרחק ממוצע ממרכז {planet}",
      "shape": "צורת המסלול",
      "across": "קוטר",
      "found": "נמצא",
      "designation": "שם זמני",
      "place": "מיקומו במסלול",
      "moonOf": "ירח של",
      "separation": "מרחק ממוצע מגוף האם שלו",
      "reported": "דווח על ידי",
      "lapKnown": "הקפה אחת, לפי הדיווח"
    },
    "values": {
      "km": "{n} km",
      "days": "{n} ימים",
      "years": "{n} שנים",
      "hours": "{n} שעות",
      "shapeNear": "כמעט מעגל (אקסצנטריות {e})",
      "shape": "אליפסה (אקסצנטריות {e})",
      "shapeLong": "אליפסה מוארכת (אקסצנטריות {e})",
      "acrossMeasured": "{n} km",
      "acrossRange": "{lo} עד {hi} km",
      "acrossAtMost": "פחות מ-{n} km",
      "acrossNone": "לא נמדד",
      "foundBy": "{year}, על ידי {by}",
      "foundYear": "{year}",
      "placeGood": "נשמר בטווח של {deg}° מזה של JPL בקרב {n} הירחים מסוגו שנבדקו, עשר ועשרים ושניים חודשים אחרי {epoch}",
      "placeLost": "לא ידוע: ירחים מסוגו סטו עד {deg}° מהמיקום של JPL בתוך שנה מ-{epoch}",
      "placeUnchecked": "לא ידוע: ל-JPL אין כרגע מיקום עבורו",
      "sameAsParent": "מצויר בגוף האם שלו: ל-JPL אין מסלול סביבו",
      "backwards": "נגד מסלולו של הכוכב עצמו סביב השמש (רטרוגרדי)",
      "forwards": "עם מסלולו של הכוכב עצמו סביב השמש"
    },
    "orbitKnown": "המסלול הוא של JPL ל-{epoch}, מתוך האפמריס של הלוויינים, והירח נגרר לאורכו לפי התקופה הממוצעת של JPL; ירחים מסוג זה (הקפה של 100 ימים או יותר, מסלול שהשמש מעקמת מעט) נבדקו מול JPL ב-{days}, {n} מהם, ואף אחד מהם לא היה רחוק יותר מ-{deg}° ממקומו לפי JPL",
    "orbitKnownLost": "המסלול הוא של JPL ל-{epoch}, מתוך האפמריס של הלוויינים, והוא אמיתי; כשנגררים לפי התקופה הממוצעת של JPL, ירחים מסוג זה (הקפה מהירה, או מסלול שהשמש מעקמת בחוזקה) סטו עד {deg}° ממקומם לפי JPL בתוך שנה, ולכן איננו יודעים היכן הירח הזה נמצא על המסלול, והסימון עליו להמחשה",
    "orbitKnownUnchecked": "המסלול הוא המסלול הממוצע של JPL ל-{epoch}, כי ל-JPL אין מיקום לירח זה ב-1 בינואר 2026; הירח נגרר לאורכו לפי התקופה הממוצעת של JPL; לא ניתן היה לבדוק דבר, ולכן מקומו על המסלול להמחשה",
    "orbitFar": "גודל המסלול, צורתו והקפתו מגיעים מהמאמר המצוטט להלן; נטייתו והמקום שבו נמצא הירח עליו אינם ידועים לנו, ולכן הטבעת מצוירת שטוחה במישור המילה והסימון עליה להמחשה",
    "orbitFarTilted": "גודל המסלול, צורתו, הקפתו ונטייתו מגיעים מהמאמר המצוטט להלן; המקום שבו הירח נמצא עליו אינו ידוע לנו, ולכן הסימון עליו להמחשה",
    "orbitFull": "המסלול והמיקום של הירח עליו מגיעים מהמאמר המצוטט להלן, מתוארך ל-{epoch}; ככל שהשעון רחוק מאותו יום, כך פחות ניתן לסמוך על המיקום",
    "atParent": "ל-JPL אין מסלול עבורו סביב {parent}: הוא מצויר במקומו של {parent}, והמרחק שלו מ-{parent} אינו מצויר",
    "drawn": "מצויר כנקודה על מסלולו: איש לא צילם את צורתו, ולכן לא מצוירת צורה",
    "drawnBig": "מצויר כנקודה על מסלולו: גודלו נמדד אך צורתו לא, ולכן לא מצוירת צורה",
    "candidate": "{name} הוא עצם גדול מעבר לנפטון שעשוי להיות כוכב לכת ננסי; האיחוד האסטרונומי הבינלאומי טרם החליט בעניין",
    "candidateWhy": "גודל: {src}.",
    "sourceMoons": "NASA/JPL Solar System Dynamics, אלמנטים ממוצעים של ירחי כוכבי לכת ונסיבות הגילוי (ssd.jpl.nasa.gov/sats), נקרא ב-{read}; המסלול ב-{epoch} לפי JPL Horizons",
    "sourceCompanion": "NASA/JPL Small-Body Database, ירחי {parent} (ssd-api.jpl.nasa.gov/sbdb.api), נקרא ב-{read}",
    "sourceFar": "{ref}; נקרא דרך ערך ויקיפדיה על {name} (CC BY-SA 4.0) ב-{read}",
    "sourceBody": "NASA/JPL Small-Body Database, {name} (המסלול נפתר {solution}), נקרא ב-{read}",
    "layerMoons": "כל ירח של צדק, שבתאי, אורנוס, נפטון ופלוטו שלמפה לא הייתה בו רשומה, כל אחד על מסלולו ב-1 בינואר 2026.",
    "layerCompanions": "ירחים של אסטרואידים ושל עולמות רחוקים, ביניהם ירחי כוכבי הלכת הננסיים, והעצמים הגדולים מעבר לנפטון שעשויים להיות כוכבי לכת ננסיים."
  },
  "deepNebulae": {
    "card": {
      "m8": "האור הוא של התמונה שלה (ESO); הצורה משוחזרת: גז זוהר על הפנים הקרובות של הענן האפל, שעון החול סביב Herschel 36, הרצועה האפלה לפנים והאשכול NGC 6530 שלפניה (לפי Tothill ואחרים, 2008). טרם נבדק על ידי אסטרונום.",
      "m20": "האור הוא של התמונה שלה (Rubin Observatory); הצורה משוחזרת: בועה צעירה של גז זוהר סביב כוכבה מסוג O, חתוכה על ידי שלוש רצועות אפלות לפנים, באור הכחול שהכוכבים שלה מפזרים מהאבק שסביבה (לפי Lefloch ו-Cernicharo, 2000). טרם נבדק על ידי אסטרונום.",
      "m16": "האור הוא של התמונה שלה (ESO); הצורה משוחזרת: החלל שאשכול NGC 6611 נפח בענן שלה, הקיר הרחוק הזוהר שלו, ועמודי הבריאה העומדים לפנים עם קצותיהם לעבר האשכול (לפי Hester ואחרים, 1996, ו-McLeod ואחרים, 2015). טרם נבדק על ידי אסטרונום.",
      "m17": "האור הוא של התמונה שלה (ESO); הצורה משוחזרת: גז זוהר על שפתו של ענן אפל ענק, והפס המואר שלה הוא חזית הנצפית כמעט מהצד (לפי Pellegrini ואחרים, 2007). טרם נבדק על ידי אסטרונום.",
      "rosette": "האור הוא של התמונה שלה (NOIRLab); הצורה משוחזרת: טבעת עבה של גז זוהר סביב החלל שהרוחות של אשכול NGC 2244 נפחו בענן דק הדומה לדף (לפי Wareing ואחרים, 2018). טרם נבדק על ידי אסטרונום.",
      "california": "האור הוא של התמונה שלה (NOIRLab); עומקה בצורה לא נמדד: היא מצוירת כיריעה ארוכה ורדודה של מימן שמוארת על ידי Xi Persei. טרם נבדק על ידי אסטרונום.",
      "north-america": "האור הוא של התמונה שלה (NOIRLab); הצורה משוחזרת: אזור אחד של גז זוהר סביב הכוכב Bajamar, שהענן האפל LDN 935 שלפנים מחלק לאזור North America ולאזור Pelican (לפי Kuhn ו-Hillenbrand, 2020). טרם נבדק על ידי אסטרונום.",
      "cats-paw": "האור הוא של התמונה שלה (ESO); הצורה משוחזרת: בועות של גז זוהר שנפחו לאורך נימה אפלה באורך של כ-50 פרסק, כריות הכף (לפי Arzoumanian ואחרים, 2022). טרם נבדק על ידי אסטרונום."
    },
    "rows": {
      "dso-m8": [
        [
          "צורתה בעומק",
          "משוחזר. הגז הזוהר נמצא על הפנים הקרובות של הענן האפל שלה, העמוק ביותר סביב שעון החול; העומק לא נמדד."
        ],
        [
          "לפניה",
          "הרצועה האפלה שנותנת לה את שמה והגושים הקטנים והאפלים הם אבק לפני הזוהר; המרחק שלפנים לא נמדד. אשכול NGC 6530 הוא מדגם זרוע של כוכביה."
        ],
        [
          "האור שלה",
          "נמדד: האור של כל נקודה בה הוא האור של התמונה שלה, כשהכוכבים הוסרו (הבהירים מצוירים ככוכבים). מצדנו המודל מציג בדיוק את האור הזה; כשמסובבים אותו, אותו אור נופל על הקירות המשוחזרים."
        ],
        [
          "בדיקה",
          "מודל זה טרם נבדק על ידי אסטרונום."
        ]
      ],
      "dso-m20": [
        [
          "צורתה בעומק",
          "משוחזרת. בועה של גז זוהר סביב כוכבה מסוג O; חלק מהאור שלה מצויר בצד הרחוק וחלק בצד הקרוב; אף אחד מהעומקים לא נמדד. האור הכחול מצויר על הענן שמאחוריה."
        ],
        [
          "לפניה",
          "שלוש הרצועות האפלות הן אבק הנצפה על רקע הזוהר; המרחק שלפנים לא נמדד."
        ],
        [
          "האור שלה",
          "נמדד: האור של כל נקודה בה הוא האור של התמונה שלה, כשהכוכבים הוסרו (הבהירים מצוירים ככוכבים). מצדנו המודל מציג בדיוק את האור הזה; כשמסובבים אותו, אותו אור נופל על הקירות המשוחזרים."
        ],
        [
          "בדיקה",
          "מודל זה טרם נבדק על ידי אסטרונום."
        ]
      ],
      "dso-m16": [
        [
          "צורתה בעומק",
          "משוחזרת. הזוהר מצויר על הקיר הרחוק של החלל שמאחורי האשכול; עומק החלל לא נמדד."
        ],
        [
          "העמודים",
          "עמודים של אבק וגז שקצותיהם נשחקים על ידי האור של האשכול, כפי שנצפה. הם מצוירים כאבק לפני הקיר הזוהר; עומקם לא נמדד."
        ],
        [
          "האור שלה",
          "נמדד: האור של כל נקודה בה הוא האור של התמונה שלה, כשהכוכבים הוסרו (הבהירים מצוירים ככוכבים). מצדנו המודל מציג בדיוק את האור הזה; כשמסובבים אותו, אותו אור נופל על הקירות המשוחזרים."
        ],
        [
          "בדיקה",
          "מודל זה טרם נבדק על ידי אסטרונום."
        ]
      ],
      "dso-m17": [
        [
          "צורתה בעומק",
          "משוחזרת. גז זוהר על שפתו של ענן אפל ענק במערב; הפס המואר שלה הוא המקום שבו הגז פוגש את הענן, הנצפה כמעט מהצד, כפי שנצפה. העומקים לא נמדדו."
        ],
        [
          "הכוכבים שבה",
          "האשכול שלה, NGC 6618, מוסתר ברובו על ידי אבק: כמה מכוכביה החמים מצוירים במקומותיהם הנמדדים, והשאר הוא מדגם זרוע."
        ],
        [
          "האור שלה",
          "נמדד: האור של כל נקודה בה הוא האור של התמונה שלה, כשהכוכבים הוסרו (הבהירים מצוירים ככוכבים). מצדנו המודל מציג בדיוק את האור הזה; כשמסובבים אותו, אותו אור נופל על הקירות המשוחזרים."
        ],
        [
          "בדיקה",
          "מודל זה טרם נבדק על ידי אסטרונום."
        ]
      ],
      "dso-rosette-nebula": [
        [
          "צורתה בעומק",
          "משוחזרת. טבעת עבה סביב חלל שהרוחות של האשכול שלה נפחו בענן דק הדומה לדף; חלק מהאור שלה מצויר על הפנים הרחוקה של הטבעת וחלק על הפנים הקרובה. אף אחד מהעומקים לא נמדד."
        ],
        [
          "הכוכבים שבה",
          "הכוכבים החמים של אשכול NGC 2244 במקומותיהם הנמדדים, השאר מדגם זרוע; עומקם לא נמדד."
        ],
        [
          "האור שלה",
          "נמדד: האור של כל נקודה בה הוא האור של התמונה שלה, כשהכוכבים הוסרו (הבהירים מצוירים ככוכבים). מצדנו המודל מציג בדיוק את האור הזה; כשמסובבים אותו, אותו אור נופל על הקירות המשוחזרים."
        ],
        [
          "בדיקה",
          "מודל זה טרם נבדק על ידי אסטרונום."
        ]
      ],
      "dso-california-nebula": [
        [
          "צורתה בעומק",
          "לא נמדד. מצויר כיריעה ארוכה ורדודה של מימן זוהר, שהבליטות שלה עוקבות אחר בהירותה: הדמיה של עומקה, לא מדידה."
        ],
        [
          "הכוכב שלה",
          "Xi Persei, הכוכב החם שמאיר אותה, במקומו הנמדד."
        ],
        [
          "האור שלה",
          "נמדד: האור של כל נקודה בה הוא האור של התמונה שלה, כשהכוכבים הוסרו (הבהירים מצוירים ככוכבים). מצדנו המודל מציג בדיוק את האור הזה; כשמסובבים אותו, אותו אור נופל על הקירות המשוחזרים."
        ],
        [
          "בדיקה",
          "מודל זה טרם נבדק על ידי אסטרונום."
        ]
      ],
      "dso-north-america-nebula": [
        [
          "צורתה בעומק",
          "משוחזרת. North America ו-Pelican הם אזור אחד של גז זוהר סביב הכוכב Bajamar; הזוהר מצויר על צדה הרחוק, בעומק שלא נמדד."
        ],
        [
          "לפניה",
          "הענן האפל LDN 935 נמצא לפני הזוהר ומחלק אותו לשניים בשמיים שלנו; המרחק שלפנים לא נמדד."
        ],
        [
          "האור שלה",
          "נמדד: האור של כל נקודה בה הוא האור של התמונה שלה, כשהכוכבים הוסרו (הבהירים מצוירים ככוכבים). מצדנו המודל מציג בדיוק את האור הזה; כשמסובבים אותו, אותו אור נופל על הקירות המשוחזרים."
        ],
        [
          "בדיקה",
          "מודל זה טרם נבדק על ידי אסטרונום."
        ]
      ],
      "dso-cats-paw-nebula": [
        [
          "צורתה בעומק",
          "משוחזרת. כל כרית היא בועה של גז זוהר לאורך נימה אפלה; גודלן נמדד בשמיים, עומקן לא."
        ],
        [
          "האור שלה",
          "נמדד: האור של כל נקודה בה הוא האור של התמונה שלה, כשהכוכבים הוסרו (הבהירים מצוירים ככוכבים). מצדנו המודל מציג בדיוק את האור הזה; כשמסובבים אותו, אותו אור נופל על הקירות המשוחזרים."
        ],
        [
          "בדיקה",
          "מודל זה טרם נבדק על ידי אסטרונום."
        ]
      ]
    },
    "how": "תמונה מתעדת כמה אור מגיע מכל נקודה בערפילית, אך לא עד כמה היא רחוקה לאורך קו הראייה שלנו. המודלים האלה שומרים את האור של כל ערפילית ומניחים אותו על קירות שצורתם עוקבת אחר מה שאסטרונומים מדדו: בועה, חלל, טבעת או בועות, עם האבק שראו לפניהם."
  },
  "confidence": {
    "title": "איך אנחנו יודעים",
    "onlyMeasured": "נמדדו בלבד",
    "onlyMeasuredTitle": "הצג רק את הנקודות שנצפו על ידי מכשיר בזמן ידוע",
    "all": "הכול",
    "allTitle": "הצג שוב את כל הנקודות",
    "status": "מוצגות {n} מתוך {m} נקודות",
    "scope": "מסנן את הנקודות; שדה הכוכבים נשאר כמות שהוא.",
    "railNote": "חלק מהנקודות מוסתרות: איך אנחנו יודעים"
  },
  "views": {
    "row": "תצוגות הגעה",
    "label": "תצוגות של מקום זה",
    "curatedLabel": "מהגיליון",
    "savedLabel": "נשמר כאן",
    "act": "{act}: {what}",
    "go": "מעבר",
    "copy": "העתקה",
    "remove": "הסרה",
    "save": "שמירת התצוגה הזאת",
    "saveTitle": "שומר היכן עומדת המצלמה, בדפדפן זה בלבד",
    "saved": "התצוגה נשמרה בדפדפן זה.",
    "savedPage": "נשמר עד לסגירת הדף.",
    "full": "שתים-עשרה תצוגות נשמרו. הסר תחילה אחת.",
    "copied": "הקישור לתצוגה זו הועתק.",
    "copyRefused": "לא ניתן להעתיק. הקישור נמצא בשורת הכתובת.",
    "none": "עדיין לא נשמר דבר.",
    "goTitle": "טוסים לשם ועומדים במקום שבו הייתה הפריים",
    "copyTitle": "קישור שפותח את התצוגה הזאת",
    "removeTitle": "שכח את התצוגה הזאת",
    "pose": "{az}° סיבוב, {pol}° מהקוטב, {km} km",
    "away": "{km} km החוצה",
    "curated": {
      "above": "מלמעלה למישור",
      "inPlane": "במישור"
    },
    "aboveTitle": "מעל מישור כוכבי הלכת: מבט מטה על הצד הצפוני של מערכת השמש",
    "inPlaneTitle": "במישור כוכבי הלכת: בגובה מסלוליהם, מהצד"
  },
  "presets": {
    "row": "קביעות תמונה",
    "label": "קביעות תמונה",
    "go": "פתיחה",
    "science": "מסגרת מדעית",
    "scienceNote": "מראה מדוד, כיתוב פעיל",
    "cinematic": "מסגרת קולנועית",
    "cinematicNote": "רחבה, עדשה ארוכה, תריס איטי",
    "telescope": "מבט טלסקופ",
    "telescopeNote": "העדשה הצרה ביותר, מרובעת",
    "card": "כרטיס עצם",
    "cardNote": "לאורך, תווית על התמונה השמורה",
    "title": "{name}: {note}"
  }
});
// internal #442: end
// ds2: begin -- the words of the Homunculus Nebula and Cassiopeia A (copy/en.deepdata.js), machine-drafted
Object.assign(COPY, {
  "deepHomunculus": {
    "card": {
      "homunculus": "צורתה היא מודל תלת־ממדי שפורסם, שנבנה ממהירותו הנמדדת של כל חלק בערפילית (שטפן ואחרים, 2014), בסיבוב ובקנה מידה לפי מדידותיו של סמית (2006). הבהירות והכתמים הם להמחשה בלבד. מודל: מרכז גודארד לטיסות חלל של נאס״א/אד קמפיון ו־UNAM/ו. שטפן, דרך ESO. טרם נבדק בידי אסטרונום."
    },
    "rows": {
      "dso-homunculus-nebula": [
        [
          "צורתה",
          "נמדדה. מודל תלת־ממדי שנבנה מהסחת הדופלר של גז המימן שלה, שנקראה לאורך 92 רצועות בערפילית בטלסקופ הענק מאוד של ESO (שטפן ואחרים, 2014). החור בכל קוטב, התעלה סביבו ושתי הבליטות ליד המותניים נמצאים בנתונים."
        ],
        [
          "הנטייה והגודל",
          "נמדדו. האונה הרחוקה מצביעה צפונה־מערבה, 41° מקו הראייה שלנו; הקרובה מצביעה אלינו באותה מידה. ב־2005 כל קוטב היה במרחק 21 690 פעמים המרחק בין כדור הארץ לשמש מהכוכב (סמית, 2006)."
        ],
        [
          "היא גדלה",
          "כל חלק עף ישר במהירותו שלו מאז ההתפרצות של שנות ה־1840, ולכן גודלה עוקב אחר תאריך השעון. לפני ההתפרצות היא לא מצוירת."
        ],
        [
          "פני השטח",
          "להמחשה. הבהירות והכתמים מייצגים אבק שהכוכב מאיר מבפנים; המודל מכיל רק את הצורה. המראה «נמדד» מסיר את הכתמים."
        ],
        [
          "מודל תלת־ממדי",
          "מרכז גודארד לטיסות חלל של נאס״א/אד קמפיון ו־UNAM/ו. שטפן, דרך ESO (CC BY 4.0). אף נקודה לא הוזזה."
        ],
        [
          "בדיקה",
          "הציור הזה טרם נבדק בידי אסטרונום."
        ]
      ]
    },
    "how": "גז שמתקרב אלינו מסיט את אורו לכחול וגז שמתרחק לאדום, והומונקולוס מתרחב באופן אחיד מאז שנות ה־1840, ולכן מהירותה של נקודה לאורך קו הראייה אומרת גם כמה היא לפני הכוכב או מאחוריו. אסטרונומים קראו את מהירות המימן שלו לאורך 92 רצועות בערפילית ובנו ממנה את צורתו (שטפן ואחרים, 2014)."
  },
  "deepSn1987a": {
    "card": {
      "sn1987a": "הטבעות מצוירות בגדלים ובזוויות הנטייה שאסטרונומים מדדו לפי הדהודי האור של הפיצוץ ותנועת הטבעות עצמן (Sugerman ואחרים, 2005; Panagia, 2003; Tziamtzis ואחרים, 2011). הנקודות המסמנות אותן והצבעים הם להמחשה בלבד. טרם נבדק בידי אסטרונום."
    },
    "rows": {
      "dso-sn-1987a": [
        [
          "טבעת המשווה",
          "נמדד. רדיוס של כ-0.8 שניות קשת, שבמרחק 51.4 אלף פרסק הוא כשני שלישים של שנת אור, בנטייה של 43° ממבט ישר, כשקצהּ הצפוני הקרוב ביותר אלינו (Panagia, 2003; Sugerman ואחרים, 2005)."
        ],
        [
          "הטבעות החיצוניות",
          "נמדד. שתי טבעות גדולות יותר, ברדיוס של כ-1.4 וכ-1.6 שנות אור, אחת בכל צד של מישור הכוכב, בנטייה של כ-45° וכ-38° (Sugerman ואחרים, 2005; Tziamtzis ואחרים, 2011). הדרומית אינה אליפסה מדויקת."
        ],
        [
          "כמה רחוק",
          "האיחור בזוהר הטבעת הפנימית לאחר הפיצוץ נותן את גודלה האמיתי; גודלה בשמיים נותן אז את המרחק אל הסופרנובה: 51.4 ± 1.2 אלף פרסק (Panagia, 2003)."
        ],
        [
          "לא מצויר",
          "הגושים הבהירים של הטבעת, השרידים שבתוכה, הערפיליות הגדולות יותר הרחק ממנה, והגדילה האיטית של הטבעת (כ-10 ק״מ/ש׳)."
        ],
        [
          "נקודות וצבעים",
          "להמחשה. כל טבעת מצוירת כאליפסה שטוחה של נקודות; הצבע החם והכחול החיוור רק מבדילים בין הטבעות."
        ],
        [
          "בדיקה",
          "הציור הזה טרם נבדק בידי אסטרונום."
        ]
      ]
    },
    "how": "הבזק הפיצוץ האיר את הטבעות, וזוהרו הגיע אלינו מהצד הרחוק של הטבעת מאוחר יותר מאשר מהצד הקרוב. האיחור הזה נותן את גודלה האמיתי של הטבעת, והגודל שהיא תופסת בשמיים נותן את המרחק. הטבעות החיצוניות ממוקמות לפי הדהודי ההבזק בגז הסמוך (Sugerman ואחרים, 2005)."
  },
  "deepCasA": {
    "card": {
      "casa": "כל נקודה היא מקום שבו נמדד הגז: מהירותו לעברנו או ממנו נותנת את עומקו (דלייני ואחרים, 2010). הצבעים הם מקרא, לא מה שהעין הייתה רואה. מודל: NASA/CXC/MIT/ט. דלייני ואחרים. טרם נבדק בידי אסטרונום."
    },
    "rows": {
      "dso-cassiopeia-a": [
        [
          "ירוק",
          "ברזל, שנראה בקרני רנטגן בטלסקופ צ׳נדרה. מקומות נמדדים."
        ],
        [
          "צהוב",
          "ארגון וסיליקון, שנראו בקרני רנטגן ובאור אינפרא־אדום, עם שני הסילונים והפקעים החיצוניים שנראו באור נראה. מקומות נמדדים."
        ],
        [
          "אדום",
          "סיליקון קר באמצע, שנראה באור אינפרא־אדום בטלסקופ ספיצר: פסולת שגל ההלם הפנימה עוד לא חימם. מקומות נמדדים."
        ],
        [
          "קליפה כחולה",
          "גל ההלם החיצוני, 153 שניות קשת מהמרכז. מדומה: כדור פשוט בגודל הנמדד במקום החוטים האמיתיים, כמו במודל של צ׳נדרה עצמו."
        ],
        [
          "נקודה לבנה",
          "כוכב הנייטרונים שהפיצוץ השאיר. מקומו בשמיים נמדד; עומקו לא."
        ],
        [
          "איך ידוע עומקה",
          "הפסולת עפה ישר מנקודה אחת מאז הפיצוץ, ולכן גז שנע לעברנו נמצא לפני הנקודה הזאת וגז שמתרחק מאחוריה: כל 1 000 ק״מ/שנייה הם 22 שניות קשת של עומק."
        ],
        [
          "היא גדלה",
          "על השעון כל חלק גדל בקצב הנמדד שלו: 0.3 % בשנה לפסולת החופשית, 0.2 % לגז הרנטגן המואט, כ־4 900 ק״מ/שנייה לגל ההלם. לפני 1671 היא לא מצוירת."
        ],
        [
          "בהירות",
          "אינה במודל. כל נקודה בצבע אחד בהירה באותה מידה, וגודלה הוא חדות הנתונים, לא גודל גוש."
        ],
        [
          "מודל תלת־ממדי",
          "NASA/CXC/MIT/ט. דלייני ואחרים, מקובצי מרכז הרנטגן צ׳נדרה. דולל ל־24 219 נקודות."
        ],
        [
          "בדיקה",
          "הציור הזה טרם נבדק בידי אסטרונום."
        ]
      ]
    },
    "how": "כל יסוד כימי זורח בצבעים משלו, וגז שמתקרב או מתרחק מסיט אותם, ולכן טלסקופ שמפצל את האור מוצא באיזו מהירות נע כל כתם של ברזל, סיליקון או ארגון לאורך קו הראייה. מכיוון שהכול יצא מנקודה אחת לפני כ־350 שנה, המהירות הזאת היא גם מרחק לפני הנקודה או מאחוריה: קרני הרנטגן של צ׳נדרה והאור האינפרא־אדום של ספיצר נתנו יחד את המפה התלת־ממדית הראשונה של כוכב שהתפוצץ (דלייני ואחרים, 2010)."
  }
});
// ds2: end
// ds3: begin -- the words of the Vela pulsar wind nebula and the Cat's Eye (copy/en.deepdata.js), machine-drafted
Object.assign(COPY, {
  "deepVela": {
    "card": {
      "vela": "שתי טבעות של אור רנטגן וזוג סילונים, מצוירים לפי הגאומטריה שהותאמה לתמונת צ׳נדרה (נג ורומני, 2004 ו־2008). אורך הסילונים ואיזה קצה של הציר קרוב אלינו הם מודל; הצבע להמחשה. טרם נבדק בידי אסטרונום."
    },
    "rows": {
      "dso-vela-pulsar-wind-nebula": [
        [
          "שתי הטבעות",
          "נמדדו. הותאמו לתמונת הרנטגן של צ׳נדרה: רדיוס כל טבעת 21.25 שניות קשת, ציר הסיבוב נוטה 63.6° מקו הראייה שלנו ובזווית מיקום 130.6° בשמיים, והטבעות מרוחקות 11.61 שניות קשת זו מזו כפי שאנו רואים אותן (נג ורומני, 2004, 2008)."
        ],
        [
          "למה צד אחד בהיר יותר",
          "נמדד. הזרימה לאורך כל טבעת נעה במהירות של 0.44 ממהירות האור, מה שמבהיר את הצד המתקרב אל המצלמה; הדפוס משתנה כשהמבט מסתובב."
        ],
        [
          "הסילונים",
          "מהירותם נמדדה (0.45 ממהירות האור). אורכם ובהירותם הם מודל: הסילון האמיתי מתעקם ומשתנה משנה לשנה."
        ],
        [
          "איזה קצה קרוב",
          "מודל. המאמרים אינם אומרים איזה קצה של הציר מופנה אלינו."
        ],
        [
          "צבע",
          "להמחשה. קרני רנטגן אינן אור שהעין רואה; הן מצוירות בסגול־כחול."
        ],
        [
          "בדיקה",
          "הציור הזה טרם נבדק בידי אסטרונום."
        ]
      ]
    }
  },
  "deepCatsEye": {
    "card": {
      "catseye": "חלקיו, זוויותיו ומהירויותיו מבוססים על מודל תלת־ממדי שפורסם (קלרמונט, שטפן וקונינג, 2022); הגדלים נקראו מתמונת האבל. הצבעים להמחשה. טרם נבדק בידי אסטרונום."
    },
    "rows": {
      "dso-cats-eye-nebula": [
        [
          "חלקיו",
          "נמדדו. קליפה פנימית בצורת ביצה בתוך קליפה חיצונית משתי אונות עגולות, טבעת במותניים, שני גושים על הציר ושני סילונים: מודל שהותאם לתמונת האבל ולחמש מפות של מהירות הגז (קלרמונט ואחרים, 2022)."
        ],
        [
          "שתי הטבעות החלקיות",
          "נמדדו. כל אחת היא בסיס של חרוט ב־38° מהציר, נוטה 17°, פתוח על פני 300° מהסיבוב: עקבות של סילון שהתנדנד ולא השלים מעגל. מיקום כל פער הוא מודל."
        ],
        [
          "מהירויות",
          "נמדדו. הכול נע ישר החוצה: הקליפה החיצונית ב־25 עד 33.5 ק״מ לשנייה, טבעת המותניים ב־24, הגושים ב־44, הסילונים ב־72. גיל המודל 2,136 שנים, במרחק 4,272 שנות אור (גאיה)."
        ],
        [
          "גדלים וציר",
          "נקראו מתמונת האבל בידי Space Radar, בדיוק של כעשירית: המאמר מציג את המודל בתמונות ולא בטבלה."
        ],
        [
          "נטייה",
          "מודל. המאמר אומר רק שהציר נוטה מעט; הוא מצויר ב־80° מקו הראייה שלנו, קצהו הצפוני אלינו."
        ],
        [
          "צבע",
          "להמחשה. צבעי האבל המלאכותיים, שאין למודל. המראה ״נמדד״ מציג אפור."
        ],
        [
          "בדיקה",
          "הציור הזה טרם נבדק בידי אסטרונום."
        ]
      ]
    }
  },
  "deepV838": {
    "card": {
      "v838": "אור התפרצות הכוכב ב-2002, מפוזר על ידי האבק סביבו ומצויר על המשטח שמתארים המאמרים על הדים של אור (Sparks ואחרים, 2008; Bond ואחרים, 2003). האבק ממודל; הצבעים להמחשה. עדיין לא נבדק על ידי אסטרונום."
    },
    "rows": {
      "dso-v838-monocerotis": [
        [
          "ההד",
          "פיזיקה. האבק שמואר עכשיו שוכן על פרבולואיד סביב הכוכב: מרחקו מהכוכב פחות מרחקו אלינו לאורך קו הראייה שווה למהירות האור כפול הזמן מאז שההתפרצות הגיעה אלינו (Sparks ואחרים, 2008). הטבעות נראות כגדלות מהר מהאור כי המשטח הזה נע, לא האבק (Bond ואחרים, 2003)."
        ],
        [
          "הזמן",
          "נמדד. ההתפרצות החלה בתחילת ינואר 2002; סופרים מתאריכה הממוצע, 9 במרץ 2002, ועקומת האור נמשכה מ-36 ימים לפניו עד 61 ימים אחריו (Sparks ואחרים, 2008). על השעון ההד גדל משם; לפני כן אין הד, ואחרי אמצע 2008 הוא נשאר קפוא, כי האבק הממודל נגמר שם."
        ],
        [
          "המרחק",
          "נמדד. 6.1 ± 0.6 קילופארסק, כ-19,900 שנות אור, מטבעת האור המקוטב שההד יוצר (Sparks ואחרים, 2008). הספק העיקרי הוא שיטתי."
        ],
        [
          "האבק",
          "ממודל. המאמרים אומרים שהאבק גושי ואינם נותנים עומק לאף חלק ממנו. הוא מצויר כשבע קונכיות של גושים סביב אמצע ריק ברוחב 0.15 פארסק (נמדד), עד 2 פארסק, האבק הרחוק ביותר שנראה (Bond ואחרים, 2003). איפה טבעת מוארת ובאיזו בהירות הוא ממודל; שטבעת בגודל כזה מוארת בתאריך הזה היא פיזיקה."
        ],
        [
          "צבע ובהירות",
          "להמחשה. האור המוקדם היה כחול יותר מהמאוחר (Sparks ואחרים, 2008); כאן מכחול לאדום, והבהירות היא חלון פשוט."
        ],
        [
          "התמונות של האבל",
          "לא מצורפות: הן אצל ESA/Hubble, heic0304a (NASA, ESA ו-H. E. Bond (STScI), מרץ 2003) ו-heic0503a (NASA, ESA וצוות Hubble Heritage (AURA/STScI), פברואר 2005), CC BY 4.0."
        ],
        [
          "בדיקה",
          "הציור הזה טרם נבדק על ידי אסטרונום."
        ]
      ]
    }
  }
});
// ds3: end
// A constellation seen from the side (ui/figureside.js, copy/en.side.js): begin
COPY.figureSide = {
  "open": "לראות מהצד",
  "openTitle": "לעזוב את השמש ולראות מהצד: {name}",
  "searchRow": "{name}, מהצד",
  "searchSub": "לעזוב את השמש ולראות איך הדמות מתפרקת",
  "title": "{name}, מהצד",
  "loading": "טוענים את מרחקי הכוכבים…",
  "lede": "מהשמש הכוכבים האלה יוצרים דמות. כל אחד מהם במרחק משלו, ולכן מהצד הדמות מתפרקת.",
  "angle": "כמה להסתובב הצידה",
  "where": "{deg}° הצידה, {ly} שנות אור מהשמש",
  "home": "בשמש: הדמות כפי שאנחנו רואים אותה",
  "range": "הכוכבים שלה נמצאים במרחק {near} עד {far} שנות אור.",
  "play": "לעוף החוצה",
  "playTitle": "לעזוב את השמש ולהסתובב אל הצד, בעשרים שניות",
  "pause": "השהיה",
  "jump": "לעבור לצד",
  "back": "חזרה לשמש",
  "another": "דמות אחרת",
  "honest": "נמדד: היכן נמצא כל כוכב, לפי הפרלקסה שלו (היפרכוס וגאיה, קטלוג HYG); הרחוקים ביותר הם הפחות ודאיים. מסורת: הקווים שביניהם.",
  "unplaced": "ל־{n} מהפינות שלה אין כוכב עם מרחק שנמדד: הן מצוירות במרחק האמצעי של הדמות.",
  "close": "סגירת המבט מהצד",
  "unknown": "אין כאן דמות כוכבים בשם הזה.",
  "inTrip": "כדי לראות דמות מהצד, צריך קודם לצאת מהמסע.",
  "failed": "מרחקי הכוכבים לא נטענו. אפשר לנסות שוב בעוד רגע.",
  "names": {
    "bigDipper": "העגלה הגדולה"
  },
  "notes": {
    "bigDipper": "חמישה משבעת הכוכבים שלה אכן נעים יחד, במרחק של כ־80 שנות אור. שני הכוכבים שבקצוות, דובהה ואלקאיד, לא."
  }
};
// A constellation seen from the side: end

// research train (ops): begin -- machine-translated, agent-reviewed 2026-11-24 (not native-reviewed): forge #558, #561, #562, #563.
// The live operations view (copy/en.ops.js), and the two kinds an Earth event card gains (copy/en.facts.js, en.later.js).
COPY.ops = {
  "label": "פעילות בזמן אמת",
  "tabs": {
    "state": "מספרים",
    "reentry": "כמעט התנגשו",
    "dsn": "חלל עמוק",
    "events": "כדור הארץ"
  },
  "titles": {
    "state": "מצב החלל",
    "reentry": "חזרות לאטמוספרה וכמעט־התנגשויות",
    "dsn": "מי מדבר עם מי",
    "events": "אירועים על כדור הארץ"
  },
  "loading": "קוראים את העותק שלנו…",
  "couldNot": "לא הצלחנו לבדוק: העותק שלנו עוד לא כאן.",
  "retry": "לנסות שוב",
  "asOf": "נכון ל־{date}",
  "read": "נקרא {ago}",
  "source": "מקור: {source}",
  "flyTo": "לטוס לשם",
  "openCard": "לפתוח את הכרטיס",
  "entry": {
    "title": "בזמן אמת",
    "state": "מצב החלל",
    "reentry": "חזרות לאטמוספרה וכמעט־התנגשויות",
    "dsn": "רשת החלל העמוק עכשיו",
    "events": "שריפות, סופות, הרי געש, שיטפונות"
  },
  "state": {
    "lead": "מה יש שם למעלה, לפי קטלוגים ציבוריים.",
    "live": "בזמן אמת",
    "frozen": "מוקפא {quarter}",
    "quarter": "רבעון {n} {year}",
    "heroLabel": "שלושת המספרים",
    "labels": {
      "earth_orbit": "עצמים במסלול סביב כדור הארץ",
      "payloads": "לוויינים במסלול סביב כדור הארץ",
      "working_payloads": "לוויינים שעדיין פועלים",
      "rocket_bodies": "שלבי טיל משומשים",
      "debris": "שברי פסולת במעקב",
      "starlink": "לווייני סטארלינק במסלול",
      "owners": "מדינות וגופים שיש להם לוויין",
      "launches_year": "שיגורים למסלול ב־{year}",
      "beyond_earth": "חלליות מעבר למסלול סביב כדור הארץ",
      "beyond_working": "מהן, עדיין פועלות",
      "came_down_30d": "נפלו ב־30 הימים האחרונים",
      "people": "אנשים בתחנות החלל",
      "dsn_now": "חלליות שמדברות עכשיו עם ה־DSN"
    },
    "short": {
      "earth_orbit": "עצמים במסלול סביב כדור הארץ",
      "people": "אנשים בתחנות",
      "launches_year": "שיגורים למסלול ב־{year}"
    },
    "ownersHead": "לוויינים לפי בעלים",
    "ownersOther": "כל השאר",
    "sparkHead": "מאז 2016, נקודה לכל רבעון",
    "sparkPayloads": "לוויינים במסלול",
    "sparkDebris": "פסולת במעקב",
    "sparkLaunches": "שיגורים ברבעון",
    "howLive": "נספר מהקטלוג של CelesTrak שנקרא ב־{date}.",
    "howBack": "נספר לאחור עד {date} מהקטלוג של היום.",
    "peopleSource": "Launch Library 2, The Space Devs",
    "dsnSource": "DSN Now של נאס״א",
    "cite": "לצטט",
    "citeText": "Space Radar, ״מצב החלל״, {quarter}, הוקפא ב־{frozen}, spaceradar.ai/state-of-space/ (נתונים: CelesTrak SATCAT).",
    "copied": "הועתק",
    "pageLink": "הדף, עם כל רבעון",
    "owners": {
      "US": "ארצות הברית",
      "PRC": "סין",
      "CIS": "רוסיה וברית המועצות לשעבר",
      "UK": "הממלכה המאוחדת",
      "JPN": "יפן",
      TBD: "הבעלים עוד לא ידוע",
      "FR": "צרפת",
      "IND": "הודו",
      "IT": "איטליה",
      "GER": "גרמניה",
      "ITSO": "אינטלסאט",
      "ESA": "סוכנות החלל האירופית",
      "CA": "קנדה",
      "SKOR": "דרום קוריאה"
    },
    "note": "שיגור נספר כשהגיע למסלול. פועל פירושו ש־CelesTrak מציינת אותו כפועל."
  },
  "reentry": {
    "recentHead": "נפלו ב־30 הימים האחרונים",
    "recentNone": "שום דבר מהקטלוג לא נפל ב־30 הימים האחרונים.",
    "recentRow": "{kind}, {owner} · נפל ב־{date}",
    "lowestHead": "הנמוכים ביותר עכשיו",
    "lowestLead": "{n} הנמוכים מבין {total} מסלולים שלמים מתחת ל־{km} ק״מ: הבאים בתור לנפול.",
    "lowestRow": "{peri} עד {apo} ק״מ",
    "noPrediction": "אין תאריך: הקטלוג אומר כמה נמוך, לא מתי. חלונות הזמן של Space-Track דורשים חשבון.",
    "closeHead": "ההתקרבויות הקרובות ביותר השבוע",
    "closeLead": "התחזיות של CelesTrak, הסיכוי הגבוה ראשון. אנחנו לא מחשבים אף אחת.",
    "closeRow": "{range} מ׳ זה מזה · {speed} ק״מ/ש׳",
    "closeWhen": "{date} UTC",
    "closeChance": "1 מתוך {n}",
    "closeChanceHigh": "יותר מ־1 מתוך 10",
    "closeNote": "הסיכוי של CelesTrak מניח שאף אחד לא מתמרן. רוב הזוגות הפעילים הם לווייני סטארלינק שיכולים לזוז הצידה.",
    "closePro": "עם Pro תקבלו התראה כשלוויין שאתם עוקבים אחריו צפוי לעבור קרוב לעצם אחר.",
    "closeProLink": "ל-Pro",
    "approachNote": "הגישה הקרובה ביותר ב־{when} UTC: ‏{m} מ׳ זה מזה, לפי התחזית של CelesTrak SOCRATES.",
    "approachNoteNoRange": "הגישה הקרובה ביותר ב־{when} UTC, לפי התחזית של CelesTrak SOCRATES.",
    "approachMissing": "NORAD {n} לא מופיע במפה הזו.",
    "approachNone": "אף אחד משני העצמים לא מופיע במפה הזו.",
    "approachOld": "זה היה לפני כמה ימים; המסלולים השתנו מאז.",
    "approachDrawn": "המפה משרטטת את שניהם לפי מסלולים ציבוריים, שעשויים לסטות בכמה קילומטרים.",
    "approachShadow": "ברגע זה שניהם בצל של כדור הארץ.",
    "approachEpoch": "נתוני המסלול של NORAD {n}: CelesTrak, {when}.",
    "approachOther": "{name} · NORAD {n}",
    "approachRange": "{m} מ׳",
    "approachBad": "המפה הזו לא יכולה לקרוא את קישור הגישה הקרובה.",
    "filters": {
      "all": "הכול",
      "debris": "עם פסולת",
      "rocket": "עם שלב טיל",
      "working": "שניים פעילים"
    },
    "filterLabel": "להציג התקרבויות",
    "closeNone": "אין כאלה ברשימה של CelesTrak.",
    "closeCouldNot": "לא הצלחנו לבדוק: העותק שלנו של הרשימה של CelesTrak עוד לא כאן.",
    "kinds": {
      "payload": "לוויין",
      "rocket_body": "שלב טיל",
      "debris": "פסולת",
      "unknown": "לא ידוע"
    },
    "momentHead": "2009: ההתנגשות הראשונה בין שני לוויינים",
    "moment": "לצפות באירידיום 33 ובקוסמוס 2251",
    "momentHint": "רגע: הפגיעה, ושני העננים לאורך השנים",
    "sources": "הקטלוג: CelesTrak SATCAT, נקרא ב־{date}. התקרבויות: CelesTrak SOCRATES Plus, נקרא ב־{close}."
  },
  "dsn": {
    "lead": "איזו אנטנה מדברת עם איזו חללית, לפי DSN Now של נאס״א.",
    "lines": "קווים על המפה",
    "linesTitle": "למתוח קו מכל אנטנה לחללית שהיא שומעת",
    "linesNote": "קו נמתח רק לחללית שהמפה מציגה; צריך להפעיל גשושיות וטלסקופים.",
    "none": "אף חללית לא בקשר עכשיו.",
    "stale": "הנתונים בני {ago}: ייתכן שהקשרים האלה הסתיימו.",
    "row": "{dishes} · {dir}",
    "both": "בשני הכיוונים",
    "down": "משדרת לכדור הארץ",
    "up": "שומעת את כדור הארץ",
    "light": "{t} לכיוון אחד",
    "lightS": "{n} שנ׳",
    "lightMin": "{m} דק׳ {s} שנ׳",
    "lightH": "{h} שע׳ {m} דק׳",
    "notDrawn": "לא על המפה הזאת",
    "sites": {
      "gdscc": "גולדסטון",
      "mdscc": "מדריד",
      "cdscc": "קנברה"
    },
    "sources": "רשת החלל העמוק של נאס״א, DSN Now, נקרא {ago}. ערוץ לא רשמי, בלי תנאים משלו."
  },
  "events": {
    "lead": "אירועים פתוחים שנאס״א עוקבת אחריהם, עם המקום האחרון שדווח.",
    "filterLabel": "להציג אירועים",
    "kinds": {
      "all": "הכול",
      "wildfire": "שריפות",
      "storm": "סופות",
      "volcano": "הרי געש",
      "flood": "שיטפונות"
    },
    "kindOne": {
      "wildfire": "שריפה",
      "storm": "סופה",
      "volcano": "הר געש",
      "flood": "שיטפון"
    },
    "row": "{kind} · {date}",
    "none": "אין ברשימה של נאס״א אירוע פתוח מהסוג הזה.",
    "map": "עם המפה של {map}",
    "noMap": "אין כאן מפה יומית של זה",
    "mapOff": "להסיר את המפה",
    "disclaimer": "EONET של נאס״א: לצפייה, לא רישום רשמי של מקום או זמן.",
    "sources": "NASA EONET, נקרא {ago}. מפות: NASA GIBS."
  }
};
COPY.earthEvent.kinds.storm = "סופה חזקה";
COPY.earthEvent.kinds.flood = "שיטפון";
COPY.templates.earthevent.lead.storm = "{name} היא סופה חזקה שמרכזה היה כאן בדיווח האחרון, {date}";
COPY.templates.earthevent.lead.flood = "{name} הוא שיטפון שדווח כאן, לאחרונה ב־{date}";
// research train (ops): end
// The platform bridge (copy/en.js favs, copy/en.later.js account): begin -- machine-drafted, agent-read, not native-reviewed
COPY.favs = {"add": "הוספה למועדפים שלכם", "remove": "במועדפים שלכם. לחצו כדי להסיר", "addTrip": "הוספת {name} למועדפים שלכם", "removeTrip": "{name} במועדפים שלכם. לחצו כדי להסיר"};
COPY.account = {"signIn": "התחברות", "open": "החשבון שלכם", "openNamed": "החשבון שלכם, {name}"};
// The platform bridge: end

// research train (live): begin -- machine-translated, agent-reviewed 2026-11-24 (not native-reviewed): forge #544, #546, #547, #548.
// A catalogue's day in Coming up (copy/en.js nextList), and the four sections of copy/en.live.js.
COPY.nextList.dataRelease = "פרסום {name} לציבור ב-{date}: היום שהסוכנות נותנת, בלי שעה";
COPY.nextList.classOf.dataRelease = "היום שהסוכנות נותנת; היא לא מפרסמת שעה";
COPY.nextList.row.dataReleaseTitle = "פרסום {name} לציבור";
COPY.nextList.row.dataRelease = "{date} · היום של הסוכנות";
COPY.releaseDay = {
  "chipDays": "{name} · בעוד {n} ימים",
  "chipTomorrow": "{name} · מחר",
  "chipToday": "{name} · היום",
  "chipOut": "{name} · פורסם",
  "chipLabel": "פרסום {name} לציבור ב-{date}. פותח את הכרטיס של {object}",
  "section": "{name}, {date}",
  "inDays": "הפרסום בעוד {n} ימים, ב-{date}, היום שהסוכנות נותנת. לא פורסמה שעה.",
  "tomorrow": "הפרסום מחר, {date}, היום שהסוכנות נותנת. לא פורסמה שעה.",
  "today": "הפרסום היום, {date}. הסוכנות לא מפרסמת שעה.",
  "out": "זמין מאז {date}.",
  "hintDays": "בעוד {n} ימים",
  "hintTomorrow": "מחר",
  "hintToday": "היום",
  "hintOut": "פורסם",
  "sources": "תאריך ותוכן: {publisher}, נקרא ב-{date}.",
  "sourceLink": "הדף של הסוכנות",
  "journal": "לקריאה על זה ביומן",
  "dates": {
    "gaia-dr4": {
      "what": "Gaia DR4 הוא הקטלוג הרביעי של Gaia מבית ESA: 66 חודשים של מדידות, מיולי 2014 עד ינואר 2020, של כ-2.8 מיליארד כוכבים ומקורות אחרים. רוב 400 הטרה-בייט שלו הם המדידות הבודדות שמאחורי הממוצעים.",
      "stars": "ביום הזה שום דבר לא משתנה במפה. 2.5 מיליון הכוכבים שלה בתלת-ממד באים מהקטלוגים HYG ו-AT-HYG, שהמרחקים בהם הם ברובם מ-Gaia DR3, הפרסום שלפני זה.",
      "after": "אחרי היום הזה נקרא את הנתונים החדשים ואת התנאים שלהם, ואז נחליט מה לרענן, קודם את מרחקי הכוכבים ואת התנועות שלהם. עד שזה ייעשה ויימסר כאן, הכוכבים נשארים כמו שהם.",
      "where": "החללית Gaia עצמה כובתה במרץ 2025 והורחקה מ-L2 אל מסלול משלה סביב השמש. הכרטיס הזה מראה איפה היא עכשיו.",
      "publisher": "ESA"
    }
  }
};
COPY.spacePanel = {
  "section": "מזג אוויר בחלל",
  "hintKp": "Kp {kp}",
  "hintNone": "מדד Kp של NOAA",
  "measuredHead": "נמדד",
  "forecastHead": "תחזית, שלושת הימים הבאים",
  "day": "{day}",
  "dayValue": "עד Kp {kp}",
  "dayWords": "{word}",
  "noForecast": "בקובץ של NOAA אין תחזית לימים הבאים.",
  "kindNote": "״נמדד״ הוא הקריאה של NOAA לפרקי שלוש השעות האחרונים; הימים הבאים הם תחזית של NOAA, שנעשית שלוש שעות בכל פעם, והיא יכולה להשתנות.",
  "stormHead": "מה סערה עושה",
  "storm": {
    "satellites": "לוויינים: מ-G2 הגרר במסלולים נמוכים משתנה, והמסלולים החזויים שלהם נסחפים; מ-G3 לוויינים נמוכים שוקעים מהר יותר.",
    "navigation": "ניווט: מ-G3 ניווט לוויני יכול להיכשל מדי פעם; ב-G4 וב-G5 הוא פגוע במשך שעות, ואפילו ימים.",
    "radio": "רדיו: מ-G2 הגלים הקצרים נחלשים ליד הקטבים, וב-G5 הם עלולים להיעלם ליום או יומיים.",
    "aurora": "זוהר קוטבי: בסערת G1 הוא נראה בצפון הרחוק ובדרום הרחוק; כל דרגה מקרבת אותו לקו המשווה בכ-5 מעלות של רוחב מגנטי, עד כ-40 ב-G5."
  },
  "aurora": "הצגת הזוהר הקוטבי על הגלובוס",
  "auroraTitle": "שכבת הזוהר הקוטבי: התחזית של NOAA ל-30 עד 90 הדקות הבאות",
  "sources": "Kp: NOAA SWPC, נחלת הכלל. מה סערה עושה: סולמות מזג האוויר בחלל של NOAA, נקראו ב-{date}.",
  "scalesLink": "הסולמות של NOAA",
  "none": "לא הצלחנו לקרוא כרגע את מזג האוויר בחלל של NOAA."
};
COPY.issCam = {
  "section": "מצלמה בשידור חי",
  "hint": "השידור של NASA",
  "lead": "NASA משדרת את התמונה ממצלמות על התחנה. השידור נטען מ-YouTube רק כשמבקשים אותו.",
  "watch": "צפייה בשידור חי מהתחנה",
  "watchTitle": "פותח את הווידאו החי של NASA לצד המפה; הוא מתחבר ל-YouTube",
  "privacy": "לחיצה עליו מתחברת ל-YouTube במצב פרטיות משופרת; מאותו רגע חלים התנאים ומדיניות הפרטיות של YouTube עצמו.",
  "dark": "התמונה לעיתים קרובות שחורה, כחולה או תמונת בדיקה: התחנה נמצאת יותר משליש מרוב ההקפות בצל של כדור הארץ, והשידור נקטע כשהקשר עם הקרקע אובד.",
  "sunlit": "כרגע התחנה באור השמש: אם השידור פועל, הוא עשוי להראות את צד היום.",
  "shadow": "כרגע התחנה בצל של כדור הארץ: צפו לתמונה חשוכה, במקרה הטוב אורות של ערים.",
  "title": "שידור חי מהתחנה",
  "close": "סגירת המצלמה החיה",
  "frameTitle": "וידאו חי של NASA מתחנת החלל הבינלאומית, ב-YouTube",
  "loading": "מבקשים מ-YouTube את השידור של NASA…",
  "credit": "וידאו: NASA, ב-YouTube. הגלובוס שלידו הוא המפה שלנו, לא המצלמה.",
  "onYoutube": "פתיחה ב-YouTube",
  "nasaLive": "NASA Live",
  "checked": "קישור השידור נבדק ב-{date}."
};
COPY.dayCard = {
  "thisDayKicker": "ביום הזה · {year}",
  "nearKicker": "{date} {year}",
  "thisDayTitle": "{mission}: {event}",
  "earthKicker": "כדור הארץ היום",
  "earthTitleNorth": "השמש בזנית מעל {deg}° צפון",
  "earthTitleSouth": "השמש בזנית מעל {deg}° דרום",
  "earthLine": "עוד {n} ימים עד {season}.",
  "earthLineOne": "{season} מחר.",
  "earthLineToday": "{season} היום.",
  "skyKicker": "השמיים היום",
  "skyTitle": "הירח {phase}, מואר ב-{pct}%",
  "skyMorning": "לפני השחר: {list}.",
  "skyEvening": "אחרי רדת החשכה: {list}.",
  "skyNoPlanets": "אף כוכב לכת בהיר לא רחוק מספיק מהבוהק של השמש.",
  "share": "שיתוף הכרטיס של היום",
  "shareTitle": "שיתוף הכרטיס של היום: הקישור, המילים ותמונה",
  "shareName": "היום בחלל, {date}",
  "sources": "מקורות: {list}.",
  "sourceMission": "{name}",
  "sourceSky": "השמש, הירח וכוכבי הלכת, מחושבים כאן (Astronomy Engine)"
};
// research train (live): end
// A card's Pictures and news (ui/cardmedia.js, copy/en.media.js; forge internal #556), machine-drafted: begin
COPY.media = {
  "pictures": "צילומים",
  "journal": "מתוך היומן",
  "reads": "כתבות ארוכות",
  "pages": "דפים רשמיים",
  "archives": "חיפוש בארכיונים",
  "credit": "{credit}, {licence}",
  "photoAlt": "{name}, צילום: {by}",
  "photoAltPlain": "צילום של {name}",
  "photoOpen": "התמונה באתר {site}",
  "own": "תמונה שלנו",
  "posted": "פורסם ב־{date}",
  "readOnTitle": "הכתבה הארוכה, עם התמונות שלה, באתר הזה",
  "onJournal": "ביומן",
  "pageTitle": "{name}: הדף של סוכנות החלל עצמה, בכרטיסייה חדשה",
  "nasa": "ספריית התמונות והסרטונים של NASA",
  "nasaTitle": "תמונות, סרטים וצלילים של NASA על {name}, בכרטיסייה חדשה",
  "esahubble": "תמונות ESA/Hubble",
  "esahubbleTitle": "התמונות של ESA/Hubble של {name}, בכרטיסייה חדשה",
  "esawebb": "תמונות ESA/Webb",
  "esawebbTitle": "התמונות של ESA/Webb של {name}, בכרטיסייה חדשה",
  "archivesNote": "הקישורים האלה פותחים את החיפוש של כל ארכיון לפי השם; התנאים שלהם מופיעים בדפים שלהם, ואנחנו לא מציגים כאן שום דבר שלהם.",
  "empty": "עדיין אין לנו צילום, פוסט או כתבה ארוכה על {name}. אולי יש משהו בארכיונים שלמטה."
};
COPY.mediaRow = {
  "row": "תמונות וחדשות",
  "loading": "אוספים את מה שיש לנו…",
  "failed": "הרשימה לא נטענה. סגרו את השורה הזאת ופתחו אותה שוב."
};
// A card's Pictures and news: end

// The train of 2026-11-24 (forge internal #545, #554, #555): begin -- the Embed tab of the share sheet (copy/en.embedtab.js), the star of your year (copy/en.yourstar.js), the network chips (copy/en.networks.js) and the search's new rows (copy/en.later.js searchRows), machine-drafted
COPY.embedTab = {
  "tabsLabel": "שיתוף או הטמעה",
  "share": "שיתוף",
  "embed": "הטמעה",
  "lede": "שימו את התצוגה החיה הזאת בדף משלכם: אתר של כיתה, בלוג או שקופית.",
  "size": "גודל",
  "sizes": {
    "small": "קטן",
    "medium": "בינוני",
    "large": "גדול"
  },
  "sizeTitle": "{w} על {h} פיקסלים; בטלפון היא נעשית צרה יותר",
  "credit": "להוסיף שורת קרדיט מתחת",
  "creditLine": "תצוגה חיה מאת {link}",
  "code": "קוד להדבקה",
  "copy": "העתקת קוד ההטמעה",
  "copyTitle": "מעתיק את הקוד ששם את התצוגה החיה הזאת בדף אינטרנט",
  "preview": "תצוגה מקדימה",
  "previewTitle": "פותח את ההטמעה לבדה בכרטיסייה חדשה",
  "note": "הקוראים מקבלים את התצוגה החיה וקישור „לפתוח ב-Space Radar”. שום דבר לא נשמר במכשיר שלהם: בלי עוגיות, בלי מעקב.",
  "docs": "עוד גדלים, מסעות והמפה כולה: דף ההטמעה"
};
COPY.yourStar = {
  "title": "הכוכב של השנה שלך",
  "close": "סגירת הכוכב של השנה שלך",
  "lede": "לאור לוקח שנה לעבור שנת אור. לכן הכוכב שרחוק מאיתנו כמספר השנים שלך בשנות אור נראה הלילה באור שיצא ממנו כשנולדת.",
  "dateLabel": "יום הולדת",
  "placeLabel": "עיר, בשביל השמיים של אותו לילה (לא חובה)",
  "placeHint": "תל אביב, ירושלים, חיפה…",
  "placeUnknown": "העיר הזאת לא ברשימה, לכן השמיים מחושבים לשעה 21:00 לפי השעון שלך.",
  "go": "למצוא את הכוכב שלי",
  "finding": "מחפשים בין הכוכבים שיש להם שם…",
  "needDate": "קודם כתבו יום הולדת.",
  "badDate": "אי אפשר לקרוא את היום הזה. בחרו יום בין 1900 להיום.",
  "future": "היום הזה עוד לא הגיע. בחרו יום בעבר.",
  "noStars": "הכוכבים לא נטענו. נסו שוב בעוד רגע.",
  "eyebrow": "הכוכב של השנה שלך",
  "eyebrowOnWay": "האור של הכוכב שלך בדרך",
  "where": "בקבוצת {constellation}, במרחק {ly} שנות אור",
  "distance": "במרחק {ly} שנות אור",
  "left": "האור שרואים ממנו הלילה יצא ממנו ב{when}, כשנולדת.",
  "leftYear": "האור שרואים ממנו הלילה יצא ממנו ב{when}, בערך כשנולדת ב-{year}.",
  "band": "המרחק אליו ידוע בדיוק של בערך {err} שנות אור לכל כיוון, ולכן האור הזה יצא לדרך בין {from} ל-{to}.",
  "monthsIn": "",
  "monthsFrom": "",
  "monthYear": "{month} {year}",
  "onItsWay": "עוד אין כוכב קרוב כל כך. האור שיצא מ{name} ביום הולדתך עדיין חוצה את {ly} שנות האור: הוא יגיע ב{when}.",
  "errFrom": {
    "gaia": "השגיאה היא של Gaia: ההיסט (פרלקסה) של הכוכב ואי־הוודאות שלו.",
    "range": "השגיאה היא הטווח שהקטלוג נותן לכוכב הזה.",
    "modelled": "השגיאה ממודלת לפי הדיוק של Hipparcos (חצי מילי־שניית קשת); הקטלוג לא נותן שגיאה לכוכב הזה."
  },
  "moon": "הירח: {phase}, מואר ב-{pct} %",
  "planetsPlace": "נראים אחרי הדמדומים מ{place}: {list}",
  "planetsClock": "בשמי הערב: {list}",
  "planetsNone": "לא היה כוכב לכת בהיר בשמי הערב.",
  "formatLabel": "צורת הכרטיס",
  "formats": {
    "landscape": "רחב",
    "square": "ריבוע",
    "story": "סטורי"
  },
  "share": "שיתוף",
  "shareTitle": "שיתוף הכרטיס והקישור אליו",
  "download": "הורדה",
  "downloadTitle": "שמירת הכרטיס כתמונת PNG",
  "copyLink": "העתקת קישור",
  "copyLinkTitle": "קישור שפותח שוב את הכרטיס הזה",
  "fly": "לטוס אל הכוכב",
  "flyTitle": "לסגור את זה ולטוס אל הכוכב במפה התלת־ממדית",
  "sky": "לראות את אותו לילה",
  "skyTitle": "לעמוד על הקרקע ולהסתכל על השמיים של אותו ערב",
  "copied": "הקישור הועתק",
  "copyRefused": "ההעתקה נדחתה כרגע",
  "shareFailed": "השיתוף לא עבד כאן. אפשר להוריד את הכרטיס.",
  "cardAlt": "כרטיס: {name}, הכוכב שהאור שלו יצא בשנה שבה נולדת, עם הכוכבים שסביבו.",
  "privacy": "שום דבר לא נשמר ולא נשלח. התאריך נשאר בדף הזה, ובקישור רק אם משתפים אותו; העיר אף פעם לא.",
  "footer": "SPACERADAR.AI · מפה חיה של החלל"
};
COPY.networks = {
  "title": "רשתות לוויינים",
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
    "stations": "תחנות",
    "debris": "פסולת",
    "geo": "גאוסטציונריים"
  },
  "chipCount": "{name}: {n} על המפה עכשיו. להאיר אותם",
  "chipNoCount": "{name}: להאיר אותם על המפה",
  "clear": "ניקוי",
  "clearTitle": "להחזיר את כל הנקודות",
  "noteLoad": "המספרים מופיעים אחרי שהלוויינים נטענים: הקישו על רשת (7 MB).",
  "noteCounted": "נספרו בקטלוג שנטען עכשיו (CelesTrak), לפי השמות שהמפעילים נותנים להם."
};
Object.assign(COPY.searchRows, {
  "yourStar": "הכוכב של השנה שלך",
  "yourStarSub": "האור שלו יצא כשנולדת",
  "yourStarWords": "יום הולדת נולדתי לידה שנה הכוכב שלי כוכב השנה שלי הכוכב של השנה שלך גיל שנות אור",
  "ask": "הובן: {what}",
  "askSub": "הקישו כדי להאיר את זה על המפה",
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
    "stations": "תחנות מאוישות",
    "debris": "פסולת חלל",
    "geo": "הטבעת הגאוסטציונרית",
    "sats": "לוויינים"
  },
  "askPlace": "מעל {place}",
  "askOwner": "מ{owner}",
  "askToday": "שוגרו היום",
  "askDays": "שוגרו ב-{n} הימים האחרונים",
  "askYear": "שוגרו ב-{year}",
  "askWords": {
    "over": "מעל|ב",
    "from": "מ|של",
    "launched": "שוגרו|שיגור|ששוגרו|חדשים",
    "today": "היום",
    "week": "השבוע|שבוע",
    "month": "החודש|חודש",
    "year": "השנה",
    "groups": {
      "stations": "תחנות|תחנות חלל|תחנת חלל",
      "debris": "פסולת|פסולת חלל|שברים",
      "geo": "גאוסטציונרי|גאוסטציונריים",
      "sats": "לוויינים|לוויין"
    }
  }
});
COPY.yourStar.skyOn = "השמיים ב-{date}";
COPY.yourStar.leftNear = "האור שאתה רואה ממנו הלילה יצא ממנו ב{when}: אין כוכב עם שם שנמצא בדיוק במרחק שנות אור כגילך, וזה הקרוב ביותר.";
// The train of 2026-11-24: end
// research train (catalogues): begin -- machine-translated, agent-reviewed 2026-11-24 (not native-reviewed): forge #551, #553, #560, #564.
// The catalogues' shared words (copy/en.catalogues.js); each catalogue's own words sit between its markers below.
COPY.catalogueEntry = {
  "title": "קטלוגים",
  "launches": "כל שיגור למסלול ולחלל העמוק מאז 1957",
  "calendar": "לוח השמיים",
  "eclipse": "הליקוי של 2 באוגוסט 2027: האם אראה אותו?",
  "asteroids": "אסטרואידים קרובי ארץ",
  "exoplanets": "סייר כוכבי לכת חוץ־שמשיים"
};
COPY.catalogue = {
  "label": "קטלוגים",
  "titles": {
    "launches": "כל שיגור למסלול ולחלל העמוק מאז 1957",
    "calendar": "לוח השמיים",
    "eclipse": "הליקוי של 2 באוגוסט 2027",
    "asteroids": "אסטרואידים קרובי ארץ",
    "exoplanets": "סייר כוכבי לכת חוץ־שמשיים"
  },
  "loading": "קוראים את הקטלוג…",
  "failed": "לא הצלחנו לטעון את הקטלוג הזה. נסו שוב מאוחר יותר.",
  "retry": "לנסות שוב",
  "sortTitle": "מיון לפי {col}",
  "rowTitle": "מעבר אל {name}",
  "showing": "מוצגות {shown} מתוך {n}",
  "showingAll": "{n} שורות",
  "none": "שום דבר לא מתאים למסננים האלה.",
  "more": "להציג עוד {n}",
  "all": "הכול",
  "search": "סינון לפי שם",
  "clear": "ניקוי המסננים",
  "sourceLabel": "מקור",
  "licenceLabel": "רישיון",
  "sourceTail": ". {text}",
  "asOf": "נכון ל־{date}",
  "savedCopy": "העותק השמור שלנו, נקרא ב־{date}",
  "bundledCopy": "העותק שמגיע עם המפה, נקרא ב־{date}",
  "unknown": "—"
};
// research train (catalogues): launch archive: begin
COPY.launchArchive = {
  "lead": "{n} ניסיונות שיגור מאז ספוטניק 1, למסלול סביב כדור הארץ ומעבר לו. בחרו אחד כדי לטוס לאתר השיגור שלו.",
  "tableLabel": "ניסיונות שיגור",
  "columns": {
    "date": "תאריך (UTC)",
    "vehicle": "טיל",
    "site": "אתר",
    "payload": "מטען",
    "outcome": "תוצאה"
  },
  "outcome": {
    "S": "הצלחה",
    "F": "כישלון",
    "P": "חלקי",
    "E": "פיצוץ על כן השיגור",
    "A": "ביטול על כן השיגור",
    "U": "לא ידוע"
  },
  "partial": "חלקי, {pct}%",
  "outcomeTitle": "GCAT זוקף לו {pct}% בספירת האמינות שלו",
  "filters": {
    "outcome": "תוצאה",
    "when": "מתי",
    "country": "אתר השיגור ב",
    "text": "טיל, מטען או אתר"
  },
  "outcomeChips": {
    "all": "הכול",
    "S": "הצלחה",
    "F": "כישלון",
    "P": "חלקי",
    "other": "אחר"
  },
  "whenAny": "כל שנה",
  "decades": "עשורים",
  "years": "שנים",
  "decade": "שנות ה־{d}",
  "countryAll": "בכל מקום",
  "elsewhere": "במקום אחר",
  "soviet": "ברית המועצות",
  "noPlace": "GCAT עוד לא נותן מיקום לאתר הזה, ולכן הגלובוס לא יכול להגיע אליו.",
  "flewTo": "על הגלובוס: {site}, כן {pad}",
  "flewToNoPad": "על הגלובוס: {site}",
  "replay": {
    "title": "הפעלה חוזרת על הגלובוס",
    "play": "הפעלה",
    "pause": "השהיה",
    "playTitle": "מציג כל שיגור מ־{year} והלאה, שנתיים בשנייה",
    "year": "שנה",
    "yearValue": "{year}: {n} ניסיונות שיגור",
    "reduced": "התנועה מופחתת: הזיזו את המחוון כדי לעבור בין השנים.",
    "note": "קשתות להמחשה: כל אחת יוצאת מאתר השיגור האמיתי ופונה ככל שהמסלול המתוכנן מאפשר, לכיוון קו המשווה; מזרחה בדיוק כש־GCAT לא נותן מסלול. כישלון נעצר באמצע."
  },
  "sourceName": "GCAT, ג׳ונתן מקדואל",
  "licence": "CC BY 4.0"
};
// research train (catalogues): launch archive: end

// research train (catalogues): sky calendar: begin
COPY.skyCalendar = {
  "lead": "אירועי השמיים עם תאריך, מחושבים באסטרונומיה של המפה עצמה. השעות ב־UTC.",
  "prev": "החודש הקודם",
  "next": "החודש הבא",
  "filterLabel": "להציג",
  "cats": {
    "all": "הכול",
    "eclipses": "ליקויים",
    "showers": "מטרי מטאורים",
    "moons": "ירחים מלאים",
    "planets": "כוכבי לכת",
    "seasons": "היפוכים",
    "missions": "משימות",
    "launches": "שיגורים"
  },
  "titles": {
    "shower": "{shower}: שיא",
    "solarTotal": "ליקוי חמה מלא",
    "solarAnnular": "ליקוי חמה טבעתי",
    "solarPartial": "ליקוי חמה חלקי",
    "lunarTotal": "ליקוי לבנה מלא",
    "lunarPartial": "ליקוי לבנה חלקי",
    "fullMoon": "ירח מלא",
    "conjunction": "{a} ו{b} קרובים זה לזה",
    "juneSolstice": "היפוך יוני",
    "decemberSolstice": "היפוך דצמבר",
    "missionOrbit": "{mission} נכנסת למסלול סביב {world}"
  },
  "details": {
    "shower": "עד כ־{zhr} בשעה בשמיים חשוכים לגמרי",
    "conjunction": "{deg}° זה מזה בנקודה הקרובה ביותר",
    "fullMoon": "{km} ק״מ מכדור הארץ",
    "eclipse": "שיא הליקוי בשעה הזאת",
    "mission": "התאריך של הסוכנות, כל היום",
    "launch": "כפי ש־Launch Library 2 מציגה אותו עכשיו",
    "launchRough": "עדיין לא הוכרזה שעה מדויקת"
  },
  "when": "{date}, {time} UTC",
  "allDay": "{date}, כל היום",
  "open": "פתיחת המפה ברגע הזה: {name}",
  "add": "הוספה ללוח השנה",
  "addTitle": "הוספת {name} ללוח השנה שלך (קובץ ‎.ics)",
  "more": "עוד",
  "moreTitle": "העמוד על {name}",
  "empty": "אין כלום בלוח שלנו החודש.",
  "count": "{n} החודש",
  "subscribe": "הרשמה",
  "subscribeLead": "אפליקציית לוח שנה שנרשמה בודקת שוב פעם ביום.",
  "subscribeAll": "הרשמה לכל אירועי השמיים",
  "subscribeTitle": "הרשמה ל{name} באפליקציית לוח השנה",
  "sourceName": "הרישום של עמודי ‎/events/‎, מחושב עם Astronomy Engine",
  "checked": "נבדק בידי אדם ב־{date}",
  "launchesSource": "שיגורים: Launch Library 2 ‏(The Space Devs), כפי שהם במפה",
  "showers": {
    "quadrantids": "הקוודרנטידים",
    "lyrids": "הלירידים",
    "eta-aquariids": "אטא אקוורידים",
    "alpha-capricornids": "אלפא קפריקורנידים",
    "southern-delta-aquariids": "דלתא אקוורידים הדרומיים",
    "perseids": "הפרסאידים",
    "draconids": "הדרקונידים",
    "orionids": "האוריונידים",
    "southern-taurids": "הטאורידים הדרומיים",
    "northern-taurids": "הטאורידים הצפוניים",
    "leonids": "הלאונידים",
    "geminids": "הג׳מינידים",
    "ursids": "האורסידים"
  },
  "feeds": {
    "sky-events.ics": "כל אירועי השמיים",
    "eclipses.ics": "ליקויי חמה ולבנה",
    "showers.ics": "מטרי מטאורים",
    "moons.ics": "ירחים מלאים",
    "planets.ics": "כוכבי לכת קרובים זה לזה",
    "seasons.ics": "היפוכים",
    "missions.ics": "אירועי משימות",
    "sky.ics": "היפוכים, מפגשי כוכבי לכת ומשימות"
  }
};
// research train (catalogues): sky calendar: end

// research train (catalogues): eclipse checker: begin
COPY.eclipseCheck = {
  "lead": "ב־2 באוגוסט 2027 צל הירח חוצה את דרום ספרד, צפון אפריקה וחצי האי ערב. בחרו מקום כדי לראות מה רואים ממנו.",
  "placeLabel": "מקום",
  "placeholder": "עיירה או עיר",
  "check": "בדיקה",
  "useMine": "שימוש במיקום שלי",
  "locating": "שואלים את הדפדפן…",
  "denied": "הדפדפן לא שיתף מקום.",
  "noMatch": "אין מקום בשם הזה ברשימה שלנו. נסו עיר גדולה יותר בסביבה.",
  "suggestions": "מקומות",
  "placeRow": "{name}, {country}",
  "yours": "המקום שלך",
  "at": "ב{place}",
  "total": "מלא: {dur} של חושך",
  "annular": "טבעתי: טבעת של שמש במשך {dur}",
  "partial": "חלקי: {pct} מהשמש מכוסה",
  "none": "לא נראה מכאן: צל הירח לא עובר במקום הזה.",
  "below": "לא נראה מכאן: השמש מתחת לאופק.",
  "rises": "השמש זורחת כשהליקוי כבר התחיל.",
  "sets": "השמש שוקעת לפני שהליקוי נגמר.",
  "low": "השמש נמוכה: צריך מבט פתוח עד האופק.",
  "rows": {
    "obscuration": "השמש מכוסה",
    "magnitude": "גודל",
    "c1": "התחלה",
    "c2": "תחילת המלאות",
    "max": "שיא",
    "c3": "סוף המלאות",
    "c4": "סוף",
    "duration": "המלאות נמשכת",
    "sunAlt": "גובה השמש בשיא"
  },
  "rowsAnnular": {
    "c2": "תחילת הטבעת",
    "c3": "סוף הטבעת",
    "duration": "הטבעת נמשכת"
  },
  "time": "{utc} UTC · {local} לפי השעה שלך",
  "dur": "{m} דק׳ {s} שנ׳",
  "pct": "{n}%",
  "deg": "{n}°",
  "openMap": "לראות על הגלובוס",
  "openTitle": "פתיחת המפה ברגע השיא, מעל כדור הארץ",
  "safety": "הביטו רק דרך משקפי ליקוי לפי תקן ISO 12312-2. הסירו אותם רק כשהשמש מכוסה לגמרי.",
  "method": "חושב כאן מהיסודות הבסליים של נאס״א (ΔT 71.7 שנ׳), בדיוק של כשנייה.",
  "sourceName": "תחזיות הליקויים של GSFC בנאס״א, מאת Fred Espenak",
  "licence": "תוכן של נאס״א, ללא זכויות יוצרים בארצות הברית",
  "placesNote": "מקומות מ־Natural Earth (נחלת הכלל) והערים של המפה עצמה. מה שאתם מקלידים נשאר בעמוד הזה."
};
// research train (catalogues): eclipse checker: end

// research train (catalogues): asteroids: begin
COPY.neo = {
  "lead": "{rows} מתוך {neo} האסטרואידים קרובי הארץ הידועים: כל המסוכנים, כל אלה שגודלם כקילומטר ומעלה, וכל אלה שיחלפו בטווח 0.05 י״א בעשר השנים הבאות.",
  "tableLabel": "אסטרואידים קרובי ארץ",
  "whichLabel": "אילו",
  "which": {
    "all": "הכול",
    "pha": "מסוכנים",
    "km": "קילומטר ומעלה",
    "close": "חולפים קרוב"
  },
  "classLabel": "מסלול",
  "classes": {
    "APO": "אפולו",
    "ATE": "אטן",
    "AMO": "אמור",
    "IEO": "אטירה"
  },
  "classTitles": {
    "APO": "חוצה את מסלול כדור הארץ מבחוץ",
    "ATE": "חוצה את מסלול כדור הארץ מבפנים",
    "AMO": "מתקרב למסלול כדור הארץ מבחוץ ולא חוצה אותו",
    "IEO": "כל מסלולו נמצא בתוך מסלול כדור הארץ"
  },
  "searchPlaceholder": "Apophis, 2024 YR4, 433",
  "columns": {
    "name": "שם",
    "size": "גודל",
    "next": "החלפה הבאה",
    "dist": "מרחק",
    "cls": "מסלול",
    "dv": "Delta-v",
    "moid": "MOID"
  },
  "km": "{n} ק״מ",
  "m": "{n} מ׳",
  "range": "{min} עד {max}",
  "estimated": "{range} (הערכה)",
  "sizeMeasured": "נמדד ב־JPL",
  "sizeEstimated": "הערכה לפי הבהירות (H {h}): סלע בהיר הוא הגודל הקטן, סלע כהה הגדול",
  "ld": "{n} LD",
  "ldTitle": "פי {n} ממרחק הירח, {au} י״א, במהירות {kms} ק״מ/ש",
  "kms": "{n} ק״מ/ש",
  "au": "{n} י״א",
  "moidTitle": "המרחק הקטן ביותר בין שני המסלולים, לא חלפה",
  "passes": "{n} חלפות בעשר השנים הבאות",
  "notes": {
    "size": "הגדלים הם מדידות של JPL כשיש כאלה, ואחרת טווח שחושב מהבהירות: לסלע בהיר כמו אסטרואיד סלעי או כהה כמו אסטרואיד עשיר בפחמן.",
    "dv": "Delta-v היא הערכה של כמה קשה להגיע לסלע: שינוי המהירות ממסלול נמוך סביב כדור הארץ עד המפגש איתו (שומייקר והלין, 1978, כפי שהטבלה של לאנס בנר מחשבת). משימה אמיתית מחכה לחלון שיגור.",
    "place": "בחירת שורה טסה אל הסלע ומשרטטת את מסלולו. מקומו מחושב ממסלול JPL בתנועת שני גופים, ולכן הוא מוסק, והוא מתרחק מזה של JPL ככל שעוברים חודשים מתאריך המסלול.",
    "hazard": "״מסוכן״ מציין מסלול שמתקרב למסלול כדור הארץ פחות מ־0.05 י״א וסלע גדול מכ־140 מטרים. זו לא תחזית."
  },
  "recordWhy": "נמצא בקטלוג האסטרואידים קרובי הארץ כי {reasons}. המסלול הוא ההתאמה של JPL לתצפיות אמיתיות; מקומו לאורך המסלול מחושב כאן בתנועת שני גופים, ולכן הוא מוסק.",
  "reasonJoin": ", וגם ",
  "reasons": {
    "pha": "JPL מגדירה אותו כמסוכן בפוטנציה",
    "km": "גודלו כקילומטר ומעלה",
    "close": "הוא חולף בטווח 0.05 י״א מכדור הארץ בעשר השנים הבאות"
  },
  "recordSource": "מאגר הגופים הקטנים של NASA/JPL וההתקרבויות של CNEOS, נקראו ב־{date}",
  "cloud": {
    "title": "כל האסטרואידים הממוספרים",
    "toggle": "להציג את האסטרואידים הממוספרים הבהירים ביותר כנקודות",
    "shown": "{shown} מתוך {numbered} אסטרואידים ממוספרים, הבהירים קודם (H {h} או בהיר יותר)",
    "loading": "קוראים את הנקודות…",
    "failed": "לא הצלחנו לטעון את הנקודות.",
    "more": "להוסיף עוד {n}",
    "all": "כל הרמות שאנחנו שומרים מוצגות",
    "legend": {
      "neo": "קרובי ארץ",
      "belt": "החגורה הראשית",
      "trojan": "הטרויאנים של צדק",
      "far": "מעבר לצדק"
    },
    "note": "נקודות בלבד, מחושבות ממסלולי JPL בתנועת שני גופים ומעוגלות לעשירית האלפית של מרחקן מהשמש. לא כל האסטרואידים: החלשים הושמטו."
  },
  "sourceSbdb": "מאגר הגופים הקטנים של NASA/JPL (המסלולים)",
  "sourceCad": "ההתקרבויות של NASA/JPL CNEOS (החלפות)",
  "licence": "נחלת הכלל (NASA/JPL)"
};
// research train (catalogues): asteroids: end

// research train (catalogues): exoplanets: begin
COPY.exoExplorer = {
  "lead": "כל כוכב לכת מאושר סביב כוכב אחר, כל שני מספרים זה מול זה. גע בנקודה כדי לטוס אליה.",
  "views": "תצוגות",
  "presets": {
    "periodRadius": "אורך השנה וגודל",
    "zone": "אור הכוכב והכוכב (אזור החיים)",
    "massRadius": "מסה וגודל",
    "years": "תגליות בכל שנה"
  },
  "xLabel": "לרוחב",
  "yLabel": "לגובה",
  "scaleLabel": "סולם של {axis}",
  "linear": "ליניארי",
  "log": "לוג",
  "axes": {
    "period": "אורך השנה",
    "radius": "גודל",
    "mass": "מסה",
    "distance": "מרחק",
    "year": "שנת הגילוי",
    "starTeff": "טמפרטורת הכוכב",
    "starRadius": "גודל הכוכב",
    "aAu": "גודל המסלול",
    "insol": "אור שמתקבל",
    "teq": "טמפרטורת כוכב הלכת",
    "starMass": "מסת הכוכב"
  },
  "units": {
    "period": "ימים",
    "radius": "כדורי ארץ",
    "mass": "כדורי ארץ",
    "distance": "ש״א",
    "year": "",
    "starTeff": "K",
    "starRadius": "שמשות",
    "aAu": "י״א",
    "insol": "כדור הארץ = 1",
    "teq": "K",
    "starMass": "שמשות"
  },
  "axisTitle": "{name} ({unit})",
  "methods": "התגלה בשיטת",
  "method": {
    "transit": "מעבר",
    "rv": "נדנוד",
    "microlensing": "מיקרו־עדשה",
    "imaging": "צילום",
    "other": "דרכים אחרות"
  },
  "methodTitle": "להציג או להסתיר את כוכבי הלכת שהתגלו בשיטת {method}",
  "drawn": "צוירו {n} כוכבי לכת.",
  "missing": "ל־{n} אין ערך באחד משני הצירים.",
  "nonPositive": "ל־{n} יש ערך של אפס או פחות, שסולם לוגריתמי לא יכול למקם.",
  "hidden": "{n} מוסתרים בכפתורי „התגלה בשיטת”.",
  "canvasLabel": "{y} מול {x}: {n} כוכבי לכת. החצים עוברים ביניהם, Enter פותח.",
  "readout": "{name}: {x}, {y}. {method}",
  "readoutHint": "הצביעו על נקודה, או התמקדו בתרשים והשתמשו בחצים.",
  "open": "לפתוח את {name}",
  "noRecord": "{name} עדיין לא במפה.",
  "zoneBoth": "רצועה ירוקה: היכן מים נוזליים יכולים להחזיק מעמד, לכל טמפרטורת כוכב (Kopparapu et al. 2014). בהירה יותר: הרצועה האופטימית והרחבה יותר.",
  "zoneSun": "רצועה ירוקה: אזור החיים של כוכב כמו השמש (Kopparapu et al. 2014). בכוכבים קרים יותר הוא נמצא באור חלש יותר.",
  "zoneNone": "בחרו „אור שמתקבל” באחד הצירים כדי לראות את אזור החיים.",
  "zoneLab": "נסו את אזור החיים במעבדה",
  "honesty": "ערכים מדודים מהטבלה המשולבת של הארכיון; גודל המסלול, האור, טמפרטורת כוכב הלכת ומסת הכוכב הם ערכי הארכיון עצמו, וחלקם הוא חישב מהעמודות האחרות. מסות וגדלים שניתנו רק כגבולות לא מוצגים.",
  "extraMissing": "לא הצלחנו לקרוא את העמודות הנוספות: לגודל המסלול, לאור, לטמפרטורת כוכב הלכת ולמסת הכוכב אין ערכים.",
  "source": "NASA Exoplanet Archive, הטבלה המשולבת (DOI 10.26133/NEA13)",
  "licence": "ציבורי; הארכיון מבקש קרדיט",
  "fresh": {
    "chip": "חדשים החודש",
    "lead": "כוכבי לכת שה־NASA Exoplanet Archive פרסם מ־{from} עד {to}, החדשים ראשונים. געו באחד כדי לטוס אליו.",
    "meaning": "פורסם: היום שבו הארכיון פרסם את הנתונים ממאמר הגילוי של כוכב הלכת. המאמר עצמו יצא לעיתים קרובות שבועות או חודשים קודם.",
    "tableLabel": "כוכבי לכת שהארכיון פרסם ב־30 הימים האחרונים",
    "colPlanet": "כוכב לכת",
    "colReleased": "פורסם",
    "releasedTitle": "היום שבו ה־NASA Exoplanet Archive פרסם את הנתונים ממאמר הגילוי של {name}",
    "empty": "אין כוכבי לכת חדשים ב־30 הימים האחרונים.",
    "emptyRead": "אין כוכבי לכת חדשים ב־30 הימים האחרונים. העותק שלנו של הארכיון נקרא ב־{date}.",
    "noDates": "אין תאריכי פרסום להציג: הם מגיעים עם העותק השבועי השמור שלנו של הארכיון, ובעותק הזה אין כאלה.",
    "source": "NASA Exoplanet Archive, טבלת המערכות הפלנטריות (DOI 10.26133/NEA12)"
  }
};
// research train (catalogues): exoplanets: end

// research train (catalogues): end

// Morpho-kinematic planetary nebulae and Wolf-Rayet bubbles (2026-11-30)
Object.assign(COPY, {
  "deepButterfly": {
    "card": {
      "butterfly": "מצויר לפי תצלום אמיתי: האור, הצבעים והמקומות בשמיים הם של התצלום. העומק הוא מודל של Space Radar. טרם נבדק בידי אסטרונום."
    },
    "rows": {
      "dso-butterfly-nebula": [
        [
          "האור",
          "מהתצלום, ללא הכוכבים שבו: המקום בשמיים, הצבע והבהירות של כל נקודה."
        ],
        [
          "העומק",
          "מודל. לתצלום אין עומק: Space Radar הניח את הנקודות על צורה שמציעים מחקרים שפורסמו. המבט מהצד הוא התמונה הטובה ביותר שלנו, לא מדידה."
        ],
        [
          "התצלום",
          "NASA, ESA and the Hubble SM4 ERO Team · public domain"
        ],
        [
          "בדיקה",
          "ציור זה טרם נבדק בידי אסטרונום."
        ]
      ]
    },
    "how": "השוואת תמונות האבל שצולמו בהפרש של עשור עם ספקטרוסקופיית אשל ברזולוציה גבוהה מראה שכל קשר בכנפי הפרפר עף החוצה בקו ישר במהירות היחסית למרחקו מהמותניים המרכזיים, מה שקובע הן את מרחקו (3 800 שנות אור) והן את נטייתו התלת-ממדית (Szyszka and others, 2011; Meaburn and others, 2005, 2008)."
  },
  "deepSaturnNebula": {
    "card": {
      "saturn-nebula": "מצויר לפי תצלום אמיתי: האור, הצבעים והמקומות בשמיים הם של התצלום. העומק הוא מודל של Space Radar. טרם נבדק בידי אסטרונום."
    },
    "rows": {
      "dso-saturn-nebula": [
        [
          "האור",
          "מהתצלום, ללא הכוכבים שבו: המקום בשמיים, הצבע והבהירות של כל נקודה."
        ],
        [
          "העומק",
          "מודל. לתצלום אין עומק: Space Radar הניח את הנקודות על צורה שמציעים מחקרים שפורסמו. המבט מהצד הוא התמונה הטובה ביותר שלנו, לא מדידה."
        ],
        [
          "התצלום",
          "NASA/ESA Hubble data, processed by Judy Schmidt · CC BY 2.0"
        ],
        [
          "בדיקה",
          "ציור זה טרם נבדק בידי אסטרונום."
        ]
      ]
    },
    "how": "ספקטרוסקופיית אשל בסדק ארוך לאורך שתים-עשרה זוויות מיקום מיפתה את מהירות דופלר של כל יון ב-NGC 7009, ואיפשרה לאסטרונומים לפרוס את הערפילית טומוגרפית לשפה הפנימית המאורכת, לחבית החיצונית ולידיות הקוטביות (Sabbadin and others, 2004; Steffen and others, 2009)."
  },
  "deepEskimo": {
    "card": {
      "eskimo": "מצויר לפי תצלום אמיתי: האור, הצבעים והמקומות בשמיים הם של התצלום. העומק הוא מודל של Space Radar. טרם נבדק בידי אסטרונום."
    },
    "rows": {
      "dso-eskimo-nebula": [
        [
          "האור",
          "מהתצלום, ללא הכוכבים שבו: המקום בשמיים, הצבע והבהירות של כל נקודה."
        ],
        [
          "העומק",
          "מודל. לתצלום אין עומק: Space Radar הניח את הנקודות על צורה שמציעים מחקרים שפורסמו. המבט מהצד הוא התמונה הטובה ביותר שלנו, לא מדידה."
        ],
        [
          "התצלום",
          "NASA, ESA, Andrew Fruchter (STScI), and the ERO team (STScI + ST-ECF) · public domain"
        ],
        [
          "בדיקה",
          "ציור זה טרם נבדק בידי אסטרונום."
        ]
      ]
    },
    "how": "מכיוון שערפילית האסקימו נראית כמעט ישירות לאורך ציר הקוטב שלה, צורתה התלת-ממדית האמיתית נותרה חבויה עד שחתכי מהירות דופלר הפרידו בין האליפסואיד הפנימי המהיר (115 קמ״ש) הנראה מהקוטב לבין הטבעת המשוונית האיטית (24 קמ״ש) של שובלים רדיאליים סביבו (García-Díaz and others, 2012)."
  },
  "deepThorsHelmet": {
    "card": {
      "thors-helmet": "מצויר לפי תצלום אמיתי: האור, הצבעים והמקומות בשמיים הם של התצלום. העומק הוא מודל של Space Radar. טרם נבדק בידי אסטרונום."
    },
    "rows": {
      "dso-thors-helmet": [
        [
          "האור",
          "מהתצלום, ללא הכוכבים שבו: המקום בשמיים, הצבע והבהירות של כל נקודה."
        ],
        [
          "העומק",
          "מודל. לתצלום אין עומק: Space Radar הניח את הנקודות על צורה שמציעים מחקרים שפורסמו. המבט מהצד הוא התמונה הטובה ביותר שלנו, לא מדידה."
        ],
        [
          "התצלום",
          "SSRO/PROMPT/CTIO and NOIRLab/NSF/AURA · CC BY 4.0"
        ],
        [
          "בדיקה",
          "ציור זה טרם נבדק בידי אסטרונום."
        ]
      ]
    },
    "how": "מפות רדיו בקו 21 ס״מ וקינמטיקה של קווי פליטה אופטיים סביב כוכב וולף-ראייה WR 7 מתחקות הן אחר בועת הרוח הכדורית המתפשטת ב-26 קמ״ש והן אחר מפל הצפיפות שבו הקליפה נבלמת מול ענן מולקולרי מצד אחד ופורצת לשתי קרניים מעוקלות מהצד השני (Cappa and others, 1999; Toalá and others, 2015)."
  }
});

// batch b: begin (the galaxies and the Bullet Cluster read off their photographs, 2026-11-30; machine-drafted)
Object.assign(COPY, {
  "deepPhotoGalaxies": {
    "card": {
      "cartwheel": "מצויר לפי תצלום אמיתי: האור, הצבעים והמקומות בשמיים הם של התצלום. העומק הוא מודל של Space Radar. טרם נבדק בידי אסטרונום.",
      "hoag": "מצויר לפי תצלום אמיתי: האור, הצבעים והמקומות בשמיים הם של התצלום. העומק הוא מודל של Space Radar. טרם נבדק בידי אסטרונום.",
      "ngc4565": "מצויר לפי תצלום אמיתי: האור, הצבעים והמקומות בשמיים הם של התצלום. העומק הוא מודל של Space Radar. טרם נבדק בידי אסטרונום.",
      "bullet-cluster": "מצויר לפי תצלום אמיתי: האור, הצבעים והמקומות בשמיים הם של התצלום. העומק הוא מודל של Space Radar. טרם נבדק בידי אסטרונום.",
      "m82": "מצוירת לפי שני תצלומים אמיתיים, של האבל ושל וב. מחוץ למבט מכדור הארץ, הדיסקה ועומק הרוח הם מודל של Space Radar. טרם נבדק בידי אסטרונום.",
      "el-gordo": "מצויר לפי תצלום הגלקסיות של וב ותמונת קרני הרנטגן של הגז של צ׳נדרה. העומק הוא מודל של Space Radar. טרם נבדק בידי אסטרונום.",
      "radcliffe-wave": "מצויר לפי מקומות מדודים של עננים וצבירים צעירים. הגז שביניהם והצבעים הם איור של Space Radar. טרם נבדק בידי אסטרונום."
    },
    "rows": {
      "dso-cartwheel-galaxy": [
        [
          "האור",
          "מהתצלום, ללא הכוכבים שבו: המקום בשמיים, הצבע והבהירות של כל נקודה."
        ],
        [
          "העומק",
          "מודל. לתצלום אין עומק: Space Radar הניח את הנקודות על צורה שמציעים מחקרים שפורסמו. המבט מהצד הוא התמונה הטובה ביותר שלנו, לא מדידה."
        ],
        [
          "התצלום",
          "NASA, ESA, CSA, STScI · public domain"
        ],
        [
          "בדיקה",
          "ציור זה טרם נבדק בידי אסטרונום."
        ]
      ],
      "dso-hoags-object": [
        [
          "האור",
          "מהתצלום, ללא הכוכבים שבו: המקום בשמיים, הצבע והבהירות של כל נקודה."
        ],
        [
          "העומק",
          "מודל. לתצלום אין עומק: Space Radar הניח את הנקודות על צורה שמציעים מחקרים שפורסמו. המבט מהצד הוא התמונה הטובה ביותר שלנו, לא מדידה."
        ],
        [
          "התצלום",
          "NASA and The Hubble Heritage Team (STScI/AURA) · public domain"
        ],
        [
          "בדיקה",
          "ציור זה טרם נבדק בידי אסטרונום."
        ]
      ],
      "dso-needle-galaxy": [
        [
          "האור",
          "מהתצלום, ללא הכוכבים שבו: המקום בשמיים, הצבע והבהירות של כל נקודה."
        ],
        [
          "העומק",
          "מודל. לתצלום אין עומק: Space Radar הניח את הנקודות על צורה שמציעים מחקרים שפורסמו. המבט מהצד הוא התמונה הטובה ביותר שלנו, לא מדידה."
        ],
        [
          "התצלום",
          "KPNO/NOIRLab/NSF/AURA/Bruce Hugo and Leslie Gaul/Adam Block · CC BY 4.0"
        ],
        [
          "בדיקה",
          "ציור זה טרם נבדק בידי אסטרונום."
        ]
      ],
      "exotic-cl-bullet-cluster": [
        [
          "האור",
          "מהתצלום, ללא הכוכבים שבו: המקום בשמיים, הצבע והבהירות של כל נקודה."
        ],
        [
          "העומק",
          "מודל. לתצלום אין עומק: Space Radar הניח את הנקודות על צורה שמציעים מחקרים שפורסמו. המבט מהצד הוא התמונה הטובה ביותר שלנו, לא מדידה."
        ],
        [
          "הגז",
          "מתמונת קרני הרנטגן של צ׳נדרה. לקרני רנטגן אין צבע לעין: הוורוד הוא צבע מלאכותי."
        ],
        [
          "חומר אפל",
          "לא מצויר. הוא אינו פולט אור: אסטרונומים מסיקים את קיומו מהאופן שבו הוא מכופף את אור הגלקסיות שמאחוריו."
        ],
        [
          "התצלום",
          "NASA, ESA, CSA, STScI, J. Jee, S. Cha, K. Finner · CC BY 4.0; NASA/CXC/CfA/M. Markevitch et al."
        ],
        [
          "בדיקה",
          "ציור זה טרם נבדק בידי אסטרונום."
        ]
      ],
      "dso-m82": [
        [
          "האור",
          "מדוד: בקו הראייה מכדור הארץ, המקום, הצבע והבהירות של כל נקודה הם של התצלומים, ללא הכוכבים הבהירים."
        ],
        [
          "הרוח",
          "גז ואבק שנפלטו מהליבה. אור המימן של האבל וזוהר האבק בתת־אדום של וב, מצוירים יחד באדום: צבע מלאכותי."
        ],
        [
          "העומק",
          "מודל. חוטי הרוח מונחים על חרוט כפול חלול, ומחוץ למבט מכדור הארץ הדיסקה היא מודל עם הנטייה, המוט והזרועות שפורסמו. פסי האבק והגושים הם שלנו, לפי תמונת האבל."
        ],
        [
          "התצלום",
          "NASA, ESA and The Hubble Heritage Team (STScI/AURA) · public domain; NASA, ESA, CSA, A. Smercina (STScI), T. Williams (University of Manchester), A. Pagan (STScI) · CC BY 4.0"
        ],
        [
          "בדיקה",
          "ציור זה טרם נבדק בידי אסטרונום."
        ]
      ],
      "exotic-cl-el-gordo": [
        [
          "האור",
          "מדוד: המקום, הצבע והבהירות של הגלקסיות, מתמונת וב, מעט חמים יותר. השייכות לצביר נקבעה לפי צבע וצורה, לא לפי הסחה לאדום של כל אחת."
        ],
        [
          "העומק",
          "מודל: כל גלקסיה עומדת בעומק אקראי בתוך הצביר שלה, והגז עמוק כרוחבו."
        ],
        [
          "הגז",
          "מתמונת קרני הרנטגן של צ׳נדרה, בצורת שביט. לקרני רנטגן אין צבע לעין: הכחול הוא צבע מלאכותי."
        ],
        [
          "לא מצויר",
          "הקשתות האדומות בתמונת וב הן גלקסיות רחוקות מאחור, שכבידת הצביר עיקמה. הן הושמטו, וכך גם הכוכבים והגלקסיות שלפנים. גם החומר האפל אינו מצויר: הוא אינו פולט אור."
        ],
        [
          "התצלום",
          "NASA, ESA, CSA, J. Diego, B. Frye, P. Kamieneski, T. Carleton, R. Windhorst, A. Pagan, J. Summers, J. D’Silva, A. Koekemoer, A. Robotham · CC BY 4.0; NASA/CXC/Rutgers/J. Hughes et al."
        ],
        [
          "בדיקה",
          "ציור זה טרם נבדק בידי אסטרונום."
        ]
      ],
      "dso-radcliffe-wave": [
        [
          "מדוד",
          "128 קווי ראייה לעננים, 54 לגז הדליל שביניהם ו־89 צבירים צעירים, כל אחד במרחק שנותנים כוכביו (Zucker ואחרים 2020; Alves ואחרים 2020; Konietzka ואחרים 2024)."
        ],
        [
          "מודל",
          "העקומה שהגז עוקב אחריה היא ההתאמה הטובה ביותר שפורסמה: כ־9 000 שנות אור לאורכה, עולה ויורדת כ־500 שנות אור דרך מישור שביל החלב."
        ],
        [
          "איור",
          "כל חוט גז לאורך העקומה, עוביו הנראה והצבעים: חמים לעננים, כחול לגז הדליל. זה אינו תצלום, והעין לא הייתה רואה ממנו כמעט דבר."
        ],
        [
          "לצידו",
          "האבק סביב השמש לקוח ממפה אחרת של אותם עננים (Edenhofer ואחרים 2024), באותם צירים."
        ],
        [
          "בדיקה",
          "ציור זה טרם נבדק בידי אסטרונום."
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
   "ic443": "מצויר לפי תצלום אמיתי: האור, הצבעים והמקומות בשמיים הם של התצלום. העומק הוא מודל של Space Radar. טרם נבדק בידי אסטרונום.",
   "tycho": "מצויר לפי תצלום אמיתי: האור, הצבעים והמקומות בשמיים הם של התצלום. העומק הוא מודל של Space Radar. טרם נבדק בידי אסטרונום.",
   "sn1006": "מצויר לפי תצלום אמיתי: האור, הצבעים והמקומות בשמיים הם של התצלום. העומק הוא מודל של Space Radar. טרם נבדק בידי אסטרונום.",
   "boomerang": "מצויר לפי תצלום אמיתי: האור, הצבעים והמקומות בשמיים הם של התצלום. העומק הוא מודל של Space Radar. טרם נבדק בידי אסטרונום.",
   "bubble": "מצויר לפי תצלום אמיתי: האור, הצבעים והמקומות בשמיים הם של התצלום. העומק הוא מודל של Space Radar. טרם נבדק בידי אסטרונום."
  },
  "rows": {
   "dso-ic-443": [
    [
     "האור",
     "מהתצלום, ללא הכוכבים שבו: המקום בשמיים, הצבע והבהירות של כל נקודה."
    ],
    [
     "הצבעים",
     "הזוהר של גזים שונים, שיוצרי התצלום נתנו לכל אחד מהם צבע. עין הייתה רואה אותו אחרת."
    ],
    [
     "העומק",
     "מודל. לתצלום אין עומק: Space Radar הניח את הנקודות על צורה שמציעים מחקרים שפורסמו. המבט מהצד הוא התמונה הטובה ביותר שלנו, לא מדידה."
    ],
    [
     "התצלום",
     "Carsten Frenzl · CC BY 2.0"
    ],
    [
     "בדיקה",
     "ציור זה טרם נבדק בידי אסטרונום."
    ]
   ],
   "dso-tycho-remnant": [
    [
     "האור",
     "מהתצלום, ללא הכוכבים שבו: המקום בשמיים, הצבע והבהירות של כל נקודה."
    ],
    [
     "הצבעים",
     "קרני רנטגן, שאף עין אינה רואה, מוצגות כצבעים: אדום לחלשות ביותר וכחול לחזקות ביותר."
    ],
    [
     "העומק",
     "מודל. לתצלום אין עומק: Space Radar הניח את הנקודות על צורה שמציעים מחקרים שפורסמו. המבט מהצד הוא התמונה הטובה ביותר שלנו, לא מדידה."
    ],
    [
     "התצלום",
     "NASA/CXC/Chinese Academy of Sciences/F. Lu et al. · public domain"
    ],
    [
     "בדיקה",
     "ציור זה טרם נבדק בידי אסטרונום."
    ]
   ],
   "dso-sn-1006": [
    [
     "האור",
     "מהתצלום, ללא הכוכבים שבו: המקום בשמיים, הצבע והבהירות של כל נקודה."
    ],
    [
     "הצבעים",
     "קרני רנטגן, שאף עין אינה רואה, מוצגות כצבעים: אדום לחלשות ביותר וכחול לחזקות ביותר."
    ],
    [
     "העומק",
     "מודל. לתצלום אין עומק: Space Radar הניח את הנקודות על צורה שמציעים מחקרים שפורסמו. המבט מהצד הוא התמונה הטובה ביותר שלנו, לא מדידה."
    ],
    [
     "התצלום",
     "NASA/CXC/Middlebury College/F. Winkler · public domain"
    ],
    [
     "בדיקה",
     "ציור זה טרם נבדק בידי אסטרונום."
    ]
   ],
   "dso-boomerang-nebula": [
    [
     "האור",
     "מהתצלום, ללא הכוכבים שבו: המקום בשמיים, הצבע והבהירות של כל נקודה."
    ],
    [
     "הצבעים",
     "אור של מסנן אחד, שיוצרי התצלום צבעו בכחול. עין הייתה רואה אותו אחרת."
    ],
    [
     "העומק",
     "מודל. לתצלום אין עומק: Space Radar הניח את הנקודות על צורה שמציעים מחקרים שפורסמו. המבט מהצד הוא התמונה הטובה ביותר שלנו, לא מדידה."
    ],
    [
     "התצלום",
     "European Space Agency, NASA · public domain"
    ],
    [
     "בדיקה",
     "ציור זה טרם נבדק בידי אסטרונום."
    ]
   ],
   "dso-bubble-nebula": [
    [
     "האור",
     "מהתצלום, ללא הכוכבים שבו: המקום בשמיים, הצבע והבהירות של כל נקודה."
    ],
    [
     "הצבעים",
     "הזוהר של גזים שונים, שיוצרי התצלום נתנו לכל אחד מהם צבע. עין הייתה רואה אותו אחרת."
    ],
    [
     "העומק",
     "מודל. לתצלום אין עומק: Space Radar הניח את הנקודות על צורה שמציעים מחקרים שפורסמו. המבט מהצד הוא התמונה הטובה ביותר שלנו, לא מדידה."
    ],
    [
     "התצלום",
     "NASA, ESA, Hubble Heritage Team · public domain"
    ],
    [
     "בדיקה",
     "ציור זה טרם נבדק בידי אסטרונום."
    ]
   ]
  }
 }
});
// batch A: end
// The search's miss while a layer is not loaded (copy/en.searchwait.js, live fault of 2026-12-02), machine-drafted, agent-reviewed
COPY.searchWait = {
  "network": "עוד לא נטען: האירו את {name} כדי לחפש בין הלוויינים שלו.",
  "light": "להאיר את {name}",
  "lightTitle": "להאיר את {name} על הגלובוס ולחפש שוב",
  "lighting": "{name} נטען…",
  "deferred": "“{q}” לא נמצא במה שנטען עד עכשיו.",
  "loadRest": "לטעון את השאר",
  "loadRestTitle": "לטעון את השכבות שמחכות להפעלה ולחפש שוב",
  "loadingRest": "השאר נטען…",
  "loading": "“{q}” לא נמצא במה שהגיע עד עכשיו. עוד בדרך.",
  "unread": "“{q}” לא נמצא במה שנטען. חלק מהשכבות לא נקראו."
};

// research train (ops), Compare dates (forge #563): begin -- machine-translated, agent-reviewed 2026-12-03 (not native-reviewed).
// The Earth events pane's swipe between two days of NASA GIBS's true-colour photograph (copy/en.ops.js ops.events.compare).
COPY.ops.events.compare = {
  "open": "השוואת תאריכים",
  "title": "המקום הזה בשני ימים",
  "close": "סגירת השוואת התאריכים",
  "lead": "תצלום הלוויין היומי של נאס״א של {name}, כ-{km} ק״מ לרוחב.",
  "first": "היום הראשון",
  "second": "היום השני",
  "range": "כל יום מ-{min} עד {max}.",
  "swipe": "החלקה בין שני הימים",
  "only": "רק {date}",
  "split": "{date} על {n}% מהתמונה",
  "side": "{side}: {date}, {credit}",
  "left": "משמאל לקו",
  "right": "מימין לקו",
  "credit": "NASA GIBS, ‏VIIRS על NOAA-20, צבע אמיתי",
  "defaults": "נפתח על היום שלפני הדיווח הראשון של נאס״א ועל היום השלם האחרון.",
  "early": "הדיווח הראשון של נאס״א ישן מהתצלומים האלה, ולכן היום הראשון הוא היום הראשון שלהם.",
  "mark": "הטבעת היא המקום האחרון שדווח לאירוע.",
  "honest": "תצלומים אמיתיים, מעבר אחד ביום: העננים אמיתיים ויכולים להסתיר את הקרקע; פסים שחורים הם רווחים בין מעברים.",
  "loading": "מבקשים מנאס״א את שני התצלומים…",
  "blank": "אין לנאס״א תצלום של המקום הזה ב-{date}.",
  "failed": "NASA GIBS לא ענה עבור {date}. כדאי לנסות יום אחר."
};
COPY.eventCompareCard = {"open": "השוואת תאריכים", "openTitle": "המקום הזה בתצלומים היומיים של נאס״א בשני ימים"};
// research train (ops), Compare dates: end

// The rung's key of its marks (copy/en.stagekey.js, forge internal #285), machine-drafted, agent-reviewed (not native-reviewed)
COPY.stageKey = {
  "title": "מה הסימנים אומרים",
  "close": "סגירת המקרא",
  "note": "כל שכבה וצבעה נמצאים ב„מה להציג”.",
  "marks": {
    "planets": "כוכב עם כוכבי לכת",
    "extremes": "חור שחור, כוכב מת או ננס חום",
    "named": "ערפילית, צביר או גלקסיה: הצורה מגלה",
    "clusters": "צביר כוכבים: אפור-כחול, מקרוב טבעת של נקודות",
    "galaxies": "גלקסיה עם כרטיס משלה",
    "typed": "גלקסיה, צבועה לפי סוג: חם, לבן, כחול",
    "inferred": "גלקסיה שמרחקה הוסק ולא נמדד"
  }
};

// models/layers-3: what of a small body's shape was measured (copy/en.later.js objectSeenLater), machine-drafted, agent-reviewed (not native-reviewed)
COPY.objectSeenLater = {
  "lutetiaAo": "הצורה נבנתה מתמונות שצולמו מכדור הארץ באופטיקה מסתגלת והותאמה לשינויי הבהירות שלו, לפני ש־Rosetta חלפה לידו: קווי המתאר נמדדו, הפרטים העדינים לא",
  "form67p": "מצויר כגרעין של שביט, סוג הדבר ולא השביט הזה בדיוק: שתי אונות בגדלים ש־ESA פרסמה, כ־4.1 ו־2.6 ק״מ אורכן, מחוברות בצוואר; הצורה שלנו",
  "phoebe": "הצורה נבנתה מתמונות של קאסיני בחלוף לידו ביוני 2004; הגרסה המפושטת כאן מראה פרטים בגודל של כמה קילומטרים ולא עדינים מזה, ומה שקאסיני לא ראה בא מההתאמה ולא מתצלום",
  "pallas": "הצורה נבנתה מתמונות שצולמו מכדור הארץ באופטיקה המסתגלת של הטלסקופ הגדול מאוד והותאמה לשינויי הבהירות שלו: המכתשים הגדולים נראים, הפרטים העדינים יותר לא",
  "convex": "הצורה הותאמה לשינויי הבהירות שלו בזמן שהוא מסתובב ולא צולמה: זו התאמה קמורה, ולכן שקע שאולי יש בו אינו מצויר; הגודל הוא הגודל שנמדד",
  "apophis": "הצורה הותאמה לשינויי הבהירות שלו, ולא צולמה: התאמה קמורה, ולכן שקעים שאולי יש בו אינם מצוירים. אפופיס מתהפך, עם שתי תקופות של כ-27.4 וכ-262 שעות; כאן הוא מצויר דומם, בצירים של המודל שלו",
  "halley": "מצויר כגרעין של שביט — הסוג, לא הפריט המדויק הזה: הפרופורציות הן של האלי, כ-15 על 8 על 8 ק״מ, והצורה שלנו. הצורה של האלי עצמו, שמופתה מתמונות ג׳וטו ווגה מ-1986, אינה מצוירת כאן",
  "axes": "הגודל והפרופורציות שלו כפי שנמדדו, שלושת הצירים כפי שפורסמו; פני השטח שלנו, וכך גם הכיוון שאליו הוא פונה",
  "axesProlate": "הגודל והפרופורציות שלו כפי שנמדדו: האורך והרוחב כפי שפורסמו, והעובי נלקח שווה לרוחב, כפי שעשתה המדידה; פני השטח שלנו, וכך גם הכיוון שאליו הוא פונה",
  "axesLobes": "הגודל והפרופורציות שלו כפי שנמדדו, ושתי האונות שראתה ניו הורייזונס, בגודלן; פני השטח שלנו, וכך גם המקום שבו האונות נפגשות והכיוון שאליו הוא פונה",
  "oumuamua": "מצויר כסלע ארוך ודק, ארוך פי שישה מרוחבו: הצורה הוסקה מהאופן שבו האור שלו עלה וירד בזמן שהסתובב, ולא נראתה. ייתכן שהוא דווקא דסקה שטוחה, ואורכו בין 100 ל־1000 מ'; פני השטח שלנו"
};
