// ru: Russian, the words of site/js/copy/en.js, en.later.js, en.facts.js and the Moments files (release 1.6.3, public translation issues).
// Fetched by copy/index.js only when the page speaks Russian (?lang=ru); hidden until a native reader has signed off (docs/TRANSLATING.md).
//
// STATUS (12 Dec 2026): MACHINE-TRANSLATED, read against the English by an agent, NOT yet by a native speaker (META.review
// below says the same). copy/lang.js registers it `offered: true, review: 'machine'`: a browser in this language gets it, and
// the page says, once on the first visit (ui/mtnote.js) and at the head of every static page, that it is translated
// by machine from the English original, with a link to it. A native speaker's review makes it 'native' (docs/TRANSLATING.md).
//
// CHOICES, so a reviewer can disagree with them:
//   * Register: «вы» (neutral, polite); buttons and titles are mostly imperative infinitives or nouns.
//   * Honesty words, one each: измерено (measured), рассчитано (worked out/computed/propagated), смоделировано (modelled), иллюстративно (illustrative), восстановлено (reconstructed), рисунок художника (artist's impression), образец (sample).
//   * Planets and moons use standard Russian (Юпитер, Ио, Титан, Энцелад, Харон, Луна, Солнце); human names are in Cyrillic (Гагарин, Армстронг, Королёв, Уайсмен).
//   * Spacecraft, telescopes, agencies and catalogues keep their Latin names (Voyager 2, Cassini, Hubble, Webb, NASA JPL); only МКС and Тяньгун are Cyrillic, since the app shows them so.
//   * Counted nouns avoid Russian agreement: «Остановок: {n}», «объектов: {n}»; short forms for units: мин, ч, дн., л. (years), св. лет, а. е.; a few spots (e.g. «{n} л. назад» for years ago) stay approximate.
//   * Number words (numberWords) are masculine nominative, with «ноль» for none; rightNow.storms is written «{n} — столько штормов кружит сейчас» because the code capitalises the word.
//   * Compass words are nominative so «Смотрите на {dir}» works; «в направлении» phrases use «направление — {az}» since no prepositional forms exist.
//   * RULES.plural: three forms (1 / 2-4 / 5+) with «one» and «few|many»; fractions take the genitive singular. Articles: none.
//   * Gagarin's and Korolev's quotes are given in Russian (said in Russian); Armstrong's stay English. «Косберг сработал!» and «Вижу Землю…» are back-translations from the English: check against the originals.
//   * Unsure: moon class «Естественный спутник» vs satellite «Спутник»; tab «Ночью» for Tonight; Look panel «Облик» with modes «Измерено» / «Кино»; articles, exoface.a/an and theWord are a zero-width space (an empty string would show the English).
//   * Planet-class strings that need case (e.g. {parent}, {world}, {name} after prepositions) are phrased with a colon or dash to avoid declining names from data.

export const META = {
  code: "ru",
  name: "Русский",
  english: "Russian",
  review: { status: 'agent-reviewed', by: [], note: 'Machine-translated, agent-reviewed against the English on 2026-11-14 (terms, numbers, units, names, slots), with the pages a search engine reads. Not native-reviewed yet (docs/TRANSLATING.md, Review).' },
};

export const RULES = {
  decimal: ',',
  /** Russian has no indefinite article. */
  article() {
    return '';
  },
  /**
   * Three forms. `one` is the form after 1 ("минута"); `many` is "few|many", e.g. "минуты|минут".
   * Integers: 1, 21, 31... take `one`; 2-4 (but not 12-14) take few; the rest take many.
   * A fractional number ("1,5 часа") takes the genitive singular, which is the few form.
   */
  plural(n, one, many) {
    const [few, lots] = String(many).split('|');
    const few2 = few || one;
    const lots2 = lots || few2;
    const a = Math.abs(Number(n));
    if (!Number.isFinite(a)) return lots2;
    if (a !== Math.floor(a)) return few2;
    const m10 = a % 10;
    const m100 = a % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few2;
    return lots2;
  },
};

export const COPY = {
  "layerSentence": { "pha": "2557 астероидов, чьи орбиты проходят ближе 0,05 а. е. к орбите Земли и размером больше примерно 140 метров, каждый там, где он находится сегодня, по расчёту от орбиты JPL на 9 июня 2026 года. Это название по размеру и орбите, а не прогноз." },
  "app": {
    "name": "Space Radar",
    "bootSky": "Строим небо…",
    "bootEarth": "Размещаем Землю…",
    "bootCatalogues": "Читаем каталоги…",
    "tagline": "Всё, что движется вокруг Земли, — там, где оно на самом деле, прямо сейчас.",
    "sceneSelected": "Карта космоса с настоящими положениями объектов. Выбран объект «{name}»: что это такое, рассказывает его карточка в панели рядом с картой."
  },
  "compareText": {
    "size": [
      "примерно с тостер",
      "примерно со стиральную машину",
      "примерно с легковой автомобиль",
      "примерно с автобус",
      "примерно с дом",
      "примерно с 15-этажный дом",
      "примерно с 25-этажный дом",
      "примерно с футбольное поле",
      "примерно с 40-этажную башню",
      "примерно с круизный лайнер",
      "примерно с самое высокое здание на Земле",
      "примерно с небольшую гору",
      "примерно с город"
    ],
    "magnitude": [
      "блеск как у полной Луны",
      "ярче любой звезды и любой планеты",
      "блеск как у Венеры",
      "блеск как у самых ярких звёзд",
      "блеск как у обычной звезды",
      "едва видно в тёмном месте",
      "слишком тускло, чтобы увидеть без телескопа"
    ],
    "speed": [
      "{n} км/ч, как на автостраде",
      "{n} км/ч, примерно как у авиалайнера",
      "{n} км/ч, быстрее винтовочной пули",
      "{n} км/ч, около {m} км каждую минуту"
    ],
    "driving": "{n} км вверх: {h} {word} езды, если бы дорога шла прямо вверх",
    "hour": "час",
    "hours": "часа|часов",
    "up": "{n} км вверх",
    "moon": "{ld}× расстояния до Луны",
    "lightMinutes": "{lt} св. мин от нас",
    "lightHours": "{lh} св. ч от нас",
    "compass": [
      "север",
      "северо-северо-восток",
      "северо-восток",
      "востоко-северо-восток",
      "восток",
      "востоко-юго-восток",
      "юго-восток",
      "юго-юго-восток",
      "юг",
      "юго-юго-запад",
      "юго-запад",
      "западо-юго-запад",
      "запад",
      "западо-северо-запад",
      "северо-запад",
      "северо-северо-запад"
    ]
  },
  "numberWords": [
    "ноль",
    "один",
    "два",
    "три",
    "четыре",
    "пять",
    "шесть",
    "семь",
    "восемь",
    "девять",
    "десять"
  ],
  "shell": {
    "sideLabel": "Обзор",
    "backTo": "Назад: {where}",
    "backChevron": "‹",
    "openChevron": "›",
    "results": "Результаты по «{q}»",
    "search": "Поиск",
    "sources": "Источники",
    "passport": "Паспорт",
    "find": "Найти",
    "catalogue": "Каталоги",
    "card": "Карточка",
    "reopen": "Вернуться к: {name}",
    "close": "Закрыть: {name}",
    "expand": "Показать панель",
    "collapse": "Скрыть панель",
    "panelKey": "[",
    "keyed": "{label} ({key})",
    "topLabel": "Поиск и инструменты"
  },
  "tabs": {
    "label": "Где",
    "earth": "Земля",
    "planets": "Планеты",
    "stars": "Звёзды",
    "tonight": "Ночью"
  },
  "rightNow": {
    "title": "Сейчас",
    "storms": "{n} — столько штормов кружит сейчас; сильнейший — {name}.",
    "stormOne": "Сейчас кружит один шторм: {name}.",
    "clouds": "Облака сегодня",
    "people": "Люди в космосе",
    "iss": "МКС",
    "tiangong": "Тяньгун",
    "crewAt": "{n} на станции {name}"
  },
  "statusLine": {
    "reading": "Читаем источники",
    "read": "Прочитано за визит: {n}",
    "readOne": "Прочитан один за визит",
    "stale": "Устарело: {n}",
    "failed": "Не удалось прочитать: {n}",
    "oldest": "самый старый: {age}",
    "open": "Открыть источники",
    "label": "{text}. Открыть источники",
    "offline": "Нет сети: показаны сохранённые копии ({age})",
    "offlineNone": "Нет сети: на этом устройстве нет сохранённых копий"
  },
  "mission": {
    "title": "Миссия",
    "count": "{i} из {n}",
    "navLabel": "События: {name}",
    "prev": "Более раннее событие",
    "next": "Более позднее событие",
    "when": "{date}, {time} UTC",
    "predicted": "{when} (прогноз)",
    "go": "Перейти к этому моменту",
    "goTitle": "Поставить часы на этот момент и показать его",
    "here": "Часы стоят на этом моменте. Кнопка «Сейчас» вернёт их.",
    "noteSite": "Карта может показать это место в тот день, при освещении того дня.",
    "notePath": "У карты есть траектория на тот день.",
    "noteCruise": "Своей траектории на тот день у нас нет. Положение объекта «{name}» — это прямая линия назад от места, где его измеряют сейчас, с точностью около одной астрономической единицы.",
    "noteNone": "Для «{name}» на карте нет траектории на тот день, поэтому часы остаются на месте.",
    "noteNoneWorld": "Для «{name}» на карте нет траектории на тот день, поэтому часы остаются на месте. Но тело, с которым он встретился, показано на любую дату.",
    "seeWorld": "Показать: {world} в тот день",
    "seeWorldTitle": "Поставить часы на тот день и перейти: {world}. Самого объекта «{name}» там не видно",
    "all": "Все события: {n}",
    "fewer": "Скрыть список",
    "source": "Даты и цифры: ",
    "unknown": "В этой ссылке названо событие, которого нет на карте."
  },
  "tripCard": {
    "title": "Путешествия",
    "meta": "Остановок: {n} · {m} мин",
    "metaOne": "Одна остановка · {m} мин",
    "planning": "Рассчитываем остановки",
    "starting": "Запуск…",
    "cannotRun": "Сейчас нельзя запустить",
    "offOne": "Одно путешествие сейчас недоступно",
    "offMany": "Недоступных путешествий: {n}",
    "offWhy": "{line}: {reason}",
    "all": "Все путешествия: {n}",
    "fewer": "Меньше путешествий",
    "onItsOwn": "Автоматически",
    "onItsOwnTitle": "Путешествия одно за другим, пока вы не возьмёте управление на себя",
    "justWatch": "Просто смотреть",
    "reelLength": "Круг: {m} мин",
    "drift": "Дрейф",
    "driftLength": "без конца",
    "driftTitle": "Камера бродит от одного объекта к другому"
  },
  "explore": {
    "worldsTitle": "Миры: расстояние от Земли сейчас",
    "worldsDrawn": "Планеты нарисованы точками, крупнее, чем на самом деле.",
    "farTitle": "Далёкие места",
    "systemsTitle": "Звёздные системы",
    "systemsMild": "Планеты у зоны обитаемости",
    "systemsExtreme": "Экстремальные системы",
    "exoRow": "Планеты других звёзд",
    "exoShow": "показать",
    "exoHide": "скрыть",
    "exoTitle": "Отмечает каждую звезду, у которой известны планеты",
    "lightYears": "{n} св. лет",
    "au": "{n} а. е."
  },
  "rail": {
    "label": "Инструменты",
    "show": "Что показать (L)",
    "share": "Поделиться (P)",
    "more": "Другие инструменты",
    "moreLabel": "Ещё",
    "menuShare": "Поделиться",
    "menuHide": "Скрыть панели",
    "menuGitHub": "Код на GitHub",
    "blog": "Блог",
    "blogHref": "https://blog.spaceradar.ai/",
    "wiki": "Помощь и вики",
    "wikiHref": "https://wiki.spaceradar.ai/",
    "tree": "Космическая ёлка",
    "treeHref": "https://tree.spaceradar.ai/ru/",
    "plans": "Что даёт Pro",
    "plansHref": "https://account.spaceradar.ai/ru/plan/",
    "models": "Модели",
    "modelsHref": "https://models.spaceradar.ai/",
    "video": "Видео",
    "videoHref": "https://video.spaceradar.ai/",
    "tour": "Пройти тур",
    "menuTour": "Пройти тур",
    "language": "Язык"
  },
  "timePill": {
    "label": "Время",
    "when": "{date} {time} UTC",
    "live": "СЕЙЧАС · {when}",
    "held": "{when} · пауза",
    "away": "{when} · {off}",
    "short": {
      "lessThanAMinute": "<1 мин",
      "minutes": "{n} мин",
      "hours": "{n} ч",
      "days": "{n} дн.",
      "months": "{n} мес.",
      "years": "{n} г.",
      "inFuture": "+{d}",
      "ago": "−{d}",
    },
    "unknown": "Время неизвестно",
    "prev": "‹",
    "next": "›",
    "prevTitle": "Назад во времени",
    "nextTitle": "Вперёд во времени",
    "backToLive": "Сейчас",
    "backToLiveTitle": "Вернуться к настоящему времени",
    "rate": "{n}×",
    "rateTitle": "Скорость {n}×. Нажмите — будет {next}×",
    "hold": "Нажмите, чтобы остановить время; потяните, чтобы двигаться по нему",
    "run": "Нажмите, чтобы время пошло; потяните, чтобы двигаться по нему",
    "localTitle": "Ваше время {time}, {zone}. {hold}",
    "readLabel": "{text}. {hold}",
    "units": {
      "minute": "1 мин",
      "hour": "1 ч",
      "day": "1 день",
      "event": "Событие"
    },
    "unitWords": {
      "minute": "одна минута",
      "hour": "один час",
      "day": "один день",
      "event": "одно событие"
    },
    "prevEvent": "Предыдущее событие",
    "nextEvent": "Следующее событие",
    "noEventBack": "На шкале времени нет более раннего события.",
    "noEventOn": "На шкале времени нет более позднего события.",
    "moonMark": "Луна: {phase}, {date}",
    "sunMark": "{what} у вас, {date}",
    "sunMarkGuess": "{what} в месте, которое мы предположили для вас, {date}",
    "sunWords": {
      "sunrise": "Восход",
      "sunset": "Закат"
    },
    "unitTitle": "Шаг: {unit}. Нажмите — будет {next}",
    "tapeLabel": "Шкала времени. Тяните её или нажимайте стрелки",
    "tapeTitle": "Тяните, чтобы двигаться по времени",
    "now": "сейчас",
    "nowTitle": "Назад к настоящему",
    "rough": "грубее",
    "roughTitle": "Дальше чем на неделю от сегодняшнего дня положение спутника на орбите известно лишь грубо",
    "roughSay": "Так далеко от сегодняшнего дня положения спутников известны лишь грубо.",
    "worlds": "Положения планет и лун остаются верными на века.",
    "markTitle": "{what}. Нажмите, чтобы перейти",
    "endTitle": "Здесь шкала времени кончается: месяц назад, год вперёд"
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
    "sun": "Солнце",
    "mercury": "Меркурий",
    "venus": "Венера",
    "earth": "Земля",
    "moon": "Луна",
    "mars": "Марс",
    "jupiter": "Юпитер",
    "saturn": "Сатурн",
    "uranus": "Уран",
    "neptune": "Нептун",
    "pluto": "Плутон",
    "io": "Ио",
    "europa": "Европа",
    "ganymede": "Ганимед",
    "callisto": "Каллисто",
    "phobos": "Фобос",
    "deimos": "Деймос",
    "enceladus": "Энцелад",
    "titan": "Титан",
    "triton": "Тритон",
    "charon": "Харон"
  },
  "worldFacts": {
    "cite": {
      "pluto": "положение рассчитано с помощью Astronomy Engine (Дон Кросс, лицензия MIT), которая ведёт Плутон под притяжением Солнца и планет-гигантов; радиус — из карточки Плутона в «Википедии», что это за тело — по NASA Science, цвет и как его увидеть — по «Википедии»; всё прочитано 2026-09-22",
      "io": "положение рассчитано с помощью Astronomy Engine (Дон Кросс, лицензия MIT): Юпитер плюс теория движения его спутников L1.2 (Lainey, Duriez и Vienne); радиус — из справки NASA о спутниках Юпитера, что это за тело — по NASA Science, цвет и как его увидеть — по «Википедии»; всё прочитано 2026-09-22",
      "europa": "положение рассчитано с помощью Astronomy Engine (Дон Кросс, лицензия MIT): Юпитер плюс теория движения его спутников L1.2 (Lainey, Duriez и Vienne); радиус — из справки NASA о спутниках Юпитера, что это за тело — по NASA Science, цвет и как его увидеть — по «Википедии»; всё прочитано 2026-09-22",
      "ganymede": "положение рассчитано с помощью Astronomy Engine (Дон Кросс, лицензия MIT): Юпитер плюс теория движения его спутников L1.2 (Lainey, Duriez и Vienne); радиус — из справки NASA о спутниках Юпитера, что это за тело — по NASA Science, цвет и как его увидеть — по «Википедии»; всё прочитано 2026-09-22",
      "callisto": "положение рассчитано с помощью Astronomy Engine (Дон Кросс, лицензия MIT): Юпитер плюс теория движения его спутников L1.2 (Lainey, Duriez и Vienne); радиус — из справки NASA о спутниках Юпитера, что это за тело — по NASA Science, цвет и как его увидеть — по «Википедии»; всё прочитано 2026-09-22",
      "phobos": "положение: Марс — по Astronomy Engine (Дон Кросс, лицензия MIT), плюс орбита, подогнанная под JPL Horizons и сверенная с ним с точностью до 6 км за 2000–2050 годы; радиус — из таблицы физических параметров спутников JPL, блеск — из справки NASA о Марсе, что это за тело и его цвет — по NASA Science; всё прочитано 2026-09-22",
      "deimos": "положение: Марс — по Astronomy Engine (Дон Кросс, лицензия MIT), плюс орбита, подогнанная под JPL Horizons и сверенная с ним с точностью до 120 км за 2000–2050 годы; радиус — из таблицы физических параметров спутников JPL, блеск — из справки NASA о Марсе, что это за тело и его цвет — по NASA Science; всё прочитано 2026-09-22",
      "enceladus": "положение: Сатурн — по Astronomy Engine (Дон Кросс, лицензия MIT), плюс орбита, подогнанная под JPL Horizons и сверенная с ним с точностью до 1 480 км за 2000–2050 годы; радиус — из таблицы физических параметров спутников JPL, что это за тело и его цвет — по NASA Science, как его увидеть — по «Википедии»; всё прочитано 2026-09-22",
      "titan": "положение: Сатурн — по Astronomy Engine (Дон Кросс, лицензия MIT), плюс орбита, подогнанная под JPL Horizons и сверенная с ним с точностью до 840 км за 2000–2050 годы; радиус — из таблицы физических параметров спутников JPL, что это за тело — по NASA Science, посадка «Гюйгенса», цвет и как его увидеть — по «Википедии»; всё прочитано 2026-09-22",
      "triton": "положение: Нептун — по Astronomy Engine (Дон Кросс, лицензия MIT), плюс орбита, подогнанная под JPL Horizons и сверенная с ним с точностью до 10 км за 2000–2050 годы; радиус — из таблицы физических параметров спутников JPL, что это за тело — по NASA Science, цвет и блеск — по «Википедии»; всё прочитано 2026-09-22",
      "charon": "положение: Плутон — по Astronomy Engine (Дон Кросс, лицензия MIT), плюс орбита, подогнанная под JPL Horizons и сверенная с ним с точностью до 1 км за 2000–2050 годы; радиус — из таблицы физических параметров спутников JPL, блеск — из справки NASA о Плутоне, что это за тело и его цвет — по NASA Science; всё прочитано 2026-09-22",
      "mimas": "положение: Сатурн — по Astronomy Engine (Дон Кросс, лицензия MIT), плюс орбита, подогнанная под JPL Horizons и сверенная с ним с точностью до 700 км за 2000–2050 годы; радиус — из таблицы физических параметров спутников JPL, альбедо — из справки NASA о спутниках Сатурна, что это за тело и его цвет — по NASA Science, блеск — по «Википедии»; всё прочитано 2026-09-22",
      "tethys": "положение: Сатурн — по Astronomy Engine (Дон Кросс, лицензия MIT), плюс орбита, подогнанная под JPL Horizons и сверенная с ним с точностью до 120 км за 2000–2050 годы; радиус — из таблицы физических параметров спутников JPL, альбедо — из справки NASA о спутниках Сатурна, что это за тело — по NASA Science, цвет и блеск — по «Википедии»; всё прочитано 2026-09-22",
      "dione": "положение: Сатурн — по Astronomy Engine (Дон Кросс, лицензия MIT), плюс орбита, подогнанная под JPL Horizons и сверенная с ним с точностью до 240 км за 2000–2050 годы; радиус — из таблицы физических параметров спутников JPL, альбедо — из справки NASA о спутниках Сатурна, цвет — по NASA Science, что это за тело и блеск — по «Википедии»; всё прочитано 2026-09-22",
      "rhea": "положение: Сатурн — по Astronomy Engine (Дон Кросс, лицензия MIT), плюс орбита, подогнанная под JPL Horizons и сверенная с ним с точностью до 200 км за 2000–2050 годы; радиус — из таблицы физических параметров спутников JPL, альбедо — из справки NASA о спутниках Сатурна, что это за тело и его цвет — по NASA Science, блеск — по «Википедии»; всё прочитано 2026-09-22",
      "iapetus": "положение: Сатурн — по Astronomy Engine (Дон Кросс, лицензия MIT), плюс орбита, подогнанная под JPL Horizons и сверенная с ним с точностью до 6 800 км за 2000–2050 годы, а это 0,19 % его орбиты; радиус — из таблицы физических параметров спутников JPL, оба альбедо — из справки NASA о спутниках Сатурна, что это за тело и его цвет — по NASA Science, блеск — по «Википедии»; всё прочитано 2026-09-22",
      "miranda": "положение: Уран — по Astronomy Engine (Дон Кросс, лицензия MIT), плюс орбита, подогнанная под JPL Horizons и сверенная с ним с точностью до 120 км за 2000–2050 годы; радиус — из таблицы физических параметров спутников JPL, альбедо — из справки NASA о спутниках Урана, что это за тело — по NASA Science, цвет и блеск — по «Википедии»; всё прочитано 2026-09-22",
      "ariel": "положение: Уран — по Astronomy Engine (Дон Кросс, лицензия MIT), плюс орбита, подогнанная под JPL Horizons и сверенная с ним с точностью до 120 км за 2000–2050 годы; радиус — из таблицы физических параметров спутников JPL, альбедо — из справки NASA о спутниках Урана, что это за тело и его цвет — по NASA Science, блеск — по «Википедии»; всё прочитано 2026-09-22",
      "umbriel": "положение: Уран — по Astronomy Engine (Дон Кросс, лицензия MIT), плюс орбита, подогнанная под JPL Horizons и сверенная с ним с точностью до 410 км за 2000–2050 годы; радиус — из таблицы физических параметров спутников JPL, альбедо — из справки NASA о спутниках Урана, что это за тело — по NASA Science, цвет и блеск — по «Википедии»; всё прочитано 2026-09-22",
      "titania": "положение: Уран — по Astronomy Engine (Дон Кросс, лицензия MIT), плюс орбита, подогнанная под JPL Horizons и сверенная с ним с точностью до 1 000 км за 2000–2050 годы; радиус — из таблицы физических параметров спутников JPL, альбедо — из справки NASA о спутниках Урана, что это за тело и его цвет — по NASA Science, блеск — по «Википедии»; всё прочитано 2026-09-22",
      "oberon": "положение: Уран — по Astronomy Engine (Дон Кросс, лицензия MIT), плюс орбита, подогнанная под JPL Horizons и сверенная с ним с точностью до 1 230 км за 2000–2050 годы; радиус — из таблицы физических параметров спутников JPL, альбедо — из справки NASA о спутниках Урана, что это за тело — по NASA Science, цвет и блеск — по «Википедии»; всё прочитано 2026-09-22"
    }
  },
  "worldView": {
    "withParent": "Тело {parent} нарисовано в {n} раз шире, чем выглядит на небе, чтобы его можно было найти. Вокруг него в том же масштабе показан объект {name}: его расстояние до тела {parent} увеличено ровно во столько же.",
    "withParentFloor": "Сам объект {name} нарисован ещё крупнее, иначе его не было бы видно.",
    "crowded": "Объект {name} нарисован не таким широким: на этом небе {near} всего в {deg}° от него, и диск такого размера закрыл бы его."
  },
  "stars": {
    "unnamed": "Звезда без названия (HYG {n})"
  },
  "systems": {
    "mercuryRing": "Орбита Меркурия для масштаба"
  },
  "ladder": {
    "title": "Как далеко",
    "rowName": "{label}, {distance}",
    "rowNameLoading": "{label}, ещё грузится",
    "weShowTitle": "Что из известного рисует эта карта",
    "weShowRow": "{n} {what} — из {of}",
    "edge": "Край карты",
    "edgeHow": "лететь",
    "edgeTitle": "Один полёт отсюда к краю того, что рисует эта карта",
    "home": "Земля",
    "homeHow": "домой",
    "homeTitle": "Один полёт отсюда обратно к Земле",
    "flightOff": "Отсюда нельзя: сначала откройте «Земля», «Планеты» или «Звёзды»"
  },
  "sceneNote": {
    "refused": "Спутники прочитать не удалось.",
    "refusedTitle": "Сайт CelesTrak, который публикует орбиты, не удалось прочитать с этого соединения. Луна, планеты, звёзды и путешествия, которым не нужны спутники, работают по-прежнему.",
    "why": "Источники",
    "close": "×",
    "closeTitle": "Закрыть заметку"
  },
  "link": {
    "unknownVersion": "Эта ссылка из более новой версии карты. Показан вид по умолчанию.",
    "unknownTrip": "Этого путешествия на карте больше нет. Показан вид по умолчанию.",
    "unknownAt": "Этого объекта нет на карте; показан вид по умолчанию.",
    "finding": "Ищем этот объект, пока загружается его каталог…",
    "notLoaded": "Каталог не успел загрузиться. Откройте ссылку ещё раз.",
    "tOutOfRange": "Дата вне 1700–2200 годов. Показана ближайшая.",
    "unknownStage": "Карта не может навести на это место. Показан вид по умолчанию."
  },
  "share": {
    "link": "Поделиться",
    "linkTitle": "Поделиться этим видом: открытка, ссылка и пара строк о нём",
    "title": "Поделиться",
    "close": "Закрыть",
    "pictureAlt": "Открытка: этот вид, перерисованный в размере для печати, с подписью",
    "drawing": "Рисуем открытку…",
    "noPicture": "Сейчас открытку нарисовать не удалось.",
    "withTag": "Метка на выбранном объекте",
    "safe": "Вид для коммерческого использования",
    "safeNote": "Без слоёв, не разрешённых для коммерческого использования",
    "linkLabel": "Ссылка",
    "copyLink": "Копировать ссылку",
    "textLabel": "Текст",
    "lookingUp": "Ищем в «Википедии»…",
    "wikiSource": "Статья «Википедии», из которой взята цитата",
    "noWiki": "Текста из «Википедии» здесь нет, поэтому запись короче.",
    "attribution": "Из «Википедии», CC BY-SA 4.0",
    "native": "Поделиться…",
    "nativeTitle": "Меню «Поделиться» вашего устройства; открытка идёт картинкой там, где это возможно",
    "nativeFailed": "Меню не открылось; скопируйте или скачайте",
    "copy": "Копировать текст",
    "copyTitle": "Копировать текст и ссылку, чтобы вставить в запись",
    "copied": "Текст и ссылка скопированы",
    "linkCopied": "Ссылка скопирована",
    "copyRefused": "Копирование не разрешено; текст выделен, скопируйте его",
    "jpeg": "Скачать JPEG",
    "jpegTitle": "Сохранить открытку картинкой JPEG, 6 на 4 дюйма, 300 точек на дюйм",
    "pdf": "Скачать PDF",
    "pdfTitle": "Сохранить открытку одностраничным PDF, 6 на 4 дюйма, для печати",
    "email": "Почта",
    "emailTitle": "Написать письмо с текстом и ссылкой",
    "emailNote": "Письмо картинку не несёт: выберите «Поделиться…» или скачайте её.",
    "networksLabel": "Опубликовать в",
    "networkTitle": "Открыть {network} с этой записью в новой вкладке",
    "networkLabel": "Опубликовать в {network}",
    "networks": {
      "x": "X",
      "facebook": "Facebook",
      "linkedin": "LinkedIn",
      "whatsapp": "WhatsApp",
      "telegram": "Telegram",
      "reddit": "Reddit"
    },
    "subject": "{name} в Space Radar",
    "failed": "Сейчас не удалось открыть «Поделиться»",
    "mark": "spaceradar.ai",
    "photo": "Режим фото",
    "photoTitle": "Составить картинку: всё скрыто, рамка, подпись",
    "embed": "Встроить",
    "embedTitle": "Копировать код, который вставляет этот живой вид на веб-страницу",
    "embedCopied": "Код для встраивания скопирован",
    "embedRefused": "Сейчас копирование не разрешено",
    "embedFrameTitle": "{name} — вживую в Space Radar",
    "textRow": "Текст записи"
  },
  "embed": {
    "open": "Открыть в Space Radar",
    "openTitle": "Открыть этот вид на полной карте в новой вкладке",
    "barLabel": "Space Radar, встроенный вид",
    "stationUnread": "Показана Земля: положение станции прочитать не удалось"
  },
  "density": {
    "panelTitle": "Плотность",
    "regular": "Обычная",
    "compact": "Компактная",
    "auto": "Авто",
    "autoCompact": "Сейчас компактная, потому что окно невысокое.",
    "autoRegular": "Сейчас обычная; компактная — когда высота окна 800 px или меньше."
  },
  "nextList": {
    "justHappened": "Только что",
    "justHappenedTitle": "Пуски и входы в атмосферу за последние семь дней",
    "calendar": "Календарь",
    "calendarTitle": "Добавить «{title}» в календарь: скачивается один файл .ics",
    "calendarSaved": "Сохранено: {file}",
    "calendarFailed": "Не удалось создать файл календаря",
    "sameName": "{name} ({id})",
    "title": "Скоро",
    "showAll": "Показать все: {n}",
    "showFewer": "Показать меньше",
    "now": "примерно сейчас",
    "inMinutes": "через {n} мин",
    "inHours": "через {n} ч",
    "todayAt": "сегодня в {time}",
    "tomorrowAt": "завтра в {time}",
    "launch": "{name} стартует {when}",
    "launchRough": "{name} стартует {when}, плюс-минус: дата ещё не назначена",
    "approach": "{name} пролетит мимо Земли {when} на расстоянии {ld}× расстояния до Луны",
    "approachNoDistance": "{name} пролетит мимо Земли {when}",
    "sizeM": "Поперечник: {n} м",
    "sizeKm": "Поперечник: {n} км",
    "sizeRangeM": "Поперечник примерно от {lo} до {hi} м, оценка по яркости",
    "sizeRangeKm": "Поперечник примерно от {lo} до {hi} км, оценка по яркости",
    "sizeMixed": "Поперечник примерно от {lo} м до {hi} км, оценка по яркости",
    "perihelion": "{name} окажется ближе всего к Солнцу {when}",
    "pass": "{name} пролетит над вами {when}",
    "train": "Цепочка спутников ({n} шт.) пролетит над вами {when}",
    "aurora": "NOAA прогнозирует с {when}: {word} (Kp {kp})",
    "auroraNow": "Сейчас идёт геомагнитная буря: {word} (Kp {kp})",
    "shower": "Метеорный поток {name} достигает максимума около {date}: до {zhr} в час под тёмным небом",
    "showerMoon": "Метеорный поток {name} достигает максимума около {date}: до {zhr} в час под тёмным небом; Луна в ту ночь освещена на {pct} %",
    "showerNoMoon": "Метеорный поток {name} достигает максимума около {date}: до {zhr} в час под тёмным небом; Луна почти новая",
    "radiantHigh": "Там, где вы, его радиант выше всего около {time}",
    "radiantLow": "Там, где вы, его радиант всю ночь стоит низко, поэтому метеоров будет намного меньше",
    "radiantNeverUp": "Там, где вы, его радиант в ту ночь остаётся под горизонтом",
    "eclipseKinds": {
      "total": "Полное",
      "annular": "Кольцеобразное",
      "partial": "Частное",
      "hybrid": "Гибридное",
      "penumbral": "Полутеневое"
    },
    "solarEclipseTitle": "{kind} солнечное затмение",
    "lunarEclipseTitle": "{kind} лунное затмение",
    "solarEclipse": "{kind} солнечное затмение {date}: тень Луны ложится глубже всего {where}",
    "solarEclipseGrazing": "{kind} солнечное затмение {date}, видно только с крайнего севера или крайнего юга",
    "lunarEclipse": "{kind} лунное затмение {date}: Луна в тени Земли для всех, кто её видит",
    "lunarEclipsePenumbral": "{kind} лунное затмение {date}: Луна лишь слегка тускнеет в полутени Земли",
    "seasonTitles": {
      "march": "Мартовское равноденствие",
      "june": "Июньское солнцестояние",
      "september": "Сентябрьское равноденствие",
      "december": "Декабрьское солнцестояние"
    },
    "seasons": {
      "march": "Мартовское равноденствие {date}: день и ночь почти равны повсюду",
      "june": "Июньское солнцестояние {date}: на севере самый длинный день, на юге самый короткий",
      "september": "Сентябрьское равноденствие {date}: день и ночь почти равны повсюду",
      "december": "Декабрьское солнцестояние {date}: на юге самый длинный день, на севере самый короткий"
    },
    "solstice": "{title}, {date}",
    "equinox": "{title}, {date}",
    "eclipseNear": "около города {city}",
    "eclipseFrom": "примерно в {km} км от города {city}",
    "eclipseLocal": "Там, где вы: начало {begin}, пик {peak}, закрыто {pct} % Солнца, конец {end}",
    "eclipseLocalTotal": "Там, где вы: начало {begin}, полная фаза {peak}, конец {end}",
    "eclipseNotVisible": "Там, где вы, не видно",
    "eclipseBelowHorizon": "Там, где вы, в это время Солнце под горизонтом",
    "classOf": {
      "launch": "План: время, на которое нацелен оператор пуска; оно может сдвинуться",
      "approach": "Рассчитано в NASA JPL по измеренной орбите астероида",
      "perihelion": "Рассчитано по опубликованной орбите кометы",
      "shower": "Обычная ежегодная дата; максимум смещается примерно на день",
      "aurora": "Прогноз NOAA, по три часа",
      "auroraNow": "Измерено NOAA за последние несколько часов",
      "pass": "Рассчитано здесь по элементам орбиты, измеренным {age}",
      "passNoAge": "Рассчитано здесь по элементам орбиты",
      "eclipse": "Рассчитано здесь с точностью до минуты по движению Солнца и Луны",
      "season": "Рассчитано здесь с точностью до минуты по положению Солнца",
      "conjunction": "Рассчитано здесь для вашего места: момент наибольшего сближения, пока оба видны в тёмном небе"
    },
    "row": {
      "conjunctionTitle": "{a} и {b}",
      "conjunction": "{when} · между ними {sep}°, {height} ({dir})",
      "conjunctionValue": "{sep}°",
      "low": "низко",
      "mid": "на средней высоте",
      "high": "высоко",
      "launch": "Старт {when} · по плану",
      "launchRough": "Около {when} · дата не назначена",
      "approach": "Пролёт мимо Земли {when}",
      "approachValue": "{ld}× до Луны",
      "approachSized": "Пролёт мимо Земли {when} · {size}",
      "sizeM": "{n} м",
      "sizeKm": "{n} км",
      "sizeRangeM": "примерно {lo}–{hi} м",
      "sizeRangeKm": "примерно {lo}–{hi} км",
      "perihelion": "Ближе всего к Солнцу {when}",
      "pass": "Над вами {when}",
      "trainTitle": "Цепочка Starlink: {n}",
      "auroraTitle": "Прогноз полярных сияний",
      "auroraNowTitle": "Геомагнитная буря сейчас",
      "aurora": "Прогноз NOAA, с {when}",
      "auroraNow": "Измерено NOAA за последние часы",
      "kp": "Kp {kp}",
      "showerTitle": "Метеоры {name}",
      "shower": "Максимум около {date} · до {zhr} в час",
      "eclipse": "{date} · рассчитано до минуты",
      "eclipseHere": "{date} · у вас с {begin} до {end}",
      "eclipseNotHere": "{date} · отсюда не видно"
    },
    "none": "Среди загруженного ничего ближайшего нет.",
    "notLoaded": "Не загружено, поэтому не в списке: {layers}."
  },
  "groundTrack": {
    "tick": "+{n} мин",
    "label": "Следить",
    "rideAlong": "Лететь вместе",
    "rideAlongTitle": "Поставить камеру прямо позади него, взглядом вперёд вдоль трассы. Потяните, чтобы остановить.",
    "lookBeside": "Смотреть сбоку",
    "showTrack": "Нарисовать трассу над землёй",
    "hideTrack": "Скрыть трассу над землёй",
    "highNote": "На такой высоте его трасса над землёй сама не рисуется: он почти не движется.",
    "trackNote": "Линия на глобусе — земля под ним: на 45 минут назад (пунктиром) и на 90 вперёд, отметка каждые 5 минут."
  },
  "spaceWeather": {
    "level": "Kp {kp}, {word}",
    "levelWithScale": "Kp {kp}, {word} ({scale})",
    "measured": "Космическая погода: {level} — измерено {age}, {via}.",
    "forecastOnly": "Космическая погода: {level} — это прогноз, а не измерение; {via}.",
    "stale": "Это показание старше, чем обещает NOAA; считайте его догадкой.",
    "stormComing": "NOAA прогнозирует рост до Kp {kp}.",
    "couldNotLook": "Космическая погода: узнать не удалось — {why}",
    "couldNotLook0": "Космическая погода: узнать не удалось.",
    "justNow": "только что",
    "currentBin": "за текущие три часа",
    "aMinuteAgo": "минуту назад",
    "minutesAgo": "{n} мин назад",
    "anHourAgo": "час назад",
    "hoursAgo": "{n} ч назад",
    "aDayAgo": "день назад",
    "daysAgo": "{n} дн. назад",
    "ageUnknown": "в неуказанное NOAA время",
    "viaLive": "NOAA SWPC, прочитано сейчас",
    "viaSnapshot": "NOAA SWPC, из нашей копии",
    "words": {
      "unknown": "нет данных",
      "quiet": "спокойно",
      "unsettled": "неспокойно",
      "active": "активно",
      "minorStorm": "слабая буря: сияние возможно далеко на севере и юге",
      "moderateStorm": "умеренная буря: сияние вероятно в высоких широтах",
      "strongStorm": "сильная буря: сияние далеко от полюсов, спутники сбиваются с курса",
      "severeStorm": "очень сильная буря",
      "extremeStorm": "экстремальная буря"
    }
  },
  "chooser": {
    "label": "То, что под пальцем",
    "hint": "Здесь: {n}. Коснитесь одного из них или неба, чтобы закрыть."
  },
  "card": {
    "photoCredit": "{credit} · {licence}",
    "close": "Закрыть",
    "closeTitle": "Закрыть карточку (Esc)",
    "it": "Это",
    "articles": [
      "\u200b",
      "\u200b"
    ],
    "leadVerbs": [
      "—",
      "был"
    ],
    "makeCentre": "Сделать «{name}» центром карты",
    "isCentre": "Это центр карты",
    "centreShort": "Центр карты здесь",
    "ownPage": "Своя страница",
    "ownPageTitle": "Страница о нём, на которую можно дать ссылку, в новой вкладке",
    "isCentreShort": "Центр здесь",
    "comparisonsLabel": "Чтобы представить себе",
    "rightNowLabel": "Сейчас",
    "seeItLabel": "Как увидеть отсюда",
    "actionsLabel": "Что можно сделать",
    "unknownName": "Объект без названия",
    "unknownKind": "Объект «{name}» есть на карте, но мы не знаем, что это за объект",
    "rows": {
      "altitude": "Высота над землёй",
      "speed": "Скорость",
      "groundPoint": "Пролетает над",
      "below": "Под ним сейчас",
      "fromYou": "Расстояние до вас",
      "fromGuess": "Расстояние до места «{place}» (наша догадка о вашем месте)",
      "distanceFromEarth": "Расстояние до Земли",
      "distanceFromSun": "Расстояние до Солнца",
      "distanceToCentre": "Расстояние до его центра",
      "lightLeft": "Его свет отправился в путь",
      "sunlight": "Сейчас он",
      "hostStar": "Его звезда",
      "across": "Поперечник",
      "mass": "Масса",
      "spin": "Один оборот",
      "source": "Прочитано из",
      "whySource": "Почему он известен, прочитано из",
      "widthSource": "Ширина прочитана из",
      "distanceNote": "О расстоянии",
      "objectType": "Что это",
      "constellation": "Созвездие",
      "constellationCentre": "Его центр — в созвездии",
      "distanceRange": "Расстояние, лучшие оценки",
      "planetRadius": "Диаметр (Земля = 1)",
      "planetMass": "Масса (Земля = 1)",
      "yearLength": "Один год там",
      "found": "Открытие",
      "catalogueCopy": "Текст из каталога",
      "spectralType": "Тип звезды",
      "brightness": "Видимый блеск",
      "luminosity": "Светимость в видимом свете",
      "starWidth": "Диаметр",
      "catalogue": "Каталог",
      "iauName": "Название, одобренное МАС",
      "lightTime": "Время радиосигнала в одну сторону",
      "nextPass": "Ближайший пролёт над вами",
      "crew": "Люди на борту",
      "operator": "Оператор",
      "launched": "Запуск",
      "ended": "Завершение",
      "pathEnds": "Траектория заканчивается",
      "pathBegins": "Траектория начинается",
      "period": "Один виток",
      "location": "Где находится",
      "onBody": "На",
      "whenSite": "Когда",
      "onWorld": "Находится на",
      "orbiting": "На орбите вокруг",
      "heightAbove": "Высота над поверхностью, {world}",
      "closestApproach": "Ближе всего к Земле",
      "moons": "Спутники",
      "perihelion": "Ближе всего к Солнцу",
      "magnitude": "Блеск",
      "phase": "Фаза",
      "liftoff": "Старт",
      "pad": "Откуда",
      "destination": "Куда летит",
      "whereabouts": "Где находится",
      "lastSeen": "Последнее известное",
      "stormNow": "По последнему бюллетеню",
      "stormWind": "Самый сильный ветер на пути",
      "stormAdvisory": "Последний бюллетень",
      "stormCentre": "Центр",
      "stormAgency": "Кто выпускает бюллетень",
      "stormAlert": "Уровень тревоги GDACS"
    },
    "values": {
      "km": "{n} км",
      "kmh": "{n} км/ч",
      "belowBorder": "у границы: {a} и {b}",
      "belowLand": "суша",
      "belowWater": "открытая вода",
      "stormWind": "{n} км/ч, с учётом прогноза",
      "stormWindCategory": "{n} км/ч, категория {cat}, с учётом прогноза",
      "stormAdvisory": "{time} UTC, {ago}",
      "stormAdvisoryDated": "{date}, {time} UTC, {ago}",
      "stormStatus": {
        "hurricane": "сила урагана",
        "typhoon": "сила тайфуна",
        "cyclone": "сила циклона",
        "storm": "тропический шторм",
        "depression": "тропическая депрессия"
      },
      "stormAlert": {
        "green": "зелёный",
        "orange": "оранжевый",
        "red": "красный"
      },
      "launchedAgo": "{n} дн. назад, {date}",
      "au": "{n} а. е.",
      "lightYears": "{n} св. лет",
      "inSunlight": "на солнечном свету",
      "inShadow": "в тени Земли",
      "yearsAgo": "{n} л. назад",
      "monthsAgo": "{n} мес. назад",
      "suns": "{n}× Солнца",
      "sunsWide": "{n}× Солнца (оценка)",
      "sunsWideMeasured": "{n}× Солнца (измерено)",
      "earths": "{n}× Земли",
      "earthsWide": "{n}× ширины Земли",
      "lightYearsAbout": "около {n} св. лет",
      "magnitudeVaries": "звёздная величина около {n}, меняется",
      "magnitudeSpread": "звёздная величина {n}, растянута на {deg}° неба",
      "lightYearsRange": "от {lo} до {hi} св. лет",
      "kmRange": "от {lo} до {hi} км",
      "noMoonsKnown": "неизвестны",
      "sunsRange": "от {lo} до {hi}× Солнца",
      "millionSuns": "{n} млн Солнц",
      "billionSuns": "{n} млрд Солнц",
      "milliseconds": "{n} мс",
      "billionYearsAgo": "{n} млрд лет назад",
      "millionYearsAgo": "{n} млн лет назад",
      "days": "{n} дн.",
      "hours": "{n} ч",
      "yearByMethod": "{year}, {method}",
      "asOf": "на {date}",
      "magnitude": "звёздная величина {n}",
      "lunar": "{n}× расстояния до Луны",
      "minutes": "{n} мин",
      "seconds": "{n} с",
      "degrees": "{n}°",
      "people": "{n}",
      "latLon": "{lat}, {lon}",
      "latLonOn": "{lat}, {lon}: {world}",
      "north": "{n}° с. ш.",
      "south": "{n}° ю. ш.",
      "east": "{n}° в. д.",
      "west": "{n}° з. д."
    },
    "couldNotLook": "Рассчитать не удалось",
    "nobodyKnows": "Никто не знает",
    "wouldNeed": "Потребуется {wouldNeed}.",
    "endedLine": "Миссия закончилась {date}. События ниже ведут в то время.",
    "lastOrbitLine": "Миссия завершилась {date}. Карта рисует последнюю известную орбиту, поэтому место на ней приблизительно.",
    "lastOrbitUnknownLine": "Миссия завершилась {date}. Карта рисует последнюю отслеженную орбиту; где на ней аппарат, неизвестно.",
    "pathEndedLine": "Траектория, которая есть у JPL, заканчивается {date}. События ниже ведут в то время.",
    "pathBeginsLine": "Траектория, которая есть у JPL, начинается {date}. События ниже ведут в то время.",
    "elementsOutLine": "Для этой даты положения нет: орбита известна только в пределах примерно месяца от {date}.",
    "notLaunchedLine": "Для этой даты положения нет: запуск был в {year} году.",
    "actions": {
      "flyTo": "Лететь",
      "flyToTitle": "Переместить камеру к этому объекту",
      "flyEnded": "Миссия закончилась {date}. Выберите событие миссии, чтобы перейти к нему",
      "flyPathEnded": "Траектория заканчивается {date}. Выберите событие миссии, чтобы перейти к нему",
      "flyPathBegins": "Траектория начинается {date}. Выберите событие миссии, чтобы перейти к нему",
      "flyNowhere": "В этот момент у объекта нет положения",
      "seeFromHere": "Смотреть отсюда",
      "seeFromHereTitle": "Смотреть вверх со своего места на Земле",
      "follow": "Следить",
      "followTitle": "Лететь к нему и держать его в центре вида",
      "ride": "Лететь вместе",
      "rideShort": "Вместе",
      "seeShort": "Смотреть",
      "postcard": "Открытка",
      "share": "Поделиться"
    },
    "micro": "{klass} · {regime}",
    "microKlass": {
      "planet": "Планета",
      "moon": "Естественный спутник",
      "dwarf": "Карликовая планета",
      "ourStar": "Звезда",
      "exoplanet": "Экзопланета"
    },
    "regime": {
      "leo": "Низкая околоземная орбита",
      "meo": "Средняя околоземная орбита",
      "geo": "Геостационарная орбита",
      "heo": "Высокая околоземная орбита",
      "inner": "Внутренняя часть Солнечной системы",
      "outer": "Внешняя часть Солнечной системы",
      "belt": "Пояс астероидов",
      "beyondNeptune": "За орбитой Нептуна",
      "round": "Вокруг: {world}",
      "passing": "Пролёт: {world}",
      "inCon": "Созвездие: {con}",
      "onWorld": "Поверхность: {world}",
      "centre": "Центр Солнечной системы",
      "nearby": "Среди ближайших"
    },
    "hero": {
      "label": "В трёх числах",
      "missing": "—",
      "million": "млн {u}",
      "billion": "млрд {u}",
      "captions": {
        "altitude": "{u} высоты",
        "away": "{u} от нас",
        "toCentre": "{u} до его центра",
        "speed": "{u}",
        "period": "{u} на виток",
        "distanceFromSun": "{u} от Солнца",
        "distanceFromEarth": "{u} от Земли",
        "lightTime": "{u} в одну сторону",
        "spin": "{u} на один оборот",
        "yearLength": "{u} на оборот вокруг Солнца",
        "brightness": "звёздная величина",
        "spectralType": "класс звезды",
        "across": "{u} в поперечнике",
        "lightLeft": "{u} от нас",
        "launched": "дней в космосе",
        "fromYou": "{u} от вас",
        "heightAbove": "{u} высоты",
        "yearLong": "{u} на оборот вокруг Солнца, земных лет: {y}",
        "lightFromSun": "{u}, за которые его свет доходит до нас",
        "planetRadius": "{u} в ширину",
        "planetMass": "{u} по массе",
        "mass": "масса в {u}",
        "other": "{u}"
      },
      "starClass": {
        "line": "{size}, цвет: {temp}",
        "temp": { "O": "синий", "B": "голубовато-белый", "A": "белый", "F": "жёлто-белый", "G": "жёлтый", "K": "оранжевый", "M": "красный" },
        "size": { "V": "звезда средних лет", "IV": "субгигант", "III": "гигант", "II": "яркий гигант", "I": "сверхгигант", "VI": "субкарлик", "none": "звезда" },
        "brownDwarf": "коричневый карлик",
        "whiteDwarf": "белый карлик",
      },
      "units": {
        "minutes": "мин",
        "hours": "ч",
        "days": "дн.",
        "seconds": "с",
        "milliseconds": "мс",
        "astronomical units": "а. е.",
        "light-years": "св. л.",
        "years ago": "св. л.",
        "million years ago": "млн св. л.",
        "billion years ago": "млрд св. л.",
        "months ago": "св. мес."
      }
    },
    "sections": {
      "label": "Подробнее",
      "see": "Когда его видно",
      "path": "Траектория",
      "aboard": "Кто на борту",
      "ridingOn": "На чём он летит",
      "about": "О нём",
      "sources": "Источники этой записи",
      "placeGuessed": "место угадано",
      "needsPlace": "нужно ваше место",
      "passAt": "{time} UTC"
    }
  },
  "sun": {
    "spots": "Нарисовано групп солнечных пятен: {n}. Они взяты из списка NOAA на {date}: каждая группа — одно круглое пятно на сообщённом месте и такого размера, смещённое с тех пор вращением Солнца.",
    "spotsOne": "Нарисована одна группа солнечных пятен из списка NOAA на {date}: одно круглое пятно на сообщённом месте и такого размера, смещённое с тех пор вращением Солнца.",
    "spotsPaired": "Нарисовано групп солнечных пятен: {n}. Они взяты из списка NOAA на {date} и смещены с тех пор вращением Солнца. Групп с несколькими пятнами: {pairs}. Каждая нарисована как головное пятно на западе и хвостовое на востоке; расстояние между ними и то, как между ними поделена площадь, иллюстративны. Остальные — одно круглое пятно.",
    "spotsPairedOne": "Нарисована одна группа солнечных пятен из списка NOAA на {date}, смещённая с тех пор вращением Солнца: головное пятно на западе и хвостовое на востоке. Расстояние между ними и то, как между ними поделена площадь, иллюстративны.",
    "regionsCredit": "Сегодняшние группы солнечных пятен: NOAA Space Weather Prediction Center, сводка по областям Солнца",
    "flaresCredit": "Солнечные вспышки: NOAA Space Weather Prediction Center, отредактированный список событий",
    "cmeCredit": "Корональные выбросы массы: NASA DONKI (Moon to Mars Space Weather Analysis Office и CCMC)"
  },
  "clouds": {
    "live": "Облака: сняты {when}, {ago}, в инфракрасном свете спутниками {satellites} и получены через NASA GIBS. Самые холодные вершины, где идут грозы, нарисованы выше и белее остальных. Над Европой, Африкой, Индийским океаном и полюсами, которых ни один из этих спутников не видит, облака иллюстративны.",
    "at": "в {time} UTC",
    "between": "между {from} и {to} UTC",
    "atDated": "{date} в {time} UTC",
    "betweenDated": "{date} между {from} и {to} UTC",
    "clockElsewhere": " Часы показывают {time} UTC, {date}; облака остаются такими, какими их увидел тот снимок.",
    "and": " и ",
    "illustrative": "Облака: иллюстративно. Это один снимок дня из прошлого, медленно дрейфующий; это не сегодняшняя погода.",
    "illustrativeSaveData": "Облака: иллюстративно. Сегодняшние снимки со спутников не загружаются при экономии трафика.",
    "illustrativeScrubbed": "Облака: иллюстративно, потому что часы отстоят больше чем на 12 часов от последнего спутникового снимка, сделанного {date} в {time} UTC.",
    "gibsAcknowledgement": "Мы благодарим за использование снимков, предоставленных сервисами NASA Global Imagery Browse Services (GIBS), частью NASA Earth Science Data and Information System (ESDIS).",
    "satelliteCredit": "Облака вживую: инфракрасные снимки GOES-East и GOES-West, NOAA; инфракрасные снимки Himawari, Японское метеорологическое агентство (JMA)."
  },
  "aurora": {
    "live": "Полярное сияние: там, где его ждёт модель OVATION от NOAA в ближайший час (её прогноз на {time} UTC, сделан {ago}), а не фотография. Тонкие складки в нём нарисованы.",
    "liveNoFolds": "Полярное сияние: там, где его ждёт модель OVATION от NOAA в ближайший час (её прогноз на {time} UTC, сделан {ago}), а не фотография.",
    "waiting": "Полярное сияние: прогноз NOAA ещё не пришёл.",
    "failed": "Полярное сияние: прогноз NOAA сейчас прочитать не удалось, поэтому оно не нарисовано.",
    "far": "Полярное сияние: не нарисовано, потому что часы отстоят больше чем на три часа от последнего прогноза NOAA.",
    "saveData": "Полярное сияние: прогноз NOAA не загружается при экономии трафика.",
    "switchedOff": "Полярное сияние: выключено в слоях.",
    "credit": "Полярное сияние: прогноз модели OVATION Prime Центра прогнозов космической погоды NOAA (общественное достояние).",
    "rightNow": "Сияние вероятно у полюсов",
    "rightNowReach": "Сияние вероятно вплоть до широты {lat}°",
    "rightNowValue": "Kp {kp}",
    "showMe": "Лететь к сиянию на ночной стороне"
  },
  "weather": {
    "lightning": {
      "live": "Молнии: около {n} ударов в минуту там, куда достаёт карта NOAA, то есть в Америке и над Тихим океаном (счёт до {time}, {ago}). Где и как часто бьют молнии, измерено; момент каждой вспышки нарисован, причём крупнее, чем в жизни.",
      "quiet": "Молнии: почти нет там, куда достаёт карта NOAA, то есть в Америке и над Тихим океаном (счёт до {time}, {ago}).",
      "waiting": "Молнии: карта NOAA ещё не пришла.",
      "failed": "Молнии: карту NOAA сейчас прочитать не удалось, поэтому молний нет.",
      "away": "Молнии: не нарисованы, потому что часы отстоят больше чем на час от последней карты NOAA.",
      "off": "Молнии: не загружаются на этом устройстве или соединении.",
      "reducedMotion": "Молнии: не нарисованы, потому что это устройство просит поменьше движения.",
      "switchedOff": "Молнии: выключены в слоях.",
      "credit": "Молнии: плотность ударов от NOAA nowCOAST, которую составил Центр прогнозов океана NWS по наземным сетям NLDN и GLD360 (общественное достояние)."
    },
    "worlds": {
      "jupiter": "Погода: полосы скользят друг мимо друга со скоростями ветра, измеренными по наблюдениям Hubble, а Большое красное пятно вращается. Движение смоделировано: ни одно облако не нарисовано там, где оно сегодня.",
      "saturn": "Погода: полосы движутся со скоростями ветра, которые измерил Cassini. Движение смоделировано, это не сегодняшние облака. Шестиугольник у северного полюса нарисован на измеренном месте; его вид иллюстративен.",
      "venus": "Погода: слой облаков обегает планету примерно за четыре дня, как измерил Venus Express, то есть в шестьдесят раз быстрее поверхности. Движение смоделировано, это не сегодняшние облака.",
      "uranus": "Погода: воздух дрейфует со скоростями ветра, измеренными по наблюдениям с Keck и Gemini. Движение смоделировано, это не сегодняшние облака.",
      "neptune": "Погода: воздух несётся по кругу со скоростями ветра, которые измерил Voyager 2, — самыми быстрыми среди всех планет. Движение смоделировано, это не сегодняшние облака.",
      "mars": "Погода: на Марсе сейчас {season}. Ледяные шапки и пыль в воздухе (оптическая толща около {tau}) — то, что обычно приносит этот сезон. Это сезонно и иллюстративно, а не сегодняшняя погода.",
      "titan": "Погода: бледные полосы на севере изображают метановые облака, которые телескопы Webb и Keck увидели там в ноябре 2022 и июле 2023 года. Это иллюстративно: где облака Титана сегодня, неизвестно."
    },
    "also": {
      "venus": "Глазу Венера кажется почти гладкой, так её и рисуют; полос и буквы Y из ультрафиолета нет, а слабые полосы иллюстративны. О молниях на Венере сообщали, но споры идут до сих пор; здесь они не нарисованы.",
      "uranus": "Яркая шапка над северным полюсом настоящая: её яркость и цвет по широтам взяты с карты Hubble за октябрь 2025 года, и Hubble видит, как она год за годом светлеет по мере приближения северного лета 2028 года.",
      "neptune": "Тёмный овал на карте, нарисованной художником — Большое тёмное пятно, которое снял Voyager 2 в 1989 году и которого не стало к 1994-му: это иллюстративно, в режиме «Измерено» оно не нарисовано. В режиме «Кино» метановые перистые облака отбрасывают тени, нарисованные в шесть раз шире и выше измеренного; каждая полоса — наша."
    },
    "flashes": {
      "jupiter": "На ночной стороне редкие вспышки изображают молнии, которые нашёл Juno, большей частью далеко на севере: широты измерены, каждая вспышка иллюстративна и нарисована крупнее, чем в жизни.",
      "saturn": "На ночной стороне редкие вспышки на 36° южной широты изображают молнии, которые Cassini сфотографировал там в 2009 году. Это иллюстративно и крупнее, чем в жизни, а сейчас за молниями никто не следит."
    },
    "seasons": [
      "северная весна",
      "северное лето",
      "северная осень",
      "северная зима"
    ]
  },
  "drawing": {
    "orbitLine": "Линия — один виток вперёд, рассчитанный по тем же элементам, что и точка.",
    "orbitLineYear": "Линия — ближайший год его пути, рассчитанный по тем же элементам, что и точка.",
    "orbitLineWhole": "Линия — вся его орбита вокруг Солнца, рассчитанная по тем же элементам, что и точка.",
    "orbitLinePassage": "Линия — его единственный пролёт через Солнечную систему, туда и обратно, рассчитанный по тем же элементам, что и точка.",
    "variant": "нарисовано по опубликованным размерам: {name}",
    "family": "нарисовано как {name} — форма и высота семейства, а не именно этой версии",
    "generic": "нарисовано как обычная ракета: размеров для {name} у нас нет",
    "genericUnnamed": "нарисовано как обычная ракета: размеров для этого носителя у нас нет",
    "disputed": "источники расходятся в его высоте ({disputed})",
    "objectVariant": "нарисовано по опубликованным размерам: {name}",
    "objectModel": "нарисовано по опубликованной модели: {name}",
    "padEmpty": "площадка — измеренное место; {name} рисуется на ней только вокруг перечисленных пусков",
    "objectMapped": {
      "dawn": "его поверхность — чёрно-белая мозаика аппарата Dawn, подкрашенная выбранным нами серым; тени в его кратерах — те, что снял Dawn, и здесь они не движутся вместе с Солнцем"
    },
    "objectFamily": "нарисовано как {name} — как вещь такого рода, а не именно эта",
    // b200-m2-buses: begin
    "objectBus": "Платформа: {bus} ({source}). Нарисовано с платформой-заменителем.",
    // b200-m2-buses: end
    "objectOwn": "нарисовано как {name}",
    "objectMade": {
      "images": "форма построена по фотографиям; пропорции приблизительные",
      "render": "форма построена по рисунку художника; пропорции приблизительные",
      "dimensions": "форма построена по опубликованным размерам и изображениям; детали упрощены",
      // b200-m4-buses: begin -- a geostationary bus built here from published sizes and the maker's renders (registry/geo-buses.yaml `made: renders`), machine-drafted
      "renders": "форма построена по опубликованным размерам и рисункам производителя; детали оценочные",
      // b200-m4-buses: end
      // models-milcom-7: an illustrative form of ours (registry kind: illustrative, origin: built; data/familyroutes.js made 'form', always generic)
      "form": "условная форма; ни одного изображения этого аппарата не опубликовано"
    },
    "objectWas": {
      "hitomi": "показан целым, каким был при запуске в феврале 2016 года; через пять недель он распался, и здесь отслеживается его главный корпус без солнечных панелей",
      "envisat": "показан в устойчивом положении, приборами к Земле, каким летал, пока работал; с 2012 года он мёртв, и никто им не управляет",
      "ers1": "показан в устойчивом положении, приборами к Земле, каким летал, пока работал; его миссия закончилась в 2000 году, и никто им не управляет"
    },
    "sitePlace": "вблизи и днём земля вокруг (площадка или бетон стартового стола, дорога, холмы) нарисована условно: это такой же тип местности, а не снимок этого места",
    "attitude": {
      "lead": "куда он направлен — модель, а не измерение: {rule}",
      "rules": {
        "nadir": "одной стороной к миру под ним, солнечные панели повёрнуты к Солнцу",
        "geo": "одной стороной к Земле, солнечные панели вытянуты с севера на юг",
        "lvlh": "весь виток одной и той же стороной вниз и одним и тем же концом вперёд",
        "sun": "одной стороной к Солнцу, смотрит в одну точку неба",
        "earth": "антенна направлена на Землю",
        "spin": "антенна направлена на Землю, аппарат вращается вокруг этой оси"
      }
    },
    "objectGeneric": "нарисовано как обычный объект: формы для {name} у нас нет",
    "classShape": {
      "satellite": "обычный спутник",
      "station": "обычная космическая станция",
      "debris": "обломок",
      "rocket": "обычная ракета",
      "probe": "обычный зонд",
      "telescope": "обычный телескоп",
      "asteroid": "обычный астероид",
      "dwarf": "простое круглое тело измеренного размера",
      "comet": "обычная комета",
      "site": "обычная наземная площадка",
      "star": "точка света, размер которой зависит от того, насколько ярко звезда выглядит там, где вы",
      "exoplanet": "отметка у его звезды — сама орбита слишком мала, чтобы её нарисовать",
      "dso": "мягкое свечение, как у объектов такого рода, на измеренном расстоянии и такой ширины, как измерено; узор в нём иллюстративен, а настоящая форма не нарисована",
      "exotic": "кольцо на измеренном расстоянии; у чёрной дыры нет формы, которую можно нарисовать, а пульсар слишком мал",
      "exoticStar": "кольцо на измеренном расстоянии; сама звезда в таком масштабе — точка"
    },
    "storm": "нарисовано отметкой в центре; сам шторм — облако вокруг неё",
    "feature": "названное место: здесь нарисована лишь отметка в его центре, поставленная по указанному источнику; земля под ней — сама карта",
    "markOnly": "отметка на его месте; рисовать там нечего",
    "noPlace": "не нарисовано: у него нет места, которое можно отметить",
    "shower": "название в точке, откуда будто бы вылетают его метеоры, на виде неба около максимума; это направление, а не место в космосе",
    "objectSpin": {
      "spin": "он вращается вокруг измеренного полюса с измеренной скоростью; какой стороной он обращён к Солнцу в этот момент, не прогноз",
      "pair": "оба вращаются вокруг измеренного полюса с измеренной скоростью, а Dimorphos обходит главный объект на расстоянии и с периодом, измеренными после удара DART; где он на этой орбите, иллюстративно",
      "comet": "он вращается вокруг измеренного полюса со скоростью, измеренной в 2014 году, которую Солнце с тех пор меняло на минуты при каждом пролёте; какой стороной он обращён к Солнцу в этот момент, не прогноз",
      "still": "он нарисован в положении своей радарной модели и здесь не вращается: модель не говорит, куда направлена его ось вращения",
      "moonSpin": "она всегда обращена к Сатурну одной стороной и делает один оборот за виток вокруг полюса, который дают для неё константы МАС; какая сторона смотрит на камеру в этот момент, определяет эта формула, это не прогноз",
      "moonStill": "она нарисована в ориентации своей модели и здесь не вращается: в константах, которые читает это приложение, для неё нет устойчивого полюса и скорости вращения"
    },
    "objectSeen": { "osirisrex": "форма — от OSIRIS-REx, по измерениям его лазерного высотомера по всей поверхности; валуны и экваториальный гребень измерены",
      "donj": "форма построена по снимкам Lucy стереофотограмметрией и подгонкой контура; сторона, которую Lucy не видел, — это результат подгонки",
      "arrokoth": "снимки New Horizons охватывают сторону, мимо которой он пролетел; другая сторона выведена, а не сфотографирована, а цвет — это карта его альбедо в красном оттенке",
      "radar": "форма построена по радарным эхо, а не по снимкам: её контур измерен, а мелкие детали — нет",
      "comet": "форма взята у Rosetta, из более чем 20 000 снимков за два года, и вся поверхность охвачена",
      "cassini": "форма построена по снимкам Cassini, и погрешность обычно намного меньше полукилометра; то, что Cassini не видел, взято из подгонки, не сфотографировано"
    },
    "objectRelief": "модель упрощена, а мелкий рельеф на ней взят из полной модели и запечён в поверхность",
    "worldFlat": "нарисовано простым шаром: карты поверхности {name} здесь нет, а единственный цвет выбран по опубликованным описаниям, а не измерен",
    "worldFlatIrregular": "нарисовано простым шаром размером со средний радиус: карты поверхности {name} здесь нет, единственный цвет выбран по опубликованным описаниям, а не измерен, а на самом деле {name} — бугристая глыба, настоящая форма которой не нарисована",
    "worldFlatShaped": "нарисовано в измеренной форме и одним цветом: карты поверхности {name} здесь нет, а цвет выбран по опубликованным описаниям, а не измерен",
    "worldShaped": "нарисовано в измеренной форме",
    "worldMap": {
      "tinted": "поверхность — чёрно-белая мозаика, подкрашенная цветом, выбранным по опубликованным описаниям",
      "toned": "цвета получены из инфракрасных, зелёных и ультрафиолетовых снимков и приглушены до того, что увидел бы глаз",
      "redblue": "цвета получены из красных и синих снимков New Horizons; зелёный взят посередине между ними, а цвет усилен в полтора раза; части, снятые только чёрно-белыми, получили средний цвет карты",
      "enhanced": "цвета — те, что опубликовало NASA, составленные из трёх цветных фильтров New Horizons, и среди них нет зелёного: это усиленный цвет, ярче того, что увидел бы глаз, и не совпадающий с ним",
      "balanced": "цвета получены из оранжевых, зелёных и синих снимков, уравновешены по опубликованному цвету и приглушены до того, что увидел бы глаз",
      "infrared": "поверхность — карта в ближнем инфракрасном свете, снятая сквозь дымку, подкрашенная и смягчённая; в видимом свете дымка скрывает грунт",
      "natural": "цвета естественные, по красному и синему свету, который измерила цветная камера New Horizons; зелёный, для которого у неё не было фильтра, оценён между ними и усилен в два с половиной раза по сравнению с камерой, как показывают естественные снимки NASA",
      "matched": "цвета берут начало в красном и синем свете, который измерила цветная камера New Horizons; зелёный, для которого у неё не было фильтра, оценён между ними; затем цвета подобраны оттенок за оттенком к собственному цветному снимку NASA этой стороны (PIA19952): ярче, чем у камеры, как опубликовало NASA"
    },
    "worldCoverage": {
      "miranda": "сфотографирована только южная половина, Voyager 2 в 1986 году; остальное оставлено простым, а не угадано",
      "ariel": "сфотографирована только южная половина, Voyager 2 в 1986 году; остальное оставлено простым, а не угадано",
      "umbriel": "сфотографирована только южная половина, Voyager 2 в 1986 году; остальное оставлено простым, а не угадано",
      "titania": "сфотографирована только южная половина, Voyager 2 в 1986 году; остальное оставлено простым, а не угадано",
      "oberon": "сфотографирована только южная половина, Voyager 2 в 1986 году; остальное оставлено простым, а не угадано",
      "triton": "Voyager 2 сфотографировал часть в 1989 году; остальное оставлено простым, а не угадано",
      "pluto": "дальний юг был в зимней тьме, когда New Horizons пролетал мимо в 2015 году: нарисованная там поверхность смоделирована — слабая текстура в цветах земли выше, а не фотография",
      "charon": "дальний юг был в зимней тьме, когда New Horizons пролетал мимо в 2015 году: нарисованная там поверхность смоделирована — слабая текстура в цветах земли выше, а не фотография"
    },
    "worldLit": "освещено так, как показала бы камера, экспонированная по его собственному солнечному свету",
    "worldLight": "издалека это свет с рассчитанным блеском: ореол — то, как камера записывает точку, слишком яркую, чтобы её разрешить",
    "exoticDeparture": {
      "pulseSlowed": "его мигание нарисовано в {n} раз медленнее, чем он вращается, чтобы глаз мог его проследить",
      "pulseTrue": "его мигание нарисовано с той скоростью, с какой он вращается",
      "beams": "два узких луча вращаются с каждым оборотом, как у маяка: их форма, ширина и наклон — иллюстрация",
      "beamsAxis": "два узких луча вращаются вокруг его оси вращения, направление которой измерено по кольцу рентгеновского света вокруг него (Ng и Romani 2008); их ширина и наклон к этой оси — иллюстрация",
      "portrait": "пока эта карточка открыта, на его месте нарисована его модель, гораздо крупнее, чем он выглядел бы отсюда: тень и свет изогнуты вокруг него так, как это делает его масса, а диск смоделирован",
      "sstars": "звёзды, которые обращаются вокруг него, рисуются на своих измеренных орбитах, когда подлетаете к нему примерно на световой год: 39 из них (S2 по подгонке GRAVITY, остальные по Гиллессену и др., 2017), каждая там, где её ставят часы на её орбите; их размеры и цвета иллюстративны, а изображение дыры уступает им место"
    },
    "worldDeparture": {
      "earth": "на большом экране его горы взяты из высот NOAA ETOPO 2022 и нарисованы в {relief} раз круче, чем они есть, чтобы низкое Солнце их показывало; свечение воздуха по краю нарисовано в {air} раз выше, чем сам воздух; с низкой орбиты на большом экране его облака поднимаются к горизонту и под низким Солнцем, нарисованные в {clouds} раз толще, чем есть, чтобы были видны их наклон, длинные тени и последний свет на их вершинах (в режиме «Измерено» — в настоящей толщине); высота каждой вершины — по измеренной температуре там, где её покрывает сегодняшний снимок, и по яркости карты облаков в остальных местах",
      "mercury": "на большом экране его рельеф взят из модели высот MESSENGER и нарисован в {steep} раз круче измеренного, чтобы края кратеров ловили свет",
      "pluto": "его светлая и тёмная поверхность нарисованы с контрастом в {plutoContrast} раз больше, чем у снимка камеры, ближе к измеренным альбедо; сторона, которую New Horizons видел лишь издалека, смягчена до её собственной резкости; на большом экране его рельеф взят из стереовысот New Horizons там, где они есть, и нарисован в {plutoSteep} раз круче измеренного; тонкая синяя дымка по краю нарисована как свечение, ярче всего против Солнца, а его сила выбрана нами",
      "mars": "на большом экране его рельеф взят из высот, которые измерил лазерный альтиметр Mars Global Surveyor, и нарисован в {mola} раз круче и выше, чем есть, чтобы низкое Солнце их показывало: тени от горы Олимп и стен каньонов длиннее настоящих во столько же раз.",
      "venus": "свечение вокруг его края и за дневной стороной изображает густую дымку; насколько она густа и как далеко простирается, иллюстративно; облака нарисованы так, как их видит глаз, — бледно-кремовый диск с полосами, контраст которых равен контрасту исходной карты художника, умноженному на {uv}, в обоих режимах; где лежат слабые полосы, иллюстративно, а яркие полосы и букву Y, которые видят ультрафиолетовые камеры, не рисуют; его поверхность, снятая радаром, дана рельефом по высотомеру Magellan и нарисована в {ground} раз круче и выше измеренного",
      "neptune": "в режиме «Кино» пять дуг его внешнего кольца нарисованы такими, какими их видел Voyager 2 в 1989 году, и движутся с измеренной скоростью; где они на кольце сегодня, не рассчитано, а две из них с тех пор угасли или сместились",
      "saturn": "его полосы нарисованы с контрастом в {contrast} раз больше, чем у его карты, — это наша поправка; режим «Как видел Hubble» не поправлен; на большом экране и вблизи колечки и щели в его кольцах стоят там, где их измерил Cassini по свету звезды в 2008 году, наложены на карту, а в режиме «Кино» нарисована и искра зёрен, видная ещё ближе; в нескольких километрах от колец на большом экране в режиме «Кино» нарисованы их самые крупные частицы, от двух до пяти метров в поперечнике, в виде ледяных шаров: сколько их и какого они размера, следует измеренному разбросу размеров и оптической толще колец, но где находится каждая и где сгустки в кольце A, иллюстративно; нарисованы они неподвижными, как будто вы летите вместе с ними",
      "titan": "чуть выше его дымки, примерно на 500 км, нарисован тонкий отдельный слой дымки там, где его видел Cassini в 2005–2007 годах; в следующие годы он опустился и поблёк, и где он сейчас, неизвестно"
    },
    "worldEarthshine": "его тёмная сторона светится пепельным светом, то есть светом самой Земли, нарисованным в {n} раз ярче, чем поймала бы такая камера, примерно так, как видит глаз",
    "worldAir": "его воздух нарисован в {n} раз толще, чем есть, чтобы быть заметным в таком размере, а цвет его дымки иллюстративен",
    "worldAirTrue": "его дымка нарисована на измеренной высоте, а её цвет иллюстративен",
    "worldRings": "его кольца на измеренных расстояниях, нарисованы в {w} раз шире и намного ярче, чем есть, чтобы быть видимыми: настоящие — нити, тёмные, как древесный уголь, и на тёмном небе их почти не было бы видно",
    "worldRingsDense": "его кольца на измеренных расстояниях, нарисованы в {w} раз шире, в {d} раз непрозрачнее и намного ярче, чем есть, чтобы быть видимыми: настоящие — слабые нити, тёмные, как древесный уголь, и на тёмном небе их почти не было бы видно",
    "worldSun": "оно нарисовано белым, как его видит глаз, а не оранжевым, в который его окрашивают многие фотографии: карта — издателя, приведённая к белому, с едва заметной пятнистостью; вблизи его край темнеет и краснеет так, как должна по модели его атмосфера; зернистость изображает кипящую поверхность: её ячейки рождаются, светлеют и угасают, как настоящие гранулы, нарисованные крупнее, чем они есть (до настоящего размера совсем вблизи), и гораздо быстрее, а яркая сеть к краю иллюстративна; совсем вблизи фотографическая карта уступает место этой нарисованной поверхности, которая тоже иллюстративна; корона иллюстративна и нарисована гораздо ярче, чем есть, чтобы её можно было увидеть; петли и ряды выступов на краю стоят там, где у лимба находятся активные области NOAA, а их формы и высоты иллюстративны; звёзды рядом с ним поблёкли, потому что его блеск скрывает их от любой камеры",
    "worldMosaic": "Сейчас под камерой: {title}, нарисовано примерно {res} на пиксель.",
    "worldMosaicDetail": "Сейчас под камерой: {title}, уточняет цветную карту примерно до {res} на пиксель.",
    "worldRelief": "Его рельеф взят из «{title}»: это рисунок склонов при одном неподвижном освещении. Склоны вдоль этого освещения заново освещены Солнцем там, где оно сейчас, и они в {n} раз круче измеренного; склоны поперёк него не нарисованы.",
    "worldReliefTrue": "Его рельеф взят из «{title}»: это рисунок склонов при одном неподвижном освещении. Склоны вдоль этого освещения заново освещены Солнцем там, где оно сейчас; склоны поперёк него не нарисованы.",
    "worldReliefBaked": "Его холмы затенены в эту карту при неподвижном освещении, а не Солнцем там, где оно сейчас.",
    "mount": "то, как мы крепим его к модели, — наше собственное решение; нарисовано оно гораздо крупнее, чем есть: в настоящем размере его не было бы видно"
  },
  "padDrawing": {
    "padNight": "ночью она стоит в темноте, поэтому «Лететь» показывает всю Землю и границу дня, а не ракету вблизи. Настоящий стартовый стол освещён прожекторами; здесь нарисован только солнечный свет, а «Подсветить» показывает модель с нашей лампой"
  },
  "trip": {
    "notEnoughStops": "Остановок этого путешествия, которые сейчас можно найти: {count}; нужно не меньше {min}.",
    "heldBody": "Сейчас мы не смогли найти эту остановку. Всё остальное в путешествии работает.",
    "heldTitle": "Мы не смогли это найти",
    "stopOf": "остановка {n} из {count}",
    "planning": "Рассчитываем, что можно показать…",
    "shape": "Остановок: {count} · {mins} мин",
    "shapeOneMinute": "Остановок: {count} · 1 мин",
    "startTitle": "Отправиться в это путешествие",
    "nextEventLine": "Следующее: {date}",
    "introStart": "Начать",
    "introSkip": "Не сейчас",
    "introMicro": "Путешествие с гидом",
    "stopsLabel": "Остановки",
    "startAtTitle": "Начать путешествие с остановки {n}",
    "droppedOne": "Одну остановку сегодня показать нельзя, и в счёт выше она не входит.",
    "droppedMany": "Остановок, которые сегодня показать нельзя: {n}; в счёт выше они не входят.",
    "clockClamped": "Для этого путешествия время возвращено к обычной скорости.",
    "clockMoves": "Это путешествие двигает часы. Когда вы уйдёте, их вернут на место.",
    "clockRestored": "Когда вы уйдёте, часы вернутся туда, где были.",
    "stopTimeNow": "Показано сейчас",
    "stopTimeAt": "Показано на {when}",
    "stopTimeRate": "Показано на {when}, ход: {rate}",
    "stopTimePaused": "Показано на {when}, время стоит, пока путешествие на паузе",
    "shownAtUtc": "{when} UTC",
    "eclipseLine": "Тень рассчитана по положениям Луны и Солнца; моменты — по Astronomy Engine, с точностью около минуты. Тонкие линии и бледная полоса отмечают края тени и путь её ядра: это линии на карте, а не свет.",
    "eclipseLineLatched": "На этом устройстве тень не нарисована; моменты верны.",
    "eclipseColour": "Цвет — иллюстрация; тень рассчитана.",
    "orbitsLine": "Планеты нарисованы точками, крупнее, чем они есть; их места и пути рассчитаны.",
    "moonPathLine": "Земля и Луна нарисованы точками, крупнее, чем они есть, и освещены со стороны, обращённой к Солнцу. Место Луны и её путь рассчитаны.",
    "systemLine": "Размеры и орбиты — из NASA Exoplanet Archive; цвета и наклон орбит иллюстративны.",
    "systemLineGuessed": "Размеры и орбиты — из NASA Exoplanet Archive; цвета, места планет на орбитах и наклон орбит иллюстративны.",
    "systemPhaseUnknown": ", места планет на орбитах",
    "rateWords": {
      "10": "в десять раз быстрее жизни",
      "60": "минута за секунду",
      "600": "десять минут за секунду",
      "3600": "час за секунду",
      "36000": "десять часов за секунду",
      "525600": "сутки за одну шестую секунды"
    },
    "rateGeneric": "в {n} раз быстрее жизни",
    "yourPlace": "Ваше место",
    "observerSet": "Ваше место: {place}, задано вами.",
    "observerDevice": "Ваше место: рядом с тем, где, по данным устройства, вы находитесь.",
    "observerGuess": "Ваше место — догадка по часовому поясу ваших часов: {place}. Чтобы было точнее, задайте его в разделе «Где вы».",
    "needsPlace": "Нужно место. Сначала задайте, где вы.",
    "early": "Ранний доступ для Pro до {date}, потом бесплатно для всех.",
    "stationFromYou": "Сейчас она в {km} км от вас.",
    "drawnAtClassSize": "Модель нарисована шириной {px} пикселей на любом расстоянии; настоящая станция была бы яркой точкой.",
    "passNight": "В этот пролёт она освещена солнцем на тёмном небе: вы могли бы её увидеть, если позволит погода.",
    "passDay": "Этот пролёт вы бы не увидели: ваше небо слишком светлое, или станция в тени Земли.",
    "lookMoonUp": "Луна освещена на {pct} %, {alt}, направление — {az}.",
    "lookMoonDown": "В этот час Луна под вашим горизонтом. Она взойдёт в {time}.",
    "lookMoonDownNoRise": "В этот час Луна под вашим горизонтом.",
    "lookWorldUp": "{name}: {alt}, направление — {az}.",
    "lookWorldDown": "{name} в этот час под вашим горизонтом.",
    "lookPlanet": "Самая яркая планета на небе в этот час — {name}: {alt}, направление — {az}.",
    "lookNoPlanet": "Ни одной планеты, видимой глазом, в этот час на небе нет. Вид обращён туда, где они будут проходить.",
    "lookStar": "Самая яркая звезда на небе в этот час — {name}: {alt}, направление — {az}.",
    "lookFigure": "Лучше всего расположено в этот час: {name}, {alt}, направление — {az}.",
    "lookNoFigure": "Ни одна из известных фигур в этот час не расположена хорошо.",
    "lookNoPass": "В ближайшую неделю пролёта станции над вашим местом не найдено.",
    "lookDaylight": "В этот час ваше небо не тёмное, так что пока выделять нечего.",
    "lookMilkyWay": "Вид обращён к Млечному Пути там, где он проходит через {name}: {alt}, направление — {az}. Три неба — модель средней ясной ночи.",
    "lookNoMilkyWay": "В этот час Млечный Путь низко над вашим горизонтом, поэтому вид обращён высоко в небо.",
    "lookShower": "Ближайший метеорный поток — {name}, лучше всего виден около {date}.",
    "lookShowerUp": "В этот час его радиант: {alt}, направление — {az}.",
    "lookShowerDown": "В этот час его радиант под вашим горизонтом; вид обращён туда, где он взойдёт.",
    "lookShowerRate": "В максимум, в тёмном месте при высоком радианте: около {rate} метеоров в час.",
    "lookShowerMoon": {
      "dark": "Луна в ту ночь освещена на {pct} %, так что небо остаётся тёмным.",
      "some": "Луна в ту ночь освещена на {pct} % и скроет часть слабых метеоров.",
      "bright": "Луна в ту ночь освещена на {pct} % и скроет всех, кроме ярких."
    },
    "approachNext": "Следующий в таблице NASA JPL: {name}, {date}, на расстоянии {ld}× расстояния до Луны.",
    "approachNextFar": "Следующий в таблице NASA JPL: {name}, {date}.",
    "approachNone": "Таблица близких пролётов NASA JPL не загрузилась, поэтому следующий пролёт не назван.",
    "satellitesCount": "Работающих спутников в каталоге, который эта страница загрузила с CelesTrak: {n}, из них Starlink: {starlink}.",
    "satellitesLoading": "Каталог ещё загружается; число появится, когда он загрузится.",
    "portraitLine": "Модель, а не фотография: тень и кольцо света, изогнутое вокруг объекта, таковы, какими их делает его масса, светящийся диск смоделирован, а звёзды позади не искривлены. Объект нарисован гораздо крупнее, чем выглядел бы отсюда; место измерено. Фотография Event Horizon Telescope есть на его карточке: {credit} · {licence}.",
    "tonightUp": "С места «{place}» сегодня ночью: над горизонтом с {begin} до {end}, выше всего в {time}, {alt}, направление — {az}.",
    "tonightGlare": "С места «{place}» сегодня ночью: {name} слишком близко к Солнцу, чтобы его увидеть.",
    "tonightDown": "С места «{place}» сегодня ночью: {name} не над горизонтом, пока небо тёмное.",
    "frameLabel": "путешествие с гидом",
    "stopRole": "остановка",
    "liveLabel": "остановка {n} из {count}: {title}",
    "stopMicro": "Остановка {n} из {count}",
    "progressShort": "{n} / {count}",
    "pause": "Пауза",
    "pauseTitle": "Пауза (пробел)",
    "play": "Воспроизвести",
    "resume": "Продолжить",
    "resumeTitle": "Вернуться к остановке и продолжить (пробел)",
    "back": "Назад",
    "backTitle": "Предыдущая остановка (←)",
    "next": "Дальше",
    "nextTitle": "Следующая остановка (→)",
    "replay": "Заново",
    "replayTitle": "Пролететь это движение ещё раз (R)",
    "share": "Поделиться",
    "shareTitle": "Поделиться ссылкой на эту остановку",
    "collapse": "Скрыть",
    "collapseTitle": "Скрыть карточку и смотреть (C)",
    "expand": "Показать",
    "expandTitle": "Вернуть карточку (C)",
    "soundOn": "Звук",
    "volume": "Громкость",
    "volumeTitle": "Громкость музыки, звуков и голоса",
    "volumeValue": "{pct} %",
    "voiceWill": "Это прочитает голос. Он синтетический.",
    "voiceCan": "Это может прочитать синтетический голос: нажмите «Голос».",
    "soundOnTitle": "Музыка и звуки включены: выключить (M)",
    "soundOffTitle": "Музыка и звуки выключены: включить (M)",
    "voice": "Голос",
    "voiceOnTitle": "Каждую остановку читает синтетический голос: выключить его и оставить музыку (V)",
    "voiceOffTitle": "Пусть каждую остановку читает вслух синтетический голос (V)",
    "present": "Показ",
    "presentTitle": "Показать это путешествие в аудитории: крупные слова, без панелей, дальше вы переходите кнопкой «Дальше»",
    "presentOffTitle": "Выйти из режима показа и вернуть панели",
    "presentAuto": "Авто",
    "presentAutoOffTitle": "Каждая остановка ждёт кнопки «Дальше»: пусть путешествие идёт само (A)",
    "presentAutoOnTitle": "Путешествие идёт само: пусть каждая остановка ждёт кнопки «Дальше» (A)",
    "fullScreen": "На весь экран",
    "fullScreenTitle": "Занять весь экран (F)",
    "fullScreenOffTitle": "Выйти из полноэкранного режима (F)",
    "leave": "Выйти",
    "leaveTitle": "Выйти из путешествия. Камера остаётся ровно там, где находится. (Esc)",
    "leaveTitleStage": "Выйти из путешествия. Карта вернётся к миру, на котором была центрирована раньше, и камера сдвинется. (Esc)",
    "progressLabel": "Где вы в путешествии",
    "controlsLabel": "Управление путешествием",
    "pausedChip": "Пауза",
    "endMicro": "Конец путешествия",
    "endBody": "Камера остаётся там, где находится. Назад отсюда ничего не возвращается.",
    "endBodyStage": "«Лететь дальше» оставляет вас здесь. «Домой» возвращает карту к миру, на котором она была центрирована до путешествия.",
    "endExplore": "Лететь дальше",
    "endExploreTitle": "Оставить этот вид и продолжить самостоятельно",
    "endStayTitleStage": "Остаться здесь и лететь дальше с того места, где закончилось путешествие",
    "endHome": "Домой",
    "endExploreTitleStage": "Продолжить самостоятельно, вернувшись на карту, с которой вы начали",
    "endSend": "Отправить картинку",
    "endSendTitle": "Сделать открытку с местом, где закончилось путешествие, его словами и ссылкой",
    "endReplay": "Смотреть снова",
    "endReplayTitle": "Посмотреть это путешествие ещё раз с начала",
    "endShareTitle": "Поделиться ссылкой на это путешествие",
    "endNextMicro": "Следующее путешествие",
    "endNext": "Дальше: {title}",
    "docTitle": "Space Radar — {title} — остановка {n} из {count}"
  },
  "sky": {
    "radiant": "Радиант: {name}",
    "bodies": {
      "sun": "Солнце",
      "moon": "Луна",
      "mercury": "Меркурий",
      "venus": "Венера",
      "mars": "Марс",
      "jupiter": "Юпитер",
      "saturn": "Сатурн",
      "uranus": "Уран",
      "neptune": "Нептун"
    },
    "fov": {
      "degrees": "Поле {deg}° · {name}",
      "arcmin": "Поле {min}′ · {name}",
      "names": {
        "eye": "глаз",
        "binoculars": "бинокль",
        "telescope": "телескоп"
      }
    },
    "lines": {
      "sunPath": "Путь Солнца",
      "equator": "Небесный экватор",
      "poleNorth": "Северный полюс мира",
      "poleSouth": "Южный полюс мира"
    },
    "what": {
      "star": "Звезда",
      "starMag": "звезда · блеск {mag}",
      "planet": "планета · блеск {mag}",
      "sun": "наша звезда",
      "moon": "спутник Земли",
      "dso": "дальний космос",
      "dsoMag": "{kind} · блеск {mag}",
      "open": "{name}, {sub}. Открыть карточку.",
      "plain": "{name}, {sub}.",
      "openTitle": "Открыть карточку"
    },
    "compassShort": [
      "С",
      "ССВ",
      "СВ",
      "ВСВ",
      "В",
      "ВЮВ",
      "ЮВ",
      "ЮЮВ",
      "Ю",
      "ЮЮЗ",
      "ЮЗ",
      "ЗЮЗ",
      "З",
      "ЗСЗ",
      "СЗ",
      "ССЗ"
    ],
    "lookLine": "Смотрите на {dir}, {fists}, в {time}. Движется около {mins} мин.",
    "lookLineNoDuration": "Смотрите на {dir}, {fists}, в {time}.",
    "sunlit": "Он ещё ловит солнечный свет, благодаря которому его видно.",
    "notSunlit": "В этот пролёт он в тени Земли, поэтому вы его не увидите.",
    "fistsHorizon": "чуть выше горизонта",
    "fistsOverhead": "почти прямо над головой",
    "fistsOne": "около одного кулака над горизонтом",
    "fistsMany": "около {n} кулаков над горизонтом",
    "noObserver": "Укажите, где вы, и эта строка подскажет, куда смотреть.",
    "noPass": "В ближайшие 24 часа он не поднимается над вашим горизонтом.",
    "notVisibleFromGround": "Он слишком далеко, чтобы выделить его глазом.",
    "leftGround": "Камера улетела с земли. Небо — на вкладке «Ночью».",
    "nakedEye": "Достаточно ярко, чтобы увидеть своими глазами в тёмном месте.",
    "needsTelescope": "Слишком слабо для глаза; покажет телескоп или долгая фотография.",
    "starOnly": "Видна только его звезда, и только в телескоп; сама планета гораздо слабее.",
    "onTheGround": "Он стоит на земле, так что смотреть вверх незачем.",
    "storm": "С земли это сама погода. С орбиты это спираль облаков в сотни километров поперёк.",
    "onAnotherWorld": "Он стоит на теле: {world}. Отсюда глазом вы его не увидите, какой бы ясной ни была ночь.",
    "worldRise": "Там, где вы, оно восходит в {time}.",
    "worldHere": "там, где вы",
    "worldFrom": {
      "down": "С места «{place}»: восход {rise} ({riseDir}), выше всего {highTime}, {highAlt}; заход {set} ({setDir}).",
      "downNoSet": "С места «{place}»: восход {rise} ({riseDir}), выше всего {highTime}, {highAlt}.",
      "up": "С места «{place}»: сейчас над горизонтом, {alt}, направление — {dir}. Выше всего {highTime}, {highAlt}; заход {set} ({setDir}).",
      "upPast": "С места «{place}»: сейчас над горизонтом, {alt}, направление — {dir}. Высшую точку прошло; заход {set} ({setDir}).",
      "never": "С места «{place}» оно не восходит в ближайшие полтора дня.",
      "always": "С места «{place}»: сейчас над горизонтом, {alt}, направление — {dir}. Сегодня оно не заходит.",
      "honest": "Рассчитано для горизонта на уровне моря; холмов и домов в расчёте нет."
    },
    "worldNoRise": "Это небесное тело можно увидеть своими глазами. Укажите, где вы находитесь, и эта строка скажет, когда оно восходит и заходит там.",
    "worldSee": {
      "pluto": "Ни глазом, ни в бинокль: Плутон почти в 3 000 раз слабее самой слабой звезды, которую вы можете увидеть, поэтому нужен телескоп.",
      "io": "Обычный бинокль показывает его точкой света рядом с Юпитером; глазом он тонет в блеске Юпитера.",
      "europa": "Обычный бинокль показывает её точкой света рядом с Юпитером; глазом она тонет в блеске Юпитера.",
      "ganymede": "Обычный бинокль показывает его точкой света рядом с Юпитером; глазом он тонет в блеске Юпитера.",
      "callisto": "Обычный бинокль показывает её точкой света рядом с Юпитером; глазом она тонет в блеске Юпитера.",
      "titan": "Не глазом: блеск Титана в лучшем случае 8,2 звёздной величины, поэтому нужен небольшой телескоп или сильный бинокль, а блеск Сатурна рядом затрудняет даже это.",
      "enceladus": "Не глазом: блеск Энцелада 11,7 звёздной величины, и он так близко от яркого Сатурна и его колец, что его трудно увидеть даже в небольшой телескоп.",
      "triton": "Ни глазом, ни в бинокль: блеск Тритона 13,5 звёздной величины, он примерно в 600 раз слабее самой слабой видимой звезды, поэтому нужен телескоп.",
      "charon": "Едва-едва: блеск Харона 16,8 звёздной величины, он в 13 000 раз слабее самой слабой видимой звезды и так близко от Плутона, что любители разделили эту пару в 2008 году, сфотографировав её через 14-дюймовый телескоп.",
      "phobos": "Не глазом: блеск Фобоса в лучшем случае 11,3 звёздной величины, и он жмётся к Марсу, блеск которого его топит; его нашли в 1877 году с помощью 26-дюймового телескопа.",
      "deimos": "Не глазом: блеск Деймоса в лучшем случае 12,4 звёздной величины, и он близко от Марса, блеск которого его топит; его нашли в 1877 году с помощью 26-дюймового телескопа.",
      "neptune": "Не глазом: блеск Нептуна от 7,7 до 7,9 звёздной величины, слишком слабый без помощи. Сильный бинокль или телескоп покажут его маленьким синим диском.",
      "mimas": "Не глазом: блеск Мимаса 12,9 звёздной величины, и он жмётся к Сатурну, поэтому нужны большой телескоп и спокойная ночь.",
      "tethys": "Не глазом: блеск Тефии 10,2 звёздной величины, она доступна небольшому телескопу, хотя блеск Сатурна рядом затрудняет это.",
      "dione": "Не глазом: блеск Дионы 10,4 звёздной величины, она доступна небольшому телескопу, хотя блеск Сатурна рядом затрудняет это.",
      "rhea": "Не глазом: блеск Реи 10 звёздной величины, она самая яркая из спутников Сатурна после Титана, и небольшой телескоп её покажет.",
      "iapetus": "Не глазом: блеск Япета меняется от 10,2 до 11,9 звёздной величины, когда к нам по очереди поворачиваются его светлая и тёмная стороны, поэтому небольшой телескоп ловит его в лучший момент.",
      "miranda": "Едва-едва: блеск Миранды 16,6 звёздной величины, она тонет в блеске Урана и не видна во многих любительских телескопах.",
      "ariel": "Ни глазом, ни в бинокль: блеск Ариэля 14,8 звёздной величины, примерно как у Плутона в ближайшей к нам точке, поэтому нужны хороший телескоп и тёмное небо.",
      "umbriel": "Ни глазом, ни в бинокль: блеск Умбриэля 15,1 звёздной величины, он самый слабый из четырёх больших спутников Урана, поэтому нужны хороший телескоп и тёмное небо.",
      "titania": "Не глазом: блеск Титании 13,9 звёздной величины, она самая яркая из спутников Урана, и всё равно нужен телескоп немаленького размера.",
      "oberon": "Не глазом: блеск Оберона 14,1 звёздной величины, и он дальше всех из пяти от Урана, поэтому нужны телескоп и спокойная ночь."
    },
    "couldNotLook": "Рассчитать пролёт отсюда не удалось.",
    "nowhereToLook": "Никто не знает, где это находится, так что смотреть некуда."
  },
  "controls": {
    "title": "Управление",
    "layersTitle": "Что показать",
    "layerCount": "{n}",
    "layerCountLoading": "считаем",
    "layerHint": {
      "exoplanets": "Выключено. Отметьте, чтобы показать."
    },
    "layerName": {
      "worlds": "Планеты и луны",
      "stars": "Звёзды",
      "exoplanets": "Планеты других звёзд",
      "systems": "Звёздные системы",
      "deep-sky": "Туманности, скопления, галактики",
      "galaxy": "Млечный Путь",
      "exotics": "Чёрные дыры и крайности",
      "extremes-more": "Магнетары и мёртвые звёзды",
      "pulsars": "Пульсары",
      "beyond-more": "Местная группа и скопления",
      "quasars": "Квазары",
      "stations": "Обитаемые станции",
      "notable": "Спутники, которые стоит знать",
      "starlink-trains": "Свежие «поезда» Starlink",
      "just-launched": "Только что запущены",
      "active": "Всё действующее",
      "geo-ring": "Геостационарное кольцо",
      "debris-notable": "Известный космический мусор",
      "debris-field": "Весь отслеживаемый мусор",
      "launches": "Ракеты на взлёте",
      "asteroids": "Пролетающие астероиды",
      "far-bodies": "Карликовые планеты и странники",
      "moons": "Спутники планет",
      "companions": "Спутники астероидов и ТНО",
      "pha": "Опасные астероиды",
      "comets": "Кометы",
      "deep-space": "Зонды и телескопы",
      "visual": "Видны невооружённым глазом",
      "ground-sites": "Площадки, антенны, обсерватории",
      "hand-kept-sites": "Антенны, посадочные аппараты, роверы",
      "storms": "Тропические штормы сейчас",
      "aurora": "Полярное сияние",
      "lightning": "Молнии",
      "earth-events": "Пожары, вулканы и айсберги",
      "reentries": "Что упало с орбиты",
      "oddities": "Странные вещи в космосе",
      "observatories": "Все обсерватории",
      "launch-sites": "Все космодромы",
      "landing-sites": "Места посадок и падений",
      "meteor-showers": "Метеорные потоки"
    },
    "layerCountEmpty": "пусто",
    "layerCountEmptyTitle": "Этот слой вернулся пустым: его источник не удалось прочитать, или в нём сейчас ничего нет.",
    "layerWaits": "пока нет",
    "layerWaitsTitle": "Загружается, когда вы его включите, чтобы экономить трафик.",
    "layersFailed": "Слоёв, которые вернулись пустыми: {n}.",
    "layersFailedOne": "Один слой вернулся пустым.",
    "layersFailedWhy": "Источники",
    "layerCountParts": {
      "onMap": "{n} на карте",
      "riding": "{n} едут на чём-то другом",
      "unplaceable": "{n} не можем разместить",
      "auroraPeak": "до {n} % вероятности",
      "lightningPerMin": "{n} ударов в минуту"
    },
    "layersEmpty": "Ни один слой пока не загружен.",
    "groups": {
      "around-earth": "Вокруг Земли",
      "earth": "Погода и земля",
      "solar-system": "Солнечная система",
      "beyond": "Звёзды и дальше"
    },
    "groupCount": "{on} из {n}",
    "groupAll": "Все",
    "groupNone": "Ни одного",
    "groupAllLabel": "Показать все слои в группе «{group}»",
    "groupNoneLabel": "Скрыть все слои в группе «{group}»",
    "layerFilter": "Найти слой",
    "layersKeys": "Слои. Стрелки вверх и вниз перемещают, пробел включает слой.",
    "layerFilterEmpty": "Слоя с таким названием нет.",
    "keysRow": "Клавиши",
    "keysRowTouch": "Жесты",
    "keysRowTitle": "Показать клавиши, которые двигают вид",
    "keysRowTitleTouch": "Показать жесты, которые двигают вид",
    "swatchMixed": "Нарисовано своими цветами",
    "keyedNote": "Точки раскрашены по признаку «{key}»: расшифровка ниже.",
    "localTimeFallback": "местное",
    "locationPlaceholder": "Введите город",
    "locationSearchLabel": "Найти город",
    "locationUseMine": "Моё место",
    "locationUseMineTitle": "Спросить у браузера, где вы",
    "locationInsecure": "Браузер сообщает ваше местоположение только страницам по https. Эта страница на обычном http, поэтому кнопка выключена. Выберите город или откройте адрес https, когда он появится.",
    "locationUnsupported": "В этом браузере нет службы местоположения. Выберите город.",
    "locationDenied": "Браузер ответил отказом. Выберите город.",
    "locationFailed": "Браузер не смог вас найти. Выберите город.",
    "locationAsking": "Спрашиваем браузер",
    "locationClear": "Сбросить",
    "locationNoMatch": "В списке, который идёт с приложением, такого города нет.",
    "tonightCouldNotLook": "Посмотреть не получилось: спутники не загрузились."
  },
  "search": {
    "title": "Найти объект",
    "placeholder": "Поиск планет, звёзд, спутников",
    "placeholderPhone": "Поиск в космосе",
    "inputLabel": "Поиск объекта по названию или номеру в каталоге",
    "listLabel": "Подходящие объекты",
    "fly": "Лететь",
    "flyTitle": "Переместить камеру к выделенному объекту и открыть его карточку",
    "hint": "Хватит двух букв. Enter выбирает верхний.",
    "noMatch": "Здесь ничего не называется «{q}».",
    "closest": "Ближайшие названия",
    "more": "Подходящих ещё: {n}. Введите больше, чтобы сузить поиск.",
    "searching": "Объектов в поиске: {n}.",
    "searchingOne": "В поиске один объект.",
    "searchingBut": "Объектов в поиске: {n}; слоёв пока нет: {m}.",
    "searchingButOne": "Объектов в поиске: {n}; одного слоя пока нет.",
    "empty": "Для поиска пока ничего не загружено.",
    "inputTitle": "Поиск (/)",
    "key": "/",
    "notLoaded": "Не загружено, поэтому не в поиске: {layers}.",
    "stillLoading": "Ещё загружается, поэтому пока не в поиске: {layers}.",
    "loadsWhenOn": "Загружается, только когда вы это включите, чтобы экономить трафик, поэтому пока не в поиске: {layers}.",
    "couldNotRead": "Не удалось прочитать, поэтому не в поиске: {layers}.",
    "fallback": "С этого ничего не начинается. Вот те, где это есть.",
    "switchedOn": "Включено: {layer}.",
    "belowHorizon": "{name} под горизонтом.",
    "notLoadedCount": "Сколько объектов при этом не учтено, узнать нельзя, пока они не загрузятся."
  },
  "quality": {
    "dataSaver": "Экономия трафика включена: два самых больших списка ждут.",
    "lowered": "Медленные кадры ({ms} мс): картинка попроще.",
    "tierPhone": "Карты поверхностей 2k, по размеру телефона.",
    "tierSaver": "Карты поверхностей 2k, чтобы экономить трафик.",
    "tierSmall": "Карты поверхностей 2k, по размеру этого устройства.",
    "tierLatched": "Карты поверхностей снова 2k: кадры были медленными.",
    "tierLow": "Карты поверхностей 2k, как просит режим «Низкое».",
    "tier1": "Карты поверхностей 4k, загружаются в простое.",
    "tier2": "Карты поверхностей 4k, больше миров остаются чёткими.",
    "promoted": "Поднято на ступень после быстрых кадров.",
    "mapsWorn": "Карты на этом устройстве: {credits}.",
    "panelTitle": "Качество",
    "choices": {
      "auto": "Авто",
      "low": "Низкое",
      "medium": "Среднее",
      "high": "Высокое",
      "ultra": "Ультра"
    },
    "autoNow": "Авто: {tier}",
    "titles": {
      "auto": "Выбирается по этому устройству и частоте кадров",
      "low": "Самая лёгкая картинка: для батареи или старого ноутбука",
      "medium": "Более чёткие карты, рельеф и погода",
      "high": "Больше миров остаются чёткими одновременно",
      "ultra": "Полное разрешение и самые тонкие шаги вблизи"
    },
    "fellBack": "Кадры были медленными: качество снова «Авто».",
    "restore": "Перезагрузить в полном качестве",
    "restoreTitle": "Перезагрузите вид с тем качеством, которое поддерживает ваше устройство."
  },
  "status": {
    "title": "Источники",
    "intro": "Каждый источник, который читает карта, насколько свежо это чтение и откуда оно. Здесь ничего не спрятано в нижней части страницы.",
    "stateOk": "в порядке",
    "stateStale": "устарело",
    "stateUnknown": "узнать не удалось",
    "stateOkTitle": "Прочитано недавно, в пределах срока свежести.",
    "stateStaleTitle": "Копия у нас есть, но она старше, чем обещает этот источник.",
    "stateUnknownTitle": "В этом браузере нам ещё ни разу не удавалось хорошо прочитать этот источник. Это не то же самое, что «в порядке», и не то же самое, что ошибка на копии, которая у нас есть.",
    "ageNever": "не читался",
    "ageLabel": "прочитано {age}",
    "ageNeverLine": "в этом браузере пока нет хорошей копии",
    "viaSnapshotLine": "из нашего снимка, полученного {age}",
    "viaLiveLine": "прочитано напрямую у «{publisher}» {age}",
    "snapshotOverdue": "свежая копия запаздывает",
    "snapshotChecking": "(ищем более новую)",
    "couldNotLookLine": "узнать не удалось: {reason}",
    "reasonNoRoute": "{why}, а браузер не может читать «{publisher}» напрямую",
    "snapshotWhy": {
      "no-index": "наш индекс снимков прочитать не удалось",
      "not-in-index": "в наших снимках этого источника нет",
      "refused": "последний сбор данных из него был отклонён",
      "error": "последний сбор данных из него не удался",
      "skipped": "сборщик его пропустил",
      "unreadable": "наш снимок этого источника прочитать не удалось"
    },
    "harvestUnchecked": "Наши снимки: ещё не проверены.",
    "harvestUnavailable": "Наши снимки сейчас недоступны, поэтому каждый источник ниже читается напрямую у издателя или не читается вовсе.",
    "harvestLine": "Наши снимки: записаны {age} · лент в порядке: {ok} · отклонено: {refused} · сбоев: {error}",
    "errorLabel": "Последняя ошибка",
    "attributionTitle": "Благодарности",
    "attributionIntro": "Данные на этой карте — работа других людей.",
    "footCreditsIntro": "Снимки и текстуры:",
    "footCreditsTextures": "Solar System Scope",
    "footCreditsTexturesTitle": "Текстуры планет, лицензия CC BY 4.0",
    "footCreditsTexturesHref": "https://www.solarsystemscope.com/textures/",
    "footCreditsNasa": "NASA",
    "footCreditsNasaTitle": "Снимки облаков, ночной стороны и поверхностей, а также 3D-модели",
    "footCreditsNasaHref": "https://www.nasa.gov/",
    "footCreditsSep": " · ",
    "cloudsTitle": "Облака",
    "auroraTitle": "Полярное сияние",
    "weatherTitle": "Молнии",
    "layersTitle": "Вживую или в комплекте",
    "layersIntro": "«Вживую» читается у издателя или рассчитывается для этого момента прямо у вас на глазах. Каталог поставляется вместе с приложением: звёзды, галактики, антенны и места посадок на земле не движутся, пока вы смотрите. Образец из комплекта заменяет источник, к которому браузер вообще не может обратиться.",
    "layerLive": "вживую",
    "layerCatalogue": "каталог",
    "layerSample": "образец из комплекта",
    "layerIllustrative": "нарисовано, не отслеживается",
    "layerMixed": "смешанно",
    "layerEmpty": "ничего не загружено",
    "layerCountLabel": "показано: {n}",
    "sourcesEmpty": "Источники не объявлены.",
    "notAsked": "Ещё источников: {n}; они читаются, только когда включён слой, которому они нужны."
  },
  "time": {
    "justNow": "только что",
    "aMinuteAgo": "минуту назад",
    "minutesAgo": "{n} мин назад",
    "anHourAgo": "час назад",
    "hoursAgo": "{n} ч назад",
    "aDayAgo": "день назад",
    "daysAgo": "{n} дн. назад",
    "lessThanAMinute": "меньше минуты",
    "aMinute": "минуту",
    "minutes": "{n} мин",
    "anHour": "час",
    "hours": "{n} ч",
    "aDay": "день",
    "days": "{n} дн.",
    "months": "{n} мес.",
    "years": "{n} г.",
    "inFuture": "через {d}",
    "ago": "{d} назад"
  },
  "sheet": {
    "handle": "Высота панели",
    "closed": "закрыта",
    "peek": "опущена",
    "half": "открыта наполовину",
    "full": "открыта полностью",
    "state": "{height}. Стрелки вверх и вниз меняют её",
    "title": "Высота панели: {height}. Коснитесь или потяните, чтобы изменить"
  },
  "print": {
    "title": "Сохранить этот вид как открытку 6 на 4 дюйма (JPEG)",
    "making": "Делаем открытку",
    "saved": "Открытка сохранена",
    "failed": "Сейчас открытку сделать не удалось",
    "fileName": "space-radar-postcard-{id}-{date}.{ext}",
    "when": "{date}, {time} UTC",
    "mark": "spaceradar.ai",
    "credit": "Карты и данные: NASA, ESA, Solar System Scope, HYG и другие (CC BY, CC BY-SA). Источники: spaceradar.ai/creators",
    "exposure": {
      "eye": "Как видит глаз",
      "deep": "Глубокая растяжка: слабый свет подтянут"
    },
    "look": {
      "measured": "Облик «Измерено»"
    }
  },
  "hud": {
    "fromYou": "от вас",
    "fromPlace": "от {place}",
    "behind": "за телом: {world}",
    "offScreen": "{name}, {distance} отсюда, за краем экрана: лететь к нему",
    "live": "{name}: {readouts}"
  },
  "clean": {
    "hide": "Скрыть все панели (H)",
    "show": "Вернуть панели (H или Esc)",
    "hint": "H или Esc — вернуть панели. Shift+H оставляет подписи и время"
  },
  "mark": {
    "label": "Код на GitHub",
    "title": "Исходный код Space Radar на GitHub",
    "href": "https://github.com/Sara-Managed-Projects/space-radar",
    "press": "Для прессы",
    "pressTitle": "Что это такое, картинки и знак для использования",
    "pressHref": "press/index.html"
  },
  "klass": {
    "station": "Станция",
    "satellite": "Спутник",
    "debris": "Обломок",
    "rocket": "Ракета",
    "probe": "Зонд",
    "telescope": "Телескоп",
    "asteroid": "Астероид",
    "comet": "Комета",
    "site": "Наземный объект",
    "world": "Мир",
    "star": "Звезда",
    "exoplanet": "Планета другой звезды",
    "dso": "Объект дальнего космоса",
    "exotic": "Экстремальный объект",
    "storm": "Тропический циклон",
    "earthevent": "Событие на Земле",
    "oddity": "Диковинка",
    "shower": "Метеорный поток",
    "unknown": "Объект"
  },
  "cls": {
    "nearEarthApprox": "Так близко к Земле его положение приблизительное: нарисованная орбита идёт вокруг одного Солнца и не учитывает притяжение Земли.",
    "label": "Как мы знаем, где он",
    "measured": "измеренное положение",
    "companionOrbit": "положение по его орбите вокруг A",
    "inferred": "положение рассчитано по элементам орбиты, которым {n} {unit}",
    "inferredBefore": "положение рассчитано назад по элементам орбиты, до даты которых {n} {unit}",
    "noPositionForDate": "для этой даты положение не показано",
    "inferredUnknownAge": "положение рассчитано по элементам орбиты неизвестного возраста",
    "inferredNoElements": "положение рассчитано, а не измерено",
    "basisTheory": "положение рассчитано по орбите",
    "basisComputed": "положение рассчитано",
    "basisFitted": "положение рассчитано по подобранной орбите",
    "basisHorizons": "положение по данным NASA JPL Horizons",
    "basisLanding": "в опубликованном месте посадки",
    "basisCoordinates": "по опубликованным координатам",
    "basisCatalogue": "положение по каталогу",
    "stormAdvisory": "его центр по бюллетеню на {time} UTC, {ago}; шторм движется, поэтому с тех пор он сместился",
    "stormAdvisoryDated": "его центр по бюллетеню на {time} UTC от {date}, {ago}; шторм движется, поэтому с тех пор он сместился",
    "illustrative": "нарисовано, чтобы показать, куда он идёт; настоящая трасса не публикуется",
    "placeIllustrative": "его настоящая орбита из каталога CelesTrak, но в выдуманном месте на ней; текущих элементов орбиты у нас для него нет",
    "sample": "образец данных из комплекта, а не живое положение",
    "provisional": "ещё не в публичном каталоге — это собственные элементы орбиты, данные оператором и опубликованные через CelesTrak; постоянный номер появится, когда его внесёт Space-Track",
    "unknown": "мы не можем сказать, как получено это положение",
    "unplaced": "никто не знает, где это находится, поэтому для него ничего не нарисовано",
    "shower": "направление на небе: медиана опубликованных МАС решений для этого потока",
    "noPlace": "место для него не нарисовано: тело, на котором он находится, не является миром в этом приложении",
    "approxPlace": "помещено по опубликованным координатам, с точностью около {n}°",
    "inferredArc": "в последний раз его видели {date}, и {caveat}",
    "precisionSplit": "{anchorName}: положение измерено с точностью до {anchorM} м; этот объект {how} и помещён с точностью до {objectM} м",
    "precisionSplitUnknown": "{anchorName}: положение измерено с точностью до {anchorM} м; сам этот объект никогда не обследовали",
    "precisionSplitHowOnly": "{anchorName}: положение измерено с точностью до {anchorM} м; этот объект {how}, а с какой точностью, никто не опубликовал",
    "precisionOwn": "помещён с точностью до {objectM} м ({how})",
    "aboard": "это положение носителя «{carrier}»: объект прикреплён к нему снаружи и едет туда же, куда он",
    "how": {
      "surveyed": "обследован с орбиты",
      "photogrammetric": "найден на фотографиях",
      "orbital_imaging": "найден на орбитальных снимках",
      "unsurveyed": "ни разу не обследован",
      "map_reference": "взят с карты"
    },
    "hourWord": "час",
    "hoursWord": "часа|часов",
    "dayWord": "день",
    "daysWord": "дня|дней",
    "minuteWord": "минута",
    "minutesWord": "минуты|минут",
    "yearWord": "год",
    "yearsWord": "года|лет"
  },
  "unplaced": {
    "why": "{whyUnknown}",
    "noDistanceRow": "Не измерено: в каталоге нет её параллакса",
    "iauApproved": "{name}, одобрено {date}"
  },
  "earthEvent": {
    "kinds": {
      "wildfire": "Пожар",
      "volcano": "Извергающийся вулкан",
      "iceberg": "Айсберг"
    },
    "rows": {
      "kind": "Что это",
      "reported": "Последнее сообщение",
      "since": "Извергается с",
      "first": "Первое сообщение",
      "size": "Размер",
      "where": "Где",
      "by": "Сообщили"
    },
    "sizeValue": "{n} км²",
    "sizeSmall": "меньше 1 км²",
    "by": "{agencies}, через NASA EONET",
    "sky": "Это на земле. С орбиты пожар — шлейф дыма, вулкан — столб пепла, айсберг — белая плита на тёмной воде.",
    "drawn": "нарисовано отметкой на месте последнего сообщения; его протяжённость на земле не нарисована",
    "honesty": "Одна точка из EONET (NASA), последнее сообщение {date}, прочитано {read}. Для просмотра, а не как официальная запись о том, где и когда."
  },
  "deepFacts": {
    "methodRow": "Расстояние найдено по",
    "billionLightYears": "{n} млрд св. лет",
    "lessThan": "Меньше {v}",
    "moreThan": "Больше {v}",
    "methods": {
      "parallax": "параллаксу: смещению его звезды на фоне далёкого неба",
      "eclipsing-binary": "затменным двойным звёздам в нём",
      "cepheid": "цефеидам в нём",
      "TRGB": "самым ярким красным гигантам в нём",
      "standard-candle": "звёздам или взрывам известной яркости",
      "redshift": "его красному смещению, через космологию",
      "kinematic": "тому, как быстро он движется вместе с вращением галактики",
      "assumed-member-of-parent": "своего способа нет: его помещают на расстояние его галактики"
    },
    "drawnTag": {
      "reconstruction": "· восстановлено",
      "model": "· модель",
      "photograph": "· фотография",
      "catalogue": "· каталог",
      "illustration": "· иллюстрация"
    },
    "drawnWords": {
      "reconstruction": "трёхмерное восстановление по опубликованному исследованию",
      "model": "модель объектов такого рода, а не его собственные звёзды",
      "photograph": "настоящая фотография, с нашей стороны",
      "catalogue": "положения из каталога",
      "illustration": "иллюстративное свечение и отметка, как у объектов такого рода"
    },
    "drawnLine": "Что нарисовано: {drawn}.",
    "drawnJoin": "; в остальных местах — ",
    "records": {
      "dso-milky-way": {
        "drawn": "иллюстрация, построенная на измерениях",
        "split": "Измерено: звёзды в пределах нескольких тысяч световых лет (Gaia), угол перемычки, направления вдоль рукавов и ближние рукава (Reid et al. 2019). Рассчитано: дальняя сторона за центром, скрытая пылью; её рукава — это ближние, продолженные по кругу. Четыре звёздных потока (Стрелец, Орфан-Ченаб, GD-1, Паломар 5) нарисованы по библиотеке galstreams (Mateu 2023): положение каждого на небе измерено, как и расстояние до него, кроме GD-1, расстояние до которого принято; полоса звёзд вокруг каждой линии иллюстративна."
      },
      "dso-local-bubble": {
        "drawn": "точки пыли, выбранные из измеренной карты",
        "split": "Измерено: где находится пыль и какова её плотность, в ячейках по 8 парсек, по свету звёзд Gaia (Эденхофер и др., 2024), а с ней и полость вокруг Солнца: ни пыли ближе 40 парсек и стенка на среднем расстоянии 170 парсек толщиной около 35 (О’Нил и др., 2024). Смоделировано: каждая точка — случайный выбор из этой плотности, а не пылинка и не облако, и пыль пока не ослабляет звёзды за ней. Иллюстративно: тёплый цвет, ведь пыль тёмная на фоне звёзд. Здесь не измерено: газ в полости, её возраст и как она возникла. В статье нет центра; эта запись стоит в середине, которую показывают точки, с точностью около 10 парсек. Ещё не проверено астрономом."
      }
    }
  },
  "truth": {
    "label": "Как мы знаем",
    "hints": {
      "measured": "Измерено",
      "inferred": "Смоделировано",
      "illustrative": "Иллюстративно",
      "sample": "Образец",
      "unknown": "Неизвестно",
      "unplaced": "Не размещено",
      "reconstruction": "Восстановлено",
      "model": "Типичный для своего вида",
      "photograph": "Фотография",
      "catalogue": "Каталог",
      "illustration": "Иллюстративно",
      "placeElements": "Рассчитано по элементам орбиты",
      "placeTheory": "Рассчитано по орбите",
      "placeComputed": "Рассчитано",
      "placeFitted": "Рассчитано по подобранной орбите",
      "placeHorizons": "NASA JPL Horizons",
      "placeLanding": "Опубликованное место посадки",
      "placeCoordinates": "Опубликованные координаты",
      "placeCatalogue": "По каталогу",
      "placeDirection": "Направление на небе"
    },
    "placeWord": "Место: {word}",
    "pictureWord": "Картинка: {word}",
    "loading": "Открываем легенду.",
    "failed": "Легенда не загрузилась. Строка ниже говорит то же самое коротко."
  },
  "weatherStorms": {
    "turning": {
      "jupiter": "Вблизи видны небольшие вихри там, где сдвигаются измеренные ветры, и в следе Большого красного пятна, а Овал BA и три белых овала вращаются. Где сдвиг, измерено; каждый вихрь создан программой и мельче карты: иллюстративно."
    },
    "poles": {
      "jupiter": "Циклоны вокруг каждого полюса смоделированы по наблюдениям Juno 2017 года: восемь вокруг одного на севере и пять на юге. Это восстановленная картина, а не фотография. Более тёмный слой в промежутках иллюстративен."
    }
  },
  "weatherDetail": "При большем приближении, чем позволяет чёткость карты, создаётся тонкая полосатая текстура облаков, которая несёт картинку: она движется вместе с измеренными ветрами и сохраняет цвета самой карты, но ни одна её полоска не является настоящим облаком. Иллюстративно.",
  "weatherVortex": {
    "turning": {
      "saturn": "Вблизи внутри шестиугольника вращается небольшой циклон: его глаз 2 000 км в поперечнике, а стенка идёт по кругу со скоростью 150 метров в секунду, как измерил Cassini в 2012 году. Спираль, нарисованная вокруг него, иллюстративна, а сейчас за ним никто не наблюдает."
    },
    "still": {
      "saturn": "Вблизи внутри шестиугольника находится небольшой циклон: его глаз 2 000 км в поперечнике, как измерил Cassini в 2012 году, когда его стенка шла по кругу со скоростью 150 метров в секунду. Спираль, нарисованная вокруг него, иллюстративна, а сейчас за ним никто не наблюдает."
    }
  },
  "sunAlive": {
    "prominences": "На краю стоят протуберанцы: {n}. Они в активных областях из списка NOAA в пределах пятнадцати градусов от лимба. Места измерены; формы, высоты и движение иллюстративны.",
    "prominencesOne": "На краю стоит один протуберанец, в активной области из списка NOAA в пределах пятнадцати градусов от лимба. Место измерено; форма, высота и движение иллюстративны.",
    "flare": "Показана вспышка класса {cls} в области {region}: максимум в {time} UTC, {date}, по списку событий NOAA. Её время, класс, область и затухание измерены; яркость, с которой она нарисована, иллюстративна.",
    "cme": "Корональный выброс массы, который ушёл в {time} UTC, {date}, со скоростью {speed} км/с, нарисован так, как его показывает коронограф: яркая петля, идущая наружу, за ней более тёмная полость и яркое ядро. Начало, направление, ширина и скорость взяты из каталога NASA DONKI; облако сохраняет эту скорость, чего настоящие не делают, а его вид иллюстративен."
  },
  "starSystem": {
    "zoneLabel": "Зона обитаемости, рассчитано",
    "orbitOf": {
      "mercury": "Орбита Меркурия для масштаба",
      "earth": "Орбита Земли для масштаба",
      "jupiter": "Орбита Юпитера для масштаба",
      "neptune": "Орбита Нептуна для масштаба"
    },
    "rows": {
      "known": "Что известно",
      "orbit": "Расстояние до звезды",
      "temperature": "Температура, рассчитано",
      "zone": "Зона обитаемости, рассчитано",
      "starTemperature": "Температура поверхности",
      "starWidth": "Диаметр",
      "starGlow": "Свечение",
      "planetMark": "Как нарисовано",
      "orbitAroundA": "Орбита вокруг A",
      "starMass": "Масса",
      "planets": "Нарисовано планет",
      "stars": "Звёзд в системе",
      "companion": "Второе солнце"
    },
    "unseen": "Её поверхность никто не видел.",
    "measuredOne": "Измерено: {what}.",
    "measuredMany": "Измерено: {what}.",
    "estimatedOne": "Оценка, а не измерение: {what}.",
    "estimatedMany": "Оценка, а не измерение: {what}.",
    "unmeasuredOne": "Не измерено: {what}.",
    "and": " и ",
    "what": {
      "size": "размер",
      "year": "год",
      "mass": "масса",
      "least": "наименьшая возможная масса"
    },
    "au": "{n} а. е.",
    "auComputed": "{n} а. е., рассчитано по её году и массе её звезды",
    "auYearComputed": "{n} а. е.; её год (в земных годах): около {y}, рассчитан по этому расстоянию и массе её звезды",
    "earthsEstimated": "{n}× ширины Земли, оценка архива по её массе",
    "massEstimated": "{n}× Земли, оценка архива по её размеру",
    "massLeast": "Не меньше {n}× Земли",
    "massLimit": "Меньше {n}× Земли: верхний предел, а не измерение",
    "massLimitKnown": "Для её массы известен только верхний предел.",
    "sizeDefault": "Не измерено: нарисована размером с Землю",
    "temperature": "{k} K ({c} °C), если она отражает {pct} % своего света, как Земля",
    "zone": {
      "inside": "Внутри неё",
      "edge": "На её границе: только внутри более широких пределов",
      "hotter": "Ближе к звезде, чем эта зона",
      "colder": "Дальше от звезды, чем эта зона"
    },
    "zoneNone": {
      "too-hot": "Не рассчитано: формула не охватывает такую горячую звезду",
      "too-cool": "Не рассчитано: формула не охватывает такую холодную звезду",
      "no-temperature": "Не рассчитано: температура звезды не измерена",
      "no-luminosity": "Не рассчитано: светимость звезды не измерена",
      "twoStars": "Не рассчитано: планета обращается вокруг двух звёзд, а каталог описывает одну"
    },
    "zoneRange": "от {a} до {b} а. е. от звезды (Kopparapu et al. 2014)",
    "overlay": {
      "title": "Наложить на карту",
      "zone": "Зона обитаемости",
      "orbits": "Орбиты наших планет",
      "zoneTitle": "Где на поверхности планеты могла бы сохраняться жидкая вода; рассчитано по температуре и светимости звезды",
      "orbitsTitle": "Орбиты планет нашей Солнечной системы, нарисованные вокруг этой звезды для масштаба",
      "note": {
        "none": "На систему ничего не наложено.",
        "zone": "Зелёная полоса — зона обитаемости, рассчитанная (Kopparapu et al. 2014), а не наблюдаемая.",
        "orbits": "Пунктирные кольца — орбиты нашей Солнечной системы, для масштаба. Ничто здесь им не следует.",
        "both": "Зелёная полоса — рассчитанная зона обитаемости; пунктирные кольца — орбиты наших планет, для масштаба."
      }
    },
    "kelvin": "{n} K",
    "notMeasured": "Не измерено",
    "starPoint": "Не измерено: нарисована точкой света",
    "starWhite": "Не измерено: нарисована белой",
    "starGlowValue": "Нарисовано шире звезды, её цвета, чтобы было видно издалека",
    "planetMarkValue": "Диск в истинном размере; издалека его место отмечает точка",
    "orbitAroundAValue": "Раз в {days} сут, в среднем {a} а. е., эксцентриситет {e}",
    "companionSee": "Слишком тусклая для глаза и слишком близка к другой звезде, чтобы один телескоп мог их разделить; пару знают по затмениям.",
    "starsOne": "В каталоге: {n}; нарисована одна",
    "starsBoth": "Две, обе нарисованы",
    "companionValue": "{width} в поперечнике, масса {mass}, {k} K{derived}",
    "companionDerived": " (модельное значение; цвет иллюстративен)",
    "zoneBoth": "от {a} до {b} а. е., свет обоих солнц сложен",
    "pairLine": "Два солнца обращаются друг вокруг друга каждые {days} дн., в среднем на расстоянии {a} а. е., по орбите, которую измерили в научных статьях; планета обходит обоих. Их положения рассчитаны по этой орбите; плоскость, в которой они нарисованы, — плоскость планет, та же, что использует вид неба.",
    "line": "Размеры и годы — из NASA Exoplanet Archive, прочитано {date}. Орбиты нарисованы окружностями{computed}; цвета{phase} и наклон орбит иллюстративны{defaults}.",
    "lineComputed": ", причём размеров, рассчитанных по году и массе звезды: {n}",
    "lineDefaults": "; планета без измеренного размера нарисована размером с Землю"
  },
  "shells": {
    "radio": "Радио с Земли дошло на {n} св. лет"
  },
  "groundDoor": {
    "stand": "Встать здесь",
    "drive": "Встать здесь и вести",
    "standTitle": "Встать на измеренный грунт: {name}",
    "driveTitle": "Встать на измеренный грунт ({name}) и вести ровер",
    "noDrive": "Этот ровер здесь водить нельзя: его грунт в приложении ещё не измерен. Curiosity, Perseverance, Zhurong и Opportunity — можно, с их собственных карточек."
  },
  "flood": {
    "on": "Подсветить",
    "off": "Настоящий свет",
    "title": "Осветить модель равномерно, чтобы её было видно в тени. Это не настоящий свет.",
    "note": "Наша лампа, а не настоящий свет."
  },
  "night": {
    "line": "Здесь ночь: Солнце на {deg}° ниже горизонта и взойдёт {when}.",
    "unknown": "позже",
    "earthshine": "До восхода поверхность освещает пепельный свет, свет самой Земли; он нарисован в {n} раз ярче, чем его уловила бы камера, примерно так, как его видит глаз, привыкший к темноте.",
    "earthshinePlain": "До восхода поверхность освещает пепельный свет, свет самой Земли.",
    "farSide": "Земля здесь под горизонтом, и пепельный свет сюда не доходит: ночь тёмная.",
    "go": "К восходу",
    "goTitle": "Перевести часы на следующий восход Солнца в этом месте",
    "short": "Здесь ночь: Солнце взойдёт {when}.",
    "shortUnknown": "Здесь ночь: Солнце под горизонтом."
  },
  "inShadow": {
    "line": "В тени планеты {planet} до {time} по вашему времени ({when}): {planet} закрывает Солнце, и {name} в темноте.",
    "lineLong": "В тени планеты {planet}: {planet} закрывает Солнце, и {name} в темноте.",
    "short": "Темно: в тени планеты {planet} до {time} по вашему времени.",
    "shortLong": "Темно: в тени планеты {planet}."
  },
  "modelCredits": {
    "line": "Модель: {credit} · {licence}",
    "sources": "Открытые снимки и страницы, по которым её рисовали или с которыми сверяли:",
  },
  "frame": {
    "label": "Вращаться вместе",
    "title": "Если включено, камера вращается вместе с этим миром и та же поверхность остаётся в кадре. Если выключено, камера неподвижна относительно звёзд."
  },
  "ephemeris": {
    "drawn": "Нарисовано по JPL Horizons с интерполяцией: в пределах около {km} км от собственной траектории JPL.",
    "note": "У карты есть траектория на тот день, из JPL Horizons, с точностью около {km} км.",
    "noteLate": "Траектория JPL начинается через {n} мин после этого момента, и часы идут туда. Точность около {km} км.",
    "noteDay": "Страница NASA указывает день. Часы идут на {time} UTC — ближайший пролёт в траектории JPL в тот день, с точностью около {km} км.",
    "failed": "Траектория на тот день не загрузилась, поэтому часы остаются на месте. Выберите её ещё раз, чтобы повторить.",
    "span": "Траектория JPL для него идёт с {from} по {to}.",
    "before": "Часы стоят раньше этого срока, поэтому на карте нет его положения.",
    "after": "Часы стоят позже этого срока, поэтому на карте нет его положения.",
    "go": "Перейти к ближайшей доступной дате",
    "goBefore": "Поставить часы на {date}, где начинается траектория JPL",
    "goAfter": "Поставить часы на {date}, где траектория JPL заканчивается"
  },
  "offline": {
    "updateReady": "Готова новая версия",
    "reload": "Перезагрузить"
  },
  "keepTrip": {
    "keep": "Сохранить для офлайна",
    "keepTitle": "Сохранить голос, модели и карты этого путешествия на устройстве, чтобы оно шло без соединения",
    "keeping": "Сохранено {done} из {total}",
    "kept": "Сохранено для офлайна",
    "keptTitle": "Сохранено на этом устройстве. Нажмите, чтобы загрузить заново.",
    "keptNote": "Файлов: {n}, {size}, сохранено на этом устройстве. Живые данные (погода, штормы, спутники) не сохраняются.",
    "again": "Повторить",
    "failedNote": "Сохранено файлов: {done} из {total}. Проверьте соединение и повторите."
  },
  "autopilot": {
    "mark": "spaceradar.ai",
    "gateTitle": "Нажмите любую клавишу, чтобы начать со звуком",
    "gateTitleTouch": "Коснитесь экрана, чтобы начать со звуком",
    "gateNote": "Если здесь никого нет, оно начнётся без звука, с субтитрами, через {n} с.",
    "upNext": "Следующее путешествие",
    "shape": "Остановок: {n} · {m} мин",
    "take": "Взять управление",
    "takeTitle": "Остановить путешествия и двигать карту самому"
  },
  "drift": {
    "name": "Дрейф",
    "pause": "Пауза (пробел)",
    "resume": "Дальше (пробел)",
    "next": "Следующее место (N)",
    "options": "Настройки",
    "optionsTitle": "Через что путешествовать, что показывать и в каком темпе",
    "leave": "Остановить дрейф (Esc)",
    "through": "Путешествовать через",
    "cats": {
      "craft": "Аппараты",
      "worlds": "Миры",
      "small": "Малые тела",
      "stars": "Звёзды",
      "deep": "Дальний космос"
    },
    "show": "Показывать",
    "real": "Настоящие модели",
    "realTitle": "Только то, у чего есть настоящая модель, карта или фотография",
    "names": "Названия",
    "namesTitle": "Название и числа рядом с каждым местом",
    "bare": "Только космос",
    "bareTitle": "Ничего, кроме неба и того, что в нём: ни названий, ни отметок, ни линий, ни панелей",
    "pace": "Темп",
    "paces": {
      "calm": "Спокойный",
      "steady": "Ровный",
      "brisk": "Бодрый"
    },
    "hint": "Дрейф. Потяните карту, чтобы взять управление",
    "nothing": "При таких настройках не через что дрейфовать",
    "notFromGround": "Дрейф начинается из космоса, а не с земли"
  },
  "tour": {
    "label": "Тур",
    "micro": "Тур",
    "count": "{n} / {of}",
    "next": "Дальше",
    "nextTitle": "Следующий шаг (N)",
    "done": "Готово",
    "doneTitle": "Закончить тур",
    "skip": "Пропустить",
    "skipTitle": "Выйти из тура (Esc)",
    "voice": "Голос",
    "voiceTitle": "Читать каждый шаг вслух синтетическим голосом",
    "waited": "Осмотритесь и идите дальше.",
    "invite": "Вы здесь впервые? Пройдите тур",
    "inviteTitle": "Восемь шагов по карте"
  },
  "undo": {
    "moved": "Перемещено: {name}",
    "movedNowhere": "Вид сместился",
    "night": "Ночь: {name}, широкий вид",
    "back": "Вернуться туда, где вы были",
    "done": "Вы снова там, где были"
  },
  "searchRows": {
    "kinds": {
      "sun": "Звезда",
      "planet": "Планета",
      "moon": "Естественный спутник",
      "station": "Космическая станция",
      "satellite": "Спутник",
      "telescope": "Космический телескоп",
      "probe": "Космический аппарат",
      "rocket": "Ракета",
      "launch": "Пуск",
      "debris": "Обломок",
      "asteroid": "Астероид",
      "comet": "Комета",
      "site": "Место",
      "landing": "Место посадки",
      "star": "Звезда",
      "exoplanet": "Планета другой звезды",
      "dso": "Объект дальнего космоса",
      "storm": "Тропический циклон",
      "oddity": "Диковинка",
      "earthevent": "Событие на Земле",
      "blackhole": "Чёрная дыра",
      "pulsar": "Пульсар",
      "magnetar": "Магнетар",
      "quasar": "Квазар",
      "galaxy": "Галактика",
      "cluster": "Скопление галактик",
      "browndwarf": "Коричневый карлик",
      "whitedwarf": "Белый карлик"
    },
    "upNow": "сейчас над горизонтом, {compass}",
    "lowNow": "сейчас низко, {compass}",
    "downNow": "сейчас под вашим горизонтом",
    "trip": "Путешествие",
    "starPattern": "Созвездие",
    "asterism": "Фигура из звёзд в созвездии {name}",
    "fleet": "Спутниковая группировка · нажмите, чтобы подсветить её на глобусе",
    "mission": "Миссия",
    "eventName": "{mission}: {title}",
    "event": "Событие миссии · {date}",
    "eventNoDate": "Событие миссии",
    "group": "Группировка · спутников на карте: {n} · нажмите, чтобы показать список",
    "nearMe": "Рядом со мной сегодня ночью",
    "nearMeSub": "Что сейчас на вашем небе"
  },
  "countdown": {
    "go": "Пуск разрешён",
    "tbc": "Время уточняется",
    "tbd": "Время не назначено",
    "hold": "Задержка: отсчёт приостановлен",
    "inFlight": "В полёте",
    "success": "Запущено",
    "deployed": "Полезная нагрузка отделена",
    "failure": "Пуск не удался",
    "partial": "Частичная неудача",
    "byPlan": "По плану. Новых сведений нет",
    "byPlanClimbing": "По плану, набирает высоту. Новых сведений нет",
    "age": "прочитано {age}"
  },
  "today": {
    "title": "Сегодня",
    "moonTitle": "Луна: {phase}",
    "moonLine": "освещено {pct} % · {next}: {date}",
    "moonNext": [
      "новолуние",
      "первая четверть",
      "полнолуние",
      "последняя четверть"
    ],
    "approachLine": "{value} · {detail}",
    "launchedKicker": "Последние 30 дней",
    "launched": "Новых объектов на орбите: {n}",
    "launchedLine": "Новейший: {name}",
    "debris": "Мусор в цифрах",
    "debrisClose": "Закрыть обзор мусора",
    "debrisTitle": "Считает всё, что отслеживается на орбите. Читает весь каталог, около 1,5 МБ"
  },
  "sentence": {
    "one": "{a}.",
    "two": "{a}, и {b}.",
    "title": "Источники: {sources}. Нажмите, чтобы перейти",
    "names": {
      "sat-25544": "МКС",
      "sat-48274": "Тяньгун"
    },
    "pass": "{name} пролетит над вами {when}",
    "launch": "старт {name} назначен на {when}",
    "showerToday": "сегодня максимум потока {name}",
    "showerTomorrow": "завтра максимум потока {name}",
    "moonName": "Луна",
    "moonPhases": [
      "новая",
      "",
      "полная",
      ""
    ],
    "moonToday": "сегодня Луна {phase}",
    "moonOne": "{phase} Луна — через один день",
    "moonDays": "{phase} Луна — дней до неё: {n}",
    "moonLit": "Луна освещена на {pct} %",
    "crew": "сейчас на орбите людей: {n}",
    "crewOne": "сейчас на орбите один человек",
    "storms": "кружатся штормы, их {n}",
    "stormOne": "кружится один шторм",
    "approach": "{name} пролетит мимо Земли {when}",
    "launched": "новых объектов за 30 дней вышло на орбиту: {n}",
    "dateToday": "сегодня {date}",
    "dateClock": "часы поставлены на {date}",
    "sources": {
      "pass": "элементы орбит CelesTrak",
      "launch": "Launch Library 2",
      "shower": "календарь метеорных потоков IMO",
      "moon": "Astronomy Engine",
      "crew": "Launch Library 2",
      "storms": "GDACS",
      "approach": "NASA JPL",
      "launched": "CelesTrak",
      "clock": "часы вашего устройства"
    }
  },
  "wonder": {
    "kicker": "Чудо дня",
    "label": "Чудо дня: {title}"
  },
  "story": {
    "kicker": "История недели · неделя {week}",
    "label": "История недели: {title}",
    "ruleTitle": "Как это рассчитано: {rule}",
    "lowest": {
      "title": "Ниже всех в нашем каталоге: {name}",
      "line": "Никогда не выше {apogee} км, спускается до {perigee} км, виток за {min} мин.",
      "rule": "Самая низкая высшая точка среди {n} наборов элементов орбит младше 7 дней"
    },
    "farthest": {
      "title": "Дальше всех в нашем каталоге: {name}",
      "line": "Уходит на {apogee} км, снижается до {perigee} км, один виток за {lap}.",
      "hours": "{n} ч",
      "days": "{n} дн.",
      "rule": "Высшая точка среди {n} наборов элементов орбит младше 7 дней"
    },
    "busiest": {
      "title": "Самая людная высота в нашем каталоге: от {lo} до {hi} км",
      "line": "Там летают {n} из {total} объектов, что у нас есть: {pct} из 100.",
      "rule": "Самые заполненные {band} км средней высоты среди {n} наборов младше 7 дней"
    },
    "oldest": {
      "title": "Самый давний пуск в нашем каталоге: {name}",
      "line": "Запущен в {year} году, в космосе уже {years} г., виток за {min} мин.",
      "rule": "Самый ранний год пуска среди {n} наборов элементов орбит младше 7 дней"
    }
  },
  "happened": {
    "flown": "Стартовал {age}",
    "lost": "Пуск не удался {age}"
  },
  "passport": {
    "title": "Паспорт",
    "openTitle": "Где вы побывали; хранится только в этом браузере",
    "summary": "{places} · путешествий {n} из {total}",
    "places": "Мест: {n}",
    "placeOne": "Мест: {n}",
    "kept": "Хранится только в этом браузере, никуда не отправляется.",
    "notKept": "Этот браузер ничего не хранит, поэтому здесь ничего нет.",
    "placesTitle": "Места, которые вы открывали",
    "tripsTitle": "Законченные путешествия",
    "outOf": "{n} из {total}",
    "barLabel": "Законченных путешествий: {n} из {total}",
    "placeTitle": "Перейти: {name}",
    "noPlaces": "Мест пока нет. Откройте одно на карте.",
    "noTrips": "Законченных путешествий пока нет.",
    "seenTitle": "Увидено своими глазами",
    "noSeen": "Пока ничего не отмечено. У карточки есть кнопка «Видел».",
    "seenIt": "Видел",
    "toolsLabel": "Ещё для этого объекта",
    "seenOn": "Увидено {date}",
    "seenTitleOff": "Отметьте, когда увидите это своими глазами",
    "seenTitleOn": "Отмечено как увиденное. Нажмите, чтобы снять отметку",
    "seenNotKept": "Этот браузер ничего не хранит, поэтому отметка не сохранится",
    "remind": "Напомнить",
    "remindTitle": "Скачивает файл календаря с напоминанием: {title}",
    "forget": "Забыть меня",
    "forgetConfirm": "Да, забыть",
    "forgetTitle": "Стирает здесь паспорт, сердечки, результаты, отметки маршрутов и выбор звука",
    "forgotten": "Забыто. Теперь этот браузер ничего не хранит.",
    "stamp": "Путешествие {n} из {total} · {date}",
    "stampPlaces": "Пока открыто. {places}",
    "resume": "Продолжить с остановки {n}"
  },
  "kept": {
    "title": "Что сайт хранит на вашем устройстве",
    "lines": [
      "Ваш паспорт: открытые места, законченные путешествия, отметки «видел».",
      "Ваши сердечки: то, что вы добавили в избранное.",
      "Ваш результат в трёх вопросах каждого путешествия и шаги учебных маршрутов, отмеченные как пройденные.",
      "Выбор звука и голоса и то, как вы оставили панели.",
      "Копию данных, которые он прочитал в последний раз, чтобы карта открывалась без соединения.",
      "Пока экран играет сам, короткий журнал его путешествий — только для этой вкладки."
    ],
    "place": "Ваше место округляется до десятой доли градуса и хранится, только пока эта страница открыта.",
    "none": "Ничего из этого никуда не отправляется. Карте не нужна учётная запись, а аналитика работает, только если вы согласитесь. «Забыть меня» в паспорте стирает паспорт, сердечки, результаты, отметки учебных маршрутов и выбор звука."
  },
  "buildInfo": {
    "line": "Собрано из {sha}, {date}",
    "title": "Коммит, из которого собран сайт, на GitHub",
    "href": "https://github.com/Sara-Managed-Projects/space-radar/commit/{sha}"
  },
  "realLook": {
    "title": "Так ли выглядит космос?",
    "lead": "Где что находится и как движется, измерено или рассчитано. Как всё это выглядит, берётся из картинок трёх видов.",
    "kinds": [
      [
        "Трёхмерная модель",
        "Туманности и галактики — трёхмерные модели, построенные по опубликованным измерениям, а их свет взят с телескопных фотографий (длинных выдержек); у объекта без модели пока лишь мягкое свечение его размера. Глазу тот же газ виден как слабое серое свечение. Карточка может показать фотографию рядом с моделью."
      ],
      [
        "Карта на модели",
        "Планеты и спутники — шары, на которые надеты карты, сделанные по снимкам космических аппаратов, некоторые сглажены художником. Космические аппараты — трёхмерные модели: опубликованные файлы NASA там, где они есть, и наши собственные модели по опубликованным размерам и снимкам. Каждая карточка говорит, какая. Свет на них рассчитан для показанного момента."
      ],
      [
        "Рисунок художника",
        "Никто не видел поверхности планеты другой звезды. Эти облики придуманы по измеренному размеру и температуре, и в их карточках об этом сказано."
      ]
    ],
    "foot": "Размеры и расстояния иногда изменены, чтобы вещь вообще можно было увидеть. Где они изменены, об этом говорит карточка или картинка."
  },
  "debris": {
    "title": "Мусор на орбите",
    "reading": "Читаем каталог, около 1,5 МБ",
    "failed": "Каталог прочитать не удалось.",
    "retry": "Повторить",
    "empty": "В каталоге нет ничего на орбите.",
    "lead": "{gone} из {total} отслеживаемых на орбите объектов больше не работают.",
    "kinds": {
      "debris": "обломков",
      "rocket": "отработавших ступеней ракет",
      "dead": "неработающих спутников",
      "working": "работающих спутников"
    },
    "bandsTitle": "По высоте",
    "bands": {
      "low": "Ниже 600 км",
      "crowded": "От 600 до 1 000 км",
      "upper": "От 1 000 до 2 000 км",
      "medium": "От 2 000 до 34 000 км",
      "geo": "Около 36 000 км",
      "beyond": "Выше 37 600 км",
      "stretched": "Вытянутые орбиты"
    },
    "bandAria": "{band}: всего {total}. Обломков: {debris}, ступеней ракет: {rocket}, неработающих спутников: {dead}, работающих: {working}.",
    "show": "Показать на карте",
    "hide": "Скрыть с карты",
    "showTitle": "Каждый обломок и отработавшая ступень, раскрашенные по виду",
    "drawn": "Точек: {n}. Серые — обломки, жёлтые — отработавшие ступени ракет. Каждая стоит на своей настоящей высоте и под своим настоящим наклоном, но в выдуманном месте своей орбиты.",
    "storiesTitle": "Из каталога",
    "oneObject": "один объект",
    "objects": "объектов: {n}",
    "oneLaunch": "один пуск",
    "launches": "пусков: {n}",
    "oneThing": "один объект",
    "things": "объектов: {n}",
    "storyLaunched": "За неделю по {date} в каталог добавлено — {objects}, {launches}.",
    "storyCameDown": "За ту неделю на Землю вернулось — {things}.",
    "storyCameDownBiggest": "За ту неделю на Землю вернулось — {things}, самый крупный из них — {name}.",
    "storyCloud": "Самое большое облако обломков осталось от {name}: на орбите всё ещё обломков — {pieces}.",
    "storyClouds": "Самые большие облака обломков: {name}, на орбите всё ещё обломков — {pieces}; затем {name2}, {pieces2}, и {name3}, {pieces3}.",
    "storyOldest": "Самый старый объект, всё ещё летающий на орбите, — {name}, запущенный в {year} году: он наматывает витки уже {years} г.",
    "untracked": "Слишком мелкие для отслеживания, по модели ESA: около {mid} млн кусков размером от 1 до 10 см и {small} млн размером от 1 мм до 1 см, на {when}. Это оценка, а не подсчёт.",
    "untrackedSource": "Статистика космической среды ESA",
    "honesty": "Подсчитано по каталогу CelesTrak, прочитанному {date}: то, что может отследить радар, примерно от 10 см в поперечнике. Более мелких кусков гораздо больше, и ни в одном каталоге их нет. Место точки на её орбите иллюстративно.",
    "drawnPlaced": "Точек: {n}. Серые — обломки, жёлтые — отработавшие ступени ракет. {placed} стоят там, где их ставит собственный набор элементов орбиты; остальные {rest} — на своей настоящей высоте и под своим настоящим наклоном, в вымышленном месте орбиты.",
    "honestyPlaced": "Подсчитано по каталогу CelesTrak, прочитанному {date}: то, что может отследить радар, примерно от 10 см в поперечнике. Более мелких кусков гораздо больше, и ни в одном каталоге их нет. Места взяты из наборов элементов CelesTrak от {built}; точка без опубликованного набора элементов стоит в вымышленном месте своей орбиты, и её карточка об этом говорит."
  },
  "klassFar": {
    "dwarf": "Карликовая планета",
    "interstellar": "Межзвёздный объект"
  },
  "moments": {
    "title": "Зачем вы здесь",
    "wonder": {
      "id": "wonder",
      "label": "Чудо",
      "hint": "Летайте и касайтесь чего угодно."
    },
    "now": {
      "id": "now",
      "label": "Сейчас",
      "hint": "Что над вашей головой в эту минуту."
    },
    "next": {
      "id": "next",
      "label": "Дальше",
      "hint": "Что будет и когда."
    }
  },
  "audio": {
    "on": "Звук: вкл.",
    "off": "Звук: выкл.",
    "toggleTitle": "Музыка и звуки. Выключено, пока вы не включите; запоминается на этом устройстве.",
    "mute": "Без звука",
    "unmute": "Звук",
    "muteTitle": "Выключить музыку и звуки",
    "unmuteTitle": "Включить музыку и звуки",
    "panelTitle": "Звук",
    "panelNote": "Тихая музыка для карты и путешествий. Ничего не скачивается, пока вы не включите её.",
    "creditsLine": "Музыка и звуки: {credits}",
    "narrationCredit": "Озвучка: синтетический голос Kokoro-82M (af_heart), Apache-2.0"
  },
  "dwarfLook": {
    "colour": "Нарисовано цветом, который показывает его свет (B−V {bv}, V−R {vr}), настолько ярким, насколько отражает его поверхность (альбедо {albedo}), на шкале, сжатой так, чтобы самый тёмный из этих миров всё же был виден.",
    "colourRed": "Нарисовано цветом, который показывает его свет (B−V {bv}, V−R {vr}), — один из самых красных объектов Солнечной системы, — настолько ярким, насколько отражает его поверхность (альбедо {albedo}), на шкале, сжатой так, чтобы самый тёмный из этих миров всё же был виден.",
    "shapeEgg": "Его форма — яйцо, которое измерили по кривой блеска и по покрытию звезды в 2017 году: {a} × {b} × {c} км.",
    "shapeMeasured": "Его форма — та, которую измерили по покрытиям звёзд.",
    "shapeUnknown": "Его форма никогда не измерялась, поэтому он нарисован круглым.",
    "ring": "Его кольцо стоит на измеренном расстоянии, имеет измеренную ширину и непрозрачность; как кольцо наклонено на небе, не нарисовано.",
    "faintRings": "Два его кольца, найденные в 2023 году, слишком слабы, чтобы быть видимыми при их настоящей непрозрачности, поэтому не нарисованы.",
    "surface": "Ни один телескоп не разглядел его поверхность: на ней ничего не нарисовано, и он нарисован неподвижным, не вращающимся.",
    "source": "Числа: {src}."
  },
  "worldFace": {
    "titan": {
      "title": "Титан двумя способами",
      "modes": {
        "own": "Инфракрасный",
        "radar": "Радар"
      },
      "notes": {
        "own": "Поверхность Титана так, как её увидела камера Cassini сквозь дымку в ближнем инфракрасном свете (938 нм), в оранжевом цвете дымки. Моря на севере затемнены по контурам, которые нарисовал радар Cassini, а вблизи, где в них отражается Солнце, они бликуют: где лежит блик, рассчитано; его размер и яркость иллюстративны.",
        "radar": "Полосы поверхности Титана так, как их увидел радар Cassini сквозь дымку в 2004–2015 годах: светлое — неровная поверхность или наклонённая к радару, тёмное — гладкая, а моря жидкого метана и этана чёрные. Серый цвет наш: у радара цвета нет. Радар увидел 61 % Титана; между полосами сквозь них проступает приглушённая оранжевая инфракрасная карта. USGS Astrogeology и NASA/JPL-Caltech, общественное достояние."
      }
    },
    "venus": {
      "title": "Венера двумя способами",
      "modes": {
        "own": "Облака",
        "surface": "Поверхность"
      },
      "notes": {
        "own": "Верхушки облаков — это всё, что глаз или телескоп когда-либо видят у Венеры.",
        "surface": "Поверхность под облаками, снятая радаром с орбиты аппаратом NASA Magellan в 1990–1992 годах. Светлое — неровная поверхность, тёмное — гладкая. Оранжевый цвет добавлен, а полосы, которые Magellan пропустил, заполнены от их краёв. Она освещена Солнцем так, будто облаков нет: её горы и уступы по данным высотомера Magellan, нарисованные в шесть раз выше, отбрасывают тени. Она не движется вместе с облаками."
      }
    },
    "jupiter": {
      "title": "Юпитер двумя способами",
      "modes": {
        "own": "Карта художника",
        "hubble": "Как видел Hubble"
      },
      "notes": {
        "own": "Карта художника, сделанная по снимкам космических аппаратов и сглаженная (Solar System Scope). Это картинка, которую знает большинство людей.",
        "hubble": "Юпитер, каким его нанёс на карту Hubble 11 декабря 2025 года. Полосы там, где они были в тот день, а ни одно облако не там, где оно сегодня. Цвета — красный, зелёный и фиолетовый фильтры Hubble, чуть желтее, чем увидел бы глаз. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, с изменениями."
      }
    },
    "saturn": {
      "title": "Сатурн двумя способами",
      "modes": {
        "own": "Карта художника",
        "hubble": "Как видел Hubble"
      },
      "notes": {
        "own": "Карта художника, сделанная по снимкам космических аппаратов и сглаженная (Solar System Scope). Это картинка, которую знает большинство людей.",
        "hubble": "Сатурн, каким его нанёс на карту Hubble 29 августа 2025 года, в красном, зелёном и фиолетовом фильтрах, чуть желтее, чем увидел бы глаз. Полоса на экваторе, которую в тот день скрывали кольца, заполнена по облакам по обе стороны от неё. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, с изменениями."
      }
    },
    "uranus": {
      "title": "Уран двумя способами",
      "modes": {
        "own": "Карта художника",
        "hubble": "Как видел Hubble"
      },
      "notes": {
        "own": "Карта художника, сделанная по снимкам космических аппаратов и сглаженная (Solar System Scope). Это картинка, которую знает большинство людей.",
        "hubble": "Уран, каким его нанёс на карту Hubble 23 октября 2025 года. Планета лежит на боку и обращена к нам северным полюсом, поэтому Hubble увидел только северную половину; южной половине дан цвет экватора, а не угаданный. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, с изменениями."
      }
    },
    "neptune": {
      "title": "Нептун двумя способами",
      "modes": {
        "own": "Карта художника",
        "hubble": "Как видел Hubble"
      },
      "notes": {
        "own": "Карта художника, сделанная по снимкам космических аппаратов и сглаженная (Solar System Scope). Это картинка, которую знает большинство людей.",
        "hubble": "Нептун, каким его нанёс на карту Hubble 24 августа 2025 года: бледнее знаменитых снимков. Дальний север был вне поля зрения Hubble, и ему дан цвет последних облаков, которые тот увидел, а не угаданный. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, с изменениями."
      }
    }
  },
  "exposure": {
    "panelTitle": "Выдержка",
    "modes": {
      "eye": "Глаз",
      "camera": "Камера",
      "deep": "Глубокая"
    },
    "notes": {
      "eye": "Что вы увидели бы в тёмном месте: слабо и серо.",
      "camera": "Длинная выдержка: минуты света, как их копит камера.",
      "deep": "Растяжка обсерватории: самый слабый газ подтянут."
    },
    "real": "Газ настоящий и слабый: глазу у телескопа он виден серым свечением, потому что ночное зрение не различает цвета. Карта рисует его трёхмерной моделью; фотография, которую показывает ползунок, — это длинная выдержка.",
    "colours": {
      "broadband": "Снято через широкие цветные фильтры ({filters}), поэтому цвета близки к тому, что увидел бы гораздо более чувствительный глаз.",
      "mixed": "Снято через широкие цветные фильтры с добавлением узкого для светящегося водорода ({filters}), поэтому красный газ здесь сильнее, чем его нашёл бы глаз.",
      "narrowband": "Цвета назначены: каждый — свет одного газа через узкий фильтр ({filters}), выбранный, чтобы показать структуру, а не то, что увидел бы глаз.",
      "infrared": "Снято в инфракрасном свете, которого никакой глаз не видит ({filters}), поэтому каждый цвет здесь выбран: он показывает, что там есть, а не то, что увидел бы глаз.",
      "unstated": "Архив не сообщает, какие фильтры использовались, поэтому мы не говорим, те ли это цвета, которые увидел бы глаз."
    },
    "part": "Показано: {part}, а не весь объект.",
    "creditLead": "Снимок: ",
    "creditTail": " · {licence}, края затушёваны и небо затемнено нами"
  },
  "look": {
    "panelTitle": "Облик",
    "modes": {
      "measured": "Измерено",
      "film": "Кино"
    },
    "titles": {
      "measured": "Только измеренное или смоделированное, с настоящей скоростью",
      "film": "Добавляет созданные программой детали и иллюстративную погоду"
    }
  },
  "lookSaid": {
    "measured": "Облик «Измерено»: ничего созданного программой и иллюстративного не нарисовано.",
    "film": "Облик «Кино»: нарисованы созданные программой детали и иллюстративная погода.",
    "worlds": {
      "saturn": "Погода: полосы движутся со скоростями ветра, которые измерил Cassini. Движение смоделировано, это не сегодняшние облака."
    },
    "also": {
      "venus": "О молниях на Венере сообщали, но споры идут до сих пор; здесь они не нарисованы."
    },
    "turning": {
      "jupiter": "Вблизи Овал BA и три белых овала вращаются там, где они есть на карте."
    },
    "poles": {
      "jupiter": "Циклоны вокруг каждого полюса смоделированы по наблюдениям Juno 2017 года: восемь вокруг одного на севере и пять на юге. Это восстановленная картина, а не фотография."
    },
    "sun": {
      "measured": "Облик «Измерено»: созданная программой зернистость выключена, а корона и протуберанцы неподвижны.",
      "film": "Облик «Кино»: зернистость создана программой, а корона и протуберанцы движутся так, как нарисованы, а не как измерены."
    }
  },
  "otherLight": {
    "panelTitle": "Другой свет",
    "bands": {
      "visible": "Видимый",
      "nearinfrared": "Ближний инфракрасный",
      "infrared": "Средний инфракрасный",
      "microwave": "Микроволновый",
      "gamma": "Гамма-лучи"
    },
    "notes": {
      "visible": "Небо таким, каким его видят глаза и камеры.",
      "nearinfrared": "Ближний инфракрасный, в условных цветах: свет звёзд сквозь пыль.",
      "infrared": "Средний инфракрасный, в условных цветах: тёплая пыль и холодные звёзды.",
      "microwave": "Микроволны как яркость: Галактика поверх древнейшего света.",
      "gamma": "Гамма-лучи в условных цветах: пульсары, блазары, свечение космических лучей."
    },
    "colours": {
      "nearinfrared": "Красный — 2,2 мкм, зелёный — 1,7 мкм, синий — 1,2 мкм (2MASS)",
      "infrared": "Красный — 22 мкм, зелёный — 4,6 мкм, синий — 3,4 мкм (WISE)",
      "microwave": "Один диапазон, 94 ГГц, нарисован как яркость (WMAP)",
      "gamma": "Красный — от 0,3 до 1 ГэВ, зелёный — от 1 до 3, синий — выше 3 (Fermi)"
    },
    "mixLabel": "Видимое небо → {band}",
    "mixLabelFrom": "{from} → {band}",
    "mixValue": "{pct} % {band}",
    "fromLabel": "От",
    "fromGroup": "Свет, с которого начинается ползунок",
    "blink": "Мигнуть",
    "blinkTitle": "Перейти к другому концу ползунка",
    "whyPair": { "nearinfrared_infrared": "Ближний ИК видит сквозь пыль, средний — её свечение." },
    "whyAny": "Два света, одно небо: каждый показывает то, что скрывает другой.",
    "loading": "Загружаем снимок всего неба.",
    "failed": "Снимок не пришёл. Небо осталось прежним.",
    "creditLead": "Обзор: ",
    "creditAnd": " и ",
    "creditTail": ". Плитки: CDS, Страсбург."
  },
  "overlay": {
    "panelTitle": "Данные о Земле",
    "keyTitle": "Сейчас на глобусе",
    "keyOff": "Убрать",
    "keyOffTitle": "Показать Землю такой, какая она есть",
    "none": "Нет",
    "loading": "Просим у NASA снимок.",
    "failed": "Снимок не пришёл. Глобус остался прежним.",
    "noEarth": "Показывается на Земле, когда она в кадре.",
    "line": "{what} {dated} {made} {credit}",
    "dated": {
      "daily": "Снимок — за {date}.",
      "monthly": "Снимок — среднее за {date}."
    },
    "made": {
      "measured": "Измерено с орбиты; чисто там, где ничего не увидели.",
      "analysed": "Измерено, пробелы заполнены.",
      "modelled": "Погодная модель, в которую подставлены измерения, а не прямой снимок."
    },
    "credit": "Данные: {credit}, через NASA GIBS. Это карта данных, а не фотография.",
    "wind": {
      "title": "Ветер",
      "loading": "Просим поле ветра.",
      "failed": "Поле ветра не пришло. Глобус остался прежним.",
      "what": "Ветер на десяти метрах над землёй; цвет — его скорость.",
      "dated": "Прогноз на {date}, {time} UTC.",
      "mean": "В среднем около {mean} м/с, до {max}.",
      "sped": "За секунду штрихи проходят {n} ч ветра.",
      "spedDay": "За секунду штрихи проходят сутки ветра.",
      "still": "Каждый штрих — кусочек потока, остановленный на месте.",
      "credit": "Данные: {credit}. Это погодная модель, а не измерение."
    },
    "currents": {
      "title": "Океанские течения",
      "loading": "Просим океанские течения.",
      "failed": "Сегодняшних океанских течений здесь нет. Глобус остался прежним.",
      "what": "Течения на поверхности моря; цвет — температура воды.",
      "dated": "Рассчитано по высоте моря, которую спутники измерили {date}: это устойчивое течение, без приливов и ветрового дрейфа; на экваторе оно наименее надёжно.",
      "tempDated": "Температура измерена {date}, пробелы заполнены.",
      "tempMissing": "Серый штрих — вода, для которой в данных нет температуры.",
      "sped": "За секунду штрихи проходят {n} сут. дрейфа; длинный штрих — быстрая вода.",
      "spedHours": "За секунду штрихи проходят {n} ч дрейфа; длинный штрих — быстрая вода.",
      "still": "Каждый штрих — кусочек потока, остановленный на месте; длинный — быстрая вода.",
      "credit": "Данные: {credit}."
    },
    "legendAria": "{title}, от {low} до {high} {unit}",
    "legendHigh": "{high} {unit}"
  },
  "figures": {
    "line": "Фигуры — традиция, нарисованная нами; звёзды в их углах стоят на измеренных расстояниях.",
    "lineSky": "Фигуры — традиция, нарисованная нами, поверх звёзд такими, какими их видно с Земли.",
    "ecliptic": "Пунктирная линия — эклиптика, путь Солнца в течение года.",
    "distance": "{n} св. лет",
    "namedDistance": "{name}, {n} св. лет"
  },
  "colourKey": {
    "title": "Цвет по признаку",
    "unknown": "для них не известно",
    "scope": "Считается то, что отсюда нарисовано, на включённых слоях.",
    "byLayer": "Форма — это то, что есть; цвет — это слой.",
    "crewed": "из них построены для экипажа",
    "swarm": "из них в большой группировке"
  },
  "trajectory": {
    "label": "Его путь, ближайшие полтора витка",
    "ariaLabel": "Высота во времени и трасса над землёй на плоской карте",
    "km": "{n} км",
    "now": "сейчас",
    "laps": "через 1½ витка",
    "north": "С",
    "south": "Ю",
    "note": "Рассчитано по тем же элементам, что и точка; карта — это земля прямо под ним."
  },
  "timeFacts": {
    "label": "Ближайшие 90 минут",
    "barLabel": "Свет и тень в ближайшие 90 минут: {parts}",
    "barSunlit": "{mins} мин на солнечном свету",
    "barShadow": "{mins} мин в тени Земли",
    "now": "сейчас",
    "end": "+90 мин",
    "entersShadowIn": "Войдёт в тень Земли через {mins}",
    "entersSunlightIn": "Выйдет на солнечный свет через {mins}",
    "entersShadowAt": "Войдёт в тень Земли в {time}",
    "entersSunlightAt": "Выйдет на солнечный свет в {time}",
    "allSunlit": "На солнечном свету все ближайшие 90 минут",
    "allShadow": "В тени Земли все ближайшие 90 минут",
    "minutes": "{n} мин",
    "underAMinute": "меньше минуты",
    "lapIn": "Завершит этот виток через {mmss}",
    "lapAt": "Завершит этот виток в {time}",
    "orbit": "Виток {n} с момента запуска",
    "orbitNote": "Рассчитано: счёт витков в каталоге на момент элементов орбиты плюс витки с тех пор.",
    "launched": "Запущен в {year} году",
    "nowSunlit": "На солнечном свету",
    "nowShadow": "В тени Земли",
    "shadowIn": "тень через {mins}",
    "sunlightIn": "свет через {mins}",
    "shadowAt": "тень в {time}",
    "sunlightAt": "свет в {time}",
    "lapEndsIn": "виток закончится через {mmss}",
    "lapEndsAt": "виток закончится в {time}"
  },
  "train": {
    "label": "В цепочке",
    "oneOf": "Один из {n}, запущенных вместе ({designator}).",
    "youLead": "Этот впереди.",
    "leads": "Впереди {name}; этот {position} в строю.",
    "stillRaising": "Ещё набирает высоту единой цепочкой, около {alt} км — та самая нить огней, о которой сообщают люди.",
    "spreadOut": "Теперь разошлись, около {alt} км; уже не цепочка на небе."
  },
  "aboard": {
    "label": "Ещё на борту",
    "openTitle": "Открыть карточку этого",
    "note": "У них нет собственной точки. Они ровно там, где этот аппарат, потому что прикручены к нему.",
    "backTitle": "Открыть карточку аппарата, который это несёт"
  },
  "myth": {
    "label": "Часто говорят",
    "line": "{claim} — {correction}",
    "contested": "Часто говорят, и это действительно спорно: {claim} — {correction}"
  },
  "source": {
    "prefix": "Источник",
    "unknown": "Источник не записан",
    "fetched": "прочитано {age}",
    "waypoint": "Положение: путевая точка NASA за сол {sol} ({date})"
  },
  "photo": {
    "title": "Составить картинку",
    "barLabel": "Картинка",
    "shapesLabel": "Формат",
    "shapes": {
      "16:9": "16:9",
      "1:1": "1:1",
      "4:5": "4:5",
      "9:16": "9:16"
    },
    "shapeTitle": "Кадрировать картинку в формате {shape}",
    "caption": "Подпись",
    "captionTitle": "Полоса с названием, датой и адресом",
    "save": "Сохранить",
    "saveTitle": "Сохранить то, что внутри рамки, как JPEG",
    "saveTitlePng": "Сохранить то, что внутри рамки, как PNG",
    "timeLabel": "Время",
    "earlier": "Раньше",
    "later": "Позже",
    "timeTitle": "{dir} на шаг ({unit}), как шагает время в плашке",
    "lens": "Объектив",
    "lensValue": "{n}°",
    "lensTitle": "Поле зрения {n}°. Узкое — длиннофокусный объектив; широкое вмещает больше",
    "png": "PNG",
    "pngTitle": "Сохранить без потерь, файл будет больше",
    "share": "Поделиться",
    "shareTitle": "Передать картинку в меню «Поделиться» этого устройства",
    "sharedSaved": "Устройство не стало делиться. Вместо этого картинка сохранена",
    "done": "Выйти из режима фото",
    "making": "Делаем картинку",
    "saved": "Картинка сохранена",
    "failed": "Сейчас картинку сделать не удалось",
    "honesty": "Нарисовано по измеренным положениям, а не фотография"
  },
  "tonight": {
    "title": "Ночью",
    "placeGuess": "Рядом с местом «{place}», догадка по вашему часовому поясу",
    "placeSet": "Место: {place}",
    "placeMine": "Рядом с вашим местом",
    "placeShared": "Место: {place}, с вами поделились",
    "noPlace": "Укажите, где вы, и увидите, что пролетает над вами.",
    "coords": "{lat}, {lon}",
    "working": "Рассчитываем сегодняшние пролёты…",
    "passLine": "{name} · {time} · {from} → {to} · выше всего: {fists} ({deg}°) · {mins} мин",
    "startsIn": "Начнётся через {countdown}",
    "startsAt": "Начнётся в {time}",
    "upNow": "Сейчас над горизонтом, смотрите на {dir}",
    "showMe": "Показать",
    "showMeTitle": "Открыть небо с вашего места, лицом туда, где оно восходит",
    "guessCaveat": "Место угадано: укажите свой город, чтобы время было точным.",
    "satLaunched": "спутник, запущенный в {year} году",
    "rocketLaunched": "отработавшая ступень ракеты, запущенная в {year} году",
    "setPlace": "Указать своё место",
    "unitRises": "восходит",
    "unitHigh": "выше всего",
    "unitLong": "мин в поле зрения",
    "degrees": "{deg}°",
    "path": "От {from} до {to}",
    "rowDetail": "{time} · {deg} над горизонтом · {mins} мин",
    "nothingTonight": "Сегодня ночью ничего яркого над вами не пролетает.",
    "nextPass": "Дальше: {when} · {name}",
    "nothingAtAll": "Три дня ничего яркого над вами не пролетает.",
    "darkFrom": "Темно с {time}",
    "darkUntil": "Темно до {time}",
    "darkNow": "Сейчас темно",
    "neverDark": "Сегодня ночью не темнеет",
    "moonRises": "Луна {pct} %, восходит в {time}",
    "moonUp": "Луна {pct} %, сейчас над горизонтом",
    "moonDown": "Луна {pct} %, под горизонтом",
    "more": "Ещё пролёты",
    "fewer": "Меньше пролётов",
    "arcLabel": "Его путь по небу: восходит ({from}), выше всего {deg}°, заходит ({to})",
    "cardinals": {
      "N": "С",
      "E": "В",
      "S": "Ю",
      "W": "З"
    },
    "best": {
      "title": "Лучшее сегодня ночью",
      "nothing": "Сегодня ночью ничего не выделяется.",
      "rowTitle": "Показать на небе",
      "passLine": "{t0} {d0} · {t1} {deg}° {d1} · {t2} {d2}",
      "mag": "блеск {mag}",
      "passAria": "{name}: появляется {t0} ({d0}), выше всего {t1} на {deg}° ({d1}), исчезает {t2} ({d2}), блеск {mag}.",
      "fades": "Угасает в тени Земли ещё до захода.",
      "appears": "Выходит из тени Земли на полпути вверх.",
      "notVisible": "Не видно: небо светлое, или он в тени.",
      "rocket": "Ступень ракеты · {name}",
      "debris": "Обломок · {name}",
      "planetLine": "лучше всего в {time} · {deg}° над горизонтом, {dir}",
      "moonTitle": "Луна · {phase} · {pct} %",
      "moonSets": "заходит в {time}",
      "moonRises": "восходит в {time}",
      "moonAllNight": "над горизонтом всю ночь",
      "phases": {
        "new": "новолуние",
        "waxingCrescent": "растущий серп",
        "firstQuarter": "первая четверть",
        "waxingGibbous": "растущая, больше половины",
        "full": "полнолуние",
        "waningGibbous": "убывающая, больше половины",
        "lastQuarter": "последняя четверть",
        "waningCrescent": "убывающий серп"
      },
      "showerLine": "до {zhr} в час · лучше всего в {time}, {dir}",
      "dsoLine": "лучше всего в {time} · {deg}° над горизонтом, {dir} · {how}",
      "dsoNeeds": {
        "eye": "глазом",
        "binoculars": "в бинокль"
      },
      "view": "Мой вид",
      "viewHeight": "Минимальная высота",
      "facings": {
        "any": "Все стороны",
        "n": "Север",
        "e": "Восток",
        "s": "Юг",
        "w": "Запад"
      },
      "facingTitles": {
        "any": "Всё небо",
        "n": "Только то, что лучше всего на севере",
        "e": "Только то, что лучше всего на востоке",
        "s": "Только то, что лучше всего на юге",
        "w": "Только то, что лучше всего на западе"
      },
      "heights": {
        "0": "Любая высота",
        "15": "Выше 15°",
        "30": "Выше 30°"
      },
      "viewNothing": "Сегодня ночью через эту часть неба ничего не проходит.",
      "darkHours": "Темно с {from} до {to}",
      "moonless": "Луны нет, тёмная ночь",
      "moonBright": "Луна {pct} % скрывает слабые звёзды",
      "moonFaint": "Луна {pct} %, света мало",
      "neverDark": "Сегодня ночью не темнеет.",
      "markEnds": "{time} {dir}",
      "markPeak": "{time} {deg}°",
      "honesty": "Рассчитано для вашего места. Блеск — оценка."
    },
    "settings": "Ещё настройки неба",
    "skybar": {
      "title": "Небо",
      "field": "Поле зрения",
      "fields": {
        "eye": "Глаз",
        "binoculars": "Бинокль",
        "telescope": "Телескоп"
      },
      "fieldNotes": {
        "eye": "Так широко, как вы видите. Прокрутка или щипок меняют масштаб.",
        "binoculars": "Поле 7°: выходят более слабые звёзды.",
        "telescope": "Поле 1°: планеты становятся дисками."
      },
      "following": "Следим за объектом: {name}. Потяните небо, чтобы отпустить.",
      "followSet": "Объект {name} зашёл, и вид его отпустил.",
      "show": "Линии и названия",
      "toggles": {
        "figures": "Фигуры",
        "names": "Названия",
        "art": "Рисунки",
        "bounds": "Границы",
        "sunPath": "Путь Солнца",
        "equator": "Экватор",
        "grid": "Сетка",
        "starGrid": "Звёздная сетка",
        "meteors": "Метеоры",
        "trails": "Следы",
        "seeThrough": "Прозрачная земля"
      },
      "toggleTitles": {
        "seeThrough": "Нарисовать землю прозрачной, чтобы найти то, что под горизонтом",
        "figures": "Фигуры созвездий",
        "names": "Названия созвездий и ярких звёзд",
        "sunPath": "Путь, которого держатся Солнце, Луна и планеты",
        "equator": "Экватор неба, над земным",
        "grid": "Высота и направление, с линией север — юг",
        "starGrid": "Сетка, на которую нанесены звёзды",
        "art": "Западные фигуры как рисунки, автор Johan Meuris",
        "bounds": "Официальные границы 88 созвездий",
        "meteors": "Штрихи от потоков, активных сегодня ночью, с сегодняшней частотой",
        "trails": "След каждой яркой звезды за последний час, как на длинной выдержке"
      },
      "time": "Время на небе",
      "timeNow": "Сейчас",
      "timeNowTitle": "Вернуться к настоящему",
      "timeDusk": "Сумерки",
      "timeMidnight": "Полночь",
      "timeDawn": "Рассвет",
      "timeTitles": {
        "dusk": "Конец гражданских сумерек сегодня вечером",
        "midnight": "Середина ночи",
        "dawn": "Начало гражданских сумерек утром"
      },
      "timeStrip": "Тяните, чтобы повернуть небо",
      "timeTicks": {
        "dusk": "Сумерки",
        "midnight": "Полн.",
        "dawn": "Рассвет"
      },
      "timeStripAria": "Время на небе: тяните или нажимайте стрелки, шаг — десять минут",
      "timeAt": "{time} · {phase}",
      "timePhases": {
        "day": "день",
        "golden": "низкое Солнце",
        "civil": "гражданские сумерки",
        "nautical": "навигационные сумерки",
        "astronomical": "астрономические сумерки",
        "night": "ночь"
      },
      "timeFar": "Спутников так далеко от сегодняшнего дня нет: их орбиты устаревают.",
      "eyepiece": "Окуляр",
      "eyepieces": {
        "low": "Слабый · 1°",
        "medium": "Средний · 30′",
        "high": "Сильный · 12′"
      },
      "eyepieceTitles": {
        "low": "Поле в один градус: шириной в две полные Луны",
        "medium": "Полградуса: вся Луна",
        "high": "Пятая часть градуса: планеты как диски"
      },
      "centre": "Что в центре",
      "centreTitle": "Назвать то, на что смотрит середина вида; Enter открывает его карточку",
      "con": {
        "kind": "созвездие",
        "label": "{name}, созвездие.",
        "inside": "в созвездии: {name}"
      },
      "landscape": {
        "city": "Горизонт: городской, нарисованный. Не ваша улица.",
        "hills": "Горизонт: холмы, нарисованные. Не ваши собственные.",
        "coast": "Море на стороне: {dir}, по карте воды. Земля нарисована.",
        "real": "Горизонт: настоящий рельеф, по данным {what}. Без зданий и деревьев."
      },
      "artWesternOnly": "Рисунки есть только у западных фигур",
      "culture": "Чьё небо",
      "cultures": {
        "western": "Западное",
        "chinese": "Китайское",
        "maori": "Маори",
        "hawaiian": "Гавайское",
        "samoan": "Самоанское",
        "tongan": "Тонганское",
        "norse": "Скандинавское",
        "boorong": "Boorong"
      },
      "cultureNotes": {
        "western": "88 созвездий, о которых астрономы договорились в 1922 году.",
        "chinese": "Около 300 небольших астеризмов. Одно прочтение живого неба.",
        "maori": "Шесть фигур. У разных иви названия различаются; небо живое.",
        "hawaiian": "Звёздные линии навигатора, по которым и сейчас держат курс.",
        "samoan": "Четырнадцать фигур самоанского предания. Живая традиция.",
        "tongan": "Звёздные пути и фигуры Тонги. Живая традиция.",
        "norse": "Шесть фигур, одна реконструкция скандинавского неба.",
        "boorong": "Небо одной семьи Boorong, как оно рассказано в 1857 году. Всё ещё живое."
      },
      "cultureCredits": {
        "western": "Рисунки: Johan Meuris, для Stellarium, Free Art License. Carina, Puppis и Vela делят один рисунок; у Serpens его нет.",
        "chinese": "Фигуры: Sun Shuwei и Karrie Berglund, для Stellarium, CC BY-SA 4.0. Задокументированная реконструкция.",
        "maori": "Фигуры: Dan Smale, для Stellarium, CC BY-SA 4.0. Задокументированная реконструкция.",
        "hawaiian": "Фигуры: по Nainoa Thompson, Kamehameha Schools Kapālama, для Stellarium, CC BY-SA 4.0.",
        "samoan": "Фигуры: Jake Fitisemanu с хранителями самоанской традиции, для Stellarium, CC BY-SA 4.0. Задокументированная реконструкция.",
        "tongan": "Фигуры: Dan Smale, для Stellarium, CC BY-SA 4.0. Задокументированная реконструкция по ограниченным источникам.",
        "norse": "Фигуры: Jonas Persson, для Stellarium, CC BY-SA 4.0. Реконструкция, а не запись.",
        "boorong": "Фигуры: John Morieson и Alex Cherney, для Stellarium, CC BY-SA 4.0. Одно прочтение живого неба."
      },
      "meteorNote": "{name}: около {n} в час на этом небе.",
      "meteorFew": "{name}: меньше одного в час на этом небе.",
      "meteorDown": "{name}: радиант ниже горизонта, штрихов нет.",
      "meteorHonest": "Сегодняшняя частота — модель. Штрихи иллюстративны.",
      "meteorSporadic": "Сегодня ночью потока нет. Источник антигелиона: {n} в час.",
      "darkness": "Ваше небо",
      "darknessModes": {
        "city": "Город",
        "town": "Городок",
        "dark": "Тёмное место"
      },
      "darknessAuto": "Авто",
      "darknessAutoTitle": "Определить вид неба по ночным огням в вашем месте",
      "darknessBy": {
        "place": "Оценено по карте ночных огней NASA в вашем месте.",
        "reading": "Читаем ночные огни в вашем месте.",
        "unread": "Карту ночных огней прочитать не удалось: выберите своё небо.",
        "trip": "Задано этой остановкой путешествия."
      },
      "darknessNotes": {
        "city": "Город: звёзды до 4-й звёздной величины, Млечного Пути нет.",
        "town": "Окраина городка: звёзды до 5,3-й величины.",
        "dark": "Тёмное место: звёзды до 6,5-й величины и Млечный Путь."
      },
      "point": {
        "row": "Навести телефон",
        "on": "Навести телефон",
        "title": "Поднимите телефон: вид поворачивается вместе с ним",
        "note": "Поднимите телефон к небу и поворачивайтесь. Вид следует за вами.",
        "noPlace": "Нужно ваше место, чтобы знать, где север.",
        "denied": "Телефон отказал в доступе к датчику движения. Перетаскивание по-прежнему работает.",
        "deniedHow": "Чтобы разрешить: перезагрузите страницу и выберите «Разрешить», когда спросят.",
        "none": "Датчик движения здесь не ответил. Перетаскивание по-прежнему работает.",
        "unsupported": "Этот браузер не даёт доступа к датчику движения. Перетаскивание по-прежнему работает.",
        "lineUpWith": "Небо сдвинуто? Тяните, пока не совместится объект {name}.",
        "lineUpPlain": "Небо сдвинуто? Тяните, пока не совместится яркая звезда.",
        "lined": "Совмещено вручную, {n}° от компаса.",
        "reset": "Отменить совмещение",
        "resetTitle": "Вернуться к собственному северу компаса",
        "accuracy": "Компас говорит, что точен примерно до {n}°.",
        "relative": "Компаса здесь нет. Потяните небо, чтобы совместить его.",
        "declination": "Истинный север: компас поправлен на {n}° {dir}.",
        "east": "к востоку",
        "west": "к западу",
        "honest": "Север — по компасу телефона. Металл рядом его сбивает."
      },
      "red": "Красный свет",
      "redTitle": "Сделать страницу красной, чтобы глаза оставались привыкшими к темноте",
      "honesty": "Звёзды измерены, планеты рассчитаны, воздух смоделирован, земля нарисована."
    }
  },
  "tripQuiz": {
    "open": "Три вопроса",
    "openTitle": "Три вопроса об этом путешествии; ответ на каждый есть на одной из остановок",
    "intro": "Каждый ответ есть на одной из остановок этого путешествия.",
    "groupLabel": "Вопрос {n} из {total}",
    "right": "Верно.",
    "wrong": "Не совсем. Ответ: {answer}",
    "from": "Где об этом сказано: остановка {n}, {title}",
    "score": "Верно: {n} из {total}",
    "kept": "Хранится только в этом браузере.",
    "again": "Спросить ещё раз",
    "trips": {
      "people-in-space": [
        {
          "q": "За сколько времени космическая станция облетает Землю?",
          "a": [
            "Примерно за сутки",
            "Примерно за 93 минуты",
            "Примерно за восемь минут"
          ]
        },
        {
          "q": "Сколько восходов в день видит экипаж станции?",
          "a": [
            "Один, как мы",
            "Пятнадцать или шестнадцать",
            "Около сотни"
          ]
        },
        {
          "q": "Сколько человек живёт на «Тяньгуне» одновременно?",
          "a": [
            "Трое",
            "Семеро",
            "Двенадцать"
          ]
        }
      ],
      "moon-landings": [
        {
          "q": "Сколько времени Нил Армстронг и Базз Олдрин пробыли на Луне?",
          "a": [
            "Около двух часов",
            "21 час 36 минут",
            "Трое суток"
          ]
        },
        {
          "q": "Кто водил луноход «Луноход-1»?",
          "a": [
            "Два космонавта на борту",
            "Команда из пяти водителей на Земле",
            "Никто: он сам выбирал путь"
          ]
        },
        {
          "q": "«Чанъэ-4» сел на сторону Луны, которая никогда не видна с Земли. Как он связывался с Землёй?",
          "a": [
            "Через спутник-ретранслятор «Цюэцяо»",
            "Напрямую по радио",
            "Никак"
          ]
        }
      ],
      "outer-solar-system": [
        {
          "q": "Почему на Ио сотни вулканов?",
          "a": [
            "Это ближайшая к Солнцу луна",
            "Юпитер и две другие луны всё время её мнут",
            "В неё всё время врезаются кометы"
          ]
        },
        {
          "q": "Какой толщины кольца Сатурна местами?",
          "a": [
            "Около десяти метров",
            "Около тысячи километров",
            "Как ширина Земли"
          ]
        },
        {
          "q": "Сколько космических аппаратов побывало у Нептуна?",
          "a": [
            "Ни одного",
            "Один, «Вояджер-2»",
            "Пять"
          ]
        }
      ],
      "the-sun-today": [
        {
          "q": "За сколько солнечный свет долетает до Земли?",
          "a": [
            "Мгновенно",
            "Примерно за восемь минут двадцать секунд",
            "Примерно за сутки"
          ]
        },
        {
          "q": "Примерно как часто число солнечных пятен растёт и падает?",
          "a": [
            "Каждый год",
            "Примерно раз в одиннадцать лет",
            "Примерно раз в тысячу лет"
          ]
        },
        {
          "q": "Сколько Земель поместилось бы внутри Солнца?",
          "a": [
            "Около десяти",
            "Около тысячи",
            "Больше миллиона"
          ]
        }
      ],
      "life-of-a-star": [
        {
          "q": "Почему светит Солнце?",
          "a": [
            "Оно горит, как угольный костёр",
            "Глубоко внутри оно превращает водород в гелий",
            "Оно отражает свет других звёзд"
          ]
        },
        {
          "q": "Что осталось в центре туманности Улитка?",
          "a": [
            "Чёрная дыра",
            "Маленькая очень горячая звезда — белый карлик",
            "Ничего"
          ]
        },
        {
          "q": "Кто видел взрыв 1054 года, после которого осталась Крабовидная туманность?",
          "a": [
            "Китайские астрономы",
            "Галилей в свой телескоп",
            "Космический телескоп «Хаббл»"
          ]
        }
      ],
      "black-holes": [
        {
          "q": "Что такое чёрная дыра?",
          "a": [
            "Пустая дыра в космосе",
            "Место, где гравитация так сильна, что ничто не может вырваться, даже свет",
            "Звезда, которая на время погасла"
          ]
        },
        {
          "q": "Какова масса чёрной дыры в центре нашей галактики?",
          "a": [
            "Примерно как у Солнца",
            "Примерно в четыре миллиона раз больше, чем у Солнца",
            "Как у всей галактики"
          ]
        },
        {
          "q": "Если заменить Солнце чёрной дырой той же массы, что будет с планетами?",
          "a": [
            "Упадут в неё",
            "Останутся на своих орбитах, только станет намного холоднее",
            "Улетят в космос"
          ]
        }
      ],
      "mars-where-we-have-driven": [
        {
          "q": "Сколько длятся сутки на Марсе?",
          "a": [
            "На сорок минут дольше наших",
            "Вдвое дольше наших",
            "Вдвое короче наших"
          ]
        },
        {
          "q": "«Оппортьюнити» строили на девяносто марсианских суток. Сколько он проработал?",
          "a": [
            "Девяносто суток, как и задумано",
            "Больше четырнадцати лет",
            "Около года"
          ]
        },
        {
          "q": "Сколько полётов совершил маленький вертолёт Ingenuity?",
          "a": [
            "Один",
            "Двенадцать",
            "72"
          ]
        }
      ]
    }
  },

  "keyHint": {
    "title": "Управление",
    "titleTouch": "Жесты",
    "label": "Клавиши, которые двигают вид",
    "labelTouch": "Жесты, которые двигают вид",
    "close": "Закрыть",
    "closeTitle": "Закрыть (Esc)",
    "does": {
      "turn": "Повернуть",
      "zoom": "Ближе, дальше",
      "pan": "Сдвинуть в сторону",
      "pick": "Выбрать объект",
      "search": "Поиск",
      "hide": "Скрыть всё",
      "show": "Что показать",
      "share": "Поделиться",
      "esc": "Закрыть",
      "keys": "Все клавиши",
      "tripPlay": "Играть, пауза",
      "tripStep": "Назад, дальше",
      "tripCard": "Скрыть карточку",
      "tripReplay": "Заново",
      "tripSound": "Звук",
      "tripLeave": "Выйти"
    },
    "how": {
      "drag": "Тянуть",
      "wheel": "Прокрутка",
      "pinch": "Щипок",
      "two": "Два пальца",
      "tap": "Касание"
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
      "space": "Пробел",
      "c": "C",
      "r": "R",
      "m": "M"
    },
    "labelAll": "Сочетания клавиш",
    "tripTitle": "В путешествии"
  },
  "render": {
    "eyebrow": "Space Radar · путешествие",
    "site": "spaceradar.ai",
    "fly": "Полетайте сами",
    "music": "Музыка: John Bartmann, CC0. Полные благодарности — на spaceradar.ai."
  },
  "glossary": {
    "title": "Слова на этой странице",
    "hint": "Коснитесь термина, чтобы прочитать простое объяснение."
  },
  // forge #571: a Moment's flight data (copy/en.moments.telemetry.js), machine-drafted 2026-11-24, not native-reviewed
  "momentTelemetry": {
    "button": "Данные полёта",
    "buttonTitle": "Показать или скрыть опубликованные высоты и скорости",
    "title": "Данные полёта",
    "rocket": {
      "saturn-v": "Сатурн-5"
    },
    "flights": {
      "apollo11": "«Аполлон-11»",
      "apollo13": "«Аполлон-13»"
    },
    "legendCompare": "{flight}, та же ракета",
    "height": "Высота",
    "speed": "Скорость относительно Земли",
    "unitKm": "км",
    "unitKms": "км/с",
    "unitMin": "мин",
    "events": {
      "liftoff": "Старт",
      "mach1": "Мах 1",
      "maxQ": "Max Q",
      "sicCeco": "Выключен центральный двигатель первой ступени",
      "sicOeco": "Выключены двигатели первой ступени",
      "sicSep": "Первая ступень отделилась",
      "siiCeco": "Выключен центральный двигатель второй ступени",
      "siiPlannedCeco": "Когда этот двигатель должен был выключиться",
      "siiOeco": "Выключены двигатели второй ступени",
      "siiSep": "Вторая ступень отделилась",
      "sivbCutoff": "Выключен двигатель третьей ступени",
      "orbit": "На орбите"
    },
    "markStaging": "Разделение",
    "before": "Ждём старта",
    "readout": "{event}, {time}: высота {height} км, {speed} км/с",
    "commanded": "(заданное время)",
    "after": "Таблица заканчивается на орбите, {time}",
    "maxQLine": "Max Q {kpa} кПа в {time}, высота {height} км",
    "dots": "Точки — опубликованная таблица NASA; линии между ними не измерения.",
    "truth": "Рассчитано после полёта по отчётам о полёте.",
    "source": "Apollo by the Numbers, NASA SP-2000-4029",
    "sourceTitle": "Книга, PDF NASA; таблицы на её страницах {pages}",
    "tableCaption": "Опубликованные строки: {flight}",
    "colTime": "Время",
    "colEvent": "Событие",
    "colHeight": "Высота, км",
    "colSpeed": "Скорость, км/с",
    "seekHint": "Выберите точку, чтобы перейти к этой секунде"
  },
  "templates": {
    "earthevent": {
      "lead": {
        "wildfire": "{name} — пожар; здесь он был по последнему сообщению от {date}",
        "volcano": "{name} извергается с {date}",
        "iceberg": "{name} — айсберг; здесь он был по последнему сообщению от {date}"
      },
      "size": "около {n} км² на момент того сообщения"
    },
    "storm": {
      "lead": "{name} — {a} {status}: центр был здесь {ago}",
      "leadUnknown": "{name} — тропический циклон: центр был здесь {ago}",
      "leadBefore": "{name} — {a} {status}: центр окажется здесь {ago}",
      "leadBeforeUnknown": "{name} — тропический циклон: центр окажется здесь {ago}",
      "wind": "самые сильные ветры на пути, с учётом прогноза, достигают {n} км/ч",
      "statuses": {
        "hurricane": "ураган",
        "typhoon": "тайфун",
        "cyclone": "тропический циклон",
        "storm": "тропический шторм",
        "depression": "тропическая депрессия"
      }
    },
    "exotic": {
      "leadBlackhole": "{name} — чёрная дыра на расстоянии {dist} св. лет от нас",
      "leadPulsar": "{name} — пульсар на расстоянии {dist} св. лет от нас",
      "leadMagnetar": "{name} — магнетар на расстоянии {dist} св. лет от нас",
      "leadQuasar": "{name} — квазар на расстоянии {dist} св. лет от нас",
      "leadStar": "{name} — звезда на расстоянии {dist} св. лет от нас",
      "leadRange": "{name} — {a} {kind} где-то на расстоянии от {lo} до {hi} св. лет от нас",
      "mass": "массой {n} Солнц",
      "massRange": "массой от {lo} до {hi} Солнц",
      "massMillions": "массой {n} млн Солнц",
      "massBillions": "массой {n} млрд Солнц",
      "spins": "вращается с частотой {n} об/с",
      "spinsSlow": "делает один оборот за {n} с",
      "kinds": {
        "blackhole": "чёрная дыра",
        "pulsar": "пульсар",
        "magnetar": "магнетар",
        "star": "звезда",
        "quasar": "квазар",
        "galaxy": "галактика",
        "cluster": "скопление галактик",
        "browndwarf": "коричневый карлик",
        "whitedwarf": "белый карлик"
      },
      "leadGalaxy": "{name} — галактика на расстоянии {dist} св. лет от нас, там, где она находится сейчас",
      "leadCluster": "{name} — скопление галактик на расстоянии {dist} св. лет от нас, там, где оно находится сейчас",
      "leadBrowndwarf": "{name} — коричневый карлик на расстоянии {dist} св. лет от нас",
      "leadWhitedwarf": "{name} — белый карлик на расстоянии {dist} св. лет от нас"
    },
    "dso": {
      "leadHome": "{name} — галактика, в которой мы живём; её центр на расстоянии около {dist} св. лет от нас",
      "lead": "{name} — {a} {type} на расстоянии {dist} св. лет от нас",
      "leadRange": "{name} — {a} {type} где-то на расстоянии от {lo} до {hi} св. лет от нас",
      "leadUntyped": "{name} находится на расстоянии {dist} св. лет от нас",
      "size": "около {n} св. лет в поперечнике",
      "seenAs": "виден таким, каким был {n} л. назад",
      "seenAsMillions": "виден таким, каким был {n} млн лет назад",
      "constellation": "в созвездии {con}",
      "kinds": {
        "galaxy": "галактика",
        "nebula": "туманность",
        "cluster": "звёздное скопление",
        "other": "объект дальнего космоса"
      }
    },
    "exoplanet": {
      "lead": "{name} — планета у звезды {host} на расстоянии {dist} св. лет от нас",
      "leadNoHost": "{name} — планета у другой звезды на расстоянии {dist} св. лет от нас",
      "size": "примерно в {n} раз шире Земли",
      "sizeSmaller": "примерно {n} ширины Земли",
      "mass": "{n} земных масс",
      "year": "её год длится {n} дн.",
      "yearHours": "её год длится {n} ч",
      "found": "открыта в {year} году, метод — {method}",
      "foundYear": "открыта в {year} году",
      "asOf": "по копии каталога на {date}"
    },
    "star": {
      "lead": "{name} — звезда на расстоянии {dist} св. лет от нас",
      "leadColour": "{name} — {a} {colour} звезда на расстоянии {dist} св. лет от нас",
      "near": "одна из самых близких к нам",
      "seenAs": "видна такой, какой была {n} л. назад",
      "seenAsMonths": "видна такой, какой была {n} мес. назад",
      "luminosity": "светит в видимом свете в {n} раз ярче Солнца",
      "dimmer": "светит с яркостью {n} от солнечной",
      "colours": {
        "O": "голубая",
        "B": "бело-голубая",
        "A": "белая",
        "F": "жёлто-белая",
        "G": "жёлтая",
        "K": "оранжевая",
        "M": "красная"
      }
    },
    "station": {
      "lead": "{name} — космическая станция с экипажем, которая обращается вокруг Земли",
      "whyPass": "пролетит по вашему небу в {time}",
      "crew": "на борту — {crew} чел.",
      "altitude": "на высоте {alt} км",
      "speed": "делает один виток за {period} мин"
    },
    "satellite": {
      "lead": "{name} — спутник, обращающийся вокруг Земли",
      "leadKind": "{name} — {kind}, обращающийся вокруг Земли",
      "leadDocked": "{name} — {kind}, состыкованный со станцией {station}",
      "aSpacecraft": "космический аппарат",
      "aTelescope": "космический телескоп",
      "whyLaunchedDays": "запущен {n} дн. назад",
      "whyLaunchedYear": "запущен в {year} году",
      "operator": "им управляет {operator}",
      "purpose": "{purpose}",
      "altitude": "на высоте {alt} км",
      "whyPass": "пролетит по вашему небу в {time}"
    },
    "debris": {
      "lead": "{name} — отслеживаемый обломок",
      "origin": "остался от {origin}",
      "brokeUp": "который развалился в {year} году",
      "decay": "ожидается, что упадёт обратно в атмосферу около {date}",
      "altitude": "на высоте {alt} км",
      "burnsUp": "почти весь сгорит по дороге вниз"
    },
    "rocket": {
      "lead": "{name} — пуск ракеты",
      "leadWithPad": "{name} — пуск ракеты с площадки {pad}",
      "leadStage": "{name} — отработавшая ступень ракеты, обращающаяся вокруг Земли",
      "stageLaunched": "запущена в {year} году",
      "whyCountdown": "стартует {when}",
      "whyFlown": "старт состоялся {when}",
      "destination": "летит к цели: {destination}",
      "missionType": "миссия: {missionType}",
      "illustrative": "показанная здесь трасса — набросок подъёма, а не измеренный путь"
    },
    "probe": {
      "lead": "{name} — космический аппарат, летящий по Солнечной системе",
      "leadOrbits": "{name} — космический аппарат, обращающийся вокруг: {world}",
      "destination": "летит к цели: {destination}",
      "lightTime": "так далеко, что радиосообщение идёт в одну сторону {mins} мин",
      "lightTimeSeconds": "так близко, что радиосообщение идёт в одну сторону {secs} с",
      "lightTimeHours": "так далеко, что радиосообщение идёт в одну сторону {hours} ч",
      "distanceSun": "{au} а. е. от Солнца",
      "leadPastWas": "{name} был космическим аппаратом, который {was}",
      "leadPast": "{name} был космическим аппаратом, летавшим с {year} года до {date}",
      "leadPastNoYear": "{name} был космическим аппаратом до {date}",
      "endedWas": {
        "deep-maven": "обращался вокруг Марса с сентября 2014, пока {lost} не пропала связь; NASA завершило миссию {date}",
        "deep-cassini": "обращался вокруг Сатурна с 2004 года до {date}",
        "deep-galileo": "обращался вокруг Юпитера с 1995 года до {date}",
        "deep-messenger": "обращался вокруг Меркурия с марта 2011 года до {date}",
        "deep-mars-2020": "доставил марсоход Perseverance из Флориды к Марсу, с 2020 года до прибытия {date}",
        "deep-dawn": "обращался вокруг астероида Веста, затем карликовой планеты Церера, пока не замолчал {date}",
        "deep-clementine": "обращался вокруг Луны с февраля 1994 года, пока не покинул её орбиту {date}",
      },
      "milestone": "ожидается: {milestone}, {date}"
    },
    "telescope": {
      "lead": "{name} — космический телескоп",
      "leadPastWas": "{name} был космическим телескопом, который {was}",
      "leadPast": "{name} был космическим телескопом, работавшим с {year} года до {date}",
      "leadPastNoYear": "{name} был космическим телескопом до {date}",
      "endedWas": {
        "deep-gaia": "измерял положения и движения около двух миллиардов звёзд, пока {date} его не вывели на орбиту захоронения",
        "deep-spitzer": "вёл наблюдения в инфракрасном свете с 2003 года до вывода из эксплуатации {date}",
        "deep-kepler": "нашёл свыше 2 600 планет у других звёзд, пока {date} не кончилось топливо",
      },
      "observing": "на этой неделе направлен на {target}",
      "station": "стоит в точке {station}",
      "altitude": "на высоте {alt} км",
      "sees": "видит в диапазоне: {band}"
    },
    "asteroid": {
      "lead": "{name} — объект, сближающийся с Землёй, на собственной орбите вокруг Солнца",
      "leadMainBelt": "{name} — астероид главного пояса, между Марсом и Юпитером",
      "leadBeyond": "{name} — малое тело за орбитой Нептуна, на собственной орбите вокруг Солнца",
      "leadDwarf": "{name} — карликовая планета на собственной орбите вокруг Солнца",
      "leadDwarfBelt": "{name} — карликовая планета в поясе астероидов, между Марсом и Юпитером",
      "leadDwarfBeyond": "{name} — карликовая планета за орбитой Нептуна",
      "leadDwarfFarBeyond": "{name} — карликовая планета далеко за орбитой Нептуна",
      "leadInterstellarOut": "{name} прилетел от другой звезды и покидает Солнечную систему",
      "leadInterstellarIn": "{name} прилетел от другой звезды и падает к Солнцу",
      "distanceSun": "{au} а. е. от Солнца",
      "whyApproach": "пролетит мимо Земли {date} на расстоянии {ld}× до Луны",
      "size": "{size}",
      "willNotHit": "он не упадёт на Землю"
    },
    "comet": {
      "lead": "{name} — комета на длинной петле вокруг Солнца",
      "leadPeriodic": "{name} — комета, возвращающаяся к Солнцу; её период — {n} л.",
      "leadInterstellarOut": "{name} — комета от другой звезды, покидающая Солнечную систему",
      "leadInterstellarIn": "{name} — комета от другой звезды, падающая к Солнцу",
      "whyPerihelion": "ближе всего к Солнцу {date}",
      "nakedEye": "достаточно яркая, чтобы найти без телескопа",
      "faint": "слишком слабая, чтобы увидеть без телескопа",
      "distanceSun": "{au} а. е. от Солнца"
    },
    "oddity": {
      "lead": "{fact}",
      "fallback": "{name} — одна из странных вещей, которые люди отправили с планеты"
    },
    "site": {
      "lead": "{name} — место на земле, которое работает с космическими аппаратами",
      "leadKind": "{name} — {a} {kind}",
      "where": "расположено: {where}",
      "whyDsn": "сейчас связывается с аппаратом {spacecraft}",
      "whyLaunch": "ближайший пуск: {launch}, {when}",
      "mpc": "код в Центре малых планет — {code}",
      "closed": "закрыто в {year} году",
      "kinds": {
        "pad": "пусковая площадка",
        "dish": "радиоантенна",
        "observatory": "обсерватория",
        "tracking": "станция слежения",
        "launch-site": "место пусков",
        "landing-site": "место посадки"
      }
    },
    "shower": {
      "lead": "{name} — метеорный поток",
      "peak": "максимум около {date}",
      "speed": "метеоры врезаются в воздух со скоростью {n} км/с",
      "parent": "порождён пылью: {parent}"
    },
    "world": {
      "lead": "{name} — мир Солнечной системы",
      "leadMoon": "{name} — собственный естественный спутник Земли",
      "leadSun": "{name} — звезда в центре Солнечной системы",
      "distanceKm": "{n} км от нас",
      "whyPhase": "сегодня ночью: {phase}",
      "whyRise": "там, где вы, восходит в {time}",
      "distance": "{distance}",
      "diameter": "около {n} км в поперечнике",
      "leadWhat": "{name} — {what}",
      "what": {
        "pluto": "карликовая планета за орбитой Нептуна, которую до 2006 года считали девятой планетой",
        "io": "один из четырёх больших спутников Юпитера и самый вулканический мир Солнечной системы",
        "europa": "один из четырёх больших спутников Юпитера, под ледяной корой которого находится океан солёной воды",
        "ganymede": "самый большой спутник Юпитера и самый большой в Солнечной системе, больше Меркурия",
        "callisto": "один из четырёх больших спутников Юпитера и самый изрытый кратерами объект Солнечной системы",
        "titan": "самый большой спутник Сатурна, под густой оранжевой дымкой, с метановыми озёрами; в 2005 году на него сел Huygens",
        "enceladus": "небольшой ледяной спутник Сатурна, чьи гейзеры выбрасывают в космос океан из-под льда",
        "triton": "самый большой спутник Нептуна; он обращается в обратную сторону и, вероятно, является захваченным объектом пояса Койпера",
        "charon": "самый большой спутник Плутона, вдвое меньше самого Плутона; они всегда повёрнуты друг к другу одной и той же стороной",
        "phobos": "больший из двух спутников Марса, бугристая глыба, по спирали приближающаяся к Марсу на 1,8 м за век",
        "deimos": "меньший из двух спутников Марса, небольшая бугристая глыба, усыпанная кратерами",
        "mimas": "самый внутренний круглый спутник Сатурна, отмеченный кратером шириной в треть самого спутника",
        "tethys": "пятый по величине спутник Сатурна, почти чистый водяной лёд, расколотый ущельем и огромным кратером",
        "dione": "ледяной спутник Сатурна, чья ведомая сторона испещрена сетью ярких ледяных обрывов",
        "rhea": "второй по величине спутник Сатурна, замёрзший грязный снежок изо льда и камня",
        "iapetus": "третий по величине спутник Сатурна: одна сторона чёрная как уголь, другая в десять раз ярче",
        "miranda": "самый маленький из пяти больших спутников Урана, с каньонами до 12 раз глубже Большого каньона",
        "ariel": "самый яркий и самый молодой на вид из пяти больших спутников Урана, исчерченный долинами разломов",
        "umbriel": "самый тёмный из больших спутников Урана, отражающий около пятой части света, который на него падает",
        "titania": "самый большой спутник Урана, нейтрально-серый, расколотый долинами разломов длиной почти 1 600 км",
        "oberon": "второй по величине спутник Урана, тёмный, изрытый кратерами, с горой высотой 6 км"
      }
    }
  },
  "live": {
    "label": "От Земли сейчас",
    "km": "км",
    "light": "Свету нужно",
    "lightYears": "св. лет",
    "noteFar": "Рассчитано по нарисованному положению, до трёх значащих цифр. Не тикает.",
    "note": "Рассчитано по нарисованной орбите. Последние цифры показывают движение, а не место с точностью до километра.",
    "seconds": "{s} с",
    "minSec": "{min} мин {s} с",
    "hourMinSec": "{h} ч {min} мин {s} с",
    "sparkLabel": "Расстояние до Земли",
    "sparkAria": "Расстояние до Земли от {from} до {to}. {closest}",
    "sparkNow": "сейчас",
    "closest": "Ближе всего: {date} · {dist}",
    "closestAbout": "Ближе всего: около {date} · {dist}",
    "months": [
      "янв",
      "фев",
      "мар",
      "апр",
      "май",
      "июн",
      "июл",
      "авг",
      "сен",
      "окт",
      "ноя",
      "дек"
    ],
    "shortDate": "{day} {month} {year}",
    "closestTitle": "Поставить часы на этот момент наибольшего сближения",
    "moonDistances": "{n}× расстояния до Луны",
    "au": "{n} а. е.",
    "sparkNote": "Рассчитано по нарисованной орбите, точка раз в шесть дней.",
    "sparkApprox": "Так близко дата и расстояние приблизительны: притяжение Земли не учтено.",
    "upYears": "В космосе {n} л.: запущен {date}",
    "upOneYear": "В космосе 1 год: запущен {date}",
    "upUnderAYear": "В космосе меньше года: запущен {date}",
    "upSinceYear": "Запущен в {year} году: в космосе около {n} л.",
    "upSinceYearNew": "Запущен в {year} году",
    "smallBodyHonest": "Рассчитано по его орбите для горизонта на уровне моря. «Над горизонтом» не значит «достаточно ярко, чтобы увидеть»: большинству нужен телескоп."
  },
  "crew": {
    "label": "Люди на борту",
    "count": "На борту людей: {n}",
    "countOne": "На борту 1 человек",
    "hint": "на борту: {n}",
    "person": "{agency} · в космосе {days} дн.",
    "personNoAgency": "в космосе {days} дн.",
    "dockedLabel": "Сейчас пристыкованы, и с каких пор",
    "docked": "{port} · {date}",
    "asOf": "Прочитано {age} из Launch Library 2 (The Space Devs).",
    "stale": "Прочитано {date}: данным больше двух дней, они могли измениться.",
    "joined": "Имена — экипажи кораблей, пристыкованных сейчас.",
    "unmatched": "Имена в файле не совпали с этим числом, поэтому не показаны.",
    "otherDate": "Список экипажа относится к сегодняшнему дню. Карта показывает другую дату, поэтому никто не указан.",
    "waiting": "Читаем список экипажа.",
    "none": "Для этой станции нет списка экипажа."
  },
  "happened7": {
    "launchesFrom": "старт: {place}",
    "reached": "выход на орбиту",
    "failed": "выхода на орбиту не было",
    "partial": "выход на орбиту состоялся, но не на запланированную",
    "launchDetail": "{rocket}: {status}, {from}",
    "launchDetailNoPlace": "{rocket}: {status}",
    "cameDown": "Сошло с орбиты {date} (дата схода по каталогу)",
    "debris": "и обломков: {n}",
    "debrisOne": "и 1 обломок",
    "showAll": "Показать все: {n}",
    "showFewer": "Показать меньше",
    "asOf": "Пуски прочитаны {age} из Launch Library 2.",
    "stale": "Пуски прочитаны {date}: данным больше двух дней.",
    "none": "За последние семь дней в файле ничего нет.",
    "waiting": "Читаем, что произошло.",
    "decays": "Что вернулось",
    "decaysTitle": "Читает весь каталог, около 1,5 МБ",
    "decaysNone": "За последние семь дней ничего целого не вернулось.",
    "decaysFailed": "Каталог прочитать не удалось.",
    "flyTitle": "Лететь туда, откуда он стартовал",
    "ago": "{age}"
  },
  "oldest": {
    "label": "Дольше всех в космосе",
    "row": "{years} л. · запущен {date}",
    "note": "Полезные нагрузки и ступени ракет, всё ещё на орбите, по дате запуска в каталоге.",
    "showTitle": "Показать на карте"
  },
  "links": {
    "row": "{words} · {publisher}",
    "title": "Открывает страницу {publisher} в новой вкладке"
  },
  "language": {
    "title": "Язык",
    "close": "Закрыть",
    "listLabel": "Языки",
    "note": "Страница загрузится заново на этом языке, с тем же видом. Все языки, кроме английского, переведены машиной и сверены с английским.",
    "machineNote": "Машинный перевод с английского оригинала.",
    "machineEnglish": "Оригинал на английском",
    "machineEnglishTitle": "Открыть этот вид на английском"
  },
  "showMemory": {
    "note": "То, что вы выберете здесь, сохраняется в этом браузере.",
    "reset": "Сбросить выбор",
    "resetTitle": "Вернуть слои, цвета и слой данных к начальному виду и забыть выбор"
  },
  "placeKeep": {
    "group": "Где вы",
    "change": "Сменить место",
    "changeTitle": "Город или то, что браузер считает вашим местом",
    "remember": "Запомнить это место",
    "rememberTitle": "Хранит только в этом браузере, с точностью до 0,1°",
    "forget": "Забыть это место",
    "forgetTitle": "Удаляет место, хранящееся в этом браузере",
    "kept": "Хранится только в этом браузере.",
    "share": "Поделиться этим местом",
    "shareTitle": "Копирует ссылку, в которой записано это место с точностью до 0,1°",
    "copied": "Ссылка скопирована. В ней записано это место с точностью до 0,1°.",
    "copyFailed": "Ссылку скопировать не удалось."
  },
  "scale": {
    "least": "Планеты увеличены минимум ×{n}",
    "one": "{name}: увеличение ×{n}",
    "title": "Точки шире планет. Нажмите — истинный размер.",
    "trueLine": "Истинный размер: {name} здесь шириной {px} px",
    "trueTitle": "Самая широкая планета, точки убраны. Нажмите, чтобы нарисовать их снова."
  },
  "launchChip": {
    "rocket": "Запуск ракеты: {name}",
    "opens": "нажмите — откроется карточка",
    "train": "Новая цепочка Starlink из {n}, над вами {when}"
  },
  "firstPass": {
    "title": "Ближайший пролёт, который можно увидеть",
    "remind": "Напомнить",
    "remindTitle": "Напоминание по почте или уведомлением, за 15 минут",
    "show": "Показать",
    "showTitle": "Открывает вкладку «Ночью» с пролётом на небе",
    "notMine": "Не мой город",
    "notMineTitle": "Выберите свой город, чтобы увидеть его время"
  },
  "welcome": {
    "label": "Первый визит",
    "title": "Вы здесь впервые",
    "dots": "Каждая точка — настоящий объект. Нажмите на одну.",
    "move": "Тяните, чтобы повернуть. Прокручивайте, чтобы приблизиться.",
    "moveTouch": "Тяните, чтобы повернуть. Разводите пальцы, чтобы приблизиться.",
    "trips": "Путешествие с гидом — одна история за несколько минут.",
    "trip": "Путешествие с гидом",
    "tripTitle": "Запускает первое путешествие в списке",
    "look": "Осмотреться",
    "lookTitle": "Убирает эти строки"
  },
  "opening": {
    "label": "Начало",
    "from": "Отсюда {source}",
    "wait": "Готовим путешествие",
    "skip": "Любая клавиша или касание пропускает это"
  },
  "base": {
    "label": "Вернуться на базу",
    "title": "Вернуться на базу: Земля, сейчас, ничего не выбрано",
    "name": "база",
    "trip": "Выйти из путешествия и вернуться на базу"
  },
  "exoface": {
    "tag": "Рисунок художника",
    "measured": "Измерено: {parts}.",
    "estimated": "По оценке: {parts}.",
    "least": "Не меньше {n} масс Земли.",
    "radius": "{n} радиусов Земли",
    "mass": "{n} масс Земли",
    "a": "\u200b",
    "an": "\u200b",
    "yearHours": "{a} год длиной {n} ч",
    "yearDays": "{a} год длиной {n} дн.",
    "yearYears": "виток за {n} л.",
    "join": ", ",
    "missing": "—",
    "surface": "Поверхность придумана.",
    "clouds": "Верхушки облаков придуманы.",
    "nothingMeasured": "Здесь ничто не измерено.",
    "whole": "Придуман весь мир.",
    "imaginedName": "Придуманный мир № {n}",
    "another": "Другой мир",
    "back": "Назад к карте",
    "stageLabel": "Придуманный мир",
    "why": "Нарисовано как {cls}, {climate}: рассчитано, а не увидено.",
    "whyGiant": "Нарисовано как {cls}: рассчитано по размеру, а не увидено.",
    "cls": {
      "rock": "каменный мир",
      "superEarth": "суперземля",
      "water": "водный мир",
      "miniNeptune": "мини-Нептун",
      "iceGiant": "ледяной гигант",
      "gasGiant": "газовый гигант"
    },
    "climate": {
      "lava": "с расплавленной поверхностью под своей звездой",
      "desert": "с жарким и сухим климатом",
      "temperate": "с мягким климатом, достаточным для морей",
      "snowball": "со льдом по всей поверхности",
      "eyeball": "с одной стороной, всегда обращённой к звезде"
    }
  },
  "deep": {
    "inside": "Внутри объекта {parent}",
    "companion": "Спутник объекта {parent}",
    "kinds": {
      "HII": "эмиссионная туманность",
      "PN": "планетарная туманность",
      "SNR": "остаток сверхновой",
      "RfN": "отражательная туманность",
      "DrkN": "тёмная туманность",
      "GCl": "шаровое скопление"
    },
    "back": "Назад к объекту {parent}",
    "backTitle": "Вылететь к объекту {parent}, который его окружает"
  },
  "deepHelix": {
    "card": {
      "helix": "Свет взят с фотографии ESO, форма — по O’Dell, McCullough и Meixner (2004): внутренний диск, наклонённый на 23°, и внешнее кольцо, наклонённое на 53°. Узлы стоят на измеренных расстояниях. Астроном эту модель ещё не проверял."
    },
    "how": "Hubble и наземные телескопы показывают два эллипса: 499″ на 459″ и 742″ на 446″. Если читать их как окружности, видимые под углом, это два кольца, наклонённых на 23° и 53°, а скорости узлов к нам и от нас говорят, какая сторона каждого ближе (O’Dell, McCullough и Meixner, 2004)."
  },
  "deepLmc": {
    "card": {
      "lmc": "Эта модель построена по его фотографии и по подсчётам Gaia его собственных звёзд, наклонена так, как измерено."
    },
    "rows": {
      "dso-lmc": [
        [
          "Глубина его звёзд",
          "Не измерена по каждой звезде: на таком расстоянии параллакс звезды слишком мал. Модель распределяет звёзды по известной толщине диска."
        ],
        [
          "Проверка",
          "Эту модель астроном ещё не проверял."
        ]
      ],
      "dso-tarantula-nebula": [
        [
          "Глубина внутри БМО",
          "Не измерена: нарисована на расстоянии БМО в её собственном направлении. На наклонённом диске она может лежать примерно на 2 000 св. лет ближе."
        ],
        [
          "Проверка",
          "Эту модель астроном ещё не проверял."
        ]
      ]
    }
  },
  "deepGalaxy": {},
  "deepCosmos": {
    "horizon": "Край наблюдаемой Вселенной",
    "horizonNow": "Сейчас примерно в {n} млрд св. лет",
    "horizonWhy": "Его свет отправился {age} млрд лет назад; с тех пор пространство растянулось",
    "edge": "{n} млрд св. лет: дальше всего, что мы можем видеть",
    "edgeWhy": "Наблюдаемая Вселенная кончается примерно в {h} млрд св. лет.",
    "edgeNothing": "Здесь ничего измеренного нет: эта полоса — иллюстрация.",
    "cmbTitle": "Самый древний свет, каким его показывает наше небо",
    "cmbWhen": "Он вышел примерно через {k} лет после Большого взрыва",
    "cmbPainted": "Нарисовано внутри сферы, из которой он вышел: иллюстрация",
    "cmbElse": "Если смотреть откуда-то ещё, карта другая",
    "cmbCold": "−{n} мкК",
    "cmbMid": "в среднем {t} K",
    "cmbWarm": "+{n} мкК",
    "cmbSay": "Шкала цвета: синий — холоднее {t} кельвина на величину до {n} миллионных долей градуса, оранжевый — теплее на величину до {n}",
    "cmbSource": "Девятилетняя карта WMAP, NASA",
    "desiTitle": "Галактики DESI DR1, показана 1 из {k} · CC BY 4.0",
    "desiSky": "Лишь {p} % неба, внутри контура; остальное не наблюдалось",
    "desiKey": "Синие: яркие галактики · оранжевые: красные, дальше",
    "desiSay": "Галактики из первого выпуска данных DESI (Dark Energy Spectroscopic Instrument), CC BY 4.0: {n} точек, 1 из {k} его ярких и светящихся красных галактик с надёжным красным смещением, каждая на своём сопутствующем расстоянии в Planck 2018. Голубовато-белые точки — яркие галактики, оранжевые — светящиеся красные, более далёкие: цвет обозначает выборку, а не цвет галактики. DESI наблюдал около {sq} квадратных градусов, {p} % неба, внутри нарисованного контура. Вне его ничего не наблюдалось, но это не значит, что там пусто."
  },
  "deepOrion": {
    "card": {
      "orion": "Тонкий светящийся слой газа на ближней стороне тёмного облака, освещённый звёздами Трапеции. Его свет взят с фотографии ESO, а форма восстановлена по работам Wen и O’Dell (1995) и O’Dell (2001): Трапеция находится примерно в 0,65 св. года перед слоем. Астроном это ещё не проверял."
    },
    "rows": {
      "dso-m42": [
        [
          "Его форма в глубину",
          "Восстановлено. Возле Трапеции глубина измерена: светящийся слой лежит примерно в 0,65 св. года позади её самой яркой звезды. Дальше от неё глубина следует опубликованной картине чаши, раскрытой к нам, а не измерению."
        ],
        [
          "Позади него",
          "Тёмное молекулярное облако, из которого вырезана туманность. Если смотреть сзади, туманность спрятана в нём."
        ],
        [
          "Проверка",
          "Эту модель астроном ещё не проверял."
        ]
      ],
      "dso-m43": [
        [
          "Его форма в глубину",
          "Восстановлено: меньшая впадина на том же облаке, освещённая звездой NU Orionis. Её глубина не измерена."
        ],
        [
          "Проверка",
          "Эту модель астроном ещё не проверял."
        ]
      ]
    },
    "how": "Свечение туманности идёт от тонкого слоя, где свет самой яркой звезды Трапеции вгрызается в тёмное облако. Wen и O’Dell (1995) построили карту того, как далеко за звездой лежит этот слой, по его яркости, поскольку более близкий участок получает больше света."
  },
  "r12Truth": {
    "here": "На этой карточке",
    "words": "Слова, везде",
    "terms": "Слова на этой карточке",
    "rows": {
      "where": "Где находится",
      "drawnNow": "Нарисовано сейчас",
      "drawn": "Что нарисовано",
      "photo": "Автор фотографии",
      "filters": "Фильтры",
      "colours": "Цвета",
      "taken": "Снято",
      "released": "Опубликовано",
      "sky": "Показанное небо",
      "survey": "Автор обзора",
      "look": "Облик"
    },
    "span": "{a} — {b}",
    "notPublished": "Дата не опубликована",
    "position": {
      "measured": "Рассчитано по данным их издателя, возраст которых указан",
      "inferred": "Смоделировано вперёд по более старым данным или по физике",
      "illustrative": "Нарисовано, чтобы показать идею, а не измерено",
      "sample": "Образец данных из комплекта, не живые данные"
    },
    "drawn": {
      "photograph": "Настоящий свет, сфотографированный с нашей стороны",
      "reconstruction": "Трёхмерная форма из опубликованного исследования",
      "model": "Модель объектов такого рода, а не его собственные звёзды",
      "catalogue": "Положения, которые измерил обзор",
      "illustration": "Нарисовано, чтобы показать вид объекта, а не его самого"
    },
    "colours": {
      "broadband": "Широкие цветные фильтры",
      "mixed": "Цветные фильтры и водород",
      "narrowband": "Газы, отображённые цветами",
      "unstated": "Не указано"
    },
    "falseColour": "{band}, условные цвета",
    "glossary": [
      {
        "term": "парсек",
        "match": [
          "kpc"
        ],
        "say": "Около 3,26 светового года: расстояние, с которого расстояние между Землёй и Солнцем выглядело бы шириной в одну угловую секунду. В статьях пишут пк, а для тысячи — кпк (pc и kpc)."
      },
      {
        "term": "миллион световых лет",
        "match": [
          "млн лет назад"
        ],
        "say": "Миллион световых лет, пишется Mly. Андромеда, ближайшая большая галактика, находится примерно в 2,5 миллиона световых лет от нас."
      },
      {
        "term": "миллиард световых лет",
        "match": [
          "млрд лет назад"
        ],
        "say": "Тысяча миллионов световых лет, пишется Gly. Край того, что мы можем видеть, сейчас примерно в 46 миллиардах световых лет от нас."
      },
      {
        "term": "время пути света",
        "match": [
          "свет отправился"
        ],
        "say": "Как давно свет, который мы видим, покинул объект. От далёких галактик это миллиарды лет: мы видим их такими, какими они были тогда."
      },
      {
        "term": "сопутствующее расстояние",
        "match": [
          "сопутствующ",
          "млрд св. лет"
        ],
        "say": "Как далеко что-то находится сейчас, с учётом того, насколько растянулось пространство с тех пор, как ушёл его свет. Для далёких объектов оно больше, чем подсказывает время пути света."
      }
    ],
    "termLine": "{term}: {say}",
    "lookWord": "Облик «{mode}»"
  },
  "r12Sun": {
    "image": "Половина Солнца, обращённая к Земле, — это снимок Solar Dynamics Observatory, сделанный в {time} UTC, {date} и с тех пор повёрнутый вместе с Солнцем: крайний ультрафиолет {wl} ангстрем от газа около миллиона градусов в петлях над поверхностью, в условных цветах SDO и нарисованный ярче. Обратная сторона, которую снимок не видел, нарисована по модели в тех же условных цветах, а на стыке они смешаны. Это обзорный снимок, не для науки. Courtesy of NASA/SDO and the AIA, EVE, and HMI science teams.",
    "loops": "Золотые петли над {n} из сегодняшних активных областей иллюстративны: места взяты у NOAA, а формы, высоты и число — нет. В режиме «Измерено» их убирают.",
    "loopsOne": "Золотые петли над одной из сегодняшних активных областей иллюстративны: место взято у NOAA, а формы, высоты и число — нет. В режиме «Измерено» их убирают.",
    "none": "Снимок сегодняшнего Солнца прочитать не удалось, поэтому нарисован весь диск."
  },
  "r12Nearby": {
    "castShadows": "Его тени отбрасывают собственные высоты поверхности, из «{title}», при Солнце там, где оно сейчас, и в истинном масштабе: это измерено, одна высота на каждые 670 м в лучшем случае, поэтому кратер меньше примерно двух километров тени не отбрасывает.",
    "sunriseModelled": "Его цвет на восходе и закате смоделирован: солнечный свет, покрасневший от воздуха, который он задел, только рэлеевское рассеяние."
  },
  "r12Giants": {
    "spot": "Кроме одного: Большое красное пятно поставлено на долготу {l2}° по системе II, перенесённое с места, где его измерили команда JUPOS и Британская астрономическая ассоциация {date} ({at}°), со скоростью {rate}° в месяц — посередине между двумя дрейфами, которые они измерили в тот год ({lo} и {hi}), так что сейчас оно может отклоняться на {pm}° в обе стороны. Карта повёрнута, чтобы поставить его туда, и остальные её облака вращаются вместе с ней.",
    "rings": {
      "uranus": "его кольца на измеренных расстояниях и такие тёмные, какие они есть: их частицы отражают около 1,5 % света, в тридцать раз меньше, чем его облака, поэтому на фоне планеты они — тёмные нити; они нарисованы в 10 раз шире, чем есть, чтобы быть видимыми, а выдержка «Глубокая» подтягивает их в 4 раза, как длинная выдержка",
      "jupiter": "его слабое кольцо стоит на расстояниях и с оптической толщиной, которые даёт справка NASA: гало и главное кольцо, пыль и тёмные зёрна, задерживающие несколько миллионных долей света; два более слабых паутинных кольца за ними не нарисованы. Со стороны Солнца оно почти ничто; когда Солнце позади него, пыль бросает свет вперёд, и оно видно, как было видно Galileo и New Horizons с ночной стороны. Чтобы быть видимым вообще, оно нарисовано в 8 000 раз ярче, чем есть, при выдержке «Камера» и в 40 000 раз при «Глубокой»; при «Глаз» оно не нарисовано, что и соответствует тому, как оно выглядело бы, и при самом низком качестве тоже. Гало толщиной около 10 000 км нарисовано плоским, не ярче, чем позволяет его толщина; то, как гало затухает внутрь, а главное кольцо густеет к резкому внешнему краю, какая часть света принадлежит пыли, как далеко вперёд она его бросает, красноватый цвет кольца и самая большая яркость, с какой оно нарисовано, иллюстративны"
    }
  },
  "r12Plumes": {
    "line": "Выбросы нарисованы такими, какими их видели: {list}.",
    "item": "{name}, высотой около {km} км ({by}, {when})",
    "jets": "струи четырёх «тигровых полос», высотой не менее {km} км ({by}, {when})",
    "truth": "Их места и высоты измерены; дуги зёрен — модель, а их свет растянут, чтобы они были видны. Сейчас они могут не извергаться.",
    "stripes": "Полосы нарисованы прямыми по центрам и длинам из справочника названий, а места 101 струи вдоль них — модель.",
    "column": "Это тёмные столбы, которые ветер отнёс на запад на их вершинах; насколько столб широк, неизвестно, и он нарисован узким.",
    "hot": "Оранжевые точки на ночной стороне — горячие пятна, где светится лава ({list}): их места измерены, а яркость — нет.",
    "film": "В режиме «Кино» зёрна летят по своим дугам в {k} раз быстрее часов.",
    "still": "Они остановлены, как в режиме «Измерено» или при сниженном движении.",
    "review": "Астроном ещё не проверял.",
    "span": "{a} — {b}"
  },
  "r12Clusters": {
    "rows": {},
    "templates": {
      "starsLabel": "Его звёзды",
      "lightLabel": "Их свет",
      "depthLabel": "Их глубина",
      "reviewLabel": "Проверка",
      "globularStars": "Модель объектов такого рода, а не его собственные звёзды: {n} звёзд ярче точки поворота, расставленных по профилю King с радиусом ядра по Harris ({rc} св. лет) и приливным радиусом ({rt}). Их число, яркость и цвета — модель.",
      "globularLight": "Вместе около {pct} % света скопления (абсолютная звёздная величина {mv}); слабые звёзды, которые не представлены точками, — это свечение. Нарисовано до 10-й звёздной величины, как показывает выдержка камеры.",
      "globularReal": "Его собственные звёзды: {n} самых ярких из {of} членов скопления, измеренных Gaia (Васильев и Баумгардт, 2021; вероятность принадлежности не ниже {p}; внутри приливного радиуса), нарисованы до 10-й величины, как их показала бы выдержка камеры. Измерено: положение на небе, блеск и цвет. Gaia не разделяет тесный центр, там звёзд не хватает; их заменяет свечение.",
      "globularRealDepth": "Смоделировано: насколько каждая звезда находится перед центром скопления или за ним. На таком расстоянии Gaia этого не измеряет, поэтому глубина берётся из профиля Кинга с радиусом ядра по Харрису ({rc} св. лет) и приливным радиусом ({rt}). Абсолютный блеск использует расстояние карты и покраснение по Харрису; цвета приблизительные.",
      "openStars": "{n} членов скопления по данным Gaia (Hunt и Reffert 2023, {name}), у каждого вероятность принадлежности не меньше {p}, внутри приливного радиуса. Нарисованы до 10-й звёздной величины, как показывает выдержка камеры.",
      "openStarsHyg": "{n} членов скопления по данным Gaia (Hunt и Reffert 2023, {name}), у каждого вероятность принадлежности не меньше {p}, внутри приливного радиуса; {h} более ярких — собственные звёзды каталога карты. Нарисованы до 10-й звёздной величины, как показывает выдержка камеры.",
      "openDepthSome": "{m} расставлены по собственному параллаксу; остальные {k} — на расстоянии скопления, их глубина внутри него смоделирована.",
      "openDepthNone": "Их направления измерены; их глубина внутри скопления смоделирована, потому что на таком расстоянии точности параллакса одной звезды недостаточно.",
      "review": "Эту модель астроном ещё не проверял."
    }
  },
  "a45": {
    "farNote": "как далеко он сейчас ({how}), по его красному смещению {z} в космологии Planck 2018",
    "comoving": "сопутствующее расстояние",
    "pulsarDistance": [
      "по собственному параллаксу пульсара",
      "расстояние до шарового скопления, остатка сверхновой или другого объекта, которому он принадлежит",
      "оценка модели по радиосигналу (модель YMW16 свободных электронов Галактики), а не измерение: она может сильно ошибаться"
    ],
    "shape": {
      "galaxy": "отметка на расстоянии, которое даёт красное смещение; галактика так далеко — самое большее несколько пикселей в поперечнике, поэтому её форма не нарисована",
      "browndwarf": "кольцо на измеренном расстоянии; коричневый карлик в таком масштабе — точка, и он почти не излучает видимого света",
      "whitedwarf": "кольцо на измеренном расстоянии; сам белый карлик в таком масштабе — точка",
      "cluster": "отметка в рентгеновском центре скопления; галактики-члены нарисованы только для скоплений Девы, Волос Вероники, Печи и Персея (этап Местной группы)"
    },
    "quasarZ7": "Квазар, видимый таким, каким он был примерно через {age} млн лет после Большого взрыва: один из {n} известных за красным смещением 7.",
    "unplaced": {
      "unnamed": "Звезда HYG {id}",
      "lead": "{name} — звезда в направлении, куда вы смотрите; расстояние до неё никто не измерил",
      "leadColour": "{name} — {a} {colour} звезда в направлении, куда вы смотрите; расстояние до неё никто не измерил",
      "note": "Нарисована на небе и нигде в пространстве, потому что месту нужно расстояние.",
      "cite": "HYG Stellar Database v4.4 (CC BY-SA 4.0): только направление и звёздная величина"
    }
  },
  "r12Far": {
    "quasar": {
      "shape": "яркая точка там, где её ставит красное смещение, с кольцом, отмечающим место; диск и джет слишком малы, чтобы их нарисовать",
      "host": "Родительская галактика нарисована слабой и круглой, с угловым размером, который даёт источник: {size}″ отсюда; на самом деле это около {ly} св. лет. Её сплюснутость и наклон не нарисованы.",
      "point": "Источник не даёт размера родительской галактики, поэтому она не нарисована."
    },
    "cluster": {
      "members": "{n} галактик-членов из {catalogue}; {own} из них стоят на расстояниях, измеренных по одной.",
      "membersNoOwn": "{n} галактик-членов из {catalogue}.",
      "distanceSbf": "Скопление находится в {mpc} мегапарсеках ({mly} млн св. лет): это среднее из расстояний, найденных по флуктуациям поверхностной яркости.",
      "distanceZ": "Скопление находится в {mly} млн св. лет: это среднее красное смещение его членов ({z}), пересчитанное в сопутствующее расстояние в единственной космологии карты.",
      "depthMeasured": "Галактика без собственного расстояния разбросана в глубину по измеренному разбросу скопления, {rms} мегапарсека; это размещение — модель.",
      "depthModelled": "Ни у одной галактики здесь нет собственного расстояния, поэтому они разбросаны в глубину так же широко, как по небу, как будто скопление круглое; это размещение — модель.",
      "size": "Каждая галактика такой ширины, какую говорит радиус половины света в каталоге, нарисована круглой формой, яркой в центре; её сплюснутость и наклон не нарисованы."
    }
  },
  "deepRing": {
    "card": {
      "m57": "Свет взят с фотографии Hubble, форма — по O’Dell, Ferland, Henney и Peimbert (2013): толстое кольцо, наклонённое на 13,5°, видимое почти вдоль оси, а более голубой газ его середины нарисован тянущимся к нам и от нас. Цвета — цвета фотографии, снятой через узкие фильтры. Астроном эту модель ещё не проверял.",
      "m27": "Свет взят с фотографии NOIRLab, показанной в собственных оттенках его газов; форма — восстановление: яркая талия — толстое кольцо, видимое почти с ребра, а более слабые «уши» — его доли, по скоростям оболочек, которые измерили Meaburn и другие (2005). Астроном эту модель ещё не проверял.",
      "southern-ring": "Свет взят с инфракрасной фотографии Webb; форма следует Kastner и другим (2024) и De Marco и другим (2022): кольцо, видимое почти вдоль оси, пузырь сквозь него и молекулярное гало вокруг обоих. Астроном эту модель ещё не проверял."
    },
    "rows": {
      "dso-m57": [
        [
          "Расстояние до него",
          "Параллакс (Gaia DR3) его центральной звезды Gaia DR3 2090486618786534784: 1,270 ± 0,044 миллисекунды дуги, около 2 570 св. лет (от 2 480 до 2 660)."
        ],
        [
          "Его форма в глубину",
          "Восстановлено. Размер кольца на небе, наклон его длинной оси и то, какой конец ближе, измерены. Его толщина и форма газа через его середину — нет: они нарисованы как иллюстрация."
        ],
        [
          "Проверка",
          "Эту модель астроном ещё не проверял."
        ]
      ],
      "dso-m27": [
        [
          "Его форма в глубину",
          "Восстановлено. Его размер, угол на небе и скорости его оболочек измерены; то, что талия — кольцо, видимое почти с ребра, и как его «уши» тянутся к нам и от нас, — обычное прочтение туманности такого вида, нарисованное как иллюстрация."
        ],
        [
          "Его цвета",
          "Собственные оттенки его газов по узким фильтрам фотографии: кислород — бирюзовый, водород и сера — красные. Насколько сильно показан каждый, решили мы."
        ],
        [
          "Проверка",
          "Эту модель астроном ещё не проверял."
        ]
      ],
      "dso-southern-ring-nebula": [
        [
          "Его форма в глубину",
          "Восстановлено. То, что его яркое кольцо видно под углом от 15 до 30° к оси, измерено (Kastner и другие, 2024); какая сторона ближе, толщина кольца и длина пузыря иллюстративны."
        ],
        [
          "Его цвета",
          "Инфракрасный свет, которого не видит ни один глаз, раскрашенный создателями снимков Webb."
        ],
        [
          "Проверка",
          "Эту модель астроном ещё не проверял."
        ]
      ]
    },
    "how": "Снимки Hubble в отдельных цветах света вместе с измеренными по туманности скоростями газа показывают толстое кольцо, почти обращённое к нам плашмя: его длинная ось наклонена на 13,5°, северо-восточный конец ближе к нам. Более быстрый газ заполняет его середину и тянется к нам и от нас вдоль нашего луча зрения (O’Dell, Ferland, Henney и Peimbert, 2013)."
  },
  "r12Dust": {
    "card": {
      "crab": "Клетка из волокон вокруг свечения пульсарного ветра, по контуру, который измерили Martin, Milisavljevic и Drissen (2021). Место каждого волокна смоделировано, а цвета взяты со снимка Hubble в условных цветах. Астроном эту модель ещё не проверял.",
      "veil": "Свет взят с фотографии NOIRLab, в условных цветах, и перенесён на тонкую сферу шириной 37 парсеков (Fesen и другие, 2018): волокна — её край, видимый с ребра. Астроном эту модель ещё не проверял.",
      "horsehead": "Его темнота прочитана по фотографии NOIRLab: пыль перед светящимся газом IC 434, которая поглощает и краснит то, что за ней, и сама света не излучает. Астроном эту модель ещё не проверял.",
      "coalsack": "Его темнота прочитана по окружающему Млечному Пути: облако пыли примерно в 590 св. лет от нас, которое ослабляет и краснит звёзды за ним. Его контур измерен, его глубина смоделирована. Астроном эту модель ещё не проверял.",
      "m78": "Свет — это фотография NOIRLab: пыль, рассеивающая голубой свет звезды перед ней, на лицевой стороне тёмного облака. Её глубина восстановлена. Астроном эту модель ещё не проверял.",
      "iris": "Свет — это фотография NOIRLab: пыль, рассеивающая свет молодой звезды HD 200775 во впадине её облака. Её глубина восстановлена. Астроном эту модель ещё не проверял.",
      "m45": "Свет — это фотография NOIRLab: облако пыли, дрейфующее сквозь скопление прямо перед его звёздами и рассеивающее их голубой свет (Ritchey и другие, 2006). Его глубина восстановлена. Астроном эту модель ещё не проверял."
    },
    "rows": {
      "dso-m1": [["Его форма","Измеренный контур со смоделированными волокнами. Вдоль оси пульсара газа нет дальше 2 парсеков от центра и нет ближе половины парсека; посередине есть сужение, и выступают две лопасти (Martin и другие, 2021). Волокна образуют соты измеренного размера, но место, где нарисовано каждое из них, смоделировано."],["Ветер пульсара","Кольца измерены, джеты смоделированы. Пульсар окружают два рентгеновских кольца; внутреннее шириной в световой год, и они наклонены на 63 градуса к нашему лучу зрения. Газ уходит от них с половиной скорости света, поэтому сторона, которая движется к наблюдателю, ярче (Ng и Romani, 2004 и 2008). Длина джетов смоделирована."],["Его цвета","Иллюстративные. Волокна и свечение берут свои цвета со снимка Hubble в условных цветах в том же месте неба. Ветер пульсара — рентгеновский свет, который не видит ни один глаз; он нарисован сине-фиолетовым."],["На часах","Взрыв звезды видели в 1054 году, и облако растёт примерно на десятую долю процента в год (измерено). Модель растёт вместе с часами приложения начиная с 1054 года; как рост менялся за столетия — смоделировано."],["Проверка","Эту модель астроном ещё не проверял."]],
      "dso-veil-nebula": [
        [
          "Его форма в глубину",
          "Восстановлено: сфера шириной 37 парсеков — размер и расстояние, которые измерили Fesen и другие (2018). Толщина оболочки иллюстративна."
        ],
        [
          "Его цвета",
          "Условные цвета: узкие фильтры фотографии на кислород, серу и водород, превращённые в цвета создателем снимка."
        ],
        [
          "Проверка",
          "Эту модель астроном ещё не проверял."
        ]
      ],
      "dso-horsehead-nebula": [
        [
          "Его форма в глубину",
          "Восстановлено. Пыль находится перед светящимся газом IC 434, как наблюдается; как далеко перед ним и какой она толщины, иллюстративно."
        ],
        [
          "Что делает пыль",
          "Она только поглощает: звёзды и свечение за ней ослаблены, в синем больше, чем в красном, поэтому выглядят краснее. Собственного света она не излучает."
        ],
        [
          "Проверка",
          "Эту модель астроном ещё не проверял."
        ]
      ],
      "dso-coalsack": [["Его контур и глубина","Контур измерен по карте Млечного Пути, которая здесь нарисована (NASA, по подсчётам звёзд Gaia): одна тёмная область примерно 7 на 4 градуса. Тёмные пятна рядом — другие облака, они не показаны. Глубина смоделирована: тонкий неровный слой на одном расстоянии."],["Насколько оно тёмное","Прочитано по тому, насколько Млечный Путь здесь темнее, чем на том же расстоянии от его средней линии неподалёку. Это оценка, и она ниже, чем дают инфракрасные карты, потому что звёзды перед облаком добавляют свой свет."],["Что делает пыль","Она только поглощает: звёзды за ней ослаблены и покраснели. Звёзды перед ней — нет. Часть темноты на северо-востоке — это второе облако далеко позади, нарисованное здесь на ближнем расстоянии."],["Проверка","Эту модель астроном ещё не проверял."]],
      "dso-m78": [
        [
          "Его форма в глубину",
          "Восстановлено: освещённая пыль как лист, звезда перед ним и тёмное облако позади. Глубины иллюстративны."
        ],
        [
          "С другой стороны",
          "Смоделировано: пыль рассеивает вперёд больше света, чем вбок, поэтому с другой стороны та же пыль выглядит ярче или слабее."
        ],
        [
          "Проверка",
          "Эту модель астроном ещё не проверял."
        ]
      ],
      "dso-iris-nebula": [
        [
          "Его форма в глубину",
          "Восстановлено: освещённые стенки как лист, звезда перед ним и тёмное облако позади. Глубины иллюстративны."
        ],
        [
          "С другой стороны",
          "Смоделировано: пыль рассеивает вперёд больше света, чем вбок, поэтому с другой стороны та же пыль выглядит ярче или слабее."
        ],
        [
          "Проверка",
          "Эту модель астроном ещё не проверял."
        ]
      ],
      "dso-m45": [
        [
          "Его форма в глубину",
          "Восстановлено. Газ находится перед звёздами, как показывает их свет; как далеко перед ними и какой толщины пыль, иллюстративно, а собственные глубины звёзд внутри скопления — заданная модель, а не измерение."
        ],
        [
          "Что делает пыль",
          "Она рассеивает свет звёзд, больше всего синий, поэтому светится голубым вокруг самых ярких из них, особенно Меропы и Майи. Это пролетающее облако, а не то, из чего родились звёзды."
        ],
        [
          "Проверка",
          "Эту модель астроном ещё не проверял."
        ]
      ]
    },
    "how": "Газ остатка летит наружу с постоянной скоростью, поэтому его скорость к нам или от нас говорит, насколько он впереди центра или позади него. Martin, Milisavljevic и Drissen (2021) превратили 310 000 спектров Краба в его форму именно так."
  },
  "r12Navigate": {
    "chainLabel": "Где это",
    "chainTitle": "Лететь к: {name}",
    "milkyWay": "Млечный Путь",
    "outside": "За пределами Млечного Пути",
    "the": [
      "Солнце",
      "Луна",
      "Млечный Путь"
    ],
    "theWord": "\u200b",
    "backParent": "Назад к: {parent}",
    "backParentTitle": "Вылететь к: {parent}",
    "legendTitle": "Открыть легенду: что значит каждое из этих слов",
    "label": "Где вы",
    "title": "Где камера на лестнице расстояний, от Земли до Местной группы",
    "back": "Назад",
    "backTo": "Назад к: {name}",
    "sep": "›",
    "rungs": {
      "earth": "Земля",
      "sun": "Солнечная система",
      "stellar": "Ближние звёзды",
      "galaxy": "Млечный Путь",
      "local-group": "Местная группа"
    },
    "beyond": "За пределами Местной группы",
    "notes": {
      "sun": "Ускорено: до Солнца {distance}",
      "stellar": "Ускорено: до ближайшей звезды {distance}",
      "galaxy": "Ускорено: до центра нашей галактики {distance}",
      "local-group": "Ускорено: до Андромеды {distance}"
    }
  },
  "r12Search": {
    "group": "{label} · {n}",
    "groups": {
      "SUN": "Солнце",
      "ROCKY_PLANET": "Каменные планеты",
      "GAS_GIANT": "Газовые гиганты",
      "ICE_GIANT": "Ледяные гиганты",
      "RINGS": "Кольца",
      "VOLCANIC_MOON": "Вулканический спутник",
      "ICY_MOON": "Ледяные спутники",
      "TITAN": "Спутник с атмосферой",
      "AIRLESS_MOON": "Спутники без атмосферы",
      "DWARF_PLANET": "Карликовые планеты",
      "ASTEROID": "Астероиды",
      "COMET": "Кометы",
      "ARTIFICIAL_SATELLITE": "Спутники",
      "LAUNCH_AND_ROCKET": "Пуски и ракеты",
      "SPACE_PROBE": "Космические зонды",
      "LANDING_SITE": "Места посадок",
      "EXOPLANET": "Экзопланеты",
      "STAR": "Звёзды",
      "BINARY_AND_MULTIPLE": "Двойные и кратные звёзды",
      "COMPACT_REMNANT": "Мёртвые звёзды",
      "BLACK_HOLE": "Чёрные дыры",
      "OPEN_CLUSTER": "Рассеянные скопления",
      "GLOBULAR_CLUSTER": "Шаровые скопления",
      "EMISSION_NEBULA": "Эмиссионные туманности",
      "PLANETARY_NEBULA": "Планетарные туманности",
      "DARK_NEBULA": "Тёмные туманности",
      "REFLECTION_NEBULA": "Отражательные туманности",
      "SUPERNOVA_REMNANT": "Остатки сверхновых",
      "GALAXY_SPIRAL": "Спиральные галактики",
      "GALAXY_IRREGULAR": "Неправильные галактики",
      "GALAXY_ELLIPTICAL": "Эллиптические галактики",
      "GALAXY_INTERACTION": "Взаимодействующие галактики",
      "AGN_QUASAR": "Квазары",
      "GALAXY_GROUP": "Группы галактик",
      "GROUND_SITE": "Наземные станции",
      "ODDITY": "Диковинки"
    },
    "other": "Другое",
    "byName": "По названию",
    "of": "{world}: {label}",
    "only": "3D-модели",
    "onlyTitle": "Показывать только то, что нарисовано по трёхмерной модели: настоящей или восстановленной",
    "real": "настоящая 3D-модель",
    "rebuilt": "3D-восстановление",
    "noneWithModel": "Ни у одного из них нет 3D-модели.",
    "counting": "считаем…"
  },
  "r12Access": {
    "motion": {
      "panelTitle": "Движение",
      "choices": {
        "on": "Вкл.",
        "off": "Выкл."
      },
      "titles": {
        "on": "Полёты плавные, а путешествия идут сами, как задумано на карте",
        "off": "Каждый полёт — мгновенный переход, ничто не движется, если это не измерено, а путешествие ждёт кнопки «Дальше»"
      },
      "device": "Ваше устройство просит поменьше движения, поэтому оно выключено."
    },
    "summary": {
      "label": "Что на экране",
      "stage": "Вы смотрите: {stage}.",
      "selected": "Выбран объект {name}, {kind}.",
      "nothing": "Ничего не выбрано.",
      "trip": "Остановка путешествия {n} из {count}: {title}.",
      "tripIntro": "Открыто путешествие {title}.",
      "measured": "Нарисовано как измерено."
    }
  },
  "r13Deep": {
    "card": {
      "dso-tarantula-nebula": "Свет у нашей линии зрения — фотография Webb; его газ — модель полости вокруг скопления R136 внутри оболочки светящегося газа, ограниченной молекулярными облаками, по Pellegrini, Baldwin и Ferland (2011). Астроном эту модель ещё не проверял.",
      "dso-m43": "Свет взят с фотографии ESO, форма восстановлена как меньшая впадина на том же тёмном облаке, что и туманность Ориона, освещённая звездой NU Orionis. Астроном эту модель ещё не проверял.",
      "dso-m51": "Построено по опубликованному наклону и структуре: двухрукавная спираль, видимая почти плашмя, её спутник NGC 5195 позади конца северного рукава и рукав, который до него тянется; глубины — модель. Астроном эту модель ещё не проверял.",
      "dso-m81": "Построено по опубликованному наклону и структуре: большое старое центральное утолщение и два туго закрученных рукава с пылью на внутренних краях. Астроном эту модель ещё не проверял.",
      "dso-m101": "Построено по опубликованному наклону и структуре: большой диск, видимый почти плашмя, много рукавов и гигантские области звездообразования там, где их помещает небо. Астроном эту модель ещё не проверял.",
      "dso-m104": "Построено по опубликованному наклону и структуре: огромное круглое центральное утолщение и тонкий диск, видимый почти с ребра, с кольцом пыли перед ним. Астроном эту модель ещё не проверял.",
      "dso-antennae-galaxies": "Две сталкивающиеся галактики там, где их помещает небо, и два их приливных хвоста; насколько каждая часть впереди или позади, — модель по симуляциям столкновения. Астроном эту модель ещё не проверял.",
      "dso-m83": "Построено по опубликованному наклону и структуре: спиральная галактика с перемычкой, видимая почти плашмя, её рукава богаты молодыми звёздами и светящимся водородом. Астроном эту модель ещё не проверял.",
      "dso-ngc-1300": "Построено по опубликованной структуре: длинная перемычка с пылевыми полосами на передних краях и два рукава от её концов, форма которых подогнана к фотографии Hubble. Астроном эту модель ещё не проверял.",
      "dso-centaurus-a": "Построено по опубликованным числам: гигантская эллиптическая галактика, пересечённая искривлённым диском из пыли и молодых звёзд, по модели, подогнанной к снимкам Spitzer; два её джета нарисованы в условных цветах, потому что светят в рентгеновских и радиоволнах, а не в видимом свете. Астроном эту модель ещё не проверял."
    }
  },
  "compare": {
    "row": "Сравнить",
    "hint": "в масштабе",
    "missing": "—",
    "none": "Нет",
    "yes": "Да",
    "no": "Нет",
    "range": "{a}–{b}",
    "numUnit": "{num} {unit}",
    "modeLabel": "Вид",
    "modes": {
      "pair": "Рядом",
      "lab": "Все миры"
    },
    "withLabel": "Сравнить с",
    "scaleLabel": "Масштаб",
    "scales": {
      "true": "В масштабе",
      "same": "Одной ширины"
    },
    "propLabel": "Упорядочить все миры по",
    "props": {
      "across": "Диаметр",
      "mass": "Масса",
      "gravity": "Гравитация",
      "temp": "Температура",
      "spin": "Длительность оборота",
      "year": "Длительность года",
      "dist": "Расстояние до Солнца",
      "moons": "Число спутников"
    },
    "names": {
      "sun": "Солнце",
      "mercury": "Меркурий",
      "venus": "Венера",
      "earth": "Земля",
      "moon": "Луна",
      "mars": "Марс",
      "jupiter": "Юпитер",
      "saturn": "Сатурн",
      "uranus": "Уран",
      "neptune": "Нептун",
      "pluto": "Плутон"
    },
    "the": {
      "sun": "Солнце",
      "moon": "Луна"
    },
    "wider": "{big} шире, чем {small}, в {n} раз.",
    "same": "{a} и {b} примерно одной ширины.",
    "figure": "{a} и {b} нарисованы {how}.",
    "figureTrue": "в одном масштабе",
    "figureSame": "одной ширины, не в масштабе",
    "tableLabel": "{a} рядом с {b}",
    "rows": {
      "across": "Диаметр",
      "mass": "Масса",
      "gravity": "Гравитация",
      "temp": "Температура",
      "spin": "Один оборот",
      "year": "Один год там",
      "dist": "От Солнца",
      "air": "Атмосфера",
      "pressure": "Давление воздуха",
      "moons": "Спутники",
      "rings": "Кольца"
    },
    "units": {
      "km": "км",
      "earthOne": "Земли",
      "earths": "Земли",
      "g": "м/с²",
      "c": "°C",
      "hours": "ч",
      "days": "сут.",
      "years": "л.",
      "au": "а. е.",
      "bar": "бар",
      "microbar": "мкбар"
    },
    "notes": {
      "average": "в среднем",
      "flattened": "в среднем; он сплюснут",
      "range": "его разброс",
      "bar1": "на уровне 1 бара",
      "edge": "у видимого края",
      "photosphere": "видимая поверхность",
      "retro": "вращается в обратную сторону",
      "sunSpin": "на широте 16°; на экваторе оборот занимает около 25 суток, у полюсов около 34",
      "withEarth": "вместе с Землёй",
      "exosphere": "тонкая экзосфера",
      "photosphereAir": "в фотосфере, по числу атомов",
      "airVolume": "по объёму"
    },
    "air": {
      "part": "{share} % {gas}",
      "join": ", ",
      "almostNone": "Почти нет",
      "noSurface": "Нет поверхности"
    },
    "gas": {
      "hydrogen": "водород",
      "helium": "гелий",
      "methane": "метан",
      "nitrogen": "азот",
      "oxygen": "кислород",
      "argon": "аргон",
      "carbon dioxide": "углекислый газ"
    },
    "source": "Справочные таблицы планет NASA (Planetary Fact Sheets), прочитано {date}.",
    "giantNote": "У гиганта нет поверхности: его гравитация и температура даны на уровне 1 бара.",
    "moonsNote": "Число спутников — по списку известных спутников JPL, прочитано {date}; оно растёт по мере подтверждения новых.",
    "spinNote": "Солнце вращается не как единое тело: значение из справочника дано на широте 16°, а экватор вращается быстрее полюсов.",
    "drawnTrue": "Нарисовано в одном масштабе по среднему радиусу каждого, это не фотографии.",
    "drawnSame": "Одной ширины, поэтому не в масштабе. Кольца сохраняют свою долю.",
    "tiny": "{name} здесь меньше пикселя и нарисован точкой.",
    "ringsDrawn": "Кольца наклонены ради картинки; их радиусы — NASA.",
    "labLog": "Столбики логарифмические, чтобы малые значения оставались видны.",
    "labLinear": "Столбики пропорциональны числу.",
    "labTitle": "Сравнить с: {name}",
    "thisCard": "Мир с этой карточки"
  },
  "passportKinds": {
    "kindsTitle": "Открыто, по видам",
    "noKinds": "Считать по видам пока нечего.",
    "kinds": {
      "worlds": "Планеты, спутники и Солнце",
      "stations": "Космические станции",
      "satellites": "Спутники и их ракеты",
      "spacecraft": "Зонды и космические телескопы",
      "small": "Кометы и астероиды",
      "stars": "Звёзды",
      "exoplanets": "Планеты других звёзд",
      "deep": "Туманности, галактики и дальний космос",
      "earth": "Места и погода на Земле"
    },
    "notedTitle": "Отмечено",
    "noNoted": "Пока ничего не отмечено. Откройте место на карте.",
    "notedFine": "День, когда отметка впервые подтвердилась в этом браузере. Хранится здесь, не ранжируется и никуда не отправляется.",
    "noted": {
      "first": {
        "name": "Первое место",
        "said": "Вы открыли место на карте."
      },
      "planets": {
        "name": "Все восемь планет",
        "said": "Вы открыли каждую планету, от Меркурия до Нептуна."
      },
      "station": {
        "name": "Космическая станция",
        "said": "Вы открыли станцию на орбите."
      },
      "craft": {
        "name": "Аппарат где-то там",
        "said": "Вы открыли зонд или космический телескоп."
      },
      "small": {
        "name": "Комета или астероид",
        "said": "Вы открыли малое тело Солнечной системы."
      },
      "star": {
        "name": "Звезда",
        "said": "Вы открыли звезду за пределами Солнца."
      },
      "exoplanet": {
        "name": "Планета другой звезды",
        "said": "Вы открыли планету, обращающуюся вокруг другой звезды."
      },
      "deep": {
        "name": "Дальний космос",
        "said": "Вы открыли туманность, галактику или скопление."
      },
      "trip": {
        "name": "Путешествие до конца",
        "said": "Вы закончили путешествие с гидом."
      },
      "eyes": {
        "name": "Увидено своими глазами",
        "said": "Вы отметили что-то как увиденное."
      },
      "every": {
        "name": "Из каждого вида по одному",
        "said": "Вы открыли хотя бы по одному объекту каждого вида выше."
      }
    }
  },
  "photoCompare": {
    "title": "Сравнить с фотографией",
    "reconstruction": "Восстановление",
    "photograph": "Фотография",
    "valueText": "{n} % фотографии",
    "flying": "Перемещаемся туда, откуда сделана фотография.",
    "note": "Карта рисует трёхмерную модель. Фотография показана только здесь: плоская и обращённая к Солнцу, так что если отвернуться, она гаснет."
  },
  "entrances": {
    "label": "Три входа",
    "tonight": "Ночью",
    "tonightTitle": "Что над головой сегодня ночью, с вашего места",
    "explore": "Обзор",
    "exploreTitle": "Осмотреть всю карту",
    "trip": "Путешествие с гидом",
    "tripTitle": "Запускает первое путешествие с гидом в списке"
  },
  "momentPlayer": {
    "micro": "Момент",
    "play": "Играть",
    "pause": "Пауза",
    "replay": "Ещё раз",
    "close": "Закрыть момент",
    "chapters": "Главы",
    "chaptersTitle": "Перейти к главе",
    "share": "Скопировать ссылку на эту секунду",
    "copied": "Ссылка скопирована",
    "copyFailed": "Скопируйте эту ссылку: {url}",
    "director": "Режиссёр",
    "directorTitle": "Вернуть камеру режиссёру",
    "freeNote": "Ваша камера. Тяните, чтобы осмотреться; «Режиссёр» вернёт её.",
    "scrubber": "Время миссии",
    "met": "Время, прошедшее с начала миссии",
    "rateTitle": "Время здесь идёт быстрее, чем шло на самом деле: {rate}",
    "realTime": "Реальное время",
    "loading": "Загружаем момент…",
    "missing": "Момента с названием {id} нет.",
    "unreachable": "Этот момент не загрузился. На устройстве он сохраняется, только если его хотя бы раз открыли при подключении к сети.",
    "modelMissing": "Модель {model} не загрузилась; её траектория и пламя всё равно нарисованы.",
    "chapterOf": "Глава {n} из {m}",
    "quoteBy": "{who}, {at}",
    "truthWords": {
      "measured": "Измерено",
      "reconstructed": "Восстановлено",
      "illustrative": "Иллюстративно"
    },
    "truthLine": "{truth}: {path}.",
    "cutNote": "Ступени пока вырезаны из одной модели.",
    "drawnNote": "Пламя, пар, парашюты и свечение при входе в атмосферу нарисованы.",
    "groundNote": "Грунт у площадки иллюстративен; карта Земли — Solar System Scope, CC BY 4.0.",
    "groundNoteMars": "Грунт у места посадки иллюстративен; карта Марса — Solar System Scope, CC BY 4.0.",
    "keys": "Пробел — играть или пауза, стрелки — шаг, Esc — закрыть"
  },
  "momentShelf": {
    "title": "Моменты",
    "note": "Миссии, воспроизведённые на одних часах, с настоящим временем событий. Траектории восстановлены или иллюстративны, и об этом сказано.",
    "minutes": "{m} мин",
    "all": "Все моменты: {n}",
    "fewer": "Меньше моментов",
    "replay": "Воспроизвести этот момент",
    "replayTitle": "Воспроизвести «{title}» на часах миссии",
    "replayNamed": "Воспроизвести «{title}»",
    "cards": {
      // 1.7.2 (public #533): Voskhod 2 and STS-1. Machine-drafted like the rest of this file.
      "voskhod-2": {
        "title": "Voskhod 2",
        "when": "18–19 марта 1965",
        "blurb": "Алексей Леонов на двенадцать минут выходит в космос через надувной шлюз, и экипаж садится вручную в тайге, далеко от расчётного поля."
      },
      "sts-1": {
        "title": "STS-1",
        "when": "12–14 апреля 1981",
        "blurb": "Первый Space Shuttle: Columbia с площадки 39A, ускорители и бак, 54 часа на орбите и планирование на сухое озеро Эдвардс."
      },
      "hubble-deployment": {
        "title": "Выпуск Hubble",
        "when": "25 апреля 1990",
        "blurb": "Манипулятор Discovery поднимает космический телескоп Hubble из отсека на STS-31, одна солнечная батарея останавливается, и в 19:38 UTC телескоп отпускают."
      },
      "falcon9-og2-2": {
        "title": "Первая посадка Falcon 9",
        "when": "21 декабря 2015",
        "blurb": "Falcon 9, полёт 20, уносит с мыса Канаверал 11 спутников ORBCOMM, а её первая ступень возвращается и садится на площадку Landing Zone 1: первая посадка первой ступени орбитальной ракеты."
      },
      "apollo-11": {
        "title": "Apollo 11",
        "when": "16–24 июля 1969",
        "blurb": "От площадки 39A до Тихого океана через Базу Спокойствия: старт, Луна, посадка, взлёт, возвращение домой."
      },
      "apollo-13": {
        "title": "Apollo 13",
        "when": "11–17 апреля 1970",
        "blurb": "От площадки 39A до Тихого океана: посадка, которой не было, взорвавшийся кислородный бак и лунный модуль как спасательная шлюпка."
      },
      "artemis-ii": {
        "title": "Artemis II",
        "when": "1–10 апреля 2026",
        "blurb": "От площадки 39B до Тихого океана у Сан-Диего, вокруг обратной стороны Луны. Отдельно сказано, что было выполнено, а что только запланировано."
      },
      "sputnik-1": {
        "title": "Спутник-1",
        "when": "4 октября 1957",
        "blurb": "От Байконура до первого витка вокруг Земли: первый искусственный спутник, полированный шар диаметром 585 мм, и его сигнал."
      },
      "curiosity-edl": {
        "title": "Посадка Curiosity",
        "when": "6 августа 2012",
        "blurb": "Семь минут от верхних слоёв марсианского воздуха до кратера Гейла: теплозащитный экран, парашют, ракетный ранец и небесный кран, по часам самой JPL."
      },
      "new-horizons-pluto": {
        "title": "New Horizons у Плутона",
        "when": "14 июля 2015",
        "blurb": "Первый визит к Плутону: от шести часов до сближения до пролёта со скоростью 13,8 км/с по траектории самой JPL, Плутон и Харон в виде дисков, серп позади."
      },
      "vostok-1": {
        "title": "Vostok 1",
        "when": "12 апреля 1961",
        "blurb": "Юрий Гагарин, один виток вокруг Земли за 108 минут: от Байконура до поля у Смеловки."
      }
    }
  },
  "momentStories": {
    // 1.7.2: Apollo 13 and Sputnik 1, English until a translator has them (Spanish, French, German and Portuguese have them)
    "apollo-13": {
      "title": "Apollo 13: путь домой",
      "blurb": "Стартовый комплекс 39A, 11 апреля 1970, до Тихого океана 17-го: лунная посадка, которой не было, взорвавшийся кислородный бак и лунный модуль как спасательная шлюпка.",
      "chIgnition": "Зажигание",
      "chLiftoff": "Старт",
      "chStaging": "Разделение ступеней",
      "chParking": "Опорная орбита",
      "chTli": "Курс на Луну",
      "chCoast": "Двое суток пути",
      "chBang": "Хлопок",
      "chLifeboat": "Aquarius, спасательная шлюпка",
      "chReturn": "Снова на пути домой",
      "chMoon": "Вокруг обратной стороны",
      "chBurn": "Разгон к дому",
      "chHome": "Три дня домой",
      "chSm": "Служебный модуль",
      "chUndock": "Aquarius отделяется",
      "chEntry": "Вход в атмосферу",
      "chSplash": "Приводнение",
      "ignition": "Около T−9 с: запускаются пять двигателей F-1, сначала центральный. Стартовый комплекс 39A, 14:13 по восточному времени.",
      "liftoff": "Старт, 19:13:00 UTC, 11 апреля 1970: Джеймс Ловелл, Джек Суайгерт и Фред Хейз летят к нагорью Фра-Мауро.",
      "roll": "На 12,6 с связка разворачивается на азимут полёта 72,043 градуса к востоку от севера.",
      "staging": "2:44: внешние двигатели первой ступени выключаются, и ступень отделяется; вторая ступень запускается на 2:45.",
      "tower": "3:21: башня аварийного спасения сбрасывается.",
      "pogo": "На 5:30 центральный двигатель второй ступени сам выключается на 132 секунды раньше срока, после того как ступень начала слишком сильно трястись. Остальные четыре работают на 34 секунды дольше, чтобы это возместить.",
      "siicut": "9:53: вторая ступень выключается и отделяется; запускается S-IVB.",
      "parking": "12:30: опорная орбита, 190 на 185 км. Следуют два с половиной часа проверок.",
      "tli": "2:35:46: S-IVB запускается снова на 5 мин 51 с и направляет аппарат к Луне со скоростью почти 11 км/с.",
      "sep": "3:06:39: Odyssey отделяется от S-IVB, разворачивается и стыкуется с Aquarius на 3:19:09. Четыре панели переходника отпадают.",
      "extract": "4:01: Odyssey вытягивает Aquarius из отработавшей ступени, которая остаётся позади.",
      "coast": "Двое суток до Луны, нарисованные примерно в 9 000 раз быстрее настоящего. Аппарат длиной 11 метров, поэтому он точка.",
      "tv": "55:53:20: Центр управления полётом просит провести обычное перемешивание кислорода в баках. Телепередача закончилась несколько минут назад; экипаж наводит порядок.",
      "bang": "55:54:53, 03:07 UTC 14 апреля: хлопок. Кислородный бак 2 взорвался и сорвал наружную панель с отсека 4 служебного модуля. Полёт панели нарисован, а не измерен.",
      "problem": "55:55:20: “Okay, Houston, we've had a problem here.” Джек Суайгерт; запись NASA, воспроизведена как в журнале.",
      "problem2": "55:55:42: “Houston, we've had a problem.” Джеймс Ловелл; запись NASA.",
      "barber": "Через несколько минут кислород бака 1 тоже утекает. Топливные элементы вырабатывают из этого кислорода энергию и воду для аппарата, и они отказывают.",
      "lifeboat": "Aquarius становится спасательной шлюпкой: рассчитанный на двоих на двое суток, он должен продержать троих четверо. Odyssey выключен, чтобы сберечь его батареи для входа в атмосферу.",
      "mcc2": "61:29:43: посадочный двигатель лунного модуля работает 34 с, 11,5 м/с, чтобы вывести аппарат на путь, возвращающийся к Земле. Нарисованный путь из-за этого не изгибается.",
      "impact": "77:56:40: отработавший S-IVB, отправленный вперёд, врезается в Луну в точке 2,4 ю. ш. 27,9 з. д., и сейсмометр Apollo 12 записывает удар (не нарисован).",
      "farside": "77:08, за Луной, 25 минут без радиосвязи. Обратная сторона проходит на расстоянии 254 км внизу, в ближайшей точке.",
      "closest": "Наибольшее сближение, 254 км над обратной стороной. Около 400 000 км от Земли: дальше, чем когда-либо были люди.",
      "tei": "79:27:39, через два часа после Луны: посадочный двигатель работает 4 мин 24 с, 262 м/с, чтобы приблизить посадку с 152 часов до 143 и направить её в Тихий океан.",
      "home": "Три дня домой, в холоде, при нехватке воды и с аппаратом, отключённым до минимума.",
      "mcc3": "105:18: посадочный двигатель работает 14 с на 10 процентах, 2,4 м/с, чтобы немного сделать вход круче.",
      "mcc4": "137:39:52: последняя поправка 0,9 м/с, выполненная малыми двигателями лунного модуля (не нарисована).",
      "smsep": "138:01:48, за 4 часа 39 минут до входа: служебный модуль отсекается. Его панели нет уже 82 часа.",
      "photo": "Экипаж фотографирует модуль, пока он уплывает: видны отсутствующая целая панель и разорванная изоляция. Отсек нарисован по снимку AS13-59-8500; повреждение антенной тарелки — нет.",
      "undock": "141:30: Aquarius, который удерживал троих людей в живых около 83 часов, отделяется вместе с давлением в стыковочном туннеле. Командный модуль остаётся один.",
      "entry": "142:40:46, граница входа, 122 км, 11 км/с. Первый пик перегрузки около 5 g.",
      "drogue": "Около 142:48: два вытяжных парашюта, затем три основных.",
      "mains": "Три основных парашюта замедляют капсулу примерно до 9 м/с.",
      "splash": "142:54:41, 18:07 UTC 17 апреля: приводнение в южной части Тихого океана, в виду USS Iwo Jima. Все трое на борту в течение 45 минут.",
      "pathAscent": "времена событий из отчёта о миссии; высоты и расстояния между ними приблизительны",
      "pathTrip": "состояния и времена из отчёта о миссии, интегрированный путь с поправкой скорости разгона и дуга Ламберта домой; не данные слежения",
      "pathLm": "стыкован с Odyssey до 141:30; дрейф после расстыковки иллюстративен",
      "pathSm": "иллюстративно: скорость дрейфа отработавшего служебного модуля — наша",
      "srcReport": "Apollo 13 Mission Report, NASA MSC-02680, 1971 (времена событий, состояния, вход)",
      "srcJournal": "Apollo 13 Flight Journal, NASA (радиообмен, с точностью до секунды)",
      "srcClip": "Две радиофразы: запись NASA, общественное достояние, Wikimedia Commons",
      "srcPhoto": "Отсек 4 служебного модуля: фотография NASA AS13-59-8500, общественное достояние, Wikimedia Commons"
    },
    "sputnik-1": {
      "title": "Спутник-1: первый спутник",
      "blurb": "Байконур, 4 октября 1957: первый искусственный спутник, полированный шар диаметром 585 мм, от площадки до первого витка вокруг Земли, с его сигналом.",
      "chPad": "Площадка 1",
      "chAscent": "Старт",
      "chBoosters": "Боковые блоки",
      "chCore": "Центральная ступень",
      "chSep": "ПС-1 отделяется",
      "chOrbit": "Один виток",
      "ready": "T−10 с на площадке 1, Байконур: ракета 8К71ПС и под конусом шар диаметром 585 мм. 19:28:34 UTC 4 октября 1957, на месте старта уже 5-е. Лампа на площадке — наша: площадка была тёмной, а ракета подсвечена, чтобы её было видно.",
      "liftoff": "Старт. Центральная ступень и четыре боковых блока Р-7 работают вместе; у военной ракеты ради этого сняли боевую часть.",
      "regulator": "Около 16 с отказывает регулятор подачи топлива: центральная ступень сжигает керосин слишком быстро, и её тяга на протяжении большей части полёта на 4 процента выше. Миссия это переживает.",
      "boosters": "T+116 с: четыре боковых блока отпадают, как показывает телеметрия. Центральная ступень продолжает одна.",
      "core": "T+295,4 с: центральная ступень выключается на высоте 223 км при скорости около 7,8 км/с, на секунду раньше срока, когда датчик замечает, что пустой керосиновый насос идёт вразнос.",
      "sep": "T+315,3 с, через 19,9 с после выключения: ПС-1 отделяется. Конус отпадает, четыре антенны раскрываются (здесь не анимированы) и включается передатчик.",
      "beep": "Первые сигналы слышны на станции слежения ИП-1 в течение двух минут, пока спутник не уходит за горизонт. Звук — запись сигнала от NASA.",
      "shadow": "Старт был сразу после полуночи по местному времени, и первые 13 минут ПС-1 летит в тени Земли, поэтому он нарисован тёмным. На солнечный свет он выходит примерно на T+13 мин.",
      "orbit": "Орбита: 215 на 939 км, 65,1 градуса, 96,2 минуты на виток. Центральная ступень следует за ним по кругу (не нарисована).",
      "lap": "Один виток в этом воспроизведении. Батареи сели 26 октября, после 326 витков; шар упал 4 января 1958, примерно после 1 440.",
      "pathAscent": "опубликованные времена событий; высоты и расстояния между ними приблизительны",
      "pathOrbit": "опубликованная орбита как коническое сечение от конца запуска, один виток; кувыркание спутника не нарисовано",
      "srcWiki": "Sputnik 1, Wikipedia (времена событий, орбита, размеры), по данным NASA, NSSDC и русских источников, которые она приводит",
      "srcNssdc": "Sputnik 1, NASA NSSDCA Master Catalog (запуск и орбита)",
      "srcClip": "Сигнал: запись NASA, общественное достояние, Wikimedia Commons"
    },
    // 1.7.2 (public #533): Voskhod 2 and STS-1. Machine-drafted like the rest of this file (docs/TRANSLATING.md). Young's words stay as he said them.
    "voskhod-2": {
      "title": "Voskhod 2: первый выход в открытый космос",
      "blurb": "Байконур, 18 марта 1965: Алексей Леонов на 12 минут выходит из корабля через надувной шлюз, а сутки спустя экипаж садится вручную в тайге, в 386 км от расчётного места.",
      "chPad": "Площадка 1",
      "chAscent": "Старт",
      "chOrbit": "Орбита",
      "chEva": "Шлюз и выход",
      "chBack": "Обратно внутрь",
      "chFail": "Автоматическая посадка срывается",
      "chRetro": "Торможение вручную",
      "chEntry": "Вход в атмосферу",
      "chLand": "Тайга",
      "ready": "T−10 с на площадке 1, Байконур: ракета Voskhod и под обтекателем — Voskhod 3KD с Павлом Беляевым и Алексеем Леоновым. 07:00:00 UTC 18 марта 1965. Нарисованная ракета — от Vostok-K; у настоящей была другая третья ступень.",
      "liftoff": "Старт. Как на Voskhod 1, в первые минуты аварийного спасения нет, пока не сброшен обтекатель.",
      "boosters": "T+119 с: четыре боковых блока отпадают.",
      "shroud": "Около T+2,5 мин: обтекатель сбрасывается, и корабль виден впервые — со шлюзом «Волга», сложенным у сферы.",
      "core": "T+301 с: центральная ступень отходит, и третья ступень, Блок И, работает ещё 240 секунд.",
      "orbit": "Орбита: 167 на 475 км, 64,8 градуса, 90,9 минуты на виток. Сфера Vostok, запасная тормозная ракета сверху и два кресла экипажа там, где у Vostok было катапультируемое кресло.",
      "volga": "Беляев надувает шлюз «Волга»: около 40 надувных стоек примерно за семь минут делают жёсткой тканевую трубу длиной 2,5 м и шириной 1,2 м. Момент, когда он это сделал, — наш; шлюз нарисован уже выдвинутым, не в процессе надувания.",
      "depress": "08:28:13 UTC: Леонов в скафандре «Беркут» и белом ранце сбрасывает давление в шлюзе. Электронику корабля охлаждал его воздух — поэтому шлюз и был нужен.",
      "hatch": "08:32:54: открывается внешний люк шлюза.",
      "out": "08:34:51: Леонов выходит из шлюза высоко над северной Центральной Африкой и отталкивается до конца 5,35-метрового фала. Первый человек в космосе вне корабля.",
      "tether": "Он крепит камеру на обод шлюза и смотрит вниз от Гибралтарского пролива до Каспийского моря. Его поза здесь снята с кадра фильма.",
      "swell": "Скафандр раздулся в вакууме: он не может дотянуться до спуска затвора нагрудной камеры на ноге, а перчатки и ботинки окостенели. Чтобы вернуться, придётся выпустить воздух из скафандра.",
      "back": "Он входит головой вперёд, вопреки процедуре, и застревает боком в трубе, поворачиваясь, чтобы закрыть внешний люк. Он снижает давление скафандра ниже безопасного предела, чтобы согнуться.",
      "inside": "08:47:00: снова в шлюзе; люк закрыт в 08:48:40. 12 минут 9 секунд снаружи — от северной Центральной Африки до Восточной Сибири.",
      "repress": "08:51:54: в шлюзе снова давление. Чуть позже Беляев подрывает болты, и шлюз отбрасывается (момент — наш).",
      "jettison": "«Волга» отходит и кувыркается прочь; корабль больше не может ею воспользоваться.",
      "auto": "На 16-м витке автоматическую посадку программируют с земли, но команда «6» не проходит — по сообщениям, из‑за сбоя солнечной ориентации. Запланированный около этого времени импульс (его часы — наши, приближённо) не случается.",
      "manual": "07:16 UTC 19 марта: наземная станция с позывным Vjezna-3 (в написании Свена Грана) по короткой волне велит экипажу выключить автоматику и садиться вручную. У Беляева ещё один виток на подготовку.",
      "late": "Двое в скафандрах не могут вернуться в кресла после того, как Беляев вручную развернул корабль оптическим визиром «Взор». Торможение опаздывает на 46 секунд.",
      "retro": "Торможение вручную двигателем КТДУ-60. Его часы и место — наши: это было примерно за 45 минут до опубликованной посадки, и источники этого не говорят.",
      "wires": "Приборный отсек отделяется нечисто; сфера бешено крутится, пока провода не перегорают около 100 км. (Нарисовано уже разъединённым на входе, чуть раньше.)",
      "entry": "Вход в атмосферу. Эти 46 секунд уносят корабль примерно на 386 км дальше поля — в лес Верхнекамской возвышенности к северу от Перми.",
      "chutes": "Парашюты. В отличие от Vostok, никто не катапультируется: экипаж садится внутри сферы; твёрдотопливная ракета срабатывает примерно с метра, чтобы смягчить удар (не нарисована).",
      "landing": "09:02:17 UTC: касание около 59,57 с. ш. 55,47 в. д., в глубоком снегу тайги, примерно в 180 км к северу от Перми.",
      "taiga": "Пилоты поисковых вертолётов находят красный купол только через несколько часов. Экипаж проводит две ночи в лесу при минус 5 и холоднее, прежде чем дойти на лыжах до вертолёта.",
      "pathAscent": "опубликованные времена событий; высоты и расстояния между ними приблизительны",
      "pathOrbit": "опубликованная орбита с суточным сносом, торможение в часах и месте, которые наши, и вход с куполом, нарисованные между ними",
      "srcWiki": "Voskhod 2, Wikipedia (времена выхода, орбита, посадка)",
      "srcRocket": "Voskhod (ракета), Wikipedia (времена работы трёх ступеней)",
      "srcGrahn": "Sven Grahn, «The Voskhod 2 mission revisited» (сбой автоматического спуска, вызов на ручной; со ссылкой на дневник генерала Каманина)",
      "srcNssdc": "Voskhod 2, NASA NSSDCA Master Catalog (старт и орбита)"
    },
    "sts-1": {
      "title": "STS-1: первый полёт Columbia",
      "blurb": "Кеннеди, 12 апреля 1981: Джон Янг и Роберт Криппен выводят первый Space Shuttle со стартового комплекса 39A на орбиту и через 54 часа планируют его на сухое озеро Эдвардс.",
      "chPad": "Стартовый комплекс 39A",
      "chAscent": "Старт",
      "chSrb": "Ускорители",
      "chMeco": "Основные двигатели выключены",
      "chOrbit": "Орбита",
      "chHome": "Путь домой",
      "chEntry": "Вход в атмосферу",
      "chLand": "Полоса 23",
      "ready": "T−10 с на стартовом комплексе 39A, Космический центр Кеннеди: Columbia, белый внешний бак и два твердотопливных ускорителя. 12:00:04 UTC 12 апреля 1981 — ровно двадцать лет после Vostok 1. STS-1 и STS-2 летели с баком, выкрашенным в белый.",
      "ignition": "T−6,6 с: зажигаются три основных двигателя, и вся связка качается вперёд, к ногам экипажа, и обратно.",
      "liftoff": "Старт: ускорители вспыхивают, когда связка возвращается к вертикали. Криппен сравнил это с паровой катапультой. Площадка нарисована простой, а огненный ров — наш.",
      "roll": "Отойдя от башни, связка разворачивается на курс 067 градусов и ложится «вниз головой», орбитер под баком, чтобы щадить крылья. (Уже нарисована на курсе.)",
      "maxq": "T+56 с: Max Q, на Mach 1,06 и 29 кПа. Основные двигатели дросселированы до 65 процентов, чтобы пройти этот момент.",
      "srb": "T+2 мин 12 с: ускорители, сработавшие лучше ожиданий, отделяются на 53 км — на 2,8 км выше плана. Они падают в Атлантику на парашютах.",
      "meco": "T+8 мин 34 с: отключение основных двигателей на 118 км.",
      "tank": "Через 18 секунд отделяется внешний бак. Он разрушается в воздухе и падает в Индийский океан.",
      "oms1": "T+10 мин 34 с: первый импульс OMS, 86 секунд, двумя двигателями в хвостовых гондолах орбитера (не нарисован: пламя почти не видно).",
      "oms2": "T+44 мин 2 с: второй импульс, 75 секунд, на вершине подъёма: 246 на 248 км, 40,3 градуса, 89,9 минуты. Часы апогея — из отчёта; путь к нему — наш.",
      "doors": "Створки грузового отсека открываются, чтобы заработали радиаторы — до конца второго витка, иначе экипажу пришлось бы возвращаться. Часы — наши. По телевидению они видят плитки, сорванные с гондол OMS.",
      "oms3": "T+6 ч 20 мин 46 с и 7 ч 05 мин 32 с: два однодвигательных импульса поднимают орбиту до 274 км. Экипаж около 53 часов на орбите испытывает машину.",
      "wake": "День 3: завтрак, укладка, катапультируемые скафандры и створки отсека закрыты к входу. Янг и Криппен пристёгиваются. Их орбита сделала 35 витков.",
      "deorbit": "На 36-м витке над югом Индийского океана — 160-секундный импульс обоих двигателей OMS. Его часы и место — наши, примерно за 55 минут до поля. Янг поднимает нос Columbia в положение входа.",
      "entry": "Граница входа на 120 км, примерно в 8 110 км от поля, на 28 240 км/ч. Угол атаки 40 градусов, пока не минует худший нагрев. Эта реконструкция ставит границу над западной частью Тихого океана; отчёт говорит восточную.",
      "blackout": "Розовое свечение на 100 км; оба опускают забрала. Около 21 минуты без радио, 16 из них из‑за ионизированного воздуха. Большую часть входа ведут компьютеры, с разворотами крена на Mach 18,5 и 9,8.",
      "bigsur": "Побережье Калифорнии у Биг-Сур на Mach 7 и 41 км. Columbia пролетела 583 км поперёк трассы своей орбиты, чтобы выйти к полю, которое нарисовано.",
      "hac": "Янг берёт управление. Развороты на Mach 4,8 и 2,8 сделаны; широкий левый разворот на полосу 23 сухого озера, рядом истребитель сопровождения T-38. Размер разворота — наш.",
      "touch": "T+54 ч 20 мин 53 с, 18:20:57 UTC: основная стойка касается на 339 км/ч — медленнее и примерно на 800 м дальше по полосе, чем планировали, на Эдвардс, полоса 23. Выпуск шасси нарисован за несколько секунд до этого.",
      "stop": "Young: \"This is the world's greatest all-electric flying machine. I'll tell you that. That was super!\" 36 витков, 1 729 348 км, 2 дня 6 часов 20 минут 53 секунды.",
      "pathAscent": "опубликованные времена и высоты событий; расстояния между ними приблизительны",
      "pathOrbit": "опубликованные импульсы и орбиты, соединённые дугами; сход с орбиты, вход и заход нарисованы между ними; выбранные нами часы и места названы в подписях",
      "srcWiki": "STS-1, Wikipedia (времена и высоты событий, орбиты, импульсы, вход и посадка), по документам миссии NASA",
      "srcNssdc": "STS-1 Columbia, NASA NSSDCA Master Catalog (старт и посадка)"
    },
    // 1.7.7: Hubble's deployment and the first Falcon 9 landing, English until a translator has them
    "hubble-deployment": {
      "title": "Hubble отпускают с Discovery",
      "blurb": "STS-31, 25 апреля 1990: манипулятор поднимает космический телескоп Hubble из отсека Discovery, его солнечные батареи разворачиваются (одна из них останавливается), антенны раскладываются, и в 19:38 UTC Стивен Хоули отпускает его.",
      "chBay": "В отсеке",
      "chLift": "Из отсека",
      "chArrays": "Солнечные батареи",
      "chStop": "Одна встала",
      "chAntennas": "Антенны",
      "chSwing": "К точке отделения",
      "chRelease": "Отделение",
      "chAway": "Отход",
      "ready": "Лётные сутки 2, 25 апреля 1990 года, высота 613 км. Грузовой отсек Discovery открыт, и космический телескоп Hubble длиной 13,2 м лежит в своём гнезде. Где шаттл над Землёй и все часы здесь, кроме времени отделения, — наши: источники дают отделение и почти ничего больше.",
      "grapple": "Захват на конце манипулятора смыкает петлю на узле захвата рядом с приводом одной из антенн телескопа. Стивен Хоули управляет манипулятором с задней части лётной палубы. Звенья манипулятора нарисованы как двухзвенная рука, достающая до каждого места; это не телеметрия.",
      "umbilical": "Телескоп переходит на собственное питание, а подача питания от шаттла отключается (NASA). Фиксаторы, державшие его в отсеке, два на бортах и один на полу, — наши по форме и по времени.",
      "unberth": "Манипулятор поднимает телескоп прямо вверх из гнезда. Часы и высота — наши.",
      "arrays": "Солнечные батареи, свёрнутые на барабаны и сложенные вдоль корпуса на время запуска, раскрываются в стороны. Как они были уложены, нарисовано по фотографиям, а не по чертежам. Эти первые батареи, золотисто-жёлтые, заменили в 1993 году.",
      "unroll": "Первая батарея разворачивается вдоль штанг примерно до 7 на 2,5 м. Сколько это заняло, — наше.",
      "stop": "Вторая батарея выходит наполовину и останавливается. Маккэндлесс и Салливан ждут в частично разгерметизированном шлюзе на случай, если для её освобождения понадобится выход в открытый космос. Какая это была батарея, рассказывают по-разному; нарисованная — наша.",
      "wait": "Операторы пробуют снова и снова, а орбита проходит через тень Земли и выходит из неё. Отделение, запланированное на 19-й виток, сдвигается на один виток. Сколько это заняло и когда, — наше.",
      "free": "Последняя попытка с Земли удаётся, и батарея разворачивается до конца; выход в открытый космос не нужен. Время — наше.",
      "antennas": "Две штанги остронаправленных антенн выпрыгивают вниз и в стороны, и их тарелки свободны. Как они были сложены и когда, — наше.",
      "swing": "Манипулятор переносит телескоп вверх, в положение отделения над отсеком. Маршрут — наш.",
      "readyRelease": "Системы наведения Hubble включают и проверяют, пока манипулятор ещё держит телескоп. Каждую систему проверяют до того, как манипулятор отпустит его (NASA).",
      "release": "19:38 UTC, 25 апреля 1990 года, через 31 час 4 минуты после старта: Хоули раскрывает петлю, и Hubble свободен. Jonathan's Space Report даёт 19:38; America Space — 15:37 по восточному времени США.",
      "away": "Телескоп висит там, где его оставили, а Discovery отходит. America Space пишет, что на лётной палубе кричали, ища камеру. Манипулятор отводится.",
      "pulses": "Discovery дважды включает двигатели малой тяги, чтобы немного поднять орбиту, и потому равномерно отстаёт. Времена и размер импульсов — наши.",
      "trail": "Discovery около двух суток держится вблизи Hubble на всякий случай (NASA); по плану он должен был идти следом примерно в 40 морских милях, если с крышкой апертуры возникнут проблемы.",
      "pathOrbit": "орбита высотой 613 км с наклонением 28,45 градуса, как опубликовано; место на ней выбрано нами на солнечной стороне",
      "pathHst": "телескоп от отделения, на той орбите, на которую он был отделён",
      "srcNasa": "STS-31, страница архива Space Shuttle NASA (время старта, орбита)",
      "srcKit": "STS-31 press kit, NASA (план развёртывания, задачи экипажа, 19-й виток, сопровождение)",
      "srcJsr": "Jonathan's Space Report № 36 (отделение в 19:38 UTC, задержка на виток, батарея, которая не раскрывалась)",
      "srcAmerica": "America Space, «Somebody Get a Camera» (батареи, антенны, импульсы двигателей, 15:37 по восточному времени США)"
    },
    "falcon9-og2-2": {
      "title": "Первая посадка Falcon 9",
      "blurb": "Мыс Канаверал, 21 декабря 2015 года: Falcon 9 в 20-м полёте выводит 11 спутников ORBCOMM, а её первая ступень возвращается на Landing Zone 1, первая посадка первой ступени орбитальной ракеты.",
      "chPad": "Стартовый комплекс 40",
      "chAscent": "Старт",
      "chSep": "Выключение и разделение",
      "chReturn": "Возвратный импульс",
      "chEntry": "Путь вниз",
      "chLanding": "Landing Zone 1",
      "ready": "T−10 с, стартовый комплекс 40, мыс Канаверал, 20:29 по восточному времени США, 21 декабря 2015 года: Falcon 9 Full Thrust высотой 70 м в первом полёте, с 11 спутниками ORBCOMM. Ночь; ракета нарисована при свете нашей лампы. SpaceX называет посадку «второстепенной испытательной задачей».",
      "ignition": "T−3 с: запускаются девять двигателей Merlin первой ступени.",
      "liftoff": "Старт в 01:29:00 UTC 22 декабря. Первая ступень — 41 м из 70.",
      "mach1": "T+1:05: Mach 1, по реконструкции трансляции.",
      "maxq": "T+1:13: max Q, момент, когда воздух давит сильнее всего; на это время тягу двигателей снижали.",
      "meco": "T+2:23: выключение главных двигателей на высоте 75 км и скорости 1,67 км/с (реконструкция трансляции; SpaceX планировала T+2:20).",
      "sep": "T+2:25: ступени разделяются. Первая ступень разворачивается хвостом вперёд на холодногазовых двигателях; разворот нарисован длиной около полуминуты, сколько он длился на самом деле, — наше.",
      "s2": "T+2:34: вакуумный двигатель второй ступени зажигается, и она уходит вперёд. Её путь нарисован лишь на небольшом участке и наш.",
      "fairing": "T+2:48: две половины обтекателя шириной 5,2 м сбрасываются.",
      "boostback": "T+3:47: три двигателя первой ступени зажигаются для возвратного импульса, который разворачивает её путь к мысу. Сколько они горят, — наше: на этом рисунке около 35 секунд.",
      "fins": "Четыре решётчатых руля раскрываются, чтобы направлять ступень в воздухе. Когда это произошло, — наше.",
      "coast": "Ступень по инерции проходит верхнюю точку, на этом рисунке около 190 км (наше), и начинает спуск.",
      "entry": "T+8:01: три двигателя снова зажигаются для импульса входа, чтобы замедлить ступень до плотных слоёв воздуха.",
      "entryEnd": "T+8:21: импульс входа окончен. Падая сквозь воздух, ступень управляется рулями.",
      "landingBurn": "T+9:11: один двигатель зажигается для посадочного импульса, который должен остановить ступень на площадке. Он длится 33 секунды.",
      "legs": "Четыре посадочные опоры, сложенные вдоль корпуса на время полёта, раскладываются за несколько секунд до касания. Когда, — наше.",
      "touch": "T+9:44, 01:38:44 UTC: первая ступень стоит на Landing Zone 1, круглой площадке шириной 86 м с крестом, примерно в 9 км к югу от стартовой. До этого ни одна первая ступень орбитальной ракеты не садилась.",
      "sats": "Тем временем вторая ступень выводит 11 спутников, с T+14:26 до T+19:05 (не нарисовано), а затем заново включает двигатель, чтобы показать, что может, для будущего полёта.",
      "pathAscent": "опубликованные времена событий, а также опубликованные высота и скорость при выключении главных двигателей; подъём между ними наш; ракета летела в темноте и нарисована освещённой лампой",
      "pathBooster": "опубликованные времена импульсов и место посадки; дуга, её скорости и длина возвратного импульса рассчитаны нами для материальной точки; нарисовано при свете лампы",
      "pathStage2": "вторая ступень от разделения, продвинутая нами по направлению её полёта; она останавливается там, где кончается рисунок",
      "srcKit": "SpaceX, ORBCOMM-2 Mission press kit, 21 декабря 2015 года (план: времена, импульсы, посадка как второстепенная испытательная задача)",
      "srcRecon": "Spaceflight101, «Reconstruction: Milestone Falcon 9 Flight with eleven OG2 Satellites» (времена событий по трансляции, MECO на 75 км и 1,67 км/с)",
      "srcWiki": "Falcon 9 flight 20, Wikipedia (время старта, полезная нагрузка, повторное включение второй ступени)",
      "srcLz": "Landing Zones 1 and 2, Wikipedia (место и площадки в 282 фута с отметкой X)"
    },
    "demo-saturn": {
      "title": "Saturn V: от запуска двигателей до разделения ступеней",
      "blurb": "Первые три минуты Apollo 11, 16 июля 1969 года, со стартового комплекса 39A.",
      "chIgnition": "Запуск двигателей",
      "chLiftoff": "Старт",
      "chClimb": "Через максимальный напор",
      "chStaging": "Разделение ступеней",
      "ignition": "T−8,9 с: последовательность запуска включает пять двигателей F-1, сначала центральный, затем внешние пары.",
      "holddown": "Удерживающие захваты держат ракету на площадке, пока все пять двигателей не выйдут на полную тягу.",
      "liftoff": "Старт, 13:32:00,6 UTC: пять F-1, около 33 800 кН, поднимают почти 3 000 тонн.",
      "tower": "Отойдя от башни, ракета выходит на азимут полёта, 72 градуса к востоку от севера.",
      "maxq": "На первой минуте проходит скорость звука; затем «max Q» — момент, когда воздух давит сильнее всего: 35 кПа (735 фунтов на квадратный фут).",
      "ceco": "T+135 с: центральный двигатель выключается, чтобы ускорение не превышало 4 g.",
      "staging": "T+161,7 с: внешние двигатели отключаются. На высоте около 67 км ступень S-IC отваливается, включив тормозные ракеты.",
      "sii": "T+163,0 с: загораются пять двигателей J-2 ступени S-II. Водород горит бледным, почти прозрачным пламенем.",
      "interstage": "Межступенчатое кольцо отпадает; в T+197,9 с отстреливается башня аварийного спасения. До орбиты ожидания ещё 8,5 минут.",
      "pathAscent": "времена из отчёта о миссии Apollo 11, высоты между ними приблизительны",
      "sources": "Отчёт о миссии Apollo 11, NASA MSC-00171, 1969 (таблица 3-I, последовательность событий; раздел 7.1, запуск)"
    },
    "vostok-1": {
      "title": "Vostok 1: первый человек в космосе",
      "blurb": "Юрий Гагарин, 12 апреля 1961 года: от Байконура один виток вокруг Земли до поля у Смеловки, по часам миссии, за 108 минут.",
      "chPad": "Гагаринский старт",
      "chAscent": "Подъём",
      "chOrbit": "Один виток",
      "chRetro": "Тормозной импульс",
      "chEntry": "Вход в атмосферу",
      "chEject": "Катапультирование",
      "chLand": "Посадка",
      "ready": "Байконур, площадка 1, 06:07 UTC. Юрий Гагарин, 27 лет, в капсуле на вершине ракеты Р-7.",
      "korolev": "Сергей Королёв по радио: «Предварительная… промежуточная… главная… подъём!»",
      "liftoff": "Старт. Гагарин: «Поехали!»",
      "boosters": "T+119 с: четыре боковых ускорителя выгорают и отпадают.",
      "shroud": "T+156 с: сбрасывается обтекатель над капсулой.",
      "core": "T+300 с: центральная ступень выработана и отпадает; включается последняя ступень.",
      "earth": "Около T+6 мин Гагарин: «Вижу Землю. Видимость хорошая.»",
      "kosberg": "Около T+10 мин последняя ступень выключается. Гагарин: «Косберг сработал!» — по имени конструктора её двигателя.",
      "orbit": "На орбите: 181 на 327 км, наклон 64,95 градуса к экватору, 89,1 минуты на виток. Капсула отделяется от ступени.",
      "retro": "T+1 ч 18 мин, над западным берегом Африки: тормозная ракета работает около 42 секунд. Её время и место опубликованы; её размер здесь подогнан под посадку.",
      "wires": "Приборный отсек должен отделиться через десять секунд после торможения. Его держит пучок проводов; оба кувыркаются вместе в воздух.",
      "entry": "Провода перегорают, и шар поворачивается теплозащитным экраном вперёд. Позже Гагарин сообщал о перегрузке больше 10 g.",
      "eject": "На высоте 7 км люк сбрасывается, и кресло выбрасывает Гагарина. Шар Vostok садился слишком жёстко для человека внутри него.",
      "chutes": "На высоте 2,5 км открывается основной купол капсулы шириной 27 м; собственный купол пилота раскрылся почти сразу. Кресло падает свободно.",
      "landing": "T+1 ч 48 мин: Гагарин приземляется в 26 км к юго-западу от Энгельса Саратовской области, через 108 минут после старта. Источники расходятся в посадке на десять минут.",
      "pathAscent": "подъём — это опубликованные времена событий, соединённые плавными кривыми; высоты и расстояния между ними — наши",
      "pathOrbit": "орбита, торможение и вход в атмосферу — двухтельные дуги, подогнанные под опубликованные времена и поле посадки, а не данные слежения",
      "pathPilot": "спуск под куполом пилота нарисован; ни один источник не даёт расстояния до капсулы",
      "srcWiki": "Википедия, Vostok 1 (времена событий, орбита, цитаты; прочитано 2 ноября 2026)",
      "srcNssdc": "NASA NSSDCA, Vostok 1 (орбита, космический аппарат)"
    },
    "apollo-11": {
      "title": "Apollo 11: на Луну и обратно",
      "blurb": "Стартовый комплекс 39A, 16 июля 1969 года, — Тихий океан 24-го: старт, Луна, База Спокойствия и домой, по часам миссии.",
      "chIgnition": "Запуск двигателей",
      "chLiftoff": "Старт",
      "chStaging": "Разделение ступеней",
      "chParking": "Орбита ожидания",
      "chTli": "Отлёт к Луне",
      "chCoast": "Три дня пути",
      "chLoi": "На орбиту Луны",
      "chUndock": "Eagle отделяется",
      "chDescent": "Спуск с работающим двигателем",
      "chSurface": "База Спокойствия",
      "chAscent": "Обратно вверх",
      "chDock": "Стыковка",
      "chTei": "Домой",
      "chEntry": "Вход в атмосферу",
      "chSplash": "Приводнение",
      "ignition": "T−8,9 с: последовательность запуска включает пять двигателей F-1, сначала центральный, затем внешние пары.",
      "liftoff": "Старт, 13:32:00 UTC: пять F-1, около 33 800 кН, поднимают почти 3 000 тонн.",
      "tower": "Отойдя от башни, ракета выходит на азимут полёта, 72 градуса к востоку от севера.",
      "maxq": "На первой минуте проходит скорость звука; затем «max Q» — момент, когда воздух давит сильнее всего: 35 кПа.",
      "ceco": "T+135 с: центральный двигатель выключается, чтобы ускорение не превышало 4 g.",
      "staging": "T+161,7 с: внешние двигатели отключаются. На высоте около 67 км ступень S-IC отваливается, включив тормозные ракеты.",
      "sii": "T+163,0 с: загораются пять двигателей J-2 ступени S-II. Водород горит бледным, почти прозрачным пламенем.",
      "interstage": "Межступенчатое кольцо отпадает; в T+197,9 с отстреливается башня аварийного спасения.",
      "siicut": "T+9 мин 13 с: S-II выключается и отпадает; загорается S-IVB.",
      "parking": "T+11 мин 52 с: орбита ожидания, высота 185 км. Два с половиной часа проверок, полтора витка вокруг Земли.",
      "tli": "2:44:16: S-IVB снова включается на 5 мин 48 с и разгоняет связку до 10,8 км/с. Цель — Луна.",
      "sla": "3:17: четыре панели вокруг лунного модуля раскрываются. Columbia отделяется, разворачивается и стыкуется носом к носу с Eagle (не нарисовано).",
      "extract": "Около 3:57: Columbia вытаскивает Eagle из S-IVB. Отработавшая ступень остаётся позади.",
      "coast": "Три дня до Луны, 384 000 км, нарисованы примерно в 8 000 раз быстрее настоящей скорости. Аппарат длиной 11 метров, поэтому это точка.",
      "loi": "75:49:50, за Луной, вне радиосвязи: двигатель служебного модуля работает шесть минут, чтобы аппарат был захвачен Луной.",
      "lunarorbit": "Лунная орбита, около 100 км высоты, два часа на виток.",
      "undock": "100:12: Eagle с Армстронгом и Олдрином отделяется от Columbia, где остаётся Коллинз.",
      "pdi": "102:33:05: начинается спуск с работающим двигателем на высоте 15 км и примерно в 500 км до места посадки.",
      "landing": "Компьютер посадил бы аппарат в кратер, усыпанный валунами. Армстронг берёт управление и летит дальше, имея топлива меньше чем на минуту.",
      "landed": "102:45:40, 20:17:40 UTC. “Houston, Tranquility Base here. The Eagle has landed.”",
      "step": "109:24:15, 02:56 UTC 21 июля: Армстронг сходит с лестницы.",
      "smallstep": "“That's one small step for [a] man, one giant leap for mankind.” Армстронг, 109:24:48; запись — NASA.",
      "liftoffe": "124:22: взлётная ступень отрывается от посадочной, которая остаётся на Луне. 17:54 UTC 21 июля.",
      "rendezvous": "Eagle догоняет Columbia с 18 км до 100 км. Манёвры нарисованы как форма, а не как манёвры самой миссии.",
      "docked": "128:03, 21:35 UTC: стыковка. Экипаж и 21,5 кг лунного грунта переходят в другой модуль.",
      "jettison": "130:09: взлётную ступень Eagle отпускают кружить вокруг Луны.",
      "tei": "135:23:42, на обратной стороне: двигатель служебного модуля работает 2 мин 30 с. Домой.",
      "home": "Два с половиной дня обратно, те же 384 000 км.",
      "smsep": "194:49: служебный модуль отсекается, и капсула поворачивается теплозащитным экраном вперёд.",
      "entry": "195:03, граница входа в атмосферу, высота 122 км, скорость 11 км/с. Экран раскаляется; перегрузка до 6 g.",
      "drogue": "Около 195:12: два тормозных парашюта, затем три основных.",
      "mains": "Три основных парашюта шириной 25 м замедляют капсулу примерно до 9 м/с.",
      "splash": "195:18:35, 16:50:35 UTC 24 июля: приводнение в Тихом океане, в 24 км от авианосца USS Hornet (не нарисован). Восемь суток, три часа, 18 минут.",
      "pathAscent": "времена событий из отчёта о миссии, высоты и расстояния между ними приблизительны",
      "pathTrip": "восстановлено по временам событий из Flight Journal как двухтельные дуги: коника туда, окружность вокруг Луны, коника домой; не данные слежения",
      "pathLm": "спуск нарисован от Базы Спокойствия назад, а встреча — это форма; времена событий — миссии",
      "srcReport": "Отчёт о миссии Apollo 11, NASA MSC-00171, 1969 (времена событий, запуск, посадка)",
      "srcJournal": "Apollo 11 Flight Journal, NASA (времена событий с точностью до секунды)",
      "srcClip": "Первые слова Армстронга на Луне: запись NASA, общественное достояние, из Wikimedia Commons",
      "srcLanding": "Сообщение о посадке: запись NASA, общественное достояние, из Wikimedia Commons"
    },
    "artemis-ii": {
      "title": "Artemis II: вокруг Луны",
      "blurb": "Стартовый комплекс 39B, 1 апреля 2026 года, — Тихий океан у Сан-Диего 10-го: четверо людей облетают обратную сторону Луны, по часам миссии.",
      "chPad": "Площадка 39B",
      "chLiftoff": "Старт",
      "chStaging": "Ускорители отпадают",
      "chOrbit": "Высокая околоземная орбита",
      "chTli": "Отлёт к Луне",
      "chMoon": "Обратная сторона",
      "chHome": "Возвращение домой",
      "chEntry": "Вход в атмосферу",
      "chSplash": "Приводнение",
      "ready": "Стартовый комплекс 39B, Космический центр Кеннеди, 1 апреля 2026 года. Уайсмен, Гловер, Кох и Хансен на борту Orion, на вершине Space Launch System.",
      "cored": "T−6,4 с: запускаются четыре двигателя RS-25 центральной ступени. Выполнено по плану.",
      "liftoff": "Старт, 22:35:12 UTC (18:35 по восточному времени США): два пятисекционных ускорителя включаются в нулевую секунду. Выполнено.",
      "srb": "Около T+2 мин: ускорители выгорают и отделяются на высоте 48 км при скорости 5 000 км/ч. Выполнено; они падают в Атлантику.",
      "las": "По плану, T+3 мин 22 с: башня аварийного спасения отстреливается. В отчётах о полёте этой секунды нет; она взята из лётного плана.",
      "meco": "По плану, T+8 мин: центральная ступень выключается на суборбитальной дуге с апогеем около 2 300 км. Время из лётного плана.",
      "coresep": "Центральная ступень отделяется и падает на разрушительный вход над Тихим океаном примерно через два часа после старта. Выполнено.",
      "prb": "Около T+50 мин, на вершине дуги: верхняя ступень работает, чтобы поднять низшую точку орбиты за пределы атмосферы. Выполнено, секунда не опубликована.",
      "arb": "Часом позже, в низшей точке: 15-минутное включение поднимает дальнюю сторону орбиты до 70 000 км, виток почти в сутки. Выполнено.",
      "fairings": "По плану: три панели вокруг служебного модуля отстреливаются; четыре солнечные батареи раскрываются. Время из лётного плана, здесь нарисованы раскрытыми.",
      "arrays": "Четыре батареи Orion раскрыты: они будут давать ему энергию десять суток.",
      "sep": "По плану: Orion отходит от верхней ступени; затем Гловер около 70 минут ведёт его вручную рядом со ступенью. Время отделения не опубликовано.",
      "tli": "Лётные сутки 2, примерно через 25 часов: главный двигатель служебного модуля работает 5 мин 49 с, курс — на Луну. Выполнено; показанная минута — из лётного плана.",
      "outbound": "Четыре дня в пути. Выполнена одна коррекция на пути туда, 17,5 с в лётные сутки 5; она слишком мала, чтобы её нарисовать.",
      "record": "17:56 UTC 6 апреля: Orion проходит рекорд расстояния Apollo 13 1970 года, 248 655 миль от Земли. Выполнено.",
      "moon": "Лётные сутки 6: Orion входит в сферу влияния Луны. На орбиту он не выйдет: он облетит обратную сторону и вернётся падением.",
      "los": "22:46 UTC: за Луной, без связи 38 минут. Выполнено.",
      "closest": "Наибольшее сближение, 23:00 UTC 6 апреля: 6 545 км над обратной стороной Луны. Выполнено.",
      "far": "23:02 UTC: дальше всего от Земли, 406 771 км. Выполнено.",
      "aos": "23:24 UTC: связь снова есть, из-за Луны. Выполнено.",
      "home": "Четыре дня домой. Выполнены три коррекции на пути назад, по 15, 9 и 8 секунд; они слишком малы, чтобы их нарисовать.",
      "esmsep": "По плану: служебный модуль отделяется примерно за 20 минут до входа. Время отделения не опубликовано; нарисовано время из лётного плана.",
      "entry": "Граница входа в атмосферу, по плану примерно за 13 минут до приводнения: высота 122 км, скорость 11 км/с, теплозащитный экран раскалён. Вместо запланированного входа с «отскоком» выполнен более крутой прямой вход. Выполнено.",
      "drogue": "Тормозные парашюты, затем вытяжные и три основных купола шириной 35 м. Выполнено; времена — из лётного плана.",
      "mains": "Три основных парашюта опускают капсулу к морю.",
      "splash": "Приводнение, 00:07:27 UTC 11 апреля (17:07 по тихоокеанскому времени, 10 апреля), 32,3° с. ш. 117,8° з. д., к юго-западу от Сан-Диего; USS John P. Murtha подбирает экипаж (корабль не нарисован). Девять суток, один час, 32 минуты. Выполнено.",
      "pathAscent": "времена событий из лётного плана, высоты и расстояния между ними — наши; старт и отделение ускорителей выполнены",
      "pathTrip": "восстановлено по выполненной орбите, наибольшему сближению и приводнению как двухтельные дуги и гипербола вокруг Луны; не данные слежения",
      "srcWiki": "Википедия, Artemis II (что было выполнено, с временами и расстояниями; прочитано 2 ноября 2026)",
      "srcNasa": "NASA, Artemis II (лётный план; модель ракеты и капсулы: NASA 3D Resources)"
    }
  }
};

// b200-f2-worlds: begin (forge #144, #145, #148) -- the Size and Distance sliders, the cutaways and the heliosphere (copy/en.later.js orrery, cutaway, helio). Machine-drafted like the rest of this file, not read by a native speaker.
Object.assign(COPY, {
  // forge #572 (Name the stars in your photo): begin
  "skyPhoto": {
    "pick": "Выбрать фото",
    "drop": "или перетащите его сюда",
    "private": "Ваше фото читается на этом устройстве и никуда не загружается. Ничего из него не сохраняется и не отправляется.",
    "loading": "Читаем фото…",
    "notImage": "Этот файл — не изображение, которое может открыть этот браузер.",
    "tooBig": "Фото показано в размере {w} × {h} пикселей: достаточно, чтобы назвать звёзды, и не слишком много для этого устройства.",
    "another": "Другое фото",
    "modeLabel": "Как совместить",
    "modeStars": "Две звезды",
    "modeRough": "Время и направление",
    "howStars": "Нажмите на знакомую звезду на фото и выберите, какая это. Две звезды совмещают небо, третья проверяет.",
    "howRough": "Укажите, когда, где и куда смотрела камера, — получится первое, примерное небо. Потом закрепите его двумя звёздами.",
    "tapStar": "Нажмите на звезду {n} на фото",
    "whichStar": "Какая это звезда?",
    "allStars": "Все яркие звёзды",
    "starMark": "Звезда {n}: {name}",
    "undo": "Убрать последнюю звезду",
    "aligned": "Совмещено по {count} звёздам: фото охватывает {w}° в ширину.",
    "alignedTwo": "Совмещено по двум звёздам. Добавьте третью, чтобы проверить.",
    "fit": "Звёзды в среднем в {px} пикселях от своих мест.",
    "fitPoor": "Звёзды промахиваются мимо своих мест в среднем на {px} пикселей: широкоугольный объектив или «рыбий глаз» искривляет небо, или звезда названа неверно.",
    "mirrored": "Это фото зеркальное, как снимает фронтальная камера. Оно так и прочитано.",
    "snap": "Притянуть к звёздам на фото",
    "snapped": "Притянуто к {count} звёздам, найденным на фото.",
    "snapNone": "Ни одна звезда не выделялась достаточно чётко, чтобы к ней притянуть. Названные вами звёзды остаются в силе.",
    "when": "Когда снято",
    "whenNote": "В часовом поясе этого устройства.",
    "whenFromPhoto": "Прочитано из фото, на этом устройстве.",
    "whenNone": "Без времени нет планет и Луны: они движутся относительно звёзд.",
    "where": "Где снято",
    "whereNone": "Где-то на Земле",
    "whereNote": "Достаточно ближайшего города. Без него Луна может сместиться до градуса.",
    "facing": "Камера смотрела на",
    "height": "Высота над горизонтом",
    "heightValue": "{n}°",
    "field": "Ширина фото",
    "fieldValue": "{n}°",
    "fieldNote": "Основная камера телефона охватывает около 65°, её зум — от 25 до 35°.",
    "drawRough": "Нарисовать небо",
    "roughDone": "Примерное небо по времени и направлению. Нажмите на две звезды, чтобы закрепить его.",
    "roughNeeds": "Сначала выберите время и место.",
    "compass": {
      "n": "С",
      "ne": "СВ",
      "e": "В",
      "se": "ЮВ",
      "s": "Ю",
      "sw": "ЮЗ",
      "w": "З",
      "nw": "СЗ"
    },
    "show": "Показать",
    "showLines": "Линии созвездий",
    "showNames": "Названия созвездий",
    "showStars": "Названия звёзд",
    "showBodies": "Планеты и Луна",
    "save": "Сохранить изображение",
    "saved": "Сохранено как {file}.",
    "saveFailed": "Не удалось создать изображение на этом устройстве.",
    "credit": "Звёзды и созвездия подписаны Space Radar, spaceradar.ai/sky-photo",
    "creditData": "Звёзды: HYG и d3-celestial. Планеты: Astronomy Engine.",
    "canvasLabel": "Ваше фото с подписанными звёздами",
    "planetsFailed": "Не удалось рассчитать планеты здесь.",
    "bodies": {
      "moon": "Луна",
      "mercury": "Меркурий",
      "venus": "Венера",
      "mars": "Марс",
      "jupiter": "Юпитер",
      "saturn": "Сатурн",
      "uranus": "Уран",
      "neptune": "Нептун"
    }
  },
  // forge #572: end
  "orrery": {
    "title": "Размер и расстояние",
    "size": "Увеличение",
    "sizeTrue": "нет",
    "sizeValue": "×{n}",
    "sizeTitle": "Насколько ещё крупнее рисуются миры сверх точек, которые и так больше, чем на самом деле: от нуля до ×{max}",
    "dist": "Расстояние",
    "distTrue": "реальное",
    "distLog": "логарифмическое",
    "distSome": "{p}% пути к логарифмическому",
    "distTitle": "Насколько сжаты расстояния от Солнца: от реальных до логарифмических. Направления остаются измеренными.",
    "presets": "Готовые виды",
    "presetTrue": "Реальный масштаб",
    "presetTrueTitle": "Каждый мир в реальном размере и на реальном расстоянии",
    "presetClass": "Для класса",
    "presetClassTitle": "Миры ×{n} и логарифмические расстояния, как в механической модели Солнечной системы",
    "held": "Во время путешествия всё рисуется в реальном масштабе. Ползунки вернутся, когда оно закончится.",
    "note": "Положение каждого мира на небе всегда измерено. Значок показывает, во сколько раз он нарисован крупнее.",
    "noteSize": "{name}: размер на рисунке ×{n} от реального (ползунок «Размер»).",
    "noteDist": "Расстояние от Солнца на рисунке: {drawn} а. е., на самом деле {au} а. е.; направление реальное (ползунок «Расстояние»).",
    "noteMoon": "Расстояние до планеты ({parent}) на рисунке в {n} раз больше реального; направление реальное, а спутник остаётся снаружи увеличенной планеты.",
    "noteSun": "Солнце нарисовано в {n} раз крупнее, чем на самом деле (ползунок «Размер»), и отодвинуто от Меркурия.",
    "badgeSun": "Солнце ×{n}",
    "badgeLog": "лог. расстояния",
    "badgeSome": "расстояния на {p}% к лог.",
    "badgeJoin": " · ",
    "badgeTitle": "Этот вид задают ползунки «Размер» и «Расстояние» на вкладке «Планеты»."
  },
  "cutaway": {
    "button": "Заглянуть внутрь",
    "buttonTitle": "Показать слои внутри: {name} — на глубинах, которые дают измерения",
    "title": "Внутри: {name}",
    "close": "Закрыть разрез",
    "model": "Слои по модели: {model}.",
    "source": "Источник",
    "layers": "Слои, от поверхности вглубь",
    "depthRange": "{top}–{bottom} км",
    "toCentre": "от {top} км до центра",
    "cls": {
      "measured": "измерено",
      "modelled": "смоделировано",
      "inferred": "выведено"
    },
    "clsTitle": "{cls}: {source}",
    "probe": "Глубина",
    "probeTitle": "Сдвигайте от поверхности к центру",
    "depth": "глубина {km} км",
    "atCentre": "центр",
    "layer": "Слой",
    "pressure": "Давление",
    "temperature": "Температура",
    "density": "Плотность",
    "valueCls": "{value} ({cls})",
    "note": "Глубины взяты из источников, цвета выбраны. Между верхом и низом слоя зонд показывает промежуточные значения.",
    "unknown": "Разреза этого мира пока нет.",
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
      "mantle": "Мантия",
      "upper-mantle": "Верхняя мантия",
      "lower-mantle": "Нижняя мантия",
      "outer-core": "Жидкое внешнее ядро",
      "inner-core": "Твёрдое внутреннее ядро",
      "liquid-core": "Жидкое ядро",
      "iron-core": "Железное ядро",
      "molten-silicate": "Слой расплавленных пород",
      "partial-melt": "Частично расплавленный слой",
      "ice-shell": "Ледяная оболочка",
      "ocean": "Океан",
      "hp-ice": "Лёд высокого давления",
      "rock-mantle": "Каменная мантия",
      "rock-core": "Каменное ядро",
      "hydrated-core": "Ядро из камня и льда",
      "molecular": "Водород и гелий",
      "metallic": "Металлический водород",
      "dilute-core": "Размытое ядро",
      "ice-mantle": "Вода, аммиак и метан",
      "convective": "Конвективная зона",
      "radiative": "Зона лучистого переноса",
      "solar-core": "Ядро"
    }
  },
  "helio": {
    "chip": "Гелиосфера · смоделировано",
    "chipTitle": "По каким данным нарисован пузырь вокруг Солнечной системы",
    "legendTitle": "Гелиосфера",
    "rowTs": "Ударная волна торможения: здесь солнечный ветер замедляется ниже скорости звука. Форма смоделирована через два пересечения: Voyager 1 на {a} а. е., Voyager 2 на {b} а. е. (измерено).",
    "rowHp": "Гелиопауза: здесь ветер Солнца встречает межзвёздный газ. Форма смоделирована (Parker 1961) через пересечения: Voyager 1 на {a} а. е., Voyager 2 на {b} а. е. (измерено).",
    "rowBow": "Головная волна: здесь межзвёздный газ скапливается впереди. Иллюстративно: вдвое дальше гелиопаузы (McComas et al. 2012).",
    "rowRibbon": "Лента IBEX — яркая полоса, которую IBEX измерил на небе (Funsten et al. 2013). Расстояние до неё не измерено: она нарисована на {au} а. е.",
    "rowMotion": "Путь Солнца сквозь местный межзвёздный газ, {v} км/с (IBEX, McComas et al. 2015). Стрелка показывает путь за {years} л., {au} а. е.",
    "sources": "Места пересечений — по траекториям Voyager из JPL Horizons на даты пересечений по данным NASA. Формы: Parker 1961, Wilkin 1996, по Izmodenov & Alexashov 2015 и Opher et al. 2015.",
    "crossing": "{craft}: {surface}, {au} а. е., {date}",
    "motion": "Путь Солнца, {v} км/с",
    "craft": {
      "deep-voyager-1": "Voyager 1",
      "deep-voyager-2": "Voyager 2"
    },
    "surface": {
      "ts": "ударная волна торможения",
      "hp": "гелиопауза"
    },
    "surfaceLabel": {
      "ts": "Ударная волна торможения (смоделировано)",
      "hp": "Гелиопауза (смоделировано)",
      "bow": "Головная волна (иллюстративно)",
      "ribbon": "Лента IBEX (измерено на небе)"
    },
    "date": "{d} {m} {y}",
    "months": [
      "янв",
      "фев",
      "мар",
      "апр",
      "май",
      "июн",
      "июл",
      "авг",
      "сен",
      "окт",
      "ноя",
      "дек"
    ]
  }
});
// b200-f2-worlds: end

// 2.0.x (internal #300, #302, #303): the glossary's star and deep-sky words (glossaryMore), the paragraphs of the Sun, Moon and planets, and the planets' lead lines. ru: machine-drafted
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
      "black hole": "Место, где тяготение так сильно, что ничто, даже свет, не может выбраться. Это не дыра, а много вещества, сжатого в малом объёме.",
      "neutron star": "То, что может остаться от массивной звезды после её гибели: больше массы Солнца, сжатой в шар размером примерно с город.",
      "pulsar": "Нейтронная звезда, которая быстро вращается и посылает лучи, как маяк. Мы видим вспышку каждый раз, когда луч проходит по нам.",
      "white dwarf": "Горячее ядро, которое остаётся, когда звезда вроде Солнца сбросила внешние слои. Оно примерно с Землю размером, нового тепла не даёт и медленно остывает.",
      "brown dwarf": "Объект, слишком большой для планеты и слишком маленький, чтобы светить как звезда: примерно от 13 до 80 масс Юпитера. Видимого света он почти не даёт.",
      "nebula": "Облако газа и пыли в космосе. Одни светятся, другие закрывают звёзды позади себя, а в некоторых рождаются новые звёзды.",
      "galaxy": "Огромная семья звёзд, газа и пыли, которую держит вместе тяготение. Наш Млечный Путь — спираль около 100 000 световых лет в поперечнике.",
      "globular cluster": "Шар из десятков тысяч или миллионов звёзд, тесно собранных тяготением; к центру он плотнее.",
      "habitable zone": "Диапазон расстояний от звезды, где на поверхности планеты может быть жидкая вода. Это говорит, что жизнь там возможна, а не что она там есть.",
      "exoplanet": "Планета, которая обращается вокруг другой звезды, не Солнца.",
      "redshift": "Свет, растянутый до более длинных, красных волн, потому что его источник удаляется или пространство растянулось по пути. Чем больше красное смещение далёкой галактики, тем она дальше.",
      "supernova": "Взрыв звезды в конце её жизни или белого карлика. Несколько недель он может светить так же ярко, как целая галактика.",
      "light curve": "График того, как меняется яркость со временем. Пульсация или провал на нём могут показать звезду, которая то раздувается, то сжимается, или что-то, проходящее перед ней."
    },
    "worldAbout": {
      "about": {
        "sun": "Солнце — звезда: шар из очень горячего светящегося газа, в основном водорода и гелия, возрастом около 4,5 млрд лет. Оно примерно в 100 раз шире Земли. В его ядре около 15 млн градусов Цельсия — достаточно горячо для термоядерного синтеза, а вышедшая наружу энергия нужна почти всей жизни на Земле. Его притяжение удерживает всю Солнечную систему.",
        "moon": "Луна — единственный естественный спутник Земли, меньше трети её ширины. Это каменный шар в кратерах, в среднем примерно в 384 000 км от нас. Вокруг Земли она обходит примерно за 27 суток и за то же время делает один оборот, поэтому мы всегда видим одну и ту же сторону. Тёмные пятна — равнины из старой лавы. Это единственный мир за пределами Земли, где пока побывали люди.",
        "mercury": "Меркурий — самая маленькая планета и самая близкая к Солнцу, лишь немного больше Луны. Его каменистая поверхность покрыта кратерами. Воздуха, чтобы удерживать тепло, почти нет, поэтому температура меняется примерно от 430 °C днём до минус 180 °C ночью. Вокруг Солнца он обходит за 88 суток, быстрее любой другой планеты.",
        "venus": "Венера почти с Землю размером: 12 104 км в поперечнике против 12 742. Её плотный воздух — в основном углекислый газ, с облаками из серной кислоты, и он удерживает тепло. Поверхность нагрета примерно до 464 °C, жарче, чем на Меркурии, и достаточно, чтобы расплавить свинец, а воздух давит на неё примерно в 92 раза сильнее, чем на Земле. Венера вращается медленно и в обратную сторону: один оборот занимает 243 земных суток, дольше, чем её год — 225.",
        "earth": "Земля — единственное известное нам место, где есть живые существа. Это единственная планета с жидкой водой на поверхности, и большую её часть покрывает океан. Один оборот занимает 23,9 часа, а один виток вокруг Солнца — 365,25 суток, поэтому раз в четыре года мы добавляем лишний день. Свет Солнца идёт сюда около восьми минут.",
        "mars": "Марс — холодная пыльная пустыня, примерно вдвое уже Земли. Железо в его камнях и пыли заржавело, поэтому планета выглядит красной. Здесь самый большой вулкан Солнечной системы, гора Олимп, и система каньонов, долины Маринера, которая больше чем в десять раз длиннее и шире Большого каньона. Когда-то там текли реки и лежали озёра; теперь воздух разрежен, а вода — это лёд или очень солёная вода.",
        "jupiter": "Юпитер — самая большая планета: в 11 раз шире Земли, внутри поместилось бы около тысячи Земель. Он состоит в основном из водорода и гелия, твёрдой поверхности, на которую можно встать, у него нет. Его полосы — холодные ветреные облака из аммиака и воды. Большое красное пятно — буря шире Земли, за которой люди наблюдают больше 300 лет. Один оборот занимает всего 9,9 часа — самые короткие сутки среди планет.",
        "saturn": "Сатурн — шар из водорода и гелия, в 9 раз шире Земли. Его кольца — миллиарды кусков льда и камня, от пылинок до глыб размером с дом. Они тянутся примерно на 282 000 км, но обычно всего около 10 метров толщиной. Сатурн — единственная планета менее плотная, чем вода, так что в достаточно большой ванне он бы плавал.",
        "uranus": "Уран — ледяной гигант, вчетверо шире Земли, открытый в 1781 году Уильямом Гершелем с помощью телескопа. Большая его часть — горячая плотная жидкость из воды, метана и аммиака. Метан в воздухе поглощает красный свет, поэтому планета сине-зелёная. Она наклонена примерно на 98 градусов и катится вокруг Солнца на боку, а на каждом полюсе тёмная зима длится около 21 года.",
        "neptune": "Нептун — ледяной гигант, вчетверо шире Земли, и единственная планета, которую нельзя увидеть невооружённым глазом. Полдень там тусклый, как наши сумерки. Один год длится около 165 земных лет. Его открыли в 1846 году сначала на бумаге: Урбен Леверье рассчитал, где он должен быть, по странному движению Урана, и Иоганн Галле увидел его в первую же ночь поисков."
      },
      "source": "NASA Science, {page} (science.nasa.gov/{path}/), прочитано 15 ноября 2026 г."
    },
    "templates": {
      "world": {
        "what": {
          "earth": "третья планета от Солнца, единственный известный нам мир с жизнью",
          "mercury": "самая маленькая планета и самая близкая к Солнцу",
          "venus": "вторая планета от Солнца, почти такая же по размеру, как Земля",
          "mars": "четвёртая планета от Солнца, холодный пустынный мир",
          "jupiter": "пятая планета от Солнца и самая большая из всех",
          "saturn": "шестая планета от Солнца, известная своими кольцами",
          "uranus": "седьмая планета от Солнца, наклонённая на бок",
          "neptune": "восьмая планета от Солнца и самая далёкая"
        }
      }
    }
  });
}

export const GLOSSARY = {
  "orbit": "Путь вокруг чего-то, который держит тяготение. Если вы летите вбок достаточно быстро, вы всё время падаете мимо Земли, а не на неё.",
  "low Earth orbit": "Людный слой примерно от 200 до 2000 км над землёй. Здесь станция, большинство спутников и большая часть мусора.",
  "geostationary": "Орбита на высоте 35 786 км, где один виток длится столько же, сколько один оборот Земли, — 23 часа 56 минут. Поэтому спутник словно висит над одной точкой.",
  "polar orbit": "Орбита над полюсами. Земля поворачивается под ней, и спутник со временем увидит каждую её часть.",
  "elements": "Шесть чисел и дата, которые описывают орбиту. Подставьте их в нужную математику — и получите положение.",
  "epoch": "Момент, для которого верны элементы орбиты. Чем дальше от него, тем менее точен ответ.",
  "apogee": "Самая высокая точка орбиты вокруг Земли.",
  "perigee": "Самая низкая точка орбиты вокруг Земли.",
  "perihelion": "Точка, где тело, обращающееся вокруг Солнца, подходит к нему ближе всего.",
  "inclination": "Насколько орбита наклонена к экватору. Девяносто градусов — над полюсами.",
  "propagated": "Рассчитано вперёд от более старого измерения. Это не свежее наблюдение, и оно со временем уходит.",
  "lunar distance": "Расстояние от Земли до Луны, около 384 000 км. Удобная линейка для пролётов астероидов.",
  "astronomical unit": "Расстояние от Земли до Солнца, около 150 миллионов км.",
  "light-time": "Сколько времени свет идёт через расстояние. Столько же идёт и радиосообщение.",
  "light-year": "Расстояние, которое свет проходит за один юлианский год, около 9,46 триллиона км. Линейка для промежутков между звёздами.",
  "magnitude": "Насколько ярким что-то кажется. Шкала идёт наоборот: чем меньше число, тем ярче.",
  "azimuth": "Направление по компасу в градусах. Ноль — север, 90 — восток.",
  "elevation": "Насколько высоко что-то над горизонтом, в градусах. Девяносто — прямо вверх.",
  "terminator": "Линия между днём и ночью на небесном теле.",
  "twilight": "Время после заката, когда небо ещё не совсем тёмное. Тогда проще всего увидеть спутники.",
  "sunlit": "Ещё ловит солнечный свет, хотя земля внизу уже тёмная. Именно поэтому спутник виден.",
  "radiant": "Точка на небе, откуда будто бы вылетают метеоры потока.",
  "ZHR": "Примерно сколько метеоров в час вы увидели бы под идеально тёмным небом при радианте над головой. Обычно видно меньше.",
  "close approach": "Когда астероид проходит недалеко от Земли. «Недалеко» в астрономии обычно значит дальше, чем Луна.",
  "near-Earth object": "Астероид или комета, орбита которых подходит близко к орбите Земли.",
  "reentry": "Когда что-то падает обратно в атмосферу. Большая часть сгорает по дороге вниз.",
  "debris": "Неработающие спутники, отработавшие ступени ракет и обломки. Отслеживаются десятки тысяч кусков.",
  "constellation": "Узор из звёзд, которому люди дали имя давным-давно. Звёзды одного созвездия обычно далеко друг от друга.",
  "L1": "Точка равновесия между Землёй и Солнцем, примерно в 1,5 миллиона км в сторону Солнца. Хороша, чтобы наблюдать за Солнцем.",
  "L2": "Точка равновесия в 1,5 миллиона км от Земли, с противоположной от Солнца стороны, где телескоп может держать Землю и Солнце у себя за спиной и оставаться холодным.",
  "transit": "Когда одно тело проходит перед другим, если смотреть оттуда, где вы стоите.",
  "conjunction": "Когда два объекта кажутся на небе близкими. В пространстве они не близко.",
  "ephemeris": "Таблица того, где что-то будет, рассчитанная заранее.",
  "umbra": "Тёмная середина тени, где свет перекрыт полностью. В тени Луны Солнце исчезает.",
  "penumbra": "Более светлая внешняя часть тени, где перекрыта лишь часть света. Луна в полутени Земли лишь немного тускнеет.",
  "totality": "Минуты полного затмения, когда Солнце закрыто целиком. Небо темнеет настолько, что видны звёзды.",
  "annular": "Кольцеобразное. При кольцеобразном затмении Луна слишком далеко, чтобы закрыть всё Солнце, и вокруг неё остаётся яркое кольцо."
};

// b200-f1-find: begin -- Find, the owners, the clouds and the date field (copy/en.find.js, forge #150, #152, #153, #154), machine-drafted
COPY.timePill.dateJump = "Перейти к дате (UTC)";
Object.assign(COPY, {
  "findEntry": {
    "title": "Поиск",
    "property": "Поиск по свойствам",
    "countries": "Спутники по странам",
    "operators": "По операторам",
    "clouds": "Облака обломков",
    "chartOurs": "Наши планеты рядом"
  },
  "find": {
    "title": "Поиск",
    "label": "Поиск по свойствам, по стране и по облаку обломков",
    "tabs": {
      "property": "Свойства",
      "country": "По странам",
      "clouds": "Обломки и группировки"
    },
    "kindsLabel": "Что искать",
    "kinds": {
      "stars": "Звёзды",
      "exoplanets": "Планеты других звёзд",
      "satellites": "Спутники и ступени ракет",
      "comets": "Кометы"
    },
    "presetsLabel": "Вопросы",
    "refine": "Уточнить",
    "presets": {
      "rockyHz50": "Каменистые планеты в обитаемой зоне ближе 50 световых лет",
      "nearStars": "Звёзды ближе 20 световых лет",
      "temperate": "Планеты примерно такие же тёплые, как Земля",
      "hotJupiters": "Горячие гиганты",
      "cometsSoon": "Кометы, ближе всего подходящие к Солнцу до 2030 года",
      "geo": "Работающие спутники на геостационарной орбите",
      "low": "Работающие спутники ниже 400 км"
    },
    "fields": {
      "within": "Ближе (световых лет)",
      "fromHere": "Считать от камеры, а не от Солнца",
      "radius": "Радиус (Земли)",
      "mass": "Масса (Земли)",
      "teq": "Температура (К)",
      "insol": "Свет звезды (Земля = 1)",
      "height": "Высота (км)",
      "year": "Запуск (год)",
      "perihelion": "Ближе всего к Солнцу (год)",
      "from": "от",
      "to": "до",
      "zone": "В обитаемой зоне",
      "zoneWide": "В ней или на её краю",
      "rocky": "Каменистая",
      "working": "Только работающие",
      "owner": "Владелец",
      "operator": "Оператор",
      "any": "Любой",
      "range": "{label}: {word}"
    },
    "columns": {
      "name": "Название",
      "dist": "Расстояние (св. л.)",
      "radius": "Радиус (Земли)",
      "teq": "Темп. (К)",
      "insol": "Свет",
      "zone": "Зона",
      "spect": "Класс",
      "mag": "Звёздная величина",
      "owner": "Владелец",
      "height": "Высота (км)",
      "year": "Запуск",
      "perihelion": "Перигелий",
      "qAu": "Ближе всего (а. е.)"
    },
    "zones": {
      "inside": "внутри",
      "edge": "край",
      "hotter": "слишком жарко",
      "colder": "слишком холодно"
    },
    "sortTitle": "Сортировать по: {col}",
    "tableLabel": "Что подходит, по строке на каждый: нажмите на строку, чтобы туда перелететь",
    "status": "Найдено: {n}",
    "statusSome": "Найдено: {n}; показаны первые {shown}",
    "none": "Ничего не подходит. Расширьте диапазон или снимите флажок.",
    "looking": "Ищем…",
    "loading": "Загружаем, где искать…",
    "failed": "Поиск не выполнился. Попробуйте чуть позже.",
    "rowTitle": "Перейти к: {name}",
    "noRecord": "Не нарисовано на карте",
    "modelled": "Рассчитано через оценку массы звезды: модель",
    "copyLink": "Скопировать ссылку на этот вопрос",
    "copied": "Ссылка скопирована",
    "honesty": {
      "stars": "Звёзды с именами из HYG v4.4, 3 390 штук, на измеренных расстояниях. Измерено.",
      "exoplanets": "Радиус, масса, период и звезда: измерены, NASA Exoplanet Archive. Размер орбиты, свет звезды, температура и зона: рассчитаны; отмечены *, где масса звезды оценена по её светимости, модель. Каменистая: не больше 1,6 радиуса Земли или 3 масс Земли, если радиус неизвестен (Rogers 2015).",
      "satellites": "Каталог CelesTrak, прочитан {date}. Высота: среднее высшей и низшей точек орбиты. Измерено.",
      "comets": "Даты перигелия из Small-Body Database JPL. Рассчитаны по измеренным орбитам."
    },
    "chart": {
      "open": "Рядом",
      "openTitle": "Планеты {host} рядом, в масштабе",
      "title": "{host}, в масштабе",
      "ours": "Солнечная система",
      "label": "Планеты {host} рядом в настоящих размерах, по порядку от звезды",
      "note": "Один масштаб для всех планет; промежутки не расстояния. Планета без измеренного радиуса нарисована пунктиром, средним размером.",
      "close": "Закрыть схему"
    },
    "pill": "{name}: подсвечено {n}",
    "pillClear": "Убрать подсветку"
  },
  "owners": {
    "modesLabel": "Группировать",
    "modes": {
      "countries": "Страны",
      "operators": "Операторы",
      "points": "Точки Лагранжа",
      "nopath": "Без открытой траектории"
    },
    "reading": "Читаем каталог CelesTrak (7 МБ)…",
    "failed": "Каталог не загрузился.",
    "retry": "Попробовать снова",
    "lead": "У {n} владельцев есть что-то на орбите: {total} отслеживаемых объектов.",
    "row": "{n} на орбите",
    "rowSub": "{working} работают · {debris} обломков",
    "rowTitle": "Подсветить, что {name} держит на орбите",
    "joint": "{a} и {b}",
    "ussr": "Каталог считает Советский Союз и Россию одним владельцем.",
    "unknown": "Пока неизвестно",
    "byName": "по названию",
    "byNameTitle": "Посчитано по названиям его спутников в каталоге",
    "kinds": "Работают: {working}, не работают: {dead}, ступеней ракет: {rocket}, обломков: {debris}.",
    "lit": "Из них на карте нарисовано и подсвечено: {n}.",
    "litNone": "Ни один из них не нарисован на карте.",
    "show": "Подсветить",
    "clear": "Убрать",
    "page": "Страница: {name}",
    "noPathTitle": "Без открытой траектории: {n}",
    "noPathNone": "У всех его аппаратов на орбите есть открытая траектория.",
    "why": {
      "no-elements": "Нет открытой орбиты: в каталоге он есть, но элементы орбиты не публикуются",
      "deep-space": "За пределами околоземной орбиты, и траектории для него здесь нет",
      "deep-drawn": "За пределами околоземной орбиты: нарисован по траектории JPL"
    },
    "points": {
      "sel1": "Солнце–Земля L1",
      "sel2": "Солнце–Земля L2",
      "eml2": "Земля–Луна L2",
      "sel1Why": "1,5 млн км в сторону Солнца: вид на Солнце, которое никогда не заходит.",
      "sel2Why": "1,5 млн км в сторону от Солнца: холодно и темно, место для телескопов.",
      "eml2Why": "За обратной стороной Луны: ретранслятор, который видит и обратную сторону, и Землю.",
      "empty": "Сейчас здесь ничего нет."
    },
    "nopathLead": "Аппаратов на орбите без открытой траектории: {n}. Сначала самые новые:",
    "source": "Каталог спутников CelesTrak, прочитан {date}: измерено. Флаги: Wikimedia Commons, общественное достояние."
  },
  "breakups": {
    "cloudsTitle": "Облака обломков",
    "fleetsTitle": "Группировки",
    "names": {
      "fy1c": "Fengyun-1C",
      "cosmos1408": "Cosmos 1408",
      "iridium33": "Iridium 33",
      "cosmos2251": "Cosmos 2251"
    },
    "why": {
      "fy1c": "Китайский метеоспутник, уничтоженный китайской противоспутниковой ракетой на высоте 865 км 11 января 2007 года: самое большое облако за всю историю.",
      "cosmos1408": "Мёртвый советский спутник, уничтоженный российской противоспутниковой ракетой на высоте около 480 км 15 ноября 2021 года.",
      "iridium33": "Работающий спутник связи, в который 10 февраля 2009 года на высоте 789 км над Сибирью врезался мёртвый Cosmos 2251: первое столкновение двух целых спутников.",
      "cosmos2251": "Мёртвый российский спутник, столкнувшийся с Iridium 33 на высоте 789 км 10 февраля 2009 года."
    },
    "counts": "Из {catalogued} внесённых в каталог обломков на орбите ещё {up}.",
    "lit": "Подсвечено на карте: {n}.",
    "spreadTitle": "Посмотреть, как оно расползается",
    "steps": {
      "event": "В момент события",
      "week": "Через неделю",
      "year": "Через год",
      "today": "Сегодня"
    },
    "play": "Проиграть с момента события",
    "stop": "Стоп",
    "places": "Вернуть сегодняшние места",
    "spreadNote": "Модель: каждый обломок стартует из одной точки по своей сегодняшней орбите и дрейфует, пока сплюснутость Земли поворачивает плоскость орбиты. Упавшие обломки не рисуются.",
    "source": "Источник:",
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
    "fleetLit": "Подсвечено на карте: {n}.",
    "fleetNote": "Определены по названиям, которые им дают операторы в каталоге.",
    "loadingActive": "Сначала загружаем все работающие спутники (7 МБ)…",
    "loadingDebris": "Сначала загружаем все отслеживаемые обломки (7 МБ)…",
    "moment": "2007: Fengyun-1C",
    "momentTitle": "Перейти к минуте разрушения Fengyun-1C и подсветить его облако"
  },
  "dateJump": {
    "title": "Перейти к дате",
    "field": "Дата и время (UTC)",
    "text": "Или введите текстом",
    "placeholder": "1969-07-20 20:17, next total eclipse",
    "go": "Перейти",
    "hint": "Любой момент с 1700 по 2200 год, по UTC.",
    "errors": {
      "unknown": "Не понимаю такую дату. Попробуйте 1969-07-20 20:17, 20 July 1969 или next total eclipse.",
      "range": "Вне 1700–2200.",
      "empty": "Сначала введите дату.",
      "eclipse": "Такого затмения между 1700 и 2200 годом нет."
    },
    "searching": "Ищем…",
    "gone": "Сейчас {when}.",
    "eclipse": "{what}, {when}.",
    "eclipses": {
      "sunTotal": "Полное солнечное затмение",
      "sunAnnular": "Кольцеобразное солнечное затмение",
      "sunPartial": "Частное солнечное затмение",
      "moonTotal": "Полное лунное затмение",
      "moonPartial": "Частное лунное затмение",
      "moonPenumbral": "Полутеневое лунное затмение"
    },
    "rangesTitle": "Насколько точно и когда",
    "ranges": {
      "worlds": "Солнце, Луна и планеты: с 1700 по 2200 год, рассчитано (astronomy-engine).",
      "satellites": "Спутники: точны в пределах недели от сегодня; бледнеют дальше месяца.",
      "craft": "Межпланетные аппараты: только в пределах своих траекторий JPL.",
      "stars": "Звёзды: в виде неба сдвинуты своими измеренными движениями, если дата дальше 50 лет от сегодня."
    },
    "quick": {
      "total": "Следующее полное солнечное затмение",
      "lunar": "Следующее лунное затмение"
    },
    "missionsTitle": "Из наших миссий",
    "momentsTitle": "Моменты",
    "presetsLabel": "Даты для перехода",
    "faded": "Спутники побледнели: их орбиты измерены для сегодняшнего дня, а не для {year} года.",
    "close": "Закрыть"
  }
});
// b200-f1-find: end
// b200-f4-cards: begin -- a card's Wikipedia block and Read aloud (copy/en.cards.js, forge #151), machine-drafted
Object.assign(COPY, {
  "wikiCard": {
    "label": "Из Википедии",
    "quotedLive": "Цитата из Википедии в сегодняшнем виде, нами не проверена.",
    "quotedBaked": "Цитата из Википедии в том виде, как она была {date}, нами не проверена.",
    "textCredit": "Текст: участники Википедии, CC BY-SA 4.0.",
    "readArticle": "Читать статью целиком",
    "inEnglish": "На этом языке статьи пока нет, поэтому здесь английская.",
    "family": "О {fleet} в целом: отдельной статьи об этом спутнике нет.",
    "photo": "Фото: {artist}, {licence}, через Wikimedia Commons.",
    "photoNoArtist": "Фото: {licence}, через Wikimedia Commons.",
    "photoAlt": "Изображение в начале статьи Википедии {title}",
    "loading": "Спрашиваем Википедию…",
    "read": "Прочитать вслух",
    "readTitle": "Прочитать эту карточку вслух голосом вашего устройства",
    "stop": "Остановить чтение",
    "reading": "Читаю вслух"
  }
});
// b200-f4-cards: end
// b200-f3-stars: begin -- deep time, the variable stars and the turning black holes (copy/en.stars.js, forge #141, #142, #149), machine-drafted
Object.assign(COPY, {
  "companions": {
    "sirius-b": "Белый карлик размером с Землю и массой Солнца, обращается вокруг Сириуса за 50 лет. Его место — измеренная орбита; глубина не измерена.",
    "procyon-b": "Холодный белый карлик, обращается вокруг Проциона за 41 год: 0,6 массы Солнца в шаре чуть больше Земли. Глубина вдоль луча зрения не измерена.",
    "40-eri-b": "Белый карлик и его спутник — красный карлик — обращаются друг вокруг друга за 230 лет в 415 а. е. от 40 Эридана A. Глубина вдоль луча зрения не измерена.",
    "algol-b": "Холодный субгигант обращается вокруг Алголя A за 2,87 суток на расстоянии 0,06 а. е.: проходя перед ним, он на часы ослабляет Алголь на звёздную величину. Затмение нарисовано так, как оно идёт.",
    "bet-lyr-gainer": "Горячая звезда, скрытая в газе, который она забирает у соседки: непрозрачный диск шириной 60 солнц. Его размер измерен; звезда внутри и свет диска взяты из модели.",
  },
  "beDisc": {
    "row": "Диск",
    "value": "Измерен интерферометрией: размер и наклон; свечение нарисовано",
  },
  "dimmingVeil": {
    "row": "Великое потускнение",
    "value": "В 2019–20 годах пылевое облако затемнило его южную половину (VLT/SPHERE, Montargès et al. 2021); нарисовано вуалью, форма — иллюстрация",
  },
  "rotators": {
    "widthEq": "Ширина по экватору",
    "widthPole": "Ширина от полюса до полюса",
    "spin": "Вращение",
    "spinShape": "Сплюснута быстрым вращением: полюса около {pole} K, экватор около {eq} K (модель, подогнанная под изображения телескопов)",
  },
  "starSurface": {
    "row": "Поверхность",
    "value": "Иллюстрация: нарисована по типу звезды, по её температуре и размеру",
  },
  "deepTime": {
    "title": "Глубокое время",
    "back": "−{n} лет",
    "on": "+{n} лет",
    "backTitle": "На {n} лет назад, с той же датой и часом",
    "onTitle": "На {n} лет вперёд, с той же датой и часом",
    "presetsLabel": "Другие полярные звёзды",
    "presets": {
      "thuban": "Тубан, 2800 до н. э.",
      "vega": "Вега, 13 700 н. э.",
      "far": "50 000 н. э."
    },
    "presetTitles": {
      "thuban": "Когда строили пирамиды, полярной звездой был Тубан в Драконе",
      "vega": "Около 13 700 года н. э. полюс подойдёт к Веге на 6,5°",
      "far": "Небо через пятьдесят тысяч лет"
    },
    "yearAd": "{n} н. э.",
    "yearBc": "{n} до н. э.",
    "moved": "Небо {year}: каждая звезда сдвинута собственным измеренным движением.",
    "far": "Так далеко от сегодняшнего дня Луна и планеты не рисуются, а Солнце стоит там, где его ставит календарь.",
    "pole": "Полярная звезда: {name}, {deg}° от полюса.",
    "noPole": "Яркой звезды у полюса нет: ближайшая, {name}, в {deg}°.",
    "unnamed": "звезда {mag} величины",
    "honest": "Движения измерены (Hipparcos и Gaia, через HYG); продолжать их по прямой тысячелетиями — модель. Поворот земной оси: Вондрак, Капитен и Уоллес, 2011."
  },
  "variables": {
    "label": "Как меняется её свет",
    "types": {
      "eclipse": "Затменная пара: две звезды, проходящие одна перед другой.",
      "binary": "Тесная пара, вытянутая приливами: её свет никогда не стоит на месте.",
      "pulse": "Пульсирующая звезда: она раздувается и сжимается.",
      "sine": "Небольшая быстро пульсирующая звезда.",
      "sr": "Полуправильный гигант: период и размах измерены, но не то, где он в цикле, поэтому кривая — набросок.",
      "irregular": "Неправильная переменная: никакие часы не скажут её блеск, поэтому на небе остаётся блеск из каталога."
    },
    "periodDays": "Период {n} сут.",
    "periodYears": "Период {n} лет.",
    "aria": "Кривая блеска {name}: от {bright} до {faint} величины; сейчас {now}.",
    "now": "сейчас",
    "nowLine": "Сейчас {mag} величина ({band}); размах от {bright} до {faint}.",
    "range": "Размах от {bright} до {faint} величины ({band}).",
    "far": "Кривая не продолжается дальше чем на {years} лет от сегодня; размах от {bright} до {faint} величины ({band}).",
    "nextMin": "Следующий минимум: {when}",
    "measured": "Измерено: датированные величины Великого потускнения. Элементы: {cite}.",
    "modelled": "Модель: форма построена по периоду, эпохе и размаху из каталога ({cite}).",
    "notes": {
      "alf-ori": "В 2019 и 2020 годах она потускнела до звёздной величины 1,6 — это Великое потускнение: облако пыли, которое она выбросила, закрыло часть её света. Цикл в 6,4 года, указанный выше, — её долгий, медленный ритм; пульсация, которую знает большинство наблюдателей, длится около 400 суток.",
      "omi-cet": "Максимумы Миры от цикла к циклу приходят на недели раньше или позже, так что эти даты могут ошибаться на столько же.",
      "bet-lyr": "Её период растёт на 19 секунд в год; кривая следует квадратичной эфемериде Гарманца и Шольца (1993).",
      "bet-per": "Затмения Алголя точны до минуты: каждые 2,87 суток он слабеет примерно на десять часов.",
      "eps-aur": "Каждые 27 лет почти на два года затмевается тёмным диском вокруг спутника; последнее затмение шло с 2009 по 2011 год.",
      "eta-car": "Во время Великой вспышки 1840-х она стала второй по яркости звездой неба.",
      "t-crb": "Повторная новая: вспыхивала до 2 величины в 1866 и в 1946 году."
    }
  },
  "blackHoleSpin": {
    "spin": "Нарисована вращающейся, со спином a = {a}: тень имеет форму, которую отбрасывает вращающаяся дыра (Бардин, 1973), сдвинутую от стороны, идущей к нам. {why} Свет вокруг по-прежнему трассируется без спина, поэтому форма — модель.",
    "spinWhy": {
      "m87-star": "Спин выбран: лучшие модели статьи V EHT 2019 вращаются с 0,94.",
      "sgr-a-star": "Спин выбран: статья V EHT 2022 предпочитает от 0,5 до 0,94."
    }
  }
});
// b200-f3-stars: end
// b200-c1-culture: begin -- a sky figure's story and the other cultures' pictures (copy/en.later.js skyLore, forge #143), machine-drafted
Object.assign(COPY, {
  "skyLore": {
    "figure": "фигура неба: {culture}",
    "figureLabel": "{name}, фигура неба ({culture}). Нажмите, чтобы прочитать её историю.",
    "openTitle": "Нажмите, чтобы прочитать историю",
    "sub": "Небо: {culture}",
    "close": "Закрыть историю",
    "loading": "Загружаем историю…",
    "failed": "История не загрузилась. Попробуйте ещё раз чуть позже.",
    "fromStellarium": "Из описания этой небесной культуры в Stellarium. {credit}.",
    "ours": "Нашими словами, по источнику: {cite}.",
    "honesty": "Иллюстративно: один пересказ, как его записал источник. Имена и истории у разных народов и рассказчиков различаются.",
    "none": "В источниках, которыми мы можем делиться, история этой фигуры не записана. Это живые традиции, поэтому мы говорим об этом, а не гадаем.",
    "inEnglish": "История на английском, языке её источника: лицензированного перевода нет.",
    "artTitles": {
      "maori": "Фигуры маори в рисунках, из небесной культуры маори в Stellarium, CC BY-SA 4.0",
      "hawaiian": "Гавайские звёздные линии в рисунках Кеалоха Канеакуа, для Stellarium, CC BY-SA 4.0",
      "boorong": "Фигуры бурунг в рисунках, из небесной культуры бурунг в Stellarium, CC BY-SA 4.0"
    },
    "artNone": "Рисунков этого неба под лицензией, которой мы можем делиться, нет: его фигуры остаются линиями."
  }
});
// b200-c1-culture: end
// b200-f5-make: begin -- the flight editor, Record and Dome and 360 (copy/en.make.js, forge #155, #156, #157), machine-drafted
Object.assign(COPY, {
  "plugins": {
    "close": "Закрыть эту панель",
    "sheet": "{title}: потяните, чтобы изменить размер"
  },
  "make": {
    "flight": "Траектория",
    "flightTitle": "Проложить путь камеры между видами, посмотреть заранее и поделиться ссылкой",
    "record": "Запись",
    "recordTitle": "Записать этот вид, траекторию или путешествие на видео",
    "dome": "Купол и 360",
    "domeTitle": "Показать небо как купол планетария или как панораму на 360 градусов",
    "failed": "Не загрузилось. Попробуйте ещё раз через минуту."
  },
  "flight": {
    "title": "Траектория",
    "sheet": "Траектория: потяните, чтобы изменить размер",
    "close": "Закрыть траекторию",
    "play": "Пуск",
    "playTitle": "Пролететь путь с того места, где стоит ползунок",
    "stop": "Стоп",
    "stopTitle": "Остановить полёт здесь",
    "scrub": "Место на пути",
    "scrubAt": "{at} из {total}",
    "hint": "Поведите карту к виду, который вам нравится, и нажмите «Добавить этот вид». Два вида — уже путь.",
    "hintOne": "Один вид. Перелетите в другое место и добавьте ещё один.",
    "hintMany": "Видов: {n}. Нажмите «Пуск» или потяните ползунок, чтобы посмотреть вдоль пути.",
    "add": "Добавить этот вид",
    "addTitle": "Запомнить, где стоит камера, куда она смотрит, и часы",
    "keysLabel": "Виды пути по порядку",
    "keyName": "{n}. {name}",
    "goTitle": "Перейти к этому виду",
    "keyLive": "часы идут как идут",
    "point": "Точка в пространстве",
    "duration": "Полёт",
    "seconds": "{n} с",
    "ease": "Плавность",
    "eases": {
      "smooth": "Плавный разгон и остановка",
      "cruise": "Крейсерский",
      "constant": "Постоянная скорость"
    },
    "rate": "Часы",
    "rateLive": "Реальное время",
    "up": "↑",
    "upLabel": "Переставить вид {n} раньше",
    "down": "↓",
    "downLabel": "Переставить вид {n} позже",
    "replace": "Взять этот вид",
    "replaceLabel": "Заменить вид {n} текущим",
    "remove": "Убрать",
    "removeLabel": "Убрать вид {n}",
    "copyLink": "Копировать ссылку",
    "copyLinkTitle": "Весь путь в одной ссылке: нигде ничего не хранится",
    "linkCopied": "Ссылка скопирована ({n} знаков). Кто её откроет, увидит этот полёт.",
    "linkInBar": "Ссылка в адресной строке: скопируйте её оттуда.",
    "draft": "Сохранить черновик путешествия",
    "draftTitle": "Черновик файла путешествия для путешествий карты, чтобы человек его закончил",
    "draftSaved": "Черновик сохранён. Карточки пишете вы.",
    "record": "Записать этот полёт",
    "recordTitle": "Записать полёт на видео",
    "clear": "Очистить",
    "clearTitle": "Убрать все виды",
    "needTwo": "Для пути нужно хотя бы два вида.",
    "full": "В пути не больше {n} видов.",
    "noView": "Этот вид нельзя запомнить: сначала посмотрите на что-нибудь.",
    "badLink": "Эту ссылку на полёт не удалось прочитать.",
    "honesty": "Каждый вид показывает всё там, где оно находится по его часам. Полёты между видами — это движения камеры, которые рисуем мы, а не путь космического аппарата."
  },
  "record": {
    "title": "Запись",
    "sheet": "Запись: потяните, чтобы изменить размер",
    "close": "Закрыть запись",
    "whatLabel": "Что записать",
    "sourceView": "Этот вид",
    "sourcePath": "Траекторию",
    "sourceTrip": "Путешествие до конца",
    "length": "Длина",
    "seconds": "{n} с",
    "shapeLabel": "Формат",
    "crops": {
      "wide": "16:9 (YouTube)",
      "square": "Квадрат",
      "tall": "Вертикально 9:16 (Reels, TikTok, Shorts)"
    },
    "smooth": "Кадр за кадром (плавно на любом устройстве)",
    "smoothNote": "Страница перезагружает этот вид со своими часами и дорисовывает каждый кадр, прежде чем его снять: медленное устройство пишет медленно, но никогда не рывками.",
    "silent": "Кадр за кадром звук не записывается.",
    "withSound": "Звук, который вы слышите, тоже записывается.",
    "noSound": "Звук выключен, видео будет без звука. Включите звук заранее, чтобы сохранить голос и музыку путешествия.",
    "start": "Начать запись",
    "stop": "Стоп",
    "save": "Сохранить видео",
    "share": "Поделиться видео",
    "saved": "Видео сохранено.",
    "cannot": "Этот браузер не умеет записывать видео. Свежие Chrome, Edge, Safari и Firefox умеют.",
    "rolling": "Запись: {at} с",
    "made": "Готово: {mb} МБ. Сохраните или поделитесь.",
    "empty": "Браузер ничего не записал. Попробуйте ещё раз или отметьте «Кадр за кадром».",
    "date": "{when} UTC",
    "credit": "spaceradar.ai · карты и данные: NASA, ESA, Solar System Scope, HYG и другие (CC BY, CC BY-SA)",
    "endTitle": "Посмотрите сами",
    "endLine": "Space Radar: бесплатно, в браузере.",
    "endCredit": "Карты и данные: NASA, ESA, USGS, Solar System Scope, HYG и другие, на их собственных лицензиях (CC BY, CC BY-SA). Источники на spaceradar.ai.",
    "filmTitle": "Запись кадр за кадром",
    "filmWarming": "Готовим вид…",
    "filmFrame": "Кадр {n} из {total}",
    "filmDone": "Готово: {mb} МБ, {s} с. Файл сохранён.",
    "filmFailed": "Запись остановилась: {why}",
    "back": "Вернуться к карте"
  },
  "dome": {
    "title": "Купол и 360",
    "sheet": "Купол и 360: потяните, чтобы изменить размер",
    "close": "Закрыть «Купол и 360»",
    "kindLabel": "Как нарисовано небо",
    "normal": "Обычно",
    "dome": "Купол, 180 градусов (планетарий)",
    "wide": "360 градусов (YouTube 360)",
    "tilt": "Наклон купола",
    "tiltDeg": "{n}°",
    "size": "Размер",
    "px": "{n} px",
    "pxSquare": "{n} × {n} px",
    "pxWide": "{w} × {h} px",
    "saveFrame": "Сохранить этот кадр",
    "skySize": "Грань скайбокса",
    "saveSky": "Сохранить скайбокс",
    "saved": "Сохранено: {w} × {h} px.",
    "saveFailed": "Картинку не удалось нарисовать.",
    "intro": "Купольная картинка или панорама на 360 градусов того, что видит камера, вживую. Пока она включена, названия скрыты.",
    "live": "Вживую, {n} px на грань.",
    "livePhone": "Вживую, {n} px на грань: на телефоне это предпросмотр. Сохраните кадр, чтобы получить чёткий.",
    "noGpu": "Графика этого устройства не может это нарисовать.",
    "busy": "Сначала закройте воображаемый мир или Момент: он рисует свою картинку.",
    "off": "Снова обычная картинка.",
    "credit": "Можно свободно использовать, в том числе в коммерческих целях, с такой подписью: Space Radar, spaceradar.ai. Карты и данные: NASA, ESA, USGS, Solar System Scope, HYG и другие, у каждого своя лицензия (они перечислены в панели «Источники»). Некоторые слои не разрешены для коммерческого использования: spaceradar.ai/creators.",
    "how": "Для купола добавьте #proj=dome,30 к ссылке путешествия и откройте её во весь экран. Шаги — в docs/PLANETARIUMS.md."
  }
});
// b200-f5-make: end
// b200-f6-learn: begin -- the daily challenges (copy/en.play.js, forge #160), machine-drafted
Object.assign(COPY, {
  "play": {
    "label": "Задание дня",
    "close": "Закрыть",
    "day": "Задание на {day} (UTC), сегодня у всех одно и то же.",
    "games": {
      "find-earth": {
        "title": "Найдите Землю",
        "blurb": "От галактик до нашей планеты за как можно меньшее число ходов."
      },
      "which-world": {
        "title": "Что это за мир?",
        "blurb": "Крупный план настоящей карты: выберите мир из четырёх."
      },
      "guess-distance": {
        "title": "Угадайте расстояние",
        "blurb": "Сдвиньте ползунок на нужное число световых лет."
      }
    },
    "other": "Другие задания",
    "loading": "Карта ещё загружается; задание начнётся, когда она будет готова.",
    "failed": "Задание не смогло загрузить расстояния.",
    "retry": "Повторить",
    "rung": "Шаг {n} из {of}: {where}",
    "rungs": {
      "local-group": "Местная группа",
      "galaxy": "Млечный Путь",
      "stellar": "окрестности Солнца",
      "sun": "Солнечная система"
    },
    "ask": {
      "local-group": "Какая метка — наша галактика, Млечный Путь?",
      "galaxy": "Какая метка — Солнце?",
      "stellar": "Какая метка — Солнце?",
      "sun": "Какая метка — Земля?"
    },
    "hints": {
      "local-group": "Рядом с нашей — два маленьких спутника, Магеллановы Облака.",
      "galaxy": "Солнце примерно в 27 000 световых лет от чёрной дыры в центре, в спокойном рукаве.",
      "stellar": "Ближайшие к Солнцу звёзды — тусклые красные карлики и Альфа Центавра в 4,4 светового года.",
      "sun": "Земля — третий мир от Солнца."
    },
    "hint": "Подсказка (стоит хода)",
    "mark": "Метка {letter}, {where}",
    "places": {
      "tl": "вверху слева",
      "tc": "вверху",
      "tr": "вверху справа",
      "ml": "слева",
      "mc": "в центре",
      "mr": "справа",
      "bl": "внизу слева",
      "bc": "внизу",
      "br": "внизу справа"
    },
    "milkyWay": "Млечный Путь",
    "sunName": "Солнце",
    "tries": "Ход {n} из {max}",
    "wrong": "Не эта: {letter} — это {name}.",
    "right": "Да: {name}. Приближаемся.",
    "found": "Вы нашли Землю за {n} ходов.",
    "lost": "Ходы кончились. Земля была третьим миром от Солнца.",
    "honest": "Метки стоят там, где карта рисует каждый объект. На шаге «Солнечная система» миры нарисованы ближе, чем они есть, как и везде на этой сцене.",
    "round": "Раунд {n} из {of}",
    "worldAsk": "Крупный план какого мира это?",
    "more": "Показать больше карты",
    "worldRight": "Да: {name}.",
    "worldWrong": "Нет: это был мир {name}.",
    "credit": "Карта: {credit}",
    "worldPicture": "Крупный план настоящей карты одного из миров Солнечной системы",
    "distAsk": "Как далеко {name}?",
    "slider": "Расстояние в световых годах",
    "guess": "Ответить",
    "reveal": "До объекта {name} — {value}: вы ошиблись {off}.",
    "offs": {
      "hit": "меньше чем на четверть",
      "near": "меньше чем вдвое",
      "far": "меньше чем в пять раз",
      "miss": "больше чем в пять раз"
    },
    "source": "Расстояние: {source}",
    "units": {
      "ly": "{n} св. лет",
      "kly": "{n} тыс. св. лет",
      "mly": "{n} млн св. лет",
      "bly": "{n} млрд св. лет"
    },
    "next": "Дальше",
    "scores": {
      "find-earth": "{n} из 10 ходов",
      "which-world": "{n} из 3 миров",
      "guess-distance": "{n} из 3 с ошибкой меньше чем вдвое"
    },
    "shareTitle": "Space Radar: {game}",
    "share": "Поделиться результатом",
    "copied": "Скопировано. Вставьте куда угодно.",
    "copyFailed": "Не удалось скопировать: выделите текст выше.",
    "played": "На сегодня всё. Новое задание — в полночь UTC.",
    "streak": "{n} дней подряд"
  }
});
// b200-f6-learn: end
// b200-f8-xr: begin -- the gamepad and the headset (copy/en.xr.js, forge #164, #158), machine-drafted
Object.assign(COPY, {
  "pad": {
    "title": "Геймпад",
    "label": "Управление геймпадом",
    "close": "Закрыть управление геймпадом",
    "capStickL": "Левый стик",
    "capStickR": "Правый стик",
    "capTriggers": "RT · LT",
    "capA": "A · Крест",
    "capX": "X · Квадрат",
    "capB": "B · Круг",
    "capY": "Y · Треугольник",
    "capDpad": "Крестовина ↑ ↓",
    "capView": "Вид · Share",
    "turn": "Осмотреться вокруг",
    "fly": "Приблизиться и отдалиться, сдвинуться вбок",
    "speed": "Быстрее, медленнее",
    "choose": "Выбрать то, что в кольце",
    "go": "Лететь туда",
    "back": "Назад",
    "ship": "Физика корабля: вкл. или выкл.",
    "ladder": "Наружу и внутрь по лестнице расстояний",
    "controls": "Это управление (и «Меню»)",
    "shipToggle": "Физика корабля",
    "shipHow": "Вы продолжаете дрейфовать, когда отпускаете стик. Нажмите на стик, чтобы остановиться.",
    "notStandard": "Этот геймпад не сообщает, где его кнопки: левый стик поворачивает вид, кнопки не используются.",
    "connected": "Геймпад подключён. Нажмите Y, чтобы увидеть управление.",
    "disconnected": "Геймпад отключён.",
    "shipOn": "Физика корабля включена: вы продолжаете дрейфовать, когда отпускаете стик.",
    "shipOff": "Физика корабля выключена.",
    "nothing": "В кольце нечего выбрать.",
    "chooseFirst": "Сначала выберите что-нибудь: A берёт то, что в кольце.",
    "rung": "{label}, {distance}",
    "home": "Земля",
    "trip": "Камерой управляет путешествие. Его кнопки на экране."
  },
  "headset": {
    "enter": "Войти в шлем",
    "enterTitle": "Стоять под небом или пройти по лестнице расстояний в шлеме виртуальной реальности",
    "noteTitle": "Прежде чем надеть",
    "comfort": "Перемещения — это прыжки, а не скольжение, а повороты — шаги по 30 градусов, поэтому горизонт остаётся ровным. Сядьте или освободите место вокруг себя.",
    "seizure": "У небольшого числа людей мигающий свет или узоры вызывают приступы. Если у вас кружится голова, тошнит или вы видите что-то странное, остановитесь и снимите шлем.",
    "how": "Посмотрите на объект и нажмите A или правый курок, чтобы выбрать его. X — лететь туда, B — назад, Y — показать управление, как на геймпаде. В Моменте A запускает и ставит на паузу, B возвращает к карте. Удерживайте B секунду, чтобы выйти.",
    "untried": "Новое и ещё не проверено на настоящем шлеме: расскажите нам, что вы видите.",
    "go": "Войти",
    "cancel": "Не сейчас",
    "busy": "Сначала закройте воображаемый мир, «Купол и 360» или запись: каждый рисует своё изображение.",
    "failed": "Шлем не запустился.",
    "left": "Снова на экране.",
    "panelHelp": "A выбрать   X лететь   B назад   Y управление",
    "panelMove": "Левый стик: вокруг и по лестнице   Правый стик: поворот, ближе и дальше",
    "panelLeave": "Удерживайте B, чтобы выйти",
    "chosen": "Выбрано: {name}",
    "nothing": "Прямо впереди ничего нет",
    "momentHelp": "A пуск или пауза   B назад к карте   Y управление",
    "frame": "Кадр {ms} мс, {fps} в секунду (цель: 72)",
    "lighter": "Кадры шли слишком долго: рисуется меньше."
  }
});
// b200-f8-xr: end
// b200-f9-reach: begin -- the real recordings' panel (copy/en.sound.js, forge #163), machine-drafted
Object.assign(COPY, {
  "realSound": {
    "region": "Настоящие записи отсюда",
    "play": "Послушать: {name}",
    "stop": "Стоп",
    "hide": "Скрыть записи здесь",
    "sonified": "Настоящие данные, превращённые в звук",
    "microphone": "Настоящий звук, записанный микрофоном",
    "playing": "Звучит: {name}. {how}.",
    "failed": "Эта запись не загрузилась.",
    "names": {
      "real-voyager-plasma": "Voyager 1 в межзвёздном пространстве",
      "real-juno-ganymede": "Juno у Ганимеда",
      "real-cassini-saturn": "радиоизлучение Сатурна",
      "real-insight-impact": "падение метеороида на Марс",
      "real-insight-wind": "ветер на Марсе",
      "real-perseverance-dust-devil": "пылевой вихрь на Марсе"
    }
  }
});
// b200-f9-reach: end
// b200-f7-ground: begin -- standing on another world and its sky (copy/en.ground.js, forge #146, #147), machine-drafted
Object.assign(COPY, {
  "ground": {
    "stageLabel": "На поверхности другого мира",
    "tagGround": "На поверхности · {world}",
    "tagSky": "Небо · {world}",
    "kindMeasured": "рельеф измерен",
    "kindPlain": "рельеф не измерен",
    "kindModelled": "модель",
    "placeAt": "{world}, {lat}°, {lon}° в. д.",
    "worlds": {
      "moon": "Луна",
      "mars": "Марс",
      "titan": "Титан",
      "europa": "Европа",
      "earth": "Земля",
      "proxima-b": "Proxima Centauri b",
      "trappist-1e": "TRAPPIST-1 e"
    },
    "measuredGround": "Измерено: высоты взяты из стереомодели рельефа в истинном масштабе, поверхность — собственный снимок орбитального аппарата (тени на нём — того дня, когда он был сделан). Ни один валун и ни один кратер не выдуман.",
    "plainGround": "Поверхность здесь построена не по измерениям: равнина до горизонта. Небо рассчитано.",
    "modelLine": "В точке посадки: {what}. Его ориентация взята не со снимка.",
    "timeLine": "{local} по местному солнечному времени · {utc} · Солнце на высоте {sun}°",
    "timeLineStar": "{utc} · {star} на высоте {sun}°, там же, где всегда",
    "drive": "Вести ровер",
    "walk": "Идти пешком",
    "driving": "Едем примерно в {x} раз быстрее, чем может ехать ровер.",
    "walking": "Идём пешком.",
    "skyOpen": "Небо",
    "skyClose": "Скрыть небо",
    "leave": "Выйти",
    "sources": "Источники и лицензии",
    "padLabel": "Ходьба: сдвиньте кружок в ту сторону, куда идти",
    "keys": "W A S D или стрелки — идти, Q и E — поворачивать, R и F — смотреть вверх и вниз, Shift — бежать, + и - — масштаб, Esc — выйти.",
    "padDrive": "Вождение: сдвиньте кружок вверх — ехать, вниз — назад, в сторону — поворачивать",
    "keysDrive": "W или стрелка вверх — ехать, S или вниз — назад, A и D или боковые стрелки — поворачивать, R и F — смотреть вверх и вниз, Shift — быстрее, Esc — выйти.",
    "howtoKeys": "Вы ведёте ровер. W или ↑ — вперёд, S или ↓ — назад, A и D или ← и → — поворот. Перетаскивайте, чтобы осмотреться.",
    "howtoTouch": "Вы ведёте ровер. Сдвиньте круглую площадку вверх — вперёд, вниз — назад, в сторону — поворот. Перетаскивайте небо, чтобы осмотреться.",
    "driveHint": "Этот ровер можно вести: нажмите «Вести ровер».",
    "tripDriveTitle": "Выйти из путешествия здесь и вести этот ровер",
    "skyTitle": "Это небо",
    "poleStar": "Полярная звезда: {name}, {sep}° от полюса (звёздная величина {mag}).",
    "noPoleStar": "В пределах 10° от полюса этого мира нет звёзд ярче 4,5 звёздной величины.",
    "unnamedStar": "звезда без общепринятого названия",
    "poleLabel": "{name} (полярная звезда)",
    "rises": "{name} восходит в {local} по местному солнечному времени ({utc}).",
    "sets": "{name} заходит в {local} по местному солнечному времени ({utc}).",
    "neverSets": "{name} отсюда не восходит и не заходит: висит в одной и той же части неба.",
    "notToday": "{name} не восходит и не заходит в просмотренном промежутке времени.",
    "transit": "{front} проходит по диску Солнца в {local} по местному солнечному времени ({utc}), в течение {s} с.",
    "noTransit": "В ближайшие {days} солов отсюда не видно прохождений Фобоса или Деймоса по диску Солнца.",
    "working": "Рассчитываем восходы и заходы…",
    "earthNow": "Земля: высота {alt}°, азимут {az}°, освещена на {lit} %, звёздная величина {mag}.",
    "airNotes": {
      "mars": "Измеренные цвета: дневное небо — по панораме Spirit в естественных цветах (PIA07882), голубой закат — по снимку Curiosity в кратере Гейл (PIA19400).",
      "moon": "Воздуха нет, поэтому и в полдень небо чёрное. Настоящий глаз, ослеплённый освещённой Солнцем поверхностью, увидел бы лишь немногие из этих звёзд.",
      "europa": "Воздуха нет, поэтому и в полдень небо чёрное. На стороне, обращённой к Юпитеру, он неподвижно висит в небе.",
      "titan": "Цвет иллюстративный: оранжевая дымка скрывает от глаза звёзды и Сатурн; они нарисованы бледно там, где находятся.",
      "earth": "",
      "proxima-b": "Модель: предполагается, что Proxima b всегда обращена к своей звезде одной стороной, как и ожидают её первооткрыватели (Anglada-Escudé et al. 2016); наклон её орбиты и положения её и Proxima d на орбитах неизвестны, поэтому приняты условно. Цвет неба иллюстративный: никто не знает, есть ли там воздух. Alpha Centauri A и B — на своих настоящих местах; остальные звёзды нарисованы такими, какими их видно от Солнца.",
      "trappist-1e": "Модель: предполагается, что TRAPPIST-1 e всегда обращена к своей звезде одной стороной (Gillon et al. 2017); её планеты-сёстры стоят там, куда их ставят измеренные моменты транзитов, на круговых орбитах в одной плоскости, повёрнутой вокруг нашего луча зрения на условно принятый угол. Цвет неба иллюстративный: никто не знает, есть ли там воздух. Остальные звёзды нарисованы такими, какими их видно от Солнца."
    },
    "parentNote": "Этот спутник всегда обращён к своей планете одной стороной, поэтому планета не восходит и не заходит.",
    "starNote": "Предполагается, что эта планета всегда обращена к своей звезде одной стороной, поэтому звезда не восходит и не заходит.",
    "discNote": "Солнце, Земля, Фобос и другие протяжённые тела показаны дисками истинного размера и фазы в простых цветах, а не их картами или формой.",
    "frameNote": "Вращение: отчёт IAU WGCCRE 2015 (Archinal et al. 2018). Положения: собственные эфемериды приложения.",
    "compass": {
      "N": "С",
      "E": "В",
      "S": "Ю",
      "W": "З"
    },
    "bodies": {
      "sun": "Солнце",
      "mercury": "Меркурий",
      "venus": "Венера",
      "earth": "Земля",
      "moon": "Луна",
      "mars": "Марс",
      "phobos": "Фобос",
      "deimos": "Деймос",
      "jupiter": "Юпитер",
      "io": "Ио",
      "europa": "Европа",
      "ganymede": "Ганимед",
      "callisto": "Каллисто",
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
    "earthAndMoon": "Земля и Луна",
    "nightOpened": "Сейчас здесь ночь, поэтому часы поставлены на {local} местного солнечного времени, Солнце на высоте {sun}°. Часы вернут вас к настоящему моменту.",
    "unknownGround": "Для этого места пока нет модели рельефа.",
    "unknownSky": "На этом месте карта пока не позволяет встать: только на Луне, Марсе, Титане, Европе, Proxima b или TRAPPIST-1 e."
  }
});
// b200-f7-ground: end
// b200-c3-learn: begin -- the Fengyun-1C Moment (copy/en.moments.fengyun.js and its shelf card, forge #153), machine-drafted
COPY.momentShelf.cards['fengyun-1c'] = {
  "title": "2007: Фэнъюнь-1C",
  "when": "с 11 января 2007 года до наших дней",
  "blurb": "Китайская ракета уничтожает старый метеоспутник на высоте 865 км, и его 3 531 каталогизированный обломок расходится из одной точки в оболочку вокруг Земли; рассказывает голос."
};
COPY.momentStories['fengyun-1c'] = {
  "title": "2007: Фэнъюнь-1C",
  "blurb": "Китайская ракета уничтожает старый метеоспутник на высоте 865 км, и его обломки расходятся из одной точки в оболочку вокруг Земли, которая есть и сейчас.",
  "chBefore": "Фэнъюнь-1C",
  "chHit": "Испытание",
  "chRing": "Кольцо",
  "chMonths": "Два месяца",
  "chYear": "Первый год",
  "chShell": "Оболочка",
  "chToday": "Сегодня",
  "v1a": "Вечер 11 января 2007 года. Фэнъюнь-1C, списанный китайский метеоспутник массой 960 кг, облетает Землю через полюса на высоте от 845 до 865 км.",
  "v1b": "Навстречу ему поднимается ракета, запущенная недалеко от Сичана. Её траектория так и не была опубликована, поэтому она не нарисована.",
  "v2a": "22:26 UTC: перехватчик бьёт в спутник лоб в лоб, со скоростью сближения около 8 км/с, и разбивает его на тысячи обломков.",
  "v2b": "Каждый обломок летит дальше чуть быстрее или медленнее остальных, а значит, по своей собственной орбите.",
  "v3a": "По более высокой орбите виток длится дольше. Виток за витком обломки растягиваются вдоль старой орбиты и за несколько дней смыкаются в кольцо.",
  "v4a": "Сплюснутость Земли поворачивает плоскость каждой орбиты, чуть быстрее или медленнее для каждой высоты и наклона, и кольцо начинает раскрываться веером.",
  "v4b": "Через два месяца после испытания в каталог было внесено более 1 200 обломков, и ещё почти 400 отслеживались, сообщал Orbital Debris Quarterly News NASA.",
  "v5a": "К концу 2007 года в каталоге было 2 317 обломков, и лишь 22 упали обратно. NASA оценило число обломков размером от сантиметра минимум в 150 000, слишком мелких, чтобы их отслеживать.",
  "v6a": "Год за годом плоскости расходятся по всему кругу. К январю 2013 года облако стало оболочкой вокруг Земли: 3 378 обломков в каталоге, 3 076 всё ещё на орбите.",
  "v6b": "Спутникам приходится от них уклоняться. Международная космическая станция ушла с пути одного из них в январе 2012 года.",
  "v7a": "Сегодня в каталоге 3 531 обломок Фэнъюнь-1C, и 2 310 всё ещё на орбите, почти двадцать лет спустя. 10 ноября 2021 года станция снова уклонилась от одного из них.",
  "v7b": "Числа измерены. Картинка — это модель: сегодняшние уцелевшие обломки на сегодняшних орбитах, разведённые назад к моменту испытания.",
  "pathSat": "орбита Фэнъюнь-1C, 845 на 865 км, наклонение 98,6 градуса (NASA ODQN, апрель 2007), как коническое сечение; место на ней, где спутник был поражён, иллюстративно",
  "cloudNote": "Обломки — это 2 310, которые каталог ещё содержит, на орбитах, которые он даёт сегодня, разведённые из одной точки моделью (движение двух тел и дрейф из-за сплюснутости Земли); упавшие обломки не нарисованы, а числа в подписях измерены. В момент удара каждый обломок стартует из своей сегодняшней нижней точки, поэтому облако начинается линией под спутником, а не точкой: сопротивление воздуха с 2007 года опустило многие орбиты.",
  "drawnNote": "Иллюстративно: Фэнъюнь-1C — метка с кольцом, каждый обломок — точка одного размера, без соблюдения масштаба; сам удар не нарисован.",
  "footMore": "Ещё",
  "footLess": "Свернуть",
  "srcOdqn07": "NASA Orbital Debris Quarterly News 11(2), апрель 2007: спутник, его орбита, первые подсчёты",
  "srcOdqn08": "NASA Orbital Debris Quarterly News 12(1), январь 2008: подсчёт на конец 2007 года",
  "srcOdqn13": "NASA Orbital Debris Quarterly News 17(1), январь 2013: в каталоге, сгоревшие и всё ещё на орбите",
  "srcOdqn14": "NASA Orbital Debris Quarterly News 18(1), январь 2014: манёвр станции в январе 2012 года",
  "srcOdqn22": "NASA Orbital Debris Quarterly News 26(1), март 2022: манёвр станции 10 ноября 2021 года",
  "srcCelestrak": "CelesTrak, Chinese ASAT test: наиболее вероятное время события, 22:26:10 UTC",
  "srcSatcat": "Каталог спутников CelesTrak (SATCAT), прочитан 2026-11-07: сегодняшний подсчёт и орбита каждого обломка",
  "srcWiki": "Википедия, 2007 Chinese anti-satellite missile test: скорость сближения"
};
// b200-c3-learn: end
// research train (ops): the Iridium-Cosmos Moment: begin -- copy/en.moments.iridium.js and its shelf card (forge #561), machine-drafted
COPY.momentShelf.cards['iridium-cosmos-2009'] = {
  "title": "2009: Iridium 33 и Космос-2251",
  "when": "с 10 февраля 2009 года до наших дней",
  "blurb": "Работающий спутник телефонной связи и отслуживший российский спутник сталкиваются на высоте 789 км над Сибирью, и их 2 370 занесённых в каталог обломков становятся двумя облаками вокруг Земли."
};
COPY.momentStories['iridium-cosmos-2009'] = {
  "title": "2009: Iridium 33 и Космос-2251",
  "blurb": "Два спутника случайно встречаются на высоте 789 км над Сибирью, и каждый превращается в облако обломков, которое до сих пор кружит вокруг Земли.",
  "chBefore": "Два спутника",
  "chClose": "Сближение",
  "chHit": "Столкновение",
  "chRing": "Два кольца",
  "chDays": "Дни",
  "chFan": "Веером",
  "chShell": "Три года спустя",
  "chToday": "Сегодня",
  "c1a": "10 февраля 2009 года, за четверть часа до столкновения. Iridium 33, работающий спутник телефонной сети Iridium массой 556 кг, летит на север над Арктикой на высоте около 789 км.",
  "c1b": "Космос-2251, российский военный спутник массой 900 кг, летит на юг по орбите с наклоном 74 градуса. Он вышел из строя в 1995 году, и у него не было двигателя, чтобы уйти в сторону.",
  "c2a": "Их пути пересекаются над полуостровом Таймыр в Сибири. Расчёт CelesTrak в тот день предсказывал, что они разойдутся на 584 м, и это было не самое тесное сближение в его списке.",
  "c2b": "Это форма семейства Iridium в настоящую величину: корпус длиной 3,1 м и крылья размахом 9,4 м. Модели Космоса-2251 здесь нет; издалека он показан меткой с кольцом.",
  "c3a": "16:55:59 UTC: они встречаются почти под прямым углом, сближаясь со скоростью около 11,7 км/с, и оба разрушаются.",
  "c4a": "Два облака, а не одно: обломки каждого спутника держатся у его собственной орбиты, и образуются два кольца, которые пересекаются там, где встретились спутники.",
  "c5a": "Обломку повыше нужно больше времени на виток. Виток за витком каждое облако растягивается вдоль своей орбиты.",
  "c6a": "Сплюснутость Земли поворачивает плоскость каждой орбиты со скоростью, которая зависит от высоты и наклона. Обломки Космоса-2251 с наклоном 74 градуса расходятся веером примерно в четыре раза быстрее, чем обломки полярного Iridium.",
  "c7a": "К 22 июня 2012 года CelesTrak насчитал 598 обломков Iridium 33, из них 93 уже упали, и 1 603 обломка Космоса-2251, из них 222 упали.",
  "c8a": "Сегодня в каталоге 656 обломков Iridium 33 и 1 714 обломков Космоса-2251; 115 и 604 всё ещё на орбите, спустя больше семнадцати лет.",
  "c8b": "Числа измерены. Картина — это модель: сегодняшние уцелевшие обломки на сегодняшних орбитах, разведённые назад к моменту столкновения.",
  "pathIridium": "Iridium 33 как окружность на высоте 789 км (NASA ODQN 13(2)) с наклоном 86,4 градуса, курсом на север (CelesTrak), через выбранную нами точку на полуострове Таймыр; его настоящая орбита проходила примерно в 15 км от неё",
  "pathKosmos": "Космос-2251 как окружность на той же высоте с наклоном 74,0 градуса, курсом на юг, через ту же точку: они встречаются под углом 101,5 градуса со скоростью 11,55 км/с, близко к опубликованным 11,7",
  "cloudNote": "Обломки — это 115 обломков Iridium 33 и 604 обломка Космоса-2251, которые ещё есть в каталоге, на тех орбитах, что он даёт сегодня, разведённые из точки столкновения моделью (движение двух тел и дрейф из-за сплюснутости Земли); упавшие обломки не нарисованы, а числа в подписях измерены. В момент удара каждый обломок начинает со своей сегодняшней низшей точки, поэтому каждое облако начинается короткой линией, а не точкой: сопротивление воздуха с 2009 года опустило многие орбиты.",
  "drawnNote": "Иллюстрация: Iridium 33 показан формой семейства Iridium (корпус первых спутников был другим), Космос-2251 — меткой с кольцом, а каждый обломок — точкой одного размера; само столкновение не нарисовано.",
  "drawnNoteLamp": "Иллюстрация: столкновение произошло в тени Земли, поэтому Iridium 33 освещён лампой, чтобы его было видно; он показан формой семейства Iridium (корпус первых спутников был другим), Космос-2251 — меткой с кольцом, а каждый обломок — точкой одного размера; само столкновение не нарисовано.",
  "footMore": "Ещё",
  "footLess": "Свернуть",
  "srcOdqn09": "NASA Orbital Debris Quarterly News 13(2), апрель 2009 года: столкновение и его высота",
  "srcCelestrak": "CelesTrak, Iridium 33/Cosmos 2251 Collision: секунда, направление полёта каждого, массы, предсказанное расстояние, числа 2012 года",
  "srcJsr": "Jonathan’s Space Report 606: полуостров Таймыр, а также то, что Космос-2251 не работал с 1995 года и не имел двигателя",
  "srcSatcat": "Каталог спутников CelesTrak (SATCAT), прочитан 2026-11-23: сегодняшние числа и орбита каждого обломка",
  "srcWiki": "Википедия, столкновение спутников 2009 года: скорость сближения около 11,7 км/с"
};
// research train (ops): the Iridium-Cosmos Moment: end
// b200-c2-deep: begin -- the 3D stars over deep time, the variable stars worth going out for, the black holes against the EHT's pictures and the cards in the trips' voice (copy/en.deep.js, forge #141, #142, #149, #151), machine-drafted
Object.assign(COPY, {
  "depthNote": { "modelled": "Глубина смоделирована: измерены только расстояния до звёзд." },
  "starDeep": {
    "moved": "Звёзды {year}: каждая смещена по собственному измеренному движению (Hipparcos и Gaia, через HYG); продолжать эти движения по прямой так долго — модель.",
    "hidden": "Звёзды без измеренного движения так далеко от сегодняшнего дня не рисуются.",
    "noPluto": "Плутон и его спутники так далеко от сегодняшнего дня не рисуются: их эфемерида (astronomy-engine) содержит таблицу только для 0–4000 годов.",
    "selected": "{name} в это время на расстоянии {d} св. лет от Солнца (модель); карточка и подпись показывают сегодняшнее расстояние, {today}."
  },
  "varEvents": {
    "min": "{name} в минимуме",
    "max": "{name} близко к максимуму блеска",
    "minLine": "До {mag} звёздной величины, {alt}° над горизонтом, на {dir}.",
    "maxLine": "Около {mag} звёздной величины, {alt}° над горизонтом, на {dir}.",
    "minClass": "Рассчитано по измеренным минимумам (Kreiner 2004) и продолжено по периоду: с точностью примерно до четверти часа.",
    "maxClass": "Модель по периоду и эпохе из каталога: максимумы мириды приходят на недели раньше или позже.",
    "aria": "{title}, {when}. {line}"
  },
  "holeCompare": {
    "fromEarth": "Вид с Земли",
    "fromEarthTitle": "Встать на линию от дыры к Земле, север вверху, восток слева, как печатают снимки EHT",
    "compare": "Сравнить со снимком EHT",
    "compareTitle": "Показать снимок Event Horizon Telescope рядом с нарисованной дырой, оба с Земли, север вверху",
    "hide": "Скрыть снимок EHT",
    "caption": "EHT, {date}",
    "orient": "Север вверху, восток слева, как сейчас нарисована дыра.",
    "credit": "Снимки: EHT Collaboration, CC BY 4.0.",
    "source": "Источник",
    "alt": "Снимок {name} телескопом Event Horizon Telescope, {date}: оранжевое кольцо света вокруг тёмного центра.",
    "brightest": "С Земли, при севере вверху, нарисованное кольцо ярче всего при позиционном угле около {ours}° (измерено по рисунку); снимок EHT от {date} ярче всего около {theirs}°.",
    "approx": {
      "m87-star": "Совпадает: наклон (17° к лучу зрения) и угол джета на небе (288°) измерены (Walker et al. 2018), а при вращении потока по часовой стрелке (EHT 2019, статья V) приближающаяся сторона, усиленная своим движением, оказывается на юге. В линейной яркости по кольцу наша яркая сторона примерно в 2,5 раза ярче слабой (2,1 при размытии до 20 мкс дуги, как у EHT); у них 2,7 в 2017 году и 4,2 в 2018-м, так что наше совпадает с 2017-м. Приближённо: свет трассируется как вокруг невращающейся дыры, а газ — тонкий диск на круговых орбитах, а не горячий толстый поток моделей EHT. Их яркое пятно сдвинулось примерно на 30° за год; наше не движется.",
      "sgr-a-star": "Совпадает: вид под 30° к оси, как у лучших моделей статьи V EHT 2022, вращение по часовой стрелке, как у вспышек, увиденных GRAVITY. Выбрано: куда ось смотрит на небе — этого никто не измерил; она повёрнута так, чтобы яркая сторона пришлась туда, где ярче всего снимок EHT. Приближённо: свет трассируется вокруг невращающейся дыры и тонкого диска; снимок EHT — среднее за ночь потока, меняющегося за минуты, и его три ярких узла не все настоящие, говорят его авторы. Наша яркая сторона примерно в пять раз ярче слабой (4,5 при размытии до 20 мкс дуги), у них 1,7: при 30° круговые орбиты усиливают ближнюю сторону гораздо сильнее, чем показывает усреднение EHT за ночь."
    }
  },
  "cardVoice": {
    "readTitle": "Прочитать карточку вслух: цитата из Википедии синтетическим голосом путешествий",
    "credit": "Голос: Kokoro-82M (af_heart), синтетический голос, Apache-2.0; слова — из Википедии (CC BY-SA 4.0)."
  }
});
// b200-c2-deep: end

// b200-s1-fixes: begin -- the long mission clock's units (copy/en.moments.js momentPlayer metYears, metDays), machine-drafted
COPY.momentPlayer.metYears = "{y} г. {d} дн.";
COPY.momentPlayer.metDays = "{d} дн.";
COPY.truth.exoPacked = "наша сжатая копия от {date}"; // forge #88: which list an exoplanet came from
COPY.truth.exoLive = "список Архива, прочитанный {date}";
// The deep-sky catalogue's type phrases (data/dso.json `typeText`), lowercased, in this language: the card's lead and its
// "What it is" row read them through RULES.typeWords; a phrase not here stays English, which is data.
const S1_TYPES = {"pre-planetary nebula": "протопланетарная туманность", "two-lobed nebula of dust and gas": "двухлопастная туманность из пыли и газа", "globular cluster": "шаровое скопление", "open cluster": "рассеянное скопление", "dwarf spheroidal galaxy": "карликовая сфероидальная галактика", "wave of gas clouds in our galaxy": "волна газовых облаков в Млечном Пути", "ring galaxy": "кольцевая галактика", "spiral galaxy": "спиральная галактика", "emission nebula": "эмиссионная туманность", "planetary nebula": "планетарная туманность", "dwarf irregular galaxy": "карликовая неправильная галактика", "barred spiral galaxy": "спиральная галактика с перемычкой", "elliptical galaxy": "эллиптическая галактика", "lenticular galaxy": "линзовидная галактика", "h ii region nebula with cluster": "область H II со скоплением", "dwarf elliptical galaxy": "карликовая эллиптическая галактика", "h ii region nebula": "область H II", "barred irregular galaxy": "неправильная галактика с перемычкой", "ultra-faint dwarf galaxy": "сверхтусклая карликовая галактика", "dark nebula": "тёмная туманность", "young open cluster in an emission nebula": "молодое рассеянное скопление в эмиссионной туманности", "supernova remnant": "остаток сверхновой", "pulsar wind nebula": "туманность пульсарного ветра", "nebula with cluster": "туманность со скоплением", "milky way star cloud": "звёздное облако Млечного Пути", "optical double": "оптическая двойная", "asterism": "астеризм", "diffuse nebula": "диффузная туманность", "starburst galaxy": "галактика со вспышкой звездообразования", "dwarf irregular starburst galaxy": "карликовая неправильная галактика со вспышкой звездообразования", "transition dwarf galaxy, part irregular, part spheroidal": "переходная карликовая галактика, отчасти неправильная, отчасти сфероидальная", "barred irregular galaxy, seen edge-on": "неправильная галактика с перемычкой, видимая с ребра", "ultra-faint dwarf galaxy, or perhaps a star cluster": "сверхтусклая карликовая галактика или, возможно, звёздное скопление", "transition dwarf galaxy, part spheroidal, part irregular": "переходная карликовая галактика, отчасти сфероидальная, отчасти неправильная", "spiral galaxy, seen nearly edge-on and bursting with new stars": "спиральная галактика, видимая почти с ребра, полная новых звёзд", "peculiar galaxy with a giant black hole firing radio jets": "пекулярная галактика с гигантской чёрной дырой, выбрасывающей радиоджеты", "pair of open clusters": "пара рассеянных скоплений", "spiral galaxy seen exactly edge-on": "спиральная галактика, видимая точно с ребра", "reflection nebula": "отражательная туманность", "reflection and emission nebula": "отражательная и эмиссионная туманность", "spiral galaxy seen edge-on": "спиральная галактика, видимая с ребра", "barred spiral galaxy seen edge-on": "спиральная галактика с перемычкой, видимая с ребра", "spiral galaxy seen face-on": "спиральная галактика, видимая плашмя", "barred spiral galaxy seen nearly edge-on": "спиральная галактика с перемычкой, видимая почти с ребра", "pair of colliding galaxies": "пара сталкивающихся галактик", "cavity in the interstellar medium": "полость в межзвёздной среде", "light echo round an erupted star": "световое эхо вокруг вспыхнувшей звезды"};
const S1_PLACES = [[" in the large magellanic cloud", " в Большом Магеллановом Облаке"], [" in the small magellanic cloud", " в Малом Магеллановом Облаке"], [" in the milky way", " в Млечном Пути"], [" in the local group", " в Местной группе"]];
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
    "unnamed": "Безымянная звезда (AT-HYG {n})",
    "cite": "AT-HYG v4.0 (CC BY-SA 4.0, David Nash): положение и блеск из Tycho-2, расстояние из {dist}",
    "from": {
      "gaia-dr3": "Gaia DR3",
      "gaia-dr2": "Gaia DR2",
      "hipparcos": "Hipparcos",
      "gliese": "каталога Глизе",
      "other": "более старого каталога"
    },
    "error": "Расстояние точно примерно до ±{pct} % (параллакс, делённый на ошибку, около {poe}): смоделировано по типичной ошибке миссии при таком блеске ({mas} миллисекунды дуги), потому что в AT-HYG нет собственной ошибки этой звезды",
    "noError": "AT-HYG не даёт ошибки для этого расстояния",
    "guess": "Это расстояние — догадка: дальше 3 кпк (около 10 000 световых лет) параллакс составляет несколько десятых миллисекунды дуги, а собственной ошибки звезды в AT-HYG нет: он хранит только параллаксы больше их ошибки",
    "lineHyg": "Звёзды в 3D: 109 389 из HYG.",
    "lineAthyg": "Звёзды в 3D: 109 389 из HYG и {n} млн из AT-HYG, загружаемые вокруг камеры на ступени лестницы (до {k} млн одновременно) и рисуемые до {lim} звёздной величины от камеры, слабее, чем видит глаз, постепенно угасая.",
    "shell": "На сцене мира звёзды в 3D — только из HYG: {n} звёзд AT-HYG ярче 7,5 звёздной величины, если смотреть от Солнца, там не рисуются.",
    "why": {
      "low": "Низкое качество рисует только HYG.",
      "latched": "Частота кадров была низкой: только HYG.",
      "saver": "Экономия трафика: только HYG.",
      "none": ""
    },
    "gaiaHeld": "Gaia DR3 — не уровень: ЕКА разрешает данные своего архива только для некоммерческого использования (CC BY-NC 3.0 IGO).",
    "farTime": "Звёзды AT-HYG рисуются только на сегодняшнюю дату: вид далёкого времени использует только HYG."
  }
});
// b200-f10-stars3d: end
// b200-s4a-look: begin -- how a world is drawn (its card's note), the Earth in a card's breadcrumb and our missions' event titles in the date field (copy/en.js worldView, sky.bodies; copy/en.find.js dateJump.eventTitles; 2.0.0 look finding 8) and what a tap no figure of another sky reaches says (copy/en.later.js skyLore; finding 10), machine-drafted
COPY.worldView.nearer = "Объект {name} нарисован в истинном направлении, но ближе и крупнее, чем на самом деле, чтобы его было легко найти.";
COPY.worldView.asIs = "Объект {name} нарисован там, где он есть, в настоящем размере.";
COPY.sky.bodies.earth = "Земля";
COPY.dateJump.eventTitles = {
  "Into orbit round Mars": "На орбиту вокруг Марса",
  "Into orbit round Venus": "На орбиту вокруг Венеры",
  "Radar mapping begins": "Начало радарной съёмки",
  "Aerobraking": "Аэроторможение",
  "First flyby of Venus": "Первый пролёт мимо Венеры",
  "Second flyby of Venus": "Второй пролёт мимо Венеры",
  "First flyby of Mercury": "Первый пролёт мимо Меркурия",
  "Second flyby of Mercury": "Второй пролёт мимо Меркурия",
  "Third flyby of Mercury": "Третий пролёт мимо Меркурия",
  "Into orbit round Mercury": "На орбиту вокруг Меркурия",
  "Down on Mercury": "Падение на Меркурий",
  "Over the Sun's south pole": "Над южным полюсом Солнца",
  "Over the Sun's north pole": "Над северным полюсом Солнца",
  "Contact lost": "Связь потеряна",
  "Past asteroid Braille": "Мимо астероида Брайль",
  "Past comet Borrelly": "Мимо кометы Борелли",
  "Switched off": "Выключена",
  "Down on the Moon": "Падение на Луну",
  "Leaves the Moon": "Покидает Луну",
  "Mission ended": "Миссия завершена",
  "Launch": "Запуск",
  "Closest to Jupiter": "Ближе всего к Юпитеру",
  "Closest to Saturn": "Ближе всего к Сатурну",
  "The Pale Blue Dot": "Бледно-голубая точка",
  "The most distant thing we made": "Самое далёкое, что мы сделали",
  "The termination shock": "Ударная волна торможения",
  "Into interstellar space": "В межзвёздное пространство",
  "Closest to Uranus": "Ближе всего к Урану",
  "Closest to Neptune": "Ближе всего к Нептуну",
  "Jupiter's push": "Толчок от Юпитера",
  "Saturn's orbit": "Орбита Сатурна",
  "Closest to Pluto": "Ближе всего к Плутону",
  "Arrokoth": "Аррокот",
  "The first full-colour pictures": "Первые цветные снимки",
  "The first big batch of data": "Первая большая порция данных",
  "Back past Earth": "Снова мимо Земли",
  "Into orbit round Jupiter": "На орбиту вокруг Юпитера",
  "Past Venus": "Мимо Венеры",
  "Past Venus again": "Снова мимо Венеры",
  "Past Jupiter": "Мимо Юпитера",
  "Arrival at Saturn": "Прибытие к Сатурну",
  "Huygens let go": "Отделение Huygens",
  "Huygens lands on Titan": "Huygens садится на Титан",
  "Earth, seen from Saturn": "Земля, видимая с Сатурна",
  "The Grand Finale begins": "Начинается «Большой финал»",
  "Into Saturn": "В Сатурн",
  "Out of the shuttle": "Из шаттла",
  "The first asteroid visit": "Первое посещение астероида",
  "Past Earth a second time": "Мимо Земли второй раз",
  "Ida and its moon": "Ида и её спутник",
  "Into Jupiter": "В Юпитер",
  "Past Mars": "Мимо Марса",
  "Into orbit round Vesta": "На орбиту вокруг Весты",
  "Leaving Vesta": "Прощание с Вестой",
  "Into orbit round Ceres": "На орбиту вокруг Цереры",
  "The last contact": "Последний контакт",
  "Into the asteroid belt": "В пояс астероидов",
  "Past the farthest planet": "Дальше самой далёкой планеты",
  "The last signal": "Последний сигнал",
  "The first craft at Saturn": "Первый аппарат у Сатурна",
  "Past the orbit of Neptune": "За орбитой Нептуна",
  "Arrival at L2": "Прибытие в L2",
  "The first pictures": "Первые снимки",
  "Into orbit round the Moon": "На орбиту вокруг Луны",
  "The Eagle has landed": "Eagle сел",
  "One small step": "Один маленький шаг",
  "Leaving the Moon": "Взлёт с Луны",
  "Splashdown": "Приводнение",
  "Apollo 8 leaves for the Moon": "Apollo 8 летит к Луне",
  "Apollo 11 leaves for the Moon": "Apollo 11 летит к Луне",
  "Apollo 17, at night": "Apollo 17, ночью",
  "Flying again": "Снова в полёт",
  "Hubble goes up": "Hubble отправляется",
  "The last Shuttle from 39B": "Последний шаттл с 39B",
  "Past Mathilde": "Мимо Матильды",
  "A first pass of Eros": "Первый пролёт у Эроса",
  "Into orbit round Eros": "На орбиту вокруг Эроса",
  "Down on Eros": "Посадка на Эрос",
  "Through the coma of Wild 2": "Сквозь кому Вильда 2",
  "The capsule lands": "Капсула садится",
  "Past Tempel 1": "Мимо Темпеля 1",
  "The impact": "Удар",
  "Earth and Moon flyby": "Пролёт мимо Земли и Луны",
  "Past Hartley 2": "Мимо Хартли 2",
  "The course correction": "Коррекция курса",
  "Let go": "Отделение",
  "Europa and Io, on the way in": "Европа и Ио по пути",
  "Into Jupiter’s air": "В атмосферу Юпитера",
  "Landing in Jezero": "Посадка в Джезеро",
  "The first flight": "Первый полёт",
  "The first rock core": "Первый керн породы",
  "Two become one": "Двое становятся одним",
  "People move in": "Люди въезжают",
  "The last shuttle sets off": "Последний шаттл улетает",
  "Discovered": "Открыт",
  "Past Earth": "Мимо Земли",
};
// 2.0.0 look finding 10: a tap no figure of another people's sky reaches (copy/en.later.js skyLore)
COPY.skyLore.notHereTitle = "Здесь нет фигуры неба: {culture}";
COPY.skyLore.notHere = "Там, где вы нажали, не нарисовано ни одной фигуры неба ({culture}). Ближайшая — {name}, в {deg}°.";
COPY.skyLore.notHereNone = "Там, где вы нажали, не нарисовано ни одной фигуры неба ({culture}).";
COPY.skyLore.nearest = "История: {name}";
// b200-s4a-look: end

// redesign 2026-11-10: begin -- machine-drafted: the Games link of the explore panel (copy/en.js games), the rail's
// email updates (rail.subscribe), their popover and the row under Coming up (copy/en.subscribe.js emailUpdates;
// comingUp is the old subscribe.heading, moved)
COPY.rail.subscribe = "Новости по почте";
COPY.rail.coffee = "Угостите нас кофе";
COPY.rail.coffeeLabel = "Поддержать Space Radar на Buy Me a Coffee";
COPY.games = {"label": "Игры", "title": "Космические игры команды Space Radar (откроются в новой вкладке)", "href": "https://games.spaceradar.ai/"};
COPY.emailUpdates = {
  "title": "Бесплатные новости по почте",
  "text": "Выберите, о чём хотите узнавать. Ничего не придёт, пока вы не подтвердите.",
  "pick": "Выберите хотя бы одну",
  "news": "Новости Space Radar",
  "journal": "Журнал",
  "games": "Космические игры",
  "sky": "Небесные события",
  "models": "Модели Space Radar",
  "video": "Видео Space Radar",
  "email": "Адрес почты",
  "placeholder": "you@example.org",
  "button": "Подписаться",
  "sending": "Отправляем…",
  "retry": "Попробовать снова",
  "check": "Проверьте почту: мы отправили ссылку на {email}. Ничего не придёт, пока вы по ней не перейдёте.",
  "invalidEmail": "Этот адрес выглядит неверно.",
  "rateLimited": "Слишком много попыток отсюда. Попробуйте через несколько минут.",
  "busy": "Сегодня очень много подписок. Попробуйте завтра.",
  "sendFailed": "Не удалось отправить письмо. Попробуйте позже.",
  "invalidLists": "Выберите хотя бы один список.",
  "other": "Что-то пошло не так. Попробуйте снова.",
  "unreachable": "Не удалось связаться с сервером.",
  "privacy": "Мы храним ваш адрес и выбранные списки, больше ничего. Без следящих пикселей и подменённых ссылок. В каждом письме есть отписка в один клик.",
  "privacyLink": "Конфиденциальность",
  "honeypot": "Оставьте пустым",
  "close": "Закрыть",
  "comingUp": "Присылайте мне на почту, что будет",
  "skyButton": "Получать небесные события"
};
// redesign 2026-11-10: end

// internal #442: begin -- the seven sections the checker did not count (it read a hand-kept list of English files): moon cards, nebula and Carina/SMC texts, confidence, share views and presets
COPY.klass.moon = "Луна";
COPY.klassFar.candidate = "Кандидат в карликовые планеты";
COPY.templates.asteroid.leadCandidate = "{name} — крупный объект за орбитой Нептуна, который может оказаться карликовой планетой; МАС пока не приняла решения";
COPY.momentStories["curiosity-edl"] = {
  "title": "Curiosity: семь минут до Марса",
  "blurb": "6 августа 2012 года: Mars Science Laboratory от верхней границы марсианской атмосферы до кратера Гейла: теплозащитный экран, парашют, ракетный ранец и небесный кран по часам самого JPL.",
  "chEntry": "Атмосфера",
  "chHeat": "Пик нагрева",
  "chChute": "Парашют",
  "chPowered": "Торможение двигателями",
  "chCrane": "Небесный кран",
  "chLanded": "Касание",
  "ready": "Марс, за 30 с до атмосферы. Крейсерская ступень отделилась десять минут назад; Curiosity летит внутри аэрооболочки, теплозащитным экраном вперёд, со скоростью около 5.9 км/с. Часы: секунды от входа, 05:10:45.7 UTC 6 августа 2012 года.",
  "entry": "Вход, 05:10:45.7 UTC: на высоте 131 км над поверхностью места посадки (цифра NASA; точка входа лежит далеко выше по потоку от места), со скоростью 5.9 км/с. Аппарат летит под углом, с некоторой подъёмной силой, чтобы им можно было управлять.",
  "guided": "Небольшие двигатели на задней оболочке поворачивают подъёмную силу в S-образных кривых, чтобы сесть в цель (не нарисовано). Более девяти десятых торможения до парашюта выполняет воздух.",
  "heating": "Примерно на 80-й секунде: пик нагрева, около 2 100 °C на лицевой стороне экрана. Пик перегрузки наступает примерно через десять секунд; в этой реконструкции он составляет около 9.6 g.",
  "slow": "Свечение гаснет по мере того, как воздух густеет и скорость падает. За девять минут до входа аппарат сбросил два вольфрамовых блока по 75 кг, чтобы сместить центр масс с оси для полёта с подъёмной силой (не нарисовано).",
  "weights": "Примерно за 20 с до парашюта сбрасывается последний балласт: шесть блоков по 25 кг, чтобы вернуть вес на ось для спуска под куполом (не нарисовано).",
  "chute": "259.2 с, 05:15:04.9 UTC: открывается парашют на высоте 11 км и скорости около 405 м/с: купол диаметром около 16 м на 80 стропах длиной более 50 м каждая. Он нарисован в цветах реального полёта.",
  "shield": "278.9 с, 05:15:24.6 UTC: теплозащитный экран отделяется на высоте около 8 км при скорости 125 м/с и уходит в сторону. Камера спуска ровера начинает снимать поверхность, а радар ступени — измерять её.",
  "radar": "Под парашютом ровер висит внутри задней оболочки, подобранный под ракетным ранцем. Радар измеряет высоту и скорость; бортовой компьютер ждёт момента, чтобы отцепиться.",
  "backshell": "Примерно через 80 с после экрана, на высоте около 1.6 км и при скорости 80 м/с, задняя оболочка отпускает ровер и его ракетный ранец. Загораются все восемь посадочных двигателей, по 400–3 100 Н каждый.",
  "divert": "Ступень спуска уходит в сторону и делает манёвр на 300 м, чтобы держаться подальше от задней оболочки и парашюта, которые дрейфуют дальше (их падение здесь условно). Она замедляется до 0.75 м/с.",
  "skycrane": "412.9 с, 05:17:38.6 UTC: примерно на высоте 20 м ровер отпускается ступенью, и четыре из её восьми двигателей выключаются. Ступень опускает его на тросе длиной 7.6 м из трёх строп; колёса раскрываются.",
  "touchdown": "431.6 с, 05:17:57.3 UTC: касание примерно при 0.75 м/с в кратере Гейла, в 2.4 км от центра целевого эллипса. Семь минут и одиннадцать секунд после входа в атмосферу.",
  "cut": "Ровер ждёт две секунды, ощущая вес на колёсах, затем срабатывают пиропатроны, перерезающие тросы. Ступень уходит на полный ход.",
  "flyaway": "Ступень улетает и падает примерно в 650 м, чтобы не упасть на ровер (её путь здесь условный).",
  "earth": "Сигнал шёл до Земли 13 мин 48 с: 05:31:45.4 UTC, 22:31 по Пасадене. «Касание подтверждено. Мы в безопасности на Марсе!» (Аллен Чен, JPL).",
  "pathEdl": "опубликованные моменты событий, высоты и скорости, соединённые точечной массой, подогнанной под них; курс по компасу — наш",
  "pathDescent": "опубликованные скорости и моменты времени, последние 135 м ступени и небесный кран, соединённые между собой; уход ступени условный",
  "pathBackshell": "наш: задняя оболочка и её парашют дрейфуют и падают; их траектория в прочитанном материале не опубликована",
  "pathRover": "моменты JPL и 20 м и 0.75 м/с от NASA, трос разматывается в течение 18.7 с между ними",
  "srcJpl": "JPL, «Timeline of Major Mission Events During Curiosity's Landing» (моменты входа, парашюта, теплозащитного экрана, отделения ровера и касания)",
  "srcKit": "NASA, Mars Science Laboratory Landing press kit, июль 2012 (вход на высоте 131 км при 5.9 км/с, высоты и скорости парашюта, экрана и задней оболочки; общественное достояние)",
  "srcPowered": "Sell и др., «Powered Flight Design and Reconstructed Performance Summary for the Mars Science Laboratory Mission», AAS 13-424 (манёвр на 300 м)",
  "srcWiki": "Mars Science Laboratory, Википедия (парашют, трос, двигатели, падение ступени)"
};
COPY.momentStories["new-horizons-pluto"] = {
  "title": "New Horizons у Плутона",
  "blurb": "14 июля 2015 года: первый визит к Плутону, от шести часов до пролёта со скоростью 13.8 км/с, по траектории самого JPL: Плутон и Харон дисками, полумесяц позади.",
  "chApproach": "Сближение",
  "chClosest": "Наибольшее сближение",
  "chAway": "Взгляд назад",
  "chCharon": "Харон",
  "ready": "05:48 UTC, за шесть часов: в 300 000 км от Плутона, после более чем девяти лет и 3 миллиардов миль (NASA). Плутон и Харон пока точки. Часы считают секунды от наибольшего сближения по траектории Horizons JPL, 11:48:29 UT.",
  "approach": "Плутон около 2 380 км в поперечнике, Харон около 1 210 км; они обращаются друг вокруг друга каждые 6.4 суток. В этом воспроизведении Харон стоит над долготой 0 экватора Плутона, на расстоянии 19 591 км, там, где оба обращены друг к другу одной стороной (наш рисунок).",
  "last": "Зонд работает сам по себе: большую часть дня он направляет приборы на Плутон и не связан с управлением миссией (NASA). Его освещает сторона Солнца, он движется к линии, где на Плутоне заканчивается день.",
  "closest": "Наибольшее сближение с Плутоном: 12 490 км над поверхностью при 13.78 км/с по траектории JPL в 11:48:29 UT. График NASA даёт около 7:49 EDT, 11:49:57 UTC, на высоте 12 500 км и при 30 800 миль в час; 88 с между двумя часами здесь не сведены.",
  "pluto": "Зонд сейчас летит над ночной стороной Плутона: около пяти минут назад он пересёк линию между днём и ночью и смотрит назад на освещённую планету. Против света дымка Плутона светилась бы (не нарисовано: рисуется только край планеты).",
  "away": "Позади Плутон — полумесяц, который истончается по мере удаления зонда. До Земли 4.77 миллиарда км, 4 часа 25 минут по радио (наш расчёт по положениям планет).",
  "charon": "Примерно через 14 минут после Плутона — Харон: на расстоянии менее 28 860 км (NASA). В этом воспроизведении он ближе всего в 12:02:36 UT, то есть секунда Плутона по JPL плюс 14 мин 7 с; Википедия даёт 12:02:22.",
  "clock": "То, что зонд видит сейчас, доходит до Земли на 4 часа 25 минут позже, и ответ шёл бы столько же обратно: вести его с Земли было бы невозможно.",
  "home": "Около 00:53 UTC 15 июля (20:53 EDT 14-го) пришёл сигнал «phone home»: New Horizons пережил пролёт и был в порядке (журнал Astronomy, по данным NASA).",
  "pathFlyby": "Траектория зонда относительно Плутона по файлу Horizons JPL, которым располагает этот сайт; его ориентация нарисована носом вперёд и принадлежит нам",
  "srcTimetable": "График встречи 14 июля 2015 года, опубликованный NASA: «Pluto's time to shine just hours away» (наибольшее сближение, 30 800 миль в час, Харон через 14 минут)",
  "srcHorizons": "JPL Horizons, зонд -98 относительно Плутона (траектория: скорость изменения дальности меняет знак между 11:48 и 11:49 UT), и файл этого сайта",
  "srcWiki": "New Horizons, Википедия (наибольшее сближение с Хароном, 12:02:22 UTC)",
  "srcPhone": "«Phoning home from Pluto», журнал Astronomy (сигнал в 20:53 EDT)"
};
Object.assign(COPY, {
  "deepCarina": {
    "card": {
      "carina": "Свет взят с фотографии ESO, форма восстановлена по работам Смита и др. (2000) и Смита и Брукса (2008): полость из двух долей, выдутая его скоплениями, светящаяся стенка за Эта Киля и тёмная V-образная полоса пыли впереди. Пока не проверено астрономом."
    },
    "rows": {
      "dso-carina-nebula": [
        [
          "Её форма в глубину",
          "Восстановлено. В самом крупном масштабе туманность — полость из двух долей шириной около 40 парсеков, вытянутая вдоль оси, перпендикулярной плоскости Млечного Пути. Свечение нарисовано на дальней стенке полости; глубина каждой доли не измерена."
        ],
        [
          "Впереди",
          "Тёмная V-образная полоса — пыль и молекулярный газ перед светящимся газом, как и наблюдается. Насколько далеко перед ним, не измерено: она нарисована в 20 световых годах перед скоплениями."
        ],
        [
          "Её звёзды",
          "Эта Киля и четырнадцать её самых ярких горячих звёзд на измеренных местах; их глубина не измерена, поэтому они стоят в одной плоскости. Скопления Trumpler 14 и 16 — засеянная выборка их звёзд."
        ],
        [
          "Проверка",
          "Эта модель пока не проверена астрономом."
        ]
      ]
    },
    "how": "Инфракрасные снимки всей туманности показывают одну структуру: пузырь с двумя долями, выдутыми из плоскости Млечного Пути скоплениями в его середине (Смит и др., 2000). Эта Киль внутри: её свет отражается сквозь Keyhole, а окружающая пыль скрывает светящийся газ за ней, но не перед ней."
  },
  "deepSmc": {
    "card": {
      "smc": "Эта модель построена по её фотографии и подсчётам собственных звёзд Gaia, с глубиной вдоль нашей луча зрения, измеренной по её пульсирующим цефеидам и старым красным гигантам (Ripepi и др., 2017; Scowcroft и др., 2016; Tatton и др., 2021). Пока не проверено астрономом."
    },
    "rows": {
      "dso-smc": [
        [
          "Её форма в глубину",
          "Это не плоский диск: её молодые звёзды тянутся более чем на 25 000 парсеков вдоль нашего луча зрения, северо-восточный конец ближе всего к нам, а старые звёзды лежат около плоскости, наклонённой примерно на 40°. Измерено как тенденции; глубина каждой нарисованной звезды — модель, а не измерение."
        ],
        [
          "Вокруг неё",
          "Магеллановы Мост и Поток: водородный газ, вытянутый из Облаков, картированный по его радиоизлучению (HI4PI). Ни глаз, ни камера его не видят, поэтому он нарисован слабо и в ложных цветах. Где он лежит вдоль нашего луча зрения, — модель: закреплён только его конец у Облаков."
        ],
        [
          "Проверка",
          "Эта модель пока не проверена астрономом."
        ]
      ]
    },
    "how": "Астрономы измерили расстояния до сотен её цефеид — звёзд, по пульсациям которых видно, насколько они яркие. Они выстроены в полосу длиной более 25 000 парсеков, направленную почти на нас, северо-восточным концом ближе: Малое Облако разрывает Большое (Ripepi и др., 2017)."
  },
  "moonCard": {
    "lead": "{name} — спутник {planet}",
    "leadBackwards": "{name} — спутник {planet}, обращающийся в направлении, противоположном движению {planet} вокруг Солнца (обратное движение)",
    "leadFar": "{name} — спутник {parent}",
    "leadFarKnown": "{name} — спутник {parent}, открыт в {year} году",
    "leadAsteroid": "{name} — спутник астероида {parent}",
    "leadAsteroidKnown": "{name} — спутник астероида {parent}, открыт в {year} году",
    "leadFarWorld": "{name} — спутник далёкого тела {parent}",
    "across": "около {n} км в поперечнике",
    "acrossRange": "около {lo}–{hi} км в поперечнике",
    "acrossAtMost": "менее {n} км в поперечнике",
    "lap": "полный оборот занимает {n}",
    "lapDays": "{n} суток",
    "lapYears": "{n} лет",
    "lapHours": "{n} ч",
    "distance": "в среднем {n} км от центра {planet}",
    "found": "открыт в {year} году",
    "size": "его размер не измерен",
    "clsIllustrative": "орбита по эфемериде JPL, положение на ней условно",
    "rows": {
      "orbits": "Обращается вокруг",
      "lap": "Один оборот",
      "mean": "Среднее расстояние от центра {planet}",
      "shape": "Форма орбиты",
      "across": "Поперечник",
      "found": "Открыт",
      "designation": "Предварительное обозначение",
      "place": "Его положение на орбите",
      "moonOf": "Спутник",
      "separation": "Среднее расстояние от своего центрального тела",
      "reported": "Сообщено",
      "lapKnown": "Один оборот, по сообщению"
    },
    "values": {
      "km": "{n} км",
      "days": "{n} суток",
      "years": "{n} лет",
      "hours": "{n} ч",
      "shapeNear": "почти окружность (эксцентриситет {e})",
      "shape": "эллипс (эксцентриситет {e})",
      "shapeLong": "вытянутый эллипс (эксцентриситет {e})",
      "acrossMeasured": "{n} км",
      "acrossRange": "от {lo} до {hi} км",
      "acrossAtMost": "менее {n} км",
      "acrossNone": "не измерен",
      "foundBy": "{year}, {by}",
      "foundYear": "{year}",
      "placeGood": "оставался в пределах {deg}° от положения JPL у {n} проверенных спутников его типа через десять и двадцать два месяца после {epoch}",
      "placeLost": "неизвестно: спутники его типа отклонялись от положения JPL до {deg}° в течение года после {epoch}",
      "placeUnchecked": "неизвестно: у JPL сейчас нет его положения",
      "sameAsParent": "нарисован у своего центрального тела: JPL не приводит вокруг него орбиты",
      "backwards": "против движения планеты вокруг Солнца (обратное движение)",
      "forwards": "по движению планеты вокруг Солнца"
    },
    "orbitKnown": "орбита — по данным JPL на {epoch}, из эфемериды спутников, и спутник движется по ней со средним периодом JPL; спутники такого рода (оборот 100 суток и более, орбита, которую Солнце сильно не искривляет) проверялись по JPL на {days}, {n} из них, и ни один не отклонялся от положения JPL больше чем на {deg}°",
    "orbitKnownLost": "орбита — по данным JPL на {epoch}, из эфемериды спутников, и она настоящая; при движении со средним периодом JPL спутники такого рода (быстрый оборот или орбита, которую Солнце сильно искривляет) отклонялись на {deg}° от положения JPL в течение года, поэтому где именно этот спутник на орбите, нам неизвестно, а отметка на ней условна",
    "orbitKnownUnchecked": "орбита — средняя орбита JPL на {epoch}, потому что у JPL нет положения этого спутника на 1 января 2026 года; спутник движется по ней со средним периодом JPL; проверить ничего не удалось, поэтому его место на орбите условно",
    "orbitFar": "размер, форма и оборот орбиты взяты из указанной ниже статьи; её наклон и положение спутника на ней нам неизвестны, поэтому кольцо нарисовано плоским в эклиптике, а отметка на нём условна",
    "orbitFarTilted": "размер, форма, оборот и наклон орбиты взяты из указанной ниже статьи; положение спутника на ней нам неизвестно, поэтому отметка условна",
    "orbitFull": "орбита и положение спутника на ней взяты из указанной ниже статьи, датированной {epoch}; чем дальше часы от этого дня, тем менее надёжно положение",
    "atParent": "у JPL нет орбиты этого спутника вокруг {parent}: он нарисован на месте {parent}, а расстояние до {parent} не рисуется",
    "drawn": "нарисован точкой на своей орбите: никто не фотографировал его форму, поэтому её не рисуют",
    "drawnBig": "нарисован точкой на своей орбите: его размер измерен, а форма нет, поэтому её не рисуют",
    "candidate": "{name} — крупный объект за орбитой Нептуна, который может оказаться карликовой планетой; МАС пока не приняла решения",
    "candidateWhy": "Размер: {src}.",
    "sourceMoons": "NASA/JPL Solar System Dynamics, средние элементы спутников планет и обстоятельства открытия (ssd.jpl.nasa.gov/sats), прочитано {read}; орбита на {epoch} по JPL Horizons",
    "sourceCompanion": "NASA/JPL Small-Body Database, спутники {parent} (ssd-api.jpl.nasa.gov/sbdb.api), прочитано {read}",
    "sourceFar": "{ref}; прочитано по статье Википедии о {name} (CC BY-SA 4.0) {read}",
    "sourceBody": "NASA/JPL Small-Body Database, {name} (орбита решена {solution}), прочитано {read}",
    "layerMoons": "Все спутники Юпитера, Сатурна, Урана, Нептуна и Плутона, о которых карта не имела записей, каждый на своей орбите на 1 января 2026 года.",
    "layerCompanions": "Спутники астероидов и далёких тел, в том числе спутники карликовых планет, и крупные объекты за орбитой Нептуна, которые могут оказаться карликовыми планетами."
  },
  "deepNebulae": {
    "card": {
      "m8": "Свет — с фотографии (ESO); форма восстановлена: светящийся газ на ближней стороне тёмного облака, Песочные часы вокруг Herschel 36, тёмная полоса впереди и скопление NGC 6530 перед ней (по Tothill и др., 2008). Пока не проверено астрономом.",
      "m20": "Свет — с фотографии (Обсерватория Рубина); форма восстановлена: молодой пузырь светящегося газа вокруг его O-звезды, рассечённый тремя тёмными полосами впереди, в синем свете, который его звёзды рассеивают от окружающей пыли (по Lefloch и Cernicharo, 2000). Пока не проверено астрономом.",
      "m16": "Свет — с фотографии (ESO); форма восстановлена: полость, выдутая скоплением NGC 6611 в его облаке, её светящаяся дальняя стенка и Столпы Творения впереди, с остриями, обращёнными к скоплению (по Hester и др., 1996, и McLeod и др., 2015). Пока не проверено астрономом.",
      "m17": "Свет — с фотографии (ESO); форма восстановлена: светящийся газ на краю гигантского тёмного облака, его яркая перемычка — фронт, видимый почти с ребра (по Pellegrini и др., 2007). Пока не проверено астрономом.",
      "rosette": "Свет — с фотографии (NOIRLab); форма восстановлена: толстое кольцо светящегося газа вокруг полости, которую ветра скопления NGC 2244 выдули в тонком, листообразном облаке (по Wareing и др., 2018). Пока не проверено астрономом.",
      "california": "Свет — с фотографии (NOIRLab); её форма в глубину не измерена: нарисована как длинный тонкий лист водорода, освещённый Xi Persei. Пока не проверено астрономом.",
      "north-america": "Свет — с фотографии (NOIRLab); форма восстановлена: одна область светящегося газа вокруг звезды Bajamar, которую разделяет тёмное облако LDN 935 впереди, на Северную Америку и Пеликан (по Kuhn и Hillenbrand, 2020). Пока не проверено астрономом.",
      "cats-paw": "Свет — с фотографии (ESO); форма восстановлена: пузыри светящегося газа, выдутые вдоль тёмной нити длиной около 50 парсеков, — подушечки лапы (по Arzoumanian и др., 2022). Пока не проверено астрономом."
    },
    "rows": {
      "dso-m8": [
        [
          "Её форма в глубину",
          "Восстановлено. Светящийся газ лежит на ближней стороне тёмного облака, глубже всего у Песочных часов; насколько глубоко, не измерено."
        ],
        [
          "Впереди",
          "Тёмная полоса, давшая туманности имя, и маленькие тёмные глобулы — пыль перед свечением; насколько далеко впереди, не измерено. Скопление NGC 6530 — засеянная выборка её звёзд."
        ],
        [
          "Её свет",
          "Измерено: свет каждой точки — это свет её фотографии, со снятыми звёздами (яркие нарисованы как звёзды). Со стороны наблюдателя модель показывает именно этот свет; повёрнутый, тот же свет ложится на восстановленные стенки."
        ],
        [
          "Проверка",
          "Эта модель пока не проверена астрономом."
        ]
      ],
      "dso-m20": [
        [
          "Её форма в глубину",
          "Восстановлено. Пузырь светящегося газа вокруг её O-звезды; часть света нарисована на дальней стороне, часть — на ближней; ни одна из глубин не измерена. Синий свет нарисован на облаке позади."
        ],
        [
          "Впереди",
          "Три тёмные полосы — пыль, видимая на фоне свечения; насколько далеко впереди, не измерено."
        ],
        [
          "Её свет",
          "Измерено: свет каждой точки — это свет её фотографии, со снятыми звёздами (яркие нарисованы как звёзды). Со стороны наблюдателя модель показывает именно этот свет; повёрнутый, тот же свет ложится на восстановленные стенки."
        ],
        [
          "Проверка",
          "Эта модель пока не проверена астрономом."
        ]
      ],
      "dso-m16": [
        [
          "Её форма в глубину",
          "Восстановлено. Свечение нарисовано на дальней стенке полости за скоплением; насколько глубока полость, не измерено."
        ],
        [
          "Столпы",
          "Колонны пыли и газа, с остриев которых свет скопления сдувает вещество, как и наблюдается. Они нарисованы как пыль перед светящейся стенкой; их глубина не измерена."
        ],
        [
          "Её свет",
          "Измерено: свет каждой точки — это свет её фотографии, со снятыми звёздами (яркие нарисованы как звёзды). Со стороны наблюдателя модель показывает именно этот свет; повёрнутый, тот же свет ложится на восстановленные стенки."
        ],
        [
          "Проверка",
          "Эта модель пока не проверена астрономом."
        ]
      ],
      "dso-m17": [
        [
          "Её форма в глубину",
          "Восстановлено. Светящийся газ на краю гигантского тёмного облака к западу; её яркая перемычка — место, где газ встречается с облаком, видимое почти с ребра, как и наблюдается. Глубины не измерены."
        ],
        [
          "Её звёзды",
          "Её скопление, NGC 6618, в основном скрыто пылью: несколько её горячих звёзд нарисованы на измеренных местах, остальные — засеянная выборка."
        ],
        [
          "Её свет",
          "Измерено: свет каждой точки — это свет её фотографии, со снятыми звёздами (яркие нарисованы как звёзды). Со стороны наблюдателя модель показывает именно этот свет; повёрнутый, тот же свет ложится на восстановленные стенки."
        ],
        [
          "Проверка",
          "Эта модель пока не проверена астрономом."
        ]
      ],
      "dso-rosette-nebula": [
        [
          "Её форма в глубину",
          "Восстановлено. Толстое кольцо вокруг полости, выдутой ветрами её скопления в тонком, листообразном облаке; часть света нарисована на дальней поверхности кольца, часть — на ближней. Ни одна из глубин не измерена."
        ],
        [
          "Её звёзды",
          "Горячие звёзды скопления NGC 2244 на измеренных местах, остальные — засеянная выборка; их глубины не измерены."
        ],
        [
          "Её свет",
          "Измерено: свет каждой точки — это свет её фотографии, со снятыми звёздами (яркие нарисованы как звёзды). Со стороны наблюдателя модель показывает именно этот свет; повёрнутый, тот же свет ложится на восстановленные стенки."
        ],
        [
          "Проверка",
          "Эта модель пока не проверена астрономом."
        ]
      ],
      "dso-california-nebula": [
        [
          "Её форма в глубину",
          "Не измерена. Нарисована как длинный тонкий лист светящегося водорода, рельеф которого следует за яркостью: иллюстрация её глубины, а не измерение."
        ],
        [
          "Её звезда",
          "Xi Persei, горячая звезда, которая её подсвечивает, на измеренном месте."
        ],
        [
          "Её свет",
          "Измерено: свет каждой точки — это свет её фотографии, со снятыми звёздами (яркие нарисованы как звёзды). Со стороны наблюдателя модель показывает именно этот свет; повёрнутый, тот же свет ложится на восстановленные стенки."
        ],
        [
          "Проверка",
          "Эта модель пока не проверена астрономом."
        ]
      ],
      "dso-north-america-nebula": [
        [
          "Её форма в глубину",
          "Восстановлено. Северная Америка и Пеликан — одна область светящегося газа вокруг звезды Bajamar; свечение нарисовано на её дальней стороне, на неизмеренной глубине."
        ],
        [
          "Впереди",
          "Тёмное облако LDN 935 лежит перед свечением и делит его надвое на нашем небе; насколько далеко впереди, не измерено."
        ],
        [
          "Её свет",
          "Измерено: свет каждой точки — это свет её фотографии, со снятыми звёздами (яркие нарисованы как звёзды). Со стороны наблюдателя модель показывает именно этот свет; повёрнутый, тот же свет ложится на восстановленные стенки."
        ],
        [
          "Проверка",
          "Эта модель пока не проверена астрономом."
        ]
      ],
      "dso-cats-paw-nebula": [
        [
          "Её форма в глубину",
          "Восстановлено. Каждая подушечка — пузырь светящегося газа вдоль тёмной нити; их размеры измерены на небе, глубины — нет."
        ],
        [
          "Её свет",
          "Измерено: свет каждой точки — это свет её фотографии, со снятыми звёздами (яркие нарисованы как звёзды). Со стороны наблюдателя модель показывает именно этот свет; повёрнутый, тот же свет ложится на восстановленные стенки."
        ],
        [
          "Проверка",
          "Эта модель пока не проверена астрономом."
        ]
      ]
    },
    "how": "Фотография фиксирует, сколько света приходит от каждой точки туманности, но не то, на каком расстоянии вдоль нашего луча зрения она находится. Эти модели сохраняют свет каждой туманности и кладут его на стенки, форма которых повторяет то, что измерили астрономы: пузырь, полость, кольцо или пузыри, с пылью, которую они видели впереди."
  },
  "confidence": {
    "title": "Откуда мы это знаем",
    "onlyMeasured": "Только измеренные",
    "onlyMeasuredTitle": "Показать только точки, которые видел инструмент в известный момент",
    "all": "Все",
    "allTitle": "Показать все точки снова",
    "status": "Показано точек: {n} из {m}",
    "scope": "Фильтрует точки; звёздное поле остаётся прежним.",
    "railNote": "Часть точек скрыта: Откуда мы это знаем"
  },
  "views": {
    "row": "Виды прибытия",
    "label": "Виды этого места",
    "curatedLabel": "Из таблицы",
    "savedLabel": "Сохранено здесь",
    "act": "{act}: {what}",
    "go": "Перейти",
    "copy": "Копировать",
    "remove": "Удалить",
    "save": "Сохранить этот вид",
    "saveTitle": "Запоминает, где стоит камера, только в этом браузере",
    "saved": "Вид сохранён в этом браузере.",
    "savedPage": "Хранится, пока эта страница не закрыта.",
    "full": "Сохранено двенадцать видов. Сначала удалите один.",
    "copied": "Ссылка на этот вид скопирована.",
    "copyRefused": "Не удалось скопировать. Ссылка находится в адресной строке.",
    "none": "Пока ничего не сохранено.",
    "goTitle": "Перелететь туда и встать там, где был кадр",
    "copyTitle": "Ссылка, открывающая этот вид",
    "removeTitle": "Забыть этот вид",
    "pose": "{az}° вокруг, {pol}° от полюса, {km} км",
    "away": "на {km} км",
    "curated": {
      "above": "Сверху над плоскостью",
      "inPlane": "В плоскости"
    },
    "aboveTitle": "Сверху над плоскостью планет: взгляд вниз на северную сторону Солнечной системы",
    "inPlaneTitle": "В плоскости планет: на уровне их орбит, сбоку"
  },
  "presets": {
    "row": "Фото-пресеты",
    "label": "Фото-пресеты",
    "go": "Открыть",
    "science": "Научный кадр",
    "scienceNote": "Измеренный вид, подпись включена",
    "cinematic": "Кинематографический кадр",
    "cinematicNote": "Широкий, длиннофокусный объектив, длинная выдержка",
    "telescope": "Вид в телескоп",
    "telescopeNote": "Самый узкий объектив, квадрат",
    "card": "Карточка объекта",
    "cardNote": "Портрет, метка на сохранённом снимке",
    "title": "{name}: {note}"
  }
});
// internal #442: end
// ds2: begin -- the words of the Homunculus Nebula and Cassiopeia A (copy/en.deepdata.js), machine-drafted
Object.assign(COPY, {
  "deepHomunculus": {
    "card": {
      "homunculus": "Её форма — опубликованная трёхмерная модель, построенная по измеренной скорости каждой части туманности (Штеффен и др., 2014), повёрнутая и масштабированная по измерениям Смита (2006). Яркость и крапчатость иллюстративны. Модель: Центр космических полётов Годдарда НАСА/Эд Кэмпион и UNAM/В. Штеффен, через ESO. Астроном её ещё не проверил."
    },
    "rows": {
      "dso-homunculus-nebula": [
        [
          "Её форма",
          "Измерена. Трёхмерная модель по доплеровскому смещению её водорода, прочитанному вдоль 92 полос туманности на Очень Большом Телескопе ESO (Штеффен и др., 2014). Отверстие на каждом полюсе, жёлоб вокруг него и два бугра у талии есть в данных."
        ],
        [
          "Её наклон и размер",
          "Измерены. Дальняя доля направлена на северо-запад, на 41° от луча зрения; ближняя на столько же направлена к нам. В 2005 году каждый полюс был на расстоянии 21 690 расстояний Земля–Солнце от звезды (Смит, 2006)."
        ],
        [
          "Она растёт",
          "Каждая часть летит прямо со своей скоростью со времён извержения 1840-х годов, поэтому размер следует дате на часах. До извержения она не рисуется."
        ],
        [
          "Её поверхность",
          "Иллюстративна. Яркость и крапчатость изображают пыль, освещённую звездой изнутри; в модели есть только форма. Вид «Измеренное» убирает крапчатость."
        ],
        [
          "Трёхмерная модель",
          "Центр космических полётов Годдарда НАСА/Эд Кэмпион и UNAM/В. Штеффен, через ESO (CC BY 4.0). Ни одна точка не сдвинута."
        ],
        [
          "Проверка",
          "Этот рисунок ещё не проверен астрономом."
        ]
      ]
    },
    "how": "Газ, летящий к нам, смещает свет в синюю сторону, а удаляющийся — в красную, а Гомункул равномерно расширяется с 1840-х годов, поэтому скорость точки вдоль луча зрения говорит и о том, насколько она впереди звезды или позади. Астрономы прочли скорость её водорода вдоль 92 полос туманности и построили по ней форму (Штеффен и др., 2014)."
  },
  "deepSn1987a": {
    "card": {
      "sn1987a": "Кольца нарисованы такого размера и наклона, какие астрономы измерили по световым эхо взрыва и по движению самих колец (Sugerman и др., 2005; Panagia, 2003; Tziamtzis и др., 2011). Точки, которыми они отмечены, и цвета иллюстративны. Астроном ещё не проверял."
    },
    "rows": {
      "dso-sn-1987a": [
        [
          "Экваториальное кольцо",
          "Измерено. Радиус около 0,8 угловой секунды, что на расстоянии 51,4 тысячи парсек составляет около двух третей светового года; наклон 43° от вида «плашмя», северный край ближе к нам (Panagia, 2003; Sugerman и др., 2005)."
        ],
        [
          "Внешние кольца",
          "Измерено. Два больших кольца радиусом около 1,4 и 1,6 светового года, по одному с каждой стороны от плоскости звезды, наклонены примерно на 45° и 38° (Sugerman и др., 2005; Tziamtzis и др., 2011). Южное не совсем эллипс."
        ],
        [
          "Как далеко",
          "Задержка свечения внутреннего кольца после взрыва даёт его истинный размер; его размер на небе даёт расстояние до сверхновой: 51,4 ± 1,2 тысячи парсек (Panagia, 2003)."
        ],
        [
          "Не нарисовано",
          "Яркие узлы кольца, обломки внутри него, более крупные туманности дальше и медленный рост кольца (около 10 км/с)."
        ],
        [
          "Точки и цвета",
          "Иллюстративно. Каждое кольцо нарисовано как плоский эллипс из точек; тёплый и бледно-голубой цвета лишь различают кольца."
        ],
        [
          "Проверка",
          "Этот рисунок ещё не проверен астрономом."
        ]
      ]
    },
    "how": "Вспышка взрыва осветила кольца, и её свет дошёл до нас от дальней стороны кольца позже, чем от ближней. Эта задержка даёт настоящий размер кольца, а размер, который оно занимает на небе, даёт расстояние. Внешние кольца размещены по эхо вспышки на близком газе (Sugerman и др., 2005)."
  },
  "deepCasA": {
    "card": {
      "casa": "Каждая точка — место, где измерен этот газ: его скорость к нам или от нас даёт глубину (ДеЛани и др., 2010). Цвета — условные обозначения, а не то, что увидел бы глаз. Модель: NASA/CXC/MIT/Т. Делани и др. Астроном её ещё не проверил."
    },
    "rows": {
      "dso-cassiopeia-a": [
        [
          "Зелёный",
          "Железо, увиденное в рентгене телескопом «Чандра». Измеренные места."
        ],
        [
          "Жёлтый",
          "Аргон и кремний, увиденные в рентгене и в инфракрасном свете, с двумя струями и внешними узлами, увиденными в видимом свете. Измеренные места."
        ],
        [
          "Красный",
          "Холодный кремний в середине, увиденный в инфракрасном свете телескопом «Спитцер»: обломки, которые ударная волна, идущая внутрь, ещё не нагрела. Измеренные места."
        ],
        [
          "Синяя оболочка",
          "Внешняя ударная волна, 153 угловые секунды от центра. Смоделирована: гладкая сфера измеренного размера вместо настоящих волокон, как и в модели самой «Чандры»."
        ],
        [
          "Белая точка",
          "Нейтронная звезда, оставшаяся после взрыва. Её место на небе измерено; глубина — нет."
        ],
        [
          "Как известна её глубина",
          "Обломки разлетаются прямо из одной точки со времени взрыва, поэтому газ, движущийся к нам, находится перед этой точкой, а удаляющийся — за ней: каждые 1 000 км/с — это 22 угловые секунды глубины."
        ],
        [
          "Она растёт",
          "По часам каждая часть растёт со своей измеренной скоростью: 0,3 % в год у свободных обломков, 0,2 % у замедленного рентгеновского газа, около 4 900 км/с у ударной волны. До 1671 года она не рисуется."
        ],
        [
          "Яркость",
          "В модели её нет. Каждая точка одного цвета одинаково ярка, а её размер — это резкость данных, а не размер сгустка."
        ],
        [
          "Трёхмерная модель",
          "NASA/CXC/MIT/Т. Делани и др., по файлам Рентгеновского центра «Чандра». Прорежена до 24 219 точек."
        ],
        [
          "Проверка",
          "Этот рисунок ещё не проверен астрономом."
        ]
      ]
    },
    "how": "Каждый химический элемент светится своими цветами, а движущийся к нам или от нас газ их сдвигает, поэтому телескоп, раскладывающий свет, находит, как быстро движется вдоль луча зрения каждое пятно железа, кремния или аргона. Раз всё вылетело из одной точки около 350 лет назад, эта скорость — ещё и расстояние перед этой точкой или за ней: рентген «Чандры» и инфракрасный свет «Спитцера» вместе дали первую трёхмерную карту взорвавшейся звезды (ДеЛани и др., 2010)."
  }
});
// ds2: end
// ds3: begin -- the words of the Vela pulsar wind nebula and the Cat's Eye (copy/en.deepdata.js), machine-drafted
Object.assign(COPY, {
  "deepVela": {
    "card": {
      "vela": "Два кольца рентгеновского света и пара джетов, нарисованные по геометрии, подогнанной к снимку «Чандры» (Нг и Романи, 2004 и 2008). Длина джетов и то, какой конец оси ближе, смоделированы; цвет иллюстративный. Ещё не проверено астрономом."
    },
    "rows": {
      "dso-vela-pulsar-wind-nebula": [
        [
          "Два кольца",
          "Измерены. Подогнаны к рентгеновскому снимку «Чандры»: радиус каждого кольца 21,25 угловой секунды, ось вращения наклонена на 63,6° к лучу зрения и направлена под позиционным углом 130,6° на небе, кольца разнесены на 11,61 угловой секунды, как мы их видим (Нг и Романи, 2004, 2008)."
        ],
        [
          "Почему одна сторона ярче",
          "Измерено. Поток вдоль каждого кольца движется со скоростью 0,44 скорости света, из-за чего ярче сторона, идущая к камере; картина меняется при повороте вида."
        ],
        [
          "Джеты",
          "Их скорость измерена (0,45 скорости света). Длина и яркость смоделированы: настоящий джет изгибается и меняется от года к году."
        ],
        [
          "Какой конец ближе",
          "Смоделировано. В статьях не сказано, какой конец оси направлен к нам."
        ],
        [
          "Цвет",
          "Иллюстративно. Рентгеновские лучи — не свет, который видит глаз; они нарисованы фиолетово-синим."
        ],
        [
          "Проверка",
          "Этот рисунок ещё не проверен астрономом."
        ]
      ]
    }
  },
  "deepCatsEye": {
    "card": {
      "catseye": "Его части, углы и скорости взяты из опубликованной 3D-модели (Клермон, Штеффен и Конинг, 2022); размеры считаны со снимка «Хаббла». Цвета иллюстративные. Ещё не проверено астрономом."
    },
    "rows": {
      "dso-cats-eye-nebula": [
        [
          "Его части",
          "Измерены. Яйцевидная внутренняя оболочка внутри внешней из двух круглых долей, кольцо на талии, два сгустка на оси и два джета: модель, подогнанная к снимку «Хаббла» и пяти картам скорости газа (Клермон и др., 2022)."
        ],
        [
          "Два неполных кольца",
          "Измерены. Каждое — основание конуса в 38° от оси, наклонённого на 17°, открытого на 300° оборота: след джета, который качался и так и не завершил круг. Где лежит каждый разрыв, смоделировано."
        ],
        [
          "Скорости",
          "Измерены. Всё движется прямо наружу: внешняя оболочка со скоростью 25–33,5 км/с, кольцо на талии — 24, сгустки — 44, джеты — 72. Возраст модели 2 136 лет, на расстоянии 4 272 световых лет (Gaia)."
        ],
        [
          "Размеры и ось",
          "Считаны со снимка «Хаббла» командой Space Radar с точностью около десятой доли: в статье модель показана на рисунках, а не в таблице."
        ],
        [
          "Наклон",
          "Смоделирован. В статье сказано лишь, что ось слегка наклонена; она нарисована под 80° к лучу зрения, северным концом к нам."
        ],
        [
          "Цвет",
          "Иллюстративно. Ложные цвета «Хаббла», которых в модели нет. Вид «Измеренный» показывает серый."
        ],
        [
          "Проверка",
          "Этот рисунок ещё не проверен астрономом."
        ]
      ]
    }
  },
  "deepV838": {
    "card": {
      "v838": "Свет вспышки звезды 2002 года, рассеянный окружающей её пылью и нарисованный на поверхности, которую описывают работы о световых эхо (Sparks и др., 2008; Bond и др., 2003). Пыль смоделирована; цвета иллюстративны. Ещё не проверено астрономом."
    },
    "rows": {
      "dso-v838-monocerotis": [
        [
          "Эхо",
          "Физика. Освещённая сейчас пыль лежит на параболоиде вокруг звезды: её расстояние от звезды минус расстояние к нам вдоль луча зрения равно скорости света, умноженной на время с тех пор, как вспышка дошла до нас (Sparks и др., 2008). Кольца кажутся растущими быстрее света, потому что движется эта поверхность, а не пыль (Bond и др., 2003)."
        ],
        [
          "Время",
          "Измерено. Вспышка началась в начале января 2002 года; отсчёт ведётся от её средней даты, 9 марта 2002 года, а кривая блеска шла от 36 суток до неё до 61 суток после (Sparks и др., 2008). На часах эхо растёт с этой даты; раньше его нет, а после середины 2008 года оно остаётся неизменным, потому что смоделированная пыль там кончается."
        ],
        [
          "Расстояние",
          "Измерено. 6,1 ± 0,6 килопарсека, около 19 900 световых лет, по кольцу поляризованного света, которое образует эхо (Sparks и др., 2008). Главная неопределённость систематическая."
        ],
        [
          "Пыль",
          "Смоделировано. В работах сказано, что пыль комковатая, и глубина ни одной её части не указана. Она нарисована как семь оболочек из комков вокруг пустой середины в 0,15 парсека (измерено), до 2 парсеков, самой дальней увиденной пыли (Bond и др., 2003). Где кольцо освещено и как ярко, смоделировано; то, что кольцо такого размера освещено в эту дату, — физика."
        ],
        [
          "Цвет и яркость",
          "Иллюстративно. Ранний свет был голубее позднего (Sparks и др., 2008); здесь от синего к красному, а яркость — простое окно."
        ],
        [
          "Снимки «Хаббла»",
          "Не поставляются: они у ESA/Hubble, heic0304a (NASA, ESA и H. E. Bond (STScI), март 2003) и heic0503a (NASA, ESA и команда Hubble Heritage (AURA/STScI), февраль 2005), CC BY 4.0."
        ],
        [
          "Проверка",
          "Этот рисунок ещё не проверен астрономом."
        ]
      ]
    }
  }
});
// ds3: end
// A constellation seen from the side (ui/figureside.js, copy/en.side.js): begin
COPY.figureSide = {
  "open": "Посмотреть сбоку",
  "openTitle": "Улететь от Солнца и увидеть сбоку: {name}",
  "searchRow": "{name}: вид сбоку",
  "searchSub": "Улететь от Солнца и увидеть, как фигура распадается",
  "title": "{name}: вид сбоку",
  "loading": "Загружаем расстояния до звёзд…",
  "lede": "От Солнца эти звёзды складываются в фигуру. Каждая на своём расстоянии, поэтому сбоку фигура распадается.",
  "angle": "Насколько зайти сбоку",
  "where": "{deg}° вбок, {ly} св. лет от Солнца",
  "home": "У Солнца: фигура, какой мы её видим",
  "range": "До её звёзд от {near} до {far} световых лет.",
  "play": "Полететь",
  "playTitle": "Улететь от Солнца и за двадцать секунд зайти сбоку",
  "pause": "Пауза",
  "jump": "Перейти вбок",
  "back": "Назад к Солнцу",
  "another": "Другая фигура",
  "honest": "Измерено: где находится каждая звезда, по её параллаксу (Hipparcos и Gaia, каталог HYG); самые далёкие известны хуже всего. Традиция: линии между ними.",
  "unplaced": "У {n} её углов нет звезды с измеренным расстоянием: они нарисованы на среднем расстоянии фигуры.",
  "close": "Закрыть вид сбоку",
  "unknown": "Звёздной фигуры с таким названием здесь нет.",
  "inTrip": "Чтобы увидеть фигуру сбоку, сначала завершите путешествие.",
  "failed": "Расстояния до звёзд не загрузились. Попробуйте ещё раз чуть позже.",
  "names": {
    "bigDipper": "Большой Ковш"
  },
  "notes": {
    "bigDipper": "Пять из семи его звёзд действительно движутся вместе, примерно в 80 световых годах. Две крайние, Дубхе и Алькаид, — нет."
  }
};
// A constellation seen from the side: end

// research train (ops): begin -- machine-translated, agent-reviewed 2026-11-24 (not native-reviewed): forge #558, #561, #562, #563.
// The live operations view (copy/en.ops.js), and the two kinds an Earth event card gains (copy/en.facts.js, en.later.js).
COPY.ops = {
  "label": "Работа в прямом эфире",
  "tabs": {
    "state": "Цифры",
    "reentry": "Сближения",
    "dsn": "Сеть DSN",
    "events": "Земля"
  },
  "titles": {
    "state": "Состояние космоса",
    "reentry": "Входы в атмосферу и сближения",
    "dsn": "Кто с кем на связи",
    "events": "События на Земле"
  },
  "loading": "Читаем нашу копию…",
  "couldNot": "Не удалось посмотреть: нашей копии пока нет.",
  "retry": "Попробовать снова",
  "asOf": "На {date}",
  "read": "прочитано {ago}",
  "source": "Источник: {source}",
  "flyTo": "Перелететь",
  "openCard": "Открыть карточку",
  "entry": {
    "title": "Сейчас",
    "state": "Состояние космоса",
    "reentry": "Входы в атмосферу и сближения",
    "dsn": "Сеть дальней космической связи сейчас",
    "events": "Пожары, бури, вулканы, наводнения"
  },
  "state": {
    "lead": "Что там наверху, по открытым каталогам.",
    "live": "Сейчас",
    "frozen": "Зафиксировано: {quarter}",
    "quarter": "{n}-й кв. {year}",
    "heroLabel": "Три числа",
    "labels": {
      "earth_orbit": "Объектов на околоземной орбите",
      "payloads": "Спутников на околоземной орбите",
      "working_payloads": "Спутников ещё работает",
      "rocket_bodies": "Отработавших ступеней",
      "debris": "Отслеживаемых обломков",
      "starlink": "Спутников Starlink на орбите",
      "owners": "Стран и групп, у которых они есть",
      "launches_year": "Орбитальных запусков в {year}",
      "beyond_earth": "Аппаратов за околоземной орбитой",
      "beyond_working": "Из них ещё работают",
      "came_down_30d": "Упало за последние 30 дней",
      "people": "Людей на космических станциях",
      "dsn_now": "Аппаратов на связи с DSN"
    },
    "short": {
      "earth_orbit": "объектов на околоземной орбите",
      "people": "человек на станциях",
      "launches_year": "орбитальных запусков в {year}"
    },
    "ownersHead": "Спутники по владельцам",
    "ownersOther": "Все остальные",
    "sparkHead": "С 2016 года, точка на квартал",
    "sparkPayloads": "Спутники на орбите",
    "sparkDebris": "Отслеживаемые обломки",
    "sparkLaunches": "Запуски за квартал",
    "howLive": "Подсчитано по каталогу CelesTrak от {date}.",
    "howBack": "Пересчитано на {date} по сегодняшнему каталогу.",
    "peopleSource": "Launch Library 2, The Space Devs",
    "dsnSource": "DSN Now от NASA",
    "cite": "Процитировать",
    "citeText": "Space Radar, «Состояние космоса», {quarter}, зафиксировано {frozen}, spaceradar.ai/state-of-space/ (данные: CelesTrak SATCAT).",
    "copied": "Скопировано",
    "pageLink": "Страница со всеми кварталами",
    "owners": {
      "US": "США",
      "PRC": "Китай",
      "CIS": "Россия и бывший СССР",
      "UK": "Великобритания",
      "JPN": "Япония",
      TBD: "Владелец пока неизвестен",
      "FR": "Франция",
      "IND": "Индия",
      "IT": "Италия",
      "GER": "Германия",
      "ITSO": "Intelsat",
      "ESA": "Европейское космическое агентство",
      "CA": "Канада",
      "SKOR": "Южная Корея"
    },
    "note": "Запуск засчитывается, если он вышел на орбиту. Работает — значит, CelesTrak числит его работающим."
  },
  "reentry": {
    "recentHead": "Упало за последние 30 дней",
    "recentNone": "За последние 30 дней из каталога ничего не упало.",
    "recentRow": "{kind}, {owner} · упал {date}",
    "lowestHead": "Самые низкие сейчас",
    "lowestLead": "{n} самых низких из {total} целых орбит ниже {km} км: они упадут следующими.",
    "lowestRow": "от {peri} до {apo} км",
    "noPrediction": "Даты нет: каталог говорит, как низко, но не когда. Для окон Space-Track нужна учётная запись.",
    "closeHead": "Самые тесные сближения недели",
    "closeLead": "Прогнозы CelesTrak, самая высокая вероятность первой. Сами мы ничего не считаем.",
    "closeRow": "на {range} м · {speed} км/с",
    "closeWhen": "{date} UTC",
    "closeChance": "1 из {n}",
    "closeChanceHigh": "больше 1 из 10",
    "closeNote": "Вероятность CelesTrak исходит из того, что никто не манёврирует. Большинство рабочих пар — это Starlink, которые могут уйти в сторону.",
    "closePro": "С Pro вы получите оповещение, когда для спутника, за которым вы следите, прогнозируется сближение.",
    "closeProLink": "О Pro",
    "approachNote": "Наибольшее сближение {when} UTC: {m} м, по прогнозу CelesTrak SOCRATES.",
    "approachNoteNoRange": "Наибольшее сближение {when} UTC, по прогнозу CelesTrak SOCRATES.",
    "approachMissing": "NORAD {n} нет на этой карте.",
    "approachNone": "Ни одного из двух объектов нет на этой карте.",
    "approachOld": "Это было несколько дней назад; с тех пор орбиты изменились.",
    "approachDrawn": "Карта рисует оба объекта по открытым орбитам, которые могут расходиться на километры.",
    "approachShadow": "В этот момент оба в тени Земли.",
    "approachEpoch": "Элементы орбиты NORAD {n}: CelesTrak, {when}.",
    "approachOther": "{name} · NORAD {n}",
    "approachRange": "{m} м",
    "approachBad": "Эта карта не может прочитать ссылку на сближение.",
    "filters": {
      "all": "Все",
      "debris": "С обломком",
      "rocket": "Со ступенью ракеты",
      "working": "Два рабочих"
    },
    "filterLabel": "Показать сближения",
    "closeNone": "В списке CelesTrak таких нет.",
    "closeCouldNot": "Не удалось посмотреть: нашей копии списка CelesTrak пока нет.",
    "kinds": {
      "payload": "Спутник",
      "rocket_body": "Ступень ракеты",
      "debris": "Обломок",
      "unknown": "Неизвестно"
    },
    "momentHead": "2009: первое столкновение двух спутников",
    "moment": "Смотреть Iridium 33 и Космос-2251",
    "momentHint": "Момент: удар и два облака на протяжении лет",
    "sources": "Каталог: CelesTrak SATCAT, прочитан {date}. Сближения: CelesTrak SOCRATES Plus, прочитано {close}."
  },
  "dsn": {
    "lead": "Какая антенна с каким аппаратом на связи, по DSN Now от NASA.",
    "lines": "Линии на карте",
    "linesTitle": "Провести линию от каждой антенны к аппарату, который она слышит",
    "linesNote": "Линия есть только к аппарату, который показан на карте; для линий включите «Зонды и телескопы».",
    "none": "Сейчас ни один аппарат не на связи.",
    "stale": "Данным {ago}: эти сеансы могли закончиться.",
    "row": "{dishes} · {dir}",
    "both": "в обе стороны",
    "down": "передаёт на Землю",
    "up": "слушает Землю",
    "light": "{t} в одну сторону",
    "lightS": "{n} с",
    "lightMin": "{m} мин {s} с",
    "lightH": "{h} ч {m} мин",
    "notDrawn": "нет на этой карте",
    "sites": {
      "gdscc": "Голдстоун",
      "mdscc": "Мадрид",
      "cdscc": "Канберра"
    },
    "sources": "Сеть дальней космической связи NASA, DSN Now, прочитано {ago}. Неофициальный поток без собственных условий."
  },
  "events": {
    "lead": "Открытые события, которые отслеживает NASA, с последним сообщённым местом.",
    "filterLabel": "Показать события",
    "kinds": {
      "all": "Все",
      "wildfire": "Пожары",
      "storm": "Бури",
      "volcano": "Вулканы",
      "flood": "Наводнения"
    },
    "kindOne": {
      "wildfire": "Пожар",
      "storm": "Буря",
      "volcano": "Вулкан",
      "flood": "Наводнение"
    },
    "row": "{kind} · {date}",
    "none": "В списке NASA нет открытых событий этого вида.",
    "map": "С картой «{map}»",
    "noMap": "Ежедневной карты этого здесь нет",
    "mapOff": "Убрать карту",
    "disclaimer": "EONET от NASA: чтобы посмотреть, а не официальная запись места и времени.",
    "sources": "NASA EONET, прочитано {ago}. Карты: NASA GIBS."
  }
};
COPY.earthEvent.kinds.storm = "Сильная буря";
COPY.earthEvent.kinds.flood = "Наводнение";
COPY.templates.earthevent.lead.storm = "{name} — сильная буря, центр которой был здесь при последнем сообщении, {date}";
COPY.templates.earthevent.lead.flood = "{name} — наводнение, о котором здесь сообщали, в последний раз {date}";
// research train (ops): end
// The platform bridge (copy/en.js favs, copy/en.later.js account): begin -- machine-drafted, agent-read, not native-reviewed
COPY.favs = {"add": "Добавить в избранное", "remove": "В избранном. Нажмите, чтобы убрать", "addTrip": "Добавить «{name}» в избранное", "removeTrip": "«{name}» в избранном. Нажмите, чтобы убрать"};
COPY.account = {"signIn": "Войти", "open": "Ваш аккаунт", "openNamed": "Ваш аккаунт, {name}"};
// The platform bridge: end

// research train (live): begin -- machine-translated, agent-reviewed 2026-11-24 (not native-reviewed): forge #544, #546, #547, #548.
// A catalogue's day in Coming up (copy/en.js nextList), and the four sections of copy/en.live.js.
COPY.nextList.dataRelease = "{name}: публикация {date} — день, который называет агентство, без времени";
COPY.nextList.classOf.dataRelease = "День, который называет агентство; время оно не публикует";
COPY.nextList.row.dataReleaseTitle = "{name}: публикация";
COPY.nextList.row.dataRelease = "{date} · день от агентства";
COPY.releaseDay = {
  "chipDays": "{name} · через {n} дн.",
  "chipTomorrow": "{name} · завтра",
  "chipToday": "{name} · сегодня",
  "chipOut": "{name} уже вышел",
  "chipLabel": "{name}: публикация {date}. Открывает карточку: {object}",
  "section": "{name}, {date}",
  "inDays": "Выйдет через {n} дн., {date}: этот день называет агентство. Время не опубликовано.",
  "tomorrow": "Выйдет завтра, {date}: этот день называет агентство. Время не опубликовано.",
  "today": "Выходит сегодня, {date}. Время агентство не публикует.",
  "out": "В открытом доступе с {date}.",
  "hintDays": "через {n} дн.",
  "hintTomorrow": "завтра",
  "hintToday": "сегодня",
  "hintOut": "уже вышел",
  "sources": "Дата и содержание: {publisher}, прочитано {date}.",
  "sourceLink": "Страница агентства",
  "journal": "Читать об этом в Журнале",
  "dates": {
    "gaia-dr4": {
      "what": "Gaia DR4 — четвёртый каталог Gaia от ESA: 66 месяцев измерений, с июля 2014 по январь 2020 года, примерно 2,8 миллиарда звёзд и других источников. Большая часть его 400 терабайт — отдельные измерения, из которых получены средние значения.",
      "stars": "В этот день на карте ничего не изменится. Её 2,5 миллиона звёзд в 3D взяты из каталогов HYG и AT-HYG, а расстояния в них в основном из Gaia DR3, предыдущего выпуска.",
      "after": "После этого дня мы прочитаем новые данные и условия их использования, а затем решим, что обновить, — в первую очередь расстояния и движения звёзд. Пока это не сделано и не сказано здесь, звёзды остаются как есть.",
      "where": "Сам аппарат Gaia выключили в марте 2025 года и увели от L2 на собственную орбиту вокруг Солнца. Эта карточка показывает, где он сейчас.",
      "publisher": "ESA"
    }
  }
};
COPY.spacePanel = {
  "section": "Космическая погода",
  "hintKp": "Kp {kp}",
  "hintNone": "Индекс Kp от NOAA",
  "measuredHead": "Измерено",
  "forecastHead": "Прогноз на три дня вперёд",
  "day": "{day}",
  "dayValue": "до Kp {kp}",
  "dayWords": "{word}",
  "noForecast": "В файле NOAA нет прогноза на ближайшие дни.",
  "kindNote": "«Измерено» — это показания NOAA за последние трёхчасовые интервалы; ближайшие дни — это прогноз NOAA, составленный по три часа, и он может измениться.",
  "stormHead": "Что делает буря",
  "storm": {
    "satellites": "Спутники: с G2 меняется торможение на низких орбитах, и их предсказанные траектории смещаются; с G3 низкие спутники снижаются быстрее.",
    "navigation": "Навигация: с G3 спутниковая навигация может время от времени отказывать; при G4 и G5 она работает с перебоями часами, даже сутками.",
    "radio": "Радио: с G2 короткие волны у полюсов затухают, а при G5 могут пропасть на день-два.",
    "aurora": "Полярное сияние: при буре G1 его видно далеко на севере и юге; каждая ступень приближает его к экватору примерно на 5 градусов магнитной широты, примерно до 40 при G5."
  },
  "aurora": "Показать сияние на глобусе",
  "auroraTitle": "Слой полярного сияния: прогноз NOAA на ближайшие 30–90 минут",
  "sources": "Kp: NOAA SWPC, общественное достояние. Что делает буря: шкалы космической погоды NOAA, прочитано {date}.",
  "scalesLink": "Шкалы NOAA",
  "none": "Сейчас не удалось прочитать космическую погоду NOAA."
};
COPY.issCam = {
  "section": "Прямой эфир",
  "hint": "Трансляция NASA",
  "lead": "NASA транслирует вид с камер на станции. Видео загружается с YouTube, только когда вы попросите.",
  "watch": "Смотреть эфир со станции",
  "watchTitle": "Открывает прямую трансляцию NASA рядом с картой; подключается к YouTube",
  "privacy": "Нажатие подключает вас к YouTube в режиме повышенной конфиденциальности; с этого момента действуют условия и политика конфиденциальности самого YouTube.",
  "dark": "Картинка часто чёрная, синяя или с настроечной таблицей: на большинстве витков станция больше трети времени проводит в тени Земли, а сигнал пропадает, когда теряется связь с Землёй.",
  "sunlit": "Сейчас станция на солнечном свету: если сигнал есть, может быть видна дневная сторона.",
  "shadow": "Сейчас станция в тени Земли: ждите тёмной картинки, в лучшем случае огней городов.",
  "title": "Прямой эфир со станции",
  "close": "Закрыть прямой эфир",
  "frameTitle": "Прямая трансляция NASA с Международной космической станции на YouTube",
  "loading": "Запрашиваем у YouTube трансляцию NASA…",
  "credit": "Видео: NASA, на YouTube. Глобус рядом — наша карта, а не камера.",
  "onYoutube": "Открыть на YouTube",
  "nasaLive": "NASA Live",
  "checked": "Ссылка на трансляцию проверена {date}."
};
COPY.dayCard = {
  "thisDayKicker": "В этот день · {year}",
  "nearKicker": "{date} {year}",
  "thisDayTitle": "{mission}: {event}",
  "earthKicker": "Земля сегодня",
  "earthTitleNorth": "Солнце в зените на {deg}° с. ш.",
  "earthTitleSouth": "Солнце в зените на {deg}° ю. ш.",
  "earthLine": "{season} — через {n} дн.",
  "earthLineOne": "{season} — завтра.",
  "earthLineToday": "{season} — сегодня.",
  "skyKicker": "Небо сегодня",
  "skyTitle": "Луна: {phase}, освещена на {pct} %",
  "skyMorning": "Перед рассветом: {list}.",
  "skyEvening": "После заката: {list}.",
  "skyNoPlanets": "Ни одна яркая планета не отошла от Солнца настолько, чтобы её было видно.",
  "share": "Поделиться карточкой дня",
  "shareTitle": "Поделиться карточкой дня: ссылкой, текстом и картинкой",
  "shareName": "Сегодня в космосе, {date}",
  "sources": "Источники: {list}.",
  "sourceMission": "{name}",
  "sourceSky": "Солнце, Луна и планеты рассчитаны здесь (Astronomy Engine)"
};
// research train (live): end
// A card's Pictures and news (ui/cardmedia.js, copy/en.media.js; forge internal #556), machine-drafted: begin
COPY.media = {
  "pictures": "Фотографии",
  "journal": "Из Журнала",
  "reads": "Большие статьи",
  "pages": "Официальные страницы",
  "archives": "Искать в архивах",
  "credit": "{credit}, {licence}",
  "photoAlt": "{name}, снимок: {by}",
  "photoAltPlain": "Фотография: {name}",
  "photoOpen": "Снимок на {site}",
  "own": "Наш собственный снимок",
  "posted": "Опубликовано {date}",
  "readOnTitle": "Большая статья со снимками, на этом сайте",
  "onJournal": "В Журнале",
  "pageTitle": "{name}: страница самого космического агентства, в новой вкладке",
  "nasa": "Библиотека снимков и видео NASA",
  "nasaTitle": "Снимки, фильмы и звуки NASA: {name}, в новой вкладке",
  "esahubble": "Снимки ESA/Hubble",
  "esahubbleTitle": "Снимки ESA/Hubble: {name}, в новой вкладке",
  "esawebb": "Снимки ESA/Webb",
  "esawebbTitle": "Снимки ESA/Webb: {name}, в новой вкладке",
  "archivesNote": "Эти ссылки открывают поиск по имени в самих архивах; их условия указаны на их страницах, и здесь мы ничего из них не показываем.",
  "empty": "{name}: у нас пока нет ни фотографии, ни записи, ни большой статьи. Возможно, что-то найдётся в архивах ниже."
};
COPY.mediaRow = {
  "row": "Снимки и новости",
  "loading": "Собираем то, что у нас есть…",
  "failed": "Список не загрузился. Закройте эту строку и откройте её снова."
};
// A card's Pictures and news: end

// The train of 2026-11-24 (forge internal #545, #554, #555): begin -- the Embed tab of the share sheet (copy/en.embedtab.js), the star of your year (copy/en.yourstar.js), the network chips (copy/en.networks.js) and the search's new rows (copy/en.later.js searchRows), machine-drafted
COPY.embedTab = {
  "tabsLabel": "Поделиться или встроить",
  "share": "Поделиться",
  "embed": "Встроить",
  "lede": "Поставьте этот живой вид на свою страницу: сайт класса, блог или слайд.",
  "size": "Размер",
  "sizes": {
    "small": "Маленький",
    "medium": "Средний",
    "large": "Большой"
  },
  "sizeTitle": "{w} на {h} пикселей; на телефоне сужается",
  "credit": "Добавить под ним строку об авторстве",
  "creditLine": "Живой вид: {link}",
  "code": "Код для вставки",
  "copy": "Скопировать код",
  "copyTitle": "Копирует код, который ставит этот живой вид на веб-страницу",
  "preview": "Предпросмотр",
  "previewTitle": "Открывает встроенный вид отдельно в новой вкладке",
  "note": "Читатели видят живой вид и ссылку «Открыть в Space Radar». На их устройстве ничего не сохраняется: ни cookie, ни трекеров.",
  "docs": "Другие размеры, путешествия и вся карта: страница встраивания"
};
COPY.yourStar = {
  "title": "Звезда вашего года",
  "close": "Закрыть звезду вашего года",
  "lede": "Свет проходит световой год за год. Поэтому звезду, до которой столько световых лет, сколько вам лет, сегодня ночью видно в свете, который ушёл от неё, когда вы родились.",
  "dateLabel": "День рождения",
  "placeLabel": "Город, для неба той ночи (необязательно)",
  "placeHint": "Москва, Казань, Алматы…",
  "placeUnknown": "Этого города нет в списке, поэтому небо рассчитано на 21:00 по вашим часам.",
  "go": "Найти мою звезду",
  "finding": "Ищем среди звёзд с именами…",
  "needDate": "Сначала введите день рождения.",
  "badDate": "Этот день не читается. Выберите день с 1900 года по сегодня.",
  "future": "Этот день ещё не наступил. Выберите день в прошлом.",
  "noStars": "Звёзды не загрузились. Попробуйте ещё раз через минуту.",
  "eyebrow": "Звезда вашего года",
  "eyebrowOnWay": "Свет вашей звезды ещё в пути",
  "where": "В созвездии {constellation}, в {ly} световых годах",
  "distance": "В {ly} световых годах",
  "left": "Свет, который вы видите от неё сегодня ночью, ушёл от неё в {when}, когда вы родились.",
  "leftYear": "Свет, который вы видите от неё сегодня ночью, ушёл от неё в {when}, примерно когда вы родились, в {year} году.",
  "band": "Её расстояние известно с точностью около {err} световых лет в обе стороны, так что этот свет вышел в промежутке от {from} до {to}.",
  "monthsIn": "январе феврале марте апреле мае июне июле августе сентябре октябре ноябре декабре",
  "monthsFrom": "января февраля марта апреля мая июня июля августа сентября октября ноября декабря",
  "monthYear": "{month} {year} года",
  "onItsWay": "Так близко звёзд ещё нет. Свет, ушедший от звезды {name} в ваш день рождения, ещё летит через {ly} световых лет: он придёт в {when}.",
  "errFrom": {
    "gaia": "Погрешность — от Gaia: параллакс звезды и его собственная неопределённость.",
    "range": "Погрешность — это интервал, который каталог даёт для этой звезды.",
    "modelled": "Погрешность смоделирована по точности Hipparcos (полмиллисекунды дуги); для этой звезды каталог её не даёт."
  },
  "moon": "Луна: {phase}, освещена на {pct} %",
  "planetsPlace": "Видны после сумерек из места {place}: {list}",
  "planetsClock": "На вечернем небе: {list}",
  "planetsNone": "На вечернем небе не было ни одной яркой планеты.",
  "formatLabel": "Форма карточки",
  "formats": {
    "landscape": "Широкая",
    "square": "Квадрат",
    "story": "История"
  },
  "share": "Поделиться",
  "shareTitle": "Поделиться карточкой и ссылкой на неё",
  "download": "Скачать",
  "downloadTitle": "Сохранить карточку как картинку PNG",
  "copyLink": "Копировать ссылку",
  "copyLinkTitle": "Ссылка, которая снова откроет эту карточку",
  "fly": "Полететь к звезде",
  "flyTitle": "Закрыть это и полететь к звезде на 3D-карте",
  "sky": "Посмотреть ту ночь",
  "skyTitle": "Встать на землю и посмотреть на небо того вечера",
  "copied": "Ссылка скопирована",
  "copyRefused": "Скопировать сейчас не получилось",
  "shareFailed": "Поделиться здесь не вышло. Лучше скачайте карточку.",
  "cardAlt": "Карточка: {name}, звезда, свет которой ушёл в год вашего рождения, и звёзды вокруг неё.",
  "privacy": "Ничего не сохраняется и не отправляется. Дата остаётся на этой странице и в ссылке, только если вы ею поделитесь; город — никогда.",
  "footer": "SPACERADAR.AI · ЖИВАЯ КАРТА КОСМОСА"
};
COPY.networks = {
  "title": "Спутниковые сети",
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
    "stations": "Станции",
    "debris": "Мусор",
    "geo": "Геостационарные"
  },
  "chipCount": "{name}: сейчас на карте {n}. Подсветить",
  "chipNoCount": "{name}: подсветить на карте",
  "clear": "Сбросить",
  "clearTitle": "Вернуть все точки",
  "noteLoad": "Числа появятся, когда спутники загрузятся: нажмите на сеть (7 МБ).",
  "noteCounted": "Посчитано по загруженному сейчас каталогу (CelesTrak), по именам, которые им дают операторы."
};
Object.assign(COPY.searchRows, {
  "yourStar": "Звезда вашего года",
  "yourStarSub": "Её свет ушёл, когда вы родились",
  "yourStarWords": "день рождения родился родилась рождение год моя звезда звезда моего года звезда твоего года звезда вашего года возраст световые годы",
  "ask": "Понятно: {what}",
  "askSub": "Нажмите, чтобы подсветить на карте",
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
    "stations": "обитаемые станции",
    "debris": "космический мусор",
    "geo": "геостационарное кольцо",
    "sats": "спутники"
  },
  "askPlace": "над: {place}",
  "askOwner": "страна: {owner}",
  "askToday": "запущены сегодня",
  "askDays": "запущены за последние {n} дн.",
  "askYear": "запущены в {year} году",
  "askWords": {
    "over": "над|в|во",
    "from": "из|от",
    "launched": "запущенные|запущены|запуск|новые",
    "today": "сегодня",
    "week": "на этой неделе|неделя|неделю",
    "month": "в этом месяце|месяц",
    "year": "в этом году",
    "groups": {
      "stations": "станции|космические станции|космическая станция",
      "debris": "мусор|космический мусор|обломки",
      "geo": "геостационарные|геостационарный",
      "sats": "спутники|спутник"
    }
  }
});
COPY.yourStar.skyOn = "Небо {date}";
COPY.yourStar.leftNear = "Свет, который вы видите от неё сегодня, вышел в {when}: ни одна звезда с названием не находится ровно на таком расстоянии в световых годах, сколько вам лет, и эта ближе всех.";
// The train of 2026-11-24: end
// research train (catalogues): begin -- machine-translated, agent-reviewed 2026-11-24 (not native-reviewed): forge #551, #553, #560, #564.
// The catalogues' shared words (copy/en.catalogues.js); each catalogue's own words sit between its markers below.
COPY.catalogueEntry = {
  "title": "Каталоги",
  "launches": "Все запуски на орбиту и в дальний космос с 1957 года",
  "calendar": "Небесный календарь",
  "eclipse": "Затмение 2 августа 2027 года: увижу ли я его?",
  "asteroids": "Околоземные астероиды",
  "exoplanets": "Обозреватель экзопланет"
};
COPY.catalogue = {
  "label": "Каталоги",
  "titles": {
    "launches": "Все запуски на орбиту и в дальний космос с 1957 года",
    "calendar": "Небесный календарь",
    "eclipse": "Затмение 2 августа 2027 года",
    "asteroids": "Околоземные астероиды",
    "exoplanets": "Обозреватель экзопланет"
  },
  "loading": "Читаем каталог…",
  "failed": "Не удалось загрузить этот каталог. Попробуйте позже.",
  "retry": "Ещё раз",
  "sortTitle": "Сортировать по столбцу «{col}»",
  "rowTitle": "Перейти к {name}",
  "showing": "Показано {shown} из {n}",
  "showingAll": "Строк: {n}",
  "none": "Под эти фильтры ничего не подходит.",
  "more": "Показать ещё {n}",
  "all": "Все",
  "search": "Фильтр по названию",
  "clear": "Сбросить фильтры",
  "sourceLabel": "Источник",
  "licenceLabel": "Лицензия",
  "sourceTail": ". {text}",
  "asOf": "На {date}",
  "savedCopy": "Наша сохранённая копия, прочитана {date}",
  "bundledCopy": "Копия, встроенная в карту, прочитана {date}",
  "unknown": "—"
};
// research train (catalogues): launch archive: begin
COPY.launchArchive = {
  "lead": "Попыток запуска со времён «Спутника-1»: {n} — на околоземную орбиту и дальше. Выберите одну, чтобы полететь к месту старта.",
  "tableLabel": "Попытки запуска",
  "columns": {
    "date": "Дата (UTC)",
    "vehicle": "Ракета",
    "site": "Космодром",
    "payload": "Полезная нагрузка",
    "outcome": "Итог"
  },
  "outcome": {
    "S": "Успех",
    "F": "Авария",
    "P": "Частичный успех",
    "E": "Взрыв на старте",
    "A": "Отмена на старте",
    "U": "Неизвестно"
  },
  "partial": "Частично, {pct} %",
  "outcomeTitle": "GCAT засчитывает ему {pct} % в статистике надёжности",
  "filters": {
    "outcome": "Итог",
    "when": "Когда",
    "country": "Космодром в стране",
    "text": "Ракета, нагрузка или космодром"
  },
  "outcomeChips": {
    "all": "Все",
    "S": "Успех",
    "F": "Авария",
    "P": "Частично",
    "other": "Прочие"
  },
  "whenAny": "Любой год",
  "decades": "Десятилетия",
  "years": "Годы",
  "decade": "{d}-е",
  "countryAll": "Везде",
  "elsewhere": "В других местах",
  "soviet": "СССР",
  "noPlace": "GCAT пока не указывает место этого космодрома, поэтому глобус не может туда перейти.",
  "flewTo": "На глобусе: {site}, площадка {pad}",
  "flewToNoPad": "На глобусе: {site}",
  "replay": {
    "title": "Повтор на глобусе",
    "play": "Повтор",
    "pause": "Пауза",
    "playTitle": "Показывает каждый запуск с {year} года, два года в секунду",
    "year": "Год",
    "yearValue": "{year}: попыток запуска — {n}",
    "reduced": "Движение уменьшено: двигайте ползунок, чтобы переходить по годам.",
    "note": "Дуги условные: каждая начинается на настоящем месте старта и идёт так, как позволяет плановая орбита, к экватору; строго на восток, если GCAT не указывает орбиту. Авария обрывает дугу раньше."
  },
  "sourceName": "GCAT, Джонатан Макдауэлл",
  "licence": "CC BY 4.0"
};
// research train (catalogues): launch archive: end

// research train (catalogues): sky calendar: begin
COPY.skyCalendar = {
  "lead": "События на небе с датами, рассчитанные астрономией самой карты. Время в UTC.",
  "prev": "Предыдущий месяц",
  "next": "Следующий месяц",
  "filterLabel": "Показать",
  "cats": {
    "all": "Все",
    "eclipses": "Затмения",
    "showers": "Метеорные потоки",
    "moons": "Полнолуния",
    "planets": "Планеты",
    "seasons": "Солнцестояния",
    "missions": "Миссии",
    "launches": "Запуски"
  },
  "titles": {
    "shower": "{shower}: максимум",
    "solarTotal": "Полное солнечное затмение",
    "solarAnnular": "Кольцеобразное солнечное затмение",
    "solarPartial": "Частное солнечное затмение",
    "lunarTotal": "Полное лунное затмение",
    "lunarPartial": "Частное лунное затмение",
    "fullMoon": "Полнолуние",
    "conjunction": "{a} и {b} рядом на небе",
    "juneSolstice": "Июньское солнцестояние",
    "decemberSolstice": "Декабрьское солнцестояние",
    "missionOrbit": "{mission} выходит на орбиту: {world}"
  },
  "details": {
    "shower": "До {zhr} в час при идеально тёмном небе",
    "conjunction": "В {deg}° друг от друга при наибольшем сближении",
    "fullMoon": "{km} км от Земли",
    "eclipse": "Наибольшая фаза в это время",
    "mission": "Дата агентства, весь день",
    "launch": "Как его сейчас указывает Launch Library 2",
    "launchRough": "Точное время ещё не объявлено"
  },
  "when": "{date}, {time} UTC",
  "allDay": "{date}, весь день",
  "open": "Открыть карту в этот момент: {name}",
  "add": "Добавить в календарь",
  "addTitle": "Добавить «{name}» в ваш календарь (файл .ics)",
  "more": "Подробнее",
  "moreTitle": "Страница о событии «{name}»",
  "empty": "В этом месяце в нашем календаре ничего нет.",
  "count": "В этом месяце: {n}",
  "subscribe": "Подписаться",
  "subscribeLead": "Приложение календаря с подпиской проверяет его раз в день.",
  "subscribeAll": "Подписаться на все события неба",
  "subscribeTitle": "Подписаться на «{name}» в приложении календаря",
  "sourceName": "Реестр страниц /events/, рассчитано с Astronomy Engine",
  "checked": "проверено человеком {date}",
  "launchesSource": "Запуски: Launch Library 2 (The Space Devs), в том виде, в каком они есть на карте",
  "showers": {
    "quadrantids": "Квадрантиды",
    "lyrids": "Лириды",
    "eta-aquariids": "Эта-Аквариды",
    "alpha-capricornids": "Альфа-Каприкорниды",
    "southern-delta-aquariids": "Южные Дельта-Аквариды",
    "perseids": "Персеиды",
    "draconids": "Дракониды",
    "orionids": "Ориониды",
    "southern-taurids": "Южные Тауриды",
    "northern-taurids": "Северные Тауриды",
    "leonids": "Леониды",
    "geminids": "Геминиды",
    "ursids": "Урсиды"
  },
  "feeds": {
    "sky-events.ics": "Все события неба",
    "eclipses.ics": "Солнечные и лунные затмения",
    "showers.ics": "Метеорные потоки",
    "moons.ics": "Полнолуния",
    "planets.ics": "Планеты рядом на небе",
    "seasons.ics": "Солнцестояния",
    "missions.ics": "События миссий",
    "sky.ics": "Солнцестояния, сближения планет и миссии"
  }
};
// research train (catalogues): sky calendar: end

// research train (catalogues): eclipse checker: begin
COPY.eclipseCheck = {
  "lead": "2 августа 2027 года тень Луны пройдёт по югу Испании, Северной Африке и Аравии. Выберите место, чтобы узнать, что там будет видно.",
  "placeLabel": "Место",
  "placeholder": "Город или посёлок",
  "check": "Проверить",
  "useMine": "Моё местоположение",
  "locating": "Спрашиваем браузер…",
  "denied": "Браузер не сообщил место.",
  "noMatch": "Места с таким названием нет в нашем списке. Попробуйте город покрупнее рядом.",
  "suggestions": "Места",
  "placeRow": "{name}, {country}",
  "yours": "Ваше место",
  "at": "Место: {place}",
  "total": "Полное: {dur} темноты",
  "annular": "Кольцеобразное: кольцо Солнца в течение {dur}",
  "partial": "Частное: закрыто {pct} Солнца",
  "none": "Отсюда не видно: тень Луны не проходит через это место.",
  "below": "Отсюда не видно: Солнце под горизонтом.",
  "rises": "Солнце восходит, когда затмение уже идёт.",
  "sets": "Солнце заходит до конца затмения.",
  "low": "Солнце низко: нужен открытый вид до горизонта.",
  "rows": {
    "obscuration": "Закрыто Солнца",
    "magnitude": "Фаза",
    "c1": "Начало",
    "c2": "Начало полной фазы",
    "max": "Максимум",
    "c3": "Конец полной фазы",
    "c4": "Конец",
    "duration": "Полная фаза длится",
    "sunAlt": "Высота Солнца в максимуме"
  },
  "rowsAnnular": {
    "c2": "Начало кольца",
    "c3": "Конец кольца",
    "duration": "Кольцо длится"
  },
  "time": "{utc} UTC · {local} по вашему времени",
  "dur": "{m} мин {s} с",
  "pct": "{n} %",
  "deg": "{n}°",
  "openMap": "Посмотреть на глобусе",
  "openTitle": "Открыть карту в момент максимума, над Землёй",
  "safety": "Смотрите только через очки для затмений по стандарту ISO 12312-2. Снимайте их только пока Солнце закрыто целиком.",
  "method": "Рассчитано здесь по бесселевым элементам NASA (ΔT 71,7 с), с точностью около секунды.",
  "sourceName": "Прогнозы затмений GSFC NASA, автор Фред Эспенак",
  "licence": "Материалы NASA, не охраняются авторским правом в США",
  "placesNote": "Места из Natural Earth (общественное достояние) и города самой карты. То, что вы вводите, остаётся на этой странице."
};
// research train (catalogues): eclipse checker: end

// research train (catalogues): asteroids: begin
COPY.neo = {
  "lead": "{rows} из {neo} известных околоземных астероидов: все опасные, все размером около километра и больше и все, что пройдут ближе 0,05 а. е. в ближайшие десять лет.",
  "tableLabel": "Околоземные астероиды",
  "whichLabel": "Какие",
  "which": {
    "all": "Все",
    "pha": "Опасные",
    "km": "Километр и больше",
    "close": "Пролетают близко"
  },
  "classLabel": "Орбита",
  "classes": {
    "APO": "Аполлоны",
    "ATE": "Атоны",
    "AMO": "Амуры",
    "IEO": "Атиры"
  },
  "classTitles": {
    "APO": "Пересекает орбиту Земли снаружи",
    "ATE": "Пересекает орбиту Земли изнутри",
    "AMO": "Подходит к орбите Земли снаружи, не пересекая её",
    "IEO": "Вся орбита лежит внутри земной"
  },
  "searchPlaceholder": "Apophis, 2024 YR4, 433",
  "columns": {
    "name": "Название",
    "size": "Размер",
    "next": "Ближайший пролёт",
    "dist": "Расстояние",
    "cls": "Орбита",
    "dv": "Delta-v",
    "moid": "MOID"
  },
  "km": "{n} км",
  "m": "{n} м",
  "range": "от {min} до {max}",
  "estimated": "{range} (оценка)",
  "sizeMeasured": "Измерен JPL",
  "sizeEstimated": "Оценка по блеску (H {h}): светлая глыба — меньший размер, тёмная — больший",
  "ld": "{n} LD",
  "ldTitle": "{n} расстояний до Луны, {au} а. е., на {kms} км/с",
  "kms": "{n} км/с",
  "au": "{n} а. е.",
  "moidTitle": "Наименьшее расстояние между двумя орбитами, а не пролёт",
  "passes": "Пролётов в ближайшие десять лет: {n}",
  "notes": {
    "size": "Размеры — измерения JPL, где они есть, иначе диапазон по блеску: для глыбы светлой, как каменный астероид, или тёмной, как углистый.",
    "dv": "Delta-v — оценка того, как трудно добраться до глыбы: изменение скорости от низкой околоземной орбиты до встречи (Шумейкер и Хелин, 1978, как считает таблица Лэнса Беннера). Настоящая миссия ждёт окна запуска.",
    "place": "Выбор строки переносит к глыбе и рисует её орбиту. Положение рассчитано по орбите JPL в задаче двух тел, поэтому оно выведенное и с месяцами после даты орбиты расходится с данными JPL.",
    "hazard": "«Опасный» означает орбиту, подходящую к земной ближе 0,05 а. е., и глыбу крупнее примерно 140 метров. Это не прогноз."
  },
  "recordWhy": "В каталоге околоземных астероидов, потому что {reasons}. Орбита — подгонка JPL к настоящим наблюдениям; положение на ней рассчитано здесь в задаче двух тел, поэтому оно выведенное.",
  "reasonJoin": ", и ",
  "reasons": {
    "pha": "JPL относит его к потенциально опасным",
    "km": "он около километра или больше",
    "close": "он пройдёт ближе 0,05 а. е. от Земли в ближайшие десять лет"
  },
  "recordSource": "База данных малых тел NASA/JPL и сближения CNEOS, прочитаны {date}",
  "cloud": {
    "title": "Все нумерованные астероиды",
    "toggle": "Показать самые яркие нумерованные астероиды точками",
    "shown": "{shown} из {numbered} нумерованных астероидов, сначала самые яркие (H {h} и ярче)",
    "loading": "Читаем точки…",
    "failed": "Не удалось загрузить точки.",
    "more": "Добавить ещё {n}",
    "all": "Включены все уровни, что у нас есть",
    "legend": {
      "neo": "Околоземные",
      "belt": "Главный пояс",
      "trojan": "Троянцы Юпитера",
      "far": "За Юпитером"
    },
    "note": "Только точки, рассчитанные по орбитам JPL в задаче двух тел и округлённые до десятитысячной их расстояния от Солнца. Не все астероиды: тусклые не показаны."
  },
  "sourceSbdb": "База данных малых тел NASA/JPL (орбиты)",
  "sourceCad": "Сближения NASA/JPL CNEOS (пролёты)",
  "licence": "Общественное достояние (NASA/JPL)"
};
// research train (catalogues): asteroids: end

// research train (catalogues): exoplanets: begin
COPY.exoExplorer = {
  "lead": "Все подтверждённые планеты у других звёзд, любые два числа друг против друга. Нажмите на точку, чтобы полететь туда.",
  "views": "Виды",
  "presets": {
    "periodRadius": "Длина года и размер",
    "zone": "Свет звезды и звезда (зона обитаемости)",
    "massRadius": "Масса и размер",
    "years": "Открытия по годам"
  },
  "xLabel": "По горизонтали",
  "yLabel": "По вертикали",
  "scaleLabel": "Шкала: {axis}",
  "linear": "Линейная",
  "log": "Лог",
  "axes": {
    "period": "Длина года",
    "radius": "Размер",
    "mass": "Масса",
    "distance": "Расстояние",
    "year": "Год открытия",
    "starTeff": "Температура звезды",
    "starRadius": "Размер звезды",
    "aAu": "Размер орбиты",
    "insol": "Получаемый свет",
    "teq": "Температура планеты",
    "starMass": "Масса звезды"
  },
  "units": {
    "period": "дн.",
    "radius": "Земель",
    "mass": "Земель",
    "distance": "св. л.",
    "year": "",
    "starTeff": "K",
    "starRadius": "Солнц",
    "aAu": "а. е.",
    "insol": "Земля = 1",
    "teq": "K",
    "starMass": "Солнц"
  },
  "axisTitle": "{name} ({unit})",
  "methods": "Чем открыта",
  "method": {
    "transit": "Транзит",
    "rv": "Покачивание",
    "microlensing": "Микролинзирование",
    "imaging": "Снимок",
    "other": "Другие способы"
  },
  "methodTitle": "Показать или скрыть планеты, открытые методом «{method}»",
  "drawn": "Нарисовано планет: {n}.",
  "missing": "У {n} нет значения по одной из двух осей.",
  "nonPositive": "У {n} значение ноль или меньше, его нельзя поставить на логарифмическую шкалу.",
  "hidden": "{n} скрыты кнопками «Чем открыта».",
  "canvasLabel": "{y} против {x}: {n} планет. Стрелки перебирают их, Enter открывает.",
  "readout": "{name}: {x}, {y}. {method}",
  "readoutHint": "Наведите на точку или выберите график и пользуйтесь стрелками.",
  "open": "Открыть {name}",
  "noRecord": "{name} пока нет на карте.",
  "zoneBoth": "Зелёная полоса: где могла бы держаться жидкая вода, для каждой температуры звезды (Kopparapu et al. 2014). Светлее: более широкая, оптимистичная полоса.",
  "zoneSun": "Зелёная полоса: зона обитаемости звезды, похожей на Солнце (Kopparapu et al. 2014). У холодных звёзд она приходится на меньший свет.",
  "zoneNone": "Выберите «Получаемый свет» на одной из осей, чтобы увидеть зону обитаемости.",
  "zoneLab": "Попробуйте зону обитаемости в Лаборатории",
  "honesty": "Измеренные значения из сводной таблицы Архива; размер орбиты, свет, температура планеты и масса звезды взяты у самого Архива, и часть из них он вычислил из других столбцов. Массы и размеры, заданные только как пределы, не показаны.",
  "extraMissing": "Не удалось прочитать дополнительные столбцы: у размера орбиты, света, температуры планеты и массы звезды нет значений.",
  "source": "NASA Exoplanet Archive, сводная таблица (DOI 10.26133/NEA13)",
  "licence": "Общедоступно; Архив просит указывать его",
  "fresh": {
    "chip": "Новые за месяц",
    "lead": "Планеты, которые NASA Exoplanet Archive опубликовал с {from} по {to}, сначала самые новые. Нажмите на планету, чтобы полететь туда.",
    "meaning": "Опубликовано: день, когда Архив опубликовал данные из статьи об открытии планеты. Сама статья часто выходила на недели или месяцы раньше.",
    "tableLabel": "Планеты, опубликованные Архивом за последние 30 дней",
    "colPlanet": "Планета",
    "colReleased": "Опубликовано",
    "releasedTitle": "День, когда NASA Exoplanet Archive опубликовал данные из статьи об открытии {name}",
    "empty": "За последние 30 дней новых планет нет.",
    "emptyRead": "За последние 30 дней новых планет нет. Наша копия Архива прочитана {date}.",
    "noDates": "Дат публикации нет: они приходят с нашей еженедельной сохранённой копией Архива, а в этой их нет.",
    "source": "NASA Exoplanet Archive, таблица планетных систем (DOI 10.26133/NEA12)"
  }
};
// research train (catalogues): exoplanets: end

// research train (catalogues): end

// Morpho-kinematic planetary nebulae and Wolf-Rayet bubbles (2026-11-30)
Object.assign(COPY, {
  "deepButterfly": {
    "card": {
      "butterfly": "Нарисовано по настоящей фотографии: свет, цвета и места на небе взяты с неё. Глубина — модель Space Radar. Ещё не проверено астрономом."
    },
    "rows": {
      "dso-butterfly-nebula": [
        [
          "Свет",
          "С фотографии, без звёзд: место на небе, цвет и яркость каждой точки."
        ],
        [
          "Глубина",
          "Смоделирована. У фотографии нет глубины: Space Radar разместил точки на форме, подсказанной опубликованными исследованиями. Вид сбоку — наше лучшее представление, а не измерение."
        ],
        [
          "Фотография",
          "NASA, ESA and the Hubble SM4 ERO Team · public domain"
        ],
        [
          "Проверка",
          "Этот рисунок ещё не проверен астрономом."
        ]
      ]
    },
    "how": "Сравнение снимков «Хаббла», сделанных с разницей в десять лет, с эшелле-спектрами высокого разрешения показывает, что каждый узел в крыльях Бабочки летит прямо наружу со скоростью, пропорциональной расстоянию от центральной талии, что определяет и расстояние в 3 800 световых лет, и трёхмерный наклон (Szyszka and others, 2011; Meaburn and others, 2005, 2008)."
  },
  "deepSaturnNebula": {
    "card": {
      "saturn-nebula": "Нарисовано по настоящей фотографии: свет, цвета и места на небе взяты с неё. Глубина — модель Space Radar. Ещё не проверено астрономом."
    },
    "rows": {
      "dso-saturn-nebula": [
        [
          "Свет",
          "С фотографии, без звёзд: место на небе, цвет и яркость каждой точки."
        ],
        [
          "Глубина",
          "Смоделирована. У фотографии нет глубины: Space Radar разместил точки на форме, подсказанной опубликованными исследованиями. Вид сбоку — наше лучшее представление, а не измерение."
        ],
        [
          "Фотография",
          "NASA/ESA Hubble data, processed by Judy Schmidt · CC BY 2.0"
        ],
        [
          "Проверка",
          "Этот рисунок ещё не проверен астрономом."
        ]
      ]
    },
    "how": "Длиннощелевая эшелле-спектроскопия вдоль двенадцати позиционных углов позволила измерить доплеровскую скорость каждого иона в NGC 7009 и томографически разделить туманность на внутренний вытянутый обод, внешнюю бочку и полярные ансы (Sabbadin and others, 2004; Steffen and others, 2009)."
  },
  "deepEskimo": {
    "card": {
      "eskimo": "Нарисовано по настоящей фотографии: свет, цвета и места на небе взяты с неё. Глубина — модель Space Radar. Ещё не проверено астрономом."
    },
    "rows": {
      "dso-eskimo-nebula": [
        [
          "Свет",
          "С фотографии, без звёзд: место на небе, цвет и яркость каждой точки."
        ],
        [
          "Глубина",
          "Смоделирована. У фотографии нет глубины: Space Radar разместил точки на форме, подсказанной опубликованными исследованиями. Вид сбоку — наше лучшее представление, а не измерение."
        ],
        [
          "Фотография",
          "NASA, ESA, Andrew Fruchter (STScI), and the ERO team (STScI + ST-ECF) · public domain"
        ],
        [
          "Проверка",
          "Этот рисунок ещё не проверен астрономом."
        ]
      ]
    },
    "how": "Поскольку туманность Эскимос видна почти вдоль её полярной оси, её истинная 3D-форма оставалась скрытой, пока срезы доплеровских скоростей не отделили быстрый (115 км/с) внутренний эллипсоид от медленного (24 км/с) экваториального кольца радиальных струй вокруг него (García-Díaz and others, 2012)."
  },
  "deepThorsHelmet": {
    "card": {
      "thors-helmet": "Нарисовано по настоящей фотографии: свет, цвета и места на небе взяты с неё. Глубина — модель Space Radar. Ещё не проверено астрономом."
    },
    "rows": {
      "dso-thors-helmet": [
        [
          "Свет",
          "С фотографии, без звёзд: место на небе, цвет и яркость каждой точки."
        ],
        [
          "Глубина",
          "Смоделирована. У фотографии нет глубины: Space Radar разместил точки на форме, подсказанной опубликованными исследованиями. Вид сбоку — наше лучшее представление, а не измерение."
        ],
        [
          "Фотография",
          "SSRO/PROMPT/CTIO and NOIRLab/NSF/AURA · CC BY 4.0"
        ],
        [
          "Проверка",
          "Этот рисунок ещё не проверен астрономом."
        ]
      ]
    },
    "how": "Радиокарты в линии 21 см и кинематика оптических эмиссионных линий вокруг звезды Вольфа — Райе WR 7 прослеживают как расширяющийся со скоростью 26 км/с сферический ветровой пузырь, так и перепад плотности, где оболочка тормозится о молекулярное облако с одной стороны и прорывается двумя изогнутыми рогами с другой (Cappa and others, 1999; Toalá and others, 2015)."
  }
});

// batch b: begin (the galaxies and the Bullet Cluster read off their photographs, 2026-11-30; machine-drafted)
Object.assign(COPY, {
  "deepPhotoGalaxies": {
    "card": {
      "cartwheel": "Нарисовано по настоящей фотографии: свет, цвета и места на небе взяты с неё. Глубина — модель Space Radar. Ещё не проверено астрономом.",
      "hoag": "Нарисовано по настоящей фотографии: свет, цвета и места на небе взяты с неё. Глубина — модель Space Radar. Ещё не проверено астрономом.",
      "ngc4565": "Нарисовано по настоящей фотографии: свет, цвета и места на небе взяты с неё. Глубина — модель Space Radar. Ещё не проверено астрономом.",
      "bullet-cluster": "Нарисовано по настоящей фотографии: свет, цвета и места на небе взяты с неё. Глубина — модель Space Radar. Ещё не проверено астрономом.",
      "m82": "Нарисовано по двум настоящим фотографиям, «Хаббла» и «Уэбба». В стороне от вида с Земли диск и глубина ветра — модель Space Radar. Ещё не проверено астрономом.",
      "el-gordo": "Нарисовано по снимку галактик «Уэбба» и рентгеновскому снимку газа «Чандры». Глубина — модель Space Radar. Ещё не проверено астрономом.",
      "radcliffe-wave": "Нарисовано по измеренным местам облаков и молодых скоплений. Газ между ними и цвета — иллюстрация Space Radar. Ещё не проверено астрономом."
    },
    "rows": {
      "dso-cartwheel-galaxy": [
        [
          "Свет",
          "С фотографии, без звёзд: место на небе, цвет и яркость каждой точки."
        ],
        [
          "Глубина",
          "Смоделирована. У фотографии нет глубины: Space Radar разместил точки на форме, подсказанной опубликованными исследованиями. Вид сбоку — наше лучшее представление, а не измерение."
        ],
        [
          "Фотография",
          "NASA, ESA, CSA, STScI · public domain"
        ],
        [
          "Проверка",
          "Этот рисунок ещё не проверен астрономом."
        ]
      ],
      "dso-hoags-object": [
        [
          "Свет",
          "С фотографии, без звёзд: место на небе, цвет и яркость каждой точки."
        ],
        [
          "Глубина",
          "Смоделирована. У фотографии нет глубины: Space Radar разместил точки на форме, подсказанной опубликованными исследованиями. Вид сбоку — наше лучшее представление, а не измерение."
        ],
        [
          "Фотография",
          "NASA and The Hubble Heritage Team (STScI/AURA) · public domain"
        ],
        [
          "Проверка",
          "Этот рисунок ещё не проверен астрономом."
        ]
      ],
      "dso-needle-galaxy": [
        [
          "Свет",
          "С фотографии, без звёзд: место на небе, цвет и яркость каждой точки."
        ],
        [
          "Глубина",
          "Смоделирована. У фотографии нет глубины: Space Radar разместил точки на форме, подсказанной опубликованными исследованиями. Вид сбоку — наше лучшее представление, а не измерение."
        ],
        [
          "Фотография",
          "KPNO/NOIRLab/NSF/AURA/Bruce Hugo and Leslie Gaul/Adam Block · CC BY 4.0"
        ],
        [
          "Проверка",
          "Этот рисунок ещё не проверен астрономом."
        ]
      ],
      "exotic-cl-bullet-cluster": [
        [
          "Свет",
          "С фотографии, без звёзд: место на небе, цвет и яркость каждой точки."
        ],
        [
          "Глубина",
          "Смоделирована. У фотографии нет глубины: Space Radar разместил точки на форме, подсказанной опубликованными исследованиями. Вид сбоку — наше лучшее представление, а не измерение."
        ],
        [
          "Газ",
          "С рентгеновского снимка «Чандры». У рентгеновских лучей нет цвета для глаза: розовый — условный цвет."
        ],
        [
          "Тёмная материя",
          "Не нарисована. Она не светит: астрономы судят о ней по тому, как она искривляет свет галактик за ней."
        ],
        [
          "Фотография",
          "NASA, ESA, CSA, STScI, J. Jee, S. Cha, K. Finner · CC BY 4.0; NASA/CXC/CfA/M. Markevitch et al."
        ],
        [
          "Проверка",
          "Этот рисунок ещё не проверен астрономом."
        ]
      ],
      "dso-m82": [
        [
          "Свет",
          "Измерен: на линии взгляда с Земли место, цвет и яркость каждой точки взяты с фотографий, без ярких звёзд."
        ],
        [
          "Ветер",
          "Газ и пыль, выброшенные из ядра. Свет водорода со снимка «Хаббла» и инфракрасное свечение пыли со снимка «Уэбба» нарисованы вместе красным: это условный цвет."
        ],
        [
          "Глубина",
          "Смоделирована. Нити ветра лежат на полом двойном конусе, а в стороне от вида с Земли диск — модель с опубликованными наклоном, баром и рукавами. Пылевые полосы и узлы наши, по снимку «Хаббла»."
        ],
        [
          "Фотография",
          "NASA, ESA and The Hubble Heritage Team (STScI/AURA) · public domain; NASA, ESA, CSA, A. Smercina (STScI), T. Williams (University of Manchester), A. Pagan (STScI) · CC BY 4.0"
        ],
        [
          "Проверка",
          "Этот рисунок ещё не проверен астрономом."
        ]
      ],
      "exotic-cl-el-gordo": [
        [
          "Свет",
          "Измерен: место, цвет и яркость галактик, со снимка «Уэбба», чуть теплее. Какие из них принадлежат скоплению, определено по цвету и форме, а не по красному смещению каждой."
        ],
        [
          "Глубина",
          "Смоделирована: каждая галактика стоит на случайной глубине внутри своего скопления, а газ так же глубок, как широк."
        ],
        [
          "Газ",
          "С рентгеновского снимка «Чандры», в форме кометы. У рентгеновских лучей нет цвета для глаза: синий — условный цвет."
        ],
        [
          "Не нарисовано",
          "Красные дуги на снимке «Уэбба» — далёкие галактики позади, искажённые притяжением скопления. Их здесь нет, как и звёзд и галактик спереди. Не нарисована и тёмная материя: она не светит."
        ],
        [
          "Фотография",
          "NASA, ESA, CSA, J. Diego, B. Frye, P. Kamieneski, T. Carleton, R. Windhorst, A. Pagan, J. Summers, J. D’Silva, A. Koekemoer, A. Robotham · CC BY 4.0; NASA/CXC/Rutgers/J. Hughes et al."
        ],
        [
          "Проверка",
          "Этот рисунок ещё не проверен астрономом."
        ]
      ],
      "dso-radcliffe-wave": [
        [
          "Измерено",
          "128 лучей зрения к облакам, 54 к разреженному газу между ними и 89 молодых скоплений, каждое на расстоянии, которое дают его звёзды (Цукер и др. 2020; Алвеш и др. 2020; Коницка и др. 2024)."
        ],
        [
          "Смоделировано",
          "Кривая, вдоль которой лежит газ, — опубликованное наилучшее приближение: около 9 000 световых лет в длину, с подъёмами и спусками примерно на 500 световых лет сквозь плоскость Млечного Пути."
        ],
        [
          "Иллюстрация",
          "Каждая нить газа вдоль этой кривой, её видимая толщина и цвета: тёплые у облаков, синий у разреженного газа. Это не фотография, и глаз почти ничего бы не увидел."
        ],
        [
          "Рядом",
          "Пыль вокруг Солнца взята с другой карты тех же облаков (Эденхофер и др. 2024), в тех же осях."
        ],
        [
          "Проверка",
          "Этот рисунок ещё не проверен астрономом."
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
   "ic443": "Нарисовано по настоящей фотографии: свет, цвета и места на небе взяты с неё. Глубина — модель Space Radar. Ещё не проверено астрономом.",
   "tycho": "Нарисовано по настоящей фотографии: свет, цвета и места на небе взяты с неё. Глубина — модель Space Radar. Ещё не проверено астрономом.",
   "sn1006": "Нарисовано по настоящей фотографии: свет, цвета и места на небе взяты с неё. Глубина — модель Space Radar. Ещё не проверено астрономом.",
   "boomerang": "Нарисовано по настоящей фотографии: свет, цвета и места на небе взяты с неё. Глубина — модель Space Radar. Ещё не проверено астрономом.",
   "bubble": "Нарисовано по настоящей фотографии: свет, цвета и места на небе взяты с неё. Глубина — модель Space Radar. Ещё не проверено астрономом."
  },
  "rows": {
   "dso-ic-443": [
    [
     "Свет",
     "С фотографии, без звёзд: место на небе, цвет и яркость каждой точки."
    ],
    [
     "Цвета",
     "Свечение разных газов, каждому из которых авторы снимка дали свой цвет. Глаз увидел бы иначе."
    ],
    [
     "Глубина",
     "Смоделирована. У фотографии нет глубины: Space Radar разместил точки на форме, подсказанной опубликованными исследованиями. Вид сбоку — наше лучшее представление, а не измерение."
    ],
    [
     "Фотография",
     "Carsten Frenzl · CC BY 2.0"
    ],
    [
     "Проверка",
     "Этот рисунок ещё не проверен астрономом."
    ]
   ],
   "dso-tycho-remnant": [
    [
     "Свет",
     "С фотографии, без звёзд: место на небе, цвет и яркость каждой точки."
    ],
    [
     "Цвета",
     "Рентгеновские лучи, которых глаз не видит, показаны цветами: красный — наименее энергичные, синий — самые энергичные."
    ],
    [
     "Глубина",
     "Смоделирована. У фотографии нет глубины: Space Radar разместил точки на форме, подсказанной опубликованными исследованиями. Вид сбоку — наше лучшее представление, а не измерение."
    ],
    [
     "Фотография",
     "NASA/CXC/Chinese Academy of Sciences/F. Lu et al. · public domain"
    ],
    [
     "Проверка",
     "Этот рисунок ещё не проверен астрономом."
    ]
   ],
   "dso-sn-1006": [
    [
     "Свет",
     "С фотографии, без звёзд: место на небе, цвет и яркость каждой точки."
    ],
    [
     "Цвета",
     "Рентгеновские лучи, которых глаз не видит, показаны цветами: красный — наименее энергичные, синий — самые энергичные."
    ],
    [
     "Глубина",
     "Смоделирована. У фотографии нет глубины: Space Radar разместил точки на форме, подсказанной опубликованными исследованиями. Вид сбоку — наше лучшее представление, а не измерение."
    ],
    [
     "Фотография",
     "NASA/CXC/Middlebury College/F. Winkler · public domain"
    ],
    [
     "Проверка",
     "Этот рисунок ещё не проверен астрономом."
    ]
   ],
   "dso-boomerang-nebula": [
    [
     "Свет",
     "С фотографии, без звёзд: место на небе, цвет и яркость каждой точки."
    ],
    [
     "Цвета",
     "Свет одного фильтра, окрашенный авторами снимка в синий. Глаз увидел бы иначе."
    ],
    [
     "Глубина",
     "Смоделирована. У фотографии нет глубины: Space Radar разместил точки на форме, подсказанной опубликованными исследованиями. Вид сбоку — наше лучшее представление, а не измерение."
    ],
    [
     "Фотография",
     "European Space Agency, NASA · public domain"
    ],
    [
     "Проверка",
     "Этот рисунок ещё не проверен астрономом."
    ]
   ],
   "dso-bubble-nebula": [
    [
     "Свет",
     "С фотографии, без звёзд: место на небе, цвет и яркость каждой точки."
    ],
    [
     "Цвета",
     "Свечение разных газов, каждому из которых авторы снимка дали свой цвет. Глаз увидел бы иначе."
    ],
    [
     "Глубина",
     "Смоделирована. У фотографии нет глубины: Space Radar разместил точки на форме, подсказанной опубликованными исследованиями. Вид сбоку — наше лучшее представление, а не измерение."
    ],
    [
     "Фотография",
     "NASA, ESA, Hubble Heritage Team · public domain"
    ],
    [
     "Проверка",
     "Этот рисунок ещё не проверен астрономом."
    ]
   ]
  }
 }
});
// batch A: end
// The search's miss while a layer is not loaded (copy/en.searchwait.js, live fault of 2026-12-02), machine-drafted, agent-reviewed
COPY.searchWait = {
  "network": "Ещё не загружено: подсвети {name}, чтобы искать среди его спутников.",
  "light": "Подсветить {name}",
  "lightTitle": "Подсветить {name} на глобусе и искать снова",
  "lighting": "Загружается {name}…",
  "deferred": "«{q}» нет среди того, что уже загружено.",
  "loadRest": "Загрузить остальное",
  "loadRestTitle": "Загрузить слои, которые ждут включения, и искать снова",
  "loadingRest": "Загружается остальное…",
  "loading": "«{q}» нет среди того, что уже пришло. Ещё загружается.",
  "unread": "«{q}» нет среди загруженного. Некоторые слои не удалось прочитать."
};

// research train (ops), Compare dates (forge #563): begin -- machine-translated, agent-reviewed 2026-12-03 (not native-reviewed).
// The Earth events pane's swipe between two days of NASA GIBS's true-colour photograph (copy/en.ops.js ops.events.compare).
COPY.ops.events.compare = {
  "open": "Сравнить даты",
  "title": "Это место в два дня",
  "close": "Закрыть сравнение дат",
  "lead": "Ежедневный спутниковый снимок NASA: {name}, около {km} км в поперечнике.",
  "first": "Первый день",
  "second": "Второй день",
  "range": "Любой день с {min} по {max}.",
  "swipe": "Сдвиг между двумя днями",
  "only": "Только {date}",
  "split": "{date} на {n}% снимка",
  "side": "{side}: {date}, {credit}",
  "left": "Слева от линии",
  "right": "Справа от линии",
  "credit": "NASA GIBS, VIIRS на NOAA-20, естественные цвета",
  "defaults": "Открыто на дне перед первым сообщением NASA и на последнем полном дне.",
  "early": "Первое сообщение NASA старше этих снимков, поэтому первый день — их первый день.",
  "mark": "Кольцо — последнее сообщённое место события.",
  "honest": "Настоящие снимки, один пролёт в день: облака настоящие и могут закрывать землю; чёрные полосы — промежутки между пролётами.",
  "loading": "Запрашиваем два снимка у NASA…",
  "blank": "У NASA нет снимка этого места за {date}.",
  "failed": "NASA GIBS не ответил за {date}. Попробуйте другой день."
};
COPY.eventCompareCard = {"open": "Сравнить даты", "openTitle": "Это место на ежедневных снимках NASA в два дня"};
// research train (ops), Compare dates: end

// The rung's key of its marks (copy/en.stagekey.js, forge internal #285), machine-drafted, agent-reviewed (not native-reviewed)
COPY.stageKey = {
  "title": "Что значат метки",
  "close": "Закрыть легенду",
  "note": "Все слои и их цвета — в разделе «Что показать».",
  "marks": {
    "planets": "Звезда с планетами",
    "extremes": "Чёрная дыра, мёртвая звезда или коричневый карлик",
    "named": "Туманность, скопление или галактика: видно по форме",
    "clusters": "Звёздное скопление: серо-синее, вблизи кольцо из точек",
    "galaxies": "Галактика со своей карточкой",
    "typed": "Галактика, цвет по типу: тёплый, белый, синий",
    "inferred": "Галактика с выведенным, не измеренным расстоянием"
  }
};

// models/layers-3: what of a small body's shape was measured (copy/en.later.js objectSeenLater), machine-drafted, agent-reviewed (not native-reviewed)
COPY.objectSeenLater = {
  "lutetiaAo": "форма построена по снимкам с Земли с адаптивной оптикой и подогнана под изменения блеска ещё до пролёта Rosetta: контур измерен, мелкие детали нет",
  "form67p": "нарисовано как ядро кометы, такого рода тело, а не именно это: две части размеров, опубликованных ЕКА, около 4,1 и 2,6 км в длину, соединённые перешейком; форма наша",
  "phoebe": "форма построена по снимкам «Кассини» во время пролёта в июне 2004 года; эта версия, упрощённая здесь, показывает детали размером в несколько километров и не мельче, а то, чего «Кассини» не видел, достроено подгонкой, а не снято",
  "pallas": "форма построена по снимкам с Земли, сделанным с адаптивной оптикой Очень большого телескопа, и подогнана под изменения его блеска: большие кратеры видны, более мелкие детали — нет",
  "convex": "форма подогнана под изменения блеска при вращении, а не снята: это выпуклая модель, поэтому впадины, если они есть, не нарисованы; размер — измеренный",
  "apophis": "форма подогнана под изменения блеска, а не снята: это выпуклая модель, поэтому впадины, если они есть, не нарисованы. Апофис кувыркается, с двумя периодами — около 27,4 и 262 часов; здесь он нарисован неподвижным, в осях своей модели",
  "halley": "нарисовано как ядро кометы — как вещь такого рода, а не именно эта: пропорции — как у кометы Галлея, около 15 на 8 на 8 км, а форма наша. Собственная форма ядра, восстановленная по снимкам «Джотто» и «Вег» 1986 года, здесь не нарисована",
  "axes": "его измеренные размер и пропорции, три оси по опубликованным данным; поверхность наша, как и то, куда он повёрнут",
  "axesProlate": "его измеренные размер и пропорции: длина и ширина по опубликованным данным, толщина принята равной ширине, как в самом измерении; поверхность наша, как и то, куда он повёрнут",
  "axesLobes": "его измеренные размер и пропорции и две доли, которые увидел New Horizons, в их размерах; поверхность наша, как и место, где доли соприкасаются, и то, куда он повёрнут",
  "oumuamua": "нарисован как длинный тонкий камень, в шесть раз длиннее, чем в ширину: форма выведена из того, как его блеск рос и падал при вращении, а не увидена. Это может быть и плоский диск, а длина его где-то от 100 до 1000 м; поверхность наша"
};
