// uk: Ukrainian, the words of site/js/copy/en.js, en.later.js, en.facts.js and the Moments files (release 1.6.3, public translation issues).
// Fetched by copy/index.js only when the page speaks Ukrainian (?lang=uk); hidden until a native reader has signed off (docs/TRANSLATING.md).
//
// STATUS (12 Dec 2026): MACHINE-TRANSLATED, read against the English by an agent, NOT yet by a native speaker (META.review
// below says the same). copy/lang.js registers it `offered: true, review: 'machine'`: a browser in this language gets it, and
// the page says, once on the first visit (ui/mtnote.js) and at the head of every static page, that it is translated
// by machine from the English original, with a link to it. A native speaker's review makes it 'native' (docs/TRANSLATING.md).
//
// CHOICES, so a reviewer can disagree with them:
//   * Register: «ви» for the reader, or imperative/impersonal forms; plain words, short sentences.
//   * Honesty words, one each: виміряно (measured), обчислено (worked out), змодельовано (modelled), ілюстративно (illustrative), реконструйовано (reconstructed), художнє зображення (artist's impression), зразок (sample); "здійснено" = flown (Artemis II).
//   * Planets/moons use the usual Ukrainian names (Іо, Європа, Енцелад, Титан, Харон, Діморфос); Sun/Moon: Сонце/Місяць; natural moon = "природний супутник", artificial = "супутник".
//   * Spacecraft, missions, agencies, instruments, catalogues stay Latin (Voyager 2, Hubble, Webb, NASA JPL); people and places are in Cyrillic (Гагарін, Байконур, Армстронг).
//   * Astronaut quotes stay as said (Armstrong in English; Gagarin's "Poyekhali!" kept, plus "Поїхали!"). Korolev's and Gagarin's other Russian lines are given in Ukrainian, not Russian.
//   * Counts that need case agreement are rewritten as "label: {n}" (e.g. "Штормів зараз: {n}"); distances read "світлових років від нас: {dist}"; abbreviations (св. р., а. о., хв, год, діб) elsewhere.
//   * numberWords are nominative masculine (жодного, один, два...); the sentences using them were built to take a nominative after a colon, but the "fists" line (sky.fistsMany) is a compromise.
//   * Zero-width space on purpose (no articles in Ukrainian): card.articles.0/1, exoface.a/an, r12Navigate.theWord; card.leadVerbs is "—"/"був" so "X — ..." becomes "Це — ...";
//   * Compass directions are noun forms (північ-північний схід); "in the {dir}" became "напрям: {dir}" because the slot cannot be declined. Short compass uses Пн/Пд/С/З.
//   * Unsure: "зона життя" for habitable zone; "Вигляд" for Look with modes «Виміряний»/«Кіно»; "Угруповання" for a satellite constellation; "млн Сонць" in card values; Boorong left Latin.
//   * The NASA GIBS acknowledgement (clouds.gibsAcknowledgement) is left in English because it is required wording.

export const META = {
  code: "uk",
  name: "Українська",
  english: "Ukrainian",
  review: { status: 'agent-reviewed', by: [], note: 'Machine-translated, agent-reviewed against the English on 2026-11-14 (terms, numbers, units, names, slots), with the pages a search engine reads. Not native-reviewed yet (docs/TRANSLATING.md, Review).' },
};

export const RULES = {
  decimal: ',',
  article() {
    return '';
  },
  plural(n, one, many) {
    const num = Math.abs(Number(n));
    const parts = String(many).split('|');
    const few = parts[0];
    const lots = parts.length > 1 ? parts[1] : parts[0];
    if (!Number.isFinite(num)) return lots;
    if (!Number.isInteger(num)) return few; // 1,5 години; 0,5 хвилини
    const m10 = num % 10;
    const m100 = num % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return lots;
  },
};

export const COPY = {
  "layerSentence": { "pha": "2557 астероїдів, чиї орбіти проходять ближче ніж 0,05 а. о. до орбіти Землі й чий розмір перевищує приблизно 140 метрів, кожен там, де він сьогодні, за розрахунком від орбіти JPL на 9 червня 2026 року. Це назва за розміром і орбітою, а не прогноз." },
  "app": {
    "name": "Space Radar",
    "bootSky": "Будуємо небо…",
    "bootEarth": "Розміщуємо Землю…",
    "bootCatalogues": "Читаємо каталоги…",
    "tagline": "Усе, що рухається навколо Землі, — там, де воно справді є, просто зараз.",
    "sceneSelected": "Мапа космосу, намальована за справжніми положеннями; ви вибрали {name}: його картка на панелі поряд із мапою розповідає, що це."
  },
  "compareText": {
    "size": [
      "завбільшки з тостер",
      "завбільшки з пральну машину",
      "завбільшки з автомобіль",
      "завбільшки з автобус",
      "завбільшки з будинок",
      "заввишки з 15-поверховий будинок",
      "заввишки з 25-поверховий будинок",
      "завбільшки з футбольне поле",
      "заввишки з 40-поверхову вежу",
      "завбільшки з круїзний лайнер",
      "заввишки з найвищу будівлю на Землі",
      "завбільшки з невелику гору",
      "завбільшки з місто"
    ],
    "magnitude": [
      "яскравий, як повний Місяць",
      "яскравіший за будь-яку зорю чи планету",
      "яскравий, як Венера",
      "яскравий, як найяскравіші зорі",
      "яскравий, як звичайна зоря",
      "ледве видно з темного місця",
      "надто тьмяний, щоб побачити без телескопа"
    ],
    "speed": [
      "{n} км/год — швидкість на автостраді",
      "{n} км/год — приблизно швидкість пасажирського літака",
      "{n} км/год — швидше за гвинтівкову кулю",
      "{n} км/год — близько {m} км щохвилини"
    ],
    "driving": "{n} км угору — приблизно {h} {word} за кермом, якби дорога йшла просто вгору",
    "hour": "година",
    "hours": "години|годин",
    "up": "{n} км угору",
    "moon": "{ld}× відстані до Місяця",
    "lightMinutes": "{lt} св. хв від нас",
    "lightHours": "{lh} св. год від нас",
    "compass": [
      "північ",
      "північ-північний схід",
      "північний схід",
      "схід-північний схід",
      "схід",
      "схід-південний схід",
      "південний схід",
      "південь-південний схід",
      "південь",
      "південь-південний захід",
      "південний захід",
      "захід-південний захід",
      "захід",
      "захід-північний захід",
      "північний захід",
      "північ-північний захід"
    ]
  },
  "numberWords": [
    "жодного",
    "один",
    "два",
    "три",
    "чотири",
    "п’ять",
    "шість",
    "сім",
    "вісім",
    "дев’ять",
    "десять"
  ],
  "shell": {
    "sideLabel": "Огляд",
    "backTo": "Назад: {where}",
    "backChevron": "‹",
    "openChevron": "›",
    "results": "Результати за «{q}»",
    "search": "Пошук",
    "sources": "Джерела",
    "passport": "Паспорт",
    "find": "Знайти",
    "catalogue": "Каталоги",
    "card": "Картка",
    "reopen": "Повернутися до: {name}",
    "close": "Закрити: {name}",
    "expand": "Показати панель",
    "collapse": "Сховати панель",
    "panelKey": "[",
    "keyed": "{label} ({key})",
    "topLabel": "Пошук і інструменти"
  },
  "tabs": {
    "label": "Де",
    "earth": "Земля",
    "planets": "Планети",
    "stars": "Зорі",
    "tonight": "Цієї ночі"
  },
  "rightNow": {
    "title": "Зараз",
    "storms": "{n} — стільки штормів зараз крутиться, найсильніший — {name}.",
    "stormOne": "Крутиться один шторм: {name}.",
    "clouds": "Хмари сьогодні",
    "people": "Люди в космосі",
    "iss": "МКС",
    "tiangong": "Тяньгун",
    "crewAt": "{n} на {name}"
  },
  "statusLine": {
    "reading": "Читаємо джерела",
    "read": "Прочитано за візит: {n}",
    "readOne": "Прочитано за візит: одне",
    "stale": "Застарілих: {n}",
    "failed": "Не вдалося прочитати: {n}",
    "oldest": "найстаріше: {age}",
    "open": "Відкрити джерела",
    "label": "{text}. Відкрити джерела",
    "offline": "Без мережі: показано збережені копії з {age}",
    "offlineNone": "Без мережі: на цьому пристрої немає збережених копій"
  },
  "mission": {
    "title": "Її місія",
    "count": "{i} з {n}",
    "navLabel": "Події: {name}",
    "prev": "Попередня подія",
    "next": "Наступна подія",
    "when": "{date}, {time} UTC",
    "predicted": "{when} (прогноз)",
    "go": "Перейти до цієї миті",
    "goTitle": "Встановити годинник на цю мить і показати її",
    "here": "Годинник стоїть на цій миті. Кнопка «Наживо» поверне його назад.",
    "noteSite": "Мапа може показати це місце в той день, при тодішньому світлі.",
    "notePath": "Мапа має траєкторію на цей день.",
    "noteCruise": "Власної траєкторії на цей день у нас немає: {name} намальовано на прямій лінії назад від місця, де його виміряно зараз; точність близько однієї астрономічної одиниці.",
    "noteNone": "Мапа не має траєкторії для {name} на цей день, тому годинник залишається на місці.",
    "noteNoneWorld": "Мапа не має траєкторії для {name} на цей день, тому годинник залишається на місці. Світ, який він зустрів, намальовано для будь-якої дати.",
    "seeWorld": "Побачити {world} того дня",
    "seeWorldTitle": "Встановити годинник на той день і перейти до: {world}. Самого апарата {name} там не намальовано",
    "all": "Усі події: {n}",
    "fewer": "Сховати список",
    "source": "Дати й цифри: ",
    "unknown": "Це посилання веде до події, якої немає на цій мапі."
  },
  "tripCard": {
    "title": "Подорожі",
    "meta": "Зупинок: {n} · {m} хв",
    "metaOne": "Одна зупинка · {m} хв",
    "planning": "Обираємо зупинки",
    "starting": "Починаємо…",
    "cannotRun": "Зараз не можна запустити",
    "offOne": "Одну подорож зараз не можна запустити",
    "offMany": "Подорожей, які зараз не запускаються: {n}",
    "offWhy": "{line}: {reason}",
    "all": "Усі подорожі ({n})",
    "fewer": "Менше подорожей",
    "onItsOwn": "Грати самостійно",
    "onItsOwnTitle": "Подорожі йдуть одна за одною, поки ви не візьмете керування",
    "justWatch": "Просто дивитися",
    "reelLength": "{m} хв на коло",
    "drift": "Дрейф",
    "driftLength": "без кінця",
    "driftTitle": "Камера блукає від одного об’єкта до іншого"
  },
  "explore": {
    "worldsTitle": "Світи: відстань від Землі зараз",
    "worldsDrawn": "Планети намальовано крапками, більшими, ніж вони є.",
    "farTitle": "Далекі місця",
    "systemsTitle": "Зоряні системи",
    "systemsMild": "Планети поблизу зони життя",
    "systemsExtreme": "Незвичайні системи",
    "exoRow": "Планети інших зір",
    "exoShow": "показати",
    "exoHide": "сховати",
    "exoTitle": "Позначає кожну зорю, біля якої відомі планети",
    "lightYears": "{n} св. р.",
    "au": "{n} а. о."
  },
  "rail": {
    "label": "Інструменти",
    "show": "Що показати (L)",
    "share": "Поділитися (P)",
    "more": "Більше інструментів",
    "moreLabel": "Ще",
    "menuShare": "Поділитися",
    "menuHide": "Сховати панелі",
    "menuGitHub": "Код на GitHub",
    "blog": "Блог",
    "blogHref": "https://blog.spaceradar.ai/",
    "wiki": "Довідка і вікі",
    "wikiHref": "https://wiki.spaceradar.ai/",
    "tree": "Космічна ялинка",
    "treeHref": "https://tree.spaceradar.ai/uk/",
    "plans": "Що дає Pro",
    "plansHref": "https://account.spaceradar.ai/uk/plan/",
    "models": "Моделі",
    "modelsHref": "https://models.spaceradar.ai/",
    "video": "Відео",
    "videoHref": "https://video.spaceradar.ai/",
    "tour": "Пройти тур",
    "menuTour": "Пройти тур",
    "language": "Мова"
  },
  "timePill": {
    "label": "Час",
    "when": "{date} {time} UTC",
    "live": "НАЖИВО · {when}",
    "held": "{when} · стоїть",
    "away": "{when} · {off}",
    "short": {
      "lessThanAMinute": "<1 хв",
      "minutes": "{n} хв",
      "hours": "{n} год",
      "days": "{n} дн.",
      "months": "{n} міс.",
      "years": "{n} р.",
      "inFuture": "+{d}",
      "ago": "−{d}",
    },
    "unknown": "Час невідомий",
    "prev": "‹",
    "next": "›",
    "prevTitle": "Назад у часі",
    "nextTitle": "Уперед у часі",
    "backToLive": "Наживо",
    "backToLiveTitle": "Назад до справжнього часу, до цієї миті",
    "rate": "{n}×",
    "rateTitle": "Швидкість {n}×. Натисніть, щоб отримати {next}×",
    "hold": "Клацніть, щоб зупинити час, або тягніть, щоб рухатися ним",
    "run": "Клацніть, щоб запустити час, або тягніть, щоб рухатися ним",
    "localTitle": "Ваш час {time}, {zone}. {hold}",
    "readLabel": "{text}. {hold}",
    "units": {
      "minute": "1 хв",
      "hour": "1 год",
      "day": "1 доба",
      "event": "Подія"
    },
    "unitWords": {
      "minute": "одна хвилина",
      "hour": "одна година",
      "day": "одна доба",
      "event": "одна подія"
    },
    "prevEvent": "Попередня подія",
    "nextEvent": "Наступна подія",
    "noEventBack": "На шкалі часу раніше подій немає.",
    "noEventOn": "На шкалі часу далі подій немає.",
    "moonMark": "Місяць: {phase}, {date}",
    "sunMark": "{what} там, де ви, {date}",
    "sunMarkGuess": "{what} у місці, яке ми вгадали для вас, {date}",
    "sunWords": {
      "sunrise": "Схід Сонця",
      "sunset": "Захід Сонця"
    },
    "unitTitle": "Кроки: {unit}. Натисніть, щоб отримати: {next}",
    "tapeLabel": "Шкала часу. Тягніть її або користуйтеся стрілками",
    "tapeTitle": "Тягніть, щоб рухатися в часі",
    "now": "зараз",
    "nowTitle": "Назад до цієї миті",
    "rough": "приблизніше",
    "roughTitle": "Далі ніж через тиждень від сьогодні місце супутника на його орбіті лише приблизне",
    "roughSay": "Так далеко від сьогодні місця супутників лише приблизні.",
    "worlds": "Планети й супутники тримають своє місце сторіччями.",
    "markTitle": "{what}. Натисніть, щоб перейти туди",
    "endTitle": "Тут шкала часу закінчується: місяць назад, рік уперед"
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
    "sun": "Сонце",
    "mercury": "Меркурій",
    "venus": "Венера",
    "earth": "Земля",
    "moon": "Місяць",
    "mars": "Марс",
    "jupiter": "Юпітер",
    "saturn": "Сатурн",
    "uranus": "Уран",
    "neptune": "Нептун",
    "pluto": "Плутон",
    "io": "Іо",
    "europa": "Європа",
    "ganymede": "Ганімед",
    "callisto": "Каллісто",
    "phobos": "Фобос",
    "deimos": "Деймос",
    "enceladus": "Енцелад",
    "titan": "Титан",
    "triton": "Тритон",
    "charon": "Харон"
  },
  "worldFacts": {
    "cite": {
      "pluto": "положення обчислено за Astronomy Engine (Don Cross, ліцензія MIT), яка веде Плутон під притяганням Сонця й планет-гігантів; радіус із довідкової картки про Плутон у Вікіпедії, що це за світ — з NASA Science, його колір і як його побачити — з Вікіпедії; усе прочитано 2026-09-22",
      "io": "положення обчислено за Astronomy Engine (Don Cross, ліцензія MIT): Юпітер плюс теорія руху його супутників L1.2 (Lainey, Duriez і Vienne); радіус із довідника NASA про супутники Юпітера, що це за світ — з NASA Science, його колір і як його побачити — з Вікіпедії; усе прочитано 2026-09-22",
      "europa": "положення обчислено за Astronomy Engine (Don Cross, ліцензія MIT): Юпітер плюс теорія руху його супутників L1.2 (Lainey, Duriez і Vienne); радіус із довідника NASA про супутники Юпітера, що це за світ — з NASA Science, його колір і як його побачити — з Вікіпедії; усе прочитано 2026-09-22",
      "ganymede": "положення обчислено за Astronomy Engine (Don Cross, ліцензія MIT): Юпітер плюс теорія руху його супутників L1.2 (Lainey, Duriez і Vienne); радіус із довідника NASA про супутники Юпітера, що це за світ — з NASA Science, його колір і як його побачити — з Вікіпедії; усе прочитано 2026-09-22",
      "callisto": "положення обчислено за Astronomy Engine (Don Cross, ліцензія MIT): Юпітер плюс теорія руху його супутників L1.2 (Lainey, Duriez і Vienne); радіус із довідника NASA про супутники Юпітера, що це за світ — з NASA Science, його колір і як його побачити — з Вікіпедії; усе прочитано 2026-09-22",
      "phobos": "положення: Марс за Astronomy Engine (Don Cross, ліцензія MIT) плюс орбіта, підігнана до JPL Horizons і звірена з ним з відхиленням до 6 км за 2000–2050 роки; радіус із фізичних параметрів супутників від JPL, яскравість із довідника NASA про Марс, що це за світ і його колір — з NASA Science; усе прочитано 2026-09-22",
      "deimos": "положення: Марс за Astronomy Engine (Don Cross, ліцензія MIT) плюс орбіта, підігнана до JPL Horizons і звірена з ним з відхиленням до 120 км за 2000–2050 роки; радіус із фізичних параметрів супутників від JPL, яскравість із довідника NASA про Марс, що це за світ і його колір — з NASA Science; усе прочитано 2026-09-22",
      "enceladus": "положення: Сатурн за Astronomy Engine (Don Cross, ліцензія MIT) плюс орбіта, підігнана до JPL Horizons і звірена з ним з відхиленням до 1 480 км за 2000–2050 роки; радіус із фізичних параметрів супутників від JPL, що це за світ і його колір — з NASA Science, як його побачити — з Вікіпедії; усе прочитано 2026-09-22",
      "titan": "положення: Сатурн за Astronomy Engine (Don Cross, ліцензія MIT) плюс орбіта, підігнана до JPL Horizons і звірена з ним з відхиленням до 840 км за 2000–2050 роки; радіус із фізичних параметрів супутників від JPL, що це за світ — з NASA Science, посадка «Гюйгенса», його колір і як його побачити — з Вікіпедії; усе прочитано 2026-09-22",
      "triton": "положення: Нептун за Astronomy Engine (Don Cross, ліцензія MIT) плюс орбіта, підігнана до JPL Horizons і звірена з ним з відхиленням до 10 км за 2000–2050 роки; радіус із фізичних параметрів супутників від JPL, що це за світ — з NASA Science, його колір і яскравість — з Вікіпедії; усе прочитано 2026-09-22",
      "charon": "положення: Плутон за Astronomy Engine (Don Cross, ліцензія MIT) плюс орбіта, підігнана до JPL Horizons і звірена з ним з відхиленням до 1 км за 2000–2050 роки; радіус із фізичних параметрів супутників від JPL, яскравість із довідника NASA про Плутон, що це за світ і його колір — з NASA Science; усе прочитано 2026-09-22",
      "mimas": "положення: Сатурн за Astronomy Engine (Don Cross, ліцензія MIT) плюс орбіта, підігнана до JPL Horizons і звірена з ним з відхиленням до 700 км за 2000–2050 роки; радіус із фізичних параметрів супутників від JPL, альбедо з довідника NASA про супутники Сатурна, що це за світ і його колір — з NASA Science, яскравість — з Вікіпедії; усе прочитано 2026-09-22",
      "tethys": "положення: Сатурн за Astronomy Engine (Don Cross, ліцензія MIT) плюс орбіта, підігнана до JPL Horizons і звірена з ним з відхиленням до 120 км за 2000–2050 роки; радіус із фізичних параметрів супутників від JPL, альбедо з довідника NASA про супутники Сатурна, що це за світ — з NASA Science, його колір і яскравість — з Вікіпедії; усе прочитано 2026-09-22",
      "dione": "положення: Сатурн за Astronomy Engine (Don Cross, ліцензія MIT) плюс орбіта, підігнана до JPL Horizons і звірена з ним з відхиленням до 240 км за 2000–2050 роки; радіус із фізичних параметрів супутників від JPL, альбедо з довідника NASA про супутники Сатурна, його колір — з NASA Science, що це за світ і його яскравість — з Вікіпедії; усе прочитано 2026-09-22",
      "rhea": "положення: Сатурн за Astronomy Engine (Don Cross, ліцензія MIT) плюс орбіта, підігнана до JPL Horizons і звірена з ним з відхиленням до 200 км за 2000–2050 роки; радіус із фізичних параметрів супутників від JPL, альбедо з довідника NASA про супутники Сатурна, що це за світ і його колір — з NASA Science, яскравість — з Вікіпедії; усе прочитано 2026-09-22",
      "iapetus": "положення: Сатурн за Astronomy Engine (Don Cross, ліцензія MIT) плюс орбіта, підігнана до JPL Horizons і звірена з ним з відхиленням до 6 800 км за 2000–2050 роки, а це 0,19 відсотка його орбіти; радіус із фізичних параметрів супутників від JPL, обидва альбедо з довідника NASA про супутники Сатурна, що це за світ і його колір — з NASA Science, яскравість — з Вікіпедії; усе прочитано 2026-09-22",
      "miranda": "положення: Уран за Astronomy Engine (Don Cross, ліцензія MIT) плюс орбіта, підігнана до JPL Horizons і звірена з ним з відхиленням до 120 км за 2000–2050 роки; радіус із фізичних параметрів супутників від JPL, альбедо з довідника NASA про супутники Урана, що це за світ — з NASA Science, його колір і яскравість — з Вікіпедії; усе прочитано 2026-09-22",
      "ariel": "положення: Уран за Astronomy Engine (Don Cross, ліцензія MIT) плюс орбіта, підігнана до JPL Horizons і звірена з ним з відхиленням до 120 км за 2000–2050 роки; радіус із фізичних параметрів супутників від JPL, альбедо з довідника NASA про супутники Урана, що це за світ і його колір — з NASA Science, яскравість — з Вікіпедії; усе прочитано 2026-09-22",
      "umbriel": "положення: Уран за Astronomy Engine (Don Cross, ліцензія MIT) плюс орбіта, підігнана до JPL Horizons і звірена з ним з відхиленням до 410 км за 2000–2050 роки; радіус із фізичних параметрів супутників від JPL, альбедо з довідника NASA про супутники Урана, що це за світ — з NASA Science, його колір і яскравість — з Вікіпедії; усе прочитано 2026-09-22",
      "titania": "положення: Уран за Astronomy Engine (Don Cross, ліцензія MIT) плюс орбіта, підігнана до JPL Horizons і звірена з ним з відхиленням до 1 000 км за 2000–2050 роки; радіус із фізичних параметрів супутників від JPL, альбедо з довідника NASA про супутники Урана, що це за світ і його колір — з NASA Science, яскравість — з Вікіпедії; усе прочитано 2026-09-22",
      "oberon": "положення: Уран за Astronomy Engine (Don Cross, ліцензія MIT) плюс орбіта, підігнана до JPL Horizons і звірена з ним з відхиленням до 1 230 км за 2000–2050 роки; радіус із фізичних параметрів супутників від JPL, альбедо з довідника NASA про супутники Урана, що це за світ — з NASA Science, його колір і яскравість — з Вікіпедії; усе прочитано 2026-09-22"
    }
  },
  "worldView": {
    "withParent": "Диск {parent} намальовано у {n} разів ширшим, ніж він здається на небі, щоб його було легко знайти; {name} намальовано навколо в тому самому масштабі: проміжок між ним і {parent} розтягнуто так само.",
    "withParentFloor": "{name} намальовано ще більшим, інакше його не було б видно.",
    "crowded": "{name} не намальовано таким широким: на цьому небі {near} лише за {deg}° від нього, і такий диск закрив би його."
  },
  "stars": {
    "unnamed": "Зоря без назви (HYG {n})"
  },
  "systems": {
    "mercuryRing": "Орбіта Меркурія для порівняння масштабу"
  },
  "ladder": {
    "title": "Як далеко",
    "rowName": "{label}, {distance}",
    "rowNameLoading": "{label}, ще завантажується",
    "weShowTitle": "Що з відомого малює ця мапа",
    "weShowRow": "{what}: {n} з {of}",
    "edge": "Край мапи",
    "edgeHow": "летіти",
    "edgeTitle": "Один політ звідси до краю того, що малює ця мапа",
    "home": "Земля",
    "homeHow": "летіти додому",
    "homeTitle": "Один політ звідси назад до Землі",
    "flightOff": "Звідси не вийде: спершу перейдіть до Землі, Планет або Зір"
  },
  "sceneNote": {
    "refused": "Супутники не вдалося прочитати.",
    "refusedTitle": "З цього з’єднання не вдалося прочитати CelesTrak, який публікує орбіти. Місяць, планети, зорі й подорожі, яким супутники не потрібні, усе одно працюють.",
    "why": "Джерела",
    "close": "×",
    "closeTitle": "Закрити цю примітку"
  },
  "link": {
    "unknownVersion": "Це посилання зі свіжішої версії мапи. Показано типовий вигляд.",
    "unknownTrip": "Цієї подорожі на мапі вже немає. Показано типовий вигляд.",
    "unknownAt": "Цього об’єкта на мапі немає; показано типовий вигляд.",
    "finding": "Шукаємо цей об’єкт, поки завантажується його каталог…",
    "notLoaded": "Каталог не встиг завантажитися. Відкрийте посилання ще раз.",
    "tOutOfRange": "Дата поза 1700–2200 роками. Показано найближчу.",
    "unknownStage": "Мапа не може центруватися на цьому місці. Показано типовий вигляд."
  },
  "share": {
    "link": "Поділитися",
    "linkTitle": "Поділитися цим виглядом: листівка, посилання й кілька рядків тексту",
    "title": "Поділитися",
    "close": "Закрити",
    "pictureAlt": "Листівка: цей вигляд, перемальований у розмірі для друку, з підписом",
    "drawing": "Малюємо листівку…",
    "noPicture": "Листівку зараз не вдалося намалювати.",
    "withTag": "Позначка на вибраному",
    "safe": "Вигляд для комерційного використання",
    "safeNote": "Без шарів, не дозволених для комерційного використання",
    "linkLabel": "Посилання",
    "copyLink": "Скопіювати посилання",
    "textLabel": "Текст",
    "lookingUp": "Шукаємо у Вікіпедії…",
    "wikiSource": "Стаття у Вікіпедії, яку тут цитовано",
    "noWiki": "Тексту з Вікіпедії тут немає: допис коротший.",
    "attribution": "З Вікіпедії, CC BY-SA 4.0",
    "native": "Поділитися…",
    "nativeTitle": "Власне меню «Поділитися» вашого пристрою, з листівкою там, де можна додати зображення",
    "nativeFailed": "Меню не відкрилося; скопіюйте або завантажте",
    "copy": "Скопіювати текст",
    "copyTitle": "Скопіювати текст і посилання, готові до вставлення в допис",
    "copied": "Текст і посилання скопійовано",
    "linkCopied": "Посилання скопійовано",
    "copyRefused": "Копіювання не дозволено; текст виділено, скопіюйте його",
    "jpeg": "Завантажити JPEG",
    "jpegTitle": "Зберегти листівку як зображення JPEG, 6 на 4 дюйми, 300 точок на дюйм",
    "pdf": "Завантажити PDF",
    "pdfTitle": "Зберегти листівку як одну сторінку PDF, 6 на 4 дюйми, для друку",
    "email": "Ел. пошта",
    "emailTitle": "Написати лист із текстом і посиланням",
    "emailNote": "Лист не бере зображення: скористайтеся «Поділитися…» або завантажте його.",
    "networksLabel": "Опублікувати в",
    "networkTitle": "Відкрити {network} з цим дописом у новій вкладці",
    "networkLabel": "Опублікувати в {network}",
    "networks": {
      "x": "X",
      "facebook": "Facebook",
      "linkedin": "LinkedIn",
      "whatsapp": "WhatsApp",
      "telegram": "Telegram",
      "reddit": "Reddit"
    },
    "subject": "{name} на Space Radar",
    "failed": "Меню «Поділитися» зараз не вдалося відкрити",
    "mark": "spaceradar.ai",
    "photo": "Режим фото",
    "photoTitle": "Скласти знімок: усе приховано, рамка, підпис",
    "embed": "Вбудувати",
    "embedTitle": "Скопіювати код, який вставляє цей живий вигляд на вебсторінку",
    "embedCopied": "Код для вбудовування скопійовано",
    "embedRefused": "Копіювання зараз не дозволено",
    "embedFrameTitle": "{name}, наживо на Space Radar",
    "textRow": "Текст допису"
  },
  "embed": {
    "open": "Відкрити в Space Radar",
    "openTitle": "Відкрити цей вигляд на повній мапі, у новій вкладці",
    "barLabel": "Space Radar, вбудовано",
    "stationUnread": "Показано Землю: місце станції не вдалося прочитати"
  },
  "density": {
    "panelTitle": "Щільність",
    "regular": "Звичайна",
    "compact": "Компактна",
    "auto": "Автоматично",
    "autoCompact": "Зараз компактна, бо це вікно низьке.",
    "autoRegular": "Зараз звичайна; стає компактною, коли вікно заввишки 800 px або менше."
  },
  "nextList": {
    "justHappened": "Щойно сталося",
    "justHappenedTitle": "Запуски й повернення в атмосферу за останні сім днів",
    "calendar": "Календар",
    "calendarTitle": "Додати «{title}» до календаря: завантажується один файл .ics",
    "calendarSaved": "Збережено {file}",
    "calendarFailed": "Не вдалося створити файл календаря",
    "sameName": "{name} ({id})",
    "title": "Найближчим часом",
    "showAll": "Показати всі ({n})",
    "showFewer": "Показати менше",
    "now": "приблизно зараз",
    "inMinutes": "через {n} хв",
    "inHours": "через {n} год",
    "todayAt": "сьогодні о {time}",
    "tomorrowAt": "завтра о {time}",
    "launch": "{name} злітає {when}",
    "launchRough": "{name} злітає {when}, плюс-мінус: дату ще не визначено",
    "approach": "{name} пролітає повз Землю {when} на відстані {ld}× відстані до Місяця",
    "approachNoDistance": "{name} пролітає повз Землю {when}",
    "sizeM": "Завширшки {n} м",
    "sizeKm": "Завширшки {n} км",
    "sizeRangeM": "Завширшки приблизно від {lo} до {hi} м, оцінка за яскравістю",
    "sizeRangeKm": "Завширшки приблизно від {lo} до {hi} км, оцінка за яскравістю",
    "sizeMixed": "Завширшки приблизно від {lo} м до {hi} км, оцінка за яскравістю",
    "perihelion": "{name} найближче до Сонця {when}",
    "pass": "{name} пролітає над вами {when}",
    "train": "Над вами пролітає ланцюжок із {n} супутників {when}",
    "aurora": "NOAA прогнозує: {word}, з {when} (Kp {kp})",
    "auroraNow": "Триває геомагнітна буря: {word} (Kp {kp})",
    "shower": "Метеорний потік {name} має пік близько {date}: до {zhr} за годину під темним небом",
    "showerMoon": "Метеорний потік {name} має пік близько {date}: до {zhr} за годину під темним небом; тієї ночі Місяць освітлений на {pct}%",
    "showerNoMoon": "Метеорний потік {name} має пік близько {date}: до {zhr} за годину під темним небом; Місяць майже новий",
    "radiantHigh": "Звідти, де ви, його радіант найвище близько {time}",
    "radiantLow": "Звідти, де ви, його радіант усю ніч низько, тож метеорів буде набагато менше",
    "radiantNeverUp": "Звідти, де ви, його радіант тієї ночі під горизонтом",
    "eclipseKinds": {
      "total": "Повне",
      "annular": "Кільцеве",
      "partial": "Часткове",
      "hybrid": "Гібридне",
      "penumbral": "Напівтіньове"
    },
    "solarEclipseTitle": "{kind} сонячне затемнення",
    "lunarEclipseTitle": "{kind} місячне затемнення",
    "solarEclipse": "{kind} сонячне затемнення, {date}: найглибше тінь Місяця падає {where}",
    "solarEclipseGrazing": "{kind} сонячне затемнення, {date}, видно лише з далекої півночі або далекого півдня",
    "lunarEclipse": "{kind} місячне затемнення, {date}: Місяць у тіні Землі для всіх, хто його бачить",
    "lunarEclipsePenumbral": "{kind} місячне затемнення, {date}: Місяць лише трохи тьмяніє в зовнішній тіні Землі",
    "seasonTitles": {
      "march": "Березневе рівнодення",
      "june": "Червневе сонцестояння",
      "september": "Вересневе рівнодення",
      "december": "Грудневе сонцестояння"
    },
    "seasons": {
      "march": "Березневе рівнодення, {date}: день і ніч майже рівні скрізь",
      "june": "Червневе сонцестояння, {date}: на півночі найдовший день, на півдні найкоротший",
      "september": "Вересневе рівнодення, {date}: день і ніч майже рівні скрізь",
      "december": "Грудневе сонцестояння, {date}: на півдні найдовший день, на півночі найкоротший"
    },
    "solstice": "{title}, {date}",
    "equinox": "{title}, {date}",
    "eclipseNear": "біля міста {city}",
    "eclipseFrom": "приблизно за {km} км від міста {city}",
    "eclipseLocal": "Звідти, де ви: починається {begin}, найглибша фаза {peak}, закрито {pct}% Сонця, закінчується {end}",
    "eclipseLocalTotal": "Звідти, де ви: починається {begin}, повна фаза {peak}, закінчується {end}",
    "eclipseNotVisible": "Звідти, де ви, не видно",
    "eclipseBelowHorizon": "Там, де ви, Сонце під горизонтом, поки це триває",
    "classOf": {
      "launch": "План: час, на який націлився постачальник запуску; він може зсунутися",
      "approach": "Обчислено NASA JPL за виміряною орбітою астероїда",
      "perihelion": "Обчислено за опублікованою орбітою комети",
      "shower": "Звична щорічна дата; пік зсувається приблизно на добу",
      "aurora": "Прогноз NOAA, по три години",
      "auroraNow": "Виміряно NOAA за останні кілька годин",
      "pass": "Обчислено тут за елементами орбіти, виміряними {age}",
      "passNoAge": "Обчислено тут за елементами орбіти",
      "eclipse": "Обчислено тут з точністю до хвилини за рухом Сонця й Місяця",
      "season": "Обчислено тут з точністю до хвилини за положенням Сонця",
      "conjunction": "Обчислено тут для вашого місця: коли вони найближчі, поки обидва над горизонтом у темряві"
    },
    "row": {
      "conjunctionTitle": "{a} і {b}",
      "conjunction": "{when} · між ними {sep}°, {height}, напрям: {dir}",
      "conjunctionValue": "{sep}°",
      "low": "низько",
      "mid": "на півдорозі вгору",
      "high": "високо",
      "launch": "Зліт {when} · за планом",
      "launchRough": "Близько {when} · дату не визначено",
      "approach": "Повз Землю {when}",
      "approachValue": "{ld}× до Місяця",
      "approachSized": "Повз Землю {when} · {size}",
      "sizeM": "{n} м",
      "sizeKm": "{n} км",
      "sizeRangeM": "приблизно від {lo} до {hi} м",
      "sizeRangeKm": "приблизно від {lo} до {hi} км",
      "perihelion": "Найближче до Сонця {when}",
      "pass": "Над вами {when}",
      "trainTitle": "Ланцюжок Starlink із {n}",
      "auroraTitle": "Прогноз полярного сяйва",
      "auroraNowTitle": "Геомагнітна буря зараз",
      "aurora": "Прогноз NOAA, з {when}",
      "auroraNow": "Виміряно NOAA за останні години",
      "kp": "Kp {kp}",
      "showerTitle": "Метеори: {name}",
      "shower": "Пік близько {date} · до {zhr} за годину",
      "eclipse": "{date} · обчислено з точністю до хвилини",
      "eclipseHere": "{date} · звідси від {begin} до {end}",
      "eclipseNotHere": "{date} · звідси не видно"
    },
    "none": "У завантаженому нічого найближчим часом немає.",
    "notLoaded": "Не завантажено, тому не в списку: {layers}."
  },
  "groundTrack": {
    "tick": "+{n} хв",
    "label": "Стежити",
    "rideAlong": "Летіти разом",
    "rideAlongTitle": "Поставити камеру одразу позаду нього, щоб дивитися вперед уздовж його траси. Потягніть, щоб зупинити.",
    "lookBeside": "Дивитися збоку",
    "showTrack": "Показати наземний слід",
    "hideTrack": "Сховати наземний слід",
    "highNote": "Його наземний слід так високо сам не малюється: він майже не рухається.",
    "trackNote": "Лінія на глобусі — це поверхня під ним: 45 хвилин назад (пунктиром) і 90 уперед, із позначкою кожні 5 хвилин."
  },
  "spaceWeather": {
    "level": "Kp {kp}, {word}",
    "levelWithScale": "Kp {kp}, {word} ({scale})",
    "measured": "Космічна погода: {level} — виміряно {age}, {via}.",
    "forecastOnly": "Космічна погода: {level} — прогноз, а не вимірювання; {via}.",
    "stale": "Це показання старіше, ніж обіцяє NOAA; вважайте його здогадом.",
    "stormComing": "NOAA прогнозує зростання до Kp {kp}.",
    "couldNotLook": "Космічна погода: не вдалося перевірити — {why}",
    "couldNotLook0": "Космічна погода: не вдалося перевірити.",
    "justNow": "щойно",
    "currentBin": "за поточний трьохгодинний період",
    "aMinuteAgo": "хвилину тому",
    "minutesAgo": "{n} хв тому",
    "anHourAgo": "годину тому",
    "hoursAgo": "{n} год тому",
    "aDayAgo": "добу тому",
    "daysAgo": "{n} дн. тому",
    "ageUnknown": "у час, якого NOAA не вказала",
    "viaLive": "NOAA SWPC, зчитано наживо",
    "viaSnapshot": "NOAA SWPC, з нашої копії",
    "words": {
      "unknown": "немає даних",
      "quiet": "спокійно",
      "unsettled": "неспокійно",
      "active": "активно",
      "minorStorm": "слабка буря — полярне сяйво можливе далеко на півночі й півдні",
      "moderateStorm": "помірна буря — полярне сяйво ймовірне у високих широтах",
      "strongStorm": "сильна буря — полярне сяйво далеко від полюсів, супутники зсуває з курсу",
      "severeStorm": "дуже сильна буря",
      "extremeStorm": "екстремальна буря"
    }
  },
  "chooser": {
    "label": "Об’єкти під вашим пальцем",
    "hint": "Тут: {n}. Торкніться одного або неба, щоб закрити."
  },
  "card": {
    "photoCredit": "{credit} · {licence}",
    "close": "Закрити",
    "closeTitle": "Закрити цю картку (Escape)",
    "it": "Це",
    "articles": [
      "\u200b",
      "\u200b"
    ],
    "leadVerbs": [
      "—",
      "був"
    ],
    "makeCentre": "Зробити {name} центром мапи",
    "isCentre": "Це центр мапи",
    "centreShort": "Центрувати тут",
    "ownPage": "Власна сторінка",
    "ownPageTitle": "Сторінка про нього, на яку можна дати посилання, у новій вкладці",
    "isCentreShort": "Центровано тут",
    "comparisonsLabel": "Щоб відчути масштаб",
    "rightNowLabel": "Зараз",
    "seeItLabel": "Побачити звідси",
    "actionsLabel": "Що можна зробити",
    "unknownName": "Об’єкт без назви",
    "unknownKind": "{name} є на мапі, але ми не знаємо, що це за об’єкт",
    "rows": {
      "altitude": "Висота над землею",
      "speed": "Швидкість",
      "groundPoint": "Пролітає над",
      "below": "Під ним зараз",
      "fromYou": "Відстань від вас",
      "fromGuess": "Відстань від {place} — наша здогадка про ваше місце",
      "distanceFromEarth": "Відстань від Землі",
      "distanceFromSun": "Відстань від Сонця",
      "distanceToCentre": "Відстань до його центра",
      "lightLeft": "Його світло вирушило",
      "sunlight": "Зараз воно",
      "hostStar": "Його зоря",
      "across": "Поперечник",
      "mass": "Маса",
      "spin": "Один оберт триває",
      "source": "Прочитано з",
      "whySource": "Чому це відомо, прочитано з",
      "widthSource": "Ширину прочитано з",
      "distanceNote": "Приблизно така відстань",
      "objectType": "Що це",
      "constellation": "Сузір’я",
      "constellationCentre": "Його центр — у сузір’ї",
      "distanceRange": "Відстань, найкращі оцінки",
      "planetRadius": "Поперечник, у діаметрах Землі",
      "planetMass": "Маса, у масах Землі",
      "yearLength": "Один рік там",
      "found": "Відкрито",
      "catalogueCopy": "Копія з каталогу",
      "spectralType": "Тип зорі",
      "brightness": "Яскравість на вигляд",
      "luminosity": "Світність у видимому світлі",
      "starWidth": "Поперечник",
      "catalogue": "Каталог",
      "iauName": "Назва, схвалена МАС",
      "lightTime": "Час радіосигналу в один бік",
      "nextPass": "Наступний проліт над вами",
      "crew": "Людей на борту",
      "operator": "Керує",
      "launched": "Запущено",
      "ended": "Завершено",
      "pathEnds": "Його траєкторія закінчується",
      "pathBegins": "Його траєкторія починається",
      "period": "Один виток триває",
      "location": "Де він стоїть",
      "onBody": "На",
      "whenSite": "Коли",
      "onWorld": "Стоїть на",
      "orbiting": "На орбіті навколо",
      "heightAbove": "Висота над поверхнею ({world})",
      "closestApproach": "Найближче до Землі",
      "moons": "Супутники",
      "perihelion": "Найближче до Сонця",
      "magnitude": "Яскравість",
      "phase": "Фаза",
      "liftoff": "Старт",
      "pad": "Звідки",
      "destination": "Куди прямує",
      "whereabouts": "Де він",
      "lastSeen": "Востаннє відомо",
      "stormNow": "За останнім повідомленням",
      "stormWind": "Найсильніший вітер на траєкторії",
      "stormAdvisory": "Останнє повідомлення",
      "stormCentre": "Його центр",
      "stormAgency": "Повідомляє",
      "stormAlert": "Рівень тривоги GDACS"
    },
    "values": {
      "km": "{n} км",
      "kmh": "{n} км/год",
      "belowBorder": "біля кордону: {a} і {b}",
      "belowLand": "суходіл",
      "belowWater": "відкрита вода",
      "stormWind": "{n} км/год, з урахуванням прогнозу",
      "stormWindCategory": "{n} км/год, категорія {cat}, з урахуванням прогнозу",
      "stormAdvisory": "{time} UTC, {ago}",
      "stormAdvisoryDated": "{date}, {time} UTC, {ago}",
      "stormStatus": {
        "hurricane": "сила урагану",
        "typhoon": "сила тайфуну",
        "cyclone": "сила циклону",
        "storm": "тропічний шторм",
        "depression": "тропічна депресія"
      },
      "stormAlert": {
        "green": "зелений",
        "orange": "помаранчевий",
        "red": "червоний"
      },
      "launchedAgo": "{n} дн. тому, {date}",
      "au": "{n} а. о.",
      "lightYears": "{n} св. р.",
      "inSunlight": "на сонячному світлі",
      "inShadow": "у тіні Землі",
      "yearsAgo": "{n} р. тому",
      "monthsAgo": "{n} міс. тому",
      "suns": "{n}× Сонця",
      "sunsWide": "{n}× Сонця, оцінка",
      "sunsWideMeasured": "{n}× Сонця, виміряно",
      "earths": "{n}× Землі",
      "earthsWide": "{n}× ширини Землі",
      "lightYearsAbout": "близько {n} св. р.",
      "magnitudeVaries": "зоряна величина близько {n}, змінна",
      "magnitudeSpread": "зоряна величина {n}, розтягнута на {deg}° неба",
      "lightYearsRange": "від {lo} до {hi} св. р.",
      "kmRange": "від {lo} до {hi} км",
      "noMoonsKnown": "жодного відомого",
      "sunsRange": "від {lo} до {hi}× Сонця",
      "millionSuns": "{n} млн Сонць",
      "billionSuns": "{n} млрд Сонць",
      "milliseconds": "{n} мс",
      "billionYearsAgo": "{n} млрд років тому",
      "millionYearsAgo": "{n} млн років тому",
      "days": "{n} діб",
      "hours": "{n} год",
      "yearByMethod": "{year}, {method}",
      "asOf": "станом на {date}",
      "magnitude": "зоряна величина {n}",
      "lunar": "{n}× відстані до Місяця",
      "minutes": "{n} хв",
      "seconds": "{n} с",
      "degrees": "{n}°",
      "people": "{n}",
      "latLon": "{lat}, {lon}",
      "latLonOn": "{world}: {lat}, {lon}",
      "north": "{n}° пн. ш.",
      "south": "{n}° пд. ш.",
      "east": "{n}° сх. д.",
      "west": "{n}° зх. д."
    },
    "couldNotLook": "Не вдалося обчислити",
    "nobodyKnows": "Ніхто не знає",
    "wouldNeed": "Для цього знадобилося б: {wouldNeed}.",
    "endedLine": "Місію завершено {date}. Події нижче ведуть до того часу.",
    "lastOrbitLine": "Місія завершилася {date}. Карта малює останню відому орбіту, тож місце на ній приблизне.",
    "lastOrbitUnknownLine": "Місія завершилася {date}. Карта малює останню відстежену орбіту; де на ній апарат, невідомо.",
    "pathEndedLine": "Траєкторія, яку має JPL, закінчується {date}. Події нижче ведуть до того часу.",
    "pathBeginsLine": "Траєкторія, яку має JPL, починається {date}. Події нижче ведуть до того часу.",
    "elementsOutLine": "Для цієї дати положення немає: орбіта відома лише в межах приблизно місяця від {date}.",
    "notLaunchedLine": "Для цієї дати положення немає: запуск був у {year} році.",
    "actions": {
      "flyTo": "Летіти",
      "flyToTitle": "Перемістити камеру до цього об’єкта",
      "flyEnded": "Завершено {date}. Виберіть подію його місії, щоб перейти туди",
      "flyPathEnded": "Траєкторія закінчується {date}. Виберіть подію його місії, щоб перейти туди",
      "flyPathBegins": "Траєкторія починається {date}. Виберіть подію його місії, щоб перейти туди",
      "flyNowhere": "У цю мить положення цього об’єкта невідоме",
      "seeFromHere": "Побачити звідси",
      "seeFromHereTitle": "Подивитися вгору зі свого місця на Землі",
      "follow": "Стежити",
      "followTitle": "Летіти до нього й тримати його посеред кадру",
      "ride": "Летіти разом",
      "rideShort": "Разом",
      "seeShort": "Побачити",
      "postcard": "Листівка",
      "share": "Поширити"
    },
    "micro": "{klass} · {regime}",
    "microKlass": {
      "planet": "Планета",
      "moon": "Природний супутник",
      "dwarf": "Карликова планета",
      "ourStar": "Зоря",
      "exoplanet": "Екзопланета"
    },
    "regime": {
      "leo": "Низька навколоземна орбіта",
      "meo": "Середня навколоземна орбіта",
      "geo": "Геостаціонарна орбіта",
      "heo": "Висока навколоземна орбіта",
      "inner": "Внутрішня частина Сонячної системи",
      "outer": "Зовнішня частина Сонячної системи",
      "belt": "Пояс астероїдів",
      "beyondNeptune": "За Нептуном",
      "round": "Орбіта: {world}",
      "passing": "Проліт: {world}",
      "inCon": "У сузір’ї {con}",
      "onWorld": "Поверхня: {world}",
      "centre": "Центр Сонячної системи",
      "nearby": "Серед найближчих"
    },
    "hero": {
      "label": "У трьох числах",
      "missing": "—",
      "million": "млн {u}",
      "billion": "млрд {u}",
      "captions": {
        "altitude": "{u} над землею",
        "away": "{u} від нас",
        "toCentre": "{u} до його центра",
        "speed": "{u}",
        "period": "{u} на виток",
        "distanceFromSun": "{u} від Сонця",
        "distanceFromEarth": "{u} від Землі",
        "lightTime": "{u} в один бік",
        "spin": "{u} на один оберт",
        "yearLength": "{u} на оберт навколо Сонця",
        "brightness": "зоряна величина",
        "spectralType": "клас зорі",
        "across": "{u} завширшки",
        "lightLeft": "{u} від нас",
        "launched": "діб у космосі",
        "fromYou": "{u} від вас",
        "heightAbove": "{u} над поверхнею",
        "yearLong": "{u} на оберт навколо Сонця, земних років: {y}",
        "lightFromSun": "{u}, за які його світло доходить до нас",
        "planetRadius": "{u} завширшки",
        "planetMass": "{u} за масою",
        "mass": "маса в {u}",
        "other": "{u}"
      },
      "starClass": {
        "line": "{size}, колір: {temp}",
        "temp": { "O": "синій", "B": "блакитно-білий", "A": "білий", "F": "жовто-білий", "G": "жовтий", "K": "помаранчевий", "M": "червоний" },
        "size": { "V": "зоря середнього віку", "IV": "субгігант", "III": "гігант", "II": "яскравий гігант", "I": "надгігант", "VI": "субкарлик", "none": "зоря" },
        "brownDwarf": "коричневий карлик",
        "whiteDwarf": "білий карлик",
      },
      "units": {
        "minutes": "хв",
        "hours": "год",
        "days": "діб",
        "seconds": "с",
        "milliseconds": "мс",
        "astronomical units": "а. о.",
        "light-years": "св. р.",
        "years ago": "св. р.",
        "million years ago": "млн св. р.",
        "billion years ago": "млрд св. р.",
        "months ago": "св. міс."
      }
    },
    "sections": {
      "label": "Більше про нього",
      "see": "Коли його видно",
      "path": "Його траєкторія",
      "aboard": "Хто на борту",
      "ridingOn": "На чому він летить",
      "about": "Про нього",
      "sources": "Джерела цього запису",
      "placeGuessed": "місце вгадано",
      "needsPlace": "потрібне ваше місце",
      "passAt": "{time} UTC"
    }
  },
  "sun": {
    "spots": "Намальовано груп сонячних плям: {n}. Їх узято зі списку NOAA на {date}: кожну — як одну круглу пляму на повідомленому місці й повідомленого розміру, перенесену обертанням Сонця відтоді.",
    "spotsOne": "Намальовано одну групу сонячних плям зі списку NOAA на {date}: як одну круглу пляму на повідомленому місці й повідомленого розміру, перенесену обертанням Сонця відтоді.",
    "spotsPaired": "Намальовано груп сонячних плям: {n}. Їх узято зі списку NOAA на {date} і перенесено обертанням Сонця відтоді. Груп із кількома плямами: {pairs}; їх намальовано як головну пляму на заході й хвостову на сході, а проміжок між ними та поділ площі між двома ілюстративні. Решту намальовано як одну круглу пляму.",
    "spotsPairedOne": "Намальовано одну групу сонячних плям зі списку NOAA на {date}, перенесену обертанням Сонця відтоді: як головну пляму на заході й хвостову на сході. Проміжок між ними та поділ площі між двома ілюстративні.",
    "regionsCredit": "Сьогоднішні групи сонячних плям: NOAA Space Weather Prediction Center, зведення сонячних областей",
    "flaresCredit": "Сонячні спалахи: NOAA Space Weather Prediction Center, відредагований список подій",
    "cmeCredit": "Корональні викиди маси: NASA DONKI (Moon to Mars Space Weather Analysis Office і CCMC)"
  },
  "clouds": {
    "live": "Хмари: зафіксовано {when}, {ago}, в інфрачервоному світлі супутниками {satellites} через NASA GIBS. Найхолодніші верхівки, де грози, намальовано вищими й біліше за решту. Над Європою, Африкою, Індійським океаном і полюсами, яких жоден із цих супутників не бачить, хмари ілюстративні.",
    "at": "о {time} UTC",
    "between": "між {from} і {to} UTC",
    "atDated": "{date} о {time} UTC",
    "betweenDated": "{date} між {from} і {to} UTC",
    "clockElsewhere": " Годинник показує {time} UTC, {date}; хмари залишаються такими, якими їх бачив той знімок.",
    "and": " і ",
    "illustrative": "Хмари: ілюстративні. Це один знімок дня в минулому, що повільно дрейфує; це не сьогоднішня погода.",
    "illustrativeSaveData": "Хмари: ілюстративні. Сьогоднішні супутникові знімки не завантажуються на з’єднанні, що економить трафік.",
    "illustrativeScrubbed": "Хмари: ілюстративні, бо годинник більш ніж на 12 годин віддалений від останнього супутникового знімка, {date} о {time} UTC.",
    "gibsAcknowledgement": "Ми використовуємо зображення від сервісів NASA Global Imagery Browse Services (GIBS), що є частиною NASA Earth Science Data and Information System (ESDIS), і дякуємо за них.",
    "satelliteCredit": "Живі хмари: інфрачервоні знімки GOES-East і GOES-West, NOAA; інфрачервоні знімки Himawari, Японське метеорологічне агентство (JMA)."
  },
  "aurora": {
    "live": "Полярне сяйво: де його очікує модель OVATION від NOAA протягом наступної години (прогноз на {time} UTC, зроблений {ago}), а не фотографія. Тонкі складки в ньому намальовано.",
    "liveNoFolds": "Полярне сяйво: де його очікує модель OVATION від NOAA протягом наступної години (прогноз на {time} UTC, зроблений {ago}), а не фотографія.",
    "waiting": "Полярне сяйво: прогноз NOAA ще не надійшов.",
    "failed": "Полярне сяйво: прогноз NOAA зараз не вдалося прочитати, тому нічого не намальовано.",
    "far": "Полярне сяйво: не намальовано, бо годинник більш ніж на три години віддалений від останнього прогнозу NOAA.",
    "saveData": "Полярне сяйво: прогноз NOAA не завантажується на з’єднанні, що економить трафік.",
    "switchedOff": "Полярне сяйво: вимкнено в шарах.",
    "credit": "Полярне сяйво: прогноз за моделлю OVATION Prime від NOAA Space Weather Prediction Center (суспільне надбання).",
    "rightNow": "Полярне сяйво ймовірне біля полюсів",
    "rightNowReach": "Полярне сяйво ймовірне аж до широти {lat}°",
    "rightNowValue": "Kp {kp}",
    "showMe": "Летіти до полярного сяйва на нічному боці"
  },
  "weather": {
    "lightning": {
      "live": "Блискавки: ударів на хвилину — близько {n} там, куди сягає мапа NOAA, тобто в Америці й над Тихим океаном (її підрахунок до {time}, {ago}). Де саме й як часто — виміряно; мить кожного спалаху намальована, і більшою, ніж насправді.",
      "quiet": "Блискавки: майже немає там, куди сягає мапа NOAA, тобто в Америці й над Тихим океаном (її підрахунок до {time}, {ago}).",
      "waiting": "Блискавки: мапа NOAA ще не надійшла.",
      "failed": "Блискавки: мапу NOAA зараз не вдалося прочитати, тому нічого не намальовано.",
      "away": "Блискавки: не намальовано, бо годинник більш ніж на годину віддалений від останньої мапи NOAA.",
      "off": "Блискавки: не завантажуються на цьому пристрої чи з’єднанні.",
      "reducedMotion": "Блискавки: не намальовано, бо цей пристрій просить менше руху.",
      "switchedOff": "Блискавки: вимкнено в шарах.",
      "credit": "Блискавки: щільність ударів із NOAA nowCOAST, яку створив Центр прогнозування океану NWS за наземними мережами NLDN і GLD360 (суспільне надбання)."
    },
    "worlds": {
      "jupiter": "Погода: смуги ковзають одна повз одну зі швидкістю вітру, виміряною з Hubble, а Велика червона пляма обертається. Змодельований рух: жодної хмари не намальовано там, де вона є сьогодні.",
      "saturn": "Погода: смуги рухаються зі швидкістю вітру, яку виміряв Cassini. Змодельований рух, а не сьогоднішні хмари. Шестикутник на північному полюсі намальовано на його виміряному місці; його вигляд ілюстративний.",
      "venus": "Погода: хмарний покрив обертається приблизно за чотири доби, як виміряв Venus Express, у шістдесят разів швидше за поверхню. Змодельований рух, а не сьогоднішні хмари.",
      "uranus": "Погода: повітря дрейфує навколо зі швидкістю вітру, виміряною з Keck і Gemini. Змодельований рух, а не сьогоднішні хмари.",
      "neptune": "Погода: повітря мчить навколо зі швидкістю вітру, яку виміряв Voyager 2, — найбільшою на будь-якій планеті. Змодельований рух, а не сьогоднішні хмари.",
      "mars": "Погода: на Марсі зараз {season}. Полярні шапки з інею й пил у повітрі, оптична товща близько {tau}, — це те, що зазвичай приносить цей сезон: сезонне й ілюстративне, а не сьогоднішня погода.",
      "titan": "Погода: світлі смуги на півночі позначають метанові хмари, які телескопи Webb і Keck побачили там у листопаді 2022 і липні 2023 року. Ілюстративно: де хмари Титана сьогодні, невідомо."
    },
    "also": {
      "venus": "Оку Венера майже однорідна, так її й малюють; смуг і літери Y з ультрафіолету немає, а слабкі смуги ілюстративні. Про блискавки на Венері повідомлялося, і суперечки тривають; жодної не намальовано.",
      "uranus": "Яскрава шапка над північним полюсом справжня: її яскравість і колір, широта за широтою, узято з мапи Hubble за жовтень 2025 року, і Hubble рік за роком бачить, як вона яскравішає в міру наближення північного літа 2028 року.",
      "neptune": "Темний овал на мапі художника — Велика темна пляма Voyager 2 у 1989 році, якої вже не було у 1994-му: ілюстративна, у вигляді «Виміряний» не намальована. У вигляді «Кіно» метанові перисті хмари відкидають тіні, намальовані в шість разів ширшими й вищими, ніж виміряно; кожна смуга — наша."
    },
    "flashes": {
      "jupiter": "На нічному боці рідкісні спалахи позначають блискавки, які знайшов Juno, здебільшого далеко на півночі: широти виміряно, кожен спалах ілюстративний і намальований більшим, ніж насправді.",
      "saturn": "На нічному боці рідкісні спалахи на 36 градусах південної широти позначають блискавки, які Cassini сфотографував там у 2009 році: ілюстративно й більшими, ніж насправді; зараз за ними ніхто не стежить."
    },
    "seasons": [
      "північна весна",
      "північне літо",
      "північна осінь",
      "північна зима"
    ]
  },
  "drawing": {
    "orbitLine": "Лінія — це один виток уперед, обчислений за тими самими елементами, що й крапка.",
    "orbitLineYear": "Лінія — це наступний рік його шляху, обчислений за тими самими елементами, що й крапка.",
    "orbitLineWhole": "Лінія — це вся його орбіта навколо Сонця, обчислена за тими самими елементами, що й крапка.",
    "orbitLinePassage": "Лінія — це його єдиний проліт крізь Сонячну систему, досередини й назовні, обчислений за тими самими елементами, що й крапка.",
    "variant": "намальовано за опублікованими розмірами для {name}",
    "family": "намальовано як {name} — форма й висота родини, а не саме цієї версії",
    "generic": "намальовано як типова ракета; розмірів для {name} у нас немає",
    "genericUnnamed": "намальовано як типова ракета; розмірів для цього носія у нас немає",
    "disputed": "джерела розходяться щодо його висоти ({disputed})",
    "objectVariant": "намальовано за опублікованими розмірами для {name}",
    "objectModel": "намальовано за опублікованою моделлю {name}",
    "padEmpty": "стартовий майданчик — виміряне місце; {name} намальовано на ньому лише навколо перелічених запусків",
    "objectMapped": {
      "dawn": "його поверхня — чорно-білий мозаїчний знімок апарата Dawn, підфарбований обраним нами сірим; тіні в його кратерах — ті, які сфотографував Dawn, і вони тут не рухаються разом із Сонцем"
    },
    "objectFamily": "намальовано як {name} — як приклад такого роду, а не саме цей об’єкт",
    // b200-m2-buses: begin
    "objectBus": "Платформа: {bus} ({source}). Намальовано із платформою-замінником.",
    // b200-m2-buses: end
    "objectOwn": "намальовано як {name}",
    "objectMade": {
      "images": "форму побудовано за фотографіями; пропорції наближені",
      "render": "форму побудовано за художнім зображенням; пропорції наближені",
      "dimensions": "форму побудовано за опублікованими розмірами й знімками; деталі спрощено",
      // b200-m4-buses: begin -- a geostationary bus built here from published sizes and the maker's renders (registry/geo-buses.yaml `made: renders`), machine-drafted
      "renders": "форму побудовано за опублікованими розмірами й зображеннями виробника; деталі оцінено",
      // b200-m4-buses: end
      // models-milcom-7: an illustrative form of ours (registry kind: illustrative, origin: built; data/familyroutes.js made 'form', always generic)
      "form": "умовна форма; жодного зображення цього апарата не оприлюднено"
    },
    "objectWas": {
      "hitomi": "показано цілим, яким його запустили в лютому 2016 року; через п’ять тижнів він розпався, і тут відстежується його головний корпус без сонячних панелей",
      "envisat": "показано стійким, з приладами до Землі, яким він літав, поки працював; з 2012 року він мертвий, і ніхто ним не керує",
      "ers1": "показано стійким, з приладами до Землі, яким він літав, поки працював; його місія завершилася в 2000 році, і ніхто ним не керує"
    },
    "sitePlace": "зблизька і вдень земля навколо (майданчик або бетон стартового стола, дорога, пагорби) намальована умовно: це такий самий тип місцевості, а не знімок цього місця",
    "attitude": {
      "lead": "куди він спрямований — модель, а не вимірювання: {rule}",
      "rules": {
        "nadir": "одним боком до світу під ним, сонячні панелі повернуті до Сонця",
        "geo": "одним боком до Землі, сонячні панелі витягнуті з півночі на південь",
        "lvlh": "увесь оберт тим самим боком донизу і тим самим кінцем уперед",
        "sun": "одним боком до Сонця, дивиться в одну точку неба",
        "earth": "антена спрямована на Землю",
        "spin": "антена спрямована на Землю, апарат обертається навколо цієї осі"
      }
    },
    "objectGeneric": "намальовано як типовий об’єкт; форми {name} у нас немає",
    "classShape": {
      "satellite": "типовий супутник",
      "station": "типова космічна станція",
      "debris": "уламок",
      "rocket": "типова ракета",
      "probe": "типовий зонд",
      "telescope": "типовий телескоп",
      "asteroid": "типовий астероїд",
      "dwarf": "проста кругла куля його виміряного розміру",
      "comet": "типова комета",
      "site": "типове наземне місце",
      "star": "точка світла, розмір якої залежить від того, яким яскравим воно здається звідти, де ви",
      "exoplanet": "позначка біля його зорі — сама орбіта надто мала, щоб її намалювати",
      "dso": "м’яке сяйво, типове для об’єктів його роду, на виміряній відстані, такої ширини, яку воно має за виміром; візерунок у ньому ілюстративний, а справжню форму не намальовано",
      "exotic": "кільце на виміряній відстані; чорна діра не має форми, яку можна намалювати, а пульсар надто малий",
      "exoticStar": "кільце на виміряній відстані; сама зоря в цьому масштабі — точка"
    },
    "storm": "намальовано як позначку в його центрі; сам шторм — це хмара навколо неї",
    "feature": "назване місце: тут нічого не намальовано, крім позначки в його центрі, поставленої за наведеним довідником; ґрунт під нею — це сама мапа",
    "markOnly": "позначка на його місці; там немає чого малювати",
    "noPlace": "не намальовано: немає його місця, яке можна було б позначити",
    "shower": "назва в точці, з якої нібито летять його метеори, на вигляді неба поблизу піку; це напрям, а не місце в космосі",
    "objectSpin": {
      "spin": "він обертається навколо свого виміряного полюса з виміряною швидкістю; яким боком він зараз повернений до Сонця, не є прогнозом",
      "pair": "обидва обертаються навколо своїх виміряних полюсів із виміряною швидкістю, а Діморфос обертається на відстані й за період, виміряні після удару DART; де він на цій орбіті, ілюстративно",
      "comet": "він обертається навколо свого виміряного полюса зі швидкістю, виміряною в 2014 році, яку Сонце з кожним проходом змінювало на хвилини; яким боком він зараз повернений до Сонця, не є прогнозом",
      "still": "його намальовано в орієнтації його радарної моделі, і тут він не обертається: модель не вказує, куди спрямована його вісь обертання",
      "moonSpin": "вона завжди повернута до Сатурна однією стороною й робить один оберт за виток навколо полюса, який дають для неї сталі МАС; яка сторона дивиться на камеру в цю мить, визначає ця формула, це не прогноз",
      "moonStill": "вона намальована в орієнтації своєї моделі й тут не обертається: у сталих, які читає цей застосунок, для неї немає стійкого полюса й швидкості обертання"
    },
    "objectSeen": { "osirisrex": "форма — від OSIRIS-REx, за вимірюваннями його лазерного висотоміра по всій поверхні; валуни й екваторіальний гребінь виміряні",
      "donj": "форму побудовано за знімками Lucy методом стереофотограмметрії та підгонкою обрису; бік, якого Lucy не бачив, — це результат підгонки",
      "arrokoth": "знімки New Horizons охоплюють бік, повз який він пролетів; другий бік виведено, а не сфотографовано, а колір — це його мапа альбедо в червоному відтінку",
      "radar": "форму побудовано за радіолокаційними відлуннями, а не за знімками: його обрис виміряно, а найдрібніші деталі — ні",
      "comet": "це форма за Rosetta, більш ніж із 20 000 знімків за два роки, і вся поверхня охоплена",
      "cassini": "форму побудовано за знімками Cassini, і похибка зазвичай значно менша за пів кілометра; те, чого Cassini не бачив, узято з підгонки, не сфотографовано"
    },
    "objectRelief": "модель спрощено, а дрібний рельєф на ній — із повної моделі, запечений у поверхню",
    "worldFlat": "намальовано як просту кулю: мапи поверхні {name} тут немає, а його єдиний колір обрано за опублікованими описами, а не виміряно",
    "worldFlatIrregular": "намальовано як просту кулю розміром із його середній радіус: мапи поверхні {name} тут немає, його єдиний колір обрано за опублікованими описами, а не виміряно, а {name} насправді — бугриста брила, справжню форму якої не намальовано",
    "worldFlatShaped": "намальовано у виміряній формі й одним кольором: мапи поверхні {name} тут немає, а колір обрано за опублікованими описами, а не виміряно",
    "worldShaped": "намальовано у виміряній формі",
    "worldMap": {
      "tinted": "його поверхня — чорно-білий мозаїчний знімок, підфарбований кольором, обраним за опублікованими описами",
      "toned": "його кольори взято зі знімків в інфрачервоному, зеленому й ультрафіолетовому світлі та наближено до того, що побачило б око",
      "redblue": "його кольори взято з червоних і синіх знімків New Horizons, із зеленим посередині між ними та кольором, посиленим у півтора раза; ділянки, сфотографовані лише чорно-білими, мають середній колір мапи",
      "enhanced": "його кольори — ті, що опублікувала NASA, складені з трьох кольорових фільтрів New Horizons, жоден із яких не зелений: це посилений колір, сильніший за те, що побачило б око, і не такий самий",
      "balanced": "його кольори взято зі знімків у помаранчевому, зеленому й синьому світлі, збалансовано до опублікованого кольору та наближено до того, що побачило б око",
      "infrared": "його поверхня — мапа в ближньому інфрачервоному світлі, зроблена крізь серпанок, підфарбована й пом’якшена; у видимому світлі серпанок ховає поверхню",
      "natural": "його кольори — природні, з червоного й синього світла, яке виміряла кольорова камера New Horizons, а зелений, для якого фільтра не було, оцінено між ними й посилено у два з половиною раза проти власного кольору камери, як його показують природнокольорові знімки NASA",
      "matched": "його кольори починаються з червоного й синього світла, яке виміряла кольорова камера New Horizons, із зеленим, для якого фільтра не було й який оцінено між ними, а потім відтінок за відтінком підганяються до власного кольорового знімка NASA цього боку (PIA19952): сильніші за кольори камери, як NASA їх опублікувала"
    },
    "worldCoverage": {
      "miranda": "сфотографовано лише південну половину, апаратом Voyager 2 у 1986 році; решту залишено однорідною, а не вгадано",
      "ariel": "сфотографовано лише південну половину, апаратом Voyager 2 у 1986 році; решту залишено однорідною, а не вгадано",
      "umbriel": "сфотографовано лише південну половину, апаратом Voyager 2 у 1986 році; решту залишено однорідною, а не вгадано",
      "titania": "сфотографовано лише південну половину, апаратом Voyager 2 у 1986 році; решту залишено однорідною, а не вгадано",
      "oberon": "сфотографовано лише південну половину, апаратом Voyager 2 у 1986 році; решту залишено однорідною, а не вгадано",
      "triton": "Voyager 2 сфотографував частину його поверхні в 1989 році; решту залишено однорідною, а не вгадано",
      "pluto": "крайній південь був у зимовій темряві, коли New Horizons пролітав у 2015 році: намальована там поверхня змодельована — ледь помітна текстура в кольорах землі над нею, а не фотографія",
      "charon": "крайній південь був у зимовій темряві, коли New Horizons пролітав у 2015 році: намальована там поверхня змодельована — ледь помітна текстура в кольорах землі над нею, а не фотографія"
    },
    "worldLit": "освітлено так, як його показала б камера, налаштована на його власне сонячне світло",
    "worldLight": "здалеку це світло з обчисленою яскравістю: сяйво — те, як камера записує точку, надто яскраву, щоб її розрізнити",
    "exoticDeparture": {
      "pulseSlowed": "його блимання намальовано в {n} разів повільнішим за обертання, щоб око могло за ним стежити",
      "pulseTrue": "його блимання намальовано з тією швидкістю, з якою він обертається",
      "beams": "два вузькі промені обертаються з кожним обертом, як у маяка: їхня форма, ширина й нахил — ілюстрація",
      "beamsAxis": "два вузькі промені обертаються навколо його осі обертання, напрям якої виміряно за кільцем рентгенівського світла навколо нього (Ng і Romani 2008); їхня ширина й нахил до цієї осі — ілюстрація",
      "portrait": "поки ця картка відкрита, на його місці намальовано його модель, набагато більшу, ніж він виглядав би звідси: тінь і світло, викривлені навколо нього так, як цього вимагає його маса, диск змодельовано",
      "sstars": "зорі, що обертаються навколо нього, малюються на своїх виміряних орбітах, коли підлітаєте до нього приблизно на світловий рік: 39 з них (S2 за підгонкою GRAVITY, решта за Ґіллессеном та ін., 2017), кожна там, де її ставить годинник на її орбіті; їхні розміри й кольори ілюстративні, а зображення діри поступається їм місцем"
    },
    "worldDeparture": {
      "earth": "на більшому екрані його гори взято з висот NOAA ETOPO 2022 і намальовано в {relief} разів крутішими, ніж вони є, щоб низьке Сонце їх показувало; сяйво повітря навколо його краю намальовано в {air} разів вищим, ніж повітря є; з низької орбіти на більшому екрані його хмари здіймаються до обрію й під низьким Сонцем, намальовані в {clouds} разів товщими, ніж вони є, щоб було видно їхній нахил, довгі тіні й останнє світло на верхівках (у справжню товщину — у вигляді «Виміряний»), а висоту кожної верхівки взято з її виміряної температури там, де сьогоднішній знімок охоплює, і з яскравості хмарної мапи в інших місцях",
      "mercury": "на більшому екрані його рельєф узято з моделі висот MESSENGER і намальовано в {steep} разів крутішим, ніж виміряно, щоб краї кратерів ловили світло",
      "pluto": "його світлу й темну поверхню намальовано з контрастом у {plutoContrast} разів більшим, ніж на знімку камери, ближчим до виміряних альбедо; бік, який New Horizons бачив лише здалеку, пом’якшено до його власної різкості; на більшому екрані його рельєф узято зі стереовисот New Horizons, де вони є, і намальовано в {plutoSteep} разів крутішим, ніж виміряно; тонкий синій серпанок на його краю намальовано як сяйво, найяскравіше проти Сонця, силу якого обрано",
      "mars": "на більшому екрані його рельєф узято з висот, які виміряв лазерний висотомір Mars Global Surveyor, і намальовано в {mola} разів крутішим і вищим, ніж вони є, щоб низьке Сонце їх показувало: тіні від Олімпу й стін каньйону в стільки ж разів задовгі.",
      "venus": "сяйво навколо його краю й за його денним боком позначає глибокий серпанок; наскільки він товстий і як далеко сягає, намальовано ілюстративно; хмари намальовано так, як їх бачить око, — блідо-кремовий диск зі смугами, контраст яких дорівнює контрасту вихідної мапи художника, помноженому на {uv}, в обох виглядах; де лежать слабкі смуги, ілюстративно, а виразні смуги й літеру Y, які бачать ультрафіолетові камери, не намальовано; його поверхню, виміряну радаром, показано рельєфом за висотоміром Magellan, у {ground} разів крутішим і вищим, ніж виміряно",
      "neptune": "у вигляді «Кіно» п’ять дуг його зовнішнього кільця намальовано такими, якими їх бачив Voyager 2 у 1989 році, і вони обертаються з виміряною швидкістю; де вони на кільці сьогодні, не обчислено, а дві з них відтоді згасли або зсунулися",
      "saturn": "його смуги намальовано з контрастом у {contrast} разів більшим, ніж у його мапі, це наше коригування; «Яким його бачив Hubble» не коригується; на більшому екрані й зблизька кільцеві смужки й проміжки в його кільцях — там, де їх виміряв Cassini крізь світло зорі у 2008 році, накладені на мапу, а у вигляді «Кіно» ще ближче намальовано мерехтіння зерен; у межах кількох кілометрів від кілець на більшому екрані, у вигляді «Кіно», їхні найбільші частинки завширшки від двох до п’яти метрів намальовано кулями з льоду: скільки їх і які вони великі, випливає з виміряного розподілу розмірів і оптичної товщі кілець, але де кожна з них і де згустки в кільці A, ілюстративно, і їх намальовано нерухомими, ніби ви летите разом із ними",
      "titan": "трохи вище його серпанку, на висоті близько 500 км, намальовано тонкий відокремлений шар серпанку там, де Cassini бачив його у 2005–2007 роках; він опустився й згас у наступні роки, і де він зараз, невідомо"
    },
    "worldEarthshine": "його темний бік світиться попелястим сяйвом — власним світлом Землі, намальованим у {n} разів яскравішим, ніж його вловила б камера, приблизно так, як його бачить око",
    "worldAir": "його повітря намальовано в {n} разів товщим, ніж воно є, щоб воно було видно в такому розмірі, а колір його серпанку ілюстративний",
    "worldAirTrue": "його серпанок намальовано на виміряній висоті, а його колір ілюстративний",
    "worldRings": "його кільця на виміряних відстанях, намальовані в {w} разів ширшими й набагато яскравішими, ніж вони є, щоб їх було видно: справжні — це нитки, темні, як вугілля, і на темному небі їх майже не було б видно",
    "worldRingsDense": "його кільця на виміряних відстанях, намальовані в {w} разів ширшими, в {d} разів непрозорішими й набагато яскравішими, ніж вони є, щоб їх було видно: справжні — це слабкі нитки, темні, як вугілля, і на темному небі їх майже не було б видно",
    "worldSun": "його намальовано білим, як бачить око, а не помаранчевим, у який його фарбують багато фотографій: мапа — видавця, приведена до білого, лише з ледь помітною рябістю; зблизька його край темнішає й червоніє так, як це має робити за моделлю його атмосфери; зернистість позначає його киплячу поверхню: її комірки народжуються, яскравішають і згасають, як справжні гранули, намальовані грубішими, ніж вони є (зблизька до справжнього розміру), і набагато швидшими, а яскрава сітка ближче до краю ілюстративна; зовсім зблизька сфотографована мапа поступається місцем намальованій поверхні, яка теж ілюстративна; корона ілюстративна й намальована набагато яскравішою, ніж вона є, щоб її було видно; петлі й живоплоти на краю стоять там, де за даними NOAA активні області біля лімба, а їхні форми й висоти ілюстративні; зорі поруч вицвілі, бо його сяйво ховає їх від будь-якої камери",
    "worldMosaic": "Під камерою зараз: {title}, намальовано тут приблизно по {res} на піксель.",
    "worldMosaicDetail": "Під камерою зараз: {title}, що уточнює кольорову мапу приблизно по {res} на піксель.",
    "worldRelief": "Його рельєф узято з {title}: малюнок схилів під одним нерухомим світлом. Схили вздовж цього світла освітлено знову Сонцем там, де воно зараз, у {n} разів крутішими, ніж виміряно; схили впоперек нього не намальовано.",
    "worldReliefTrue": "Його рельєф узято з {title}: малюнок схилів під одним нерухомим світлом. Схили вздовж цього світла освітлено знову Сонцем там, де воно зараз; схили впоперек нього не намальовано.",
    "worldReliefBaked": "Його пагорби затінено в цій мапі під нерухомим світлом, а не Сонцем там, де воно зараз.",
    "mount": "те, де ми його чіпляємо на моделі, — наше власне розташування, і його намальовано набагато більшим, ніж він є: у справжньому розмірі він був би замалий, щоб його побачити"
  },
  "padDrawing": {
    "padNight": "уночі вона стоїть у темряві, тому «Летіти» показує всю Землю і межу дня, а не ракету зблизька. Справжній стартовий стіл освітлено прожекторами; тут намальовано лише сонячне світло, а «Підсвітити» показує модель з нашою лампою"
  },
  "trip": {
    "notEnoughStops": "Зупинок цієї подорожі, які зараз можна знайти: {count}; потрібно щонайменше {min}.",
    "heldBody": "Цього об’єкта зараз не вдалося знайти. Усе інше в подорожі працює.",
    "heldTitle": "Не вдалося знайти цей об’єкт",
    "stopOf": "зупинка {n} з {count}",
    "planning": "З’ясовуємо, що можна показати…",
    "shape": "Зупинок: {count} · {mins} хв",
    "shapeOneMinute": "Зупинок: {count} · 1 хв",
    "startTitle": "Пролетіти цю подорож",
    "nextEventLine": "Далі: {date}",
    "introStart": "Почати",
    "introSkip": "Не зараз",
    "introMicro": "Подорож із гідом",
    "stopsLabel": "Зупинки",
    "startAtTitle": "Почати подорож із зупинки {n}",
    "droppedOne": "Одну зупинку сьогодні показати не можна, її не враховано вище.",
    "droppedMany": "Зупинок, які сьогодні показати не можна й які не враховано вище: {n}.",
    "clockClamped": "Для цієї подорожі час повернено до звичайної швидкості.",
    "clockMoves": "Ця подорож переставляє годинник. Коли ви вийдете, його повернуть назад.",
    "clockRestored": "Коли ви вийдете, годинник повернеться туди, де був.",
    "stopTimeNow": "Показано зараз",
    "stopTimeAt": "Показано: {when}",
    "stopTimeRate": "Показано: {when}, час іде так: {rate}",
    "stopTimePaused": "Показано: {when}, час стоїть, поки подорож на паузі",
    "shownAtUtc": "{when} UTC",
    "eclipseLine": "Тінь обчислено за положеннями Місяця й Сонця; час — з Astronomy Engine, з точністю до хвилини. Тонкі лінії й бліда смуга позначають краї тіні та шлях її ядра: це лінії на мапі, а не світло.",
    "eclipseLineLatched": "Тінь на цьому пристрої не малюється; час правильний.",
    "eclipseColour": "Колір ілюстративний; тінь обчислена.",
    "orbitsLine": "Планети намальовано крапками, більшими, ніж вони є; їхні місця й шляхи обчислено.",
    "moonPathLine": "Землю й Місяць намальовано крапками, більшими, ніж вони є, кожну освітлену з боку, повернутого до Сонця. Місце Місяця та його шлях обчислено.",
    "systemLine": "Розміри й орбіти — з NASA Exoplanet Archive; кольори і нахил орбіт ілюстративні.",
    "systemLineGuessed": "Розміри й орбіти — з NASA Exoplanet Archive; кольори, місця планет на їхніх орбітах і нахил орбіт ілюстративні.",
    "systemPhaseUnknown": ", місця планет на їхніх орбітах",
    "rateWords": {
      "10": "у десять разів швидше, ніж у житті",
      "60": "хвилина за секунду",
      "600": "десять хвилин за секунду",
      "3600": "година за секунду",
      "36000": "десять годин за секунду",
      "525600": "доба за одну шосту секунди"
    },
    "rateGeneric": "у {n} разів швидше, ніж у житті",
    "yourPlace": "Ваше місце",
    "observerSet": "Ваше місце: {place}, задане вами.",
    "observerDevice": "Ваше місце: поблизу того, де вас бачить пристрій.",
    "observerGuess": "Ваше місце — здогадка за часовим поясом вашого годинника: {place}. Вкажіть точніше в розділі «Де ви».",
    "needsPlace": "Потрібне місце. Спершу вкажіть, де ви.",
    "early": "Ранній доступ для Pro до {date}, потім безкоштовно для всіх.",
    "stationFromYou": "Зараз вона за {km} км від вас.",
    "drawnAtClassSize": "Модель намальовано завширшки {px} пікселів незалежно від відстані; справжня станція була б яскравою крапкою.",
    "passNight": "Під час цього прольоту вона освітлена Сонцем на темному небі: ви могли б її побачити, якщо дозволить погода.",
    "passDay": "Цей проліт ви не побачили б: ваше небо надто світле, або станція в тіні Землі.",
    "lookMoonUp": "Місяць освітлений на {pct}%, {alt}, напрям: {az}.",
    "lookMoonDown": "Цієї години Місяць під вашим горизонтом. Він зійде о {time}.",
    "lookMoonDownNoRise": "Цієї години Місяць під вашим горизонтом.",
    "lookWorldUp": "{name}: {alt}, напрям: {az}.",
    "lookWorldDown": "Цієї години {name} під вашим горизонтом.",
    "lookPlanet": "Найяскравіша планета на небі цієї години — {name}: {alt}, напрям: {az}.",
    "lookNoPlanet": "Цієї години на небі немає планет, які можна побачити оком. Камеру спрямовано туди, де вони пройдуть.",
    "lookStar": "Найяскравіша зоря на небі цієї години — {name}: {alt}, напрям: {az}.",
    "lookFigure": "Найкраще видно цієї години: {name}, {alt}, напрям: {az}.",
    "lookNoFigure": "Жодне з відомих сузір’їв цієї години не розташоване вдало.",
    "lookNoPass": "Протягом наступного тижня проліт станції над вашим місцем не знайдено.",
    "lookDaylight": "Цієї години ваше небо не темне, тож виокремлювати поки що нічого.",
    "lookMilkyWay": "Камеру спрямовано на Чумацький Шлях там, де він проходить через {name}: {alt}, напрям: {az}. Три неба — це модель середньої ясної ночі.",
    "lookNoMilkyWay": "Цієї години Чумацький Шлях низько над вашим горизонтом, тож камеру спрямовано високо в небо.",
    "lookShower": "Наступний потік — {name}, найкраще видно близько {date}.",
    "lookShowerUp": "Цієї години його радіант: {alt}, напрям: {az}.",
    "lookShowerDown": "Цієї години його радіант під вашим горизонтом; камеру спрямовано туди, де він зійде.",
    "lookShowerRate": "На піку, з темного місця й за високого радіанта: близько {rate} метеорів на годину.",
    "lookShowerMoon": {
      "dark": "Тієї ночі Місяць освітлений на {pct}%, тож небо залишається темним.",
      "some": "Тієї ночі Місяць освітлений на {pct}% і сховає частину слабких метеорів.",
      "bright": "Тієї ночі Місяць освітлений на {pct}% і сховає всі метеори, крім яскравих."
    },
    "approachNext": "Далі в таблиці NASA JPL: {name}, {date}, на відстані {ld}× відстані до Місяця.",
    "approachNextFar": "Далі в таблиці NASA JPL: {name}, {date}.",
    "approachNone": "Таблицю близьких прольотів NASA JPL не завантажено, тому наступний проліт не названо.",
    "satellitesCount": "Працюючих супутників у каталозі, який ця сторінка завантажила з CelesTrak: {n}, з них Starlink: {starlink}.",
    "satellitesLoading": "Каталог ще завантажується; кількість з’явиться, коли він завантажиться.",
    "portraitLine": "Модель, а не фотографія: тінь і кільце світла, викривлене навколо нього, такі, якими їх робить його маса, світний диск змодельовано, а зорі позаду не викривлені. Його намальовано набагато більшим, ніж він виглядав би звідси; місце виміряно. Фотографія Event Horizon Telescope є на його картці: {credit} · {licence}.",
    "tonightUp": "З місця {place} цієї ночі: над горизонтом від {begin} до {end}, найвище о {time}, {alt}, напрям: {az}.",
    "tonightGlare": "З місця {place} цієї ночі: {name} надто близько до Сонця, щоб його побачити.",
    "tonightDown": "З місця {place} цієї ночі: {name} не над горизонтом, поки небо темне.",
    "frameLabel": "подорож із гідом",
    "stopRole": "зупинка",
    "liveLabel": "зупинка {n} з {count}: {title}",
    "stopMicro": "Зупинка {n} з {count}",
    "progressShort": "{n} / {count}",
    "pause": "Пауза",
    "pauseTitle": "Пауза (пробіл)",
    "play": "Грати",
    "resume": "Далі",
    "resumeTitle": "Повернутися до зупинки й іти далі (пробіл)",
    "back": "Попередня зупинка",
    "backTitle": "Попередня зупинка (←)",
    "next": "Наступна зупинка",
    "nextTitle": "Наступна зупинка (→)",
    "replay": "Ще раз",
    "replayTitle": "Пролетіти цей перехід ще раз (R)",
    "share": "Поділитися",
    "shareTitle": "Поділитися посиланням на цю зупинку",
    "collapse": "Сховати картку",
    "collapseTitle": "Сховати картку й дивитися (C)",
    "expand": "Показати картку",
    "expandTitle": "Повернути картку (C)",
    "soundOn": "Звук",
    "volume": "Гучність",
    "volumeTitle": "Гучність музики, звуків і голосу",
    "volumeValue": "{pct} відсотків",
    "voiceWill": "Це прочитає голос. Він синтетичний.",
    "voiceCan": "Синтетичний голос може це прочитати: натисніть «Голос».",
    "soundOnTitle": "Музика й звуки ввімкнені: вимкнути (M)",
    "soundOffTitle": "Музика й звуки вимкнені: ввімкнути (M)",
    "voice": "Голос",
    "voiceOnTitle": "Синтетичний голос читає кожну зупинку: вимкнути його й залишити музику (V)",
    "voiceOffTitle": "Нехай синтетичний голос читає кожну зупинку вголос (V)",
    "present": "Показ",
    "presentTitle": "Показати цю подорож у кімнаті: великі слова, без панелей, ви натискаєте «Далі»",
    "presentOffTitle": "Вийти з режиму показу й повернути панелі",
    "presentAuto": "Автоматично",
    "presentAutoOffTitle": "Кожна зупинка чекає на «Далі»: нехай подорож іде сама (A)",
    "presentAutoOnTitle": "Подорож іде сама: нехай кожна зупинка чекає на «Далі» (A)",
    "fullScreen": "На весь екран",
    "fullScreenTitle": "Заповнити весь екран (F)",
    "fullScreenOffTitle": "Вийти з повноекранного режиму (F)",
    "leave": "Вийти",
    "leaveTitle": "Вийти з подорожі. Камера залишається точно там, де є. (Escape)",
    "leaveTitleStage": "Вийти з подорожі. Мапа повертається до світу, на якому була центрована раніше, і камера переміщується. (Escape)",
    "progressLabel": "Скільки подорожі пройдено",
    "controlsLabel": "Керування подорожжю",
    "pausedChip": "Подорож на паузі",
    "endMicro": "Кінець подорожі",
    "endBody": "Камера залишається там, де є. Нічого тут не повертається назад.",
    "endBodyStage": "«Летіти далі» залишає вас тут. «Додому» повертає мапу до світу, на якому вона була центрована перед подорожжю.",
    "endExplore": "Летіти далі",
    "endExploreTitle": "Залишити цей вигляд і продовжити самостійно",
    "endStayTitleStage": "Залишитися тут і летіти далі з того місця, де закінчилася подорож",
    "endHome": "Додому",
    "endExploreTitleStage": "Продовжити самостійно, повернувшись на мапу, з якої ви почали",
    "endSend": "Надіслати знімок",
    "endSendTitle": "Зробити листівку з місця, де закінчилася подорож, зі словами й посиланням",
    "endReplay": "Дивитися знову",
    "endReplayTitle": "Подивитися цю подорож знову з початку",
    "endShareTitle": "Поділитися посиланням на цю подорож",
    "endNextMicro": "Наступна подорож",
    "endNext": "Далі: {title}",
    "docTitle": "Space Radar — {title} — зупинка {n} з {count}"
  },
  "sky": {
    "radiant": "Радіант: {name}",
    "bodies": {
      "sun": "Сонце",
      "moon": "Місяць",
      "mercury": "Меркурій",
      "venus": "Венера",
      "mars": "Марс",
      "jupiter": "Юпітер",
      "saturn": "Сатурн",
      "uranus": "Уран",
      "neptune": "Нептун"
    },
    "fov": {
      "degrees": "поле {deg}° · {name}",
      "arcmin": "поле {min}′ · {name}",
      "names": {
        "eye": "око",
        "binoculars": "бінокль",
        "telescope": "телескоп"
      }
    },
    "lines": {
      "sunPath": "Шлях Сонця",
      "equator": "Небесний екватор",
      "poleNorth": "Північний полюс неба",
      "poleSouth": "Південний полюс неба"
    },
    "what": {
      "star": "Зоря",
      "starMag": "зоря · {mag} зор. вел.",
      "planet": "планета · {mag} зор. вел.",
      "sun": "наша зоря",
      "moon": "супутник Землі",
      "dso": "глибокий космос",
      "dsoMag": "{kind} · {mag} зор. вел.",
      "open": "{name}, {sub}. Відкрити його картку.",
      "plain": "{name}, {sub}.",
      "openTitle": "Відкрити його картку"
    },
    "compassShort": [
      "Пн",
      "ПнПнС",
      "ПнС",
      "СПнС",
      "С",
      "СПдС",
      "ПдС",
      "ПдПдС",
      "Пд",
      "ПдПдЗ",
      "ПдЗ",
      "ЗПдЗ",
      "З",
      "ЗПнЗ",
      "ПнЗ",
      "ПнПнЗ"
    ],
    "lookLine": "Дивіться на {dir}, {fists}, о {time}. Він рухається приблизно {mins} хв.",
    "lookLineNoDuration": "Дивіться на {dir}, {fists}, о {time}.",
    "sunlit": "Він ще ловить сонячне світло, і саме тому його видно.",
    "notSunlit": "Під час цього прольоту він у тіні Землі, тож ви його не побачите.",
    "fistsHorizon": "просто над горизонтом",
    "fistsOverhead": "майже просто вгору",
    "fistsOne": "приблизно один кулак над горизонтом",
    "fistsMany": "над горизонтом, у кулаках: приблизно {n}",
    "noObserver": "Вкажіть, де ви, і цей рядок підкаже, куди дивитися.",
    "noPass": "Протягом наступних 24 годин він не піднімається над вашим горизонтом.",
    "notVisibleFromGround": "Цей об’єкт надто далеко, щоб виокремити його оком.",
    "leftGround": "Піднявся з землі, щоб полетіти туди. Небо — у розділі «Цієї ночі».",
    "nakedEye": "Достатньо яскравий, щоб побачити власними очима з темного місця.",
    "needsTelescope": "Надто тьмяний для ока; його показує телескоп або довга експозиція.",
    "starOnly": "Видно лише його зорю, і тільки в телескоп; сама планета надто тьмяна.",
    "onTheGround": "Цей об’єкт стоїть на землі, тож задирати голову нема чого.",
    "storm": "З землі це просто погода. З орбіти це спіраль хмар завширшки сотні кілометрів.",
    "onAnotherWorld": "Цей об’єкт стоїть на світі: {world}. Звідси ви його оком не виокремите, якою б ясною не була ніч.",
    "worldRise": "Звідти, де ви, він сходить о {time}.",
    "worldHere": "там, де ви",
    "worldFrom": {
      "down": "З місця {place}: сходить о {rise}, напрям: {riseDir}; найвище о {highTime}, {highAlt}; заходить о {set}, напрям: {setDir}.",
      "downNoSet": "З місця {place}: сходить о {rise}, напрям: {riseDir}; найвище о {highTime}, {highAlt}.",
      "up": "З місця {place}: зараз над горизонтом, {alt}, напрям: {dir}. Найвище о {highTime}, {highAlt}; заходить о {set}, напрям: {setDir}.",
      "upPast": "З місця {place}: зараз над горизонтом, {alt}, напрям: {dir}. Найвищу точку вже пройдено; заходить о {set}, напрям: {setDir}.",
      "never": "З місця {place} він не зійде протягом наступної півтори доби.",
      "always": "З місця {place}: зараз над горизонтом, {alt}, напрям: {dir}. Сьогодні він не заходить.",
      "honest": "Обчислено для горизонту на рівні моря; пагорбів і будинків тут немає."
    },
    "worldNoRise": "Цей об’єкт можна побачити власними очима. Вкажіть, де ви перебуваєте, і цей рядок скаже, коли він сходить і заходить там.",
    "worldSee": {
      "pluto": "Не оком і не в бінокль: Плутон майже в 3 000 разів тьмяніший за найтьмянішу зорю, яку ви бачите, тож потрібен телескоп.",
      "io": "Звичайний бінокль показує його як крапку світла поряд із Юпітером; оком він губиться в сяйві Юпітера.",
      "europa": "Звичайний бінокль показує її як крапку світла поряд із Юпітером; оком вона губиться в сяйві Юпітера.",
      "ganymede": "Звичайний бінокль показує його як крапку світла поряд із Юпітером; оком він губиться в сяйві Юпітера.",
      "callisto": "Звичайний бінокль показує її як крапку світла поряд із Юпітером; оком вона губиться в сяйві Юпітера.",
      "titan": "Не оком: Титан має найбільшу яскравість 8,2 зоряної величини, тож потрібен малий телескоп або сильний бінокль, а сяйво Сатурна поряд ускладнює навіть це.",
      "enceladus": "Не оком: Енцелад має 11,7 зоряної величини і так близький до яскравого Сатурна та його кілець, що його важко побачити навіть у малий телескоп.",
      "triton": "Не оком і не в бінокль: Тритон має 13,5 зоряної величини, приблизно в 600 разів тьмяніший за найтьмянішу зорю, яку ви бачите, тож потрібен телескоп.",
      "charon": "Ледь-ледь: Харон має 16,8 зоряної величини, в 13 000 разів тьмяніший за найтьмянішу зорю, яку ви бачите, і так близький до Плутона, що аматори розділили цю пару у 2008 році, фотографуючи її через 14-дюймовий телескоп.",
      "phobos": "Не оком: Фобос у найкращий момент має 11,3 зоряної величини й тулиться до Марса, сяйво якого його тамує; його знайшли у 1877 році 26-дюймовим телескопом.",
      "deimos": "Не оком: Деймос у найкращий момент має 12,4 зоряної величини і близький до Марса, сяйво якого його тамує; його знайшли у 1877 році 26-дюймовим телескопом.",
      "neptune": "Не оком: Нептун має від 7,7 до 7,9 зоряної величини, надто тьмяний, щоб побачити без допомоги. Сильний бінокль або телескоп показують його як малий синій диск.",
      "mimas": "Не оком: Міманс має 12,9 зоряної величини й тулиться до Сатурна, тож потрібні великий телескоп і спокійна ніч.",
      "tethys": "Не оком: Тетія має 10,2 зоряної величини, доступна малому телескопу, хоча сяйво Сатурна поряд ускладнює спостереження.",
      "dione": "Не оком: Діона має 10,4 зоряної величини, доступна малому телескопу, хоча сяйво Сатурна поряд ускладнює спостереження.",
      "rhea": "Не оком: Рея має 10 зоряної величини, найяскравіша з супутників Сатурна після Титана, і малий телескоп її покаже.",
      "iapetus": "Не оком: Япет змінюється від 10,2 до 11,9 зоряної величини, коли до нас по черзі повертаються його світлий і темний боки, тож малий телескоп ловить його в найкращий момент.",
      "miranda": "Ледь-ледь: Міранда має 16,6 зоряної величини, губиться в сяйві Урана й невидима для багатьох аматорських телескопів.",
      "ariel": "Не оком і не в бінокль: Аріель має 14,8 зоряної величини, приблизно така ж тьмяна, як Плутон поблизу найближчої точки, тож потрібні добрий телескоп і темне небо.",
      "umbriel": "Не оком і не в бінокль: Умбріель має 15,1 зоряної величини, найтьмяніший із чотирьох великих супутників Урана, тож потрібні добрий телескоп і темне небо.",
      "titania": "Не оком: Титанія має 13,9 зоряної величини, найяскравіша з супутників Урана, і все одно потрібен телескоп певного розміру.",
      "oberon": "Не оком: Оберон має 14,1 зоряної величини і найдалі від Урана з цих п’яти, тож потрібні телескоп і спокійна ніч."
    },
    "couldNotLook": "Не вдалося обчислити проліт звідси.",
    "nowhereToLook": "Ніхто не знає, де цей об’єкт, тож дивитися нікуди."
  },
  "controls": {
    "title": "Керування",
    "layersTitle": "Що показати",
    "layerCount": "{n}",
    "layerCountLoading": "рахуємо",
    "layerHint": {
      "exoplanets": "Вимкнено. Поставте позначку, щоб показати."
    },
    "layerName": {
      "worlds": "Планети й супутники",
      "stars": "Зорі",
      "exoplanets": "Планети інших зір",
      "systems": "Зоряні системи",
      "deep-sky": "Туманності, скупчення, галактики",
      "galaxy": "Чумацький Шлях",
      "exotics": "Чорні діри та крайнощі",
      "extremes-more": "Магнітари й мертві зорі",
      "pulsars": "Пульсари",
      "beyond-more": "Місцева група і скупчення",
      "quasars": "Квазари",
      "stations": "Населені станції",
      "notable": "Супутники, які варто знати",
      "starlink-trains": "Свіжі «потяги» Starlink",
      "just-launched": "Щойно запущені",
      "active": "Усе діюче",
      "geo-ring": "Геостаціонарне кільце",
      "debris-notable": "Відоме космічне сміття",
      "debris-field": "Усе відстежуване сміття",
      "launches": "Ракети на зльоті",
      "asteroids": "Астероїди, що пролітають",
      "far-bodies": "Карликові планети й мандрівники",
      "moons": "Супутники планет",
      "companions": "Супутники астероїдів і ТНО",
      "pha": "Небезпечні астероїди",
      "comets": "Комети",
      "deep-space": "Зонди й телескопи",
      "visual": "Видно неозброєним оком",
      "ground-sites": "Майданчики, антени, обсерваторії",
      "hand-kept-sites": "Антени, посадкові апарати, ровери",
      "storms": "Тропічні шторми зараз",
      "aurora": "Полярне сяйво",
      "lightning": "Блискавки",
      "earth-events": "Пожежі, вулкани й айсберги",
      "reentries": "Що впало з орбіти",
      "oddities": "Дивні речі в космосі",
      "observatories": "Усі обсерваторії",
      "launch-sites": "Усі космодроми",
      "landing-sites": "Місця посадок і падінь",
      "meteor-showers": "Метеорні потоки"
    },
    "layerCountEmpty": "порожньо",
    "layerCountEmptyTitle": "Цей шар виявився порожнім: його джерело не вдалося прочитати, або в ньому зараз нічого немає.",
    "layerWaits": "ще ні",
    "layerWaitsTitle": "Завантажується, коли ви його вмикаєте, щоб економити трафік.",
    "layersFailed": "Порожніх шарів: {n}.",
    "layersFailedOne": "Один шар виявився порожнім.",
    "layersFailedWhy": "Дивитися джерела",
    "layerCountParts": {
      "onMap": "на мапі: {n}",
      "riding": "на чомусь іншому: {n}",
      "unplaceable": "не вдалося розмістити: {n}",
      "auroraPeak": "ймовірність до {n} %",
      "lightningPerMin": "ударів за хвилину: {n}"
    },
    "layersEmpty": "Жодного шару ще не завантажено.",
    "groups": {
      "around-earth": "Навколо Землі",
      "earth": "Погода й земля",
      "solar-system": "Сонячна система",
      "beyond": "Зорі й далі"
    },
    "groupCount": "{on} з {n}",
    "groupAll": "Усі",
    "groupNone": "Жодного",
    "groupAllLabel": "Показати всі шари групи: {group}",
    "groupNoneLabel": "Сховати всі шари групи: {group}",
    "layerFilter": "Знайти шар",
    "layersKeys": "Шари. Стрілки вгору й вниз переміщують; пробіл вмикає один.",
    "layerFilterEmpty": "Немає шару з такою назвою.",
    "keysRow": "Клавіші",
    "keysRowTouch": "Жести",
    "keysRowTitle": "Показати клавіші, що рухають вигляд",
    "keysRowTitleTouch": "Показати жести, що рухають вигляд",
    "swatchMixed": "Намальовано власними кольорами",
    "keyedNote": "Крапки пофарбовано за ознакою «{key}»: умовні позначення нижче.",
    "localTimeFallback": "місцевий",
    "locationPlaceholder": "Введіть місто",
    "locationSearchLabel": "Знайти місто",
    "locationUseMine": "Моє місце",
    "locationUseMineTitle": "Запитати в браузера, де ви",
    "locationInsecure": "Браузер ділиться вашим місцем лише зі сторінками, що працюють через https. Ця сторінка на звичайному http, тому кнопку вимкнено. Виберіть натомість місто або відкрийте адресу https, коли вона з’явиться.",
    "locationUnsupported": "У цьому браузері немає служби місця. Виберіть натомість місто.",
    "locationDenied": "Браузер відмовив. Виберіть натомість місто.",
    "locationFailed": "Браузер не зміг вас знайти. Виберіть натомість місто.",
    "locationAsking": "Питаємо в браузера",
    "locationClear": "Скинути",
    "locationNoMatch": "У вбудованому списку немає такого міста.",
    "tonightCouldNotLook": "Не вдалося переглянути: жодного супутника не завантажено."
  },
  "search": {
    "title": "Знайти об’єкт",
    "placeholder": "Шукати планети, зорі, супутники",
    "placeholderPhone": "Шукати в космосі",
    "inputLabel": "Шукати об’єкт за назвою або номером у каталозі",
    "listLabel": "Знайдені об’єкти",
    "fly": "Летіти до нього",
    "flyTitle": "Перемістити камеру до виділеного об’єкта й відкрити його картку",
    "hint": "Досить двох літер. Enter вибирає перший.",
    "noMatch": "Нічого з назвою «{q}» тут немає.",
    "closest": "Найближчі назви",
    "more": "Збігів іще: {n}. Введіть більше, щоб звузити.",
    "searching": "Об’єктів перевірено: {n}.",
    "searchingOne": "Перевірено один об’єкт.",
    "searchingBut": "Об’єктів перевірено: {n}, шарів ще ні: {m}.",
    "searchingButOne": "Об’єктів перевірено: {n}, один шар ще ні.",
    "empty": "Для пошуку ще нічого не завантажено.",
    "inputTitle": "Пошук (/)",
    "key": "/",
    "notLoaded": "Не завантажено, тому не шукали: {layers}.",
    "stillLoading": "Ще завантажується, тому поки не шукали: {layers}.",
    "loadsWhenOn": "Завантажується лише коли ви його вмикаєте, щоб економити трафік, тому поки не шукали: {layers}.",
    "couldNotRead": "Не вдалося прочитати, тому не шукали: {layers}.",
    "fallback": "Нічого не починається так. Ось що це містить.",
    "switchedOn": "Увімкнено: {layer}.",
    "belowHorizon": "{name} під горизонтом.",
    "notLoadedCount": "Скільки об’єктів це пропускає, невідомо, поки їх не завантажено."
  },
  "quality": {
    "dataSaver": "Економія трафіку ввімкнена: два найбільші списки чекають.",
    "lowered": "Повільні кадри ({ms} мс): простіша картинка.",
    "tierPhone": "Мапи поверхні у 2k, під телефон.",
    "tierSaver": "Мапи поверхні у 2k, щоб економити трафік.",
    "tierSmall": "Мапи поверхні у 2k, під цей пристрій.",
    "tierLatched": "Мапи поверхні знову у 2k: кадри були повільні.",
    "tierLow": "Мапи поверхні у 2k, як просить режим «Низька».",
    "tier1": "Мапи поверхні у 4k, завантажуються в простої.",
    "tier2": "Мапи поверхні у 4k, більше світів лишаються різкими.",
    "promoted": "Піднято на крок після швидких кадрів.",
    "mapsWorn": "Мапи на цьому пристрої: {credits}.",
    "panelTitle": "Якість",
    "choices": {
      "auto": "Авто",
      "low": "Низька",
      "medium": "Середня",
      "high": "Висока",
      "ultra": "Ультра"
    },
    "autoNow": "Авто: {tier}",
    "titles": {
      "auto": "Вибирається за пристроєм і частотою кадрів",
      "low": "Найлегша картинка: для батареї або старого ноутбука",
      "medium": "Різкіші мапи, рельєф і погода",
      "high": "Більше світів різкі водночас",
      "ultra": "Повна роздільна здатність і найдрібніші кроки зблизька"
    },
    "fellBack": "Кадри були повільні: якість знову «Авто».",
    "restore": "Перезавантажити в повній якості",
    "restoreTitle": "Перезавантажте вигляд із якістю, яку підтримує ваш пристрій."
  },
  "status": {
    "title": "Джерела",
    "intro": "Кожне джерело, яке воно читає, наскільки давнє це читання і звідки воно. Нічого тут не сховано дрібним шрифтом унизу.",
    "stateOk": "добре",
    "stateStale": "застаріле",
    "stateUnknown": "не вдалося перевірити",
    "stateOkTitle": "Прочитано недавно й у межах строку свіжості.",
    "stateStaleTitle": "Копія в нас є, але вона старіша, ніж обіцяє це джерело.",
    "stateUnknownTitle": "У цьому браузері ми ніколи не мали доброго читання цього джерела. Це не те саме, що «добре», і не те саме, що помилка на копії, яку ми маємо.",
    "ageNever": "ніколи не читалося",
    "ageLabel": "востаннє прочитано {age}",
    "ageNeverLine": "у цьому браузері ще немає доброї копії",
    "viaSnapshotLine": "з нашого знімка, отриманого {age}",
    "viaLiveLine": "прочитано наживо з джерела {publisher}, {age}",
    "snapshotOverdue": "свіжіша копія запізнюється",
    "snapshotChecking": "(шукаємо новішу)",
    "couldNotLookLine": "не вдалося перевірити: {reason}",
    "reasonNoRoute": "{why}, а браузер не може прочитати {publisher} напряму",
    "snapshotWhy": {
      "no-index": "не вдалося прочитати індекс наших знімків",
      "not-in-index": "наші знімки не охоплюють це джерело",
      "refused": "останній збір з нього було відхилено",
      "error": "останній збір з нього завершився помилкою",
      "skipped": "збирач його пропустив",
      "unreadable": "наш знімок з нього не вдалося прочитати"
    },
    "harvestUnchecked": "Наші знімки: ще не перевірено.",
    "harvestUnavailable": "Наші знімки зараз недоступні, тому кожне джерело нижче читається наживо з його видавця або не читається зовсім.",
    "harvestLine": "Наші знімки: записано {age} · потоків у порядку: {ok} · відхилено: {refused} · помилок: {error}",
    "errorLabel": "Остання помилка",
    "attributionTitle": "Подяки",
    "attributionIntro": "Дані на цій мапі — праця інших людей.",
    "footCreditsIntro": "Зображення й текстури:",
    "footCreditsTextures": "Solar System Scope",
    "footCreditsTexturesTitle": "Текстури планет, ліцензія CC BY 4.0",
    "footCreditsTexturesHref": "https://www.solarsystemscope.com/textures/",
    "footCreditsNasa": "NASA",
    "footCreditsNasaTitle": "Знімки хмар, нічного боку й поверхонь, а також 3D-моделі",
    "footCreditsNasaHref": "https://www.nasa.gov/",
    "footCreditsSep": " · ",
    "cloudsTitle": "Хмари",
    "auroraTitle": "Полярне сяйво",
    "weatherTitle": "Блискавки",
    "layersTitle": "Наживо чи вбудовано",
    "layersIntro": "«Наживо» читається з видавця або обчислюється для цієї миті, поки ви дивитеся. Каталог постачається із застосунком: зорі, галактики, а також антени й місця посадки на землі не рухаються, поки ви дивитеся. Вбудований зразок замінює джерело, до якого браузер узагалі не може звернутися.",
    "layerLive": "наживо",
    "layerCatalogue": "каталог",
    "layerSample": "вбудований зразок",
    "layerIllustrative": "намальовано, не відстежується",
    "layerMixed": "змішане",
    "layerEmpty": "нічого не завантажено",
    "layerCountLabel": "показано: {n}",
    "sourcesEmpty": "Жодного джерела не заявлено.",
    "notAsked": "Іще джерел, які читаються лише тоді, коли ввімкнено потрібний їм шар: {n}."
  },
  "time": {
    "justNow": "щойно",
    "aMinuteAgo": "хвилину тому",
    "minutesAgo": "{n} хв тому",
    "anHourAgo": "годину тому",
    "hoursAgo": "{n} год тому",
    "aDayAgo": "добу тому",
    "daysAgo": "{n} дн. тому",
    "lessThanAMinute": "менш як 1 хв",
    "aMinute": "1 хв",
    "minutes": "{n} хв",
    "anHour": "1 год",
    "hours": "{n} год",
    "aDay": "1 дн.",
    "days": "{n} дн.",
    "months": "{n} міс.",
    "years": "{n} р.",
    "inFuture": "через {d}",
    "ago": "{d} тому"
  },
  "sheet": {
    "handle": "Висота панелі",
    "closed": "закрита",
    "peek": "опущена",
    "half": "наполовину відкрита",
    "full": "повністю відкрита",
    "state": "{height}. Стрілки вгору й вниз змінюють її",
    "title": "Висота панелі: {height}. Торкніться або потягніть, щоб змінити"
  },
  "print": {
    "title": "Зберегти цей вигляд як листівку 6 на 4 дюйми (JPEG)",
    "making": "Робимо листівку",
    "saved": "Листівку збережено",
    "failed": "Листівку зараз не вдалося зробити",
    "fileName": "space-radar-postcard-{id}-{date}.{ext}",
    "when": "{date}, {time} UTC",
    "mark": "spaceradar.ai",
    "credit": "Карти й дані: NASA, ESA, Solar System Scope, HYG та інші (CC BY, CC BY-SA). Джерела: spaceradar.ai/creators",
    "exposure": {
      "eye": "Як бачить око",
      "deep": "Глибоке розтягнення: слабке світло підсилено"
    },
    "look": {
      "measured": "Вигляд «Виміряний»"
    }
  },
  "hud": {
    "fromYou": "від вас",
    "fromPlace": "від {place}",
    "behind": "позаду: {world}",
    "offScreen": "{name}, {distance} від вас, за межами екрана: летіти до нього",
    "live": "{name}: {readouts}"
  },
  "clean": {
    "hide": "Сховати всі панелі (H)",
    "show": "Показати панелі знову (H або Escape)",
    "hint": "H або Escape — повернути панелі. Shift+H залишає підписи й час"
  },
  "mark": {
    "label": "Код на GitHub",
    "title": "Вихідний код Space Radar на GitHub",
    "href": "https://github.com/Sara-Managed-Projects/space-radar",
    "press": "Матеріали для преси",
    "pressTitle": "Що це, зображення й знак, яким можна користуватися",
    "pressHref": "press/index.html"
  },
  "klass": {
    "station": "Станція",
    "satellite": "Супутник",
    "debris": "Уламки",
    "rocket": "Ракета",
    "probe": "Зонд",
    "telescope": "Телескоп",
    "asteroid": "Астероїд",
    "comet": "Комета",
    "site": "Наземний об’єкт",
    "world": "Світ",
    "star": "Зоря",
    "exoplanet": "Планета іншої зорі",
    "dso": "Об’єкт далекого космосу",
    "exotic": "Екстремальний об’єкт",
    "storm": "Тропічний циклон",
    "earthevent": "Подія на Землі",
    "oddity": "Дивина",
    "shower": "Метеорний потік",
    "unknown": "Об’єкт"
  },
  "cls": {
    "nearEarthApprox": "Так близько до Землі його місце наближене: намальована орбіта — навколо самого Сонця й не враховує притягання Землі.",
    "label": "Як ми знаємо, де він",
    "measured": "виміряне положення",
    "companionOrbit": "положення за його орбітою навколо A",
    "inferred": "положення екстрапольовано з елементів віком {n} {unit}",
    "inferredBefore": "положення розраховано назад за елементами, до дати яких {n} {unit}",
    "noPositionForDate": "для цієї дати положення не показано",
    "inferredUnknownAge": "положення екстрапольовано з елементів невідомого віку",
    "inferredNoElements": "положення обчислено, а не виміряно",
    "basisTheory": "положення обчислено за орбітою",
    "basisComputed": "положення обчислено",
    "basisFitted": "положення обчислено за підібраною орбітою",
    "basisHorizons": "положення за даними NASA JPL Horizons",
    "basisLanding": "в опублікованому місці посадки",
    "basisCoordinates": "за опублікованими координатами",
    "basisCatalogue": "положення за каталогом",
    "stormAdvisory": "його центр за повідомленням о {time} UTC, {ago}; шторм рухається, тож відтоді він змістився",
    "stormAdvisoryDated": "його центр за повідомленням {date} о {time} UTC, {ago}; шторм рухається, тож відтоді він змістився",
    "illustrative": "намальовано, щоб показати, куди він рухається; справжня траєкторія не публікується",
    "placeIllustrative": "його справжня орбіта з каталогу CelesTrak, але у вигаданому місці на ній; поточних елементів для нього в нас немає",
    "sample": "вбудовані зразкові дані, а не положення наживо",
    "provisional": "ще немає в публічному каталозі — це власні елементи оператора, опубліковані через CelesTrak; постійний номер з’явиться, коли його внесе Space-Track",
    "unknown": "ми не можемо сказати, як обчислено це положення",
    "unplaced": "ніхто не знає, де це, тому нічого не намальовано",
    "shower": "напрям на небі: медіана опублікованих рішень МАС для цього потоку",
    "noPlace": "місце не намальовано: тіло, на якому він, не є світом у цьому застосунку",
    "approxPlace": "розміщено за опублікованими координатами, з точністю близько {n} градусів",
    "inferredArc": "востаннє його бачили {date}, і {caveat}",
    "precisionSplit": "{anchorName} виміряно з точністю до {anchorM} м; це було {how}, і його розміщено з точністю до {objectM} м",
    "precisionSplitUnknown": "{anchorName} виміряно з точністю до {anchorM} м; сам цей об’єкт ніколи не обстежували",
    "precisionSplitHowOnly": "{anchorName} виміряно з точністю до {anchorM} м; цей об’єкт було {how}, і ніхто не опублікував, з якою точністю",
    "precisionOwn": "розташовано з точністю до {objectM} м: {how}",
    "aboard": "це власне положення носія — {carrier}, бо об’єкт прикріплений до нього ззовні й іде туди, куди йде він",
    "how": {
      "surveyed": "обстежено з орбіти",
      "photogrammetric": "знайдено на фотографіях",
      "orbital_imaging": "знайдено на орбітальних знімках",
      "unsurveyed": "ніколи не обстежено",
      "map_reference": "взято з мапи"
    },
    "hourWord": "година",
    "hoursWord": "години|годин",
    "dayWord": "доба",
    "daysWord": "доби|діб",
    "minuteWord": "хвилина",
    "minutesWord": "хвилини|хвилин",
    "yearWord": "рік",
    "yearsWord": "роки|років"
  },
  "unplaced": {
    "why": "{whyUnknown}",
    "noDistanceRow": "Не виміряно: у каталозі для нього немає паралакса",
    "iauApproved": "{name}, схвалено {date}"
  },
  "earthEvent": {
    "kinds": {
      "wildfire": "Пожежа",
      "volcano": "Вулкан, що вивергається",
      "iceberg": "Айсберг"
    },
    "rows": {
      "kind": "Що це",
      "reported": "Останнє повідомлення",
      "since": "Виверження триває з",
      "first": "Вперше повідомлено",
      "size": "Розмір",
      "where": "Де",
      "by": "Повідомили"
    },
    "sizeValue": "{n} км²",
    "sizeSmall": "менше ніж 1 км²",
    "by": "{agencies}, через NASA EONET",
    "sky": "Це на землі. З орбіти пожежа — стовп диму, вулкан — стовп попелу, айсберг — біла брила на темній воді.",
    "drawn": "намальовано як позначку на останньому повідомленому місці; його протяжність на землі не намальовано",
    "honesty": "Одна точка з NASA EONET, востаннє повідомлена {date}, прочитана {read}. Для огляду, а не офіційний запис про те, де й коли."
  },
  "deepFacts": {
    "methodRow": "Відстань знайдено за",
    "billionLightYears": "{n} млрд св. р.",
    "lessThan": "Менше {v}",
    "moreThan": "Більше {v}",
    "methods": {
      "parallax": "паралаксом: зсув його зорі на тлі далекого неба",
      "eclipsing-binary": "затемнюваними подвійними зорями в ньому",
      "cepheid": "цефеїдами в ньому",
      "TRGB": "найяскравішими червоними гігантами в ньому",
      "standard-candle": "зорями чи вибухами відомої яскравості",
      "redshift": "його червоним зміщенням, через космологію",
      "kinematic": "швидкістю, з якою воно рухається разом з обертанням галактики",
      "assumed-member-of-parent": "власної немає: його поставлено на відстані його галактики"
    },
    "drawnTag": {
      "reconstruction": "· реконструйовано",
      "model": "· модель",
      "photograph": "· фотографія",
      "catalogue": "· каталог",
      "illustration": "· ілюстрація"
    },
    "drawnWords": {
      "reconstruction": "тривимірна реконструкція за опублікованим дослідженням",
      "model": "модель об’єкта його роду, а не його власні зорі",
      "photograph": "справжня фотографія, з нашого боку",
      "catalogue": "положення з каталогу",
      "illustration": "ілюстративне сяйво й позначка його роду"
    },
    "drawnLine": "Що намальовано: {drawn}.",
    "drawnJoin": "; в інших місцях — ",
    "records": {
      "dso-milky-way": {
        "drawn": "ілюстрація, побудована на вимірюваннях",
        "split": "Виміряно: зорі в межах кількох тисяч світлових років (Gaia), кут перемички, напрямки вздовж рукавів і ближчі рукави (Reid та ін., 2019). Обчислено: далекий бік за центром, прихований пилом; його рукави — ближні, перенесені на той бік. Чотири зоряні потоки (Стрілець, Орфан-Ченаб, GD-1, Паломар 5) намальовано за бібліотекою galstreams (Mateu 2023): положення кожного на небі виміряно, як і відстань до нього, окрім GD-1, відстань до якого прийнято; смуга зір навколо кожної лінії ілюстративна."
      },
      "dso-local-bubble": {
        "drawn": "точки пилу, вибрані з виміряної карти",
        "split": "Виміряно: де міститься пил і яка його густина, у комірках по 8 парсеків, за світлом зір Gaia (Еденхофер та ін., 2024), а з ним і порожнина навколо Сонця: жодного пилу ближче ніж 40 парсеків і стінка на середній відстані 170 парсеків завтовшки близько 35 (О’Ніл та ін., 2024). Змодельовано: кожна точка — випадковий добір із цієї густини, а не порошинка й не хмара, і пил поки не послаблює зорі за ним. Ілюстративно: тепле забарвлення, адже пил темний на тлі зір. Тут не виміряно: газ у порожнині, її вік і те, як вона постала. У статті немає центра; цей запис стоїть посередині, яку показують точки, з точністю близько 10 парсеків. Ще не перевірено астрономом."
      }
    }
  },
  "truth": {
    "label": "Як ми знаємо",
    "hints": {
      "measured": "Виміряно",
      "inferred": "Змодельовано",
      "illustrative": "Ілюстративно",
      "sample": "Зразок",
      "unknown": "Невідомо",
      "unplaced": "Не розміщено",
      "reconstruction": "Реконструйовано",
      "model": "Типовий для свого виду",
      "photograph": "Фотографія",
      "catalogue": "Каталог",
      "illustration": "Ілюстративно",
      "placeElements": "Обчислено за елементами орбіти",
      "placeTheory": "Обчислено за орбітою",
      "placeComputed": "Обчислено",
      "placeFitted": "Обчислено за підібраною орбітою",
      "placeHorizons": "NASA JPL Horizons",
      "placeLanding": "Опубліковане місце посадки",
      "placeCoordinates": "Опубліковані координати",
      "placeCatalogue": "За каталогом",
      "placeDirection": "Напрямок на небі"
    },
    "placeWord": "Місце: {word}",
    "pictureWord": "Картинка: {word}",
    "loading": "Відкриваємо умовні позначення.",
    "failed": "Умовні позначення не завантажилися. Рядок нижче коротко каже те саме."
  },
  "weatherStorms": {
    "turning": {
      "jupiter": "Зблизька видно, як крутяться малі вихори там, де зсув виміряних вітрів, і в сліді Великої червоної плями, а ще обертаються Овал BA і три білі овали. Де саме зсув, виміряно; кожен вихор згенеровано, дрібніший за мапу: ілюстративно."
    },
    "poles": {
      "jupiter": "Циклони навколо кожного полюса змодельовано за спостереженнями Juno 2017 року: вісім навколо одного на півночі й п’ять на півдні. Це реконструкція, а не фотографія. Темніший покрив у проміжках ілюстративний."
    }
  },
  "weatherDetail": "Ближче, ніж мапа зберігає різкість, додається тонка смугаста текстура хмар, щоб картинка трималася: вона рухається разом із виміряними вітрами й зберігає кольори самої мапи, а жодна її смуга не є справжньою хмарою. Ілюстративно.",
  "weatherVortex": {
    "turning": {
      "saturn": "Зблизька всередині шестикутника крутиться малий циклон: його око має 2 000 км у поперечнику, а стінка обертається зі швидкістю 150 метрів за секунду, як виміряв Cassini у 2012 році. Спіраль, намальована навколо, ілюстративна, і зараз за ним ніхто не стежить."
    },
    "still": {
      "saturn": "Зблизька всередині шестикутника є малий циклон: його око має 2 000 км у поперечнику, як виміряв Cassini у 2012 році, коли його стінка оберталася зі швидкістю 150 метрів за секунду. Спіраль, намальована навколо, ілюстративна, і зараз за ним ніхто не стежить."
    }
  },
  "sunAlive": {
    "prominences": "Протуберанців на його краю: {n}. Вони стоять над активними областями зі списку NOAA, що в межах п’ятнадцяти градусів від лімба. Місця виміряно; форми, висоти й рух ілюстративні.",
    "prominencesOne": "Один протуберанець стоїть на його краю над активною областю зі списку NOAA, що в межах п’ятнадцяти градусів від лімба. Місце виміряно; форма, висота й рух ілюстративні.",
    "flare": "Спалах класу {cls} видно в області {region}: пік був о {time} UTC, {date}, за списком подій NOAA. Його час, клас, область і згасання виміряно; наскільки яскраво його намальовано, ілюстративно.",
    "cme": "Корональний викид маси, що вирушив о {time} UTC, {date}, зі швидкістю {speed} км/с, намальовано так, як його показує коронограф: яскрава петля, що рухається назовні, темніша порожнина позаду й яскраве ядро. Початок, напрям, ширину й швидкість узято з каталогу NASA DONKI; хмара зберігає цю швидкість, чого справжні не роблять, а її вигляд ілюстративний."
  },
  "starSystem": {
    "zoneLabel": "Зона життя, обчислена",
    "orbitOf": {
      "mercury": "Орбіта Меркурія для порівняння масштабу",
      "earth": "Орбіта Землі для порівняння масштабу",
      "jupiter": "Орбіта Юпітера для порівняння масштабу",
      "neptune": "Орбіта Нептуна для порівняння масштабу"
    },
    "rows": {
      "known": "Що відомо",
      "orbit": "Відстань до її зорі",
      "temperature": "Температура, обчислена",
      "zone": "Зона життя, обчислена",
      "starTemperature": "Температура поверхні",
      "starWidth": "Поперечник",
      "starGlow": "Сяйво",
      "planetMark": "Як намальовано",
      "orbitAroundA": "Орбіта навколо A",
      "starMass": "Маса",
      "planets": "Планети на малюнку",
      "stars": "Зорі в системі",
      "companion": "Друга зоря"
    },
    "unseen": "Ніхто не бачив її поверхні.",
    "measuredOne": "Виміряно: {what}.",
    "measuredMany": "Виміряно: {what}.",
    "estimatedOne": "Оцінка: {what}.",
    "estimatedMany": "Оцінка: {what}.",
    "unmeasuredOne": "Не виміряно: {what}.",
    "and": " і ",
    "what": {
      "size": "розмір",
      "year": "рік",
      "mass": "маса",
      "least": "найменша можлива маса"
    },
    "au": "{n} а. о.",
    "auComputed": "{n} а. о., обчислено за її роком і масою її зорі",
    "auYearComputed": "{n} а. о.; її рік (у земних роках: близько {y}) обчислено з цього та маси її зорі",
    "earthsEstimated": "{n}× ширини Землі, оцінка архіву за її масою",
    "massEstimated": "{n}× Землі, оцінка архіву за її розміром",
    "massLeast": "Щонайменше {n}× Землі",
    "massLimit": "Менше {n}× Землі: верхня межа, а не вимірювання",
    "massLimitKnown": "Для її маси відома лише верхня межа.",
    "sizeDefault": "Не виміряно: намальовано розміром із Землю",
    "temperature": "{k} K ({c} °C), якщо вона відбиває {pct} % свого світла, як Земля",
    "zone": {
      "inside": "Усередині неї",
      "edge": "На її краю: лише в ширших межах",
      "hotter": "Ближче до зорі, ніж вона",
      "colder": "Далі від зорі, ніж вона"
    },
    "zoneNone": {
      "too-hot": "Не обчислено: формула не охоплює таку гарячу зорю",
      "too-cool": "Не обчислено: формула не охоплює таку холодну зорю",
      "no-temperature": "Не обчислено: температуру зорі не виміряно",
      "no-luminosity": "Не обчислено: яскравість зорі не виміряно",
      "twoStars": "Не обчислено: вона обертається навколо двох зір, а каталог описує одну"
    },
    "zoneRange": "від {a} до {b} а. о. від зорі (Kopparapu та ін., 2014)",
    "overlay": {
      "title": "Накласти на мапу",
      "zone": "Зона життя",
      "orbits": "Орбіти наших планет",
      "zoneTitle": "Де рідка вода могла б триматися на поверхні планети, обчислено за температурою й яскравістю зорі",
      "orbitsTitle": "Орбіти планет нашої Сонячної системи, намальовані навколо цієї зорі для порівняння масштабу",
      "note": {
        "none": "На систему нічого не накладено.",
        "zone": "Зелена смуга — зона життя, обчислена, а не спостережена (Kopparapu та ін., 2014).",
        "orbits": "Пунктирні кільця — орбіти з нашої Сонячної системи, для порівняння масштабу. Тут ніщо по них не рухається.",
        "both": "Зелена смуга — зона життя, обчислена; пунктирні кільця — орбіти наших власних планет, для порівняння масштабу."
      }
    },
    "kelvin": "{n} K",
    "notMeasured": "Не виміряно",
    "starPoint": "Не виміряно: намальовано як точку світла",
    "starWhite": "Не виміряно: намальовано білою",
    "starGlowValue": "Намальовано ширшим за зорю, її кольору, щоб її було видно здалеку",
    "planetMarkValue": "Диск у справжньому розмірі; здалеку його місце позначає крапка",
    "orbitAroundAValue": "Раз на {days} діб, у середньому {a} а. о., ексцентриситет {e}",
    "companionSee": "Надто тьмяна для ока й надто близька до іншої зорі, щоб один телескоп міг їх розділити; пару знають за затемненнями.",
    "starsOne": "У каталозі: {n}; одну намальовано",
    "starsBoth": "Дві, обидві намальовано",
    "companionValue": "завширшки {width}, масою {mass}, {k} K{derived}",
    "companionDerived": " (модельне значення; її колір ілюстративний)",
    "zoneBoth": "від {a} до {b} а. о., світло обох зір складено",
    "pairLine": "Дві зорі обертаються одна навколо одної кожні {days} діб, у середньому за {a} а. о. одна від одної, по орбіті, яку виміряли в наукових статтях; планета обертається навколо обох. Їхні положення обчислено за цією орбітою; площина, в якій їх намальовано, площина планет, — та, яку використовує вигляд неба.",
    "line": "Розміри й роки — з NASA Exoplanet Archive, прочитано {date}. Орбіти намальовано колами{computed}; кольори{phase} і нахил орбіт ілюстративні{defaults}.",
    "lineComputed": ", {n} із них — з розмірами, виведеними з року й маси зорі",
    "lineDefaults": "; планету без виміряного розміру намальовано розміром із Землю"
  },
  "shells": {
    "radio": "Радіосигнали із Землі досягли відстані {n} св. р."
  },
  "groundDoor": {
    "stand": "Стати тут",
    "drive": "Стати тут і керувати",
    "standTitle": "Стати на виміряний ґрунт: {name}",
    "driveTitle": "Стати на виміряний ґрунт ({name}) і керувати ровером",
    "noDrive": "Цим ровером тут керувати не можна: його ґрунт у застосунку ще не виміряний. Curiosity, Perseverance, Zhurong і Opportunity — можна, з їхніх власних карток."
  },
  "flood": {
    "on": "Підсвітити",
    "off": "Справжнє світло",
    "title": "Освітити модель рівномірно, щоб її було видно в тіні. Це не справжнє світло.",
    "note": "Наша лампа, а не справжнє світло."
  },
  "night": {
    "line": "Тут ніч: Сонце на {deg}° нижче горизонту і зійде {when}.",
    "unknown": "пізніше",
    "earthshine": "До сходу поверхню освітлює попелясте світло, світло самої Землі; воно намальоване в {n} разів яскравіше, ніж його вловила б камера, приблизно так, як його бачить око, що звикло до темряви.",
    "earthshinePlain": "До сходу поверхню освітлює попелясте світло, світло самої Землі.",
    "farSide": "Земля тут під горизонтом, і попелясте світло сюди не доходить: ніч темна.",
    "go": "До сходу",
    "goTitle": "Перевести годинник на наступний схід Сонця в цьому місці",
    "short": "Тут ніч: Сонце зійде {when}.",
    "shortUnknown": "Тут ніч: Сонце під горизонтом."
  },
  "inShadow": {
    "line": "У тіні планети {planet} до {time} за вашим часом ({when}): {planet} затуляє Сонце, і {name} у темряві.",
    "lineLong": "У тіні планети {planet}: {planet} затуляє Сонце, і {name} у темряві.",
    "short": "Темно: у тіні планети {planet} до {time} за вашим часом.",
    "shortLong": "Темно: у тіні планети {planet}."
  },
  "modelCredits": {
    "line": "Модель: {credit} · {licence}",
    "sources": "Відкриті знімки й сторінки, за якими її малювали або з якими звіряли:",
  },
  "frame": {
    "label": "Обертатися разом",
    "title": "Якщо увімкнено, камера обертається разом із цим світом і та сама поверхня лишається в кадрі. Якщо вимкнено, камера нерухома відносно зірок."
  },
  "ephemeris": {
    "drawn": "Намальовано за JPL Horizons, з інтерполяцією: у межах близько {km} км від власної траєкторії JPL.",
    "note": "Мапа має його траєкторію на цей день, з JPL Horizons, з точністю близько {km} км.",
    "noteLate": "Траєкторія JPL для нього починається через {n} хв після цієї миті, і годинник переходить туди. Точність близько {km} км.",
    "noteDay": "Сторінка NASA вказує день. Годинник переходить на {time} UTC — найближчий проліт у траєкторії JPL того дня, з точністю близько {km} км.",
    "failed": "Його траєкторія на цей день не завантажилася, тому годинник залишається на місці. Виберіть його знову, щоб повторити.",
    "span": "Траєкторія JPL для нього йде від {from} до {to}.",
    "before": "Годинник стоїть раніше, тому мапа не має для нього положення.",
    "after": "Годинник стоїть пізніше, тому мапа не має для нього положення.",
    "go": "Перейти до найближчої доступної дати",
    "goBefore": "Перевести годинник на {date}, де починається траєкторія JPL для нього",
    "goAfter": "Перевести годинник на {date}, де закінчується траєкторія JPL для нього"
  },
  "offline": {
    "updateReady": "Готова новіша версія",
    "reload": "Перезавантажити"
  },
  "keepTrip": {
    "keep": "Зберегти для роботи без мережі",
    "keepTitle": "Зберегти голос, моделі й мапи цієї подорожі на цьому пристрої, щоб вона грала без з’єднання",
    "keeping": "Зберігаємо {done} з {total}",
    "kept": "Збережено для роботи без мережі",
    "keptTitle": "Збережено на цьому пристрої. Натисніть, щоб завантажити знову.",
    "keptNote": "Файлів: {n}, {size}, збережено на цьому пристрої. Дані наживо (погода, шторми, супутники) не зберігаються.",
    "again": "Спробувати знову",
    "failedNote": "Збережено файлів: {done} з {total}. Перевірте з’єднання й спробуйте знову."
  },
  "autopilot": {
    "mark": "spaceradar.ai",
    "gateTitle": "Натисніть будь-яку клавішу, щоб почати зі звуком",
    "gateTitleTouch": "Торкніться екрана, щоб почати зі звуком",
    "gateNote": "Якщо нікого немає, почнеться без звуку, з підписами, за {n} с.",
    "upNext": "Наступна подорож",
    "shape": "Зупинок: {n} · {m} хв",
    "take": "Взяти керування",
    "takeTitle": "Зупинити подорожі й рухати мапу самому"
  },
  "drift": {
    "name": "Дрейф",
    "pause": "Пауза (пробіл)",
    "resume": "Далі (пробіл)",
    "next": "Наступне місце (N)",
    "options": "Параметри",
    "optionsTitle": "Через що мандрувати, що показувати і в якому темпі",
    "leave": "Припинити дрейф (Escape)",
    "through": "Мандрувати крізь",
    "cats": {
      "craft": "Космічні апарати",
      "worlds": "Світи",
      "small": "Малі тіла",
      "stars": "Зорі",
      "deep": "Далекий космос"
    },
    "show": "Показувати",
    "real": "Справжні моделі",
    "realTitle": "Лише те, що має справжню модель, мапу чи фотографію",
    "names": "Назви",
    "namesTitle": "Назва й числа біля кожного місця",
    "bare": "Лише космос",
    "bareTitle": "Тільки небо й те, що в ньому: без назв, позначок, ліній і панелей",
    "pace": "Темп",
    "paces": {
      "calm": "Спокійний",
      "steady": "Рівний",
      "brisk": "Жвавий"
    },
    "hint": "Дрейф. Потягніть мапу, щоб узяти керування",
    "nothing": "З такими параметрами немає крізь що мандрувати",
    "notFromGround": "Дрейф починається з космосу, а не із землі"
  },
  "tour": {
    "label": "Тур",
    "micro": "Тур",
    "count": "{n} / {of}",
    "next": "Далі",
    "nextTitle": "Наступний крок (N)",
    "done": "Готово",
    "doneTitle": "Завершити тур",
    "skip": "Пропустити",
    "skipTitle": "Вийти з туру (Escape)",
    "voice": "Голос",
    "voiceTitle": "Читати кожен крок уголос синтетичним голосом",
    "waited": "Роздивіться, а потім ідіть далі.",
    "invite": "Ви тут уперше: пройдіть тур",
    "inviteTitle": "Вісім кроків мапою"
  },
  "undo": {
    "moved": "Переміщено до: {name}",
    "movedNowhere": "Вигляд змінився",
    "night": "Ніч у місці {name}: широкий вигляд",
    "back": "Назад, де ви були",
    "done": "Знову там, де ви були"
  },
  "searchRows": {
    "kinds": {
      "sun": "Зоря",
      "planet": "Планета",
      "moon": "Природний супутник",
      "station": "Космічна станція",
      "satellite": "Супутник",
      "telescope": "Космічний телескоп",
      "probe": "Космічний апарат",
      "rocket": "Ракета",
      "launch": "Запуск",
      "debris": "Уламки",
      "asteroid": "Астероїд",
      "comet": "Комета",
      "site": "Місце",
      "landing": "Місце посадки",
      "star": "Зоря",
      "exoplanet": "Планета іншої зорі",
      "dso": "Об’єкт далекого космосу",
      "storm": "Тропічний шторм",
      "oddity": "Дивина",
      "earthevent": "Подія на Землі",
      "blackhole": "Чорна діра",
      "pulsar": "Пульсар",
      "magnetar": "Магнетар",
      "quasar": "Квазар",
      "galaxy": "Галактика",
      "cluster": "Скупчення галактик",
      "browndwarf": "Коричневий карлик",
      "whitedwarf": "Білий карлик"
    },
    "upNow": "зараз над горизонтом, {compass}",
    "lowNow": "зараз низько, {compass}",
    "downNow": "зараз під вашим горизонтом",
    "trip": "Подорож",
    "starPattern": "Сузір’я",
    "asterism": "Фігура із зір у сузір’ї {name}",
    "fleet": "Супутникове угруповання · натисніть, щоб підсвітити його на глобусі",
    "mission": "Місія",
    "eventName": "{mission}: {title}",
    "event": "Подія місії · {date}",
    "eventNoDate": "Подія місії",
    "group": "Угруповання · супутників на мапі: {n} · натисніть, щоб побачити список",
    "nearMe": "Біля мене цієї ночі",
    "nearMeSub": "Що є на вашому небі"
  },
  "countdown": {
    "go": "Дозвіл на запуск",
    "tbc": "Час уточнюється",
    "tbd": "Час не визначено",
    "hold": "Утримання: відлік зупинено",
    "inFlight": "У польоті",
    "success": "Запущено",
    "deployed": "Корисне навантаження розгорнуто",
    "failure": "Запуск не вдався",
    "partial": "Часткова невдача",
    "byPlan": "За планом. Новіших відомостей немає",
    "byPlanClimbing": "За планом, іде вгору. Новіших відомостей немає",
    "age": "прочитано {age}"
  },
  "today": {
    "title": "Сьогодні",
    "moonTitle": "Місяць: {phase}",
    "moonLine": "{pct} % освітлено · {next}: {date}",
    "moonNext": [
      "новий Місяць",
      "перша чверть",
      "повний Місяць",
      "остання чверть"
    ],
    "approachLine": "{value} · {detail}",
    "launchedKicker": "Останні 30 діб",
    "launched": "Нових об’єктів на орбіті: {n}",
    "launchedLine": "Найновіший: {name}",
    "debris": "Уламки в цифрах",
    "debrisClose": "Закрити вигляд уламків",
    "debrisTitle": "Рахує все, що відстежується на орбіті. Читає весь каталог, близько 1,5 МБ"
  },
  "sentence": {
    "one": "{a}.",
    "two": "{a}, і {b}.",
    "title": "З джерел: {sources}. Натисніть, щоб перейти",
    "names": {
      "sat-25544": "МКС",
      "sat-48274": "Тяньгун"
    },
    "pass": "{name} пролітає над вами {when}",
    "launch": "{name} має злетіти {when}",
    "showerToday": "сьогодні пік потоку {name}",
    "showerTomorrow": "завтра пік потоку {name}",
    "moonName": "Місяць",
    "moonPhases": [
      "молодик",
      "",
      "повня",
      ""
    ],
    "moonToday": "Місяць сьогодні — {phase}",
    "moonOne": "до фази «{phase}» лишився один день",
    "moonDays": "до фази «{phase}» лишилося днів: {n}",
    "moonLit": "Місяць освітлений на {pct} %",
    "crew": "зараз на орбіті людей: {n}",
    "crewOne": "зараз на орбіті одна людина",
    "storms": "штормів зараз: {n}",
    "stormOne": "зараз крутиться один шторм",
    "approach": "{name} пролітає повз Землю {when}",
    "launched": "за 30 діб на орбіту потрапило нових об’єктів: {n}",
    "dateToday": "сьогодні {date}",
    "dateClock": "годинник показує {date}",
    "sources": {
      "pass": "елементи орбіт CelesTrak",
      "launch": "Launch Library 2",
      "shower": "календар метеорних потоків IMO",
      "moon": "Astronomy Engine",
      "crew": "Launch Library 2",
      "storms": "GDACS",
      "approach": "NASA JPL",
      "launched": "CelesTrak",
      "clock": "годинник вашого пристрою"
    }
  },
  "wonder": {
    "kicker": "Диво дня",
    "label": "Диво дня: {title}"
  },
  "story": {
    "kicker": "Історія цього тижня · тиждень {week}",
    "label": "Історія цього тижня: {title}",
    "ruleTitle": "Як це обчислено: {rule}",
    "lowest": {
      "title": "Найнижчий у нашому каталозі: {name}",
      "line": "Ніколи вище {apogee} км, спускається до {perigee} км, виток за {min} хв.",
      "rule": "Найнижча найвища точка з {n} наборів елементів, молодших за 7 діб"
    },
    "farthest": {
      "title": "Найдальший у нашому каталозі: {name}",
      "line": "Віддаляється до {apogee} км, повертається до {perigee} км, один виток за {lap}.",
      "hours": "{n} год",
      "days": "{n} діб",
      "rule": "Найвища точка з {n} наборів елементів, молодших за 7 діб"
    },
    "busiest": {
      "title": "Найзаселеніша висота в нашому каталозі: від {lo} до {hi} км",
      "line": "{n} із {total} наших об’єктів літають там: {pct} зі 100.",
      "rule": "Найповніші {band} км середньої висоти в {n} наборах, молодших за 7 діб"
    },
    "oldest": {
      "title": "Найстаріший запуск у нашому каталозі: {name}",
      "line": "Запущено у {year} році; років на орбіті: {years}; виток за {min} хв.",
      "rule": "Найраніший рік запуску з {n} наборів елементів, молодших за 7 діб"
    }
  },
  "happened": {
    "flown": "Старт: {age}",
    "lost": "Невдалий запуск {age}"
  },
  "passport": {
    "title": "Паспорт",
    "openTitle": "Де ви побували, зберігається лише в цьому браузері",
    "summary": "{places} · подорожі: {n} з {total}",
    "places": "місця: {n}",
    "placeOne": "місце: {n}",
    "kept": "Зберігається лише в цьому браузері, ніколи не надсилається.",
    "notKept": "Цей браузер нічого не зберігає, тож тут порожньо.",
    "placesTitle": "Місця, які ви відкривали",
    "tripsTitle": "Завершені подорожі",
    "outOf": "{n} з {total}",
    "barLabel": "Завершено подорожей: {n} з {total}",
    "placeTitle": "Перейти до: {name}",
    "noPlaces": "Місць ще немає. Відкрийте одне на мапі.",
    "noTrips": "Завершених подорожей ще немає.",
    "seenTitle": "Бачено на власні очі",
    "noSeen": "Нічого ще не позначено. На картці є кнопка «Бачено».",
    "seenIt": "Бачено",
    "toolsLabel": "Ще для цього об’єкта",
    "seenOn": "Бачено {date}",
    "seenTitleOff": "Позначте, коли побачите це власними очима",
    "seenTitleOn": "Позначено як бачене. Натисніть, щоб зняти позначку",
    "seenNotKept": "Цей браузер нічого не зберігає, тож позначка не залишиться",
    "remind": "Нагадати",
    "remindTitle": "Завантажує файл календаря з нагадуванням: {title}",
    "forget": "Забути мене",
    "forgetConfirm": "Так, забути",
    "forgetTitle": "Очищає тут паспорт, сердечка, результати, позначки маршрутів і вибір звуку",
    "forgotten": "Забуто. Цей браузер тепер нічого не зберігає.",
    "stamp": "Подорож {n} з {total} · {date}",
    "stampPlaces": "{places} (відкрито досі)",
    "resume": "Продовжити із зупинки {n}"
  },
  "kept": {
    "title": "Що цей сайт зберігає на вашому пристрої",
    "lines": [
      "Ваш паспорт: відкриті місця, завершені подорожі, позначене як бачене.",
      "Ваші сердечка: те, що ви додали до обраного.",
      "Ваш результат у трьох запитаннях кожної подорожі та кроки навчальних маршрутів, позначені як пройдені.",
      "Ваш вибір звуку й голосу та те, як ви залишили панелі.",
      "Копія даних, які він прочитав востаннє, щоб мапа відкривалася без з’єднання.",
      "Поки екран грає сам, короткий журнал його подорожей, лише для цієї вкладки."
    ],
    "place": "Ваше місце округлюється до десятої частки градуса й зберігається лише поки відкрита ця сторінка.",
    "none": "Нічого з цього нікуди не надсилається. Мапі не потрібен обліковий запис, а аналітика працює, лише якщо ви погодитеся. «Забути мене» в паспорті очищає паспорт, сердечка, результати, позначки навчальних маршрутів і вибір звуку."
  },
  "buildInfo": {
    "line": "Зібрано з {sha}, {date}",
    "title": "Коміт, з якого зібрано цей сайт, на GitHub",
    "href": "https://github.com/Sara-Managed-Projects/space-radar/commit/{sha}"
  },
  "realLook": {
    "title": "Чи так виглядає космос?",
    "lead": "Де розташовані об’єкти й як вони рухаються, виміряно або обчислено. Як вони виглядають, походить із трьох видів зображень.",
    "kinds": [
      [
        "Тривимірна модель",
        "Туманності й галактики — це тривимірні моделі, побудовані за опублікованими вимірюваннями, а їхнє світло взято з фотографій телескопів (довгі витримки); та з них, що ще не має моделі, — м’яке сяйво її розміру. Для ока той самий газ — слабке сіре сяйво. На картці можна показати фотографію поряд із моделлю."
      ],
      [
        "Мапа на моделі",
        "Планети й супутники — це кулі, на які натягнуто мапи зі знімків космічних апаратів, деякі з них згладжено художником. Космічні апарати — тривимірні моделі: файли, опубліковані NASA, там, де вони є, і наші власні моделі за опублікованими розмірами та знімками. Кожна картка каже, яка саме. Світло на них обчислено для показаної миті."
      ],
      [
        "Художнє зображення",
        "Ніхто не бачив поверхні планети іншої зорі. Їхній вигляд уявлено за виміряним розміром і температурою, і їхні картки про це кажуть."
      ]
    ],
    "foot": "Розміри й відстані іноді змінено, щоб річ узагалі можна було побачити. Де це так, про це кажуть картка чи малюнок."
  },
  "debris": {
    "title": "Уламки на орбіті",
    "reading": "Читаємо каталог, близько 1,5 МБ",
    "failed": "Каталог не вдалося прочитати.",
    "retry": "Спробувати знову",
    "empty": "У каталозі немає нічого на орбіті.",
    "lead": "{gone} із {total} об’єктів, які відстежуються на орбіті, уже не працюють.",
    "kinds": {
      "debris": "шматків уламків",
      "rocket": "відпрацьованих ступенів ракет",
      "dead": "мертвих супутників",
      "working": "діючих супутників"
    },
    "bandsTitle": "За висотою",
    "bands": {
      "low": "До 600 км",
      "crowded": "Від 600 до 1 000 км",
      "upper": "Від 1 000 до 2 000 км",
      "medium": "Від 2 000 до 34 000 км",
      "geo": "Близько 36 000 км",
      "beyond": "Понад 37 600 км",
      "stretched": "Витягнуті орбіти"
    },
    "bandAria": "{band}: усього {total}. Уламків: {debris}, ступенів ракет: {rocket}, мертвих супутників: {dead}, діючих: {working}.",
    "show": "Показати на мапі",
    "hide": "Сховати з мапи",
    "showTitle": "Кожен уламок і відпрацьована ракета, пофарбовані за видом",
    "drawn": "Крапок: {n}. Сірі — уламки, жовті — відпрацьовані ракети. Кожна на справжній висоті й зі справжнім нахилом, у вигаданому місці своєї орбіти.",
    "storiesTitle": "З каталогу",
    "oneObject": "один",
    "objects": "{n}",
    "oneLaunch": "один",
    "launches": "{n}",
    "oneThing": "один",
    "things": "{n}",
    "storyLaunched": "За тиждень до {date} до каталогу додано об’єктів: {objects}; запусків: {launches}.",
    "storyCameDown": "За той тиждень зійшло з орбіти: {things}.",
    "storyCameDownBiggest": "За той тиждень зійшло з орбіти: {things}, найбільший з них — {name}.",
    "storyCloud": "Найбільша хмара уламків — від {name}: на орбіті ще шматків: {pieces}.",
    "storyClouds": "Найбільші хмари уламків: {name}, на орбіті ще шматків: {pieces}; далі {name2}, {pieces2}, і {name3}, {pieces3}.",
    "storyOldest": "Найстаріший об’єкт, що досі на орбіті, — {name}, запущений у {year} році; років на орбіті: {years}.",
    "untracked": "Надто малі для відстеження, за моделлю ESA: приблизно {mid} млн шматків завбільшки 1–10 см і {small} млн завбільшки від 1 мм до 1 см, станом на {when}. Це оцінка, а не підрахунок.",
    "untrackedSource": "Статистика космічного середовища ESA",
    "honesty": "Підраховано за каталогом CelesTrak, прочитаним {date}: те, що може відстежити радар, від приблизно 10 см у поперечнику. Менших шматків набагато більше, і їх немає в жодному каталозі. Де крапка на своїй орбіті, ілюстративно.",
    "drawnPlaced": "Крапок: {n}. Сірі — уламки, жовті — відпрацьовані ракети. {placed} стоять там, де їх ставить власний набір елементів орбіти; решта {rest} — на справжній висоті й зі справжнім нахилом, у вигаданому місці орбіти.",
    "honestyPlaced": "Підраховано за каталогом CelesTrak, прочитаним {date}: те, що може відстежити радар, від приблизно 10 см у поперечнику. Менших шматків набагато більше, і їх немає в жодному каталозі. Місця взято з наборів елементів CelesTrak від {built}; крапка без опублікованого набору елементів стоїть у вигаданому місці своєї орбіти, і її картка про це каже."
  },
  "klassFar": {
    "dwarf": "Карликова планета",
    "interstellar": "Міжзоряний об’єкт"
  },
  "moments": {
    "title": "Чого ви тут шукаєте",
    "wonder": {
      "id": "wonder",
      "label": "Диво",
      "hint": "Облітайте мапу й торкайтеся чого завгодно."
    },
    "now": {
      "id": "now",
      "label": "Зараз",
      "hint": "Що над вашою головою просто цієї хвилини."
    },
    "next": {
      "id": "next",
      "label": "Далі",
      "hint": "Що наближається і коли."
    }
  },
  "audio": {
    "on": "Звук: увімк.",
    "off": "Звук: вимк.",
    "toggleTitle": "Музика й звуки. Вимкнені, поки ви їх не ввімкнете; запам’ятовується на цьому пристрої.",
    "mute": "Вимкнути",
    "unmute": "Звук",
    "muteTitle": "Вимкнути музику й звуки",
    "unmuteTitle": "Ввімкнути музику й звуки",
    "panelTitle": "Звук",
    "panelNote": "Тиха музика для мапи та її подорожей. Нічого не завантажується, поки ви її не ввімкнете.",
    "creditsLine": "Музика й звуки: {credits}",
    "narrationCredit": "Озвучення: синтетичний голос, Kokoro-82M (af_heart), Apache-2.0"
  },
  "dwarfLook": {
    "colour": "Намальовано кольором, який виміряно в його світлі (B−V {bv}, V−R {vr}), настільки яскравим, наскільки його поверхня відбиває світло (альбедо {albedo}), на шкалі, стиснутій так, щоб найтемніший із цих світів усе ще було видно.",
    "colourRed": "Намальовано кольором, який виміряно в його світлі (B−V {bv}, V−R {vr}), — одним із найчервоніших у Сонячній системі, настільки яскравим, наскільки його поверхня відбиває світло (альбедо {albedo}), на шкалі, стиснутій так, щоб найтемніший із цих світів усе ще було видно.",
    "shapeEgg": "Його форма — яйце, яке виміряли за його кривою блиску та за покриттям зорі в 2017 році, {a} × {b} × {c} км.",
    "shapeMeasured": "Його форма — та, яку виміряли за покриттями зір.",
    "shapeUnknown": "Його форму ніколи не вимірювали, тому його намальовано круглим.",
    "ring": "Його кільце на виміряній відстані, виміряної ширини й непрозорості; як кільце нахилене на небі, не намальовано.",
    "faintRings": "Два його кільця, знайдені в 2023 році, надто слабкі, щоб їх було видно з їхньою справжньою непрозорістю, тому їх не намальовано.",
    "surface": "Жоден телескоп не розгледів його поверхні: нічого на ній не намальовано, і його показано нерухомим, без обертання.",
    "source": "Числа: {src}."
  },
  "worldFace": {
    "titan": {
      "title": "Титан у двох видах",
      "modes": {
        "own": "Інфрачервоний",
        "radar": "Радар"
      },
      "notes": {
        "own": "Поверхня Титана такою, якою її бачила камера Cassini крізь серпанок у ближньому інфрачервоному світлі (938 нм), у помаранчевому кольорі серпанку. Моря на півночі затемнено вздовж обрисів, які накреслив радар Cassini, а зблизька, де в них віддзеркалюється Сонце, вони виблискують: де падає відблиск, обчислено; його розмір і яскравість ілюстративні.",
        "radar": "Смуги поверхні Титана такими, якими їх бачив радар Cassini крізь серпанок у 2004–2015 роках: світле — це нерівна поверхня або поверхня, нахилена до радара, темне — гладка, а моря рідкого метану й етану чорні. Сірий колір наш: радар не має кольору. Радар охопив 61 % Титана; між його смугами крізь них проглядає притемнена інфрачервона мапа, помаранчева. USGS Astrogeology і NASA/JPL-Caltech, суспільне надбання."
      }
    },
    "venus": {
      "title": "Венера у двох видах",
      "modes": {
        "own": "Хмари",
        "surface": "Поверхня"
      },
      "notes": {
        "own": "Верхівки хмар — це все, що око чи телескоп будь-коли бачать на Венері.",
        "surface": "Поверхня під хмарами, змальована радаром з орбіти апаратом NASA Magellan у 1990–1992 роках. Світле — нерівна поверхня, темне — гладка. Помаранчевий колір додано, а смуги, яких Magellan не охопив, заповнено від їхніх країв. Вона освітлена Сонцем так, ніби хмар немає: її гори й уступи за висотоміром Magellan, намальовані вшестеро вищими, відкидають тіні. Вона не рухається разом із хмарами."
      }
    },
    "jupiter": {
      "title": "Юпітер у двох видах",
      "modes": {
        "own": "Мапа художника",
        "hubble": "Яким його бачив Hubble"
      },
      "notes": {
        "own": "Мапа художника, зроблена зі знімків космічних апаратів і згладжена (Solar System Scope). Це зображення, яке знає більшість людей.",
        "hubble": "Юпітер таким, яким його змалював Hubble 11 грудня 2025 року. Смуги там, де вони були того дня, і жодна хмара не там, де вона сьогодні. Кольори — червоний, зелений і фіолетовий фільтри Hubble, трохи жовтіші, ніж побачило б око. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, адаптовано."
      }
    },
    "saturn": {
      "title": "Сатурн у двох видах",
      "modes": {
        "own": "Мапа художника",
        "hubble": "Яким його бачив Hubble"
      },
      "notes": {
        "own": "Мапа художника, зроблена зі знімків космічних апаратів і згладжена (Solar System Scope). Це зображення, яке знає більшість людей.",
        "hubble": "Сатурн таким, яким його змалював Hubble 29 серпня 2025 року, у червоному, зеленому й фіолетовому фільтрах, трохи жовтішим, ніж побачило б око. Смугу на екваторі, яку того дня закривали кільця, заповнено за хмарами по обидва боки від неї. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, адаптовано."
      }
    },
    "uranus": {
      "title": "Уран у двох видах",
      "modes": {
        "own": "Мапа художника",
        "hubble": "Яким його бачив Hubble"
      },
      "notes": {
        "own": "Мапа художника, зроблена зі знімків космічних апаратів і згладжена (Solar System Scope). Це зображення, яке знає більшість людей.",
        "hubble": "Уран таким, яким його змалював Hubble 23 жовтня 2025 року. Планета лежить на боці, а її північний полюс повернутий до нас, тож Hubble бачив лише північну половину; південній половині дано колір екватора, а не вгадано. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, адаптовано."
      }
    },
    "neptune": {
      "title": "Нептун у двох видах",
      "modes": {
        "own": "Мапа художника",
        "hubble": "Яким його бачив Hubble"
      },
      "notes": {
        "own": "Мапа художника, зроблена зі знімків космічних апаратів і згладжена (Solar System Scope). Це зображення, яке знає більшість людей.",
        "hubble": "Нептун таким, яким його змалював Hubble 24 серпня 2025 року: блідіший за відомі знімки. Далека північ була поза полем зору Hubble, і їй дано колір останніх хмар, які він бачив, а не вгадано. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, адаптовано."
      }
    }
  },
  "exposure": {
    "panelTitle": "Експозиція",
    "modes": {
      "eye": "Око",
      "camera": "Камера",
      "deep": "Глибока"
    },
    "notes": {
      "eye": "Те, що ви побачили б із темного місця: слабко й сіро.",
      "camera": "Довга експозиція: хвилини світла, як його накопичує камера.",
      "deep": "Розтягнення, як в обсерваторії: найслабший газ підсилено."
    },
    "real": "Газ справжній і слабкий: для ока біля телескопа це сіре сяйво, бо нічний зір не бачить кольору. Мапа малює його як тривимірну модель; фотографія, яку показує повзунок, — довга експозиція.",
    "colours": {
      "broadband": "Знято крізь широкі кольорові фільтри ({filters}), тож кольори близькі до того, що побачило б набагато чутливіше око.",
      "mixed": "Знято крізь широкі кольорові фільтри з доданим вузьким для світного водню ({filters}), тож червоний газ тут сильніший, ніж його знайшло б око.",
      "narrowband": "Його кольори умовні: кожен із них — світло одного газу крізь вузький фільтр ({filters}), обране, щоб показати будову, а не те, що побачило б око.",
      "infrared": "Знято в інфрачервоному світлі, якого не бачить жодне око ({filters}), тож усі кольори тут обрано: вони показують, що там є, а не те, що побачило б око.",
      "unstated": "Його архів не вказує, які фільтри використано, тож ми не кажемо, чи це кольори, які побачило б око."
    },
    "part": "Показано {part}, а не цілий об’єкт.",
    "creditLead": "Знімок: ",
    "creditTail": " · {licence}, краї розмито, а небо затемнено нами"
  },
  "look": {
    "panelTitle": "Вигляд",
    "modes": {
      "measured": "Виміряний",
      "film": "Кіно"
    },
    "titles": {
      "measured": "Лише те, що виміряно або змодельовано, зі справжньою швидкістю",
      "film": "Додає згенеровані деталі й ілюстративну погоду"
    }
  },
  "lookSaid": {
    "measured": "Вигляд «Виміряний»: нічого згенерованого чи ілюстративного на ньому не намальовано.",
    "film": "Вигляд «Кіно»: намальовано згенеровані деталі й ілюстративну погоду.",
    "worlds": {
      "saturn": "Погода: смуги рухаються зі швидкістю вітру, яку виміряв Cassini. Змодельований рух, а не сьогоднішні хмари."
    },
    "also": {
      "venus": "Про блискавки на Венері повідомлялося, і суперечки тривають; жодної не намальовано."
    },
    "turning": {
      "jupiter": "Зблизька Овал BA і три білі овали обертаються там, де вони є на мапі."
    },
    "poles": {
      "jupiter": "Циклони навколо кожного полюса змодельовано за спостереженнями Juno 2017 року: вісім навколо одного на півночі й п’ять на півдні. Це реконструкція, а не фотографія."
    },
    "sun": {
      "measured": "Вигляд «Виміряний»: згенеровану зернистість вимкнено, а корону й протуберанці втримано нерухомими.",
      "film": "Вигляд «Кіно»: зернистість згенеровано, а корона й протуберанці рухаються так, як намальовано, а не так, як виміряно."
    }
  },
  "otherLight": {
    "panelTitle": "Інше світло",
    "bands": {
      "visible": "Видиме",
      "nearinfrared": "Близьке інфрачервоне",
      "infrared": "Середнє інфрачервоне",
      "microwave": "Мікрохвильове",
      "gamma": "Гамма-промені"
    },
    "notes": {
      "visible": "Небо таким, яким його бачать очі й камери.",
      "nearinfrared": "Близьке інфрачервоне, умовні кольори: світло зір крізь пил.",
      "infrared": "Середнє інфрачервоне, умовні кольори: теплий пил і холодні зорі.",
      "microwave": "Мікрохвилі як яскравість: Галактика над найдавнішим світлом.",
      "gamma": "Гамма-промені, умовні кольори: пульсари, блазари, сяйво космічних променів."
    },
    "colours": {
      "nearinfrared": "Червоний — 2,2 мкм, зелений — 1,7 мкм, синій — 1,2 мкм (2MASS)",
      "infrared": "Червоний — 22 мкм, зелений — 4,6 мкм, синій — 3,4 мкм (WISE)",
      "microwave": "Один діапазон, 94 ГГц, намальований як яскравість (WMAP)",
      "gamma": "Червоний — від 0,3 до 1 ГеВ, зелений — від 1 до 3, синій — понад 3 (Fermi)"
    },
    "mixLabel": "Від видимого неба до: {band}",
    "mixLabelFrom": "Від: {from}, до: {band}",
    "mixValue": "{pct} % {band}",
    "fromLabel": "Від",
    "fromGroup": "Світло, з якого починається повзунок",
    "blink": "Блимнути",
    "blinkTitle": "Перейти до іншого кінця повзунка",
    "whyPair": { "nearinfrared_infrared": "Близьке інфрачервоне бачить крізь пил, середнє — його світіння." },
    "whyAny": "Два світла, одне небо: кожне показує те, що ховає інше.",
    "loading": "Завантажуємо знімок усього неба.",
    "failed": "Цей знімок не надійшов. Небо таке, як було.",
    "creditLead": "Огляд: ",
    "creditAnd": " і ",
    "creditTail": ". Плитки: CDS, Страсбург."
  },
  "overlay": {
    "panelTitle": "Дані про Землю",
    "keyTitle": "На глобусі зараз",
    "keyOff": "Зняти",
    "keyOffTitle": "Показати Землю такою, яка вона є",
    "none": "Нічого",
    "loading": "Просимо в NASA знімок.",
    "failed": "Цей знімок не надійшов. Глобус такий, як був.",
    "noEarth": "Показується на Землі, коли вона в полі зору.",
    "line": "{what} {dated} {made} {credit}",
    "dated": {
      "daily": "Знімок за {date}.",
      "monthly": "Знімок — середнє за {date}."
    },
    "made": {
      "measured": "Виміряно з орбіти; порожньо там, де нічого не побачено.",
      "analysed": "Виміряно, а прогалини заповнено.",
      "modelled": "Модель погоди, яку годують вимірюваннями, а не прямий знімок."
    },
    "credit": "Дані: {credit}, через NASA GIBS. Мапа даних, а не фотографія.",
    "wind": {
      "title": "Вітер",
      "loading": "Просимо поле вітру.",
      "failed": "Поле вітру не надійшло. Глобус такий, як був.",
      "what": "Вітер на висоті десяти метрів над землею; колір — його швидкість.",
      "dated": "Прогноз на {date}, {time} UTC.",
      "mean": "У середньому близько {mean} м/с, до {max}.",
      "sped": "За секунду смуги проходять {n} год вітру.",
      "spedDay": "За секунду смуги проходять добу вітру.",
      "still": "Кожна смуга — шматок потоку, що стоїть на місці.",
      "credit": "Дані: {credit}. Модель погоди, а не вимірювання."
    },
    "currents": {
      "title": "Океанічні течії",
      "loading": "Просимо океанічні течії.",
      "failed": "Сьогоднішніх океанічних течій тут немає. Глобус такий, як був.",
      "what": "Течії на поверхні моря; колір — температура води.",
      "dated": "Обчислено за висотою моря, яку супутники виміряли {date}: стійкий потік, без припливів і вітрового дрейфу, найменш певний на екваторі.",
      "tempDated": "Температуру виміряно {date}, прогалини заповнено.",
      "tempMissing": "Сіра смуга — вода без температури в даних.",
      "sped": "За секунду смуги проходять {n} діб дрейфу; довга смуга — швидка вода.",
      "spedHours": "За секунду смуги проходять {n} год дрейфу; довга смуга — швидка вода.",
      "still": "Кожна смуга — шматок потоку, що стоїть на місці; довга — швидка вода.",
      "credit": "Дані: {credit}."
    },
    "legendAria": "{title}, від {low} до {high} {unit}",
    "legendHigh": "{high} {unit}"
  },
  "figures": {
    "line": "Фігури — це традиція, намальована нами; зорі в їхніх кутах — на виміряних відстанях.",
    "lineSky": "Фігури — це традиція, намальована нами, поверх зір такими, якими їх видно із Землі.",
    "ecliptic": "Пунктирна лінія — екліптика, шлях Сонця протягом року.",
    "distance": "{n} св. р.",
    "namedDistance": "{name}, {n} св. р."
  },
  "colourKey": {
    "title": "Колір за",
    "unknown": "для них невідомо",
    "scope": "Рахуємо те, що звідси намальовано, на ввімкнених шарах.",
    "byLayer": "Форма — яка є; колір — її шар.",
    "crewed": "із них збудовано для екіпажу",
    "swarm": "із них у великому угрупованні"
  },
  "trajectory": {
    "label": "Його шлях, наступні півтора витка",
    "ariaLabel": "Висота з часом і наземний слід на пласкій мапі",
    "km": "{n} км",
    "now": "зараз",
    "laps": "через 1½ витка",
    "north": "Пн",
    "south": "Пд",
    "note": "Обчислено за тими самими елементами, що й крапка; мапа — це поверхня просто під ним."
  },
  "timeFacts": {
    "label": "Наступні 90 хвилин",
    "barLabel": "Сонячне світло й тінь протягом наступних 90 хвилин: {parts}",
    "barSunlit": "{mins} хв на світлі",
    "barShadow": "{mins} хв у тіні Землі",
    "now": "зараз",
    "end": "+90 хв",
    "entersShadowIn": "Заходить у тінь Землі через {mins}",
    "entersSunlightIn": "Виходить на сонячне світло через {mins}",
    "entersShadowAt": "Заходить у тінь Землі о {time}",
    "entersSunlightAt": "Виходить на сонячне світло о {time}",
    "allSunlit": "На світлі всі наступні 90 хвилин",
    "allShadow": "У тіні Землі всі наступні 90 хвилин",
    "minutes": "{n} хв",
    "underAMinute": "менш як 1 хв",
    "lapIn": "Завершує цей виток через {mmss}",
    "lapAt": "Завершує цей виток о {time}",
    "orbit": "Виток № {n} від запуску",
    "orbitNote": "Виведено: підрахунок каталогу на епоху елементів плюс витки відтоді.",
    "launched": "Запущено у {year} році",
    "nowSunlit": "На світлі",
    "nowShadow": "У тіні Землі",
    "shadowIn": "тінь через {mins}",
    "sunlightIn": "світло через {mins}",
    "shadowAt": "тінь о {time}",
    "sunlightAt": "світло о {time}",
    "lapEndsIn": "виток закінчується через {mmss}",
    "lapEndsAt": "виток закінчується о {time}"
  },
  "train": {
    "label": "У потязі",
    "oneOf": "Один із {n}, запущених разом ({designator}).",
    "youLead": "Цей іде першим.",
    "leads": "Першим іде {name}; місце цього в ряду: {position}.",
    "stillRaising": "Ще піднімаються одним рядом, приблизно на {alt} км угору, — той ряд вогнів, про який розповідають люди.",
    "spreadOut": "Тепер розійшлися, приблизно на {alt} км угору; це вже не лінія на небі."
  },
  "aboard": {
    "label": "Також на борту",
    "openTitle": "Відкрити картку цього",
    "note": "У них немає власної крапки. Вони точно там, де цей апарат, бо прикріплені до нього.",
    "backTitle": "Відкрити картку апарата, що це несе"
  },
  "myth": {
    "label": "Часто кажуть",
    "line": "{claim} — {correction}",
    "contested": "Часто кажуть, і це справді оспорюється: {claim} — {correction}"
  },
  "source": {
    "prefix": "Джерело",
    "unknown": "Джерело не записано",
    "fetched": "прочитано {age}",
    "waypoint": "Положення: шляхова точка NASA за сол {sol} ({date})"
  },
  "photo": {
    "title": "Скласти знімок",
    "barLabel": "Знімок",
    "shapesLabel": "Форма",
    "shapes": {
      "16:9": "16:9",
      "1:1": "1:1",
      "4:5": "4:5",
      "9:16": "9:16"
    },
    "shapeTitle": "Скадрувати знімок у форматі {shape}",
    "caption": "Підпис",
    "captionTitle": "Смужка з назвою, датою й адресою",
    "save": "Зберегти знімок",
    "saveTitle": "Зберегти те, що в рамці, як JPEG",
    "saveTitlePng": "Зберегти те, що в рамці, як PNG",
    "timeLabel": "Час",
    "earlier": "Раніше",
    "later": "Пізніше",
    "timeTitle": "{dir}: крок — {unit}, як у мітці часу",
    "lens": "Об’єктив",
    "lensValue": "{n}°",
    "lensTitle": "Поле зору, {n} градусів. Вузьке — довгий об’єктив; широке охоплює більше",
    "png": "PNG",
    "pngTitle": "Зберегти без втрат, більшим файлом",
    "share": "Поділитися",
    "shareTitle": "Передати знімок у меню «Поділитися» цього пристрою",
    "sharedSaved": "Цей пристрій не став ділитися. Натомість знімок збережено",
    "done": "Вийти з режиму фото",
    "making": "Робимо знімок",
    "saved": "Знімок збережено",
    "failed": "Знімок зараз не вдалося зробити",
    "honesty": "Намальовано за виміряними положеннями, а не фотографія"
  },
  "tonight": {
    "title": "Цієї ночі",
    "placeGuess": "Поблизу {place}, вгадано за вашим часовим поясом",
    "placeSet": "З місця {place}",
    "placeMine": "З місця поблизу вас",
    "placeShared": "З місця {place}, яким з вами поділилися",
    "noPlace": "Вкажіть, де ви, щоб побачити, що пролітає над вами.",
    "coords": "{lat}, {lon}",
    "working": "Обчислюємо прольоти цієї ночі…",
    "passLine": "{name} · {time} · від {from} до {to}, у найвищій точці {fists} ({deg}°) · {mins} хв",
    "startsIn": "Починається через {countdown}",
    "startsAt": "Починається о {time}",
    "upNow": "Зараз над горизонтом, дивіться на {dir}",
    "showMe": "Показати",
    "showMeTitle": "Відкрити небо з вашого місця, обличчям туди, де воно сходить",
    "guessCaveat": "Місце вгадано: вкажіть своє місто, щоб час був точним.",
    "satLaunched": "супутник, запущений у {year} році",
    "rocketLaunched": "відпрацьований ступінь ракети, запущений у {year} році",
    "setPlace": "Вказати своє місце",
    "unitRises": "сходить",
    "unitHigh": "у найвищій точці",
    "unitLong": "хв у полі зору",
    "degrees": "{deg}°",
    "path": "Від {from} до {to}",
    "rowDetail": "{time} · {deg} над горизонтом · {mins} хв",
    "nothingTonight": "Цієї ночі над вами не пролітає нічого яскравого.",
    "nextPass": "Далі: {when} · {name}",
    "nothingAtAll": "Три дні над вами не пролітає нічого яскравого.",
    "darkFrom": "Темно з {time}",
    "darkUntil": "Темно до {time}",
    "darkNow": "Зараз темно",
    "neverDark": "Цієї ночі не стемніє",
    "moonRises": "Місяць {pct} %, сходить о {time}",
    "moonUp": "Місяць {pct} %, зараз над горизонтом",
    "moonDown": "Місяць {pct} %, під горизонтом",
    "more": "Більше прольотів",
    "fewer": "Менше прольотів",
    "arcLabel": "Його шлях небом: сходить (напрям: {from}), найвище на {deg}°, заходить (напрям: {to})",
    "cardinals": {
      "N": "Пн",
      "E": "С",
      "S": "Пд",
      "W": "З"
    },
    "best": {
      "title": "Найкраще цієї ночі",
      "nothing": "Цієї ночі нічого особливого немає.",
      "rowTitle": "Показати на небі",
      "passLine": "{t0} {d0} · {t1} {deg}° {d1} · {t2} {d2}",
      "mag": "{mag} зор. вел.",
      "passAria": "{name}: з’являється {t0} {d0}, найвище {t1} на {deg}° {d1}, зникає {t2} {d2}, зоряна величина {mag}.",
      "fades": "Воно згасає в тіні Землі, перш ніж зайти.",
      "appears": "Воно виходить із тіні Землі на півдорозі вгору.",
      "notVisible": "Не видно: небо світле або воно в тіні.",
      "rocket": "Ступінь ракети · {name}",
      "debris": "Уламок · {name}",
      "planetLine": "найкраще о {time} · {deg}° над горизонтом, {dir}",
      "moonTitle": "Місяць · {phase} · {pct} %",
      "moonSets": "заходить о {time}",
      "moonRises": "сходить о {time}",
      "moonAllNight": "над горизонтом усю ніч",
      "phases": {
        "new": "молодик",
        "waxingCrescent": "серп, що росте",
        "firstQuarter": "перша чверть",
        "waxingGibbous": "майже повний, росте",
        "full": "повня",
        "waningGibbous": "майже повний, спадає",
        "lastQuarter": "остання чверть",
        "waningCrescent": "серп, що спадає"
      },
      "showerLine": "до {zhr} за годину · найкраще о {time}, {dir}",
      "dsoLine": "найкраще о {time} · {deg}° над горизонтом, {dir} · {how}",
      "dsoNeeds": {
        "eye": "неозброєним оком",
        "binoculars": "у бінокль"
      },
      "view": "Мій вигляд",
      "viewHeight": "Наскільки високо має бути",
      "facings": {
        "any": "Усе навколо",
        "n": "Північ",
        "e": "Схід",
        "s": "Південь",
        "w": "Захід"
      },
      "facingTitles": {
        "any": "Усе небо",
        "n": "Лише найкраще на півночі",
        "e": "Лише найкраще на сході",
        "s": "Лише найкраще на півдні",
        "w": "Лише найкраще на заході"
      },
      "heights": {
        "0": "Будь-яка висота",
        "15": "Вище 15°",
        "30": "Вище 30°"
      },
      "viewNothing": "Цієї ночі через цю частину неба нічого не проходить.",
      "darkHours": "Темно від {from} до {to}",
      "moonless": "Місяця немає, темна ніч",
      "moonBright": "Місяць {pct} % ховає слабкі зорі",
      "moonFaint": "Місяць {pct} %, світла мало",
      "neverDark": "Цієї ночі не стемніє.",
      "markEnds": "{time} {dir}",
      "markPeak": "{time} {deg}°",
      "honesty": "Обчислено для вашого місця. Яскравість — оцінка."
    },
    "settings": "Більше налаштувань неба",
    "skybar": {
      "title": "Небо",
      "field": "Поле зору",
      "fields": {
        "eye": "Око",
        "binoculars": "Бінокль",
        "telescope": "Телескоп"
      },
      "fieldNotes": {
        "eye": "Таке широке, як ви бачите. Прокрутіть або розведіть пальці, щоб збільшити.",
        "binoculars": "Поле 7°: з’являються слабші зорі.",
        "telescope": "Поле 1°: планети стають дисками."
      },
      "following": "Стежимо за: {name}. Потягніть небо, щоб відпустити.",
      "followSet": "Зайшло: {name}, тож вигляд відпустило.",
      "show": "Лінії та назви",
      "toggles": {
        "figures": "Фігури",
        "names": "Назви",
        "art": "Малюнки",
        "bounds": "Межі",
        "sunPath": "Шлях Сонця",
        "equator": "Екватор",
        "grid": "Сітка",
        "starGrid": "Зоряна сітка",
        "meteors": "Метеори",
        "trails": "Сліди",
        "seeThrough": "Прозора земля"
      },
      "toggleTitles": {
        "seeThrough": "Намалювати землю прозорою, щоб знайти те, що під горизонтом",
        "figures": "Фігури сузір’їв",
        "names": "Назви сузір’їв і яскравих зір",
        "sunPath": "Шлях, яким ідуть Сонце, Місяць і планети",
        "equator": "Екватор неба, над екватором Землі",
        "grid": "Висота й напрям, з лінією північ — південь",
        "starGrid": "Сітка, на якій нанесено зорі",
        "art": "Західні фігури як малюнки, автор — Johan Meuris",
        "bounds": "Офіційні межі 88 сузір’їв",
        "meteors": "Смуги від потоків, активних цієї ночі, з частотою цієї ночі",
        "trails": "Остання година кожної яскравої зорі як довга експозиція"
      },
      "time": "Час на небі",
      "timeNow": "Зараз",
      "timeNowTitle": "Назад до сьогодення",
      "timeDusk": "Сутінки",
      "timeMidnight": "Північ",
      "timeDawn": "Світанок",
      "timeTitles": {
        "dusk": "Кінець цивільних сутінків цього вечора",
        "midnight": "Середина ночі",
        "dawn": "Початок цивільних сутінків уранці"
      },
      "timeStrip": "Потягніть, щоб повернути небо",
      "timeTicks": {
        "dusk": "Сутінки",
        "midnight": "Північ",
        "dawn": "Світанок"
      },
      "timeStripAria": "Час неба: тягніть або користуйтеся стрілками, десять хвилин за крок",
      "timeAt": "{time} · {phase}",
      "timePhases": {
        "day": "день",
        "golden": "низьке Сонце",
        "civil": "цивільні сутінки",
        "nautical": "навігаційні сутінки",
        "astronomical": "астрономічні сутінки",
        "night": "ніч"
      },
      "timeFar": "Так далеко від сьогодні супутників немає: їхні орбіти застарівають.",
      "eyepiece": "Окуляр",
      "eyepieces": {
        "low": "Слабкий · 1°",
        "medium": "Середній · 30′",
        "high": "Сильний · 12′"
      },
      "eyepieceTitles": {
        "low": "Поле в один градус: завширшки як два повні Місяці",
        "medium": "Півградуса: увесь Місяць",
        "high": "П’ята частина градуса: планети як диски"
      },
      "centre": "Що в центрі",
      "centreTitle": "Назвати те, на чому середина вигляду; Enter відкриває його картку",
      "con": {
        "kind": "сузір’я",
        "label": "{name}, сузір’я.",
        "inside": "у сузір’ї {name}"
      },
      "landscape": {
        "city": "Обрій: міський, намальований. Не ваша вулиця.",
        "hills": "Обрій: пагорби, намальовані. Не ваші власні.",
        "coast": "Море в напрямку: {dir}, за мапою води. Суходіл намальовано.",
        "real": "Горизонт: справжній рельєф, за даними {what}. Без будівель і дерев."
      },
      "artWesternOnly": "Малюнки є лише для західних фігур",
      "culture": "Чиє небо",
      "cultures": {
        "western": "Західне",
        "chinese": "Китайське",
        "maori": "Маорі",
        "hawaiian": "Гавайське",
        "samoan": "Самоанське",
        "tongan": "Тонганське",
        "norse": "Скандинавське",
        "boorong": "Boorong"
      },
      "cultureNotes": {
        "western": "88 сузір’їв, про які астрономи домовилися у 1922 році.",
        "chinese": "Близько 300 малих астеризмів. Одне прочитання живого неба.",
        "maori": "Шість фігур. Назви різняться між іві; небо живе.",
        "hawaiian": "Зоряні лінії мореплавця, якими й досі керують курсом.",
        "samoan": "Чотирнадцять фігур самоанських переказів. Жива традиція.",
        "tongan": "Зоряні шляхи й фігури Тонги. Жива традиція.",
        "norse": "Шість фігур, одна реконструкція скандинавського неба.",
        "boorong": "Небо родини Boorong, як його розповіли у 1857 році. Досі живе."
      },
      "cultureCredits": {
        "western": "Малюнки: Johan Meuris, для Stellarium, Free Art License. Carina, Puppis і Vela мають один спільний малюнок; Serpens його не має.",
        "chinese": "Фігури: Sun Shuwei і Karrie Berglund, для Stellarium, CC BY-SA 4.0. Задокументована реконструкція.",
        "maori": "Фігури: Dan Smale, для Stellarium, CC BY-SA 4.0. Задокументована реконструкція.",
        "hawaiian": "Фігури: за Nainoa Thompson, від Kamehameha Schools Kapālama, для Stellarium, CC BY-SA 4.0.",
        "samoan": "Фігури: Jake Fitisemanu разом із самоанськими хранителями, для Stellarium, CC BY-SA 4.0. Задокументована реконструкція.",
        "tongan": "Фігури: Dan Smale, для Stellarium, CC BY-SA 4.0. Задокументована реконструкція за обмеженими джерелами.",
        "norse": "Фігури: Jonas Persson, для Stellarium, CC BY-SA 4.0. Реконструкція, а не запис.",
        "boorong": "Фігури: John Morieson і Alex Cherney, для Stellarium, CC BY-SA 4.0. Одне прочитання живого неба."
      },
      "meteorNote": "{name}: близько {n} за годину на цьому небі.",
      "meteorFew": "{name}: менше одного за годину на цьому небі.",
      "meteorDown": "{name}: радіант під горизонтом, смуг немає.",
      "meteorHonest": "Частота цієї ночі — модель. Смуги ілюстративні.",
      "meteorSporadic": "Цієї ночі потоку немає. Антигеліонне джерело: {n} за годину.",
      "darkness": "Ваше небо",
      "darknessModes": {
        "city": "Місто",
        "town": "Містечко",
        "dark": "Темне місце"
      },
      "darknessAuto": "Авто",
      "darknessAutoTitle": "Визначити вид неба за нічними вогнями у вашому місці",
      "darknessBy": {
        "place": "Оцінено за мапою нічних вогнів NASA у вашому місці.",
        "reading": "Читаємо нічні вогні у вашому місці.",
        "unread": "Мапу нічних вогнів не вдалося прочитати: виберіть своє небо.",
        "trip": "Задано цією зупинкою подорожі."
      },
      "darknessNotes": {
        "city": "Місто: зорі до 4-ї зоряної величини, без Чумацького Шляху.",
        "town": "Край містечка: зорі до 5,3 зор. вел.",
        "dark": "Темне місце: зорі до 6,5 і Чумацький Шлях."
      },
      "point": {
        "row": "Спрямуйте телефон",
        "on": "Спрямуйте телефон",
        "title": "Підніміть телефон: вигляд повертається разом із ним",
        "note": "Підніміть телефон до неба й повертайтеся. Вигляд іде за вами.",
        "noPlace": "Потрібне ваше місце, щоб знати, де північ.",
        "denied": "Телефон відмовив у доступі до датчика руху. Перетягування все одно працює.",
        "deniedHow": "Щоб дозволити: перезавантажте сторінку й виберіть «Дозволити», коли спитають.",
        "none": "Датчик руху тут не відповів. Перетягування все одно працює.",
        "unsupported": "Цей браузер не надає датчика руху. Перетягування все одно працює.",
        "lineUpWith": "Небо зсунулося? Тягніть, поки не збіжиться {name}.",
        "lineUpPlain": "Небо зсунулося? Тягніть, поки не збіжиться яскрава зоря.",
        "lined": "Вирівняно вручну, на {n}° від компаса.",
        "reset": "Скасувати вирівнювання",
        "resetTitle": "Повернутися до власної півночі компаса",
        "accuracy": "Компас каже, що його точність — приблизно {n}°.",
        "relative": "Компаса тут немає. Перетягніть небо, щоб вирівняти.",
        "declination": "Справжня північ: компас виправлено на {n}°, напрям: {dir}.",
        "east": "схід",
        "west": "захід",
        "honest": "Північ — за компасом телефона. Метал поруч його збиває."
      },
      "red": "Червоне світло",
      "redTitle": "Зробити сторінку червоною, щоб очі звикали до темряви",
      "honesty": "Зорі виміряно, планети обчислено, повітря змодельовано, землю намальовано."
    }
  },
  "tripQuiz": {
    "open": "Три запитання",
    "openTitle": "Три запитання про цю подорож; відповідь на кожне є на одній з її зупинок",
    "intro": "Кожна відповідь є на одній із зупинок цієї подорожі.",
    "groupLabel": "Запитання {n} з {total}",
    "right": "Правильно.",
    "wrong": "Не зовсім. Відповідь: {answer}",
    "from": "Де про це сказано: зупинка {n}, {title}",
    "score": "Правильно: {n} з {total}",
    "kept": "Зберігається лише в цьому браузері.",
    "again": "Запитати ще раз",
    "trips": {
      "people-in-space": [
        {
          "q": "За скільки часу космічна станція облітає Землю?",
          "a": [
            "Приблизно за добу",
            "Приблизно за 93 хвилини",
            "Приблизно за вісім хвилин"
          ]
        },
        {
          "q": "Скільки світанків на день бачить екіпаж станції?",
          "a": [
            "Один, як ми",
            "П’ятнадцять або шістнадцять",
            "Близько сотні"
          ]
        },
        {
          "q": "Скільки людей живе на «Тяньгуні» водночас?",
          "a": [
            "Троє",
            "Семеро",
            "Дванадцятеро"
          ]
        }
      ],
      "moon-landings": [
        {
          "q": "Скільки часу Ніл Армстронг і Базз Олдрін пробули на Місяці?",
          "a": [
            "Близько двох годин",
            "21 годину 36 хвилин",
            "Три доби"
          ]
        },
        {
          "q": "Хто керував місяцеходом «Луноход-1»?",
          "a": [
            "Двоє космонавтів на борту",
            "Команда з п’яти водіїв на Землі",
            "Ніхто: він сам обирав шлях"
          ]
        },
        {
          "q": "«Чан’е-4» сів на бік Місяця, який ніколи не видно із Землі. Як він зв’язувався із Землею?",
          "a": [
            "Через супутник-ретранслятор «Цюецяо»",
            "Напряму по радіо",
            "Ніяк"
          ]
        }
      ],
      "outer-solar-system": [
        {
          "q": "Чому на Іо сотні вулканів?",
          "a": [
            "Це найближчий до Сонця супутник",
            "Юпітер і два інші супутники постійно її м’нуть",
            "У неї постійно врізаються комети"
          ]
        },
        {
          "q": "Якої товщини кільця Сатурна подекуди?",
          "a": [
            "Близько десяти метрів",
            "Близько тисячі кілометрів",
            "Як ширина Землі"
          ]
        },
        {
          "q": "Скільки космічних апаратів побувало біля Нептуна?",
          "a": [
            "Жодного",
            "Один, «Вояджер-2»",
            "П’ять"
          ]
        }
      ],
      "the-sun-today": [
        {
          "q": "За скільки сонячне світло долітає до Землі?",
          "a": [
            "Миттєво",
            "Приблизно за вісім хвилин двадцять секунд",
            "Приблизно за добу"
          ]
        },
        {
          "q": "Приблизно як часто кількість сонячних плям зростає і спадає?",
          "a": [
            "Щороку",
            "Приблизно раз на одинадцять років",
            "Приблизно раз на тисячу років"
          ]
        },
        {
          "q": "Скільки Земель вмістилося б усередині Сонця?",
          "a": [
            "Близько десяти",
            "Близько тисячі",
            "Понад мільйон"
          ]
        }
      ],
      "life-of-a-star": [
        {
          "q": "Чому світить Сонце?",
          "a": [
            "Воно горить, як вугільне багаття",
            "Глибоко всередині воно перетворює водень на гелій",
            "Воно відбиває світло інших зір"
          ]
        },
        {
          "q": "Що залишилося в центрі туманності Равлик?",
          "a": [
            "Чорна діра",
            "Маленька дуже гаряча зоря — білий карлик",
            "Нічого"
          ]
        },
        {
          "q": "Хто бачив вибух 1054 року, після якого лишилася Крабоподібна туманність?",
          "a": [
            "Китайські астрономи",
            "Галілей у свій телескоп",
            "Космічний телескоп «Габбл»"
          ]
        }
      ],
      "black-holes": [
        {
          "q": "Що таке чорна діра?",
          "a": [
            "Порожня діра в космосі",
            "Місце, де гравітація така сильна, що ніщо не може вирватися, навіть світло",
            "Зоря, що на час згасла"
          ]
        },
        {
          "q": "Яка маса чорної діри в центрі нашої галактики?",
          "a": [
            "Приблизно як у Сонця",
            "Приблизно в чотири мільйони разів більша, ніж у Сонця",
            "Як у всієї галактики"
          ]
        },
        {
          "q": "Якби Сонце замінили чорною дірою тієї ж маси, що сталося б із планетами?",
          "a": [
            "Упали б у неї",
            "Лишилися б на своїх орбітах, тільки стало б набагато холодніше",
            "Полетіли б у космос"
          ]
        }
      ],
      "mars-where-we-have-driven": [
        {
          "q": "Скільки триває доба на Марсі?",
          "a": [
            "На сорок хвилин довше за нашу",
            "Удвічі довше за нашу",
            "Удвічі коротше за нашу"
          ]
        },
        {
          "q": "«Оппортьюніті» будували на дев’яносто марсіанських діб. Скільки він пропрацював?",
          "a": [
            "Дев’яносто діб, як і задумано",
            "Понад чотирнадцять років",
            "Близько року"
          ]
        },
        {
          "q": "Скільки польотів здійснив маленький гелікоптер Ingenuity?",
          "a": [
            "Один",
            "Дванадцять",
            "72"
          ]
        }
      ]
    }
  },

  "keyHint": {
    "title": "Керування",
    "titleTouch": "Жести",
    "label": "Клавіші, що рухають вигляд",
    "labelTouch": "Жести, що рухають вигляд",
    "close": "Закрити",
    "closeTitle": "Закрити (Escape)",
    "does": {
      "turn": "Повернути",
      "zoom": "Ближче, далі",
      "pan": "Зсунути вбік",
      "pick": "Вибрати об’єкт",
      "search": "Пошук",
      "hide": "Сховати все",
      "show": "Що показати",
      "share": "Поділитися",
      "esc": "Закрити",
      "keys": "Усі клавіші",
      "tripPlay": "Грати, пауза",
      "tripStep": "Назад, далі",
      "tripCard": "Сховати картку",
      "tripReplay": "Ще раз",
      "tripSound": "Звук",
      "tripLeave": "Вийти"
    },
    "how": {
      "drag": "Перетягнути",
      "wheel": "Прокрутити",
      "pinch": "Звести пальці",
      "two": "Двома пальцями",
      "tap": "Торкнутися"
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
      "space": "Пробіл",
      "c": "C",
      "r": "R",
      "m": "M"
    },
    "labelAll": "Клавіатурні скорочення",
    "tripTitle": "Під час подорожі"
  },
  "render": {
    "eyebrow": "Space Radar · подорож",
    "site": "spaceradar.ai",
    "fly": "Пролетіти самому",
    "music": "Музика: John Bartmann, CC0. Усі подяки — на spaceradar.ai."
  },
  "glossary": {
    "title": "Слова на цій сторінці",
    "hint": "Торкніться терміна, щоб прочитати просте пояснення."
  },
  // forge #571: a Moment's flight data (copy/en.moments.telemetry.js), machine-drafted 2026-11-24, not native-reviewed
  "momentTelemetry": {
    "button": "Дані польоту",
    "buttonTitle": "Показати або сховати опубліковані висоти й швидкості",
    "title": "Дані польоту",
    "rocket": {
      "saturn-v": "Сатурн-5"
    },
    "flights": {
      "apollo11": "«Аполлон-11»",
      "apollo13": "«Аполлон-13»"
    },
    "legendCompare": "{flight}, та сама ракета",
    "height": "Висота",
    "speed": "Швидкість відносно Землі",
    "unitKm": "км",
    "unitKms": "км/с",
    "unitMin": "хв",
    "events": {
      "liftoff": "Старт",
      "mach1": "Мах 1",
      "maxQ": "Max Q",
      "sicCeco": "Вимкнено центральний двигун першого ступеня",
      "sicOeco": "Вимкнено двигуни першого ступеня",
      "sicSep": "Перший ступінь відокремився",
      "siiCeco": "Вимкнено центральний двигун другого ступеня",
      "siiPlannedCeco": "Коли цей двигун мав вимкнутися",
      "siiOeco": "Вимкнено двигуни другого ступеня",
      "siiSep": "Другий ступінь відокремився",
      "sivbCutoff": "Вимкнено двигун третього ступеня",
      "orbit": "На орбіті"
    },
    "markStaging": "Розділення",
    "before": "Чекаємо на старт",
    "readout": "{event}, {time}: висота {height} км, {speed} км/с",
    "commanded": "(задано командою)",
    "after": "Таблиця закінчується на орбіті, {time}",
    "maxQLine": "Max Q {kpa} кПа о {time}, висота {height} км",
    "dots": "Точки — опублікована таблиця NASA; лінії між ними не є вимірюваннями.",
    "truth": "Обчислено після польоту за звітами про політ.",
    "source": "Apollo by the Numbers, NASA SP-2000-4029",
    "sourceTitle": "Книга, PDF NASA; таблиці на її сторінках {pages}",
    "tableCaption": "Опубліковані рядки: {flight}",
    "colTime": "Час",
    "colEvent": "Подія",
    "colHeight": "Висота, км",
    "colSpeed": "Швидкість, км/с",
    "seekHint": "Виберіть точку, щоб перейти до цієї секунди"
  },
  "templates": {
    "earthevent": {
      "lead": {
        "wildfire": "{name} — пожежа, яка була тут на момент останнього повідомлення, {date}",
        "volcano": "{name} — вулкан, що вивергається з {date}",
        "iceberg": "{name} — айсберг, який був тут на момент останнього повідомлення, {date}"
      },
      "size": "близько {n} км² на момент того повідомлення"
    },
    "storm": {
      "lead": "{name} — {a} {status}; центр системи був тут {ago}",
      "leadUnknown": "{name} — тропічний циклон; центр системи був тут {ago}",
      "leadBefore": "{name} — {a} {status}; центр системи дійде сюди {ago}",
      "leadBeforeUnknown": "{name} — тропічний циклон; центр системи дійде сюди {ago}",
      "wind": "найсильніший вітер на траєкторії, з урахуванням прогнозу, сягає {n} км/год",
      "statuses": {
        "hurricane": "ураган",
        "typhoon": "тайфун",
        "cyclone": "тропічний циклон",
        "storm": "тропічний шторм",
        "depression": "тропічна депресія"
      }
    },
    "exotic": {
      "leadBlackhole": "{name} — чорна діра, світлових років від нас: {dist}",
      "leadPulsar": "{name} — пульсар, світлових років від нас: {dist}",
      "leadMagnetar": "{name} — магнетар, світлових років від нас: {dist}",
      "leadQuasar": "{name} — квазар, світлових років від нас: {dist}",
      "leadStar": "{name} — зоря, світлових років від нас: {dist}",
      "leadRange": "{name} — {a} {kind}, світлових років від нас: від {lo} до {hi}",
      "mass": "маса в масах Сонця: {n}",
      "massRange": "маса в масах Сонця: від {lo} до {hi}",
      "massMillions": "маса в масах Сонця: {n} млн",
      "massBillions": "маса в масах Сонця: {n} млрд",
      "spins": "обертів на секунду: {n}",
      "spinsSlow": "один оберт за {n} с",
      "kinds": {
        "blackhole": "чорна діра",
        "pulsar": "пульсар",
        "magnetar": "магнетар",
        "star": "зоря",
        "quasar": "квазар",
        "galaxy": "галактика",
        "cluster": "скупчення галактик",
        "browndwarf": "коричневий карлик",
        "whitedwarf": "білий карлик"
      },
      "leadGalaxy": "{name} — галактика, світлових років від нас: {dist}, там, де вона зараз",
      "leadCluster": "{name} — скупчення галактик, світлових років від нас: {dist}, там, де воно зараз",
      "leadBrowndwarf": "{name} — коричневий карлик, світлових років від нас: {dist}",
      "leadWhitedwarf": "{name} — білий карлик, світлових років від нас: {dist}"
    },
    "dso": {
      "leadHome": "{name} — галактика, у якій ми живемо; світлових років до її центру: близько {dist}",
      "lead": "{name} — {a} {type}, світлових років від нас: {dist}",
      "leadRange": "{name} — {a} {type}, світлових років від нас: від {lo} до {hi}",
      "leadUntyped": "{name} — світлових років від нас: {dist}",
      "size": "поперечник у світлових роках: близько {n}",
      "seenAs": "ми бачимо його таким, яким воно було років тому: {n}",
      "seenAsMillions": "ми бачимо його таким, яким воно було мільйонів років тому: {n}",
      "constellation": "у сузір’ї {con}",
      "kinds": {
        "galaxy": "галактика",
        "nebula": "туманність",
        "cluster": "зоряне скупчення",
        "other": "об’єкт далекого космосу"
      }
    },
    "exoplanet": {
      "lead": "{name} — планета навколо зорі {host}, світлових років від нас: {dist}",
      "leadNoHost": "{name} — планета навколо іншої зорі, світлових років від нас: {dist}",
      "size": "поперечник близько {n}× земного",
      "sizeSmaller": "поперечник близько {n} земного",
      "mass": "маса — {n}× земної",
      "year": "її рік триває діб: {n}",
      "yearHours": "її рік триває годин: {n}",
      "found": "відкрита у {year} році методом «{method}»",
      "foundYear": "відкрита у {year} році",
      "asOf": "за копією каталогу станом на {date}"
    },
    "star": {
      "lead": "{name} — зоря, світлових років від нас: {dist}",
      "leadColour": "{name} — {a} {colour} зоря, світлових років від нас: {dist}",
      "near": "одна з найближчих",
      "seenAs": "ми бачимо її такою, якою вона була років тому: {n}",
      "seenAsMonths": "ми бачимо її такою, якою вона була місяців тому: {n}",
      "luminosity": "яскравість у видимому світлі — {n}× сонячної",
      "dimmer": "яскравість — {n} від сонячної",
      "colours": {
        "O": "блакитна",
        "B": "блакитно-біла",
        "A": "біла",
        "F": "жовтувато-біла",
        "G": "жовта",
        "K": "помаранчева",
        "M": "червона"
      }
    },
    "station": {
      "lead": "{name} — космічна станція з екіпажем, що кружляє навколо Землі",
      "whyPass": "перетинає ваше небо о {time}",
      "crew": "людей на борту: {crew}",
      "altitude": "на висоті {alt} км",
      "speed": "один виток триває близько {period} хв"
    },
    "satellite": {
      "lead": "{name} — супутник, що кружляє навколо Землі",
      "leadKind": "{name} — {kind}, що кружляє навколо Землі",
      "leadDocked": "{name} — {kind}, пристикований до станції: {station}",
      "aSpacecraft": "космічний апарат",
      "aTelescope": "космічний телескоп",
      "whyLaunchedDays": "запущено {n} діб тому",
      "whyLaunchedYear": "запущено у {year} році",
      "operator": "оператор: {operator}",
      "purpose": "{purpose}",
      "altitude": "на висоті {alt} км",
      "whyPass": "перетинає ваше небо о {time}"
    },
    "debris": {
      "lead": "{name} — відстежуваний уламок",
      "origin": "залишок від: {origin}",
      "brokeUp": "який розпався у {year} році",
      "decay": "має впасти назад в атмосферу приблизно {date}",
      "altitude": "на висоті {alt} км",
      "burnsUp": "майже весь він згоряє на шляху вниз"
    },
    "rocket": {
      "lead": "{name} — запуск ракети",
      "leadWithPad": "{name} — запуск ракети зі стартового майданчика: {pad}",
      "leadStage": "{name} — відпрацьований ступінь ракети, що кружляє навколо Землі",
      "stageLaunched": "запущено у {year} році",
      "whyCountdown": "злітає {when}",
      "whyFlown": "злетіла {when}",
      "destination": "прямує до: {destination}",
      "missionType": "місія типу: {missionType}",
      "illustrative": "траєкторія, намальована тут, — ескіз підйому, а не виміряний шлях"
    },
    "probe": {
      "lead": "{name} — космічний апарат у Сонячній системі",
      "leadOrbits": "{name} — космічний апарат, що кружляє довкола об’єкта: {world}",
      "destination": "летить до: {destination}",
      "lightTime": "так далеко, що радіоповідомлення йде в один бік хвилин: {mins}",
      "lightTimeSeconds": "так близько, що радіоповідомлення йде в один бік секунд: {secs}",
      "lightTimeHours": "так далеко, що радіоповідомлення йде в один бік годин: {hours}",
      "distanceSun": "астрономічних одиниць від Сонця: {au}",
      "leadPastWas": "{name} був космічним апаратом, що {was}",
      "leadPast": "{name} був космічним апаратом, що літав з {year} року до {date}",
      "leadPastNoYear": "{name} був космічним апаратом до {date}",
      "endedWas": {
        "deep-maven": "обертався навколо Марса з вересня 2014 року, доки {lost} не зник зв’язок; NASA завершило місію {date}",
        "deep-cassini": "обертався навколо Сатурна з 2004 року до {date}",
        "deep-galileo": "обертався навколо Юпітера з 1995 року до {date}",
        "deep-messenger": "обертався навколо Меркурія з березня 2011 року до {date}",
        "deep-mars-2020": "доправив марсохід Perseverance з Флориди до Марса, з 2020 року до прибуття {date}",
        "deep-dawn": "обертався навколо астероїда Веста, а потім карликової планети Церера, доки не змовк {date}",
        "deep-clementine": "обертався навколо Місяця з лютого 1994 року, доки не залишив його орбіту {date}",
      },
      "milestone": "наступна віха — {milestone}, {date}"
    },
    "telescope": {
      "lead": "{name} — космічний телескоп",
      "leadPastWas": "{name} був космічним телескопом, що {was}",
      "leadPast": "{name} був космічним телескопом, що працював з {year} року до {date}",
      "leadPastNoYear": "{name} був космічним телескопом до {date}",
      "endedWas": {
        "deep-gaia": "вимірював положення й рухи приблизно двох мільярдів зір, доки {date} його не відправили на орбіту поховання",
        "deep-spitzer": "спостерігав в інфрачервоному світлі з 2003 року до виведення з експлуатації {date}",
        "deep-kepler": "знайшов понад 2 600 планет навколо інших зір, доки {date} не скінчилося пальне",
      },
      "observing": "цього тижня націлений на: {target}",
      "station": "розміщений у точці: {station}",
      "altitude": "на висоті {alt} км",
      "sees": "бачить у діапазоні: {band}"
    },
    "asteroid": {
      "lead": "{name} — навколоземний об’єкт на власній орбіті навколо Сонця",
      "leadMainBelt": "{name} — астероїд головного поясу між Марсом і Юпітером",
      "leadBeyond": "{name} — мале тіло за Нептуном, на власній орбіті навколо Сонця",
      "leadDwarf": "{name} — карликова планета на власній орбіті навколо Сонця",
      "leadDwarfBelt": "{name} — карликова планета в поясі астероїдів, між Марсом і Юпітером",
      "leadDwarfBeyond": "{name} — карликова планета за Нептуном",
      "leadDwarfFarBeyond": "{name} — карликова планета далеко за Нептуном",
      "leadInterstellarOut": "{name} — гість від іншої зорі, що залишає Сонячну систему",
      "leadInterstellarIn": "{name} — гість від іншої зорі, що падає до Сонця",
      "distanceSun": "астрономічних одиниць від Сонця: {au}",
      "whyApproach": "пролітає повз Землю {date} на відстані {ld}× відстані до Місяця",
      "size": "{size}",
      "willNotHit": "зіткнення із Землею не буде"
    },
    "comet": {
      "lead": "{name} — комета на довгій петлі навколо Сонця",
      "leadPeriodic": "{name} — комета, що знову повертається до Сонця; період обігу в роках: {n}",
      "leadInterstellarOut": "{name} — комета від іншої зорі, що залишає Сонячну систему",
      "leadInterstellarIn": "{name} — комета від іншої зорі, що падає до Сонця",
      "whyPerihelion": "найближче до Сонця {date}",
      "nakedEye": "достатньо яскрава, щоб знайти без телескопа",
      "faint": "надто тьмяна, щоб побачити без телескопа",
      "distanceSun": "астрономічних одиниць від Сонця: {au}"
    },
    "oddity": {
      "lead": "{fact}",
      "fallback": "{name} — одна з дивних речей, які люди відправили за межі планети"
    },
    "site": {
      "lead": "{name} — місце на землі, що працює з космічними апаратами",
      "leadKind": "{name} — {a} {kind}",
      "where": "місцезнаходження: {where}",
      "whyDsn": "зараз на зв’язку з апаратом {spacecraft}",
      "whyLaunch": "найближчий запуск: {launch}, {when}",
      "mpc": "його код у Центрі малих планет — {code}",
      "closed": "закрито у {year} році",
      "kinds": {
        "pad": "стартовий майданчик",
        "dish": "радіоантена",
        "observatory": "обсерваторія",
        "tracking": "станція стеження",
        "launch-site": "місце запуску",
        "landing-site": "місце посадки"
      }
    },
    "shower": {
      "lead": "{name} — метеорний потік",
      "peak": "пік близько {date}",
      "speed": "метеори входять в атмосферу зі швидкістю {n} км/с",
      "parent": "його пил походить від: {parent}"
    },
    "world": {
      "lead": "{name} — світ у Сонячній системі",
      "leadMoon": "{name} — власний супутник Землі",
      "leadSun": "{name} — зоря в центрі Сонячної системи",
      "distanceKm": "за {n} км від нас",
      "whyPhase": "сьогодні: {phase}",
      "whyRise": "сходить там, де ви, о {time}",
      "distance": "{distance}",
      "diameter": "поперечник близько {n} км",
      "leadWhat": "{name} — {what}",
      "what": {
        "pluto": "карликова планета за Нептуном, яку до 2006 року вважали дев’ятою планетою",
        "io": "один із чотирьох великих супутників Юпітера й найвулканічніший світ у Сонячній системі",
        "europa": "один із чотирьох великих супутників Юпітера, з океаном солоної води під льодом",
        "ganymede": "найбільший супутник Юпітера й найбільший у Сонячній системі, більший за Меркурій",
        "callisto": "один із чотирьох великих супутників Юпітера й найкратерніший об’єкт у Сонячній системі",
        "titan": "найбільший супутник Сатурна під густим помаранчевим серпанком, з метановими озерами; у 2005 році на ньому сів Huygens",
        "enceladus": "малий крижаний супутник Сатурна, чиї гейзери викидають океан з-під льоду в космос",
        "triton": "найбільший супутник Нептуна; обертається у зворотному напрямку й, імовірно, є захопленим об’єктом поясу Койпера",
        "charon": "найбільший супутник Плутона, удвічі менший за самого Плутона; вони завжди обернені одне до одного тим самим боком",
        "phobos": "більший із двох супутників Марса, бугриста брила, що наближається до Марса по спіралі на 1,8 м за сторіччя",
        "deimos": "менший із двох супутників Марса, мала бугриста брила, вкрита кратерами",
        "mimas": "найближчий до Сатурна круглий супутник, позначений кратером завширшки в третину самого супутника",
        "tethys": "п’ятий за розміром супутник Сатурна, майже чистий водяний лід, розсічений ущелиною й величезним кратером",
        "dione": "крижаний супутник Сатурна, чий задній бік вкриває мережа яскравих крижаних урвищ",
        "rhea": "другий за розміром супутник Сатурна, замерзла брудна сніжка з льоду й каменю",
        "iapetus": "третій за розміром супутник Сатурна: один бік чорний, як вугілля, а другий у десять разів яскравіший",
        "miranda": "найменший із п’яти великих супутників Урана, з каньйонами, у 12 разів глибшими за Гранд-Каньйон",
        "ariel": "найяскравіший і наймолодший на вигляд із п’яти великих супутників Урана, перетятий розломними долинами",
        "umbriel": "найтемніший із великих супутників Урана, що відбиває близько п’ятої частини світла, яке на нього падає",
        "titania": "найбільший супутник Урана, нейтрально-сірий, розсічений розломними долинами завдовжки майже 1 600 км",
        "oberon": "другий за розміром супутник Урана, темний, кратерний, з горою заввишки 6 км"
      }
    }
  },
  "live": {
    "label": "Від Землі зараз",
    "km": "км",
    "light": "Світло йде",
    "lightYears": "світлових років",
    "noteFar": "Обчислено за намальованим положенням, до трьох значущих цифр. Воно не змінюється щосекунди.",
    "note": "Обчислено за намальованою орбітою. Останні цифри показують рух, а не місце з точністю до кілометра.",
    "seconds": "{s} с",
    "minSec": "{min} хв {s} с",
    "hourMinSec": "{h} год {min} хв {s} с",
    "sparkLabel": "Відстань від Землі",
    "sparkAria": "Відстань від Землі: від {from} до {to}. {closest}",
    "sparkNow": "зараз",
    "closest": "Найближче: {date} · {dist}",
    "closestAbout": "Найближче: приблизно {date} · {dist}",
    "months": [
      "січ",
      "лют",
      "бер",
      "кві",
      "тра",
      "чер",
      "лип",
      "сер",
      "вер",
      "жов",
      "лис",
      "гру"
    ],
    "shortDate": "{day} {month} {year}",
    "closestTitle": "Встановити годинник на це найближче зближення",
    "moonDistances": "{n} відстаней до Місяця",
    "au": "{n} а. о.",
    "sparkNote": "Обчислено за намальованою орбітою, одна точка на кожні шість діб.",
    "sparkApprox": "Так близько дата й відстань наближені: притягання Землі не враховано.",
    "upYears": "На орбіті, років: {n}; запущено {date}",
    "upOneYear": "На орбіті 1 рік; запущено {date}",
    "upUnderAYear": "На орбіті менше року; запущено {date}",
    "upSinceYear": "Запущено у {year} році; на орбіті близько років: {n}",
    "upSinceYearNew": "Запущено у {year} році",
    "smallBodyHonest": "Обчислено за його орбітою для горизонту на рівні моря. Бути над горизонтом — не те саме, що бути достатньо яскравим, щоб побачити: більшості потрібен телескоп."
  },
  "crew": {
    "label": "Люди на борту",
    "count": "Людей на борту: {n}",
    "countOne": "1 людина на борту",
    "hint": "На борту: {n}",
    "person": "{agency} · діб на орбіті: {days}",
    "personNoAgency": "діб на орбіті: {days}",
    "dockedLabel": "Пристиковано зараз і відколи",
    "docked": "{port} · {date}",
    "asOf": "Прочитано {age} з Launch Library 2 (The Space Devs).",
    "stale": "Прочитано {date}: старіше двох діб, тож могло змінитися.",
    "joined": "Імена — це екіпажі апаратів, пристикованих зараз.",
    "unmatched": "Імена у файлі не збіглися з цією кількістю, тому їх не показано.",
    "otherDate": "Список екіпажу стосується сьогоднішнього дня. Мапа показує іншу дату, тому нікого не вказано.",
    "waiting": "Читаємо список екіпажу.",
    "none": "Для цієї станції списку екіпажу немає."
  },
  "happened7": {
    "launchesFrom": "з місця: {place}",
    "reached": "на орбіту виведено",
    "failed": "до орбіти не дійшло",
    "partial": "на орбіту виведено, але не на ту, що планувалася",
    "launchDetail": "{rocket}: {status}, {from}",
    "launchDetailNoPlace": "{rocket}: {status}",
    "cameDown": "Впало {date} (дата входу в атмосферу за каталогом)",
    "debris": "і шматків уламків: {n}",
    "debrisOne": "і 1 шматок уламків",
    "showAll": "Показати всі ({n})",
    "showFewer": "Показати менше",
    "asOf": "Запуски прочитано {age} з Launch Library 2.",
    "stale": "Запуски прочитано {date}: старіше двох діб.",
    "none": "За останні сім діб у файлі нічого немає.",
    "waiting": "Читаємо, що сталося.",
    "decays": "Що впало",
    "decaysTitle": "Читає весь каталог, близько 1,5 МБ",
    "decaysNone": "Цілих об’єктів за останні сім діб не впало.",
    "decaysFailed": "Каталог не вдалося прочитати.",
    "flyTitle": "Летіти туди, звідки він стартував",
    "ago": "{age}"
  },
  "oldest": {
    "label": "Найдовше на орбіті",
    "row": "років: {years} · запущено {date}",
    "note": "Корисні навантаження й ступені ракет, що досі на орбіті, за датою запуску в каталозі.",
    "showTitle": "Показати на мапі"
  },
  "links": {
    "row": "{words} · {publisher}",
    "title": "Відкриває власну сторінку {publisher} у новій вкладці"
  },
  "language": {
    "title": "Мова",
    "close": "Закрити",
    "listLabel": "Мови",
    "note": "Сторінка завантажиться знову цією мовою, з тим самим виглядом. Усі мови, крім англійської, перекладено машиною і звірено з англійською.",
    "machineNote": "Машинний переклад з англійського оригіналу.",
    "machineEnglish": "Оригінал англійською",
    "machineEnglishTitle": "Відкрити цей вигляд англійською"
  },
  "showMemory": {
    "note": "Те, що ви оберете тут, зберігається в цьому браузері.",
    "reset": "Скинути вибір",
    "resetTitle": "Повернути шари, кольори та шар даних до початкового вигляду й забути вибір"
  },
  "placeKeep": {
    "group": "Де ви",
    "change": "Змінити місце",
    "changeTitle": "Місто або те, де вас бачить браузер",
    "remember": "Запам’ятати це місце",
    "rememberTitle": "Зберігає лише в цьому браузері, з точністю до 0,1°",
    "forget": "Забути це місце",
    "forgetTitle": "Видаляє місце, збережене в цьому браузері",
    "kept": "Збережено лише в цьому браузері.",
    "share": "Поділитися цим місцем",
    "shareTitle": "Копіює посилання, що містить це місце з точністю до 0,1°",
    "copied": "Посилання скопійовано. Воно містить це місце з точністю до 0,1°.",
    "copyFailed": "Посилання не вдалося скопіювати."
  },
  "scale": {
    "least": "Планети намальовано щонайменше ×{n} більшими",
    "one": "{name} намальовано ×{n} більшим",
    "title": "Крапки ширші за планети. Натисніть, щоб побачити справжній розмір.",
    "trueLine": "Справжній розмір: {name} тут {px} px завширшки",
    "trueTitle": "Найширша планета, крапки прибрано. Натисніть, щоб намалювати їх знову."
  },
  "launchChip": {
    "rocket": "Запуск ракети: {name}",
    "opens": "натисніть, щоб відкрити картку",
    "train": "Новий потяг Starlink із {n}, над вами {when}"
  },
  "firstPass": {
    "title": "Найближчий проліт, який можна побачити",
    "remind": "Нагадати",
    "remindTitle": "Нагадування поштою або сповіщенням, за 15 хвилин",
    "show": "Показати",
    "showTitle": "Відкриває вкладку «Цієї ночі» з прольотом на небі",
    "notMine": "Не моє місто",
    "notMineTitle": "Виберіть своє місто, щоб побачити його час"
  },
  "welcome": {
    "label": "Перший візит",
    "title": "Ви тут уперше",
    "dots": "Кожна крапка — справжня річ. Натисніть на одну.",
    "move": "Тягніть, щоб повернути. Прокручуйте, щоб наблизитися.",
    "moveTouch": "Тягніть, щоб повернути. Розводьте пальці, щоб наблизитися.",
    "trips": "Подорож із гідом — це одна історія за кілька хвилин.",
    "trip": "Подорож із гідом",
    "tripTitle": "Починає першу подорож зі списку",
    "look": "Роздивитися",
    "lookTitle": "Прибирає ці рядки"
  },
  "opening": {
    "label": "Початок",
    "from": "Джерело: {source}",
    "wait": "Готуємо подорож",
    "skip": "Будь-яка клавіша чи натискання пропускає це"
  },
  "base": {
    "label": "Повернення на базу",
    "title": "Повернення на базу: Земля, зараз, нічого не вибрано",
    "name": "база",
    "trip": "Вийти з подорожі й повернутися на базу"
  },
  "exoface": {
    "tag": "Художнє зображення",
    "measured": "Виміряно: {parts}.",
    "estimated": "Оцінено: {parts}.",
    "least": "Маса щонайменше {n}× земної.",
    "radius": "радіус {n}× земного",
    "mass": "маса {n}× земної",
    "a": "\u200b",
    "an": "\u200b",
    "yearHours": "{a} рік тривалістю {n} год",
    "yearDays": "{a} рік тривалістю {n} діб",
    "yearYears": "виток тривалістю в роках: {n}",
    "join": ", ",
    "missing": "—",
    "surface": "Поверхню уявлено.",
    "clouds": "Верхівки хмар уявлено.",
    "nothingMeasured": "Тут нічого не виміряно.",
    "whole": "Увесь світ уявлено.",
    "imaginedName": "Уявний світ № {n}",
    "another": "Інший світ",
    "back": "Назад до мапи",
    "stageLabel": "Уявний світ",
    "why": "Намальовано так: {cls}, {climate}: обчислено, а не побачено.",
    "whyGiant": "Намальовано так: {cls}: обчислено за розміром, а не побачено.",
    "cls": {
      "rock": "кам’янистий світ",
      "superEarth": "суперземля",
      "water": "водяний світ",
      "miniNeptune": "міні-Нептун",
      "iceGiant": "крижаний гігант",
      "gasGiant": "газовий гігант"
    },
    "climate": {
      "lava": "лава під її зорею",
      "desert": "жарка суха пустеля",
      "temperate": "м’який клімат, достатній для морів",
      "snowball": "крижаний покрив",
      "eyeball": "один бік завжди до зорі"
    }
  },
  "deep": {
    "inside": "Усередині: {parent}",
    "companion": "Супутник об’єкта: {parent}",
    "kinds": {
      "HII": "емісійна туманність",
      "PN": "планетарна туманність",
      "SNR": "залишок наднової",
      "RfN": "відбивна туманність",
      "DrkN": "темна туманність",
      "GCl": "кулясте скупчення"
    },
    "back": "Назад до: {parent}",
    "backTitle": "Відлетіти до об’єкта, що його охоплює: {parent}"
  },
  "deepHelix": {
    "card": {
      "helix": "Його світло взято з фотографії ESO, форму — з O’Dell, McCullough і Meixner (2004): внутрішній диск, нахилений на 23°, і зовнішнє кільце, нахилене на 53°. Вузли розміщено на їхніх виміряних відстанях. Астроном цього ще не переглядав."
    },
    "how": "Hubble і наземні телескопи показують два еліпси, 499″ на 459″ і 742″ на 446″. Якщо читати їх як кола, видимі під нахилом, це два кільця, нахилені на 23° і 53°, а швидкості вузлів до нас і від нас показують, який бік кожного ближчий (O’Dell, McCullough і Meixner 2004)."
  },
  "deepLmc": {
    "card": {
      "lmc": "Цю модель побудовано за її фотографією та підрахунками Gaia її власних зір, нахилену так, як виміряно."
    },
    "rows": {
      "dso-lmc": [
        [
          "Глибина її зір",
          "Не виміряно зоря за зорею: на такій відстані паралакс зорі надто малий. Модель розподіляє її зорі по відомій товщині диска."
        ],
        [
          "Перевірка",
          "Цю модель ще не переглядав астроном."
        ]
      ],
      "dso-tarantula-nebula": [
        [
          "Глибина всередині LMC",
          "Не виміряно: її намальовано на відстані LMC у її власному напрямку. На нахиленому диску вона може лежати приблизно на 2 000 світлових років ближче."
        ],
        [
          "Перевірка",
          "Цю модель ще не переглядав астроном."
        ]
      ]
    }
  },
  "deepGalaxy": {},
  "deepCosmos": {
    "horizon": "Край видимого всесвіту",
    "horizonNow": "Зараз приблизно за {n} млрд світлових років від нас",
    "horizonWhy": "Його світло вирушило {age} млрд років тому; відтоді простір розтягнувся",
    "edge": "{n} млрд світлових років: за межами всього, що ми бачимо",
    "edgeWhy": "Видимий всесвіт закінчується приблизно за {h} млрд світлових років.",
    "edgeNothing": "Тут немає нічого виміряного: ця смуга — ілюстрація.",
    "cmbTitle": "Найдавніше світло таким, яким його показує наше небо",
    "cmbWhen": "Воно вирушило приблизно через {k} років після Великого вибуху",
    "cmbPainted": "Намальовано всередині сфери, з якої воно вирушило: ілюстрація",
    "cmbElse": "З будь-якого іншого місця мапа була б іншою",
    "cmbCold": "−{n} мкК",
    "cmbMid": "середнє {t} К",
    "cmbWarm": "+{n} мкК",
    "cmbSay": "Шкала кольорів: синій — до {n} мільйонних часток градуса холодніше за {t} кельвіна, помаранчевий — до {n} тепліше",
    "cmbSource": "дев’ятирічна мапа WMAP, NASA",
    "desiTitle": "Галактики DESI DR1, показано 1 з {k} · CC BY 4.0",
    "desiSky": "Лише {p} % неба, усередині контуру; решта не спостерігалася",
    "desiKey": "Сині: яскраві галактики · помаранчеві: червоні, далі",
    "desiSay": "Галактики з першого випуску даних DESI (Dark Energy Spectroscopic Instrument), CC BY 4.0: {n} точок, 1 з {k} його яскравих і світних червоних галактик із надійним червоним зсувом, кожна на своїй супутній відстані в Planck 2018. Блакитно-білі точки — яскраві галактики, помаранчеві — світні червоні, далі: колір позначає вибірку, а не колір галактики. DESI спостерігав близько {sq} квадратних градусів, {p} % неба, усередині намальованого контуру. Поза ним нічого не спостерігалося, але це не означає, що там порожньо."
  },
  "deepOrion": {
    "card": {
      "orion": "Тонкий сяйливий шар газу на ближньому боці темної хмари, освітлений зорями Трапеції. Його світло взято з фотографії ESO, а форму реконструйовано за Веном і О’Деллом (1995) та О’Деллом (2001): Трапеція приблизно на 0,65 св. р. перед шаром. Астроном це ще не перевіряв."
    },
    "rows": {
      "dso-m42": [
        [
          "Його форма в глибину",
          "Реконструйовано. Біля Трапеції це виміряно: сяйливий шар лежить приблизно на 0,65 св. р. за її найяскравішою зорею. Далі глибина відповідає опублікованій картині чаші, відкритої до нас, а не вимірюванню."
        ],
        [
          "Позаду нього",
          "Темна молекулярна хмара, з якої вирізьблено туманність. Якщо дивитися ззаду, туманність у ній прихована."
        ],
        [
          "Перевірка",
          "Цю модель ще не переглядав астроном."
        ]
      ],
      "dso-m43": [
        [
          "Його форма в глибину",
          "Реконструйовано: менша западина на тій самій хмарі, освітлена зорею NU Orionis. Її глибину не виміряно."
        ],
        [
          "Перевірка",
          "Цю модель ще не переглядав астроном."
        ]
      ]
    },
    "how": "Сяйво туманності йде від тонкого шару, де світло найяскравішої зорі Трапеції в’їдається в темну хмару. Wen і O’Dell (1995) змалювали, наскільки далеко за зорею лежить цей шар, за його яскравістю, бо ближча ділянка отримує більше світла."
  },
  "r12Truth": {
    "here": "На цій картці",
    "words": "Слова, усюди",
    "terms": "Слова на цій картці",
    "rows": {
      "where": "Де це",
      "drawnNow": "Намальовано зараз",
      "drawn": "Що намальовано",
      "photo": "Фотографія від",
      "filters": "Фільтри",
      "colours": "Кольори",
      "taken": "Знято",
      "released": "Опубліковано",
      "sky": "Показане небо",
      "survey": "Огляд від",
      "look": "Вигляд"
    },
    "span": "від {a} до {b}",
    "notPublished": "Дату не опубліковано",
    "position": {
      "measured": "Обчислено за даними їхнього видавця, вік яких указано",
      "inferred": "Змодельовано вперед за старішими даними або за фізикою",
      "illustrative": "Намальовано, щоб показати ідею, а не виміряно",
      "sample": "Вбудовані зразкові дані, не наживо"
    },
    "drawn": {
      "photograph": "Справжнє світло, сфотографоване з нашого боку",
      "reconstruction": "Тривимірна форма з опублікованого дослідження",
      "model": "Модель об’єкта його роду, а не його власні зорі",
      "catalogue": "Положення, які виміряв огляд",
      "illustration": "Намальовано, щоб показати його рід, а не його самого"
    },
    "colours": {
      "broadband": "Широкі кольорові фільтри",
      "mixed": "Кольорові фільтри й водень",
      "narrowband": "Гази, відображені кольорами",
      "unstated": "Не вказано"
    },
    "falseColour": "{band}, умовні кольори",
    "glossary": [
      {
        "term": "парсек",
        "match": [
          "kpc"
        ],
        "say": "Приблизно 3,26 світлового року: відстань, з якої відстань між Землею і Сонцем здавалася б завширшки в одну кутову секунду. У наукових статтях пишуть пк, а для тисячі — кпк."
      },
      {
        "term": "мільйон світлових років",
        "match": [
          "млн років тому"
        ],
        "say": "Мільйон світлових років, скорочено Mly. До Андромеди, найближчої великої галактики, близько 2,5 мільйона."
      },
      {
        "term": "мільярд світлових років",
        "match": [
          "млрд років тому"
        ],
        "say": "Тисяча мільйонів світлових років, скорочено Gly. Край того, що ми бачимо, зараз за приблизно 46 мільярдів світлових років."
      },
      {
        "term": "час, відколи вирушило світло",
        "match": [
          "світло вирушило"
        ],
        "say": "Як давно вирушило світло, яке ми бачимо. Від далеких галактик це мільярди років: ми бачимо їх такими, якими вони були тоді."
      },
      {
        "term": "супутня відстань",
        "match": [
          "супутня",
          "млрд світлових років"
        ],
        "say": "Наскільки далеко щось зараз, з урахуванням того, наскільки розтягнувся простір, відколи вирушило його світло. Далеко вона більша, ніж підказує час подорожі світла."
      }
    ],
    "termLine": "{term}: {say}",
    "lookWord": "вигляд «{mode}»"
  },
  "r12Sun": {
    "image": "Половина Сонця, що була повернута до Землі, — це знімок Solar Dynamics Observatory, зроблений о {time} UTC, {date}, і повернений разом із Сонцем відтоді: екстремальне ультрафіолетове світло на {wl} Å від газу близько мільйона градусів у петлях над поверхнею, в умовних кольорах SDO й намальоване яскравішим. Далекий бік, якого він не бачив, намальовано за моделлю в тих самих умовних кольорах, а де вони сходяться, їх змішано. Це оглядовий знімок, не для науки. Надано NASA/SDO та науковими командами AIA, EVE і HMI.",
    "loops": "Золоті петлі над {n} із сьогоднішніх активних областей ілюстративні: їхні місця взято в NOAA, а їхні форми, висоти й кількість — ні. У вигляді «Виміряний» їх прибрано.",
    "loopsOne": "Золоті петлі над однією із сьогоднішніх активних областей ілюстративні: місце взято в NOAA, а форми, висоти й кількість — ні. У вигляді «Виміряний» їх прибрано.",
    "none": "Не вдалося прочитати жодного знімка сьогоднішнього Сонця, тому намальовано весь диск."
  },
  "r12Nearby": {
    "castShadows": "Його тіні відкидають власні висоти поверхні, з {title}, там, де Сонце зараз, і в справжньому масштабі: виміряно, одна висота щонайбільше на кожні 670 м, тож кратер, менший за якихось два кілометри, не відкидає жодної.",
    "sunriseModelled": "Його колір на сході й заході Сонця змодельовано: сонячне світло, почервоніле від повітря, яке воно зачепило, лише розсіювання Релея."
  },
  "r12Giants": {
    "spot": "Крім одного: Велику червону пляму поставлено на довготі {l2}° за Системою II, перенесеній з того, де її виміряли команда JUPOS і Британська астрономічна асоціація {date} ({at}°), зі швидкістю {rate}° на місяць, посередині між двома дрейфами, які вони виміряли того року ({lo} і {hi}), тож зараз вона може бути на {pm}° в обидва боки. Мапу повернуто, щоб поставити її туди, і решта її хмар обертається разом із нею.",
    "rings": {
      "uranus": "його кільця на виміряних відстанях і такі темні, якими є: їхні частинки відбивають близько 1,5 % світла, тридцяту частину того, що відбивають його хмари, тож перед планетою вони — темні нитки; їх намальовано в 10 разів ширшими, ніж вони є, щоб їх було видно, а експозиція «Глибока» підсилює їх у 4 рази, як це робить довга експозиція",
      "jupiter": "його слабке кільце на відстанях і оптичних товщах, які дає довідник NASA: гало й головне кільце, пил і темні зерна, що затримують кілька мільйонних часток світла; два слабші павутинні кільця далі за ними не намальовано. З боку Сонця воно майже ніщо; коли Сонце позаду нього, пил кидає світло вперед, і воно видно, як його бачили Galileo і New Horizons з нічного боку. Щоб воно взагалі було видно, його намальовано в 8 000 разів яскравішим, ніж воно є, в експозиції «Камера», і в 40 000 разів у «Глибокій»; в експозиції «Око» його не намальовано, так воно й виглядало б, як і на найнижчій якості. Гало завтовшки близько 10 000 км і намальоване пласким, не яскравішим, ніж дозволяє його товщина; те, як гало слабшає всередину, а головне кільце густішає до різкого зовнішнього краю, яка частка світла припадає на пил, як далеко вперед він його кидає, червонуватий колір кільця й найбільша яскравість, з якою його намальовано, — ілюстративні"
    }
  },
  "r12Plumes": {
    "line": "Шлейфи намальовано такими, якими їх бачили: {list}.",
    "item": "{name}, заввишки близько {km} км ({by}, {when})",
    "jets": "струмені чотирьох «тигрових смуг», заввишки щонайменше {km} км ({by}, {when})",
    "truth": "Їхні місця й висоти виміряно; дуги зерен — модель, а їхнє світло розтягнуто, щоб їх було видно. Вони можуть зараз і не вивергатися.",
    "stripes": "Смуги намальовано прямими за центрами й довжинами з довідника назв, а місця 101 струменя вздовж них — модель.",
    "column": "Це темні стовпи, які вітер на їхніх верхівках зніс на захід; яка ширина стовпа, невідомо, і його намальовано вузьким.",
    "hot": "Помаранчеві точки на нічному боці — гарячі плями, де світиться лава ({list}): їхні місця виміряно, а яскравість — ні.",
    "film": "У вигляді «Кіно» зерна летять своїми дугами в {k} разів швидше за годинник.",
    "still": "Їх утримано нерухомими, як у вигляді «Виміряний» або за зменшеного руху.",
    "review": "Астроном цього ще не переглядав.",
    "span": "від {a} до {b}"
  },
  "r12Clusters": {
    "rows": {},
    "templates": {
      "starsLabel": "Її зорі",
      "lightLabel": "Їхнє світло",
      "depthLabel": "Їхня глибина",
      "reviewLabel": "Перевірка",
      "globularStars": "Модель об’єкта його роду, а не його власні зорі: зір яскравіших за точку відриву — {n}, розміщених за профілем King із радіусом ядра за Harris ({rc} світлових років) і приливним радіусом ({rt}). Їхня кількість, яскравість і кольори — модель.",
      "globularLight": "Разом близько {pct} % світла скупчення (абсолютна зоряна величина {mv}); слабкі зорі, яких не представляє жодна точка, — це сяйво. Намальовано до 10-ї зоряної величини, як показує експозиція камери.",
      "globularReal": "Його власні зорі: {n} найяскравіших із {of} членів скупчення, виміряних Gaia (Васильєв і Баумгардт, 2021; імовірність належності не нижча за {p}; усередині припливного радіуса), намальовані до 10-ї величини, як їх показала б витримка камери. Виміряно: положення на небі, блиск і колір. Gaia не розділяє тісний центр, там зір бракує; їх заміняє сяйво.",
      "globularRealDepth": "Змодельовано: наскільки кожна зоря перед центром скупчення чи за ним. На такій відстані Gaia цього не вимірює, тож глибина береться з профілю Кінга з радіусом ядра за Гарісом ({rc} св. років) і припливним радіусом ({rt}). Абсолютний блиск використовує відстань карти та почервоніння за Гарісом; кольори наближені.",
      "openStars": "Членів зі Gaia (Hunt і Reffert 2023, {name}): {n}, кожен із ймовірністю належності щонайменше {p}, у межах приливного радіуса. Намальовано до 10-ї зоряної величини, як їх показує експозиція камери.",
      "openStarsHyg": "Членів зі Gaia (Hunt і Reffert 2023, {name}): {n}, кожен із ймовірністю належності щонайменше {p}, у межах приливного радіуса; {h} яскравіших — власні каталожні зорі мапи. Намальовано до 10-ї зоряної величини, як їх показує експозиція камери.",
      "openDepthSome": "{m} розміщено за їхнім власним паралаксом; решту {k} — на відстані скупчення, а їхню глибину в ньому змодельовано.",
      "openDepthNone": "Їхні напрямки виміряно; їхню глибину всередині скупчення змодельовано, бо на такій відстані паралакс однієї зорі недостатньо точний.",
      "review": "Цю модель ще не переглядав астроном."
    }
  },
  "a45": {
    "farNote": "наскільки далеко воно зараз ({how}), за його червоним зміщенням {z} у космології Planck 2018",
    "comoving": "супутня відстань",
    "pulsarDistance": [
      "за власним паралаксом пульсара",
      "відстань до кулястого скупчення, залишку наднової чи іншого об’єкта, до якого він належить",
      "оцінка моделі за радіосигналом (модель YMW16 вільних електронів Галактики), а не вимірювання: вона може сильно помилятися"
    ],
    "shape": {
      "galaxy": "позначка на відстані, яку дає її червоне зміщення; галактика так далеко — щонайбільше кілька пікселів завширшки, тож її форму не намальовано",
      "browndwarf": "кільце на виміряній відстані; коричневий карлик у цьому масштабі — точка, що випромінює майже нуль видимого світла",
      "whitedwarf": "кільце на виміряній відстані; сам білий карлик у цьому масштабі — точка",
      "cluster": "позначка в рентгенівському центрі скупчення; галактики-члени намальовано лише для Діви, Волосся Вероніки, Печі й Персея (етап Місцевої групи)"
    },
    "quasarZ7": "Квазар, який ми бачимо таким, яким він був приблизно через {age} млн років після Великого вибуху: один із {n} відомих за червоного зміщення 7.",
    "unplaced": {
      "unnamed": "Зоря HYG {id}",
      "lead": "{name} — зоря в напрямку, куди ви дивитеся; ніхто не виміряв, як далеко вона",
      "leadColour": "{name} — {a} {colour} зоря в напрямку, куди ви дивитеся; ніхто не виміряв, як далеко вона",
      "note": "Намальовано на небі, але ніде в космосі, бо для місця потрібна відстань.",
      "cite": "HYG Stellar Database v4.4 (CC BY-SA 4.0): лише напрям і зоряна величина"
    }
  },
  "r12Far": {
    "quasar": {
      "shape": "яскрава точка там, куди її ставить червоне зміщення, з кільцем, що позначає місце; її диск і струмінь надто малі, щоб їх намалювати",
      "host": "Її материнську галактику намальовано слабкою й круглою, з кутовим розміром, який дає джерело, — {size} кутових секунд завширшки, якщо дивитися звідси; насправді це приблизно {ly} світлових років. Її сплюснутість і нахил не намальовано.",
      "point": "Джерело не дає розміру її материнської галактики, тому нічого не намальовано."
    },
    "cluster": {
      "members": "Галактик-членів із {catalogue}: {n}; з них {own} стоять на відстанях, виміряних поодинці.",
      "membersNoOwn": "Галактик-членів із {catalogue}: {n}.",
      "distanceSbf": "Скупчення за {mpc} мегапарсеків ({mly} млн світлових років) від нас — середнє з відстаней, знайдених за флуктуаціями поверхневої яскравості.",
      "distanceZ": "Скупчення за {mly} млн світлових років від нас: середнє червоне зміщення його членів ({z}), перенесене на супутню відстань в єдиній космології мапи.",
      "depthMeasured": "Галактику без власної відстані розподілено в глибину за виміряним розкидом скупчення (у мегапарсеках: {rms}); це розміщення — модель.",
      "depthModelled": "Жодна галактика тут не має власної відстані, тому їх розподілено в глибину так само широко, як по небу, ніби скупчення кругле; це розміщення — модель.",
      "size": "Кожна галактика така широка, як каже її каталожний радіус половини світла, намальована круглою, яскравою в центрі формою; її сплюснутість і нахил не намальовано."
    }
  },
  "deepRing": {
    "card": {
      "m57": "Його світло взято з фотографії Hubble, форму — з O’Dell, Ferland, Henney і Peimbert (2013): товсте кільце, нахилене на 13,5°, видиме майже вздовж своєї осі, а синіший газ його середини намальовано таким, що тягнеться до нас і від нас. Його кольори — кольори фотографії, знятої крізь вузькі фільтри. Астроном цього ще не переглядав.",
      "m27": "Його світло взято з фотографії NOIRLab, показаної у власних відтінках його газів; його форма — реконструкція: яскрава талія — товсте кільце, видиме майже з ребра, слабші вуха — його частки, за швидкостями оболонок, які виміряли Meaburn та інші (2005). Астроном цього ще не переглядав.",
      "southern-ring": "Його світло взято з інфрачервоної фотографії Webb; його форма відповідає Kastner та ін. (2024) і De Marco та ін. (2022): кільце, видиме майже вздовж осі, бульбашка крізь нього й молекулярне гало навколо обох. Астроном цього ще не переглядав."
    },
    "rows": {
      "dso-m57": [
        [
          "Його відстань",
          "Паралакс (Gaia DR3) його центральної зорі, Gaia DR3 2090486618786534784: 1,270 ± 0,044 мілісекунди дуги, близько 2 570 світлових років (від 2 480 до 2 660)."
        ],
        [
          "Його форма в глибину",
          "Реконструйовано. Розмір кільця на небі, нахил його довгої осі та те, який кінець ближчий, виміряно. Його товщину та форму газу крізь його середину — ні: їх намальовано як ілюстрацію."
        ],
        [
          "Перевірка",
          "Цю модель ще не переглядав астроном."
        ]
      ],
      "dso-m27": [
        [
          "Його форма в глибину",
          "Реконструйовано. Його розмір, його кут на небі та швидкості його оболонок виміряно; те, що талія — кільце, видиме майже з ребра, і як його вуха тягнуться до нас і від нас, — звичне прочитання туманності такого вигляду, намальоване як ілюстрація."
        ],
        [
          "Його кольори",
          "Власні відтінки його газів, з вузьких фільтрів фотографії: кисень — бірюзовий, водень і сірка — червоні. Наскільки сильно показано кожен, — наш вибір."
        ],
        [
          "Перевірка",
          "Цю модель ще не переглядав астроном."
        ]
      ],
      "dso-southern-ring-nebula": [
        [
          "Його форма в глибину",
          "Реконструйовано. Те, що його яскраве кільце видно під кутом від 15 до 30° до осі, виміряно (Kastner та ін., 2024); який бік ближчий, товщина кільця й довжина бульбашки — ілюстративні."
        ],
        [
          "Його кольори",
          "Інфрачервоне світло, якого не бачить жодне око; кольори дали автори зображень Webb."
        ],
        [
          "Перевірка",
          "Цю модель ще не переглядав астроном."
        ]
      ]
    },
    "how": "Знімки Hubble в окремих кольорах світла, з виміряними швидкостями газу по туманності, показують товсте кільце майже анфас: його довга вісь нахилена на 13,5°, а північно-східний кінець ближчий до нас. Швидший газ заповнює його середину й тягнеться до нас і від нас уздовж променя зору (O’Dell, Ferland, Henney і Peimbert 2013)."
  },
  "r12Dust": {
    "card": {
      "crab": "Клітка з волокон навколо світіння пульсарного вітру, за контуром, який виміряли Martin, Milisavljevic і Drissen (2021). Місце кожного волокна змодельовано, а кольори взято зі знімка Hubble в умовних кольорах. Астроном цього ще не переглядав.",
      "veil": "Його світло взято з фотографії NOIRLab, в умовних кольорах, нанесене на тонку сферу завширшки 37 парсеків (Fesen та ін., 2018): волокна — її край, видимий з ребра. Астроном цього ще не переглядав.",
      "horsehead": "Його темряву прочитано з фотографії NOIRLab: пил перед світним газом IC 434, який поглинає й червонить те, що за ним, і сам не випромінює світла. Астроном цього ще не переглядав.",
      "coalsack": "Його темряву прочитано з Чумацького Шляху навколо: хмара пилу приблизно за 590 світлових років, що тьмянить і червонить зорі за нею. Його контур виміряно, його глибину змодельовано. Астроном цього ще не переглядав.",
      "m78": "Його світло — фотографія NOIRLab: пил, що розсіює синє світло зорі перед ним, на лиці темної хмари. Його глибину реконструйовано. Астроном цього ще не переглядав.",
      "iris": "Його світло — фотографія NOIRLab: пил, що розсіює світло молодої зорі HD 200775 у западині її хмари. Його глибину реконструйовано. Астроном цього ще не переглядав.",
      "m45": "Його світло — фотографія NOIRLab: хмара пилу, що дрейфує крізь скупчення просто перед його зорями й розсіює їхнє синє світло (Ritchey та ін., 2006). Його глибину реконструйовано. Астроном цього ще не переглядав."
    },
    "rows": {
      "dso-m1": [["Його форма","Виміряний контур зі змодельованими волокнами. Уздовж осі пульсара газу немає далі ніж за 2 парсеки від центру і немає ближче ніж за пів парсека; посередині є звуження, і виступають дві лопаті (Martin та ін., 2021). Волокна утворюють стільники виміряного розміру, але місце, де намальовано кожне з них, змодельовано."],["Вітер пульсара","Кільця виміряно, джети змодельовано. Пульсар оточують два рентгенівські кільця; внутрішнє завширшки один світловий рік, і вони нахилені на 63 градуси до нашого променя зору. Газ залишає їх із половиною швидкості світла, тому бік, що рухається до спостерігача, яскравіший (Ng і Romani, 2004 і 2008). Довжину джетів змодельовано."],["Його кольори","Ілюстративні. Волокна і світіння беруть свої кольори зі знімка Hubble в умовних кольорах у тому самому місці неба. Вітер пульсара — це рентгенівське світло, якого не бачить жодне око; його намальовано синьо-фіолетовим."],["На годиннику","Вибух зорі бачили 1054 року, і хмара росте приблизно на десяту частку відсотка на рік (виміряно). Модель росте разом із годинником застосунку від 1054 року; як змінювалося зростання протягом століть — змодельовано."],["Перевірка","Цю модель ще не переглядав астроном."]],
      "dso-veil-nebula": [
        [
          "Його форма в глибину",
          "Реконструйовано: сфера завширшки 37 парсеків, розмір і відстань, які виміряли Fesen та ін. (2018). Товщина оболонки ілюстративна."
        ],
        [
          "Його кольори",
          "Умовні кольори: вузькі фільтри фотографії для кисню, сірки й водню, відображені на кольори автором знімка."
        ],
        [
          "Перевірка",
          "Цю модель ще не переглядав астроном."
        ]
      ],
      "dso-horsehead-nebula": [
        [
          "Його форма в глибину",
          "Реконструйовано. Пил перед світним газом IC 434, як спостерігається; як далеко перед ним і наскільки він товстий, — ілюстративно."
        ],
        [
          "Що робить пил",
          "Він лише поглинає: зорі й сяйво за ним тьмяніють, і в синьому сильніше, ніж у червоному, тож виглядають червонішими. Власного світла він не випромінює."
        ],
        [
          "Перевірка",
          "Цю модель ще не переглядав астроном."
        ]
      ],
      "dso-coalsack": [["Його контур і глибина","Контур виміряно на карті Чумацького Шляху, яку тут намальовано (NASA, за підрахунками зір Gaia): одна темна ділянка приблизно 7 на 4 градуси. Темні плями поруч — це інші хмари, їх не показано. Глибину змодельовано: тонкий нерівний шар на одній відстані."],["Наскільки він темний","Прочитано за тим, наскільки Чумацький Шлях тут темніший, ніж на такій самій відстані від його серединної лінії поблизу. Це оцінка, і вона нижча, ніж дають інфрачервоні мапи, бо зорі перед хмарою додають своє світло."],["Що робить пил","Він лише поглинає: зорі за ним тьмяніють і червоніють. Зорі перед ним — ні. Частина темряви на північному сході — друга хмара далеко позаду, намальована тут на ближній відстані."],["Перевірка","Цю модель ще не переглядав астроном."]],
      "dso-m78": [
        [
          "Його форма в глибину",
          "Реконструйовано: освітлений пил як лист із його зорею попереду й темною хмарою позаду. Глибини ілюстративні."
        ],
        [
          "З іншого боку",
          "Змодельовано: пил розсіює більше світла вперед, ніж убік, тож з іншого боку той самий пил виглядає яскравішим або слабшим."
        ],
        [
          "Перевірка",
          "Цю модель ще не переглядав астроном."
        ]
      ],
      "dso-iris-nebula": [
        [
          "Його форма в глибину",
          "Реконструйовано: освітлені стінки як лист із зорею попереду й темною хмарою позаду. Глибини ілюстративні."
        ],
        [
          "З іншого боку",
          "Змодельовано: пил розсіює більше світла вперед, ніж убік, тож з іншого боку той самий пил виглядає яскравішим або слабшим."
        ],
        [
          "Перевірка",
          "Цю модель ще не переглядав астроном."
        ]
      ],
      "dso-m45": [
        [
          "Його форма в глибину",
          "Реконструйовано. Газ перед зорями, як показує їхнє світло; як далеко перед ними й наскільки товстий пил, — ілюстративно, а власні глибини зір усередині скупчення — фіксована модель, а не вимірювання."
        ],
        [
          "Що робить пил",
          "Він розсіює світло зір, найбільше синє, тож світиться синім навколо найяскравіших із них, найбільше біля Меропи й Майї. Це хмара, що проходить повз, а не те, з чого народилися зорі."
        ],
        [
          "Перевірка",
          "Цю модель ще не переглядав астроном."
        ]
      ]
    },
    "how": "Газ залишку летить назовні зі сталою швидкістю, тож його швидкість до нас або від нас показує, як далеко він перед центром або позаду нього. Martin, Milisavljevic і Drissen (2021) так перетворили 310 000 спектрів Краба на його форму."
  },
  "r12Navigate": {
    "chainLabel": "Де це",
    "chainTitle": "Летіти до: {name}",
    "milkyWay": "Чумацький Шлях",
    "outside": "Поза Чумацьким Шляхом",
    "the": [
      "Сонце",
      "Місяць",
      "Чумацький Шлях"
    ],
    "theWord": "\u200b",
    "backParent": "Назад до: {parent}",
    "backParentTitle": "Відлетіти до: {parent}",
    "legendTitle": "Відкрити умовні позначення: що означає кожне з цих слів",
    "label": "Де ви",
    "title": "Де камера на драбині, від Землі до Місцевої групи",
    "back": "Назад",
    "backTo": "Назад до: {name}",
    "sep": "›",
    "rungs": {
      "earth": "Земля",
      "sun": "Сонячна система",
      "stellar": "Найближчі зорі",
      "galaxy": "Чумацький Шлях",
      "local-group": "Місцева група"
    },
    "beyond": "За межами Місцевої групи",
    "notes": {
      "sun": "Прискорено: відстань до Сонця — {distance}",
      "stellar": "Прискорено: відстань до найближчої зорі — {distance}",
      "galaxy": "Прискорено: відстань до центру нашої галактики — {distance}",
      "local-group": "Прискорено: відстань до Андромеди — {distance}"
    }
  },
  "r12Search": {
    "group": "{label} · {n}",
    "groups": {
      "SUN": "Сонце",
      "ROCKY_PLANET": "Кам’янисті планети",
      "GAS_GIANT": "Газові гіганти",
      "ICE_GIANT": "Крижані гіганти",
      "RINGS": "Кільця",
      "VOLCANIC_MOON": "Вулканічний супутник",
      "ICY_MOON": "Крижані супутники",
      "TITAN": "Супутник з атмосферою",
      "AIRLESS_MOON": "Супутники без атмосфери",
      "DWARF_PLANET": "Карликові планети",
      "ASTEROID": "Астероїди",
      "COMET": "Комети",
      "ARTIFICIAL_SATELLITE": "Супутники",
      "LAUNCH_AND_ROCKET": "Запуски й ракети",
      "SPACE_PROBE": "Космічні зонди",
      "LANDING_SITE": "Місця посадки",
      "EXOPLANET": "Екзопланети",
      "STAR": "Зорі",
      "BINARY_AND_MULTIPLE": "Подвійні й кратні зорі",
      "COMPACT_REMNANT": "Мертві зорі",
      "BLACK_HOLE": "Чорні діри",
      "OPEN_CLUSTER": "Розсіяні скупчення",
      "GLOBULAR_CLUSTER": "Кулясті скупчення",
      "EMISSION_NEBULA": "Емісійні туманності",
      "PLANETARY_NEBULA": "Планетарні туманності",
      "DARK_NEBULA": "Темні туманності",
      "REFLECTION_NEBULA": "Відбивні туманності",
      "SUPERNOVA_REMNANT": "Залишки наднових",
      "GALAXY_SPIRAL": "Спіральні галактики",
      "GALAXY_IRREGULAR": "Неправильні галактики",
      "GALAXY_ELLIPTICAL": "Еліптичні галактики",
      "GALAXY_INTERACTION": "Галактики, що взаємодіють",
      "AGN_QUASAR": "Квазари",
      "GALAXY_GROUP": "Групи галактик",
      "GROUND_SITE": "Наземні станції",
      "ODDITY": "Дивини"
    },
    "other": "Інше",
    "byName": "За назвою",
    "of": "{label}: {world}",
    "only": "3D-моделі",
    "onlyTitle": "Показати лише те, що намальовано за тривимірною моделлю: справжньою або реконструкцією",
    "real": "справжня 3D-модель",
    "rebuilt": "3D-реконструкція",
    "noneWithModel": "Жоден із них не має тривимірної моделі.",
    "counting": "рахуємо…"
  },
  "r12Access": {
    "motion": {
      "panelTitle": "Рух",
      "choices": {
        "on": "Увімк.",
        "off": "Вимк."
      },
      "titles": {
        "on": "Польоти плавні, а подорожі йдуть самі, як і задумано в мапі",
        "off": "Кожен політ — миттєвий перехід, ніщо не рухається, чого не виміряно, а подорож чекає на «Далі»"
      },
      "device": "Ваш пристрій просить менше руху, тому вимкнено."
    },
    "summary": {
      "label": "Що на екрані",
      "stage": "Дивимося на: {stage}.",
      "selected": "Вибрано: {name}, {kind}.",
      "nothing": "Нічого не вибрано.",
      "trip": "Зупинка подорожі {n} з {count}: {title}.",
      "tripIntro": "Відкрито подорож: {title}.",
      "measured": "Намальовано як виміряно."
    }
  },
  "r13Deep": {
    "card": {
      "dso-tarantula-nebula": "Його світло поблизу нашого променя зору — фотографія Webb; його газ — модель порожнини навколо скупчення R136 усередині оболонки світного газу, затиснутого молекулярними хмарами, за Pellegrini, Baldwin і Ferland (2011). Астроном цього ще не переглядав.",
      "dso-m43": "Його світло взято з фотографії ESO, форму реконструйовано як меншу западину на тій самій темній хмарі, що й туманність Оріона, освітлену зорею NU Orionis. Астроном цього ще не переглядав.",
      "dso-m51": "Побудовано за опублікованим нахилом і будовою: дворукавна спіраль, видима майже анфас, її супутниця NGC 5195 позаду кінця її північного рукава й рукав, що сягає її; глибини — модель. Астроном цього ще не переглядав.",
      "dso-m81": "Побудовано за опублікованим нахилом і будовою: великий старий балдж, два щільно закручені рукави з пилом на їхніх внутрішніх краях. Астроном цього ще не переглядав.",
      "dso-m101": "Побудовано за опублікованим нахилом і будовою: великий диск, видимий майже анфас, багато рукавів і гігантські області зореутворення там, де їх ставить небо. Астроном цього ще не переглядав.",
      "dso-m104": "Побудовано за опублікованим нахилом і будовою: величезний круглий балдж і тонкий диск, видимий майже з ребра, а перед ним кільце пилу. Астроном цього ще не переглядав.",
      "dso-antennae-galaxies": "Дві галактики, що стикаються, там, де їх ставить небо, і два їхні припливні хвости; як далеко кожна частина попереду чи позаду, — модель за симуляціями зіткнення. Астроном цього ще не переглядав.",
      "dso-m83": "Побудовано за опублікованим нахилом і будовою: спіраль із перемичкою, видима майже анфас, її рукави багаті молодими зорями й світним воднем. Астроном цього ще не переглядав.",
      "dso-ngc-1300": "Побудовано за опублікованою будовою: довга перемичка з пиловими смугами на передніх краях і два рукави від її кінців, форму яких підігнано до фотографії Hubble. Астроном цього ще не переглядав.",
      "dso-centaurus-a": "Побудовано за опублікованими числами: гігантська еліптична галактика, перетята викривленим диском пилу й молодих зір, за моделлю, підігнаною до знімків Spitzer; її два струмені намальовано в умовних кольорах, бо вони сяють у рентгенівських і радіохвилях, а не у видимому світлі. Астроном цього ще не переглядав."
    }
  },
  "compare": {
    "row": "Порівняти",
    "hint": "в масштабі",
    "missing": "—",
    "none": "Немає",
    "yes": "Так",
    "no": "Ні",
    "range": "від {a} до {b}",
    "numUnit": "{num} {unit}",
    "modeLabel": "Вигляд",
    "modes": {
      "pair": "Поруч",
      "lab": "Усі світи"
    },
    "withLabel": "Порівняти з",
    "scaleLabel": "Масштаб",
    "scales": {
      "true": "В масштабі",
      "same": "Однакова ширина"
    },
    "propLabel": "Упорядкувати всі світи за",
    "props": {
      "across": "Ширина",
      "mass": "Маса",
      "gravity": "Тяжіння",
      "temp": "Температура",
      "spin": "Тривалість обороту",
      "year": "Тривалість року",
      "dist": "Відстань від Сонця",
      "moons": "Кількість супутників"
    },
    "names": {
      "sun": "Сонце",
      "mercury": "Меркурій",
      "venus": "Венера",
      "earth": "Земля",
      "moon": "Місяць",
      "mars": "Марс",
      "jupiter": "Юпітер",
      "saturn": "Сатурн",
      "uranus": "Уран",
      "neptune": "Нептун",
      "pluto": "Плутон"
    },
    "the": {
      "sun": "Сонце",
      "moon": "Місяць"
    },
    "wider": "Поперечник: {big} більший за {small} у {n} разів.",
    "same": "{a} і {b} приблизно однакової ширини.",
    "figure": "{a} і {b}, намальовані {how}.",
    "figureTrue": "в одному масштабі",
    "figureSame": "однакової ширини, не в масштабі",
    "tableLabel": "{a} і {b}",
    "rows": {
      "across": "Поперечник",
      "mass": "Маса",
      "gravity": "Тяжіння",
      "temp": "Температура",
      "spin": "Один оберт триває",
      "year": "Один рік там",
      "dist": "Від Сонця",
      "air": "Атмосфера",
      "pressure": "Тиск повітря",
      "moons": "Супутники",
      "rings": "Кільця"
    },
    "units": {
      "km": "км",
      "earthOne": "× Землі",
      "earths": "× Землі",
      "g": "м/с²",
      "c": "°C",
      "hours": "год",
      "days": "діб",
      "years": "р.",
      "au": "а. о.",
      "bar": "бар",
      "microbar": "мкбар"
    },
    "notes": {
      "average": "середнє",
      "flattened": "у середньому; вона сплюснута",
      "range": "діапазон",
      "bar1": "на рівні 1 бар",
      "edge": "на видимому краї",
      "photosphere": "видима поверхня",
      "retro": "обертається у зворотному напрямку",
      "sunSpin": "на широті 16°; на екваторі оберт триває близько 25 діб, біля полюсів близько 34",
      "withEarth": "разом із Землею",
      "exosphere": "тонка екзосфера",
      "photosphereAir": "у фотосфері, за кількістю атомів",
      "airVolume": "за об’ємом"
    },
    "air": {
      "part": "{share} % {gas}",
      "join": ", ",
      "almostNone": "Майже немає",
      "noSurface": "Поверхні немає"
    },
    "gas": {
      "hydrogen": "водень",
      "helium": "гелій",
      "methane": "метан",
      "nitrogen": "азот",
      "oxygen": "кисень",
      "argon": "аргон",
      "carbon dioxide": "вуглекислий газ"
    },
    "source": "Planetary Fact Sheets від NASA, прочитано {date}.",
    "giantNote": "У гіганта немає поверхні: його тяжіння й температура — на рівні 1 бар.",
    "moonsNote": "Кількість супутників — за списком відомих супутників JPL, переглянуто {date}; вона зростає, коли підтверджують нові.",
    "spinNote": "Сонце обертається не як єдине тіло: значення з довідника дано на широті 16°, а екватор обертається швидше за полюси.",
    "drawnTrue": "Намальовано в одному масштабі за середнім радіусом кожного; це не фотографії.",
    "drawnSame": "Однакова ширина, тож не в масштабі. Кільця зберігають свою частку від неї.",
    "tiny": "{name} тут менший за піксель і намальований крапкою.",
    "ringsDrawn": "Кільця нахилені для малюнка; їхні радіуси взято в NASA.",
    "labLog": "Стовпчики логарифмічні, щоб малі значення лишалися видимими.",
    "labLinear": "Стовпчики пропорційні кількості.",
    "labTitle": "Порівняти з: {name}",
    "thisCard": "Світ на цій картці"
  },
  "passportKinds": {
    "kindsTitle": "Відкрито, за видами",
    "noKinds": "Поки що нічого рахувати за видами.",
    "kinds": {
      "worlds": "Планети, супутники й Сонце",
      "stations": "Космічні станції",
      "satellites": "Супутники та їхні ракети",
      "spacecraft": "Зонди й космічні телескопи",
      "small": "Комети й астероїди",
      "stars": "Зорі",
      "exoplanets": "Планети інших зір",
      "deep": "Туманності, галактики й далекий космос",
      "earth": "Місця й погода на Землі"
    },
    "notedTitle": "Відзначено",
    "noNoted": "Нічого ще не відзначено. Відкрийте місце на мапі.",
    "notedFine": "День, коли вперше стало видно, що позначка тримається в цьому браузері. Зберігається тут, ніколи не оцінюється й не надсилається.",
    "noted": {
      "first": {
        "name": "Перше місце",
        "said": "Ви відкрили місце на мапі."
      },
      "planets": {
        "name": "Усі вісім планет",
        "said": "Ви відкрили кожну планету, від Меркурія до Нептуна."
      },
      "station": {
        "name": "Космічна станція",
        "said": "Ви відкрили станцію на орбіті."
      },
      "craft": {
        "name": "Апарат там, далеко",
        "said": "Ви відкрили зонд або космічний телескоп."
      },
      "small": {
        "name": "Комета або астероїд",
        "said": "Ви відкрили мале тіло Сонячної системи."
      },
      "star": {
        "name": "Зоря",
        "said": "Ви відкрили зорю за межами Сонця."
      },
      "exoplanet": {
        "name": "Планета іншої зорі",
        "said": "Ви відкрили планету, що обертається навколо іншої зорі."
      },
      "deep": {
        "name": "Далекий космос",
        "said": "Ви відкрили туманність, галактику або скупчення."
      },
      "trip": {
        "name": "Подорож до кінця",
        "said": "Ви завершили подорож із гідом."
      },
      "eyes": {
        "name": "Бачено на власні очі",
        "said": "Ви позначили щось як побачене."
      },
      "every": {
        "name": "По одному з кожного виду",
        "said": "Ви відкрили щонайменше по одному об’єкту кожного з перелічених вище видів."
      }
    }
  },
  "photoCompare": {
    "title": "Порівняти з фотографією",
    "reconstruction": "Реконструкція",
    "photograph": "Фотографія",
    "valueText": "{n} % фотографії",
    "flying": "Летимо туди, звідки зроблено фотографію.",
    "note": "Мапа малює тривимірну модель. Фотографію показано лише тут: плоскою й повернутою до Сонця, тож якщо відвернутися, вона зникає."
  },
  "entrances": {
    "label": "Три входи",
    "tonight": "Цієї ночі",
    "tonightTitle": "Що над головою цієї ночі, з вашого місця",
    "explore": "Огляд",
    "exploreTitle": "Роззирнутися по всій мапі",
    "trip": "Подорож із гідом",
    "tripTitle": "Починає першу подорож із гідом зі списку"
  },
  "momentPlayer": {
    "micro": "Момент",
    "play": "Грати",
    "pause": "Пауза",
    "replay": "Ще раз",
    "close": "Закрити момент",
    "chapters": "Розділи",
    "chaptersTitle": "Перейти до розділу",
    "share": "Скопіювати посилання на цю секунду",
    "copied": "Посилання скопійовано",
    "copyFailed": "Скопіюйте це посилання: {url}",
    "director": "Режисер",
    "directorTitle": "Повернути камеру режисерові",
    "freeNote": "Ваша камера. Тягніть, щоб роззирнутися; «Режисер» поверне її назад.",
    "scrubber": "Час місії",
    "met": "Час від початку місії",
    "rateTitle": "Час тут іде швидше, ніж насправді: {rate}",
    "realTime": "Справжній час",
    "loading": "Завантажуємо момент…",
    "missing": "Моменту «{id}» не існує.",
    "unreachable": "Цей момент не завантажився. На цьому пристрої він зберігається лише після того, як його один раз відкрито з мережею.",
    "modelMissing": "Модель {model} не завантажилася; її шлях і полум’я все одно намальовано.",
    "chapterOf": "Розділ {n} з {m}",
    "quoteBy": "{who}, {at}",
    "truthWords": {
      "measured": "Виміряно",
      "reconstructed": "Реконструйовано",
      "illustrative": "Ілюстративно"
    },
    "truthLine": "{truth}: {path}.",
    "cutNote": "Ступені поки вирізано з однієї моделі.",
    "drawnNote": "Полум’я, пару, парашути й сяйво входу в атмосферу намальовано.",
    "groundNote": "Поверхня біля стартового майданчика ілюстративна; мапа Землі — Solar System Scope, CC BY 4.0.",
    "groundNoteMars": "Поверхня біля місця посадки ілюстративна; мапа Марса — Solar System Scope, CC BY 4.0.",
    "keys": "Пробіл грає або ставить на паузу, стрілки крокують, Escape закриває"
  },
  "momentShelf": {
    "title": "Моменти",
    "note": "Три місії, відтворені на одному годиннику зі справжнім часом подій. Траєкторії реконструйовано, і про це сказано.",
    "minutes": "{m} хв",
    "all": "Усі моменти ({n})",
    "fewer": "Менше моментів",
    "replay": "Відтворити цей момент",
    "replayTitle": "Відтворити «{title}» на годиннику місії",
    "replayNamed": "Відтворити «{title}»",
    "cards": {
      // 1.7.2 (public #534): Voskhod 2 and STS-1. Machine-drafted like the rest of this file. Hubble and Falcon 9 — machine-translated and agent-checked 12 Dec 2026 (they were English until then)
      "voskhod-2": {
        "title": "Voskhod 2",
        "when": "18–19 березня 1965",
        "blurb": "Олексій Леонов на дванадцять хвилин виходить у космос через надувний шлюз, і екіпаж сідає вручну в тайзі, далеко від розрахункового поля."
      },
      "sts-1": {
        "title": "STS-1",
        "when": "12–14 квітня 1981",
        "blurb": "Перший Space Shuttle: Columbia з майданчика 39A, прискорювачі й бак, 54 години на орбіті і планерування на сухе озеро Едвардс."
      },
      "hubble-deployment": {
        "title": "Hubble відпускають",
        "when": "25 April 1990",
        "blurb": "Маніпулятор Discovery виймає космічний телескоп Hubble з вантажного відсіку в місії STS-31, одна сонячна панель зупиняється, а о 19:38 UTC телескоп відпускають."
      },
      "falcon9-og2-2": {
        "title": "Перша посадка Falcon 9",
        "when": "21 December 2015",
        "blurb": "Falcon 9, політ 20, виводить 11 супутників ORBCOMM з мису Канаверал, а його перший ступінь летить назад і сідає на Landing Zone 1: перша посадка першого ступеня орбітальної ракети."
      },
      "apollo-11": {
        "title": "Apollo 11",
        "when": "16–24 липня 1969",
        "blurb": "Від стартового майданчика 39A до Тихого океану через Базу Спокою: старт, Місяць, посадка, зліт, додому."
      },
      "apollo-13": {
        "title": "Apollo 13",
        "when": "11–17 квітня 1970",
        "blurb": "Від майданчика 39A до Тихого океану: посадка, якої не було, вибух кисневого бака й місячний модуль як рятувальний човен."
      },
      "artemis-ii": {
        "title": "Artemis II",
        "when": "1–10 квітня 2026",
        "blurb": "Від майданчика 39B до Тихого океану біля Сан-Дієго, навколо зворотного боку Місяця. Сказано, що здійснено, а що було за планом."
      },
      "sputnik-1": {
        "title": "Супутник-1",
        "when": "4 жовтня 1957",
        "blurb": "Від Байконура до першого витка навколо Землі: перший штучний супутник, полірована куля діаметром 585 мм, і його сигнал."
      },
      "curiosity-edl": {
        "title": "Посадка Curiosity",
        "when": "6 August 2012",
        "blurb": "Сім хвилин від верхньої межі марсіанської атмосфери до кратера Гейл: тепловий щит, парашут, реактивний ранець і небесний кран, за власним годинником JPL."
      },
      "new-horizons-pluto": {
        "title": "New Horizons біля Плутона",
        "when": "14 July 2015",
        "blurb": "Перший візит до Плутона: від шести годин до зближення до прольоту на 13,8 км/с за власною траєкторією JPL, Плутон і Харон як диски, позаду лишається серп."
      },
      "vostok-1": {
        "title": "Vostok 1",
        "when": "12 квітня 1961",
        "blurb": "Юрій Гагарін: один виток навколо Землі за 108 хвилин, від Байконура до поля біля Смелівки."
      }
    }
  },
  "momentStories": {
    // 1.7.2: Apollo 13 and Sputnik 1 — machine-translated and agent-checked 12 Dec 2026 (they were English until then)
    "apollo-13": {
      "title": "Apollo 13: шлях додому",
      "blurb": "Стартовий комплекс 39A, 11 квітня 1970 року, до Тихого океану 17-го: посадка на Місяць, якої не сталося, кисневий бак, що розірвався, і місячний модуль як рятувальний човен.",
      "chIgnition": "Ignition",
      "chLiftoff": "Старт",
      "chStaging": "Staging",
      "chParking": "Опорна орбіта",
      "chTli": "Курс на Місяць",
      "chCoast": "Дві доби в дорозі",
      "chBang": "Удар",
      "chLifeboat": "Aquarius — рятувальний човен",
      "chReturn": "Знову на шляху додому",
      "chMoon": "Навколо зворотного боку",
      "chBurn": "Імпульс додому",
      "chHome": "Три доби додому",
      "chSm": "Службовий модуль",
      "chUndock": "Aquarius відпускають",
      "chEntry": "Entry",
      "chSplash": "Splashdown",
      "ignition": "Приблизно T−9 с: запускаються п’ять двигунів F-1, спершу центральний. Стартовий комплекс 39A, 2:13 дня за східним часом США.",
      "liftoff": "Старт, 19:13:00 UTC, 11 квітня 1970 року: Джеймс Ловелл, Джек Свайгерт і Фред Гейз прямують до височини Фра Мауро.",
      "roll": "На 12,6 с ракета розвертається на свій азимут польоту, 72,043 градуса на схід від півночі.",
      "staging": "2:44: зовнішні двигуни першого ступеня вимикаються, і ступінь відпадає; другий ступінь запалюється на 2:45.",
      "tower": "3:21: вежу аварійного порятунку відкидають.",
      "pogo": "На 5:30 центральний двигун другого ступеня сам вимикається, на 132 секунди раніше, бо ступінь почав надто сильно трястися. Решта чотири працюють на 34 секунди довше, щоб надолужити.",
      "siicut": "9:53: другий ступінь вимикається й відпадає; запалюється S-IVB.",
      "parking": "12:30: опорна орбіта, 190 на 185 км угору. Далі дві з половиною години перевірок.",
      "tli": "2:35:46: S-IVB запалюється знову на 5 хв 51 с і спрямовує апарат до Місяця зі швидкістю майже 11 км/с.",
      "sep": "3:06:39: Odyssey відокремлюється від S-IVB, розвертається й на 3:19:09 стикується з Aquarius. Чотири панелі перехідника відпадають.",
      "extract": "4:01: Odyssey витягує Aquarius з відпрацьованого ступеня, який лишається позаду.",
      "coast": "Дві доби до Місяця, намальовано приблизно в 9 000 разів швидше за справжню швидкість. Апарат завдовжки 11 метрів, тож це крапка.",
      "tv": "55:53:20: Центр управління польотами просить звичайне перемішування в кисневих баках. Телетрансляція закінчилася кілька хвилин тому; екіпаж прибирає.",
      "bang": "55:54:53, 03:07 UTC 14 квітня: гучний удар. Кисневий бак 2 розірвався й зірвав зовнішню панель відсіку 4 службового модуля. Політ панелі намальовано, а не виміряно.",
      "problem": "55:55:20: “Okay, Houston, we've had a problem here.” Джек Свайгерт; запис NASA, відтворено так, як у журналі.",
      "problem2": "55:55:42: “Houston, we've had a problem.” Джеймс Ловелл; запис NASA.",
      "barber": "За кілька хвилин кисень із бака 1 теж починає витікати. Паливні елементи виробляють із цього кисню електрику й воду для апарата, і вони відмовляють.",
      "lifeboat": "Aquarius стає рятувальним човном: збудований, щоб підтримувати життя двох людей дві доби, він має підтримувати трьох чотири доби. Odyssey вимикають, щоб зберегти його батареї для входу в атмосферу.",
      "mcc2": "61:29:43: посадковий двигун місячного модуля працює 34 с, 11,5 м/с, щоб вивести апарат на траєкторію повернення до Землі. Намальована траєкторія через це не згинається.",
      "impact": "77:56:40: відпрацьований S-IVB, відправлений уперед, врізається в Місяць у точці 2,4° пд. ш., 27,9° зх. д., і сейсмометр Apollo 12 це реєструє (не намальовано).",
      "farside": "77:08, за Місяцем і без радіозв’язку 25 хвилин. Зворотний бік пропливає за 254 км унизу в найближчій точці.",
      "closest": "Найменша відстань, 254 км над зворотним боком. Приблизно 400 000 км від Землі: далі, ніж будь-коли бували люди.",
      "tei": "79:27:39, через дві години після Місяця: посадковий двигун працює 4 хв 24 с, 262 м/с, щоб наблизити приводнення з 152 годин до 143 і перенести його в Тихий океан.",
      "home": "Три доби додому, у холоді, з нестачею води, з апаратом, вимкненим до мінімуму.",
      "mcc3": "105:18: посадковий двигун працює 14 с на 10 відсотках, 2,4 м/с, щоб трохи зробити вхід крутішим.",
      "mcc4": "137:39:52: остання корекція на 0,9 м/с, малими двигунами орієнтації місячного модуля (не намальовано).",
      "smsep": "138:01:48, за 4 години 39 хвилин до входу в атмосферу: службовий модуль відокремлюють. Його панелі немає вже 82 години.",
      "photo": "Екіпаж фотографує модуль, поки той відпливає: бракує цілої панелі, назовні стирчить розірвана ізоляція. Відсік намальовано за знімком AS13-59-8500; пошкодження антенної тарілки — ні.",
      "undock": "141:30: Aquarius, що підтримував життя трьох людей приблизно 83 години, відпускають тиском у стикувальному тунелі. Командний модуль лишається сам.",
      "entry": "142:40:46, межа входу в атмосферу, 122 км угору, 11 км/с. Перший пік — близько 5 g.",
      "drogue": "Приблизно 142:48: два стабілізувальні парашути, потім три основні.",
      "mains": "Три основні парашути гальмують капсулу приблизно до 9 м/с.",
      "splash": "142:54:41, 18:07 UTC 17 квітня: приводнення в південній частині Тихого океану, в зоні видимості USS Iwo Jima. За 45 хвилин усі троє на борту.",
      "pathAscent": "часи подій зі звіту про місію, а висоти й відстані між ними наближені",
      "pathTrip": "стани й часи зі звіту про місію, інтегрована траєкторія з підправленою швидкістю виходу на курс і дуга Ламберта додому; не дані стеження",
      "pathLm": "пристикований до Odyssey до 141:30; дрейф після розстикування ілюстративний",
      "pathSm": "ілюстративно: швидкість дрейфу відпрацьованого службового модуля задали ми",
      "srcReport": "Apollo 13 Mission Report, NASA MSC-02680, 1971 (часи подій, стани, вхід в атмосферу)",
      "srcJournal": "Apollo 13 Flight Journal, NASA (радіозв’язок з точністю до секунди)",
      "srcClip": "Дві репліки з радіозв’язку: запис NASA, суспільне надбання, з Wikimedia Commons",
      "srcPhoto": "Відсік 4 службового модуля: фото NASA AS13-59-8500, суспільне надбання, з Wikimedia Commons"
    },
    "sputnik-1": {
      "title": "Sputnik 1: перший супутник",
      "blurb": "Байконур, 4 жовтня 1957 року: перший штучний супутник, полірована сфера діаметром 585 мм, від стартового майданчика до першого витка навколо Землі, з його сигналом «біп».",
      "chPad": "Site 1",
      "chAscent": "Старт",
      "chBoosters": "Бічні блоки",
      "chCore": "Центральний блок",
      "chSep": "PS-1 відпускають",
      "chOrbit": "Один виток",
      "ready": "T−10 с на майданчику № 1, Байконур: ракета 8K71PS і під її обтічником сфера діаметром 585 мм. 19:28:34 UTC 4 жовтня 1957 року, а на космодромі вже 5-те. Прожектор біля стартового столу наш: майданчик був темний, і ракету підсвічено, щоб її було видно.",
      "liftoff": "Старт. Центральний блок і чотири бічні блоки R-7 працюють разом; із бойової ракети для цього зняли боєголовку.",
      "regulator": "Приблизно на 16 с відмовляє регулятор палива: центральний блок спалює гас надто швидко, і більшу частину польоту його тяга на 4 відсотки вища. Місія це витримує.",
      "boosters": "T+116 с: чотири бічні блоки відпадають, як показує телеметрія. Центральний блок летить далі сам.",
      "core": "T+295,4 с: центральний блок вимикається на висоті 223 км при швидкості приблизно 7,8 км/с, на секунду раніше, ніж мав, коли датчик фіксує, що порожній гасовий насос пішов у рознос.",
      "sep": "T+315,3 с, через 19,9 с після вимкнення: PS-1 відпускають. Обтічник відпадає, чотири штирові антени розкриваються (тут не анімовано), і вмикається передавач.",
      "beep": "Перші сигнали «біп» дві хвилини чує станція стеження IP-1, доки супутник не зникає за горизонтом. Звук — запис цього сигналу, зроблений NASA.",
      "shadow": "Старт був одразу після півночі за місцевим часом, і перші 13 хвилин PS-1 летить у тіні Землі, тому його намальовано темним. На сонце він виходить приблизно на T+13 хв.",
      "orbit": "Орбіта: 215 на 939 км, 65,1 градуса, 96,2 хвилини на виток. Центральний блок летить слідом (не намальовано).",
      "lap": "У цьому відтворенні один виток. Батареї сіли 26 жовтня, після 326 витків; сфера впала 4 січня 1958 року, приблизно після 1 440.",
      "pathAscent": "опубліковані часи подій, а висоти й відстані між ними наближені",
      "pathOrbit": "опублікована орбіта як конічна траєкторія від кінця виведення, один виток; обертання супутника не намальовано",
      "srcWiki": "Sputnik 1, Вікіпедія (часи подій, орбіта, розміри), за даними NASA, NSSDC і російських джерел, на які вона посилається",
      "srcNssdc": "Sputnik 1, NASA NSSDCA Master Catalog (запуск і орбіта)",
      "srcClip": "Сигнал «біп»: запис NASA, суспільне надбання, з Wikimedia Commons"
    },
    // 1.7.2 (public #534): Voskhod 2 and STS-1. Machine-drafted like the rest of this file (docs/TRANSLATING.md). Young's words stay as he said them.
    "voskhod-2": {
      "title": "Voskhod 2: перший вихід у відкритий космос",
      "blurb": "Байконур, 18 березня 1965: Олексій Леонов на 12 хвилин виходить з корабля через надувний шлюз, а за добу екіпаж сідає вручну в тайзі, за 386 км від того місця, де мав.",
      "chPad": "Майданчик 1",
      "chAscent": "Старт",
      "chOrbit": "Орбіта",
      "chEva": "Шлюз і вихід",
      "chBack": "Назад усередину",
      "chFail": "Автоматична посадка зривається",
      "chRetro": "Гальмування вручну",
      "chEntry": "Вхід в атмосферу",
      "chLand": "Тайга",
      "ready": "T−10 с на майданчику 1, Байконур: ракета Voskhod і під обтічником — Voskhod 3KD з Павлом Бєляєвим і Олексієм Леоновим. 07:00:00 UTC 18 березня 1965. Намальована ракета — від Vostok-K; у справжньої був інший третій ступінь.",
      "liftoff": "Старт. Як на Voskhod 1, у перші хвилини аварійного порятунку немає, поки не скинуто обтічник.",
      "boosters": "T+119 с: чотири бічні блоки відпадають.",
      "shroud": "Близько T+2,5 хв: обтічник скидається, і корабель видно вперше — зі шлюзом «Волга», складеним біля сфери.",
      "core": "T+301 с: центральний ступінь відходить, і третій ступінь, Блок І, працює ще 240 секунд.",
      "orbit": "Орбіта: 167 на 475 км, 64,8 градуса, 90,9 хвилини на виток. Сфера Vostok, запасна гальмівна ракета зверху і два крісла екіпажу там, де у Vostok було катапультоване крісло.",
      "volga": "Бєляєв надуває шлюз «Волга»: близько 40 повітряних труб приблизно за сім хвилин жорстко ставлять тканинну трубу завдовжки 2,5 м і завширшки 1,2 м. Момент, коли він це зробив, — наш; шлюз намальовано вже висунутим, не в процесі надування.",
      "depress": "08:28:13 UTC: Леонов у скафандрі «Беркут» і білому ранці скидає тиск у шлюзі. Електроніку корабля охолоджувало його повітря — тому шлюз і був потрібен.",
      "hatch": "08:32:54: відкривається зовнішній люк шлюзу.",
      "out": "08:34:51: Леонов виходить зі шлюзу високо над північною Центральною Африкою і відштовхується до кінця 5,35-метрового фала. Перша людина в космосі поза кораблем.",
      "tether": "Він кріпить камеру на обід шлюзу і дивиться вниз від Гібралтарської протоки до Каспійського моря. Його поза тут знята з кадру фільму.",
      "swell": "Скафандр роздувся у вакуумі: він не дістає до спуску затвора на нозі для нагрудної камери, рукавиці й черевики задубіли. Щоб повернутися, доведеться випустити повітря зі скафандра.",
      "back": "Він входить головою вперед, усупереч процедурі, і застрягає боком у трубі, повертаючись закрити зовнішній люк. Він знижує тиск скафандра нижче безпечної межі, щоб зігнутися.",
      "inside": "08:47:00: знову в шлюзі; люк закрито о 08:48:40. 12 хвилин 9 секунд ззовні — від північної Центральної Африки до Східного Сибіру.",
      "repress": "08:51:54: у шлюзі знову тиск. Трохи пізніше Бєляєв підриває болти, і шлюз відкидається (момент — наш).",
      "jettison": "«Волга» відходить і перекидається геть; корабель більше не може нею скористатися.",
      "auto": "На 16-му витку автоматичну посадку програмують із землі, але команда «6» не проходить — за повідомленнями, через збій сонячної орієнтації. Запланований близько цього часу імпульс (його годинник — наш, наближено) не трапляється.",
      "manual": "07:16 UTC 19 березня: наземна станція з позивним Vjezna-3 (у написанні Свена Грана) короткою хвилею велить екіпажу вимкнути автоматику і сідати вручну. У Бєляєва ще один виток на підготовку.",
      "late": "Двоє в скафандрах не можуть повернутися в крісла, коли Бєляєв вручну розвернув корабель оптичним візиром «Взор». Гальмування запізнюється на 46 секунд.",
      "retro": "Гальмування вручну двигуном КТДУ-60. Його годинник і місце — наші: це було приблизно за 45 хвилин до опублікованої посадки, і джерела цього не кажуть.",
      "wires": "Приладовий відсік відокремлюється нечисто; сфера шалено крутиться, поки дроти не перегорають близько 100 км. (Намальовано вже роз’єднаним на вході, трохи раніше.)",
      "entry": "Вхід в атмосферу. Ці 46 секунд відносять корабель приблизно на 386 км далі поля — у ліс Верхньокамської височини на північ від Пермі.",
      "chutes": "Парашути. На відміну від Vostok, ніхто не катапультується: екіпаж сідає всередині сфери; твердопаливна ракета спрацьовує приблизно з метра, щоб пом’якшити удар (не намальована).",
      "landing": "09:02:17 UTC: торкання близько 59,57 пн. ш. 55,47 сх. д., у глибокому снігу тайги, приблизно за 180 км на північ від Пермі.",
      "taiga": "Пілоти пошукових вертольотів знаходять червоний купол лише через кілька годин. Екіпаж проводить дві ночі в лісі при мінус 5 і холодніше, перш ніж дійти на лижах до вертольота.",
      "pathAscent": "опубліковані часи подій; висоти й відстані між ними наближені",
      "pathOrbit": "опублікована орбіта з добовим зносом, гальмування в годинах і місці, які наші, і вхід із куполом, намальовані між ними",
      "srcWiki": "Voskhod 2, Wikipedia (часи виходу, орбіта, посадка)",
      "srcRocket": "Voskhod (ракета), Wikipedia (часи роботи трьох ступенів)",
      "srcGrahn": "Sven Grahn, «The Voskhod 2 mission revisited» (збій автоматичного спуску, виклик на ручний; з посиланням на щоденник генерала Каманіна)",
      "srcNssdc": "Voskhod 2, NASA NSSDCA Master Catalog (старт і орбіта)"
    },
    "sts-1": {
      "title": "STS-1: перший політ Columbia",
      "blurb": "Кеннеді, 12 квітня 1981: Джон Янг і Роберт Кріппен виводять перший Space Shuttle зі стартового комплексу 39A на орбіту і через 54 години планують його на сухе озеро Едвардс.",
      "chPad": "Стартовий комплекс 39A",
      "chAscent": "Старт",
      "chSrb": "Прискорювачі",
      "chMeco": "Основні двигуни вимкнено",
      "chOrbit": "Орбіта",
      "chHome": "Шлях додому",
      "chEntry": "Вхід в атмосферу",
      "chLand": "Смуга 23",
      "ready": "T−10 с на стартовому комплексі 39A, Космічний центр Кеннеді: Columbia, білий зовнішній бак і два твердопаливні прискорювачі. 12:00:04 UTC 12 квітня 1981 — рівно двадцять років після Vostok 1. STS-1 і STS-2 летіли з баком, пофарбованим у білий.",
      "ignition": "T−6,6 с: запалюються три основні двигуни, і вся зв’язка хитається вперед, до ніг екіпажу, і назад.",
      "liftoff": "Старт: прискорювачі запалюються, коли зв’язка повертається до вертикалі. Кріппен порівняв це з паровою катапультою. Майданчик намальовано просто, а вогневий рів — наш.",
      "roll": "Після вежі зв’язка крениться на курс 067 градусів і переходить у положення головами вниз, орбітер під баком, щоб зберегти крила. (Намальовано вже на курсі.)",
      "maxq": "T+56 с: Max Q, на Маху 1,06 і 29 кПа. Основні двигуни знижено до 65 відсотків, щоб пройти його.",
      "srb": "T+2 хв 12 с: прискорювачі, що спрацювали краще за очікуване, відпускають на 53 км — на 2,8 км вище плану. Вони падають в Атлантику на парашутах.",
      "meco": "T+8 хв 34 с: вимкнення основних двигунів на 118 км.",
      "tank": "Через 18 секунд відпускають зовнішній бак. Він руйнується в повітрі й падає в Індійський океан.",
      "oms1": "T+10 хв 34 с: перший імпульс OMS, 86 секунд, двома двигунами в хвостових гондолах орбітера (не намальовано: полум’я майже невидиме).",
      "oms2": "T+44 хв 2 с: другий імпульс, 75 секунд, на вершині підйому: 246 на 248 км, 40,3 градуса, 89,9 хвилини. Годинник апогею — зі звіту; шлях до нього — наш.",
      "doors": "Двері вантажного відсіку відкриваються, щоб працювали радіатори, до кінця другого витка — інакше екіпажу довелося б повертатися. Годинник — наш. По телебаченню вони бачать, що з гондол OMS злетіли плитки.",
      "oms3": "T+6 год 20 хв 46 с і 7 год 05 хв 32 с: два однодвигунні імпульси піднімають орбіту до 274 км. Екіпаж проводить близько 53 годин на орбіті, випробовуючи машину.",
      "wake": "День 3: сніданок, укладання, катапультні костюми, і двері відсіку зачиняють перед входом. Янг і Кріппен пристібаються. Їхня орбіта зробила 35 витків.",
      "deorbit": "На 36-му витку, над південним Індійським океаном, 160-секундний імпульс обома двигунами OMS. Його годинник і місце — наші, приблизно за 55 хвилин до поля. Янг піднімає ніс Columbia у положення для входу носом угору.",
      "entry": "Межа входу на 120 км, близько 8 110 км від поля на 28 240 км/год. Кут атаки 40 градусів, поки не мине найгірше нагрівання. Ця реконструкція ставить межу над західною частиною Тихого океану; звіт каже — над східною.",
      "blackout": "Рожеве сяйво на 100 км; обоє опускають візори. Близько 21 хвилини без радіо, 16 з них через іонізоване повітря. Більшість входу ведуть комп’ютери, з розворотами крену на Маху 18,5 і 9,8.",
      "bigsur": "Узбережжя Каліфорнії біля Big Sur на Маху 7 і 41 км. Columbia пролетіла 583 км упоперек сліду орбіти, щоб дістатись до поля; це намальовано.",
      "hac": "Янг бере управління. Розвороти на Маху 4,8 і 2,8 зроблено, широкий лівий розворот на смугу сухого озера 23, приєднується переслідувач T-38. Розмір розвороту — наш.",
      "touch": "T+54 год 20 хв 53 с, 18:20:57 UTC: основні стійки торкаються на 339 км/год, повільніше і приблизно на 800 м далі по смузі, ніж планували, на Едвардсі, смуга 23. Опускання стійок намальовано на кілька секунд раніше.",
      "stop": "Young: \"This is the world's greatest all-electric flying machine. I'll tell you that. That was super!\" 36 витків, 1 729 348 км, 2 доби 6 годин 20 хвилин 53 секунди.",
      "pathAscent": "опубліковані часи подій і висоти; відстані між ними наближені",
      "pathOrbit": "опубліковані імпульси й орбіти, з’єднані дугами, гальмівний імпульс, вхід і захід, намальовані між ними; години й місця, які ми обрали, сказано в підписах",
      "srcWiki": "STS-1, Wikipedia (часи й висоти подій, орбіти, імпульси, вхід і посадка), за місійними документами NASA",
      "srcNssdc": "STS-1 Columbia, NASA NSSDCA Master Catalog (старт і посадка)"
    },
    // 1.7.7: Hubble's deployment and the first Falcon 9 landing — machine-translated and agent-checked 12 Dec 2026 (they were English until then)
    "hubble-deployment": {
      "title": "Hubble залишає Discovery",
      "blurb": "STS-31, 25 квітня 1990 року: маніпулятор виймає космічний телескоп Hubble з відсіку Discovery, його сонячні панелі розгортаються (одна з них зупиняється), антени розкладаються, і о 19:38 UTC Стівен Гоулі його відпускає.",
      "chBay": "У відсіку",
      "chLift": "З відсіку",
      "chArrays": "Сонячні панелі",
      "chStop": "Одна зупинилася",
      "chAntennas": "Антени",
      "chSwing": "До точки відпускання",
      "chRelease": "Відпускання",
      "chAway": "Discovery відходить",
      "ready": "День польоту 2, 25 квітня 1990 року, 613 км угору. Відсік Discovery відкритий, і космічний телескоп Hubble завдовжки 13,2 м лежить у своєму ложементі. Положення шатла над Землею і всі часи тут, крім відпускання, задали ми: джерела дають момент відпускання й мало що інше.",
      "grapple": "Кінцевий захват маніпулятора затягує петлю на захватному вузлі біля одного з приводів антен телескопа. Стівен Гоулі керує маніпулятором із кормової частини польотної палуби. Суглоби маніпулятора намальовано як дволанкову руку, що дотягується до кожного місця; це не телеметрія.",
      "umbilical": "Телескоп переходить на власне живлення, і живлення від шатла вимикають (NASA). Фіксатори, що тримали його у відсіку, два на бортах і один на підлозі, — їхню форму й час задали ми.",
      "unberth": "Маніпулятор піднімає телескоп прямо вгору з ложемента. Час і висоту задали ми.",
      "arrays": "Сонячні панелі, згорнуті на барабани й складені вздовж корпусу на час запуску, відводяться вбік. Як їх було складено, намальовано за фотографіями, а не за кресленнями. Ці перші панелі, золотаво-жовті, замінили 1993 року.",
      "unroll": "Перша панель розгортається вздовж своїх штанг приблизно до 7 на 2,5 м. Тривалість задали ми.",
      "stop": "Друга панель виходить частково й зупиняється. Маккендлесс і Салліван чекають у частково розгерметизованому шлюзі на випадок, якщо знадобиться вихід у відкритий космос, щоб її звільнити. Яка саме це була панель, джерела кажуть по-різному; намальовану вибрали ми.",
      "wait": "Диспетчери пробують знову й знову, а орбіта проходить крізь тінь Землі й виходить з неї. Відпускання, заплановане на 19-му витку, зсувається на один виток. Скільки це тривало і коли, задали ми.",
      "free": "Остання спроба з Землі вдається, і панель розгортається до кінця; вихід у відкритий космос не потрібен. Час задали ми.",
      "antennas": "Дві штанги антен з високим підсиленням відкидаються вниз і назовні, і їхні тарілки вільні. Як їх було складено і коли, задали ми.",
      "swing": "Маніпулятор підносить телескоп у положення для відпускання, над відсіком. Маршрут задали ми.",
      "readyRelease": "Системи наведення Hubble вмикають і перевіряють, поки маніпулятор ще тримає телескоп. Кожну систему перевіряють, перш ніж маніпулятор його відпустить (NASA).",
      "release": "19:38 UTC, 25 квітня 1990 року, через 31 годину 4 хвилини після старту: Гоулі розкриває петлю, і Hubble вільний. Jonathan's Space Report дає 19:38; America Space — 3:37 дня за EDT.",
      "away": "Телескоп висить там, де його залишили, і Discovery відходить. За America Space, на польотній палубі кричали, щоб хтось дав камеру. Маніпулятор відводиться назад.",
      "pulses": "Discovery двічі вмикає двигуни короткими імпульсами, щоб трохи підняти орбіту й рівномірно відставати. Час і величину імпульсів задали ми.",
      "trail": "Discovery лишається поруч із Hubble приблизно дві доби про всяк випадок (NASA); план був іти слідом на відстані близько 40 морських миль, якщо з кришкою апертури будуть проблеми.",
      "pathOrbit": "коло 613 км з нахилом 28,45 градуса, як опубліковано; місце на ньому вибрали ми так, щоб воно було на сонці",
      "pathHst": "телескоп від моменту відпускання, на тій орбіті, на якій його відпустили",
      "srcNasa": "STS-31, сторінка архіву Space Shuttle NASA (час старту, орбіта)",
      "srcKit": "Прес-кит STS-31, NASA (план розгортання, завдання екіпажу, 19-й виток, супровід)",
      "srcJsr": "Jonathan's Space Report № 36 (відпускання о 19:38 UTC, затримка на виток, панель, яка не розкривалася)",
      "srcAmerica": "America Space, “Somebody Get a Camera” (панелі, антени, імпульси двигунів, 3:37 дня за EDT)"
    },
    "falcon9-og2-2": {
      "title": "Перша посадка Falcon 9",
      "blurb": "Мис Канаверал, 21 грудня 2015 року: Falcon 9, політ 20, виводить 11 супутників ORBCOMM, а його перший ступінь повертається на Landing Zone 1 — перша посадка першого ступеня орбітальної ракети.",
      "chPad": "Launch Complex 40",
      "chAscent": "Старт",
      "chSep": "Вимкнення й розділення",
      "chReturn": "Boostback",
      "chEntry": "Спуск",
      "chLanding": "Landing Zone 1",
      "ready": "T−10 с, Стартовий комплекс 40, мис Канаверал, 8:29 вечора 21 грудня 2015 року: Falcon 9 Full Thrust заввишки 70 м у першому польоті, з 11 супутниками ORBCOMM. Ніч; ракету намальовано у світлі нашого прожектора. SpaceX називає посадку «другорядною тестовою метою».",
      "ignition": "T−3 с: запускаються дев’ять двигунів Merlin першого ступеня.",
      "liftoff": "Старт о 01:29:00 UTC 22 грудня. Перший ступінь — це 41 м із 70.",
      "mach1": "T+1:05: Мах 1, за реконструкцією трансляції.",
      "maxq": "T+1:13: max Q, момент найбільшого тиску повітря; на цей час двигуни дроселювали.",
      "meco": "T+2:23: вимкнення основних двигунів на висоті 75 км і швидкості 1,67 км/с (за реконструкцією трансляції; SpaceX планувала T+2:20).",
      "sep": "T+2:25: ступені розділяються. Перший ступінь розвертається хвостом уперед на газових двигунах орієнтації; це намальовано приблизно за пів хвилини, тривалість задали ми.",
      "s2": "T+2:34: вакуумний двигун другого ступеня запалюється, і ступінь відходить. Його траєкторію намальовано лише на невеликому відрізку, і її задали ми.",
      "fairing": "T+2:48: дві половини обтічника діаметром 5,2 м відкидають.",
      "boostback": "T+3:47: три двигуни першого ступеня запалюються для розвороту (boostback), який повертає траєкторію назад до мису. Тривалість задали ми: на цьому малюнку близько 35 секунд.",
      "fins": "Чотири ґратчасті керма розкриваються, щоб керувати ступенем у повітрі. Коли це сталося, задали ми.",
      "coast": "Ступінь проходить верхню точку, на цьому малюнку близько 190 км угору (задали ми), і починає спуск.",
      "entry": "T+8:01: три двигуни знову запалюються для гальмування при вході, щоб сповільнити ступінь перед щільним повітрям.",
      "entryEnd": "T+8:21: гальмування при вході закінчено. Падаючи крізь повітря, ступінь керується ґратчастими кермами.",
      "landingBurn": "T+9:11: один двигун запалюється для посадкового гальмування, яке має зупинити ступінь на майданчику. Воно триває 33 секунди.",
      "legs": "Чотири посадкові опори, складені вздовж корпусу на час польоту, розкриваються вниз за кілька секунд до торкання. Коли саме, задали ми.",
      "touch": "T+9:44, 01:38:44 UTC: перший ступінь стоїть на Landing Zone 1, круглому майданчику діаметром 86 м із хрестом, приблизно за 9 км на південь від стартового майданчика, з якого злетів. Жоден перший ступінь орбітальної ракети ще не сідав.",
      "sats": "Тим часом другий ступінь виводить 11 супутників, з T+14:26 до T+19:05 (не намальовано), а потім знову вмикає двигун, щоб показати, що може, для майбутнього польоту.",
      "pathAscent": "опубліковані часи подій та опубліковані висота й швидкість на момент вимкнення основних двигунів, а підйом між ними задали ми; ракета летіла в темряві й намальована у світлі прожектора",
      "pathBooster": "опубліковані часи увімкнень двигунів і місце посадки, а дугу, її швидкості й тривалість розвороту ми розрахували як для матеріальної точки; намальовано у світлі прожектора",
      "pathStage2": "другий ступінь від розділення, продовжений нами в тому напрямку, куди він летів; він зупиняється там, де закінчується картинка",
      "srcKit": "SpaceX, прес-кит місії ORBCOMM-2, 21 грудня 2015 року (план: часи, увімкнення двигунів, посадка як другорядна тестова мета)",
      "srcRecon": "Spaceflight101, “Reconstruction: Milestone Falcon 9 Flight with eleven OG2 Satellites” (часи подій із трансляції, MECO на висоті 75 км і 1,67 км/с)",
      "srcWiki": "Falcon 9 flight 20, Вікіпедія (час старту, корисне навантаження, повторне увімкнення другого ступеня)",
      "srcLz": "Landing Zones 1 and 2, Вікіпедія (місце і майданчики діаметром 282 фути з позначкою X)"
    },
    "demo-saturn": {
      "title": "Saturn V: від запалювання до розділення ступенів",
      "blurb": "Перші три хвилини Apollo 11, 16 липня 1969 року, зі стартового комплексу 39A.",
      "chIgnition": "Запалювання",
      "chLiftoff": "Старт",
      "chClimb": "Крізь max Q",
      "chStaging": "Розділення ступенів",
      "ignition": "T−8,9 с: послідовність запалювання запускає п’ять двигунів F-1, спершу центральний, потім зовнішні пари.",
      "holddown": "Утримувальні штанги тримають ракету на майданчику, поки всі п’ять двигунів не вийдуть на повну тягу.",
      "liftoff": "Старт, 13:32:00,6 UTC: п’ять F-1, близько 33 800 кН, піднімають майже 3 000 тонн.",
      "tower": "Минувши вежу, ракета розвертається на свій азимут польоту, 72 градуси на схід від півночі.",
      "maxq": "Через хвилину ракета долає швидкість звуку; потім max Q, найбільший тиск повітря: 35 кПа (735 фунтів/фут²).",
      "ceco": "T+135 с: центральний двигун вимикається, щоб тримати прискорення нижче 4 g.",
      "staging": "T+161,7 с: зовнішні двигуни вимикаються. На висоті близько 67 км ступінь S-IC відпадає, вмикаючи гальмівні двигуни.",
      "sii": "T+163,0 с: запалюються п’ять двигунів J-2 ступеня S-II. Водень горить блідо й майже прозоро.",
      "interstage": "Міжступеневе кільце відпадає; на T+197,9 с відлітає вежа аварійного порятунку. До опорної орбіти ще 8,5 хвилини.",
      "pathAscent": "час за звітом про місію Apollo 11, висоти між ними наближені",
      "sources": "Apollo 11 Mission Report, NASA MSC-00171, 1969 (таблиця 3-I, послідовність подій; розділ 7.1, запуск)"
    },
    "vostok-1": {
      "title": "Vostok 1: перша людина в космосі",
      "blurb": "Юрій Гагарін, 12 квітня 1961 року: від Байконура один виток навколо Землі до поля біля Смелівки, за годинником місії, за 108 хвилин.",
      "chPad": "Старт Гагаріна",
      "chAscent": "Підйом",
      "chOrbit": "Один виток",
      "chRetro": "Гальмівний імпульс",
      "chEntry": "Вхід в атмосферу",
      "chEject": "Катапультування",
      "chLand": "Посадка",
      "ready": "Байконур, стартовий майданчик № 1, 06:07 UTC. Юрій Гагарін, 27 років, у капсулі на вершині ракети Р-7.",
      "korolev": "Сергій Корольов по радіо: «Попередня… проміжна… головна… підйом!»",
      "liftoff": "Старт. Гагарін: «Poyekhali!» — тобто «Поїхали!»",
      "boosters": "T+119 с: чотири бічні прискорювачі вигоряють і відпадають.",
      "shroud": "T+156 с: обтічник над капсулою скидається.",
      "core": "T+300 с: центральний ступінь відпрацьовано, і він відпадає; запалюється останній ступінь.",
      "earth": "Приблизно на T+6 хв Гагарін: «Бачу Землю. Видимість добра.»",
      "kosberg": "Приблизно на T+10 хв останній ступінь вимикається. Гагарін: «Косберг спрацював!» — на честь конструктора його двигуна.",
      "orbit": "На орбіті: 181 на 327 км, нахил 64,95 градуса до екватора, 89,1 хвилини на виток. Капсула відокремлюється від ступеня.",
      "retro": "T+1 год 18 хв, над західним узбережжям Африки: гальмівний двигун працює близько 42 секунд. Його час і місце опубліковано; його силу тут підібрано під посадку.",
      "wires": "Приладовий відсік мав відокремитися за десять секунд після гальмівного імпульсу. Його тримає пучок проводів; обидва разом кружляють у повітрі.",
      "entry": "Дроти перегорають, і куля вирівнюється тепловим щитом уперед. Згодом Гагарін повідомив про перевантаження понад 10 g.",
      "eject": "На висоті 7 км люк відстрілюється, і крісло викидає Гагаріна. Куля Vostok приземлялася надто жорстко для людини всередині.",
      "chutes": "На висоті 2,5 км розкривається основний парашут капсули завширшки 27 м; власний парашут пілота розкрився майже одразу. Крісло падає вільно.",
      "landing": "T+1 год 48 хв: Гагарін приземляється за 26 км на південний захід від Енгельса, Саратовська область, через 108 хвилин після старту. Джерела розходяться в часі посадки на десять хвилин.",
      "pathAscent": "підйом — це опубліковані часи подій, з’єднані плавними кривими; висоти й відстані між ними наші",
      "pathOrbit": "орбіта, гальмівний імпульс і вхід в атмосферу — дуги задачі двох тіл, підігнані до опублікованих часів і поля посадки, а не дані стеження",
      "pathPilot": "спуск під парашутом пілота намальовано; жодне джерело не вказує відстань до капсули",
      "srcWiki": "Вікіпедія, Vostok 1 (часи подій, орбіта, цитати; прочитано 2 листопада 2026)",
      "srcNssdc": "NASA NSSDCA, Vostok 1 (орбіта, космічний апарат)"
    },
    "apollo-11": {
      "title": "Apollo 11: до Місяця й назад",
      "blurb": "Стартовий комплекс 39A, 16 липня 1969 року, до Тихого океану 24-го: старт, Місяць, База Спокою й додому, за годинником місії.",
      "chIgnition": "Запалювання",
      "chLiftoff": "Старт",
      "chStaging": "Розділення ступенів",
      "chParking": "Опорна орбіта",
      "chTli": "Курс на Місяць",
      "chCoast": "Три доби в дорозі",
      "chLoi": "На орбіту Місяця",
      "chUndock": "Eagle відокремлюється",
      "chDescent": "Спуск з двигуном",
      "chSurface": "База Спокою",
      "chAscent": "Назад угору",
      "chDock": "Стикування",
      "chTei": "Додому",
      "chEntry": "Вхід в атмосферу",
      "chSplash": "Приводнення",
      "ignition": "T−8,9 с: послідовність запалювання запускає п’ять двигунів F-1, спершу центральний, потім зовнішні пари.",
      "liftoff": "Старт, 13:32:00 UTC: п’ять F-1, близько 33 800 кН, піднімають майже 3 000 тонн.",
      "tower": "Минувши вежу, ракета розвертається на свій азимут польоту, 72 градуси на схід від півночі.",
      "maxq": "Через хвилину ракета долає швидкість звуку; потім max Q, найбільший тиск повітря: 35 кПа.",
      "ceco": "T+135 с: центральний двигун вимикається, щоб тримати прискорення нижче 4 g.",
      "staging": "T+161,7 с: зовнішні двигуни вимикаються. На висоті близько 67 км ступінь S-IC відпадає, вмикаючи гальмівні двигуни.",
      "sii": "T+163,0 с: запалюються п’ять двигунів J-2 ступеня S-II. Водень горить блідо й майже прозоро.",
      "interstage": "Міжступеневе кільце відпадає; на T+197,9 с відлітає вежа аварійного порятунку.",
      "siicut": "T+9 хв 13 с: S-II вимикається й відпадає; запалюється S-IVB.",
      "parking": "T+11 хв 52 с: опорна орбіта, 185 км угору. Дві з половиною години перевірок, півтора витка навколо Землі.",
      "tli": "2:44:16: S-IVB запалюється знову на 5 хв 48 с і розганяє зв’язку до 10,8 км/с. Мета — Місяць.",
      "sla": "3:17: чотири панелі навколо місячного модуля розкриваються. Columbia відокремлюється, розвертається й стикується носом до носа з Eagle (не намальовано).",
      "extract": "Приблизно 3:57: Columbia витягує Eagle з S-IVB. Відпрацьований ступінь лишається позаду.",
      "coast": "Три доби до Місяця, 384 000 км, намальовано приблизно в 8 000 разів швидше за справжню швидкість. Апарат завдовжки 11 метрів, тож це крапка.",
      "loi": "75:49:50, за Місяцем і поза радіозв’язком: маршовий двигун службового модуля горить шість хвилин, щоб апарат захопило.",
      "lunarorbit": "Орбіта Місяця, близько 100 км угору, дві години на виток.",
      "undock": "100:12: Eagle з Армстронгом і Олдріном відокремлюється від Columbia, де лишається Коллінз.",
      "pdi": "102:33:05: починається спуск з двигуном, 15 км угору й приблизно за 500 км до місця.",
      "landing": "Комп’ютер посадив би апарат у кратер, усипаний валунами. Армстронг бере керування і летить далі, маючи пального менш ніж на хвилину.",
      "landed": "102:45:40, 20:17:40 UTC. “Houston, Tranquility Base here. The Eagle has landed.”",
      "step": "109:24:15, 02:56 UTC 21 липня: Армстронг сходить із драбини.",
      "smallstep": "“That's one small step for [a] man, one giant leap for mankind.” Армстронг, 109:24:48; запис — з архіву NASA.",
      "liftoffe": "124:22: злітний ступінь відривається від посадкового, який лишається на Місяці. 17:54 UTC 21 липня.",
      "rendezvous": "Eagle наздоганяє Columbia, піднімаючись з 18 км до 100 км. Маневри намальовано як форму, а не власні маневри місії.",
      "docked": "128:03, 21:35 UTC: стикування. Екіпаж і 21,5 кг місячних порід переходять до іншого модуля.",
      "jettison": "130:09: злітний ступінь Eagle відпускають, щоб він кружляв навколо Місяця.",
      "tei": "135:23:42, на зворотному боці: маршовий двигун працює 2 хв 30 с. Додому.",
      "home": "Дві з половиною доби назад, ті самі 384 000 км.",
      "smsep": "194:49: службовий модуль відкидають, і капсула повертається тепловим щитом уперед.",
      "entry": "195:03, вхід в атмосферу, 122 км угору, 11 км/с. Щит розжарюється; перевантаження до 6 g.",
      "drogue": "Приблизно 195:12: два стабілізувальні парашути, потім три основні.",
      "mains": "Три основні парашути завширшки 25 м гальмують капсулу приблизно до 9 м/с.",
      "splash": "195:18:35, 16:50:35 UTC 24 липня: приводнення в Тихому океані, за 24 км від авіаносця USS Hornet (не намальовано). Вісім діб, три години, 18 хвилин.",
      "pathAscent": "часи подій зі звіту про місію, а висоти й відстані між ними наближені",
      "pathTrip": "реконструйовано за часами подій із Flight Journal як дуги задачі двох тіл: конічна траєкторія туди, коло навколо Місяця, конічна додому; не дані стеження",
      "pathLm": "спуск намальовано в зворотний бік від Бази Спокою, а зустріч — це форма; часи подій — місії",
      "srcReport": "Apollo 11 Mission Report, NASA MSC-00171, 1969 (часи подій, запуск, посадка)",
      "srcJournal": "Apollo 11 Flight Journal, NASA (часи подій з точністю до секунди)",
      "srcClip": "Перші слова Армстронга на Місяці: запис NASA, суспільне надбання, з Wikimedia Commons",
      "srcLanding": "Повідомлення про посадку: запис NASA, суспільне надбання, з Wikimedia Commons"
    },
    "artemis-ii": {
      "title": "Artemis II: навколо Місяця",
      "blurb": "Стартовий комплекс 39B, 1 квітня 2026 року, до Тихого океану біля Сан-Дієго 10-го: четверо людей навколо зворотного боку Місяця, за годинником місії.",
      "chPad": "Майданчик 39B",
      "chLiftoff": "Старт",
      "chStaging": "Прискорювачі відпали",
      "chOrbit": "Висока навколоземна орбіта",
      "chTli": "Курс на Місяць",
      "chMoon": "Зворотний бік",
      "chHome": "Додому",
      "chEntry": "Вхід в атмосферу",
      "chSplash": "Приводнення",
      "ready": "Стартовий комплекс 39B, Космічний центр Кеннеді, 1 квітня 2026 року. Вайзмен, Гловер, Кох і Гансен на борту Orion, на вершині Space Launch System.",
      "cored": "T−6,4 с: запускаються чотири двигуни RS-25 центрального ступеня. Здійснено за планом.",
      "liftoff": "Старт, 22:35:12 UTC (18:35 EDT): два п’ятисекційні прискорювачі запалюються на нулі. Здійснено.",
      "srb": "Приблизно T+2 хв: прискорювачі вигоряють і відокремлюються на висоті 48 км, зі швидкістю 5 000 км/год. Здійснено; вони приводняються в Атлантиці.",
      "las": "За планом, T+3 хв 22 с: вежа аварійного порятунку скидається. У повідомленнях про політ секунди немає; ця — з плану польоту.",
      "meco": "За планом, T+8 хв: центральний ступінь вимикається на суборбітальній дузі з апогеєм близько 2 300 км. Час із плану польоту.",
      "coresep": "Центральний ступінь відокремлюється й падає на руйнівний вхід в атмосферу над Тихим океаном, приблизно через дві години після старту. Здійснено.",
      "prb": "Приблизно T+50 хв, на вершині дуги: верхній ступінь працює, щоб підняти найнижчу точку з повітря. Здійснено, секунда не опублікована.",
      "arb": "Через годину, в найнижчій точці: 15-хвилинна робота двигуна піднімає дальній бік орбіти до 70 000 км, виток триває майже добу. Здійснено.",
      "fairings": "За планом: три панелі навколо службового модуля скидаються; чотири сонячні панелі розкриваються. Час із плану польоту, тут намальовано розкритими.",
      "arrays": "Чотири сонячні панелі Orion розкрито: вони даватимуть йому енергію десять діб.",
      "sep": "За планом: Orion відокремлюється від верхнього ступеня; потім Гловер веде його вручну поруч зі ступенем близько 70 хвилин. Час відокремлення не опублікований.",
      "tli": "Другий день польоту, близько 25 годин від початку: головний двигун службового модуля працює 5 хв 49 с, щоб летіти до Місяця. Здійснено; хвилина, показана тут, — з плану польоту.",
      "outbound": "Чотири доби в дорозі. Виконано одну корекцію дорогою туди, 17,5 с на п’ятий день польоту; вона надто мала, щоб її намалювати.",
      "record": "17:56 UTC 6 квітня: Orion перевершує рекорд відстані Apollo 13 1970 року, 248 655 миль від Землі. Здійснено.",
      "moon": "Шостий день польоту: Orion входить у сферу впливу Місяця. На орбіту він не вийде: облетить зворотний бік і падатиме додому.",
      "los": "22:46 UTC: за Місяцем, без зв’язку 38 хвилин. Здійснено.",
      "closest": "Найближче зближення, 23:00 UTC 6 квітня: 6 545 км над зворотним боком Місяця. Здійснено.",
      "far": "23:02 UTC: найдалі від Землі, 406 771 км. Здійснено.",
      "aos": "23:24 UTC: знову зв’язок з-за Місяця. Здійснено.",
      "home": "Чотири доби додому. Виконано три корекції на зворотному шляху, по 15, 9 і 8 секунд; вони надто малі, щоб їх намалювати.",
      "esmsep": "За планом: службовий модуль відокремлюється приблизно за 20 хвилин до входу в атмосферу. Час відокремлення не опублікований; намальовано з плану польоту.",
      "entry": "Вхід в атмосферу, за планом приблизно за 13 хвилин до приводнення: 122 км угору, 11 км/с, тепловий щит розжарений. Крутіший прямий вхід замінив запланований вхід зі стрибком. Здійснено.",
      "drogue": "Стабілізувальні парашути, потім пілотні й три основні купола завширшки 35 м. Здійснено; часи — з плану польоту.",
      "mains": "Три основні парашути опускають капсулу до моря.",
      "splash": "Приводнення, 00:07:27 UTC 11 квітня (17:07 PDT, 10 квітня), 32,3 пн. ш. 117,8 зх. д., на південний захід від Сан-Дієго; USS John P. Murtha підбирає екіпаж (корабель не намальовано). Дев’ять діб, одна година, 32 хвилини. Здійснено.",
      "pathAscent": "часи подій із плану польоту, а висоти й відстані між ними наші; старт і відокремлення прискорювачів здійснено",
      "pathTrip": "реконструйовано за здійсненою орбітою, найближчим зближенням і приводненням, як дуги задачі двох тіл і гіпербола навколо Місяця; не дані стеження",
      "srcWiki": "Вікіпедія, Artemis II (що здійснено, з часами й відстанями; прочитано 2 листопада 2026)",
      "srcNasa": "NASA, Artemis II (план польоту; модель ракети й капсули: NASA 3D Resources)"
    }
  }
};

// b200-f2-worlds: begin (forge #144, #145, #148) -- the Size and Distance sliders, the cutaways and the heliosphere (copy/en.later.js orrery, cutaway, helio). Machine-drafted like the rest of this file, not read by a native speaker.
Object.assign(COPY, {
  // forge #572 (Name the stars in your photo): begin
  "skyPhoto": {
    "pick": "Вибрати фото",
    "drop": "або перетягніть його сюди",
    "private": "Ваше фото читається на цьому пристрої й ніколи не завантажується. Нічого з нього не зберігається й не надсилається.",
    "loading": "Читаємо фото…",
    "notImage": "Цей файл не є зображенням, яке може відкрити цей браузер.",
    "tooBig": "Фото показано в розмірі {w} × {h} пікселів: досить, щоб назвати зорі, і не забагато для цього пристрою.",
    "another": "Інше фото",
    "modeLabel": "Як суміщати",
    "modeStars": "Дві зорі",
    "modeRough": "Час і напрямок",
    "howStars": "Натисніть на знайому зорю на фото й виберіть, яка це. Дві зорі суміщають небо, третя перевіряє.",
    "howRough": "Укажіть, коли, де й куди дивилася камера, — вийде перше, приблизне небо. Потім закріпіть його двома зорями.",
    "tapStar": "Натисніть на зорю {n} на фото",
    "whichStar": "Яка це зоря?",
    "allStars": "Усі яскраві зорі",
    "starMark": "Зоря {n}: {name}",
    "undo": "Прибрати останню зорю",
    "aligned": "Суміщено за {count} зорями: фото охоплює {w}° завширшки.",
    "alignedTwo": "Суміщено за двома зорями. Додайте третю, щоб перевірити.",
    "fit": "Зорі в середньому за {px} пікселів від своїх місць.",
    "fitPoor": "Зорі в середньому хиблять на {px} пікселів: ширококутний об’єктив або «риб’яче око» викривлює небо, або зорю названо неправильно.",
    "mirrored": "Це фото дзеркальне, як знімає фронтальна камера. Його так і прочитано.",
    "snap": "Притягнути до зір на фото",
    "snapped": "Притягнуто до {count} зір, знайдених на фото.",
    "snapNone": "Жодна зоря не виділялася досить чітко, щоб до неї притягнути. Названі вами зорі залишаються в силі.",
    "when": "Коли знято",
    "whenNote": "У часовому поясі цього пристрою.",
    "whenFromPhoto": "Прочитано з фото, на цьому пристрої.",
    "whenNone": "Без часу немає планет і Місяця: вони рухаються відносно зір.",
    "where": "Де знято",
    "whereNone": "Десь на Землі",
    "whereNote": "Досить найближчого міста. Без нього Місяць може зміститися до градуса.",
    "facing": "Камера дивилася на",
    "height": "Висота над обрієм",
    "heightValue": "{n}°",
    "field": "Ширина фото",
    "fieldValue": "{n}°",
    "fieldNote": "Основна камера телефона охоплює близько 65°, її зум — від 25 до 35°.",
    "drawRough": "Намалювати небо",
    "roughDone": "Приблизне небо за часом і напрямком. Натисніть на дві зорі, щоб закріпити його.",
    "roughNeeds": "Спершу виберіть час і місце.",
    "compass": {
      "n": "Пн",
      "ne": "ПнСх",
      "e": "Сх",
      "se": "ПдСх",
      "s": "Пд",
      "sw": "ПдЗх",
      "w": "Зх",
      "nw": "ПнЗх"
    },
    "show": "Показати",
    "showLines": "Лінії сузір’їв",
    "showNames": "Назви сузір’їв",
    "showStars": "Назви зір",
    "showBodies": "Планети й Місяць",
    "save": "Зберегти зображення",
    "saved": "Збережено як {file}.",
    "saveFailed": "Не вдалося створити зображення на цьому пристрої.",
    "credit": "Зорі й сузір’я підписано Space Radar, spaceradar.ai/sky-photo",
    "creditData": "Зорі: HYG і d3-celestial. Планети: Astronomy Engine.",
    "canvasLabel": "Ваше фото з підписаними зорями",
    "planetsFailed": "Не вдалося розрахувати планети тут.",
    "bodies": {
      "moon": "Місяць",
      "mercury": "Меркурій",
      "venus": "Венера",
      "mars": "Марс",
      "jupiter": "Юпітер",
      "saturn": "Сатурн",
      "uranus": "Уран",
      "neptune": "Нептун"
    }
  },
  // forge #572: end
  "orrery": {
    "title": "Розмір і відстань",
    "size": "Збільшення",
    "sizeTrue": "немає",
    "sizeValue": "×{n}",
    "sizeTitle": "Наскільки ще більшими малюються світи понад точки, що й так більші, ніж насправді: від нуля до ×{max}",
    "dist": "Відстань",
    "distTrue": "справжня",
    "distLog": "логарифмічна",
    "distSome": "{p}% шляху до логарифмічної",
    "distTitle": "Наскільки стиснуто відстані від Сонця: від справжніх до логарифмічних. Напрямки залишаються виміряними.",
    "presets": "Готові види",
    "presetTrue": "Справжній масштаб",
    "presetTrueTitle": "Кожен світ у справжньому розмірі й на справжній відстані",
    "presetClass": "Для класу",
    "presetClassTitle": "Світи ×{n} і логарифмічні відстані, як у механічній моделі Сонячної системи",
    "held": "Під час подорожі все намальовано в справжньому масштабі. Повзунки повернуться, коли вона закінчиться.",
    "note": "Де кожен світ на небі — завжди виміряно. Значок показує, у скільки разів його намальовано більшим.",
    "noteSize": "{name}: розмір на малюнку ×{n} від справжнього (повзунок «Розмір»).",
    "noteDist": "Намальовано на відстані {drawn} а. о. від Сонця, а справжня відстань — {au} а. о.; напрямок справжній (повзунок «Відстань»).",
    "noteMoon": "Відстань від планети ({parent}) збільшено ×{n}, напрямок справжній, щоб супутник лишався поза збільшеною планетою.",
    "noteSun": "Сонце намальовано ×{n} більшим, ніж насправді (повзунок «Розмір»), і так, щоб Меркурій лишався поза ним.",
    "badgeSun": "Сонце ×{n}",
    "badgeLog": "лог. відстані",
    "badgeSome": "відстані на {p}% до лог.",
    "badgeJoin": " · ",
    "badgeTitle": "Цей вигляд задають повзунки «Розмір» і «Відстань» на вкладці «Планети»."
  },
  "cutaway": {
    "button": "Зазирнути всередину",
    "buttonTitle": "Показати шари всередині: {name}, на глибинах, які дають вимірювання",
    "title": "Усередині: {name}",
    "close": "Закрити розріз",
    "model": "Шари: {model}.",
    "source": "Джерело",
    "layers": "Шари, від поверхні вглиб",
    "depthRange": "{top}–{bottom} км",
    "toCentre": "від {top} км до центру",
    "cls": {
      "measured": "виміряно",
      "modelled": "змодельовано",
      "inferred": "виведено"
    },
    "clsTitle": "{cls}: {source}",
    "probe": "Глибина",
    "probeTitle": "Посуньте вниз від поверхні до центру",
    "depth": "{km} км углиб",
    "atCentre": "центр",
    "layer": "Шар",
    "pressure": "Тиск",
    "temperature": "Температура",
    "density": "Густина",
    "valueCls": "{value} ({cls})",
    "note": "Глибини взято з джерел; кольори вибрано. Між верхом і низом шару зонд показує проміжні значення.",
    "unknown": "Розрізу цього світу ще немає.",
    "units": {
      "gpa": "{n} ГПа",
      "mpa": "{n} МПа",
      "kpa": "{n} кПа",
      "millionGpa": "{n} млн ГПа",
      "k": "{n} К",
      "millionK": "{n} млн К",
      "rho": "{n} г/см³"
    },
    "kinds": {
      "crust": "Кора",
      "mantle": "Мантія",
      "upper-mantle": "Верхня мантія",
      "lower-mantle": "Нижня мантія",
      "outer-core": "Рідке зовнішнє ядро",
      "inner-core": "Тверде внутрішнє ядро",
      "liquid-core": "Рідке ядро",
      "iron-core": "Залізне ядро",
      "molten-silicate": "Шар розплавленої породи",
      "partial-melt": "Частково розплавлений шар",
      "ice-shell": "Крижана оболонка",
      "ocean": "Океан",
      "hp-ice": "Лід високого тиску",
      "rock-mantle": "Кам’яна мантія",
      "rock-core": "Кам’яне ядро",
      "hydrated-core": "Ядро з каменю й льоду",
      "molecular": "Водень і гелій",
      "metallic": "Металічний водень",
      "dilute-core": "Розмите ядро",
      "ice-mantle": "Вода, аміак і метан",
      "convective": "Конвективна зона",
      "radiative": "Зона променистого перенесення",
      "solar-core": "Ядро"
    }
  },
  "helio": {
    "chip": "Геліосфера · змодельовано",
    "chipTitle": "З чого намальовано бульбашку навколо Сонячної системи",
    "legendTitle": "Геліосфера",
    "rowTs": "Ударна хвиля завершення: тут сонячний вітер сповільнюється нижче швидкості звуку. Змодельована форма, проведена через два перетини: Voyager 1 на {a} а. о., Voyager 2 на {b} а. о. (виміряно).",
    "rowHp": "Геліопауза: тут вітер Сонця зустрічається з міжзоряним газом. Змодельована форма (Parker 1961), проведена через перетини: Voyager 1 на {a} а. о., Voyager 2 на {b} а. о. (виміряно).",
    "rowBow": "Носова хвиля: тут міжзоряний газ нагромаджується попереду. Ілюстративно: удвічі далі, ніж геліопауза (McComas та ін. 2012).",
    "rowRibbon": "Стрічка IBEX — яскрава смуга на небі, яку виміряв IBEX (Funsten та ін. 2013). Її відстань не виміряно: намальовано на {au} а. о.",
    "rowMotion": "Рух Сонця крізь місцевий міжзоряний газ, {v} км/с (IBEX, McComas та ін. 2015). Стрілка — це шлях за {years} р., {au} а. о.",
    "sources": "Місця перетинів — із треків Voyager у JPL Horizons на дати перетинів за NASA. Форми: Parker 1961, Wilkin 1996, за Izmodenov & Alexashov 2015 та Opher та ін. 2015.",
    "crossing": "{craft}: {surface}, {au} а. о., {date}",
    "motion": "Рух Сонця, {v} км/с",
    "craft": {
      "deep-voyager-1": "Voyager 1",
      "deep-voyager-2": "Voyager 2"
    },
    "surface": {
      "ts": "ударна хвиля завершення",
      "hp": "геліопауза"
    },
    "surfaceLabel": {
      "ts": "Ударна хвиля завершення (змодельовано)",
      "hp": "Геліопауза (змодельовано)",
      "bow": "Носова хвиля (ілюстративно)",
      "ribbon": "Стрічка IBEX (виміряно на небі)"
    },
    "date": "{d} {m} {y}",
    "months": [
      "січ",
      "лют",
      "бер",
      "кві",
      "тра",
      "чер",
      "лип",
      "сер",
      "вер",
      "жов",
      "лис",
      "гру"
    ]
  }
});
// b200-f2-worlds: end

// 2.0.x (internal #300, #302, #303): the glossary's star and deep-sky words (glossaryMore), the paragraphs of the Sun, Moon and planets, and the planets' lead lines. uk: machine-drafted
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
      "black hole": "Місце, де тяжіння таке сильне, що з нього не вибирається нічого, навіть світло. Це не діра, а багато речовини, стиснутої в маленькому просторі.",
      "neutron star": "Те, що може лишитися від масивної зорі, коли вона помирає: маса, більша за сонячну, стиснута в кулю завширшки з місто.",
      "pulsar": "Нейтронна зоря, що швидко обертається і випромінює промені, як маяк. Ми бачимо спалах щоразу, коли промінь проходить повз нас.",
      "white dwarf": "Гаряче ядро, що лишається, коли зоря на кшталт Сонця скинула зовнішні шари. Воно завбільшки з Землю, нового тепла не виробляє і повільно холоне.",
      "brown dwarf": "Об’єкт, завеликий для планети і замалий, щоб світити як зоря: приблизно від 13 до 80 мас Юпітера. Видимого світла він майже не дає.",
      "nebula": "Хмара газу й пилу в космосі. Одні світяться, інші ховають зорі за собою, а в деяких народжуються нові зорі.",
      "galaxy": "Величезна родина зір, газу й пилу, яку тримає разом тяжіння. Наша, Чумацький Шлях, — спіраль завширшки близько 100 000 св. р.",
      "globular cluster": "Куля з десятків тисяч або мільйонів зір, щільно зібраних тяжінням; найгустіша вона в центрі.",
      "habitable zone": "Діапазон відстаней від зорі, де на поверхні планети могла б бути рідка вода. Це означає, що життя там можливе, а не що воно там є.",
      "exoplanet": "Планета, що обертається навколо іншої зорі, не Сонця.",
      "redshift": "Світло, розтягнуте до довших, червоніших хвиль, бо його джерело віддаляється або простір розтягнувся по дорозі. Що більше червоне зміщення далекої галактики, то далі вона.",
      "supernova": "Вибух зорі наприкінці життя або білого карлика. Кілька тижнів вона може світити так яскраво, як ціла галактика.",
      "light curve": "Графік того, як змінюється яскравість із часом. Пік або провал на ньому може показувати зорю, що роздувається й стискається, або щось, що проходить перед нею."
    },
    "worldAbout": {
      "about": {
        "sun": "Сонце — це зоря: куля дуже гарячого сяйливого газу, здебільшого з водню й гелію, віком близько 4,5 млрд років. Воно приблизно в 100 разів ширше за Землю. Його ядро має близько 15 млн °C — досить гаряче для термоядерного синтезу, а енергія, що виходить назовні, — це те, від чого залежить більшість життя на Землі. Його тяжіння тримає разом усю Сонячну систему.",
        "moon": "Місяць — єдиний природний супутник Землі, менший за третину її діаметра. Це кам’яна куля, вкрита кратерами, у середньому на відстані близько 384 000 км. Навколо Землі він робить один виток приблизно за 27 діб і за той самий час один оберт, тому ми завжди бачимо той самий бік. Темні плями — рівнини зі старої лави. Це єдиний світ за межами Землі, де досі побували люди.",
        "mercury": "Меркурій — найменша планета і найближча до Сонця, лише трохи більша за Місяць. Його кам’яниста поверхня вкрита кратерами. Повітря, яке втримало б тепло, майже немає, тому температура коливається від близько 430 °C вдень до близько мінус 180 °C вночі. Навколо Сонця він обертається за 88 діб, швидше за будь-яку іншу планету.",
        "venus": "Венера майже завбільшки з Землю: 12 104 км у діаметрі проти 12 742. Її щільна атмосфера здебільшого з вуглекислого газу, з хмарами сірчаної кислоти, і вона утримує тепло. Поверхня має близько 464 °C — гарячіше, ніж на Меркурії, досить, щоб розплавити свинець, а повітря тисне на неї приблизно в 92 рази сильніше, ніж на Землі. Венера обертається повільно й у зворотний бік: один оберт триває 243 земні доби, довше за її рік, що становить 225.",
        "earth": "Земля — єдине місце, де, як нам відомо, є живі істоти. Це єдина планета з рідкою водою на поверхні, і здебільшого вона вкрита океаном. Один оберт триває 23,9 год, а один виток навколо Сонця — 365,25 доби, тому кожні чотири роки ми додаємо ще один день. Сонячне світло йде сюди близько восьми хвилин.",
        "mars": "Марс — холодна запилена пустеля, приблизно вдвічі вужча за Землю. Залізо в породах і пилу заіржавіло, тому планета здається червоною. Тут найбільший вулкан Сонячної системи — Олімп, і система каньйонів — долини Марінер, у понад десять разів довша й ширша за Ґранд-Каньйон. Колись тут текли ріки й були озера; тепер повітря розріджене, а вода є льодом або дуже солоною.",
        "jupiter": "Юпітер — найбільша планета: в 11 разів ширша за Землю, всередині вмістилося б близько тисячі Земель. Вона здебільшого з водню й гелію, і твердої поверхні, щоб стати на неї, немає. Її смуги — холодні вітряні хмари з аміаку й води. Велика червона пляма — буря, ширша за Землю, за якою люди спостерігають понад 300 років. Один оберт триває лише 9,9 год — це найкоротша доба серед усіх планет.",
        "saturn": "Сатурн — куля здебільшого з водню й гелію, у 9 разів ширша за Землю. Його кільця — мільярди шматків льоду й каменю, від порошинок до брил завбільшки з будинок. Вони сягають приблизно 282 000 км, але завтовшки зазвичай лише близько 10 метрів. Сатурн — єдина планета, менш щільна за воду, тож достатньо велика ванна втримала б його на поверхні.",
        "uranus": "Уран — крижаний гігант, учетверо ширший за Землю, його у 1781 році знайшов Вільям Гершель за допомогою телескопа. Здебільшого він складається з гарячої щільної рідини з води, метану й аміаку. Метан у його атмосфері поглинає червоне світло, тому колір синьо-зелений. Він перекинутий приблизно на 98 градусів, тож котиться навколо Сонця на боці, і на кожному полюсі темна зима триває близько 21 року.",
        "neptune": "Нептун — крижаний гігант, учетверо ширший за Землю, і єдина планета, яку не видно неозброєним оком. Полудень там тьмяний, як наші сутінки. Один рік триває близько 165 земних років. Його першим знайшли обчисленням у 1846 році: Урбен Левер’є обчислив, де він має бути, за дивним рухом Урана, а Йоганн Ґалле побачив його першої ж ночі, коли почав шукати."
      },
      "source": "NASA Science, {page} (science.nasa.gov/{path}/), переглянуто 15 листопада 2026 р."
    },
    "templates": {
      "world": {
        "what": {
          "earth": "третя планета від Сонця, єдиний відомий нам світ із життям",
          "mercury": "найменша планета і найближча до Сонця",
          "venus": "друга планета від Сонця, майже розміром із Землю",
          "mars": "четверта планета від Сонця, холодний пустельний світ",
          "jupiter": "п’ята планета від Сонця і найбільша з усіх",
          "saturn": "шоста планета від Сонця, відома своїми кільцями",
          "uranus": "сьома планета від Сонця, нахилена на бік",
          "neptune": "восьма планета від Сонця і найдальша"
        }
      }
    }
  });
}

export const GLOSSARY = {
  "orbit": "Шлях навколо чогось, який тримає тяжіння. Якщо рухатися вбік достатньо швидко, ви весь час падаєте повз Землю, а не на неї.",
  "low Earth orbit": "Жвавий шар приблизно від 200 до 2 000 км угору. Тут станція, більшість супутників і більшість уламків.",
  "geostationary": "Орбіта на висоті 35 786 км, де один виток триває стільки, скільки Земля робить один оберт, — 23 години 56 хвилин. Тому супутник ніби висить над однією точкою.",
  "polar orbit": "Орбіта над полюсами. Земля обертається під нею, тож супутник з часом бачить кожну її частину.",
  "elements": "Шість чисел і дата, що описують орбіту. Підставте їх у відповідну математику, і ви отримаєте положення.",
  "epoch": "Мить, коли набір елементів орбіти був правильним. Що далі від неї, то менш точна відповідь.",
  "apogee": "Найвища точка орбіти навколо Землі.",
  "perigee": "Найнижча точка орбіти навколо Землі.",
  "perihelion": "Точка, де тіло, що обертається навколо Сонця, найближче до нього.",
  "inclination": "Наскільки орбіта нахилена до екватора. Дев’яносто градусів — над полюсами.",
  "propagated": "Обчислено вперед від старішого вимірювання. Це не свіже спостереження, і воно з часом розходиться з дійсністю.",
  "lunar distance": "Відстань від Землі до Місяця, близько 384 000 км. Зручна лінійка для прольотів астероїдів.",
  "astronomical unit": "Відстань від Землі до Сонця, близько 150 мільйонів км.",
  "light-time": "Скільки часу світло проходить відстань. Стільки ж іде і радіоповідомлення.",
  "light-year": "Відстань, яку світло проходить за один юліанський рік, близько 9,46 трильйона км. Лінійка для проміжків між зорями.",
  "magnitude": "Наскільки яскравим щось здається. Шкала йде навпаки: менші числа — яскравіші.",
  "azimuth": "Напрям за компасом у градусах. Нуль — північ, 90 — схід.",
  "elevation": "Наскільки високо щось над горизонтом, у градусах. Дев’яносто — просто вгору.",
  "terminator": "Лінія між днем і ніччю на світі.",
  "twilight": "Час після заходу Сонця, коли небо ще не зовсім темне. Тоді супутники видно найлегше.",
  "sunlit": "Ще ловить сонячне світло, хоча земля внизу темна. Саме це робить супутник видимим.",
  "radiant": "Точка на небі, з якої нібито летить метеорний потік.",
  "ZHR": "Приблизно скільки метеорів за годину ви побачили б під ідеально темним небом, коли радіант високо. Зазвичай ви бачите менше.",
  "close approach": "Коли астероїд пролітає поблизу Землі. «Поблизу» в астрономії зазвичай означає далі, ніж Місяць.",
  "near-Earth object": "Астероїд або комета, чия орбіта підводить її близько до орбіти Землі.",
  "reentry": "Коли щось падає назад в атмосферу. Більшість згоряє дорогою вниз.",
  "debris": "Мертві супутники, відпрацьовані ступені ракет і уламки. Відстежують десятки тисяч шматків.",
  "constellation": "Візерунок із зір, який люди назвали давно. Зорі в одному сузір’ї зазвичай зовсім не поруч.",
  "L1": "Точка рівноваги між Землею та Сонцем, приблизно за 1,5 мільйона км у бік Сонця. Добра для спостереження за Сонцем.",
  "L2": "Точка рівноваги за 1,5 мільйона км від Землі з боку, протилежного Сонцю, де телескоп може тримати Землю й Сонце позаду й залишатися холодним.",
  "transit": "Коли одне тіло проходить перед іншим, якщо дивитися з вашого місця.",
  "conjunction": "Коли два тіла здаються на небі поруч. У просторі вони не поруч.",
  "ephemeris": "Таблиця того, де щось буде, обчислена заздалегідь.",
  "umbra": "Темна середина тіні, де світло перекрите повністю. У тіні Місяця Сонце зникає.",
  "penumbra": "Світліша зовнішня частина тіні, де перекрита лише частина світла. Місяць у півтіні Землі лише трохи тьмяніє.",
  "totality": "Хвилини повного затемнення, коли Сонце закрите цілком. Небо темніє настільки, що видно зорі.",
  "annular": "Кільцеподібне. Під час кільцеподібного затемнення Місяць надто далеко, щоб закрити все Сонце, і навколо нього лишається яскраве кільце."
};

// b200-f1-find: begin -- Find, the owners, the clouds and the date field (copy/en.find.js, forge #150, #152, #153, #154), machine-drafted
COPY.timePill.dateJump = "Перейти до дати (UTC)";
Object.assign(COPY, {
  "findEntry": {
    "title": "Пошук",
    "property": "Пошук за властивостями",
    "countries": "Супутники за країнами",
    "operators": "За операторами",
    "clouds": "Хмари уламків",
    "chartOurs": "Наші планети поруч"
  },
  "find": {
    "title": "Пошук",
    "label": "Пошук за властивостями, за країною і за хмарою уламків",
    "tabs": {
      "property": "Властивості",
      "country": "За країнами",
      "clouds": "Уламки й угруповання"
    },
    "kindsLabel": "Що шукати",
    "kinds": {
      "stars": "Зорі",
      "exoplanets": "Планети",
      "satellites": "Супутники",
      "comets": "Комети"
    },
    "presetsLabel": "Запитання",
    "refine": "Уточнити",
    "presets": {
      "rockyHz50": "Кам’янисті планети в зоні придатності до життя ближче 50 світлових років",
      "nearStars": "Зорі ближче 20 світлових років",
      "temperate": "Планети приблизно такі ж теплі, як Земля",
      "hotJupiters": "Гарячі гіганти",
      "cometsSoon": "Комети, що найближче підійдуть до Сонця до 2030 року",
      "geo": "Робочі супутники на геостаціонарній орбіті",
      "low": "Робочі супутники нижче 400 км"
    },
    "fields": {
      "within": "Ближче (світлових років)",
      "fromHere": "Відстань від камери, а не від Сонця",
      "radius": "Радіус (Землі)",
      "mass": "Маса (Землі)",
      "teq": "Температура (K)",
      "insol": "Світло зорі (Земля = 1)",
      "height": "Висота (км)",
      "year": "Запуск (рік)",
      "perihelion": "Найближче до Сонця (рік)",
      "from": "від",
      "to": "до",
      "zone": "У зоні придатності до життя",
      "zoneWide": "У ній або на її краю",
      "rocky": "Кам’яниста",
      "working": "Лише робочі",
      "owner": "Власник",
      "operator": "Оператор",
      "any": "Будь-який",
      "range": "{label}: {word}"
    },
    "columns": {
      "name": "Назва",
      "dist": "Відстань (св. р.)",
      "radius": "Радіус (Землі)",
      "teq": "Темп. (K)",
      "insol": "Світло",
      "zone": "Зона",
      "spect": "Клас",
      "mag": "Зоряна величина",
      "owner": "Власник",
      "height": "Висота (км)",
      "year": "Запуск",
      "perihelion": "Перигелій",
      "qAu": "Найближче (а. о.)"
    },
    "zones": {
      "inside": "усередині",
      "edge": "край",
      "hotter": "надто гаряче",
      "colder": "надто холодно"
    },
    "sortTitle": "Сортувати за: {col}",
    "tableLabel": "Що підходить, по рядку на кожне: натисніть рядок, щоб туди полетіти",
    "status": "Знайдено: {n}",
    "statusSome": "Знайдено: {n}; показано перші {shown}",
    "none": "Нічого не підходить. Розширте діапазон або зніміть позначку.",
    "looking": "Шукаємо…",
    "loading": "Завантажуємо, де шукати…",
    "failed": "Пошук не відбувся. Спробуйте трохи згодом.",
    "rowTitle": "Перейти до: {name}",
    "noRecord": "Не намальовано на мапі",
    "modelled": "Обчислено через оцінену масу зорі: модель",
    "copyLink": "Скопіювати посилання на це запитання",
    "copied": "Посилання скопійовано",
    "honesty": {
      "stars": "Зорі з назвами з HYG v4.4, 3 390 штук, на виміряних відстанях. Виміряно.",
      "exoplanets": "Радіус, маса, період і зоря: виміряні, NASA Exoplanet Archive. Розмір орбіти, світло зорі, температура і зона: обчислені; позначені *, де масу зорі оцінено за її світністю, модель. Кам’яниста: не більше 1,6 радіуса Землі або 3 мас Землі, якщо радіус невідомий (Rogers 2015).",
      "satellites": "Каталог CelesTrak, прочитано {date}. Висота: середнє найвищої й найнижчої точок орбіти. Виміряно.",
      "comets": "Дати перигелію з Small-Body Database JPL. Обчислено за виміряними орбітами."
    },
    "chart": {
      "open": "Поруч",
      "openTitle": "Планети {host} поруч, у масштабі",
      "title": "{host}, у масштабі",
      "ours": "Сонячна система",
      "label": "Планети {host} поруч у справжніх розмірах, по порядку від зорі",
      "note": "Один масштаб для всіх планет; проміжки не є відстанями. Планету без виміряного радіуса намальовано пунктиром, середнім розміром.",
      "close": "Закрити схему"
    },
    "pill": "{name}: підсвічено {n}",
    "pillClear": "Прибрати підсвічування"
  },
  "owners": {
    "modesLabel": "Групувати",
    "modes": {
      "countries": "Країни",
      "operators": "Оператори",
      "points": "Точки Лагранжа",
      "nopath": "Без відкритої траєкторії"
    },
    "reading": "Читаємо каталог CelesTrak (7 МБ)…",
    "failed": "Каталог не завантажився.",
    "retry": "Спробувати ще раз",
    "lead": "У {n} власників є щось на орбіті: {total} відстежуваних об’єктів.",
    "row": "{n} на орбіті",
    "rowSub": "{working} працюють · {debris} уламків",
    "rowTitle": "Підсвітити, що {name} має на орбіті",
    "joint": "{a} і {b}",
    "ussr": "Каталог рахує Радянський Союз і Росію одним власником.",
    "unknown": "Поки невідомо",
    "byName": "за назвою",
    "byNameTitle": "Пораховано за назвами його супутників у каталозі",
    "kinds": "Працюють: {working}, не працюють: {dead}, ступенів ракет: {rocket}, уламків: {debris}.",
    "lit": "З них на мапі намальовано й підсвічено: {n}.",
    "litNone": "Жоден із них не намальований на мапі.",
    "show": "Підсвітити",
    "clear": "Прибрати",
    "page": "Сторінка: {name}",
    "noPathTitle": "Без відкритої траєкторії: {n}",
    "noPathNone": "Усі його апарати на орбіті мають відкриту траєкторію.",
    "why": {
      "no-elements": "Немає відкритої орбіти: у каталозі він є, але елементи орбіти не публікуються",
      "deep-space": "За межами навколоземної орбіти, і траєкторії для нього тут немає",
      "deep-drawn": "За межами навколоземної орбіти: намальовано за траєкторією JPL"
    },
    "points": {
      "sel1": "Сонце–Земля L1",
      "sel2": "Сонце–Земля L2",
      "eml2": "Земля–Місяць L2",
      "sel1Why": "1,5 млн км у бік Сонця: вид на Сонце, яке ніколи не заходить.",
      "sel2Why": "1,5 млн км у бік від Сонця: холодно й темно, місце для телескопів.",
      "eml2Why": "За зворотним боком Місяця: ретранслятор, що бачить і зворотний бік, і Землю.",
      "empty": "Зараз тут нічого немає."
    },
    "nopathLead": "Апаратів на орбіті без відкритої траєкторії: {n}. Спершу найновіші:",
    "source": "Каталог супутників CelesTrak, прочитано {date}: виміряно. Прапори: Wikimedia Commons, суспільне надбання."
  },
  "breakups": {
    "cloudsTitle": "Хмари уламків",
    "fleetsTitle": "Угруповання",
    "names": {
      "fy1c": "Fengyun-1C",
      "cosmos1408": "Cosmos 1408",
      "iridium33": "Iridium 33",
      "cosmos2251": "Cosmos 2251"
    },
    "why": {
      "fy1c": "Китайський метеосупутник, знищений китайською протисупутниковою ракетою на висоті 865 км 11 січня 2007 року: найбільша хмара в історії.",
      "cosmos1408": "Мертвий радянський супутник, знищений російською протисупутниковою ракетою на висоті близько 480 км 15 листопада 2021 року.",
      "iridium33": "Робочий супутник зв’язку, у який 10 лютого 2009 року на висоті 789 км над Сибіром врізався мертвий Cosmos 2251: перше зіткнення двох цілих супутників.",
      "cosmos2251": "Мертвий російський супутник, що зіткнувся з Iridium 33 на висоті 789 км 10 лютого 2009 року."
    },
    "counts": "З {catalogued} внесених до каталогу уламків на орбіті ще {up}.",
    "lit": "Підсвічено на мапі: {n}.",
    "spreadTitle": "Подивитися, як вона розповзається",
    "steps": {
      "event": "У мить події",
      "week": "Через тиждень",
      "year": "Через рік",
      "today": "Сьогодні"
    },
    "play": "Відтворити від події",
    "stop": "Стоп",
    "places": "Повернути сьогоднішні місця",
    "spreadNote": "Модель: кожен уламок стартує з однієї точки на своїй сьогоднішній орбіті й дрейфує, поки сплюснутість Землі повертає площину орбіти. Уламки, що впали, не малюються.",
    "source": "Джерело:",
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
    "fleetLit": "Підсвічено на мапі: {n}.",
    "fleetNote": "Визначено за назвами, які їм дають оператори в каталозі.",
    "loadingActive": "Спершу завантажуємо всі робочі супутники (7 МБ)…",
    "loadingDebris": "Спершу завантажуємо всі відстежувані уламки (7 МБ)…",
    "moment": "2007: Fengyun-1C",
    "momentTitle": "Перейти до хвилини, коли знищили Fengyun-1C, і підсвітити його хмару"
  },
  "dateJump": {
    "title": "Перейти до дати",
    "field": "Дата й час (UTC)",
    "text": "Або введіть текстом",
    "placeholder": "1969-07-20 20:17, next total eclipse",
    "go": "Перейти",
    "hint": "Будь-яка мить з 1700 по 2200 рік, за UTC.",
    "errors": {
      "unknown": "Не розумію такої дати. Спробуйте 1969-07-20 20:17, 20 July 1969 або next total eclipse.",
      "range": "Поза 1700–2200.",
      "empty": "Спершу введіть дату.",
      "eclipse": "Такого затемнення між 1700 і 2200 роком немає."
    },
    "searching": "Шукаємо…",
    "gone": "Зараз {when}.",
    "eclipse": "{what}, {when}.",
    "eclipses": {
      "sunTotal": "Повне сонячне затемнення",
      "sunAnnular": "Кільцеподібне сонячне затемнення",
      "sunPartial": "Часткове сонячне затемнення",
      "moonTotal": "Повне місячне затемнення",
      "moonPartial": "Часткове місячне затемнення",
      "moonPenumbral": "Півтіньове місячне затемнення"
    },
    "rangesTitle": "Наскільки точно і коли",
    "ranges": {
      "worlds": "Сонце, Місяць і планети: з 1700 по 2200 рік, обчислено (astronomy-engine).",
      "satellites": "Супутники: точні в межах тижня від сьогоднішньої дати; бліднуть далі за місяць.",
      "craft": "Міжпланетні апарати: лише в межах власних траєкторій JPL.",
      "stars": "Зорі: у вигляді неба зсунуті своїми виміряними рухами, якщо дата далі за 50 років від сьогодні."
    },
    "quick": {
      "total": "Наступне повне сонячне затемнення",
      "lunar": "Наступне місячне затемнення"
    },
    "missionsTitle": "З наших місій",
    "momentsTitle": "Моменти",
    "presetsLabel": "Дати для переходу",
    "faded": "Супутники зблідли: їхні орбіти виміряні на сьогодні, а не для {year} року.",
    "close": "Закрити"
  }
});
// b200-f1-find: end
// b200-f4-cards: begin -- a card's Wikipedia block and Read aloud (copy/en.cards.js, forge #151), machine-drafted
Object.assign(COPY, {
  "wikiCard": {
    "label": "З Вікіпедії",
    "quotedLive": "Цитата з Вікіпедії в сьогоднішньому вигляді, нами не перевірена.",
    "quotedBaked": "Цитата з Вікіпедії в тому вигляді, як була {date}, нами не перевірена.",
    "textCredit": "Текст: дописувачі Вікіпедії, CC BY-SA 4.0.",
    "readArticle": "Читати статтю повністю",
    "inEnglish": "Цією мовою статті ще немає, тому тут англійська.",
    "family": "Про {fleet} загалом: окремої статті про цей супутник немає.",
    "photo": "Фото: {artist}, {licence}, через Wikimedia Commons.",
    "photoNoArtist": "Фото: {licence}, через Wikimedia Commons.",
    "photoAlt": "Зображення на початку статті Вікіпедії {title}",
    "loading": "Питаємо Вікіпедію…",
    "read": "Прочитати вголос",
    "readTitle": "Прочитати цю картку вголос голосом вашого пристрою",
    "stop": "Зупинити читання",
    "reading": "Читаю вголос"
  }
});
// b200-f4-cards: end
// b200-f3-stars: begin -- deep time, the variable stars and the turning black holes (copy/en.stars.js, forge #141, #142, #149), machine-drafted
Object.assign(COPY, {
  "companions": {
    "sirius-b": "Білий карлик завбільшки із Землю і масою Сонця, обертається навколо Сіріуса за 50 років. Його місце — виміряна орбіта; глибина не виміряна.",
    "procyon-b": "Холодний білий карлик, обертається навколо Проціона за 41 рік: 0,6 маси Сонця в кулі трохи більшій за Землю. Глибина вздовж променя зору не виміряна.",
    "40-eri-b": "Білий карлик і його супутник — червоний карлик — обертаються одне навколо одного за 230 років за 415 а. о. від 40 Ерідана A. Глибина вздовж променя зору не виміряна.",
    "algol-b": "Холодний субгігант обертається навколо Алголя A за 2,87 доби на відстані 0,06 а. о.: проходячи перед ним, він на години послаблює Алголь на зоряну величину. Затемнення намальоване так, як воно відбувається.",
    "bet-lyr-gainer": "Гаряча зоря, схована в газі, який вона забирає в сусідки: непрозорий диск завширшки 60 сонць. Його розмір виміряно; зоря всередині й світло диска взяті з моделі.",
  },
  "beDisc": {
    "row": "Диск",
    "value": "Виміряний інтерферометрією: розмір і нахил; світіння намальоване",
  },
  "dimmingVeil": {
    "row": "Велике потьмяніння",
    "value": "У 2019–20 роках пилова хмара затемнила його південну половину (VLT/SPHERE, Montargès et al. 2021); намальовано вуаллю, форма — ілюстрація",
  },
  "rotators": {
    "widthEq": "Ширина по екватору",
    "widthPole": "Ширина від полюса до полюса",
    "spin": "Обертання",
    "spinShape": "Сплюснута швидким обертанням: полюси близько {pole} K, екватор близько {eq} K (модель, підігнана під зображення телескопів)",
  },
  "starSurface": {
    "row": "Поверхня",
    "value": "Ілюстрація: намальована за типом зорі, за її температурою й розміром",
  },
  "deepTime": {
    "title": "Глибокий час",
    "back": "−{n} років",
    "on": "+{n} років",
    "backTitle": "На {n} років назад, з тією самою датою й годиною",
    "onTitle": "На {n} років уперед, з тією самою датою й годиною",
    "presetsLabel": "Інші полярні зорі",
    "presets": {
      "thuban": "Тубан, 2800 до н. е.",
      "vega": "Вега, 13 700 н. е.",
      "far": "50 000 н. е."
    },
    "presetTitles": {
      "thuban": "Коли будували піраміди, полярною зорею був Тубан у Драконі",
      "vega": "Близько 13 700 року н. е. полюс підійде до Веги на 6,5°",
      "far": "Небо через п’ятдесят тисяч років"
    },
    "yearAd": "{n} н. е.",
    "yearBc": "{n} до н. е.",
    "moved": "Небо {year}: кожну зорю зсунуто її власним виміряним рухом.",
    "far": "Так далеко від сьогоднішнього дня Місяць і планети не малюються, а Сонце стоїть там, де його ставить календар.",
    "pole": "Полярна зоря: {name}, {deg}° від полюса.",
    "noPole": "Яскравої зорі біля полюса немає: найближча, {name}, за {deg}°.",
    "unnamed": "зоря {mag} величини",
    "honest": "Рухи виміряні (Hipparcos і Gaia, через HYG); продовжувати їх по прямій тисячоліттями — модель. Поворот земної осі: Вондрак, Капітен і Воллес, 2011."
  },
  "variables": {
    "label": "Як змінюється її світло",
    "types": {
      "eclipse": "Затемнювана пара: дві зорі, що проходять одна перед одною.",
      "binary": "Тісна пара, витягнута припливами: її світло ніколи не стоїть на місці.",
      "pulse": "Зоря, що пульсує: вона роздувається й стискається.",
      "sine": "Невелика зоря, що швидко пульсує.",
      "sr": "Напівправильний гігант: період і розмах виміряні, але не те, де він у циклі, тож крива — ескіз.",
      "irregular": "Неправильна змінна: жоден годинник не скаже її блиску, тож на небі лишається блиск із каталогу."
    },
    "periodDays": "Період {n} доби.",
    "periodYears": "Період {n} років.",
    "aria": "Крива блиску {name}: від {bright} до {faint} величини; зараз {now}.",
    "now": "зараз",
    "nowLine": "Зараз {mag} величина ({band}); розмах від {bright} до {faint}.",
    "range": "Розмах від {bright} до {faint} величини ({band}).",
    "far": "Крива не продовжується далі ніж на {years} років від сьогоднішньої дати; розмах від {bright} до {faint} величини ({band}).",
    "nextMin": "Наступний мінімум: {when}",
    "measured": "Виміряно: датовані величини Великого потьмяніння. Елементи: {cite}.",
    "modelled": "Модель: форму побудовано за періодом, епохою й розмахом із каталогу ({cite}).",
    "notes": {
      "alf-ori": "У 2019 і 2020 роках вона потьмяніла до зоряної величини 1,6 — це Велике потьмянішання: хмара пилу, яку вона викинула, закрила частину зорі. Наведені вище 6,4 року — її довгий повільний цикл; пульсація, яку знає більшість спостерігачів, триває приблизно 400 діб.",
      "omi-cet": "Максимуми Міри від циклу до циклу приходять на тижні раніше чи пізніше, тож ці дати можуть помилятися на стільки ж.",
      "bet-lyr": "Її період зростає на 19 секунд на рік; крива йде за квадратичною ефемеридою Гарманця й Шольца (1993).",
      "bet-per": "Затемнення Алголя точні до хвилини: кожні 2,87 доби він слабне приблизно на десять годин.",
      "eps-aur": "Кожні 27 років майже на два роки затемнюється темним диском довкола супутника; останнє затемнення тривало з 2009 по 2011 рік.",
      "eta-car": "Під час Великого спалаху 1840-х вона стала другою за яскравістю зорею неба.",
      "t-crb": "Повторна нова: спалахувала до 2 величини в 1866 і 1946 роках."
    }
  },
  "blackHoleSpin": {
    "spin": "Намальована обертовою, зі спіном a = {a}: тінь має форму, яку відкидає обертова діра (Бардін, 1973), зсунуту від боку, що йде до нас. {why} Світло довкола досі трасується без спіну, тож форма — модель.",
    "spinWhy": {
      "m87-star": "Спін обрано: найкращі моделі статті V EHT 2019 обертаються з 0,94.",
      "sgr-a-star": "Спін обрано: стаття V EHT 2022 віддає перевагу 0,5–0,94."
    }
  }
});
// b200-f3-stars: end
// b200-c1-culture: begin -- a sky figure's story and the other cultures' pictures (copy/en.later.js skyLore, forge #143), machine-drafted
Object.assign(COPY, {
  "skyLore": {
    "figure": "фігура неба: {culture}",
    "figureLabel": "{name}, фігура неба ({culture}). Натисніть, щоб прочитати її історію.",
    "openTitle": "Натисніть, щоб прочитати історію",
    "sub": "Небо: {culture}",
    "close": "Закрити історію",
    "loading": "Завантажуємо історію…",
    "failed": "Історія не завантажилася. Спробуйте ще раз трохи згодом.",
    "fromStellarium": "З опису цієї небесної культури в Stellarium. {credit}.",
    "ours": "Нашими словами, за джерелом: {cite}.",
    "honesty": "Ілюстративно: один переказ, як його записало джерело. Імена й історії в різних народів і оповідачів різняться.",
    "none": "У джерелах, якими ми можемо ділитися, історію цієї фігури не записано. Це живі традиції, тож ми кажемо про це, а не вгадуємо.",
    "inEnglish": "Історія англійською, мовою її джерела: ліцензованого перекладу немає.",
    "artTitles": {
      "maori": "Фігури маорі в малюнках, з небесної культури маорі в Stellarium, CC BY-SA 4.0",
      "hawaiian": "Гавайські зоряні лінії в малюнках Кеалоги Канеакуа, для Stellarium, CC BY-SA 4.0",
      "boorong": "Фігури Boorong у малюнках, з небесної культури Boorong у Stellarium, CC BY-SA 4.0"
    },
    "artNone": "Малюнків цього неба під ліцензією, якою ми можемо ділитися, немає: його фігури лишаються лініями."
  }
});
// b200-c1-culture: end
// b200-f5-make: begin -- the flight editor, Record and Dome and 360 (copy/en.make.js, forge #155, #156, #157), machine-drafted
Object.assign(COPY, {
  "plugins": {
    "close": "Закрити цю панель",
    "sheet": "{title}: потягніть, щоб змінити розмір"
  },
  "make": {
    "flight": "Траєкторія",
    "flightTitle": "Прокласти шлях камери між видами, переглянути заздалегідь і поділитися посиланням",
    "record": "Запис",
    "recordTitle": "Записати цей вид, траєкторію або подорож на відео",
    "dome": "Купол і 360",
    "domeTitle": "Показати небо як купол планетарію або як панораму на 360 градусів",
    "failed": "Не завантажилося. Спробуйте ще раз за хвилину."
  },
  "flight": {
    "title": "Траєкторія",
    "sheet": "Траєкторія: потягніть, щоб змінити розмір",
    "close": "Закрити траєкторію",
    "play": "Пуск",
    "playTitle": "Пролетіти шлях з того місця, де стоїть повзунок",
    "stop": "Стоп",
    "stopTitle": "Зупинити політ тут",
    "scrub": "Місце на шляху",
    "scrubAt": "{at} з {total}",
    "hint": "Перелетіть мапою до виду, який вам подобається, і натисніть «Додати цей вид». Два види — уже шлях.",
    "hintOne": "Один вид. Перелетіть в інше місце і додайте ще один.",
    "hintMany": "Видів: {n}. Натисніть «Пуск» або потягніть повзунок, щоб подивитися вздовж шляху.",
    "add": "Додати цей вид",
    "addTitle": "Запам’ятати, де стоїть камера, куди вона дивиться, і годинник",
    "keysLabel": "Види шляху по порядку",
    "keyName": "{n}. {name}",
    "goTitle": "Перейти до цього виду",
    "keyLive": "годинник іде як іде",
    "point": "Точка в просторі",
    "duration": "Політ",
    "seconds": "{n} с",
    "ease": "Плавність",
    "eases": {
      "smooth": "Плавний розгін і зупинка",
      "cruise": "Крейсерський",
      "constant": "Стала швидкість"
    },
    "rate": "Годинник",
    "rateLive": "Реальний час",
    "up": "↑",
    "upLabel": "Пересунути вид {n} раніше",
    "down": "↓",
    "downLabel": "Пересунути вид {n} пізніше",
    "replace": "Взяти цей вид",
    "replaceLabel": "Замінити вид {n} поточним",
    "remove": "Прибрати",
    "removeLabel": "Прибрати вид {n}",
    "copyLink": "Копіювати посилання",
    "copyLinkTitle": "Увесь шлях в одному посиланні: ніде нічого не зберігається",
    "linkCopied": "Посилання скопійовано ({n} знаків). Хто його відкриє, побачить цей політ.",
    "linkInBar": "Посилання в адресному рядку: скопіюйте його звідти.",
    "draft": "Зберегти чернетку подорожі",
    "draftTitle": "Чернетка файлу подорожі для подорожей карти, щоб людина її закінчила",
    "draftSaved": "Чернетку збережено. Картки пишете ви.",
    "record": "Записати цей політ",
    "recordTitle": "Записати політ на відео",
    "clear": "Очистити",
    "clearTitle": "Прибрати всі види",
    "needTwo": "Для шляху потрібно щонайменше два види.",
    "full": "У шляху не більше {n} видів.",
    "noView": "Цей вид не можна запам’ятати: спершу подивіться на щось.",
    "badLink": "Це посилання на політ не вдалося прочитати.",
    "honesty": "Кожен вид показує все там, де воно є за його годинником. Польоти між видами — це рухи камери, які малюємо ми, а не шлях космічного апарата."
  },
  "record": {
    "title": "Запис",
    "sheet": "Запис: потягніть, щоб змінити розмір",
    "close": "Закрити запис",
    "whatLabel": "Що записати",
    "sourceView": "Цей вид",
    "sourcePath": "Траєкторію",
    "sourceTrip": "Подорож до кінця",
    "length": "Тривалість",
    "seconds": "{n} с",
    "shapeLabel": "Формат",
    "crops": {
      "wide": "16:9 (YouTube)",
      "square": "Квадрат",
      "tall": "Вертикально 9:16 (Reels, TikTok, Shorts)"
    },
    "smooth": "Кадр за кадром (плавно на будь-якому пристрої)",
    "smoothNote": "Сторінка перезавантажує цей вид із власним годинником і домальовує кожен кадр, перш ніж його зняти: повільний пристрій пише повільно, але ніколи ривками.",
    "silent": "Кадр за кадром звук не записується.",
    "withSound": "Звук, який ви чуєте, теж записується.",
    "noSound": "Звук вимкнено, відео буде без звуку. Увімкніть звук заздалегідь, щоб зберегти голос і музику подорожі.",
    "start": "Почати запис",
    "stop": "Стоп",
    "save": "Зберегти відео",
    "share": "Поділитися відео",
    "saved": "Відео збережено.",
    "cannot": "Цей браузер не вміє записувати відео. Свіжі Chrome, Edge, Safari і Firefox уміють.",
    "rolling": "Запис: {at} с",
    "made": "Готово: {mb} МБ. Збережіть або поділіться.",
    "empty": "Браузер нічого не записав. Спробуйте ще раз або позначте «Кадр за кадром».",
    "date": "{when} UTC",
    "credit": "spaceradar.ai · карти й дані: NASA, ESA, Solar System Scope, HYG та інші (CC BY, CC BY-SA)",
    "endTitle": "Подивіться самі",
    "endLine": "Space Radar: безкоштовно, у браузері.",
    "endCredit": "Карти й дані: NASA, ESA, USGS, Solar System Scope, HYG та інші, на їхніх власних ліцензіях (CC BY, CC BY-SA). Джерела на spaceradar.ai.",
    "filmTitle": "Запис кадр за кадром",
    "filmWarming": "Готуємо вид…",
    "filmFrame": "Кадр {n} з {total}",
    "filmDone": "Готово: {mb} МБ, {s} с. Файл збережено.",
    "filmFailed": "Запис зупинився: {why}",
    "back": "Повернутися до мапи"
  },
  "dome": {
    "title": "Купол і 360",
    "sheet": "Купол і 360: потягніть, щоб змінити розмір",
    "close": "Закрити «Купол і 360»",
    "kindLabel": "Як намальовано небо",
    "normal": "Звичайно",
    "dome": "Купол, 180 градусів (планетарій)",
    "wide": "360 градусів (YouTube 360)",
    "tilt": "Нахил купола",
    "tiltDeg": "{n}°",
    "size": "Розмір",
    "px": "{n} px",
    "pxSquare": "{n} × {n} px",
    "pxWide": "{w} × {h} px",
    "saveFrame": "Зберегти цей кадр",
    "skySize": "Грань скайбокса",
    "saveSky": "Зберегти скайбокс",
    "saved": "Збережено: {w} × {h} px.",
    "saveFailed": "Зображення не вдалося намалювати.",
    "intro": "Купольне зображення або панорама на 360 градусів того, що бачить камера, наживо. Поки воно ввімкнене, назви приховано.",
    "live": "Наживо, {n} px на грань.",
    "livePhone": "Наживо, {n} px на грань: на телефоні це попередній перегляд. Збережіть кадр, щоб отримати чіткий.",
    "noGpu": "Графіка цього пристрою не може це намалювати.",
    "busy": "Спершу закрийте уявний світ або Момент: він малює власне зображення.",
    "off": "Знову звичайне зображення.",
    "credit": "Можна вільно використовувати, зокрема й комерційно, з таким підписом: Space Radar, spaceradar.ai. Карти й дані: NASA, ESA, USGS, Solar System Scope, HYG та інші, кожне на власній ліцензії (їх перелічено на панелі «Джерела»). Кілька шарів не дозволено для комерційного використання: spaceradar.ai/creators.",
    "how": "Для купола додайте #proj=dome,30 до посилання подорожі і відкрийте його на весь екран. Кроки — у docs/PLANETARIUMS.md."
  }
});
// b200-f5-make: end
// b200-f6-learn: begin -- the daily challenges (copy/en.play.js, forge #160), machine-drafted
Object.assign(COPY, {
  "play": {
    "label": "Завдання дня",
    "close": "Закрити",
    "day": "Завдання на {day} (UTC), сьогодні в усіх однакове.",
    "games": {
      "find-earth": {
        "title": "Знайдіть Землю",
        "blurb": "Від галактик до нашої планети за якомога менше ходів."
      },
      "which-world": {
        "title": "Що це за світ?",
        "blurb": "Великий план справжньої карти: оберіть світ із чотирьох."
      },
      "guess-distance": {
        "title": "Вгадай відстань",
        "blurb": "Пересуньте повзунок на потрібну кількість світлових років."
      }
    },
    "other": "Інші завдання",
    "loading": "Мапа ще завантажується; завдання почнеться, щойно вона буде готова.",
    "failed": "Завдання не змогло завантажити відстані.",
    "retry": "Спробувати ще раз",
    "rung": "Крок {n} з {of}: {where}",
    "rungs": {
      "local-group": "Місцева група",
      "galaxy": "Чумацький Шлях",
      "stellar": "околиці Сонця",
      "sun": "Сонячна система"
    },
    "ask": {
      "local-group": "Яка мітка — наша галактика, Чумацький Шлях?",
      "galaxy": "Яка мітка — Сонце?",
      "stellar": "Яка мітка — Сонце?",
      "sun": "Яка мітка — Земля?"
    },
    "hints": {
      "local-group": "Поруч із нашою — два маленькі супутники, Магелланові Хмари.",
      "galaxy": "Сонце приблизно за 27 000 світлових років від чорної діри в центрі, у спокійному рукаві.",
      "stellar": "Найближчі до Сонця зорі — тьмяні червоні карлики та Альфа Центавра за 4,4 світлового року.",
      "sun": "Земля — третій світ від Сонця."
    },
    "hint": "Підказка (коштує ходу)",
    "mark": "Мітка {letter}, {where}",
    "places": {
      "tl": "угорі ліворуч",
      "tc": "угорі",
      "tr": "угорі праворуч",
      "ml": "ліворуч",
      "mc": "у центрі",
      "mr": "праворуч",
      "bl": "унизу ліворуч",
      "bc": "унизу",
      "br": "унизу праворуч"
    },
    "milkyWay": "Чумацький Шлях",
    "sunName": "Сонце",
    "tries": "Хід {n} з {max}",
    "wrong": "Не ця: {letter} — це {name}.",
    "right": "Так: {name}. Наближаємося.",
    "found": "Ви знайшли Землю за {n} ходів.",
    "lost": "Ходи скінчилися. Земля була третім світом від Сонця.",
    "honest": "Мітки стоять там, де мапа малює кожен об’єкт. На кроці «Сонячна система» світи намальовано ближче, ніж вони є, як і скрізь на цій сцені.",
    "round": "Раунд {n} з {of}",
    "worldAsk": "Великий план якого світу це?",
    "more": "Показати більше карти",
    "worldRight": "Так: {name}.",
    "worldWrong": "Ні: це був світ {name}.",
    "credit": "Карта: {credit}",
    "worldPicture": "Великий план справжньої карти одного зі світів Сонячної системи",
    "distAsk": "Як далеко {name}?",
    "slider": "Відстань у світлових роках",
    "guess": "Відповісти",
    "reveal": "До об’єкта {name} — {value}: ви помилилися {off}.",
    "offs": {
      "hit": "менш ніж на чверть",
      "near": "менш ніж удвічі",
      "far": "менш ніж уп’ятеро",
      "miss": "більш ніж уп’ятеро"
    },
    "source": "Відстань: {source}",
    "units": {
      "ly": "{n} св. років",
      "kly": "{n} тис. св. років",
      "mly": "{n} млн св. років",
      "bly": "{n} млрд св. років"
    },
    "next": "Далі",
    "scores": {
      "find-earth": "{n} з 10 ходів",
      "which-world": "{n} з 3 світів",
      "guess-distance": "{n} з 3 з помилкою менш ніж удвічі"
    },
    "shareTitle": "Space Radar: {game}",
    "share": "Поділитися результатом",
    "copied": "Скопійовано. Вставте куди завгодно.",
    "copyFailed": "Не вдалося скопіювати: виділіть текст вище.",
    "played": "На сьогодні все. Нове завдання — опівночі UTC.",
    "streak": "{n} днів поспіль"
  }
});
// b200-f6-learn: end
// b200-f8-xr: begin -- the gamepad and the headset (copy/en.xr.js, forge #164, #158), machine-drafted
Object.assign(COPY, {
  "pad": {
    "title": "Геймпад",
    "label": "Керування геймпадом",
    "close": "Закрити керування геймпадом",
    "capStickL": "Лівий стік",
    "capStickR": "Правий стік",
    "capTriggers": "RT · LT",
    "capA": "A · Хрестик",
    "capX": "X · Квадрат",
    "capB": "B · Коло",
    "capY": "Y · Трикутник",
    "capDpad": "Хрестовина ↑ ↓",
    "capView": "Вигляд · Share",
    "turn": "Роздивитися довкола",
    "fly": "Наблизитися й віддалитися, зсунутися вбік",
    "speed": "Швидше, повільніше",
    "choose": "Вибрати те, що в кільці",
    "go": "Летіти туди",
    "back": "Назад",
    "ship": "Фізика корабля: увімк. чи вимк.",
    "ladder": "Назовні й усередину драбиною відстаней",
    "controls": "Це керування (і «Меню»)",
    "shipToggle": "Фізика корабля",
    "shipHow": "Ви продовжуєте дрейфувати, коли відпускаєте стік. Натисніть на стік, щоб зупинитися.",
    "notStandard": "Цей геймпад не повідомляє, де його кнопки: лівий стік повертає вигляд, кнопки не використовуються.",
    "connected": "Геймпад під’єднано. Натисніть Y, щоб побачити керування.",
    "disconnected": "Геймпад від’єднано.",
    "shipOn": "Фізику корабля ввімкнено: ви продовжуєте дрейфувати, коли відпускаєте стік.",
    "shipOff": "Фізику корабля вимкнено.",
    "nothing": "У кільці нічого вибрати.",
    "chooseFirst": "Спершу щось виберіть: A бере те, що в кільці.",
    "rung": "{label}, {distance}",
    "home": "Земля",
    "trip": "Камерою керує подорож. Її кнопки на екрані."
  },
  "headset": {
    "enter": "Увійти в шолом",
    "enterTitle": "Стояти під небом або пройти драбиною відстаней у шоломі віртуальної реальності",
    "noteTitle": "Перш ніж надягти",
    "comfort": "Переміщення — це стрибки, а не ковзання, а повороти — кроки по 30 градусів, тож обрій лишається рівним. Сядьте або звільніть місце довкола себе.",
    "seizure": "У невеликої кількості людей миготливе світло чи візерунки спричиняють напади. Якщо у вас паморочиться в голові, нудить або ви бачите щось дивне, зупиніться й зніміть шолом.",
    "how": "Подивіться на об’єкт і натисніть A або правий курок, щоб вибрати його. X — летіти туди, B — назад, Y — показати керування, як на геймпаді. Усередині Моменту A запускає й ставить на паузу, B повертає до мапи. Утримуйте B секунду, щоб вийти.",
    "untried": "Нове й ще не перевірене на справжньому шоломі: розкажіть нам, що ви бачите.",
    "go": "Увійти",
    "cancel": "Не зараз",
    "busy": "Спершу закрийте уявний світ, «Купол і 360» або запис: кожен малює власне зображення.",
    "failed": "Шолом не запустився.",
    "left": "Знову на екрані.",
    "panelHelp": "A вибрати   X летіти   B назад   Y керування",
    "panelMove": "Лівий стік: довкола й драбиною   Правий стік: поворот, ближче й далі",
    "panelLeave": "Утримуйте B, щоб вийти",
    "chosen": "Вибрано: {name}",
    "nothing": "Просто попереду нічого немає",
    "momentHelp": "A пуск або пауза   B назад до мапи   Y керування",
    "frame": "Кадр {ms} мс, {fps} на секунду (мета: 72)",
    "lighter": "Кадри малювалися надто довго: тепер малюється менше."
  }
});
// b200-f8-xr: end
// b200-f9-reach: begin -- the real recordings' panel (copy/en.sound.js, forge #163), machine-drafted
Object.assign(COPY, {
  "realSound": {
    "region": "Справжні записи звідси",
    "play": "Послухати: {name}",
    "stop": "Стоп",
    "hide": "Сховати записи тут",
    "sonified": "Справжні дані, перетворені на звук",
    "microphone": "Справжній звук, записаний мікрофоном",
    "playing": "Звучить: {name}. {how}.",
    "failed": "Цей запис не завантажився.",
    "names": {
      "real-voyager-plasma": "Voyager 1 у міжзоряному просторі",
      "real-juno-ganymede": "Juno біля Ганімеда",
      "real-cassini-saturn": "радіовипромінювання Сатурна",
      "real-insight-impact": "падіння метеороїда на Марс",
      "real-insight-wind": "вітер на Марсі",
      "real-perseverance-dust-devil": "пиловий вихор на Марсі"
    }
  }
});
// b200-f9-reach: end
// b200-f7-ground: begin -- standing on another world and its sky (copy/en.ground.js, forge #146, #147), machine-drafted
Object.assign(COPY, {
  "ground": {
    "stageLabel": "На поверхні іншого світу",
    "tagGround": "На поверхні · {world}",
    "tagSky": "Небо · {world}",
    "kindMeasured": "рельєф виміряно",
    "kindPlain": "рельєф не виміряно",
    "kindModelled": "змодельовано",
    "placeAt": "{world}, {lat}°, {lon}° сх. д.",
    "worlds": {
      "moon": "Місяць",
      "mars": "Марс",
      "titan": "Титан",
      "europa": "Європа",
      "earth": "Земля",
      "proxima-b": "Proxima Centauri b",
      "trappist-1e": "TRAPPIST-1 e"
    },
    "measuredGround": "Виміряно: висоти взято зі стереомоделі рельєфу в справжньому масштабі, поверхня — власний знімок орбітального апарата (тіні на ньому — того дня, коли його зроблено). Жоден валун і жоден кратер не вигадано.",
    "plainGround": "Поверхню тут побудовано не за вимірюваннями: рівнина до обрію. Небо розраховано.",
    "modelLine": "У точці посадки: {what}. Його орієнтацію взято не зі знімка.",
    "timeLine": "{local} за місцевим сонячним часом · {utc} · Сонце на висоті {sun}°",
    "timeLineStar": "{utc} · {star} на висоті {sun}°, там само, де й завжди",
    "drive": "Керувати ровером",
    "walk": "Іти пішки",
    "driving": "Їдемо приблизно в {x} разів швидше, ніж може їхати ровер.",
    "walking": "Ідемо пішки.",
    "skyOpen": "Небо",
    "skyClose": "Сховати небо",
    "leave": "Вийти",
    "sources": "Джерела та ліцензії",
    "padLabel": "Ходьба: посуньте кружок у той бік, куди йти",
    "keys": "W A S D або стрілки — іти, Q і E — повертати, R і F — дивитися вгору й униз, Shift — бігти, + і - — масштаб, Esc — вийти.",
    "padDrive": "Керування: посуньте кружок угору — їхати, униз — назад, убік — повертати",
    "keysDrive": "W або стрілка вгору — їхати, S або вниз — назад, A і D або бічні стрілки — повертати, R і F — дивитися вгору й униз, Shift — швидше, Esc — вийти.",
    "howtoKeys": "Ви керуєте ровером. W або ↑ — уперед, S або ↓ — назад, A і D або ← і → — поворот. Перетягуйте, щоб роздивитися.",
    "howtoTouch": "Ви керуєте ровером. Посуньте круглий майданчик угору — уперед, униз — назад, убік — поворот. Перетягуйте небо, щоб роздивитися.",
    "driveHint": "Цим ровером можна керувати: натисніть «Керувати ровером».",
    "tripDriveTitle": "Вийти з подорожі тут і керувати цим ровером",
    "skyTitle": "Це небо",
    "poleStar": "Полярна зоря: {name}, {sep}° від полюса (зоряна величина {mag}).",
    "noPoleStar": "У межах 10° від полюса цього світу немає зір, яскравіших за 4,5 зоряної величини.",
    "unnamedStar": "зоря без загальновживаної назви",
    "poleLabel": "{name} (полярна зоря)",
    "rises": "{name} сходить о {local} за місцевим сонячним часом ({utc}).",
    "sets": "{name} заходить о {local} за місцевим сонячним часом ({utc}).",
    "neverSets": "{name} звідси не сходить і не заходить: висить в одній і тій самій частині неба.",
    "notToday": "{name} не сходить і не заходить у переглянутому проміжку часу.",
    "transit": "{front} проходить диском Сонця о {local} за місцевим сонячним часом ({utc}), протягом {s} с.",
    "noTransit": "Протягом наступних {days} солів звідси не видно проходжень Фобоса чи Деймоса диском Сонця.",
    "working": "Розраховуємо сходи й заходи…",
    "earthNow": "Земля: висота {alt}°, азимут {az}°, освітлена на {lit} %, зоряна величина {mag}.",
    "airNotes": {
      "mars": "Виміряні кольори: денне небо — за панорамою Spirit у природних кольорах (PIA07882), блакитний захід Сонця — за знімком Curiosity у кратері Гейл (PIA19400).",
      "moon": "Повітря немає, тож і опівдні небо чорне. Справжнє око, засліплене освітленою Сонцем поверхнею, побачило б лише небагато з цих зір.",
      "europa": "Повітря немає, тож і опівдні небо чорне. На боці, зверненому до Юпітера, він нерухомо висить у небі.",
      "titan": "Колір умовний: помаранчевий серпанок ховає від ока зорі й Сатурн; їх намальовано блідо там, де вони є.",
      "earth": "",
      "proxima-b": "Модель: припускається, що Proxima b завжди повернута до своєї зорі одним боком, як і очікують її відкривачі (Anglada-Escudé et al. 2016); нахил її орбіти й положення її та Proxima d на орбітах невідомі, тому їх прийнято умовно. Колір неба умовний: ніхто не знає, чи є там повітря. Alpha Centauri A і B — на своїх справжніх місцях; решту зір намальовано такими, якими їх видно від Сонця.",
      "trappist-1e": "Модель: припускається, що TRAPPIST-1 e завжди повернута до своєї зорі одним боком (Gillon et al. 2017); її планети-сестри стоять там, куди їх ставлять виміряні моменти транзитів, на колових орбітах в одній площині, поверненій навколо нашого променя зору на умовно прийнятий кут. Колір неба умовний: ніхто не знає, чи є там повітря. Решту зір намальовано такими, якими їх видно від Сонця."
    },
    "parentNote": "Цей супутник завжди повернутий до своєї планети одним боком, тому планета не сходить і не заходить.",
    "starNote": "Припускається, що ця планета завжди повернута до своєї зорі одним боком, тому зоря не сходить і не заходить.",
    "discNote": "Сонце, Земля, Фобос та інші протяжні тіла показано дисками справжнього розміру й фази в простих кольорах, а не їхніми мапами чи формою.",
    "frameNote": "Обертання: звіт IAU WGCCRE 2015 (Archinal et al. 2018). Положення: власні ефемериди застосунку.",
    "compass": {
      "N": "Пн",
      "E": "Сх",
      "S": "Пд",
      "W": "Зх"
    },
    "bodies": {
      "sun": "Сонце",
      "mercury": "Меркурій",
      "venus": "Венера",
      "earth": "Земля",
      "moon": "Місяць",
      "mars": "Марс",
      "phobos": "Фобос",
      "deimos": "Деймос",
      "jupiter": "Юпітер",
      "io": "Іо",
      "europa": "Європа",
      "ganymede": "Ганімед",
      "callisto": "Каллісто",
      "saturn": "Сатурн",
      "titan": "Титан",
      "uranus": "Уран",
      "neptune": "Нептун",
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
    "earthAndMoon": "Земля і Місяць",
    "nightOpened": "Зараз тут ніч, тому годинник виставлено на {local} місцевого сонячного часу, Сонце на висоті {sun}°. Годинник поверне вас до теперішнього моменту.",
    "unknownGround": "Для цього місця ще немає моделі рельєфу.",
    "unknownSky": "На цьому місці мапа поки не дає змоги стати: лише на Місяці, Марсі, Титані, Європі, Proxima b чи TRAPPIST-1 e."
  }
});
// b200-f7-ground: end
// b200-c3-learn: begin -- the Fengyun-1C Moment (copy/en.moments.fengyun.js and its shelf card, forge #153), machine-drafted
COPY.momentShelf.cards['fengyun-1c'] = {
  "title": "2007: Fengyun-1C",
  "when": "від 11 січня 2007 року до сьогодні",
  "blurb": "Китайська ракета знищує старий метеосупутник на висоті 865 км, і його 3 531 каталогізований уламок розходиться з однієї точки в оболонку навколо Землі; розповідає голос."
};
COPY.momentStories['fengyun-1c'] = {
  "title": "2007: Fengyun-1C",
  "blurb": "Китайська ракета знищує старий метеосупутник на висоті 865 км, і його уламки розходяться з однієї точки в оболонку навколо Землі, яка є й досі.",
  "chBefore": "Fengyun-1C",
  "chHit": "Випробування",
  "chRing": "Кільце",
  "chMonths": "Два місяці",
  "chYear": "Перший рік",
  "chShell": "Оболонка",
  "chToday": "Сьогодні",
  "v1a": "Вечір 11 січня 2007 року. Fengyun-1C, списаний китайський метеосупутник масою 960 кг, облітає Землю через полюси на висоті від 845 до 865 км.",
  "v1b": "Назустріч йому піднімається ракета, запущена неподалік Січана. Її траєкторію так і не оприлюднили, тому її не намальовано.",
  "v2a": "22:26 UTC: перехоплювач б’є в супутник лоб у лоб, зі швидкістю зближення близько 8 км/с, і розбиває його на тисячі уламків.",
  "v2b": "Кожен уламок летить далі трохи швидше чи повільніше за інші, а отже, власною орбітою.",
  "v3a": "Вищою орбітою виток триває довше. Виток за витком уламки розтягуються вздовж старої орбіти і за кілька днів змикаються в кільце.",
  "v4a": "Сплюснутість Землі повертає площину кожної орбіти, трохи швидше чи повільніше для кожної висоти й нахилу, і кільце починає розкриватися віялом.",
  "v4b": "Через два місяці після випробування до каталогу внесли понад 1 200 уламків, і ще майже 400 відстежували, повідомляв Orbital Debris Quarterly News NASA.",
  "v5a": "Наприкінці 2007 року в каталозі було 2 317 уламків, і лише 22 впали назад. NASA оцінило кількість уламків від сантиметра щонайменше в 150 000, надто дрібних, щоб їх відстежувати.",
  "v6a": "Рік за роком площини розходяться по всьому колу. До січня 2013 року хмара стала оболонкою навколо Землі: 3 378 уламків у каталозі, 3 076 досі на орбіті.",
  "v6b": "Супутникам доводиться їх оминати. Міжнародна космічна станція відійшла з шляху одного з них у січні 2012 року.",
  "v7a": "Сьогодні в каталозі 3 531 уламок Fengyun-1C, і 2 310 досі на орбіті, майже двадцять років потому. 10 листопада 2021 року станція знову ухилилася від одного з них.",
  "v7b": "Числа виміряні. Картинка — це модель: сьогоднішні вцілілі уламки на сьогоднішніх орбітах, розведені назад до миті випробування.",
  "pathSat": "орбіта Fengyun-1C, 845 на 865 км, нахил 98,6 градуса (NASA ODQN, квітень 2007), як конічний переріз; місце на ній, де супутник було уражено, ілюстративне",
  "cloudNote": "Уламки — це 2 310, які каталог ще містить, на орбітах, які він дає сьогодні, розведені з однієї точки моделлю (рух двох тіл і дрейф через сплюснутість Землі); уламки, що впали, не намальовані, а числа в підписах виміряні. У мить удару кожен уламок стартує зі своєї сьогоднішньої найнижчої точки, тож хмара починається лінією під супутником, а не точкою: опір повітря з 2007 року опустив багато орбіт.",
  "drawnNote": "Умовно: Fengyun-1C — позначка з кільцем, кожен уламок — точка одного розміру, без масштабу; сам удар не намальовано.",
  "footMore": "Ще",
  "footLess": "Згорнути",
  "srcOdqn07": "NASA Orbital Debris Quarterly News 11(2), квітень 2007: супутник, його орбіта, перші підрахунки",
  "srcOdqn08": "NASA Orbital Debris Quarterly News 12(1), січень 2008: підрахунок на кінець 2007 року",
  "srcOdqn13": "NASA Orbital Debris Quarterly News 17(1), січень 2013: у каталозі, згорілі й досі на орбіті",
  "srcOdqn14": "NASA Orbital Debris Quarterly News 18(1), січень 2014: маневр станції в січні 2012 року",
  "srcOdqn22": "NASA Orbital Debris Quarterly News 26(1), березень 2022: маневр станції 10 листопада 2021 року",
  "srcCelestrak": "CelesTrak, Chinese ASAT test: найімовірніший час події, 22:26:10 UTC",
  "srcSatcat": "Каталог супутників CelesTrak (SATCAT), прочитаний 2026-11-07: сьогоднішній підрахунок і орбіта кожного уламка",
  "srcWiki": "Вікіпедія, 2007 Chinese anti-satellite missile test: швидкість зближення"
};
// b200-c3-learn: end
// research train (ops): the Iridium-Cosmos Moment: begin -- copy/en.moments.iridium.js and its shelf card (forge #561), machine-drafted
COPY.momentShelf.cards['iridium-cosmos-2009'] = {
  "title": "2009: Iridium 33 і Космос-2251",
  "when": "від 10 лютого 2009 року до сьогодні",
  "blurb": "Робочий супутник телефонного зв’язку і відпрацьований російський супутник стикаються на висоті 789 км над Сибіром, і їхні 2 370 занесених до каталогу уламків стають двома хмарами навколо Землі."
};
COPY.momentStories['iridium-cosmos-2009'] = {
  "title": "2009: Iridium 33 і Космос-2251",
  "blurb": "Два супутники випадково зустрічаються на висоті 789 км над Сибіром, і кожен перетворюється на хмару уламків, що досі кружляє навколо Землі.",
  "chBefore": "Два супутники",
  "chClose": "Зближення",
  "chHit": "Зіткнення",
  "chRing": "Два кільця",
  "chDays": "Дні",
  "chFan": "Віялом",
  "chShell": "Через три роки",
  "chToday": "Сьогодні",
  "c1a": "10 лютого 2009 року, за чверть години до зіткнення. Iridium 33, робочий супутник телефонної мережі Iridium масою 556 кг, летить на північ над Арктикою на висоті близько 789 км.",
  "c1b": "Космос-2251, російський військовий супутник масою 900 кг, летить на південь орбітою з нахилом 74 градуси. Він вийшов з ладу в 1995 році й не мав двигуна, щоб відійти вбік.",
  "c2a": "Їхні шляхи перетинаються над півостровом Таймир у Сибіру. Розрахунок CelesTrak того дня передбачав, що вони розминуться на 584 м, і це було не найтісніше зближення в його списку.",
  "c2b": "Це форма родини Iridium у справжньому розмірі: корпус завдовжки 3,1 м і крила розмахом 9,4 м. Моделі Космосу-2251 тут немає; здалеку його показано міткою з кільцем.",
  "c3a": "16:55:59 UTC: вони зустрічаються майже під прямим кутом, зближуючись зі швидкістю близько 11,7 км/с, і обидва руйнуються.",
  "c4a": "Дві хмари, а не одна: уламки кожного супутника тримаються біля його власної орбіти, тож утворюються два кільця, що перетинаються там, де зустрілися супутники.",
  "c5a": "Вищому уламку потрібно більше часу на виток. Виток за витком кожна хмара розтягується вздовж своєї орбіти.",
  "c6a": "Сплюснутість Землі повертає площину кожної орбіти зі швидкістю, що залежить від висоти й нахилу. Уламки Космосу-2251 з нахилом 74 градуси розходяться віялом приблизно вчетверо швидше, ніж уламки полярного Iridium.",
  "c7a": "Станом на 22 червня 2012 року CelesTrak налічив 598 уламків Iridium 33, з них 93 вже впали, і 1 603 уламки Космосу-2251, з них 222 впали.",
  "c8a": "Сьогодні в каталозі 656 уламків Iridium 33 і 1 714 уламків Космосу-2251; 115 і 604 досі на орбіті, через понад сімнадцять років.",
  "c8b": "Числа виміряні. Картина — це модель: сьогоднішні вцілілі уламки на сьогоднішніх орбітах, розведені назад до моменту зіткнення.",
  "pathIridium": "Iridium 33 як коло на висоті 789 км (NASA ODQN 13(2)) з нахилом 86,4 градуса, курсом на північ (CelesTrak), через обрану нами точку на півострові Таймир; його справжня орбіта пролягала приблизно за 15 км від неї",
  "pathKosmos": "Космос-2251 як коло на тій самій висоті з нахилом 74,0 градуса, курсом на південь, через ту саму точку: вони зустрічаються під кутом 101,5 градуса зі швидкістю 11,55 км/с, близько до опублікованих 11,7",
  "cloudNote": "Уламки — це 115 уламків Iridium 33 і 604 уламки Космосу-2251, які ще є в каталозі, на тих орбітах, що він дає сьогодні, розведені з точки зіткнення моделлю (рух двох тіл і дрейф через сплюснутість Землі); уламки, що впали, не намальовано, а числа в підписах виміряні. У мить удару кожен уламок починає зі своєї сьогоднішньої найнижчої точки, тож кожна хмара починається короткою лінією, а не точкою: опір повітря з 2009 року опустив багато орбіт.",
  "drawnNote": "Ілюстрація: Iridium 33 показано формою родини Iridium (корпус перших супутників був інакшим), Космос-2251 — міткою з кільцем, а кожен уламок — точкою однакового розміру; саме зіткнення не намальовано.",
  "drawnNoteLamp": "Ілюстрація: зіткнення сталося в тіні Землі, тому Iridium 33 освітлено лампою, щоб його було видно; його показано формою родини Iridium (корпус перших супутників був інакшим), Космос-2251 — міткою з кільцем, а кожен уламок — точкою однакового розміру; саме зіткнення не намальовано.",
  "footMore": "Ще",
  "footLess": "Згорнути",
  "srcOdqn09": "NASA Orbital Debris Quarterly News 13(2), квітень 2009 року: зіткнення та його висота",
  "srcCelestrak": "CelesTrak, Iridium 33/Cosmos 2251 Collision: секунда, напрямок польоту кожного, маси, передбачена відстань, числа 2012 року",
  "srcJsr": "Jonathan’s Space Report 606: півострів Таймир, а також те, що Космос-2251 не працював з 1995 року й не мав двигуна",
  "srcSatcat": "Каталог супутників CelesTrak (SATCAT), прочитаний 2026-11-23: сьогоднішні числа й орбіта кожного уламка",
  "srcWiki": "Вікіпедія, зіткнення супутників 2009 року: швидкість зближення близько 11,7 км/с"
};
// research train (ops): the Iridium-Cosmos Moment: end
// b200-c2-deep: begin -- the 3D stars over deep time, the variable stars worth going out for, the black holes against the EHT's pictures and the cards in the trips' voice (copy/en.deep.js, forge #141, #142, #149, #151), machine-drafted
Object.assign(COPY, {
  "depthNote": { "modelled": "Глибина змодельована: виміряні лише відстані до зір." },
  "starDeep": {
    "moved": "Зорі {year}: кожна зміщена власним виміряним рухом (Hipparcos і Gaia, через HYG); продовжувати ці рухи прямо так довго — модель.",
    "hidden": "Зорі без виміряного руху так далеко від сьогоднішнього дня не малюються.",
    "noPluto": "Плутон і його супутники так далеко від сьогоднішнього дня не малюються: їхня ефемерида (astronomy-engine) має таблицю лише для 0–4000 років.",
    "selected": "{name} у цей час за {d} св. років від Сонця (модель); картка й підпис показують сьогоднішню відстань, {today}."
  },
  "varEvents": {
    "min": "{name} у мінімумі",
    "max": "{name} близько до найбільшого блиску",
    "minLine": "До {mag} зоряної величини, {alt}° над обрієм, напрям: {dir}.",
    "maxLine": "Близько {mag} зоряної величини, {alt}° над обрієм, напрям: {dir}.",
    "minClass": "Обчислено за виміряними мінімумами (Kreiner 2004) і продовжено за періодом: з точністю приблизно до чверті години.",
    "maxClass": "Модель за періодом і епохою з каталогу: максимуми міриди приходять на тижні раніше чи пізніше.",
    "aria": "{title}, {when}. {line}"
  },
  "holeCompare": {
    "fromEarth": "Вигляд із Землі",
    "fromEarthTitle": "Стати на лінію від діри до Землі, північ угорі, схід ліворуч, як друкують знімки EHT",
    "compare": "Порівняти зі знімком EHT",
    "compareTitle": "Показати знімок Event Horizon Telescope поруч із намальованою дірою, обидва із Землі, північ угорі",
    "hide": "Сховати знімок EHT",
    "caption": "EHT, {date}",
    "orient": "Північ угорі, схід ліворуч, як діра намальована зараз.",
    "credit": "Знімки: EHT Collaboration, CC BY 4.0.",
    "source": "Джерело",
    "alt": "Знімок {name} телескопом Event Horizon Telescope, {date}: помаранчеве кільце світла навколо темного центру.",
    "brightest": "Із Землі, коли північ угорі, намальоване кільце найяскравіше під позиційним кутом близько {ours}° (виміряно на малюнку); знімок EHT від {date} найяскравіший близько {theirs}°.",
    "approx": {
      "m87-star": "Збігається: нахил (17° до променя зору) і кут джета на небі (288°) виміряні (Walker et al. 2018), а з потоком, що обертається за годинниковою стрілкою (EHT 2019, стаття V), сторона, що наближається, підсилена своїм рухом, опиняється на півдні. У лінійній яскравості по кільцю наша яскрава сторона приблизно в 2,5 раза яскравіша за слабку (2,1 за розмиття до 20 мкс дуги, як в EHT); у них 2,7 у 2017 році й 4,2 у 2018-му, тож наша збігається з 2017-м. Наближено: світло трасується як навколо діри, що не обертається, а газ — тонкий диск на колових орбітах, а не гарячий товстий потік моделей EHT. Їхня яскрава пляма зсунулася приблизно на 30° за рік; наша не рухається.",
      "sgr-a-star": "Збігається: вигляд під 30° до осі, як у найкращих моделей статті V EHT 2022, обертання за годинниковою стрілкою, як у спалахів, побачених GRAVITY. Обрано: куди вісь дивиться на небі — цього ніхто не виміряв; її повернуто так, щоб яскравіша сторона припала туди, де знімок EHT найяскравіший. Наближено: світло трасується навколо діри, що не обертається, і тонкого диска; знімок EHT — середнє за ніч потоку, що змінюється за хвилини, і його три яскраві вузли не всі справжні, кажуть його автори. Наша яскрава сторона приблизно вп’ятеро яскравіша за слабку (4,5 за розмиття до 20 мкс дуги), у них 1,7: під кутом 30° колові орбіти підсилюють ближню сторону значно більше, ніж показує середнє EHT за ніч."
    }
  },
  "cardVoice": {
    "readTitle": "Прочитати картку вголос: цитата з Вікіпедії синтетичним голосом подорожей",
    "credit": "Голос: Kokoro-82M (af_heart), синтетичний голос, Apache-2.0; слова — з Вікіпедії (CC BY-SA 4.0)."
  }
});
// b200-c2-deep: end

// b200-s1-fixes: begin -- the long mission clock's units (copy/en.moments.js momentPlayer metYears, metDays), machine-drafted
COPY.momentPlayer.metYears = "{y} р. {d} дн.";
COPY.momentPlayer.metDays = "{d} дн.";
COPY.truth.exoPacked = "наша стиснута копія від {date}"; // forge #88: which list an exoplanet came from
COPY.truth.exoLive = "список Архіву, прочитаний {date}";
// The deep-sky catalogue's type phrases (data/dso.json `typeText`), lowercased, in this language: the card's lead and its
// "What it is" row read them through RULES.typeWords; a phrase not here stays English, which is data.
const S1_TYPES = {"pre-planetary nebula": "протопланетарна туманність", "two-lobed nebula of dust and gas": "дволопатева туманність із пилу й газу", "globular cluster": "кулясте скупчення", "open cluster": "розсіяне скупчення", "dwarf spheroidal galaxy": "карликова сфероїдальна галактика", "wave of gas clouds in our galaxy": "хвиля газових хмар у Чумацькому Шляху", "ring galaxy": "кільцева галактика", "spiral galaxy": "спіральна галактика", "emission nebula": "емісійна туманність", "planetary nebula": "планетарна туманність", "dwarf irregular galaxy": "карликова неправильна галактика", "barred spiral galaxy": "спіральна галактика з перемичкою", "elliptical galaxy": "еліптична галактика", "lenticular galaxy": "лінзоподібна галактика", "h ii region nebula with cluster": "область H II зі скупченням", "dwarf elliptical galaxy": "карликова еліптична галактика", "h ii region nebula": "область H II", "barred irregular galaxy": "неправильна галактика з перемичкою", "ultra-faint dwarf galaxy": "надтьмяна карликова галактика", "dark nebula": "темна туманність", "young open cluster in an emission nebula": "молоде розсіяне скупчення в емісійній туманності", "supernova remnant": "залишок наднової", "pulsar wind nebula": "туманність пульсарного вітру", "nebula with cluster": "туманність зі скупченням", "milky way star cloud": "зоряна хмара Чумацького Шляху", "optical double": "оптична подвійна", "asterism": "астеризм", "diffuse nebula": "дифузна туманність", "starburst galaxy": "галактика зі спалахом зореутворення", "dwarf irregular starburst galaxy": "карликова неправильна галактика зі спалахом зореутворення", "transition dwarf galaxy, part irregular, part spheroidal": "перехідна карликова галактика, частково неправильна, частково сфероїдальна", "barred irregular galaxy, seen edge-on": "неправильна галактика з перемичкою, видима з ребра", "ultra-faint dwarf galaxy, or perhaps a star cluster": "надтьмяна карликова галактика або, можливо, зоряне скупчення", "transition dwarf galaxy, part spheroidal, part irregular": "перехідна карликова галактика, частково сфероїдальна, частково неправильна", "spiral galaxy, seen nearly edge-on and bursting with new stars": "спіральна галактика, видима майже з ребра, повна нових зір", "peculiar galaxy with a giant black hole firing radio jets": "пекулярна галактика з гігантською чорною дірою, що викидає радіострумені", "pair of open clusters": "пара розсіяних скупчень", "spiral galaxy seen exactly edge-on": "спіральна галактика, видима точно з ребра", "reflection nebula": "відбивна туманність", "reflection and emission nebula": "відбивна й емісійна туманність", "spiral galaxy seen edge-on": "спіральна галактика, видима з ребра", "barred spiral galaxy seen edge-on": "спіральна галактика з перемичкою, видима з ребра", "spiral galaxy seen face-on": "спіральна галактика, видима пласко", "barred spiral galaxy seen nearly edge-on": "спіральна галактика з перемичкою, видима майже з ребра", "pair of colliding galaxies": "пара галактик, що зіштовхуються", "cavity in the interstellar medium": "порожнина в міжзоряному середовищі", "light echo round an erupted star": "світлове відлуння навколо зорі, що спалахнула"};
const S1_PLACES = [[" in the large magellanic cloud", " у Великій Магеллановій Хмарі"], [" in the small magellanic cloud", " у Малій Магеллановій Хмарі"], [" in the milky way", " у Чумацькому Шляху"], [" in the local group", " у Місцевій групі"]];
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
    "unnamed": "Безіменна зоря (AT-HYG {n})",
    "cite": "AT-HYG v4.0 (CC BY-SA 4.0, David Nash): положення і блиск із Tycho-2, відстань із {dist}",
    "from": {
      "gaia-dr3": "Gaia DR3",
      "gaia-dr2": "Gaia DR2",
      "hipparcos": "Hipparcos",
      "gliese": "каталогу Глізе",
      "other": "старішого каталогу"
    },
    "error": "Відстань точна приблизно до ±{pct} % (паралакс, поділений на похибку, близько {poe}): змодельовано за типовою похибкою місії за такого блиску ({mas} мілісекунди дуги), бо в AT-HYG немає власної похибки цієї зорі",
    "noError": "AT-HYG не дає похибки для цієї відстані",
    "guess": "Ця відстань — здогад: далі 3 кпк (близько 10 000 світлових років) паралакс становить кілька десятих мілісекунди дуги, а власної похибки зорі в AT-HYG немає: він зберігає лише паралакси, більші за свою похибку",
    "lineHyg": "Зорі в 3D: 109 389 із HYG.",
    "lineAthyg": "Зорі в 3D: 109 389 із HYG і {n} млн із AT-HYG, що завантажуються довкола камери на щаблі драбини (до {k} млн одночасно) й малюються до {lim} зоряної величини від камери, слабші, ніж бачить око, поступово згасаючи.",
    "shell": "На сцені світу зорі в 3D — лише з HYG: {n} зір AT-HYG, яскравіших за 7,5 зоряної величини, якщо дивитися від Сонця, там не малюються.",
    "why": {
      "low": "Низька якість малює лише HYG.",
      "latched": "Частота кадрів була низькою: лише HYG.",
      "saver": "Економія трафіку: лише HYG.",
      "none": ""
    },
    "gaiaHeld": "Gaia DR3 — не рівень: ЄКА дозволяє дані свого архіву лише для некомерційного використання (CC BY-NC 3.0 IGO).",
    "farTime": "Зорі AT-HYG малюються лише на сьогоднішню дату: вигляд далекого часу використовує лише HYG."
  }
});
// b200-f10-stars3d: end
// b200-s4a-look: begin -- how a world is drawn (its card's note), the Earth in a card's breadcrumb and our missions' event titles in the date field (copy/en.js worldView, sky.bodies; copy/en.find.js dateJump.eventTitles; 2.0.0 look finding 8) and what a tap no figure of another sky reaches says (copy/en.later.js skyLore; finding 10), machine-drafted
COPY.worldView.nearer = "{name} намальовано в справжньому напрямку, але ближче й більшим, ніж насправді, щоб його було легко знайти.";
COPY.worldView.asIs = "{name} намальовано там, де воно є, у справжньому розмірі.";
COPY.sky.bodies.earth = "Земля";
COPY.dateJump.eventTitles = {
  "Into orbit round Mars": "На орбіту навколо Марса",
  "Into orbit round Venus": "На орбіту навколо Венери",
  "Radar mapping begins": "Початок радарного картографування",
  "Aerobraking": "Аерогальмування",
  "First flyby of Venus": "Перший проліт повз Венеру",
  "Second flyby of Venus": "Другий проліт повз Венеру",
  "First flyby of Mercury": "Перший проліт повз Меркурій",
  "Second flyby of Mercury": "Другий проліт повз Меркурій",
  "Third flyby of Mercury": "Третій проліт повз Меркурій",
  "Into orbit round Mercury": "На орбіту навколо Меркурія",
  "Down on Mercury": "Падіння на Меркурій",
  "Over the Sun's south pole": "Над південним полюсом Сонця",
  "Over the Sun's north pole": "Над північним полюсом Сонця",
  "Contact lost": "Зв’язок втрачено",
  "Past asteroid Braille": "Повз астероїд Брайль",
  "Past comet Borrelly": "Повз комету Борреллі",
  "Switched off": "Вимкнено",
  "Down on the Moon": "Падіння на Місяць",
  "Leaves the Moon": "Залишає Місяць",
  "Mission ended": "Місію завершено",
  "Launch": "Запуск",
  "Closest to Jupiter": "Найближче до Юпітера",
  "Closest to Saturn": "Найближче до Сатурна",
  "The Pale Blue Dot": "Блідо-блакитна цятка",
  "The most distant thing we made": "Найдальше, що ми зробили",
  "The termination shock": "Ударна хвиля",
  "Into interstellar space": "У міжзоряний простір",
  "Closest to Uranus": "Найближче до Урана",
  "Closest to Neptune": "Найближче до Нептуна",
  "Jupiter's push": "Поштовх від Юпітера",
  "Saturn's orbit": "Орбіта Сатурна",
  "Closest to Pluto": "Найближче до Плутона",
  "Arrokoth": "Аррокот",
  "The first full-colour pictures": "Перші кольорові знімки",
  "The first big batch of data": "Перша велика порція даних",
  "Back past Earth": "Знову повз Землю",
  "Into orbit round Jupiter": "На орбіту навколо Юпітера",
  "Past Venus": "Повз Венеру",
  "Past Venus again": "Знову повз Венеру",
  "Past Jupiter": "Повз Юпітер",
  "Arrival at Saturn": "Прибуття до Сатурна",
  "Huygens let go": "Відокремлення Huygens",
  "Huygens lands on Titan": "Huygens сідає на Титан",
  "Earth, seen from Saturn": "Земля, видима із Сатурна",
  "The Grand Finale begins": "Починається «Великий фінал»",
  "Into Saturn": "У Сатурн",
  "Out of the shuttle": "Із шатла",
  "The first asteroid visit": "Перші відвідини астероїда",
  "Past Earth a second time": "Повз Землю вдруге",
  "Ida and its moon": "Іда та її супутник",
  "Into Jupiter": "У Юпітер",
  "Past Mars": "Повз Марс",
  "Into orbit round Vesta": "На орбіту навколо Вести",
  "Leaving Vesta": "Прощання з Вестою",
  "Into orbit round Ceres": "На орбіту навколо Церери",
  "The last contact": "Останній зв’язок",
  "Into the asteroid belt": "У пояс астероїдів",
  "Past the farthest planet": "Далі за найдальшу планету",
  "The last signal": "Останній сигнал",
  "The first craft at Saturn": "Перший апарат біля Сатурна",
  "Past the orbit of Neptune": "За орбітою Нептуна",
  "Arrival at L2": "Прибуття в L2",
  "The first pictures": "Перші знімки",
  "Into orbit round the Moon": "На орбіту навколо Місяця",
  "The Eagle has landed": "Eagle сів",
  "One small step": "Один маленький крок",
  "Leaving the Moon": "Зліт із Місяця",
  "Splashdown": "Приводнення",
  "Apollo 8 leaves for the Moon": "Apollo 8 летить до Місяця",
  "Apollo 11 leaves for the Moon": "Apollo 11 летить до Місяця",
  "Apollo 17, at night": "Apollo 17, уночі",
  "Flying again": "Знову в польоті",
  "Hubble goes up": "Hubble вирушає",
  "The last Shuttle from 39B": "Останній шатл із 39B",
  "Past Mathilde": "Повз Матильду",
  "A first pass of Eros": "Перший проліт біля Ероса",
  "Into orbit round Eros": "На орбіту навколо Ероса",
  "Down on Eros": "Посадка на Ерос",
  "Through the coma of Wild 2": "Крізь кому Вільда 2",
  "The capsule lands": "Капсула сідає",
  "Past Tempel 1": "Повз Темпеля 1",
  "The impact": "Удар",
  "Earth and Moon flyby": "Проліт повз Землю та Місяць",
  "Past Hartley 2": "Повз Гартлі 2",
  "The course correction": "Корекція курсу",
  "Let go": "Відокремлення",
  "Europa and Io, on the way in": "Європа та Іо дорогою",
  "Into Jupiter’s air": "В атмосферу Юпітера",
  "Landing in Jezero": "Посадка в Єзеро",
  "The first flight": "Перший політ",
  "The first rock core": "Перший керн породи",
  "Two become one": "Двоє стають одним",
  "People move in": "Люди вселяються",
  "The last shuttle sets off": "Останній шатл вирушає",
  "Discovered": "Відкрито",
  "Past Earth": "Повз Землю",
};
// 2.0.0 look finding 10: a tap no figure of another people's sky reaches (copy/en.later.js skyLore)
COPY.skyLore.notHereTitle = "Тут немає фігури неба: {culture}";
COPY.skyLore.notHere = "Там, де ви натиснули, не намальовано жодної фігури неба ({culture}). Найближча — {name}, за {deg}°.";
COPY.skyLore.notHereNone = "Там, де ви натиснули, не намальовано жодної фігури неба ({culture}).";
COPY.skyLore.nearest = "Історія: {name}";
// b200-s4a-look: end

// redesign 2026-11-10: begin -- machine-drafted: the Games link of the explore panel (copy/en.js games), the rail's
// email updates (rail.subscribe), their popover and the row under Coming up (copy/en.subscribe.js emailUpdates;
// comingUp is the old subscribe.heading, moved)
COPY.rail.subscribe = "Новини поштою";
COPY.rail.coffee = "Пригостіть нас кавою";
COPY.rail.coffeeLabel = "Підтримати Space Radar на Buy Me a Coffee";
COPY.games = {"label": "Ігри", "title": "Космічні ігри команди Space Radar (відкриються в новій вкладці)", "href": "https://games.spaceradar.ai/"};
COPY.emailUpdates = {
  "title": "Безкоштовні новини поштою",
  "text": "Оберіть, про що хочете дізнаватися. Нічого не надійде, доки ви не підтвердите.",
  "pick": "Оберіть хоча б одну",
  "news": "Новини Space Radar",
  "journal": "Журнал",
  "games": "Космічні ігри",
  "sky": "Небесні події",
  "models": "Моделі Space Radar",
  "video": "Відео Space Radar",
  "email": "Адреса пошти",
  "placeholder": "you@example.org",
  "button": "Підписатися",
  "sending": "Надсилаємо…",
  "retry": "Спробувати ще",
  "check": "Перевірте пошту: ми надіслали посилання на {email}. Нічого не надійде, доки ви його не відкриєте.",
  "invalidEmail": "Ця адреса виглядає неправильно.",
  "rateLimited": "Забагато спроб звідси. Спробуйте за кілька хвилин.",
  "busy": "Сьогодні дуже багато підписок. Спробуйте завтра.",
  "sendFailed": "Не вдалося надіслати лист. Спробуйте пізніше.",
  "invalidLists": "Оберіть хоча б один список.",
  "other": "Щось пішло не так. Спробуйте ще.",
  "unreachable": "Не вдалося зв’язатися з сервером.",
  "privacy": "Ми зберігаємо вашу адресу й обрані списки, більше нічого. Без пікселів стеження і підмінених посилань. У кожному листі є відписка в один клік.",
  "privacyLink": "Конфіденційність",
  "honeypot": "Залиште порожнім",
  "close": "Закрити",
  "comingUp": "Надсилайте мені, що буде найближчим часом",
  "skyButton": "Отримувати небесні події"
};
// redesign 2026-11-10: end

// internal #442: begin -- the seven sections the checker did not count (it read a hand-kept list of English files): moon cards, nebula and Carina/SMC texts, confidence, share views and presets
COPY.klass.moon = "Місяць";
COPY.klassFar.candidate = "Кандидат у карликові планети";
COPY.templates.asteroid.leadCandidate = "{name} — великий об’єкт за орбітою Нептуна, який може бути карликовою планетою; МАС ще не ухвалила рішення";
COPY.momentStories["curiosity-edl"] = {
  "title": "Curiosity: сім хвилин до Марса",
  "blurb": "6 серпня 2012 року: Mars Science Laboratory від верхньої межі марсіанської атмосфери до кратера Гейла: теплозахисний екран, парашут, ракетний ранець і небесний кран за годинником самого JPL.",
  "chEntry": "Атмосфера",
  "chHeat": "Пік нагріву",
  "chChute": "Парашут",
  "chPowered": "Гальмування двигунами",
  "chCrane": "Небесний кран",
  "chLanded": "Торкання ґрунту",
  "ready": "Марс, за 30 с до атмосфери. Крейсерський ступінь відокремився десять хвилин тому; Curiosity летить усередині аероболонки, теплозахисним екраном уперед, зі швидкістю близько 5.9 км/с. Годинник: секунди від входу, 05:10:45.7 UTC 6 серпня 2012 року.",
  "entry": "Вхід, 05:10:45.7 UTC: на висоті 131 км над поверхнею місця посадки (цифра NASA; точка входу лежить далеко вгорі за течією від місця), зі швидкістю 5.9 км/с. Апарат летить під кутом, з певною підіймальною силою, щоб ним можна було керувати.",
  "guided": "Невеликі двигуни на задній оболонці повертають підіймальну силу у S-подібних кривих, щоб сісти в ціль (не намальовано). Понад дев’ять десятих гальмування до парашута виконує повітря.",
  "heating": "Близько 80-ї секунди: пік нагріву, близько 2 100 °C на лицьовій стороні екрана. Пік уповільнення настає приблизно через десять секунд; у цій реконструкції він становить близько 9.6 g.",
  "slow": "Світіння згасає, коли повітря густішає і швидкість падає. За дев’ять хвилин до входу апарат скинув два вольфрамові блоки по 75 кг, щоб зсунути центр мас з осі для польоту з підіймальною силою (не намальовано).",
  "weights": "Близько за 20 с до парашута скидається останній баласт: шість блоків по 25 кг, щоб повернути вагу на вісь для спуску під куполом (не намальовано).",
  "chute": "259.2 с, 05:15:04.9 UTC: відкривається парашут на висоті 11 км і швидкості близько 405 м/с: купол діаметром близько 16 м на 80 стропах довжиною понад 50 м кожна. Його намальовано в кольорах реального польоту.",
  "shield": "278.9 с, 05:15:24.6 UTC: теплозахисний екран відокремлюється на висоті близько 8 км зі швидкістю 125 м/с і відлітає. Камера спуску ровера починає знімати поверхню, а радар ступеня — вимірювати її.",
  "radar": "Під парашутом ровер висить усередині задньої оболонки, підігнутий під ракетний ранець. Радар вимірює висоту і швидкість; бортовий комп’ютер чекає моменту, щоб від’єднатися.",
  "backshell": "Близько через 80 с після екрана, на висоті близько 1.6 км і зі швидкістю 80 м/с, задня оболонка відпускає ровер і його ракетний ранець. Запалюються всі вісім посадкових двигунів, по 400–3 100 Н кожен.",
  "divert": "Ступінь спуску відходить убік і робить маневр на 300 м, щоб триматися подалі від задньої оболонки та парашута, які дрейфують далі (їхнє падіння тут умовне). Він сповільнюється до 0.75 м/с.",
  "skycrane": "412.9 с, 05:17:38.6 UTC: приблизно на висоті 20 м ровер відпускає ступінь, і чотири з її восьми двигунів вимикаються. Ступінь опускає його на тросі завдовжки 7.6 м із трьох стропів; колеса розкриваються.",
  "touchdown": "431.6 с, 05:17:57.3 UTC: торкання ґрунту приблизно зі швидкістю 0.75 м/с у кратері Гейла, за 2.4 км від центру цільового еліпса. Сім хвилин і одинадцять секунд після входу в атмосферу.",
  "cut": "Ровер чекає дві секунди, відчуваючи вагу на колесах, потім спрацьовують піропатрони, що перерізають троси. Ступінь виходить на повну потужність.",
  "flyaway": "Ступінь відлітає і падає приблизно за 650 м, щоб не впасти на ровер (її шлях тут умовний).",
  "earth": "Сигнал ішов до Землі 13 хв 48 с: 05:31:45.4 UTC, 22:31 за Пасаденою. «Торкання підтверджено. Ми в безпеці на Марсі!» (Аллен Чен, JPL).",
  "pathEdl": "опубліковані моменти подій, висоти та швидкості, з’єднані точковою масою, підігнаною під них; курс за компасом — наш",
  "pathDescent": "опубліковані швидкості й моменти часу, останні 135 м ступеня та небесний кран, з’єднані між собою; відліт ступеня умовний",
  "pathBackshell": "наш: задня оболонка та її парашут дрейфують і падають; їхньої траєкторії в прочитаному матеріалі не опубліковано",
  "pathRover": "моменти JPL і 20 м та 0.75 м/с від NASA, трос розмотується протягом 18.7 с між ними",
  "srcJpl": "JPL, «Timeline of Major Mission Events During Curiosity's Landing» (моменти входу, парашута, теплозахисного екрана, відокремлення ровера та торкання ґрунту)",
  "srcKit": "NASA, Mars Science Laboratory Landing press kit, липень 2012 (вхід на висоті 131 км зі швидкістю 5.9 км/с, висоти та швидкості парашута, екрана й задньої оболонки; суспільне надбання)",
  "srcPowered": "Sell та ін., «Powered Flight Design and Reconstructed Performance Summary for the Mars Science Laboratory Mission», AAS 13-424 (маневр на 300 м)",
  "srcWiki": "Mars Science Laboratory, Вікіпедія (парашут, трос, двигуни, падіння ступеня)"
};
COPY.momentStories["new-horizons-pluto"] = {
  "title": "New Horizons біля Плутона",
  "blurb": "14 липня 2015 року: перший візит до Плутона, від шести годин до проходу зі швидкістю 13.8 км/с, за траєкторією самого JPL: Плутон і Харон дисками, півмісяць позаду.",
  "chApproach": "Наближення",
  "chClosest": "Найближче зближення",
  "chAway": "Погляд назад",
  "chCharon": "Харон",
  "ready": "05:48 UTC, за шість годин: за 300 000 км від Плутона, після понад дев’яти років і 3 мільярдів миль (NASA). Плутон і Харон ще точки. Годинник відраховує секунди від найближчого зближення за траєкторією Horizons JPL, 11:48:29 UT.",
  "approach": "Плутон має близько 2 380 км у поперечнику, Харон — близько 1 210 км; вони обертаються одне навколо одного кожні 6.4 доби. У цьому відтворенні Харон стоїть над довготою 0 екватора Плутона, на відстані 19 591 км, там, де обидва обертаються одним боком один до одного (наш малюнок).",
  "last": "Зонд сам собі господар: більшу частину дня він спрямовує прилади на Плутон і не має зв’язку з керуванням місією (NASA). Його освітлює сонячний бік, він прямує до лінії, де на Плутоні закінчується день.",
  "closest": "Найближче зближення з Плутоном: 12 490 км над поверхнею, зі швидкістю 13.78 км/с за траєкторією JPL о 11:48:29 UT. Графік NASA дає близько 7:49 EDT, 11:49:57 UTC, на висоті 12 500 км і зі швидкістю 30 800 миль на годину; 88 с між двома годинниками тут не узгоджено.",
  "pluto": "Зонд зараз летить над нічним боком Плутона: близько п’яти хвилин тому він перетнув лінію між днем і ніччю і дивиться назад на освітлену планету. Проти світла серпанок Плутона світився б (не намальовано: малюється лише край планети).",
  "away": "Позаду Плутон — півмісяць, який тоншає в міру віддалення зонда. До Землі 4.77 мільярда км, 4 години 25 хвилин радіозв’язком (наш розрахунок за положеннями планет).",
  "charon": "Близько через 14 хвилин після Плутона — Харон: на відстані менш як 28 860 км (NASA). У цьому відтворенні він найближчий о 12:02:36 UT, тобто секунда Плутона за JPL плюс 14 хв 7 с; Вікіпедія дає 12:02:22.",
  "clock": "Те, що зонд бачить зараз, доходить до Землі на 4 години 25 хвилин пізніше, а відповідь так само йшла б назад: керувати ним із Землі було б неможливо.",
  "home": "Близько 00:53 UTC 15 липня (20:53 EDT 14-го) прийшов сигнал «phone home»: New Horizons пережив проліт і був у порядку (журнал Astronomy, за даними NASA).",
  "pathFlyby": "Траєкторія зонда відносно Плутона за файлом Horizons JPL, яким володіє цей сайт; його орієнтацію намальовано носом уперед, і вона наша",
  "srcTimetable": "Графік зустрічі 14 липня 2015 року, опублікований NASA: «Pluto's time to shine just hours away» (найближче зближення, 30 800 миль на годину, Харон через 14 хвилин)",
  "srcHorizons": "JPL Horizons, зонд -98 відносно Плутона (траєкторія: швидкість зміни відстані змінює знак між 11:48 і 11:49 UT), і файл цього сайту",
  "srcWiki": "New Horizons, Вікіпедія (найближче зближення з Хароном, 12:02:22 UTC)",
  "srcPhone": "«Phoning home from Pluto», журнал Astronomy (сигнал о 20:53 EDT)"
};
Object.assign(COPY, {
  "deepCarina": {
    "card": {
      "carina": "Світло взято з фотографії ESO, форму відтворено за працями Сміта та ін. (2000) і Сміта та Брукса (2008): порожнина з двох часток, видута його скупченнями, світла стінка за Ета Кіля та темна V-подібна смуга пилу попереду. Ще не перевірено астрономом."
    },
    "rows": {
      "dso-carina-nebula": [
        [
          "Її форма в глибину",
          "Відтворено. У найбільшому масштабі туманність — порожнина з двох часток завширшки близько 40 парсеків, витягнута вздовж осі, перпендикулярної до площини Чумацького Шляху. Світіння намальовано на дальній стінці порожнини; глибину кожної частки не виміряно."
        ],
        [
          "Попереду",
          "Темна V-подібна смуга — пил і молекулярний газ перед світним газом, як це спостерігається. Наскільки далеко попереду, не виміряно: її намальовано на 20 світлових років перед скупченнями."
        ],
        [
          "Її зорі",
          "Ета Кіля та чотирнадцять її найяскравіших гарячих зір на виміряних місцях; їхню глибину не виміряно, тому вони стоять в одній площині. Скупчення Trumpler 14 і 16 — засіяна вибірка їхніх зір."
        ],
        [
          "Перевірка",
          "Цю модель ще не перевірив астроном."
        ]
      ]
    },
    "how": "Інфрачервоні знімки всієї туманності показують одну структуру: міхур із двома частками, видутими з площини Чумацького Шляху скупченнями на його талії (Сміт та ін., 2000). Ета Кіля всередині: її світло відбивається крізь Keyhole, а пил навколо неї приховує світний газ за нею, але не перед нею."
  },
  "deepSmc": {
    "card": {
      "smc": "Цю модель побудовано за її фотографією та підрахунками власних зір Gaia, з глибиною вздовж нашої лінії зору, виміряною за її пульсуючими цефеїдами та старими червоними гігантами (Ripepi та ін., 2017; Scowcroft та ін., 2016; Tatton та ін., 2021). Ще не перевірено астрономом."
    },
    "rows": {
      "dso-smc": [
        [
          "Її форма в глибину",
          "Це не плоский диск: її молоді зорі простягаються більш як на 25 000 парсеків уздовж нашої лінії зору, північно-східний кінець найближчий до нас, а старі зорі лежать поблизу площини, нахиленої приблизно на 40°. Виміряно як тенденції; глибина кожної намальованої зорі — модель, а не вимірювання."
        ],
        [
          "Навколо неї",
          "Магеллановий Міст і Потік: водневий газ, витягнутий із Хмар, картований за його радіосвітінням (HI4PI). Ні око, ні камера його не бачать, тому його намальовано слабко, у хибних кольорах. Де він лежить уздовж нашої лінії зору, — модель: закріплений лише його кінець біля Хмар."
        ],
        [
          "Перевірка",
          "Цю модель ще не перевірив астроном."
        ]
      ]
    },
    "how": "Астрономи виміряли відстані до сотень її цефеїд — зір, за пульсаціями яких видно, наскільки вони яскраві. Вони вишикувані в смугу довжиною понад 25 000 парсеків, спрямовану майже на нас, північно-східним кінцем ближче: Мала Хмара розриває Велику (Ripepi та ін., 2017)."
  },
  "moonCard": {
    "lead": "{name} — супутник {planet}",
    "leadBackwards": "{name} — супутник {planet}, що обертається в напрямку, протилежному руху {planet} навколо Сонця (зворотний рух)",
    "leadFar": "{name} — супутник {parent}",
    "leadFarKnown": "{name} — супутник {parent}, відкритий у {year} році",
    "leadAsteroid": "{name} — супутник астероїда {parent}",
    "leadAsteroidKnown": "{name} — супутник астероїда {parent}, відкритий у {year} році",
    "leadFarWorld": "{name} — супутник далекого тіла {parent}",
    "across": "близько {n} км у поперечнику",
    "acrossRange": "близько {lo}–{hi} км у поперечнику",
    "acrossAtMost": "менше {n} км у поперечнику",
    "lap": "повний оберт займає {n}",
    "lapDays": "{n} діб",
    "lapYears": "{n} років",
    "lapHours": "{n} год",
    "distance": "в середньому {n} км від центру {planet}",
    "found": "відкритий у {year} році",
    "size": "його розмір не виміряно",
    "clsIllustrative": "орбіта за ефемеридою JPL, положення на ній умовне",
    "rows": {
      "orbits": "Обертається навколо",
      "lap": "Один оберт",
      "mean": "Середня відстань від центру {planet}",
      "shape": "Форма орбіти",
      "across": "Поперечник",
      "found": "Відкрито",
      "designation": "Попереднє позначення",
      "place": "Його положення на орбіті",
      "moonOf": "Супутник",
      "separation": "Середня відстань до свого головного тіла",
      "reported": "Повідомлено",
      "lapKnown": "Один оберт, за повідомленням"
    },
    "values": {
      "km": "{n} км",
      "days": "{n} діб",
      "years": "{n} років",
      "hours": "{n} год",
      "shapeNear": "майже коло (ексцентриситет {e})",
      "shape": "еліпс (ексцентриситет {e})",
      "shapeLong": "витягнутий еліпс (ексцентриситет {e})",
      "acrossMeasured": "{n} км",
      "acrossRange": "від {lo} до {hi} км",
      "acrossAtMost": "менше {n} км",
      "acrossNone": "не виміряно",
      "foundBy": "{year}, {by}",
      "foundYear": "{year}",
      "placeGood": "залишався в межах {deg}° від положення JPL у {n} перевірених супутників його типу через десять і двадцять два місяці після {epoch}",
      "placeLost": "невідомо: супутники його типу відхилялися від положення JPL до {deg}° протягом року після {epoch}",
      "placeUnchecked": "невідомо: у JPL зараз немає його положення",
      "sameAsParent": "намальовано біля головного тіла: JPL не наводить орбіти навколо нього",
      "backwards": "проти руху планети навколо Сонця (зворотний рух)",
      "forwards": "за рухом планети навколо Сонця"
    },
    "orbitKnown": "орбіта — за даними JPL на {epoch}, з ефемериди супутників, і супутник рухається нею з середнім періодом JPL; супутники такого типу (оберт 100 діб і більше, орбіта, яку Сонце слабо викривляє) перевірялися за JPL {days}, {n} з них, і жоден не відхилявся від положення JPL більш як на {deg}°",
    "orbitKnownLost": "орбіта — за даними JPL на {epoch}, з ефемериди супутників, і вона справжня; рухаючись із середнім періодом JPL, супутники такого типу (швидкий оберт або орбіта, яку Сонце сильно викривляє) відхилялися до {deg}° від положення JPL протягом року, тож де саме цей супутник на орбіті, нам невідомо, а позначка на ній умовна",
    "orbitKnownUnchecked": "орбіта — середня орбіта JPL на {epoch}, бо в JPL немає положення цього супутника на 1 січня 2026 року; супутник рухається нею з середнім періодом JPL; перевірити нічого не вдалося, тож його місце на орбіті умовне",
    "orbitFar": "розмір, форма й оберт орбіти взяті з наведеної нижче статті; її нахил і положення супутника на ній нам невідомі, тож кільце намальовано плоским в екліптиці, а позначка на ньому умовна",
    "orbitFarTilted": "розмір, форма, оберт і нахил орбіти взяті з наведеної нижче статті; положення супутника на ній нам невідоме, тож позначка умовна",
    "orbitFull": "орбіта та положення супутника на ній взяті з наведеної нижче статті, датованої {epoch}; чим далі годинник від цього дня, тим менш надійне положення",
    "atParent": "у JPL немає орбіти цього супутника навколо {parent}: його намальовано на місці {parent}, а відстань до {parent} не малюється",
    "drawn": "намальовано точкою на його орбіті: ніхто не фотографував його форму, тож її не малюють",
    "drawnBig": "намальовано точкою на його орбіті: його розмір виміряно, а форму ні, тож її не малюють",
    "candidate": "{name} — великий об’єкт за орбітою Нептуна, який може бути карликовою планетою; МАС ще не ухвалила рішення",
    "candidateWhy": "Розмір: {src}.",
    "sourceMoons": "NASA/JPL Solar System Dynamics, середні елементи супутників планет і обставини відкриття (ssd.jpl.nasa.gov/sats), прочитано {read}; орбіта на {epoch} за JPL Horizons",
    "sourceCompanion": "NASA/JPL Small-Body Database, супутники {parent} (ssd-api.jpl.nasa.gov/sbdb.api), прочитано {read}",
    "sourceFar": "{ref}; прочитано за статтею Вікіпедії про {name} (CC BY-SA 4.0) {read}",
    "sourceBody": "NASA/JPL Small-Body Database, {name} (орбіту розв’язано {solution}), прочитано {read}",
    "layerMoons": "Усі супутники Юпітера, Сатурна, Урана, Нептуна і Плутона, яких карта не мала в записах, кожен на своїй орбіті на 1 січня 2026 року.",
    "layerCompanions": "Супутники астероїдів і далеких тіл, серед них супутники карликових планет, і великі об’єкти за орбітою Нептуна, які можуть бути карликовими планетами."
  },
  "deepNebulae": {
    "card": {
      "m8": "Світло — з фотографії (ESO); форму відтворено: світний газ на ближній стороні темної хмари, Пісочний годинник навколо Herschel 36, темна смуга попереду і скупчення NGC 6530 перед нею (за Tothill та ін., 2008). Ще не перевірено астрономом.",
      "m20": "Світло — з фотографії (Обсерваторія Рубіна); форму відтворено: молодий міхур світного газу навколо його O-зорі, розрізаний трьома темними смугами попереду, у синьому світлі, яке його зорі розсіюють від навколишнього пилу (за Lefloch та Cernicharo, 2000). Ще не перевірено астрономом.",
      "m16": "Світло — з фотографії (ESO); форму відтворено: порожнина, яку скупчення NGC 6611 видуло в своїй хмарі, її світла дальня стінка і Стовпи Творіння попереду, з вершинами, спрямованими до скупчення (за Hester та ін., 1996, і McLeod та ін., 2015). Ще не перевірено астрономом.",
      "m17": "Світло — з фотографії (ESO); форму відтворено: світний газ на краю гігантської темної хмари, її яскрава перемичка — фронт, видний майже з ребра (за Pellegrini та ін., 2007). Ще не перевірено астрономом.",
      "rosette": "Світло — з фотографії (NOIRLab); форму відтворено: товстий кільцевий шар світного газу навколо порожнини, яку вітри скупчення NGC 2244 видули в тонкій, листоподібній хмарі (за Wareing та ін., 2018). Ще не перевірено астрономом.",
      "california": "Світло — з фотографії (NOIRLab); її форма в глибину не виміряна: намальовано як довгий тонкий аркуш водню, освітлений Xi Persei. Ще не перевірено астрономом.",
      "north-america": "Світло — з фотографії (NOIRLab); форму відтворено: одна область світного газу навколо зорі Bajamar, яку темна хмара LDN 935 попереду ділить на Північну Америку і Пелікан (за Kuhn та Hillenbrand, 2020). Ще не перевірено астрономом.",
      "cats-paw": "Світло — з фотографії (ESO); форму відтворено: міхури світного газу, видуті вздовж темного волокна довжиною близько 50 парсеків, — подушечки лапи (за Arzoumanian та ін., 2022). Ще не перевірено астрономом."
    },
    "rows": {
      "dso-m8": [
        [
          "Її форма в глибину",
          "Відтворено. Світний газ лежить на ближній стороні темної хмари, найглибше біля Пісочного годинника; наскільки глибоко, не виміряно."
        ],
        [
          "Попереду",
          "Темна смуга, що дала туманності назву, і маленькі темні глобули — пил перед свіченням; наскільки далеко попереду, не виміряно. Скупчення NGC 6530 — засіяна вибірка її зір."
        ],
        [
          "Її світло",
          "Виміряно: світло кожної точки — це світло її фотографії, із вилученими зорями (яскраві намальовано як зорі). З нашого боку модель показує саме це світло; повернуте, те саме світло лягає на відтворені стінки."
        ],
        [
          "Перевірка",
          "Цю модель ще не перевірив астроном."
        ]
      ],
      "dso-m20": [
        [
          "Її форма в глибину",
          "Відтворено. Міхур світного газу навколо її O-зорі; частина її світла намальована на дальньому боці, частина на ближньому; жодну з глибин не виміряно. Синє світло намальовано на хмарі позаду."
        ],
        [
          "Попереду",
          "Три темні смуги — пил, видимий на тлі свічення; наскільки далеко попереду, не виміряно."
        ],
        [
          "Її світло",
          "Виміряно: світло кожної точки — це світло її фотографії, із вилученими зорями (яскраві намальовано як зорі). З нашого боку модель показує саме це світло; повернуте, те саме світло лягає на відтворені стінки."
        ],
        [
          "Перевірка",
          "Цю модель ще не перевірив астроном."
        ]
      ],
      "dso-m16": [
        [
          "Її форма в глибину",
          "Відтворено. Свічення намальовано на дальній стінці порожнини за скупченням; наскільки глибока порожнина, не виміряно."
        ],
        [
          "Стовпи",
          "Колони пилу й газу, з вершин яких світло скупчення здуває речовину, як це спостерігається. Їх намальовано як пил перед світною стінкою; їхні глибини не виміряно."
        ],
        [
          "Її світло",
          "Виміряно: світло кожної точки — це світло її фотографії, із вилученими зорями (яскраві намальовано як зорі). З нашого боку модель показує саме це світло; повернуте, те саме світло лягає на відтворені стінки."
        ],
        [
          "Перевірка",
          "Цю модель ще не перевірив астроном."
        ]
      ],
      "dso-m17": [
        [
          "Її форма в глибину",
          "Відтворено. Світний газ на краю гігантської темної хмари на заході; її яскрава перемичка — місце, де газ зустрічається з хмарою, видне майже з ребра, як це спостерігається. Глибини не виміряно."
        ],
        [
          "Її зорі",
          "Її скупчення, NGC 6618, здебільшого приховане пилом: кілька її гарячих зір намальовано на виміряних місцях, решта — засіяна вибірка."
        ],
        [
          "Її світло",
          "Виміряно: світло кожної точки — це світло її фотографії, із вилученими зорями (яскраві намальовано як зорі). З нашого боку модель показує саме це світло; повернуте, те саме світло лягає на відтворені стінки."
        ],
        [
          "Перевірка",
          "Цю модель ще не перевірив астроном."
        ]
      ],
      "dso-rosette-nebula": [
        [
          "Її форма в глибину",
          "Відтворено. Товстий кільцевий шар навколо порожнини, видутої вітрами її скупчення в тонкій, листоподібній хмарі; частина її світла намальована на дальній поверхні кільця, частина на ближній. Жодну з глибин не виміряно."
        ],
        [
          "Її зорі",
          "Гарячі зорі скупчення NGC 2244 на виміряних місцях, решта — засіяна вибірка; їхні глибини не виміряно."
        ],
        [
          "Її світло",
          "Виміряно: світло кожної точки — це світло її фотографії, із вилученими зорями (яскраві намальовано як зорі). З нашого боку модель показує саме це світло; повернуте, те саме світло лягає на відтворені стінки."
        ],
        [
          "Перевірка",
          "Цю модель ще не перевірив астроном."
        ]
      ],
      "dso-california-nebula": [
        [
          "Її форма в глибину",
          "Не виміряно. Намальовано як довгий тонкий аркуш світного водню, рельєф якого слідує за яскравістю: ілюстрація її глибини, а не вимірювання."
        ],
        [
          "Її зоря",
          "Xi Persei, гаряча зоря, що її підсвічує, на виміряному місці."
        ],
        [
          "Її світло",
          "Виміряно: світло кожної точки — це світло її фотографії, із вилученими зорями (яскраві намальовано як зорі). З нашого боку модель показує саме це світло; повернуте, те саме світло лягає на відтворені стінки."
        ],
        [
          "Перевірка",
          "Цю модель ще не перевірив астроном."
        ]
      ],
      "dso-north-america-nebula": [
        [
          "Її форма в глибину",
          "Відтворено. Північна Америка і Пелікан — одна область світного газу навколо зорі Bajamar; свічення намальовано на її дальньому боці, на невиміряній глибині."
        ],
        [
          "Попереду",
          "Темна хмара LDN 935 лежить перед свіченням і ділить його надвоє на нашому небі; наскільки далеко попереду, не виміряно."
        ],
        [
          "Її світло",
          "Виміряно: світло кожної точки — це світло її фотографії, із вилученими зорями (яскраві намальовано як зорі). З нашого боку модель показує саме це світло; повернуте, те саме світло лягає на відтворені стінки."
        ],
        [
          "Перевірка",
          "Цю модель ще не перевірив астроном."
        ]
      ],
      "dso-cats-paw-nebula": [
        [
          "Її форма в глибину",
          "Відтворено. Кожна подушечка — міхур світного газу вздовж темного волокна; їхні розміри виміряно на небі, глибини — ні."
        ],
        [
          "Її світло",
          "Виміряно: світло кожної точки — це світло її фотографії, із вилученими зорями (яскраві намальовано як зорі). З нашого боку модель показує саме це світло; повернуте, те саме світло лягає на відтворені стінки."
        ],
        [
          "Перевірка",
          "Цю модель ще не перевірив астроном."
        ]
      ]
    },
    "how": "Фотографія фіксує, скільки світла надходить від кожної точки туманності, але не те, на якій відстані вздовж нашої лінії зору вона лежить. Ці моделі зберігають світло кожної туманності і розміщують його на стінках, форма яких відповідає тому, що виміряли астрономи: міхур, порожнина, кільце чи бульбашки, з пилом, який вони бачили попереду."
  },
  "confidence": {
    "title": "Звідки ми це знаємо",
    "onlyMeasured": "Лише виміряні",
    "onlyMeasuredTitle": "Показувати лише точки, які бачив прилад у відомий момент",
    "all": "Усі",
    "allTitle": "Показати всі точки знову",
    "status": "Показано точок: {n} з {m}",
    "scope": "Фільтрує точки; зоряне поле лишається як є.",
    "railNote": "Частину точок приховано: Звідки ми це знаємо"
  },
  "views": {
    "row": "Види прибуття",
    "label": "Види цього місця",
    "curatedLabel": "З таблиці",
    "savedLabel": "Збережено тут",
    "act": "{act}: {what}",
    "go": "Перейти",
    "copy": "Копіювати",
    "remove": "Видалити",
    "save": "Зберегти цей вид",
    "saveTitle": "Запам’ятовує, де стоїть камера, лише в цьому браузері",
    "saved": "Вид збережено в цьому браузері.",
    "savedPage": "Зберігається, доки цю сторінку не закрито.",
    "full": "Збережено дванадцять видів. Спершу видаліть один.",
    "copied": "Посилання на цей вид скопійовано.",
    "copyRefused": "Не вдалося скопіювати. Посилання в адресному рядку.",
    "none": "Поки нічого не збережено.",
    "goTitle": "Перелетіти туди і стати там, де був кадр",
    "copyTitle": "Посилання, що відкриває цей вид",
    "removeTitle": "Забути цей вид",
    "pose": "{az}° навколо, {pol}° від полюса, {km} км",
    "away": "за {km} км",
    "curated": {
      "above": "Зверху над площиною",
      "inPlane": "У площині"
    },
    "aboveTitle": "Зверху над площиною планет: погляд униз на північний бік Сонячної системи",
    "inPlaneTitle": "У площині планет: на рівні їхніх орбіт, збоку"
  },
  "presets": {
    "row": "Фото-пресети",
    "label": "Фото-пресети",
    "go": "Відкрити",
    "science": "Науковий кадр",
    "scienceNote": "Виміряний вигляд, підпис увімкнено",
    "cinematic": "Кінематографічний кадр",
    "cinematicNote": "Широкий, довгофокусний об’єктив, довга витримка",
    "telescope": "Вид у телескоп",
    "telescopeNote": "Найвужчий об’єктив, квадрат",
    "card": "Картка об’єкта",
    "cardNote": "Портрет, позначка на збереженому знімку",
    "title": "{name}: {note}"
  }
});
// internal #442: end
// ds2: begin -- the words of the Homunculus Nebula and Cassiopeia A (copy/en.deepdata.js), machine-drafted
Object.assign(COPY, {
  "deepHomunculus": {
    "card": {
      "homunculus": "Її форма — опублікована тривимірна модель, збудована за виміряною швидкістю кожної частини туманності (Штеффен та ін., 2014), повернута й масштабована за вимірами Сміта (2006). Яскравість і крапчастість ілюстративні. Модель: Центр космічних польотів Ґоддарда НАСА/Ед Кемпіон і UNAM/В. Штеффен, через ESO. Астроном її ще не перевірив."
    },
    "rows": {
      "dso-homunculus-nebula": [
        [
          "Її форма",
          "Виміряна. Тривимірна модель за доплерівським зсувом її водню, прочитаним уздовж 92 смуг туманності на Дуже Великому Телескопі ESO (Штеффен та ін., 2014). Отвір на кожному полюсі, жолоб навколо нього й два горби біля талії є в даних."
        ],
        [
          "Її нахил і розмір",
          "Виміряні. Дальня частка спрямована на північний захід, на 41° від променя зору; ближня на стільки ж спрямована до нас. У 2005 році кожен полюс був на відстані 21 690 відстаней Земля–Сонце від зорі (Сміт, 2006)."
        ],
        [
          "Вона росте",
          "Кожна частина летить прямо зі своєю швидкістю від виверження 1840-х років, тож розмір іде за датою на годиннику. До виверження її не малюють."
        ],
        [
          "Її поверхня",
          "Ілюстративна. Яскравість і крапчастість зображують пил, освітлений зорею зсередини; у моделі є лише форма. Вигляд «Виміряне» прибирає крапчастість."
        ],
        [
          "Тривимірна модель",
          "Центр космічних польотів Ґоддарда НАСА/Ед Кемпіон і UNAM/В. Штеффен, через ESO (CC BY 4.0). Жодну точку не зсунуто."
        ],
        [
          "Перевірка",
          "Цей малюнок ще не перевірив астроном."
        ]
      ]
    },
    "how": "Газ, що летить до нас, зсуває своє світло в синю сторону, а той, що віддаляється, — в червону, а Гомункул рівномірно розширюється з 1840-х років, тож швидкість точки вздовж променя зору каже й про те, наскільки вона попереду зорі або позаду. Астрономи прочитали швидкість її водню вздовж 92 смуг туманності й збудували за нею форму (Штеффен та ін., 2014)."
  },
  "deepSn1987a": {
    "card": {
      "sn1987a": "Кільця намальовано таких розмірів і нахилів, які астрономи виміряли за світловими відлуннями вибуху та за рухом самих кілець (Sugerman та ін., 2005; Panagia, 2003; Tziamtzis та ін., 2011). Точки, якими їх позначено, і кольори ілюстративні. Астроном ще не перевіряв."
    },
    "rows": {
      "dso-sn-1987a": [
        [
          "Екваторіальне кільце",
          "Виміряно. Радіус близько 0,8 кутової секунди, що на відстані 51,4 тисячі парсеків становить близько двох третин світлового року; нахил 43° від вигляду «плазом», північний край ближче до нас (Panagia, 2003; Sugerman та ін., 2005)."
        ],
        [
          "Зовнішні кільця",
          "Виміряно. Два більші кільця радіусом близько 1,4 і 1,6 світлового року, по одному з кожного боку від площини зорі, нахилені приблизно на 45° і 38° (Sugerman та ін., 2005; Tziamtzis та ін., 2011). Південне — не зовсім еліпс."
        ],
        [
          "Як далеко",
          "Затримка світіння внутрішнього кільця після вибуху дає його справжній розмір; його розмір на небі дає відстань до наднової: 51,4 ± 1,2 тисячі парсеків (Panagia, 2003)."
        ],
        [
          "Не намальовано",
          "Яскраві вузли кільця, уламки всередині, більші туманності далі й повільне зростання кільця (близько 10 км/с)."
        ],
        [
          "Точки й кольори",
          "Ілюстративно. Кожне кільце намальовано як плоский еліпс із точок; теплий і блідо-блакитний кольори лише розрізняють кільця."
        ],
        [
          "Перевірка",
          "Цей малюнок ще не перевірив астроном."
        ]
      ]
    },
    "how": "Спалах вибуху освітив кільця, і його світло дійшло до нас від далекого боку кільця пізніше, ніж від ближнього. Ця затримка дає справжній розмір кільця, а розмір, який воно займає на небі, дає відстань. Зовнішні кільця розміщено за відлунням спалаху на близькому газі (Sugerman та ін., 2005)."
  },
  "deepCasA": {
    "card": {
      "casa": "Кожна точка — місце, де виміряно цей газ: його швидкість до нас або від нас дає глибину (ДеЛейні та ін., 2010). Кольори — умовні позначки, а не те, що побачило б око. Модель: NASA/CXC/MIT/Т. Делейні та ін. Астроном її ще не перевірив."
    },
    "rows": {
      "dso-cassiopeia-a": [
        [
          "Зелений",
          "Залізо, побачене в рентгені телескопом «Чандра». Виміряні місця."
        ],
        [
          "Жовтий",
          "Аргон і кремній, побачені в рентгені та в інфрачервоному світлі, з двома струменями й зовнішніми вузлами, побаченими у видимому світлі. Виміряні місця."
        ],
        [
          "Червоний",
          "Холодний кремній усередині, побачений в інфрачервоному світлі телескопом «Спітцер»: уламки, яких ударна хвиля, що йде всередину, ще не нагріла. Виміряні місця."
        ],
        [
          "Синя оболонка",
          "Зовнішня ударна хвиля, 153 кутові секунди від центра. Змодельована: гладка куля виміряного розміру замість справжніх волокон, як і в моделі самої «Чандри»."
        ],
        [
          "Біла точка",
          "Нейтронна зоря, що лишилася після вибуху. Її місце на небі виміряне; глибина — ні."
        ],
        [
          "Як відома її глибина",
          "Уламки розлітаються прямо з однієї точки від вибуху, тож газ, що рухається до нас, перед цією точкою, а той, що віддаляється, — за нею: кожні 1 000 км/с — це 22 кутові секунди глибини."
        ],
        [
          "Вона росте",
          "За годинником кожна частина росте зі своєю виміряною швидкістю: 0,3 % на рік у вільних уламків, 0,2 % у загальмованого рентгенівського газу, близько 4 900 км/с в ударної хвилі. До 1671 року її не малюють."
        ],
        [
          "Яскравість",
          "У моделі її немає. Кожна точка одного кольору однаково яскрава, а її розмір — це різкість даних, а не розмір згустка."
        ],
        [
          "Тривимірна модель",
          "NASA/CXC/MIT/Т. Делейні та ін., за файлами Рентгенівського центру «Чандра». Проріджена до 24 219 точок."
        ],
        [
          "Перевірка",
          "Цей малюнок ще не перевірив астроном."
        ]
      ]
    },
    "how": "Кожен хімічний елемент світиться своїми кольорами, а газ, що рухається до нас чи від нас, їх зсуває, тож телескоп, який розкладає світло, знаходить, як швидко рухається вздовж променя зору кожна пляма заліза, кремнію чи аргону. Оскільки все вилетіло з однієї точки близько 350 років тому, ця швидкість — ще й відстань перед цією точкою або за нею: рентген «Чандри» та інфрачервоне світло «Спітцера» разом дали першу тривимірну карту зорі, що вибухнула (ДеЛейні та ін., 2010)."
  }
});
// ds2: end
// ds3: begin -- the words of the Vela pulsar wind nebula and the Cat's Eye (copy/en.deepdata.js), machine-drafted
Object.assign(COPY, {
  "deepVela": {
    "card": {
      "vela": "Два кільця рентгенівського світла і пара джетів, намальовані за геометрією, підібраною до знімка «Чандри» (Нг і Романі, 2004 та 2008). Довжина джетів і те, який кінець осі ближчий, змодельовані; колір ілюстративний. Ще не перевірено астрономом."
    },
    "rows": {
      "dso-vela-pulsar-wind-nebula": [
        [
          "Два кільця",
          "Виміряні. Підібрані до рентгенівського знімка «Чандри»: радіус кожного кільця 21,25 кутової секунди, вісь обертання нахилена на 63,6° до променя зору й спрямована під позиційним кутом 130,6° на небі, кільця розділені 11,61 кутової секунди, як ми їх бачимо (Нг і Романі, 2004, 2008)."
        ],
        [
          "Чому одна сторона яскравіша",
          "Виміряно. Потік уздовж кожного кільця рухається зі швидкістю 0,44 швидкості світла, через що яскравіша сторона, що йде до камери; картина змінюється, коли вид повертається."
        ],
        [
          "Джети",
          "Їхня швидкість виміряна (0,45 швидкості світла). Довжина й яскравість змодельовані: справжній джет вигинається й змінюється з року в рік."
        ],
        [
          "Який кінець ближчий",
          "Змодельовано. У статтях не сказано, який кінець осі спрямований до нас."
        ],
        [
          "Колір",
          "Ілюстративно. Рентгенівське проміння — не світло, яке бачить око; його намальовано фіолетово-синім."
        ],
        [
          "Перевірка",
          "Цей малюнок ще не перевірив астроном."
        ]
      ]
    }
  },
  "deepCatsEye": {
    "card": {
      "catseye": "Його частини, кути та швидкості взято з опублікованої 3D-моделі (Клермон, Штеффен і Конінг, 2022); розміри зчитано зі знімка «Габбла». Кольори ілюстративні. Ще не перевірено астрономом."
    },
    "rows": {
      "dso-cats-eye-nebula": [
        [
          "Його частини",
          "Виміряні. Яйцеподібна внутрішня оболонка всередині зовнішньої з двох круглих часток, кільце на талії, два згустки на осі й два джети: модель, підібрана до знімка «Габбла» та п’яти карт швидкості газу (Клермон та ін., 2022)."
        ],
        [
          "Два неповні кільця",
          "Виміряні. Кожне — основа конуса під 38° до осі, нахиленого на 17°, відкритого на 300° обороту: слід джета, який хитався й так і не завершив кола. Де лежить кожен розрив, змодельовано."
        ],
        [
          "Швидкості",
          "Виміряні. Усе рухається прямо назовні: зовнішня оболонка зі швидкістю 25–33,5 км/с, кільце на талії — 24, згустки — 44, джети — 72. Вік моделі 2 136 років, на відстані 4 272 світлових років (Gaia)."
        ],
        [
          "Розміри й вісь",
          "Зчитано зі знімка «Габбла» командою Space Radar з точністю близько десятої частки: у статті модель показано на малюнках, а не в таблиці."
        ],
        [
          "Нахил",
          "Змодельовано. У статті сказано лише, що вісь трохи нахилена; її намальовано під 80° до променя зору, північним кінцем до нас."
        ],
        [
          "Колір",
          "Ілюстративно. Хибні кольори «Габбла», яких у моделі немає. Вигляд «Виміряний» показує сірий."
        ],
        [
          "Перевірка",
          "Цей малюнок ще не перевірив астроном."
        ]
      ]
    }
  },
  "deepV838": {
    "card": {
      "v838": "Світло спалаху зорі 2002 року, розсіяне навколишнім пилом і намальоване на поверхні, яку описують праці про світлові відлуння (Sparks та ін., 2008; Bond та ін., 2003). Пил змодельовано; кольори ілюстративні. Ще не перевірено астрономом."
    },
    "rows": {
      "dso-v838-monocerotis": [
        [
          "Відлуння",
          "Фізика. Освітлений нині пил лежить на параболоїді навколо зорі: його відстань від зорі мінус відстань до нас уздовж променя зору дорівнює швидкості світла, помноженій на час відтоді, як спалах дійшов до нас (Sparks та ін., 2008). Кільця здаються такими, що ростуть швидше за світло, бо рухається ця поверхня, а не пил (Bond та ін., 2003)."
        ],
        [
          "Час",
          "Виміряно. Спалах почався на початку січня 2002 року; відлік ведеться від його середньої дати, 9 березня 2002 року, а крива блиску тривала від 36 діб до неї до 61 доби після (Sparks та ін., 2008). На годиннику відлуння росте відтоді; раніше його немає, а після середини 2008 року воно залишається незмінним, бо змодельований пил там закінчується."
        ],
        [
          "Відстань",
          "Виміряно. 6,1 ± 0,6 кілопарсека, близько 19 900 світлових років, за кільцем поляризованого світла, яке утворює відлуння (Sparks та ін., 2008). Головна невизначеність систематична."
        ],
        [
          "Пил",
          "Змодельовано. У працях сказано, що пил грудкуватий, і глибини жодної його частини не вказано. Його намальовано як сім оболонок із грудок навколо порожньої середини в 0,15 парсека (виміряно), до 2 парсеків, найдальшого баченого пилу (Bond та ін., 2003). Де кільце освітлене і наскільки яскраво, змодельовано; те, що кільце такого розміру освітлене цієї дати, — фізика."
        ],
        [
          "Колір і яскравість",
          "Ілюстративно. Раннє світло було блакитнішим за пізнє (Sparks та ін., 2008); тут від синього до червоного, а яскравість — просте вікно."
        ],
        [
          "Знімки «Габбла»",
          "Не постачаються: вони в ESA/Hubble, heic0304a (NASA, ESA і H. E. Bond (STScI), березень 2003) та heic0503a (NASA, ESA і команда Hubble Heritage (AURA/STScI), лютий 2005), CC BY 4.0."
        ],
        [
          "Перевірка",
          "Цей малюнок ще не перевірено астрономом."
        ]
      ]
    }
  }
});
// ds3: end
// A constellation seen from the side (ui/figureside.js, copy/en.side.js): begin
COPY.figureSide = {
  "open": "Подивитися збоку",
  "openTitle": "Полетіти від Сонця й побачити збоку: {name}",
  "searchRow": "{name}: вигляд збоку",
  "searchSub": "Полетіти від Сонця й побачити, як фігура розпадається",
  "title": "{name}: вигляд збоку",
  "loading": "Завантажуємо відстані до зір…",
  "lede": "Від Сонця ці зорі складаються у фігуру. Кожна на своїй відстані, тому збоку фігура розпадається.",
  "angle": "Наскільки зайти збоку",
  "where": "{deg}° убік, {ly} св. р. від Сонця",
  "home": "Біля Сонця: фігура, якою ми її бачимо",
  "range": "До її зір від {near} до {far} світлових років.",
  "play": "Полетіти",
  "playTitle": "Полетіти від Сонця й за двадцять секунд зайти збоку",
  "pause": "Пауза",
  "jump": "Перейти вбік",
  "back": "Назад до Сонця",
  "another": "Інша фігура",
  "honest": "Виміряно: де розташована кожна зоря, за її паралаксом (Hipparcos і Gaia, каталог HYG); найдальші відомі найгірше. Традиція: лінії між ними.",
  "unplaced": "У {n} її кутів немає зорі з виміряною відстанню: їх намальовано на середній відстані фігури.",
  "close": "Закрити вигляд збоку",
  "unknown": "Зоряної фігури з такою назвою тут немає.",
  "inTrip": "Щоб побачити фігуру збоку, спершу завершіть подорож.",
  "failed": "Відстані до зір не завантажилися. Спробуйте ще раз трохи згодом.",
  "names": {
    "bigDipper": "Великий Віз"
  },
  "notes": {
    "bigDipper": "П’ять із семи його зір справді рухаються разом, приблизно за 80 світлових років. Дві крайні, Дубхе й Алькаїд, — ні."
  }
};
// A constellation seen from the side: end

// research train (ops): begin -- machine-translated, agent-reviewed 2026-11-24 (not native-reviewed): forge #558, #561, #562, #563.
// The live operations view (copy/en.ops.js), and the two kinds an Earth event card gains (copy/en.facts.js, en.later.js).
COPY.ops = {
  "label": "Робота наживо",
  "tabs": {
    "state": "Цифри",
    "reentry": "Зближення",
    "dsn": "Мережа DSN",
    "events": "Земля"
  },
  "titles": {
    "state": "Стан космосу",
    "reentry": "Входи в атмосферу і зближення",
    "dsn": "Хто з ким на зв’язку",
    "events": "Події на Землі"
  },
  "loading": "Читаємо нашу копію…",
  "couldNot": "Не вдалося подивитися: нашої копії ще немає.",
  "retry": "Спробувати ще",
  "asOf": "Станом на {date}",
  "read": "прочитано {ago}",
  "source": "Джерело: {source}",
  "flyTo": "Перелетіти",
  "openCard": "Відкрити картку",
  "entry": {
    "title": "Наживо",
    "state": "Стан космосу",
    "reentry": "Входи в атмосферу і зближення",
    "dsn": "Мережа далекого космічного зв’язку зараз",
    "events": "Пожежі, бурі, вулкани, повені"
  },
  "state": {
    "lead": "Що там угорі, за відкритими каталогами.",
    "live": "Наживо",
    "frozen": "Зафіксовано: {quarter}",
    "quarter": "{n}-й кв. {year}",
    "heroLabel": "Три числа",
    "labels": {
      "earth_orbit": "Об’єктів на навколоземній орбіті",
      "payloads": "Супутників на навколоземній орбіті",
      "working_payloads": "Супутників ще працює",
      "rocket_bodies": "Відпрацьованих ступенів",
      "debris": "Відстежуваних уламків",
      "starlink": "Супутників Starlink на орбіті",
      "owners": "Країн і груп, що мають супутник",
      "launches_year": "Орбітальних запусків у {year}",
      "beyond_earth": "Апаратів за навколоземною орбітою",
      "beyond_working": "З них ще працюють",
      "came_down_30d": "Упало за останні 30 днів",
      "people": "Людей на космічних станціях",
      "dsn_now": "Апаратів на зв’язку з DSN"
    },
    "short": {
      "earth_orbit": "об’єктів на навколоземній орбіті",
      "people": "людей на станціях",
      "launches_year": "орбітальних запусків у {year}"
    },
    "ownersHead": "Супутники за власниками",
    "ownersOther": "Усі інші",
    "sparkHead": "Від 2016 року, точка на квартал",
    "sparkPayloads": "Супутники на орбіті",
    "sparkDebris": "Відстежувані уламки",
    "sparkLaunches": "Запуски за квартал",
    "howLive": "Пораховано за каталогом CelesTrak від {date}.",
    "howBack": "Перераховано на {date} за сьогоднішнім каталогом.",
    "peopleSource": "Launch Library 2, The Space Devs",
    "dsnSource": "DSN Now від NASA",
    "cite": "Процитувати",
    "citeText": "Space Radar, «Стан космосу», {quarter}, зафіксовано {frozen}, spaceradar.ai/state-of-space/ (дані: CelesTrak SATCAT).",
    "copied": "Скопійовано",
    "pageLink": "Сторінка з усіма кварталами",
    "owners": {
      "US": "США",
      "PRC": "Китай",
      "CIS": "Росія і колишній СРСР",
      "UK": "Велика Британія",
      "JPN": "Японія",
      TBD: "Власник ще невідомий",
      "FR": "Франція",
      "IND": "Індія",
      "IT": "Італія",
      "GER": "Німеччина",
      "ITSO": "Intelsat",
      "ESA": "Європейське космічне агентство",
      "CA": "Канада",
      "SKOR": "Південна Корея"
    },
    "note": "Запуск зараховано, якщо він вийшов на орбіту. Працює означає, що CelesTrak вважає його робочим."
  },
  "reentry": {
    "recentHead": "Упало за останні 30 днів",
    "recentNone": "За останні 30 днів із каталогу нічого не впало.",
    "recentRow": "{kind}, {owner} · упав {date}",
    "lowestHead": "Найнижчі зараз",
    "lowestLead": "{n} найнижчих із {total} цілих орбіт нижче {km} км: вони впадуть наступними.",
    "lowestRow": "від {peri} до {apo} км",
    "noPrediction": "Дати немає: каталог каже, як низько, а не коли. Для вікон Space-Track потрібен обліковий запис.",
    "closeHead": "Найтісніші зближення тижня",
    "closeLead": "Прогнози CelesTrak, найвища ймовірність першою. Самі ми нічого не рахуємо.",
    "closeRow": "на {range} м · {speed} км/с",
    "closeWhen": "{date} UTC",
    "closeChance": "1 з {n}",
    "closeChanceHigh": "понад 1 з 10",
    "closeNote": "Імовірність CelesTrak припускає, що ніхто не маневрує. Більшість робочих пар — це Starlink, які можуть відійти.",
    "closePro": "З Pro ви отримаєте сповіщення, коли для супутника, за яким ви стежите, прогнозується зближення.",
    "closeProLink": "Про Pro",
    "approachNote": "Найбільше зближення {when} UTC: {m} м, за прогнозом CelesTrak SOCRATES.",
    "approachNoteNoRange": "Найбільше зближення {when} UTC, за прогнозом CelesTrak SOCRATES.",
    "approachMissing": "NORAD {n} немає на цій мапі.",
    "approachNone": "Жодного з двох об’єктів немає на цій мапі.",
    "approachOld": "Це було кілька днів тому; відтоді орбіти змінилися.",
    "approachDrawn": "Мапа малює обидва об’єкти за відкритими орбітами, які можуть відхилятися на кілометри.",
    "approachShadow": "У цю мить обидва в тіні Землі.",
    "approachEpoch": "Елементи орбіти NORAD {n}: CelesTrak, {when}.",
    "approachOther": "{name} · NORAD {n}",
    "approachRange": "{m} м",
    "approachBad": "Ця мапа не може прочитати посилання на зближення.",
    "filters": {
      "all": "Усі",
      "debris": "З уламком",
      "rocket": "Зі ступенем ракети",
      "working": "Два робочі"
    },
    "filterLabel": "Показати зближення",
    "closeNone": "У списку CelesTrak таких немає.",
    "closeCouldNot": "Не вдалося подивитися: нашої копії списку CelesTrak ще немає.",
    "kinds": {
      "payload": "Супутник",
      "rocket_body": "Ступінь ракети",
      "debris": "Уламок",
      "unknown": "Невідомо"
    },
    "momentHead": "2009: перше зіткнення двох супутників",
    "moment": "Дивитися Iridium 33 і Космос-2251",
    "momentHint": "Момент: удар і дві хмари протягом років",
    "sources": "Каталог: CelesTrak SATCAT, прочитано {date}. Зближення: CelesTrak SOCRATES Plus, прочитано {close}."
  },
  "dsn": {
    "lead": "Яка антена з яким апаратом на зв’язку, за DSN Now від NASA.",
    "lines": "Лінії на карті",
    "linesTitle": "Провести лінію від кожної антени до апарата, який вона чує",
    "linesNote": "Лінія є лише до апарата, якого видно на карті; для ліній увімкніть «Зонди і телескопи».",
    "none": "Зараз жоден апарат не на зв’язку.",
    "stale": "Даним {ago}: ці сеанси могли закінчитися.",
    "row": "{dishes} · {dir}",
    "both": "в обидва боки",
    "down": "передає на Землю",
    "up": "слухає Землю",
    "light": "{t} в один бік",
    "lightS": "{n} с",
    "lightMin": "{m} хв {s} с",
    "lightH": "{h} год {m} хв",
    "notDrawn": "немає на цій карті",
    "sites": {
      "gdscc": "Голдстоун",
      "mdscc": "Мадрид",
      "cdscc": "Канберра"
    },
    "sources": "Мережа далекого космічного зв’язку NASA, DSN Now, прочитано {ago}. Неофіційний потік без власних умов."
  },
  "events": {
    "lead": "Відкриті події, які відстежує NASA, з останнім повідомленим місцем.",
    "filterLabel": "Показати події",
    "kinds": {
      "all": "Усі",
      "wildfire": "Пожежі",
      "storm": "Бурі",
      "volcano": "Вулкани",
      "flood": "Повені"
    },
    "kindOne": {
      "wildfire": "Пожежа",
      "storm": "Буря",
      "volcano": "Вулкан",
      "flood": "Повінь"
    },
    "row": "{kind} · {date}",
    "none": "У списку NASA немає відкритих подій цього виду.",
    "map": "З картою «{map}»",
    "noMap": "Щоденної карти цього тут немає",
    "mapOff": "Прибрати карту",
    "disclaimer": "EONET від NASA: щоб подивитися, а не офіційний запис місця й часу.",
    "sources": "NASA EONET, прочитано {ago}. Карти: NASA GIBS."
  }
};
COPY.earthEvent.kinds.storm = "Сильна буря";
COPY.earthEvent.kinds.flood = "Повінь";
COPY.templates.earthevent.lead.storm = "{name} — сильна буря, центр якої був тут під час останнього повідомлення, {date}";
COPY.templates.earthevent.lead.flood = "{name} — повінь, про яку тут повідомляли, востаннє {date}";
// research train (ops): end
// The platform bridge (copy/en.js favs, copy/en.later.js account): begin -- machine-drafted, agent-read, not native-reviewed
COPY.favs = {"add": "Додати до обраного", "remove": "В обраному. Натисніть, щоб прибрати", "addTrip": "Додати «{name}» до обраного", "removeTrip": "«{name}» в обраному. Натисніть, щоб прибрати"};
COPY.account = {"signIn": "Увійти", "open": "Ваш обліковий запис", "openNamed": "Ваш обліковий запис, {name}"};
// The platform bridge: end

// research train (live): begin -- machine-translated, agent-reviewed 2026-11-24 (not native-reviewed): forge #544, #546, #547, #548.
// A catalogue's day in Coming up (copy/en.js nextList), and the four sections of copy/en.live.js.
COPY.nextList.dataRelease = "{name} оприлюднять для всіх {date}: цей день називає агентство, без години";
COPY.nextList.classOf.dataRelease = "День, який називає агентство; годину воно не оприлюднює";
COPY.nextList.row.dataReleaseTitle = "Оприлюднення {name}";
COPY.nextList.row.dataRelease = "{date} · день від агентства";
COPY.releaseDay = {
  "chipDays": "{name} · через {n} дн.",
  "chipTomorrow": "{name} · завтра",
  "chipToday": "{name} · сьогодні",
  "chipOut": "{name} · опубліковано",
  "chipLabel": "{name} оприлюднять для всіх {date}. Відкриває картку: {object}",
  "section": "{name}, {date}",
  "inDays": "Публікація через {n} дн., {date}: цей день називає агентство. Годину не оприлюднено.",
  "tomorrow": "Публікація завтра, {date}: цей день називає агентство. Годину не оприлюднено.",
  "today": "Публікація сьогодні, {date}. Годину агентство не оприлюднює.",
  "out": "Опубліковано {date}.",
  "hintDays": "через {n} дн.",
  "hintTomorrow": "завтра",
  "hintToday": "сьогодні",
  "hintOut": "опубліковано",
  "sources": "Дата й зміст: {publisher}, прочитано {date}.",
  "sourceLink": "Сторінка агентства",
  "journal": "Читати про це в Журналі",
  "dates": {
    "gaia-dr4": {
      "what": "Gaia DR4 — четвертий каталог Gaia від ESA: 66 місяців вимірювань, з липня 2014 до січня 2020 року, приблизно 2,8 мільярда зір та інших джерел. Більшість із його 400 терабайтів — це окремі вимірювання, з яких складено середні значення.",
      "stars": "Цього дня на мапі нічого не зміниться. Її 2,5 мільйона зір у 3D взято з каталогів HYG і AT-HYG, відстані в яких здебільшого з Gaia DR3, попереднього випуску.",
      "after": "Після цього дня ми прочитаємо нові дані та умови їх використання, а тоді вирішимо, що оновити, насамперед відстані й рухи зір. Поки це не зроблено й не сказано тут, зорі залишаються такими, як є.",
      "where": "Саму Gaia вимкнули в березні 2025 року й відвели від L2 на власну орбіту навколо Сонця. Ця картка показує, де вона зараз.",
      "publisher": "ESA"
    }
  }
};
COPY.spacePanel = {
  "section": "Космічна погода",
  "hintKp": "Kp {kp}",
  "hintNone": "Індекс Kp від NOAA",
  "measuredHead": "Виміряно",
  "forecastHead": "Прогноз на наступні три дні",
  "day": "{day}",
  "dayValue": "до Kp {kp}",
  "dayWords": "{word}",
  "noForecast": "У файлі NOAA немає прогнозу на наступні дні.",
  "kindNote": "«Виміряно» — це показники NOAA за останні тригодинні інтервали; наступні дні — його прогноз, складений на кожні три години, і він може змінитися.",
  "stormHead": "Що робить буря",
  "storm": {
    "satellites": "Супутники: від G2 змінюється гальмування на низьких орбітах, і їхні передбачені траєкторії зсуваються; від G3 низькі супутники знижуються швидше.",
    "navigation": "Навігація: від G3 супутникова навігація може час від часу збоїти; за G4 і G5 вона працює гірше годинами, навіть днями.",
    "radio": "Радіо: від G2 короткі хвилі згасають поблизу полюсів, а за G5 можуть зникнути на день-два.",
    "aurora": "Полярне сяйво: за бурі G1 його видно далеко на півночі й півдні; кожен наступний рівень наближає його до екватора приблизно на 5 градусів магнітної широти, аж до близько 40 за G5."
  },
  "aurora": "Показати полярне сяйво",
  "auroraTitle": "Шар полярного сяйва: прогноз NOAA на наступні 30–90 хвилин",
  "sources": "Kp: NOAA SWPC, суспільне надбання. Що робить буря: шкали космічної погоди NOAA, прочитано {date}.",
  "scalesLink": "Шкали NOAA",
  "none": "Зараз не вдалося прочитати космічну погоду від NOAA."
};
COPY.issCam = {
  "section": "Камера наживо",
  "hint": "Трансляція NASA",
  "lead": "NASA транслює вигляд із камер на станції. Трансляція завантажується з YouTube лише тоді, коли ви про це попросите.",
  "watch": "Дивитися наживо зі станції",
  "watchTitle": "Відкриває відео NASA наживо поряд із мапою; воно під’єднується до YouTube",
  "privacy": "Натискання під’єднує до YouTube у режимі розширеної конфіденційності; відтоді діють власні умови й політика конфіденційності YouTube.",
  "dark": "Зображення часто чорне, синє або тестова таблиця: станція проводить понад третину більшості витків у тіні Землі, а трансляція переривається, коли зникає зв’язок із наземними станціями.",
  "sunlit": "Зараз станція на сонці: якщо трансляція працює, вона може показувати денний бік.",
  "shadow": "Зараз станція в тіні Землі: чекайте темного зображення, у кращому разі вогнів міст.",
  "title": "Наживо зі станції",
  "close": "Закрити камеру наживо",
  "frameTitle": "Відео NASA наживо з Міжнародної космічної станції на YouTube",
  "loading": "Запитуємо в YouTube трансляцію NASA…",
  "credit": "Відео: NASA, на YouTube. Глобус поряд — це наша мапа, а не камера.",
  "onYoutube": "Відкрити на YouTube",
  "nasaLive": "NASA Live",
  "checked": "Посилання на трансляцію перевірено {date}."
};
COPY.dayCard = {
  "thisDayKicker": "Цього дня · {year}",
  "nearKicker": "{date} {year}",
  "thisDayTitle": "{mission}: {event}",
  "earthKicker": "Земля сьогодні",
  "earthTitleNorth": "Сонце в зеніті на {deg}° пн. ш.",
  "earthTitleSouth": "Сонце в зеніті на {deg}° пд. ш.",
  "earthLine": "{season}: через {n} дн.",
  "earthLineOne": "{season} — завтра.",
  "earthLineToday": "{season} — сьогодні.",
  "skyKicker": "Небо сьогодні",
  "skyTitle": "Місяць: {phase}, освітлено {pct}%",
  "skyMorning": "Перед світанком: {list}.",
  "skyEvening": "Після смеркання: {list}.",
  "skyNoPlanets": "Усі яскраві планети губляться в сяйві Сонця.",
  "share": "Поділитися карткою дня",
  "shareTitle": "Поділитися сьогоднішньою карткою: посилання, текст і зображення",
  "shareName": "Сьогодні в космосі, {date}",
  "sources": "Джерела: {list}.",
  "sourceMission": "{name}",
  "sourceSky": "Сонце, Місяць і планети, обчислені тут (Astronomy Engine)"
};
// research train (live): end
// A card's Pictures and news (ui/cardmedia.js, copy/en.media.js; forge internal #556), machine-drafted: begin
COPY.media = {
  "pictures": "Фотографії",
  "journal": "Із Журналу",
  "reads": "Великі статті",
  "pages": "Офіційні сторінки",
  "archives": "Шукати в архівах",
  "credit": "{credit}, {licence}",
  "photoAlt": "{name}, знімок: {by}",
  "photoAltPlain": "Фотографія: {name}",
  "photoOpen": "Знімок на {site}",
  "own": "Наш власний знімок",
  "posted": "Опубліковано {date}",
  "readOnTitle": "Велика стаття зі знімками, на цьому сайті",
  "onJournal": "У Журналі",
  "pageTitle": "{name}: сторінка самої космічної агенції, у новій вкладці",
  "nasa": "Бібліотека знімків і відео NASA",
  "nasaTitle": "Знімки, фільми й звуки NASA: {name}, у новій вкладці",
  "esahubble": "Знімки ESA/Hubble",
  "esahubbleTitle": "Знімки ESA/Hubble: {name}, у новій вкладці",
  "esawebb": "Знімки ESA/Webb",
  "esawebbTitle": "Знімки ESA/Webb: {name}, у новій вкладці",
  "archivesNote": "Ці посилання відкривають пошук за назвою в самих архівах; їхні умови вказано на їхніх сторінках, і тут ми нічого з них не показуємо.",
  "empty": "{name}: у нас поки немає ні фотографії, ні допису, ні великої статті. Можливо, щось знайдеться в архівах нижче."
};
COPY.mediaRow = {
  "row": "Знімки й новини",
  "loading": "Збираємо те, що маємо…",
  "failed": "Список не завантажився. Закрийте цей рядок і відкрийте його знову."
};
// A card's Pictures and news: end

// The train of 2026-11-24 (forge internal #545, #554, #555): begin -- the Embed tab of the share sheet (copy/en.embedtab.js), the star of your year (copy/en.yourstar.js), the network chips (copy/en.networks.js) and the search's new rows (copy/en.later.js searchRows), machine-drafted
COPY.embedTab = {
  "tabsLabel": "Поділитися чи вбудувати",
  "share": "Поділитися",
  "embed": "Вбудувати",
  "lede": "Поставте цей живий вигляд на свою сторінку: сайт класу, блог чи слайд.",
  "size": "Розмір",
  "sizes": {
    "small": "Малий",
    "medium": "Середній",
    "large": "Великий"
  },
  "sizeTitle": "{w} на {h} пікселів; на телефоні звужується",
  "credit": "Додати під ним рядок про авторство",
  "creditLine": "Живий вигляд: {link}",
  "code": "Код для вставлення",
  "copy": "Скопіювати код",
  "copyTitle": "Копіює код, який ставить цей живий вигляд на вебсторінку",
  "preview": "Попередній перегляд",
  "previewTitle": "Відкриває вбудований вигляд окремо в новій вкладці",
  "note": "Читачі бачать живий вигляд і посилання «Відкрити в Space Radar». На їхньому пристрої нічого не зберігається: ні cookie, ні трекерів.",
  "docs": "Інші розміри, мандрівки й уся мапа: сторінка вбудовування"
};
COPY.yourStar = {
  "title": "Зоря вашого року",
  "close": "Закрити зорю вашого року",
  "lede": "Світло долає світловий рік за рік. Тож зорю, до якої стільки світлових років, скільки вам років, сьогодні вночі видно у світлі, що вийшло з неї, коли ви народилися.",
  "dateLabel": "День народження",
  "placeLabel": "Місто, для неба тієї ночі (необов’язково)",
  "placeHint": "Київ, Львів, Харків…",
  "placeUnknown": "Цього міста немає в списку, тому небо розраховано на 21:00 за вашим годинником.",
  "go": "Знайти мою зорю",
  "finding": "Шукаємо серед зір з іменами…",
  "needDate": "Спершу введіть день народження.",
  "badDate": "Цей день не читається. Оберіть день від 1900 року до сьогодні.",
  "future": "Цей день ще не настав. Оберіть день у минулому.",
  "noStars": "Зорі не завантажилися. Спробуйте ще раз за хвилину.",
  "eyebrow": "Зоря вашого року",
  "eyebrowOnWay": "Світло вашої зорі ще в дорозі",
  "where": "У сузір’ї {constellation}, за {ly} світлових років",
  "distance": "За {ly} світлових років",
  "left": "Світло, яке ви бачите від неї сьогодні вночі, вийшло з неї в {when}, коли ви народилися.",
  "leftYear": "Світло, яке ви бачите від неї сьогодні вночі, вийшло з неї в {when}, приблизно коли ви народилися, у {year} році.",
  "band": "Її відстань відома з точністю близько {err} світлових років в обидва боки, тож це світло вирушило в проміжку від {from} до {to}.",
  "monthsIn": "січні лютому березні квітні травні червні липні серпні вересні жовтні листопаді грудні",
  "monthsFrom": "січня лютого березня квітня травня червня липня серпня вересня жовтня листопада грудня",
  "monthYear": "{month} {year} року",
  "onItsWay": "Так близько зір ще немає. Світло, що вийшло із зорі {name} у ваш день народження, ще летить крізь {ly} світлових років: воно прийде в {when}.",
  "errFrom": {
    "gaia": "Похибка — від Gaia: паралакс зорі та його власна невизначеність.",
    "range": "Похибка — це проміжок, який каталог дає для цієї зорі.",
    "modelled": "Похибку змодельовано за точністю Hipparcos (пів мілісекунди дуги); для цієї зорі каталог її не дає."
  },
  "moon": "Місяць: {phase}, освітлений на {pct} %",
  "planetsPlace": "Видно після сутінків з місця {place}: {list}",
  "planetsClock": "На вечірньому небі: {list}",
  "planetsNone": "На вечірньому небі не було жодної яскравої планети.",
  "formatLabel": "Форма картки",
  "formats": {
    "landscape": "Широка",
    "square": "Квадрат",
    "story": "Сторіз"
  },
  "share": "Поділитися",
  "shareTitle": "Поділитися карткою та посиланням на неї",
  "download": "Завантажити",
  "downloadTitle": "Зберегти картку як зображення PNG",
  "copyLink": "Копіювати посилання",
  "copyLinkTitle": "Посилання, яке знову відкриє цю картку",
  "fly": "Полетіти до зорі",
  "flyTitle": "Закрити це й полетіти до зорі на 3D-мапі",
  "sky": "Подивитися ту ніч",
  "skyTitle": "Стати на землю й подивитися на небо того вечора",
  "copied": "Посилання скопійовано",
  "copyRefused": "Скопіювати зараз не вдалося",
  "shareFailed": "Поділитися тут не вийшло. Краще завантажте картку.",
  "cardAlt": "Картка: {name}, зоря, світло якої вийшло в рік вашого народження, і зорі навколо неї.",
  "privacy": "Нічого не зберігається й не надсилається. Дата лишається на цій сторінці й у посиланні, лише якщо ви ним поділитеся; місто — ніколи.",
  "footer": "SPACERADAR.AI · ЖИВА МАПА КОСМОСУ"
};
COPY.networks = {
  "title": "Супутникові мережі",
  "names": {
    "starlink": "Starlink",
    "oneweb": "OneWeb",
    "gps": "GPS",
    "glonass": "ГЛОНАСС",
    "galileo": "Galileo",
    "beidou": "BeiDou",
    "iridium": "Iridium",
    "kuiper": "Kuiper",
    "qianfan": "Qianfan",
    "stations": "Станції",
    "debris": "Уламки",
    "geo": "Геостаціонарні"
  },
  "chipCount": "{name}: зараз на мапі {n}. Підсвітити",
  "chipNoCount": "{name}: підсвітити на мапі",
  "clear": "Скинути",
  "clearTitle": "Повернути всі точки",
  "noteLoad": "Числа з’являться, коли супутники завантажаться: торкніться мережі (7 МБ).",
  "noteCounted": "Пораховано за щойно завантаженим каталогом (CelesTrak), за назвами, які їм дають оператори."
};
Object.assign(COPY.searchRows, {
  "yourStar": "Зоря вашого року",
  "yourStarSub": "Її світло вирушило, коли ви народилися",
  "yourStarWords": "день народження народився народилася народження рік моя зоря зоря мого року зоря твого року зоря вашого року вік світлові роки",
  "ask": "Зрозуміло: {what}",
  "askSub": "Натисніть, щоб підсвітити на мапі",
  "askJoin": " · ",
  "askGroups": {
    "starlink": "Starlink",
    "oneweb": "OneWeb",
    "kuiper": "Kuiper",
    "qianfan": "Qianfan",
    "gps": "GPS",
    "glonass": "ГЛОНАСС",
    "galileo": "Galileo",
    "beidou": "BeiDou",
    "iridium": "Iridium",
    "stations": "станції з екіпажем",
    "debris": "космічне сміття",
    "geo": "геостаціонарне кільце",
    "sats": "супутники"
  },
  "askPlace": "над: {place}",
  "askOwner": "країна: {owner}",
  "askToday": "запущені сьогодні",
  "askDays": "запущені за останні {n} дн.",
  "askYear": "запущені у {year} році",
  "askWords": {
    "over": "над|у|в",
    "from": "з|із|від",
    "launched": "запущені|запущено|запуск|нові",
    "today": "сьогодні",
    "week": "цього тижня|тиждень",
    "month": "цього місяця|місяць",
    "year": "цього року",
    "groups": {
      "stations": "станції|космічні станції|космічна станція",
      "debris": "уламки|космічне сміття|сміття",
      "geo": "геостаціонарні|геостаціонарний",
      "sats": "супутники|супутник"
    }
  }
});
COPY.yourStar.skyOn = "Небо {date}";
COPY.yourStar.leftNear = "Світло, яке ви бачите від неї сьогодні, вийшло в {when}: жодна зоря з назвою не розташована рівно на стількох світлових роках, скільки вам років, і ця найближча.";
// The train of 2026-11-24: end
// research train (catalogues): begin -- machine-translated, agent-reviewed 2026-11-24 (not native-reviewed): forge #551, #553, #560, #564.
// The catalogues' shared words (copy/en.catalogues.js); each catalogue's own words sit between its markers below.
COPY.catalogueEntry = {
  "title": "Каталоги",
  "launches": "Усі орбітальні запуски й запуски в далекий космос з 1957 року",
  "calendar": "Небесний календар",
  "eclipse": "Затемнення 2 серпня 2027 року: чи побачу я його?",
  "asteroids": "Навколоземні астероїди",
  "exoplanets": "Оглядач екзопланет"
};
COPY.catalogue = {
  "label": "Каталоги",
  "titles": {
    "launches": "Усі орбітальні запуски й запуски в далекий космос з 1957 року",
    "calendar": "Небесний календар",
    "eclipse": "Затемнення 2 серпня 2027 року",
    "asteroids": "Навколоземні астероїди",
    "exoplanets": "Оглядач екзопланет"
  },
  "loading": "Читаємо каталог…",
  "failed": "Не вдалося завантажити цей каталог. Спробуйте пізніше.",
  "retry": "Ще раз",
  "sortTitle": "Сортувати за стовпцем «{col}»",
  "rowTitle": "Перейти до {name}",
  "showing": "Показано {shown} з {n}",
  "showingAll": "Рядків: {n}",
  "none": "Під ці фільтри нічого не підходить.",
  "more": "Показати ще {n}",
  "all": "Усі",
  "search": "Фільтр за назвою",
  "clear": "Скинути фільтри",
  "sourceLabel": "Джерело",
  "licenceLabel": "Ліцензія",
  "sourceTail": ". {text}",
  "asOf": "Станом на {date}",
  "savedCopy": "Наша збережена копія, прочитана {date}",
  "bundledCopy": "Копія, вбудована в мапу, прочитана {date}",
  "unknown": "—"
};
// research train (catalogues): launch archive: begin
COPY.launchArchive = {
  "lead": "Спроб запуску від часів «Супутника-1»: {n} — на навколоземну орбіту й далі. Оберіть одну, щоб полетіти до місця старту.",
  "tableLabel": "Спроби запуску",
  "columns": {
    "date": "Дата (UTC)",
    "vehicle": "Ракета",
    "site": "Космодром",
    "payload": "Корисне навантаження",
    "outcome": "Результат"
  },
  "outcome": {
    "S": "Успіх",
    "F": "Аварія",
    "P": "Частковий успіх",
    "E": "Вибух на старті",
    "A": "Скасування на старті",
    "U": "Невідомо"
  },
  "partial": "Частково, {pct} %",
  "outcomeTitle": "GCAT зараховує йому {pct} % у статистиці надійності",
  "filters": {
    "outcome": "Результат",
    "when": "Коли",
    "country": "Космодром у країні",
    "text": "Ракета, навантаження або космодром"
  },
  "outcomeChips": {
    "all": "Усі",
    "S": "Успіх",
    "F": "Аварія",
    "P": "Частково",
    "other": "Інші"
  },
  "whenAny": "Будь-який рік",
  "decades": "Десятиліття",
  "years": "Роки",
  "decade": "{d}-ті",
  "countryAll": "Будь-де",
  "elsewhere": "Деінде",
  "soviet": "СРСР",
  "noPlace": "GCAT поки не вказує місце цього космодрому, тож глобус не може туди перейти.",
  "flewTo": "На глобусі: {site}, майданчик {pad}",
  "flewToNoPad": "На глобусі: {site}",
  "replay": {
    "title": "Повтор на глобусі",
    "play": "Повтор",
    "pause": "Пауза",
    "playTitle": "Показує кожен запуск від {year} року, два роки за секунду",
    "year": "Рік",
    "yearValue": "{year}: спроб запуску — {n}",
    "reduced": "Рух зменшено: пересувайте повзунок, щоб переходити між роками.",
    "note": "Дуги умовні: кожна починається на справжньому місці старту й іде так, як дозволяє запланована орбіта, до екватора; строго на схід, якщо GCAT не вказує орбіту. Аварія обриває дугу раніше."
  },
  "sourceName": "GCAT, Джонатан Макдавелл",
  "licence": "CC BY 4.0"
};
// research train (catalogues): launch archive: end

// research train (catalogues): sky calendar: begin
COPY.skyCalendar = {
  "lead": "Події на небі з датами, обчислені астрономією самої мапи. Час в UTC.",
  "prev": "Попередній місяць",
  "next": "Наступний місяць",
  "filterLabel": "Показати",
  "cats": {
    "all": "Усе",
    "eclipses": "Затемнення",
    "showers": "Метеорні потоки",
    "moons": "Повні Місяці",
    "planets": "Планети",
    "seasons": "Сонцестояння",
    "missions": "Місії",
    "launches": "Запуски"
  },
  "titles": {
    "shower": "{shower}: максимум",
    "solarTotal": "Повне сонячне затемнення",
    "solarAnnular": "Кільцеподібне сонячне затемнення",
    "solarPartial": "Часткове сонячне затемнення",
    "lunarTotal": "Повне місячне затемнення",
    "lunarPartial": "Часткове місячне затемнення",
    "fullMoon": "Повний Місяць",
    "conjunction": "{a} і {b} поруч на небі",
    "juneSolstice": "Червневе сонцестояння",
    "decemberSolstice": "Грудневе сонцестояння",
    "missionOrbit": "{mission} виходить на орбіту: {world}"
  },
  "details": {
    "shower": "До {zhr} на годину за ідеально темного неба",
    "conjunction": "За {deg}° одне від одного в найбільшому зближенні",
    "fullMoon": "{km} км від Землі",
    "eclipse": "Найбільша фаза в цей час",
    "mission": "Дата агенції, увесь день",
    "launch": "Як його зараз подає Launch Library 2",
    "launchRough": "Точного часу ще не оголошено"
  },
  "when": "{date}, {time} UTC",
  "allDay": "{date}, увесь день",
  "open": "Відкрити мапу в цю мить: {name}",
  "add": "Додати до календаря",
  "addTitle": "Додати «{name}» до свого календаря (файл .ics)",
  "more": "Докладніше",
  "moreTitle": "Сторінка про подію «{name}»",
  "empty": "Цього місяця в нашому календарі нічого немає.",
  "count": "Цього місяця: {n}",
  "subscribe": "Підписатися",
  "subscribeLead": "Застосунок календаря з підпискою перевіряє його раз на день.",
  "subscribeAll": "Підписатися на всі події неба",
  "subscribeTitle": "Підписатися на «{name}» у застосунку календаря",
  "sourceName": "Реєстр сторінок /events/, обчислено з Astronomy Engine",
  "checked": "перевірено людиною {date}",
  "launchesSource": "Запуски: Launch Library 2 (The Space Devs), так, як вони є на мапі",
  "showers": {
    "quadrantids": "Квадрантиди",
    "lyrids": "Ліриди",
    "eta-aquariids": "Ета-Акваріди",
    "alpha-capricornids": "Альфа-Каприкорніди",
    "southern-delta-aquariids": "Південні Дельта-Акваріди",
    "perseids": "Персеїди",
    "draconids": "Драконіди",
    "orionids": "Оріоніди",
    "southern-taurids": "Південні Тауриди",
    "northern-taurids": "Північні Тауриди",
    "leonids": "Леоніди",
    "geminids": "Гемініди",
    "ursids": "Урсиди"
  },
  "feeds": {
    "sky-events.ics": "Усі події неба",
    "eclipses.ics": "Сонячні та місячні затемнення",
    "showers.ics": "Метеорні потоки",
    "moons.ics": "Повні Місяці",
    "planets.ics": "Планети поруч на небі",
    "seasons.ics": "Сонцестояння",
    "missions.ics": "Події місій",
    "sky.ics": "Сонцестояння, зближення планет і місії"
  }
};
// research train (catalogues): sky calendar: end

// research train (catalogues): eclipse checker: begin
COPY.eclipseCheck = {
  "lead": "2 серпня 2027 року тінь Місяця пройде півднем Іспанії, Північною Африкою та Аравією. Оберіть місце, щоб дізнатися, що там буде видно.",
  "placeLabel": "Місце",
  "placeholder": "Місто чи селище",
  "check": "Перевірити",
  "useMine": "Моє розташування",
  "locating": "Питаємо браузер…",
  "denied": "Браузер не повідомив місце.",
  "noMatch": "Місця з такою назвою немає в нашому списку. Спробуйте більше місто поблизу.",
  "suggestions": "Місця",
  "placeRow": "{name}, {country}",
  "yours": "Ваше місце",
  "at": "Місце: {place}",
  "total": "Повне: {dur} темряви",
  "annular": "Кільцеподібне: кільце Сонця протягом {dur}",
  "partial": "Часткове: закрито {pct} Сонця",
  "none": "Звідси не видно: тінь Місяця не проходить через це місце.",
  "below": "Звідси не видно: Сонце під горизонтом.",
  "rises": "Сонце сходить, коли затемнення вже триває.",
  "sets": "Сонце заходить до кінця затемнення.",
  "low": "Сонце низько: потрібен відкритий вид до горизонту.",
  "rows": {
    "obscuration": "Закрито Сонця",
    "magnitude": "Фаза",
    "c1": "Початок",
    "c2": "Початок повної фази",
    "max": "Максимум",
    "c3": "Кінець повної фази",
    "c4": "Кінець",
    "duration": "Повна фаза триває",
    "sunAlt": "Висота Сонця в максимумі"
  },
  "rowsAnnular": {
    "c2": "Початок кільця",
    "c3": "Кінець кільця",
    "duration": "Кільце триває"
  },
  "time": "{utc} UTC · {local} за вашим часом",
  "dur": "{m} хв {s} с",
  "pct": "{n} %",
  "deg": "{n}°",
  "openMap": "Подивитися на глобусі",
  "openTitle": "Відкрити мапу в мить максимуму, над Землею",
  "safety": "Дивіться лише крізь окуляри для затемнень за стандартом ISO 12312-2. Знімайте їх тільки поки Сонце закрите повністю.",
  "method": "Обчислено тут за бесселевими елементами NASA (ΔT 71,7 с), з точністю близько секунди.",
  "sourceName": "Прогнози затемнень GSFC NASA, автор Фред Еспенак",
  "licence": "Матеріали NASA, не захищені авторським правом у США",
  "placesNote": "Місця з Natural Earth (суспільне надбання) і міста самої мапи. Те, що ви вводите, лишається на цій сторінці."
};
// research train (catalogues): eclipse checker: end

// research train (catalogues): asteroids: begin
COPY.neo = {
  "lead": "{rows} з {neo} відомих навколоземних астероїдів: усі небезпечні, усі розміром близько кілометра й більше та всі, що пролетять ближче 0,05 а. о. в найближчі десять років.",
  "tableLabel": "Навколоземні астероїди",
  "whichLabel": "Які",
  "which": {
    "all": "Усі",
    "pha": "Небезпечні",
    "km": "Кілометр і більше",
    "close": "Пролітають близько"
  },
  "classLabel": "Орбіта",
  "classes": {
    "APO": "Аполлони",
    "ATE": "Атони",
    "AMO": "Амури",
    "IEO": "Атіри"
  },
  "classTitles": {
    "APO": "Перетинає орбіту Землі ззовні",
    "ATE": "Перетинає орбіту Землі зсередини",
    "AMO": "Підходить до орбіти Землі ззовні, не перетинаючи її",
    "IEO": "Уся орбіта лежить усередині земної"
  },
  "searchPlaceholder": "Apophis, 2024 YR4, 433",
  "columns": {
    "name": "Назва",
    "size": "Розмір",
    "next": "Найближчий проліт",
    "dist": "Відстань",
    "cls": "Орбіта",
    "dv": "Delta-v",
    "moid": "MOID"
  },
  "km": "{n} км",
  "m": "{n} м",
  "range": "від {min} до {max}",
  "estimated": "{range} (оцінка)",
  "sizeMeasured": "Виміряно JPL",
  "sizeEstimated": "Оцінка за блиском (H {h}): світла брила — менший розмір, темна — більший",
  "ld": "{n} LD",
  "ldTitle": "{n} відстаней до Місяця, {au} а. о., на {kms} км/с",
  "kms": "{n} км/с",
  "au": "{n} а. о.",
  "moidTitle": "Найменша відстань між двома орбітами, а не проліт",
  "passes": "Прольотів у найближчі десять років: {n}",
  "notes": {
    "size": "Розміри — виміри JPL, де вони є, інакше діапазон за блиском: для брили світлої, як кам’яний астероїд, або темної, як вуглецевий.",
    "dv": "Delta-v — оцінка того, як важко дістатися до брили: зміна швидкості від низької навколоземної орбіти до зустрічі (Шумейкер і Гелін, 1978, як рахує таблиця Ленса Беннера). Справжня місія чекає вікна запуску.",
    "place": "Вибір рядка переносить до брили й малює її орбіту. Положення обчислено з орбіти JPL у задачі двох тіл, тож воно виведене й з місяцями після дати орбіти розходиться з даними JPL.",
    "hazard": "«Небезпечний» означає орбіту, що підходить до земної ближче 0,05 а. о., і брилу, більшу приблизно за 140 метрів. Це не прогноз."
  },
  "recordWhy": "У каталозі навколоземних астероїдів, бо {reasons}. Орбіта — підгонка JPL до справжніх спостережень; положення на ній обчислено тут у задачі двох тіл, тож воно виведене.",
  "reasonJoin": ", і ",
  "reasons": {
    "pha": "JPL відносить його до потенційно небезпечних",
    "km": "він близько кілометра або більший",
    "close": "він пролетить ближче 0,05 а. о. від Землі в найближчі десять років"
  },
  "recordSource": "База даних малих тіл NASA/JPL і зближення CNEOS, прочитані {date}",
  "cloud": {
    "title": "Усі нумеровані астероїди",
    "toggle": "Показати найяскравіші нумеровані астероїди точками",
    "shown": "{shown} з {numbered} нумерованих астероїдів, спершу найяскравіші (H {h} і яскравіші)",
    "loading": "Читаємо точки…",
    "failed": "Не вдалося завантажити точки.",
    "more": "Додати ще {n}",
    "all": "Увімкнено всі рівні, що в нас є",
    "legend": {
      "neo": "Навколоземні",
      "belt": "Головний пояс",
      "trojan": "Троянці Юпітера",
      "far": "За Юпітером"
    },
    "note": "Лише точки, обчислені з орбіт JPL у задачі двох тіл і округлені до десятитисячної їхньої відстані від Сонця. Не всі астероїди: тьмяні не показано."
  },
  "sourceSbdb": "База даних малих тіл NASA/JPL (орбіти)",
  "sourceCad": "Зближення NASA/JPL CNEOS (прольоти)",
  "licence": "Суспільне надбання (NASA/JPL)"
};
// research train (catalogues): asteroids: end

// research train (catalogues): exoplanets: begin
COPY.exoExplorer = {
  "lead": "Усі підтверджені планети біля інших зір, будь-які два числа одне проти одного. Торкніться точки, щоб полетіти туди.",
  "views": "Види",
  "presets": {
    "periodRadius": "Тривалість року й розмір",
    "zone": "Світло зорі й зоря (зона придатності до життя)",
    "massRadius": "Маса й розмір",
    "years": "Відкриття за роками"
  },
  "xLabel": "По горизонталі",
  "yLabel": "По вертикалі",
  "scaleLabel": "Шкала: {axis}",
  "linear": "Лінійна",
  "log": "Лог",
  "axes": {
    "period": "Тривалість року",
    "radius": "Розмір",
    "mass": "Маса",
    "distance": "Відстань",
    "year": "Рік відкриття",
    "starTeff": "Температура зорі",
    "starRadius": "Розмір зорі",
    "aAu": "Розмір орбіти",
    "insol": "Отримане світло",
    "teq": "Температура планети",
    "starMass": "Маса зорі"
  },
  "units": {
    "period": "діб",
    "radius": "Земель",
    "mass": "Земель",
    "distance": "св. р.",
    "year": "",
    "starTeff": "K",
    "starRadius": "Сонць",
    "aAu": "а. о.",
    "insol": "Земля = 1",
    "teq": "K",
    "starMass": "Сонць"
  },
  "axisTitle": "{name} ({unit})",
  "methods": "Чим відкрито",
  "method": {
    "transit": "Транзит",
    "rv": "Похитування",
    "microlensing": "Мікролінзування",
    "imaging": "Знімок",
    "other": "Інші способи"
  },
  "methodTitle": "Показати чи сховати планети, відкриті методом «{method}»",
  "drawn": "Намальовано планет: {n}.",
  "missing": "У {n} немає значення по одній із двох осей.",
  "nonPositive": "У {n} значення нуль або менше, його не можна поставити на логарифмічну шкалу.",
  "hidden": "{n} сховані кнопками «Чим відкрито».",
  "canvasLabel": "{y} проти {x}: {n} планет. Стрілки перебирають їх, Enter відкриває.",
  "readout": "{name}: {x}, {y}. {method}",
  "readoutHint": "Наведіть на точку або виберіть графік і користуйтеся стрілками.",
  "open": "Відкрити {name}",
  "noRecord": "{name} поки немає на мапі.",
  "zoneBoth": "Зелена смуга: де могла б триматися рідка вода, для кожної температури зорі (Kopparapu et al. 2014). Світліша: ширша, оптимістична смуга.",
  "zoneSun": "Зелена смуга: зона придатності до життя для зорі, схожої на Сонце (Kopparapu et al. 2014). У холодніших зір вона припадає на менше світла.",
  "zoneNone": "Виберіть «Отримане світло» на одній із осей, щоб побачити зону придатності до життя.",
  "zoneLab": "Спробуйте зону придатності до життя в Лабораторії",
  "honesty": "Виміряні значення зі зведеної таблиці Архіву; розмір орбіти, світло, температура планети й маса зорі — власні значення Архіву, і частину з них він обчислив з інших стовпців. Маси й розміри, задані лише як межі, не показано.",
  "extraMissing": "Не вдалося прочитати додаткові стовпці: розмір орбіти, світло, температура планети й маса зорі не мають значень.",
  "source": "NASA Exoplanet Archive, зведена таблиця (DOI 10.26133/NEA13)",
  "licence": "Загальнодоступно; Архів просить зазначати його",
  "fresh": {
    "chip": "Нові за місяць",
    "lead": "Планети, які NASA Exoplanet Archive опублікував з {from} по {to}, спершу найновіші. Торкніться планети, щоб полетіти туди.",
    "meaning": "Опубліковано: день, коли Архів оприлюднив дані зі статті про відкриття планети. Сама стаття часто виходила на тижні чи місяці раніше.",
    "tableLabel": "Планети, опубліковані Архівом за останні 30 днів",
    "colPlanet": "Планета",
    "colReleased": "Опубліковано",
    "releasedTitle": "День, коли NASA Exoplanet Archive оприлюднив дані зі статті про відкриття {name}",
    "empty": "За останні 30 днів нових планет немає.",
    "emptyRead": "За останні 30 днів нових планет немає. Нашу копію Архіву прочитано {date}.",
    "noDates": "Дат публікації немає: вони приходять з нашою щотижневою збереженою копією Архіву, а в цій їх немає.",
    "source": "NASA Exoplanet Archive, таблиця планетних систем (DOI 10.26133/NEA12)"
  }
};
// research train (catalogues): exoplanets: end

// research train (catalogues): end

// Morpho-kinematic planetary nebulae and Wolf-Rayet bubbles (2026-11-30)
Object.assign(COPY, {
  "deepButterfly": {
    "card": {
      "butterfly": "Намальовано за справжньою фотографією: світло, кольори й місця на небі взято з неї. Глибина — модель Space Radar. Ще не перевірено астрономом."
    },
    "rows": {
      "dso-butterfly-nebula": [
        [
          "Світло",
          "З фотографії, без зір: місце на небі, колір і яскравість кожної точки."
        ],
        [
          "Глибина",
          "Змодельована. Фотографія не має глибини: Space Radar розмістив точки на формі, яку підказують опубліковані дослідження. Вигляд збоку — наше найкраще уявлення, а не вимірювання."
        ],
        [
          "Фотографія",
          "NASA, ESA and the Hubble SM4 ERO Team · public domain"
        ],
        [
          "Перевірка",
          "Цей рисунок ще не перевірений астрономом."
        ]
      ]
    },
    "how": "Порівняння знімків «Габбла», зроблених з інтервалом у десять років, з ешеле-спектрами високої роздільної здатності показує, що кожен вузол у крилах Метелика летить прямо назовні зі швидкістю, пропорційною відстані від центральної талії, визначаючи і відстань у 3 800 світлових років, і тривимірний нахил (Szyszka and others, 2011; Meaburn and others, 2005, 2008)."
  },
  "deepSaturnNebula": {
    "card": {
      "saturn-nebula": "Намальовано за справжньою фотографією: світло, кольори й місця на небі взято з неї. Глибина — модель Space Radar. Ще не перевірено астрономом."
    },
    "rows": {
      "dso-saturn-nebula": [
        [
          "Світло",
          "З фотографії, без зір: місце на небі, колір і яскравість кожної точки."
        ],
        [
          "Глибина",
          "Змодельована. Фотографія не має глибини: Space Radar розмістив точки на формі, яку підказують опубліковані дослідження. Вигляд збоку — наше найкраще уявлення, а не вимірювання."
        ],
        [
          "Фотографія",
          "NASA/ESA Hubble data, processed by Judy Schmidt · CC BY 2.0"
        ],
        [
          "Перевірка",
          "Цей рисунок ще не перевірений астрономом."
        ]
      ]
    },
    "how": "Довгощілинна ешеле-спектроскопія вздовж дванадцяти позиційних кутів дозволила виміряти доплерівську швидкість кожного іона в NGC 7009 і томографічно розділити туманність на внутрішній витягнутий обід, зовнішню бочку та полярні анси (Sabbadin and others, 2004; Steffen and others, 2009)."
  },
  "deepEskimo": {
    "card": {
      "eskimo": "Намальовано за справжньою фотографією: світло, кольори й місця на небі взято з неї. Глибина — модель Space Radar. Ще не перевірено астрономом."
    },
    "rows": {
      "dso-eskimo-nebula": [
        [
          "Світло",
          "З фотографії, без зір: місце на небі, колір і яскравість кожної точки."
        ],
        [
          "Глибина",
          "Змодельована. Фотографія не має глибини: Space Radar розмістив точки на формі, яку підказують опубліковані дослідження. Вигляд збоку — наше найкраще уявлення, а не вимірювання."
        ],
        [
          "Фотографія",
          "NASA, ESA, Andrew Fruchter (STScI), and the ERO team (STScI + ST-ECF) · public domain"
        ],
        [
          "Перевірка",
          "Цей рисунок ще не перевірений астрономом."
        ]
      ]
    },
    "how": "Оскільки туманність Ескімос видно майже вздовж її полярної осі, її справжня 3D-форма залишалася прихованою, доки зрізи доплерівських швидкостей не відокремили швидкий (115 км/с) внутрішній еліпсоїд від повільного (24 км/с) екваторіального кільця радіальних струменів навколо нього (García-Díaz and others, 2012)."
  },
  "deepThorsHelmet": {
    "card": {
      "thors-helmet": "Намальовано за справжньою фотографією: світло, кольори й місця на небі взято з неї. Глибина — модель Space Radar. Ще не перевірено астрономом."
    },
    "rows": {
      "dso-thors-helmet": [
        [
          "Світло",
          "З фотографії, без зір: місце на небі, колір і яскравість кожної точки."
        ],
        [
          "Глибина",
          "Змодельована. Фотографія не має глибини: Space Radar розмістив точки на формі, яку підказують опубліковані дослідження. Вигляд збоку — наше найкраще уявлення, а не вимірювання."
        ],
        [
          "Фотографія",
          "SSRO/PROMPT/CTIO and NOIRLab/NSF/AURA · CC BY 4.0"
        ],
        [
          "Перевірка",
          "Цей рисунок ще не перевірений астрономом."
        ]
      ]
    },
    "how": "Радіокарти в лінії 21 см і кінематика оптичних емісійних ліній навколо зорі Вольфа — Рає WR 7 простежують як сферичну вітрову бульбашку, що розширюється зі швидкістю 26 км/с, так і перепад густини, де оболонка гальмується об молекулярну хмару з одного боку й проривається двома вигнутими рогами з іншого (Cappa and others, 1999; Toalá and others, 2015)."
  }
});

// batch b: begin (the galaxies and the Bullet Cluster read off their photographs, 2026-11-30; machine-drafted)
Object.assign(COPY, {
  "deepPhotoGalaxies": {
    "card": {
      "cartwheel": "Намальовано за справжньою фотографією: світло, кольори й місця на небі взято з неї. Глибина — модель Space Radar. Ще не перевірено астрономом.",
      "hoag": "Намальовано за справжньою фотографією: світло, кольори й місця на небі взято з неї. Глибина — модель Space Radar. Ще не перевірено астрономом.",
      "ngc4565": "Намальовано за справжньою фотографією: світло, кольори й місця на небі взято з неї. Глибина — модель Space Radar. Ще не перевірено астрономом.",
      "bullet-cluster": "Намальовано за справжньою фотографією: світло, кольори й місця на небі взято з неї. Глибина — модель Space Radar. Ще не перевірено астрономом.",
      "m82": "Намальовано за двома справжніми фотографіями, «Габбла» і «Вебба». Осторонь вигляду із Землі диск і глибина вітру — модель Space Radar. Ще не перевірено астрономом.",
      "el-gordo": "Намальовано за знімком галактик «Вебба» і рентгенівським знімком газу «Чандри». Глибина — модель Space Radar. Ще не перевірено астрономом.",
      "radcliffe-wave": "Намальовано за виміряними місцями хмар і молодих скупчень. Газ між ними та кольори — ілюстрація Space Radar. Ще не перевірено астрономом."
    },
    "rows": {
      "dso-cartwheel-galaxy": [
        [
          "Світло",
          "З фотографії, без зір: місце на небі, колір і яскравість кожної точки."
        ],
        [
          "Глибина",
          "Змодельована. Фотографія не має глибини: Space Radar розмістив точки на формі, яку підказують опубліковані дослідження. Вигляд збоку — наше найкраще уявлення, а не вимірювання."
        ],
        [
          "Фотографія",
          "NASA, ESA, CSA, STScI · public domain"
        ],
        [
          "Перевірка",
          "Цей рисунок ще не перевірений астрономом."
        ]
      ],
      "dso-hoags-object": [
        [
          "Світло",
          "З фотографії, без зір: місце на небі, колір і яскравість кожної точки."
        ],
        [
          "Глибина",
          "Змодельована. Фотографія не має глибини: Space Radar розмістив точки на формі, яку підказують опубліковані дослідження. Вигляд збоку — наше найкраще уявлення, а не вимірювання."
        ],
        [
          "Фотографія",
          "NASA and The Hubble Heritage Team (STScI/AURA) · public domain"
        ],
        [
          "Перевірка",
          "Цей рисунок ще не перевірений астрономом."
        ]
      ],
      "dso-needle-galaxy": [
        [
          "Світло",
          "З фотографії, без зір: місце на небі, колір і яскравість кожної точки."
        ],
        [
          "Глибина",
          "Змодельована. Фотографія не має глибини: Space Radar розмістив точки на формі, яку підказують опубліковані дослідження. Вигляд збоку — наше найкраще уявлення, а не вимірювання."
        ],
        [
          "Фотографія",
          "KPNO/NOIRLab/NSF/AURA/Bruce Hugo and Leslie Gaul/Adam Block · CC BY 4.0"
        ],
        [
          "Перевірка",
          "Цей рисунок ще не перевірений астрономом."
        ]
      ],
      "exotic-cl-bullet-cluster": [
        [
          "Світло",
          "З фотографії, без зір: місце на небі, колір і яскравість кожної точки."
        ],
        [
          "Глибина",
          "Змодельована. Фотографія не має глибини: Space Radar розмістив точки на формі, яку підказують опубліковані дослідження. Вигляд збоку — наше найкраще уявлення, а не вимірювання."
        ],
        [
          "Газ",
          "З рентгенівського знімка «Чандри». Рентгенівські промені не мають кольору для ока: рожевий — умовний колір."
        ],
        [
          "Темна матерія",
          "Не намальована. Вона не світить: астрономи судять про неї з того, як вона викривляє світло галактик за нею."
        ],
        [
          "Фотографія",
          "NASA, ESA, CSA, STScI, J. Jee, S. Cha, K. Finner · CC BY 4.0; NASA/CXC/CfA/M. Markevitch et al."
        ],
        [
          "Перевірка",
          "Цей рисунок ще не перевірений астрономом."
        ]
      ],
      "dso-m82": [
        [
          "Світло",
          "Виміряне: на лінії погляду із Землі місце, колір і яскравість кожної точки взято з фотографій, без яскравих зір."
        ],
        [
          "Вітер",
          "Газ і пил, викинуті з ядра. Світло водню зі знімка «Габбла» та інфрачервоне світіння пилу зі знімка «Вебба» намальовано разом червоним: це умовний колір."
        ],
        [
          "Глибина",
          "Змодельована. Нитки вітру лежать на порожнистому подвійному конусі, а осторонь вигляду із Землі диск — модель з опублікованими нахилом, баром і рукавами. Пилові смуги та вузли наші, за знімком «Габбла»."
        ],
        [
          "Фотографія",
          "NASA, ESA and The Hubble Heritage Team (STScI/AURA) · public domain; NASA, ESA, CSA, A. Smercina (STScI), T. Williams (University of Manchester), A. Pagan (STScI) · CC BY 4.0"
        ],
        [
          "Перевірка",
          "Цей рисунок ще не перевірений астрономом."
        ]
      ],
      "exotic-cl-el-gordo": [
        [
          "Світло",
          "Виміряне: місце, колір і яскравість галактик, зі знімка «Вебба», трохи тепліші. Які з них належать скупченню, визначено за кольором і формою, а не за червоним зміщенням кожної."
        ],
        [
          "Глибина",
          "Змодельована: кожна галактика стоїть на випадковій глибині у своєму скупченні, а газ так само глибокий, як широкий."
        ],
        [
          "Газ",
          "З рентгенівського знімка «Чандри», у формі комети. Рентгенівські промені не мають кольору для ока: синій — умовний колір."
        ],
        [
          "Не намальовано",
          "Червоні дуги на знімку «Вебба» — далекі галактики позаду, викривлені тяжінням скупчення. Їх тут немає, як і зір та галактик спереду. Не намальована й темна матерія: вона не світить."
        ],
        [
          "Фотографія",
          "NASA, ESA, CSA, J. Diego, B. Frye, P. Kamieneski, T. Carleton, R. Windhorst, A. Pagan, J. Summers, J. D’Silva, A. Koekemoer, A. Robotham · CC BY 4.0; NASA/CXC/Rutgers/J. Hughes et al."
        ],
        [
          "Перевірка",
          "Цей рисунок ще не перевірений астрономом."
        ]
      ],
      "dso-radcliffe-wave": [
        [
          "Виміряно",
          "128 променів зору до хмар, 54 до розрідженого газу між ними та 89 молодих скупчень, кожне на відстані, яку дають його зорі (Цукер та ін. 2020; Алвеш та ін. 2020; Коніцка та ін. 2024)."
        ],
        [
          "Змодельовано",
          "Крива, вздовж якої лежить газ, — опубліковане найкраще наближення: близько 9 000 світлових років завдовжки, з підйомами і спусками приблизно на 500 світлових років крізь площину Чумацького Шляху."
        ],
        [
          "Ілюстрація",
          "Кожна нитка газу вздовж цієї кривої, її видима товщина та кольори: теплі для хмар, синій для розрідженого газу. Це не фотографія, і око майже нічого б не побачило."
        ],
        [
          "Поруч",
          "Пил навколо Сонця взято з іншої карти тих самих хмар (Еденгофер та ін. 2024), у тих самих осях."
        ],
        [
          "Перевірка",
          "Цей рисунок ще не перевірений астрономом."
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
   "ic443": "Намальовано за справжньою фотографією: світло, кольори й місця на небі взято з неї. Глибина — модель Space Radar. Ще не перевірено астрономом.",
   "tycho": "Намальовано за справжньою фотографією: світло, кольори й місця на небі взято з неї. Глибина — модель Space Radar. Ще не перевірено астрономом.",
   "sn1006": "Намальовано за справжньою фотографією: світло, кольори й місця на небі взято з неї. Глибина — модель Space Radar. Ще не перевірено астрономом.",
   "boomerang": "Намальовано за справжньою фотографією: світло, кольори й місця на небі взято з неї. Глибина — модель Space Radar. Ще не перевірено астрономом.",
   "bubble": "Намальовано за справжньою фотографією: світло, кольори й місця на небі взято з неї. Глибина — модель Space Radar. Ще не перевірено астрономом."
  },
  "rows": {
   "dso-ic-443": [
    [
     "Світло",
     "З фотографії, без зір: місце на небі, колір і яскравість кожної точки."
    ],
    [
     "Кольори",
     "Світіння різних газів, кожному з яких автори знімка дали свій колір. Око побачило б інакше."
    ],
    [
     "Глибина",
     "Змодельована. Фотографія не має глибини: Space Radar розмістив точки на формі, яку підказують опубліковані дослідження. Вигляд збоку — наше найкраще уявлення, а не вимірювання."
    ],
    [
     "Фотографія",
     "Carsten Frenzl · CC BY 2.0"
    ],
    [
     "Перевірка",
     "Цей рисунок ще не перевірений астрономом."
    ]
   ],
   "dso-tycho-remnant": [
    [
     "Світло",
     "З фотографії, без зір: місце на небі, колір і яскравість кожної точки."
    ],
    [
     "Кольори",
     "Рентгенівські промені, яких око не бачить, показано кольорами: червоний — найменш енергійні, синій — найенергійніші."
    ],
    [
     "Глибина",
     "Змодельована. Фотографія не має глибини: Space Radar розмістив точки на формі, яку підказують опубліковані дослідження. Вигляд збоку — наше найкраще уявлення, а не вимірювання."
    ],
    [
     "Фотографія",
     "NASA/CXC/Chinese Academy of Sciences/F. Lu et al. · public domain"
    ],
    [
     "Перевірка",
     "Цей рисунок ще не перевірений астрономом."
    ]
   ],
   "dso-sn-1006": [
    [
     "Світло",
     "З фотографії, без зір: місце на небі, колір і яскравість кожної точки."
    ],
    [
     "Кольори",
     "Рентгенівські промені, яких око не бачить, показано кольорами: червоний — найменш енергійні, синій — найенергійніші."
    ],
    [
     "Глибина",
     "Змодельована. Фотографія не має глибини: Space Radar розмістив точки на формі, яку підказують опубліковані дослідження. Вигляд збоку — наше найкраще уявлення, а не вимірювання."
    ],
    [
     "Фотографія",
     "NASA/CXC/Middlebury College/F. Winkler · public domain"
    ],
    [
     "Перевірка",
     "Цей рисунок ще не перевірений астрономом."
    ]
   ],
   "dso-boomerang-nebula": [
    [
     "Світло",
     "З фотографії, без зір: місце на небі, колір і яскравість кожної точки."
    ],
    [
     "Кольори",
     "Світло одного фільтра, забарвлене авторами знімка в синій. Око побачило б інакше."
    ],
    [
     "Глибина",
     "Змодельована. Фотографія не має глибини: Space Radar розмістив точки на формі, яку підказують опубліковані дослідження. Вигляд збоку — наше найкраще уявлення, а не вимірювання."
    ],
    [
     "Фотографія",
     "European Space Agency, NASA · public domain"
    ],
    [
     "Перевірка",
     "Цей рисунок ще не перевірений астрономом."
    ]
   ],
   "dso-bubble-nebula": [
    [
     "Світло",
     "З фотографії, без зір: місце на небі, колір і яскравість кожної точки."
    ],
    [
     "Кольори",
     "Світіння різних газів, кожному з яких автори знімка дали свій колір. Око побачило б інакше."
    ],
    [
     "Глибина",
     "Змодельована. Фотографія не має глибини: Space Radar розмістив точки на формі, яку підказують опубліковані дослідження. Вигляд збоку — наше найкраще уявлення, а не вимірювання."
    ],
    [
     "Фотографія",
     "NASA, ESA, Hubble Heritage Team · public domain"
    ],
    [
     "Перевірка",
     "Цей рисунок ще не перевірений астрономом."
    ]
   ]
  }
 }
});
// batch A: end
// The search's miss while a layer is not loaded (copy/en.searchwait.js, live fault of 2026-12-02), machine-drafted, agent-reviewed
COPY.searchWait = {
  "network": "Ще не завантажено: підсвіти {name}, щоб шукати серед його супутників.",
  "light": "Підсвітити {name}",
  "lightTitle": "Підсвітити {name} на глобусі й шукати знову",
  "lighting": "Завантажується {name}…",
  "deferred": "«{q}» немає серед того, що вже завантажено.",
  "loadRest": "Завантажити решту",
  "loadRestTitle": "Завантажити шари, які чекають увімкнення, і шукати знову",
  "loadingRest": "Завантажується решта…",
  "loading": "«{q}» немає серед того, що вже надійшло. Ще завантажується.",
  "unread": "«{q}» немає серед завантаженого. Деякі шари не вдалося прочитати."
};

// research train (ops), Compare dates (forge #563): begin -- machine-translated, agent-reviewed 2026-12-03 (not native-reviewed).
// The Earth events pane's swipe between two days of NASA GIBS's true-colour photograph (copy/en.ops.js ops.events.compare).
COPY.ops.events.compare = {
  "open": "Порівняти дати",
  "title": "Це місце у два дні",
  "close": "Закрити порівняння дат",
  "lead": "Щоденний супутниковий знімок NASA: {name}, близько {km} км упоперек.",
  "first": "Перший день",
  "second": "Другий день",
  "range": "Будь-який день з {min} по {max}.",
  "swipe": "Зсув між двома днями",
  "only": "Лише {date}",
  "split": "{date} на {n}% знімка",
  "side": "{side}: {date}, {credit}",
  "left": "Ліворуч від лінії",
  "right": "Праворуч від лінії",
  "credit": "NASA GIBS, VIIRS на NOAA-20, природні кольори",
  "defaults": "Відкрито на дні перед першим повідомленням NASA і на останньому повному дні.",
  "early": "Перше повідомлення NASA старше за ці знімки, тож перший день — їхній перший.",
  "mark": "Кільце — останнє повідомлене місце події.",
  "honest": "Справжні знімки, один проліт на день: хмари справжні й можуть закривати землю; чорні смуги — проміжки між прольотами.",
  "loading": "Запитуємо два знімки в NASA…",
  "blank": "NASA не має знімка цього місця за {date}.",
  "failed": "NASA GIBS не відповів за {date}. Спробуйте інший день."
};
COPY.eventCompareCard = {"open": "Порівняти дати", "openTitle": "Це місце на щоденних знімках NASA у два дні"};
// research train (ops), Compare dates: end

// The rung's key of its marks (copy/en.stagekey.js, forge internal #285), machine-drafted, agent-reviewed (not native-reviewed)
COPY.stageKey = {
  "title": "Що означають позначки",
  "close": "Закрити легенду",
  "note": "Усі шари та їхні кольори — у розділі «Що показати».",
  "marks": {
    "planets": "Зоря з планетами",
    "extremes": "Чорна діра, мертва зоря або коричневий карлик",
    "named": "Туманність, скупчення чи галактика: видно з форми",
    "clusters": "Зоряне скупчення: сіро-синє, зблизька кільце з точок",
    "galaxies": "Галактика з власною карткою",
    "typed": "Галактика, колір за типом: теплий, білий, синій",
    "inferred": "Галактика з виведеною, не виміряною відстанню"
  }
};

// models/layers-3: what of a small body's shape was measured (copy/en.later.js objectSeenLater), machine-drafted, agent-reviewed (not native-reviewed)
COPY.objectSeenLater = {
  "lutetiaAo": "форму побудовано за знімками із Землі з адаптивною оптикою й підігнано під зміни блиску ще до прольоту Rosetta: контур виміряно, дрібні деталі ні",
  "form67p": "намальовано як ядро комети, таке тіло загалом, а не саме це: дві частини розмірів, опублікованих ЄКА, близько 4,1 і 2,6 км завдовжки, з’єднані перешийком; форма наша",
  "phoebe": "форму побудовано за знімками «Кассіні» під час прольоту в червні 2004 року; ця версія, спрощена тут, показує деталі розміром у кілька кілометрів і не дрібніші, а те, чого «Кассіні» не бачив, добудовано підгонкою, а не знято",
  "pallas": "форму побудовано за знімками з Землі, зробленими з адаптивною оптикою Дуже великого телескопа, і підігнано під зміни його блиску: великі кратери видно, дрібніші деталі — ні",
  "convex": "форму підігнано під зміни блиску під час обертання, а не знято: це опукла модель, тому западини, якщо вони є, не намальовано; розмір — виміряний",
  "apophis": "форму підігнано під зміни блиску, а не знято: це опукла модель, тож западин, якщо вони є, не намальовано. Апофіс перекидається, з двома періодами — близько 27,4 і 262 годин; тут він намальований нерухомим, в осях своєї моделі",
  "halley": "намальовано як ядро комети — як приклад такого роду, а не саме цей об’єкт: пропорції — як у комети Галлея, близько 15 на 8 на 8 км, а форма наша. Власну форму ядра, відновлену за знімками «Джотто» і «Вег» 1986 року, тут не намальовано",
  "axes": "його виміряні розмір і пропорції, три осі за опублікованими даними; поверхня наша, як і те, куди він повернутий",
  "axesProlate": "його виміряні розмір і пропорції: довжина й ширина за опублікованими даними, товщину взято рівною ширині, як у самому вимірюванні; поверхня наша, як і те, куди він повернутий",
  "axesLobes": "його виміряні розмір і пропорції та дві частини, які побачив New Horizons, у їхніх розмірах; поверхня наша, як і місце, де частини стикаються, і те, куди він повернутий",
  "oumuamua": "намальовано як довгий тонкий камінь, ушестеро довший, ніж завширшки: форму виведено з того, як його блиск зростав і спадав під час обертання, а не побачено. Це може бути й плаский диск, а завдовжки він десь від 100 до 1000 м; поверхня наша"
};
