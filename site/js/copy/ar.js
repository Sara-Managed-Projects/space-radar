// ar: Arabic, the words of site/js/copy/en.js, en.later.js, en.facts.js and the Moments files (release 1.6.3, public translation issues).
// Fetched by copy/index.js only when the page speaks Arabic (?lang=ar); hidden until a native reader has signed off (docs/TRANSLATING.md).
//
// STATUS (12 Dec 2026): MACHINE-TRANSLATED, read against the English by an agent, NOT yet by a native speaker (META.review
// below says the same). copy/lang.js registers it `offered: true, review: 'machine'`: a browser in this language gets it, and
// the page says, once on the first visit (ui/mtnote.js) and at the head of every static page, that it is translated
// by machine from the English original, with a link to it. A native speaker's review makes it 'native' (docs/TRANSLATING.md).
//
// CHOICES, so a reviewer can disagree with them:
//   * (none recorded)

export const META = {
  code: "ar",
  name: "العربية",
  english: "Arabic",
  review: { status: 'agent-reviewed', by: [], note: 'Machine-translated, agent-reviewed against the English on 2026-11-14 (terms, numbers, units, names, slots), with the pages a search engine reads. Not native-reviewed yet (docs/TRANSLATING.md, Review).' },
};

export const RULES = {
  decimal: '.',
  article() {
    return '';
  },
  // Arabic: one (1), two (2), few (3-10), many (11-99), other (100+). Extra forms ride in `many`
  // joined by '|' as "dual|few|many|other". Non-integers take the 'other' form.
  plural(n, one, many) {
    const forms = String(many).split('|');
    if (forms.length < 4) return Math.abs(n) === 1 ? one : many;
    const a = Math.abs(n);
    if (a === 1) return one;
    if (!Number.isInteger(a)) return forms[3];
    if (a === 2) return forms[0];
    const r = a % 100;
    if (a === 0 || (r >= 3 && r <= 10)) return forms[1];
    if (r >= 11 && r <= 99) return forms[2];
    return forms[3];
  },
};

export const COPY = {
  "layerSentence": { "pha": "الكويكبات الـ2557 التي تقترب مداراتها من مدار الأرض بأقل من 0.05 وحدة فلكية ويزيد حجمها على نحو 140 مترًا، وكل منها في موضعه اليوم محسوبًا من مدار JPL بتاريخ 9 يونيو 2026. هذا اسم يعتمد على الحجم والمدار، وليس توقعًا." },
  "app": {
    "name": "Space Radar",
    "bootSky": "جارٍ بناء السماء…",
    "bootEarth": "جارٍ وضع الأرض…",
    "bootCatalogues": "جارٍ قراءة الفهارس…",
    "tagline": "كل ما يتحرك حول الأرض، في مكانه الحقيقي، الآن.",
    "sceneSelected": "خريطة للفضاء مرسومة على المواضع الحقيقية، وقد حُدّد {name}: بطاقته في اللوحة بجانب الخريطة تقول ما هو."
  },
  "compareText": {
    "size": [
      "بحجم محمصة خبز تقريبًا",
      "بحجم غسالة تقريبًا",
      "بحجم سيارة تقريبًا",
      "بحجم حافلة تقريبًا",
      "بحجم منزل تقريبًا",
      "بارتفاع مبنى من 15 طابقًا تقريبًا",
      "بارتفاع مبنى من 25 طابقًا تقريبًا",
      "بحجم ملعب كرة قدم تقريبًا",
      "بارتفاع برج من 40 طابقًا تقريبًا",
      "بحجم سفينة سياحية تقريبًا",
      "بارتفاع أعلى مبنى على الأرض تقريبًا",
      "بحجم جبل صغير تقريبًا",
      "بحجم مدينة تقريبًا"
    ],
    "magnitude": [
      "بسطوع القمر البدر",
      "أسطع من أي نجم أو كوكب",
      "بسطوع الزهرة",
      "بسطوع ألمع النجوم",
      "بسطوع نجم عادي",
      "بالكاد يُرى من مكان مظلم",
      "أخفت من أن يُرى دون تلسكوب"
    ],
    "speed": [
      "{n} كم/س، سرعة الطريق السريع",
      "{n} كم/س، نحو سرعة طائرة ركاب",
      "{n} كم/س، أسرع من رصاصة بندقية",
      "{n} كم/س، نحو {m} كم في كل دقيقة"
    ],
    "driving": "{n} كم إلى الأعلى، نحو {h} {word} من القيادة لو كان الطريق يصعد عموديًا",
    "hour": "ساعة",
    "hours": "ساعتان|ساعات|ساعة|ساعة",
    "up": "{n} كم إلى الأعلى",
    "moon": "{ld}× مسافة القمر",
    "lightMinutes": "على بعد {lt} دقيقة ضوئية",
    "lightHours": "على بعد {lh} ساعة ضوئية",
    "compass": [
      "شمال",
      "شمال-شمال شرق",
      "شمال شرق",
      "شرق-شمال شرق",
      "شرق",
      "شرق-جنوب شرق",
      "جنوب شرق",
      "جنوب-جنوب شرق",
      "جنوب",
      "جنوب-جنوب غرب",
      "جنوب غرب",
      "غرب-جنوب غرب",
      "غرب",
      "غرب-شمال غرب",
      "شمال غرب",
      "شمال-شمال غرب"
    ]
  },
  "numberWords": [
    "لا",
    "واحد",
    "اثنان",
    "ثلاثة",
    "أربعة",
    "خمسة",
    "ستة",
    "سبعة",
    "ثمانية",
    "تسعة",
    "عشرة"
  ],
  "shell": {
    "sideLabel": "استكشف",
    "backTo": "العودة إلى {where}",
    "backChevron": "‹",
    "openChevron": "›",
    "results": "نتائج «{q}»",
    "search": "البحث",
    "sources": "المصادر",
    "passport": "جواز السفر",
    "find": "ابحث",
    "catalogue": "الفهارس",
    "card": "البطاقة",
    "reopen": "العودة إلى {name}",
    "close": "إغلاق {name}",
    "expand": "أظهر اللوحة",
    "collapse": "أخفِ اللوحة",
    "panelKey": "[",
    "keyed": "{label} ({key})",
    "topLabel": "البحث والأدوات"
  },
  "tabs": {
    "label": "أين",
    "earth": "الأرض",
    "planets": "الكواكب",
    "stars": "النجوم",
    "tonight": "الليلة"
  },
  "rightNow": {
    "title": "الآن",
    "storms": "عدد العواصف الدائرة {n}، وأقواها {name}.",
    "stormOne": "عاصفة واحدة تدور: {name}.",
    "clouds": "غيوم اليوم",
    "people": "الناس في الفضاء",
    "iss": "ISS",
    "tiangong": "تيانقونغ",
    "crewAt": "{n} على {name}"
  },
  "statusLine": {
    "reading": "نقرأ المصادر",
    "read": "قُرئ في هذه الزيارة: {n}",
    "readOne": "قُرئ مصدر واحد في هذه الزيارة",
    "stale": "متقادم: {n}",
    "failed": "تعذرت قراءة: {n}",
    "oldest": "الأقدم {age}",
    "open": "افتح المصادر",
    "label": "{text}. افتح المصادر",
    "offline": "بلا اتصال: نعرض نسخًا محفوظة ({age})",
    "offlineNone": "بلا اتصال: لا نسخ محفوظة على هذا الجهاز"
  },
  "mission": {
    "title": "مهمته",
    "count": "{i} من {n}",
    "navLabel": "أحداث {name}",
    "prev": "الحدث السابق",
    "next": "الحدث التالي",
    "when": "{date}، {time} UTC",
    "predicted": "{when} (متوقع)",
    "go": "اذهب إلى هذه اللحظة",
    "goTitle": "اضبط الساعة على هذه اللحظة وركّز عليها",
    "here": "الساعة عند هذه اللحظة. زر «مباشر» يعيدها.",
    "noteSite": "تستطيع الخريطة عرض هذا المكان في ذلك اليوم، بضوء ذلك اليوم.",
    "notePath": "تحتفظ الخريطة بمساره في ذلك اليوم.",
    "noteCruise": "ليس لدينا مسار لذلك اليوم: يُرسم {name} على الخط المستقيم الممتد إلى الوراء من موضعه المقيس الآن، بدقة تقارب وحدة فلكية واحدة.",
    "noteNone": "ليس في الخريطة مسار {name} في ذلك اليوم، لذا تبقى الساعة حيث هي.",
    "noteNoneWorld": "ليس في الخريطة مسار {name} في ذلك اليوم، لذا تبقى الساعة حيث هي. أما العالم الذي التقاه فيُرسم لأي تاريخ.",
    "seeWorld": "شاهد {world} في ذلك اليوم",
    "seeWorldTitle": "اضبط الساعة على ذلك اليوم واذهب إلى {world}. لا يُرسم {name} نفسه هناك",
    "all": "كل الأحداث ({n})",
    "fewer": "أخفِ القائمة",
    "source": "التواريخ والأرقام: ",
    "unknown": "يشير هذا الرابط إلى حدث ليس في هذه الخريطة."
  },
  "tripCard": {
    "title": "الرحلات",
    "meta": "محطات: {n} · {m} د",
    "metaOne": "محطة واحدة · {m} د",
    "planning": "نحسب المحطات",
    "starting": "نبدأ…",
    "cannotRun": "لا تعمل الآن",
    "offOne": "رحلة واحدة لا تعمل الآن",
    "offMany": "رحلات لا تعمل الآن: {n}",
    "offWhy": "{line}: {reason}",
    "all": "كل الرحلات ({n})",
    "fewer": "رحلات أقل",
    "onItsOwn": "تشغيل تلقائي",
    "onItsOwnTitle": "رحلة بعد رحلة إلى أن تمسك بالتحكم",
    "justWatch": "شاهد فقط",
    "reelLength": "{m} د للدورة",
    "drift": "انجراف",
    "driftLength": "بلا نهاية",
    "driftTitle": "تتجول الكاميرا من شيء إلى آخر"
  },
  "explore": {
    "worldsTitle": "العوالم، المسافة عن الأرض الآن",
    "worldsDrawn": "الكواكب مرسومة نقاطًا، أكبر مما هي عليه.",
    "farTitle": "أماكن بعيدة",
    "systemsTitle": "أنظمة النجوم",
    "systemsMild": "كواكب قرب النطاق الصالح للحياة",
    "systemsExtreme": "أنظمة متطرفة",
    "exoRow": "كواكب النجوم الأخرى",
    "exoShow": "أظهر",
    "exoHide": "أخفِ",
    "exoTitle": "يعلّم كل نجم عُرف أن له كواكب",
    "lightYears": "{n} س.ض",
    "au": "{n} و.ف"
  },
  "rail": {
    "label": "الأدوات",
    "show": "ما يُعرض (L)",
    "share": "مشاركة (P)",
    "more": "أدوات أخرى",
    "moreLabel": "المزيد",
    "menuShare": "مشاركة",
    "menuHide": "أخفِ اللوحات",
    "menuGitHub": "المصدر على GitHub",
    "blog": "المدونة",
    "blogHref": "https://blog.spaceradar.ai/",
    "wiki": "المساعدة والويكي",
    "wikiHref": "https://wiki.spaceradar.ai/",
    "tree": "شجرة الكريسماس الفضائية",
    "treeHref": "https://tree.spaceradar.ai/ar/",
    "plans": "اكتشف ما يضيفه Pro",
    "plansHref": "https://account.spaceradar.ai/ar/plan/",
    "models": "نماذج",
    "modelsHref": "https://models.spaceradar.ai/",
    "video": "فيديو",
    "videoHref": "https://video.spaceradar.ai/",
    "tour": "ابدأ الجولة",
    "menuTour": "ابدأ الجولة",
    "language": "اللغة"
  },
  "timePill": {
    "label": "الوقت",
    "when": "\u2067{date} \u2066{time} UTC\u2069\u2069",
    "live": "مباشر · {when}",
    "held": "{when} · متوقف",
    "away": "{when} · {off}",
    "short": {
      "lessThanAMinute": "أقل من دقيقة",
      "minutes": "{n} د",
      "hours": "{n} س",
      "days": "{n} يوم",
      "months": "{n} شهر",
      "years": "{n} سنة",
      "inFuture": "\u2066+{d}\u2069",
      "ago": "\u2066\u2212{d}\u2069",
    },
    "unknown": "الوقت غير معروف",
    "prev": "‹",
    "next": "›",
    "prevTitle": "إلى الوراء في الزمن",
    "nextTitle": "إلى الأمام في الزمن",
    "backToLive": "مباشر",
    "backToLiveTitle": "العودة إلى الوقت الحقيقي، الآن",
    "rate": "{n}×",
    "rateTitle": "السرعة {n}×. اضغط للانتقال إلى {next}×",
    "hold": "انقر لتثبيت الوقت، واسحب للتنقل عبره",
    "run": "انقر ليجري الوقت، واسحب للتنقل عبره",
    "localTitle": "وقتك {time}، {zone}. {hold}",
    "readLabel": "{text}. {hold}",
    "units": {
      "minute": "1 د",
      "hour": "1 س",
      "day": "1 يوم",
      "event": "حدث"
    },
    "unitWords": {
      "minute": "دقيقة واحدة",
      "hour": "ساعة واحدة",
      "day": "يوم واحد",
      "event": "حدث واحد"
    },
    "prevEvent": "الحدث السابق",
    "nextEvent": "الحدث التالي",
    "noEventBack": "لا حدث أسبق على الخط الزمني.",
    "noEventOn": "لا حدث أحدث على الخط الزمني.",
    "moonMark": "القمر {phase}، {date}",
    "sunMark": "{what} في مكانك، {date}",
    "sunMarkGuess": "{what} في المكان المخمّن لك، {date}",
    "sunWords": {
      "sunrise": "الشروق",
      "sunset": "الغروب"
    },
    "unitTitle": "الخطوة: {unit}. اضغط للانتقال إلى {next}",
    "tapeLabel": "الخط الزمني. اسحبه أو استخدم مفاتيح الأسهم",
    "tapeTitle": "اسحب للتنقل عبر الزمن",
    "now": "الآن",
    "nowTitle": "العودة إلى الآن",
    "rough": "تقريبي",
    "roughTitle": "بعد أكثر من أسبوع من الآن يصبح موضع القمر الاصطناعي على مداره تقريبيًا",
    "roughSay": "مواضع الأقمار الاصطناعية تقريبية على هذا البعد من الآن.",
    "worlds": "تبقى مواضع الكواكب وأقمارها ثابتة الدقة قرونًا.",
    "markTitle": "{what}. اضغط للذهاب إلى هناك",
    "endTitle": "ينتهي الخط الزمني هنا: شهر إلى الوراء، وسنة إلى الأمام"
  },
  "punctuation": {
    "comma": "، ",
    "dot": ".",
    "separator": " · ",
    "listJoin": "، ",
    "dash": " — ",
    "colon": ": ",
    "ellipsis": "…",
    "sentenceJoin": ". "
  },
  "worlds": {
    "sun": "الشمس",
    "mercury": "عطارد",
    "venus": "الزهرة",
    "earth": "الأرض",
    "moon": "القمر",
    "mars": "المريخ",
    "jupiter": "المشتري",
    "saturn": "زحل",
    "uranus": "أورانوس",
    "neptune": "نبتون",
    "pluto": "بلوتو",
    "io": "آيو",
    "europa": "أوروبا",
    "ganymede": "غانيميد",
    "callisto": "كاليستو",
    "phobos": "فوبوس",
    "deimos": "ديموس",
    "enceladus": "إنسيلادوس",
    "titan": "تيتان",
    "triton": "تريتون",
    "charon": "شارون"
  },
  "worldFacts": {
    "cite": {
      "pluto": "الموضع محسوب بمحرك Astronomy Engine (Don Cross، رخصة MIT) الذي يتتبع بلوتو تحت جذب الشمس والكواكب العملاقة؛ نصف القطر من مربع معلومات بلوتو في ويكيبيديا، وما هو من NASA Science، ولونه وطريقة رؤيته من ويكيبيديا، وكلها قُرئت في 2026-09-22",
      "io": "الموضع محسوب بمحرك Astronomy Engine (Don Cross، رخصة MIT): المشتري، مع نظرية L1.2 لأقماره (Lainey وDuriez وVienne)؛ نصف القطر من صحيفة حقائق NASA عن أقمار المشتري، وما هو من NASA Science، ولونه وطريقة رؤيته من ويكيبيديا، وكلها قُرئت في 2026-09-22",
      "europa": "الموضع محسوب بمحرك Astronomy Engine (Don Cross، رخصة MIT): المشتري، مع نظرية L1.2 لأقماره (Lainey وDuriez وVienne)؛ نصف القطر من صحيفة حقائق NASA عن أقمار المشتري، وما هو من NASA Science، ولونه وطريقة رؤيته من ويكيبيديا، وكلها قُرئت في 2026-09-22",
      "ganymede": "الموضع محسوب بمحرك Astronomy Engine (Don Cross، رخصة MIT): المشتري، مع نظرية L1.2 لأقماره (Lainey وDuriez وVienne)؛ نصف القطر من صحيفة حقائق NASA عن أقمار المشتري، وما هو من NASA Science، ولونه وطريقة رؤيته من ويكيبيديا، وكلها قُرئت في 2026-09-22",
      "callisto": "الموضع محسوب بمحرك Astronomy Engine (Don Cross، رخصة MIT): المشتري، مع نظرية L1.2 لأقماره (Lainey وDuriez وVienne)؛ نصف القطر من صحيفة حقائق NASA عن أقمار المشتري، وما هو من NASA Science، ولونه وطريقة رؤيته من ويكيبيديا، وكلها قُرئت في 2026-09-22",
      "phobos": "الموضع: المريخ من Astronomy Engine (Don Cross، رخصة MIT)، مع مدار مضبوط على JPL Horizons ومتحقَّق منه مقابله بفارق لا يتجاوز 6 كم بين 2000 و2050؛ نصف القطر من المعاملات الفيزيائية للأقمار لدى JPL، والسطوع من صحيفة حقائق NASA عن المريخ، وما هو ولونه من NASA Science، وكلها قُرئت في 2026-09-22",
      "deimos": "الموضع: المريخ من Astronomy Engine (Don Cross، رخصة MIT)، مع مدار مضبوط على JPL Horizons ومتحقَّق منه مقابله بفارق لا يتجاوز 120 كم بين 2000 و2050؛ نصف القطر من المعاملات الفيزيائية للأقمار لدى JPL، والسطوع من صحيفة حقائق NASA عن المريخ، وما هو ولونه من NASA Science، وكلها قُرئت في 2026-09-22",
      "enceladus": "الموضع: زحل من Astronomy Engine (Don Cross، رخصة MIT)، مع مدار مضبوط على JPL Horizons ومتحقَّق منه مقابله بفارق لا يتجاوز 1 480 كم بين 2000 و2050؛ نصف القطر من المعاملات الفيزيائية للأقمار لدى JPL، وما هو ولونه من NASA Science، وطريقة رؤيته من ويكيبيديا، وكلها قُرئت في 2026-09-22",
      "titan": "الموضع: زحل من Astronomy Engine (Don Cross، رخصة MIT)، مع مدار مضبوط على JPL Horizons ومتحقَّق منه مقابله بفارق لا يتجاوز 840 كم بين 2000 و2050؛ نصف القطر من المعاملات الفيزيائية للأقمار لدى JPL، وما هو من NASA Science، وهبوط هويغنز ولونه وطريقة رؤيته من ويكيبيديا، وكلها قُرئت في 2026-09-22",
      "triton": "الموضع: نبتون من Astronomy Engine (Don Cross، رخصة MIT)، مع مدار مضبوط على JPL Horizons ومتحقَّق منه مقابله بفارق لا يتجاوز 10 كم بين 2000 و2050؛ نصف القطر من المعاملات الفيزيائية للأقمار لدى JPL، وما هو من NASA Science، ولونه وسطوعه من ويكيبيديا، وكلها قُرئت في 2026-09-22",
      "charon": "الموضع: بلوتو من Astronomy Engine (Don Cross، رخصة MIT)، مع مدار مضبوط على JPL Horizons ومتحقَّق منه مقابله بفارق لا يتجاوز 1 كم بين 2000 و2050؛ نصف القطر من المعاملات الفيزيائية للأقمار لدى JPL، والسطوع من صحيفة حقائق NASA عن بلوتو، وما هو ولونه من NASA Science، وكلها قُرئت في 2026-09-22",
      "mimas": "الموضع: زحل من Astronomy Engine (Don Cross، رخصة MIT)، مع مدار مضبوط على JPL Horizons ومتحقَّق منه مقابله بفارق لا يتجاوز 700 كم بين 2000 و2050؛ نصف القطر من المعاملات الفيزيائية للأقمار لدى JPL، والألبيدو من صحيفة حقائق NASA عن أقمار زحل، وما هو ولونه من NASA Science، والسطوع من ويكيبيديا، وكلها قُرئت في 2026-09-22",
      "tethys": "الموضع: زحل من Astronomy Engine (Don Cross، رخصة MIT)، مع مدار مضبوط على JPL Horizons ومتحقَّق منه مقابله بفارق لا يتجاوز 120 كم بين 2000 و2050؛ نصف القطر من المعاملات الفيزيائية للأقمار لدى JPL، والألبيدو من صحيفة حقائق NASA عن أقمار زحل، وما هو من NASA Science، ولونه وسطوعه من ويكيبيديا، وكلها قُرئت في 2026-09-22",
      "dione": "الموضع: زحل من Astronomy Engine (Don Cross، رخصة MIT)، مع مدار مضبوط على JPL Horizons ومتحقَّق منه مقابله بفارق لا يتجاوز 240 كم بين 2000 و2050؛ نصف القطر من المعاملات الفيزيائية للأقمار لدى JPL، والألبيدو من صحيفة حقائق NASA عن أقمار زحل، ولونه من NASA Science، وما هو وسطوعه من ويكيبيديا، وكلها قُرئت في 2026-09-22",
      "rhea": "الموضع: زحل من Astronomy Engine (Don Cross، رخصة MIT)، مع مدار مضبوط على JPL Horizons ومتحقَّق منه مقابله بفارق لا يتجاوز 200 كم بين 2000 و2050؛ نصف القطر من المعاملات الفيزيائية للأقمار لدى JPL، والألبيدو من صحيفة حقائق NASA عن أقمار زحل، وما هو ولونه من NASA Science، والسطوع من ويكيبيديا، وكلها قُرئت في 2026-09-22",
      "iapetus": "الموضع: زحل من Astronomy Engine (Don Cross، رخصة MIT)، مع مدار مضبوط على JPL Horizons ومتحقَّق منه مقابله بفارق لا يتجاوز 6 800 كم بين 2000 و2050، أي 0.19 في المئة من مداره؛ نصف القطر من المعاملات الفيزيائية للأقمار لدى JPL، والألبيدو الاثنان من صحيفة حقائق NASA عن أقمار زحل، وما هو ولونه من NASA Science، والسطوع من ويكيبيديا، وكلها قُرئت في 2026-09-22",
      "miranda": "الموضع: أورانوس من Astronomy Engine (Don Cross، رخصة MIT)، مع مدار مضبوط على JPL Horizons ومتحقَّق منه مقابله بفارق لا يتجاوز 120 كم بين 2000 و2050؛ نصف القطر من المعاملات الفيزيائية للأقمار لدى JPL، والألبيدو من صحيفة حقائق NASA عن أقمار أورانوس، وما هو من NASA Science، ولونه وسطوعه من ويكيبيديا، وكلها قُرئت في 2026-09-22",
      "ariel": "الموضع: أورانوس من Astronomy Engine (Don Cross، رخصة MIT)، مع مدار مضبوط على JPL Horizons ومتحقَّق منه مقابله بفارق لا يتجاوز 120 كم بين 2000 و2050؛ نصف القطر من المعاملات الفيزيائية للأقمار لدى JPL، والألبيدو من صحيفة حقائق NASA عن أقمار أورانوس، وما هو ولونه من NASA Science، والسطوع من ويكيبيديا، وكلها قُرئت في 2026-09-22",
      "umbriel": "الموضع: أورانوس من Astronomy Engine (Don Cross، رخصة MIT)، مع مدار مضبوط على JPL Horizons ومتحقَّق منه مقابله بفارق لا يتجاوز 410 كم بين 2000 و2050؛ نصف القطر من المعاملات الفيزيائية للأقمار لدى JPL، والألبيدو من صحيفة حقائق NASA عن أقمار أورانوس، وما هو من NASA Science، ولونه وسطوعه من ويكيبيديا، وكلها قُرئت في 2026-09-22",
      "titania": "الموضع: أورانوس من Astronomy Engine (Don Cross، رخصة MIT)، مع مدار مضبوط على JPL Horizons ومتحقَّق منه مقابله بفارق لا يتجاوز 1 000 كم بين 2000 و2050؛ نصف القطر من المعاملات الفيزيائية للأقمار لدى JPL، والألبيدو من صحيفة حقائق NASA عن أقمار أورانوس، وما هو ولونه من NASA Science، والسطوع من ويكيبيديا، وكلها قُرئت في 2026-09-22",
      "oberon": "الموضع: أورانوس من Astronomy Engine (Don Cross، رخصة MIT)، مع مدار مضبوط على JPL Horizons ومتحقَّق منه مقابله بفارق لا يتجاوز 1 230 كم بين 2000 و2050؛ نصف القطر من المعاملات الفيزيائية للأقمار لدى JPL، والألبيدو من صحيفة حقائق NASA عن أقمار أورانوس، وما هو من NASA Science، ولونه وسطوعه من ويكيبيديا، وكلها قُرئت في 2026-09-22"
    }
  },
  "worldView": {
    "withParent": "يُرسم {parent} أعرض {n} مرة مما يبدو في السماء لتجده بسهولة، ويُرسم {name} حوله بالمقياس نفسه: وقد اتسعت المسافة بينه وبين {parent} بالقدر نفسه.",
    "withParentFloor": "ويُرسم {name} نفسه أكبر من ذلك، وإلا كان أصغر من أن يُرى.",
    "crowded": "لا يُرسم {name} بهذا العرض: {near} لا يبعد في هذه السماء إلا {deg} درجة، وقرص بهذا الحجم كان سيغطيه."
  },
  "stars": {
    "unnamed": "نجم بلا اسم (HYG {n})"
  },
  "systems": {
    "mercuryRing": "مدار عطارد، للمقارنة بالمقياس"
  },
  "ladder": {
    "title": "كم يبعد",
    "rowName": "{label}، {distance}",
    "rowNameLoading": "{label}، ما زال يُحمَّل",
    "weShowTitle": "ما ترسمه هذه الخريطة مما هو معروف",
    "weShowRow": "{n} {what} — من {of}",
    "edge": "حافة الخريطة",
    "edgeHow": "انطلق إليها",
    "edgeTitle": "رحلة واحدة من هنا إلى حافة ما ترسمه هذه الخريطة",
    "home": "الأرض",
    "homeHow": "عُد إليها",
    "homeTitle": "رحلة واحدة من هنا نزولًا إلى الأرض",
    "flightOff": "ليس من هذا المكان: اذهب أولًا إلى الأرض أو الكواكب أو النجوم"
  },
  "sceneNote": {
    "refused": "تعذرت قراءة الأقمار الاصطناعية.",
    "refusedTitle": "تعذرت قراءة CelesTrak، الذي ينشر المدارات، من هذا الاتصال. ما زال القمر والكواكب والنجوم والرحلات التي لا تحتاج إلى أقمار اصطناعية تعمل.",
    "why": "المصادر",
    "close": "×",
    "closeTitle": "أغلق هذه الملاحظة"
  },
  "link": {
    "unknownVersion": "هذا الرابط من خريطة أحدث. نعرض العرض الافتراضي.",
    "unknownTrip": "هذه الرحلة لم تعد في هذه الخريطة. نعرض العرض الافتراضي.",
    "unknownAt": "هذا الجرم ليس في هذه الخريطة؛ نعرض العرض الافتراضي.",
    "finding": "نبحث عن هذا الجرم بينما يُحمَّل فهرسه…",
    "notLoaded": "لم يُحمَّل فهرسه في الوقت المناسب. جرّب الرابط مرة أخرى.",
    "tOutOfRange": "التاريخ خارج 1700 إلى 2200. نعرض الأقرب.",
    "unknownStage": "لا تستطيع هذه الخريطة التمركز على ذلك المكان. نعرض العرض الافتراضي."
  },
  "share": {
    "link": "مشاركة",
    "linkTitle": "شارك هذا العرض: البطاقة البريدية والرابط وبضعة أسطر عنه",
    "title": "مشاركة",
    "close": "إغلاق",
    "pictureAlt": "البطاقة البريدية: هذا العرض مرسومًا من جديد بحجم الطباعة، مع تعليقه",
    "drawing": "نرسم البطاقة البريدية…",
    "noPicture": "تعذر رسم البطاقة البريدية الآن.",
    "withTag": "ضع علامة على المحدد",
    "safe": "عرض آمن للاستخدام التجاري",
    "safeNote": "يستبعد الطبقات غير المسموح بها للاستخدام التجاري",
    "linkLabel": "الرابط",
    "copyLink": "انسخ الرابط",
    "textLabel": "النص",
    "lookingUp": "نبحث عنه في ويكيبيديا…",
    "wikiSource": "مقالة ويكيبيديا التي يقتبس منها",
    "noWiki": "لا نص من ويكيبيديا هنا: المنشور أقصر.",
    "attribution": "من ويكيبيديا، CC BY-SA 4.0",
    "native": "شارك…",
    "nativeTitle": "مشاركة جهازك نفسه، مع البطاقة البريدية حيث يمكنه أخذ صورة",
    "nativeFailed": "لم تُفتح المشاركة؛ انسخ أو نزّل بدلًا من ذلك",
    "copy": "انسخ النص",
    "copyTitle": "انسخ النص والرابط، جاهزين للصق في منشور",
    "copied": "نُسخ النص والرابط",
    "linkCopied": "نُسخ الرابط",
    "copyRefused": "رُفض النسخ؛ النص محدد لتنسخه",
    "jpeg": "نزّل JPEG",
    "jpegTitle": "احفظ البطاقة البريدية صورة JPEG، 6 في 4 بوصات بدقة 300 نقطة في البوصة",
    "pdf": "نزّل PDF",
    "pdfTitle": "احفظ البطاقة البريدية ملف PDF من صفحة واحدة، 6 في 4 بوصات، للطباعة",
    "email": "البريد الإلكتروني",
    "emailTitle": "اكتب رسالة بريد إلكتروني فيها النص والرابط",
    "emailNote": "البريد لا يحمل صورة: استخدم «شارك…» أو نزّلها.",
    "networksLabel": "انشر على",
    "networkTitle": "افتح {network} بهذا المنشور، في علامة تبويب جديدة",
    "networkLabel": "انشر على {network}",
    "networks": {
      "x": "X",
      "facebook": "Facebook",
      "linkedin": "LinkedIn",
      "whatsapp": "WhatsApp",
      "telegram": "Telegram",
      "reddit": "Reddit"
    },
    "subject": "{name}، على Space Radar",
    "failed": "تعذر فتح المشاركة الآن",
    "mark": "spaceradar.ai",
    "photo": "وضع الصورة",
    "photoTitle": "ركّب صورة: كل شيء مخفي، وإطار، وتعليق",
    "embed": "تضمين",
    "embedTitle": "انسخ الشيفرة التي تضع هذا العرض المباشر في صفحة ويب",
    "embedCopied": "نُسخت شيفرة التضمين",
    "embedRefused": "رُفض النسخ الآن",
    "embedFrameTitle": "{name}، مباشرًا على Space Radar",
    "textRow": "نص المنشور"
  },
  "embed": {
    "open": "افتح في Space Radar",
    "openTitle": "افتح هذا العرض في الخريطة الكاملة، في علامة تبويب جديدة",
    "barLabel": "Space Radar، مضمَّنًا",
    "stationUnread": "نعرض الأرض: تعذرت قراءة موضع المحطة"
  },
  "density": {
    "panelTitle": "الكثافة",
    "regular": "عادية",
    "compact": "مدمجة",
    "auto": "تلقائية",
    "autoCompact": "مدمجة الآن، لأن هذه النافذة قصيرة.",
    "autoRegular": "عادية الآن؛ تصبح مدمجة حين يبلغ ارتفاع النافذة 800 بكسل أو أقل."
  },
  "nextList": {
    "justHappened": "حدث للتو",
    "justHappenedTitle": "إطلاقات وعودات إلى الغلاف الجوي في الأيام السبعة الأخيرة",
    "calendar": "التقويم",
    "calendarTitle": "أضف «{title}» إلى تقويمك: ينزّل ملف .ics واحدًا",
    "calendarSaved": "حُفظ {file}",
    "calendarFailed": "تعذر إنشاء ملف التقويم",
    "sameName": "{name} ({id})",
    "title": "قريبًا",
    "showAll": "أظهر الكل ({n})",
    "showFewer": "أظهر أقل",
    "now": "الآن تقريبًا",
    "inMinutes": "بعد {n} د",
    "inHours": "بعد {n} س",
    "todayAt": "اليوم في {time}",
    "tomorrowAt": "غدًا في {time}",
    "launch": "ينطلق {name} {when}",
    "launchRough": "ينطلق {name} {when} تقريبًا — لم يُحدد الموعد بعد",
    "approach": "يمر {name} قرب الأرض {when}، على بعد {ld}× مسافة القمر",
    "approachNoDistance": "يمر {name} قرب الأرض {when}",
    "sizeM": "عرضه {n} م",
    "sizeKm": "عرضه {n} كم",
    "sizeRangeM": "عرضه نحو {lo} إلى {hi} م، تقديرًا من سطوعه",
    "sizeRangeKm": "عرضه نحو {lo} إلى {hi} كم، تقديرًا من سطوعه",
    "sizeMixed": "عرضه نحو {lo} م إلى {hi} كم، تقديرًا من سطوعه",
    "perihelion": "يكون {name} أقرب ما يكون من الشمس {when}",
    "pass": "يعبر {name} فوقك {when}",
    "train": "قطار من {n} من الأقمار الاصطناعية يعبر فوقك {when}",
    "aurora": "تتوقع NOAA {word}، ابتداءً من {when} (Kp {kp})",
    "auroraNow": "عاصفة مغنطيسية أرضية جارية: {word} (Kp {kp})",
    "shower": "تبلغ زخة شهب {name} ذروتها نحو {date}، بما يصل إلى {zhr} في الساعة تحت سماء مظلمة",
    "showerMoon": "تبلغ زخة شهب {name} ذروتها نحو {date}، بما يصل إلى {zhr} في الساعة تحت سماء مظلمة، والقمر مضاء بنسبة {pct}% في تلك الليلة",
    "showerNoMoon": "تبلغ زخة شهب {name} ذروتها نحو {date}، بما يصل إلى {zhr} في الساعة تحت سماء مظلمة، والقمر شبه محاق",
    "radiantHigh": "من مكانك يكون مصدرها (الراديانت) في أعلى ارتفاع نحو {time}",
    "radiantLow": "من مكانك يبقى مصدرها منخفضًا طوال الليل، فتوقع عددًا أقل بكثير",
    "radiantNeverUp": "من مكانك يبقى مصدرها تحت الأفق في تلك الليلة",
    "eclipseKinds": {
      "total": "كلي",
      "annular": "حلقي",
      "partial": "جزئي",
      "hybrid": "هجين",
      "penumbral": "شبه ظلي"
    },
    "solarEclipseTitle": "كسوف شمسي {kind}",
    "lunarEclipseTitle": "خسوف قمري {kind}",
    "solarEclipse": "كسوف شمسي {kind} في {date}: يسقط ظل القمر أعمق ما يكون {where}",
    "solarEclipseGrazing": "كسوف شمسي {kind} في {date}، لا يُرى إلا من أقصى الشمال أو أقصى الجنوب",
    "lunarEclipse": "خسوف قمري {kind} في {date}، والقمر في ظل الأرض لكل من يستطيع رؤيته",
    "lunarEclipsePenumbral": "خسوف قمري {kind} في {date}: يخفت القمر قليلًا فقط، في الظل الخارجي للأرض",
    "seasonTitles": {
      "march": "اعتدال مارس",
      "june": "انقلاب يونيو",
      "september": "اعتدال سبتمبر",
      "december": "انقلاب ديسمبر"
    },
    "seasons": {
      "march": "اعتدال مارس في {date}: النهار والليل متساويان تقريبًا في كل مكان",
      "june": "انقلاب يونيو في {date}: أطول نهار في الشمال وأقصره في الجنوب",
      "september": "اعتدال سبتمبر في {date}: النهار والليل متساويان تقريبًا في كل مكان",
      "december": "انقلاب ديسمبر في {date}: أطول نهار في الجنوب وأقصره في الشمال"
    },
    "solstice": "{title} في {date}",
    "equinox": "{title} في {date}",
    "eclipseNear": "قرب {city}",
    "eclipseFrom": "على بعد نحو {km} كم من {city}",
    "eclipseLocal": "من مكانك: يبدأ {begin}، وأعمق ما يكون {peak} بتغطية {pct}% من الشمس، وينتهي {end}",
    "eclipseLocalTotal": "من مكانك: يبدأ {begin}، والكلية عند {peak}، وينتهي {end}",
    "eclipseNotVisible": "لا يُرى من مكانك",
    "eclipseBelowHorizon": "من مكانك تكون الشمس تحت الأفق أثناء حدوثه",
    "classOf": {
      "launch": "خطة: الوقت الذي تستهدفه الجهة المطلِقة، وقد يتغير",
      "approach": "محسوب من NASA JPL انطلاقًا من مدار الكويكب المقيس",
      "perihelion": "محسوب انطلاقًا من المدار المنشور للمذنَّب",
      "shower": "التاريخ السنوي المعتاد؛ وتتحرك الذروة بنحو يوم",
      "aurora": "توقع NOAA، كل ثلاث ساعات",
      "auroraNow": "مقيس من NOAA في الساعات القليلة الماضية",
      "pass": "محسوب هنا من عناصر مدارية مقيسة {age}",
      "passNoAge": "محسوب هنا من عناصر مدارية",
      "eclipse": "محسوب هنا بدقة الدقيقة من حركة الشمس والقمر",
      "season": "محسوب هنا بدقة الدقيقة من موضع الشمس",
      "conjunction": "محسوب هنا لمكانك، عند أقرب اقتراب بينهما وهما معًا فوق الأفق في الظلام"
    },
    "row": {
      "conjunctionTitle": "{a} و{b}",
      "conjunction": "{when} · بينهما {sep}°، {height} نحو {dir}",
      "conjunctionValue": "{sep}°",
      "low": "منخفض",
      "mid": "في منتصف الارتفاع",
      "high": "مرتفع",
      "launch": "ينطلق {when} · مخطط",
      "launchRough": "نحو {when} · لم يُحدد الموعد",
      "approach": "يمر قرب الأرض {when}",
      "approachValue": "{ld}× القمر",
      "approachSized": "يمر قرب الأرض {when} · {size}",
      "sizeM": "{n} م",
      "sizeKm": "{n} كم",
      "sizeRangeM": "نحو {lo} إلى {hi} م",
      "sizeRangeKm": "نحو {lo} إلى {hi} كم",
      "perihelion": "أقرب ما يكون من الشمس {when}",
      "pass": "يعبر فوقك {when}",
      "trainTitle": "قطار ستارلينك من {n}",
      "auroraTitle": "توقع الشفق",
      "auroraNowTitle": "عاصفة مغنطيسية أرضية الآن",
      "aurora": "توقع NOAA، ابتداءً من {when}",
      "auroraNow": "مقيس من NOAA في الساعات الماضية",
      "kp": "Kp {kp}",
      "showerTitle": "شهب {name}",
      "shower": "الذروة نحو {date} · حتى {zhr} في الساعة",
      "eclipse": "{date} · محسوب بدقة الدقيقة",
      "eclipseHere": "{date} · من هنا {begin} إلى {end}",
      "eclipseNotHere": "{date} · لا يُرى من هنا"
    },
    "none": "لا شيء قادم فيما جرى تحميله.",
    "notLoaded": "لم يُحمَّل، فلم يُدرج: {layers}."
  },
  "groundTrack": {
    "tick": "+{n} د",
    "label": "تابعه",
    "rideAlong": "رافقه",
    "rideAlongTitle": "ضع الكاميرا خلفه مباشرة، تنظر أمامه على امتداد مساره. اسحب لتتوقف.",
    "lookBeside": "انظر من جانبه",
    "showTrack": "ارسم مساره على الأرض",
    "hideTrack": "أخفِ مساره على الأرض",
    "highNote": "لا يُرسم مساره على الأرض تلقائيًا على هذا الارتفاع: فهو بالكاد يتحرك.",
    "trackNote": "الخط على الكرة هو الأرض تحته، قبل 45 دقيقة (متقطعًا) وبعد 90 دقيقة، وعلامة كل 5 دقائق."
  },
  "spaceWeather": {
    "level": "Kp {kp}، {word}",
    "levelWithScale": "Kp {kp}، {word} ({scale})",
    "measured": "طقس الفضاء: {level} — مقيس {age}، {via}.",
    "forecastOnly": "طقس الفضاء: {level} — توقع وليس قياسًا؛ {via}.",
    "stale": "هذه القراءة أقدم مما تعد به NOAA؛ اعتبرها تخمينًا.",
    "stormComing": "تتوقع NOAA ارتفاعه إلى Kp {kp}.",
    "couldNotLook": "طقس الفضاء: تعذرت القراءة — {why}",
    "couldNotLook0": "طقس الفضاء: تعذرت القراءة.",
    "justNow": "للتو",
    "currentBin": "للفترة الحالية البالغة ثلاث ساعات",
    "aMinuteAgo": "قبل دقيقة",
    "minutesAgo": "قبل {n} د",
    "anHourAgo": "قبل ساعة",
    "hoursAgo": "قبل {n} س",
    "aDayAgo": "قبل يوم",
    "daysAgo": "قبل {n} يوم",
    "ageUnknown": "في وقت لم تذكره NOAA",
    "viaLive": "NOAA SWPC، قراءة مباشرة",
    "viaSnapshot": "NOAA SWPC، من نسختنا",
    "words": {
      "unknown": "لا قراءة",
      "quiet": "هادئ",
      "unsettled": "غير مستقر",
      "active": "نشط",
      "minorStorm": "عاصفة طفيفة — قد يظهر الشفق في أقصى الشمال والجنوب",
      "moderateStorm": "عاصفة متوسطة — الشفق مرجح في خطوط العرض العالية",
      "strongStorm": "عاصفة قوية — شفق بعيد عن القطبين، وأقمار اصطناعية تنحرف عن مسارها",
      "severeStorm": "عاصفة شديدة",
      "extremeStorm": "عاصفة قصوى"
    }
  },
  "chooser": {
    "label": "ما تحت إصبعك",
    "hint": "هنا {n}. المس واحدًا، أو المس السماء للإغلاق."
  },
  "card": {
    "photoCredit": "{credit} · {licence}",
    "close": "إغلاق",
    "closeTitle": "أغلق هذه البطاقة (Escape)",
    "it": "هو",
    "articles": [
      "\u200b",
      "\u200b"
    ],
    "leadVerbs": [
      "يُعد",
      "كان"
    ],
    "makeCentre": "اجعل {name} مركز الخريطة",
    "isCentre": "هذا هو مركز الخريطة",
    "centreShort": "اجعله مركز الخريطة",
    "ownPage": "صفحته الخاصة",
    "ownPageTitle": "صفحة عنه يمكنك مشاركة رابطها، في علامة تبويب جديدة",
    "isCentreShort": "هو المركز هنا",
    "comparisonsLabel": "ليكون الأمر أوضح",
    "rightNowLabel": "الآن",
    "seeItLabel": "شاهده من هنا",
    "actionsLabel": "ما يمكنك فعله",
    "unknownName": "جرم بلا اسم",
    "unknownKind": "{name} على الخريطة، لكننا لا نعرف أي نوع من الأجرام هو",
    "rows": {
      "altitude": "الارتفاع عن الأرض",
      "speed": "السرعة",
      "groundPoint": "يمر فوق",
      "below": "تحته الآن",
      "fromYou": "البعد عنك",
      "fromGuess": "البعد عن {place}، وهو تخميننا لمكانك",
      "distanceFromEarth": "البعد عن الأرض",
      "distanceFromSun": "البعد عن الشمس",
      "distanceToCentre": "البعد عن مركزها",
      "lightLeft": "غادره ضوؤه",
      "sunlight": "هو الآن",
      "hostStar": "نجمه",
      "across": "القطر",
      "mass": "الكتلة",
      "spin": "دورة واحدة تستغرق",
      "source": "المصدر",
      "whySource": "لماذا هو معروف، من",
      "widthSource": "العرض من",
      "distanceNote": "تقريبًا عند هذا البعد",
      "objectType": "ما هو",
      "constellation": "الكوكبة",
      "constellationCentre": "مركزها في كوكبة",
      "distanceRange": "البعد، أفضل التقديرات",
      "planetRadius": "القطر، بوحدات الأرض",
      "planetMass": "الكتلة، بوحدات الأرض",
      "yearLength": "السنة هناك",
      "found": "اكتُشف",
      "catalogueCopy": "نسخة الفهرس",
      "spectralType": "نوع النجم",
      "brightness": "سطوعه الظاهري",
      "luminosity": "كمية الضوء المرئي الصادر",
      "starWidth": "القطر",
      "catalogue": "الفهرس",
      "iauName": "الاسم المعتمد من الاتحاد الفلكي الدولي",
      "lightTime": "زمن الراديو في الاتجاه الواحد",
      "nextPass": "مروره التالي فوقك",
      "crew": "الأشخاص على متنه",
      "operator": "يشغّله",
      "launched": "أُطلق",
      "ended": "انتهى",
      "pathEnds": "ينتهي مساره",
      "pathBegins": "يبدأ مساره",
      "period": "الدورة الواحدة تستغرق",
      "location": "موقعه",
      "onBody": "على",
      "whenSite": "متى",
      "onWorld": "واقف على",
      "orbiting": "في مدار حول",
      "heightAbove": "الارتفاع فوق {world}",
      "closestApproach": "أقرب اقتراب من الأرض",
      "moons": "الأقمار",
      "perihelion": "أقرب اقتراب من الشمس",
      "magnitude": "السطوع",
      "phase": "الطور",
      "liftoff": "الإقلاع",
      "pad": "من",
      "destination": "متجه إلى",
      "whereabouts": "مكانه",
      "lastSeen": "آخر موضع معروف",
      "stormNow": "في آخر نشرة",
      "stormWind": "أقوى رياح على مساره",
      "stormAdvisory": "آخر نشرة",
      "stormCentre": "مركزها",
      "stormAgency": "بحسب نشرة",
      "stormAlert": "مستوى تنبيه GDACS"
    },
    "values": {
      "km": "{n} كم",
      "kmh": "{n} كم/س",
      "belowBorder": "قرب حدود {a} و{b}",
      "belowLand": "يابسة",
      "belowWater": "مياه مفتوحة",
      "stormWind": "{n} كم/س، مع التوقع",
      "stormWindCategory": "{n} كم/س، الفئة {cat}، مع التوقع",
      "stormAdvisory": "{time} UTC، {ago}",
      "stormAdvisoryDated": "{date}، {time} UTC، {ago}",
      "stormStatus": {
        "hurricane": "بقوة إعصار هاريكين",
        "typhoon": "بقوة إعصار تايفون",
        "cyclone": "بقوة إعصار سايكلون",
        "storm": "عاصفة مدارية",
        "depression": "منخفض مداري"
      },
      "stormAlert": {
        "green": "أخضر",
        "orange": "برتقالي",
        "red": "أحمر"
      },
      "launchedAgo": "قبل {n} يوم، في {date}",
      "au": "{n} وحدة فلكية",
      "lightYears": "{n} سنة ضوئية",
      "inSunlight": "في ضوء الشمس",
      "inShadow": "في ظل الأرض",
      "yearsAgo": "قبل {n} سنة",
      "monthsAgo": "قبل {n} شهر",
      "suns": "{n}× الشمس",
      "sunsWide": "{n}× الشمس، تقديرًا",
      "sunsWideMeasured": "{n}× الشمس، قيمة مقيسة",
      "earths": "{n}× الأرض",
      "earthsWide": "{n}× عرض الأرض",
      "lightYearsAbout": "نحو {n} سنة ضوئية",
      "magnitudeVaries": "القدر نحو {n}، ويتغير",
      "magnitudeSpread": "القدر {n}، موزّع على {deg}° من السماء",
      "lightYearsRange": "من {lo} إلى {hi} سنة ضوئية",
      "kmRange": "من {lo} إلى {hi} كم",
      "noMoonsKnown": "لا يُعرف أي منها",
      "sunsRange": "من {lo} إلى {hi}× الشمس",
      "millionSuns": "{n} مليون شمس",
      "billionSuns": "{n} مليار شمس",
      "milliseconds": "{n} مللي ثانية",
      "billionYearsAgo": "قبل {n} مليار سنة",
      "millionYearsAgo": "قبل {n} مليون سنة",
      "days": "{n} يوم",
      "hours": "{n} ساعة",
      "yearByMethod": "{year}، {method}",
      "asOf": "حتى {date}",
      "magnitude": "القدر {n}",
      "lunar": "{n}× مسافة القمر",
      "minutes": "{n} دقيقة",
      "seconds": "{n} ثانية",
      "degrees": "{n}°",
      "people": "{n}",
      "latLon": "{lat}، {lon}",
      "latLonOn": "{lat}، {lon} على {world}",
      "north": "{n}° شمالًا",
      "south": "{n}° جنوبًا",
      "east": "{n}° شرقًا",
      "west": "{n}° غربًا"
    },
    "couldNotLook": "تعذر حساب هذا",
    "nobodyKnows": "لا أحد يعرف",
    "wouldNeed": "سيحتاج الأمر إلى {wouldNeed}.",
    "endedLine": "انتهت مهمته في {date}. أحداثه، أدناه، تعود إليه.",
    "lastOrbitLine": "انتهت المهمة في {date}. ترسم الخريطة آخر مدار معروف، لذا فالموضع عليه تقريبي.",
    "lastOrbitUnknownLine": "انتهت المهمة في {date}. ترسم الخريطة آخر مدار جرى تتبعه؛ والموضع عليه غير معروف.",
    "pathEndedLine": "ينتهي المسار الذي يحتفظ به JPL له في {date}. أحداثه، أدناه، تعود إليه.",
    "pathBeginsLine": "يبدأ المسار الذي يحتفظ به JPL له في {date}. أحداثه، أدناه، تعود إليه.",
    "elementsOutLine": "لا موضع لهذا التاريخ: مداره معروف فقط في حدود شهر تقريبًا من {date}.",
    "notLaunchedLine": "لا موضع لهذا التاريخ: أُطلق عام {year}.",
    "actions": {
      "flyTo": "طِر إليه",
      "flyToTitle": "انقل الكاميرا إلى هذا الجرم",
      "flyEnded": "انتهت مهمته في {date}. اختر حدثًا من مهمته لتذهب إليه",
      "flyPathEnded": "ينتهي مساره في {date}. اختر حدثًا من مهمته لتذهب إليه",
      "flyPathBegins": "يبدأ مساره في {date}. اختر حدثًا من مهمته لتذهب إليه",
      "flyNowhere": "لا موضع لهذا الجرم في هذه اللحظة",
      "seeFromHere": "شاهده من هنا",
      "seeFromHereTitle": "انظر إلى الأعلى من مكانك على الأرض",
      "follow": "تابعه",
      "followTitle": "طِر إليه وأبقه في وسط العرض",
      "ride": "رافقه",
      "rideShort": "رافقه",
      "seeShort": "شاهده",
      "postcard": "بطاقة بريدية",
      "share": "مشاركة"
    },
    "micro": "{klass} · {regime}",
    "microKlass": {
      "planet": "كوكب",
      "moon": "قمر",
      "dwarf": "كوكب قزم",
      "ourStar": "نجم",
      "exoplanet": "كوكب خارجي"
    },
    "regime": {
      "leo": "مدار أرضي منخفض",
      "meo": "مدار أرضي متوسط",
      "geo": "مدار أرضي ثابت بالنسبة إلى الأرض",
      "heo": "مدار أرضي مرتفع",
      "inner": "النظام الشمسي الداخلي",
      "outer": "النظام الشمسي الخارجي",
      "belt": "حزام الكويكبات",
      "beyondNeptune": "ما وراء نبتون",
      "round": "حول {world}",
      "passing": "مرور بـ {world}",
      "inCon": "في {con}",
      "onWorld": "على {world}",
      "centre": "مركز النظام الشمسي",
      "nearby": "من أقرب الأجرام"
    },
    "hero": {
      "label": "في ثلاثة أرقام",
      "missing": "—",
      "million": "مليون {u}",
      "billion": "مليار {u}",
      "captions": {
        "altitude": "{u} للأعلى",
        "away": "{u} بعيدًا",
        "toCentre": "{u} حتى مركزها",
        "speed": "{u}",
        "period": "{u} للدورة",
        "distanceFromSun": "{u} عن الشمس",
        "distanceFromEarth": "{u} عن الأرض",
        "lightTime": "{u} في كل اتجاه",
        "spin": "{u} لدورة واحدة",
        "yearLength": "{u} لدورة حول الشمس",
        "brightness": "القدر",
        "spectralType": "فئة النجم",
        "across": "{u} قطرًا",
        "lightLeft": "{u} بعيدًا",
        "launched": "يومًا في الفضاء",
        "fromYou": "{u} عنك",
        "heightAbove": "{u} للأعلى",
        "yearLong": "{u} لدورة حول الشمس، أي {y} من السنوات الأرضية",
        "lightFromSun": "{u} ليصلنا ضوؤها",
        "planetRadius": "العرض: {u}",
        "planetMass": "الكتلة: {u}",
        "mass": "الكتلة، بوحدة {u}",
        "other": "{u}"
      },
      "starClass": {
        "line": "{size} {temp}",
        "temp": { "O": "أزرق", "B": "أزرق مائل إلى الأبيض", "A": "أبيض", "F": "أبيض مائل إلى الأصفر", "G": "أصفر", "K": "برتقالي", "M": "أحمر" },
        "size": { "V": "نجم في منتصف العمر", "IV": "نجم شبه عملاق", "III": "نجم عملاق", "II": "نجم عملاق ساطع", "I": "نجم فائق العملقة", "VI": "نجم شبه قزم", "none": "نجم" },
        "brownDwarf": "قزم بني",
        "whiteDwarf": "قزم أبيض",
      },
      "units": {
        "minutes": "د",
        "hours": "س",
        "days": "يوم",
        "seconds": "ث",
        "milliseconds": "مللي ث",
        "astronomical units": "و.ف",
        "light-years": "س.ض",
        "years ago": "س.ض",
        "million years ago": "مليون س.ض",
        "billion years ago": "مليار س.ض",
        "months ago": "شهر ضوئي"
      }
    },
    "sections": {
      "label": "المزيد عنه",
      "see": "متى يمكنك رؤيته",
      "path": "مساره",
      "aboard": "من على متنه",
      "ridingOn": "على ماذا يركب",
      "about": "عنه",
      "sources": "مصادر هذا السجل",
      "placeGuessed": "المكان مخمّن",
      "needsPlace": "يحتاج إلى مكانك",
      "passAt": "{time} UTC"
    }
  },
  "sun": {
    "spots": "تُرسم {n} مجموعة من البقع الشمسية، من قائمة NOAA ليوم {date}: كل مجموعة بقعة مستديرة واحدة في موضعها وحجمها المُبلَّغ عنهما، أدارتها الشمس بدورانها منذ ذلك الحين.",
    "spotsOne": "تُرسم مجموعة واحدة من البقع الشمسية، من قائمة NOAA ليوم {date}: بقعة مستديرة واحدة في موضعها وحجمها المُبلَّغ عنهما، أدارتها الشمس بدورانها منذ ذلك الحين.",
    "spotsPaired": "تُرسم {n} مجموعة من البقع الشمسية، من قائمة NOAA ليوم {date}، أدارتها الشمس بدورانها منذ ذلك الحين. أما المجموعات المتعددة البقع وعددها {pairs} فتُرسم بقعة سابقة إلى الغرب وبقعة لاحقة إلى الشرق؛ والفاصل بينهما وكيفية توزيع المساحة عليهما توضيحيان. وبقية المجموعات بقعة مستديرة واحدة.",
    "spotsPairedOne": "تُرسم مجموعة واحدة من البقع الشمسية، من قائمة NOAA ليوم {date}، أدارتها الشمس بدورانها منذ ذلك الحين: بقعة سابقة إلى الغرب وبقعة لاحقة إلى الشرق. والفاصل بينهما وكيفية توزيع المساحة عليهما توضيحيان.",
    "regionsCredit": "مجموعات البقع الشمسية اليوم: مركز التنبؤ بطقس الفضاء في NOAA، ملخص المناطق الشمسية",
    "flaresCredit": "التوهجات الشمسية: مركز التنبؤ بطقس الفضاء في NOAA، قائمة الأحداث المحرَّرة",
    "cmeCredit": "الانقذافات الكتلية الإكليلية: NASA DONKI (مكتب تحليل طقس الفضاء من القمر إلى المريخ وCCMC)"
  },
  "clouds": {
    "live": "السحب: رُصدت {when}، {ago}، بالأشعة تحت الحمراء بواسطة {satellites}، عبر NASA GIBS. أبرد القمم، حيث العواصف الرعدية، تُرسم أعلى وأشد بياضًا من الباقي. وفوق أوروبا وإفريقيا والمحيط الهندي والقطبين، التي لا يراها أي من تلك الأقمار، تكون السحب توضيحية.",
    "at": "عند {time} UTC",
    "between": "بين {from} و{to} UTC",
    "atDated": "في {date} عند {time} UTC",
    "betweenDated": "في {date} بين {from} و{to} UTC",
    "clockElsewhere": " الساعة عند {time} UTC في {date}؛ وتبقى السحب كما رأتها تلك الصورة.",
    "and": " و",
    "illustrative": "السحب: توضيحية. هذه صورة واحدة ليوم مضى، تنجرف ببطء؛ وليست طقس اليوم.",
    "illustrativeSaveData": "السحب: توضيحية. لا تُجلب صور الأقمار الاصطناعية لليوم على اتصال يوفّر البيانات.",
    "illustrativeScrubbed": "السحب: توضيحية، لأن الساعة تبعد أكثر من 12 ساعة عن أحدث صورة من الأقمار الاصطناعية، وهي ليوم {date} عند {time} UTC.",
    "gibsAcknowledgement": "نقرّ باستخدام الصور التي وفّرتها خدمات NASA's Global Imagery Browse Services (GIBS)، وهي جزء من NASA's Earth Science Data and Information System (ESDIS).",
    "satelliteCredit": "السحب الحية: صور GOES-East وGOES-West بالأشعة تحت الحمراء، NOAA؛ وصور Himawari بالأشعة تحت الحمراء، وكالة الأرصاد الجوية اليابانية (JMA)."
  },
  "aurora": {
    "live": "الشفق: حيث يتوقعه نموذج OVATION من NOAA في الساعة القادمة (توقعه لوقت {time} UTC، وقد صدر {ago})، وليس صورة فوتوغرافية. والطيات الدقيقة فيه مرسومة.",
    "liveNoFolds": "الشفق: حيث يتوقعه نموذج OVATION من NOAA في الساعة القادمة (توقعه لوقت {time} UTC، وقد صدر {ago})، وليس صورة فوتوغرافية.",
    "waiting": "الشفق: لم يصل توقع NOAA بعد.",
    "failed": "الشفق: تعذرت قراءة توقع NOAA الآن، فلا شيء مرسوم.",
    "far": "الشفق: غير مرسوم، لأن الساعة تبعد أكثر من ثلاث ساعات عن أحدث توقع من NOAA.",
    "saveData": "الشفق: لا يُجلب توقع NOAA على اتصال يوفّر البيانات.",
    "switchedOff": "الشفق: مُطفأ في الطبقات.",
    "credit": "الشفق: توقع من نموذج OVATION Prime في مركز التنبؤ بطقس الفضاء في NOAA (ملكية عامة).",
    "rightNow": "الشفق مرجح قرب القطبين",
    "rightNowReach": "الشفق مرجح حتى خط العرض {lat}°",
    "rightNowValue": "Kp {kp}",
    "showMe": "طِر إلى الشفق في الجانب الليلي"
  },
  "weather": {
    "lightning": {
      "live": "البرق: نحو {n} ضربة في الدقيقة حيث تصل خريطة NOAA، أي الأمريكتين والمحيط الهادئ (عدّها حتى {time}، {ago}). مكان الضربات وتواترها مقيسان؛ أما لحظة كل وميض فمرسومة، وأكبر من حجمها الحقيقي.",
      "quiet": "البرق: يكاد لا يوجد حيث تصل خريطة NOAA، أي الأمريكتين والمحيط الهادئ (عدّها حتى {time}، {ago}).",
      "waiting": "البرق: لم تصل خريطة NOAA بعد.",
      "failed": "البرق: تعذرت قراءة خريطة NOAA الآن، فلا شيء مرسوم.",
      "away": "البرق: غير مرسوم، لأن الساعة تبعد أكثر من ساعة عن أحدث خريطة من NOAA.",
      "off": "البرق: لا يُجلب على هذا الجهاز أو هذا الاتصال.",
      "reducedMotion": "البرق: غير مرسوم، لأن هذا الجهاز يطلب حركة أقل.",
      "switchedOff": "البرق: مُطفأ في الطبقات.",
      "credit": "البرق: كثافة الضربات من NOAA nowCOAST، أعدّها مركز التنبؤ بالمحيطات في NWS من الشبكتين الأرضيتين NLDN وGLD360 (ملكية عامة)."
    },
    "worlds": {
      "jupiter": "الطقس: تنزلق الأحزمة بعضها قرب بعض بسرعات الرياح المقيسة من Hubble، وتدور البقعة الحمراء العظمى. حركة منمذجة: لا غيمة مرسومة في مكانها اليوم.",
      "saturn": "الطقس: تتحرك الأحزمة بسرعات الرياح التي قاسها Cassini. حركة منمذجة، وليست غيوم اليوم. والشكل السداسي عند القطب الشمالي مرسوم في موضعه المقيس؛ أما شكله فتوضيحي.",
      "venus": "الطقس: تدور طبقة الغيوم في نحو أربعة أيام، كما قاس Venus Express، أسرع من سطح الكوكب بستين مرة. حركة منمذجة، وليست غيوم اليوم.",
      "uranus": "الطقس: ينجرف الهواء بسرعات الرياح المقيسة من Keck وGemini. حركة منمذجة، وليست غيوم اليوم.",
      "neptune": "الطقس: يجري الهواء بسرعات الرياح التي قاسها Voyager 2، وهي الأسرع على أي كوكب. حركة منمذجة، وليست غيوم اليوم.",
      "mars": "الطقس: الفصل الآن على المريخ هو {season}. القلنسوتان الجليديتان والغبار في هواء المريخ، بعمق بصري قرب {tau}، هما ما يأتي به ذلك الفصل عادةً: موسميان وتوضيحيان، وليسا طقس اليوم.",
      "titan": "الطقس: الخطوط الباهتة في الشمال تمثل غيوم الميثان التي رآها تلسكوبا Webb وKeck هناك في نوفمبر 2022 ويوليو 2023. توضيحي: لا يُعرف أين غيوم تيتان اليوم."
    },
    "also": {
      "venus": "بالعين تبدو الزهرة شبه ملساء وتُرسم هكذا؛ لا تُرسم أحزمة الأشعة فوق البنفسجية ولا حرف Y، والخطوط الباهتة توضيحية. وقد أُبلغ عن برق على الزهرة وما زال محل جدل؛ ولا برق مرسوم.",
      "uranus": "القلنسوة الساطعة فوق القطب الشمالي حقيقية: سطوعها ولونها، خط عرض بعد خط عرض، مأخوذان من خريطة Hubble لأكتوبر 2025، وقد رصد Hubble ازدياد سطوعها عامًا بعد عام مع اقتراب صيف الشمال في 2028.",
      "neptune": "البيضاوي الداكن على خريطة الفنان هو البقعة المظلمة العظمى التي رآها Voyager 2 في 1989، وكانت قد زالت بحلول 1994: توضيحية، وغير مرسومة في المظهر المقيس. وفي المظهر السينمائي تلقي السحب الرقيقة من الميثان ظلالًا، مرسومة أعرض وأعلى بست مرات مما قيس؛ وكل خط فيها من صنعنا."
    },
    "flashes": {
      "jupiter": "على جانبه الليلي، تمثل وميضات نادرة البرق الذي وجده Juno، ومعظمه في أقصى الشمال: خطوط العرض مقيسة، وكل وميض توضيحي ومرسوم أكبر من حجمه الحقيقي.",
      "saturn": "على جانبه الليلي، تمثل وميضات نادرة عند خط العرض 36 جنوبًا البرق الذي صوّره Cassini هناك في 2009: توضيحية وأكبر من حجمها الحقيقي، ولا أحد يرصده الآن."
    },
    "seasons": [
      "ربيع الشمال",
      "صيف الشمال",
      "خريف الشمال",
      "شتاء الشمال"
    ]
  },
  "drawing": {
    "orbitLine": "الخط هو دورة واحدة قادمة، محسوبة من العناصر نفسها التي حُسبت منها النقطة.",
    "orbitLineYear": "الخط هو السنة القادمة من مساره، محسوبة من العناصر نفسها التي حُسبت منها النقطة.",
    "orbitLineWhole": "الخط هو مداره كله حول الشمس، محسوب من العناصر نفسها التي حُسبت منها النقطة.",
    "orbitLinePassage": "الخط هو مروره الوحيد عبر المجموعة الشمسية، داخلًا وخارجًا، محسوبًا من العناصر نفسها التي حُسبت منها النقطة.",
    "variant": "مرسوم من أبعاد منشورة تخص {name}",
    "family": "مرسوم على هيئة {name} — الشكل والارتفاع العامان للعائلة، وليس هذا الإصدار بعينه",
    "generic": "مرسوم على هيئة صاروخ عام؛ ليست لدينا أبعاد تخص {name}",
    "genericUnnamed": "مرسوم على هيئة صاروخ عام؛ ليست لدينا أبعاد لهذه المركبة",
    "disputed": "المصادر تختلف في ارتفاعه ({disputed})",
    "objectVariant": "مرسوم من أبعاد منشورة تخص {name}",
    "objectModel": "مرسوم من نموذج منشور يمثل {name}",
    "padEmpty": "المنصة مكان مقيس؛ ولا يُرسم {name} عليها إلا حول الإطلاقات المدرجة",
    "objectMapped": {
      "dawn": "سطحه هو الفسيفساء بالأبيض والأسود لمركبة Dawn، مصبوغة برمادي اخترناه؛ أما ظلال فوهاته فهي التي صوّرها Dawn ولا تتحرك مع الشمس هنا"
    },
    "objectFamily": "مرسوم على هيئة {name} — من النوع نفسه، وليس هذا الجرم بعينه",
    // b200-m2-buses: begin
    "objectBus": "الهيكل الأساسي: {bus} ({source}). مرسوم بهيكل أساسي بديل.",
    // b200-m2-buses: end
    "objectOwn": "مرسوم على هيئة {name}",
    "objectMade": {
      "images": "الشكل مبني من صور فوتوغرافية؛ والنسب تقريبية",
      "render": "الشكل مبني من تصور فني؛ والنسب تقريبية",
      "dimensions": "الشكل مبني من أبعاد منشورة وصور؛ والتفاصيل مبسّطة",
      // b200-m4-buses: begin -- a geostationary bus built here from published sizes and the maker's renders (registry/geo-buses.yaml `made: renders`), machine-drafted
      "renders": "الشكل مبني من أبعاد منشورة ورسوم الشركة المصنّعة؛ والتفاصيل تقديرية",
      // b200-m4-buses: end
      // models-milcom-7: an illustrative form of ours (registry kind: illustrative, origin: built; data/familyroutes.js made 'form', always generic)
      "form": "شكل توضيحي؛ لا توجد صورة منشورة لهذا الجسم"
    },
    "objectWas": {
      "hitomi": "معروض سليمًا، كما أُطلق في فبراير 2016؛ وانكسر بعد خمسة أسابيع، وما يُتتبع هنا هو جسمه الرئيسي دون الألواح الشمسية",
      "envisat": "معروض ثابتًا، وأجهزته نحو الأرض، كما كان يطير حين كان يعمل؛ وهو ميت منذ 2012 ولا أحد يوجّهه",
      "ers1": "معروض ثابتًا، وأجهزته نحو الأرض، كما كان يطير حين كان يعمل؛ وانتهت مهمته في 2000 ولا أحد يوجّهه"
    },
    "sitePlace": "عن قرب وفي النهار، الأرض من حوله (الساحة أو أرضية الإطلاق الخرسانية والطريق والتلال) توضيحية: نوع المنطقة التي يقف فيها، وليست صورة للمكان",
    "attitude": {
      "lead": "اتجاهه هنا وفق نموذج، وليس قياسًا: {rule}",
      "rules": {
        "nadir": "وجه نحو العالم الذي تحته، والألواح الشمسية موجّهة نحو الشمس",
        "geo": "وجه نحو الأرض، والألواح الشمسية ممتدة من الشمال إلى الجنوب",
        "lvlh": "الجانب نفسه إلى الأسفل والطرف نفسه إلى الأمام طوال الدورة",
        "sun": "جانب نحو الشمس، ونظره إلى موضع واحد في السماء",
        "earth": "هوائيّه موجّه نحو الأرض",
        "spin": "هوائيّه موجّه نحو الأرض، وهو يدور حول هذا الخط"
      }
    },
    "objectGeneric": "مرسوم على هيئة جرم عام؛ ليس لدينا شكل يخص {name}",
    "classShape": {
      "satellite": "قمر اصطناعي عام",
      "station": "محطة فضائية عامة",
      "debris": "قطعة حطام",
      "rocket": "صاروخ عام",
      "probe": "مسبار عام",
      "telescope": "تلسكوب عام",
      "asteroid": "كويكب عام",
      "dwarf": "جرم مستدير بسيط بحجمه المقيس",
      "comet": "مذنب عام",
      "site": "موقع أرضي عام",
      "star": "نقطة ضوء، يتحدد حجمها بسطوعه كما يبدو من مكانك",
      "exoplanet": "علامة عند نجمه — فمداره أصغر بكثير من أن يُرسم",
      "dso": "وهج ناعم على طريقة نوعه عند بعده المقيس، بالاتساع الذي يقاس له؛ والنمط فيه توضيحي، وشكله الحقيقي غير مرسوم",
      "exotic": "حلقة عند بعده المقيس؛ فالثقب الأسود لا شكل له ليُرسم، والنجم النابض أصغر بكثير من أن يُرسم",
      "exoticStar": "حلقة عند بعده المقيس؛ والنجم نفسه نقطة بهذا المقياس"
    },
    "storm": "مرسوم علامةً عند مركزه؛ والعاصفة نفسها هي السحب حوله",
    "feature": "مكان مسمّى: لا شيء مرسوم هنا سوى علامة عند مركزه، وُضعت من المرجع المذكور؛ والأرض تحتها هي الخريطة نفسها",
    "markOnly": "علامة عند مكانه؛ ولا شيء قائم هناك ليُرسم",
    "noPlace": "غير مرسوم: لا مكان له لنضع عليه علامة",
    "shower": "اسم عند النقطة التي تبدو شهبه قادمة منها، في منظر السماء قرب ذروتها؛ اتجاه، وليس مكانًا في الفضاء",
    "objectSpin": {
      "spin": "يدور حول قطبه المقيس بمعدله المقيس؛ أما أي جانب يواجه الشمس في هذه اللحظة فليس تنبؤًا",
      "pair": "كلاهما يدور حول قطبه المقيس بمعدليهما المقيسين، ويدور Dimorphos على المسافة وبالمدة اللتين قيستا بعد أن ضربته DART؛ أما موضعه على ذلك المدار فتوضيحي",
      "comet": "يدور حول قطبه المقيس بالمعدل المقيس في 2014، وقد غيّرته الشمس بدقائق في كل مرور منذئذ؛ أما أي جانب يواجه الشمس في هذه اللحظة فليس تنبؤًا",
      "still": "مرسوم بوضع نموذجه الراداري ولا يدور هنا: فالنموذج لا يذكر في أي اتجاه يقع محور دورانه",
      "moonSpin": "يبقى وجهٌ واحد منه متجهًا إلى زحل ويدور حول القطب الذي تعطيه له ثوابت الاتحاد الفلكي الدولي دورةً واحدة في كل لفّة؛ أما أي جانب يواجه الكاميرا في هذه اللحظة فتحدده تلك الصيغة، وليس تنبؤًا",
      "moonStill": "يُرسم بالاتجاه الذي يظهر به نموذجه ولا يدور هنا: الثوابت التي يقرؤها هذا التطبيق لا تعطيه قطبًا ومعدل دوران ثابتين"
    },
    "objectSeen": { "osirisrex": "الشكل من OSIRIS-REx، من قياسات مقياس الارتفاع الليزري على السطح كله؛ الصخور والحافة الاستوائية مقيسة",
      "donj": "الشكل مبني من صور Lucy بالمساحة التصويرية المجسّمة وبمطابقة محيطه؛ والجانب الذي لم يره Lucy هو من المطابقة",
      "arrokoth": "تغطي صور New Horizons الجانب الذي مرّت بجانبه؛ والجانب الآخر مستنتج وليس مصوَّرًا، واللون هو خريطة ألبيدو بصبغة حمراء",
      "radar": "الشكل مبني من أصداء الرادار، وليس من صور: فمحيطه مقيس، أما أدق تفاصيله فلا",
      "comet": "الشكل هو شكل Rosetta، من أكثر من 20 000 صورة على مدى عامين، والسطح كله مغطى",
      "cassini": "الشكل مبني من صور Cassini، وعدم اليقين فيه عادةً أقل بكثير من نصف كيلومتر؛ وما لم تره Cassini منه فهو من التلاؤم وليس مصورًا"
    },
    "objectRelief": "النموذج مبسّط، والتضاريس الدقيقة عليه هي للنموذج الكامل نفسه، مدمجة في السطح",
    "worldFlat": "مرسوم كرة بسيطة: لا خريطة لسطح {name} هنا، ولونه الواحد مختار من أوصاف منشورة، وليس مقيسًا",
    "worldFlatIrregular": "مرسوم كرة بسيطة بحجم متوسط نصف قطره: لا خريطة لسطح {name} هنا، ولونه الواحد مختار من أوصاف منشورة، وليس مقيسًا، و{name} في الحقيقة صخرة متكتلة لا يُرسم شكلها الحقيقي",
    "worldFlatShaped": "مرسوم بشكله المقيس وبلون واحد: لا خريطة لسطح {name} هنا، واللون مختار من أوصاف منشورة، وليس مقيسًا",
    "worldShaped": "مرسوم بشكله المقيس",
    "worldMap": {
      "tinted": "سطحه فسيفساء بالأبيض والأسود، مصبوغة بلون مختار من أوصاف منشورة",
      "toned": "ألوانه من صور بالأشعة تحت الحمراء والخضراء وفوق البنفسجية، خُفّفت نحو ما تراه العين",
      "redblue": "ألوانه من صور New Horizons الحمراء والزرقاء، مع الأخضر مأخوذًا في منتصف الطريق بينهما، وزيدت شدة اللون بمقدار النصف؛ أما الأجزاء المصوَّرة بالأبيض والأسود فقط فتُعطى متوسط ألوان الخريطة",
      "enhanced": "ألوانه هي التي نشرتها NASA، مركّبة من ثلاثة مرشحات لونية في New Horizons، وليس بينها الأخضر: وهذا لون معزَّز، أقوى مما تراه العين وليس مثله",
      "balanced": "ألوانه من صور برتقالية وخضراء وزرقاء، موازنة على لونه المنشور ومخففة نحو ما تراه العين",
      "infrared": "سطحه خريطة بالأشعة تحت الحمراء القريبة صُنعت عبر الضباب، مصبوغة ومنعَّمة؛ وفي الضوء المرئي يخفي الضباب الأرض",
      "natural": "ألوانه ألوان طبيعية، من الضوء الأحمر والأزرق الذي قاسته كاميرا New Horizons الملونة، مع الأخضر، الذي لم يكن لها مرشح له، مقدَّرًا بينهما، وبقوة تبلغ مرتين ونصفًا قوتها في الكاميرا، كما تظهره صور NASA بالألوان الطبيعية",
      "matched": "تبدأ ألوانه من الضوء الأحمر والأزرق الذي قاسته كاميرا New Horizons الملونة، مع الأخضر، الذي لم يكن لها مرشح له، مقدَّرًا بينهما، ثم تُطابَق، درجةً درجة، مع صورة NASA الملونة لهذا الوجه (PIA19952): أقوى من ألوان الكاميرا، كما نشرتها NASA"
    },
    "worldCoverage": {
      "miranda": "صُوّر نصفه الجنوبي فقط، بواسطة Voyager 2 في 1986؛ وبقية السطح تُركت ملساء، دون تخمين",
      "ariel": "صُوّر نصفه الجنوبي فقط، بواسطة Voyager 2 في 1986؛ وبقية السطح تُركت ملساء، دون تخمين",
      "umbriel": "صُوّر نصفه الجنوبي فقط، بواسطة Voyager 2 في 1986؛ وبقية السطح تُركت ملساء، دون تخمين",
      "titania": "صُوّر نصفه الجنوبي فقط، بواسطة Voyager 2 في 1986؛ وبقية السطح تُركت ملساء، دون تخمين",
      "oberon": "صُوّر نصفه الجنوبي فقط، بواسطة Voyager 2 في 1986؛ وبقية السطح تُركت ملساء، دون تخمين",
      "triton": "صوّر Voyager 2 جزءًا منه في 1989؛ وبقية السطح تُركت ملساء، دون تخمين",
      "pluto": "كان أقصى الجنوب في ظلام الشتاء حين مرّ New Horizons في 2015: والأرض المرسومة هناك منمذجة، نسيج خافت بألوان الأرض فوقها، وليست صورة فوتوغرافية",
      "charon": "كان أقصى الجنوب في ظلام الشتاء حين مرّ New Horizons في 2015: والأرض المرسومة هناك منمذجة، نسيج خافت بألوان الأرض فوقها، وليست صورة فوتوغرافية"
    },
    "worldLit": "مضاء كما تُظهره كاميرا ضُبط تعريضها على ضوء شمسه",
    "worldLight": "يُرى من بعيد ضوءًا بسطوعه المحسوب: والوهج هو الطريقة التي تسجّل بها الكاميرا نقطة أسطع من أن تُحلَّل",
    "exoticDeparture": {
      "pulseSlowed": "يُرسم وميضه أبطأ {n} مرة من دورانه، لتتمكن العين من متابعته",
      "pulseTrue": "يُرسم وميضه بمعدل دورانه",
      "beams": "حزمتان رفيعتان تدوران مع كل دورة كما في المنارة: شكلهما وعرضهما وميلهما توضيحية",
      "beamsAxis": "حزمتان رفيعتان تدوران حول محور دورانه، وقد قيس اتجاه المحور من حلقة ضوء الأشعة السينية حوله (Ng وRomani 2008)؛ أما عرضهما وميلهما عن هذا المحور فتوضيحيان",
      "portrait": "ما دامت هذه البطاقة مفتوحة يُرسم نموذج له في مكانه، أكبر بكثير مما سيبدو من هنا: الظل والضوء المنحني حوله بقدر ما تصنعه كتلته، والقرص منمذج",
      "sstars": "تُرسَم النجوم التي تدور حوله على مداراتها المقيسة حين تقترب منه إلى نحو سنة ضوئية: 39 نجمًا (S2 من ملاءمة GRAVITY والبقية من غيلسن وآخرين، 2017)، وكلٌّ منها في موضعه على مداره كما تحدده الساعة؛ أحجامها وألوانها توضيحية، وتتنحّى صورة الثقب أمامها"
    },
    "worldDeparture": {
      "earth": "على شاشة أكبر تؤخذ جباله من ارتفاعات ETOPO 2022 لدى NOAA، وتُرسم أشد انحدارًا {relief} مرة مما هي لتُظهرها شمس منخفضة؛ ووهج الهواء حول حافته يُرسم أعلى {air} مرة من الهواء؛ ومن مدار منخفض على شاشة أكبر تقف غيومه نحو الأفق وتحت شمس منخفضة، مرسومة أسمك {clouds} مرة مما هي لتُرى ميلتها وظلالها الطويلة وآخر ضوء على قممها (وبسُمكها الحقيقي في المظهر المقيس)، وارتفاع كل قمة من درجة حرارتها المقيسة حيث تغطي صورة اليوم، ومن سطوع خريطة الغيوم في غير ذلك",
      "mercury": "على شاشة أكبر تؤخذ تضاريسه من نموذج الارتفاعات لدى MESSENGER، وتُرسم أشد انحدارًا {steep} مرة مما قيس لتلتقط حواف الفوهات الضوء",
      "pluto": "يُرسم أرضه الفاتحة والداكنة بتباين يساوي {plutoContrast} مرة تباين صورة الكاميرا، أقرب إلى الألبيدو المقيسة؛ والجانب الذي لم يره New Horizons إلا من بعيد مُنعّم إلى حدّته؛ وعلى شاشة أكبر تؤخذ تضاريسه من ارتفاعات New Horizons المجسّمة حيث وُجدت، وتُرسم أشد انحدارًا {plutoSteep} مرة مما قيس؛ والضباب الأزرق الرقيق عند حافته يُرسم وهجًا، أسطع ما يكون في مقابل الشمس، وشدته مختارة",
      "mars": "على شاشة أكبر تؤخذ تضاريسه من ارتفاعات قاسها مقياس الارتفاع الليزري في Mars Global Surveyor، وتُرسم أشد انحدارًا وأعلى {mola} مرة مما هي لتُظهرها شمس منخفضة: فالظلال التي يلقيها أوليمبوس مونس وجدران الأودية أطول بذلك العدد من المرات.",
      "venus": "الوهج حول حافته وما وراء جانبه النهاري يمثل ضبابًا عميقًا؛ وسُمكه المرسوم ومداه توضيحيان؛ وتُرسم غيومه كما تراها العين، قرصًا كريميًا شاحبًا، بخطوط تباينها {uv} مرة تباين خريطة الفنان التي يُرسم عنها، في المظهرين؛ ومواضع الخطوط الباهتة توضيحية، أما الأحزمة الواضحة وحرف Y اللذان تراهما الكاميرات فوق البنفسجية فلا يُرسمان؛ وأرضه، بالرادار، بتضاريس من مقياس ارتفاع Magellan، مرسومة أشد انحدارًا وارتفاعًا {ground} مرة مما قيس",
      "neptune": "في المظهر السينمائي تُرسم الأقواس الخمسة لحلقته الخارجية كما رآها Voyager 2 في 1989، تدور بسرعتها المقيسة؛ أما مواضعها حول الحلقة اليوم فلا تُحسب، وقد خبت اثنان منها أو تحركا منذئذ",
      "saturn": "تُرسم أحزمته بتباين يساوي {contrast} مرة تباين خريطته، وهذا تعديل منا؛ أما «كما رآه Hubble» فلا تعديل فيه؛ وعلى شاشة أكبر ومن قرب تكون حلقاته الصغيرة وفجواتها حيث قاسها Cassini عبر ضوء نجم في 2008، موضوعة فوق الخريطة، وفي المظهر السينمائي يُرسم بريق الحبيبات من أقرب؛ وعلى بعد بضعة كيلومترات من الحلقات على شاشة أكبر، في المظهر السينمائي، تُرسم أكبر جسيماتها، بعرض من مترين إلى خمسة أمتار، كرات من الجليد: عددها وحجمها يتبعان توزيع الأحجام المقيس والعمق البصري للحلقات، أما مكان كل جسيم والتكتلات في الحلقة A فتوضيحية، وتُرسم ساكنة، كأنك ترافقها",
      "titan": "فوق ضبابه مباشرة، على ارتفاع نحو 500 كم، تُرسم طبقة رقيقة منفصلة من الضباب حيث رآها Cassini في 2005 إلى 2007؛ وقد هبطت وخبت في السنوات التي تلت، ولا يُعرف أين هي الآن"
    },
    "worldEarthshine": "يتوهج جانبه المظلم بضوء الأرض المنعكس، ضوء الأرض نفسه، ويُرسم أسطع {n} مرة مما تلتقطه تلك الكاميرا، نحو ما تراه العين",
    "worldAir": "يُرسم هواؤه أسمك {n} مرة مما هو ليظهر بهذا الحجم، ولون ضبابه توضيحي",
    "worldAirTrue": "يُرسم ضبابه بارتفاعه المقيس، ولونه توضيحي",
    "worldRings": "حلقاته عند أبعادها المقيسة، مرسومة أعرض {w} مرة وأسطع بكثير مما هي لتظهر: فالحقيقية خيوط داكنة كالفحم، وأمام السماء المظلمة لا تكاد تُرى",
    "worldRingsDense": "حلقاته عند أبعادها المقيسة، مرسومة أعرض {w} مرة وأكثر عتمة {d} مرة وأسطع بكثير مما هي لتظهر: فالحقيقية خيوط خافتة داكنة كالفحم، وأمام السماء المظلمة لا تكاد تُرى",
    "worldSun": "تُرسم بيضاء كما تراها العين، لا بالبرتقالي الذي تصبغها به صور كثيرة: وخريطتها خريطة الناشر بعد تحويلها إلى الأبيض، مع بقايا بقع باهتة فقط؛ من قرب، تغمق حافته وتحمرّ كما يقتضي نموذج لغلافه الجوي؛ والحبيبات تمثل سطحه المضطرب: خلاياه تولد وتسطع وتخبو كما تفعل الحبيبات الحقيقية، لكنها مرسومة أخشن مما هي (وبحجمها الحقيقي من قرب شديد) وأسرع بكثير، والشبكة الساطعة نحو الحافة توضيحية؛ ومن قرب شديد تفسح الخريطة المصوّرة المجال لذلك السطح المرسوم، وهو توضيحي أيضًا؛ والإكليل توضيحي، ومرسوم أسطع بكثير مما هو ليُرى؛ والحلقات والأسيجة على حافته تقع حيث المناطق النشطة لدى NOAA قرب الطرف، وأشكالها وارتفاعاتها توضيحية؛ والنجوم بجانبه باهتة، لأن وهجه يحجبها عن أي كاميرا",
    "worldMosaic": "تحت الكاميرا الآن: {title}، مرسوم هنا بدقة نحو {res} للبكسل.",
    "worldMosaicDetail": "تحت الكاميرا الآن: {title}، يزيد حدّة خريطة الألوان بدقة نحو {res} للبكسل.",
    "worldRelief": "تضاريسه من {title}: رسم للمنحدرات تحت ضوء ثابت واحد. والمنحدرات في اتجاه ذلك الضوء يضيئها من جديد موضع الشمس الآن، أشد انحدارًا {n} مرة مما قيس؛ أما المنحدرات المتعامدة معه فلا تُرسم.",
    "worldReliefTrue": "تضاريسه من {title}: رسم للمنحدرات تحت ضوء ثابت واحد. والمنحدرات في اتجاه ذلك الضوء يضيئها من جديد موضع الشمس الآن؛ أما المنحدرات المتعامدة معه فلا تُرسم.",
    "worldReliefBaked": "تلاله مظلّلة في هذه الخريطة تحت ضوء ثابت، وليس بالشمس حيث هي الآن.",
    "mount": "المكان الذي نعلّقه فيه على النموذج ترتيب من عندنا، ويُرسم أكبر بكثير مما هو — وبحجمه الحقيقي سيكون أصغر من أن يُرى"
  },
  "padDrawing": {
    "padNight": "في الليل تقف في الظلام، لذا يُظهر «طِر إليه» الأرض كلها وحافة ضوء النهار، لا الصاروخ عن قرب. المنصة الحقيقية تُضاء بالكشافات؛ وهنا يُرسم ضوء الشمس وحده، و«أضئه» يُظهر النموذج بمصباحنا"
  },
  "trip": {
    "notEnoughStops": "لا يمكن الآن العثور إلا على {count} من محطات هذه الرحلة، وهي تحتاج إلى {min}.",
    "heldBody": "لم نستطع العثور على هذه المحطة الآن. وكل ما عداها في الرحلة ما زال يعمل.",
    "heldTitle": "لم نستطع العثور على هذه المحطة",
    "stopOf": "المحطة {n} من {count}",
    "planning": "نحسب ما يمكن عرضه…",
    "shape": "محطات: {count} · {mins} د",
    "shapeOneMinute": "محطات: {count} · 1 د",
    "startTitle": "ابدأ هذه الرحلة",
    "nextEventLine": "التالي: {date}",
    "introStart": "ابدأ",
    "introSkip": "ليس الآن",
    "introMicro": "رحلة موجّهة",
    "stopsLabel": "المحطات",
    "startAtTitle": "ابدأ الرحلة من المحطة {n}",
    "droppedOne": "محطة واحدة لا يمكن عرضها اليوم ولا تُحسب أعلاه.",
    "droppedMany": "محطات لا يمكن عرضها اليوم ولا تُحسب أعلاه: {n}.",
    "clockClamped": "أُعيد الوقت إلى سرعته العادية في هذه الرحلة.",
    "clockMoves": "هذه الرحلة تحرّك الساعة. وتُعاد إلى ما كانت عليه حين تغادر.",
    "clockRestored": "مغادرتك تعيد الساعة إلى حيث كانت.",
    "stopTimeNow": "معروض الآن",
    "stopTimeAt": "معروض عند {when}",
    "stopTimeRate": "معروض عند {when}، يجري {rate}",
    "stopTimePaused": "معروض عند {when}، متوقف ما دامت الرحلة متوقفة",
    "shownAtUtc": "{when} UTC",
    "eclipseLine": "الظل محسوب من موضعي القمر والشمس؛ والتوقيت من Astronomy Engine، بدقة نحو دقيقة. الخطان الرفيعان والشريط الباهت يعلّمان حافتي الظل ومسار قلبه: خطوط على الخريطة، وليست ضوءًا.",
    "eclipseLineLatched": "لا يُرسم الظل على هذا الجهاز؛ والتوقيت صحيح.",
    "eclipseColour": "اللون توضيحي؛ والظل محسوب.",
    "orbitsLine": "الكواكب مرسومة أكبر مما هي، نقاطًا؛ ومواضعها ومساراتها محسوبة.",
    "moonPathLine": "الأرض والقمر مرسومان أكبر مما هما، نقطتين، كلٌّ منهما مضاء على الجانب المواجه للشمس. وموضع القمر ومساره محسوبان.",
    "systemLine": "الأحجام والمدارات من NASA Exoplanet Archive؛ والألوان وميل المدارات توضيحية.",
    "systemLineGuessed": "الأحجام والمدارات من NASA Exoplanet Archive؛ والألوان، ومواضع الكواكب على مداراتها وميل المدارات توضيحية.",
    "systemPhaseUnknown": "، ومواضع الكواكب على مداراتها",
    "rateWords": {
      "10": "أسرع من الواقع بعشر مرات",
      "60": "دقيقة في كل ثانية",
      "600": "عشر دقائق في كل ثانية",
      "3600": "ساعة في كل ثانية",
      "36000": "عشر ساعات في كل ثانية",
      "525600": "يوم كل سدس ثانية"
    },
    "rateGeneric": "أسرع من الواقع {n} مرة",
    "yourPlace": "مكانك",
    "observerSet": "مكانك: {place}، حدّدته أنت.",
    "observerDevice": "مكانك: قرب ما يقوله جهازك.",
    "observerGuess": "مكانك تخمين من المنطقة الزمنية لساعتك: {place}. حدّده من «مكانك» للحصول على أفضل.",
    "needsPlace": "يحتاج إلى مكان. حدّد مكانك أولًا.",
    "early": "وصول مبكر لمشتركي Pro حتى {date}، ثم مجانًا للجميع.",
    "stationFromYou": "المحطة الآن على بعد {km} كم منك.",
    "drawnAtClassSize": "يُرسم النموذج بعرض {px} بكسل مهما كانت المسافة؛ أما المحطة الحقيقية فنقطة ساطعة.",
    "passNight": "في هذا المرور تكون مضاءة بالشمس في سماء مظلمة: يمكنك رؤيتها، إن سمح الطقس.",
    "passDay": "لن ترى هذا المرور: سماؤك أفتح من أن يُرى فيها، أو المحطة في ظل الأرض.",
    "lookMoonUp": "القمر مضاء بنسبة {pct}%، {alt} نحو {az}.",
    "lookMoonDown": "القمر تحت أفقك في هذه الساعة. يطلع في {time}.",
    "lookMoonDownNoRise": "القمر تحت أفقك في هذه الساعة.",
    "lookWorldUp": "{name} {alt} نحو {az}.",
    "lookWorldDown": "{name} تحت أفقك في هذه الساعة.",
    "lookPlanet": "ألمع كوكب فوق الأفق في هذه الساعة هو {name}: {alt} نحو {az}.",
    "lookNoPlanet": "لا كوكب تستطيع رؤيته بالعين المجردة فوق الأفق في هذه الساعة. يتجه المنظر إلى حيث ستمرّ.",
    "lookStar": "ألمع نجم فوق الأفق في هذه الساعة هو {name}: {alt} نحو {az}.",
    "lookFigure": "الأفضل موضعًا في هذه الساعة: {name}، {alt} نحو {az}.",
    "lookNoFigure": "لا شيء من الأشكال المعروفة في موضع جيد في هذه الساعة.",
    "lookNoPass": "لم نجد في الأسبوع القادم أي مرور للمحطة فوق مكانك.",
    "lookDaylight": "سماؤك ليست مظلمة في هذه الساعة، فلا شيء يُنتقى بعد.",
    "lookMilkyWay": "يتجه المنظر إلى درب التبانة حيث يمر عبر {name}، {alt} نحو {az}. السماوات الثلاث نموذج لليلة صافية عادية.",
    "lookNoMilkyWay": "درب التبانة منخفض عند أفقك في هذه الساعة، فيتجه المنظر إلى أعلى السماء بدلًا منه.",
    "lookShower": "الزخة القادمة هي {name}، وتكون في أفضل حالاتها نحو {date}.",
    "lookShowerUp": "مصدرها (الراديانت) {alt} نحو {az} في هذه الساعة.",
    "lookShowerDown": "مصدرها تحت أفقك في هذه الساعة؛ ويتجه المنظر إلى حيث سيطلع.",
    "lookShowerRate": "في الذروة، من مكان مظلم ومصدرها مرتفع: نحو {rate} شهاب في الساعة.",
    "lookShowerMoon": {
      "dark": "القمر مضاء بنسبة {pct}% في تلك الليلة، فتبقى السماء مظلمة.",
      "some": "القمر مضاء بنسبة {pct}% في تلك الليلة وسيخفي بعض الشهب الخافتة.",
      "bright": "القمر مضاء بنسبة {pct}% في تلك الليلة وسيخفي كل الشهب إلا الساطعة."
    },
    "approachNext": "التالي في جدول NASA JPL: {name}، في {date}، على بعد {ld} أضعاف مسافة القمر.",
    "approachNextFar": "التالي في جدول NASA JPL: {name}، في {date}.",
    "approachNone": "لم يُحمَّل جدول NASA JPL للمرورات القريبة، فلا يُسمّى أي مرور تالٍ.",
    "satellitesCount": "الأقمار الاصطناعية العاملة في الفهرس الذي حمّلته هذه الصفحة من CelesTrak: {n}، منها {starlink} من Starlink.",
    "satellitesLoading": "ما زال الفهرس يُحمَّل؛ ويظهر العدد حين يكتمل.",
    "portraitLine": "نموذج، وليس صورة فوتوغرافية: فالظل وحلقة الضوء المنحني حوله بقدر ما تصنعه كتلته، والقرص المتوهج منمذج، والنجوم خلفه غير منحنية. وهو مرسوم أكبر بكثير مما سيبدو من هنا؛ أما مكانه فمقيس. وصورة Event Horizon Telescope الفوتوغرافية على بطاقته: {credit} · {licence}.",
    "tonightUp": "من {place} الليلة: فوق الأفق من {begin} إلى {end}، وأعلى ما يكون عند {time}، {alt} نحو {az}.",
    "tonightGlare": "من {place} الليلة: {name} قريب جدًا من الشمس فلا يُرى.",
    "tonightDown": "من {place} الليلة: {name} ليس فوق الأفق ما دامت السماء مظلمة.",
    "frameLabel": "رحلة موجّهة",
    "stopRole": "محطة",
    "liveLabel": "المحطة {n} من {count}: {title}",
    "stopMicro": "المحطة {n} من {count}",
    "progressShort": "{n} / {count}",
    "pause": "إيقاف مؤقت",
    "pauseTitle": "إيقاف مؤقت (Space)",
    "play": "تشغيل",
    "resume": "تابع",
    "resumeTitle": "عُد إلى المحطة وتابع (Space)",
    "back": "المحطة السابقة",
    "backTitle": "المحطة السابقة (←)",
    "next": "المحطة التالية",
    "nextTitle": "المحطة التالية (→)",
    "replay": "إعادة",
    "replayTitle": "كرّر هذه الحركة (R)",
    "share": "مشاركة",
    "shareTitle": "شارك رابط هذه المحطة",
    "collapse": "أخفِ البطاقة",
    "collapseTitle": "أخفِ البطاقة وشاهد (C)",
    "expand": "أظهر البطاقة",
    "expandTitle": "أعد البطاقة (C)",
    "soundOn": "الصوت",
    "volume": "مستوى الصوت",
    "volumeTitle": "مستوى صوت الموسيقى والأصوات والراوي",
    "volumeValue": "{pct} في المئة",
    "voiceWill": "سيقرأ صوتٌ هذا. وهو صوت اصطناعي.",
    "voiceCan": "يمكن لصوت اصطناعي أن يقرأ هذا: اضغط «القراءة».",
    "soundOnTitle": "الموسيقى والأصوات تعمل: أوقفها (M)",
    "soundOffTitle": "الموسيقى والأصوات متوقفة: شغّلها (M)",
    "voice": "القراءة",
    "voiceOnTitle": "صوت اصطناعي يقرأ كل محطة: أوقفه وأبقِ الموسيقى (V)",
    "voiceOffTitle": "دع صوتًا اصطناعيًا يقرأ كل محطة بصوت عالٍ (V)",
    "present": "عرض",
    "presentTitle": "اعرض هذه الرحلة على قاعة: كلمات كبيرة، بلا لوحات، وأنت تضغط «التالي»",
    "presentOffTitle": "غادر وضع العرض وأعد اللوحات",
    "presentAuto": "تشغيل تلقائي",
    "presentAutoOffTitle": "كل محطة تنتظر «التالي»: دع الرحلة تتقدم وحدها (A)",
    "presentAutoOnTitle": "الرحلة تتقدم وحدها: اجعل كل محطة تنتظر «التالي» (A)",
    "fullScreen": "ملء الشاشة",
    "fullScreenTitle": "املأ الشاشة كلها (F)",
    "fullScreenOffTitle": "غادر ملء الشاشة (F)",
    "leave": "غادر",
    "leaveTitle": "غادر الرحلة. تبقى الكاميرا حيث هي تمامًا. (Escape)",
    "leaveTitleStage": "غادر الرحلة. تعود الخريطة إلى العالم الذي كانت متمركزة عليه من قبل، مما يحرك الكاميرا. (Escape)",
    "progressLabel": "كم قطعت من الرحلة",
    "controlsLabel": "أزرار الرحلة",
    "pausedChip": "الرحلة متوقفة مؤقتًا",
    "endMicro": "نهاية الرحلة",
    "endBody": "تبقى الكاميرا حيث هي. لا شيء هنا يعود إلى الوراء.",
    "endBodyStage": "«واصل التحليق» يبقيك هنا. «العودة» تعيد الخريطة إلى العالم الذي كانت متمركزة عليه قبل الرحلة.",
    "endExplore": "واصل التحليق",
    "endExploreTitle": "احتفظ بهذا العرض وتابع بنفسك",
    "endStayTitleStage": "ابقَ هنا بعيدًا وحلّق من حيث انتهت الرحلة",
    "endHome": "العودة",
    "endExploreTitleStage": "تابع بنفسك، على الخريطة التي بدأت منها",
    "endSend": "أرسل صورة",
    "endSendTitle": "اصنع بطاقة بريدية من المكان الذي انتهت عنده الرحلة، مع كلماتها ورابط",
    "endReplay": "شاهد مجددًا",
    "endReplayTitle": "شاهد هذه الرحلة مجددًا من البداية",
    "endShareTitle": "شارك رابط هذه الرحلة",
    "endNextMicro": "الرحلة التالية",
    "endNext": "التالي: {title}",
    "docTitle": "Space Radar — {title} — المحطة {n} من {count}"
  },
  "sky": {
    "radiant": "مصدر {name}",
    "bodies": {
      "sun": "الشمس",
      "moon": "القمر",
      "mercury": "عطارد",
      "venus": "الزهرة",
      "mars": "المريخ",
      "jupiter": "المشتري",
      "saturn": "زحل",
      "uranus": "أورانوس",
      "neptune": "نبتون"
    },
    "fov": {
      "degrees": "مجال {deg}° · {name}",
      "arcmin": "مجال {min}′ · {name}",
      "names": {
        "eye": "العين",
        "binoculars": "المنظار",
        "telescope": "التلسكوب"
      }
    },
    "lines": {
      "sunPath": "مسار الشمس",
      "equator": "خط استواء السماء",
      "poleNorth": "القطب الشمالي للسماء",
      "poleSouth": "القطب الجنوبي للسماء"
    },
    "what": {
      "star": "نجم",
      "starMag": "نجم · القدر {mag}",
      "planet": "كوكب · القدر {mag}",
      "sun": "نجمنا",
      "moon": "قمر الأرض",
      "dso": "الفضاء العميق",
      "dsoMag": "{kind} · القدر {mag}",
      "open": "{name}، {sub}. افتح بطاقته.",
      "plain": "{name}، {sub}.",
      "openTitle": "افتح بطاقته"
    },
    "compassShort": [
      "ش",
      "ش ش ق",
      "ش ق",
      "ق ش ق",
      "ق",
      "ق ج ق",
      "ج ق",
      "ج ج ق",
      "ج",
      "ج ج غ",
      "ج غ",
      "غ ج غ",
      "غ",
      "غ ش غ",
      "ش غ",
      "ش ش غ"
    ],
    "lookLine": "انظر نحو {dir}، {fists}، عند {time}. يتحرك نحو {mins} دقيقة.",
    "lookLineNoDuration": "انظر نحو {dir}، {fists}، عند {time}.",
    "sunlit": "ما زال يلتقط ضوء الشمس، وهذا ما يجعله مرئيًا.",
    "notSunlit": "هو في ظل الأرض في هذا المرور، فلن تراه.",
    "fistsHorizon": "فوق الأفق مباشرة",
    "fistsOverhead": "تقريبًا فوق رأسك مباشرة",
    "fistsOne": "نحو قبضة واحدة فوق الأفق",
    "fistsMany": "نحو {n} قبضة فوق الأفق",
    "noObserver": "حدّد مكانك وسيخبرك هذا السطر أين تنظر.",
    "noPass": "لا يظهر فوق أفقك في الساعات الأربع والعشرين القادمة.",
    "notVisibleFromGround": "هذا بعيد جدًا بحيث لا يُرى بالعين المجردة.",
    "leftGround": "غادر الأرض ليحلّق هناك. أما الليلة فللسماء.",
    "nakedEye": "ساطع بما يكفي لتراه بعينيك من مكان مظلم.",
    "needsTelescope": "خافت على العين؛ يُظهره تلسكوب، أو صورة بتعريض طويل.",
    "starOnly": "لا يُرى إلا نجمه، وبالتلسكوب فقط؛ أما الكوكب نفسه فخافت جدًا.",
    "onTheGround": "هذا واقف على الأرض، فلا شيء تنظر إليه في الأعلى.",
    "storm": "من الأرض هي الطقس نفسه. ومن المدار هي دوامة سحب بعرض مئات الكيلومترات.",
    "onAnotherWorld": "هذا واقف على {world}. لن تلتقطه بالعين من هنا، مهما صفت الليلة.",
    "worldRise": "من مكانك يطلع في {time}.",
    "worldHere": "مكانك",
    "worldFrom": {
      "down": "من {place}: يطلع {rise} نحو {riseDir}، وأعلى ما يكون {highTime}، {highAlt}؛ ويغرب {set} نحو {setDir}.",
      "downNoSet": "من {place}: يطلع {rise} نحو {riseDir}، وأعلى ما يكون {highTime}، {highAlt}.",
      "up": "من {place}: فوق الأفق الآن، {alt}، نحو {dir}. وأعلى ما يكون {highTime}، {highAlt}؛ ويغرب {set} نحو {setDir}.",
      "upPast": "من {place}: فوق الأفق الآن، {alt}، نحو {dir}. تجاوز أعلى نقطة له؛ ويغرب {set} نحو {setDir}.",
      "never": "من {place} لا يطلع خلال اليوم ونصف اليوم القادمين.",
      "always": "من {place}: فوق الأفق الآن، {alt}، نحو {dir}. لا يغرب اليوم.",
      "honest": "محسوب لأفق عند مستوى سطح البحر؛ والتلال والبيوت ليست فيه."
    },
    "worldNoRise": "تستطيع رؤية هذا بعينيك. حدّد مكانك وسيذكر هذا السطر وقت طلوعه وغروبه من هناك.",
    "worldSee": {
      "pluto": "لا بالعين المجردة ولا بالمنظار: بلوتو أخفت بنحو 3 000 مرة من أخفت نجم تراه، فيحتاج إلى تلسكوب.",
      "io": "يُظهره منظار عادي نقطة ضوء بجانب المشتري؛ وبالعين يضيع في وهج المشتري.",
      "europa": "يُظهره منظار عادي نقطة ضوء بجانب المشتري؛ وبالعين يضيع في وهج المشتري.",
      "ganymede": "يُظهره منظار عادي نقطة ضوء بجانب المشتري؛ وبالعين يضيع في وهج المشتري.",
      "callisto": "يُظهره منظار عادي نقطة ضوء بجانب المشتري؛ وبالعين يضيع في وهج المشتري.",
      "titan": "لا بالعين المجردة: قدر تيتان 8.2 في أسطع حالاته، فيحتاج إلى تلسكوب صغير أو منظار قوي، ووهج زحل بجانبه يجعل حتى ذلك صعبًا.",
      "enceladus": "لا بالعين المجردة: قدر إنسيلادوس 11.7، وهو قريب جدًا من زحل الساطع وحلقاته حتى إن رؤيته صعبة حتى بتلسكوب صغير.",
      "triton": "لا بالعين المجردة ولا بالمنظار: قدر تريتون 13.5، أخفت بنحو 600 مرة من أخفت نجم تراه، فيحتاج إلى تلسكوب.",
      "charon": "بالكاد: قدر شارون 16.8، أخفت بـ13 000 مرة من أخفت نجم تراه، وقريب جدًا من بلوتو حتى إن الهواة فصلوا الزوج عام 2008 بتصويرهما عبر تلسكوب قطره 14 بوصة.",
      "phobos": "لا بالعين المجردة: قدر فوبوس 11.3 في أفضل حالاته، وهو ملتصق بالمريخ الذي يغرقه وهجه؛ وقد اكتُشف عام 1877 بتلسكوب قطره 26 بوصة.",
      "deimos": "لا بالعين المجردة: قدر ديموس 12.4 في أفضل حالاته، وهو قريب من المريخ الذي يغرقه وهجه؛ وقد اكتُشف عام 1877 بتلسكوب قطره 26 بوصة.",
      "neptune": "لا بالعين المجردة: قدر نبتون من 7.7 إلى 7.9، أخفت من أن يُرى دون عون. يُظهره منظار قوي أو تلسكوب قرصًا أزرق صغيرًا.",
      "mimas": "لا بالعين المجردة: قدر ميماس 12.9 وهو ملتصق بزحل، فيحتاج إلى تلسكوب كبير وليلة هادئة.",
      "tethys": "لا بالعين المجردة: قدر تيثيس 10.2، في متناول تلسكوب صغير، وإن كان وهج زحل بجانبه يجعله صعبًا.",
      "dione": "لا بالعين المجردة: قدر ديون 10.4، في متناول تلسكوب صغير، وإن كان وهج زحل بجانبه يجعله صعبًا.",
      "rhea": "لا بالعين المجردة: قدر ريا 10، وهو ألمع أقمار زحل بعد تيتان، ويُظهره تلسكوب صغير.",
      "iapetus": "لا بالعين المجردة: يتراوح قدر يابيتوس من 10.2 إلى 11.9 بينما يتناوب جانبه الساطع وجانبه الداكن مواجهتنا، فيلتقطه تلسكوب صغير في أفضل حالاته.",
      "miranda": "بالكاد: قدر ميراندا 16.6، ضائع في وهج أورانوس، وغير مرئي في كثير من تلسكوبات الهواة.",
      "ariel": "لا بالعين المجردة ولا بالمنظار: قدر أرييل 14.8، خافت بقدر خفوت بلوتو تقريبًا عند أقرب اقتراب له، فيحتاج إلى تلسكوب جيد وسماء مظلمة.",
      "umbriel": "لا بالعين المجردة ولا بالمنظار: قدر أمبرييل 15.1، أخفت أقمار أورانوس الأربعة الكبيرة، فيحتاج إلى تلسكوب جيد وسماء مظلمة.",
      "titania": "لا بالعين المجردة: قدر تيتانيا 13.9، وهو ألمع أقمار أورانوس، ومع ذلك يحتاج إلى تلسكوب ذي حجم معتبر.",
      "oberon": "لا بالعين المجردة: قدر أوبرون 14.1، وهو أبعد الخمسة عن أورانوس، فيحتاج إلى تلسكوب وليلة هادئة."
    },
    "couldNotLook": "تعذر حساب مرور من هنا.",
    "nowhereToLook": "لا أحد يعرف أين هذا، فلا مكان تنظر إليه."
  },
  "controls": {
    "title": "الأدوات",
    "layersTitle": "ما يُعرض",
    "layerCount": "{n}",
    "layerCountLoading": "نعدّ",
    "layerHint": {
      "exoplanets": "مُطفأة. ضع علامة لتظهر."
    },
    "layerName": {
      "worlds": "الكواكب والأقمار",
      "stars": "النجوم",
      "exoplanets": "كواكب حول نجوم أخرى",
      "systems": "الأنظمة النجمية",
      "deep-sky": "سدم وعناقيد ومجرات",
      "galaxy": "درب التبانة",
      "exotics": "الثقوب السوداء وأجرام قصوى",
      "extremes-more": "نجوم مغناطيسية ونجوم ميتة",
      "pulsars": "النجوم النابضة",
      "beyond-more": "المجموعة المحلية والعناقيد",
      "quasars": "الكوازارات",
      "stations": "محطات مأهولة",
      "notable": "أقمار تستحق المعرفة",
      "starlink-trains": "قطارات ستارلينك الجديدة",
      "just-launched": "أُطلقت للتو",
      "active": "كل ما هو نشط",
      "geo-ring": "الحلقة الثابتة بالنسبة للأرض",
      "debris-notable": "حطام مشهور",
      "debris-field": "كل الحطام المرصود",
      "launches": "صواريخ في طريقها إلى الأعلى",
      "asteroids": "كويكبات عابرة",
      "far-bodies": "كواكب قزمة ومسافرون بعيدون",
      "moons": "أقمار الكواكب",
      "companions": "أقمار الكويكبات وأجرام ما وراء نبتون",
      "pha": "كويكبات خطرة",
      "comets": "المذنبات",
      "deep-space": "مسابير وتلسكوبات",
      "visual": "ساطعة تُرى بالعين",
      "ground-sites": "منصات وأطباق ومراصد",
      "hand-kept-sites": "أطباق ومركبات هبوط وجوالات",
      "storms": "العواصف المدارية الآن",
      "aurora": "الشفق القطبي",
      "lightning": "البرق",
      "earth-events": "حرائق وبراكين وجبال جليدية",
      "reentries": "أشياء سقطت عائدة",
      "oddities": "أشياء غريبة أرسلناها",
      "observatories": "كل المراصد",
      "launch-sites": "كل مواقع الإطلاق",
      "landing-sites": "كل مواقع الهبوط والاصطدام",
      "meteor-showers": "زخات الشهب"
    },
    "layerCountEmpty": "فارغة",
    "layerCountEmptyTitle": "عادت هذه الطبقة بلا شيء: تعذرت قراءة مصدرها، أو لا شيء فيه الآن.",
    "layerWaits": "ليس بعد",
    "layerWaitsTitle": "تُحمَّل حين تشغّلها، لتوفير البيانات.",
    "layersFailed": "طبقات عادت فارغة: {n}.",
    "layersFailedOne": "طبقة واحدة عادت فارغة.",
    "layersFailedWhy": "انظر المصادر",
    "layerCountParts": {
      "onMap": "{n} على الخريطة",
      "riding": "{n} محمول على غيره",
      "unplaceable": "{n} لا نستطيع تحديد مكانه",
      "auroraPeak": "حتى {n} % محتمل",
      "lightningPerMin": "{n} ضربة في الدقيقة"
    },
    "layersEmpty": "لم تُحمَّل أي طبقة بعد.",
    "groups": {
      "around-earth": "حول الأرض",
      "earth": "الطقس والأرض",
      "solar-system": "النظام الشمسي",
      "beyond": "النجوم وما بعدها"
    },
    "groupCount": "{on} من {n}",
    "groupAll": "الكل",
    "groupNone": "لا شيء",
    "groupAllLabel": "أظهر كل طبقة في {group}",
    "groupNoneLabel": "أخفِ كل طبقة في {group}",
    "layerFilter": "ابحث عن طبقة",
    "layersKeys": "الطبقات. السهمان لأعلى ولأسفل للتنقل؛ والمسافة لتبديل واحدة.",
    "layerFilterEmpty": "لا طبقة بهذا الاسم.",
    "keysRow": "المفاتيح",
    "keysRowTouch": "الإيماءات",
    "keysRowTitle": "أظهر المفاتيح التي تحرك العرض",
    "keysRowTitleTouch": "أظهر الإيماءات التي تحرك العرض",
    "swatchMixed": "مرسوم بألوانه الخاصة",
    "keyedNote": "نقاط ملونة بحسب {key}: المفتاح أدناه.",
    "localTimeFallback": "محلي",
    "locationPlaceholder": "اكتب اسم مدينة",
    "locationSearchLabel": "ابحث عن مدينة",
    "locationUseMine": "استخدم موقعي",
    "locationUseMineTitle": "اسأل المتصفح أين أنت",
    "locationInsecure": "لا يشارك المتصفح موقعك إلا مع الصفحات المقدَّمة عبر https. وهذه الصفحة على http عادي، فالزر معطَّل. اختر مدينة بدلًا من ذلك، أو افتح عنوان https متى وُجد.",
    "locationUnsupported": "لا خدمة موقع في هذا المتصفح. اختر مدينة بدلًا من ذلك.",
    "locationDenied": "رفض المتصفح. اختر مدينة بدلًا من ذلك.",
    "locationFailed": "لم يستطع المتصفح تحديد مكانك. اختر مدينة بدلًا من ذلك.",
    "locationAsking": "نسأل المتصفح",
    "locationClear": "امسح",
    "locationNoMatch": "لا مدينة في القائمة المرفقة تطابق ذلك.",
    "tonightCouldNotLook": "تعذر الفحص: لم تُحمَّل أي أقمار اصطناعية."
  },
  "search": {
    "title": "ابحث عن جرم",
    "placeholder": "ابحث عن كواكب ونجوم وأقمار اصطناعية",
    "placeholderPhone": "ابحث في الفضاء",
    "inputLabel": "ابحث عن جرم بالاسم أو برقم الفهرس",
    "listLabel": "الأجرام المطابقة",
    "fly": "طِر إليه",
    "flyTitle": "انقل الكاميرا إلى الجرم المحدد وافتح بطاقته",
    "hint": "يكفي حرفان. يختار Enter أول نتيجة.",
    "noMatch": "لا شيء اسمه «{q}» هنا.",
    "closest": "أقرب الأسماء",
    "more": "نتائج مطابقة أخرى: {n}. اكتب أكثر لتضيّق البحث.",
    "searching": "الأجرام المبحوث فيها: {n}.",
    "searchingOne": "بُحث في جرم واحد.",
    "searchingBut": "الأجرام المبحوث فيها: {n}؛ الطبقات التي لم تُحمَّل بعد: {m}.",
    "searchingButOne": "الأجرام المبحوث فيها: {n}؛ طبقة واحدة لم تُحمَّل بعد.",
    "empty": "لم يُحمَّل شيء بعد للبحث فيه.",
    "inputTitle": "بحث (/)",
    "key": "/",
    "notLoaded": "لم تُحمَّل، فلم يُبحث فيها: {layers}.",
    "stillLoading": "ما زالت تُحمَّل، فلم يُبحث فيها بعد: {layers}.",
    "loadsWhenOn": "تُحمَّل حين تشغّلها فقط، لتوفير البيانات، فلم يُبحث فيها بعد: {layers}.",
    "couldNotRead": "تعذرت قراءتها، فلم يُبحث فيها: {layers}.",
    "fallback": "لا شيء يبدأ بذلك. هذه تحتويه.",
    "switchedOn": "شُغِّلت: {layer}.",
    "belowHorizon": "{name} تحت الأفق.",
    "notLoadedCount": "لا يمكن معرفة عدد الأجرام التي يُغفلها ذلك حتى تُحمَّل."
  },
  "quality": {
    "dataSaver": "موفّر البيانات يعمل: القائمتان الأكبر تنتظران.",
    "lowered": "إطارات بطيئة ({ms} مللي ث): صورة أبسط.",
    "tierPhone": "خرائط السطح بدقة 2k، بحجم مناسب للهاتف.",
    "tierSaver": "خرائط السطح بدقة 2k، لتوفير البيانات.",
    "tierSmall": "خرائط السطح بدقة 2k، بحجم مناسب لهذا الجهاز.",
    "tierLatched": "عادت خرائط السطح إلى 2k: كانت الإطارات بطيئة.",
    "tierLow": "خرائط السطح بدقة 2k، كما تطلب «منخفضة».",
    "tier1": "خرائط السطح بدقة 4k، تُجلب عند الخمول.",
    "tier2": "خرائط السطح بدقة 4k، مع إبقاء عوالم أكثر حادة.",
    "promoted": "ارتفعت درجة بعد إطارات سريعة.",
    "mapsWorn": "الخرائط على هذا الجهاز: {credits}.",
    "panelTitle": "الجودة",
    "choices": {
      "auto": "تلقائية",
      "low": "منخفضة",
      "medium": "متوسطة",
      "high": "عالية",
      "ultra": "فائقة"
    },
    "autoNow": "تلقائية: {tier}",
    "titles": {
      "auto": "تُختار بحسب هذا الجهاز ومعدل إطاراته",
      "low": "أخف صورة: للبطارية أو لحاسوب قديم",
      "medium": "خرائط وتضاريس وطقس أحدّ",
      "high": "عوالم أكثر تبقى حادة في وقت واحد",
      "ultra": "الدقة الكاملة وأدق الدرجات من قرب"
    },
    "fellBack": "كانت الإطارات بطيئة: عادت الجودة إلى «تلقائية».",
    "restore": "إعادة التحميل بالجودة الكاملة",
    "restoreTitle": "أعد تحميل هذا العرض بالجودة التي يستحقها جهازك."
  },
  "status": {
    "title": "المصادر",
    "intro": "كل مصدر يقرأ منه، وعمر تلك القراءة، ومن أين تأتي. لا شيء هنا مخبأ في تذييل.",
    "stateOk": "سليم",
    "stateStale": "متقادم",
    "stateUnknown": "تعذرت القراءة",
    "stateOkTitle": "قُرئ حديثًا وضمن مدة حداثته.",
    "stateStaleTitle": "لدينا نسخة، لكنها أقدم مما يعد به هذا المصدر.",
    "stateUnknownTitle": "لم تكن لدينا قط قراءة جيدة من هذا المصدر في هذا المتصفح. وهذا ليس مثل «سليم»، وليس مثل خطأ في نسخة نحتفظ بها.",
    "ageNever": "لم يُقرأ قط",
    "ageLabel": "آخر قراءة {age}",
    "ageNeverLine": "لا نسخة جيدة في هذا المتصفح بعد",
    "viaSnapshotLine": "من لقطتنا، جُلبت {age}",
    "viaLiveLine": "قراءة مباشرة من {publisher} {age}",
    "snapshotOverdue": "نسخة أحدث متأخرة",
    "snapshotChecking": "(نتحقق من وجود أحدث)",
    "couldNotLookLine": "تعذرت القراءة: {reason}",
    "reasonNoRoute": "{why}، ولا يستطيع المتصفح قراءة {publisher} مباشرة",
    "snapshotWhy": {
      "no-index": "تعذرت قراءة فهرس لقطاتنا",
      "not-in-index": "لقطاتنا لا تشمل هذا المصدر",
      "refused": "رُفض آخر جمع له",
      "error": "فشل آخر جمع له",
      "skipped": "تخطّاه الجامع",
      "unreadable": "تعذرت قراءة لقطتنا له"
    },
    "harvestUnchecked": "لقطاتنا: لم تُفحص بعد.",
    "harvestUnavailable": "لقطاتنا غير متاحة الآن، فكل مصدر أدناه يُقرأ مباشرة من ناشره، أو لا يُقرأ.",
    "harvestLine": "لقطاتنا: كُتبت {age} · سليم {ok} · مرفوض {refused} · فاشل {error}",
    "errorLabel": "آخر خطأ",
    "attributionTitle": "الشكر والتقدير",
    "attributionIntro": "البيانات على هذه الخريطة عمل غيرنا.",
    "footCreditsIntro": "الصور والخامات:",
    "footCreditsTextures": "Solar System Scope",
    "footCreditsTexturesTitle": "خامات الكواكب، برخصة CC BY 4.0",
    "footCreditsTexturesHref": "https://www.solarsystemscope.com/textures/",
    "footCreditsNasa": "NASA",
    "footCreditsNasaTitle": "صور السحب والجانب الليلي والسطح، والنماذج ثلاثية الأبعاد",
    "footCreditsNasaHref": "https://www.nasa.gov/",
    "footCreditsSep": " · ",
    "cloudsTitle": "السحب",
    "auroraTitle": "الشفق",
    "weatherTitle": "البرق",
    "layersTitle": "مباشر أو مرفق",
    "layersIntro": "المباشر يُقرأ من ناشره، أو يُحسب لهذه اللحظة، وأنت تشاهد. والفهرس يأتي مع التطبيق: النجوم والمجرات والأطباق ومواقع الهبوط على الأرض لا تتحرك وأنت تنظر. وتحلّ عينة مرفقة محل مصدر لا يستطيع المتصفح استدعاءه أصلًا.",
    "layerLive": "مباشر",
    "layerCatalogue": "فهرس",
    "layerSample": "عينة مرفقة",
    "layerIllustrative": "مرسوم، غير متتبَّع",
    "layerMixed": "مختلط",
    "layerEmpty": "لا شيء محمّل",
    "layerCountLabel": "المعروض: {n}",
    "sourcesEmpty": "لم يُعلَن عن أي مصدر.",
    "notAsked": "مصادر أخرى لا تُقرأ إلا حين تُفعَّل طبقة تحتاج إليها: {n}."
  },
  "time": {
    "justNow": "للتو",
    "aMinuteAgo": "قبل دقيقة",
    "minutesAgo": "قبل {n} د",
    "anHourAgo": "قبل ساعة",
    "hoursAgo": "قبل {n} س",
    "aDayAgo": "قبل يوم",
    "daysAgo": "قبل {n} يوم",
    "lessThanAMinute": "أقل من دقيقة",
    "aMinute": "دقيقة",
    "minutes": "{n} د",
    "anHour": "ساعة",
    "hours": "{n} س",
    "aDay": "يوم",
    "days": "{n} يوم",
    "months": "{n} شهر",
    "years": "{n} سنة",
    "inFuture": "بعد {d}",
    "ago": "قبل {d}"
  },
  "sheet": {
    "handle": "ارتفاع اللوحة",
    "closed": "مغلقة",
    "peek": "منخفضة",
    "half": "مفتوحة نصفًا",
    "full": "مفتوحة كاملًا",
    "state": "{height}. السهمان لأعلى ولأسفل يغيّرانه",
    "title": "ارتفاع اللوحة: {height}. المس أو اسحب لتغييره"
  },
  "print": {
    "title": "احفظ هذا العرض بطاقة بريدية 6 في 4 بوصات (JPEG)",
    "making": "نصنع البطاقة البريدية",
    "saved": "حُفظت البطاقة البريدية",
    "failed": "تعذر صنع البطاقة البريدية الآن",
    "fileName": "space-radar-postcard-{id}-{date}.{ext}",
    "when": "{date}، {time} UTC",
    "mark": "spaceradar.ai",
    "credit": "الخرائط والبيانات: NASA وESA وSolar System Scope وHYG وغيرها (CC BY وCC BY-SA). الشكر والمصادر: spaceradar.ai/creators",
    "exposure": {
      "eye": "كما تراه العين",
      "deep": "تمديد عميق: الضوء الخافت مرفوع"
    },
    "look": {
      "measured": "المظهر المقيس"
    }
  },
  "hud": {
    "fromYou": "منك",
    "fromPlace": "من {place}",
    "behind": "خلف {world}",
    "offScreen": "{name}، على بعد {distance}، خارج الشاشة: طِر إليه",
    "live": "{name}: {readouts}"
  },
  "clean": {
    "hide": "أخفِ كل اللوحات (H)",
    "show": "أظهر اللوحات مجددًا (H أو Escape)",
    "hint": "H أو Escape للوحات. Shift+H يُبقي التسميات والوقت"
  },
  "mark": {
    "label": "المصدر على GitHub",
    "title": "الشيفرة المصدرية لـSpace Radar على GitHub",
    "href": "https://github.com/Sara-Managed-Projects/space-radar",
    "press": "حزمة الصحافة",
    "pressTitle": "ما هو، وصور، والشعار المستخدم",
    "pressHref": "press/index.html"
  },
  "klass": {
    "station": "محطة",
    "satellite": "قمر اصطناعي",
    "debris": "حطام",
    "rocket": "صاروخ",
    "probe": "مسبار",
    "telescope": "تلسكوب",
    "asteroid": "كويكب",
    "comet": "مذنب",
    "site": "موقع أرضي",
    "world": "عالم",
    "star": "نجم",
    "exoplanet": "كوكب خارجي",
    "dso": "جرم من الفضاء العميق",
    "exotic": "جرم متطرف",
    "storm": "إعصار مداري",
    "earthevent": "حدث على الأرض",
    "oddity": "غرابة",
    "shower": "زخة شهب",
    "unknown": "جرم"
  },
  "cls": {
    "nearEarthApprox": "على هذا القرب من الأرض يكون مكانه تقريبيًا: فالمدار المرسوم حول الشمس وحدها ويُغفل جذب الأرض.",
    "label": "كيف نعرف أين هو",
    "measured": "موضع مقيس",
    "companionOrbit": "الموقع مأخوذ من مداره حول A",
    "inferred": "موضع محسوب بالمدار انطلاقًا من عناصر عمرها {n} {unit}",
    "inferredBefore": "موضع محسوب رجوعًا {n} {unit} قبل تاريخ عناصره المدارية",
    "noPositionForDate": "لا يُرسم موضع لهذا التاريخ",
    "inferredUnknownAge": "موضع محسوب بالمدار انطلاقًا من عناصر مجهولة العمر",
    "inferredNoElements": "موضع محسوب وليس مقيسًا",
    "basisTheory": "موضع محسوب من مداره",
    "basisComputed": "موضع محسوب",
    "basisFitted": "موضع محسوب من مداره المُوفَّق",
    "basisHorizons": "موضع من NASA JPL Horizons",
    "basisLanding": "في موقع هبوطه المنشور",
    "basisCoordinates": "عند إحداثياته المنشورة",
    "basisCatalogue": "موضع من الفهرس",
    "stormAdvisory": "مركزها في نشرة {time} UTC، {ago}؛ والعاصفة تتحرك، فقد تحركت منذئذ",
    "stormAdvisoryDated": "مركزها في نشرة {time} UTC ليوم {date}، {ago}؛ والعاصفة تتحرك، فقد تحركت منذئذ",
    "illustrative": "مرسوم ليُظهر وجهته؛ والمسار الحقيقي غير منشور",
    "placeIllustrative": "مداره الحقيقي، من فهرس CelesTrak، عند مكان مختلق عليه؛ وليست لدينا عناصر حالية له",
    "sample": "بيانات عينة مرفقة، وليست موضعًا مباشرًا",
    "provisional": "ليس في الفهرس العام بعد — هذه عناصر المشغّل نفسه، منشورة عبر CelesTrak؛ ويأتي رقم دائم حين يدرجه Space-Track",
    "unknown": "لا نستطيع القول كيف حُسب هذا الموضع",
    "unplaced": "لا أحد يعرف أين هذا، فلا شيء مرسوم له",
    "shower": "اتجاه في السماء: وسيط الحلول المنشورة للاتحاد الفلكي الدولي (IAU) لهذه الزخة",
    "noPlace": "لا مكان مرسوم له: فالجرم الذي هو عليه ليس عالمًا في هذا التطبيق",
    "approxPlace": "موضوع من إحداثيات منشورة، بدقة نحو {n} درجة",
    "inferredArc": "آخر مرة رآه فيها أحد كانت {date}، و{caveat}",
    "precisionSplit": "{anchorName} مقيس بدقة {anchorM} م؛ وهذا {how} وموضوع بدقة {objectM} م",
    "precisionSplitUnknown": "{anchorName} مقيس بدقة {anchorM} م؛ أما هذا الجرم نفسه فلم يُمسح قط",
    "precisionSplitHowOnly": "{anchorName} مقيس بدقة {anchorM} م؛ وهذا الجرم {how}، ولم ينشر أحد مدى دقة ذلك",
    "precisionOwn": "محدد الموقع بدقة {objectM} م، {how}",
    "aboard": "هذا هو موضع {carrier} نفسه، لأن الجرم مثبّت بمسامير على سطحه الخارجي ويذهب حيث يذهب",
    "how": {
      "surveyed": "مُسح من المدار",
      "photogrammetric": "وُجد في صور فوتوغرافية",
      "orbital_imaging": "وُجد في صور مدارية",
      "unsurveyed": "لم يُمسح قط",
      "map_reference": "مأخوذ من خريطة"
    },
    "hourWord": "ساعة",
    "hoursWord": "ساعتان|ساعات|ساعة|ساعة",
    "dayWord": "يوم",
    "daysWord": "يومان|أيام|يومًا|يوم",
    "minuteWord": "دقيقة",
    "minutesWord": "دقيقتان|دقائق|دقيقة|دقيقة",
    "yearWord": "سنة",
    "yearsWord": "سنتان|سنوات|سنة|سنة"
  },
  "unplaced": {
    "why": "{whyUnknown}",
    "noDistanceRow": "غير مقيس: ليس في الفهرس اختلاف منظر له",
    "iauApproved": "{name}، اعتُمد في {date}"
  },
  "earthEvent": {
    "kinds": {
      "wildfire": "حريق",
      "volcano": "بركان ثائر",
      "iceberg": "جبل جليدي"
    },
    "rows": {
      "kind": "ما هو",
      "reported": "آخر بلاغ",
      "since": "ثائر منذ",
      "first": "أول بلاغ",
      "size": "المساحة",
      "where": "أين",
      "by": "أبلغ عنه"
    },
    "sizeValue": "{n} كم²",
    "sizeSmall": "أقل من 1 كم²",
    "by": "{agencies}، عبر NASA EONET",
    "sky": "هو على الأرض. ومن المدار الحريق عمود دخان، والبركان عمود رماد، والجبل الجليدي لوح أبيض على ماء داكن.",
    "drawn": "مرسوم علامة عند آخر مكان أُبلغ عنه؛ وامتداده على الأرض غير مرسوم",
    "honesty": "نقطة واحدة من NASA EONET، أُبلغ عنها آخر مرة في {date} وقُرئت {read}. للنظر، وليست سجلًا رسميًا لمكان الحدث أو زمنه."
  },
  "deepFacts": {
    "methodRow": "قُدِّر البعد بـ",
    "billionLightYears": "{n} مليار سنة ضوئية",
    "lessThan": "أقل من {v}",
    "moreThan": "أكثر من {v}",
    "methods": {
      "parallax": "اختلاف المنظر: انزياح نجمه أمام السماء البعيدة",
      "eclipsing-binary": "ثنائيات كاسفة من النجوم فيه",
      "cepheid": "نجوم متغيرة من نوع القيفاويات فيه",
      "TRGB": "أسطع العمالقة الحمر فيه",
      "standard-candle": "نجوم أو انفجارات معروفة السطوع",
      "redshift": "انزياحه نحو الأحمر، عبر نموذج كوني",
      "kinematic": "سرعة حركته مع دوران المجرة",
      "assumed-member-of-parent": "لا طريقة خاصة به: وُضع على بعد مجرته"
    },
    "drawnTag": {
      "reconstruction": "· معاد بناؤه",
      "model": "· نموذج",
      "photograph": "· صورة",
      "catalogue": "· فهرس",
      "illustration": "· رسم توضيحي"
    },
    "drawnWords": {
      "reconstruction": "إعادة بناء ثلاثية الأبعاد من دراسة منشورة",
      "model": "نموذج لنوعه، وليس نجومه هو",
      "photograph": "صورة فوتوغرافية حقيقية، من جانبنا",
      "catalogue": "مواضع الفهرس",
      "illustration": "وهج وعلامة توضيحيان لنوعه"
    },
    "drawnLine": "المرسوم: {drawn}.",
    "drawnJoin": "؛ وفي غير ذلك، ",
    "records": {
      "dso-milky-way": {
        "drawn": "رسم توضيحي مبني على قياسات",
        "split": "مقيس: النجوم ضمن بضعة آلاف من السنوات الضوئية (Gaia)، وزاوية القضيب، والاتجاهات على امتداد الأذرع والأذرع الأقرب (Reid et al. 2019). مستنتج: الجانب البعيد وراء المركز، تحجبه الغيوم الغبارية؛ وأذرعه هي الأذرع القريبة مُدارة إلى هناك. تُرسم أربعة تيارات نجمية (القوس، أورفان-تشيناب، GD-1، بالومار 5) اعتمادًا على مكتبة galstreams‏ (Mateu 2023): موضع كل منها في السماء مقيس، وكذلك بُعده باستثناء GD-1 الذي افتُرض بُعده؛ وشريط النجوم حول كل خط توضيحي فحسب."
      },
      "dso-local-bubble": {
        "drawn": "نقاط غبار مأخوذة عيّنةً من خريطة مقيسة",
        "split": "مقيس: أين الغبار وما كثافته، في خلايا من 8 فرسخ فلكي، من ضوء نجوم Gaia (إيدنهوفر وآخرون، 2024)، ومعه التجويف حول الشمس: لا غبار ضمن 40 فرسخًا فلكيًا وجدار على بُعد 170 فرسخًا في المتوسط، بسُمك نحو 35 (أونيل وآخرون، 2024). مُنمذج: كل نقطة سحبٌ عشوائي من تلك الكثافة، لا حبّة ولا سحابة، والغبار لا يخفّت بعدُ النجوم التي خلفه. توضيحي: اللون الدافئ، لأن الغبار معتم أمام النجوم. غير مقيس هنا: الغاز داخل التجويف وعمره وكيف تكوّن. لا تذكر الورقة مركزًا؛ وهذا السجل يقف في الوسط الذي تُظهره النقاط، بدقة نحو 10 فرسخ. لم يراجعه فلكي بعد."
      }
    }
  },
  "truth": {
    "label": "كيف نعرف",
    "hints": {
      "measured": "مقيس",
      "inferred": "منمذج",
      "illustrative": "توضيحي",
      "sample": "عينة",
      "unknown": "غير معروف",
      "unplaced": "بلا مكان",
      "reconstruction": "معاد بناؤه",
      "model": "نموذجي لنوعه",
      "photograph": "صورة فوتوغرافية",
      "catalogue": "فهرس",
      "illustration": "توضيحي",
      "placeElements": "مُستكمل من عناصر المدار",
      "placeTheory": "محسوب من مداره",
      "placeComputed": "محسوب",
      "placeFitted": "محسوب من مداره المُوفَّق",
      "placeHorizons": "NASA JPL Horizons",
      "placeLanding": "موقع الهبوط المنشور",
      "placeCoordinates": "الإحداثيات المنشورة",
      "placeCatalogue": "من الفهرس",
      "placeDirection": "اتجاه في السماء"
    },
    "placeWord": "المكان: {word}",
    "pictureWord": "الصورة: {word}",
    "loading": "نفتح دليل الرموز.",
    "failed": "لم يُحمَّل دليل الرموز. والسطر أدناه يقوله باختصار."
  },
  "weatherStorms": {
    "turning": {
      "jupiter": "من قرب، تدور دوامات صغيرة حيث تتقاطع الرياح المقيسة بسرعات مختلفة وفي أعقاب البقعة الحمراء العظمى، ويدور البيضاوي BA وثلاثة بيضاويات بيضاء. مكان التقاطع مقيس؛ وكل دوامة مولَّدة، أدق من الخريطة: توضيحية."
    },
    "poles": {
      "jupiter": "الأعاصير حول كل قطب منمذجة من رصد Juno في 2017، ثمانية حول قطب الشمال وخمسة في الجنوب: إعادة بناء، وليست صورة فوتوغرافية. والغطاء الأغمق في الفجوات توضيحي."
    }
  },
  "weatherDetail": "على مسافة أقرب مما تحتمل الخريطة من حدّة، يُولَّد نسيج سحابي رفيع مخطّط ليحمل الصورة: يتحرك مع الرياح المقيسة ويحتفظ بألوان الخريطة نفسها، وليس فيه خط واحد من سحابة حقيقية. توضيحي.",
  "weatherVortex": {
    "turning": {
      "saturn": "من قرب، يدور إعصار صغير داخل السداسي: عينه بعرض 2 000 كم وجداره يدور بسرعة 150 مترًا في الثانية، كما قاس Cassini في 2012. واللولب المرسوم حوله توضيحي، ولا أحد يرصده الآن."
    },
    "still": {
      "saturn": "من قرب، يقبع إعصار صغير داخل السداسي: عينه بعرض 2 000 كم، كما قاس Cassini في 2012، حين كان جداره يدور بسرعة 150 مترًا في الثانية. واللولب المرسوم حوله توضيحي، ولا أحد يرصده الآن."
    }
  },
  "sunAlive": {
    "prominences": "تقف على حافتها بروزات شمسية عددها {n}، عند المناطق النشطة التي تدرجها NOAA ضمن خمس عشرة درجة من الحافة. الأماكن مقيسة؛ أما الأشكال والارتفاعات والحركة فتوضيحية.",
    "prominencesOne": "يقف على حافتها بروز شمسي واحد، عند منطقة نشطة تدرجها NOAA ضمن خمس عشرة درجة من الحافة. المكان مقيس؛ أما الشكل والارتفاع والحركة فتوضيحية.",
    "flare": "يظهر توهج من الفئة {cls} عند المنطقة {region}: بلغ ذروته عند {time} UTC في {date}، بحسب قائمة أحداث NOAA. وقته وفئته ومنطقته وخفوته مقيسة؛ أما سطوعه المرسوم فتوضيحي.",
    "cme": "انقذاف كتلي إكليلي غادر عند {time} UTC في {date} بسرعة {speed} كم/ث يُرسم كما يُظهره الكوروناغراف: حلقة ساطعة تتحرك إلى الخارج، وتجويف أغمق خلفها ونواة ساطعة. بدايته واتجاهه وعرضه وسرعته من فهرس DONKI لدى NASA؛ والسحابة تحتفظ بتلك السرعة، وهذا ما لا تفعله الحقيقية، ومظهرها توضيحي."
  },
  "starSystem": {
    "zoneLabel": "النطاق الصالح للحياة، محسوب",
    "orbitOf": {
      "mercury": "مدار عطارد، للمقارنة بالمقياس",
      "earth": "مدار الأرض، للمقارنة بالمقياس",
      "jupiter": "مدار المشتري، للمقارنة بالمقياس",
      "neptune": "مدار نبتون، للمقارنة بالمقياس"
    },
    "rows": {
      "known": "ما هو معروف",
      "orbit": "البعد عن نجمها",
      "temperature": "درجة الحرارة، محسوبة",
      "zone": "النطاق الصالح للحياة، محسوب",
      "starTemperature": "درجة حرارة السطح",
      "starWidth": "القطر",
      "starGlow": "الوهج",
      "planetMark": "الرسم",
      "orbitAroundA": "المدار حول A",
      "starMass": "الكتلة",
      "planets": "الكواكب المرسومة",
      "stars": "النجوم في المنظومة",
      "companion": "الشمس الثانية"
    },
    "unseen": "لم ير أحد سطحه.",
    "measuredOne": "قِيس {what}.",
    "measuredMany": "قِيس {what}.",
    "estimatedOne": "قُدِّر {what}.",
    "estimatedMany": "قُدِّر {what}.",
    "unmeasuredOne": "لم يُقَس {what}.",
    "and": " و",
    "what": {
      "size": "الحجم",
      "year": "السنة",
      "mass": "الكتلة",
      "least": "أدنى كتلة ممكنة"
    },
    "au": "{n} و.ف",
    "auComputed": "{n} و.ف، محسوبة من سنته وكتلة نجمه",
    "auYearComputed": "{n} و.ف؛ وسنته، نحو {y} سنة، محسوبة من ذلك ومن كتلة نجمه",
    "earthsEstimated": "{n}× عرض الأرض، تقدير الأرشيف من كتلته",
    "massEstimated": "{n}× الأرض، تقدير الأرشيف من حجمه",
    "massLeast": "على الأقل {n}× الأرض",
    "massLimit": "أقل من {n}× الأرض: حد أعلى وليس قياسًا",
    "massLimitKnown": "كتلته معروفة كحد أعلى فقط.",
    "sizeDefault": "غير مقيس: مرسوم بحجم الأرض",
    "temperature": "{k} K ({c} °م)، إن عكس {pct} % من ضوئه كما تفعل الأرض",
    "zone": {
      "inside": "داخله",
      "edge": "عند حافته: داخل الحدود الأوسع فقط",
      "hotter": "أقرب إلى النجم منه",
      "colder": "أبعد عن النجم منه"
    },
    "zoneNone": {
      "too-hot": "غير محسوب: الصيغة لا تشمل نجمًا بهذه الحرارة",
      "too-cool": "غير محسوب: الصيغة لا تشمل نجمًا بهذه البرودة",
      "no-temperature": "غير محسوب: درجة حرارة النجم غير مقيسة",
      "no-luminosity": "غير محسوب: سطوع النجم غير مقيس",
      "twoStars": "غير محسوب: يدور حول نجمين والفهرس يصف واحدًا"
    },
    "zoneRange": "من {a} إلى {b} و.ف من النجم (Kopparapu et al. 2014)",
    "overlay": {
      "title": "ضعها فوق الخريطة",
      "zone": "النطاق الصالح للحياة",
      "orbits": "مدارات كواكبنا",
      "zoneTitle": "حيث يمكن للماء السائل أن يدوم على سطح كوكب، محسوب من حرارة النجم وسطوعه",
      "orbitsTitle": "مدارات كواكب مجموعتنا الشمسية، مرسومة حول هذا النجم للمقارنة بالمقياس",
      "note": {
        "none": "لا شيء موضوع فوق المنظومة.",
        "zone": "الشريط الأخضر هو النطاق الصالح للحياة، محسوب (Kopparapu et al. 2014)، وليس مرصودًا.",
        "orbits": "الحلقات المتقطعة مدارات من مجموعتنا الشمسية، للمقارنة بالمقياس. ولا شيء هنا يتبعها.",
        "both": "الشريط الأخضر هو النطاق الصالح للحياة، محسوب؛ والحلقات المتقطعة مدارات كواكبنا، للمقارنة بالمقياس."
      }
    },
    "kelvin": "{n} K",
    "notMeasured": "غير مقيس",
    "starPoint": "غير مقيس: مرسوم نقطة ضوء",
    "starWhite": "غير مقيس: مرسوم أبيض",
    "starGlowValue": "مرسوم أعرض من النجم، بلونه، ليُرى من بعيد",
    "planetMarkValue": "قرصه بحجمه الحقيقي؛ ومن بعيد تدل نقطة على موضعه",
    "orbitAroundAValue": "كل {days} يومًا، على بعد {a} وحدة فلكية في المتوسط، اللامركزية {e}",
    "companionSee": "خافت جدًا على العين، وقريب جدًا من نجمه الآخر بحيث لا يفصل بينهما أي مقراب منفرد؛ يُعرف الزوج من كسوفاتهما.",
    "starsOne": "في الفهرس: {n}؛ والمرسوم واحد",
    "starsBoth": "اثنان، كلاهما مرسوم",
    "companionValue": "عرضها {width}، وكتلتها {mass}، و{k} K{derived}",
    "companionDerived": " (قيمة نموذج؛ ولونها توضيحي)",
    "zoneBoth": "من {a} إلى {b} و.ف، مع جمع ضوء الشمسين",
    "pairLine": "تدور الشمسان إحداهما حول الأخرى كل {days} يوم، وتبعد إحداهما عن الأخرى {a} و.ف في المتوسط، على المدار الذي قاسته الأوراق العلمية؛ والكوكب يدور حولهما معًا. مواضعهما محسوبة من ذلك المدار؛ والمستوى الذي تُرسمان فيه، وهو مستوى الكواكب، هو الذي يستخدمه منظر السماء.",
    "line": "الأحجام والسنوات من NASA Exoplanet Archive، قُرئت في {date}. تُرسم المدارات دوائر{computed}؛ والألوان{phase} وميل المدارات توضيحية{defaults}.",
    "lineComputed": "، وحُسب مقياس {n} منها من السنة وكتلة النجم",
    "lineDefaults": "؛ والكوكب الذي لا حجم مقيسًا له يُرسم بحجم الأرض"
  },
  "shells": {
    "radio": "بلغ البث الراديوي من الأرض مسافة {n} سنة ضوئية"
  },
  "groundDoor": {
    "stand": "قف هنا",
    "drive": "قف هنا وقُد",
    "standTitle": "قف على الأرض المقيسة في {name}",
    "driveTitle": "قف على الأرض المقيسة في {name} وقُد المركبة الجوّالة",
    "noDrive": "لا يمكن قيادة هذه المركبة هنا: أرضها لم تُقَس في التطبيق بعد. يمكن قيادة Curiosity وPerseverance وZhurong وOpportunity من بطاقاتها."
  },
  "flood": {
    "on": "أضئه",
    "off": "الضوء الحقيقي",
    "title": "أضئ النموذج بالتساوي ليُرى في الظل. وهذا ليس الضوء الحقيقي.",
    "note": "مصباحنا، وليس الضوء الحقيقي."
  },
  "night": {
    "line": "الوقت ليل في هذا الموقع: الشمس تحت الأفق بـ {deg}° وتشرق {when}.",
    "unknown": "لاحقًا",
    "earthshine": "وحتى ذلك الحين يضيء السطحَ ضوءُ الأرض، أي ضوء كوكب الأرض نفسه، مرسومًا أسطع بـ {n} مرة مما تلتقطه آلة تصوير، نحو ما تراه عين اعتادت الظلام.",
    "earthshinePlain": "وحتى ذلك الحين يضيء السطحَ ضوءُ الأرض، أي ضوء كوكب الأرض نفسه.",
    "farSide": "الأرض تحت أفق هذا الموقع، فلا يصله ضوء الأرض: الليل مظلم.",
    "go": "إلى الشروق",
    "goTitle": "نقل الساعة إلى الشروق التالي في هذا الموقع",
    "short": "الوقت ليل في هذا الموقع: تشرق الشمس {when}.",
    "shortUnknown": "الوقت ليل في هذا الموقع: الشمس تحت الأفق."
  },
  "inShadow": {
    "line": "في ظل {planet} حتى {time} بتوقيتك ({when}): {planet} يحجب الشمس، فيبقى {name} مظلمًا.",
    "lineLong": "في ظل {planet}: {planet} يحجب الشمس، فيبقى {name} مظلمًا.",
    "short": "مظلم: في ظل {planet} حتى {time} بتوقيتك.",
    "shortLong": "مظلم: في ظل {planet}."
  },
  "modelCredits": {
    "line": "النموذج: {credit} · {licence}",
    "sources": "صور وصفحات مفتوحة رُسم انطلاقًا منها أو قورن بها:",
  },
  "frame": {
    "label": "الدوران معه",
    "title": "عند الضغط، تدور الكاميرا مع هذا العالم فتبقى الأرض نفسها في المشهد. ومن دون ضغط، تبقى الكاميرا ثابتة بالنسبة إلى النجوم."
  },
  "ephemeris": {
    "drawn": "مرسوم من JPL Horizons بالاستكمال: ضمن نحو {km} كم من مسار JPL نفسه.",
    "note": "تحتفظ الخريطة بمساره في ذلك اليوم، من JPL Horizons، بدقة نحو {km} كم.",
    "noteLate": "يبدأ مساره لدى JPL بعد {n} دقيقة من هذه اللحظة، وتذهب الساعة إلى هناك. بدقة نحو {km} كم.",
    "noteDay": "تذكر صفحة NASA اليوم. تذهب الساعة إلى {time} UTC، أقرب مرور في مسار JPL ذلك اليوم، بدقة نحو {km} كم.",
    "failed": "لم يُحمَّل مساره لذلك اليوم، فتبقى الساعة حيث هي. اخترْه مجددًا لتعيد المحاولة.",
    "span": "يمتد مسار JPL له من {from} إلى {to}.",
    "before": "الساعة قبل ذلك، فلا موضع له في الخريطة.",
    "after": "الساعة بعد ذلك، فلا موضع له في الخريطة.",
    "go": "اذهب إلى أقرب تاريخ متاح",
    "goBefore": "انقل الساعة إلى {date}، حيث يبدأ مسار JPL له",
    "goAfter": "انقل الساعة إلى {date}، حيث ينتهي مسار JPL له"
  },
  "offline": {
    "updateReady": "نسخة أحدث جاهزة",
    "reload": "أعد التحميل"
  },
  "keepTrip": {
    "keep": "احفظ دون اتصال",
    "keepTitle": "احفظ صوت هذه الرحلة ونماذجها وخرائطها على هذا الجهاز لتعمل بلا اتصال",
    "keeping": "نحفظ {done} من {total}",
    "kept": "محفوظة دون اتصال",
    "keptTitle": "محفوظة على هذا الجهاز. اضغط لجلبها من جديد.",
    "keptNote": "الملفات: {n}، {size}، محفوظة على هذا الجهاز. البيانات المباشرة (الطقس والعواصف والأقمار الاصطناعية) لا تُحفظ.",
    "again": "حاول مجددًا",
    "failedNote": "حُفظ {done} من أصل {total}. تحقق من الاتصال وحاول مجددًا."
  },
  "autopilot": {
    "mark": "spaceradar.ai",
    "gateTitle": "اضغط أي مفتاح لتبدأ بالصوت",
    "gateTitleTouch": "المس الشاشة لتبدأ بالصوت",
    "gateNote": "إن لم يكن أحد هنا، يبدأ صامتًا، مع ترجمة مكتوبة، بعد {n} ثانية.",
    "upNext": "الرحلة التالية",
    "shape": "محطات: {n} · {m} د",
    "take": "امسك بالتحكم",
    "takeTitle": "أوقف الرحلات وحرّك الخريطة بنفسك"
  },
  "drift": {
    "name": "انجراف",
    "pause": "إيقاف مؤقت (Space)",
    "resume": "تابع (Space)",
    "next": "المكان التالي (N)",
    "options": "خيارات",
    "optionsTitle": "ما تسافر عبره، وما يُعرض، والإيقاع",
    "leave": "أوقف الانجراف (Escape)",
    "through": "سافر عبر",
    "cats": {
      "craft": "مركبات فضائية",
      "worlds": "عوالم",
      "small": "أجرام صغيرة",
      "stars": "نجوم",
      "deep": "الفضاء العميق"
    },
    "show": "اعرض",
    "real": "نماذج حقيقية",
    "realTitle": "فقط ما له نموذج أو خريطة أو صورة حقيقية",
    "names": "الأسماء",
    "namesTitle": "الاسم والأرقام بجانب كل مكان",
    "bare": "الفضاء فقط",
    "bareTitle": "لا شيء سوى السماء وما فيها: بلا أسماء ولا علامات ولا خطوط ولا لوحات",
    "pace": "الإيقاع",
    "paces": {
      "calm": "هادئ",
      "steady": "ثابت",
      "brisk": "سريع"
    },
    "hint": "انجراف. اسحب الخريطة لتمسك بالتحكم",
    "nothing": "لا شيء للانجراف عبره بهذه الخيارات",
    "notFromGround": "يبدأ الانجراف من الفضاء، لا من الأرض"
  },
  "tour": {
    "label": "الجولة",
    "micro": "جولة",
    "count": "{n} / {of}",
    "next": "التالي",
    "nextTitle": "الخطوة التالية (N)",
    "done": "تم",
    "doneTitle": "أنهِ الجولة",
    "skip": "تخطَّ",
    "skipTitle": "غادر الجولة (Escape)",
    "voice": "القراءة",
    "voiceTitle": "اقرأ كل خطوة بصوت عالٍ، بصوت اصطناعي",
    "waited": "ألقِ نظرة، ثم تابع.",
    "invite": "أول مرة هنا: ابدأ الجولة",
    "inviteTitle": "ثماني خطوات حول الخريطة"
  },
  "undo": {
    "moved": "تم الانتقال إلى {name}",
    "movedNowhere": "تحرك العرض",
    "night": "ليل في {name}: العرض الواسع",
    "back": "العودة إلى حيث كنت",
    "done": "تمت العودة إلى حيث كنت"
  },
  "searchRows": {
    "kinds": {
      "sun": "نجم",
      "planet": "كوكب",
      "moon": "قمر",
      "station": "محطة فضائية",
      "satellite": "قمر اصطناعي",
      "telescope": "تلسكوب فضائي",
      "probe": "مركبة فضائية",
      "rocket": "صاروخ",
      "launch": "إطلاق",
      "debris": "حطام",
      "asteroid": "كويكب",
      "comet": "مذنب",
      "site": "مكان",
      "landing": "موقع هبوط",
      "star": "نجم",
      "exoplanet": "كوكب خارجي",
      "dso": "جرم من الفضاء العميق",
      "storm": "إعصار مداري",
      "oddity": "غرابة",
      "earthevent": "حدث على الأرض",
      "blackhole": "ثقب أسود",
      "pulsar": "نجم نابض",
      "magnetar": "مغناطار",
      "quasar": "كوازار",
      "galaxy": "مجرة",
      "cluster": "عنقود مجرات",
      "browndwarf": "قزم بني",
      "whitedwarf": "قزم أبيض"
    },
    "upNow": "فوق الأفق الآن، {compass}",
    "lowNow": "منخفض نحو {compass} الآن",
    "downNow": "تحت أفقك الآن",
    "trip": "رحلة",
    "starPattern": "كوكبة من النجوم",
    "asterism": "شكل نجمي في {name}",
    "fleet": "كوكبة أقمار صناعية · اضغط لإضاءتها على الكرة",
    "mission": "مهمة",
    "eventName": "{mission}: {title}",
    "event": "حدث في مهمة · {date}",
    "eventNoDate": "حدث في مهمة",
    "group": "مجموعة أقمار · على الخريطة: {n} · اضغط لعرضها",
    "nearMe": "قربي الليلة",
    "nearMeSub": "ما هو فوق سمائك"
  },
  "countdown": {
    "go": "الإطلاق مُجاز",
    "tbc": "الوقت قيد التأكيد",
    "tbd": "الوقت لم يُحسم",
    "hold": "معلّق: العدّ متوقف",
    "inFlight": "في الطيران",
    "success": "أُطلق",
    "deployed": "نُشرت الحمولة",
    "failure": "فشل الإطلاق",
    "partial": "فشل جزئي",
    "byPlan": "بحسب الخطة. لا جديد",
    "byPlanClimbing": "بحسب الخطة، صاعد. لا جديد",
    "age": "قُرئ {age}"
  },
  "today": {
    "title": "اليوم",
    "moonTitle": "القمر {phase}",
    "moonLine": "{pct} % مضاء · {next} في {date}",
    "moonNext": [
      "المحاق",
      "التربيع الأول",
      "البدر",
      "التربيع الأخير"
    ],
    "approachLine": "{value} · {detail}",
    "launchedKicker": "آخر 30 يومًا",
    "launched": "أجرام جديدة في المدار: {n}",
    "launchedLine": "الأحدث: {name}",
    "debris": "الحطام بالأرقام",
    "debrisClose": "أغلق عرض الحطام",
    "debrisTitle": "يعدّ كل ما يُتتبع في المدار. يقرأ الفهرس كله، نحو 1.5 ميغابايت"
  },
  "sentence": {
    "one": "{a}.",
    "two": "{a}، و{b}.",
    "title": "من {sources}. اضغط للذهاب إلى هناك",
    "names": {
      "sat-25544": "محطة الفضاء الدولية",
      "sat-48274": "Tiangong"
    },
    "pass": "{name} يمر فوقك {when}",
    "launch": "موعد إطلاق {name} {when}",
    "showerToday": "ذروة {name} اليوم",
    "showerTomorrow": "ذروة {name} غدًا",
    "moonName": "القمر",
    "moonPhases": [
      "المحاق",
      "",
      "البدر",
      ""
    ],
    "moonToday": "القمر اليوم في طور {phase}",
    "moonOne": "القمر على بعد يوم واحد من {phase}",
    "moonDays": "القمر على بعد {n} يوم من {phase}",
    "moonLit": "القمر مضاء بنسبة {pct} %",
    "crew": "عدد الأشخاص في المدار الآن {n}",
    "crewOne": "شخص واحد في المدار الآن",
    "storms": "عدد العواصف الدائرة {n}",
    "stormOne": "عاصفة واحدة تدور",
    "approach": "{name} يمر قرب الأرض {when}",
    "launched": "بلغ المدار {n} من الأجرام الجديدة في 30 يومًا",
    "dateToday": "اليوم هو {date}",
    "dateClock": "الساعة مضبوطة على {date}",
    "sources": {
      "pass": "عناصر CelesTrak",
      "launch": "Launch Library 2",
      "shower": "تقويم IMO للزخات",
      "moon": "Astronomy Engine",
      "crew": "Launch Library 2",
      "storms": "GDACS",
      "approach": "NASA JPL",
      "launched": "CelesTrak",
      "clock": "ساعة جهازك"
    }
  },
  "wonder": {
    "kicker": "عجيبة اليوم",
    "label": "عجيبة اليوم: {title}"
  },
  "story": {
    "kicker": "قصة هذا الأسبوع · الأسبوع {week}",
    "label": "قصة هذا الأسبوع: {title}",
    "ruleTitle": "كيف حُسب: {rule}",
    "lowest": {
      "title": "الأدنى في فهرسنا: {name}",
      "line": "لا يرتفع فوق {apogee} كم، وينزل إلى {perigee} كم، ودورة في {min} د.",
      "rule": "أدنى أعلى نقطة بين {n} من مجموعات العناصر التي يقل عمرها عن 7 أيام"
    },
    "farthest": {
      "title": "الأبعد في فهرسنا: {name}",
      "line": "يبتعد إلى {apogee} كم، ويعود إلى {perigee} كم، ودورة واحدة في {lap}.",
      "hours": "{n} ساعة",
      "days": "{n} يوم",
      "rule": "أعلى نقطة بين {n} من مجموعات العناصر التي يقل عمرها عن 7 أيام"
    },
    "busiest": {
      "title": "أزحم ارتفاع لدينا: من {lo} إلى {hi} كم",
      "line": "{n} من أصل {total} من الأجرام التي نحتفظ بها تطير هناك: {pct} من كل 100.",
      "rule": "أكثر نطاق عرضه {band} كم من متوسط الارتفاع ازدحامًا بين {n} من المجموعات التي يقل عمرها عن 7 أيام"
    },
    "oldest": {
      "title": "أقدم إطلاق في فهرسنا: {name}",
      "line": "أُطلق عام {year}، ومضت عليه {years} سنة في الأعلى، ودورة في {min} د.",
      "rule": "أقدم سنة إطلاق بين {n} من مجموعات العناصر التي يقل عمرها عن 7 أيام"
    }
  },
  "happened": {
    "flown": "انطلق {age}",
    "lost": "فشل الإطلاق {age}"
  },
  "passport": {
    "title": "جواز السفر",
    "openTitle": "أين ذهبت، محفوظ في هذا المتصفح فقط",
    "summary": "{places} · الرحلات: {n} من {total}",
    "places": "أماكن: {n}",
    "placeOne": "{n} مكان",
    "kept": "محفوظ في هذا المتصفح فقط، ولا يُرسل أبدًا.",
    "notKept": "هذا المتصفح لا يحفظ شيئًا، فلا شيء هنا.",
    "placesTitle": "أماكن فتحتها",
    "tripsTitle": "رحلات أنهيتها",
    "outOf": "{n} من {total}",
    "barLabel": "الرحلات المنتهية: {n} من {total}",
    "placeTitle": "اذهب إلى {name}",
    "noPlaces": "لا أماكن بعد. افتح واحدًا على الخريطة.",
    "noTrips": "لم تنتهِ أي رحلة بعد.",
    "seenTitle": "رأيته بعينيك",
    "noSeen": "لم يوضع شيء بعد. في البطاقة زر «رأيته».",
    "seenIt": "رأيته",
    "toolsLabel": "المزيد لهذا الجرم",
    "seenOn": "رُئي {date}",
    "seenTitleOff": "ضع علامة حين تراه بعينيك",
    "seenTitleOn": "موضوع عليه علامة أنه رُئي. اضغط لسحب العلامة",
    "seenNotKept": "هذا المتصفح لا يحفظ شيئًا، فلن تبقى العلامة",
    "remind": "ذكّرني",
    "remindTitle": "ينزّل ملف تقويم فيه تذكير: {title}",
    "forget": "انسني",
    "forgetConfirm": "نعم، انسني",
    "forgetTitle": "يمسح من هنا جواز السفر والقلوب والنتائج ومسارات التعلّم واختيار الصوت",
    "forgotten": "تم النسيان. هذا المتصفح لا يحمل شيئًا الآن.",
    "stamp": "الرحلة {n} من {total} · {date}",
    "stampPlaces": "فُتح حتى الآن: {places}",
    "resume": "تابع من المحطة {n}"
  },
  "kept": {
    "title": "ما يحتفظ به هذا الموقع على جهازك",
    "lines": [
      "جواز سفرك: الأماكن المفتوحة، والرحلات المنتهية، وما وضعت عليه علامة أنك رأيته.",
      "قلوبك: ما تحتفظ به في المفضّلة.",
      "نتيجتك في الأسئلة الثلاثة لكل رحلة، وخطوات مسارات التعلّم التي علّمتها كمنجَزة.",
      "اختيارك للصوت والقراءة، وكيف تركت اللوحات.",
      "نسخة من آخر ما قرأه من بيانات، لتفتح الخريطة دون اتصال.",
      "حين تعمل شاشة وحدها، سجل قصير لرحلاتها، لعلامة التبويب هذه فقط."
    ],
    "place": "يُقرَّب مكانك إلى عُشر درجة ولا يُحتفظ به إلا ما دامت هذه الصفحة مفتوحة.",
    "none": "لا يُرسل شيء من هذا إلى أي مكان. لا تحتاج الخريطة إلى حساب، ولا تعمل التحليلات إلا إذا وافقت. «انسني»، في جواز السفر، تمسح جواز السفر والقلوب والنتائج وعلامات مسارات التعلّم واختيار الصوت."
  },
  "buildInfo": {
    "line": "بُني من {sha}، {date}",
    "title": "الإيداع الذي بُني منه هذا الموقع، على GitHub",
    "href": "https://github.com/Sara-Managed-Projects/space-radar/commit/{sha}"
  },
  "realLook": {
    "title": "هل هكذا يبدو الفضاء؟",
    "lead": "أماكن الأشياء وكيف تتحرك مقيسة أو محسوبة. أما مظهرها فيأتي من ثلاثة أنواع من الصور.",
    "kinds": [
      [
        "نموذج ثلاثي الأبعاد",
        "السدم والمجرات نماذج ثلاثية الأبعاد مبنية من قياسات منشورة، وضوؤها مأخوذ من صور التلسكوبات (تعريضات طويلة)؛ وما لا نموذج له بعد وهج ناعم بحجمه. وبالعين يكون الغاز نفسه وهجًا رماديًا خافتًا. وقد تعرض البطاقة الصورة الفوتوغرافية بجانب نموذجها."
      ],
      [
        "خريطة على نموذج",
        "الكواكب والأقمار كرات ترتدي خرائط صُنعت من صور المركبات الفضائية، وبعضها نعّمه فنان. والمركبات الفضائية نماذج ثلاثية الأبعاد: ملفات NASA المنشورة حيث توجد، ونماذج بنيناها بأنفسنا من قياسات وصور منشورة. وكل بطاقة تذكر أيّهما. والضوء عليها محسوب للحظة المعروضة."
      ],
      [
        "تصور فني",
        "لم ير أحد سطح كوكب يدور حول نجم آخر. وهذه الوجوه متخيلة من حجم ودرجة حرارة مقيسين، وبطاقاتها تقول ذلك."
      ]
    ],
    "foot": "تُغيَّر الأحجام والمسافات أحيانًا ليُرى الشيء أصلًا. وحيث يحدث ذلك، تقول البطاقة أو الصورة."
  },
  "debris": {
    "title": "الحطام في المدار",
    "reading": "نقرأ الفهرس، نحو 1.5 ميغابايت",
    "failed": "تعذرت قراءة الفهرس.",
    "retry": "حاول مجددًا",
    "empty": "لا يدرج الفهرس شيئًا في المدار.",
    "lead": "{gone} من أصل {total} من الأشياء المتتبَّعة في المدار لم تعد تعمل.",
    "kinds": {
      "debris": "قطع حطام",
      "rocket": "أجسام صواريخ مستهلكة",
      "dead": "أقمار اصطناعية ميتة",
      "working": "أقمار اصطناعية عاملة"
    },
    "bandsTitle": "بحسب الارتفاع",
    "bands": {
      "low": "أقل من 600 كم",
      "crowded": "600 إلى 1 000 كم",
      "upper": "1 000 إلى 2 000 كم",
      "medium": "2 000 إلى 34 000 كم",
      "geo": "نحو 36 000 كم",
      "beyond": "ما بعد 37 600 كم",
      "stretched": "مدارات ممتدة"
    },
    "bandAria": "{band}: {total} في المجموع. {debris} حطام، {rocket} أجسام صواريخ، {dead} أقمار ميتة، {working} عاملة.",
    "show": "أظهر على الخريطة",
    "hide": "أخفِ عن الخريطة",
    "showTitle": "كل قطعة حطام وصاروخ مستهلك، ملونة بحسب النوع",
    "drawn": "النقاط: {n}. الرمادي حطام، والأصفر صاروخ مستهلك. كل منها على ارتفاعه وميله الحقيقيين، في مكان مختلق على مداره.",
    "storiesTitle": "من الفهرس",
    "oneObject": "جرم واحد",
    "objects": "{n} جرم",
    "oneLaunch": "إطلاق واحد",
    "launches": "{n} إطلاق",
    "oneThing": "شيء واحد",
    "things": "{n} شيء",
    "storyLaunched": "انضم إلى الفهرس {objects} من {launches} في الأسبوع المنتهي في {date}.",
    "storyCameDown": "عاد {things} إلى الأرض في ذلك الأسبوع.",
    "storyCameDownBiggest": "عاد {things} إلى الأرض في ذلك الأسبوع، وأكبرها {name}.",
    "storyCloud": "أكبر سحابة حطام هي من {name}: {pieces} قطعة ما زالت في المدار.",
    "storyClouds": "أكبر سحب الحطام: {name}، {pieces} قطعة ما زالت في الأعلى؛ ثم {name2}، {pieces2}، و{name3}، {pieces3}.",
    "storyOldest": "أقدم ما زال في المدار هو {name}، أُطلق عام {year}: {years} سنة من الدورات.",
    "untracked": "أصغر من أن يُتتبع، بحسب نموذج ESA: نحو {mid} مليون قطعة بحجم 1 إلى 10 سم و{small} مليون بحجم 1 مم إلى 1 سم، حتى {when}. تقدير، وليس عدًّا.",
    "untrackedSource": "إحصاءات بيئة الفضاء لدى ESA",
    "honesty": "معدود من فهرس CelesTrak كما قُرئ في {date}: ما يستطيع الرادار تتبعه، من نحو 10 سم عرضًا. والقطع الأصغر أكثر عددًا بكثير وليست في أي فهرس. أما موضع النقطة على مدارها فتوضيحي.",
    "drawnPlaced": "النقاط: {n}. الرمادي حطام، والأصفر صاروخ مستهلك. {placed} منها في المكان الذي تضعها فيه مجموعة عناصرها المدارية؛ و{rest} الأخرى على ارتفاعها وميلها الحقيقيين، في مكان مختلق على المدار.",
    "honestyPlaced": "معدود من فهرس CelesTrak كما قُرئ في {date}: ما يستطيع الرادار تتبعه، من نحو 10 سم عرضًا. والقطع الأصغر أكثر عددًا بكثير وليست في أي فهرس. الأماكن مأخوذة من مجموعات العناصر المدارية لدى CelesTrak في {built}؛ والنقطة التي لا مجموعة عناصر منشورة لها تقع في مكان مختلق على مدارها، وبطاقتها تقول ذلك."
  },
  "klassFar": {
    "dwarf": "كوكب قزم",
    "interstellar": "جرم بين نجمي"
  },
  "moments": {
    "title": "ما الذي جئت من أجله",
    "wonder": {
      "id": "wonder",
      "label": "دهشة",
      "hint": "حلّق وانقر على أي شيء."
    },
    "now": {
      "id": "now",
      "label": "الآن",
      "hint": "ما فوق رأسك في هذه الدقيقة."
    },
    "next": {
      "id": "next",
      "label": "التالي",
      "hint": "ما هو قادم، ومتى."
    }
  },
  "audio": {
    "on": "الصوت: يعمل",
    "off": "الصوت: متوقف",
    "toggleTitle": "الموسيقى والأصوات. متوقفة حتى تشغّلها؛ ويُتذكر ذلك على هذا الجهاز.",
    "mute": "كتم",
    "unmute": "الصوت",
    "muteTitle": "أوقف الموسيقى والأصوات",
    "unmuteTitle": "شغّل الموسيقى والأصوات",
    "panelTitle": "الصوت",
    "panelNote": "موسيقى هادئة للخريطة ورحلاتها. لا شيء يُنزَّل حتى تشغّلها.",
    "creditsLine": "الموسيقى والأصوات: {credits}",
    "narrationCredit": "السرد: صوت اصطناعي، Kokoro-82M (af_heart)، Apache-2.0"
  },
  "dwarfLook": {
    "colour": "مرسوم بالألوان التي يقيسها ضوءه (B−V {bv}، V−R {vr})، وبسطوع ما يعكسه سطحه (ألبيدو {albedo}) على مقياس مضغوط ليظل أغمق هذه العوالم ظاهرًا.",
    "colourRed": "مرسوم بالألوان التي يقيسها ضوءه (B−V {bv}، V−R {vr})، وهو من أكثر ما في المجموعة الشمسية احمرارًا، وبسطوع ما يعكسه سطحه (ألبيدو {albedo}) على مقياس مضغوط ليظل أغمق هذه العوالم ظاهرًا.",
    "shapeEgg": "شكله هو البيضة التي قاسها منحنى ضوئه واحتجاب نجمي عام 2017، {a} × {b} × {c} كم.",
    "shapeMeasured": "شكله هو الذي قاسته احتجابات نجمية.",
    "shapeUnknown": "لم يُقَس شكله قط، فهو مرسوم كرويًا.",
    "ring": "حلقته عند بعدها وعرضها وعتمتها المقيسة؛ أما ميل الحلقة في السماء فغير مرسوم.",
    "faintRings": "حلقتاه، اللتان اكتُشفتا في 2023، أخفت من أن تُريا بعتمتهما الحقيقية، فلا تُرسمان.",
    "surface": "لم يحلّل أي تلسكوب سطحه: لا شيء عليه مرسوم، وهو مرسوم ساكنًا، لا يدور.",
    "source": "الأرقام: {src}."
  },
  "worldFace": {
    "titan": {
      "title": "تيتان، بطريقتين",
      "modes": {
        "own": "الأشعة تحت الحمراء",
        "radar": "الرادار"
      },
      "notes": {
        "own": "أرض تيتان كما رأتها كاميرا Cassini عبر الضباب بضوء قريب من تحت الحمراء (938 نانومتر)، بلون الضباب البرتقالي. والبحار في الشمال مغمَّقة على طول الخطوط التي رسمها رادار Cassini، ومن قرب، حيث تنعكس الشمس فيها، تلمع: مكان اللمعان محسوب؛ أما حجمه وسطوعه فتوضيحيان.",
        "radar": "شرائط من أرض تيتان كما رآها رادار Cassini عبر الضباب، من 2004 إلى 2015: الساطع أرض وعرة أو أرض مائلة نحو الرادار، والداكن أملس، وبحار الميثان والإيثان السائلين سوداء. والرمادي منا: فالرادار لا لون له. رأى الرادار 61 % من تيتان؛ وبين شرائطه تظهر خريطة الأشعة تحت الحمراء، خافتة، بالبرتقالي. USGS Astrogeology وNASA/JPL-Caltech، ملكية عامة."
      }
    },
    "venus": {
      "title": "الزهرة، بطريقتين",
      "modes": {
        "own": "السحب",
        "surface": "الأرض"
      },
      "notes": {
        "own": "قمم السحب، وهي كل ما رأته عين أو تلسكوب من الزهرة.",
        "surface": "الأرض تحت السحب، رسمها Magellan التابع لـNASA بالرادار من المدار بين 1990 و1992. الساطع أرض وعرة والداكن أملس. والبرتقالي مضاف، والشرائط التي فاتت Magellan مملوءة من حوافها. وهي مضاءة بالشمس كأن السحب غير موجودة: وجبالها وحوافها الصخرية من مقياس ارتفاع Magellan، مرسومة أعلى بست مرات، تلقي ظلالها. ولا تتحرك مع السحب."
      }
    },
    "jupiter": {
      "title": "المشتري، بطريقتين",
      "modes": {
        "own": "خريطة فنان",
        "hubble": "كما رآه Hubble"
      },
      "notes": {
        "own": "خريطة فنان، صُنعت من صور المركبات الفضائية ونُعّمت (Solar System Scope). وهي الصورة التي يعرفها معظم الناس.",
        "hubble": "المشتري كما رسمه Hubble في 11 ديسمبر 2025. الأحزمة حيث كانت في ذلك اليوم، ولا غيمة في مكانها اليوم. الألوان من مرشحات Hubble الحمراء والخضراء والبنفسجية، أميل إلى الاصفرار قليلًا مما تراه العين. NASA وESA وA.A. Simon وM.H. Wong (OPAL)، CC BY 4.0، بتصرف."
      }
    },
    "saturn": {
      "title": "زحل، بطريقتين",
      "modes": {
        "own": "خريطة فنان",
        "hubble": "كما رآه Hubble"
      },
      "notes": {
        "own": "خريطة فنان، صُنعت من صور المركبات الفضائية ونُعّمت (Solar System Scope). وهي الصورة التي يعرفها معظم الناس.",
        "hubble": "زحل كما رسمه Hubble في 29 أغسطس 2025، بمرشحاته الحمراء والخضراء والبنفسجية، أميل إلى الاصفرار قليلًا مما تراه العين. والشريط عند خط الاستواء الذي حجبته الحلقات في ذلك اليوم مملوء من السحب على جانبيه. NASA وESA وA.A. Simon وM.H. Wong (OPAL)، CC BY 4.0، بتصرف."
      }
    },
    "uranus": {
      "title": "أورانوس، بطريقتين",
      "modes": {
        "own": "خريطة فنان",
        "hubble": "كما رآه Hubble"
      },
      "notes": {
        "own": "خريطة فنان، صُنعت من صور المركبات الفضائية ونُعّمت (Solar System Scope). وهي الصورة التي يعرفها معظم الناس.",
        "hubble": "أورانوس كما رسمه Hubble في 23 أكتوبر 2025. الكوكب مستلقٍ على جنبه وقطبه الشمالي نحونا، فلم يرَ Hubble إلا نصفه الشمالي؛ ويُعطى النصف الجنوبي لون خط الاستواء، دون تخمين. NASA وESA وA.A. Simon وM.H. Wong (OPAL)، CC BY 4.0، بتصرف."
      }
    },
    "neptune": {
      "title": "نبتون، بطريقتين",
      "modes": {
        "own": "خريطة فنان",
        "hubble": "كما رآه Hubble"
      },
      "notes": {
        "own": "خريطة فنان، صُنعت من صور المركبات الفضائية ونُعّمت (Solar System Scope). وهي الصورة التي يعرفها معظم الناس.",
        "hubble": "نبتون كما رسمه Hubble في 24 أغسطس 2025: أشحب من الصور الشهيرة. وكان أقصى الشمال خارج مرمى Hubble، ويُعطى لون آخر سحب رآها، دون تخمين. NASA وESA وA.A. Simon وM.H. Wong (OPAL)، CC BY 4.0، بتصرف."
      }
    }
  },
  "exposure": {
    "panelTitle": "التعريض",
    "modes": {
      "eye": "العين",
      "camera": "الكاميرا",
      "deep": "عميق"
    },
    "notes": {
      "eye": "ما كنت سترى من مكان مظلم: خافت ورمادي.",
      "camera": "تعريض طويل: دقائق من الضوء، كما تحتفظ بها الكاميرا.",
      "deep": "تمديد مرصد: أخفت الغاز مرفوع."
    },
    "real": "الغاز حقيقي، وخافت: وبالعين عند التلسكوب وهج رمادي، لأن عين الليل لا ترى اللون. والخريطة ترسمه نموذجًا ثلاثي الأبعاد؛ أما الصورة التي يعرضها المنزلق فتعريض طويل.",
    "colours": {
      "broadband": "التُقطت عبر مرشحات لونية عريضة ({filters})، فألوانها قريبة مما تراه عين أشد حساسية بكثير.",
      "mixed": "التُقطت عبر مرشحات لونية عريضة مع مرشح ضيق للهيدروجين المتوهج ({filters})، فالغاز الأحمر هنا أقوى مما تجده العين.",
      "narrowband": "ألوانها مُخطَّطة: كل لون هو ضوء غاز واحد عبر مرشح ضيق ({filters})، اختير ليُظهر البنية، لا ما تراه العين.",
      "infrared": "التُقطت بضوء الأشعة تحت الحمراء الذي لا تراه أي عين ({filters})، فكل لون هنا مختار: يُظهر ما هو موجود، لا ما تراه العين.",
      "unstated": "لا يذكر أرشيفها أي مرشحات استُخدمت، فلا نقول هل هذه الألوان هي ما تراه العين."
    },
    "part": "تُظهر {part}، لا كله.",
    "creditLead": "الصورة: ",
    "creditTail": " · {licence}، حوافها مخفّتة والسماء مغمَّقة منا"
  },
  "look": {
    "panelTitle": "المظهر",
    "modes": {
      "measured": "مقيس",
      "film": "سينمائي"
    },
    "titles": {
      "measured": "فقط ما هو مقيس أو منمذج، بالمعدل الحقيقي",
      "film": "يضيف تفاصيل مولَّدة وطقسًا توضيحيًا"
    }
  },
  "lookSaid": {
    "measured": "المظهر المقيس: لا شيء مولَّد أو توضيحي مرسوم عليه.",
    "film": "المظهر السينمائي: تُرسم تفاصيل مولَّدة وطقس توضيحي.",
    "worlds": {
      "saturn": "الطقس: تتحرك الأحزمة بسرعات الرياح التي قاسها Cassini. حركة منمذجة، وليست غيوم اليوم."
    },
    "also": {
      "venus": "أُبلغ عن برق على الزهرة وما زال محل جدل؛ ولا برق مرسوم."
    },
    "turning": {
      "jupiter": "من قرب، يدور البيضاوي BA وثلاثة بيضاويات بيضاء حيث تضعها الخريطة."
    },
    "poles": {
      "jupiter": "الأعاصير حول كل قطب منمذجة من رصد Juno في 2017، ثمانية حول قطب الشمال وخمسة في الجنوب: إعادة بناء، وليست صورة فوتوغرافية."
    },
    "sun": {
      "measured": "المظهر المقيس: الحبيبات المولَّدة مُطفأة، والإكليل والبروزات ثابتان.",
      "film": "المظهر السينمائي: الحبيبات مولَّدة، والإكليل والبروزات تتحرك كما رُسمت، لا كما قيست."
    }
  },
  "otherLight": {
    "panelTitle": "ضوء آخر",
    "bands": {
      "visible": "المرئي",
      "nearinfrared": "تحت الحمراء القريبة",
      "infrared": "تحت الحمراء المتوسطة",
      "microwave": "الميكروويف",
      "gamma": "أشعة غاما"
    },
    "notes": {
      "visible": "السماء كما تراها العيون والكاميرات.",
      "nearinfrared": "الأشعة تحت الحمراء القريبة، بألوان زائفة: ضوء النجوم عبر الغبار.",
      "infrared": "الأشعة تحت الحمراء المتوسطة، بألوان زائفة: غبار دافئ ونجوم باردة.",
      "microwave": "الميكروويف، سطوعًا: المجرة فوق أقدم ضوء.",
      "gamma": "أشعة غاما، بألوان زائفة: نجوم نابضة وبلازارات ووهج الأشعة الكونية."
    },
    "colours": {
      "nearinfrared": "الأحمر 2.2 µm، والأخضر 1.7 µm، والأزرق 1.2 µm (2MASS)",
      "infrared": "الأحمر 22 µm، والأخضر 4.6 µm، والأزرق 3.4 µm (WISE)",
      "microwave": "حزمة واحدة، 94 GHz، مرسومة سطوعًا (WMAP)",
      "gamma": "الأحمر من 0.3 إلى 1 GeV، والأخضر من 1 إلى 3، والأزرق فوق 3 (Fermi)"
    },
    "mixLabel": "من السماء المرئية إلى {band}",
    "mixLabelFrom": "من {from} إلى {band}",
    "mixValue": "{pct} % {band}",
    "fromLabel": "من",
    "fromGroup": "الضوء الذي يبدأ منه المنزلق",
    "blink": "وميض",
    "blinkTitle": "القفز إلى الطرف الآخر من المنزلق",
    "whyPair": { "nearinfrared_infrared": "القريبة ترى عبر الغبار، والمتوسطة تراه يتوهج." },
    "whyAny": "ضوءان وسماء واحدة: كلٌّ يُظهر ما يخفيه الآخر.",
    "loading": "نجلب صورة السماء كلها.",
    "failed": "لم تصل تلك الصورة. السماء كما كانت.",
    "creditLead": "المسح: ",
    "creditAnd": " و",
    "creditTail": ". البلاطات: CDS، ستراسبورغ."
  },
  "overlay": {
    "panelTitle": "بيانات الأرض",
    "keyTitle": "على الكرة الآن",
    "keyOff": "أزلها",
    "keyOffTitle": "اعرض الأرض كما هي",
    "none": "لا شيء",
    "loading": "نطلب الصورة من NASA.",
    "failed": "لم تصل تلك الصورة. الكرة كما كانت.",
    "noEarth": "تُعرض على الأرض، حين تكون في المنظر.",
    "line": "{what} {dated} {made} {credit}",
    "dated": {
      "daily": "الصورة ليوم {date}.",
      "monthly": "الصورة هي متوسط {date}."
    },
    "made": {
      "measured": "مقيسة من المدار؛ وصافية حيث لم يُرَ شيء.",
      "analysed": "مقيسة، مع ملء الفجوات.",
      "modelled": "نموذج طقس مغذّى بقياسات، وليس صورة مباشرة."
    },
    "credit": "البيانات: {credit}، عبر NASA GIBS. خريطة بيانات، وليست صورة فوتوغرافية.",
    "wind": {
      "title": "الرياح",
      "loading": "نطلب حقل الرياح.",
      "failed": "لم يصل حقل الرياح. الكرة كما كانت.",
      "what": "الرياح على ارتفاع عشرة أمتار فوق الأرض؛ واللون سرعتها.",
      "dated": "التوقع ليوم {date}، {time} UTC.",
      "mean": "نحو {mean} م/ث في المتوسط، وحتى {max}.",
      "sped": "تحرك الخطوط ما يعادل {n} ساعة من الرياح في كل ثانية.",
      "spedDay": "تحرك الخطوط يومًا من الرياح في كل ثانية.",
      "still": "كل خط قطعة من التدفق، واقفة.",
      "credit": "البيانات: {credit}. نموذج طقس، وليس قياسًا."
    },
    "currents": {
      "title": "التيارات المحيطية",
      "loading": "نطلب التيارات المحيطية.",
      "failed": "تيارات المحيط لليوم غير موجودة هنا. الكرة كما كانت.",
      "what": "تيارات على سطح البحر؛ واللون درجة حرارة الماء.",
      "dated": "محسوبة من ارتفاع البحر الذي قاسته الأقمار الاصطناعية في {date}: التدفق الثابت، دون مدّ وجزر ولا انجراف رياح، وهي الأقل يقينًا عند خط الاستواء.",
      "tempDated": "الحرارة مقيسة في {date}، والفجوات مملوءة.",
      "tempMissing": "الخط الرمادي ماء بلا درجة حرارة في البيانات.",
      "sped": "تحرك الخطوط ما يعادل {n} يوم من الانجراف في كل ثانية؛ والخط الطويل ماء سريع.",
      "spedHours": "تحرك الخطوط ما يعادل {n} ساعة من الانجراف في كل ثانية؛ والخط الطويل ماء سريع.",
      "still": "كل خط قطعة من التدفق، واقفة؛ والطويل ماء سريع.",
      "credit": "البيانات: {credit}."
    },
    "legendAria": "{title}، من {low} إلى {high} {unit}",
    "legendHigh": "{high} {unit}"
  },
  "figures": {
    "line": "الأشكال تقليد، رسمناه نحن؛ والنجوم عند زواياها على أبعادها المقيسة.",
    "lineSky": "الأشكال تقليد، رسمناه نحن، فوق النجوم كما تُرى من الأرض.",
    "ecliptic": "الخط المتقطع هو دائرة البروج، مسار الشمس خلال السنة.",
    "distance": "{n} س.ض",
    "namedDistance": "{name}، {n} س.ض"
  },
  "colourKey": {
    "title": "التلوين بحسب",
    "unknown": "غير معروف لهذه",
    "scope": "نعدّ ما يُرسم من هنا، على الطبقات المفعّلة.",
    "byLayer": "الشكل هو ما هو عليه؛ واللون طبقته.",
    "crewed": "منها، مبنية لتحمل طاقمًا",
    "swarm": "منها، ضمن مجموعة أقمار كبيرة"
  },
  "trajectory": {
    "label": "مساره، الدورة القادمة ونصف",
    "ariaLabel": "الارتفاع عبر الزمن، ومساره على الأرض في خريطة مسطحة",
    "km": "{n} كم",
    "now": "الآن",
    "laps": "بعد دورة ونصف",
    "north": "ش",
    "south": "ج",
    "note": "محسوب من العناصر نفسها التي حُسبت منها النقطة؛ والخريطة هي الأرض تحته مباشرة."
  },
  "timeFacts": {
    "label": "الدقائق التسعون القادمة",
    "barLabel": "ضوء الشمس والظل خلال الدقائق التسعين القادمة: {parts}",
    "barSunlit": "{mins} د في ضوء الشمس",
    "barShadow": "{mins} د في ظل الأرض",
    "now": "الآن",
    "end": "+90 د",
    "entersShadowIn": "يدخل ظل الأرض بعد {mins}",
    "entersSunlightIn": "يخرج إلى ضوء الشمس بعد {mins}",
    "entersShadowAt": "يدخل ظل الأرض عند {time}",
    "entersSunlightAt": "يخرج إلى ضوء الشمس عند {time}",
    "allSunlit": "في ضوء الشمس طوال الدقائق التسعين القادمة",
    "allShadow": "في ظل الأرض طوال الدقائق التسعين القادمة",
    "minutes": "{n} د",
    "underAMinute": "أقل من دقيقة",
    "lapIn": "يُتم هذه الدورة بعد {mmss}",
    "lapAt": "يُتم هذه الدورة عند {time}",
    "orbit": "المدار {n} منذ الإطلاق",
    "orbitNote": "محسوب: عدّ الفهرس عند حقبة العناصر، زائد الدورات منذئذ.",
    "launched": "أُطلق عام {year}",
    "nowSunlit": "في ضوء الشمس",
    "nowShadow": "في ظل الأرض",
    "shadowIn": "ظل بعد {mins}",
    "sunlightIn": "ضوء بعد {mins}",
    "shadowAt": "ظل عند {time}",
    "sunlightAt": "ضوء عند {time}",
    "lapEndsIn": "تنتهي الدورة بعد {mmss}",
    "lapEndsAt": "تنتهي الدورة عند {time}"
  },
  "train": {
    "label": "في قطار",
    "oneOf": "واحد من {n} أُطلقت معًا ({designator}).",
    "youLead": "هذا هو القائد.",
    "leads": "{name} هو القائد؛ وهذا هو رقم {position} في الصف.",
    "stillRaising": "ما زال يرتفع خطًّا واحدًا، على ارتفاع نحو {alt} كم — سلسلة الأضواء التي يتحدث عنها الناس.",
    "spreadOut": "انتشر الآن، على ارتفاع نحو {alt} كم؛ ولم يعد خطًّا في السماء."
  },
  "aboard": {
    "label": "على متنه أيضًا",
    "openTitle": "افتح بطاقة هذا",
    "note": "ليس لهذه نقطة خاصة بها. هي بالضبط حيث تكون هذه المركبة، لأنها مثبّتة بمسامير عليها.",
    "backTitle": "افتح بطاقة المركبة التي تحمل هذا"
  },
  "myth": {
    "label": "يُقال كثيرًا",
    "line": "{claim} — {correction}",
    "contested": "يُقال كثيرًا، وهو محل خلاف حقيقي: {claim} — {correction}"
  },
  "source": {
    "prefix": "المصدر",
    "unknown": "المصدر غير مسجّل",
    "fetched": "قُرئ {age}",
    "waypoint": "الموقع: نقطة مسار NASA لليوم المريخي {sol} ({date})"
  },
  "photo": {
    "title": "ركّب صورة",
    "barLabel": "الصورة",
    "shapesLabel": "الشكل",
    "shapes": {
      "16:9": "16:9",
      "1:1": "1:1",
      "4:5": "4:5",
      "9:16": "9:16"
    },
    "shapeTitle": "اضبط إطار الصورة على {shape}",
    "caption": "التعليق",
    "captionTitle": "الشريط بالاسم والتاريخ والعنوان",
    "save": "احفظ الصورة",
    "saveTitle": "احفظ ما داخل الإطار صورة JPEG",
    "saveTitlePng": "احفظ ما داخل الإطار صورة PNG",
    "timeLabel": "الوقت",
    "earlier": "أبكر",
    "later": "أحدث",
    "timeTitle": "{dir} بمقدار {unit}، كما تخطو أداة الوقت",
    "lens": "العدسة",
    "lensValue": "{n}°",
    "lensTitle": "مجال الرؤية {n} درجة. الضيق عدسة طويلة؛ والواسع يضم أكثر",
    "png": "PNG",
    "pngTitle": "احفظ دون فقد، بملف أكبر",
    "share": "مشاركة",
    "shareTitle": "سلّم الصورة إلى ورقة المشاركة في هذا الجهاز",
    "sharedSaved": "لم يشاركها هذا الجهاز. حُفظت الصورة بدلًا من ذلك",
    "done": "غادر وضع الصورة",
    "making": "نصنع الصورة",
    "saved": "حُفظت الصورة",
    "failed": "تعذر صنع الصورة الآن",
    "honesty": "مرسومة من مواضع مقيسة، وليست صورة فوتوغرافية"
  },
  "tonight": {
    "title": "الليلة",
    "placeGuess": "قرب {place}، تخمينًا من منطقتك الزمنية",
    "placeSet": "من {place}",
    "placeMine": "من قرب مكانك",
    "placeShared": "من {place}، شورك معك",
    "noPlace": "حدّد مكانك لترى ما يمر فوقك.",
    "coords": "{lat}, {lon}",
    "working": "نحسب مرورات الليلة…",
    "passLine": "{name} · {time} · من {from} إلى {to}، {fists} في أعلى نقطة ({deg}°) · {mins} د",
    "startsIn": "يبدأ بعد {countdown}",
    "startsAt": "يبدأ عند {time}",
    "upNow": "فوق الأفق الآن، انظر نحو {dir}",
    "showMe": "أرني",
    "showMeTitle": "افتح السماء من مكانك، متجهًا إلى حيث يطلع",
    "guessCaveat": "الموقع مُخمَّن: حدّد مدينتك لتحصل على أوقات حقيقية.",
    "satLaunched": "قمر صناعي أُطلق عام {year}",
    "rocketLaunched": "مرحلة صاروخ مستهلكة أُطلقت عام {year}",
    "setPlace": "حدّد موقعك",
    "unitRises": "يطلع",
    "unitHigh": "أعلى نقطة",
    "unitLong": "د في المنظر",
    "degrees": "{deg}°",
    "path": "من {from} إلى {to}",
    "rowDetail": "{time} · الارتفاع {deg} · {mins} د",
    "nothingTonight": "لا شيء ساطع يمر فوقك الليلة.",
    "nextPass": "التالي: {when} · {name}",
    "nothingAtAll": "لا شيء ساطع يمر فوقك خلال ثلاثة أيام.",
    "darkFrom": "مظلم من {time}",
    "darkUntil": "مظلم حتى {time}",
    "darkNow": "مظلم الآن",
    "neverDark": "لا يحل الظلام الليلة",
    "moonRises": "القمر {pct} %، يطلع {time}",
    "moonUp": "القمر {pct} %، فوق الأفق الآن",
    "moonDown": "القمر {pct} %، تحت الأفق",
    "more": "مرورات أخرى",
    "fewer": "مرورات أقل",
    "arcLabel": "مساره عبر السماء: يطلع في {from}، وأعلى نقطة {deg}° ارتفاعًا، ويغرب في {to}",
    "cardinals": {
      "N": "ش",
      "E": "ق",
      "S": "ج",
      "W": "غ"
    },
    "best": {
      "title": "أفضل ما في الليلة",
      "nothing": "لا شيء بارز الليلة.",
      "rowTitle": "أره في السماء",
      "passLine": "{t0} {d0} · {t1} {deg}° {d1} · {t2} {d2}",
      "mag": "القدر {mag}",
      "passAria": "{name}: يظهر {t0} {d0}، وأعلى نقطة {t1} عند {deg}° {d1}، ويختفي {t2} {d2}، القدر {mag}.",
      "fades": "يخفت في ظل الأرض قبل أن يغرب.",
      "appears": "يخرج من ظل الأرض في منتصف الصعود.",
      "notVisible": "غير مرئي: السماء مضيئة أو هو في الظل.",
      "rocket": "جسم صاروخ · {name}",
      "debris": "حطام · {name}",
      "planetLine": "الأفضل {time} · {deg}° ارتفاعًا، {dir}",
      "moonTitle": "القمر · {phase} · {pct} %",
      "moonSets": "يغرب {time}",
      "moonRises": "يطلع {time}",
      "moonAllNight": "فوق الأفق طوال الليل",
      "phases": {
        "new": "محاق",
        "waxingCrescent": "هلال متزايد",
        "firstQuarter": "تربيع أول",
        "waxingGibbous": "أحدب متزايد",
        "full": "بدر",
        "waningGibbous": "أحدب متناقص",
        "lastQuarter": "تربيع أخير",
        "waningCrescent": "هلال متناقص"
      },
      "showerLine": "حتى {zhr} في الساعة · الأفضل {time}، {dir}",
      "dsoLine": "الأفضل {time} · {deg}° ارتفاعًا، {dir} · {how}",
      "dsoNeeds": {
        "eye": "بالعين",
        "binoculars": "بالمنظار"
      },
      "view": "منظري",
      "viewHeight": "كم يجب أن يرتفع",
      "facings": {
        "any": "كل الاتجاهات",
        "n": "شمال",
        "e": "شرق",
        "s": "جنوب",
        "w": "غرب"
      },
      "facingTitles": {
        "any": "السماء كلها",
        "n": "فقط الأفضل في الشمال",
        "e": "فقط الأفضل في الشرق",
        "s": "فقط الأفضل في الجنوب",
        "w": "فقط الأفضل في الغرب"
      },
      "heights": {
        "0": "أي ارتفاع",
        "15": "فوق 15°",
        "30": "فوق 30°"
      },
      "viewNothing": "لا شيء يمر الليلة في ذلك الجزء من السماء.",
      "darkHours": "مظلم من {from} إلى {to}",
      "moonless": "لا قمر، ليلة مظلمة",
      "moonBright": "القمر {pct} % يخفي النجوم الخافتة",
      "moonFaint": "القمر {pct} %، ضوء قليل",
      "neverDark": "لا يحل الظلام الليلة.",
      "markEnds": "{time} {dir}",
      "markPeak": "{time} {deg}°",
      "honesty": "محسوب لمكانك. السطوع تقدير."
    },
    "settings": "مزيد من إعدادات السماء",
    "skybar": {
      "title": "السماء",
      "field": "مجال الرؤية",
      "fields": {
        "eye": "العين",
        "binoculars": "المنظار",
        "telescope": "التلسكوب"
      },
      "fieldNotes": {
        "eye": "بسعة ما تراه. مرّر أو اقرص للتقريب.",
        "binoculars": "مجال 7°: تظهر نجوم أخفت.",
        "telescope": "مجال 1°: تصبح الكواكب أقراصًا."
      },
      "following": "نتابع {name}. اسحب السماء لتتركه.",
      "followSet": "غاب {name} تحت الأفق، فتركه العرض.",
      "show": "الخطوط والأسماء",
      "toggles": {
        "figures": "الأشكال",
        "names": "الأسماء",
        "art": "الرسوم",
        "bounds": "الحدود",
        "sunPath": "مسار الشمس",
        "equator": "خط الاستواء",
        "grid": "الشبكة",
        "starGrid": "شبكة النجوم",
        "meteors": "الشهب",
        "trails": "الآثار",
        "seeThrough": "أرض شفافة"
      },
      "toggleTitles": {
        "seeThrough": "ارسم اليابسة شفافة، لتجد ما تحت الأفق",
        "figures": "أشكال الكوكبات",
        "names": "أسماء الكوكبات والنجوم الساطعة",
        "sunPath": "المسار الذي تلتزم به الشمس والقمر والكواكب",
        "equator": "خط استواء السماء، فوق خط استواء الأرض",
        "grid": "الارتفاع والاتجاه، مع خط الشمال-الجنوب",
        "starGrid": "الشبكة التي رُسمت عليها النجوم",
        "art": "الأشكال الغربية رسومًا، من عمل Johan Meuris",
        "bounds": "الحدود الرسمية للكوكبات الـ88",
        "meteors": "خطوط من الزخات النشطة الليلة، بمعدل الليلة",
        "trails": "آخر ساعة لكل نجم ساطع، كأنها تعريض طويل"
      },
      "time": "الوقت في السماء",
      "timeNow": "الآن",
      "timeNowTitle": "العودة إلى الحاضر",
      "timeDusk": "الغسق",
      "timeMidnight": "منتصف الليل",
      "timeDawn": "الفجر",
      "timeTitles": {
        "dusk": "نهاية الشفق المدني هذا المساء",
        "midnight": "منتصف الليل",
        "dawn": "بداية الشفق المدني في الصباح"
      },
      "timeStrip": "اسحب لتدير السماء",
      "timeTicks": {
        "dusk": "الغسق",
        "midnight": "منتصف",
        "dawn": "الفجر"
      },
      "timeStripAria": "وقت السماء: اسحب، أو استخدم مفاتيح الأسهم، عشر دقائق في الخطوة",
      "timeAt": "{time} · {phase}",
      "timePhases": {
        "day": "نهار",
        "golden": "شمس منخفضة",
        "civil": "شفق مدني",
        "nautical": "شفق بحري",
        "astronomical": "الشفق الأخير",
        "night": "ليل"
      },
      "timeFar": "لا أقمار اصطناعية على هذا البعد من اليوم: مداراتها تتقادم.",
      "eyepiece": "العدسة العينية",
      "eyepieces": {
        "low": "منخفضة · 1°",
        "medium": "متوسطة · 30′",
        "high": "عالية · 12′"
      },
      "eyepieceTitles": {
        "low": "مجال درجة واحدة: بعرض بدرين",
        "medium": "نصف درجة: القمر كله",
        "high": "خُمس درجة: الكواكب أقراصًا"
      },
      "centre": "ما في المركز",
      "centreTitle": "سمِّ ما يقع عليه وسط العرض؛ يفتح Enter بطاقته",
      "con": {
        "kind": "كوكبة",
        "label": "{name}، كوكبة.",
        "inside": "في {name}"
      },
      "landscape": {
        "city": "الأفق: لمدينة، مرسوم. وليس شارعك.",
        "hills": "الأفق: تلال، مرسومة. وليست تلالك.",
        "coast": "بحر نحو {dir}، من خريطة المياه. واليابسة مرسومة.",
        "real": "خط الأفق: التضاريس الحقيقية، من {what}. دون مبانٍ أو أشجار."
      },
      "artWesternOnly": "الرسوم للأشكال الغربية فقط",
      "culture": "سماء من",
      "cultures": {
        "western": "الغرب",
        "chinese": "الصين",
        "maori": "الماوري",
        "hawaiian": "هاواي",
        "samoan": "ساموا",
        "tongan": "تونغا",
        "norse": "النورديون",
        "boorong": "بورونغ"
      },
      "cultureNotes": {
        "western": "الكوكبات الـ88 التي اتفق عليها الفلكيون عام 1922.",
        "chinese": "نحو 300 تجمّع نجمي صغير. قراءة واحدة لسماء حية.",
        "maori": "ست صور. تختلف الأسماء بين القبائل (iwi)؛ والسماء حية.",
        "hawaiian": "خطوط نجوم لملاح، ما زالت تُستخدم للإبحار.",
        "samoan": "أربع عشرة صورة من تراث ساموا. تقليد حي.",
        "tongan": "مسارات نجوم وصور من تونغا. تقليد حي.",
        "norse": "ست صور، إعادة بناء واحدة للسماء النوردية.",
        "boorong": "سماء عائلة من البورونغ، كما رُويت عام 1857. ما زالت حية."
      },
      "cultureCredits": {
        "western": "الرسوم: Johan Meuris، لأجل Stellarium، رخصة Free Art. تشترك Carina وPuppis وVela في رسم واحد؛ ولا رسم لـSerpens.",
        "chinese": "الصور: Sun Shuwei وKarrie Berglund، لأجل Stellarium، CC BY-SA 4.0. إعادة بناء موثقة.",
        "maori": "الصور: Dan Smale، لأجل Stellarium، CC BY-SA 4.0. إعادة بناء موثقة.",
        "hawaiian": "الصور: عن Nainoa Thompson، من Kamehameha Schools Kapālama، لأجل Stellarium، CC BY-SA 4.0.",
        "samoan": "الصور: Jake Fitisemanu مع حراس ساموا، لأجل Stellarium، CC BY-SA 4.0. إعادة بناء موثقة.",
        "tongan": "الصور: Dan Smale، لأجل Stellarium، CC BY-SA 4.0. إعادة بناء موثقة من مصادر محدودة.",
        "norse": "الصور: Jonas Persson، لأجل Stellarium، CC BY-SA 4.0. إعادة بناء، وليست سجلًا.",
        "boorong": "الصور: John Morieson وAlex Cherney، لأجل Stellarium، CC BY-SA 4.0. قراءة واحدة لسماء حية."
      },
      "meteorNote": "{name}: نحو {n} في الساعة في هذه السماء.",
      "meteorFew": "{name}: أقل من واحد في الساعة في هذه السماء.",
      "meteorDown": "{name}: المصدر تحت الأفق، فلا خطوط.",
      "meteorHonest": "معدل الليلة نموذج. والخطوط توضيحية.",
      "meteorSporadic": "لا زخة الليلة. المصدر المقابل للشمس: {n} في الساعة.",
      "darkness": "سماؤك",
      "darknessModes": {
        "city": "مدينة",
        "town": "بلدة",
        "dark": "مكان مظلم"
      },
      "darknessAuto": "تلقائي",
      "darknessAutoTitle": "اقرأ نوع السماء من أضواء الليل عند مكانك",
      "darknessBy": {
        "place": "تقدير من خريطة NASA لأضواء الليل عند مكانك.",
        "reading": "نقرأ أضواء الليل عند مكانك.",
        "unread": "تعذرت قراءة خريطة أضواء الليل: اختر سماءك.",
        "trip": "مثبتة بهذه المحطة من الرحلة."
      },
      "darknessNotes": {
        "city": "مدينة: نجوم حتى القدر 4، ولا درب تبانة.",
        "town": "طرف بلدة: نجوم حتى القدر 5.3.",
        "dark": "مكان مظلم: نجوم حتى 6.5 ودرب التبانة."
      },
      "point": {
        "row": "وجّه هاتفك",
        "on": "وجّه هاتفك",
        "title": "ارفع الهاتف: يدور العرض معه",
        "note": "ارفع الهاتف نحو السماء وأدره. يتبعك العرض.",
        "noPlace": "يحتاج إلى مكانك، ليعرف أين الشمال.",
        "denied": "رفض الهاتف مستشعر الحركة. ما زال السحب يعمل.",
        "deniedHow": "للسماح: أعد التحميل، ثم اختر «سماح» حين يُسأل.",
        "none": "لم يستجب أي مستشعر حركة هنا. ما زال السحب يعمل.",
        "unsupported": "لا يوفر هذا المتصفح مستشعر حركة. ما زال السحب يعمل.",
        "lineUpWith": "السماء مزاحة؟ اسحب حتى يصطف {name}.",
        "lineUpPlain": "السماء مزاحة؟ اسحب حتى يصطف نجم ساطع.",
        "lined": "اصطفاف يدوي، {n}° عن البوصلة.",
        "reset": "ألغِ الاصطفاف",
        "resetTitle": "عُد إلى شمال البوصلة نفسه",
        "accuracy": "تقول البوصلة إنها دقيقة إلى نحو {n}°.",
        "relative": "لا بوصلة هنا. اسحب السماء لتصطف.",
        "declination": "الشمال الحقيقي: صُححت البوصلة {n}° {dir}.",
        "east": "شرقًا",
        "west": "غربًا",
        "honest": "الشمال من بوصلة الهاتف. والمعدن القريب يحرفها."
      },
      "red": "ضوء أحمر",
      "redTitle": "اجعل الصفحة حمراء لتبقى عيناك معتادتين على الظلام",
      "honesty": "النجوم مقيسة، والكواكب محسوبة، والهواء منمذج، واليابسة مرسومة."
    }
  },
  "tripQuiz": {
    "open": "ثلاثة أسئلة",
    "openTitle": "ثلاثة أسئلة عن هذه الرحلة، وجواب كل منها في إحدى محطاتها",
    "intro": "كل جواب موجود في إحدى محطات هذه الرحلة.",
    "groupLabel": "السؤال {n} من {total}",
    "right": "صحيح.",
    "wrong": "ليس تمامًا. الجواب: {answer}",
    "from": "أين قالت الرحلة ذلك: المحطة {n}، {title}",
    "score": "{n} من {total} صحيحة",
    "kept": "محفوظ في هذا المتصفح فقط.",
    "again": "اسأل من جديد",
    "trips": {
      "people-in-space": [
        {
          "q": "كم تستغرق محطة الفضاء لتدور حول الأرض مرة واحدة؟",
          "a": [
            "نحو يوم",
            "نحو 93 دقيقة",
            "نحو ثماني دقائق"
          ]
        },
        {
          "q": "كم شروقًا يرى طاقم المحطة في اليوم؟",
          "a": [
            "شروقًا واحدًا، مثلنا",
            "خمسة عشر أو ستة عشر",
            "نحو مئة"
          ]
        },
        {
          "q": "كم شخصًا يعيش في تيانغونغ في الوقت نفسه؟",
          "a": [
            "ثلاثة",
            "سبعة",
            "اثنا عشر"
          ]
        }
      ],
      "moon-landings": [
        {
          "q": "كم بقي نيل أرمسترونغ وباز ألدرين على القمر؟",
          "a": [
            "نحو ساعتين",
            "21 ساعة و36 دقيقة",
            "ثلاثة أيام"
          ]
        },
        {
          "q": "من كان يقود المركبة الجوالة لونوخود 1؟",
          "a": [
            "رائدا فضاء على متنها",
            "فريق من خمسة مشغلين على الأرض",
            "لا أحد: كانت تختار طريقها بنفسها"
          ]
        },
        {
          "q": "هبطت تشانغ إي 4 على الوجه الذي لا يواجهنا أبدًا من القمر. كيف كانت تتحدث مع الأرض؟",
          "a": [
            "عبر قمر صناعي للترحيل اسمه تشويتشياو",
            "مباشرة بالراديو إلى الأرض",
            "لم تستطع ذلك أبدًا"
          ]
        }
      ],
      "outer-solar-system": [
        {
          "q": "لماذا في آيو مئات البراكين؟",
          "a": [
            "لأنه أقرب الأقمار إلى الشمس",
            "لأن المشتري وقمرين آخرين يعجنونه بلا توقف",
            "لأن المذنبات تصطدم به باستمرار"
          ]
        },
        {
          "q": "ما سُمك حلقات زحل في بعض الأماكن؟",
          "a": [
            "نحو عشرة أمتار",
            "نحو ألف كيلومتر",
            "بعرض الأرض"
          ]
        },
        {
          "q": "كم مركبة فضائية زارت نبتون؟",
          "a": [
            "ولا واحدة",
            "واحدة، فوياجر 2",
            "خمس"
          ]
        }
      ],
      "the-sun-today": [
        {
          "q": "كم يستغرق ضوء الشمس ليصل إلى الأرض؟",
          "a": [
            "لا وقت على الإطلاق",
            "نحو ثماني دقائق وعشرين ثانية",
            "نحو يوم"
          ]
        },
        {
          "q": "كل كم من الزمن تقريبًا يرتفع عدد البقع الشمسية وينخفض؟",
          "a": [
            "كل سنة",
            "نحو كل إحدى عشرة سنة",
            "نحو كل ألف سنة"
          ]
        },
        {
          "q": "كم أرضًا يمكن أن تتسع لها الشمس؟",
          "a": [
            "نحو عشر",
            "نحو ألف",
            "أكثر من مليون"
          ]
        }
      ],
      "life-of-a-star": [
        {
          "q": "ما الذي يجعل الشمس تضيء؟",
          "a": [
            "تحترق مثل نار الفحم",
            "في أعماقها تحوّل الهيدروجين إلى هيليوم",
            "تعكس ضوء نجوم أخرى"
          ]
        },
        {
          "q": "ماذا بقي في مركز سديم الحلزون؟",
          "a": [
            "ثقب أسود",
            "نجم صغير شديد الحرارة: قزم أبيض",
            "لا شيء"
          ]
        },
        {
          "q": "من رأى سنة 1054 الانفجار الذي خلّف سديم السرطان؟",
          "a": [
            "فلكيون صينيون",
            "غاليليو بمقرابه",
            "تلسكوب هابل الفضائي"
          ]
        }
      ],
      "black-holes": [
        {
          "q": "ما الثقب الأسود؟",
          "a": [
            "حفرة فارغة في الفضاء",
            "مكان جاذبيته شديدة إلى حد أن لا شيء يخرج منه، ولا حتى الضوء",
            "نجم انطفأ لبعض الوقت"
          ]
        },
        {
          "q": "ما كتلة الثقب الأسود في مركز مجرتنا؟",
          "a": [
            "نحو كتلة الشمس",
            "نحو أربعة ملايين ضعف كتلة الشمس",
            "كتلة المجرة كلها"
          ]
        },
        {
          "q": "لو استُبدلت الشمس بثقب أسود له الكتلة نفسها، ماذا كانت الكواكب ستفعل؟",
          "a": [
            "تسقط فيه",
            "تبقى في مداراتها، ويصبح الجو أبرد بكثير",
            "تنطلق بعيدًا في الفضاء"
          ]
        }
      ],
      "mars-where-we-have-driven": [
        {
          "q": "كم يطول اليوم على المريخ؟",
          "a": [
            "أطول من يومنا بأربعين دقيقة",
            "ضعف يومنا",
            "نصف يومنا"
          ]
        },
        {
          "q": "صُنعت أوبورتيونيتي لتعمل تسعين يومًا مريخيًا. كم ظلت تعمل؟",
          "a": [
            "تسعين يومًا كما خُطط",
            "أكثر من أربع عشرة سنة",
            "نحو سنة"
          ]
        },
        {
          "q": "كم رحلة طيران قامت بها المروحية الصغيرة إنجينيويتي؟",
          "a": [
            "واحدة",
            "اثنتا عشرة",
            "72"
          ]
        }
      ]
    }
  },

  "keyHint": {
    "title": "أزرار التحكم",
    "titleTouch": "الإيماءات",
    "label": "مفاتيح تحرك العرض",
    "labelTouch": "إيماءات تحرك العرض",
    "close": "إغلاق",
    "closeTitle": "إغلاق (Escape)",
    "does": {
      "turn": "دوّر",
      "zoom": "أقرب، أبعد",
      "pan": "تحرك جانبًا",
      "pick": "اختر شيئًا",
      "search": "بحث",
      "hide": "أخفِ الكل",
      "show": "ما يُعرض",
      "share": "مشاركة",
      "esc": "إغلاق",
      "keys": "كل المفاتيح",
      "tripPlay": "تشغيل، إيقاف مؤقت",
      "tripStep": "السابق، التالي",
      "tripCard": "أخفِ البطاقة",
      "tripReplay": "أعد",
      "tripSound": "الصوت",
      "tripLeave": "غادر"
    },
    "how": {
      "drag": "اسحب",
      "wheel": "مرّر",
      "pinch": "اقرص",
      "two": "إصبعان",
      "tap": "المس"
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
      "space": "Space",
      "c": "C",
      "r": "R",
      "m": "M"
    },
    "labelAll": "اختصارات لوحة المفاتيح",
    "tripTitle": "في الرحلة"
  },
  "render": {
    "eyebrow": "Space Radar · رحلة",
    "site": "spaceradar.ai",
    "fly": "حلّق بنفسك",
    "music": "الموسيقى: John Bartmann، CC0. التقدير الكامل في spaceradar.ai."
  },
  "glossary": {
    "title": "كلمات في هذه الصفحة",
    "hint": "المس مصطلحًا لتقرأ جملة بسيطة."
  },
  // forge #571: a Moment's flight data (copy/en.moments.telemetry.js), machine-drafted 2026-11-24, not native-reviewed
  "momentTelemetry": {
    "button": "بيانات الرحلة",
    "buttonTitle": "إظهار الارتفاعات والسرعات المنشورة أو إخفاؤها",
    "title": "بيانات الرحلة",
    "rocket": {
      "saturn-v": "ساتورن 5"
    },
    "flights": {
      "apollo11": "أبولو 11",
      "apollo13": "أبولو 13"
    },
    "legendCompare": "{flight}، الصاروخ نفسه",
    "height": "الارتفاع",
    "speed": "السرعة بالنسبة إلى الأرض",
    "unitKm": "كم",
    "unitKms": "كم/ث",
    "unitMin": "د",
    "events": {
      "liftoff": "الإقلاع",
      "mach1": "ماخ 1",
      "maxQ": "Max Q",
      "sicCeco": "توقّف المحرك الأوسط في المرحلة الأولى",
      "sicOeco": "توقّفت محركات المرحلة الأولى",
      "sicSep": "انفصلت المرحلة الأولى",
      "siiCeco": "توقّف المحرك الأوسط في المرحلة الثانية",
      "siiPlannedCeco": "متى كان يُفترض أن يتوقف ذلك المحرك",
      "siiOeco": "توقّفت محركات المرحلة الثانية",
      "siiSep": "انفصلت المرحلة الثانية",
      "sivbCutoff": "توقّف محرك المرحلة الثالثة",
      "orbit": "في المدار"
    },
    "markStaging": "فصل المراحل",
    "before": "بانتظار الإقلاع",
    "readout": "{event}، {time}: على ارتفاع {height} كم، {speed} كم/ث",
    "commanded": "(الوقت المأمور به)",
    "after": "ينتهي الجدول عند المدار، {time}",
    "maxQLine": "Max Q {kpa} كيلوباسكال عند {time}، على ارتفاع {height} كم",
    "dots": "النقاط هي الجدول الذي نشرته ناسا؛ الخطوط بينها ليست قياسات.",
    "truth": "حُسب بعد الرحلة من تقارير الرحلة.",
    "source": "Apollo by the Numbers, NASA SP-2000-4029",
    "sourceTitle": "الكتاب ملف PDF من ناسا؛ الجداول في صفحاته {pages}",
    "tableCaption": "الصفوف المنشورة لـ{flight}",
    "colTime": "الوقت",
    "colEvent": "الحدث",
    "colHeight": "الارتفاع، كم",
    "colSpeed": "السرعة، كم/ث",
    "seekHint": "اختر نقطة للانتقال إلى تلك الثانية"
  },
  "templates": {
    "earthevent": {
      "lead": {
        "wildfire": "{name} حريق كان هنا عند آخر بلاغ، {date}",
        "volcano": "{name} يثور منذ {date}",
        "iceberg": "{name} كان هنا عند آخر بلاغ، {date}"
      },
      "size": "نحو {n} كم² عند ذلك البلاغ"
    },
    "storm": {
      "lead": "{name} هو {a} {status}، وكان مركز العاصفة هنا {ago}",
      "leadUnknown": "{name} إعصار مداري كان مركز العاصفة هنا {ago}",
      "leadBefore": "{name} هو {a} {status}، ويصل مركز العاصفة إلى هنا {ago}",
      "leadBeforeUnknown": "{name} إعصار مداري يصل مركز العاصفة إلى هنا {ago}",
      "wind": "أقوى الرياح على مسارها، مع التوقع، تبلغ {n} كم/س",
      "statuses": {
        "hurricane": "إعصار هاريكين",
        "typhoon": "إعصار تايفون",
        "cyclone": "إعصار مداري",
        "storm": "عاصفة مدارية",
        "depression": "منخفض مداري"
      }
    },
    "exotic": {
      "leadBlackhole": "{name} ثقب أسود على بعد {dist} سنة ضوئية",
      "leadPulsar": "{name} نجم نابض على بعد {dist} سنة ضوئية",
      "leadMagnetar": "{name} مغناطار على بعد {dist} سنة ضوئية",
      "leadQuasar": "{name} كوازار على بعد {dist} سنة ضوئية",
      "leadStar": "{name} نجم على بعد {dist} سنة ضوئية",
      "leadRange": "{name} {a} {kind} على بعد يتراوح بين {lo} و{hi} سنة ضوئية",
      "mass": "بكتلة تعادل {n} شمس",
      "massRange": "بكتلة تتراوح بين {lo} و{hi} شمس",
      "massMillions": "بكتلة تعادل {n} مليون شمس",
      "massBillions": "بكتلة تعادل {n} مليار شمس",
      "spins": "يدور {n} مرة في الثانية",
      "spinsSlow": "يدور مرة كل {n} ثانية",
      "kinds": {
        "blackhole": "ثقب أسود",
        "pulsar": "نجم نابض",
        "magnetar": "مغناطار",
        "star": "نجم",
        "quasar": "كوازار",
        "galaxy": "مجرة",
        "cluster": "عنقود مجرات",
        "browndwarf": "قزم بني",
        "whitedwarf": "قزم أبيض"
      },
      "leadGalaxy": "{name} مجرة على بعد {dist} سنة ضوئية، حيث هي الآن",
      "leadCluster": "{name} عنقود مجرات على بعد {dist} سنة ضوئية، حيث هو الآن",
      "leadBrowndwarf": "{name} قزم بني على بعد {dist} سنة ضوئية",
      "leadWhitedwarf": "{name} قزم أبيض على بعد {dist} سنة ضوئية"
    },
    "dso": {
      "leadHome": "{name} هي المجرة التي نعيش فيها؛ ومركزها على بعد نحو {dist} سنة ضوئية",
      "lead": "{name} {a} {type} على بعد {dist} سنة ضوئية",
      "leadRange": "{name} {a} {type} على بعد يتراوح بين {lo} و{hi} سنة ضوئية",
      "leadUntyped": "{name} على بعد {dist} سنة ضوئية",
      "size": "عرضه نحو {n} سنة ضوئية",
      "seenAs": "نراه كما كان قبل {n} سنة",
      "seenAsMillions": "نراه كما كان قبل {n} مليون سنة",
      "constellation": "في {con}",
      "kinds": {
        "galaxy": "مجرة",
        "nebula": "سديم",
        "cluster": "عنقود نجمي",
        "other": "جرم من الفضاء العميق"
      }
    },
    "exoplanet": {
      "lead": "{name} كوكب يدور حول النجم {host} على بعد {dist} سنة ضوئية",
      "leadNoHost": "{name} كوكب يدور حول نجم آخر على بعد {dist} سنة ضوئية",
      "size": "نحو {n} مرة قدر عرض الأرض",
      "sizeSmaller": "نحو {n} من عرض الأرض",
      "mass": "{n} مرة قدر كتلة الأرض",
      "year": "تدوم سنته {n} يومًا",
      "yearHours": "تدوم سنته {n} ساعة",
      "found": "اكتُشف عام {year} بطريقة {method}",
      "foundYear": "اكتُشف عام {year}",
      "asOf": "من نسخة من الفهرس بتاريخ {date}"
    },
    "star": {
      "lead": "{name} نجم على بعد {dist} سنة ضوئية",
      "leadColour": "{name} {a} نجم {colour} على بعد {dist} سنة ضوئية",
      "near": "من أقرب النجوم",
      "seenAs": "نراه كما كان قبل {n} سنة",
      "seenAsMonths": "نراه كما كان قبل {n} شهر",
      "luminosity": "يسطع في الضوء المرئي بما يعادل {n} مرة سطوع الشمس",
      "dimmer": "يسطع بنسبة {n} من سطوع الشمس",
      "colours": {
        "O": "أزرق",
        "B": "أبيض مزرق",
        "A": "أبيض",
        "F": "أبيض مصفر",
        "G": "أصفر",
        "K": "برتقالي",
        "M": "أحمر"
      }
    },
    "station": {
      "lead": "{name} محطة فضائية مأهولة تدور حول الأرض",
      "whyPass": "تعبر سماءك عند {time}",
      "crew": "وعدد من على متنها {crew}",
      "altitude": "على ارتفاع {alt} كم",
      "speed": "وتدور مرة كل {period} دقيقة"
    },
    "satellite": {
      "lead": "{name} قمر اصطناعي يدور حول الأرض",
      "leadKind": "{name} {kind} في مدار حول الأرض",
      "leadDocked": "{name} {kind} في وضع الالتحام مع {station}",
      "aSpacecraft": "مركبة فضائية",
      "aTelescope": "تلسكوب فضائي",
      "whyLaunchedDays": "أُطلق قبل {n} يوم",
      "whyLaunchedYear": "أُطلق عام {year}",
      "operator": "تشغّله {operator}",
      "purpose": "{purpose}",
      "altitude": "على ارتفاع {alt} كم",
      "whyPass": "يعبر سماءك عند {time}"
    },
    "debris": {
      "lead": "{name} قطعة حطام متتبَّعة",
      "origin": "بقايا من {origin}",
      "brokeUp": "الذي تفكك عام {year}",
      "decay": "يُتوقع أن يعود إلى الغلاف الجوي نحو {date}",
      "altitude": "على ارتفاع {alt} كم",
      "burnsUp": "يحترق كله تقريبًا في طريق هبوطه"
    },
    "rocket": {
      "lead": "{name} إطلاق صاروخ",
      "leadWithPad": "{name} إطلاق صاروخ من {pad}",
      "leadStage": "{name} مرحلة صاروخ مستهلكة تدور حول الأرض",
      "stageLaunched": "أُطلقت عام {year}",
      "whyCountdown": "ينطلق {when}",
      "whyFlown": "الذي انطلق {when}",
      "destination": "متجه إلى {destination}",
      "missionType": "مهمة من نوع {missionType}",
      "illustrative": "المسار المرسوم هنا رسم تخطيطي للصعود، وليس مسارًا مقيسًا"
    },
    "probe": {
      "lead": "{name} مركبة فضائية في أعماق المجموعة الشمسية",
      "leadOrbits": "{name} مركبة فضائية تدور حول {world}",
      "destination": "في طريقها إلى {destination}",
      "lightTime": "بعيدة بحيث تستغرق الرسالة اللاسلكية {mins} دقيقة في الاتجاه الواحد",
      "lightTimeSeconds": "قريبة بحيث تستغرق الرسالة اللاسلكية {secs} ثانية في الاتجاه الواحد",
      "lightTimeHours": "بعيدة بحيث تستغرق الرسالة اللاسلكية {hours} ساعة في الاتجاه الواحد",
      "distanceSun": "{au} وحدة فلكية عن الشمس",
      "leadPastWas": "{name} كانت مركبة فضائية {was}",
      "leadPast": "{name} كانت مركبة فضائية طارت من {year} حتى {date}",
      "leadPastNoYear": "{name} كانت مركبة فضائية حتى {date}",
      "endedWas": {
        "deep-maven": "دارت حول المريخ من سبتمبر 2014 حتى انقطع الاتصال بها في {lost}، وأنهت ناسا المهمة في {date}",
        "deep-cassini": "دارت حول زحل من 2004 حتى {date}",
        "deep-galileo": "دارت حول المشتري من 1995 حتى {date}",
        "deep-messenger": "دارت حول عطارد من مارس 2011 حتى {date}",
        "deep-mars-2020": "حملت المركبة الجوالة برسيفيرنس من فلوريدا إلى المريخ، من 2020 حتى وصلت إلى المريخ في {date}",
        "deep-dawn": "دارت حول الكويكب فيستا ثم حول الكوكب القزم سيريس حتى صمتت في {date}",
        "deep-clementine": "دارت حول القمر من فبراير 1994 حتى غادرت مداره في {date}",
      },
      "milestone": "ومن المقرر أن يحدث {milestone} في {date}"
    },
    "telescope": {
      "lead": "{name} تلسكوب فضائي",
      "leadPastWas": "{name} كان تلسكوبًا فضائيًا {was}",
      "leadPast": "{name} كان تلسكوبًا فضائيًا عمل من {year} حتى {date}",
      "leadPastNoYear": "{name} كان تلسكوبًا فضائيًا حتى {date}",
      "endedWas": {
        "deep-gaia": "قاس مواقع وحركات نحو ملياري نجم حتى نُقل إلى مدار التخلص في {date}",
        "deep-spitzer": "رصد بالأشعة تحت الحمراء من 2003 حتى أُخرج من الخدمة في {date}",
        "deep-kepler": "وجد أكثر من 2 600 كوكب حول نجوم أخرى حتى نفد وقوده في {date}",
      },
      "observing": "موجَّه إلى {target} هذا الأسبوع",
      "station": "متمركز عند {station}",
      "altitude": "على ارتفاع {alt} كم",
      "sees": "يرصد بضوء {band}"
    },
    "asteroid": {
      "lead": "{name} جرم قريب من الأرض على مداره الخاص حول الشمس",
      "leadMainBelt": "{name} كويكب في الحزام الرئيسي، بين المريخ والمشتري",
      "leadBeyond": "{name} جرم صغير وراء نبتون، على مداره الخاص حول الشمس",
      "leadDwarf": "{name} كوكب قزم على مداره الخاص حول الشمس",
      "leadDwarfBelt": "{name} كوكب قزم في حزام الكويكبات، بين المريخ والمشتري",
      "leadDwarfBeyond": "{name} كوكب قزم وراء نبتون",
      "leadDwarfFarBeyond": "{name} كوكب قزم بعيد جدًا وراء نبتون",
      "leadInterstellarOut": "{name} جاء من نجم آخر وهو في طريقه خارج المجموعة الشمسية",
      "leadInterstellarIn": "{name} جاء من نجم آخر وهو يسقط نحو الشمس",
      "distanceSun": "{au} وحدة فلكية عن الشمس",
      "whyApproach": "يمر قرب الأرض في {date} على بعد {ld}× مسافة القمر",
      "size": "{size}",
      "willNotHit": "لن يصطدم بالأرض"
    },
    "comet": {
      "lead": "{name} مذنب على حلقة طويلة حول الشمس",
      "leadPeriodic": "{name} مذنب يدور حول الشمس كل {n} سنة",
      "leadInterstellarOut": "{name} مذنب من نجم آخر، في طريقه خارج المجموعة الشمسية",
      "leadInterstellarIn": "{name} مذنب من نجم آخر، يسقط نحو الشمس",
      "whyPerihelion": "أقرب ما يكون من الشمس في {date}",
      "nakedEye": "ساطع بما يكفي ليُعثر عليه دون تلسكوب",
      "faint": "أخفت من أن يُرى دون تلسكوب",
      "distanceSun": "على بعد {au} وحدة فلكية"
    },
    "oddity": {
      "lead": "{fact}",
      "fallback": "{name} من الأشياء الغريبة التي أرسلها الناس بعيدًا عن الكوكب"
    },
    "site": {
      "lead": "{name} مكان على الأرض يعمل مع المركبات الفضائية",
      "leadKind": "{name} {a} {kind}",
      "where": "في {where}",
      "whyDsn": "يتحدث الآن مع {spacecraft}",
      "whyLaunch": "ومن المقرر {launch} {when}",
      "mpc": "رمزه لدى مركز الكواكب الصغرى هو {code}",
      "closed": "أُغلق عام {year}",
      "kinds": {
        "pad": "منصة إطلاق",
        "dish": "طبق راديو",
        "observatory": "مرصد",
        "tracking": "محطة تتبع",
        "launch-site": "موقع إطلاق",
        "landing-site": "موقع هبوط"
      }
    },
    "shower": {
      "lead": "{name} زخة شهب",
      "peak": "تبلغ ذروتها نحو {date}",
      "speed": "وتصطدم شهبها بالهواء بسرعة {n} كم في الثانية",
      "parent": "من غبار {parent}"
    },
    "world": {
      "lead": "{name} عالم في المجموعة الشمسية",
      "leadMoon": "{name} هو قمر الأرض نفسها",
      "leadSun": "{name} هي النجم الواقع في مركز المجموعة الشمسية",
      "distanceKm": "على بعد {n} كم",
      "whyPhase": "{phase} الليلة",
      "whyRise": "يطلع من مكانك عند {time}",
      "distance": "{distance}",
      "diameter": "عرضه نحو {n} كم",
      "leadWhat": "{name} {what}",
      "what": {
        "pluto": "كوكب قزم وراء نبتون، عُدَّ الكوكب التاسع حتى عام 2006",
        "io": "أحد أقمار المشتري الأربعة الكبيرة، وأكثر عوالم المجموعة الشمسية نشاطًا بركانيًا",
        "europa": "أحد أقمار المشتري الأربعة الكبيرة، وتحت جليده محيط من الماء المالح",
        "ganymede": "أكبر أقمار المشتري وأكبر قمر في المجموعة الشمسية، أكبر من عطارد",
        "callisto": "أحد أقمار المشتري الأربعة الكبيرة، وأكثر أجرام المجموعة الشمسية تحفّرًا بالفوهات",
        "titan": "أكبر أقمار زحل، تحت ضباب برتقالي كثيف، وفيه بحيرات من الميثان؛ وقد هبط عليه Huygens عام 2005",
        "enceladus": "قمر جليدي صغير لزحل، تقذف نوافيره المحيط الذي تحت جليده إلى الفضاء",
        "triton": "أكبر أقمار نبتون؛ يدور في الاتجاه المعاكس، وهو على الأرجح جرم أسره نبتون من حزام كايبر",
        "charon": "أكبر أقمار بلوتو، بنصف حجمه؛ ويدير كل منهما الوجه نفسه للآخر دائمًا",
        "phobos": "الأكبر بين قمري المريخ، صخرة متكتلة تدور حلزونيًا نحو المريخ بمقدار 1.8 م في القرن",
        "deimos": "الأصغر بين قمري المريخ، صخرة صغيرة متكتلة مغطاة بالفوهات",
        "mimas": "أقرب أقمار زحل المستديرة إليه، تعلوه فوهة عرضها ثلث عرض القمر نفسه",
        "tethys": "خامس أكبر أقمار زحل، من جليد مائي شبه نقي، يشقه وادٍ سحيق وفوهة ضخمة",
        "dione": "قمر جليدي لزحل يتزين جانبه الخلفي بشبكة من جروف الجليد الساطعة",
        "rhea": "ثاني أكبر أقمار زحل، كرة ثلج متجمدة متسخة من جليد وصخر",
        "iapetus": "ثالث أكبر أقمار زحل: جانب منه داكن كالفحم، والآخر أسطع بعشر مرات",
        "miranda": "أصغر أقمار أورانوس الخمسة الكبيرة، فيه أودية يصل عمقها إلى 12 ضعف عمق غراند كانيون",
        "ariel": "أسطع أقمار أورانوس الخمسة الكبيرة وأحدثها مظهرًا، تقطعه أودية صدعية",
        "umbriel": "أغمق أقمار أورانوس الكبيرة، يعكس نحو خُمس الضوء الذي يصله",
        "titania": "أكبر أقمار أورانوس، رمادي محايد، تشقه أودية صدعية يقارب طولها 1 600 كم",
        "oberon": "ثاني أكبر أقمار أورانوس، داكن، مليء بالفوهات، ويحمل جبلًا ارتفاعه 6 كم"
      }
    }
  },
  "live": {
    "label": "من الأرض الآن",
    "km": "كم",
    "light": "يستغرق الضوء",
    "lightYears": "سنة ضوئية",
    "noteFar": "محسوب من الموضع المرسوم، بثلاثة أرقام. ولا يتغير مع الثواني.",
    "note": "محسوب من المدار المرسوم. الأرقام الأخيرة تُظهر حركته، لا مكانه بدقة كيلومتر.",
    "seconds": "{s} ث",
    "minSec": "{min} د {s} ث",
    "hourMinSec": "{h} س {min} د {s} ث",
    "sparkLabel": "البعد عن الأرض",
    "sparkAria": "البعد عن الأرض من {from} إلى {to}. {closest}",
    "sparkNow": "الآن",
    "closest": "الأقرب: {date} · {dist}",
    "closestAbout": "الأقرب: نحو {date} · {dist}",
    "months": [
      "يناير",
      "فبراير",
      "مارس",
      "أبريل",
      "مايو",
      "يونيو",
      "يوليو",
      "أغسطس",
      "سبتمبر",
      "أكتوبر",
      "نوفمبر",
      "ديسمبر"
    ],
    "shortDate": "{day} {month} {year}",
    "closestTitle": "اضبط الساعة على أقرب اقتراب",
    "moonDistances": "{n} مرة قدر مسافة القمر",
    "au": "{n} و.ف",
    "sparkNote": "محسوب من المدار المرسوم، بنقطة كل ستة أيام.",
    "sparkApprox": "على هذا القرب يكون التاريخ والبعد تقريبيين: فجذب الأرض مُغفل.",
    "upYears": "في الأعلى منذ {n} سنة: أُطلق {date}",
    "upOneYear": "في الأعلى منذ سنة واحدة: أُطلق {date}",
    "upUnderAYear": "في الأعلى منذ أقل من سنة: أُطلق {date}",
    "upSinceYear": "أُطلق عام {year}: نحو {n} سنة في الأعلى",
    "upSinceYearNew": "أُطلق عام {year}",
    "smallBodyHonest": "محسوب من مداره لأفق عند مستوى سطح البحر. أن يكون فوق الأفق لا يعني أنه ساطع بما يكفي ليُرى: معظمها يحتاج إلى تلسكوب."
  },
  "crew": {
    "label": "الأشخاص على متنه",
    "count": "عدد من على متنه: {n}",
    "countOne": "شخص واحد على متنه",
    "hint": "على متنه: {n}",
    "person": "{agency} · {days} يوم في الأعلى",
    "personNoAgency": "{days} يوم في الأعلى",
    "dockedLabel": "الراسية الآن، ومنذ متى",
    "docked": "{port} · {date}",
    "asOf": "قُرئ {age} من Launch Library 2 (The Space Devs).",
    "stale": "قُرئ في {date}: أقدم من يومين، فقد يكون تغيّر.",
    "joined": "الأسماء هي طواقم المركبات الراسية الآن.",
    "unmatched": "لم تطابق الأسماء المحفوظة هذا العدد، فلا تُعرض.",
    "otherDate": "قائمة الطاقم هي قائمة اليوم. الخريطة تعرض تاريخًا آخر، فلا يُذكر أحد.",
    "waiting": "نقرأ قائمة الطاقم.",
    "none": "لا قائمة طاقم لهذه المحطة."
  },
  "happened7": {
    "launchesFrom": "من {place}",
    "reached": "بلغ المدار",
    "failed": "لم يبلغ المدار",
    "partial": "بلغ المدار، لكن ليس المدار المخطط",
    "launchDetail": "{rocket}: {status}، {from}",
    "launchDetailNoPlace": "{rocket}: {status}",
    "cameDown": "عاد إلى الأرض في {date} (تاريخ التحلل في الفهرس)",
    "debris": "و{n} قطعة حطام",
    "debrisOne": "وقطعة حطام واحدة",
    "showAll": "أظهر الكل ({n})",
    "showFewer": "أظهر أقل",
    "asOf": "الإطلاقات قُرئت {age} من Launch Library 2.",
    "stale": "الإطلاقات قُرئت في {date}: أقدم من يومين.",
    "none": "لا شيء مسجّل للأيام السبعة الأخيرة.",
    "waiting": "نقرأ ما حدث.",
    "decays": "ما عاد إلى الأرض",
    "decaysTitle": "يقرأ الفهرس كله، نحو 1.5 ميغابايت",
    "decaysNone": "لم يعد إلى الأرض شيء كامل في الأيام السبعة الأخيرة.",
    "decaysFailed": "تعذرت قراءة الفهرس.",
    "flyTitle": "طِر إلى حيث أُطلق",
    "ago": "{age}"
  },
  "oldest": {
    "label": "الأطول بقاءً في الأعلى",
    "row": "{years} سنة · أُطلق {date}",
    "note": "حمولات وأجسام صواريخ ما زالت في المدار، بحسب تاريخ الإطلاق في الفهرس.",
    "showTitle": "أظهره على الخريطة"
  },
  "links": {
    "row": "{words} · {publisher}",
    "title": "يفتح صفحة {publisher} نفسها في علامة تبويب جديدة"
  },
  "language": {
    "title": "اللغة",
    "close": "إغلاق",
    "listLabel": "اللغات",
    "note": "تُحمَّل الصفحة من جديد بتلك اللغة، على العرض نفسه. كل اللغات عدا الإنجليزية ترجمة آلية روجعت على الإنجليزية.",
    "machineNote": "ترجمة آلية من الأصل الإنجليزي.",
    "machineEnglish": "الأصل الإنجليزي",
    "machineEnglishTitle": "افتح هذا العرض بالإنجليزية"
  },
  "showMemory": {
    "note": "ما تختاره هنا يُحفظ في هذا المتصفح.",
    "reset": "إعادة ضبط الاختيارات",
    "resetTitle": "يعيد الطبقات والألوان وطبقة البيانات إلى ما كانت عليه ويَنسى الاختيارات"
  },
  "placeKeep": {
    "group": "مكانك",
    "change": "غيّر المكان",
    "changeTitle": "مدينة، أو حيث يقول المتصفح إنك",
    "remember": "تذكّر هذا المكان",
    "rememberTitle": "يحتفظ به في هذا المتصفح فقط، إلى أقرب 0.1°",
    "forget": "انسَ هذا المكان",
    "forgetTitle": "يزيل المكان المحفوظ في هذا المتصفح",
    "kept": "محفوظ في هذا المتصفح فقط.",
    "share": "شارك هذا المكان",
    "shareTitle": "ينسخ رابطًا يحمل هذا المكان إلى أقرب 0.1°",
    "copied": "نُسخ الرابط. يحمل هذا المكان بدقة 0.1°.",
    "copyFailed": "تعذر نسخ الرابط."
  },
  "scale": {
    "least": "الكواكب مرسومة أكبر بـ×{n} على الأقل",
    "one": "يُرسم {name} أكبر بـ×{n}",
    "title": "النقاط أعرض من الكواكب. اضغط للحجم الحقيقي.",
    "trueLine": "الحجم الحقيقي: عرض {name} هنا {px} بكسل",
    "trueTitle": "أعرض الكواكب، مع إخفاء النقاط. اضغط لرسمها من جديد."
  },
  "launchChip": {
    "rocket": "إطلاق صاروخ: {name}",
    "opens": "اضغط لبطاقته",
    "train": "قطار Starlink جديد من {n} فوقك {when}"
  },
  "firstPass": {
    "title": "العبور التالي الذي يمكنك رؤيته",
    "remind": "ذكّرني",
    "remindTitle": "تذكير بالبريد أو بإشعار، قبل 15 دقيقة",
    "show": "أرني",
    "showTitle": "يفتح الليلة، مع العبور في السماء",
    "notMine": "ليست مدينتي",
    "notMineTitle": "اختر مدينتك لترى أوقاتها"
  },
  "welcome": {
    "label": "الزيارة الأولى",
    "title": "أول مرة هنا",
    "dots": "كل نقطة شيء حقيقي. اضغط واحدة.",
    "move": "اسحب لتدير. مرّر لتقترب.",
    "moveTouch": "اسحب لتدير. اقرص لتقترب.",
    "trips": "الرحلة الموجّهة قصة واحدة في دقائق.",
    "trip": "رحلة موجّهة",
    "tripTitle": "يبدأ أول رحلة في القائمة",
    "look": "تجوّل",
    "lookTitle": "يزيل هذه الأسطر"
  },
  "opening": {
    "label": "الافتتاح",
    "from": "من {source}",
    "wait": "نجهّز الرحلة",
    "skip": "أي مفتاح أو ضغطة يتخطى هذا"
  },
  "base": {
    "label": "العودة إلى القاعدة",
    "title": "العودة إلى القاعدة: الأرض، الآن، دون تحديد شيء",
    "name": "القاعدة",
    "trip": "غادر الرحلة وعُد إلى القاعدة"
  },
  "exoface": {
    "tag": "تصور فني",
    "measured": "مقيس: {parts}.",
    "estimated": "مقدَّر: {parts}.",
    "least": "على الأقل {n} كتلة أرضية.",
    "radius": "{n} نصف قطر أرضي",
    "mass": "{n} كتلة أرضية",
    "a": "\u200b",
    "an": "\u200b",
    "yearHours": "{a} سنة مدتها {n} ساعة",
    "yearDays": "{a} سنة مدتها {n} يومًا",
    "yearYears": "دورة مدتها {n} سنة",
    "join": "، ",
    "missing": "—",
    "surface": "السطح متخيَّل.",
    "clouds": "قمم السحب متخيَّلة.",
    "nothingMeasured": "لا شيء هنا مقيس.",
    "whole": "العالم كله متخيَّل.",
    "imaginedName": "عالم متخيَّل رقم {n}",
    "another": "عالم آخر",
    "back": "العودة إلى الخريطة",
    "stageLabel": "عالم متخيَّل",
    "why": "مرسوم على هيئة {cls}، {climate}: محسوب، وليس مرئيًا.",
    "whyGiant": "مرسوم على هيئة {cls}: محسوب من حجمه، وليس مرئيًا.",
    "cls": {
      "rock": "عالم صخري",
      "superEarth": "أرض فائقة",
      "water": "عالم مائي",
      "miniNeptune": "نبتون صغير",
      "iceGiant": "عملاق جليدي",
      "gasGiant": "عملاق غازي"
    },
    "climate": {
      "lava": "منصهر تحت نجمه",
      "desert": "حار وجاف",
      "temperate": "معتدل بما يكفي لبحار",
      "snowball": "متجمد بالكامل",
      "eyeball": "أحد وجهيه دائمًا نحو نجمه"
    }
  },
  "deep": {
    "inside": "داخل {parent}",
    "companion": "رفيق {parent}",
    "kinds": {
      "HII": "سديم انبعاثي",
      "PN": "سديم كوكبي",
      "SNR": "بقايا مستعر أعظم",
      "RfN": "سديم انعكاسي",
      "DrkN": "سديم مظلم",
      "GCl": "عنقود كروي"
    },
    "back": "العودة إلى {parent}",
    "backTitle": "طِر إلى ما يحيط به: {parent}"
  },
  "deepHelix": {
    "card": {
      "helix": "ضوؤه مأخوذ من صورة ESO الفوتوغرافية، وشكله من O’Dell وMcCullough وMeixner (2004): قرص داخلي مائل 23° وحلقة خارجية مائلة 53°. والعُقد موضوعة عند أبعادها المقيسة. لم يراجعه فلكي بعد."
    },
    "how": "يُظهر Hubble والتلسكوبات الأرضية قطعين ناقصين، 499″ في 459″ و742″ في 446″. وبقراءتهما دائرتين مرئيتين بميل، تكونان حلقتين مائلتين 23° و53°، وتقول سرعات العُقد نحونا وبعيدًا عنا أي جانب من كل حلقة هو الأقرب (O’Dell وMcCullough وMeixner 2004)."
  },
  "deepLmc": {
    "card": {
      "lmc": "هذا النموذج مبني من صورته الفوتوغرافية ومن عدّ Gaia لنجومه، ومائل كما قيس."
    },
    "rows": {
      "dso-lmc": [
        [
          "عمق نجومه",
          "لا يُقاس نجمًا نجمًا: على هذا البعد يكون اختلاف منظر النجم أصغر من أن يُقاس. فالنموذج ينشر نجومه ضمن السماكة المعروفة للقرص."
        ],
        [
          "المراجعة",
          "لم يراجع فلكي هذا النموذج بعد."
        ]
      ],
      "dso-tarantula-nebula": [
        [
          "العمق داخل سحابة ماجلان الكبرى",
          "غير مقيس: يُرسم على بعد السحابة في اتجاهه. وعلى القرص المائل قد يقع أقرب بنحو 2 000 سنة ضوئية."
        ],
        [
          "المراجعة",
          "لم يراجع فلكي هذا النموذج بعد."
        ]
      ]
    }
  },
  "deepGalaxy": {},
  "deepCosmos": {
    "horizon": "حافة الكون المرصود",
    "horizonNow": "يبعد الآن نحو {n} مليار سنة ضوئية",
    "horizonWhy": "انطلق ضوؤه قبل {age} مليار سنة؛ وقد تمدد الفضاء منذئذ",
    "edge": "{n} مليار سنة ضوئية: ما وراء كل ما نستطيع رؤيته",
    "edgeWhy": "ينتهي الكون المرصود على بعد نحو {h} مليار سنة ضوئية.",
    "edgeNothing": "لا شيء مقيس يقع هنا: هذا النطاق رسم توضيحي.",
    "cmbTitle": "أقدم ضوء، كما تُظهره سماؤنا",
    "cmbWhen": "غادر بعد نحو {k} سنة من الانفجار العظيم",
    "cmbPainted": "مرسوم داخل الكرة التي غادر منها: رسم توضيحي",
    "cmbElse": "ومن أي مكان آخر تختلف الخريطة",
    "cmbCold": "−{n} µK",
    "cmbMid": "المتوسط {t} K",
    "cmbWarm": "+{n} µK",
    "cmbSay": "مقياس الألوان: الأزرق حتى {n} من المليون من الدرجة أبرد من {t} كلفن، والبرتقالي حتى {n} أدفأ",
    "cmbSource": "خريطة WMAP لتسع سنوات، NASA",
    "desiTitle": "مجرات DESI DR1، واحدة من كل {k} · CC BY 4.0",
    "desiSky": "‏{p} % فقط من السماء، داخل الحدود؛ والباقي لم يُرصد",
    "desiKey": "الأزرق: مجرات ساطعة · البرتقالي: حمراء، أبعد",
    "desiSay": "مجرات من الإصدار الأول لبيانات DESI (أداة الطاقة المظلمة الطيفية)، CC BY 4.0: ‏{n} نقطة، واحدة من كل {k} من مجراته الساطعة والحمراء المضيئة ذات الانزياح الأحمر الموثوق، كل منها على مسافتها المرافقة وفق Planck 2018. النقاط البيضاء المزرقة هي المجرات الساطعة، والبرتقالية هي الحمراء المضيئة الأبعد: اللون يدل على العينة لا على لون المجرة. رصد DESI نحو {sq} درجة مربعة، أي {p} % من السماء، داخل الحدود المرسومة. وما خارجها لم يُرصد، وهذا لا يعني أنه فارغ."
  },
  "deepOrion": {
    "card": {
      "orion": "طبقة رقيقة متوهجة من الغاز على الوجه القريب لسحابة مظلمة، يضيئها نجوم الترابيزيوم. ضوؤها مأخوذ من صورة ESO الفوتوغرافية، وشكلها مُعاد بناؤه عن Wen وO’Dell (1995) وO’Dell (2001)، والترابيزيوم أمام الطبقة بنحو 0.65 سنة ضوئية. لم يراجعه فلكي بعد."
    },
    "rows": {
      "dso-m42": [
        [
          "شكله في العمق",
          "مُعاد بناؤه. قرب الترابيزيوم هو مقيس: الطبقة المتوهجة تقع خلف ألمع نجومه بنحو 0.65 سنة ضوئية. أما أبعد من ذلك فيتبع العمق الصورة المنشورة لوعاء ينفتح نحونا، وليس قياسًا."
        ],
        [
          "خلفه",
          "السحابة الجزيئية المظلمة التي نُحت منها السديم. ومن الخلف يختبئ السديم فيها."
        ],
        [
          "المراجعة",
          "لم يراجع فلكي هذا النموذج بعد."
        ]
      ],
      "dso-m43": [
        [
          "شكله في العمق",
          "مُعاد بناؤه: تجويف أصغر على السحابة نفسها، يضيئه النجم NU Orionis. وعمقه غير مقيس."
        ],
        [
          "المراجعة",
          "لم يراجع فلكي هذا النموذج بعد."
        ]
      ]
    },
    "how": "يأتي توهج السديم من طبقة رقيقة يلتهم فيها ضوء ألمع نجوم الترابيزيوم سحابة مظلمة. ورسم Wen وO’Dell (1995) بُعد تلك الطبقة خلف النجم من سطوعها، لأن البقعة الأقرب منها تتلقى ضوءًا أكثر."
  },
  "r12Truth": {
    "here": "على هذه البطاقة",
    "words": "الكلمات، في كل مكان",
    "terms": "كلمات على هذه البطاقة",
    "rows": {
      "where": "أين هو",
      "drawnNow": "المرسوم الآن",
      "drawn": "ما هو مرسوم",
      "photo": "صورة بواسطة",
      "filters": "المرشحات",
      "colours": "الألوان",
      "taken": "التُقطت",
      "released": "نُشرت",
      "sky": "السماء المعروضة",
      "survey": "المسح بواسطة",
      "look": "المظهر"
    },
    "span": "{a} إلى {b}",
    "notPublished": "التاريخ غير منشور",
    "position": {
      "measured": "محسوب من بيانات الجهة الناشرة، وعمرها مُعلَن",
      "inferred": "منمذج إلى الأمام من بيانات أقدم أو من الفيزياء",
      "illustrative": "مرسوم لإيضاح الفكرة، وليس مقيسًا",
      "sample": "بيانات عينة مرفقة، وليست مباشرة"
    },
    "drawn": {
      "photograph": "ضوء حقيقي، مصوَّر من جانبنا",
      "reconstruction": "شكل ثلاثي الأبعاد معاد بناؤه من دراسة منشورة",
      "model": "نموذج لنوعه، وليس نجومه هو",
      "catalogue": "مواضع قاسها مسح",
      "illustration": "مرسوم ليُظهر نوعه، لا هو"
    },
    "colours": {
      "broadband": "مرشحات لونية عريضة",
      "mixed": "مرشحات لونية وهيدروجين",
      "narrowband": "غازات مرسومة بألوان",
      "unstated": "غير مذكور"
    },
    "falseColour": "{band}، ألوان زائفة",
    "glossary": [
      {
        "term": "فرسخ فلكي",
        "match": [
          "kpc"
        ],
        "say": "نحو 3.26 سنة ضوئية: المسافة التي تبدو منها المسافة بين الأرض والشمس بعرض ثانية قوسية واحدة. وتكتب الأوراق العلمية pc، وkpc للألف."
      },
      {
        "term": "مليون سنة ضوئية",
        "match": [
          "مليون سنة"
        ],
        "say": "مليون سنة ضوئية، تُكتب Mly. وأندروميدا، أقرب مجرة كبيرة، تبعد نحو 2.5 مليون."
      },
      {
        "term": "مليار سنة ضوئية",
        "match": [
          "مليار سنة"
        ],
        "say": "ألف مليون سنة ضوئية، تُكتب Gly. وحافة ما نستطيع رؤيته تبعد الآن نحو 46 مليار سنة ضوئية."
      },
      {
        "term": "زمن الاسترجاع",
        "match": [
          "غادره ضوؤه"
        ],
        "say": "منذ متى غادر الضوء الذي نراه شيئًا ما. ومن المجرات البعيدة تكون المدة مليارات السنين: فنراها كما كانت حينها."
      },
      {
        "term": "المسافة المصاحبة",
        "match": [
          "المصاحبة",
          "مليار سنة ضوئية"
        ],
        "say": "كم يبعد شيء ما الآن، مع حساب مقدار تمدد الفضاء منذ غادره ضوؤه. وعلى البعد الكبير تكون أكثر مما يوحي به زمن سفر الضوء."
      }
    ],
    "termLine": "{term}: {say}",
    "lookWord": "المظهر: {mode}"
  },
  "r12Sun": {
    "image": "نصف الشمس الذي واجه الأرض هو صورة مرصد ديناميكا الشمس (SDO) الملتقطة عند {time} UTC في {date}، وقد أُدير مع دوران الشمس منذئذ: ضوء فوق بنفسجي متطرف عند {wl} أنغستروم من غاز قريب من مليون درجة في الحلقات فوق السطح، بألوان SDO الزائفة ومرسوم أسطع. أما الجانب البعيد، الذي لم يره، فمرسوم من نموذج بالألوان الزائفة نفسها، ويمتزج الاثنان حيث يلتقيان. وهي صورة تصفح، وليست للعلم. بإذن من NASA/SDO وفرق AIA وEVE وHMI العلمية.",
    "loops": "الحلقات الذهبية فوق {n} من مناطق اليوم النشطة توضيحية: أماكنها من NOAA، أما أشكالها وارتفاعاتها وعددها فلا. وفي المظهر المقيس تُزال.",
    "loopsOne": "الحلقات الذهبية فوق إحدى مناطق اليوم النشطة توضيحية: المكان من NOAA، أما الأشكال والارتفاعات والعدد فلا. وفي المظهر المقيس تُزال.",
    "none": "تعذرت قراءة أي صورة للشمس اليوم، فيُرسم القرص كله."
  },
  "r12Nearby": {
    "castShadows": "ظلاله تلقيها ارتفاعات التضاريس نفسها، من {title}، حيث تقف الشمس الآن وبالمقياس الحقيقي: مقيسة، بارتفاع واحد كل 670 م في أفضل الأحوال، فلا تُلقي فوهة أصغر من نحو كيلومترين أي ظل.",
    "sunriseModelled": "لونه عند الشروق والغروب منمذج: ضوء الشمس محمرّ بالهواء الذي لامسه، بتشتت رايلي فقط."
  },
  "r12Giants": {
    "spot": "إلا واحدة: البقعة الحمراء العظمى موضوعة عند خط الطول {l2}° في النظام II، محمولة من حيث قاسها فريق JUPOS والجمعية الفلكية البريطانية في {date} ({at}°) بمعدل {rate}° في الشهر، وهو منتصف الانجرافين اللذين قاساهما في تلك السنة ({lo} و{hi})، فقد تكون الآن على بعد {pm}° على أي من الجانبين. وتُدار الخريطة لتضعها هناك، وتدور معها سحبها الأخرى.",
    "rings": {
      "uranus": "حلقاته عند أبعادها المقيسة وبقتامتها الحقيقية: تعكس جسيماتها نحو 1.5 % من الضوء، أي جزءًا من ثلاثين مما تعكسه سحبه، فهي أمام الكوكب خيوط داكنة؛ وهي مرسومة أعرض بـ10 مرات مما هي لتظهر، ويرفعها تعريض «عميق» 4 مرات، كما يفعل التعريض الطويل",
      "jupiter": "حلقته الخافتة عند الأبعاد والأعماق البصرية التي تعطيها صحيفة حقائق NASA: الهالة والحلقة الرئيسية، غبار وحبيبات داكنة تحجب بضعة أجزاء من المليون من الضوء؛ أما الحلقتان الخافتتان الأرق وراءهما فغير مرسومتين. ومن جهة الشمس لا يكاد يُرى شيء؛ ومع الشمس خلفه يلقي الغبار الضوء إلى الأمام فيظهر، كما ظهر لـGalileo وNew Horizons من الجانب الليلي. ولكي يظهر أصلًا يُرسم أسطع بـ8 000 مرة مما هو في تعريض «الكاميرا» وبـ40 000 مرة في «عميق»؛ وفي «العين» لا يُرسم، وهذا ما سيبدو عليه، ولا يُرسم كذلك في أدنى جودة. والهالة بسُمك نحو 10 000 كم وتُرسم مسطحة، لا أسطع مما يسمح به سمكها؛ وكيف تخبو الهالة نحو الداخل وتزداد الحلقة الرئيسية كثافة نحو حافتها الخارجية الحادة، وما حصة الغبار من الضوء، وكم يلقيه إلى الأمام، ولون الحلقة المحمر، وأسطع ما تُرسم به، كل ذلك توضيحي"
    }
  },
  "r12Plumes": {
    "line": "الأعمدة مرسومة كما رُئيت: {list}.",
    "item": "{name}، بارتفاع نحو {km} كم ({by}، {when})",
    "jets": "نفّاثات الخطوط النمرية الأربعة، بارتفاع {km} كم على الأقل ({by}، {when})",
    "truth": "أماكنها وارتفاعاتها مقيسة؛ أما أقواس الحبيبات فنموذج، وضوؤها ممدود لتُرى. وقد لا تثور الآن.",
    "stripes": "الخطوط مرسومة مستقيمة من مراكز وأطوال القاموس الجغرافي، وأماكن النفّاثات الـ101 على امتدادها نموذج.",
    "column": "أعمدة داكنة حملتها الرياح إلى الغرب عند قممها؛ وعرض العمود غير معروف ومرسوم ضيقًا.",
    "hot": "النقاط البرتقالية على الجانب الليلي بقع ساخنة تتوهج فيها الحمم ({list}): أماكنها مقيسة، وسطوعها لا.",
    "film": "في المظهر السينمائي تطير الحبيبات في أقواسها أسرع من الساعة بـ{k} مرة.",
    "still": "هي ثابتة، كما في المظهر المقيس أو عند تقليل الحركة.",
    "review": "لم يراجعه فلكي بعد.",
    "span": "{a} إلى {b}"
  },
  "r12Clusters": {
    "rows": {},
    "templates": {
      "starsLabel": "نجومه",
      "lightLabel": "ضوؤها",
      "depthLabel": "عمقها",
      "reviewLabel": "المراجعة",
      "globularStars": "نموذج لنوعه، وليس نجومه هو: {n} نجمًا أسطع من نقطة الانعطاف، موضوعة بمنحنى King مع نصف القطر النووي لدى Harris ({rc} سنة ضوئية) ونصف القطر المدّي ({rt}). عددها وسطوعها وألوانها نموذج.",
      "globularLight": "معًا نحو {pct}% من ضوء العنقود (القدر المطلق {mv})؛ والنجوم الخافتة التي لا تمثلها نقطة هي الوهج. مرسوم حتى القدر 10، كما يُظهره تعريض الكاميرا.",
      "globularReal": "نجومه هو: أسطع {n} من {of} عضوًا قاسها Gaia (Vasiliev وBaumgardt 2021، احتمال انتماء لا يقل عن {p}، داخل نصف قطر المد)، مرسومة حتى القدر 10 كما يُظهرها تعريض كاميرا. مقيس: أماكنها في السماء وسطوعها ولونها. لا يستطيع Gaia فصل المركز المزدحم، فتنقص نجوم هناك؛ ويمثلها التوهج.",
      "globularRealDepth": "مُنمذَج: كم تبعد كل نجمة أمام مركز العنقود أو خلفه. لا يستطيع Gaia قياس ذلك على هذه المسافة، فيُسحب من منحنى King مع نصف قطر النواة عند Harris ({rc} سنة ضوئية) ونصف قطر المد ({rt}). يستخدم السطوع المطلق مسافة الخريطة واحمرار Harris؛ والألوان تقريبية.",
      "openStars": "{n} عضوًا من Gaia (Hunt وReffert 2023، {name})، لكل منهم احتمال عضوية لا يقل عن {p}، داخل نصف قطره المدّي. مرسومة حتى القدر 10، كما يُظهرها تعريض الكاميرا.",
      "openStarsHyg": "{n} عضوًا من Gaia (Hunt وReffert 2023، {name})، لكل منهم احتمال عضوية لا يقل عن {p}، داخل نصف قطره المدّي؛ و{h} أسطع منها هي نجوم فهرس الخريطة نفسه. مرسومة حتى القدر 10، كما يُظهرها تعريض الكاميرا.",
      "openDepthSome": "{m} موضوعة باختلاف منظرها الخاص؛ والأخرى، وعددها {k}، على بعد العنقود، وعمقها داخله منمذج.",
      "openDepthNone": "اتجاهاتها مقيسة؛ وعمقها داخل العنقود منمذج، لأن اختلاف منظر النجم الواحد على هذا البعد غير دقيق بما يكفي.",
      "review": "لم يراجع فلكي هذا النموذج بعد."
    }
  },
  "a45": {
    "farNote": "كم يبعد الآن ({how})، من انزياحه نحو الأحمر {z} في كون Planck 2018",
    "comoving": "المسافة المصاحبة",
    "pulsarDistance": [
      "من اختلاف المنظر الخاص بالنجم النابض",
      "بعد العنقود الكروي أو بقايا المستعر الأعظم أو الجرم الآخر الذي ينتمي إليه",
      "تقدير نموذج من الإشارة الراديوية (نموذج YMW16 للإلكترونات الحرة في المجرة)، وليس قياسًا: وقد يكون بعيدًا عن الصواب"
    ],
    "shape": {
      "galaxy": "علامة على البعد الذي يعطيه انزياحه نحو الأحمر؛ والمجرة بهذا البعد بضعة بكسلات عرضًا على الأكثر، فلا يُرسم شكلها",
      "browndwarf": "حلقة عند بعده المقيس؛ والقزم البني نقطة بهذا المقياس ولا يصدر ضوءًا مرئيًا يكاد يُذكر",
      "whitedwarf": "حلقة عند بعده المقيس؛ والقزم الأبيض نفسه نقطة بهذا المقياس",
      "cluster": "علامة عند مركز العنقود بالأشعة السينية؛ ولا تُرسم المجرات الأعضاء إلا لعناقيد Virgo وComa وFornax وPerseus (مرحلة المجموعة المحلية)"
    },
    "quasarZ7": "كوازار نراه كما كان بعد نحو {age} مليون سنة من الانفجار العظيم: واحد من {n} معروفة وراء الانزياح نحو الأحمر 7.",
    "unplaced": {
      "unnamed": "نجم HYG {id}",
      "lead": "{name} نجم في الاتجاه الذي تنظر إليه؛ ولم يقس أحد كم يبعد",
      "leadColour": "{name} {a} نجم {colour} في الاتجاه الذي تنظر إليه؛ ولم يقس أحد كم يبعد",
      "note": "مرسوم على السماء وليس في أي مكان من الفضاء، لأن المكان يحتاج إلى بعد.",
      "cite": "HYG Stellar Database v4.4 (CC BY-SA 4.0): الاتجاه والقدر فقط"
    }
  },
  "r12Far": {
    "quasar": {
      "shape": "نقطة ساطعة حيث يضعها انزياحه نحو الأحمر، مع حلقة تعلّم المكان؛ وقرصه ونفّاثه أصغر بكثير من أن يُرسما",
      "host": "تُرسم مجرته المضيفة خافتة ومستديرة بالحجم الزاوي الذي يعطيه المصدر، {size} ثانية قوسية عرضًا كما تُرى من هنا؛ وهذا في الحقيقة نحو {ly} سنة ضوئية. أما تفلطحها وميلها فغير مرسومين.",
      "point": "لا يعطي المصدر حجمًا لمجرته المضيفة، فلا يُرسم شيء."
    },
    "cluster": {
      "members": "{n} مجرة عضوًا من {catalogue}؛ {own} منها عند أبعاد قيست واحدة واحدة.",
      "membersNoOwn": "{n} مجرة عضوًا من {catalogue}.",
      "distanceSbf": "يبعد العنقود {mpc} ميغابارسك ({mly} مليون سنة ضوئية)، وهو متوسط أبعاد وُجدت من تقلبات السطوع السطحي.",
      "distanceZ": "يبعد العنقود {mly} مليون سنة ضوئية: متوسط انزياح أعضائه نحو الأحمر ({z})، محمولًا إلى مسافة مصاحبة في كون الخريطة الوحيد.",
      "depthMeasured": "المجرة التي لا بعد خاص بها تُنشر في العمق بتشتت العنقود المقيس، {rms} ميغابارسك؛ وذلك الوضع نموذج.",
      "depthModelled": "لا مجرة هنا لها بعد خاص بها، فتُنشر في العمق بالاتساع نفسه الذي في السماء، كأن العنقود كروي؛ وذلك الوضع نموذج.",
      "size": "كل مجرة بعرض ما يقوله نصف قطر نصف الضوء في الفهرس، مرسومة شكلًا مستديرًا ساطعًا في مركزه؛ أما تفلطحها وميلها فغير مرسومين."
    }
  },
  "deepRing": {
    "card": {
      "m57": "ضوؤه مأخوذ من صورة Hubble الفوتوغرافية، وشكله من O’Dell وFerland وHenney وPeimbert (2013): حلقة سميكة مائلة 13.5°، تُرى من قرب محورها، والغاز الأزرق في وسطها مرسوم ممتدًا نحونا وبعيدًا عنا. وألوانه ألوان الصورة، التُقطت عبر مرشحات ضيقة. لم يراجعه فلكي بعد.",
      "m27": "ضوؤه مأخوذ من صورة NOIRLab الفوتوغرافية، معروضًا بألوان غازاته نفسها؛ وشكله إعادة بناء: الخصر الساطع حلقة سميكة تُرى من جانبها تقريبًا، والأذنان الأخفت فصاه، بحسب سرعات القشور التي قاسها Meaburn وآخرون (2005). لم يراجعه فلكي بعد.",
      "southern-ring": "ضوؤه مأخوذ من صورة Webb الفوتوغرافية بالأشعة تحت الحمراء؛ وشكله يتبع Kastner وآخرين (2024) وDe Marco وآخرين (2022): حلقة تُرى من قرب محورها، وفقاعة عبرها وهالة جزيئية حولهما. لم يراجعه فلكي بعد."
    },
    "rows": {
      "dso-m57": [
        [
          "بعده",
          "اختلاف المنظر (Gaia DR3) لنجمه المركزي، Gaia DR3 2090486618786534784: 1.270 ± 0.044 ملّي ثانية قوسية، نحو 2 570 سنة ضوئية (2 480 إلى 2 660)."
        ],
        [
          "شكله في العمق",
          "معاد بناؤه. حجم الحلقة في السماء وميل محورها الطويل وأي طرف أقرب مقيسة. أما سُمكها وهيئة الغاز عبر وسطها فلا: وهي مرسومة رسمًا توضيحيًا."
        ],
        [
          "المراجعة",
          "لم يراجع فلكي هذا النموذج بعد."
        ]
      ],
      "dso-m27": [
        [
          "شكله في العمق",
          "معاد بناؤه. حجمه وزاويته في السماء وسرعات قشوره مقيسة؛ أما كون الخصر حلقة تُرى من جانبها تقريبًا، وكيف تمتد أذناه نحونا وبعيدًا عنا، فهو القراءة المعتادة لسديم بهذا المظهر، ومرسوم رسمًا توضيحيًا."
        ],
        [
          "ألوانه",
          "ألوان غازاته نفسها، من المرشحات الضيقة للصورة: الأكسجين أزرق مخضر، والهيدروجين والكبريت أحمر. وقوة إظهار كل منها اختيارنا."
        ],
        [
          "المراجعة",
          "لم يراجع فلكي هذا النموذج بعد."
        ]
      ],
      "dso-southern-ring-nebula": [
        [
          "شكله في العمق",
          "معاد بناؤه. أن حلقته الساطعة تُرى من 15 إلى 30° عن محورها مقيس (Kastner وآخرون، 2024)؛ أما أي جانب أقرب وسُمك الحلقة وطول الفقاعة فتوضيحية."
        ],
        [
          "ألوانه",
          "ضوء تحت أحمر لا تراه عين، أعطاه صانعو صور Webb ألوانًا."
        ],
        [
          "المراجعة",
          "لم يراجع فلكي هذا النموذج بعد."
        ]
      ]
    },
    "how": "تُظهر صور Hubble بألوان ضوء مفردة، مع سرعات الغاز المقيسة عبر السديم، حلقة سميكة تقابلنا تقريبًا: محورها الطويل مائل 13.5°، وطرفه الشمالي الشرقي أقرب إلينا. ويملأ وسطها غاز أسرع يمتد نحونا وبعيدًا عنا على امتداد خط نظرنا (O’Dell وFerland وHenney وPeimbert 2013)."
  },
  "r12Dust": {
    "card": {
      "crab": "قفص من الخيوط حول وهج رياح النجم النابض، على الحدود التي قاسها Martin وMilisavljevic وDrissen (2021). موضع كل خيط منمذج، والألوان تتبع صورة Hubble ذات الألوان الزائفة. لم يراجعه فلكي بعد.",
      "veil": "ضوؤه مأخوذ من صورة NOIRLab الفوتوغرافية، بألوان زائفة، محمولًا على كرة رقيقة بعرض 37 فرسخًا فلكيًا (Fesen وآخرون، 2018): والخيوط هي حافتها تُرى من جانبها. لم يراجعه فلكي بعد.",
      "horsehead": "عتمته مقروءة من صورة NOIRLab الفوتوغرافية: غبار أمام الغاز المتوهج لـIC 434، يمتص ما وراءه ويحمرّه ولا يصدر ضوءًا. لم يراجعه فلكي بعد.",
      "coalsack": "عتمته مقروءة من درب التبانة حوله: سحابة غبار على بعد نحو 590 سنة ضوئية تُخفِت النجوم وراءها وتُحمّرها. حدوده مقيسة وعمقه منمذج. لم يراجعه فلكي بعد.",
      "m78": "ضوؤه صورة NOIRLab الفوتوغرافية: غبار يشتت الضوء الأزرق للنجم الذي أمامه، على وجه سحابة مظلمة. وعمقه معاد بناؤه. لم يراجعه فلكي بعد.",
      "iris": "ضوؤه صورة NOIRLab الفوتوغرافية: غبار يشتت ضوء النجم الفتي HD 200775 في تجويف من سحابته. وعمقه معاد بناؤه. لم يراجعه فلكي بعد.",
      "m45": "ضوؤه صورة NOIRLab الفوتوغرافية: سحابة غبار تنجرف عبر العنقود، أمام نجومه مباشرة، تشتت ضوءها الأزرق (Ritchey وآخرون، 2006). وعمقه معاد بناؤه. لم يراجعه فلكي بعد."
    },
    "rows": {
      "dso-m1": [["شكله","حدود مقيسة وخيوط منمذجة. على امتداد محور النجم النابض لا يوجد غاز أبعد من فرسخين فلكيين عن المركز ولا أقرب من نصف فرسخ فلكي؛ الخصر ضيق ويبرز فصّان (Martin وآخرون، 2021). تشكّل الخيوط قرص عسل بالحجم المقيس، لكن موضع رسم كل خيط منمذج."],["رياح النجم النابض","حلقتان مقيستان ونفاثتان منمذجتان. تحيط بالنجم النابض حلقتان من الأشعة السينية؛ عرض الداخلية سنة ضوئية واحدة، وهما مائلتان 63 درجة عن خط نظرنا. يغادرهما الغاز بنصف سرعة الضوء، ولذلك يكون الجانب المتحرك نحو الناظر أسطع (Ng وRomani، 2004 و2008). طول النفاثتين منمذج."],["ألوانه","توضيحية. تأخذ الخيوط والوهج ألوانها من صورة Hubble ذات الألوان الزائفة في الموضع نفسه من السماء. رياح النجم النابض ضوء من الأشعة السينية لا تراه أي عين، وهي مرسومة بالأزرق البنفسجي."],["على الساعة","شوهد النجم ينفجر عام 1054، والسحابة تكبر بنحو عُشر واحد في المئة كل سنة (مقيس). يكبر النموذج مع ساعة التطبيق ابتداءً من 1054؛ أما كيف تغيّر النمو عبر القرون فمنمذج."],["المراجعة","لم يراجع فلكي هذا النموذج بعد."]],
      "dso-veil-nebula": [
        [
          "شكله في العمق",
          "معاد بناؤه: كرة بعرض 37 فرسخًا فلكيًا، الحجم والبعد اللذان قاسهما Fesen وآخرون (2018). وسُمك القشرة توضيحي."
        ],
        [
          "ألوانه",
          "ألوان زائفة: المرشحات الضيقة في الصورة للأكسجين والكبريت والهيدروجين، حوّلها صانع الصورة إلى ألوان."
        ],
        [
          "المراجعة",
          "لم يراجع فلكي هذا النموذج بعد."
        ]
      ],
      "dso-horsehead-nebula": [
        [
          "شكله في العمق",
          "معاد بناؤه. الغبار أمام الغاز المتوهج لـIC 434، كما رُصد؛ أما كم هو أمامه وما سُمكه فتوضيحي."
        ],
        [
          "ما يفعله الغبار",
          "يمتص فقط: النجوم والوهج وراءه تخفت، وفي الأزرق أكثر منها في الأحمر، فتبدو أكثر احمرارًا. ولا يصدر ضوءًا خاصًا به."
        ],
        [
          "المراجعة",
          "لم يراجع فلكي هذا النموذج بعد."
        ]
      ],
      "dso-coalsack": [["حدوده وعمقه","الحدود مقيسة على خريطة درب التبانة المرسومة هنا (NASA، من تعداد النجوم في Gaia): منطقة معتمة واحدة بنحو 7 في 4 درجات. البقع المعتمة القريبة سحب أخرى وهي غير مرسومة. العمق منمذج: صفيحة رقيقة غير مستوية على بعد واحد."],["مدى عتمته","مقروء من مقدار ما يكون درب التبانة هنا أغمق مما هو على البعد نفسه من خطه الأوسط قريبًا. وهذا تقدير وأقل مما تعطيه خرائط الأشعة تحت الحمراء، لأن النجوم أمام السحابة تضيف ضوءها."],["ما يفعله الغبار","يمتص فقط: النجوم وراءه تخفت وتحمرّ. أما النجوم أمامه فلا. وجزء من العتمة نحو الشمال الشرقي سحابة ثانية بعيدة جدًا خلفه، مرسومة هنا على البعد القريب."],["المراجعة","لم يراجع فلكي هذا النموذج بعد."]],
      "dso-m78": [
        [
          "شكله في العمق",
          "معاد بناؤه: الغبار المضاء صفيحة، ونجمها أمامها وسحابة مظلمة وراءها. والأعماق توضيحية."
        ],
        [
          "من جانب آخر",
          "منمذج: يشتت الغبار ضوءًا إلى الأمام أكثر مما يشتته جانبيًا، فمن جانب آخر يبدو الغبار نفسه أسطع أو أخفت."
        ],
        [
          "المراجعة",
          "لم يراجع فلكي هذا النموذج بعد."
        ]
      ],
      "dso-iris-nebula": [
        [
          "شكله في العمق",
          "معاد بناؤه: الجدران المضاءة صفيحة، والنجم أمامها وسحابة مظلمة وراءها. والأعماق توضيحية."
        ],
        [
          "من جانب آخر",
          "منمذج: يشتت الغبار ضوءًا إلى الأمام أكثر مما يشتته جانبيًا، فمن جانب آخر يبدو الغبار نفسه أسطع أو أخفت."
        ],
        [
          "المراجعة",
          "لم يراجع فلكي هذا النموذج بعد."
        ]
      ],
      "dso-m45": [
        [
          "شكله في العمق",
          "معاد بناؤه. الغاز أمام النجوم، كما يُظهر ضوؤها؛ أما كم هو أمامها وما سُمك الغبار فتوضيحي، وأعماق النجوم نفسها داخل العنقود نموذج ثابت، وليست مقيسة."
        ],
        [
          "ما يفعله الغبار",
          "يشتت ضوء النجوم، والأزرق أكثر، فيتوهج أزرق حول ألمعها، Merope وMaia أكثر من غيرهما. وهو سحابة عابرة، وليس ما وُلدت منه النجوم."
        ],
        [
          "المراجعة",
          "لم يراجع فلكي هذا النموذج بعد."
        ]
      ]
    },
    "how": "يطير غاز البقايا إلى الخارج بسرعة ثابتة، فتقول سرعته نحونا أو بعيدًا عنا كم هو أمام المركز أو خلفه. وبهذه الطريقة حوّل Martin وMilisavljevic وDrissen (2021) 310 000 طيف لسديم السرطان إلى شكله."
  },
  "r12Navigate": {
    "chainLabel": "أين هو",
    "chainTitle": "طِر إلى {name}",
    "milkyWay": "درب التبانة",
    "outside": "خارج درب التبانة",
    "the": [
      "الشمس",
      "القمر",
      "درب التبانة"
    ],
    "theWord": "\u200b",
    "backParent": "العودة إلى {parent}",
    "backParentTitle": "طِر إلى {parent}",
    "legendTitle": "افتح دليل الرموز: معنى كل كلمة من هذه",
    "label": "أين أنت",
    "title": "أين الكاميرا على السلّم، من الأرض إلى المجموعة المحلية",
    "back": "رجوع",
    "backTo": "العودة إلى {name}",
    "sep": "›",
    "rungs": {
      "earth": "الأرض",
      "sun": "المجموعة الشمسية",
      "stellar": "النجوم القريبة",
      "galaxy": "درب التبانة",
      "local-group": "المجموعة المحلية"
    },
    "beyond": "ما وراء المجموعة المحلية",
    "notes": {
      "sun": "مُسرَّع: الشمس تبعد {distance}",
      "stellar": "مُسرَّع: أقرب نجم يبعد {distance}",
      "galaxy": "مُسرَّع: مركز مجرتنا يبعد {distance}",
      "local-group": "مُسرَّع: أندروميدا تبعد {distance}"
    }
  },
  "r12Search": {
    "group": "{label} · {n}",
    "groups": {
      "SUN": "الشمس",
      "ROCKY_PLANET": "كواكب صخرية",
      "GAS_GIANT": "عمالقة غازية",
      "ICE_GIANT": "عمالقة جليدية",
      "RINGS": "حلقات",
      "VOLCANIC_MOON": "قمر بركاني",
      "ICY_MOON": "أقمار جليدية",
      "TITAN": "قمر ذو غلاف جوي",
      "AIRLESS_MOON": "أقمار بلا هواء",
      "DWARF_PLANET": "كواكب قزمة",
      "ASTEROID": "كويكبات",
      "COMET": "مذنبات",
      "ARTIFICIAL_SATELLITE": "أقمار اصطناعية",
      "LAUNCH_AND_ROCKET": "إطلاقات وصواريخ",
      "SPACE_PROBE": "مسابر فضائية",
      "LANDING_SITE": "مواقع هبوط",
      "EXOPLANET": "كواكب خارجية",
      "STAR": "نجوم",
      "BINARY_AND_MULTIPLE": "نجوم ثنائية ومتعددة",
      "COMPACT_REMNANT": "نجوم ميتة",
      "BLACK_HOLE": "ثقوب سوداء",
      "OPEN_CLUSTER": "عناقيد مفتوحة",
      "GLOBULAR_CLUSTER": "عناقيد كروية",
      "EMISSION_NEBULA": "سدم انبعاثية",
      "PLANETARY_NEBULA": "سدم كوكبية",
      "DARK_NEBULA": "سدم مظلمة",
      "REFLECTION_NEBULA": "سدم انعكاسية",
      "SUPERNOVA_REMNANT": "بقايا مستعرات عظمى",
      "GALAXY_SPIRAL": "مجرات حلزونية",
      "GALAXY_IRREGULAR": "مجرات غير منتظمة",
      "GALAXY_ELLIPTICAL": "مجرات إهليلجية",
      "GALAXY_INTERACTION": "مجرات متفاعلة",
      "AGN_QUASAR": "كوازارات",
      "GALAXY_GROUP": "مجموعات مجرات",
      "GROUND_SITE": "محطات أرضية",
      "ODDITY": "غرائب"
    },
    "other": "أشياء أخرى",
    "byName": "بالاسم",
    "of": "{label} {world}",
    "only": "نماذج ثلاثية الأبعاد",
    "onlyTitle": "اعرض فقط ما يُرسم من نموذج ثلاثي الأبعاد: نموذج حقيقي أو إعادة بناء",
    "real": "نموذج ثلاثي الأبعاد حقيقي",
    "rebuilt": "إعادة بناء ثلاثية الأبعاد",
    "noneWithModel": "ليس لأي منها نموذج ثلاثي الأبعاد.",
    "counting": "نعدّ…"
  },
  "r12Access": {
    "motion": {
      "panelTitle": "الحركة",
      "choices": {
        "on": "يعمل",
        "off": "متوقف"
      },
      "titles": {
        "on": "ينساب الطيران وتتقدم الرحلات وحدها، كما صُممت الخريطة",
        "off": "كل طيران انتقال فوري، ولا يتحرك شيء لم يُقَس أنه يتحرك، وتنتظر الرحلة «التالي»"
      },
      "device": "جهازك يطلب حركة أقل، فهي متوقفة."
    },
    "summary": {
      "label": "ما على الشاشة",
      "stage": "ننظر إلى {stage}.",
      "selected": "المحدد: {name}، {kind}.",
      "nothing": "لا شيء محدد.",
      "trip": "محطة الرحلة {n} من {count}: {title}.",
      "tripIntro": "رحلة {title} مفتوحة.",
      "measured": "مرسوم كما قيس."
    }
  },
  "r13Deep": {
    "card": {
      "dso-tarantula-nebula": "ضوؤه قرب خط نظرنا صورة Webb الفوتوغرافية؛ وغازه نموذج لتجويف حول العنقود R136 داخل قشرة من غاز متوهج تحصرها سحب جزيئية، عن Pellegrini وBaldwin وFerland (2011). لم يراجعه فلكي بعد.",
      "dso-m43": "ضوؤه مأخوذ من صورة ESO الفوتوغرافية، وشكله معاد بناؤه تجويفًا أصغر على السحابة المظلمة نفسها التي لسديم الجبار، يضيئه النجم NU Orionis. لم يراجعه فلكي بعد.",
      "dso-m51": "مبني من ميله وبنيته المنشورين: مجرة حلزونية ذات ذراعين تُرى من الوجه تقريبًا، ورفيقتها NGC 5195 خلف طرف ذراعها الشمالية، والذراع التي تصل إليها؛ والأعماق نموذج. لم يراجعه فلكي بعد.",
      "dso-m81": "مبني من ميله وبنيته المنشورين: انتفاخ قديم كبير، وذراعان ملتفتان بإحكام والغبار على حافتيهما الداخليتين. لم يراجعه فلكي بعد.",
      "dso-m101": "مبني من ميله وبنيته المنشورين: قرص كبير يُرى من الوجه تقريبًا، وأذرع كثيرة ومناطق تكوّن النجوم العملاقة فيه حيث تضعها السماء. لم يراجعه فلكي بعد.",
      "dso-m104": "مبني من ميله وبنيته المنشورين: انتفاخ مستدير ضخم وقرص رقيق يُرى من جانبه تقريبًا، وحلقة غباره أمامه. لم يراجعه فلكي بعد.",
      "dso-antennae-galaxies": "مجرتان تتصادمان حيث تضعهما السماء، وذنباهما المدّيان؛ وكم يبعد كل جزء، أمامًا أو خلفًا، نموذج عن محاكاة التصادم. لم يراجعه فلكي بعد.",
      "dso-m83": "مبني من ميله وبنيته المنشورين: مجرة حلزونية ذات قضيب تُرى من الوجه تقريبًا، وأذرعها غنية بالنجوم الفتية والهيدروجين المتوهج. لم يراجعه فلكي بعد.",
      "dso-ngc-1300": "مبني من بنيته المنشورة: قضيب طويل وممرات غبار على حافتيه الأماميتين وذراعان من طرفيه، طابقنا شكلهما مع صورة Hubble الفوتوغرافية. لم يراجعه فلكي بعد.",
      "dso-centaurus-a": "مبني من أرقام منشورة: مجرة إهليلجية عملاقة يعبرها قرص ملتو من الغبار والنجوم الفتية، عن نموذج مطابق لصور Spitzer؛ ونفّاثاها مرسومان بألوان زائفة، لأنهما يتألقان بالأشعة السينية والموجات الراديوية، لا بالضوء المرئي. لم يراجعه فلكي بعد."
    }
  },
  "compare": {
    "row": "قارن",
    "hint": "بالمقياس",
    "missing": "—",
    "none": "لا شيء",
    "yes": "نعم",
    "no": "لا",
    "range": "{a} إلى {b}",
    "numUnit": "{num} {unit}",
    "modeLabel": "العرض",
    "modes": {
      "pair": "جنبًا إلى جنب",
      "lab": "كل العوالم"
    },
    "withLabel": "قارن مع",
    "scaleLabel": "المقياس",
    "scales": {
      "true": "بالمقياس",
      "same": "العرض نفسه"
    },
    "propLabel": "رتّب كل العوالم بحسب",
    "props": {
      "across": "القطر",
      "mass": "الكتلة",
      "gravity": "الجاذبية",
      "temp": "الحرارة",
      "spin": "طول الدورة",
      "year": "طول السنة",
      "dist": "البعد عن الشمس",
      "moons": "عدد الأقمار"
    },
    "names": {
      "sun": "الشمس",
      "mercury": "عطارد",
      "venus": "الزهرة",
      "earth": "الأرض",
      "moon": "القمر",
      "mars": "المريخ",
      "jupiter": "المشتري",
      "saturn": "زحل",
      "uranus": "أورانوس",
      "neptune": "نبتون",
      "pluto": "بلوتو"
    },
    "the": {
      "sun": "الشمس",
      "moon": "القمر"
    },
    "wider": "عرض {big} يعادل {n} مرة عرض {small}.",
    "same": "{a} و{b} بعرض متقارب تقريبًا.",
    "figure": "{a} و{b}، مرسومان {how}.",
    "figureTrue": "بمقياس واحد",
    "figureSame": "بالعرض نفسه، لا بالمقياس",
    "tableLabel": "{a} بجانب {b}",
    "rows": {
      "across": "القطر",
      "mass": "الكتلة",
      "gravity": "الجاذبية",
      "temp": "الحرارة",
      "spin": "الدورة الواحدة تستغرق",
      "year": "السنة هناك",
      "dist": "عن الشمس",
      "air": "الغلاف الجوي",
      "pressure": "ضغط الهواء",
      "moons": "الأقمار",
      "rings": "الحلقات"
    },
    "units": {
      "km": "كم",
      "earthOne": "× الأرض",
      "earths": "× الأرض",
      "g": "م/ث²",
      "c": "°م",
      "hours": "ساعة",
      "days": "يوم",
      "years": "سنة",
      "au": "و.ف",
      "bar": "بار",
      "microbar": "µبار"
    },
    "notes": {
      "average": "المتوسط",
      "flattened": "في المتوسط؛ وهو مفلطح",
      "range": "نطاقه",
      "bar1": "عند مستوى 1 بار",
      "edge": "عند الحافة المرئية",
      "photosphere": "السطح المرئي",
      "retro": "يدور إلى الوراء",
      "sunSpin": "عند خط العرض 16°؛ تدور مرة كل نحو 25 يومًا عند خط الاستواء ونحو 34 يومًا عند القطبين",
      "withEarth": "مع الأرض",
      "exosphere": "غلاف خارجي رقيق",
      "photosphereAir": "في الغلاف الضوئي، بعدد الذرات",
      "airVolume": "بالحجم"
    },
    "air": {
      "part": "{share}% {gas}",
      "join": "، ",
      "almostNone": "يكاد لا يوجد",
      "noSurface": "بلا سطح"
    },
    "gas": {
      "hydrogen": "هيدروجين",
      "helium": "هيليوم",
      "methane": "ميثان",
      "nitrogen": "نيتروجين",
      "oxygen": "أكسجين",
      "argon": "أرغون",
      "carbon dioxide": "ثاني أكسيد الكربون"
    },
    "source": "صحائف حقائق الكواكب لدى NASA، قُرئت {date}.",
    "giantNote": "العملاق بلا سطح: جاذبيته وحرارته عند مستوى 1 بار.",
    "moonsNote": "أعداد الأقمار مأخوذة من قائمة JPL للأقمار المعروفة، وقد قُرئت في {date}؛ وهي تزداد كلما تأكدت أقمار جديدة.",
    "spinNote": "الشمس لا تدور كجسم واحد: قيمة الصحيفة عند خط العرض 16°، ويدور خط الاستواء أسرع من القطبين.",
    "drawnTrue": "مرسومة بمقياس واحد من متوسط نصف قطر كل منها، وليست صورًا فوتوغرافية.",
    "drawnSame": "العرض نفسه، فليست بالمقياس. وتحتفظ الحلقات بحصتها منه.",
    "tiny": "أقل من بكسل هنا، فيُرسم {name} نقطة.",
    "ringsDrawn": "الحلقات مائلة من أجل الصورة؛ وأنصاف أقطارها من NASA.",
    "labLog": "الأعمدة لوغاريتمية، لتبقى القيم الصغيرة ظاهرة.",
    "labLinear": "الأعمدة متناسبة مع العدد.",
    "labTitle": "قارن مع {name}",
    "thisCard": "العالم على هذه البطاقة"
  },
  "passportKinds": {
    "kindsTitle": "ما فتحت، بحسب النوع",
    "noKinds": "لا شيء لعدّه بحسب النوع بعد.",
    "kinds": {
      "worlds": "الكواكب والأقمار والشمس",
      "stations": "محطات فضائية",
      "satellites": "أقمار اصطناعية وصواريخها",
      "spacecraft": "مسابر وتلسكوبات فضائية",
      "small": "مذنبات وكويكبات",
      "stars": "نجوم",
      "exoplanets": "كواكب نجوم أخرى",
      "deep": "سدم ومجرات والفضاء العميق",
      "earth": "أماكن وطقس على الأرض"
    },
    "notedTitle": "مسجّل",
    "noNoted": "لا شيء مسجّل بعد. افتح مكانًا على الخريطة.",
    "notedFine": "اليوم الذي رُئي فيه أول مرة أن ملاحظة صحّت في هذا المتصفح. محفوظ هنا، ولا يُرتَّب ولا يُرسل أبدًا.",
    "noted": {
      "first": {
        "name": "أول مكان",
        "said": "فتحت مكانًا على الخريطة."
      },
      "planets": {
        "name": "الكواكب الثمانية كلها",
        "said": "فتحت كل كوكب، من عطارد إلى نبتون."
      },
      "station": {
        "name": "محطة فضائية",
        "said": "فتحت محطة في المدار."
      },
      "craft": {
        "name": "مركبة هناك",
        "said": "فتحت مسبارًا أو تلسكوبًا فضائيًا."
      },
      "small": {
        "name": "مذنب أو كويكب",
        "said": "فتحت جرمًا صغيرًا من المجموعة الشمسية."
      },
      "star": {
        "name": "نجم",
        "said": "فتحت نجمًا غير الشمس."
      },
      "exoplanet": {
        "name": "كوكب نجم آخر",
        "said": "فتحت كوكبًا يدور حول نجم آخر."
      },
      "deep": {
        "name": "الفضاء العميق",
        "said": "فتحت سديمًا أو مجرة أو عنقودًا."
      },
      "trip": {
        "name": "رحلة حتى نهايتها",
        "said": "أنهيت رحلة موجّهة."
      },
      "eyes": {
        "name": "رأيته بعينيك",
        "said": "وضعت علامة على شيء أنك رأيته."
      },
      "every": {
        "name": "واحد من كل نوع",
        "said": "فتحت شيئًا واحدًا على الأقل من كل نوع أعلاه."
      }
    }
  },
  "photoCompare": {
    "title": "قارن بالصورة الفوتوغرافية",
    "reconstruction": "إعادة بناء",
    "photograph": "صورة فوتوغرافية",
    "valueText": "{n}% صورة فوتوغرافية",
    "flying": "ننتقل إلى حيث التُقطت الصورة.",
    "note": "ترسم الخريطة نموذجًا ثلاثي الأبعاد. أما الصورة الفوتوغرافية فتظهر هنا فقط: مسطحة ومواجهة للشمس، فإذا أدرت وجهك عنها تخفت."
  },
  "entrances": {
    "label": "ثلاث طرق للدخول",
    "tonight": "الليلة",
    "tonightTitle": "ما فوق رأسك الليلة، من مكانك",
    "explore": "استكشف",
    "exploreTitle": "تجوّل في الخريطة كلها",
    "trip": "رحلة موجّهة",
    "tripTitle": "يبدأ أول رحلة موجّهة في القائمة"
  },
  "momentPlayer": {
    "micro": "لحظة",
    "play": "تشغيل",
    "pause": "إيقاف مؤقت",
    "replay": "شغّل مجددًا",
    "close": "أغلق اللحظة",
    "chapters": "الفصول",
    "chaptersTitle": "اقفز إلى فصل",
    "share": "انسخ رابطًا إلى هذه الثانية",
    "copied": "نُسخ الرابط",
    "copyFailed": "انسخ هذا الرابط: {url}",
    "director": "المخرج",
    "directorTitle": "أعد الكاميرا إلى المخرج",
    "freeNote": "الكاميرا كاميرتك. اسحب لتنظر حولك؛ و«المخرج» يعيدها.",
    "scrubber": "وقت المهمة",
    "met": "الزمن المنقضي من المهمة",
    "rateTitle": "يجري الوقت هنا أسرع {rate} مما كان",
    "realTime": "الوقت الحقيقي",
    "loading": "نحمّل اللحظة…",
    "missing": "لا لحظة اسمها {id}.",
    "unreachable": "لم تُحمَّل هذه اللحظة. وتُحفظ على هذا الجهاز فقط بعد أن تُفتح مرة واحدة عبر الإنترنت.",
    "modelMissing": "لم يُحمَّل نموذج {model}؛ ومساره ولهبه ما زالا مرسومين.",
    "chapterOf": "الفصل {n} من {m}",
    "quoteBy": "{who}، {at}",
    "truthWords": {
      "measured": "مقيس",
      "reconstructed": "معاد بناؤه",
      "illustrative": "توضيحي"
    },
    "truthLine": "{truth}: {path}.",
    "cutNote": "المراحل مقصوصة من نموذج واحد حاليًا.",
    "drawnNote": "اللهب والبخار والمظلات وتوهج الدخول مرسومة.",
    "groundNote": "الأرضية قرب المنصة توضيحية؛ وخريطة الأرض من Solar System Scope، CC BY 4.0.",
    "groundNoteMars": "الأرضية قرب الموقع توضيحية؛ وخريطة المريخ من Solar System Scope، CC BY 4.0.",
    "keys": "مفتاح المسافة للتشغيل أو الإيقاف المؤقت، والأسهم للخطو، وEscape للإغلاق"
  },
  "momentShelf": {
    "title": "لحظات",
    "note": "مهمات تُعاد على ساعة واحدة، بأوقات الأحداث الحقيقية. المسارات معاد بناؤها أو توضيحية وتقول ذلك.",
    "minutes": "{m} د",
    "all": "كل اللحظات ({n})",
    "fewer": "لحظات أقل",
    "replay": "أعد هذه اللحظة",
    "replayTitle": "أعد {title} على ساعة المهمة",
    "replayNamed": "إعادة عرض {title}",
    "cards": {
      // 1.7.2: — machine-translated and agent-checked 12 Dec 2026 (they were English until then)
      "voskhod-2": {
        "title": "Voskhod 2",
        "when": "من 18 إلى 19 مارس 1965",
        "blurb": "يخرج أليكسي ليونوف من حجرة معادلة ضغط قابلة للنفخ إلى الفضاء اثنتي عشرة دقيقة، ثم يهبط الطاقم يدويًا في التايغا بعيدًا عن حقله."
      },
      "sts-1": {
        "title": "STS-1",
        "when": "من 12 إلى 14 أبريل 1981",
        "blurb": "أول مكوك فضاء: Columbia من المنصة 39A، والمعززات والخزان، و54 ساعة في المدار، وانزلاق على قاع بحيرة Edwards الجاف."
      },
      "hubble-deployment": {
        "title": "إفلات Hubble",
        "when": "25 أبريل 1990",
        "blurb": "ذراع Discovery ترفع تلسكوب Hubble الفضائي من حجرة الحمولة في STS-31، ويتوقف أحد الألواح الشمسية، وفي 19:38 UTC يُترك التلسكوب."
      },
      "falcon9-og2-2": {
        "title": "هبوط Falcon 9 الأول",
        "when": "21 ديسمبر 2015",
        "blurb": "رحلة Falcon 9 رقم 20 تحمل 11 قمرًا اصطناعيًا من ORBCOMM بعيدًا عن كيب كانافيرال، وتعود مرحلتها الأولى بالطيران وتهبط على Landing Zone 1: أول هبوط للمرحلة الأولى من صاروخ مداري."
      },
      "apollo-11": {
        "title": "Apollo 11",
        "when": "من 16 إلى 24 يوليو 1969",
        "blurb": "من المنصة 39A إلى المحيط الهادئ عبر قاعدة الهدوء: الإقلاع، والقمر، والهبوط، والصعود، والعودة."
      },
      "apollo-13": {
        "title": "Apollo 13",
        "when": "من 11 إلى 17 أبريل 1970",
        "blurb": "من المنصة 39A إلى المحيط الهادئ: هبوط لم يحدث، وخزان أكسجين انفجر، والمركبة القمرية قارب نجاة."
      },
      "artemis-ii": {
        "title": "Artemis II",
        "when": "من 1 إلى 10 أبريل 2026",
        "blurb": "من المنصة 39B إلى المحيط الهادئ قبالة سان دييغو، حول الجانب البعيد من القمر. وما حدث فعلًا يُقال إنه حدث، وما كان مخططًا يُقال إنه مخطط."
      },
      "sputnik-1": {
        "title": "Sputnik 1",
        "when": "4 أكتوبر 1957",
        "blurb": "من بايكونور إلى أول دورة حول الأرض: أول قمر صناعي، كرة مصقولة قطرها 585 مم، وصفيرها."
      },
      "curiosity-edl": {
        "title": "هبوط Curiosity",
        "when": "6 أغسطس 2012",
        "blurb": "الدقائق السبع من أعلى الهواء المريخي إلى فوهة غيل: الدرع الحراري والمظلة والحقيبة الصاروخية والرافعة السماوية، على ساعة JPL نفسها."
      },
      "new-horizons-pluto": {
        "title": "New Horizons عند بلوتو",
        "when": "14 يوليو 2015",
        "blurb": "أول زيارة إلى بلوتو: من ست ساعات قبل الاقتراب إلى المرور بسرعة 13.8 كم/ث على مسار JPL نفسه، وبلوتو وشارون قرصان، والهلال يُترك خلفهما."
      },
      "vostok-1": {
        "title": "Vostok 1",
        "when": "12 أبريل 1961",
        "blurb": "يوري غاغارين، دورة واحدة حول الأرض في 108 دقيقة، من بايكونور إلى حقل قرب سميلوفكا."
      }
    }
  },
  "momentStories": {
    // 1.7.2: Apollo 13 and Sputnik 1 — machine-translated and agent-checked 12 Dec 2026 (they were English until then)
    "apollo-13": {
      "title": "Apollo 13: رحلة العودة",
      "blurb": "مجمع الإطلاق 39A، 11 أبريل 1970، إلى المحيط الهادئ في 17 منه: هبوط على القمر لم يحدث، وخزان أكسجين انفجر، ووحدة الهبوط القمرية قاربًا للنجاة.",
      "chIgnition": "Ignition",
      "chLiftoff": "الإقلاع",
      "chStaging": "Staging",
      "chParking": "مدار الانتظار",
      "chTli": "المغادرة إلى القمر",
      "chCoast": "يومان في الطريق",
      "chBang": "الانفجار",
      "chLifeboat": "Aquarius قارب النجاة",
      "chReturn": "على مسار العودة",
      "chMoon": "حول الجانب البعيد",
      "chBurn": "اشتعال العودة",
      "chHome": "ثلاثة أيام في العودة",
      "chSm": "وحدة الخدمة",
      "chUndock": "ترك Aquarius",
      "chEntry": "Entry",
      "chSplash": "Splashdown",
      "ignition": "نحو T−9 ث: تبدأ محركات F-1 الخمسة، المحرك الأوسط أولًا. مجمع الإطلاق 39A، الساعة 2:13 مساءً بالتوقيت الشرقي.",
      "liftoff": "الإقلاع، 19:13:00 UTC، 11 أبريل 1970: جيمس لوفل وجاك سويغرت وفريد هايز، في طريقهم إلى مرتفعات فرا ماورو.",
      "roll": "عند 12.6 ث يدور الصاروخ إلى سمت طيرانه، 72.043 درجة شرق الشمال.",
      "staging": "2:44: تتوقف المحركات الخارجية للمرحلة الأولى وتسقط المرحلة؛ وتشتعل المرحلة الثانية عند 2:45.",
      "tower": "3:21: يُترك برج النجاة.",
      "pogo": "عند 5:30 يتوقف المحرك الأوسط للمرحلة الثانية من تلقاء نفسه، قبل موعده بـ132 ثانية، بعد أن بدأت المرحلة تهتز بشدة. وتحترق المحركات الأربعة الأخرى 34 ثانية أطول للتعويض.",
      "siicut": "9:53: تتوقف المرحلة الثانية وتسقط؛ وتشتعل S-IVB.",
      "parking": "12:30: مدار الانتظار، على ارتفاع 190 في 185 كم. تليه ساعتان ونصف من الفحوص.",
      "tli": "2:35:46: تشتعل S-IVB مجددًا 5 د 51 ث، وترسل المركبة نحو القمر بسرعة تقارب 11 كم/ث.",
      "sep": "3:06:39: تنفصل Odyssey عن S-IVB، وتستدير، وتلتحم مع Aquarius عند 3:19:09. وتسقط ألواح المهايئ الأربعة.",
      "extract": "4:01: تسحب Odyssey وحدة Aquarius من المرحلة المستهلكة، التي تُترك خلفها.",
      "coast": "يومان إلى القمر، مرسومان بنحو 9 000 ضعف السرعة الحقيقية. والمركبة بطول 11 مترًا، فهي نقطة.",
      "tv": "55:53:20: يطلب مركز التحكم بالمهمة تقليبًا روتينيًا لخزانات الأكسجين. انتهى بث تلفزيوني قبل دقائق؛ والطاقم يرتّب المركبة.",
      "bang": "55:54:53، 03:07 UTC في 14 أبريل: دويّ. انفجر خزان الأكسجين 2 واقتلع اللوح الخارجي للحجرة 4 في وحدة الخدمة. مسار اللوح مرسوم، وليس مقيسًا.",
      "problem": "55:55:20: «Okay, Houston, we've had a problem here.» جاك سويغرت؛ تسجيل NASA، يُشغَّل كما سُجّل.",
      "problem2": "55:55:42: «Houston, we've had a problem.» جيمس لوفل؛ تسجيل NASA.",
      "barber": "في غضون دقائق يتسرب أكسجين الخزان 1 أيضًا. خلايا الوقود تصنع كهرباء المركبة وماءها من ذلك الأكسجين، وهي تتعطل.",
      "lifeboat": "تصبح Aquarius قارب النجاة: بُنيت لتُبقي رجلين أحياء يومين، وعليها أن تُبقي ثلاثة أحياء أربعة أيام. وتُطفأ Odyssey لتُحفظ بطارياتها للدخول.",
      "mcc2": "61:29:43: يشتعل محرك الهبوط في وحدة الهبوط القمرية 34 ث، 11.5 م/ث، ليضع المركبة على مسار يعود إلى الأرض. والمسار المرسوم لا ينعطف لذلك.",
      "impact": "77:56:40: تصطدم S-IVB المستهلكة، التي أُرسلت في المقدمة، بالقمر عند 2.4 جنوبًا 27.9 غربًا، ويسجّلها مقياس زلازل Apollo 12 (غير مرسوم).",
      "farside": "77:08، خلف القمر وبلا اتصال لاسلكي لمدة 25 دقيقة. يمرّ الجانب البعيد على بعد 254 كم في الأسفل عند أقرب نقطة.",
      "closest": "أقرب اقتراب، على ارتفاع 254 كم فوق الجانب البعيد. على بعد نحو 400 000 كم من الأرض: أبعد مما بلغه أي بشر من قبل.",
      "tei": "79:27:39، بعد القمر بساعتين: يشتعل محرك الهبوط 4 د 24 ث، 262 م/ث، ليقدّم موعد الهبوط من 152 ساعة إلى 143 وإلى المحيط الهادئ.",
      "home": "ثلاثة أيام في العودة، في البرد، مع نقص في الماء، والمركبة مُطفأة إلى الحد الأدنى.",
      "mcc3": "105:18: يشتعل محرك الهبوط 14 ث بنسبة 10 بالمئة، 2.4 م/ث، ليزيد انحدار الدخول قليلًا.",
      "mcc4": "137:39:52: تصحيح أخير بمقدار 0.9 م/ث، بالدافعات الصغيرة لوحدة الهبوط القمرية (غير مرسوم).",
      "smsep": "138:01:48، قبل الدخول بـ4 ساعات و39 دقيقة: تُقطع وحدة الخدمة. لوحها مفقود منذ 82 ساعة.",
      "photo": "يصوّر الطاقم الوحدة وهي تبتعد: لوح كامل مفقود وعازل ممزق بارز. الحجرة مرسومة من الصورة AS13-59-8500؛ أما الضرر في صحن هوائي فليس مرسومًا.",
      "undock": "141:30: تُترك Aquarius، التي أبقت ثلاثة رجال أحياء نحو 83 ساعة، بدفع الضغط في نفق الالتحام. وحدة القيادة وحدها الآن.",
      "entry": "142:40:46، حد الدخول، على ارتفاع 122 كم بسرعة 11 كم/ث. الذروة الأولى نحو 5 g.",
      "drogue": "نحو 142:48: مظلتا كبح، ثم ثلاث رئيسية.",
      "mains": "ثلاث مظلات رئيسية تبطئ الكبسولة إلى نحو 9 م/ث.",
      "splash": "142:54:41، 18:07 UTC في 17 أبريل: هبوط في جنوب المحيط الهادئ، على مرأى من USS Iwo Jima. والثلاثة على متنها في غضون 45 دقيقة.",
      "pathAscent": "أوقات أحداث تقرير المهمة، والارتفاعات والمسافات بينها تقريبية",
      "pathTrip": "حالات تقرير المهمة وأوقاتها، ومسار محسوب بالتكامل مع تعديل في سرعة الحقن، وقوس Lambert في العودة؛ وليست بيانات تتبع",
      "pathLm": "ملتحمة بـOdyssey حتى 141:30؛ والانجراف بعد الانفصال توضيحي",
      "pathSm": "توضيحي: سرعة انجراف وحدة الخدمة المستهلكة من اختيارنا",
      "srcReport": "تقرير مهمة Apollo 13، NASA MSC-02680، 1971 (أوقات الأحداث، الحالات، الدخول)",
      "srcJournal": "Apollo 13 Flight Journal، NASA (الاتصالات اللاسلكية، حتى الثانية)",
      "srcClip": "الجملتان اللاسلكيتان: تسجيل NASA، ملكية عامة، من Wikimedia Commons",
      "srcPhoto": "الحجرة 4 في وحدة الخدمة: صورة NASA AS13-59-8500، ملكية عامة، من Wikimedia Commons"
    },
    "sputnik-1": {
      "title": "Sputnik 1: أول قمر صناعي",
      "blurb": "بايكونور، 4 أكتوبر 1957: أول قمر صناعي، كرة مصقولة قطرها 585 مم، من منصة الإطلاق إلى دورته الأولى حول الأرض، مع صفيره.",
      "chPad": "Site 1",
      "chAscent": "الإقلاع",
      "chBoosters": "الكتل الجانبية",
      "chCore": "المرحلة المركزية",
      "chSep": "إطلاق PS-1",
      "chOrbit": "دورة واحدة",
      "ready": "T−10 ث في الموقع 1، بايكونور: الصاروخ 8K71PS، وتحت مخروطه كرة قطرها 585 مم. 19:28:34 UTC في 4 أكتوبر 1957، وهو يوم 5 بالفعل في موقع الإطلاق. مصباح المنصة من عندنا: كانت المنصة مظلمة، والصاروخ مضاء ليُرى.",
      "liftoff": "الإقلاع. تحترق المرحلة المركزية والكتل الجانبية الأربع للصاروخ R-7 معًا؛ وقد نُزع من الصاروخ العسكري رأسه الحربي لهذه المهمة.",
      "regulator": "بعد نحو 16 ث يتعطل منظّم وقود: تحرق المرحلة المركزية الكيروسين أسرع من اللازم، ويزيد دفعها 4 بالمئة معظم الرحلة. وتنجو المهمة من ذلك.",
      "boosters": "T+116 ث: تسقط الكتل الجانبية الأربع، كما تُظهر القياسات عن بعد. وتواصل المرحلة المركزية وحدها.",
      "core": "T+295.4 ث: تتوقف المرحلة المركزية، على ارتفاع 223 كم بسرعة نحو 7.8 كم/ث، قبل موعدها بثانية، حين يرصد مستشعر أن مضخة الكيروسين الفارغة تدور بسرعة مفرطة.",
      "sep": "T+315.3 ث، بعد 19.9 ث من التوقف: يُطلق PS-1. يسقط المخروط، وتنفرد الهوائيات السوطية الأربعة (غير متحركة هنا) ويبدأ المرسل بالعمل.",
      "beep": "تُسمع أولى الإشارات في محطة التتبع IP-1 مدة دقيقتين، حتى يغيب القمر الصناعي تحت الأفق. والصوت هو تسجيل NASA للإشارة.",
      "shadow": "كان الإطلاق بعد منتصف الليل بقليل في الموقع، وفي أول 13 دقيقة يطير PS-1 في ظل الأرض، فهو مرسوم داكنًا. ويدخل ضوء الشمس عند نحو T+13 د.",
      "orbit": "المدار: 215 في 939 كم، 65.1 درجة، 96.2 دقيقة للدورة. وتتبعه المرحلة المركزية (غير مرسومة).",
      "lap": "دورة واحدة في هذا العرض. نفدت البطاريات في 26 أكتوبر، بعد 326 دورة؛ وسقطت الكرة في 4 يناير 1958، بعد نحو 1 440 دورة.",
      "pathAscent": "أوقات الأحداث المنشورة، والارتفاعات والمسافات بينها تقريبية",
      "pathOrbit": "المدار المنشور قطعًا مخروطيًا من نهاية الإطلاق، دورة واحدة؛ وتقلّب القمر الصناعي غير مرسوم",
      "srcWiki": "Sputnik 1، Wikipedia (أوقات الأحداث، المدار، الأبعاد)، نقلًا عن NASA وNSSDC والمصادر الروسية التي تستشهد بها",
      "srcNssdc": "Sputnik 1، NASA NSSDCA Master Catalog (الإطلاق والمدار)",
      "srcClip": "الصفير: تسجيل NASA، ملكية عامة، من Wikimedia Commons"
    },
    // 1.7.2: Voskhod 2 and STS-1 — machine-translated and agent-checked 12 Dec 2026 (they were English until then)
    "voskhod-2": {
      "title": "Voskhod 2: أول سير في الفضاء",
      "blurb": "بايكونور، 18 مارس 1965: يغادر أليكسي ليونوف المركبة عبر غرفة معادلة قابلة للنفخ مدة 12 دقيقة، وبعد يوم يهبط الطاقم يدويًا في التايغا، على بعد 386 كم من حيث كان ينبغي.",
      "chPad": "Site 1",
      "chAscent": "الإقلاع",
      "chOrbit": "Orbit",
      "chEva": "غرفة المعادلة والسير في الفضاء",
      "chBack": "العودة إلى الداخل",
      "chFail": "فشل الهبوط الآلي",
      "chRetro": "اشتعال عكسي يدوي",
      "chEntry": "Entry",
      "chLand": "التايغا",
      "ready": "T−10 ث في الموقع 1، بايكونور: صاروخ Voskhod، وتحت غطائه المركبة Voskhod 3KD وفيها بافل بيلياييف وأليكسي ليونوف. 07:00:00 UTC في 18 مارس 1965. الصاروخ المرسوم هو Vostok-K؛ أما الحقيقي فكانت مرحلته الثالثة مختلفة.",
      "liftoff": "الإقلاع. كما في Voskhod 1 لا سبيل لإلغاء الرحلة في الدقائق الأولى، حتى يُنزع الغطاء.",
      "boosters": "T+119 ث: تسقط الكتل الجانبية الأربع.",
      "shroud": "نحو T+2.5 دقيقة: يُلقى الغطاء، وتظهر المركبة لأول مرة، وغرفة المعادلة Volga مطوية على كرتها.",
      "core": "T+301 ث: تُترك المرحلة المركزية، وتتولى المرحلة الثالثة، Blok I، الدفع 240 ثانية أخرى.",
      "orbit": "المدار: 167 في 475 كم، 64.8 درجة، 90.9 دقيقة للدورة. كرة Vostok، فوقها صاروخ عكسي احتياطي، ومقعدان للطاقم حيث كان في Vostok مقعد قذف.",
      "volga": "ينفخ بيلياييف غرفة المعادلة Volga: نحو 40 أنبوبًا هوائيًا تشدّ أنبوبًا من القماش طوله 2.5 م وعرضه 1.2 م في نحو سبع دقائق. لحظة فعله ذلك من اختيارنا؛ وهي مرسومة ممدودة بالفعل، لا تنتفخ.",
      "depress": "08:28:13 UTC: يفرّغ ليونوف، ببذلة Berkut وحقيبتها الظهرية البيضاء، غرفة المعادلة من الهواء. كانت إلكترونيات المركبة تُبرَّد بهوائها، ولهذا احتاجت إلى غرفة معادلة أصلًا.",
      "hatch": "08:32:54: تُفتح الكوة الخارجية لغرفة المعادلة.",
      "out": "08:34:51: يغادر ليونوف غرفة المعادلة، عاليًا فوق شمال وسط أفريقيا، ويندفع إلى نهاية حبله السري البالغ 5.35 م. أول إنسان في الفضاء خارج مركبة فضائية.",
      "tether": "يثبّت كاميرا على حافة غرفة المعادلة وينظر إلى الأسفل من مضيق جبل طارق إلى بحر قزوين. وضعيته هنا مأخوذة من لقطة من الفيلم.",
      "swell": "انتفخت بذلته في الفراغ: لا يستطيع بلوغ زر الغالق على ساقه لكاميرا صدره، وتصلّب قفازاه وحذاؤه. وليعود إلى الداخل عليه أن يُخرج هواءً من البذلة.",
      "back": "يدخل برأسه أولًا، خلافًا للإجراء، ويعلق جانبيًا في الأنبوب وهو يستدير ليغلق الكوة الخارجية. ويترك ضغط البذلة ينخفض دون حد الأمان لكي ينثني.",
      "inside": "08:47:00: عاد إلى غرفة المعادلة؛ وتُغلق الكوة عند 08:48:40. 12 دقيقة و9 ثوانٍ في الخارج، من فوق شمال وسط أفريقيا إلى شرق سيبيريا.",
      "repress": "08:51:54: يُعاد ضغط غرفة المعادلة. بعد قليل يفجّر بيلياييف المسامير، وتُترك غرفة المعادلة (اللحظة من اختيارنا).",
      "jettison": "تُترك Volga وتتقلب مبتعدة؛ ولا سبيل للمركبة لاستعمالها مجددًا.",
      "auto": "في الدورة 16 يُبرمج نظام الهبوط الآلي من الأرض، لكن أمره «6» لا يُنفَّذ، ويُقال إن السبب عطل في نظام التوجيه نحو الشمس. والاشتعال المخطط في هذا الوقت تقريبًا (توقيته من اختيارنا، تقريبي) لا يحدث.",
      "manual": "07:16 UTC، 19 مارس: تطلب محطة أرضية بنداء Vjezna-3 (بتهجئة Sven Grahn) من الطاقم عبر الموجات القصيرة إيقاف النظام الآلي واستخدام الهبوط اليدوي. ولدى بيلياييف دورة أخرى للاستعداد.",
      "late": "لا يستطيع الرجلان، ببذلتيهما، العودة إلى مقعديهما بعد أن أدار بيلياييف المركبة يدويًا بمنظار التوجيه البصري Vzor. ويتأخر الاشتعال العكسي 46 ثانية.",
      "retro": "اشتعال عكسي يدوي بالمحرك KTDU-60. توقيته ومكانه من اختيارنا: نحو 45 دقيقة قبل الهبوط المنشور، والمصادر لا تذكرهما.",
      "wires": "لا تنفصل وحدة الأجهزة بشكل نظيف؛ وتدور الكرة بعنف حتى تحترق الأسلاك عند نحو 100 كم. (مرسومة منفصلة عند الدخول، أبكر قليلًا.)",
      "entry": "الدخول. الثواني الـ46 تضع المركبة على بعد نحو 386 كم بعد موقع هبوطها المقرر، في غابة مرتفعات كاما العليا شمال بيرم.",
      "chutes": "المظلات. خلافًا لـVostok، لا أحد يُقذف: يهبط الطاقم داخل الكرة، مع صاروخ وقود صلب يشتعل على ارتفاع نحو متر لتليين الملامسة (غير مرسوم).",
      "landing": "09:02:17 UTC: الملامسة عند نحو 59.57 شمالًا 55.47 شرقًا، في ثلج عميق في التايغا، على بعد نحو 180 كم شمال بيرم.",
      "taiga": "لا يعثر طيارو مروحيات البحث على المظلة الحمراء إلا بعد ساعات. ويقضي الطاقم ليلتين في الغابة في 5 تحت الصفر وأبرد قبل أن يتزلجوا إلى مروحية.",
      "pathAscent": "أوقات الأحداث المنشورة، والارتفاعات والمسافات بينها تقريبية",
      "pathOrbit": "المدار المنشور منجرفًا يومًا، والاشتعال العكسي في توقيت ومكان من اختيارنا، والدخول والمظلة مرسومان بينهما",
      "srcWiki": "Voskhod 2، Wikipedia (أوقات السير في الفضاء، المدار، الهبوط)",
      "srcRocket": "Voskhod (rocket)، Wikipedia (أوقات احتراق المراحل الثلاث)",
      "srcGrahn": "Sven Grahn، «The Voskhod 2 mission revisited» (فشل الهبوط الآلي، والأمر بالهبوط اليدوي، نقلًا عن مذكرات الجنرال كامانين)",
      "srcNssdc": "Voskhod 2، NASA NSSDCA Master Catalog (الإطلاق والمدار)"
    },
    "sts-1": {
      "title": "STS-1: أول رحلة لـColumbia",
      "blurb": "كينيدي، 12 أبريل 1981: يقود جون يونغ وروبرت كريبن أول مكوك فضائي من مجمع الإطلاق 39A إلى المدار، وبعد 54 ساعة ينزلان به منزلقًا على قاع البحيرة الجافة في إدواردز.",
      "chPad": "Launch Complex 39A",
      "chAscent": "الإقلاع",
      "chSrb": "صواريخ الدفع",
      "chMeco": "توقف المحركات الرئيسية",
      "chOrbit": "Orbit",
      "chHome": "طريق العودة",
      "chEntry": "Entry",
      "chLand": "Runway 23",
      "ready": "T−10 ث في مجمع الإطلاق 39A، مركز كينيدي للفضاء: Columbia، وخزان خارجي أبيض، وصاروخا دفع بالوقود الصلب. 12:00:04 UTC في 12 أبريل 1981، بعد عشرين عامًا بالتمام من Vostok 1. طار STS-1 وSTS-2 بالخزان مطليًا بالأبيض.",
      "ignition": "T−6.6 ث: تبدأ المحركات الرئيسية الثلاثة، ويتمايل الصاروخ كله إلى الأمام، نحو أقدام الطاقم، ثم يعود.",
      "liftoff": "الإقلاع: تشتعل صواريخ الدفع حين يعود الصاروخ إلى الوضع الرأسي. شبّهه كريبن بمنجنيق بخاري. المنصة مرسومة مبسطة وخندق اللهب من عندنا.",
      "roll": "بعد أن يتخطى البرج، يدور الصاروخ إلى اتجاهه، 067 درجة، ويميل ورؤوس الطاقم إلى الأسفل، والمركبة المدارية تحت الخزان، ليحمي جناحيها. (مرسوم وهو على الاتجاه بالفعل.)",
      "maxq": "T+56 ث: أقصى ضغط (Max Q)، عند ماخ 1.06 و29 كيلوباسكال. خُفّضت المحركات الرئيسية إلى 65 بالمئة لعبوره.",
      "srb": "T+2 د 12 ث: تُترك صواريخ الدفع، التي أدّت أفضل من المتوقع، على ارتفاع 53 كم، أعلى بـ2.8 كم من المخطط. وتسقط في المحيط الأطلسي بالمظلات.",
      "meco": "T+8 د 34 ث: توقف المحركات الرئيسية على ارتفاع 118 كم.",
      "tank": "بعد 18 ثانية يُترك الخزان الخارجي. يتفكك في الجو ويسقط في المحيط الهندي.",
      "oms1": "T+10 د 34 ث: أول اشتعال لنظام المناورة المدارية (OMS)، 86 ثانية، بالمحركين في حجرتي ذيل المركبة المدارية (غير مرسوم: اللهب يكاد لا يُرى).",
      "oms2": "T+44 د 2 ث: الاشتعال الثاني، 75 ثانية، في قمة الصعود: 246 في 248 كم، 40.3 درجة، 89.9 دقيقة. توقيت الأوج من التقرير؛ والمسار إليه من عندنا.",
      "doors": "تُفتح أبواب حجرة الحمولة لتعمل المشعّات، قبل نهاية الدورة الثانية وإلا لاضطر الطاقم إلى العودة. التوقيت من عندنا. ويرون على التلفزيون بلاطات مفقودة من حجرتي OMS.",
      "oms3": "T+6 س 20 د 46 ث و7 س 05 د 32 ث: اشتعالان بمحرك واحد يرفعان المدار إلى 274 كم. ويقضي الطاقم نحو 53 ساعة في المدار يختبرون الآلة.",
      "wake": "اليوم 3: الإفطار، وترتيب المعدات، وبذلات القذف، وإغلاق أبواب الحجرة للدخول. يربط يونغ وكريبن أحزمتهما. وقد أتمّ مدارهما 35 دورة.",
      "deorbit": "في الدورة 36، فوق جنوب المحيط الهندي، اشتعال لمحركي OMS مدته 160 ثانية. توقيته ومكانه من عندنا، قبل المهبط بنحو 55 دقيقة. يرفع يونغ مقدمة Columbia إلى وضع الدخول المرفوع الأنف.",
      "entry": "حد الدخول على ارتفاع 120 كم، على بعد نحو 8 110 كم من المهبط بسرعة 28 240 كم/س. زاوية الهجوم 40 درجة حتى ينقضي أشد التسخين. تضع إعادة البناء هذه حد الدخول فوق غرب المحيط الهادئ؛ والتقرير يقول شرقه.",
      "blackout": "توهّج وردي على ارتفاع 100 كم؛ يُنزل الرجلان واقيي الخوذتين. نحو 21 دقيقة بلا اتصال لاسلكي، 16 منها بسبب الهواء المتأين. تطير الحواسيب معظم الدخول، مع انعكاسات الدوران عند ماخ 18.5 و9.8.",
      "bigsur": "ساحل كاليفورنيا قرب بيغ سور عند ماخ 7 وارتفاع 41 كم. قطعت Columbia عرضًا 583 كم عن مسار مدارها لتبلغ المهبط، وهذا مرسوم.",
      "hac": "يتولى يونغ القيادة. انتهى انعكاسا الدوران عند ماخ 4.8 و2.8، ودورة واسعة إلى اليسار نحو المدرج 23 على قاع البحيرة، وتنضم طائرة مرافقة T-38. حجم الدورة من عندنا.",
      "touch": "T+54 س 20 د 53 ث، 18:20:57 UTC: تلامس العجلات الرئيسية الأرض بسرعة 339 كم/س، أبطأ وأبعد على المدرج بنحو 800 م من المخطط، في إدواردز، المدرج 23. إنزال العجلات مرسوم قبل ذلك ببضع ثوانٍ.",
      "stop": "يونغ: «This is the world's greatest all-electric flying machine. I'll tell you that. That was super!» 36 دورة، 1 729 348 كم، 2 يوم و6 ساعات و20 دقيقة و53 ثانية.",
      "pathAscent": "أوقات الأحداث والارتفاعات المنشورة، والمسافات بينها تقريبية",
      "pathOrbit": "الاشتعالات والمدارات المنشورة موصولة بأقواس، واشتعال الخروج من المدار والدخول والاقتراب مرسومة بينها؛ والتوقيتات والأماكن التي اخترناها مذكورة في التعليقات",
      "srcWiki": "STS-1، Wikipedia (أوقات الأحداث والارتفاعات، المدارات، الاشتعالات، الدخول والهبوط)، نقلًا عن وثائق NASA للمهمة",
      "srcNssdc": "STS-1 Columbia، NASA NSSDCA Master Catalog (الإطلاق والهبوط)"
    },
    // 1.7.7: Hubble's deployment and the first Falcon 9 landing — machine-translated and agent-checked 12 Dec 2026 (they were English until then)
    "hubble-deployment": {
      "title": "إفلات Hubble من Discovery",
      "blurb": "STS-31، 25 أبريل 1990: ترفع الذراع تلسكوب Hubble الفضائي من حجرة Discovery، وتنبسط ألواحه الشمسية (يتوقف أحدها)، وتنفرد هوائياته، وعند 19:38 UTC يفلته ستيفن هاولي.",
      "chBay": "في الحجرة",
      "chLift": "خارج الحجرة",
      "chArrays": "الألواح الشمسية",
      "chStop": "لوح يتوقف",
      "chAntennas": "الهوائيات",
      "chSwing": "إلى نقطة الإفلات",
      "chRelease": "الإفلات",
      "chAway": "الابتعاد",
      "ready": "يوم الطيران 2، 25 أبريل 1990، على ارتفاع 613 كم. حجرة Discovery مفتوحة، وتلسكوب Hubble الفضائي، بطول 13.2 م، في مهده. موقع المكوك فوق الأرض، وكل توقيت هنا عدا الإفلات، من اختيارنا: المصادر تذكر الإفلات وقليلًا غيره.",
      "grapple": "يُطبق المستجيب الطرفي للذراع أنشوطته على مقبض الإمساك بجانب أحد محركات هوائيات التلسكوب. يشغّل ستيفن هاولي الذراع من سطح الطيران الخلفي. مفاصل الذراع مرسومة كذراع من وصلتين تبلغ كل موضع؛ وليست بيانات قياس عن بعد.",
      "umbilical": "يتحول التلسكوب إلى طاقته الذاتية ويُقطع إمداد المكوك له (NASA). المزاليج التي ثبّتته في الحجرة، اثنان على الحافتين وواحد على الأرضية، من اختيارنا شكلًا وتوقيتًا.",
      "unberth": "ترفع الذراع التلسكوب مباشرة إلى الأعلى من مهده. التوقيت والارتفاع من اختيارنا.",
      "arrays": "الألواح الشمسية، الملفوفة على أسطوانات والمطوية على طول الأنبوب للإطلاق، تُدار إلى الخارج من الجانبين. طريقة طيّها مرسومة من صور، لا من مخططات. وقد استُبدلت هذه الألواح الأولى، ذات اللون الأصفر الذهبي، في 1993.",
      "unroll": "ينبسط اللوح الأول على ذراعيه إلى نحو 7 م في 2.5 م. والمدة التي استغرقها من اختيارنا.",
      "stop": "يخرج اللوح الثاني جزئيًا ثم يتوقف. ينتظر ماكاندلس وسوليفان في غرفة معادلة مفرّغة جزئيًا تحسبًا لحاجة إلى سير في الفضاء لتحريره. أيّ لوح كان، فيه روايتان؛ والمرسوم من اختيارنا.",
      "wait": "يحاول المتحكمون مرة بعد مرة، ويمر المدار بظل الأرض ويخرج منه. ويتأخر الإفلات، المخطط له في الدورة 19، دورة واحدة. المدة والتوقيت من اختيارنا.",
      "free": "تنجح المحاولة الأخيرة من الأرض وينبسط اللوح حتى آخره؛ ولا حاجة إلى السير في الفضاء. التوقيت من اختيارنا.",
      "antennas": "تنطلق ذراعا الهوائيين عاليي الكسب إلى الأسفل والخارج، ويتحرر صحناهما. طريقة طيّهما وتوقيت ذلك من اختيارنا.",
      "swing": "تدير الذراع التلسكوب إلى الأعلى إلى موضع الإفلات، فوق الحجرة. والمسار من اختيارنا.",
      "readyRelease": "تُشغَّل أنظمة توجيه Hubble وتُختبر والذراع لا تزال تمسكه. ويُفحص كل نظام قبل أن تفلته الذراع (NASA).",
      "release": "19:38 UTC، 25 أبريل 1990، بعد 31 ساعة و4 دقائق من الإقلاع: يفتح هاولي الأنشوطة ويتحرر Hubble. يذكر Jonathan's Space Report 19:38؛ ويقول America Space 3:37 مساءً EDT.",
      "away": "يبقى التلسكوب حيث وُضع وتبتعد Discovery إلى الخلف. يقول America Space إن من على سطح الطيران صاحوا طلبًا لكاميرا. وتنسحب الذراع.",
      "pulses": "تنبض Discovery بدافعاتها مرتين لترفع مدارها قليلًا، فتنجرف خلفه بثبات. توقيت النبضات وحجمها من اختيارنا.",
      "trail": "تبقى Discovery قرب Hubble نحو يومين احتياطًا (NASA)؛ وكانت الخطة أن تتبعه على مسافة نحو 40 ميلًا بحريًا تحسبًا لمشكلة في باب الفتحة.",
      "pathOrbit": "دائرة على ارتفاع 613 كم بميل 28.45 درجة كما نُشرت، والموضع عليها اخترناه ليكون في ضوء الشمس",
      "pathHst": "التلسكوب منذ الإفلات، في المدار الذي أُفلت فيه",
      "srcNasa": "STS-31، صفحة أرشيف المكوك الفضائي في NASA (وقت الإطلاق، المدار)",
      "srcKit": "الملف الصحفي لـSTS-31، NASA (خطة النشر، مهام الطاقم، الدورة 19، التتبع)",
      "srcJsr": "Jonathan's Space Report رقم 36 (الإفلات عند 19:38 UTC، التأخر دورة، اللوح الذي لم ينفتح)",
      "srcAmerica": "America Space، «Somebody Get a Camera» (الألواح، الهوائيات، نبضات الدافعات، 3:37 مساءً EDT)"
    },
    "falcon9-og2-2": {
      "title": "أول هبوط لـFalcon 9",
      "blurb": "كيب كانافيرال، 21 ديسمبر 2015: الرحلة 20 لـFalcon 9 ترفع 11 قمرًا صناعيًا من ORBCOMM، وتعود مرحلتها الأولى إلى منطقة الهبوط 1، في أول هبوط لمرحلة أولى من صاروخ مداري.",
      "chPad": "Launch Complex 40",
      "chAscent": "الإقلاع",
      "chSep": "التوقف والانفصال",
      "chReturn": "Boostback",
      "chEntry": "طريق النزول",
      "chLanding": "Landing Zone 1",
      "ready": "T−10 ث، مجمع الإطلاق الفضائي 40، كيب كانافيرال، 8:29 مساءً في 21 ديسمبر 2015: Falcon 9 Full Thrust، بطول 70 م، في أول رحلة له، يحمل 11 قمرًا صناعيًا من ORBCOMM. الوقت ليل؛ والصاروخ مرسوم في ضوء مصباح من عندنا. تسمّي SpaceX الهبوط «هدفًا اختباريًا ثانويًا».",
      "ignition": "T−3 ث: تبدأ محركات Merlin التسعة في المرحلة الأولى.",
      "liftoff": "الإقلاع عند 01:29:00 UTC في 22 ديسمبر. المرحلة الأولى 41 م من الـ70.",
      "mach1": "T+1:05: ماخ 1، بحسب إعادة بناء البث المباشر.",
      "maxq": "T+1:13: أقصى ضغط (max Q)، حين يضغط الهواء بأشد قوة؛ وقد خُفّض دفع المحركات لعبوره.",
      "meco": "T+2:23: توقف المحرك الرئيسي على ارتفاع 75 كم وبسرعة 1.67 كم/ث (بحسب إعادة بناء البث المباشر؛ وكانت SpaceX قد خططت لـT+2:20).",
      "sep": "T+2:25: تنفصل المرحلتان. تستدير المرحلة الأولى لتصبح مؤخرتها في المقدمة بدافعات الغاز البارد، وهذا مرسوم على مدى نحو نصف دقيقة؛ والمدة التي استغرقها من اختيارنا.",
      "s2": "T+2:34: يشتعل محرك الفراغ في المرحلة الثانية فتبتعد. مسارها مرسوم لمسافة قصيرة فقط، وهو من اختيارنا.",
      "fairing": "T+2:48: يُترك نصفا غطاء الحمولة، بقطر 5.2 م.",
      "boostback": "T+3:47: تشتعل ثلاثة من محركات المرحلة الأولى لاشتعال العودة، الذي يدير مسارها نحو كيب كانافيرال. مدة الاشتعال من اختيارنا: نحو 35 ثانية في هذا الرسم.",
      "fins": "تنفرد الزعانف الشبكية الأربع لتوجيه المرحلة عبر الهواء. وتوقيت ذلك من اختيارنا.",
      "coast": "تنساب المرحلة فوق القمة، على ارتفاع نحو 190 كم في هذا الرسم (من اختيارنا)، وتبدأ النزول.",
      "entry": "T+8:01: تشتعل ثلاثة محركات مجددًا لاشتعال الدخول، لإبطاء المرحلة قبل الهواء الكثيف.",
      "entryEnd": "T+8:21: انتهى اشتعال الدخول. وفي سقوطها عبر الهواء، توجّه المرحلة نفسها بزعانفها.",
      "landingBurn": "T+9:11: يشتعل محرك واحد لاشتعال الهبوط، الذي عليه أن يوقف المرحلة على المنصة. يدوم 33 ثانية.",
      "legs": "أرجل الهبوط الأربع، المطوية على الجانب أثناء الرحلة، تنزل قبل الملامسة ببضع ثوانٍ. وتوقيت ذلك من اختيارنا.",
      "touch": "T+9:44، 01:38:44 UTC: تقف المرحلة الأولى على منطقة الهبوط 1، منصة دائرية قطرها 86 م عليها صليب، على بعد نحو 9 كم جنوب المنصة التي غادرتها. لم تهبط مرحلة أولى لصاروخ مداري قبل ذلك قط.",
      "sats": "في الأثناء تنشر المرحلة الثانية الأقمار الصناعية الـ11، من T+14:26 إلى T+19:05 (غير مرسوم)، ثم تعيد إشعال محركها لتثبت قدرتها على ذلك، استعدادًا لرحلة لاحقة.",
      "pathAscent": "أوقات الأحداث المنشورة، والارتفاع والسرعة المنشوران عند توقف المحرك الرئيسي، والصعود بينها من عندنا؛ طار الصاروخ في الظلام وهو مرسوم مضاءً بمصباح",
      "pathBooster": "أوقات الاشتعال المنشورة ومكان الهبوط، أما القوس وسرعاته وطول اشتعال العودة فحسبناها بأنفسنا لنقطة كتلية؛ مرسومة مضاءة بمصباح",
      "pathStage2": "المرحلة الثانية منذ الانفصال، دفعناها بأنفسنا في الاتجاه الذي كانت تسير فيه؛ وتتوقف حيث تتوقف الصورة",
      "srcKit": "SpaceX، الملف الصحفي لمهمة ORBCOMM-2، 21 ديسمبر 2015 (الخطة: الأوقات، الاشتعالات، الهبوط كهدف اختباري ثانوي)",
      "srcRecon": "Spaceflight101، «Reconstruction: Milestone Falcon 9 Flight with eleven OG2 Satellites» (أوقات الأحداث من البث المباشر، MECO على ارتفاع 75 كم و1.67 كم/ث)",
      "srcWiki": "Falcon 9 flight 20، Wikipedia (وقت الإطلاق، الحمولة، إعادة إشعال المرحلة الثانية)",
      "srcLz": "Landing Zones 1 and 2، Wikipedia (المكان، والمنصتان بقطر 282 قدمًا المعلّمتان بـX)"
    },
    "demo-saturn": {
      "title": "Saturn V: من الإشعال إلى فصل المراحل",
      "blurb": "الدقائق الثلاث الأولى من Apollo 11، 16 يوليو 1969، من المنصة في مجمع الإطلاق 39A.",
      "chIgnition": "الإشعال",
      "chLiftoff": "الإقلاع",
      "chClimb": "عبر أقصى ضغط",
      "chStaging": "فصل المراحل",
      "ignition": "T−8.9 ث: يبدأ تسلسل الإشعال بتشغيل محركات F-1 الخمسة، المحرك الأوسط أولًا، ثم أزواج المحركات الخارجية.",
      "holddown": "تُبقي أذرع التثبيت الصاروخ على المنصة حتى تبلغ المحركات الخمسة دفعها الكامل.",
      "liftoff": "الإقلاع، 13:32:00.6 UTC: خمسة محركات F-1، بدفع نحو 33 800 كيلونيوتن، ترفع نحو 3 000 طن.",
      "tower": "بعد أن يتخطى البرج، يدور الصاروخ إلى سمت طيرانه، 72 درجة شرق الشمال.",
      "maxq": "بعد دقيقة يتجاوز سرعة الصوت؛ ثم أقصى ضغط (max Q)، حين يدفعه الهواء بأشد قوة: 35 كيلوباسكال (735 رطل/قدم²).",
      "ceco": "T+135 ث: يتوقف المحرك الأوسط، ليبقى التسارع دون 4 g.",
      "staging": "T+161.7 ث: تتوقف المحركات الخارجية. على ارتفاع نحو 67 كم تنفصل المرحلة S-IC وتشتعل صواريخها العكسية.",
      "sii": "T+163.0 ث: تشتعل محركات J-2 الخمسة في المرحلة S-II. يحترق الهيدروجين بلهب شاحب شبه شفاف.",
      "interstage": "تسقط حلقة ما بين المراحل؛ وعند T+197.9 ث يُفصل برج النجاة. ويأتي مدار الانتظار بعد 8.5 دقيقة.",
      "pathAscent": "أوقات تقرير مهمة Apollo 11، والارتفاعات بينها تقريبية",
      "sources": "تقرير مهمة Apollo 11، NASA MSC-00171، 1969 (الجدول 3-I، تسلسل الأحداث؛ القسم 7.1، الإطلاق)"
    },
    "vostok-1": {
      "title": "Vostok 1: أول إنسان في الفضاء",
      "blurb": "يوري غاغارين، 12 أبريل 1961: من بايكونور دورةً واحدة حول الأرض إلى حقل قرب سميلوفكا، على ساعة المهمة، في 108 دقائق.",
      "chPad": "منصة غاغارين",
      "chAscent": "الصعود",
      "chOrbit": "مدار واحد",
      "chRetro": "الدفع العكسي",
      "chEntry": "الدخول",
      "chEject": "القذف",
      "chLand": "الهبوط",
      "ready": "بايكونور، الموقع 1، 06:07 UTC. يوري غاغارين، 27 عامًا، في الكبسولة فوق الصاروخ R-7.",
      "korolev": "سيرغي كوروليوف عبر اللاسلكي: «المرحلة التمهيدية… المتوسطة… الرئيسية… إقلاع!»",
      "liftoff": "الإقلاع. غاغارين: «Poyekhali!» أي «هيا بنا!»",
      "boosters": "T+119 ث: تنتهي المعززات الأربعة الجانبية وتسقط.",
      "shroud": "T+156 ث: يُلقى الغطاء الواقي فوق الكبسولة.",
      "core": "T+300 ث: تنفد المرحلة المركزية وتسقط؛ وتشتعل المرحلة الأخيرة.",
      "earth": "نحو T+6 د، غاغارين: «أرى الأرض. الرؤية جيدة.»",
      "kosberg": "نحو T+10 د تتوقف المرحلة الأخيرة. غاغارين: «اشتغل كوسبيرغ!»، نسبةً إلى مصمم محركها.",
      "orbit": "في المدار: 181 في 327 كم، بميل 64.95 درجة عن خط الاستواء، و89.1 دقيقة للدورة. تنفصل الكبسولة عن المرحلة.",
      "retro": "T+1 س 18 د، فوق الساحل الغربي لإفريقيا: يشتعل الصاروخ العكسي نحو 42 ثانية. وقته ومكانه منشوران؛ أما حجمه هنا فمضبوط ليوافق موضع الهبوط.",
      "wires": "كان يُفترض أن تنفصل وحدة الأجهزة بعد عشر ثوانٍ من الدفع العكسي. تمسكها حزمة أسلاك؛ فتهوي الاثنتان معًا في الهواء.",
      "entry": "تحترق الأسلاك وتستقر الكرة والدرع الحراري إلى الأمام. وأبلغ غاغارين لاحقًا عن أكثر من 10 g.",
      "eject": "على ارتفاع 7 كم يُفجَّر الباب ويقذف المقعد غاغارين خارجًا. فقد هبطت كرة Vostok بقوة أشد من أن يتحملها من بداخلها.",
      "chutes": "على ارتفاع 2.5 كم تنفتح المظلة الرئيسية للكبسولة، بعرض 27 م؛ وانفتحت مظلة الطيار نفسه تقريبًا فورًا. ويسقط المقعد حرًّا.",
      "landing": "T+1 س 48 د: يهبط غاغارين على بعد 26 كم جنوب غرب إنغلس، في مقاطعة ساراتوف، بعد 108 دقائق من الإقلاع. وتختلف المصادر بعشر دقائق في وقت الهبوط.",
      "pathAscent": "الصعود هو أوقات الأحداث المنشورة موصولة بمنحنيات ملساء؛ أما الارتفاعات والمسافات بينها فمن وضعنا",
      "pathOrbit": "المدار والدفع العكسي والدخول أقواس جسمين مطابقة للأوقات المنشورة وحقل الهبوط، وليست بيانات تتبع",
      "pathPilot": "النزول تحت مظلة الطيار مرسوم؛ ولا مصدر يعطي المسافة إلى الكبسولة",
      "srcWiki": "ويكيبيديا، Vostok 1 (أوقات الأحداث، والمدار، والاقتباسات؛ قُرئت في 2 نوفمبر 2026)",
      "srcNssdc": "NASA NSSDCA، Vostok 1 (المدار، المركبة)"
    },
    "apollo-11": {
      "title": "Apollo 11: إلى القمر والعودة",
      "blurb": "مجمع الإطلاق 39A، 16 يوليو 1969، إلى المحيط الهادئ في 24 منه: الإقلاع، والقمر، وقاعدة الهدوء، والعودة، على ساعة المهمة.",
      "chIgnition": "الإشعال",
      "chLiftoff": "الإقلاع",
      "chStaging": "فصل المراحل",
      "chParking": "مدار الانتظار",
      "chTli": "المغادرة إلى القمر",
      "chCoast": "ثلاثة أيام في الطريق",
      "chLoi": "إلى المدار القمري",
      "chUndock": "انفصال Eagle",
      "chDescent": "الهبوط بالدفع",
      "chSurface": "قاعدة الهدوء",
      "chAscent": "الصعود مجددًا",
      "chDock": "الالتحام",
      "chTei": "العودة",
      "chEntry": "الدخول",
      "chSplash": "الهبوط في البحر",
      "ignition": "T−8.9 ث: يبدأ تسلسل الإشعال بتشغيل محركات F-1 الخمسة، المحرك الأوسط أولًا، ثم أزواج المحركات الخارجية.",
      "liftoff": "الإقلاع، 13:32:00 UTC: خمسة محركات F-1، بدفع نحو 33 800 كيلونيوتن، ترفع نحو 3 000 طن.",
      "tower": "بعد أن يتخطى البرج، يدور الصاروخ إلى سمت طيرانه، 72 درجة شرق الشمال.",
      "maxq": "بعد دقيقة يتجاوز سرعة الصوت؛ ثم أقصى ضغط (max Q)، حين يدفعه الهواء بأشد قوة: 35 كيلوباسكال.",
      "ceco": "T+135 ث: يتوقف المحرك الأوسط، ليبقى التسارع دون 4 g.",
      "staging": "T+161.7 ث: تتوقف المحركات الخارجية. على ارتفاع نحو 67 كم تنفصل المرحلة S-IC وتشتعل صواريخها العكسية.",
      "sii": "T+163.0 ث: تشتعل محركات J-2 الخمسة في المرحلة S-II. يحترق الهيدروجين بلهب شاحب شبه شفاف.",
      "interstage": "تسقط حلقة ما بين المراحل؛ وعند T+197.9 ث يذهب برج النجاة.",
      "siicut": "T+9 د 13 ث: تتوقف S-II وتسقط؛ وتشتعل S-IVB.",
      "parking": "T+11 د 52 ث: مدار الانتظار، على ارتفاع 185 كم. ساعتان ونصف من الفحوص، ودورة ونصف حول الأرض.",
      "tli": "2:44:16: تشتعل S-IVB مجددًا 5 د 48 ث وتحمل الصاروخ إلى 10.8 كم/ث. الوجهة هي القمر.",
      "sla": "3:17: تنفتح الألواح الأربعة حول وحدة الهبوط القمرية. تنفصل Columbia، وتدور، وتلتحم أنفًا بأنف مع Eagle (غير مرسوم).",
      "extract": "نحو 3:57: تسحب Columbia وحدة Eagle من S-IVB. وتُترك المرحلة المستهلكة خلفها.",
      "coast": "ثلاثة أيام إلى القمر، 384 000 كم، مرسومة بنحو 8 000 ضعف السرعة الحقيقية. والمركبة بطول 11 مترًا، فهي نقطة.",
      "loi": "75:49:50، خلف القمر وبلا اتصال لاسلكي: يحترق محرك الخدمة ست دقائق ليُؤسَر في مدار القمر.",
      "lunarorbit": "مدار قمري، على ارتفاع نحو 100 كم، وساعتان للدورة.",
      "undock": "100:12: تنفصل Eagle، وفيها أرمسترونغ وألدرين، عن Columbia، حيث يبقى كولينز.",
      "pdi": "102:33:05: يبدأ الهبوط بالدفع، على ارتفاع 15 كم وقبل الموقع بنحو 500 كم.",
      "landing": "كان الحاسوب سيهبط بالمركبة في فوهة تتناثر فيها الصخور. يمسك أرمسترونغ بالمقود ويواصل الطيران، وبقي من الوقود أقل من دقيقة.",
      "landed": "102:45:40، 20:17:40 UTC. «Houston, Tranquility Base here. The Eagle has landed.»",
      "step": "109:24:15، 02:56 UTC في 21 يوليو: يخطو أرمسترونغ من السلّم.",
      "smallstep": "«That's one small step for [a] man, one giant leap for mankind.» أرمسترونغ، 109:24:48؛ والمقطع هو تسجيل NASA.",
      "liftoffe": "124:22: ترتفع مرحلة الصعود عن مرحلة الهبوط التي تبقى على القمر. 17:54 UTC في 21 يوليو.",
      "rendezvous": "تطارد Eagle المركبة Columbia صاعدةً من 18 كم إلى 100 كم. المناورات مرسومة شكلًا، وليست مناورات المهمة نفسها.",
      "docked": "128:03، 21:35 UTC: التحام. ينتقل الطاقم و21.5 كغ من صخور القمر.",
      "jettison": "130:09: تُترك مرحلة صعود Eagle لتدور حول القمر.",
      "tei": "135:23:42، على الجانب البعيد: يشتعل محرك الخدمة 2 د 30 ث. إلى البيت.",
      "home": "يومان ونصف في العودة، على 384 000 كم نفسها.",
      "smsep": "194:49: تُقطع وحدة الخدمة وتدير الكبسولة درعها الحراري إلى الأمام.",
      "entry": "195:03، حد الدخول، على ارتفاع 122 كم بسرعة 11 كم/ث. يتوهج الدرع؛ وحتى نحو 6 g.",
      "drogue": "نحو 195:12: مظلتا كبح، ثم ثلاث رئيسية.",
      "mains": "ثلاث مظلات رئيسية، بعرض 25 م، تبطئ الكبسولة إلى نحو 9 م/ث.",
      "splash": "195:18:35، 16:50:35 UTC في 24 يوليو: هبوط في المحيط الهادئ، على بعد 24 كم من حاملة الطائرات USS Hornet (غير مرسومة). ثمانية أيام وثلاث ساعات و18 دقيقة.",
      "pathAscent": "أوقات أحداث تقرير المهمة، والارتفاعات والمسافات بينها تقريبية",
      "pathTrip": "معاد بناؤه من أوقات أحداث Flight Journal على هيئة أقواس جسمين: قطع مخروطي في الذهاب، ودائرة حول القمر، وقطع مخروطي في العودة؛ وليست بيانات تتبع",
      "pathLm": "النزول مرسوم عكسيًا من قاعدة الهدوء، واللقاء شكل؛ وأوقات الأحداث هي أوقات المهمة",
      "srcReport": "تقرير مهمة Apollo 11، NASA MSC-00171، 1969 (أوقات الأحداث، الإطلاق، الهبوط)",
      "srcJournal": "Apollo 11 Flight Journal، NASA (أوقات الأحداث حتى الثانية)",
      "srcClip": "أولى كلمات أرمسترونغ على القمر: تسجيل NASA، ملكية عامة، من Wikimedia Commons",
      "srcLanding": "إعلان الهبوط: تسجيل NASA، ملكية عامة، من Wikimedia Commons"
    },
    "artemis-ii": {
      "title": "Artemis II: حول القمر",
      "blurb": "مجمع الإطلاق 39B، 1 أبريل 2026، إلى المحيط الهادئ قبالة سان دييغو في 10 منه: أربعة أشخاص حول الجانب البعيد من القمر، على ساعة المهمة.",
      "chPad": "المنصة 39B",
      "chLiftoff": "الإقلاع",
      "chStaging": "سقوط المعززات",
      "chOrbit": "مدار أرضي مرتفع",
      "chTli": "المغادرة إلى القمر",
      "chMoon": "الجانب البعيد",
      "chHome": "العودة إلى البيت",
      "chEntry": "الدخول",
      "chSplash": "الهبوط في البحر",
      "ready": "مجمع الإطلاق 39B، مركز كينيدي للفضاء، 1 أبريل 2026. Wiseman وGlover وKoch وHansen على متن Orion، فوق Space Launch System.",
      "cored": "T−6.4 ث: تبدأ محركات RS-25 الأربعة في المرحلة المركزية. حدث فعلًا، كما خُطط.",
      "liftoff": "الإقلاع، 22:35:12 UTC (6:35 مساءً بتوقيت EDT): يشتعل معززان من خمسة أجزاء عند الصفر. حدث فعلًا.",
      "srb": "نحو T+2 د: تنتهي المعززات وتنفصل على ارتفاع 48 كم، بسرعة 5 000 كم/س. حدث فعلًا؛ وتسقط في المحيط الأطلسي.",
      "las": "مخطط، T+3 د 22 ث: يُلقى برج إلغاء الإطلاق. لا تذكر الرحلات المعلنة الثانية؛ وهذه من خطة الرحلة.",
      "meco": "مخطط، T+8 د: تتوقف المرحلة المركزية، في قوس دون مداري تبلغ ذروته نحو 2 300 كم. وقت خطة الرحلة.",
      "coresep": "تُترك المرحلة المركزية وتسقط في دخول مدمّر فوق المحيط الهادئ، بعد نحو ساعتين من الإطلاق. حدث فعلًا.",
      "prb": "نحو T+50 د، عند قمة القوس: تحترق المرحلة العليا لترفع النقطة الدنيا خارج الهواء. حدث فعلًا، أما الثانية بالتحديد فغير منشورة.",
      "arb": "بعد ساعة، عند النقطة الدنيا: حرق 15 دقيقة يرفع الجانب البعيد من المدار إلى 70 000 كم، بدورة تقارب يومًا. حدث فعلًا.",
      "fairings": "مخطط: تُلقى الألواح الثلاثة حول وحدة الخدمة؛ وتنفتح الصفائف الشمسية الأربع. وقت خطة الرحلة، وتُرسم هنا مفتوحة.",
      "arrays": "صفائف Orion الأربع مفتوحة: وستولّد طاقتها عشرة أيام.",
      "sep": "مخطط: تنفصل Orion عن المرحلة العليا؛ ثم يقودها Glover بيده بجانب المرحلة نحو 70 دقيقة. وقت الانفصال غير منشور.",
      "tli": "اليوم 2 من الرحلة، بعد نحو 25 ساعة: يحترق المحرك الرئيسي لوحدة الخدمة 5 د 49 ث، نحو القمر. حدث فعلًا؛ والدقيقة المعروضة من خطة الرحلة.",
      "outbound": "أربعة أيام في الذهاب. نُفذ حرق تصحيحي واحد في الذهاب، 17.5 ث في اليوم 5؛ وهو أصغر من أن يُرسم.",
      "record": "17:56 UTC في 6 أبريل: تتجاوز Orion رقم Apollo 13 القياسي للمسافة من عام 1970، 248 655 ميلًا عن الأرض. حدث فعلًا.",
      "moon": "اليوم 6 من الرحلة: تدخل Orion مجال تأثير القمر. ولن تدور حوله: بل تطير حول الجانب البعيد وتسقط عائدة.",
      "los": "22:46 UTC: خلف القمر، بلا اتصال 38 دقيقة. حدث فعلًا.",
      "closest": "أقرب اقتراب، 23:00 UTC في 6 أبريل: 6 545 كم فوق الجانب البعيد من القمر. حدث فعلًا.",
      "far": "23:02 UTC: أبعد نقطة عن الأرض، 406 771 كم. حدث فعلًا.",
      "aos": "23:24 UTC: عاد الاتصال من خلف القمر. حدث فعلًا.",
      "home": "أربعة أيام في العودة. نُفذت ثلاثة حروق تصحيحية في العودة، مدتها 15 و9 و8 ثوانٍ؛ وهي أصغر من أن تُرسم.",
      "esmsep": "مخطط: تنفصل وحدة الخدمة قبل الدخول بنحو 20 دقيقة. وقت الانفصال غير منشور؛ ويُرسم وقت خطة الرحلة.",
      "entry": "حد الدخول، مخطط قبل الهبوط في البحر بنحو 13 دقيقة: على ارتفاع 122 كم بسرعة 11 كم/ث، والدرع الحراري يتوهج. وحلّ دخول مباشر أشد انحدارًا محل دخول الارتداد المخطط. حدث فعلًا.",
      "drogue": "مظلتا كبح، ثم مظلتان قائدتان وثلاث مظلات رئيسية، بعرض 35 م. حدث فعلًا؛ والأوقات من خطة الرحلة.",
      "mains": "ثلاث مظلات رئيسية تنزل بالكبسولة إلى البحر.",
      "splash": "الهبوط في البحر، 00:07:27 UTC في 11 أبريل (5:07 مساءً بتوقيت PDT، 10 أبريل)، 32.3 شمالًا 117.8 غربًا، جنوب غرب سان دييغو؛ وتنتشل السفينة USS John P. Murtha الطاقم (السفينة غير مرسومة). تسعة أيام وساعة و32 دقيقة. حدث فعلًا.",
      "pathAscent": "أوقات أحداث خطة الرحلة، والارتفاعات والمسافات بينها من وضعنا؛ أما الإقلاع وانفصال المعززات فقد حدثا فعلًا",
      "pathTrip": "معاد بناؤه من المدار الذي حدث فعلًا وأقرب اقتراب والهبوط في البحر، على هيئة أقواس جسمين وقطع زائد حول القمر؛ وليست بيانات تتبع",
      "srcWiki": "ويكيبيديا، Artemis II (ما حدث فعلًا، بالأوقات والمسافات؛ قُرئت في 2 نوفمبر 2026)",
      "srcNasa": "NASA، Artemis II (خطة الرحلة؛ نموذج الصاروخ والكبسولة: NASA 3D Resources)"
    }
  }
};

// b200-f2-worlds: begin (forge #144, #145, #148) -- the Size and Distance sliders, the cutaways and the heliosphere (copy/en.later.js orrery, cutaway, helio). Machine-drafted like the rest of this file, not read by a native speaker.
Object.assign(COPY, {
  // forge #572 (Name the stars in your photo): begin
  "skyPhoto": {
    "pick": "اختر صورة",
    "drop": "أو أفلِتها هنا",
    "private": "تُقرأ صورتك على هذا الجهاز ولا تُرفع أبدًا. لا يُحفظ منها شيء ولا يُرسل.",
    "loading": "جارٍ قراءة الصورة…",
    "notImage": "هذا الملف ليس صورة يستطيع هذا المتصفح فتحها.",
    "tooBig": "تُعرض الصورة بحجم {w} × {h} بكسل: كبيرة بما يكفي لتسمية نجومها، وصغيرة بما يناسب هذا الجهاز.",
    "another": "صورة أخرى",
    "modeLabel": "كيف تُضبط",
    "modeStars": "نجمان",
    "modeRough": "الوقت والاتجاه",
    "howStars": "المس في الصورة نجمًا تعرفه، ثم قل أيّ نجم هو. نجمان يضبطان السماء، والثالث يتحقق منها.",
    "howRough": "قل متى وأين وإلى أي اتجاه كانت الكاميرا لتحصل على سماء أولى تقريبية. ثم ثبّتها بنجمين.",
    "tapStar": "المس النجم {n} في الصورة",
    "whichStar": "أيّ نجم هذا؟",
    "allStars": "كل النجوم اللامعة",
    "starMark": "النجم {n}: {name}",
    "undo": "تراجع عن آخر نجم",
    "aligned": "ضُبطت على {count} نجوم: عرض الصورة {w}°.",
    "alignedTwo": "ضُبطت على نجمين. أضف ثالثًا لتتحقق من التطابق.",
    "fit": "تبعد النجوم عن أماكنها {px} بكسل في المتوسط.",
    "fitPoor": "تخطئ النجوم أماكنها بمقدار {px} بكسل في المتوسط: عدسة واسعة أو عين السمكة تحني السماء، أو سُمّي نجم خطأً.",
    "mirrored": "هذه الصورة معكوسة كما تلتقطها الكاميرا الأمامية. وقد قُرئت كذلك.",
    "snap": "الالتصاق بنجوم الصورة",
    "snapped": "التصقت بـ {count} نجوم وُجدت في الصورة.",
    "snapNone": "لم يبرز أي نجم بوضوح كافٍ للالتصاق به. النجوم التي سمّيتها ما زالت قائمة.",
    "when": "متى التُقطت",
    "whenNote": "بالمنطقة الزمنية لهذا الجهاز.",
    "whenFromPhoto": "قُرئ من الصورة، على هذا الجهاز.",
    "whenNone": "من دون وقت لا كواكب ولا قمر: فهي تتحرك بين النجوم.",
    "where": "أين التُقطت",
    "whereNone": "في مكان ما على الأرض",
    "whereNote": "تكفي مدينة قريبة منك. من دونها قد ينحرف القمر حتى درجة واحدة.",
    "facing": "كانت الكاميرا متجهة نحو",
    "height": "الارتفاع فوق الأفق",
    "heightValue": "{n}°",
    "field": "عرض الصورة",
    "fieldValue": "{n}°",
    "fieldNote": "الكاميرا الرئيسية في الهاتف ترى نحو 65°، وتقريبها من 25 إلى 35°.",
    "drawRough": "ارسم السماء",
    "roughDone": "سماء تقريبية من الوقت والاتجاه. المس نجمين لتثبيتها.",
    "roughNeeds": "اختر وقتًا ومكانًا أولًا.",
    "compass": {
      "n": "شمال",
      "ne": "شمال شرق",
      "e": "شرق",
      "se": "جنوب شرق",
      "s": "جنوب",
      "sw": "جنوب غرب",
      "w": "غرب",
      "nw": "شمال غرب"
    },
    "show": "إظهار",
    "showLines": "خطوط الكوكبات",
    "showNames": "أسماء الكوكبات",
    "showStars": "أسماء النجوم",
    "showBodies": "الكواكب والقمر",
    "save": "احفظ الصورة",
    "saved": "حُفظت باسم {file}.",
    "saveFailed": "تعذّر إنشاء الصورة على هذا الجهاز.",
    "credit": "نجوم وكوكبات سمّاها Space Radar، spaceradar.ai/sky-photo",
    "creditData": "النجوم: HYG وd3-celestial. الكواكب: Astronomy Engine.",
    "canvasLabel": "صورتك مع أسماء النجوم",
    "planetsFailed": "تعذّر حساب الكواكب هنا.",
    "bodies": {
      "moon": "القمر",
      "mercury": "عطارد",
      "venus": "الزهرة",
      "mars": "المريخ",
      "jupiter": "المشتري",
      "saturn": "زحل",
      "uranus": "أورانوس",
      "neptune": "نبتون"
    }
  },
  // forge #572: end
  "orrery": {
    "title": "الحجم والمسافة",
    "size": "حجم إضافي",
    "sizeTrue": "لا شيء",
    "sizeValue": "×{n}",
    "sizeTitle": "كم تُرسم العوالم أكبر فوق النقاط التي هي أصلًا أكبر من الواقع، من لا شيء إلى ×{max}",
    "dist": "المسافة",
    "distTrue": "حقيقية",
    "distLog": "لوغاريتمية",
    "distSome": "{p}% من الطريق إلى اللوغاريتمية",
    "distTitle": "مقدار ضغط المسافات عن الشمس، من الحقيقية إلى اللوغاريتمية. الاتجاهات تبقى مقيسة.",
    "presets": "مناظر جاهزة",
    "presetTrue": "المقياس الحقيقي",
    "presetTrueTitle": "كل عالم بحجمه الحقيقي وعلى مسافته الحقيقية",
    "presetClass": "الفصل الدراسي",
    "presetClassTitle": "العوالم ×{n} والمسافات لوغاريتمية، مثل نموذج آلي للمجموعة الشمسية",
    "held": "في الرحلة يُرسم كل شيء بمقياسه الحقيقي. تعود المنزلقات عندما تنتهي.",
    "note": "مكان كل عالم في السماء مقيس دائمًا. والشارة تقول كم يُرسم أكبر من حجمه.",
    "noteSize": "{name}: مرسوم ×{n} أكبر من حجمه الحقيقي، بمنزلق الحجم.",
    "noteDist": "مرسوم على بعد {drawn} و.ف من الشمس، بينما هو على بعد {au} و.ف، في اتجاهه الحقيقي (منزلق المسافة).",
    "noteMoon": "بُعده عن {parent} مرسوم ×{n} من بُعده الحقيقي، في اتجاهه الحقيقي، ليبقى خارج الكوكب المكبَّر.",
    "noteSun": "الشمس مرسومة ×{n} أكبر من حجمها الحقيقي، بمنزلق الحجم، وبحيث يبقى عطارد خارجها.",
    "badgeSun": "الشمس ×{n}",
    "badgeLog": "مسافات لوغاريتمية",
    "badgeSome": "المسافات {p}% نحو اللوغاريتمية",
    "badgeJoin": " · ",
    "badgeTitle": "منزلقا الحجم والمسافة في تبويب الكواكب يرسمان هذا المنظر."
  },
  "cutaway": {
    "button": "انظر إلى الداخل",
    "buttonTitle": "افتح {name} لترى طبقاته، على الأعماق التي تعطيها القياسات",
    "title": "داخل {name}",
    "close": "أغلق المقطع",
    "model": "الطبقات من {model}.",
    "source": "المصدر",
    "layers": "الطبقات، من السطح إلى الأسفل",
    "depthRange": "{top}–{bottom} كم",
    "toCentre": "من {top} كم إلى المركز",
    "cls": {
      "measured": "مقيس",
      "modelled": "منمذج",
      "inferred": "مستنتج"
    },
    "clsTitle": "{cls}: {source}",
    "probe": "العمق",
    "probeTitle": "اسحب إلى الأسفل من السطح إلى المركز",
    "depth": "على عمق {km} كم",
    "atCentre": "المركز",
    "layer": "الطبقة",
    "pressure": "الضغط",
    "temperature": "درجة الحرارة",
    "density": "الكثافة",
    "valueCls": "{value} ({cls})",
    "note": "الأعماق من المصادر؛ أما الألوان فمختارة. بين أعلى الطبقة وأسفلها يقرأ المسبار قيمًا بينهما.",
    "unknown": "لا يوجد مقطع لهذا العالم بعد.",
    "units": {
      "gpa": "{n} GPa",
      "mpa": "{n} MPa",
      "kpa": "{n} kPa",
      "millionGpa": "{n} مليون GPa",
      "k": "{n} K",
      "millionK": "{n} مليون K",
      "rho": "{n} g/cm³"
    },
    "kinds": {
      "crust": "القشرة",
      "mantle": "الوشاح",
      "upper-mantle": "الوشاح العلوي",
      "lower-mantle": "الوشاح السفلي",
      "outer-core": "اللب الخارجي السائل",
      "inner-core": "اللب الداخلي الصلب",
      "liquid-core": "لب سائل",
      "iron-core": "لب حديدي",
      "molten-silicate": "طبقة صخور منصهرة",
      "partial-melt": "طبقة منصهرة جزئيًا",
      "ice-shell": "قشرة جليدية",
      "ocean": "محيط",
      "hp-ice": "جليد عالي الضغط",
      "rock-mantle": "وشاح صخري",
      "rock-core": "لب صخري",
      "hydrated-core": "لب من الصخر والجليد",
      "molecular": "الهيدروجين والهيليوم",
      "metallic": "هيدروجين معدني",
      "dilute-core": "لب مخفف",
      "ice-mantle": "ماء وأمونيا وميثان",
      "convective": "منطقة الحمل",
      "radiative": "المنطقة الإشعاعية",
      "solar-core": "اللب"
    }
  },
  "helio": {
    "chip": "الغلاف الشمسي · منمذج",
    "chipTitle": "مما رُسمت الفقاعة المحيطة بالمجموعة الشمسية",
    "legendTitle": "الغلاف الشمسي",
    "rowTs": "صدمة الإنهاء، حيث تتباطأ الرياح الشمسية إلى ما دون سرعة الصوت. شكل منمذج يمر بالعبورين: Voyager 1 عند {a} و.ف، وVoyager 2 عند {b} و.ف (مقيس).",
    "rowHp": "حد الغلاف الشمسي (الهيليوبوز)، حيث تلتقي رياح الشمس بالغاز بين النجمي. شكل منمذج (Parker 1961) يمر بالعبورين: Voyager 1 عند {a} و.ف، وVoyager 2 عند {b} و.ف (مقيس).",
    "rowBow": "الموجة القوسية، حيث يتراكم الغاز بين النجمي في المقدمة. توضيحي: ضعف مسافة حد الغلاف الشمسي (McComas et al. 2012).",
    "rowRibbon": "شريط IBEX، حزمة ساطعة قاسها IBEX في السماء (Funsten et al. 2013). مسافته غير مقيسة: مرسوم على بعد {au} و.ف.",
    "rowMotion": "مسار الشمس عبر الغاز بين النجمي المحلي، {v} كم/ث (IBEX، McComas et al. 2015). السهم يمثل {years} سنة منه، أي {au} و.ف.",
    "sources": "أماكن العبور من مسارات Voyager في JPL Horizons في تواريخ العبور التي أعلنتها NASA. الأشكال: Parker 1961، Wilkin 1996، استنادًا إلى Izmodenov & Alexashov 2015 وOpher et al. 2015.",
    "crossing": "{craft}: {surface}، {au} و.ف، {date}",
    "motion": "مسار الشمس، {v} كم/ث",
    "craft": {
      "deep-voyager-1": "Voyager 1",
      "deep-voyager-2": "Voyager 2"
    },
    "surface": {
      "ts": "صدمة الإنهاء",
      "hp": "حد الغلاف الشمسي"
    },
    "surfaceLabel": {
      "ts": "صدمة الإنهاء (منمذجة)",
      "hp": "حد الغلاف الشمسي (منمذج)",
      "bow": "الموجة القوسية (توضيحية)",
      "ribbon": "شريط IBEX (مقيس في السماء)"
    },
    "date": "{d} {m} {y}",
    "months": [
      "يناير",
      "فبراير",
      "مارس",
      "أبريل",
      "مايو",
      "يونيو",
      "يوليو",
      "أغسطس",
      "سبتمبر",
      "أكتوبر",
      "نوفمبر",
      "ديسمبر"
    ]
  }
});
// b200-f2-worlds: end

// 2.0.x (internal #300, #302, #303): the glossary's star and deep-sky words (glossaryMore), the paragraphs of the Sun, Moon and planets, and the planets' lead lines. ar: machine-drafted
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
      "black hole": "مكان جاذبيته قوية إلى حد أن لا شيء يستطيع الخروج منه، ولا حتى الضوء. وهو ليس ثقبًا، بل كمية كبيرة من المادة محشورة في حيز صغير.",
      "neutron star": "ما قد يتركه نجم ضخم حين يموت: أكثر من كتلة الشمس مضغوطة في كرة عرضها كعرض مدينة تقريبًا.",
      "pulsar": "نجم نيوتروني يدور بسرعة ويرسل حزمًا كالمنارة. نرى ومضة في كل مرة تمر فيها حزمة علينا.",
      "white dwarf": "اللب الحار الذي يبقى بعد أن يطرح نجم مثل الشمس طبقاته الخارجية. حجمه كحجم الأرض تقريبًا، ولا يصنع حرارة جديدة، ويبرد ببطء.",
      "brown dwarf": "جرم أكبر من أن يكون كوكبًا وأصغر من أن يلمع كنجم: كتلته من نحو 13 إلى 80 مرة كتلة المشتري. ولا يصدر تقريبًا أي ضوء مرئي.",
      "nebula": "سحابة من الغاز والغبار في الفضاء. بعضها يتوهج، وبعضها يحجب النجوم التي خلفه، وفي بعضها تتكوّن نجوم جديدة.",
      "galaxy": "عائلة ضخمة من النجوم والغاز والغبار تمسكها الجاذبية معًا. ومجرتنا، درب التبانة، حلزونية عرضها نحو 100 000 سنة ضوئية.",
      "globular cluster": "كرة من عشرات الآلاف إلى ملايين النجوم متراصة معًا بالجاذبية، وهي أكثف ما تكون في المركز.",
      "habitable zone": "مدى المسافات عن النجم الذي يمكن أن يكون فيه ماء سائل على سطح الكوكب. وهذا يعني أن الحياة قد تكون ممكنة هناك، لا أن أحدًا يعيش فيها.",
      "exoplanet": "كوكب يدور حول نجم غير الشمس.",
      "redshift": "ضوء تمدّدت أمواجه إلى أطوال أكبر وأكثر احمرارًا، لأن مصدره يبتعد أو لأن الفضاء تمدد في الطريق. وفي المجرات البعيدة، كلما زاد الانزياح نحو الأحمر زاد البعد.",
      "supernova": "انفجار نجم في نهاية حياته، أو انفجار قزم أبيض. وقد يلمع لبضعة أسابيع بسطوع مجرة كاملة.",
      "light curve": "رسم بياني لمدى سطوع شيء مع الوقت. والنبضة أو الهبوط فيه قد يدلان على نجم ينتفخ ويتقلص، أو على شيء يمر أمامه."
    },
    "worldAbout": {
      "about": {
        "sun": "الشمس نجم: كرة من غاز شديد الحرارة متوهج، من الهيدروجين والهيليوم في الغالب، عمرها نحو 4.5 مليار سنة. وعرضها نحو 100 مرة عرض الأرض. ولبّها حرارته نحو 15 مليون درجة مئوية، وهذا يكفي للاندماج النووي، والطاقة الخارجة منها هي ما تعتمد عليه معظم أشكال الحياة على الأرض. وجاذبيتها تمسك المجموعة الشمسية كلها معًا.",
        "moon": "القمر هو القمر الطبيعي الوحيد للأرض، وعرضه أقل من ثلث عرضها. كرة صخرية مليئة بالفوهات، تبعد عنا نحو 384 000 كم في المتوسط. يدور حول الأرض مرة كل 27 يومًا تقريبًا، ويدور حول نفسه مرة في المدة نفسها، ولهذا نرى الجانب نفسه دائمًا. والبقع الداكنة سهول من حمم قديمة. وهو العالم الوحيد خارج الأرض الذي زاره الناس حتى الآن.",
        "mercury": "عطارد هو أصغر الكواكب وأقربها إلى الشمس، وهو أكبر من القمر بقليل فقط. أرضه صخرية مليئة بالفوهات. وليس فيه هواء يحفظ الحرارة تقريبًا، فتتأرجح الحرارة من نحو 430 °C في النهار إلى نحو 180 °C تحت الصفر في الليل. ويدور حول الشمس في 88 يومًا، أسرع من أي كوكب آخر.",
        "venus": "الزهرة بحجم الأرض تقريبًا: قطرها 12 104 كم مقابل 12 742. هواؤها الكثيف من ثاني أكسيد الكربون في الغالب، وفيه سحب من حمض الكبريتيك، ويحبس الحرارة. حرارة الأرض فيها نحو 464 °C، أحر من عطارد وتكفي لصهر الرصاص، والهواء يضغط عليها أشد من ضغطه على الأرض بنحو 92 مرة. والزهرة تدور ببطء وإلى الخلف: الدورة الواحدة تستغرق 243 يومًا أرضيًا، أطول من سنتها البالغة 225.",
        "earth": "الأرض هي المكان الوحيد الذي نعرف أن فيه كائنات حية. وهي الكوكب الوحيد الذي فيه ماء سائل على سطحه، ويغطي المحيط معظمه. الدورة الواحدة حول نفسها تستغرق 23.9 ساعة، والدورة الواحدة حول الشمس 365.25 يومًا، ولهذا نضيف يومًا كبيسًا كل أربع سنوات. ويستغرق ضوء الشمس نحو ثماني دقائق ليصل إلينا.",
        "mars": "المريخ صحراء باردة مغبرة، عرضها نحو نصف عرض الأرض. الحديد في صخوره وغباره صدئ، ولهذا يبدو أحمر. فيه أكبر بركان في المجموعة الشمسية، أوليمبوس مونس، ونظام أخاديد اسمه وادي مارينر، أطول وأعرض بأكثر من عشر مرات من الوادي العظيم (غراند كانيون). كانت الأنهار والبحيرات تجري هناك يومًا ما، أما اليوم فهواؤه رقيق وماؤه جليد أو شديد الملوحة.",
        "jupiter": "المشتري هو أكبر الكواكب: عرضه 11 مرة عرض الأرض، ويتسع لنحو ألف أرض. وهو من الهيدروجين والهيليوم في الغالب، وليس عليه أرض صلبة تقف عليها. وخطوطه سحب باردة تعصف بها الرياح من الأمونيا والماء. والبقعة الحمراء العظمى عاصفة أعرض من الأرض يراقبها الناس منذ أكثر من 300 سنة. والدورة الواحدة حول نفسه تستغرق 9.9 ساعة فقط، وهذا أقصر يوم بين الكواكب.",
        "saturn": "زحل كرة من الهيدروجين والهيليوم في الغالب، عرضها 9 مرات عرض الأرض. حلقاته مليارات القطع من الجليد والصخر، من حبيبات الغبار إلى كتل بحجم البيوت. تمتد نحو 282 000 كم، لكن سمكها عادةً نحو 10 أمتار فقط. وزحل هو الكوكب الوحيد الأقل كثافة من الماء، فلو وُجد حوض استحمام كبير بما يكفي لطفا فيه.",
        "uranus": "أورانوس عملاق جليدي عرضه أربعة أضعاف عرض الأرض، اكتشفه ويليام هيرشل بتلسكوب في 1781. معظمه مائع حار كثيف من الماء والميثان والأمونيا. والميثان في هوائه يمتص الضوء الأحمر، فيعطيه لونًا أزرق مخضرًا. وهو مائل بنحو 98 درجة، فيتدحرج حول الشمس على جنبه، وفي كل قطب نحو 21 سنة من الشتاء المظلم.",
        "neptune": "نبتون عملاق جليدي عرضه أربعة أضعاف عرض الأرض، وهو الكوكب الوحيد الذي لا تستطيع رؤيته بالعين المجردة. الظهيرة هناك خافتة كغسقنا. والسنة الواحدة فيه تستغرق نحو 165 سنة أرضية. اكتُشف في 1846 بالحسابات أولًا: حسب أوربان لو فيرييه مكانه من الحركة الغريبة لأورانوس، ورآه يوهان غاله في أول ليلة بحث فيها."
      },
      "source": "NASA Science، {page} (science.nasa.gov/{path}/)، قُرئ في 15 نوفمبر 2026"
    },
    "templates": {
      "world": {
        "what": {
          "earth": "الكوكب الثالث من الشمس، العالم الوحيد الذي نعرف أن فيه حياة",
          "mercury": "أصغر الكواكب وأقربها إلى الشمس",
          "venus": "الكوكب الثاني من الشمس، بحجم الأرض تقريبًا",
          "mars": "الكوكب الرابع من الشمس، عالم صحراوي بارد",
          "jupiter": "الكوكب الخامس من الشمس، وأكبر الكواكب كلها",
          "saturn": "الكوكب السادس من الشمس، مشهور بحلقاته",
          "uranus": "الكوكب السابع من الشمس، مائل على جنبه",
          "neptune": "الكوكب الثامن من الشمس، وأبعدها"
        }
      }
    }
  });
}

export const GLOSSARY = {
  "orbit": "مسار حول شيء ما، تمسكه الجاذبية. إن كانت سرعتك الجانبية كافية، تظل تسقط متجاوزًا الأرض بدل أن تسقط عليها.",
  "low Earth orbit": "الطبقة المزدحمة من نحو 200 إلى 2000 كم في الأعلى. فيها المحطة الفضائية ومعظم الأقمار الاصطناعية ومعظم الحطام.",
  "geostationary": "مدار على ارتفاع 35 786 كم تستغرق فيه الدورة الواحدة ما تستغرقه الأرض لتدور مرة واحدة، 23 ساعة و56 دقيقة. فيبدو القمر الاصطناعي معلقًا فوق مكان واحد.",
  "polar orbit": "مدار يمر فوق القطبين. والأرض تدور تحته، فيرى القمر الاصطناعي كل جزء منها في النهاية.",
  "elements": "ستة أرقام وتاريخ يصفان مدارًا. أدخلها في الرياضيات المناسبة تحصل على موضع.",
  "epoch": "اللحظة التي كانت فيها مجموعة العناصر المدارية صحيحة. وكلما ابتعدت عنها قلّت دقة الجواب.",
  "apogee": "أعلى نقطة في مدار حول الأرض.",
  "perigee": "أدنى نقطة في مدار حول الأرض.",
  "perihelion": "النقطة التي يقترب فيها ما يدور حول الشمس منها أكثر ما يكون.",
  "inclination": "مقدار ميل المدار عن خط الاستواء. تسعون درجة تعني المرور فوق القطبين.",
  "propagated": "محسوب انطلاقًا من قياس أقدم. وليس رصدًا جديدًا، وهو ينحرف مع الوقت.",
  "lunar distance": "المسافة من الأرض إلى القمر، نحو 384 000 كم. مسطرة مفيدة لمرورات الكويكبات.",
  "astronomical unit": "المسافة من الأرض إلى الشمس، نحو 150 مليون كم.",
  "light-time": "المدة التي يستغرقها الضوء ليقطع مسافة. وهي أيضًا مدة وصول رسالة لاسلكية.",
  "light-year": "المسافة التي يقطعها الضوء في سنة جولية واحدة، نحو 9.46 تريليون كم. مسطرة للفجوات بين النجوم.",
  "magnitude": "مدى سطوع الشيء كما يبدو. والمقياس معكوس: الأرقام الأصغر أسطع.",
  "azimuth": "اتجاه بوصلة بالدرجات. الصفر شمال، و90 شرق.",
  "elevation": "ارتفاع الشيء فوق الأفق بالدرجات. وتسعون تعني فوق رأسك مباشرة.",
  "terminator": "الخط الفاصل بين النهار والليل على عالم ما.",
  "twilight": "الوقت بعد الغروب حين لا تكون السماء مظلمة تمامًا بعد. وفيه تسهل رؤية الأقمار الاصطناعية.",
  "sunlit": "ما زال يلتقط ضوء الشمس رغم أن الأرض تحته مظلمة. وهذا ما يجعل القمر الاصطناعي مرئيًا.",
  "radiant": "النقطة في السماء التي تبدو زخة الشهب قادمة منها.",
  "ZHR": "تقريبًا كم شهابًا في الساعة سترى تحت سماء مظلمة تمامًا ومصدر الزخة فوق رأسك. وفي العادة ترى أقل.",
  "close approach": "حين يمر كويكب قرب الأرض. و«القرب» في علم الفلك يعني عادةً أبعد من القمر.",
  "near-Earth object": "كويكب أو مذنب يقرّبه مداره من مدار الأرض.",
  "reentry": "حين يسقط شيء عائدًا إلى الغلاف الجوي. ومعظمه يحترق في طريقه إلى الأسفل.",
  "debris": "أقمار اصطناعية ميتة ومراحل صواريخ مستهلكة وشظايا. وعشرات الآلاف من القطع متتبَّعة.",
  "constellation": "نمط من النجوم سمّاه الناس منذ زمن بعيد. والنجوم في الكوكبة الواحدة لا تكون عادةً قريبة بعضها من بعض.",
  "L1": "نقطة توازن بين الأرض والشمس، على بعد نحو 1.5 مليون كم نحو الشمس. جيدة لمراقبة الشمس.",
  "L2": "نقطة توازن على بعد 1.5 مليون كم من الأرض في الجهة المقابلة للشمس، حيث يستطيع تلسكوب أن يُبقي الأرض والشمس خلفه ويظل باردًا.",
  "transit": "حين يمر شيء أمام آخر كما يُرى من حيث تقف.",
  "conjunction": "حين يظهر شيئان متقاربين في السماء. وهما ليسا متقاربين في الفضاء.",
  "ephemeris": "جدول يبيّن أين سيكون الشيء، محسوب مسبقًا.",
  "umbra": "الجزء المظلم في وسط الظل، حيث يُحجب الضوء تمامًا. في ظل القمر التام تختفي الشمس.",
  "penumbra": "الجزء الخارجي الأفتح من الظل، حيث يُحجب بعض الضوء فقط. القمر في شبه ظل الأرض يخفت قليلًا فقط.",
  "totality": "دقائق الكسوف الكلي التي تُغطّى فيها الشمس تمامًا. تُظلم السماء بما يكفي لرؤية النجوم.",
  "annular": "على شكل حلقة. في الكسوف الحلقي يكون القمر أبعد من أن يغطي الشمس كلها، فتبقى حولها حلقة ساطعة."
};

// b200-f1-find: begin -- Find, the owners, the clouds and the date field (copy/en.find.js, forge #150, #152, #153, #154), machine-drafted
COPY.timePill.dateJump = "الانتقال إلى تاريخ (UTC)";
Object.assign(COPY, {
  "findEntry": {
    "title": "بحث",
    "property": "البحث بالخصائص",
    "countries": "الأقمار الصناعية حسب البلد",
    "operators": "حسب المشغّل",
    "clouds": "سحب الحطام",
    "chartOurs": "كواكبنا جنبًا إلى جنب"
  },
  "find": {
    "title": "بحث",
    "label": "البحث بالخصائص وبالبلد وبسحابة الحطام",
    "tabs": {
      "property": "بالخصائص",
      "country": "حسب البلد",
      "clouds": "الحطام والأساطيل"
    },
    "kindsLabel": "عمّ تبحث",
    "kinds": {
      "stars": "النجوم",
      "exoplanets": "الكواكب",
      "satellites": "الأقمار الصناعية",
      "comets": "المذنّبات"
    },
    "presetsLabel": "أسئلة",
    "refine": "تضييق البحث",
    "presets": {
      "rockyHz50": "كواكب صخرية في النطاق الصالح للحياة على بعد أقل من 50 سنة ضوئية",
      "nearStars": "نجوم على بعد أقل من 20 سنة ضوئية",
      "temperate": "كواكب دافئة تقريبًا مثل الأرض",
      "hotJupiters": "عمالقة حارّة",
      "cometsSoon": "مذنّبات تبلغ أقرب نقطة من الشمس قبل 2030",
      "geo": "أقمار صناعية عاملة في الحلقة الثابتة بالنسبة للأرض",
      "low": "أقمار صناعية عاملة تحت 400 كم"
    },
    "fields": {
      "within": "ضمن (سنوات ضوئية)",
      "fromHere": "يُقاس من الكاميرا لا من الشمس",
      "radius": "نصف القطر (بالأرض)",
      "mass": "الكتلة (بالأرض)",
      "teq": "الحرارة (K)",
      "insol": "ضوء النجم (الأرض = 1)",
      "height": "الارتفاع (كم)",
      "year": "الإطلاق (سنة)",
      "perihelion": "أقرب نقطة من الشمس (سنة)",
      "from": "من",
      "to": "إلى",
      "zone": "في النطاق الصالح للحياة",
      "zoneWide": "داخله أو على حافته",
      "rocky": "صخري",
      "working": "العاملة فقط",
      "owner": "المالك",
      "operator": "المشغّل",
      "any": "أي",
      "range": "{label}: {word}"
    },
    "columns": {
      "name": "الاسم",
      "dist": "المسافة (س.ض)",
      "radius": "نصف القطر (بالأرض)",
      "teq": "الحرارة (K)",
      "insol": "الضوء",
      "zone": "النطاق",
      "spect": "النوع",
      "mag": "القدر",
      "owner": "المالك",
      "height": "الارتفاع (كم)",
      "year": "الإطلاق",
      "perihelion": "الحضيض الشمسي",
      "qAu": "الأقرب (و.ف)"
    },
    "zones": {
      "inside": "داخله",
      "edge": "على الحافة",
      "hotter": "حارّ جدًا",
      "colder": "بارد جدًا"
    },
    "sortTitle": "الترتيب حسب {col}",
    "tableLabel": "ما يطابق، صفّ لكل واحد: اضغط صفًّا للانتقال إليه",
    "status": "عُثر على {n}",
    "statusSome": "عُثر على {n}؛ يظهر أول {shown}",
    "none": "لا شيء يطابق. وسّع نطاقًا أو أزل علامة.",
    "looking": "جارٍ البحث…",
    "loading": "جارٍ تحميل ما سيُبحث فيه…",
    "failed": "لم يكتمل البحث. حاول مرة أخرى بعد قليل.",
    "rowTitle": "الانتقال إلى {name}",
    "noRecord": "غير مرسوم على الخريطة",
    "modelled": "محسوب عبر كتلة نجم مقدّرة: منمذج",
    "copyLink": "نسخ رابط هذا السؤال",
    "copied": "نُسخ الرابط",
    "honesty": {
      "stars": "النجوم المسمّاة في HYG v4.4، وعددها 3 390، على مسافاتها المقيسة. مقيس.",
      "exoplanets": "نصف القطر والكتلة والدورة والنجم: مقيسة، من NASA Exoplanet Archive. حجم المدار وضوء النجم والحرارة والنطاق: محسوبة؛ وعليها * حيث قُدّرت كتلة النجم من ضوئه، منمذج. صخري: 1.6 نصف قطر أرضي أو أقل، أو 3 كتل أرضية عند غياب نصف القطر (Rogers 2015).",
      "satellites": "فهرس CelesTrak، قُرئ في {date}. الارتفاع هو متوسط أعلى نقطة وأدنى نقطة في المدار. مقيس.",
      "comets": "تواريخ الحضيض الشمسي من Small-Body Database التابعة لـ JPL، محسوبة من مدارات مقيسة."
    },
    "chart": {
      "open": "جنبًا إلى جنب",
      "openTitle": "كواكب {host} جنبًا إلى جنب، بمقياس واحد",
      "title": "{host}، بمقياس واحد",
      "ours": "المجموعة الشمسية",
      "label": "كواكب {host} مرسومة جنبًا إلى جنب بأحجامها الحقيقية، بالترتيب من النجم",
      "note": "مقياس واحد لكل الكواكب؛ الفراغات ليست مسافات. الكوكب الذي لم يُقس نصف قطره مرسوم بخط متقطع وبالحجم الأوسط.",
      "close": "إغلاق الرسم"
    },
    "pill": "{name}: {n} مضاءة",
    "pillClear": "إزالة الإبراز"
  },
  "owners": {
    "modesLabel": "التجميع حسب",
    "modes": {
      "countries": "البلدان",
      "operators": "المشغّلون",
      "points": "نقاط لاغرانج",
      "nopath": "بلا مسار علني"
    },
    "reading": "جارٍ قراءة فهرس CelesTrak (7 MB)…",
    "failed": "لم يُحمَّل الفهرس.",
    "retry": "أعد المحاولة",
    "lead": "لدى {n} مالكًا شيء في المدار: {total} جسمًا متتبَّعًا.",
    "row": "{n} في المدار",
    "rowSub": "{working} عاملة · {debris} حطام",
    "rowTitle": "إبراز ما لدى {name} في المدار",
    "joint": "{a} و{b}",
    "ussr": "يعدّ الفهرس الاتحاد السوفيتي وروسيا مالكًا واحدًا.",
    "unknown": "غير معروف بعد",
    "byName": "بالاسم",
    "byNameTitle": "محسوبة بالأسماء التي تحملها الأقمار في الفهرس",
    "kinds": "{working} عاملة، {dead} متوقفة عن العمل، {rocket} مراحل صواريخ، {debris} قطع حطام.",
    "lit": "{n} منها مرسومة ومُبرزة على الخريطة.",
    "litNone": "لا شيء منها مرسوم على الخريطة.",
    "show": "إبرازها",
    "clear": "مسح",
    "page": "صفحة {name}",
    "noPathTitle": "بلا مسار علني: {n}",
    "noPathNone": "لكل حمولاته في المدار مسار علني.",
    "why": {
      "no-elements": "لا مدار علنيًا: الفهرس يذكره، لكن لا تُنشر عناصر مداره",
      "deep-space": "خارج مدار الأرض، ولا مسار له هنا",
      "deep-drawn": "خارج مدار الأرض: مرسوم من مسار JPL"
    },
    "points": {
      "sel1": "الشمس–الأرض L1",
      "sel2": "الشمس–الأرض L2",
      "eml2": "الأرض–القمر L2",
      "sel1Why": "1.5 مليون كم نحو الشمس: منظر لشمس لا تغيب أبدًا.",
      "sel2Why": "1.5 مليون كم بعيدًا عن الشمس: بارد ومظلم، للتلسكوبات.",
      "eml2Why": "وراء الجانب البعيد من القمر: مرحّل يرى الجانب البعيد والأرض معًا.",
      "empty": "لا شيء مُدرج هنا الآن."
    },
    "nopathLead": "{n} حمولة في المدار بلا مسار علني. الأحدث أولًا:",
    "source": "فهرس الأقمار الصناعية من CelesTrak، قُرئ في {date}: مقيس. الأعلام: Wikimedia Commons، ملكية عامة."
  },
  "breakups": {
    "cloudsTitle": "سحب الحطام",
    "fleetsTitle": "الكوكبات",
    "names": {
      "fy1c": "Fengyun-1C",
      "cosmos1408": "Cosmos 1408",
      "iridium33": "Iridium 33",
      "cosmos2251": "Cosmos 2251"
    },
    "why": {
      "fy1c": "قمر صيني للأرصاد الجوية، دمّره صاروخ صيني مضاد للأقمار الصناعية على ارتفاع 865 كم في 11 يناير 2007: أكبر سحابة حطام صُنعت على الإطلاق.",
      "cosmos1408": "قمر سوفيتي متوقف، دمّره صاروخ روسي مضاد للأقمار الصناعية على ارتفاع نحو 480 كم في 15 نوفمبر 2021.",
      "iridium33": "قمر اتصالات عامل اصطدم به Cosmos 2251 المتوقف على ارتفاع 789 كم فوق سيبيريا في 10 فبراير 2009: أول اصطدام بين قمرين صناعيين كاملين.",
      "cosmos2251": "قمر روسي متوقف اصطدم بالقمر Iridium 33 على ارتفاع 789 كم في 10 فبراير 2009."
    },
    "counts": "{up} من أصل {catalogued} قطعة مفهرسة ما زالت في المدار.",
    "lit": "{n} مُبرزة على الخريطة.",
    "spreadTitle": "شاهدها تنتشر",
    "steps": {
      "event": "لحظة الحدث",
      "week": "بعد أسبوع",
      "year": "بعد سنة",
      "today": "اليوم"
    },
    "play": "تشغيل من الحدث",
    "stop": "إيقاف",
    "places": "العودة إلى مواقع اليوم",
    "spreadNote": "منمذج: تبدأ كل قطعة من نقطة واحدة، على المدار الذي لها اليوم، وتنجرف بينما يدير انتفاخ الأرض مستوى مدارها. القطع التي سقطت لا تُرسم.",
    "source": "المصدر:",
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
    "fleetLit": "{n} مُبرزة على الخريطة.",
    "fleetNote": "تُعرف بالأسماء التي يعطيها لها مشغّلوها في الفهرس.",
    "loadingActive": "جارٍ تحميل كل الأقمار العاملة أولًا (7 MB)…",
    "loadingDebris": "جارٍ تحميل كل قطع الحطام المتتبَّعة أولًا (7 MB)…",
    "moment": "2007: Fengyun-1C",
    "momentTitle": "الانتقال إلى الدقيقة التي دُمّر فيها Fengyun-1C وإبراز سحابته"
  },
  "dateJump": {
    "title": "الانتقال إلى تاريخ",
    "field": "التاريخ والوقت (UTC)",
    "text": "أو اكتبه",
    "placeholder": "1969-07-20 20:17, next total eclipse",
    "go": "انتقال",
    "hint": "أي لحظة من 1700 إلى 2200، بتوقيت UTC.",
    "errors": {
      "unknown": "لم أفهم هذا التاريخ. جرّب 1969-07-20 20:17 أو 20 July 1969 أو next total eclipse.",
      "range": "خارج 1700 إلى 2200.",
      "empty": "اكتب تاريخًا أولًا.",
      "eclipse": "لا يوجد كسوف أو خسوف كهذا بين 1700 و2200."
    },
    "searching": "جارٍ البحث…",
    "gone": "الآن {when}.",
    "eclipse": "{what}، {when}.",
    "eclipses": {
      "sunTotal": "كسوف كلي للشمس",
      "sunAnnular": "كسوف حلقي للشمس",
      "sunPartial": "كسوف جزئي للشمس",
      "moonTotal": "خسوف كلي للقمر",
      "moonPartial": "خسوف جزئي للقمر",
      "moonPenumbral": "خسوف شبه ظلي للقمر"
    },
    "rangesTitle": "ما مدى الدقة، ومتى",
    "ranges": {
      "worlds": "الشمس والقمر والكواكب: من 1700 إلى 2200، محسوبة (astronomy-engine).",
      "satellites": "الأقمار الصناعية: دقيقة في حدود أسبوع من اليوم؛ باهتة بعد شهر.",
      "craft": "المركبات الفضائية: داخل مسارات JPL الخاصة بها فقط.",
      "stars": "النجوم: في عرض السماء تُزاح بحركاتها المقيسة متى بعُد التاريخ أكثر من 50 سنة عن اليوم."
    },
    "quick": {
      "total": "الكسوف الكلي القادم للشمس",
      "lunar": "الخسوف القادم للقمر"
    },
    "missionsTitle": "من مهماتنا",
    "momentsTitle": "لحظات",
    "presetsLabel": "تواريخ للانتقال إليها",
    "faded": "الأقمار الصناعية باهتة: مداراتها مقيسة لليوم، لا لعام {year}.",
    "close": "إغلاق"
  }
});
// b200-f1-find: end
// b200-f4-cards: begin -- a card's Wikipedia block and Read aloud (copy/en.cards.js, forge #151), machine-drafted
Object.assign(COPY, {
  "wikiCard": {
    "label": "من ويكيبيديا",
    "quotedLive": "مقتبس من ويكيبيديا كما هو اليوم، ولم نتحقق منه.",
    "quotedBaked": "مقتبس من ويكيبيديا كما كان في {date}، ولم نتحقق منه.",
    "textCredit": "النص: مساهمو ويكيبيديا، CC BY-SA 4.0.",
    "readArticle": "اقرأ المقالة كاملة",
    "inEnglish": "لا توجد مقالة بهذه اللغة بعد، لذا هذه هي المقالة الإنجليزية.",
    "family": "عن {fleet} ككل: لا توجد مقالة عن هذا القمر الصناعي بعينه.",
    "photo": "الصورة: {artist}، {licence}، عبر Wikimedia Commons.",
    "photoNoArtist": "الصورة: {licence}، عبر Wikimedia Commons.",
    "photoAlt": "الصورة في أعلى مقالة ويكيبيديا {title}",
    "loading": "نسأل ويكيبيديا…",
    "read": "اقرأ بصوت عالٍ",
    "readTitle": "اقرأ هذه البطاقة بصوت جهازك",
    "stop": "أوقف القراءة",
    "reading": "تجري القراءة"
  }
});
// b200-f4-cards: end
// b200-f3-stars: begin -- deep time, the variable stars and the turning black holes (copy/en.stars.js, forge #141, #142, #149), machine-drafted
Object.assign(COPY, {
  "companions": {
    "sirius-b": "قزم أبيض بحجم الأرض وكتلة الشمس، يدور حول الشعرى اليمانية كل 50 عامًا. موضعه من المدار المقيس؛ أما عمقه فلم يُقَس.",
    "procyon-b": "قزم أبيض بارد يدور حول الشعرى الشامية كل 41 عامًا: 0.6 من كتلة الشمس في كرة أكبر قليلًا من الأرض. عمقه على خط نظرنا لم يُقَس.",
    "40-eri-b": "قزم أبيض ورفيقه القزم الأحمر، يدور كل منهما حول الآخر كل 230 عامًا، على بعد 415 وحدة فلكية من 40 النهر A. عمقهما على خط نظرنا لم يُقَس.",
    "algol-b": "عملاق دون فرعي بارد يدور حول الغول A كل 2.87 يوم على بعد 0.06 وحدة فلكية: حين يمر أمامه يخفت الغول بقدر واحد لساعات. يُرسم الكسوف كما يحدث.",
    "bet-lyr-gainer": "نجم حار مختبئ في الغاز الذي يسحبه من رفيقه: قرص معتم بعرض 60 شمسًا. حجمه مقيس؛ أما النجم في داخله وضوء القرص فمن نموذج.",
  },
  "beDisc": {
    "row": "القرص",
    "value": "مقيس بقياس التداخل: حجمه وميله؛ أما توهجه فمرسوم",
  },
  "dimmingVeil": {
    "row": "الخفوت العظيم",
    "value": "في 2019–20 أعتمت سحابة غبار نصفه الجنوبي (VLT/SPHERE، Montargès وآخرون 2021)؛ مرسومة كستار، وشكلها توضيحي",
  },
  "rotators": {
    "widthEq": "العرض عند خط الاستواء",
    "widthPole": "العرض من قطب إلى قطب",
    "spin": "الدوران",
    "spinShape": "مفلطح بسبب دورانه السريع: القطبان نحو {pole} كلفن، وخط الاستواء نحو {eq} كلفن (نموذج مضبوط على صور التلسكوبات)",
  },
  "starSurface": {
    "row": "السطح",
    "value": "توضيحي: مرسوم وفق نوع النجم، من حرارته وحجمه",
  },
  "deepTime": {
    "title": "الزمن العميق",
    "back": "−{n} سنة",
    "on": "+{n} سنة",
    "backTitle": "العودة {n} سنة إلى الوراء مع إبقاء التاريخ والساعة",
    "onTitle": "التقدّم {n} سنة مع إبقاء التاريخ والساعة",
    "presetsLabel": "نجوم قطبية أخرى",
    "presets": {
      "thuban": "الثعبان، 2800 ق.م",
      "vega": "النسر الواقع، 13 700 م",
      "far": "50 000 م"
    },
    "presetTitles": {
      "thuban": "حين بُنيت الأهرامات كان الثعبان في كوكبة التنين هو النجم القطبي",
      "vega": "نحو عام 13 700 م يقترب القطب من النسر الواقع إلى 6.5°",
      "far": "السماء بعد خمسين ألف سنة"
    },
    "yearAd": "{n} م",
    "yearBc": "{n} ق.م",
    "moved": "سماء {year}: كل نجم مُزاح بحركته المقيسة الخاصة.",
    "far": "لا يُرسم القمر ولا الكواكب على هذا البعد من اليوم، والشمس حيث يضعها التقويم.",
    "pole": "النجم القطبي: {name}، على بعد {deg}° من القطب.",
    "noPole": "لا نجم ساطع يعلّم القطب: أقربها، {name}، على بعد {deg}°.",
    "unnamed": "نجم من القدر {mag}",
    "honest": "الحركات مقيسة (هيباركوس وغايا عبر HYG)؛ ومدّها في خطوط مستقيمة آلاف السنين منمذج. دوران محور الأرض: فوندراك وكابيتين ووالاس 2011."
  },
  "variables": {
    "label": "كيف يتغيّر ضوؤه",
    "types": {
      "eclipse": "زوج كسوفي: نجمان يمرّ أحدهما أمام الآخر.",
      "binary": "زوج متقارب مشدود عن الاستدارة، فلا يثبت ضوؤه أبدًا.",
      "pulse": "نجم نابض: ينتفخ وينكمش.",
      "sine": "نجم صغير سريع النبض.",
      "sr": "عملاق شبه منتظم: دورته ومداه مقيسان، لكن لا يُعرف أين هو من دورته، فالمنحنى رسم تقريبي.",
      "irregular": "متغيّر غير منتظم: لا ساعة تقول كم هو ساطع، فتبقي السماء سطوع الفهرس."
    },
    "periodDays": "الدورة {n} يومًا.",
    "periodYears": "الدورة {n} سنة.",
    "aria": "منحنى ضوء {name}، من القدر {bright} إلى {faint}؛ الآن {now}.",
    "now": "الآن",
    "nowLine": "الآن القدر {mag} ({band})؛ ويتراوح من {bright} إلى {faint}.",
    "range": "يتراوح من القدر {bright} إلى {faint} ({band}).",
    "far": "لا يُمدّ منحناه أبعد من {years} سنة من اليوم؛ ويتراوح من القدر {bright} إلى {faint} ({band}).",
    "nextMin": "النهاية الصغرى التالية: {when}",
    "measured": "مقيس: أقدار الخفوت العظيم المؤرّخة. العناصر: {cite}.",
    "modelled": "منمذج: الشكل مرسوم من دورة الفهرس وعهده ومداه ({cite}).",
    "notes": {
      "alf-ori": "في 2019 و2020 خفت إلى القدر 1.6، وهو «الخفوت العظيم»: سحابة من الغبار قذفها حجبت جزءًا منه. والمدة 6.4 سنة المذكورة أعلاه هي دورته البطيئة الطويلة؛ أما النبض الذي يعرفه معظم الراصدين فنحو 400 يوم.",
      "omi-cet": "تأتي نهايات ميرا العظمى مبكرة أو متأخرة أسابيع من دورة إلى أخرى، فقد تخطئ هذه التواريخ بقدر ذلك.",
      "bet-lyr": "تطول دورته 19 ثانية كل سنة؛ ويتبع المنحنى التقويم التربيعي لهارمانيتس وشولتس (1993).",
      "bet-per": "كسوفات الغول منضبطة إلى الدقيقة: يخفت نحو عشر ساعات كل 2.87 يوم.",
      "eps-aur": "يُكسف نحو سنتين كل 27 سنة بقرص مظلم حول رفيقه؛ وامتدّ آخر كسوف من 2009 إلى 2011.",
      "eta-car": "في ثورانه العظيم في أربعينيات القرن التاسع عشر صار ثاني ألمع نجم في السماء.",
      "t-crb": "مستعر متكرر: توهّج إلى القدر 2 في 1866 و1946."
    }
  },
  "blackHoleSpin": {
    "spin": "مرسوم دوّارًا بدوران a = {a}: للظل الشكل الذي يلقيه ثقب دوّار (باردين 1973)، مدفوعًا بعيدًا عن الجانب المقبل نحونا. {why} وما زال الضوء حوله يُتتبّع بلا دوران، فالشكل منمذج.",
    "spinWhy": {
      "m87-star": "الدوران مختار: أفضل نماذج الورقة الخامسة من EHT 2019 تدور بـ 0.94.",
      "sgr-a-star": "الدوران مختار: تفضّل الورقة الخامسة من EHT 2022 من 0.5 إلى 0.94."
    }
  }
});
// b200-f3-stars: end
// b200-c1-culture: begin -- a sky figure's story and the other cultures' pictures (copy/en.later.js skyLore, forge #143), machine-drafted
Object.assign(COPY, {
  "skyLore": {
    "figure": "شكل من سماء {culture}",
    "figureLabel": "{name}، شكل من سماء {culture}. اضغط لقراءة قصته.",
    "openTitle": "اضغط لقراءة قصته",
    "sub": "سماء {culture}",
    "close": "إغلاق القصة",
    "loading": "جارٍ جلب القصة…",
    "failed": "لم تُحمَّل القصة. حاول مرة أخرى بعد قليل.",
    "fromStellarium": "من وصف Stellarium لثقافة السماء هذه. {credit}.",
    "ours": "بكلماتنا نحن، استنادًا إلى: {cite}.",
    "honesty": "توضيحي: رواية واحدة كما يسجلها مصدرها. تختلف الأسماء والقصص بين الشعوب والرواة.",
    "none": "لا تسجّل المصادر التي يحق لنا مشاركتها قصةً لهذا الشكل. هذه تقاليد حية، لذا نقول ذلك بدل التخمين.",
    "inEnglish": "القصة بالإنجليزية، لغة مصدرها: لا توجد ترجمة مرخّصة.",
    "artTitles": {
      "maori": "أشكال الماوري رسومًا، من ثقافة سماء الماوري في Stellarium، CC BY-SA 4.0",
      "hawaiian": "خطوط النجوم الهاوائية رسومًا بريشة Kealoha Kaneakua، لـ Stellarium، CC BY-SA 4.0",
      "boorong": "أشكال البورونغ رسومًا، من ثقافة سماء البورونغ في Stellarium، CC BY-SA 4.0"
    },
    "artNone": "لا رسوم لهذه السماء بترخيص يحق لنا مشاركته: تبقى أشكالها خطوطًا."
  }
});
// b200-c1-culture: end
// b200-f5-make: begin -- the flight editor, Record and Dome and 360 (copy/en.make.js, forge #155, #156, #157), machine-drafted
Object.assign(COPY, {
  "plugins": {
    "close": "إغلاق هذه اللوحة",
    "sheet": "{title}: اسحب لتغيير الحجم"
  },
  "make": {
    "flight": "مسار الطيران",
    "flightTitle": "خطّط لمسار الكاميرا بين المشاهد، وعاينه، وشاركه كرابط",
    "record": "تسجيل",
    "recordTitle": "سجّل هذا المشهد أو مسار طيران أو رحلة كفيديو",
    "dome": "قبة و360",
    "domeTitle": "اعرض السماء كقبة عرض فلكي أو كصورة بزاوية 360 درجة",
    "failed": "لم يُحمَّل ذلك. حاول مرة أخرى بعد قليل."
  },
  "flight": {
    "title": "مسار الطيران",
    "sheet": "مسار الطيران: اسحب لتغيير الحجم",
    "close": "إغلاق مسار الطيران",
    "play": "تشغيل",
    "playTitle": "حلّق في المسار من موضع المنزلق",
    "stop": "إيقاف",
    "stopTitle": "أوقف الطيران هنا",
    "scrub": "الموضع على المسار",
    "scrubAt": "{at} من {total}",
    "hint": "حلّق بالخريطة إلى مشهد يعجبك، ثم اضغط «أضف هذا المشهد». مشهدان يصنعان مسارًا.",
    "hintOne": "مشهد واحد. حلّق إلى مكان آخر وأضف مشهدًا آخر.",
    "hintMany": "{n} مشهدًا. اضغط تشغيل، أو اسحب المنزلق للنظر على طول المسار.",
    "add": "أضف هذا المشهد",
    "addTitle": "احفظ موضع الكاميرا وما تنظر إليه والساعة",
    "keysLabel": "مشاهد المسار بالترتيب",
    "keyName": "{n}. {name}",
    "goTitle": "انتقل إلى هذا المشهد",
    "keyLive": "الساعة كما تجري",
    "point": "نقطة في الفضاء",
    "duration": "الطيران",
    "seconds": "{n} ث",
    "ease": "التسارع",
    "eases": {
      "smooth": "بداية وتوقف ناعمان",
      "cruise": "طيران ثابت",
      "constant": "سرعة ثابتة"
    },
    "rate": "الساعة",
    "rateLive": "الوقت الحقيقي",
    "up": "↑",
    "upLabel": "قدّم المشهد {n}",
    "down": "↓",
    "downLabel": "أخّر المشهد {n}",
    "replace": "استخدم هذا المشهد",
    "replaceLabel": "استبدل المشهد {n} بالمشهد الحالي",
    "remove": "إزالة",
    "removeLabel": "أزل المشهد {n}",
    "copyLink": "نسخ الرابط",
    "copyLinkTitle": "المسار كله في رابط واحد: لا يُحفظ شيء في أي مكان",
    "linkCopied": "نُسخ الرابط ({n} حرفًا). من يفتحه يشاهد هذا الطيران.",
    "linkInBar": "الرابط في شريط العنوان: انسخه من هناك.",
    "draft": "حفظ مسودة رحلة",
    "draftTitle": "مسودة ملف رحلة لرحلات الخريطة، ليكملها شخص",
    "draftSaved": "حُفظت مسودة الرحلة. البطاقات لك لتكتبها.",
    "record": "سجّل هذا الطيران",
    "recordTitle": "سجّل الطيران كفيديو",
    "clear": "مسح",
    "clearTitle": "أزل كل المشاهد",
    "needTwo": "يحتاج المسار إلى مشهدين على الأقل.",
    "full": "أقصى ما يتسع له المسار {n} مشهدًا.",
    "noView": "لا يمكن حفظ هذا المشهد: انظر إلى شيء أولًا.",
    "badLink": "تعذّرت قراءة رابط الطيران هذا.",
    "honesty": "كل مشهد يُظهر الأشياء حيث هي في وقت ساعته. الطيران بين المشاهد حركات كاميرا نرسمها، وليس مسار مركبة فضائية."
  },
  "record": {
    "title": "تسجيل",
    "sheet": "تسجيل: اسحب لتغيير الحجم",
    "close": "إغلاق التسجيل",
    "whatLabel": "ماذا تسجّل",
    "sourceView": "هذا المشهد",
    "sourcePath": "مسار الطيران",
    "sourceTrip": "الرحلة حتى نهايتها",
    "length": "المدة",
    "seconds": "{n} ثانية",
    "shapeLabel": "الشكل",
    "crops": {
      "wide": "16:9 (YouTube)",
      "square": "مربع",
      "tall": "عمودي 9:16 (Reels وTikTok وShorts)"
    },
    "smooth": "إطارًا بإطار (سلس على أي جهاز)",
    "smoothNote": "تعيد الصفحة تحميل هذا المشهد على ساعة خاصة بها وترسم كل إطار كاملًا قبل التقاطه: الجهاز البطيء يسجّل ببطء، لكن دون تقطّع أبدًا.",
    "silent": "التسجيل إطارًا بإطار لا يسجّل الصوت.",
    "withSound": "الصوت الذي تسمعه يُسجَّل أيضًا.",
    "noSound": "الصوت مغلق، لذا سيكون الفيديو صامتًا. شغّل الصوت أولًا لتحتفظ بصوت الرحلة وموسيقاها.",
    "start": "ابدأ التسجيل",
    "stop": "إيقاف",
    "save": "احفظ الفيديو",
    "share": "شارك الفيديو",
    "saved": "حُفظ الفيديو.",
    "cannot": "لا يستطيع هذا المتصفح تسجيل الفيديو. الإصدارات الحديثة من Chrome وEdge وSafari وFirefox تستطيع.",
    "rolling": "جارٍ التسجيل: {at} ث",
    "made": "تم: {mb} ميغابايت. احفظه أو شاركه.",
    "empty": "لم يسجّل المتصفح شيئًا. حاول مرة أخرى، أو اختر إطارًا بإطار.",
    "date": "{when} UTC",
    "credit": "spaceradar.ai · الخرائط والبيانات: NASA وESA وSolar System Scope وHYG وغيرها (CC BY وCC BY-SA)",
    "endTitle": "شاهد بنفسك",
    "endLine": "Space Radar: مجاني، في متصفحك.",
    "endCredit": "الخرائط والبيانات: NASA وESA وUSGS وSolar System Scope وHYG وغيرها، بتراخيصها الخاصة (CC BY وCC BY-SA). الشكر والمصادر في spaceradar.ai.",
    "filmTitle": "تسجيل إطارًا بإطار",
    "filmWarming": "جارٍ تجهيز المشهد…",
    "filmFrame": "الإطار {n} من {total}",
    "filmDone": "تم: {mb} ميغابايت، {s} ثانية. حُفظ الملف.",
    "filmFailed": "توقف التسجيل: {why}",
    "back": "العودة إلى الخريطة"
  },
  "dome": {
    "title": "قبة و360",
    "sheet": "قبة و360: اسحب لتغيير الحجم",
    "close": "إغلاق قبة و360",
    "kindLabel": "كيف تُرسم السماء",
    "normal": "عادي",
    "dome": "قبة، 180 درجة (قبة سماوية)",
    "wide": "360 درجة (YouTube 360)",
    "tilt": "ميل القبة",
    "tiltDeg": "{n}°",
    "size": "الحجم",
    "px": "{n} px",
    "pxSquare": "{n} × {n} px",
    "pxWide": "{w} × {h} px",
    "saveFrame": "احفظ هذا الإطار",
    "skySize": "وجه صندوق السماء",
    "saveSky": "احفظ صندوق سماء",
    "saved": "حُفظ: {w} × {h} px.",
    "saveFailed": "تعذّر رسم الصورة.",
    "intro": "صورة قبة أو صورة بزاوية 360 درجة لما تراه الكاميرا، مباشرة. تُخفى الأسماء ما دامت مفعّلة.",
    "live": "مباشر، {n} px لكل وجه.",
    "livePhone": "مباشر بدقة {n} px لكل وجه: على الهاتف هذه معاينة. احفظ إطارًا لتحصل على صورة حادة.",
    "noGpu": "رسوميات هذا الجهاز لا تستطيع رسمها.",
    "busy": "أغلق أولًا العالم المتخيَّل أو اللحظة: فهو يرسم صورته الخاصة.",
    "off": "عودة إلى الصورة العادية.",
    "credit": "حر الاستخدام، تجاريًا أيضًا، مع هذا الإسناد: Space Radar، spaceradar.ai. الخرائط والبيانات: NASA وESA وUSGS وSolar System Scope وHYG وغيرها، لكل منها ترخيصه الخاص (تسردها لوحة المصادر). بعض الطبقات غير مأذون باستخدامها تجاريًا: spaceradar.ai/creators.",
    "how": "للقبة، أضف ‎#proj=dome,30 بعد رابط رحلة وافتحه بملء الشاشة. الخطوات في docs/PLANETARIUMS.md."
  }
});
// b200-f5-make: end
// b200-f6-learn: begin -- the daily challenges (copy/en.play.js, forge #160), machine-drafted
Object.assign(COPY, {
  "play": {
    "label": "تحدّي اليوم",
    "close": "إغلاق",
    "day": "لغز يوم {day} (بالتوقيت العالمي)، وهو نفسه للجميع اليوم.",
    "games": {
      "find-earth": {
        "title": "اعثر على الأرض",
        "blurb": "من المجرّات نزولًا إلى كوكبنا، بأقل عدد ممكن من الاختيارات."
      },
      "which-world": {
        "title": "أيّ عالم هذا؟",
        "blurb": "لقطة مقرّبة من خريطة حقيقية: اختر العالم من بين أربعة."
      },
      "guess-distance": {
        "title": "خمّن المسافة",
        "blurb": "حرّك المؤشّر إلى عدد السنوات الضوئية التي تفصله عنا."
      }
    },
    "other": "تحدّيات أخرى",
    "loading": "ما زالت الخريطة تُحمَّل؛ يبدأ التحدّي حين تجهز.",
    "failed": "تعذّر على التحدي تحميل المسافات.",
    "retry": "أعد المحاولة",
    "rung": "الخطوة {n} من {of}: {where}",
    "rungs": {
      "local-group": "المجموعة المحلية",
      "galaxy": "درب التبّانة",
      "stellar": "جوار الشمس",
      "sun": "المجموعة الشمسية"
    },
    "ask": {
      "local-group": "أيّ علامة هي مجرّتنا، درب التبّانة؟",
      "galaxy": "أيّ علامة هي الشمس؟",
      "stellar": "أيّ علامة هي الشمس؟",
      "sun": "أيّ علامة هي الأرض؟"
    },
    "hints": {
      "local-group": "لمجرّتنا رفيقتان صغيرتان قريبتان منها، سحابتا ماجلان.",
      "galaxy": "تبعد الشمس نحو 27 ألف سنة ضوئية عن الثقب الأسود في المركز، في ذراع هادئة.",
      "stellar": "أقرب النجوم إلى الشمس أقزام حمراء خافتة، وألفا قنطورس على بعد 4.4 سنوات ضوئية.",
      "sun": "الأرض هي العالم الثالث بعدًا عن الشمس."
    },
    "hint": "تلميح (يكلّف محاولة)",
    "mark": "العلامة {letter}، {where}",
    "places": {
      "tl": "أعلى اليسار",
      "tc": "في الأعلى",
      "tr": "أعلى اليمين",
      "ml": "يسارًا",
      "mc": "في الوسط",
      "mr": "يمينًا",
      "bl": "أسفل اليسار",
      "bc": "في الأسفل",
      "br": "أسفل اليمين"
    },
    "milkyWay": "درب التبّانة",
    "sunName": "الشمس",
    "tries": "الاختيار {n} من {max}",
    "wrong": "ليست هذه: {letter} هي {name}.",
    "right": "نعم: {name}. نقترب الآن.",
    "found": "وجدت الأرض في {n} اختيارًا.",
    "lost": "نفدت الاختيارات. كانت الأرض العالم الثالث بعدًا عن الشمس.",
    "honest": "تقع العلامات حيث ترسم الخريطة كل جرم. في خطوة المجموعة الشمسية تُرسم العوالم أقرب مما هي عليه، كما في كل ذلك المشهد.",
    "round": "الجولة {n} من {of}",
    "worldAsk": "من أيّ عالم هذه اللقطة المقرّبة؟",
    "more": "أظهر المزيد من الخريطة",
    "worldRight": "نعم: {name}.",
    "worldWrong": "لا: كان {name}.",
    "credit": "الخريطة: {credit}",
    "worldPicture": "لقطة مقرّبة من خريطة حقيقية لأحد عوالم المجموعة الشمسية",
    "distAsk": "كم يبعد {name}؟",
    "slider": "المسافة بالسنوات الضوئية",
    "guess": "خمّن",
    "reveal": "يبعد {name} مسافة {value}: كان تخمينك {off}.",
    "offs": {
      "hit": "ضمن الربع",
      "near": "ضمن الضعف",
      "far": "ضمن خمسة أضعاف",
      "miss": "بعيدًا بأكثر من خمسة أضعاف"
    },
    "source": "المسافة: {source}",
    "units": {
      "ly": "{n} سنة ضوئية",
      "kly": "{n} ألف سنة ضوئية",
      "mly": "{n} مليون سنة ضوئية",
      "bly": "{n} مليار سنة ضوئية"
    },
    "next": "التالي",
    "scores": {
      "find-earth": "{n} من 10 اختيارات",
      "which-world": "{n} من 3 عوالم",
      "guess-distance": "{n} من 3 ضمن الضعف"
    },
    "shareTitle": "Space Radar: {game}",
    "share": "شارك النتيجة",
    "copied": "نُسخت. الصقها في أي مكان.",
    "copyFailed": "تعذّر النسخ: حدّد النص أعلاه.",
    "played": "انتهيت لليوم. يأتي تحدٍّ جديد عند منتصف الليل بالتوقيت العالمي.",
    "streak": "{n} يومًا متتاليًا"
  }
});
// b200-f6-learn: end
// b200-f8-xr: begin -- the gamepad and the headset (copy/en.xr.js, forge #164, #158), machine-drafted
Object.assign(COPY, {
  "pad": {
    "title": "يد التحكم",
    "label": "أزرار يد التحكم",
    "close": "إغلاق أزرار يد التحكم",
    "capStickL": "العصا اليسرى",
    "capStickR": "العصا اليمنى",
    "capTriggers": "RT · LT",
    "capA": "A · إكس",
    "capX": "X · مربع",
    "capB": "B · دائرة",
    "capY": "Y · مثلث",
    "capDpad": "أزرار الاتجاه ↑ ↓",
    "capView": "العرض · Share",
    "turn": "الالتفاف حولك",
    "fly": "الاقتراب والابتعاد، والانزلاق جانبًا",
    "speed": "أسرع، أبطأ",
    "choose": "اختيار ما في الحلقة",
    "go": "الذهاب إليه",
    "back": "رجوع",
    "ship": "فيزياء المركبة: تشغيل أو إيقاف",
    "ladder": "إلى الخارج والداخل على سلّم المسافات",
    "controls": "هذه الأزرار (والقائمة أيضًا)",
    "shipToggle": "فيزياء المركبة",
    "shipHow": "تواصل الانجراف بعد أن تترك العصا. اضغط على عصا لتتوقف.",
    "notStandard": "لا تخبر يد التحكم هذه بمواضع أزرارها: عصاها اليسرى تدير المشهد، ولا تُستخدم أزرارها.",
    "connected": "تم توصيل يد التحكم. اضغط Y لرؤية أزرارها.",
    "disconnected": "تم فصل يد التحكم.",
    "shipOn": "فيزياء المركبة مفعّلة: تواصل الانجراف بعد أن تترك العصا.",
    "shipOff": "فيزياء المركبة متوقفة.",
    "nothing": "لا شيء في الحلقة لاختياره.",
    "chooseFirst": "اختر شيئًا أولًا: يأخذ A ما في الحلقة.",
    "rung": "{label}، {distance}",
    "home": "الأرض",
    "trip": "الكاميرا بيد رحلة. أزرارها على الشاشة."
  },
  "headset": {
    "enter": "الدخول إلى النظارة",
    "enterTitle": "قف تحت السماء أو تنقّل على سلّم المسافات بنظارة واقع افتراضي",
    "noteTitle": "قبل أن تضعها",
    "comfort": "التنقل قفزات لا انزلاق، والالتفاف خطوات من 30 درجة، فيبقى الأفق مستويًا. اجلس، أو أفسح المكان من حولك.",
    "seizure": "قلة من الناس تصيبهم نوبات بسبب الأضواء أو الأنماط الوامضة. إذا شعرت بدوار أو غثيان أو رأيت شيئًا غريبًا، فتوقف وانزع النظارة.",
    "how": "انظر إلى شيء واضغط A أو الزناد الأيمن لاختياره. X يذهب إليه، وB يرجع، وY يعرض الأزرار، كما في يد التحكم. داخل اللحظة، يشغّل A ويوقف مؤقتًا، ويعيدك B إلى الخريطة. اضغط B مطولًا ثانية للخروج.",
    "untried": "جديد، ولم يُجرَّب بعد على نظارة حقيقية: أخبرنا بما تراه.",
    "go": "دخول",
    "cancel": "ليس الآن",
    "busy": "أغلق أولًا العالم المتخيَّل أو القبة و360 أو التسجيل: كلٌّ منها يرسم صورته الخاصة.",
    "failed": "لم تبدأ النظارة.",
    "left": "عدت إلى الشاشة.",
    "panelHelp": "A اختيار   X ذهاب   B رجوع   Y الأزرار",
    "panelMove": "العصا اليسرى: حولك وعلى السلّم   العصا اليمنى: التفاف واقتراب وابتعاد",
    "panelLeave": "اضغط B مطولًا للخروج",
    "chosen": "تم الاختيار: {name}",
    "nothing": "لا شيء أمامك مباشرة",
    "momentHelp": "A تشغيل أو إيقاف مؤقت   B رجوع إلى الخريطة   Y الأزرار",
    "frame": "الإطار {ms} م.ث، {fps} في الثانية (الهدف 72)",
    "lighter": "طالت الإطارات: يُرسم أقل للمواكبة."
  }
});
// b200-f8-xr: end
// b200-f9-reach: begin -- the real recordings' panel (copy/en.sound.js, forge #163), machine-drafted
Object.assign(COPY, {
  "realSound": {
    "region": "تسجيلات حقيقية من هنا",
    "play": "استمع إلى {name}",
    "stop": "إيقاف",
    "hide": "إخفاء التسجيلات هنا",
    "sonified": "بيانات حقيقية حُوّلت إلى صوت",
    "microphone": "صوت حقيقي من ميكروفون",
    "playing": "قيد التشغيل: {name}. {how}.",
    "failed": "لم يُحمَّل هذا التسجيل.",
    "names": {
      "real-voyager-plasma": "Voyager 1 في الفضاء بين النجمي",
      "real-juno-ganymede": "Juno وهي تمر بجانب غانيميد",
      "real-cassini-saturn": "إشارات زحل الراديوية",
      "real-insight-impact": "نيزك يرتطم بالمريخ",
      "real-insight-wind": "الرياح على المريخ",
      "real-perseverance-dust-devil": "دوامة غبار على المريخ"
    }
  }
});
// b200-f9-reach: end
// b200-f7-ground: begin -- standing on another world and its sky (copy/en.ground.js, forge #146, #147), machine-drafted
Object.assign(COPY, {
  "ground": {
    "stageLabel": "الوقوف على عالم آخر",
    "tagGround": "على السطح · {world}",
    "tagSky": "السماء من {world}",
    "kindMeasured": "سطح مُقاس",
    "kindPlain": "سطح غير مُقاس",
    "kindModelled": "مُنمذَج",
    "placeAt": "{world}، {lat}°، {lon}° شرقًا",
    "worlds": {
      "moon": "القمر",
      "mars": "المريخ",
      "titan": "تيتان",
      "europa": "أوروبا",
      "earth": "الأرض",
      "proxima-b": "Proxima Centauri b",
      "trappist-1e": "TRAPPIST-1 e"
    },
    "measuredGround": "مُقاس: الارتفاعات من نموذج التضاريس المجسّم بمقياسه الحقيقي، والأرضية هي صورة المركبة المدارية نفسها (ظلالها هي ظلال يوم التقاطها). لا صخرة ولا فوهة مختلَقة.",
    "plainGround": "الأرضية هنا ليست مرسومة من قياسات: سهل يمتد حتى الأفق. أما السماء فمحسوبة.",
    "modelLine": "عند إحداثيات الهبوط: {what}. اتجاهه ليس مأخوذًا من صورة.",
    "timeLine": "{local} بالتوقيت الشمسي المحلي · {utc} · الشمس على ارتفاع {sun}°",
    "timeLineStar": "{utc} · {star} على ارتفاع {sun}°، في الموضع نفسه دائمًا",
    "drive": "قيادة المركبة الجوّالة",
    "walk": "المشي",
    "driving": "القيادة، أسرع بنحو {x} مرة مما تستطيعه المركبة الجوّالة.",
    "walking": "مشيًا على الأقدام.",
    "skyOpen": "السماء",
    "skyClose": "إخفاء السماء",
    "leave": "مغادرة",
    "sources": "المصادر والتراخيص",
    "padLabel": "المشي: ادفع المقبض في الاتجاه المطلوب",
    "keys": "W A S D أو الأسهم للمشي، Q وE للالتفاف، R وF للنظر إلى الأعلى والأسفل، Shift للركض، + و- للتكبير والتصغير، Esc للمغادرة.",
    "padDrive": "القيادة: ادفع الزر إلى الأعلى للتقدّم، وإلى الأسفل للرجوع، وإلى الجانب للانعطاف",
    "keysDrive": "W أو السهم الأعلى للتقدّم، وS أو الأسفل للرجوع، وA وD أو السهمان الجانبيان للانعطاف، وR وF للنظر إلى الأعلى والأسفل، وShift للسرعة، وEsc للخروج.",
    "howtoKeys": "أنت تقود. W أو ↑ للتقدّم، S أو ↓ للرجوع، A وD أو ← و→ للانعطاف. اسحب لتنظر حولك.",
    "howtoTouch": "أنت تقود. ادفع اللوحة الدائرية إلى الأعلى للتقدّم، وإلى الأسفل للرجوع، وإلى الجانب للانعطاف. اسحب السماء لتنظر حولك.",
    "driveHint": "يمكن قيادة هذه المركبة: اضغط «قيادة المركبة الجوّالة».",
    "tripDriveTitle": "غادر الرحلة هنا وقُد هذه المركبة",
    "skyTitle": "هذه السماء",
    "poleStar": "النجم القطبي: {name}، على بُعد {sep}° من القطب (القدر {mag}).",
    "noPoleStar": "لا يوجد نجم أسطع من القدر 4.5 ضمن 10° من قطب هذا العالم.",
    "unnamedStar": "نجم بلا اسم شائع",
    "poleLabel": "{name} (النجم القطبي)",
    "rises": "شروق {name}: الساعة {local} بالتوقيت الشمسي المحلي ({utc}).",
    "sets": "غروب {name}: الساعة {local} بالتوقيت الشمسي المحلي ({utc}).",
    "neverSets": "{name}: لا شروق ولا غروب من هنا؛ الموضع ثابت في الجزء نفسه من السماء.",
    "notToday": "{name}: لا شروق ولا غروب خلال الفترة التي جرى البحث فيها.",
    "transit": "يعبر {front} قرص الشمس الساعة {local} بالتوقيت الشمسي المحلي ({utc})، لمدة {s} ثانية.",
    "noTransit": "لا عبور لفوبوس أو ديموس أمام الشمس من هنا في الأيام المريخية القادمة ({days} يومًا مريخيًا).",
    "working": "جارٍ حساب أوقات الشروق والغروب…",
    "earthNow": "الأرض: على ارتفاع {alt}°، باتجاه {az}°، مضاءة بنسبة {lit} %، القدر {mag}.",
    "airNotes": {
      "mars": "ألوان مُقاسة: سماء النهار من بانوراما Spirit بالألوان الحقيقية (PIA07882)، والغروب الأزرق من صورة Curiosity في فوهة غيل (PIA19400).",
      "moon": "لا هواء، لذا السماء سوداء عند الظهر. والعين الحقيقية، وقد بهرتها الأرضية المضاءة بالشمس، لن ترى إلا قليلًا من هذه النجوم.",
      "europa": "لا هواء، لذا السماء سوداء عند الظهر. ويبقى المشتري ساكنًا في سماء الجانب المواجه له.",
      "titan": "لون توضيحي: الضباب البرتقالي يحجب النجوم وزحل عن العين؛ وهي مرسومة باهتة حيث توجد.",
      "earth": "",
      "proxima-b": "مُنمذَج: يُفترض أن Proxima b يُبقي وجهًا واحدًا مواجهًا لنجمه، كما يتوقع مكتشفوه (Anglada-Escudé et al. 2016)؛ ميل مداره وموضعه وموضع Proxima d على مداريهما غير معروفة، لذا هي مفترضة. لون السماء توضيحي: لا أحد يعرف إن كان فيه هواء. Alpha Centauri A وB في موضعيهما الحقيقيين؛ أما سائر النجوم فمرسومة كما تراها الشمس.",
      "trappist-1e": "مُنمذَج: يُفترض أن TRAPPIST-1 e يُبقي وجهًا واحدًا مواجهًا لنجمه (Gillon et al. 2017)؛ وكواكبه الشقيقة في المواضع التي تضعها فيها أوقات عبورها المقيسة، على مدارات دائرية في مستوى واحد مُدار حول خط نظرنا بزاوية مفترضة. لون السماء توضيحي: لا أحد يعرف إن كان فيه هواء. أما سائر النجوم فمرسومة كما تراها الشمس."
    },
    "parentNote": "يُبقي هذا القمر وجهًا واحدًا مواجهًا لكوكبه، لذا لا يشرق الكوكب ولا يغرب.",
    "starNote": "يُفترض أن هذا الكوكب يُبقي وجهًا واحدًا مواجهًا لنجمه، لذا لا يشرق النجم ولا يغرب.",
    "discNote": "الشمس والأرض وفوبوس وسائر الأجرام الممتدة أقراص بحجمها وطورها الحقيقيين بألوان بسيطة، لا خرائطها ولا أشكالها.",
    "frameNote": "الدوران: تقرير IAU WGCCRE 2015 (Archinal et al. 2018). المواقع: التقويم الفلكي الخاص بالتطبيق.",
    "compass": {
      "N": "ش",
      "E": "ق",
      "S": "ج",
      "W": "غ"
    },
    "bodies": {
      "sun": "الشمس",
      "mercury": "عطارد",
      "venus": "الزهرة",
      "earth": "الأرض",
      "moon": "القمر",
      "mars": "المريخ",
      "phobos": "فوبوس",
      "deimos": "ديموس",
      "jupiter": "المشتري",
      "io": "آيو",
      "europa": "أوروبا",
      "ganymede": "غانيميد",
      "callisto": "كاليستو",
      "saturn": "زحل",
      "titan": "تيتان",
      "uranus": "أورانوس",
      "neptune": "نبتون",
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
    "earthAndMoon": "الأرض والقمر",
    "nightOpened": "الوقت ليل في هذا الموقع الآن، لذلك ضُبطت الساعة على {local} بالتوقيت الشمسي المحلي والشمس على ارتفاع {sun}°. تعيدك الساعة إلى الوقت الحالي.",
    "unknownGround": "لا يوجد بعد نموذج تضاريس لهذا الموقع.",
    "unknownSky": "هذا المكان ليس بعد من الأماكن التي يمكن الوقوف عليها في هذه الخريطة: القمر أو المريخ أو تيتان أو أوروبا أو Proxima b أو TRAPPIST-1 e."
  }
});
// b200-f7-ground: end
// b200-c3-learn: begin -- the Fengyun-1C Moment (copy/en.moments.fengyun.js and its shelf card, forge #153), machine-drafted
COPY.momentShelf.cards['fengyun-1c'] = {
  "title": "2007: Fengyun-1C",
  "when": "من 11 يناير 2007 حتى اليوم",
  "blurb": "صاروخ صيني يدمّر قمرًا قديمًا للطقس على ارتفاع 865 كم، وتنتشر شظاياه المفهرسة البالغة 3 531 من نقطة واحدة إلى قشرة حول الأرض، يرويها صوت."
};
COPY.momentStories['fengyun-1c'] = {
  "title": "2007: Fengyun-1C",
  "blurb": "صاروخ صيني يدمّر قمرًا قديمًا للطقس على ارتفاع 865 كم، وتنتشر شظاياه من نقطة واحدة إلى قشرة حول الأرض ما زالت هناك.",
  "chBefore": "Fengyun-1C",
  "chHit": "الاختبار",
  "chRing": "حلقة",
  "chMonths": "شهران",
  "chYear": "السنة الأولى",
  "chShell": "قشرة",
  "chToday": "اليوم",
  "v1a": "مساء 11 يناير 2007. Fengyun-1C، قمر صناعي صيني متقاعد للطقس وزنه 960 كغ، يدور حول الأرض فوق القطبين على ارتفاع 845 إلى 865 كم.",
  "v1b": "صاروخ أُطلق قرب شيتشانغ يصعد للقائه. لم يُنشر مساره قط، لذلك لم يُرسم.",
  "v2a": "22:26 UTC: يصطدم المعترض بالقمر وجهًا لوجه، بسرعة اقتراب نحو 8 كم/ث، ويحطمه إلى آلاف القطع.",
  "v2b": "تمضي كل قطعة أسرع قليلًا أو أبطأ قليلًا من البقية، فتصير كل واحدة على مدار خاص بها.",
  "v3a": "المدار الأعلى يستغرق وقتًا أطول ليكمل دورته. دورة بعد دورة تتمدد القطع على طول المدار القديم، وخلال أيام تنغلق في حلقة.",
  "v4a": "انتفاخ الأرض يدير مستوى كل مدار، أسرع قليلًا أو أبطأ قليلًا لكل ارتفاع وميل، فتبدأ الحلقة بالانفتاح كالمروحة.",
  "v4b": "بعد شهرين من الاختبار كانت أكثر من 1 200 قطعة قد فُهرست، وكانت نحو 400 أخرى قيد التتبع، كما ذكرت نشرة Orbital Debris Quarterly News التابعة لناسا.",
  "v5a": "بحلول نهاية 2007 كان الفهرس يضم 2 317 قطعة، ولم يسقط منها سوى 22. وقدّرت ناسا وجود 150 000 قطعة على الأقل بحجم سنتيمتر أو أكثر، أصغر من أن تُتتبع.",
  "v6a": "عامًا بعد عام تنتشر المستويات حول الأرض كلها. بحلول يناير 2013 تصير السحابة قشرة حول الأرض: 3 378 قطعة مفهرسة، و3 076 ما زالت في المدار.",
  "v6b": "على الأقمار أن تتفاداها. فقد ابتعدت محطة الفضاء الدولية عن طريق إحداها في يناير 2012.",
  "v7a": "اليوم يضم الفهرس 3 531 قطعة من Fengyun-1C، و2 310 منها ما زالت في الأعلى بعد قرابة عشرين عامًا. وفي 10 نوفمبر 2021 ابتعدت المحطة مرة أخرى لتتفادى إحداها.",
  "v7b": "الأعداد مقيسة. أما الصورة فمنمذجة: الناجون اليوم على مداراتهم اليوم، منشورون رجوعًا إلى لحظة الاختبار.",
  "pathSat": "مدار Fengyun-1C، من 845 إلى 865 كم بميل 98.6 درجة (NASA ODQN، أبريل 2007)، كقطع مخروطي؛ موضع إصابة القمر عليه توضيحي",
  "cloudNote": "القطع هي الـ 2 310 التي ما زال الفهرس يضمها، على المدارات التي يعطيها اليوم، منشورة من نقطة واحدة بنموذج (حركة جسمين والانجراف الذي يسببه انتفاخ الأرض)؛ القطع التي سقطت غير مرسومة، والأعداد في التعليقات مقيسة. في لحظة الاصطدام تبدأ كل قطعة من أدنى نقطة لها اليوم، لذلك تبدأ السحابة خطًا تحت القمر الصناعي لا نقطة: فقد خفّض احتكاك الهواء مدارات كثيرة منذ 2007.",
  "drawnNote": "توضيحي: Fengyun-1C علامة بحلقة وكل قطعة نقطة بحجم واحد، وليس أي منهما بمقياس الرسم؛ والاصطدام نفسه غير مرسوم.",
  "footMore": "المزيد",
  "footLess": "أقل",
  "srcOdqn07": "NASA Orbital Debris Quarterly News 11(2)، أبريل 2007: القمر ومداره وأول الأعداد",
  "srcOdqn08": "NASA Orbital Debris Quarterly News 12(1)، يناير 2008: العدد في نهاية 2007",
  "srcOdqn13": "NASA Orbital Debris Quarterly News 17(1)، يناير 2013: المفهرس والساقط وما زال في المدار",
  "srcOdqn14": "NASA Orbital Debris Quarterly News 18(1)، يناير 2014: مناورة المحطة في يناير 2012",
  "srcOdqn22": "NASA Orbital Debris Quarterly News 26(1)، مارس 2022: مناورة المحطة في 10 نوفمبر 2021",
  "srcCelestrak": "CelesTrak، Chinese ASAT test: الوقت الأرجح للحدث، 22:26:10 UTC",
  "srcSatcat": "فهرس الأقمار الصناعية في CelesTrak (SATCAT)، قُرئ في 2026-11-07: عدد اليوم ومدار كل قطعة",
  "srcWiki": "ويكيبيديا، 2007 Chinese anti-satellite missile test: سرعة الاقتراب"
};
// b200-c3-learn: end
// research train (ops): the Iridium-Cosmos Moment: begin -- copy/en.moments.iridium.js and its shelf card (forge #561), machine-drafted
COPY.momentShelf.cards['iridium-cosmos-2009'] = {
  "title": "2009: إيريديوم 33 وكوزموس 2251",
  "when": "من 10 فبراير 2009 حتى اليوم",
  "blurb": "قمر صناعي عامل للاتصالات الهاتفية وآخر روسي متوقف عن العمل يصطدمان على ارتفاع 789 كم فوق سيبيريا، فتصبح قطعهما الـ 2 370 المسجلة في الفهرس سحابتين حول الأرض."
};
COPY.momentStories['iridium-cosmos-2009'] = {
  "title": "2009: إيريديوم 33 وكوزموس 2251",
  "blurb": "قمران صناعيان يلتقيان مصادفة على ارتفاع 789 كم فوق سيبيريا، فيصبح كل منهما سحابة من القطع ما زالت تدور حول الأرض.",
  "chBefore": "قمران صناعيان",
  "chClose": "الاقتراب",
  "chHit": "الاصطدام",
  "chRing": "حلقتان",
  "chDays": "أيام",
  "chFan": "انفتاح كالمروحة",
  "chShell": "بعد ثلاث سنوات",
  "chToday": "اليوم",
  "c1a": "10 فبراير 2009، قبل ربع ساعة. إيريديوم 33، قمر صناعي عامل في شبكة إيريديوم الهاتفية وزنه 556 كغ، يطير شمالًا فوق القطب الشمالي على ارتفاع نحو 789 كم.",
  "c1b": "كوزموس 2251، قمر صناعي عسكري روسي وزنه 900 كغ، يطير جنوبًا في مدار مائل 74 درجة. توقف عن العمل عام 1995 ولم يكن لديه محرك يتحرك به.",
  "c2a": "يتقاطع مساراهما فوق شبه جزيرة تايمير في سيبيريا. توقع فحص CelesTrak في ذلك اليوم أن يمرا على بعد 584 م، ولم يكن ذلك أقرب مرور في قائمته.",
  "c2b": "هذا شكل عائلة إيريديوم بحجمه الحقيقي: جسم طوله 3.1 م وجناحان يمتدان 9.4 م. لا نموذج لكوزموس 2251 هنا؛ ويظهر من بعيد علامةً ذات حلقة.",
  "c3a": "16:55:59 UTC: يلتقيان بزاوية قائمة تقريبًا، بسرعة تقارب نحو 11.7 كم/ث، فيتحطم كلاهما.",
  "c4a": "سحابتان لا سحابة واحدة: تبقى قطع كل قمر قرب مداره، فتتكون حلقتان تتقاطعان حيث التقى القمران.",
  "c5a": "القطعة الأعلى تحتاج وقتًا أطول لتكمل دورتها. دورة بعد دورة تتمدد كل سحابة على طول مدارها.",
  "c6a": "انتفاخ الأرض يدير مستوى كل مدار بمعدل يحدده ارتفاعه وميله. قطع كوزموس 2251 المائلة 74 درجة تنفتح كالمروحة أسرع بنحو أربع مرات من قطع إيريديوم القطبي.",
  "c7a": "بحلول 22 يونيو 2012 أحصى CelesTrak‏ 598 قطعة من إيريديوم 33، سقطت منها 93، و1 603 من كوزموس 2251، سقطت منها 222.",
  "c8a": "اليوم يضم الفهرس 656 قطعة من إيريديوم 33 و1 714 من كوزموس 2251؛ وما زالت 115 و604 في المدار بعد أكثر من سبعة عشر عامًا.",
  "c8b": "الأعداد مقيسة. أما الصورة فنموذج: الناجون اليوم على مدارات اليوم، منشورون رجوعًا إلى لحظة الاصطدام.",
  "pathIridium": "إيريديوم 33 كدائرة على ارتفاع 789 كم (NASA ODQN 13(2))، مائلة 86.4 درجة ومتجهة شمالًا (CelesTrak)، تمر بنقطة اخترناها في شبه جزيرة تايمير؛ كان مداره الحقيقي على بعد نحو 15 كم منها",
  "pathKosmos": "كوزموس 2251 كدائرة على الارتفاع نفسه، مائلة 74.0 درجة ومتجهة جنوبًا، تمر بالنقطة نفسها: يلتقيان بزاوية 101.5 درجة وبسرعة 11.55 كم/ث، قريبًا من 11.7 المنشورة",
  "cloudNote": "القطع هي الـ 115 من إيريديوم 33 والـ 604 من كوزموس 2251 التي ما زال الفهرس يحتفظ بها، على المدارات التي يعطيها اليوم، منشورة من نقطة الاصطدام بنموذج (حركة جسمين والانجراف الذي يسببه انتفاخ الأرض)؛ القطع التي سقطت غير مرسومة، والأعداد في التعليقات مقيسة. في لحظة الاصطدام تبدأ كل قطعة من أدنى نقطة لها اليوم، لذلك تبدأ كل سحابة خطًا قصيرًا لا نقطة: خفّض احتكاك الهواء مدارات كثيرة منذ 2009.",
  "drawnNote": "توضيحي: يظهر إيريديوم 33 بشكل عائلة إيريديوم (كان جسم الأقمار الأولى مختلفًا)، وكوزموس 2251 علامة ذات حلقة، وكل قطعة نقطة بحجم واحد؛ الاصطدام نفسه غير مرسوم.",
  "drawnNoteLamp": "توضيحي: وقع الاصطدام في ظل الأرض، لذا يضيء مصباح إيريديوم 33 ليُرى؛ يظهر بشكل عائلة إيريديوم (كان جسم الأقمار الأولى مختلفًا)، وكوزموس 2251 علامة ذات حلقة، وكل قطعة نقطة بحجم واحد؛ الاصطدام نفسه غير مرسوم.",
  "footMore": "المزيد",
  "footLess": "أقل",
  "srcOdqn09": "NASA Orbital Debris Quarterly News 13(2)، أبريل 2009: الاصطدام وارتفاعه",
  "srcCelestrak": "CelesTrak، Iridium 33/Cosmos 2251 Collision: الثانية، واتجاه كل منهما، والكتلتان، والمسافة المتوقعة، وأعداد 2012",
  "srcJsr": "Jonathan's Space Report 606: شبه جزيرة تايمير، وأن كوزموس 2251 كان متوقفًا منذ 1995 بلا محرك",
  "srcSatcat": "فهرس الأقمار الصناعية في CelesTrak (SATCAT)، قُرئ في 2026-11-23: أعداد اليوم ومدار كل قطعة",
  "srcWiki": "ويكيبيديا، اصطدام الأقمار الصناعية عام 2009: سرعة التقارب نحو 11.7 كم/ث"
};
// research train (ops): the Iridium-Cosmos Moment: end
// b200-c2-deep: begin -- the 3D stars over deep time, the variable stars worth going out for, the black holes against the EHT's pictures and the cards in the trips' voice (copy/en.deep.js, forge #141, #142, #149, #151), machine-drafted
Object.assign(COPY, {
  "depthNote": { "modelled": "العمق مُنمذج: المقيس هو مسافات النجوم فقط." },
  "starDeep": {
    "moved": "نجوم {year}: كل نجم أُزيح بحركته المقيسة (هيباركوس وغايا، عبر HYG)؛ ومدّ هذه الحركات في خطوط مستقيمة طوال هذا الزمن منمذج.",
    "hidden": "لا تُرسم النجوم التي لم تُقس حركتها على هذا البعد من اليوم.",
    "noPluto": "لا يُرسم بلوتو وأقماره على هذا البعد من اليوم: فلتقويمه الفلكي (astronomy-engine) جدول للسنوات 0 إلى 4000 فقط.",
    "selected": "يكون {name} حينها على بعد {d} سنة ضوئية من الشمس (منمذج)؛ والبطاقة والوسم يذكران مسافة اليوم، {today}."
  },
  "varEvents": {
    "min": "{name} في النهاية الصغرى",
    "max": "{name} قرب ألمع حالاته",
    "minLine": "حتى القدر {mag}، على ارتفاع {alt}° نحو {dir}.",
    "maxLine": "نحو القدر {mag}، على ارتفاع {alt}° نحو {dir}.",
    "minClass": "موقوت من نهاياته الصغرى المقيسة (Kreiner 2004) ممدودة بدورته: دقيق إلى ربع ساعة تقريبًا.",
    "maxClass": "منمذج من دورة الفهرس وعهده: تأتي ذُرى نجوم الميرا قبل موعدها أو بعده بأسابيع.",
    "aria": "{title}، {when}. {line}"
  },
  "holeCompare": {
    "fromEarth": "كما يُرى من الأرض",
    "fromEarthTitle": "الوقوف على الخط من الثقب إلى الأرض، والشمال في الأعلى والشرق إلى اليسار، كما تُطبع صور EHT",
    "compare": "قارن بصورة EHT",
    "compareTitle": "اعرض صورة تلسكوب أفق الحدث بجانب الثقب المرسوم، وكلاهما من الأرض والشمال في الأعلى",
    "hide": "أخفِ صورة EHT",
    "caption": "EHT، {date}",
    "orient": "الشمال في الأعلى والشرق إلى اليسار، كما رُسم الثقب الآن.",
    "credit": "الصور: EHT Collaboration، CC BY 4.0.",
    "source": "المصدر",
    "alt": "صورة تلسكوب أفق الحدث ({name}، {date}): حلقة ضوء برتقالية حول مركز مظلم.",
    "brightest": "من الأرض والشمال في الأعلى، الحلقة المرسومة ألمع ما تكون عند زاوية موقع نحو {ours}° (مقيسة على الرسم)؛ وصورة EHT في {date} ألمع ما تكون نحو {theirs}°.",
    "approx": {
      "m87-star": "مطابَق: الميل (17° عن خط نظرنا) وزاوية النفاثة في السماء (288°) مقيسان (Walker et al. 2018)، ومع دوران التدفق باتجاه عقارب الساعة (EHT 2019، الورقة الخامسة) يقع الجانب المقترب، الذي تسطعه حركته، في الجنوب. مقيسًا بالسطوع الخطي حول الحلقة، جانبنا اللامع أسطع من الخافت بنحو 2.5 مرة (2.1 عند طمسه إلى 20 ميكروثانية قوسية كما في EHT)؛ وجانبهم 2.7 في 2017 و4.2 في 2018، فجانبنا يطابق 2017. تقريبي: يُتتبَّع الضوء كأنه حول ثقب لا يدور والغاز قرص رقيق في مدارات دائرية لا التدفق الحار السميك في نماذج EHT. تحركت بقعتهم اللامعة نحو 30° في عام؛ أما بقعتنا فلا تتحرك.",
      "sgr-a-star": "مطابَق: يُرى من 30° عن محوره، كأفضل نماذج الورقة الخامسة من EHT 2022، ويدور باتجاه عقارب الساعة كتوهجات GRAVITY. مختار: اتجاه المحور في السماء، الذي لم يقسه أحد؛ أُدير بحيث يقع الجانب الألمع حيث تكون صورة EHT في أسطعها. تقريبي: يُتتبَّع الضوء حول ثقب لا يدور وحول قرص رقيق؛ وصورة EHT متوسط ليلة كاملة لتدفق يتغير في دقائق، وعُقدها اللامعة الثلاث ليست كلها حقيقية كما يقول صانعوها. جانبنا اللامع أسطع من الخافت بنحو خمس مرات (4.5 عند الطمس إلى 20 ميكروثانية قوسية)، وجانبهم 1.7: فعند 30° تُسطع المدارات الدائرية الجانب القريب أكثر بكثير مما يُظهره متوسط EHT لليلة."
    }
  },
  "cardVoice": {
    "readTitle": "اقرأ هذه البطاقة بصوت عالٍ: نص ويكيبيديا المقتبس بصوت الرحلات الاصطناعي",
    "credit": "الصوت: Kokoro-82M ‏(af_heart)، صوت اصطناعي، Apache-2.0؛ والكلمات من ويكيبيديا (CC BY-SA 4.0)."
  }
});
// b200-c2-deep: end

// b200-s1-fixes: begin -- the long mission clock's units (copy/en.moments.js momentPlayer metYears, metDays), machine-drafted
COPY.momentPlayer.metYears = "{y} سنة {d} يوم";
COPY.momentPlayer.metDays = "{d} يوم";
COPY.truth.exoPacked = "نسختنا المضغوطة بتاريخ {date}"; // forge #88: which list an exoplanet came from
COPY.truth.exoLive = "قائمة الأرشيف، قُرئت في {date}";
// The deep-sky catalogue's type phrases (data/dso.json `typeText`), lowercased, in this language: the card's lead and its
// "What it is" row read them through RULES.typeWords; a phrase not here stays English, which is data.
const S1_TYPES = {"pre-planetary nebula": "سديم ما قبل كوكبي", "two-lobed nebula of dust and gas": "سديم ثنائي الفصّ من الغبار والغاز", "globular cluster": "عنقود كروي", "open cluster": "عنقود مفتوح", "dwarf spheroidal galaxy": "مجرة قزمة شبه كروية", "wave of gas clouds in our galaxy": "موجة من سحب الغاز في درب التبانة", "ring galaxy": "مجرة حلقية", "spiral galaxy": "مجرة حلزونية", "emission nebula": "سديم انبعاث", "planetary nebula": "سديم كوكبي", "dwarf irregular galaxy": "مجرة قزمة غير منتظمة", "barred spiral galaxy": "مجرة حلزونية ذات قضيب", "elliptical galaxy": "مجرة إهليلجية", "lenticular galaxy": "مجرة عدسية", "h ii region nebula with cluster": "منطقة هيدروجين متأين مع عنقود", "dwarf elliptical galaxy": "مجرة قزمة إهليلجية", "h ii region nebula": "منطقة هيدروجين متأين", "barred irregular galaxy": "مجرة غير منتظمة ذات قضيب", "ultra-faint dwarf galaxy": "مجرة قزمة شديدة الخفوت", "dark nebula": "سديم مظلم", "young open cluster in an emission nebula": "عنقود مفتوح فتي داخل سديم انبعاث", "supernova remnant": "بقايا مستعر أعظم", "pulsar wind nebula": "سديم رياح نجم نابض", "nebula with cluster": "سديم مع عنقود", "milky way star cloud": "سحابة نجمية في درب التبانة", "optical double": "نجم مزدوج بصري", "asterism": "كوكبة نجمية صغيرة", "diffuse nebula": "سديم منتشر", "starburst galaxy": "مجرة انفجار نجمي", "dwarf irregular starburst galaxy": "مجرة قزمة غير منتظمة بانفجار نجمي", "transition dwarf galaxy, part irregular, part spheroidal": "مجرة قزمة انتقالية، غير منتظمة جزئيًا وشبه كروية جزئيًا", "barred irregular galaxy, seen edge-on": "مجرة غير منتظمة ذات قضيب، تُرى من الحافة", "ultra-faint dwarf galaxy, or perhaps a star cluster": "مجرة قزمة شديدة الخفوت، أو ربما عنقود نجمي", "transition dwarf galaxy, part spheroidal, part irregular": "مجرة قزمة انتقالية، شبه كروية جزئيًا وغير منتظمة جزئيًا", "spiral galaxy, seen nearly edge-on and bursting with new stars": "مجرة حلزونية تُرى من الحافة تقريبًا وتعج بنجوم جديدة", "peculiar galaxy with a giant black hole firing radio jets": "مجرة شاذة فيها ثقب أسود عملاق يطلق نفاثات راديوية", "pair of open clusters": "زوج من العناقيد المفتوحة", "spiral galaxy seen exactly edge-on": "مجرة حلزونية تُرى من الحافة تمامًا", "reflection nebula": "سديم انعكاس", "reflection and emission nebula": "سديم انعكاس وانبعاث", "spiral galaxy seen edge-on": "مجرة حلزونية تُرى من الحافة", "barred spiral galaxy seen edge-on": "مجرة حلزونية ذات قضيب تُرى من الحافة", "spiral galaxy seen face-on": "مجرة حلزونية تُرى من الأمام", "barred spiral galaxy seen nearly edge-on": "مجرة حلزونية ذات قضيب تُرى من الحافة تقريبًا", "pair of colliding galaxies": "زوج من المجرات المتصادمة", "cavity in the interstellar medium": "تجويف في الوسط بين النجمي", "light echo round an erupted star": "صدى ضوئي حول نجم متفجّر"};
const S1_PLACES = [[" in the large magellanic cloud", " في سحابة ماجلان الكبرى"], [" in the small magellanic cloud", " في سحابة ماجلان الصغرى"], [" in the milky way", " في درب التبانة"], [" in the local group", " في المجموعة المحلية"]];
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
    "unnamed": "نجم بلا اسم (AT-HYG {n})",
    "cite": "AT-HYG v4.0 (CC BY-SA 4.0، David Nash): الموقع والسطوع من Tycho-2، والمسافة من {dist}",
    "from": {
      "gaia-dr3": "Gaia DR3",
      "gaia-dr2": "Gaia DR2",
      "hipparcos": "هيباركوس",
      "gliese": "فهرس غليزه",
      "other": "فهرس أقدم"
    },
    "error": "المسافة دقيقة إلى نحو ±{pct} % (نسبة اختلاف المنظر إلى خطئه نحو {poe}): مُنمذجة من الخطأ المعتاد للبعثة عند هذا السطوع ({mas} ملّي ثانية قوسية)، لأن AT-HYG لا يحمل خطأ هذا النجم نفسه",
    "noError": "لا يعطي AT-HYG خطأً لهذه المسافة",
    "guess": "هذه المسافة تخمين: بعد 3 كيلوفرسخ (نحو 10 000 سنة ضوئية) يكون اختلاف المنظر بضعة أعشار من الملّي ثانية القوسية، وخطأ النجم نفسه ليس في AT-HYG، الذي لا يحتفظ إلا باختلاف منظر أكبر من خطئه",
    "lineHyg": "النجوم ثلاثية الأبعاد: 109 389 من HYG.",
    "lineAthyg": "النجوم ثلاثية الأبعاد: 109 389 من HYG و{n} مليون من AT-HYG، تُحمَّل حول الكاميرا على درجة من السلّم (حتى {k} مليون في المرة) وتُرسم حتى القدر {lim} من الكاميرا، أخفت مما تراه العين، وتخفت تدريجيًا.",
    "shell": "على مسرح عالمٍ تكون النجوم ثلاثية الأبعاد من HYG وحدها: {n} نجمًا من AT-HYG بقدر 7.5 أو أسطع كما تُرى من الشمس لا تُرسم هناك.",
    "why": {
      "low": "الجودة المنخفضة ترسم HYG فقط.",
      "latched": "كان معدل الإطارات منخفضًا: HYG فقط.",
      "saver": "توفير البيانات: HYG فقط.",
      "none": ""
    },
    "gaiaHeld": "Gaia DR3 ليس مستوى: ترخّص وكالة الفضاء الأوروبية بيانات أرشيفها للاستخدام غير التجاري فقط (CC BY-NC 3.0 IGO).",
    "farTime": "تُرسم نجوم AT-HYG بتاريخ اليوم فقط: عرض الأزمنة البعيدة يستخدم HYG فقط."
  }
});
// b200-f10-stars3d: end
// b200-s4a-look: begin -- how a world is drawn (its card's note), the Earth in a card's breadcrumb and our missions' event titles in the date field (copy/en.js worldView, sky.bodies; copy/en.find.js dateJump.eventTitles; 2.0.0 look finding 8) and what a tap no figure of another sky reaches says (copy/en.later.js skyLore; finding 10), machine-drafted
COPY.worldView.nearer = "يُرسم {name} في اتجاهه الحقيقي، لكن أقرب وأكبر مما هو عليه، لكي تجده.";
COPY.worldView.asIs = "يُرسم {name} حيث هو، بحجمه الحقيقي.";
COPY.sky.bodies.earth = "الأرض";
COPY.dateJump.eventTitles = {
  "Into orbit round Mars": "إلى المدار حول المريخ",
  "Into orbit round Venus": "إلى المدار حول الزهرة",
  "Radar mapping begins": "بدء المسح بالرادار",
  "Aerobraking": "الكبح الجوي",
  "First flyby of Venus": "أول مرور بالزهرة",
  "Second flyby of Venus": "المرور الثاني بالزهرة",
  "First flyby of Mercury": "أول مرور بعطارد",
  "Second flyby of Mercury": "المرور الثاني بعطارد",
  "Third flyby of Mercury": "المرور الثالث بعطارد",
  "Into orbit round Mercury": "إلى مدار حول عطارد",
  "Down on Mercury": "السقوط على عطارد",
  "Over the Sun's south pole": "فوق القطب الجنوبي للشمس",
  "Over the Sun's north pole": "فوق القطب الشمالي للشمس",
  "Contact lost": "فُقد الاتصال",
  "Past asteroid Braille": "مرورًا بالكويكب برايل",
  "Past comet Borrelly": "مرورًا بالمذنب بورّيلي",
  "Switched off": "أُطفئ",
  "Down on the Moon": "السقوط على القمر",
  "Leaves the Moon": "تغادر القمر",
  "Mission ended": "انتهت المهمة",
  "Launch": "الإطلاق",
  "Closest to Jupiter": "أقرب نقطة من المشتري",
  "Closest to Saturn": "أقرب نقطة من زحل",
  "The Pale Blue Dot": "النقطة الزرقاء الباهتة",
  "The most distant thing we made": "أبعد شيء صنعناه",
  "The termination shock": "صدمة الإنهاء",
  "Into interstellar space": "إلى الفضاء بين النجوم",
  "Closest to Uranus": "أقرب نقطة من أورانوس",
  "Closest to Neptune": "أقرب نقطة من نبتون",
  "Jupiter's push": "دفعة المشتري",
  "Saturn's orbit": "مدار زحل",
  "Closest to Pluto": "أقرب نقطة من بلوتو",
  "Arrokoth": "أروكوث",
  "The first full-colour pictures": "أولى الصور الملوّنة",
  "The first big batch of data": "أول دفعة كبيرة من البيانات",
  "Back past Earth": "مرورًا بالأرض مجددًا",
  "Into orbit round Jupiter": "إلى مدار حول المشتري",
  "Past Venus": "مرورًا بالزهرة",
  "Past Venus again": "مرورًا بالزهرة مجددًا",
  "Past Jupiter": "مرورًا بالمشتري",
  "Arrival at Saturn": "الوصول إلى زحل",
  "Huygens let go": "انفصال Huygens",
  "Huygens lands on Titan": "Huygens يهبط على تيتان",
  "Earth, seen from Saturn": "الأرض كما تُرى من زحل",
  "The Grand Finale begins": "بدء الختام الكبير",
  "Into Saturn": "إلى داخل زحل",
  "Out of the shuttle": "خارج المكوك",
  "The first asteroid visit": "أول زيارة لكويكب",
  "Past Earth a second time": "مرورًا بالأرض للمرة الثانية",
  "Ida and its moon": "إيدا وقمرها",
  "Into Jupiter": "إلى داخل المشتري",
  "Past Mars": "مرورًا بالمريخ",
  "Into orbit round Vesta": "إلى مدار حول فيستا",
  "Leaving Vesta": "مغادرة فيستا",
  "Into orbit round Ceres": "إلى مدار حول سيريس",
  "The last contact": "آخر اتصال",
  "Into the asteroid belt": "إلى حزام الكويكبات",
  "Past the farthest planet": "أبعد من أبعد كوكب",
  "The last signal": "آخر إشارة",
  "The first craft at Saturn": "أول مركبة عند زحل",
  "Past the orbit of Neptune": "ما بعد مدار نبتون",
  "Arrival at L2": "الوصول إلى L2",
  "The first pictures": "الصور الأولى",
  "Into orbit round the Moon": "إلى مدار حول القمر",
  "The Eagle has landed": "هبط Eagle",
  "One small step": "خطوة صغيرة",
  "Leaving the Moon": "مغادرة القمر",
  "Splashdown": "الهبوط في البحر",
  "Apollo 8 leaves for the Moon": "Apollo 8 تنطلق إلى القمر",
  "Apollo 11 leaves for the Moon": "Apollo 11 تنطلق إلى القمر",
  "Apollo 17, at night": "Apollo 17 ليلًا",
  "Flying again": "الطيران من جديد",
  "Hubble goes up": "Hubble يصعد",
  "The last Shuttle from 39B": "آخر مكوك من 39B",
  "Past Mathilde": "مرورًا بماتيلدا",
  "A first pass of Eros": "أول مرور بإيروس",
  "Into orbit round Eros": "إلى مدار حول إيروس",
  "Down on Eros": "الهبوط على إيروس",
  "Through the coma of Wild 2": "عبر ذؤابة Wild 2",
  "The capsule lands": "الكبسولة تهبط",
  "Past Tempel 1": "مرورًا بTempel 1",
  "The impact": "الاصطدام",
  "Earth and Moon flyby": "تحليق قرب الأرض والقمر",
  "Past Hartley 2": "مرورًا بHartley 2",
  "The course correction": "تصحيح المسار",
  "Let go": "الانفصال",
  "Europa and Io, on the way in": "أوروبا وآيو في الطريق",
  "Into Jupiter’s air": "إلى جو المشتري",
  "Landing in Jezero": "الهبوط في جيزيرو",
  "The first flight": "الرحلة الأولى",
  "The first rock core": "أول لب صخري",
  "Two become one": "اثنان يصبحان واحدًا",
  "People move in": "الناس ينتقلون للسكن",
  "The last shuttle sets off": "آخر مكوك ينطلق",
  "Discovered": "اكتُشف",
  "Past Earth": "مرورًا بالأرض",
};
// 2.0.0 look finding 10: a tap no figure of another people's sky reaches (copy/en.later.js skyLore)
COPY.skyLore.notHereTitle = "لا شكل من سماء {culture} هنا";
COPY.skyLore.notHere = "لا يُرسم أي شكل من سماء {culture} حيث ضغطت. أقربها {name}، على بعد {deg}°.";
COPY.skyLore.notHereNone = "لا يُرسم أي شكل من سماء {culture} حيث ضغطت.";
COPY.skyLore.nearest = "قصة {name}";
// b200-s4a-look: end

// redesign 2026-11-10: begin -- machine-drafted: the Games link of the explore panel (copy/en.js games), the rail's
// email updates (rail.subscribe), their popover and the row under Coming up (copy/en.subscribe.js emailUpdates;
// comingUp is the old subscribe.heading, moved)
COPY.rail.subscribe = "تحديثات بالبريد";
COPY.rail.coffee = "ادعمنا بفنجان قهوة";
COPY.rail.coffeeLabel = "ادعم Space Radar على Buy Me a Coffee";
COPY.games = {"label": "ألعاب", "title": "ألعاب فضائية من فريق Space Radar (تُفتح في علامة تبويب جديدة)", "href": "https://games.spaceradar.ai/"};
COPY.emailUpdates = {
  "title": "تحديثات مجانية بالبريد",
  "text": "اختر ما تريد أن تعرف عنه. لن يُرسل شيء حتى تؤكد.",
  "pick": "اختر واحدة على الأقل",
  "news": "أخبار Space Radar",
  "journal": "المجلة",
  "games": "ألعاب فضائية",
  "sky": "تنبيهات السماء",
  "models": "نماذج Space Radar",
  "video": "فيديو Space Radar",
  "email": "عنوان البريد",
  "placeholder": "you@example.org",
  "button": "اشترك",
  "sending": "جارٍ الإرسال…",
  "retry": "أعد المحاولة",
  "check": "تحقق من بريدك: أرسلنا رابطًا إلى {email}. لن يُرسل شيء حتى تنقر عليه.",
  "invalidEmail": "لا يبدو هذا العنوان صحيحًا.",
  "rateLimited": "محاولات كثيرة من هنا. حاول مرة أخرى بعد دقائق.",
  "busy": "اشتراكات كثيرة اليوم. حاول مرة أخرى غدًا.",
  "sendFailed": "تعذر إرسال البريد. حاول لاحقًا.",
  "invalidLists": "اختر قائمة واحدة على الأقل.",
  "other": "حدث خطأ ما. حاول مرة أخرى.",
  "unreachable": "تعذر الوصول إلى الخادم.",
  "privacy": "نحتفظ بعنوانك والقوائم التي تختارها فقط. لا بكسلات تتبع ولا روابط معاد كتابتها. في كل رسالة إلغاء اشتراك بنقرة واحدة.",
  "privacyLink": "الخصوصية",
  "honeypot": "اترك هذا فارغًا",
  "close": "إغلاق",
  "comingUp": "راسلني بما هو قادم",
  "skyButton": "استلم تنبيهات السماء"
};
// redesign 2026-11-10: end

// internal #442: begin -- the seven sections the checker did not count (it read a hand-kept list of English files): moon cards, nebula and Carina/SMC texts, confidence, share views and presets
COPY.klass.moon = "القمر";
COPY.klassFar.candidate = "مرشح لكوكب قزم";
COPY.templates.asteroid.leadCandidate = "{name} جرم كبير يقع خلف نبتون وقد يكون كوكبًا قزمًا، ولم يبت الاتحاد الفلكي الدولي في ذلك بعد";
COPY.momentStories["curiosity-edl"] = {
  "title": "كيوريوسيتي: سبع دقائق إلى المريخ",
  "blurb": "6 أغسطس 2012: مختبر علوم المريخ من أعلى الغلاف الجوي المريخي حتى فوهة غيل: درع الحرارة والمظلة وحقيبة الصواريخ والرافعة السماوية، وفق ساعة JPL نفسها.",
  "chEntry": "الغلاف الجوي",
  "chHeat": "أقصى تسخين",
  "chChute": "المظلة",
  "chPowered": "هبوط بالمحركات",
  "chCrane": "الرافعة السماوية",
  "chLanded": "لمس الأرض",
  "ready": "المريخ، قبل الغلاف الجوي بـ 30 ثانية. فُصلت مرحلة الرحلة قبل عشر دقائق؛ وكيوريوسيتي تركب داخل غلافها الواقي، ودرع الحرارة في المقدمة، بسرعة نحو 5.9 km/s. الساعة: ثوانٍ منذ الدخول، 05:10:45.7 UTC في 6 أغسطس 2012.",
  "entry": "الدخول، 05:10:45.7 UTC: على ارتفاع 131 km فوق سطح موقع الهبوط (رقم NASA؛ ونقطة الدخول تقع بعيدًا في اتجاه المنبع من الموقع)، بسرعة 5.9 km/s. تطير المركبة مائلة، مع بعض الرفع، حتى يمكن توجيهها.",
  "guided": "تُوجّه دفاعات صغيرة على الغلاف الخلفي قوة الرفع في منحنيات على شكل S لتهبط على الهدف (غير مرسوم). ويؤدي الهواء أكثر من تسعة أعشار الإبطاء قبل المظلة.",
  "heating": "نحو الثانية 80: أقصى تسخين، نحو 2 100 درجة مئوية على وجه درع الحرارة. ويأتي ذروة الإبطاء بعد نحو عشر ثوانٍ؛ وهو في هذه المحاكاة نحو 9.6 g.",
  "slow": "يخفت الوهج مع كثافة الهواء وانخفاض السرعة. قبل الدخول بتسع دقائق، أسقطت المركبة كتلتين من التنغستن وزن كل منهما 75 kg لتزيح مركز ثقلها عن المحور من أجل طيران الرفع (غير مرسوم).",
  "weights": "نحو 20 ثانية قبل المظلة يُسقط آخر الأثقال: ستة أوزان وزن كل منها 25 kg، لإعادة الوزن إلى المحور من أجل الهبوط تحت المظلة (غير مرسوم).",
  "chute": "259.2 ثانية، 05:15:04.9 UTC: تُفتح المظلة، على ارتفاع 11 km وبسرعة نحو 405 m/s: مظلة قطرها نحو 16 m، معلّقة بـ 80 حبلًا، طول كل منها أكثر من 50 m. وقد رُسمت بألوان الرحلة الفعلية.",
  "shield": "278.9 ثانية، 05:15:24.6 UTC: يُفصل درع الحرارة، على ارتفاع نحو 8 km وبسرعة 125 m/s، ويبتعد. وتبدأ كاميرا الهبوط في المركبة الجوالة تصوير الأرض، ويبدأ رادار المرحلة قياسها.",
  "radar": "تحت المظلة تتدلى المركبة الجوالة داخل الغلاف الخلفي، مطوية تحت حقيبة الصواريخ. يقيس الرادار الارتفاع والسرعة؛ ويترقب حاسوب الرحلة اللحظة المناسبة للانفصال.",
  "backshell": "نحو 80 ثانية بعد درع الحرارة، على ارتفاع نحو 1.6 km وسرعة 80 m/s، يطلق الغلاف الخلفي المركبة الجوالة وحقيبة صواريخها. وتشتعل محركات الهبوط الثمانية، بقوة 400 إلى 3 100 N لكل منها.",
  "divert": "تنحدر مرحلة الهبوط جانبًا وتنفذ مناورة بطول 300 m لتبتعد عن الغلاف الخلفي والمظلة اللذين يواصلان الانجراف (وسقوطهما هنا توضيحي). وتتباطأ حتى 0.75 m/s.",
  "skycrane": "412.9 ثانية، 05:17:38.6 UTC: على ارتفاع نحو 20 m تطلق المرحلة المركبة الجوالة، ويُطفأ أربعة من محركاتها الثمانية. تنزلها المرحلة على حبل بطول 7.6 m مكوّن من ثلاثة خيوط، وتنفرد العجلات.",
  "touchdown": "431.6 ثانية، 05:17:57.3 UTC: لمس الأرض بسرعة نحو 0.75 m/s في فوهة غيل، على بعد 2.4 km من مركز القطع الناقص المستهدف. سبع دقائق و11 ثانية منذ الدخول إلى الغلاف الجوي.",
  "cut": "تنتظر المركبة الجوالة ثانيتين، وتستشعر وزنها على العجلات، ثم تطلق المفرقعات التي تقطع الحبال. وترتفع قوة دفع المرحلة.",
  "flyaway": "تطير المرحلة بعيدًا لتتحطم على بعد نحو 650 m، حتى لا تسقط على المركبة الجوالة (مسارها هنا توضيحي).",
  "earth": "استغرقت الإشارة 13 دقيقة و48 ثانية لتصل إلى الأرض: 05:31:45.4 UTC، أي 10:31 مساءً في باسادينا. «تم تأكيد الهبوط. نحن بأمان على المريخ!» (Allen Chen، JPL).",
  "pathEdl": "أوقات الأحداث المنشورة وارتفاعاتها وسرعاتها، موصولة بنقطة كتلة مطابقة لها؛ واتجاه البوصلة من عملنا",
  "pathDescent": "السرعات والأوقات المنشورة، وآخر 135 مترًا للمرحلة، والرافعة السماوية موصولة بينها؛ وانجراف المرحلة توضيحي",
  "pathBackshell": "من عملنا: ينجرف الغلاف الخلفي ومظلته ويسقطان؛ ولا يوجد مسار منشور لهما فيما قُرئ",
  "pathRover": "أوقات JPL وقيمتا 20 m و0.75 m/s من NASA، مع انفراد الحبل خلال الـ 18.7 ثانية بينهما",
  "srcJpl": "JPL، «Timeline of Major Mission Events During Curiosity's Landing» (أوقات الدخول والمظلة ودرع الحرارة وانفصال المركبة الجوالة ولمس الأرض)",
  "srcKit": "NASA، Mars Science Laboratory Landing press kit، يوليو 2012 (الدخول على ارتفاع 131 km وبسرعة 5.9 km/s، وارتفاعات وسرعات المظلة ودرع الحرارة والغلاف الخلفي؛ ملك عام)",
  "srcPowered": "Sell وآخرون، «Powered Flight Design and Reconstructed Performance Summary for the Mars Science Laboratory Mission»، AAS 13-424 (مناورة 300 m)",
  "srcWiki": "Mars Science Laboratory، ويكيبيديا (المظلة، والحبل، والمحركات، وسقوط المرحلة)"
};
COPY.momentStories["new-horizons-pluto"] = {
  "title": "New Horizons عند بلوتو",
  "blurb": "14 يوليو 2015: الزيارة الأولى لبلوتو، من ست ساعات قبل المرور حتى المرور بسرعة 13.8 km/s، وفق مسار JPL نفسه: بلوتو وشارون قرصان، والهلال خلفهما.",
  "chApproach": "الاقتراب",
  "chClosest": "أقرب مرور",
  "chAway": "النظر إلى الوراء",
  "chCharon": "شارون",
  "ready": "05:48 UTC، قبل ست ساعات: على بعد 300 000 km من بلوتو، بعد أكثر من تسع سنوات و3 مليارات ميل (NASA). لا يزال بلوتو وشارون نقطتين. وتحسب الساعة الثواني منذ لحظة أقرب مرور وفق مسار JPL Horizons، 11:48:29 UT.",
  "approach": "يبلغ قطر بلوتو نحو 2 380 km، وشارون نحو 1 210 km؛ ويدور أحدهما حول الآخر كل 6.4 أيام. وفي هذه الإعادة يقف شارون فوق خط الطول 0 من خط استواء بلوتو، على بعد 19 591 km، حيث يُبقي كلاهما وجهه نحو الآخر (رسمنا).",
  "last": "المسبار وحيد: فخلال معظم اليوم يوجّه أدواته نحو بلوتو، ولا يكون على اتصال بمركز التحكم في المهمة (NASA). وهو مضاء من جانب الشمس، ويتجه نحو الخط الذي ينتهي عنده النهار على بلوتو.",
  "closest": "أقرب مرور ببلوتو: 12 490 km فوق السطح، بسرعة 13.78 km/s وفق مسار JPL عند 11:48:29 UT. ويعطي جدول NASA نحو 7:49 صباحًا بتوقيت EDT، أي 11:49:57 UTC، على ارتفاع 12 500 km وبسرعة 30 800 ميل في الساعة؛ ولم تُوفَّق الثواني الـ 88 بين الساعتين هنا.",
  "pluto": "يحلّق المسبار الآن فوق الجانب الليلي لبلوتو: فقد عبر الخط الفاصل بين النهار والليل قبل نحو خمس دقائق، وهو ينظر إلى الكوكب المضاء. وعند الإضاءة الخلفية يتوهج ضباب بلوتو (غير مرسوم: يُرسم حافة الكوكب فقط).",
  "away": "خلفه يبدو بلوتو هلالًا يزداد رقة كلما ابتعد المسبار. والأرض على بعد 4.77 مليار km، أي 4 ساعات و25 دقيقة بالراديو (حسابنا وفق مواضع الكواكب).",
  "charon": "بعد بلوتو بنحو 14 دقيقة يأتي شارون: على مسافة أقل من 28 860 km (NASA). وفي هذه الإعادة يكون أقرب ما يكون عند 12:02:36 UT، أي ثانية بلوتو في JPL مضافًا إليها 14 دقيقة و7 ثوانٍ؛ وتعطي ويكيبيديا 12:02:22.",
  "clock": "ما يراه المسبار الآن يصل إلى الأرض متأخرًا 4 ساعات و25 دقيقة، والرد يحتاج المدة نفسها للعودة: لا يمكن توجيهه من الأرض.",
  "home": "نحو 00:53 UTC في 15 يوليو (الساعة 8:53 مساءً بتوقيت EDT في الرابع عشر) وصلت إشارة «الاتصال بالوطن»: نجت New Horizons من المرور وكانت بخير (مجلة Astronomy، عن NASA).",
  "pathFlyby": "مسار المسبار حول بلوتو كما ورد في ملف JPL Horizons الذي يحتفظ به هذا الموقع؛ ووضعيته مرسومة بالأنف إلى الأمام، وهي من عملنا",
  "srcTimetable": "الجدول الزمني للقاء في 14 يوليو 2015 كما نشرته NASA، «Pluto's time to shine just hours away» (أقرب مرور، 30 800 ميل في الساعة، وشارون بعد 14 دقيقة)",
  "srcHorizons": "JPL Horizons، المسبار -98 حول بلوتو (المسار: يتغير معدل تغير المسافة إشارته بين 11:48 و11:49 UT)، وملف هذا الموقع له",
  "srcWiki": "New Horizons، ويكيبيديا (أقرب مرور لشارون، 12:02:22 UTC)",
  "srcPhone": "«Phoning home from Pluto»، مجلة Astronomy (الإشارة في 8:53 مساءً بتوقيت EDT)"
};
Object.assign(COPY, {
  "deepCarina": {
    "card": {
      "carina": "أُخذ ضوؤها من صورة ESO، وأُعيد بناء شكلها وفق Smith وآخرين (2000) وSmith وBrooks (2008): تجويف ذو فصّين نفختهما عناقيده، وجداره المتوهج خلف Eta Carinae، وشريط الغبار الداكن على شكل V أمامها. لم يراجعه فلكي بعد."
    },
    "rows": {
      "dso-carina-nebula": [
        [
          "شكلها في العمق",
          "أُعيد بناؤه. على أكبر مقياس، السديم تجويف ذو فصّين عرضه نحو 40 فرسخًا فلكيًا، على محور عمودي على مستوى درب التبانة. الوهج مرسوم على الجدار البعيد للتجويف؛ عمق كل فص لم يُقَس."
        ],
        [
          "أمامها",
          "شريط V الداكن غبار وغاز جزيئي أمام الغاز المتوهج، كما رُصد. أما بُعده أمامه فلم يُقَس: إذ رُسم على بعد 20 سنة ضوئية أمام العناقيد."
        ],
        [
          "نجومها",
          "Eta Carinae وأربعة عشر من أسطع نجومها الحارة في مواضعها المقاسة؛ ولم تُقَس أعماقها، فهي تقع في مستوى واحد. العنقودان Trumpler 14 و16 عينة مزروعة من نجومها."
        ],
        [
          "المراجعة",
          "لم يراجع هذا النموذج فلكي بعد."
        ]
      ]
    },
    "how": "تُظهر صور الأشعة تحت الحمراء للسديم بأكمله بنية واحدة: فقاعة نفختها العناقيد في وسطها خارج مستوى درب التبانة، ولها فصّان (Smith وآخرون، 2000). وEta Carinae داخلها: يرتد ضوؤها عبر Keyhole، ويحجب الغبار المحيط بها الغاز المتوهج خلفها، لكنه لا يحجبه أمامها."
  },
  "deepSmc": {
    "card": {
      "smc": "بُني هذا النموذج من صورتها ومن إحصاءات Gaia لنجومها، وقد قيس عمقها على طول خط بصرنا وفق نجومها القيفاوية النابضة وعملاقاتها الحمراء القديمة (Ripepi وآخرون، 2017؛ Scowcroft وآخرون، 2016؛ Tatton وآخرون، 2021). لم يراجعه فلكي بعد."
    },
    "rows": {
      "dso-smc": [
        [
          "شكلها في العمق",
          "ليس قرصًا مسطحًا: تمتد نجومها الفتية لأكثر من 25 000 فرسخ فلكي على طول خط بصرنا، والطرف الشمالي الشرقي أقربها إلينا، بينما تقع نجومها القديمة قرب مستوٍ مائل بنحو 40°. قيس ذلك على هيئة اتجاهات؛ وعمق كل نجم مرسوم نموذج، لا قياس."
        ],
        [
          "من حولها",
          "جسر ماجلان وتيارها: غاز هيدروجيني سُحب من السحابتين، رُسم وفق وهجه الراديوي (HI4PI). لا تراه عين ولا كاميرا، لذلك رُسم خافتًا وبألوان زائفة. ومكانه على خط بصرنا نموذج: إذ لا يُثبَّت إلا طرفه عند السحابتين."
        ],
        [
          "المراجعة",
          "لم يراجع هذا النموذج فلكي بعد."
        ]
      ]
    },
    "how": "قاس الفلكيون مسافات مئات من نجومها القيفاوية، وهي نجوم يكشف نبضها عن مدى سطوعها. وهي مصطفة في شريط يزيد طوله على 25 000 فرسخ فلكي، يكاد يتجه نحونا، والطرف الشمالي الشرقي أقرب ما فيه: إذ تُمزَّق السحابة الصغيرة بفعل السحابة الكبيرة (Ripepi وآخرون، 2017)."
  },
  "moonCard": {
    "lead": "{name} قمر لكوكب {planet}",
    "leadBackwards": "{name} قمر لكوكب {planet}، يدور حوله عكس مسار {planet} نفسه حول الشمس (حركة رجعية)",
    "leadFar": "{name} قمر لـ {parent}",
    "leadFarKnown": "{name} قمر لـ {parent}، اكتُشف عام {year}",
    "leadAsteroid": "{name} قمر للكويكب {parent}",
    "leadAsteroidKnown": "{name} قمر للكويكب {parent}، اكتُشف عام {year}",
    "leadFarWorld": "{name} قمر للعالم البعيد {parent}",
    "across": "قطره نحو {n} km",
    "acrossRange": "قطره نحو {lo} إلى {hi} km",
    "acrossAtMost": "قطره أقل من {n} km",
    "lap": "يستغرق {n} ليدور دورة كاملة",
    "lapDays": "{n} أيام",
    "lapYears": "{n} سنوات",
    "lapHours": "{n} ساعات",
    "distance": "{n} km من مركز {planet} في المتوسط",
    "found": "اكتُشف عام {year}",
    "size": "حجمه غير مقاس",
    "clsIllustrative": "المدار وفق إفيميريس JPL، وموضع القمر عليه توضيحي",
    "rows": {
      "orbits": "يدور حول",
      "lap": "دورة واحدة",
      "mean": "متوسط المسافة عن مركز {planet}",
      "shape": "شكل المدار",
      "across": "القطر",
      "found": "اكتُشف",
      "designation": "الاسم المؤقت",
      "place": "موضعه على المدار",
      "moonOf": "قمر لـ",
      "separation": "متوسط المسافة عن جرمه الأم",
      "reported": "أبلغ عنه",
      "lapKnown": "دورة واحدة، وفق التقرير"
    },
    "values": {
      "km": "{n} km",
      "days": "{n} أيام",
      "years": "{n} سنوات",
      "hours": "{n} ساعات",
      "shapeNear": "دائري تقريبًا (الانحراف المركزي {e})",
      "shape": "قطع ناقص (الانحراف المركزي {e})",
      "shapeLong": "قطع ناقص مستطيل (الانحراف المركزي {e})",
      "acrossMeasured": "{n} km",
      "acrossRange": "من {lo} إلى {hi} km",
      "acrossAtMost": "أقل من {n} km",
      "acrossNone": "غير مقاس",
      "foundBy": "{year}، بواسطة {by}",
      "foundYear": "{year}",
      "placeGood": "ظل ضمن {deg}° من موضع JPL في {n} من أقمار فئته التي جرى التحقق منها، بعد عشرة وإحدى وعشرين شهرًا من {epoch}",
      "placeLost": "غير معروف: بلغت أقمار من فئته انحرافًا يصل إلى {deg}° عن موضع JPL خلال عام من {epoch}",
      "placeUnchecked": "غير معروف: ليس لدى JPL موضع له الآن",
      "sameAsParent": "مرسوم عند جرمه الأم: ليس لدى JPL مدار حوله",
      "backwards": "عكس مسار الكوكب نفسه حول الشمس (حركة رجعية)",
      "forwards": "مع مسار الكوكب نفسه حول الشمس"
    },
    "orbitKnown": "المدار هو مدار JPL لعام {epoch}، من إفيميريس الأقمار، ويُحمل القمر عليه بالفترة المتوسطة لـ JPL؛ وقد جرى التحقق من أقمار من هذا النوع (دورة 100 يوم أو أكثر، ومدار لا تنحني به الشمس كثيرًا) على JPL في {days}، وعددها {n}، ولم يبعد أيٌّ منها عن موضع JPL أكثر من {deg}°",
    "orbitKnownLost": "المدار هو مدار JPL لعام {epoch}، من إفيميريس الأقمار، وهو حقيقي؛ وبحمل القمر عليه بالفترة المتوسطة لـ JPL، بلغت أقمار من هذا النوع (دورة سريعة، أو مدار تنحني به الشمس بقوة) انحرافًا يصل إلى {deg}° عن موضع JPL خلال عام، لذلك لا نعرف موضع هذا القمر على مداره، والعلامة عليه توضيحية",
    "orbitKnownUnchecked": "المدار هو المدار المتوسط لـ JPL لعام {epoch}، لأنه ليس لدى JPL موضع لهذا القمر في 1 يناير 2026؛ ويُحمل القمر عليه بالفترة المتوسطة لـ JPL؛ ولم يمكن التحقق من شيء، لذلك فموضعه على المدار توضيحي",
    "orbitFar": "حجم المدار وشكله ودورته مأخوذة من الورقة المذكورة أدناه؛ أما ميله وموضع القمر عليه فلا نعرفهما، لذلك رُسمت الحلقة مسطحة في مستوى دائرة البروج والعلامة عليها توضيحية",
    "orbitFarTilted": "حجم المدار وشكله ودورته وميله مأخوذة من الورقة المذكورة أدناه؛ أما موضع القمر عليه فلا نعرفه، لذلك فالعلامة عليه توضيحية",
    "orbitFull": "المدار وموضع القمر عليه مأخوذان من الورقة المذكورة أدناه، بتاريخ {epoch}؛ وكلما ابتعدت الساعة عن ذلك اليوم قلّ الوثوق بالموضع",
    "atParent": "ليس لدى JPL مدار له حول {parent}: إذ يُرسم عند موضع {parent}، ولا تُرسم مسافته عن {parent}",
    "drawn": "يُرسم نقطةً على مداره: لم يُصوَّر شكله قط، لذلك لا يُرسم له شكل",
    "drawnBig": "يُرسم نقطةً على مداره: حجمه مقاس لكن شكله غير مقاس، لذلك لا يُرسم له شكل",
    "candidate": "{name} جرم كبير يقع خلف نبتون وقد يكون كوكبًا قزمًا؛ ولم يبت الاتحاد الفلكي الدولي في ذلك",
    "candidateWhy": "الحجم: {src}.",
    "sourceMoons": "NASA/JPL Solar System Dynamics، العناصر المتوسطة لأقمار الكواكب وظروف اكتشافها (ssd.jpl.nasa.gov/sats)، قُرئت في {read}؛ والمدار في {epoch} وفق JPL Horizons",
    "sourceCompanion": "NASA/JPL Small-Body Database، أقمار {parent} (ssd-api.jpl.nasa.gov/sbdb.api)، قُرئت في {read}",
    "sourceFar": "{ref}؛ قُرئ عبر مقال ويكيبيديا عن {name} (CC BY-SA 4.0) في {read}",
    "sourceBody": "NASA/JPL Small-Body Database، {name} (المدار محلول {solution})، قُرئ في {read}",
    "layerMoons": "كل قمر لكل من المشتري وزحل وأورانوس ونبتون وبلوتو لم يكن للخريطة سجل به، كلٌّ على مداره في 1 يناير 2026.",
    "layerCompanions": "أقمار الكويكبات والعوالم البعيدة، بما فيها أقمار الكواكب القزمة، والأجرام الكبيرة خلف نبتون التي قد تكون كواكب قزمة."
  },
  "deepNebulae": {
    "card": {
      "m8": "ضوؤها من صورتها (ESO)؛ وشكلها مُعاد بناؤه: غاز متوهج على الوجه القريب من سحابتها المظلمة، و«الساعة الرملية» حول Herschel 36، والشريط المظلم في المقدمة، والعنقود NGC 6530 أمامها (وفق Tothill وآخرين، 2008). لم يراجعه فلكي بعد.",
      "m20": "ضوؤها من صورتها (مرصد Rubin)؛ وشكلها مُعاد بناؤه: فقاعة فتية من الغاز المتوهج حول نجمها من النوع O، تقطعها ثلاثة شرائط داكنة في المقدمة، في الضوء الأزرق الذي تبعثره نجومها من الغبار المحيط بها (وفق Lefloch وCernicharo، 2000). لم يراجعه فلكي بعد.",
      "m16": "ضوؤها من صورتها (ESO)؛ وشكلها مُعاد بناؤه: التجويف الذي نفخه العنقود NGC 6611 في سحابته، وجداره البعيد المتوهج، وأعمدة الخلق واقفة في المقدمة برؤوسها نحو العنقود (وفق Hester وآخرين، 1996، وMcLeod وآخرين، 2015). لم يراجعه فلكي بعد.",
      "m17": "ضوؤها من صورتها (ESO)؛ وشكلها مُعاد بناؤه: غاز متوهج على حافة سحابة داكنة عملاقة، وشريطها الساطع جبهة تُرى تقريبًا من الحافة (وفق Pellegrini وآخرين، 2007). لم يراجعه فلكي بعد.",
      "rosette": "ضوؤها من صورتها (NOIRLab)؛ وشكلها مُعاد بناؤه: حلقة سميكة من الغاز المتوهج حول التجويف الذي نفخته رياح العنقود NGC 2244 في سحابة رقيقة تشبه الصفيحة (وفق Wareing وآخرين، 2018). لم يراجعه فلكي بعد.",
      "california": "ضوؤها من صورتها (NOIRLab)؛ أما شكلها في العمق فغير مقاس: رُسمت صفيحة طويلة ضحلة من الهيدروجين يضيئها Xi Persei. لم يراجعه فلكي بعد.",
      "north-america": "ضوؤها من صورتها (NOIRLab)؛ وشكلها مُعاد بناؤه: منطقة واحدة من الغاز المتوهج حول النجم Bajamar، تقسمها السحابة الداكنة LDN 935 في المقدمة إلى «أمريكا الشمالية» و«البجعة» (وفق Kuhn وHillenbrand، 2020). لم يراجعه فلكي بعد.",
      "cats-paw": "ضوؤها من صورتها (ESO)؛ وشكلها مُعاد بناؤه: فقاعات من الغاز المتوهج نُفخت على طول خيط داكن يبلغ طوله نحو 50 فرسخًا فلكيًا، وهي وسادات المخلب (وفق Arzoumanian وآخرين، 2022). لم يراجعه فلكي بعد."
    },
    "rows": {
      "dso-m8": [
        [
          "شكلها في العمق",
          "أُعيد بناؤه. الغاز المتوهج على الوجه القريب من سحابته المظلمة، وأعمق ما يكون حول الساعة الرملية؛ ولم يُقَس العمق."
        ],
        [
          "أمامها",
          "الشريط المظلم الذي يحمل اسمها والكتل الكروية الصغيرة الداكنة غبار أمام الوهج؛ ولم يُقَس بُعده أمامه. والعنقود NGC 6530 عينة مزروعة من نجومها."
        ],
        [
          "ضوؤها",
          "مقاس: ضوء كل نقطة فيها هو ضوء صورتها، بعد إزالة النجوم (تُرسم الساطعة منها نجومًا). ومن جهتنا يُظهر النموذج هذا الضوء بعينه؛ وعند تدويره يقع الضوء نفسه على الجدران المعاد بناؤها."
        ],
        [
          "المراجعة",
          "لم يراجع هذا النموذج فلكي بعد."
        ]
      ],
      "dso-m20": [
        [
          "شكلها في العمق",
          "أُعيد بناؤه. فقاعة من الغاز المتوهج حول نجمها من النوع O؛ يُرسم جزء من ضوئها على الجانب البعيد وجزء على الجانب القريب؛ ولم يُقَس أي من العمقين. ويُرسم الضوء الأزرق على السحابة التي خلفها."
        ],
        [
          "أمامها",
          "الشرائط الداكنة الثلاثة غبار يُرى على خلفية الوهج؛ ولم يُقَس بُعده أمامه."
        ],
        [
          "ضوؤها",
          "مقاس: ضوء كل نقطة فيها هو ضوء صورتها، بعد إزالة النجوم (تُرسم الساطعة منها نجومًا). ومن جهتنا يُظهر النموذج هذا الضوء بعينه؛ وعند تدويره يقع الضوء نفسه على الجدران المعاد بناؤها."
        ],
        [
          "المراجعة",
          "لم يراجع هذا النموذج فلكي بعد."
        ]
      ],
      "dso-m16": [
        [
          "شكلها في العمق",
          "أُعيد بناؤه. يُرسم الوهج على الجدار البعيد للتجويف خلف العنقود؛ ولم يُقَس عمق التجويف."
        ],
        [
          "الأعمدة",
          "أعمدة من الغبار والغاز تتبخر رؤوسها بضوء العنقود، كما رُصد. وتُرسم غبارًا أمام الجدار المتوهج؛ ولم تُقَس أعماقها."
        ],
        [
          "ضوؤها",
          "مقاس: ضوء كل نقطة فيها هو ضوء صورتها، بعد إزالة النجوم (تُرسم الساطعة منها نجومًا). ومن جهتنا يُظهر النموذج هذا الضوء بعينه؛ وعند تدويره يقع الضوء نفسه على الجدران المعاد بناؤها."
        ],
        [
          "المراجعة",
          "لم يراجع هذا النموذج فلكي بعد."
        ]
      ],
      "dso-m17": [
        [
          "شكلها في العمق",
          "أُعيد بناؤه. غاز متوهج على حافة سحابة داكنة عملاقة إلى الغرب؛ وشريطها الساطع هو موضع التقاء الغاز بالسحابة، ويُرى تقريبًا من الحافة، كما رُصد. والأعماق غير مقاسة."
        ],
        [
          "نجومها",
          "عنقودها NGC 6618 مخفي في معظمه بالغبار: رُسم بعض نجومه الحارة في مواضعها المقاسة، والباقي عينة مزروعة."
        ],
        [
          "ضوؤها",
          "مقاس: ضوء كل نقطة فيها هو ضوء صورتها، بعد إزالة النجوم (تُرسم الساطعة منها نجومًا). ومن جهتنا يُظهر النموذج هذا الضوء بعينه؛ وعند تدويره يقع الضوء نفسه على الجدران المعاد بناؤها."
        ],
        [
          "المراجعة",
          "لم يراجع هذا النموذج فلكي بعد."
        ]
      ],
      "dso-rosette-nebula": [
        [
          "شكلها في العمق",
          "أُعيد بناؤه. حلقة سميكة حول تجويف نفختها رياح عنقودها في سحابة رقيقة تشبه الصفيحة؛ يُرسم جزء من ضوئها على الوجه البعيد للحلقة وجزء على وجهها القريب. ولم يُقَس أي من العمقين."
        ],
        [
          "نجومها",
          "نجوم العنقود NGC 2244 الحارة في مواضعها المقاسة، والباقي عينة مزروعة؛ ولم تُقَس أعماقها."
        ],
        [
          "ضوؤها",
          "مقاس: ضوء كل نقطة فيها هو ضوء صورتها، بعد إزالة النجوم (تُرسم الساطعة منها نجومًا). ومن جهتنا يُظهر النموذج هذا الضوء بعينه؛ وعند تدويره يقع الضوء نفسه على الجدران المعاد بناؤها."
        ],
        [
          "المراجعة",
          "لم يراجع هذا النموذج فلكي بعد."
        ]
      ],
      "dso-california-nebula": [
        [
          "شكلها في العمق",
          "غير مقاس. رُسمت صفيحة طويلة ضحلة من الهيدروجين المتوهج، يتبع بروزها سطوعها: توضيح لعمقها، لا قياس."
        ],
        [
          "نجمها",
          "Xi Persei، النجم الحار الذي يضيئها، في موضعه المقاس."
        ],
        [
          "ضوؤها",
          "مقاس: ضوء كل نقطة فيها هو ضوء صورتها، بعد إزالة النجوم (تُرسم الساطعة منها نجومًا). ومن جهتنا يُظهر النموذج هذا الضوء بعينه؛ وعند تدويره يقع الضوء نفسه على الجدران المعاد بناؤها."
        ],
        [
          "المراجعة",
          "لم يراجع هذا النموذج فلكي بعد."
        ]
      ],
      "dso-north-america-nebula": [
        [
          "شكلها في العمق",
          "أُعيد بناؤه. «أمريكا الشمالية» و«البجعة» منطقة واحدة من الغاز المتوهج حول النجم Bajamar؛ يُرسم الوهج على جانبها البعيد، على عمق غير مقاس."
        ],
        [
          "أمامها",
          "تقع السحابة الداكنة LDN 935 أمام الوهج وتقسمه إلى نصفين في سمائنا؛ ولم يُقَس بُعدها أمامه."
        ],
        [
          "ضوؤها",
          "مقاس: ضوء كل نقطة فيها هو ضوء صورتها، بعد إزالة النجوم (تُرسم الساطعة منها نجومًا). ومن جهتنا يُظهر النموذج هذا الضوء بعينه؛ وعند تدويره يقع الضوء نفسه على الجدران المعاد بناؤها."
        ],
        [
          "المراجعة",
          "لم يراجع هذا النموذج فلكي بعد."
        ]
      ],
      "dso-cats-paw-nebula": [
        [
          "شكلها في العمق",
          "أُعيد بناؤه. كل وسادة فقاعة من الغاز المتوهج على طول خيط داكن؛ أحجامها مقاسة في السماء، أما أعماقها فلا."
        ],
        [
          "ضوؤها",
          "مقاس: ضوء كل نقطة فيها هو ضوء صورتها، بعد إزالة النجوم (تُرسم الساطعة منها نجومًا). ومن جهتنا يُظهر النموذج هذا الضوء بعينه؛ وعند تدويره يقع الضوء نفسه على الجدران المعاد بناؤها."
        ],
        [
          "المراجعة",
          "لم يراجع هذا النموذج فلكي بعد."
        ]
      ]
    },
    "how": "تسجّل الصورة مقدار الضوء القادم من كل نقطة في السديم، لكنها لا تسجّل مدى بُعدها على طول خط بصرنا. تحفظ هذه النماذج ضوء كل سديم وتضعه على جدران يتبع شكلها ما قاسه الفلكيون: فقاعة، أو تجويف، أو حلقة، أو فقاعات، مع الغبار الذي رأوه أمامها."
  },
  "confidence": {
    "title": "كيف نعرف",
    "onlyMeasured": "المقاس فقط",
    "onlyMeasuredTitle": "أظهر النقاط التي رصدتها أداة في وقت معلوم فقط",
    "all": "الكل",
    "allTitle": "أظهر كل النقاط مرة أخرى",
    "status": "عرض {n} من أصل {m} نقطة",
    "scope": "يُصفّي النقاط؛ ويبقى حقل النجوم كما هو.",
    "railNote": "بعض النقاط مخفية: كيف نعرف"
  },
  "views": {
    "row": "مشاهد الوصول",
    "label": "مشاهد هذا المكان",
    "curatedLabel": "من الجدول",
    "savedLabel": "المحفوظة هنا",
    "act": "{act}: {what}",
    "go": "انتقال",
    "copy": "نسخ",
    "remove": "إزالة",
    "save": "حفظ هذا المشهد",
    "saveTitle": "يحفظ موضع الكاميرا في هذا المتصفح فقط",
    "saved": "تم حفظ المشهد في هذا المتصفح.",
    "savedPage": "يُحفظ حتى يُغلق هذا الصفحة.",
    "full": "تم حفظ اثني عشر مشهدًا. أزل واحدًا أولًا.",
    "copied": "تم نسخ رابط هذا المشهد.",
    "copyRefused": "تعذر النسخ. الرابط موجود في شريط العنوان.",
    "none": "لم يُحفظ شيء بعد.",
    "goTitle": "الطيران إلى هناك والوقوف حيث كان الإطار",
    "copyTitle": "رابط يفتح هذا المشهد",
    "removeTitle": "نسيان هذا المشهد",
    "pose": "دوران {az}°، وبعد {pol}° عن القطب، {km} km",
    "away": "على بُعد {km} km",
    "curated": {
      "above": "من فوق مستوى الكواكب",
      "inPlane": "في المستوى"
    },
    "aboveTitle": "من فوق مستوى الكواكب: نظرة إلى أسفل نحو الجانب الشمالي للمجموعة الشمسية",
    "inPlaneTitle": "في مستوى الكواكب: على مستوى مداراتها، من الجانب"
  },
  "presets": {
    "row": "إعدادات الصورة",
    "label": "إعدادات الصورة",
    "go": "فتح",
    "science": "إطار علمي",
    "scienceNote": "مظهر مقاس، مع تعليق",
    "cinematic": "إطار سينمائي",
    "cinematicNote": "عريض، عدسة طويلة، غالق بطيء",
    "telescope": "عرض تلسكوبي",
    "telescopeNote": "أضيق عدسة، مربعة",
    "card": "بطاقة الجرم",
    "cardNote": "عمودي، وسم على الصورة المحفوظة",
    "title": "{name}: {note}"
  }
});
// internal #442: end
// ds2: begin -- the words of the Homunculus Nebula and Cassiopeia A (copy/en.deepdata.js), machine-drafted
Object.assign(COPY, {
  "deepHomunculus": {
    "card": {
      "homunculus": "شكلها نموذج ثلاثي الأبعاد منشور، بُني من السرعة المقيسة لكل جزء من السديم (شتيفن وآخرون، 2014)، ودُوِّر وضُبط مقياسه وفق قياسات سميث (2006). سطوعها وتبقّعها للتوضيح فقط. النموذج: مركز غودارد لرحلات الفضاء التابع لناسا/إد كامبيون وUNAM/و. شتيفن، عبر ESO. لم يراجعها فلكي بعد."
    },
    "rows": {
      "dso-homunculus-nebula": [
        [
          "شكلها",
          "مقيس. نموذج ثلاثي الأبعاد بُني من انزياح دوبلر لغاز الهيدروجين فيها، قُرئ على امتداد 92 شريحة من السديم بتلسكوب ESO الكبير جدًا (شتيفن وآخرون، 2014). الفجوة عند كل قطب والخندق حولها والنتوءان قرب الخصر موجودة في البيانات."
        ],
        [
          "ميلها وحجمها",
          "مقيسان. الفص البعيد يشير إلى الشمال الغربي، على بعد 41° من خط نظرنا؛ والقريب يشير نحونا بالقدر نفسه. في عام 2005 كان كل قطب يبعد عن النجم 21 690 ضعف المسافة بين الأرض والشمس (سميث، 2006)."
        ],
        [
          "إنها تكبر",
          "كل جزء يندفع في خط مستقيم بسرعته الخاصة منذ الانفجار في أربعينيات القرن التاسع عشر، لذا يتبع حجمها تاريخ الساعة. قبل الانفجار لا تُرسم."
        ],
        [
          "سطحها",
          "للتوضيح. السطوع والتبقّع يمثلان غبارًا يضيئه النجم من الداخل؛ والنموذج لا يحوي إلا الشكل. مظهر «المقيس» يزيل التبقّع."
        ],
        [
          "النموذج الثلاثي الأبعاد",
          "مركز غودارد لرحلات الفضاء التابع لناسا/إد كامبيون وUNAM/و. شتيفن، عبر ESO (CC BY 4.0). لم تُنقل أي نقطة."
        ],
        [
          "المراجعة",
          "لم يراجع فلكي هذا الرسم بعد."
        ]
      ]
    },
    "how": "الغاز المقترب منا يزيح ضوءه نحو الأزرق والمبتعد نحو الأحمر، والهومونكولوس يتمدد بانتظام منذ أربعينيات القرن التاسع عشر، فسرعة نقطة ما على خط نظرنا تخبر أيضًا كم هي أمام النجم أو خلفه. قرأ الفلكيون سرعة هيدروجينه على امتداد 92 شريحة من السديم وبنوا منها شكله (شتيفن وآخرون، 2014)."
  },
  "deepSn1987a": {
    "card": {
      "sn1987a": "تُرسم الحلقات بالأحجام والميول التي قاسها الفلكيون من أصداء ضوء الانفجار وحركة الحلقات نفسها (Sugerman وآخرون، 2005؛ Panagia، 2003؛ Tziamtzis وآخرون، 2011). النقاط التي تُعلِّمها والألوان توضيحية فقط. لم يراجعها فلكي بعد."
    },
    "rows": {
      "dso-sn-1987a": [
        [
          "الحلقة الاستوائية",
          "مقيسة. نصف قطرها نحو 0.8 ثانية قوسية، أي نحو ثلثي سنة ضوئية عند 51.4 ألف فرسخ فلكي، ومائلة 43° عن المشاهدة من الأمام وحافتها الشمالية الأقرب إلينا (Panagia، 2003؛ Sugerman وآخرون، 2005)."
        ],
        [
          "الحلقتان الخارجيتان",
          "مقيستان. حلقتان أكبر، نصف قطريهما نحو 1.4 و1.6 سنة ضوئية، واحدة على كل جانب من مستوى النجم، ومائلتان نحو 45° و38° (Sugerman وآخرون، 2005؛ Tziamtzis وآخرون، 2011). الجنوبية ليست قطعًا ناقصًا تمامًا."
        ],
        [
          "كم تبعد",
          "يعطي تأخر توهج الحلقة الداخلية بعد الانفجار حجمها الحقيقي؛ ثم يعطي حجمها في السماء المسافة إلى المستعر الأعظم: 51.4 ± 1.2 ألف فرسخ فلكي (Panagia، 2003)."
        ],
        [
          "غير مرسوم",
          "العقد اللامعة في الحلقة، والحطام داخلها، والسدم الأكبر الأبعد، ونمو الحلقة البطيء (نحو 10 كم/ث)."
        ],
        [
          "النقاط والألوان",
          "توضيحي. تُرسم كل حلقة قطعًا ناقصًا مستويًا من النقاط؛ واللونان الدافئ والأزرق الباهت يميزان الحلقات فقط."
        ],
        [
          "المراجعة",
          "لم يراجع فلكي هذا الرسم بعد."
        ]
      ]
    },
    "how": "أضاء وميض الانفجار الحلقات، ووصل توهجه إلينا من الجانب البعيد للحلقة متأخرًا عنه من الجانب القريب. هذا التأخر يعطي الحجم الحقيقي للحلقة، والحجم الذي تشغله في السماء يعطي المسافة. وتُحدَّد مواضع الحلقتين الخارجيتين من أصداء الوميض على الغاز القريب (Sugerman وآخرون، 2005)."
  },
  "deepCasA": {
    "card": {
      "casa": "كل نقطة هي مكان قيس فيه ذلك الغاز: سرعته نحونا أو بعيدًا عنا تعطي عمقه (ديلاني وآخرون، 2010). الألوان مفتاح رموز لا ما تراه العين. النموذج: NASA/CXC/MIT/ت. ديلاني وآخرون. لم يراجعها فلكي بعد."
    },
    "rows": {
      "dso-cassiopeia-a": [
        [
          "الأخضر",
          "الحديد، كما رآه تلسكوب تشاندرا بالأشعة السينية. أماكن مقيسة."
        ],
        [
          "الأصفر",
          "الأرغون والسيليكون، كما رُئيا بالأشعة السينية وبالضوء تحت الأحمر، مع النفاثتين والعقد الخارجية المرئية بالضوء المرئي. أماكن مقيسة."
        ],
        [
          "الأحمر",
          "سيليكون بارد في الوسط، رآه تلسكوب سبيتزر بالضوء تحت الأحمر: حطام لم تسخّنه بعد موجة الصدمة المتجهة إلى الداخل. أماكن مقيسة."
        ],
        [
          "القشرة الزرقاء",
          "موجة الانفجار الخارجية، على بعد 153 ثانية قوسية من المركز. مُنمذجة: كرة بسيطة بالحجم المقيس بدل الخيوط الحقيقية، كما في نموذج تشاندرا نفسه."
        ],
        [
          "النقطة البيضاء",
          "النجم النيوتروني الذي خلّفه الانفجار. مكانه في السماء مقيس؛ أما عمقه فلا."
        ],
        [
          "كيف يُعرف عمقها",
          "الحطام يندفع في خط مستقيم من نقطة واحدة منذ الانفجار، فالغاز المتحرك نحونا أمام تلك النقطة والمبتعد خلفها: كل 1 000 كم/ث تساوي 22 ثانية قوسية من العمق."
        ],
        [
          "إنها تكبر",
          "على الساعة يكبر كل جزء بمعدله المقيس: 0.3 % في السنة للحطام الحر، و0.2 % لغاز الأشعة السينية المتباطئ، ونحو 4 900 كم/ث لموجة الانفجار. قبل 1671 لا تُرسم."
        ],
        [
          "السطوع",
          "ليس في النموذج. كل نقطة من لون واحد متساوية السطوع، وحجمها هو حدّة البيانات لا حجم كتلة."
        ],
        [
          "النموذج الثلاثي الأبعاد",
          "NASA/CXC/MIT/ت. ديلاني وآخرون، من ملفات مركز تشاندرا للأشعة السينية. خُفّض إلى 24 219 نقطة."
        ],
        [
          "المراجعة",
          "لم يراجع فلكي هذا الرسم بعد."
        ]
      ]
    },
    "how": "كل عنصر كيميائي يتوهج بألوانه الخاصة، والغاز المقترب أو المبتعد يزيحها، فيعرف التلسكوب الذي يحلل الضوء سرعة كل بقعة من الحديد أو السيليكون أو الأرغون على خط نظرنا. ولأن كل شيء خرج من نقطة واحدة قبل نحو 350 عامًا، فهذه السرعة هي أيضًا مسافة أمام تلك النقطة أو خلفها: أعطت أشعة تشاندرا السينية وضوء سبيتزر تحت الأحمر معًا أول خريطة ثلاثية الأبعاد لنجم انفجر (ديلاني وآخرون، 2010)."
  }
});
// ds2: end
// ds3: begin -- the words of the Vela pulsar wind nebula and the Cat's Eye (copy/en.deepdata.js), machine-drafted
Object.assign(COPY, {
  "deepVela": {
    "card": {
      "vela": "حلقتان من ضوء الأشعة السينية وزوج من النفاثات، مرسومة بالهندسة التي لاءمت صورة تشاندرا (إن جي ورومّاني، 2004 و2008). طول النفاثات وأي طرفَي المحور أقرب إلينا مُنمذجان؛ واللون للتوضيح. لم يراجعه فلكي بعد."
    },
    "rows": {
      "dso-vela-pulsar-wind-nebula": [
        [
          "الحلقتان",
          "مقيستان. مُلاءمتان لصورة تشاندرا بالأشعة السينية: نصف قطر كل حلقة 21.25 ثانية قوسية، ومحور الدوران مائل 63.6° عن خط نظرنا وعلى زاوية موضع 130.6° في السماء، والحلقتان تفصل بينهما 11.61 ثانية قوسية كما نراهما (إن جي ورومّاني، 2004، 2008)."
        ],
        [
          "لماذا أحد الجانبين أكثر سطوعًا",
          "مقيس. يتحرك التدفق على امتداد كل حلقة بسرعة 0.44 من سرعة الضوء، فيسطع الجانب المقبل نحو الكاميرا؛ ويتغير النمط عند دوران المنظور."
        ],
        [
          "النفاثتان",
          "سرعتهما مقيسة (0.45 من سرعة الضوء). أما طولهما وسطوعهما فمُنمذجان: النفاثة الحقيقية تنحني وتتغير من عام إلى آخر."
        ],
        [
          "أي طرف أقرب",
          "مُنمذج. لا تذكر الأوراق أي طرفَي المحور يشير نحونا."
        ],
        [
          "اللون",
          "للتوضيح. الأشعة السينية ليست ضوءًا تراه العين؛ فهي مرسومة بالبنفسجي المائل إلى الأزرق."
        ],
        [
          "المراجعة",
          "لم يراجع فلكي هذا الرسم بعد."
        ]
      ]
    }
  },
  "deepCatsEye": {
    "card": {
      "catseye": "أجزاؤه وزواياه وسرعاته من نموذج ثلاثي الأبعاد منشور (كليرمون وشتيفن وكونينغ، 2022)؛ وقد قُرئت الأحجام من صورة هابل. الألوان للتوضيح. لم يراجعه فلكي بعد."
    },
    "rows": {
      "dso-cats-eye-nebula": [
        [
          "أجزاؤه",
          "مقيسة. قشرة داخلية بيضاوية داخل قشرة خارجية من فصّين مستديرين، وحلقة عند الخصر، وكتلتان على المحور ونفاثتان: نموذج مُلائم لصورة هابل وخمس خرائط لسرعة الغاز (كليرمون وآخرون، 2022)."
        ],
        [
          "الحلقتان الجزئيتان",
          "مقيستان. كل منهما قاعدة مخروط يبعد 38° عن المحور ويميل 17°، ومفتوح على 300° من دورته: أثر نفاثة تذبذبت ولم تُكمل دائرة قط. موضع كل فجوة مُنمذج."
        ],
        [
          "السرعات",
          "مقيسة. كل شيء يتحرك مستقيمًا إلى الخارج: القشرة الخارجية بسرعة 25 إلى 33.5 كم/ث، وحلقة الخصر 24، والكتلتان 44، والنفاثتان 72. عمر النموذج 2 136 سنة، على بعد 4 272 سنة ضوئية (غايا)."
        ],
        [
          "الأحجام والمحور",
          "قرأها Space Radar من صورة هابل بدقة نحو العُشر: الورقة تعرض نموذجها في صور لا في جدول."
        ],
        [
          "الميل",
          "مُنمذج. تقول الورقة فقط إن المحور مائل قليلًا؛ وهو مرسوم على 80° من خط نظرنا، وطرفه الشمالي نحونا."
        ],
        [
          "اللون",
          "للتوضيح. ألوان هابل الزائفة، وليست للنموذج. يعرضها المظهر «المقيس» بالرمادي."
        ],
        [
          "المراجعة",
          "لم يراجع فلكي هذا الرسم بعد."
        ]
      ]
    }
  },
  "deepV838": {
    "card": {
      "v838": "ضوء انفجار النجم عام 2002، مبعثرًا بالغبار المحيط به ومرسومًا على السطح الذي تصفه أوراق أصداء الضوء (سباركس وآخرون، 2008؛ بوند وآخرون، 2003). الغبار مُنمذج؛ والألوان توضيحية. لم يراجعه فلكي بعد."
    },
    "rows": {
      "dso-v838-monocerotis": [
        [
          "الصدى",
          "فيزياء. الغبار المضاء الآن يقع على مجسّم مكافئ حول النجم: بُعده عن النجم ناقص بُعده نحونا على خط النظر يساوي سرعة الضوء مضروبة في الزمن منذ وصل إلينا الانفجار (سباركس وآخرون، 2008). تبدو الحلقات وكأنها تكبر أسرع من الضوء لأن هذا السطح هو الذي يتحرك لا الغبار (بوند وآخرون، 2003)."
        ],
        [
          "الزمن",
          "مقيس. بدأ الانفجار في أوائل يناير 2002؛ ويُعدّ الزمن من تاريخه المتوسط، 9 مارس 2002، وامتد منحنى الضوء من 36 يومًا قبله إلى 61 يومًا بعده (سباركس وآخرون، 2008). على الساعة ينمو الصدى من ذلك التاريخ؛ وقبله لا صدى، وبعد منتصف 2008 يبقى ثابتًا لأن الغبار المنمذج ينتهي هناك."
        ],
        [
          "المسافة",
          "مقيس. 6.1 ± 0.6 كيلو فرسخ فلكي، نحو 19900 سنة ضوئية، من حلقة الضوء المستقطب التي يكوّنها الصدى (سباركس وآخرون، 2008). الشك الرئيسي منهجي."
        ],
        [
          "الغبار",
          "مُنمذج. تقول الأوراق إن الغبار متكتل ولا تعطي عمقًا لأي جزء منه. وهو مرسوم سبع قشرات من التكتلات حول وسط فارغ عرضه 0.15 فرسخ فلكي (مقيس)، حتى 2 فرسخ فلكي، أبعد غبار شوهد (بوند وآخرون، 2003). أين تُضاء الحلقة وبأي سطوع مُنمذج؛ أما أن تُضاء حلقة بهذا الحجم في هذا التاريخ فهو فيزياء."
        ],
        [
          "اللون والسطوع",
          "توضيحي. كان الضوء المبكر أزرق من المتأخر (سباركس وآخرون، 2008)؛ هنا من الأزرق إلى الأحمر، والسطوع نافذة بسيطة."
        ],
        [
          "صور هابل",
          "غير مرفقة: هي عند ESA/Hubble، heic0304a (NASA وESA وH. E. Bond (STScI)، مارس 2003) وheic0503a (NASA وESA وفريق Hubble Heritage (AURA/STScI)، فبراير 2005)، CC BY 4.0."
        ],
        [
          "المراجعة",
          "لم يراجع فلكي هذا الرسم بعد."
        ]
      ]
    }
  }
});
// ds3: end
// A constellation seen from the side (ui/figureside.js, copy/en.side.js): begin
COPY.figureSide = {
  "open": "شاهدها من الجانب",
  "openTitle": "غادر الشمس وشاهد من الجانب: {name}",
  "searchRow": "{name}، من الجانب",
  "searchSub": "غادر الشمس وشاهد الشكل يتفكك",
  "title": "{name}، من الجانب",
  "loading": "جارٍ تحميل أبعاد النجوم…",
  "lede": "من الشمس تؤلف هذه النجوم شكلًا واحدًا. لكل نجم بُعده الخاص، ولذلك يتفكك الشكل من الجانب.",
  "angle": "مقدار الدوران نحو الجانب",
  "where": "{deg}° نحو الجانب، على بعد {ly} سنة ضوئية من الشمس",
  "home": "عند الشمس: الشكل كما نراه",
  "range": "نجومه على بعد {near} إلى {far} سنة ضوئية.",
  "play": "حلّق خارجًا",
  "playTitle": "غادر الشمس ودُر نحو الجانب في عشرين ثانية",
  "pause": "إيقاف مؤقت",
  "jump": "انتقل إلى الجانب",
  "back": "العودة إلى الشمس",
  "another": "شكل آخر",
  "honest": "مقيس: موضع كل نجم، من اختلاف منظره (هيباركوس وغايا، فهرس HYG)؛ وأبعد النجوم أقلها يقينًا. تقليد: الخطوط بينها.",
  "unplaced": "{n} من زواياه ليس فيها نجم ببعد مقيس: رُسمت على البعد الأوسط للشكل.",
  "close": "إغلاق المشهد الجانبي",
  "unknown": "لا يوجد هنا شكل نجمي بهذا الاسم.",
  "inTrip": "غادر الرحلة أولًا لترى شكلًا من الجانب.",
  "failed": "لم تُحمَّل أبعاد النجوم. حاول مرة أخرى بعد قليل.",
  "names": {
    "bigDipper": "المغرفة الكبرى"
  },
  "notes": {
    "bigDipper": "خمسة من نجومه السبعة تسير معًا فعلًا، على بعد نحو 80 سنة ضوئية. أما النجمان عند الطرفين، الدبّة والقائد، فلا."
  }
};
// A constellation seen from the side: end

// research train (ops): begin -- machine-translated, agent-reviewed 2026-11-24 (not native-reviewed): forge #558, #561, #562, #563.
// The live operations view (copy/en.ops.js), and the two kinds an Earth event card gains (copy/en.facts.js, en.later.js).
COPY.ops = {
  "label": "العمليات مباشرة",
  "tabs": {
    "state": "الأرقام",
    "reentry": "اقترابات",
    "dsn": "شبكة DSN",
    "events": "الأرض"
  },
  "titles": {
    "state": "حال الفضاء",
    "reentry": "العودة إلى الغلاف الجوي والاقترابات الخطرة",
    "dsn": "من يتحدث مع من",
    "events": "أحداث على الأرض"
  },
  "loading": "نقرأ نسختنا…",
  "couldNot": "تعذّر النظر: نسختنا من هذا ليست هنا بعد.",
  "retry": "حاول مرة أخرى",
  "asOf": "حتى {date}",
  "read": "قُرئ {ago}",
  "source": "المصدر: {source}",
  "flyTo": "اذهب إليه",
  "openCard": "افتح بطاقته",
  "entry": {
    "title": "مباشرة",
    "state": "حال الفضاء",
    "reentry": "العودة إلى الغلاف الجوي والاقترابات الخطرة",
    "dsn": "شبكة الفضاء العميق الآن",
    "events": "حرائق، عواصف، براكين، فيضانات"
  },
  "state": {
    "lead": "ما يوجد هناك في الأعلى، معدودًا من فهارس عامة.",
    "live": "مباشرة",
    "frozen": "مجمّد {quarter}",
    "quarter": "الربع {n} من {year}",
    "heroLabel": "الأرقام الثلاثة",
    "labels": {
      "earth_orbit": "أجسام في مدار الأرض",
      "payloads": "أقمار صناعية في مدار الأرض",
      "working_payloads": "أقمار ما زالت تعمل",
      "rocket_bodies": "مراحل صواريخ مستهلكة",
      "debris": "قطع حطام مُتتبَّعة",
      "starlink": "أقمار ستارلينك في المدار",
      "owners": "دول وجهات تملك قمرًا",
      "launches_year": "إطلاقات مدارية في {year}",
      "beyond_earth": "مركبات خارج مدار الأرض",
      "beyond_working": "منها ما زال يعمل",
      "came_down_30d": "سقط في آخر 30 يومًا",
      "people": "أشخاص على المحطات الفضائية",
      "dsn_now": "مركبات تتحدث الآن مع DSN"
    },
    "short": {
      "earth_orbit": "جسمًا في مدار الأرض",
      "people": "أشخاص على المحطات",
      "launches_year": "إطلاقًا مداريًا في {year}"
    },
    "ownersHead": "الأقمار حسب المالك",
    "ownersOther": "الجميع غير ذلك",
    "sparkHead": "منذ 2016، نقطة لكل ربع سنة",
    "sparkPayloads": "أقمار في المدار",
    "sparkDebris": "حطام مُتتبَّع",
    "sparkLaunches": "إطلاقات كل ربع",
    "howLive": "معدود من فهرس CelesTrak المقروء في {date}.",
    "howBack": "معدود رجوعًا إلى {date} من فهرس اليوم.",
    "peopleSource": "Launch Library 2, The Space Devs",
    "dsnSource": "DSN Now من ناسا",
    "cite": "اقتبس",
    "citeText": "Space Radar، «حال الفضاء»، {quarter}، جُمّد في {frozen}، spaceradar.ai/state-of-space/ (البيانات: CelesTrak SATCAT).",
    "copied": "نُسخ",
    "pageLink": "الصفحة، مع كل ربع",
    "owners": {
      "US": "الولايات المتحدة",
      "PRC": "الصين",
      "CIS": "روسيا والاتحاد السوفيتي السابق",
      "UK": "المملكة المتحدة",
      "JPN": "اليابان",
      TBD: "المالك غير معروف بعد",
      "FR": "فرنسا",
      "IND": "الهند",
      "IT": "إيطاليا",
      "GER": "ألمانيا",
      "ITSO": "إنتلسات",
      "ESA": "وكالة الفضاء الأوروبية",
      "CA": "كندا",
      "SKOR": "كوريا الجنوبية"
    },
    "note": "يُحسب الإطلاق حين يبلغ المدار. يعمل تعني أن CelesTrak تذكره عاملًا."
  },
  "reentry": {
    "recentHead": "سقط في آخر 30 يومًا",
    "recentNone": "لم يسقط شيء من الفهرس في آخر 30 يومًا.",
    "recentRow": "{kind}، {owner} · سقط في {date}",
    "lowestHead": "الأدنى الآن",
    "lowestLead": "أدنى {n} من {total} مدارًا كاملًا تحت {km} كم: التالية في السقوط.",
    "lowestRow": "من {peri} إلى {apo} كم",
    "noPrediction": "لا تاريخ: الفهرس يقول كم هو منخفض، لا متى. نوافذ Space-Track تحتاج إلى حساب.",
    "closeHead": "أقرب الاقترابات هذا الأسبوع",
    "closeLead": "توقعات CelesTrak، الأعلى احتمالًا أولًا. لا نحسب أيًّا منها.",
    "closeRow": "على بعد {range} م · {speed} كم/ث",
    "closeWhen": "{date} UTC",
    "closeChance": "1 من {n}",
    "closeChanceHigh": "أكثر من 1 من 10",
    "closeNote": "يفترض احتمال CelesTrak أن أحدًا لا يناور. معظم الأزواج العاملة أقمار ستارلينك يمكنها التنحي.",
    "closePro": "مع Pro يمكن أن ننبّهك عندما يُتوقع اقتراب وثيق لقمر صناعي تتابعه.",
    "closeProLink": "اطّلع على Pro",
    "approachNote": "أقرب اقتراب في {when} UTC: على بعد {m} م، وفق تنبؤ CelesTrak SOCRATES.",
    "approachNoteNoRange": "أقرب اقتراب في {when} UTC، وفق تنبؤ CelesTrak SOCRATES.",
    "approachMissing": "NORAD {n} ليس على هذه الخريطة.",
    "approachNone": "لا يوجد أي من الجسمين على هذه الخريطة.",
    "approachOld": "كان ذلك قبل أيام؛ تغيّرت المدارات منذ ذلك الحين.",
    "approachDrawn": "ترسم الخريطة الجسمين من مدارات عامة قد تبتعد عن الواقع عدة كيلومترات.",
    "approachShadow": "كلاهما في ظل الأرض في هذه اللحظة.",
    "approachEpoch": "عناصر مدار NORAD {n}: CelesTrak، {when}.",
    "approachOther": "{name} · NORAD {n}",
    "approachRange": "{m} م",
    "approachBad": "لا تستطيع هذه الخريطة قراءة رابط الاقتراب هذا.",
    "filters": {
      "all": "الكل",
      "debris": "مع حطام",
      "rocket": "مع مرحلة صاروخ",
      "working": "اثنان عاملان"
    },
    "filterLabel": "اعرض الاقترابات",
    "closeNone": "لا شيء من هذا النوع في قائمة CelesTrak.",
    "closeCouldNot": "تعذّر النظر: نسختنا من قائمة CelesTrak ليست هنا بعد.",
    "kinds": {
      "payload": "قمر صناعي",
      "rocket_body": "مرحلة صاروخ",
      "debris": "حطام",
      "unknown": "غير معروف"
    },
    "momentHead": "2009: أول تصادم بين قمرين صناعيين",
    "moment": "شاهد إيريديوم 33 وكوزموس 2251",
    "momentHint": "لحظة: الاصطدام، ثم السحابتان عبر السنين",
    "sources": "الفهرس: CelesTrak SATCAT، قُرئ في {date}. الاقترابات: CelesTrak SOCRATES Plus، قُرئ في {close}."
  },
  "dsn": {
    "lead": "أي هوائي يتحدث مع أي مركبة، من DSN Now التابع لناسا.",
    "lines": "خطوط على الخريطة",
    "linesTitle": "ارسم خطًا من كل هوائي إلى المركبة التي يسمعها",
    "linesNote": "يُرسم الخط فقط إلى مركبة تظهرها الخريطة؛ تحتاج الخطوط إلى تشغيل المسابير والتلسكوبات.",
    "none": "لا مركبة على اتصال الآن.",
    "stale": "عمر البيانات {ago}: ربما انتهت هذه الاتصالات.",
    "row": "{dishes} · {dir}",
    "both": "في الاتجاهين",
    "down": "ترسل إلى الأرض",
    "up": "تسمع الأرض",
    "light": "{t} في اتجاه واحد",
    "lightS": "{n} ث",
    "lightMin": "{m} د {s} ث",
    "lightH": "{h} س {m} د",
    "notDrawn": "ليست على هذه الخريطة",
    "sites": {
      "gdscc": "غولدستون",
      "mdscc": "مدريد",
      "cdscc": "كانبرا"
    },
    "sources": "شبكة الفضاء العميق التابعة لناسا، DSN Now، قُرئ {ago}. تغذية غير رسمية بلا شروط خاصة بها."
  },
  "events": {
    "lead": "أحداث مفتوحة تتابعها ناسا، مع آخر مكان أُبلغ عنه.",
    "filterLabel": "اعرض الأحداث",
    "kinds": {
      "all": "الكل",
      "wildfire": "حرائق",
      "storm": "عواصف",
      "volcano": "براكين",
      "flood": "فيضانات"
    },
    "kindOne": {
      "wildfire": "حريق",
      "storm": "عاصفة",
      "volcano": "بركان",
      "flood": "فيضان"
    },
    "row": "{kind} · {date}",
    "none": "لا حدث مفتوحًا من هذا النوع في قائمة ناسا.",
    "map": "مع خريطة {map}",
    "noMap": "لا خريطة يومية لهذا هنا",
    "mapOff": "أزل الخريطة",
    "disclaimer": "EONET من ناسا: للنظر، وليس سجلًا رسميًا للمكان أو الوقت.",
    "sources": "NASA EONET، قُرئ {ago}. الخرائط: NASA GIBS."
  }
};
COPY.earthEvent.kinds.storm = "عاصفة شديدة";
COPY.earthEvent.kinds.flood = "فيضان";
COPY.templates.earthevent.lead.storm = "{name} عاصفة شديدة كان مركزها هنا عند آخر إبلاغ، {date}";
COPY.templates.earthevent.lead.flood = "{name} فيضان أُبلغ عنه هنا، آخر مرة في {date}";
// research train (ops): end
// The platform bridge (copy/en.js favs, copy/en.later.js account): begin -- machine-drafted, agent-read, not native-reviewed
COPY.favs = {"add": "أضِف إلى مفضّلاتك", "remove": "في مفضّلاتك. اضغط لإزالته", "addTrip": "أضِف {name} إلى مفضّلاتك", "removeTrip": "{name} في مفضّلاتك. اضغط لإزالتها"};
COPY.account = {"signIn": "تسجيل الدخول", "open": "حسابك", "openNamed": "حسابك، {name}"};
// The platform bridge: end

// research train (live): begin -- machine-translated, agent-reviewed 2026-11-24 (not native-reviewed): forge #544, #546, #547, #548.
// A catalogue's day in Coming up (copy/en.js nextList), and the four sections of copy/en.live.js.
COPY.nextList.dataRelease = "يُتاح {name} للعموم في {date}: اليوم الذي تحدده الوكالة، بلا ساعة";
COPY.nextList.classOf.dataRelease = "اليوم الذي تحدده الوكالة؛ ولا تنشر ساعة";
COPY.nextList.row.dataReleaseTitle = "إتاحة {name} للعموم";
COPY.nextList.row.dataRelease = "{date} · يوم الوكالة";
COPY.releaseDay = {
  "chipDays": "{name} · بعد {n} يوم",
  "chipTomorrow": "{name} · غدًا",
  "chipToday": "{name} · اليوم",
  "chipOut": "{name} · صدر",
  "chipLabel": "يُتاح {name} للعموم في {date}. يفتح بطاقة {object}",
  "section": "{name}، {date}",
  "inDays": "يصدر بعد {n} يوم، في {date}، وهو اليوم الذي تحدده الوكالة. لم تُعلَن ساعة محددة.",
  "tomorrow": "يصدر غدًا، {date}، وهو اليوم الذي تحدده الوكالة. لم تُعلَن ساعة محددة.",
  "today": "يصدر اليوم، {date}. لا تعلن الوكالة أي ساعة.",
  "out": "متاح منذ {date}.",
  "hintDays": "بعد {n} يوم",
  "hintTomorrow": "غدًا",
  "hintToday": "اليوم",
  "hintOut": "صدر",
  "sources": "التاريخ والمحتوى: {publisher}، قُرئ في {date}.",
  "sourceLink": "صفحة الوكالة",
  "journal": "اقرأ عنه في المجلة",
  "dates": {
    "gaia-dr4": {
      "what": "Gaia DR4 هو فهرس Gaia الرابع من ESA: قياسات 66 شهرًا، من يوليو 2014 إلى يناير 2020، لنحو 2.8 مليار نجم ومصدر آخر. ومعظم تيرابايتاته الـ400 هي القياسات المفردة التي تقوم عليها المتوسطات.",
      "stars": "لا يتغير شيء على هذه الخريطة في ذلك اليوم. نجومها الـ2.5 مليون ثلاثية الأبعاد تأتي من فهرسَي HYG وAT-HYG، ومعظم مسافاتها من Gaia DR3، الإصدار الذي سبق هذا.",
      "after": "بعد ذلك اليوم سنقرأ البيانات الجديدة وشروطها، ثم نقرر ما نحدّثه، مسافات النجوم وحركاتها أولًا. وإلى أن يتم ذلك ونقوله هنا، تبقى النجوم كما هي.",
      "where": "أُطفئ Gaia نفسه في مارس 2025 ودُفع بعيدًا عن L2 إلى مدار خاص به حول الشمس. تُظهر هذه البطاقة أين هو الآن.",
      "publisher": "ESA"
    }
  }
};
COPY.spacePanel = {
  "section": "طقس الفضاء",
  "hintKp": "Kp {kp}",
  "hintNone": "مؤشر Kp من NOAA",
  "measuredHead": "مقيس",
  "forecastHead": "توقع، الأيام الثلاثة القادمة",
  "day": "{day}",
  "dayValue": "حتى Kp {kp}",
  "dayWords": "{word}",
  "noForecast": "لا يحوي ملف NOAA أي توقع للأيام القادمة.",
  "kindNote": "«مقيس» هو قراءة NOAA لآخر فترات الساعات الثلاث؛ أما الأيام القادمة فهي توقعها، المُعدّ ثلاث ساعات في كل مرة، وقد يتغير.",
  "stormHead": "ماذا تفعل العاصفة",
  "storm": {
    "satellites": "الأقمار الاصطناعية: من G2 يتغير الكبح الجوي في المدارات المنخفضة وتنحرف مساراتها المتوقعة؛ ومن G3 تهبط الأقمار المنخفضة أسرع.",
    "navigation": "الملاحة: من G3 قد تتعطل الملاحة بالأقمار الاصطناعية من حين لآخر؛ وفي G4 وG5 تضعف لساعات، بل لأيام.",
    "radio": "الراديو: من G2 تخفت الموجات القصيرة قرب القطبين، وفي G5 قد تنقطع ليوم أو يومين.",
    "aurora": "الشفق: في عاصفة G1 يُرى في أقصى الشمال والجنوب؛ وكل درجة تقرّبه من خط الاستواء بنحو 5 درجات من خط العرض المغنطيسي، حتى نحو 40 عند G5."
  },
  "aurora": "أظهر الشفق على الكرة الأرضية",
  "auroraTitle": "طبقة الشفق: توقع NOAA للفترة من 30 إلى 90 دقيقة القادمة",
  "sources": "Kp: NOAA SWPC، ملكية عامة. ماذا تفعل العاصفة: مقاييس NOAA لطقس الفضاء، قُرئت في {date}.",
  "scalesLink": "مقاييس NOAA",
  "none": "تعذرت قراءة طقس الفضاء من NOAA الآن."
};
COPY.issCam = {
  "section": "الكاميرا المباشرة",
  "hint": "بث NASA",
  "lead": "تبث NASA المنظر من كاميرات على المحطة. ولا يُحمَّل البث من YouTube إلا حين تطلبه.",
  "watch": "شاهد البث المباشر من المحطة",
  "watchTitle": "يفتح فيديو NASA المباشر بجانب الخريطة؛ ويتصل بـYouTube",
  "privacy": "الضغط عليه يتصل بـYouTube في وضع الخصوصية المحسّنة؛ ومن ذلك الحين تسري شروط YouTube نفسه وسياسة خصوصيته.",
  "dark": "كثيرًا ما تكون الصورة سوداء أو زرقاء أو بطاقة اختبار: تقضي المحطة أكثر من ثلث معظم دوراتها في ظل الأرض، وينقطع البث حين تفقد الاتصال بالمحطات الأرضية.",
  "sunlit": "المحطة الآن في ضوء الشمس: إن كان البث يعمل فقد يُظهر الجانب النهاري.",
  "shadow": "المحطة الآن في ظل الأرض: توقّع صورة مظلمة، وفي أحسن الأحوال أضواء المدن.",
  "title": "مباشرة من المحطة",
  "close": "أغلق الكاميرا المباشرة",
  "frameTitle": "فيديو NASA المباشر من محطة الفضاء الدولية، على YouTube",
  "loading": "نطلب بث NASA من YouTube…",
  "credit": "الفيديو: NASA، على YouTube. الكرة الأرضية بجانبه هي خريطتنا، لا الكاميرا.",
  "onYoutube": "افتح على YouTube",
  "nasaLive": "NASA Live",
  "checked": "فُحص رابط البث في {date}."
};
COPY.dayCard = {
  "thisDayKicker": "في مثل هذا اليوم · {year}",
  "nearKicker": "{date} {year}",
  "thisDayTitle": "{mission}: {event}",
  "earthKicker": "الأرض اليوم",
  "earthTitleNorth": "الشمس عمودية فوق {deg}° شمالًا",
  "earthTitleSouth": "الشمس عمودية فوق {deg}° جنوبًا",
  "earthLine": "{season} بعد {n} يوم.",
  "earthLineOne": "{season} غدًا.",
  "earthLineToday": "{season} اليوم.",
  "skyKicker": "السماء اليوم",
  "skyTitle": "القمر {phase}، مضاء بنسبة {pct}%",
  "skyMorning": "قبل الفجر: {list}.",
  "skyEvening": "بعد الغسق: {list}.",
  "skyNoPlanets": "لا كوكب ساطعًا بعيد بما يكفي عن وهج الشمس.",
  "share": "شارك بطاقة اليوم",
  "shareTitle": "شارك بطاقة اليوم: الرابط والكلمات وصورة",
  "shareName": "اليوم في الفضاء، {date}",
  "sources": "المصادر: {list}.",
  "sourceMission": "{name}",
  "sourceSky": "الشمس والقمر والكواكب، محسوبة هنا (Astronomy Engine)"
};
// research train (live): end
// A card's Pictures and news (ui/cardmedia.js, copy/en.media.js; forge internal #556), machine-drafted: begin
COPY.media = {
  "pictures": "صور فوتوغرافية",
  "journal": "من المجلة",
  "reads": "مقالات مطوّلة",
  "pages": "صفحات رسمية",
  "archives": "ابحث في الأرشيفات",
  "credit": "{credit}، {licence}",
  "photoAlt": "{name}، تصوير {by}",
  "photoAltPlain": "صورة فوتوغرافية لـ{name}",
  "photoOpen": "الصورة على {site}",
  "own": "صورة من صنعنا",
  "posted": "نُشر في {date}",
  "readOnTitle": "المقال المطوّل مع صوره، على هذا الموقع",
  "onJournal": "على المجلة",
  "pageTitle": "{name}: صفحة وكالة الفضاء نفسها، في علامة تبويب جديدة",
  "nasa": "مكتبة صور وفيديوهات NASA",
  "nasaTitle": "صور NASA وأفلامها وأصواتها عن {name}، في علامة تبويب جديدة",
  "esahubble": "صور ESA/Hubble",
  "esahubbleTitle": "صور ESA/Hubble لـ{name}، في علامة تبويب جديدة",
  "esawebb": "صور ESA/Webb",
  "esawebbTitle": "صور ESA/Webb لـ{name}، في علامة تبويب جديدة",
  "archivesNote": "تفتح هذه الروابط بحث كل أرشيف بالاسم؛ شروطه على صفحاته، ولا نعرض هنا شيئًا منه.",
  "empty": "ليس لدينا بعد أي صورة أو منشور أو مقال مطوّل عن {name}. قد تجد شيئًا في الأرشيفات أدناه."
};
COPY.mediaRow = {
  "row": "صور وأخبار",
  "loading": "نجمع ما لدينا…",
  "failed": "لم تُحمَّل القائمة. أغلق هذا الصف ثم افتحه من جديد."
};
// A card's Pictures and news: end

// The train of 2026-11-24 (forge internal #545, #554, #555): begin -- the Embed tab of the share sheet (copy/en.embedtab.js), the star of your year (copy/en.yourstar.js), the network chips (copy/en.networks.js) and the search's new rows (copy/en.later.js searchRows), machine-drafted
COPY.embedTab = {
  "tabsLabel": "مشاركة أو تضمين",
  "share": "مشاركة",
  "embed": "تضمين",
  "lede": "ضع هذا العرض المباشر في صفحتك: موقع صف دراسي أو مدونة أو شريحة عرض.",
  "size": "الحجم",
  "sizes": {
    "small": "صغير",
    "medium": "متوسط",
    "large": "كبير"
  },
  "sizeTitle": "{w} × {h} بكسل؛ يضيق ليناسب الهاتف",
  "credit": "أضف سطر نسبة تحته",
  "creditLine": "عرض مباشر من {link}",
  "code": "الشيفرة للصق",
  "copy": "انسخ شيفرة التضمين",
  "copyTitle": "ينسخ الشيفرة التي تضع هذا العرض المباشر في صفحة ويب",
  "preview": "معاينة",
  "previewTitle": "يفتح العرض المضمّن وحده في لسان جديد",
  "note": "يرى القرّاء العرض المباشر ورابط «افتح في Space Radar». لا يُحفظ شيء على أجهزتهم: لا ملفات تعريف ارتباط ولا تتبّع.",
  "docs": "أحجام أخرى والرحلات والخريطة كلها: صفحة التضمين"
};
COPY.yourStar = {
  "title": "نجم عامك",
  "close": "أغلق نجم عامك",
  "lede": "يقطع الضوء سنة ضوئية في سنة. لذلك فالنجم الذي يبعد عنا بعدد السنوات الضوئية مثل عمرك بالسنين يُرى الليلة بضوء غادره يوم وُلدت.",
  "dateLabel": "عيد الميلاد",
  "placeLabel": "المدينة، لسماء تلك الليلة (اختياري)",
  "placeHint": "القاهرة، الرياض، الدار البيضاء…",
  "placeUnknown": "هذه المدينة ليست في القائمة، لذا حُسبت السماء للساعة 9 مساءً بحسب ساعتك.",
  "go": "جد نجمي",
  "finding": "نبحث بين النجوم التي لها أسماء…",
  "needDate": "اكتب تاريخ ميلاد أولًا.",
  "badDate": "لا يمكن قراءة هذا اليوم. اختر يومًا بين 1900 واليوم.",
  "future": "لم يأتِ هذا اليوم بعد. اختر يومًا في الماضي.",
  "noStars": "لم تُحمَّل النجوم. حاول مرة أخرى بعد قليل.",
  "eyebrow": "نجم عامك",
  "eyebrowOnWay": "ضوء نجمك ما زال في الطريق",
  "where": "في كوكبة {constellation}، على بعد {ly} سنة ضوئية",
  "distance": "على بعد {ly} سنة ضوئية",
  "left": "الضوء الذي تراه منه الليلة غادره في {when}، يوم وُلدت.",
  "leftYear": "الضوء الذي تراه منه الليلة غادره في {when}، نحو وقت ولادتك في {year}.",
  "band": "بُعده معروف بدقة نحو {err} سنة ضوئية في كل اتجاه، لذا انطلق ذلك الضوء بين {from} و{to}.",
  "monthsIn": "",
  "monthsFrom": "",
  "monthYear": "{month} {year}",
  "onItsWay": "لا يوجد نجم بهذا القرب بعد. الضوء الذي غادر {name} يوم ميلادك ما زال يعبر الـ{ly} سنة ضوئية: سيصل في {when}.",
  "errFrom": {
    "gaia": "الخطأ من Gaia: اختلاف المنظر للنجم وعدم اليقين الخاص به.",
    "range": "الخطأ هو المدى الذي يعطيه الفهرس لهذا النجم.",
    "modelled": "الخطأ مُنمذج من دقة Hipparcos (نصف ميلي ثانية قوسية)؛ لا يعطي الفهرس خطأً لهذا النجم."
  },
  "moon": "القمر: {phase}، مضاء بنسبة {pct} %",
  "planetsPlace": "تُرى بعد الغسق من {place}: {list}",
  "planetsClock": "في سماء المساء: {list}",
  "planetsNone": "لم يكن في سماء المساء كوكب ساطع.",
  "formatLabel": "شكل البطاقة",
  "formats": {
    "landscape": "عريضة",
    "square": "مربعة",
    "story": "قصة"
  },
  "share": "مشاركة",
  "shareTitle": "شارك البطاقة ورابطها",
  "download": "تنزيل",
  "downloadTitle": "احفظ البطاقة صورة PNG",
  "copyLink": "انسخ الرابط",
  "copyLinkTitle": "رابط يفتح هذه البطاقة من جديد",
  "fly": "طِر إلى النجم",
  "flyTitle": "أغلق هذا وطِر إلى النجم في الخريطة ثلاثية الأبعاد",
  "sky": "شاهد تلك الليلة",
  "skyTitle": "قف على الأرض وانظر إلى سماء ذلك المساء",
  "copied": "نُسخ الرابط",
  "copyRefused": "رُفض النسخ الآن",
  "shareFailed": "لم تنجح المشاركة هنا. نزّل البطاقة بدلًا من ذلك.",
  "cardAlt": "بطاقة: {name}، النجم الذي غادره ضوؤه في عام ولادتك، مع النجوم من حوله.",
  "privacy": "لا يُحفظ شيء ولا يُرسل. يبقى التاريخ في هذه الصفحة، وفي الرابط فقط إن شاركته؛ أما المدينة فلا أبدًا.",
  "footer": "SPACERADAR.AI · خريطة حية للفضاء"
};
COPY.networks = {
  "title": "شبكات الأقمار الصناعية",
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
    "stations": "المحطات",
    "debris": "الحطام",
    "geo": "الثابتة بالنسبة للأرض"
  },
  "chipCount": "{name}: {n} على الخريطة الآن. أضئها",
  "chipNoCount": "{name}: أضئها على الخريطة",
  "clear": "مسح",
  "clearTitle": "أعد كل النقاط",
  "noteLoad": "تظهر الأعداد بعد تحميل الأقمار الصناعية: انقر على شبكة (7 ميغابايت).",
  "noteCounted": "عُدّت من الفهرس المحمّل الآن (CelesTrak)، بالأسماء التي يعطيها لها مشغّلوها."
};
Object.assign(COPY.searchRows, {
  "yourStar": "نجم عامك",
  "yourStarSub": "غادره ضوؤه يوم وُلدت",
  "yourStarWords": "عيد الميلاد ميلاد ولادة سنة نجمي نجم عامي نجم عامك نجمتي العمر سنوات ضوئية",
  "ask": "فهمنا: {what}",
  "askSub": "اضغط لإضاءته على الخريطة",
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
    "stations": "المحطات المأهولة",
    "debris": "الحطام",
    "geo": "الحلقة الثابتة بالنسبة للأرض",
    "sats": "الأقمار الصناعية"
  },
  "askPlace": "فوق {place}",
  "askOwner": "من {owner}",
  "askToday": "أُطلقت اليوم",
  "askDays": "أُطلقت في آخر {n} يومًا",
  "askYear": "أُطلقت في {year}",
  "askWords": {
    "over": "فوق|في",
    "from": "من",
    "launched": "أطلقت|أُطلقت|إطلاق|المطلقة|جديدة",
    "today": "اليوم",
    "week": "هذا الأسبوع|الأسبوع",
    "month": "هذا الشهر|الشهر",
    "year": "هذا العام|هذه السنة",
    "groups": {
      "stations": "محطات|المحطات|محطة فضائية|المحطات الفضائية",
      "debris": "حطام|الحطام|النفايات الفضائية",
      "geo": "ثابتة بالنسبة للأرض|المدار الثابت",
      "sats": "أقمار صناعية|الأقمار الصناعية|قمر صناعي"
    }
  }
});
COPY.yourStar.skyOn = "السماء في {date}";
COPY.yourStar.leftNear = "الضوء الذي تراه منه الليلة غادره في {when}: لا يوجد نجم له اسم يبعد تمامًا بعدد سنوات ضوئية يساوي عمرك، وهذا هو الأقرب.";
// The train of 2026-11-24: end
// research train (catalogues): begin -- machine-translated, agent-reviewed 2026-11-24 (not native-reviewed): forge #551, #553, #560, #564.
// The catalogues' shared words (copy/en.catalogues.js); each catalogue's own words sit between its markers below.
COPY.catalogueEntry = {
  "title": "الفهارس",
  "launches": "كل إطلاق إلى المدار والفضاء السحيق منذ 1957",
  "calendar": "تقويم السماء",
  "eclipse": "كسوف 2 أغسطس 2027: هل سأراه؟",
  "asteroids": "الكويكبات القريبة من الأرض",
  "exoplanets": "مستكشف الكواكب الخارجية"
};
COPY.catalogue = {
  "label": "الفهارس",
  "titles": {
    "launches": "كل إطلاق إلى المدار والفضاء السحيق منذ 1957",
    "calendar": "تقويم السماء",
    "eclipse": "كسوف 2 أغسطس 2027",
    "asteroids": "الكويكبات القريبة من الأرض",
    "exoplanets": "مستكشف الكواكب الخارجية"
  },
  "loading": "نقرأ الفهرس…",
  "failed": "تعذّر تحميل هذا الفهرس. حاول لاحقًا.",
  "retry": "حاول مجددًا",
  "sortTitle": "رتّب حسب {col}",
  "rowTitle": "اذهب إلى {name}",
  "showing": "يُعرض {shown} من {n}",
  "showingAll": "{n} صفًا",
  "none": "لا شيء يطابق هذه المرشحات.",
  "more": "اعرض {n} أخرى",
  "all": "الكل",
  "search": "صفِّ بالاسم",
  "clear": "امسح المرشحات",
  "sourceLabel": "المصدر",
  "licenceLabel": "الترخيص",
  "sourceTail": ". {text}",
  "asOf": "حتى {date}",
  "savedCopy": "نسختنا المحفوظة، قُرئت في {date}",
  "bundledCopy": "النسخة المرفقة بالخريطة، قُرئت في {date}",
  "unknown": "—"
};
// research train (catalogues): launch archive: begin
COPY.launchArchive = {
  "lead": "{n} محاولة إطلاق منذ سبوتنيك 1، إلى مدار الأرض وما بعده. اختر واحدة لتطير إلى موقع إطلاقها.",
  "tableLabel": "محاولات الإطلاق",
  "columns": {
    "date": "التاريخ (UTC)",
    "vehicle": "الصاروخ",
    "site": "الموقع",
    "payload": "الحمولة",
    "outcome": "النتيجة"
  },
  "outcome": {
    "S": "نجاح",
    "F": "فشل",
    "P": "جزئي",
    "E": "انفجار على منصة الإطلاق",
    "A": "إلغاء على منصة الإطلاق",
    "U": "غير معروف"
  },
  "partial": "جزئي، {pct}٪",
  "outcomeTitle": "يحتسبه GCAT بنسبة {pct}٪ في أرقام الموثوقية",
  "filters": {
    "outcome": "النتيجة",
    "when": "متى",
    "country": "موقع الإطلاق في",
    "text": "الصاروخ أو الحمولة أو الموقع"
  },
  "outcomeChips": {
    "all": "الكل",
    "S": "نجاح",
    "F": "فشل",
    "P": "جزئي",
    "other": "غير ذلك"
  },
  "whenAny": "أي سنة",
  "decades": "العقود",
  "years": "السنوات",
  "decade": "عقد {d}",
  "countryAll": "في أي مكان",
  "elsewhere": "في أماكن أخرى",
  "soviet": "الاتحاد السوفيتي",
  "noPlace": "لا يذكر GCAT مكان هذا الموقع بعد، لذا لا تستطيع الكرة الأرضية الانتقال إليه.",
  "flewTo": "على الكرة الأرضية: {site}، المنصة {pad}",
  "flewToNoPad": "على الكرة الأرضية: {site}",
  "replay": {
    "title": "إعادة العرض على الكرة الأرضية",
    "play": "إعادة العرض",
    "pause": "إيقاف مؤقت",
    "playTitle": "يعيد عرض كل إطلاق منذ {year}، سنتان في الثانية",
    "year": "السنة",
    "yearValue": "{year}: {n} محاولة إطلاق",
    "reduced": "الحركة مخفّضة: حرّك المنزلق لتنتقل بين السنوات.",
    "note": "أقواس توضيحية: يبدأ كل قوس من موقع الإطلاق الحقيقي ويتجه كما يسمح المدار المخطط، نحو خط الاستواء؛ وإلى الشرق تمامًا حين لا يذكر GCAT المدار. ويتوقف قوس الإطلاق الفاشل قبل نهايته."
  },
  "sourceName": "GCAT، جوناثان ماكدويل",
  "licence": "CC BY 4.0"
};
// research train (catalogues): launch archive: end

// research train (catalogues): sky calendar: begin
COPY.skyCalendar = {
  "lead": "أحداث السماء ذات التواريخ، محسوبة بفلك الخريطة نفسها. الأوقات بالتوقيت العالمي UTC.",
  "prev": "الشهر السابق",
  "next": "الشهر التالي",
  "filterLabel": "اعرض",
  "cats": {
    "all": "الكل",
    "eclipses": "الكسوف والخسوف",
    "showers": "زخات الشهب",
    "moons": "البدور",
    "planets": "الكواكب",
    "seasons": "الانقلابان",
    "missions": "البعثات",
    "launches": "عمليات الإطلاق"
  },
  "titles": {
    "shower": "{shower}: الذروة",
    "solarTotal": "كسوف كلي للشمس",
    "solarAnnular": "كسوف حلقي للشمس",
    "solarPartial": "كسوف جزئي للشمس",
    "lunarTotal": "خسوف كلي للقمر",
    "lunarPartial": "خسوف جزئي للقمر",
    "fullMoon": "بدر",
    "conjunction": "{a} و{b} متقاربان",
    "juneSolstice": "انقلاب يونيو",
    "decemberSolstice": "انقلاب ديسمبر",
    "missionOrbit": "{mission} تدخل المدار حول {world}"
  },
  "details": {
    "shower": "حتى نحو {zhr} في الساعة تحت سماء مظلمة تمامًا",
    "conjunction": "بينهما {deg}° في أقرب نقطة",
    "fullMoon": "على بعد {km} كم من الأرض",
    "eclipse": "ذروة الكسوف في هذا الوقت",
    "mission": "تاريخ الوكالة، طوال اليوم",
    "launch": "كما تدرجه Launch Library 2 الآن",
    "launchRough": "لم يُعلن وقت دقيق بعد"
  },
  "when": "{date}، {time} UTC",
  "allDay": "{date}، طوال اليوم",
  "open": "افتح الخريطة في تلك اللحظة: {name}",
  "add": "أضف إلى التقويم",
  "addTitle": "أضف {name} إلى تقويمك (ملف ‎.ics)",
  "more": "اقرأ المزيد",
  "moreTitle": "الصفحة عن {name}",
  "empty": "لا شيء في تقويمنا هذا الشهر.",
  "count": "{n} هذا الشهر",
  "subscribe": "اشترك",
  "subscribeLead": "تطبيق التقويم المشترك يعود ليتحقق مرة في اليوم.",
  "subscribeAll": "اشترك في كل أحداث السماء",
  "subscribeTitle": "اشترك في {name} في تطبيق التقويم",
  "sourceName": "سجل صفحات ‎/events/‎، محسوب بمكتبة Astronomy Engine",
  "checked": "راجعه شخص في {date}",
  "launchesSource": "عمليات الإطلاق: Launch Library 2 ‏(The Space Devs)، كما تحملها الخريطة",
  "showers": {
    "quadrantids": "الربعيات",
    "lyrids": "القيثاريات",
    "eta-aquariids": "إيتا الدلويات",
    "alpha-capricornids": "ألفا الجدييات",
    "southern-delta-aquariids": "دلتا الدلويات الجنوبية",
    "perseids": "البرشاويات",
    "draconids": "التنينيات",
    "orionids": "الجباريات",
    "southern-taurids": "الثوريات الجنوبية",
    "northern-taurids": "الثوريات الشمالية",
    "leonids": "الأسديات",
    "geminids": "التوأميات",
    "ursids": "الدبيات"
  },
  "feeds": {
    "sky-events.ics": "كل أحداث السماء",
    "eclipses.ics": "كسوف الشمس وخسوف القمر",
    "showers.ics": "زخات الشهب",
    "moons.ics": "البدور",
    "planets.ics": "كواكب متقاربة",
    "seasons.ics": "الانقلابان",
    "missions.ics": "أحداث البعثات",
    "sky.ics": "الانقلابان واقتران الكواكب والبعثات"
  }
};
// research train (catalogues): sky calendar: end

// research train (catalogues): eclipse checker: begin
COPY.eclipseCheck = {
  "lead": "في 2 أغسطس 2027 يعبر ظل القمر جنوب إسبانيا وشمال أفريقيا وجزيرة العرب. اختر مكانًا لترى ما يُرى منه.",
  "placeLabel": "المكان",
  "placeholder": "بلدة أو مدينة",
  "check": "تحقّق",
  "useMine": "استخدم موقعي",
  "locating": "نسأل متصفحك…",
  "denied": "لم يشارك متصفحك مكانًا.",
  "noMatch": "لا يوجد مكان بهذا الاسم في قائمتنا. جرّب مدينة أكبر قريبة.",
  "suggestions": "أماكن",
  "placeRow": "{name}، {country}",
  "yours": "مكانك",
  "at": "في {place}",
  "total": "كلي: {dur} من الظلام",
  "annular": "حلقي: حلقة من الشمس مدة {dur}",
  "partial": "جزئي: {pct} من الشمس مغطّى",
  "none": "لا يُرى من هنا: ظل القمر لا يمر بهذا المكان.",
  "below": "لا يُرى من هنا: الشمس تحت الأفق.",
  "rises": "تشرق الشمس والكسوف قد بدأ.",
  "sets": "تغرب الشمس قبل انتهاء الكسوف.",
  "low": "الشمس منخفضة: تحتاج إلى رؤية مفتوحة حتى الأفق.",
  "rows": {
    "obscuration": "المغطّى من الشمس",
    "magnitude": "القدر",
    "c1": "البداية",
    "c2": "بداية الكلية",
    "max": "الذروة",
    "c3": "نهاية الكلية",
    "c4": "النهاية",
    "duration": "مدة الكلية",
    "sunAlt": "ارتفاع الشمس عند الذروة"
  },
  "rowsAnnular": {
    "c2": "بداية الحلقة",
    "c3": "نهاية الحلقة",
    "duration": "مدة الحلقة"
  },
  "time": "{utc} UTC · {local} بتوقيتك",
  "dur": "{m} د {s} ث",
  "pct": "{n}٪",
  "deg": "{n}°",
  "openMap": "شاهده على الكرة الأرضية",
  "openTitle": "افتح الخريطة عند الذروة، فوق الأرض",
  "safety": "لا تنظر إلا من خلال نظارات كسوف مصنوعة وفق المعيار ISO 12312-2. لا تنزعها إلا والشمس مغطّاة كليًا.",
  "method": "محسوب هنا من عناصر بيسل التي نشرتها ناسا (ΔT ‏71.7 ث)، بدقة نحو ثانية.",
  "sourceName": "تنبؤات الكسوف من مركز غودارد التابع لناسا، إعداد Fred Espenak",
  "licence": "محتوى من ناسا، غير محمي بحقوق النشر في الولايات المتحدة",
  "placesNote": "الأماكن من Natural Earth (ملكية عامة) ومن مدن الخريطة نفسها. ما تكتبه يبقى في هذه الصفحة."
};
// research train (catalogues): eclipse checker: end

// research train (catalogues): asteroids: begin
COPY.neo = {
  "lead": "{rows} من {neo} كويكبًا قريبًا من الأرض معروفًا: كل الخطرة، وكل ما يبلغ نحو كيلومتر أو أكثر، وكل ما يمر على أقل من 0.05 و.ف في السنوات العشر المقبلة.",
  "tableLabel": "الكويكبات القريبة من الأرض",
  "whichLabel": "أيّها",
  "which": {
    "all": "الكل",
    "pha": "الخطرة",
    "km": "كيلومتر أو أكثر",
    "close": "تمر قريبًا"
  },
  "classLabel": "المدار",
  "classes": {
    "APO": "أبولو",
    "ATE": "آتن",
    "AMO": "آمور",
    "IEO": "أتيرا"
  },
  "classTitles": {
    "APO": "يعبر مدار الأرض من خارجه",
    "ATE": "يعبر مدار الأرض من داخله",
    "AMO": "يقترب من مدار الأرض من الخارج ولا يعبره",
    "IEO": "مداره كله داخل مدار الأرض"
  },
  "searchPlaceholder": "Apophis, 2024 YR4, 433",
  "columns": {
    "name": "الاسم",
    "size": "الحجم",
    "next": "المرور التالي",
    "dist": "المسافة",
    "cls": "المدار",
    "dv": "دلتا-v",
    "moid": "MOID"
  },
  "km": "{n} كم",
  "m": "{n} م",
  "range": "من {min} إلى {max}",
  "estimated": "{range} (تقدير)",
  "sizeMeasured": "قاسه JPL",
  "sizeEstimated": "مقدّر من سطوعه (H {h}): الصخرة الفاتحة هي الحجم الأصغر والداكنة الأكبر",
  "ld": "{n} م.ق",
  "ldTitle": "{n} ضعف مسافة القمر، {au} و.ف، بسرعة {kms} كم/ث",
  "kms": "{n} كم/ث",
  "au": "{n} و.ف",
  "moidTitle": "أقرب ما يقترب المداران أحدهما من الآخر، وليس مرورًا",
  "passes": "{n} مرات مرور في السنوات العشر المقبلة",
  "notes": {
    "size": "الأحجام قياسات JPL حيث توجد، وإلا فمدى محسوب من السطوع لصخرة فاتحة كالكويكب الصخري أو داكنة كالغني بالكربون.",
    "dv": "دلتا-v تقدير لصعوبة الوصول إلى صخرة: تغيّر السرعة من مدار أرضي منخفض حتى ملاقاتها (شوميكر وهيلين، 1978، كما يحسبه جدول لانس بينر). المهمة الحقيقية تنتظر نافذة الإطلاق.",
    "place": "اختيار صف يطير إليها ويرسم مدارها. يُحسب موضعها من مدار JPL بحركة الجسمين، فهو مستنتج، ويبتعد عن موضع JPL مع مرور الأشهر منذ تاريخ المدار.",
    "hazard": "«خطِر» وصف لمدار يقترب من مدار الأرض لأقل من 0.05 و.ف ولصخرة أكبر من نحو 140 مترًا. وليس تنبؤًا."
  },
  "recordWhy": "في فهرس الكويكبات القريبة من الأرض لأن {reasons}. المدار هو ملاءمة JPL لأرصاد حقيقية؛ وموضعه على هذا المدار يُحسب هنا بحركة الجسمين، فهو مستنتج.",
  "reasonJoin": "، و",
  "reasons": {
    "pha": "JPL يصنّفه خطرًا محتملًا",
    "km": "حجمه نحو كيلومتر أو أكثر",
    "close": "يمر على أقل من 0.05 و.ف من الأرض في السنوات العشر المقبلة"
  },
  "recordSource": "قاعدة بيانات الأجسام الصغيرة في NASA/JPL واقترابات CNEOS، قُرئت في {date}",
  "cloud": {
    "title": "كل الكويكبات المرقّمة",
    "toggle": "اعرض ألمع الكويكبات المرقّمة نقاطًا",
    "shown": "{shown} من {numbered} كويكبًا مرقّمًا، الألمع أولًا (H {h} أو ألمع)",
    "loading": "نقرأ النقاط…",
    "failed": "تعذّر تحميل النقاط.",
    "more": "أضف {n} أخرى",
    "all": "كل المستويات التي نحتفظ بها معروضة",
    "legend": {
      "neo": "قريبة من الأرض",
      "belt": "الحزام الرئيسي",
      "trojan": "طرواديات المشتري",
      "far": "ما بعد المشتري"
    },
    "note": "نقاط فقط، محسوبة من مدارات JPL بحركة الجسمين ومقرّبة إلى جزء من عشرة آلاف من بُعدها عن الشمس. ليست كل الكويكبات: الخافتة متروكة."
  },
  "sourceSbdb": "قاعدة بيانات الأجسام الصغيرة في NASA/JPL (المدارات)",
  "sourceCad": "اقترابات NASA/JPL CNEOS (مرات المرور)",
  "licence": "ملك عام (NASA/JPL)"
};
// research train (catalogues): asteroids: end

// research train (catalogues): exoplanets: begin
COPY.exoExplorer = {
  "lead": "كل كوكب مؤكد حول نجم آخر، أي رقمين مقابل بعضهما. انقر نقطة لتنتقل إليها.",
  "views": "طرق العرض",
  "presets": {
    "periodRadius": "طول السنة والحجم",
    "zone": "ضوء النجم والنجم (النطاق الصالح للحياة)",
    "massRadius": "الكتلة والحجم",
    "years": "الاكتشافات كل عام"
  },
  "xLabel": "أفقيًا",
  "yLabel": "رأسيًا",
  "scaleLabel": "مقياس {axis}",
  "linear": "خطي",
  "log": "لوغاريتمي",
  "axes": {
    "period": "طول السنة",
    "radius": "الحجم",
    "mass": "الكتلة",
    "distance": "المسافة",
    "year": "سنة الاكتشاف",
    "starTeff": "حرارة النجم",
    "starRadius": "حجم النجم",
    "aAu": "حجم المدار",
    "insol": "الضوء المستقبَل",
    "teq": "حرارة الكوكب",
    "starMass": "كتلة النجم"
  },
  "units": {
    "period": "يوم",
    "radius": "أرض",
    "mass": "أرض",
    "distance": "س.ض",
    "year": "",
    "starTeff": "K",
    "starRadius": "شمس",
    "aAu": "و.ف",
    "insol": "الأرض = 1",
    "teq": "K",
    "starMass": "شمس"
  },
  "axisTitle": "{name} ({unit})",
  "methods": "طريقة الاكتشاف",
  "method": {
    "transit": "العبور",
    "rv": "التمايل",
    "microlensing": "العدسة الميكروية",
    "imaging": "التصوير",
    "other": "طرق أخرى"
  },
  "methodTitle": "أظهر أو أخفِ الكواكب المكتشفة بطريقة {method}",
  "drawn": "رُسم {n} كوكبًا.",
  "missing": "{n} بلا قيمة على أحد المحورين.",
  "nonPositive": "{n} قيمتها صفر أو أقل، ولا يستطيع المقياس اللوغاريتمي وضعها.",
  "hidden": "{n} مخفية بأزرار «طريقة الاكتشاف».",
  "canvasLabel": "{y} مقابل {x}: {n} كوكبًا. الأسهم تتنقل بينها، وEnter يفتح أحدها.",
  "readout": "{name}: {x}، {y}. {method}",
  "readoutHint": "أشر إلى نقطة، أو ركّز على الرسم واستخدم الأسهم.",
  "open": "افتح {name}",
  "noRecord": "{name} ليس على الخريطة بعد.",
  "zoneBoth": "الشريط الأخضر: حيث يمكن أن يبقى الماء سائلًا، لكل درجة حرارة نجم (Kopparapu et al. 2014). الأفتح: الشريط المتفائل الأعرض.",
  "zoneSun": "الشريط الأخضر: النطاق الصالح للحياة لنجم مثل الشمس (Kopparapu et al. 2014). في النجوم الأبرد يقع عند ضوء أقل.",
  "zoneNone": "اختر «الضوء المستقبَل» على أحد المحورين لترى النطاق الصالح للحياة.",
  "zoneLab": "جرّب النطاق الصالح للحياة في المختبر",
  "honesty": "قيم مقيسة من الجدول المجمّع للأرشيف؛ حجم المدار والضوء وحرارة الكوكب وكتلة النجم هي قيم الأرشيف نفسه، وبعضها حسبه من الأعمدة الأخرى. الكتل والأحجام المعطاة حدودًا فقط مستبعدة.",
  "extraMissing": "تعذّرت قراءة الأعمدة الإضافية: حجم المدار والضوء وحرارة الكوكب وكتلة النجم بلا قيم.",
  "source": "NASA Exoplanet Archive، الجدول المجمّع (DOI 10.26133/NEA13)",
  "licence": "عام؛ يطلب الأرشيف ذكره",
  "fresh": {
    "chip": "جديد هذا الشهر",
    "lead": "كواكب نشرها NASA Exoplanet Archive من {from} إلى {to}، الأحدث أولًا. انقر كوكبًا لتنتقل إليه.",
    "meaning": "تاريخ النشر: اليوم الذي نشر فيه الأرشيف أرقام ورقة اكتشاف الكوكب. كثيرًا ما صدرت الورقة نفسها قبل ذلك بأسابيع أو أشهر.",
    "tableLabel": "كواكب نشرها الأرشيف في آخر 30 يومًا",
    "colPlanet": "الكوكب",
    "colReleased": "تاريخ النشر",
    "releasedTitle": "اليوم الذي نشر فيه NASA Exoplanet Archive أرقام ورقة اكتشاف {name}",
    "empty": "لا كواكب جديدة في آخر 30 يومًا.",
    "emptyRead": "لا كواكب جديدة في آخر 30 يومًا. قُرئت نسختنا من الأرشيف في {date}.",
    "noDates": "لا تواريخ نشر لعرضها: تأتي مع نسختنا الأسبوعية المحفوظة من الأرشيف، وهذه النسخة بلا تواريخ.",
    "source": "NASA Exoplanet Archive، جدول الأنظمة الكوكبية (DOI 10.26133/NEA12)"
  }
};
// research train (catalogues): exoplanets: end

// research train (catalogues): end

// Morpho-kinematic planetary nebulae and Wolf-Rayet bubbles (2026-11-30)
Object.assign(COPY, {
  "deepButterfly": {
    "card": {
      "butterfly": "مرسوم من صورة حقيقية: ضوؤه وألوانه ومواضعه في السماء من الصورة. أما عمقه فنموذج من Space Radar. لم يراجعه فلكي بعد."
    },
    "rows": {
      "dso-butterfly-nebula": [
        [
          "الضوء",
          "من الصورة بعد إزالة نجومها: موضع كل نقطة في السماء ولونها وسطوعها."
        ],
        [
          "العمق",
          "منمذج. الصورة بلا عمق: وضع Space Radar النقاط على شكل تقترحه دراسات منشورة. المنظر من الجانب أفضل تصور لدينا وليس قياسًا."
        ],
        [
          "الصورة",
          "NASA, ESA and the Hubble SM4 ERO Team · public domain"
        ],
        [
          "المراجعة",
          "لم يراجع هذا الرسمَ فلكيٌّ بعد."
        ]
      ]
    },
    "how": "تُظهر مقارنة صور هابل الملتقطة بفاصل عشر سنوات مع أطياف إيشيل عالية الدقة أن كل عقدة في جناحي الفراشة تطير في خط مستقيم إلى الخارج بسرعة تتناسب مع بعدها عن الخصر المركزي، مما يثبت مسافتها البالغة 3 800 سنة ضوئية وميلها ثلاثي الأبعاد معاً (Szyszka and others, 2011; Meaburn and others, 2005, 2008)."
  },
  "deepSaturnNebula": {
    "card": {
      "saturn-nebula": "مرسوم من صورة حقيقية: ضوؤه وألوانه ومواضعه في السماء من الصورة. أما عمقه فنموذج من Space Radar. لم يراجعه فلكي بعد."
    },
    "rows": {
      "dso-saturn-nebula": [
        [
          "الضوء",
          "من الصورة بعد إزالة نجومها: موضع كل نقطة في السماء ولونها وسطوعها."
        ],
        [
          "العمق",
          "منمذج. الصورة بلا عمق: وضع Space Radar النقاط على شكل تقترحه دراسات منشورة. المنظر من الجانب أفضل تصور لدينا وليس قياسًا."
        ],
        [
          "الصورة",
          "NASA/ESA Hubble data, processed by Judy Schmidt · CC BY 2.0"
        ],
        [
          "المراجعة",
          "لم يراجع هذا الرسمَ فلكيٌّ بعد."
        ]
      ]
    },
    "how": "رسم التحليل الطيفي ذو الشق الطويل عبر اثنتي عشرة زاوية موضع خريطة سرعة دوبلر لكل أيون في NGC 7009، مما أتاح للفلكيين تشريح السديم مقطعياً إلى حافته الداخلية المتطاولة وبرميله الخارجي ومقابضه القطبية (Sabbadin and others, 2004; Steffen and others, 2009)."
  },
  "deepEskimo": {
    "card": {
      "eskimo": "مرسوم من صورة حقيقية: ضوؤه وألوانه ومواضعه في السماء من الصورة. أما عمقه فنموذج من Space Radar. لم يراجعه فلكي بعد."
    },
    "rows": {
      "dso-eskimo-nebula": [
        [
          "الضوء",
          "من الصورة بعد إزالة نجومها: موضع كل نقطة في السماء ولونها وسطوعها."
        ],
        [
          "العمق",
          "منمذج. الصورة بلا عمق: وضع Space Radar النقاط على شكل تقترحه دراسات منشورة. المنظر من الجانب أفضل تصور لدينا وليس قياسًا."
        ],
        [
          "الصورة",
          "NASA, ESA, Andrew Fruchter (STScI), and the ERO team (STScI + ST-ECF) · public domain"
        ],
        [
          "المراجعة",
          "لم يراجع هذا الرسمَ فلكيٌّ بعد."
        ]
      ]
    },
    "how": "لأن سديم الإسكيمو يُرى تقريباً على امتداد محوره القطبي مباشرة، فقد ظل شكله ثلاثي الأبعاد الحقيقي مخفياً إلى أن فصلت شرائح سرعة دوبلر المجسمَ الإهليلجي الداخلي السريع (115 كم/ث) المرئي من القطب عن الحلقة الاستوائية البطيئة (24 كم/ث) من الشرائط الشعاعية المحيطة به (García-Díaz and others, 2012)."
  },
  "deepThorsHelmet": {
    "card": {
      "thors-helmet": "مرسوم من صورة حقيقية: ضوؤه وألوانه ومواضعه في السماء من الصورة. أما عمقه فنموذج من Space Radar. لم يراجعه فلكي بعد."
    },
    "rows": {
      "dso-thors-helmet": [
        [
          "الضوء",
          "من الصورة بعد إزالة نجومها: موضع كل نقطة في السماء ولونها وسطوعها."
        ],
        [
          "العمق",
          "منمذج. الصورة بلا عمق: وضع Space Radar النقاط على شكل تقترحه دراسات منشورة. المنظر من الجانب أفضل تصور لدينا وليس قياسًا."
        ],
        [
          "الصورة",
          "SSRO/PROMPT/CTIO and NOIRLab/NSF/AURA · CC BY 4.0"
        ],
        [
          "المراجعة",
          "لم يراجع هذا الرسمَ فلكيٌّ بعد."
        ]
      ]
    },
    "how": "تتتبع خرائط الراديو عند خط 21 سم وحركية خطوط الانبعاث البصرية حول نجم وولف-رايت WR 7 كلاً من فقاعة الرياح الكروية المتمددة بسرعة 26 كم/ث وتدرج الكثافة حيث تتباطأ القشرة أمام سحابة جزيئية من جهة بينما تنفث قرنين منحنيين من الجهة الأخرى (Cappa and others, 1999; Toalá and others, 2015)."
  }
});

// batch b: begin (the galaxies and the Bullet Cluster read off their photographs, 2026-11-30; machine-drafted)
Object.assign(COPY, {
  "deepPhotoGalaxies": {
    "card": {
      "cartwheel": "مرسوم من صورة حقيقية: ضوؤه وألوانه ومواضعه في السماء من الصورة. أما عمقه فنموذج من Space Radar. لم يراجعه فلكي بعد.",
      "hoag": "مرسوم من صورة حقيقية: ضوؤه وألوانه ومواضعه في السماء من الصورة. أما عمقه فنموذج من Space Radar. لم يراجعه فلكي بعد.",
      "ngc4565": "مرسوم من صورة حقيقية: ضوؤه وألوانه ومواضعه في السماء من الصورة. أما عمقه فنموذج من Space Radar. لم يراجعه فلكي بعد.",
      "bullet-cluster": "مرسوم من صورة حقيقية: ضوؤه وألوانه ومواضعه في السماء من الصورة. أما عمقه فنموذج من Space Radar. لم يراجعه فلكي بعد.",
      "m82": "مرسومة من صورتين حقيقيتين، لهابل وويب. بعيدًا عن المنظر من الأرض، القرص وعمق الريح نموذج من Space Radar. لم يراجعه فلكي بعد.",
      "el-gordo": "مرسوم من صورة ويب لمجراته وصورة تشاندرا بالأشعة السينية لغازه. أما عمقه فنموذج من Space Radar. لم يراجعه فلكي بعد.",
      "radcliffe-wave": "مرسومة من مواضع مقيسة لسحب وعناقيد فتية. الغاز بينها والألوان رسم توضيحي من Space Radar. لم يراجعه فلكي بعد."
    },
    "rows": {
      "dso-cartwheel-galaxy": [
        [
          "الضوء",
          "من الصورة بعد إزالة نجومها: موضع كل نقطة في السماء ولونها وسطوعها."
        ],
        [
          "العمق",
          "منمذج. الصورة بلا عمق: وضع Space Radar النقاط على شكل تقترحه دراسات منشورة. المنظر من الجانب أفضل تصور لدينا وليس قياسًا."
        ],
        [
          "الصورة",
          "NASA, ESA, CSA, STScI · public domain"
        ],
        [
          "المراجعة",
          "لم يراجع هذا الرسمَ فلكيٌّ بعد."
        ]
      ],
      "dso-hoags-object": [
        [
          "الضوء",
          "من الصورة بعد إزالة نجومها: موضع كل نقطة في السماء ولونها وسطوعها."
        ],
        [
          "العمق",
          "منمذج. الصورة بلا عمق: وضع Space Radar النقاط على شكل تقترحه دراسات منشورة. المنظر من الجانب أفضل تصور لدينا وليس قياسًا."
        ],
        [
          "الصورة",
          "NASA and The Hubble Heritage Team (STScI/AURA) · public domain"
        ],
        [
          "المراجعة",
          "لم يراجع هذا الرسمَ فلكيٌّ بعد."
        ]
      ],
      "dso-needle-galaxy": [
        [
          "الضوء",
          "من الصورة بعد إزالة نجومها: موضع كل نقطة في السماء ولونها وسطوعها."
        ],
        [
          "العمق",
          "منمذج. الصورة بلا عمق: وضع Space Radar النقاط على شكل تقترحه دراسات منشورة. المنظر من الجانب أفضل تصور لدينا وليس قياسًا."
        ],
        [
          "الصورة",
          "KPNO/NOIRLab/NSF/AURA/Bruce Hugo and Leslie Gaul/Adam Block · CC BY 4.0"
        ],
        [
          "المراجعة",
          "لم يراجع هذا الرسمَ فلكيٌّ بعد."
        ]
      ],
      "exotic-cl-bullet-cluster": [
        [
          "الضوء",
          "من الصورة بعد إزالة نجومها: موضع كل نقطة في السماء ولونها وسطوعها."
        ],
        [
          "العمق",
          "منمذج. الصورة بلا عمق: وضع Space Radar النقاط على شكل تقترحه دراسات منشورة. المنظر من الجانب أفضل تصور لدينا وليس قياسًا."
        ],
        [
          "الغاز",
          "من صورة تشاندرا بالأشعة السينية. ليس للأشعة السينية لون تراه العين: الوردي لون زائف."
        ],
        [
          "المادة المظلمة",
          "غير مرسومة. لا تصدر ضوءًا: يستدل عليها الفلكيون من طريقة حنيها لضوء المجرات التي خلفها."
        ],
        [
          "الصورة",
          "NASA, ESA, CSA, STScI, J. Jee, S. Cha, K. Finner · CC BY 4.0; NASA/CXC/CfA/M. Markevitch et al."
        ],
        [
          "المراجعة",
          "لم يراجع هذا الرسمَ فلكيٌّ بعد."
        ]
      ],
      "dso-m82": [
        [
          "الضوء",
          "مقيس: على خط النظر من الأرض، موضع كل نقطة ولونها وسطوعها من الصورتين، بعد إزالة النجوم الساطعة."
        ],
        [
          "الريح",
          "غاز وغبار مدفوعان من القلب. ضوء الهيدروجين من هابل وتوهج الغبار بالأشعة تحت الحمراء من ويب، مرسومان معًا بالأحمر: لون زائف."
        ],
        [
          "العمق",
          "منمذج. خيوط الريح على مخروط مزدوج أجوف، وبعيدًا عن المنظر من الأرض القرص نموذج بالميل والقضيب والأذرع المنشورة. أشرطة الغبار والعقد من عندنا، على غرار صورة هابل."
        ],
        [
          "الصورة",
          "NASA, ESA and The Hubble Heritage Team (STScI/AURA) · public domain; NASA, ESA, CSA, A. Smercina (STScI), T. Williams (University of Manchester), A. Pagan (STScI) · CC BY 4.0"
        ],
        [
          "المراجعة",
          "لم يراجع هذا الرسمَ فلكيٌّ بعد."
        ]
      ],
      "exotic-cl-el-gordo": [
        [
          "الضوء",
          "مقيس: مواضع المجرات وألوانها وسطوعها من صورة ويب، مع دفء أكثر قليلًا. انتماؤها إلى العنقود مقدّر باللون والشكل، لا بانزياح أحمر لكل منها."
        ],
        [
          "العمق",
          "منمذج: كل مجرة على عمق عشوائي داخل عنقودها، والغاز عميق بقدر عرضه."
        ],
        [
          "الغاز",
          "من صورة تشاندرا بالأشعة السينية، على شكل مذنب. ليس للأشعة السينية لون تراه العين: الأزرق لون زائف."
        ],
        [
          "غير مرسوم",
          "الأقواس الحمراء في صورة ويب مجرات بعيدة في الخلف، حنتها جاذبية العنقود. تُركت هنا، وكذلك النجوم والمجرات التي في الأمام. ولم تُرسم المادة المظلمة: فهي لا تصدر ضوءًا."
        ],
        [
          "الصورة",
          "NASA, ESA, CSA, J. Diego, B. Frye, P. Kamieneski, T. Carleton, R. Windhorst, A. Pagan, J. Summers, J. D’Silva, A. Koekemoer, A. Robotham · CC BY 4.0; NASA/CXC/Rutgers/J. Hughes et al."
        ],
        [
          "المراجعة",
          "لم يراجع هذا الرسمَ فلكيٌّ بعد."
        ]
      ],
      "dso-radcliffe-wave": [
        [
          "مقيس",
          "128 خط نظر إلى السحب، و54 إلى الغاز الرقيق بينها، و89 عنقودًا فتيًا، كل منها على المسافة التي تعطيها نجومه (Zucker وآخرون 2020؛ Alves وآخرون 2020؛ Konietzka وآخرون 2024)."
        ],
        [
          "منمذج",
          "المنحنى الذي يتبعه الغاز هو أفضل مواءمة منشورة: طوله نحو 9 000 سنة ضوئية، يعلو ويهبط نحو 500 سنة ضوئية عبر مستوى درب التبانة."
        ],
        [
          "توضيحي",
          "كل خيط من الغاز على ذلك المنحنى، وسماكته الظاهرة، والألوان: الدافئة للسحب والأزرق للغاز الرقيق. ليست صورة فوتوغرافية، ولا تكاد العين ترى منها شيئًا."
        ],
        [
          "بجانبها",
          "الغبار حول الشمس من خريطة أخرى للسحب نفسها (Edenhofer وآخرون 2024)، على المحاور نفسها."
        ],
        [
          "المراجعة",
          "لم يراجع هذا الرسمَ فلكيٌّ بعد."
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
   "ic443": "مرسوم من صورة حقيقية: ضوؤه وألوانه ومواضعه في السماء من الصورة. أما عمقه فنموذج من Space Radar. لم يراجعه فلكي بعد.",
   "tycho": "مرسوم من صورة حقيقية: ضوؤه وألوانه ومواضعه في السماء من الصورة. أما عمقه فنموذج من Space Radar. لم يراجعه فلكي بعد.",
   "sn1006": "مرسوم من صورة حقيقية: ضوؤه وألوانه ومواضعه في السماء من الصورة. أما عمقه فنموذج من Space Radar. لم يراجعه فلكي بعد.",
   "boomerang": "مرسوم من صورة حقيقية: ضوؤه وألوانه ومواضعه في السماء من الصورة. أما عمقه فنموذج من Space Radar. لم يراجعه فلكي بعد.",
   "bubble": "مرسوم من صورة حقيقية: ضوؤه وألوانه ومواضعه في السماء من الصورة. أما عمقه فنموذج من Space Radar. لم يراجعه فلكي بعد."
  },
  "rows": {
   "dso-ic-443": [
    [
     "الضوء",
     "من الصورة بعد إزالة نجومها: موضع كل نقطة في السماء ولونها وسطوعها."
    ],
    [
     "الألوان",
     "توهّج غازات مختلفة، أعطى صانعو الصورة كلًّا منها لونه. ستراه العين على نحو مختلف."
    ],
    [
     "العمق",
     "منمذج. الصورة بلا عمق: وضع Space Radar النقاط على شكل تقترحه دراسات منشورة. المنظر من الجانب أفضل تصور لدينا وليس قياسًا."
    ],
    [
     "الصورة",
     "Carsten Frenzl · CC BY 2.0"
    ],
    [
     "المراجعة",
     "لم يراجع هذا الرسمَ فلكيٌّ بعد."
    ]
   ],
   "dso-tycho-remnant": [
    [
     "الضوء",
     "من الصورة بعد إزالة نجومها: موضع كل نقطة في السماء ولونها وسطوعها."
    ],
    [
     "الألوان",
     "أشعة سينية لا تراها العين، معروضة بالألوان: الأحمر للأقل طاقة والأزرق للأعلى."
    ],
    [
     "العمق",
     "منمذج. الصورة بلا عمق: وضع Space Radar النقاط على شكل تقترحه دراسات منشورة. المنظر من الجانب أفضل تصور لدينا وليس قياسًا."
    ],
    [
     "الصورة",
     "NASA/CXC/Chinese Academy of Sciences/F. Lu et al. · public domain"
    ],
    [
     "المراجعة",
     "لم يراجع هذا الرسمَ فلكيٌّ بعد."
    ]
   ],
   "dso-sn-1006": [
    [
     "الضوء",
     "من الصورة بعد إزالة نجومها: موضع كل نقطة في السماء ولونها وسطوعها."
    ],
    [
     "الألوان",
     "أشعة سينية لا تراها العين، معروضة بالألوان: الأحمر للأقل طاقة والأزرق للأعلى."
    ],
    [
     "العمق",
     "منمذج. الصورة بلا عمق: وضع Space Radar النقاط على شكل تقترحه دراسات منشورة. المنظر من الجانب أفضل تصور لدينا وليس قياسًا."
    ],
    [
     "الصورة",
     "NASA/CXC/Middlebury College/F. Winkler · public domain"
    ],
    [
     "المراجعة",
     "لم يراجع هذا الرسمَ فلكيٌّ بعد."
    ]
   ],
   "dso-boomerang-nebula": [
    [
     "الضوء",
     "من الصورة بعد إزالة نجومها: موضع كل نقطة في السماء ولونها وسطوعها."
    ],
    [
     "الألوان",
     "ضوء مرشّح واحد، لوّنه صانعو الصورة بالأزرق. ستراه العين على نحو مختلف."
    ],
    [
     "العمق",
     "منمذج. الصورة بلا عمق: وضع Space Radar النقاط على شكل تقترحه دراسات منشورة. المنظر من الجانب أفضل تصور لدينا وليس قياسًا."
    ],
    [
     "الصورة",
     "European Space Agency, NASA · public domain"
    ],
    [
     "المراجعة",
     "لم يراجع هذا الرسمَ فلكيٌّ بعد."
    ]
   ],
   "dso-bubble-nebula": [
    [
     "الضوء",
     "من الصورة بعد إزالة نجومها: موضع كل نقطة في السماء ولونها وسطوعها."
    ],
    [
     "الألوان",
     "توهّج غازات مختلفة، أعطى صانعو الصورة كلًّا منها لونه. ستراه العين على نحو مختلف."
    ],
    [
     "العمق",
     "منمذج. الصورة بلا عمق: وضع Space Radar النقاط على شكل تقترحه دراسات منشورة. المنظر من الجانب أفضل تصور لدينا وليس قياسًا."
    ],
    [
     "الصورة",
     "NASA, ESA, Hubble Heritage Team · public domain"
    ],
    [
     "المراجعة",
     "لم يراجع هذا الرسمَ فلكيٌّ بعد."
    ]
   ]
  }
 }
});
// batch A: end
// The search's miss while a layer is not loaded (copy/en.searchwait.js, live fault of 2026-12-02), machine-drafted, agent-reviewed
COPY.searchWait = {
  "network": "لم يُحمَّل بعد: أضئ {name} لتبحث بين أقماره الصناعية.",
  "light": "أضئ {name}",
  "lightTitle": "أضئ {name} على الكرة الأرضية ثم ابحث من جديد",
  "lighting": "جارٍ تحميل {name}…",
  "deferred": "«{q}» ليس في ما حُمِّل حتى الآن.",
  "loadRest": "حمِّل الباقي",
  "loadRestTitle": "حمِّل الطبقات التي تنتظر تشغيلها ثم ابحث من جديد",
  "loadingRest": "جارٍ تحميل الباقي…",
  "loading": "«{q}» ليس في ما وصل بعد. المزيد في الطريق.",
  "unread": "«{q}» ليس في ما حُمِّل. تعذّرت قراءة بعض الطبقات."
};

// research train (ops), Compare dates (forge #563): begin -- machine-translated, agent-reviewed 2026-12-03 (not native-reviewed).
// The Earth events pane's swipe between two days of NASA GIBS's true-colour photograph (copy/en.ops.js ops.events.compare).
COPY.ops.events.compare = {
  "open": "قارن بين تاريخين",
  "title": "هذا المكان في يومين",
  "close": "أغلق مقارنة التاريخين",
  "lead": "صورة ناسا اليومية بالقمر الصناعي لـ{name}، بعرض {km} كم تقريبًا.",
  "first": "اليوم الأول",
  "second": "اليوم الثاني",
  "range": "أي يوم من {min} إلى {max}.",
  "swipe": "اسحب بين اليومين",
  "only": "{date} فقط",
  "split": "{date} على {n}% من الصورة",
  "side": "{side}: {date}، {credit}",
  "left": "يسار الخط",
  "right": "يمين الخط",
  "credit": "NASA GIBS، جهاز VIIRS على NOAA-20، ألوان حقيقية",
  "defaults": "يُفتح على اليوم السابق لأول بلاغ من ناسا وعلى أحدث يوم كامل.",
  "early": "أول بلاغ من ناسا أقدم من هذه الصور، لذا فاليوم الأول هو أول يوم فيها.",
  "mark": "الحلقة هي آخر مكان أُبلغ عنه للحدث.",
  "honest": "صور حقيقية من مرور واحد في اليوم: السحب حقيقية وقد تخفي الأرض؛ والشرائط السوداء فجوات بين مرّتين.",
  "loading": "نطلب الصورتين من ناسا…",
  "blank": "ليس لدى ناسا صورة لهذا المكان في {date}.",
  "failed": "لم تُجب NASA GIBS عن {date}. جرّب يومًا آخر."
};
COPY.eventCompareCard = {"open": "قارن بين تاريخين", "openTitle": "هذا المكان في صور ناسا اليومية في يومين"};
// research train (ops), Compare dates: end

// The rung's key of its marks (copy/en.stagekey.js, forge internal #285), machine-drafted, agent-reviewed (not native-reviewed)
COPY.stageKey = {
  "title": "ماذا تعني العلامات",
  "close": "إغلاق المفتاح",
  "note": "كل طبقة ولونها في «ما يُعرض».",
  "marks": {
    "planets": "نجم له كواكب",
    "extremes": "ثقب أسود أو نجم ميت أو قزم بني",
    "named": "سديم أو عنقود أو مجرة: الشكل يدل عليه",
    "clusters": "عنقود نجمي: رمادي مزرق، وعن قرب حلقة من النقاط",
    "galaxies": "مجرة لها بطاقتها",
    "typed": "مجرة ملونة حسب نوعها: دافئ، أبيض، أزرق",
    "inferred": "مجرة بُعدها مستنتج لا مقيس"
  }
};

// models/layers-3: what of a small body's shape was measured (copy/en.later.js objectSeenLater), machine-drafted, agent-reviewed (not native-reviewed)
COPY.objectSeenLater = {
  "lutetiaAo": "بُني الشكل من صور التُقطت من الأرض بالبصريات التكيفية وطوبق على تغيرات لمعانه، قبل أن تمر روزيتا بجانبه: محيطه مقيس، وتفاصيله الأدق ليست كذلك",
  "form67p": "مرسوم كنواة مذنّب، من هذا النوع لا هذا المذنّب بعينه: فصّان بالأحجام التي نشرتها وكالة الفضاء الأوروبية، طولهما نحو 4.1 و2.6 كم، يصل بينهما عنق؛ الشكل من صنعنا",
  "phoebe": "بُني الشكل من صور كاسيني في تحليقها قربه في يونيو 2004؛ وهذه النسخة المبسطة هنا تُظهر تضاريس بحجم بضعة كيلومترات ولا شيء أدق، وما لم تره كاسيني مأخوذ من المواءمة لا من الصور",
  "pallas": "بُني الشكل من صور التُقطت من الأرض بالبصريات التكيفية للتلسكوب الكبير جدًا وطوبق على تغيرات لمعانه: فوهاته الكبيرة مرئية، وتفاصيله الأدق غير مرئية",
  "convex": "طوبق الشكل على تغيرات لمعانه وهو يدور ولم يُصوَّر: إنه شكل محدّب، فلا يُرسم أي تجويف قد يكون فيه، وحجمه هو المقيس",
  "apophis": "الشكل مُطابَق لتغيّرات لمعانه، وليس مصوَّرًا: هو مطابقة محدّبة، فلا تُرسم أي تجاويف قد تكون فيه. أبوفيس يتقلّب، بدورتين مدّتاهما نحو 27.4 و262 ساعة؛ وهو مرسوم هنا ساكنًا، في محاور نموذجه",
  "halley": "مرسوم على هيئة نواة مذنّب — من النوع نفسه، وليس هذا الجرم بعينه: أبعاده بنسب نواة هالي، نحو 15 × 8 × 8 كم، والشكل من عندنا. شكل نواة هالي نفسها، المرسوم من صور جيوتو وفيغا عام 1986، غير مرسوم هنا",
  "axes": "حجمه ونِسَبه المقيسة، ومحاوره الثلاثة كما نُشرت؛ أما السطح فمن رسمنا، وكذلك الجهة التي يواجهها",
  "axesProlate": "حجمه ونِسَبه المقيسة: طوله وعرضه كما نُشرا، وسُمكه مأخوذ مساويًا لعرضه كما فعل القياس؛ أما السطح فمن رسمنا، وكذلك الجهة التي يواجهها",
  "axesLobes": "حجمه ونِسَبه المقيسة، والفصّان اللذان رآهما نيو هورايزنز بحجميهما؛ أما السطح فمن رسمنا، وكذلك موضع التقاء الفصّين والجهة التي يواجهها",
  "oumuamua": "مرسوم صخرةً طويلة رفيعة، طولها ستة أضعاف عرضها: الشكل مستنتج من صعود ضوئه وهبوطه وهو يدور، ولم يُرَ. وقد يكون قرصًا مسطّحًا بدلًا من ذلك، وطوله ما بين 100 و1000 م؛ أما السطح فمن رسمنا"
};
