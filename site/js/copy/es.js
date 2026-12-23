// es: Spanish, the words of site/js/copy/en.js, en.later.js and en.facts.js (public #525, spec 0077 W1-e).
// Fetched by copy/index.js only when the page speaks Spanish (?lang=es). docs/TRANSLATING.md says how it was made.
//
// STATUS (12 Dec 2026): MACHINE-TRANSLATED, read against the English by an agent, NOT yet by a native speaker (META.review
// below says the same). copy/lang.js registers it `offered: true, review: 'machine'`: a browser in this language gets it, and
// the page says, once on the first visit (ui/mtnote.js) and at the head of every static page, that it is translated
// by machine from the English original, with a link to it. A native speaker's review makes it 'native' (docs/TRANSLATING.md).
// The checker prints this status in its table: node scripts/check-translation.mjs --table
//
// CHOICES, so a reviewer can disagree with them:
//   * One Spanish for everyone: neutral, plain words, the informal "tú" (the app talks to a curious fourteen-year-old).
//   * Honesty words, one word each, everywhere: medido (measured), calculado (worked out), modelado (modelled),
//     ilustrativo (illustrative), reconstruido (reconstructed), recreación artística (artist's impression),
//     muestra (sample). Every sentence that said how sure a thing is keeps its strength.
//   * The Sun, the Moon, the planets and the big moons take their Spanish names (Júpiter, Ío, Titán, Encélado);
//     spacecraft, stars, catalogue entries and agencies keep the name they have.
//   * "Aspecto" is the Look panel (Medido / Cine); "ficha" is a card; "viaje" is a trip; "parada" a stop.
//   * Numbers keep the app's own format (a narrow no-break space between groups of three digits, a point for the
//     decimal) because most of them are written by code that is shared by every language.
//   * The compass is written like the English one, with hyphens (nor-noreste, oeste-suroeste), and O is oeste.

export const META = {
  code: 'es',
  name: 'Español',
  english: 'Spanish',
  review: { status: 'agent-reviewed', by: [], note: 'Machine-translated, then read against the English by an agent on 2026-11-13 (terms, numbers, units, names, slots; 170 fixes), with the pages a search engine reads. Not read by a native speaker yet (docs/TRANSLATING.md, Review).' },
};

// The grammar English had as code (copy/en.js `article`): Spanish needs the gender of a type word.
const FEMININE_E = new Set(['nave', 'noche', 'nube', 'fuente', 'luz', 'cruz', 'sonda', 'torre', 'clase']);
const MASCULINE_A = new Set(['día', 'mapa', 'planeta', 'cometa', 'sistema', 'programa', 'problema', 'tema', 'clima', 'diagrama', 'magnetar']);
// Star colours (COPY.templates.star.colours) are adjectives for "estrella", so they take "una".
const COLOURS = new Set(['azul', 'blanco-azulada', 'blanca', 'amarillo-blanquecina', 'amarilla', 'naranja', 'roja']);

export const RULES = {
  /** "un" or "una" for a Spanish type phrase, by its first word: "una galaxia", "un cúmulo estelar", "una nave espacial". */
  article(phrase) {
    const first = String(phrase || '').trim().toLowerCase().split(/\s+/)[0] || '';
    if (COLOURS.has(first)) return 'una';
    if (MASCULINE_A.has(first)) return 'un';
    if (FEMININE_E.has(first) || /(?:a|ión|dad|tud|umbre|ie)$/.test(first)) return 'una';
    return 'un';
  },
};

export const COPY = {
  "layerSentence": { "pha": "Los 2557 asteroides cuya órbita pasa a menos de 0.05 UA de la de la Tierra y que miden más de unos 140 metros, cada uno donde está hoy, calculado con la órbita de JPL del 9 de junio de 2026. Es un nombre por su tamaño y su órbita, no una predicción." },
  app: {
    name: "Space Radar",
    bootSky: "Construyendo el cielo…",
    bootEarth: "Colocando la Tierra…",
    bootCatalogues: "Leyendo los catálogos…",
    tagline: "Todo lo que se mueve alrededor de la Tierra, donde está de verdad, ahora mismo.",
    sceneSelected: "Un mapa del espacio dibujado en posiciones reales; has seleccionado {name}: su ficha, en el panel junto al mapa, dice qué es."
  },
  compareText: {
    size: [
      "más o menos del tamaño de una tostadora",
      "más o menos del tamaño de una lavadora",
      "más o menos del tamaño de un coche",
      "más o menos del tamaño de un autobús",
      "más o menos del tamaño de una casa",
      "tan alto como un edificio de 15 plantas",
      "tan alto como un edificio de 25 plantas",
      "más o menos del tamaño de un campo de fútbol",
      "tan alto como una torre de 40 plantas",
      "más o menos del tamaño de un crucero",
      "tan alto como el edificio más alto de la Tierra",
      "más o menos del tamaño de una montaña pequeña",
      "más o menos del tamaño de una ciudad"
    ],
    magnitude: [
      "tan brillante como la Luna llena",
      "más brillante que cualquier estrella o planeta",
      "tan brillante como Venus",
      "tan brillante como las estrellas más brillantes",
      "tan brillante como una estrella corriente",
      "apenas visible desde un lugar oscuro",
      "demasiado débil para verse sin telescopio"
    ],
    speed: [
      "{n} km/h, la velocidad de una autopista",
      "{n} km/h, más o menos la velocidad de un avión de línea",
      "{n} km/h, más rápido que la bala de un rifle",
      "{n} km/h, unos {m} km cada minuto"
    ],
    driving: "a {n} km de altura, unas {h} {word} de coche si la carretera subiera en vertical",
    hour: "hora",
    hours: "horas",
    up: "a {n} km de altura",
    moon: "{ld} veces la distancia a la Luna",
    lightMinutes: "a {lt} minutos luz",
    lightHours: "a {lh} horas luz",
    compass: [
      "norte",
      "nor-noreste",
      "noreste",
      "este-noreste",
      "este",
      "este-sureste",
      "sureste",
      "sur-sureste",
      "sur",
      "sur-suroeste",
      "suroeste",
      "oeste-suroeste",
      "oeste",
      "oeste-noroeste",
      "noroeste",
      "nor-noroeste"
    ]
  },
  numberWords: ["ningún", "un", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez"],
  shell: {
    sideLabel: "Explorar",
    backTo: "Volver a {where}",
    backChevron: "‹",
    openChevron: "›",
    results: "Resultados de «{q}»",
    search: "Buscar",
    sources: "Fuentes",
    passport: "Pasaporte",
    find: "Encontrar",
    catalogue: "Catálogos",
    card: "La ficha",
    reopen: "Volver a {name}",
    close: "Cerrar {name}",
    expand: "Mostrar el panel",
    collapse: "Ocultar el panel",
    panelKey: "[",
    keyed: "{label} ({key})",
    topLabel: "Búsqueda y herramientas"
  },
  tabs: {
    label: "Dónde",
    earth: "Tierra",
    planets: "Planetas",
    stars: "Estrellas",
    tonight: "Esta noche"
  },
  rightNow: {
    title: "Ahora mismo",
    storms: "{n} tormentas en marcha; la más fuerte es {name}.",
    stormOne: "Hay una tormenta en marcha: {name}.",
    clouds: "Las nubes de hoy",
    people: "Gente en órbita",
    iss: "EEI",
    tiangong: "Tiangong",
    crewAt: "{n} en {name}"
  },
  statusLine: {
    reading: "Leyendo las fuentes",
    read: "{n} leídas en esta visita",
    readOne: "Una leída en esta visita",
    stale: "{n} desactualizadas",
    failed: "{n} no se pudieron leer",
    oldest: "la más antigua, {age}",
    open: "Abrir las fuentes",
    label: "{text}. Abrir las fuentes",
    offline: "Sin conexión: se muestran copias guardadas {age}",
    offlineNone: "Sin conexión: no hay copias guardadas en este dispositivo"
  },
  mission: {
    title: "Su misión",
    count: "{i} de {n}",
    navLabel: "Los hitos de {name}",
    prev: "Hito anterior",
    next: "Hito siguiente",
    when: "{date}, {time} UTC",
    predicted: "{when} (previsto)",
    go: "Ir a este momento",
    goTitle: "Poner el reloj en este momento y encuadrarlo",
    here: "El reloj está en este momento. «En vivo» lo devuelve al presente.",
    noteSite: "El mapa puede mostrar este lugar ese día, con la luz de ese día.",
    notePath: "El mapa guarda su trayectoria de ese día.",
    noteCruise: "No tenemos su trayectoria de ese día: {name} se dibuja sobre la línea recta hacia atrás desde donde se mide ahora, con un error de alrededor de una unidad astronómica.",
    noteNone: "El mapa no tiene la trayectoria de {name} de ese día, así que el reloj se queda donde está.",
    noteNoneWorld: "El mapa no tiene la trayectoria de {name} de ese día, así que el reloj se queda donde está. El mundo con el que se encontró sí se dibuja para cualquier fecha.",
    seeWorld: "Ver {world} ese día",
    seeWorldTitle: "Poner el reloj en ese día e ir a {world}. {name} no se dibuja allí",
    all: "Los {n} hitos",
    fewer: "Ocultar la lista",
    source: "Fechas y cifras: ",
    unknown: "Ese enlace nombra un hito que este mapa no tiene."
  },
  tripCard: {
    title: "Viajes",
    meta: "{n} paradas · {m} min",
    metaOne: "Una parada · {m} min",
    planning: "Preparando las paradas",
    starting: "Empezando…",
    cannotRun: "No se puede hacer ahora",
    offOne: "Un viaje no se puede hacer ahora",
    offMany: "{n} viajes no se pueden hacer ahora",
    offWhy: "{line}: {reason}",
    all: "Los {n} viajes",
    fewer: "Menos viajes",
    onItsOwn: "Reproducción automática",
    onItsOwnTitle: "Un viaje tras otro hasta que tomes los mandos",
    justWatch: "Solo mirar",
    reelLength: "{m} min por vuelta",
    drift: "Deriva",
    driftLength: "sin fin",
    driftTitle: "La cámara va de una cosa a la siguiente"
  },
  explore: {
    worldsTitle: "Los mundos, distancia a la Tierra ahora",
    worldsDrawn: "Planetas como puntos, más grandes que en la realidad.",
    farTitle: "Lugares lejanos",
    systemsTitle: "Sistemas estelares",
    systemsMild: "Planetas cerca de la zona habitable",
    systemsExtreme: "Sistemas extremos",
    exoRow: "Planetas de otras estrellas",
    exoShow: "mostrar",
    exoHide: "ocultar",
    exoTitle: "Marca todas las estrellas con planetas conocidos",
    lightYears: "{n} a. l.",
    au: "{n} UA"
  },
  rail: {
    label: "Herramientas",
    show: "Qué mostrar (L)",
    share: "Compartir (P)",
    more: "Más herramientas",
    moreLabel: "Más",
    menuShare: "Compartir",
    menuHide: "Ocultar los paneles",
    menuGitHub: "Código en GitHub",
    blog: "Blog",
    blogHref: "https://blog.spaceradar.ai/",
    wiki: "Ayuda y wiki",
    wikiHref: "https://wiki.spaceradar.ai/",
    tree: "Árbol de Navidad espacial",
    treeHref: "https://tree.spaceradar.ai/es/",
    plans: "Mira lo que añade Pro",
    plansHref: "https://account.spaceradar.ai/es/plan/",
    models: "Modelos",
    modelsHref: "https://models.spaceradar.ai/",
    video: "Vídeo",
    videoHref: "https://video.spaceradar.ai/",
    tour: "Hacer el recorrido",
    menuTour: "Hacer el recorrido",
    language: "Idioma"
  },
  timePill: {
    label: "Hora",
    when: "{date} {time} UTC",
    live: "EN VIVO · {when}",
    held: "{when} · detenido",
    away: "{when} · {off}",
    short: {
      lessThanAMinute: "<1 min",
      minutes: "{n} min",
      hours: "{n} h",
      days: "{n} d",
      months: "{n} meses",
      years: "{n} años",
      inFuture: "+{d}",
      ago: "−{d}",
    },
    unknown: "Hora desconocida",
    prev: "‹",
    next: "›",
    prevTitle: "Atrás en el tiempo",
    nextTitle: "Adelante en el tiempo",
    backToLive: "En vivo",
    backToLiveTitle: "Volver a la hora real, ahora",
    rate: "{n}×",
    rateTitle: "Velocidad {n}×. Pulsa para {next}×",
    hold: "Clic para detener el tiempo, arrastra para moverte",
    run: "Clic para que corra el tiempo, arrastra para moverte",
    localTitle: "Tu hora: {time}, {zone}. {hold}",
    readLabel: "{text}. {hold}",
    units: {
      minute: "1 min",
      hour: "1 h",
      day: "1 día",
      event: "Hito"
    },
    unitWords: {
      minute: "un minuto",
      hour: "una hora",
      day: "un día",
      event: "un hito"
    },
    prevEvent: "El hito anterior",
    nextEvent: "El hito siguiente",
    noEventBack: "No hay ningún hito anterior en la línea de tiempo.",
    noEventOn: "No hay ningún hito posterior en la línea de tiempo.",
    moonMark: "Fase lunar: {phase}, {date}",
    sunMark: "{what} donde estás, {date}",
    sunMarkGuess: "{what} en el lugar que hemos supuesto para ti, {date}",
    sunWords: {
      sunrise: "Amanecer",
      sunset: "Atardecer"
    },
    unitTitle: "Pasos de {unit}. Pulsa para {next}",
    tapeLabel: "Línea de tiempo. Arrástrala o usa las teclas de flecha",
    tapeTitle: "Arrastra para moverte por el tiempo",
    now: "ahora",
    nowTitle: "Volver a ahora",
    rough: "aproximado",
    roughTitle: "Pasada una semana desde ahora, el lugar de un satélite en su órbita es aproximado",
    roughSay: "Lejos de ahora, el lugar de un satélite es aproximado.",
    worlds: "Las posiciones de los planetas y las lunas siguen siendo exactas durante siglos.",
    markTitle: "{what}. Pulsa para ir allí",
    endTitle: "La línea de tiempo termina aquí: un mes atrás, un año adelante"
  },
  punctuation: {
    comma: ", ",
    dot: ".",
    separator: " · ",
    listJoin: ", ",
    dash: " — ",
    colon: ": ",
    ellipsis: "…",
    sentenceJoin: ". "
  },
  worlds: {
    sun: "el Sol",
    mercury: "Mercurio",
    venus: "Venus",
    earth: "la Tierra",
    moon: "la Luna",
    mars: "Marte",
    jupiter: "Júpiter",
    saturn: "Saturno",
    uranus: "Urano",
    neptune: "Neptuno",
    pluto: "Plutón",
    io: "Ío",
    europa: "Europa",
    ganymede: "Ganímedes",
    callisto: "Calisto",
    phobos: "Fobos",
    deimos: "Deimos",
    enceladus: "Encélado",
    titan: "Titán",
    triton: "Tritón",
    charon: "Caronte"
  },
  worldFacts: {
    cite: {
      pluto: "posición calculada con Astronomy Engine (Don Cross, licencia MIT), que sigue a Plutón bajo la atracción del Sol y de los planetas gigantes; radio de la ficha de Plutón en Wikipedia, qué es según NASA Science, su color y cómo verlo según Wikipedia, todo consultado el 2026-09-22",
      io: "posición calculada con Astronomy Engine (Don Cross, licencia MIT): Júpiter, más la teoría L1.2 de sus lunas (Lainey, Duriez y Vienne); radio de la hoja de datos de los satélites jovianos de la NASA, qué es según NASA Science, su color y cómo verlo según Wikipedia, todo consultado el 2026-09-22",
      europa: "posición calculada con Astronomy Engine (Don Cross, licencia MIT): Júpiter, más la teoría L1.2 de sus lunas (Lainey, Duriez y Vienne); radio de la hoja de datos de los satélites jovianos de la NASA, qué es según NASA Science, su color y cómo verlo según Wikipedia, todo consultado el 2026-09-22",
      ganymede: "posición calculada con Astronomy Engine (Don Cross, licencia MIT): Júpiter, más la teoría L1.2 de sus lunas (Lainey, Duriez y Vienne); radio de la hoja de datos de los satélites jovianos de la NASA, qué es según NASA Science, su color y cómo verlo según Wikipedia, todo consultado el 2026-09-22",
      callisto: "posición calculada con Astronomy Engine (Don Cross, licencia MIT): Júpiter, más la teoría L1.2 de sus lunas (Lainey, Duriez y Vienne); radio de la hoja de datos de los satélites jovianos de la NASA, qué es según NASA Science, su color y cómo verlo según Wikipedia, todo consultado el 2026-09-22",
      phobos: "posición: Marte según Astronomy Engine (Don Cross, licencia MIT), más una órbita ajustada a JPL Horizons y comprobada con ella con una diferencia de hasta 6 km entre 2000 y 2050; radio de los parámetros físicos de satélites del JPL, brillo de la hoja de datos de Marte de la NASA, qué es y su color según NASA Science, todo consultado el 2026-09-22",
      deimos: "posición: Marte según Astronomy Engine (Don Cross, licencia MIT), más una órbita ajustada a JPL Horizons y comprobada con ella con una diferencia de hasta 120 km entre 2000 y 2050; radio de los parámetros físicos de satélites del JPL, brillo de la hoja de datos de Marte de la NASA, qué es y su color según NASA Science, todo consultado el 2026-09-22",
      enceladus: "posición: Saturno según Astronomy Engine (Don Cross, licencia MIT), más una órbita ajustada a JPL Horizons y comprobada con ella con una diferencia de hasta 1 480 km entre 2000 y 2050; radio de los parámetros físicos de satélites del JPL, qué es y su color según NASA Science, cómo verlo según Wikipedia, todo consultado el 2026-09-22",
      titan: "posición: Saturno según Astronomy Engine (Don Cross, licencia MIT), más una órbita ajustada a JPL Horizons y comprobada con ella con una diferencia de hasta 840 km entre 2000 y 2050; radio de los parámetros físicos de satélites del JPL, qué es según NASA Science, el aterrizaje de Huygens, su color y cómo verlo según Wikipedia, todo consultado el 2026-09-22",
      triton: "posición: Neptuno según Astronomy Engine (Don Cross, licencia MIT), más una órbita ajustada a JPL Horizons y comprobada con ella con una diferencia de hasta 10 km entre 2000 y 2050; radio de los parámetros físicos de satélites del JPL, qué es según NASA Science, su color y brillo según Wikipedia, todo consultado el 2026-09-22",
      charon: "posición: Plutón según Astronomy Engine (Don Cross, licencia MIT), más una órbita ajustada a JPL Horizons y comprobada con ella con una diferencia de hasta 1 km entre 2000 y 2050; radio de los parámetros físicos de satélites del JPL, brillo de la hoja de datos de Plutón de la NASA, qué es y su color según NASA Science, todo consultado el 2026-09-22",
      mimas: "posición: Saturno según Astronomy Engine (Don Cross, licencia MIT), más una órbita ajustada a JPL Horizons y comprobada con ella con una diferencia de hasta 700 km entre 2000 y 2050; radio de los parámetros físicos de satélites del JPL, albedo de la hoja de datos de los satélites de Saturno de la NASA, qué es y su color según NASA Science, brillo según Wikipedia, todo consultado el 2026-09-22",
      tethys: "posición: Saturno según Astronomy Engine (Don Cross, licencia MIT), más una órbita ajustada a JPL Horizons y comprobada con ella con una diferencia de hasta 120 km entre 2000 y 2050; radio de los parámetros físicos de satélites del JPL, albedo de la hoja de datos de los satélites de Saturno de la NASA, qué es según NASA Science, su color y brillo según Wikipedia, todo consultado el 2026-09-22",
      dione: "posición: Saturno según Astronomy Engine (Don Cross, licencia MIT), más una órbita ajustada a JPL Horizons y comprobada con ella con una diferencia de hasta 240 km entre 2000 y 2050; radio de los parámetros físicos de satélites del JPL, albedo de la hoja de datos de los satélites de Saturno de la NASA, su color según NASA Science, qué es y su brillo según Wikipedia, todo consultado el 2026-09-22",
      rhea: "posición: Saturno según Astronomy Engine (Don Cross, licencia MIT), más una órbita ajustada a JPL Horizons y comprobada con ella con una diferencia de hasta 200 km entre 2000 y 2050; radio de los parámetros físicos de satélites del JPL, albedo de la hoja de datos de los satélites de Saturno de la NASA, qué es y su color según NASA Science, brillo según Wikipedia, todo consultado el 2026-09-22",
      iapetus: "posición: Saturno según Astronomy Engine (Don Cross, licencia MIT), más una órbita ajustada a JPL Horizons y comprobada con ella con una diferencia de hasta 6 800 km entre 2000 y 2050, es decir, el 0.19 por ciento de su órbita; radio de los parámetros físicos de satélites del JPL, los dos albedos de la hoja de datos de los satélites de Saturno de la NASA, qué es y su color según NASA Science, brillo según Wikipedia, todo consultado el 2026-09-22",
      miranda: "posición: Urano según Astronomy Engine (Don Cross, licencia MIT), más una órbita ajustada a JPL Horizons y comprobada con ella con una diferencia de hasta 120 km entre 2000 y 2050; radio de los parámetros físicos de satélites del JPL, albedo de la hoja de datos de los satélites de Urano de la NASA, qué es según NASA Science, su color y brillo según Wikipedia, todo consultado el 2026-09-22",
      ariel: "posición: Urano según Astronomy Engine (Don Cross, licencia MIT), más una órbita ajustada a JPL Horizons y comprobada con ella con una diferencia de hasta 120 km entre 2000 y 2050; radio de los parámetros físicos de satélites del JPL, albedo de la hoja de datos de los satélites de Urano de la NASA, qué es y su color según NASA Science, brillo según Wikipedia, todo consultado el 2026-09-22",
      umbriel: "posición: Urano según Astronomy Engine (Don Cross, licencia MIT), más una órbita ajustada a JPL Horizons y comprobada con ella con una diferencia de hasta 410 km entre 2000 y 2050; radio de los parámetros físicos de satélites del JPL, albedo de la hoja de datos de los satélites de Urano de la NASA, qué es según NASA Science, su color y brillo según Wikipedia, todo consultado el 2026-09-22",
      titania: "posición: Urano según Astronomy Engine (Don Cross, licencia MIT), más una órbita ajustada a JPL Horizons y comprobada con ella con una diferencia de hasta 1 000 km entre 2000 y 2050; radio de los parámetros físicos de satélites del JPL, albedo de la hoja de datos de los satélites de Urano de la NASA, qué es y su color según NASA Science, brillo según Wikipedia, todo consultado el 2026-09-22",
      oberon: "posición: Urano según Astronomy Engine (Don Cross, licencia MIT), más una órbita ajustada a JPL Horizons y comprobada con ella con una diferencia de hasta 1 230 km entre 2000 y 2050; radio de los parámetros físicos de satélites del JPL, albedo de la hoja de datos de los satélites de Urano de la NASA, qué es según NASA Science, su color y brillo según Wikipedia, todo consultado el 2026-09-22"
    }
  },
  worldView: {
    withParent: "{parent} se dibuja {n} veces más ancho en el cielo de lo que se ve, para que puedas encontrarlo, y {name} se dibuja a su alrededor a la misma escala: su distancia a {parent} se ensancha en la misma proporción.",
    withParentFloor: "{name} se dibuja todavía más grande; si no, no se vería.",
    crowded: "{name} no se dibuja con ese tamaño: {near} está a solo {deg} grados en este cielo y un disco de ese tamaño lo taparía."
  },
  stars: {
    unnamed: "Una estrella sin nombre (HYG {n})"
  },
  systems: {
    mercuryRing: "La órbita de Mercurio, como escala"
  },
  ladder: {
    title: "A qué distancia",
    rowName: "{label}, {distance}",
    rowNameLoading: "{label}, cargando todavía",
    weShowTitle: "Lo que este mapa dibuja de lo que se conoce",
    weShowRow: "{n} {what} — de {of}",
    edge: "El borde del mapa",
    edgeHow: "volar hasta allí",
    edgeTitle: "Un solo vuelo desde aquí hasta el borde de lo que dibuja este mapa",
    home: "La Tierra",
    homeHow: "volver a casa",
    homeTitle: "Un solo vuelo desde aquí de vuelta a la Tierra",
    flightOff: "Desde aquí no: ve antes a Tierra, Planetas o Estrellas"
  },
  sceneNote: {
    refused: "No se pudieron leer los satélites.",
    refusedTitle: "No se pudo leer CelesTrak, que publica las órbitas, desde esta conexión. La Luna, los planetas, las estrellas y los viajes que no necesitan satélites siguen funcionando.",
    why: "Fuentes",
    close: "×",
    closeTitle: "Cerrar esta nota"
  },
  link: {
    unknownVersion: "Enlace de un mapa más nuevo. Se muestra la vista inicial.",
    unknownTrip: "Ese viaje ya no está en el mapa. Se muestra la vista inicial.",
    unknownAt: "Ese objeto no está en el mapa; se muestra la vista inicial.",
    finding: "Buscando ese objeto mientras carga su catálogo…",
    notLoaded: "Su catálogo no cargó a tiempo. Prueba el enlace otra vez.",
    tOutOfRange: "Fecha fuera de 1700 a 2200. Se muestra la más cercana.",
    unknownStage: "No se puede centrar ahí. Se muestra la vista inicial."
  },
  share: {
    link: "Compartir",
    linkTitle: "Compartir esta vista: la postal, el enlace y unas líneas sobre ella",
    title: "Compartir",
    close: "Cerrar",
    pictureAlt: "La postal: esta vista dibujada de nuevo a tamaño de impresión, con su pie de foto",
    drawing: "Dibujando la postal…",
    noPicture: "No se pudo dibujar la postal en este momento.",
    withTag: "Etiqueta en la selección",
    safe: "Vista apta para uso comercial",
    safeNote: "Omite las capas no autorizadas para uso comercial",
    linkLabel: "Enlace",
    copyLink: "Copiar el enlace",
    textLabel: "Texto",
    lookingUp: "Buscándolo en Wikipedia…",
    wikiSource: "El artículo de Wikipedia que se cita",
    noWiki: "Sin texto de Wikipedia: publicación más corta.",
    attribution: "De Wikipedia, CC BY-SA 4.0",
    native: "Compartir…",
    nativeTitle: "El menú de compartir de tu propio dispositivo, con la postal donde admita una imagen",
    nativeFailed: "No se abrió «Compartir»; copia o descarga",
    copy: "Copiar el texto",
    copyTitle: "Copiar el texto y el enlace, listos para pegar en una publicación",
    copied: "Texto y enlace copiados",
    linkCopied: "Enlace copiado",
    copyRefused: "No se pudo copiar; el texto queda seleccionado",
    jpeg: "Descargar JPEG",
    jpegTitle: "Guardar la postal como imagen JPEG, de 6 por 4 pulgadas a 300 puntos por pulgada",
    pdf: "Descargar PDF",
    pdfTitle: "Guardar la postal como PDF de una página, de 6 por 4 pulgadas, para imprimir",
    email: "Correo",
    emailTitle: "Escribir un correo con el texto y el enlace",
    emailNote: "Sin imagen por correo: «Compartir…» o descarga.",
    networksLabel: "Publicar en",
    networkTitle: "Abrir {network} con esta publicación, en una pestaña nueva",
    networkLabel: "Publicar en {network}",
    networks: {
      x: "X",
      facebook: "Facebook",
      linkedin: "LinkedIn",
      whatsapp: "WhatsApp",
      telegram: "Telegram",
      reddit: "Reddit"
    },
    subject: "{name}, en Space Radar",
    failed: "No se pudo abrir el menú de compartir en este momento",
    mark: "spaceradar.ai",
    photo: "Modo foto",
    photoTitle: "Componer una imagen: todo oculto, un marco y un pie de foto",
    embed: "Insertar",
    embedTitle: "Copiar el código que inserta esta vista en vivo en una página web",
    embedCopied: "Código de inserción copiado",
    embedRefused: "No se permitió copiar en este momento",
    embedFrameTitle: "{name}, en vivo en Space Radar",
    textRow: "Texto de la publicación"
  },
  embed: {
    open: "Abrir en Space Radar",
    openTitle: "Abrir esta vista en el mapa completo, en una pestaña nueva",
    barLabel: "Space Radar, insertado",
    stationUnread: "Se muestra la Tierra: no se pudo leer la posición de la estación"
  },
  density: {
    panelTitle: "Densidad",
    regular: "Normal",
    compact: "Compacta",
    auto: "Automática",
    autoCompact: "Compacta ahora, porque esta ventana es baja.",
    autoRegular: "Normal ahora; Compacta con ventana de 800 px de alto o menos"
  },
  nextList: {
    justHappened: "Acaba de ocurrir",
    justHappenedTitle: "Lanzamientos y reentradas de los últimos siete días",
    calendar: "Calendario",
    calendarTitle: "Añadir «{title}» a tu calendario: descarga un archivo .ics",
    calendarSaved: "Guardado: {file}",
    calendarFailed: "No se pudo crear el archivo de calendario",
    sameName: "{name} ({id})",
    title: "Próximamente",
    showAll: "Mostrar los {n}",
    showFewer: "Mostrar menos",
    now: "más o menos ahora",
    inMinutes: "en {n} minutos",
    inHours: "en {n} horas",
    todayAt: "hoy a las {time}",
    tomorrowAt: "mañana a las {time}",
    launch: "{name} despega {when}",
    launchRough: "{name} despega {when}, más o menos: la fecha aún no está fijada",
    approach: "{name} pasa junto a la Tierra {when}, a {ld} veces la distancia de la Luna",
    approachNoDistance: "{name}: paso cercano {when}",
    sizeM: "Mide {n} m de ancho",
    sizeKm: "Mide {n} km de ancho",
    sizeRangeM: "Entre {lo} y {hi} m de ancho, estimado por su brillo",
    sizeRangeKm: "Entre {lo} y {hi} km de ancho, estimado por su brillo",
    sizeMixed: "Entre {lo} m y {hi} km de ancho, estimado por su brillo",
    perihelion: "{name} pasa por su punto más cercano al Sol {when}",
    pass: "{name} pasa sobre ti {when}",
    train: "Un tren de {n} satélites pasa sobre ti {when}",
    aurora: "NOAA prevé {word} a partir de {when} (Kp {kp})",
    auroraNow: "Hay una tormenta geomagnética en marcha: {word} (Kp {kp})",
    shower: "La lluvia de meteoros {name} alcanza su máximo hacia el {date}, con hasta {zhr} por hora bajo un cielo oscuro",
    showerMoon: "La lluvia de meteoros {name} alcanza su máximo hacia el {date}, con hasta {zhr} por hora bajo un cielo oscuro, y esa noche la Luna estará iluminada al {pct}%",
    showerNoMoon: "La lluvia de meteoros {name} alcanza su máximo hacia el {date}, con hasta {zhr} por hora bajo un cielo oscuro, y la Luna estará casi nueva",
    radiantHigh: "Desde donde estás, su radiante está más alto hacia las {time}",
    radiantLow: "Desde donde estás, su radiante se queda bajo toda la noche, así que cuenta con muchos menos",
    radiantNeverUp: "Desde donde estás, su radiante se queda bajo el horizonte esa noche",
    eclipseKinds: {
      total: "total",
      annular: "anular",
      partial: "parcial",
      hybrid: "híbrido",
      penumbral: "penumbral"
    },
    solarEclipseTitle: "Eclipse solar {kind}",
    lunarEclipseTitle: "Eclipse lunar {kind}",
    solarEclipse: "Eclipse solar {kind} el {date}: la sombra de la Luna cae con más fuerza {where}",
    solarEclipseGrazing: "Eclipse solar {kind} el {date}, visible solo desde el extremo norte o el extremo sur",
    lunarEclipse: "Eclipse lunar {kind} el {date}, con la Luna en la sombra de la Tierra para todos los que pueden verla",
    lunarEclipsePenumbral: "Eclipse lunar {kind} el {date}: la Luna solo se atenúa un poco, en la penumbra de la Tierra",
    seasonTitles: {
      march: "Equinoccio de marzo",
      june: "Solsticio de junio",
      september: "Equinoccio de septiembre",
      december: "Solsticio de diciembre"
    },
    seasons: {
      march: "Equinoccio de marzo el {date}: el día y la noche duran casi lo mismo en todas partes",
      june: "Solsticio de junio el {date}: el día más largo en el norte y el más corto en el sur",
      september: "Equinoccio de septiembre el {date}: el día y la noche duran casi lo mismo en todas partes",
      december: "Solsticio de diciembre el {date}: el día más largo en el sur y el más corto en el norte"
    },
    solstice: "{title} el {date}",
    equinox: "{title} el {date}",
    eclipseNear: "cerca de {city}",
    eclipseFrom: "a unos {km} km de {city}",
    eclipseLocal: "Desde tu lugar: de {begin} a {end}, máximo a las {peak} con el {pct}% del Sol cubierto",
    eclipseLocalTotal: "Desde tu lugar: de {begin} a {end}, totalidad a las {peak}",
    eclipseNotVisible: "No se ve desde donde estás",
    eclipseBelowHorizon: "Desde donde estás, el Sol está bajo el horizonte mientras ocurre",
    classOf: {
      launch: "Un plan: la hora a la que apunta quien realiza el lanzamiento, que puede cambiar",
      approach: "Calculado por el JPL de la NASA a partir de la órbita medida del asteroide",
      perihelion: "Calculado a partir de la órbita publicada del cometa",
      shower: "La fecha habitual de cada año; el máximo varía en torno a un día",
      aurora: "Pronóstico de NOAA, de tres en tres horas",
      auroraNow: "Medido por NOAA en las últimas horas",
      pass: "Calculado aquí a partir de elementos orbitales medidos {age}",
      passNoAge: "Calculado aquí a partir de elementos orbitales",
      eclipse: "Calculado aquí al minuto a partir del movimiento del Sol y de la Luna",
      season: "Calculado aquí al minuto a partir de dónde está el Sol",
      conjunction: "Calculado aquí para tu lugar, en su máximo acercamiento mientras ambos están sobre el horizonte en la oscuridad"
    },
    row: {
      conjunctionTitle: "{a} y {b}",
      conjunction: "{when} · separados {sep}°, {height}, hacia el {dir}",
      conjunctionValue: "{sep}°",
      low: "cerca del horizonte",
      mid: "a media altura",
      high: "alto en el cielo",
      launch: "Despega {when} · previsto",
      launchRough: "Más o menos {when} · fecha sin fijar",
      approach: "Paso cercano {when}",
      approachValue: "{ld}× la Luna",
      approachSized: "Paso cercano {when} · {size}",
      sizeM: "{n} m",
      sizeKm: "{n} km",
      sizeRangeM: "unos {lo} a {hi} m",
      sizeRangeKm: "unos {lo} a {hi} km",
      perihelion: "Lo más cerca del Sol {when}",
      pass: "Pasa sobre ti {when}",
      trainTitle: "Tren de {n} Starlink",
      auroraTitle: "Pronóstico de auroras",
      auroraNowTitle: "Tormenta geomagnética ahora",
      aurora: "Pronóstico de NOAA desde {when}",
      auroraNow: "Medido por NOAA en las últimas horas",
      kp: "Kp {kp}",
      showerTitle: "Meteoros {name}",
      shower: "Máx. {date} · hasta {zhr}/h",
      eclipse: "{date} · calculado al minuto",
      eclipseHere: "{date} · desde aquí, de {begin} a {end}",
      eclipseNotHere: "{date} · no se ve desde aquí"
    },
    none: "Nada próximo en lo que se ha cargado.",
    notLoaded: "Sin cargar, y por eso sin listar: {layers}."
  },
  groundTrack: {
    tick: "+{n} min",
    label: "Seguirlo",
    rideAlong: "Acompañarlo",
    rideAlongTitle: "Pone la cámara justo detrás, mirando hacia delante a lo largo de su trayectoria. Arrastra para parar.",
    lookBeside: "Mirar desde un lado",
    showTrack: "Dibujar su traza sobre la Tierra",
    hideTrack: "Ocultar su traza sobre la Tierra",
    highNote: "A esta altura no se dibuja por sí sola su traza sobre la Tierra: apenas se mueve.",
    trackNote: "La línea del globo es el suelo que tiene debajo: 45 minutos atrás (a trazos) y 90 por delante, con una marca cada 5 minutos."
  },
  spaceWeather: {
    level: "Kp {kp}, {word}",
    levelWithScale: "Kp {kp}, {word} ({scale})",
    measured: "Clima espacial: {level} — medido {age}, {via}.",
    forecastOnly: "Clima espacial: {level} — un pronóstico, no una medición; {via}.",
    stale: "Esa lectura es más antigua de lo que NOAA promete; tómala como una estimación.",
    stormComing: "NOAA prevé que suba a Kp {kp}.",
    couldNotLook: "Clima espacial: no se pudo consultar — {why}",
    couldNotLook0: "Clima espacial: no se pudo consultar.",
    justNow: "ahora mismo",
    currentBin: "para el periodo actual de tres horas",
    aMinuteAgo: "hace un minuto",
    minutesAgo: "hace {n} minutos",
    anHourAgo: "hace una hora",
    hoursAgo: "hace {n} horas",
    aDayAgo: "hace un día",
    daysAgo: "hace {n} días",
    ageUnknown: "en un momento que NOAA no indicó",
    viaLive: "NOAA SWPC, leído en vivo",
    viaSnapshot: "NOAA SWPC, de nuestra copia",
    words: {
      unknown: "sin lectura",
      quiet: "calma",
      unsettled: "inestabilidad",
      active: "actividad",
      minorStorm: "una tormenta menor: auroras posibles en el extremo norte y el extremo sur",
      moderateStorm: "una tormenta moderada: auroras probables en latitudes altas",
      strongStorm: "una tormenta fuerte: auroras lejos de los polos y satélites desviados de su rumbo",
      severeStorm: "una tormenta severa",
      extremeStorm: "una tormenta extrema"
    }
  },
  chooser: {
    label: "Lo que hay bajo tu dedo",
    hint: "{n} aquí. Toca uno, o toca el cielo para cerrar."
  },
  card: {
    photoCredit: "{credit} · {licence}",
    close: "Cerrar",
    closeTitle: "Cerrar esta ficha (Escape)",
    it: "Esto",
    articles: ["El", "el"],
    leadVerbs: ["es", "fue"],
    makeCentre: "Hacer de {name} el centro del mapa",
    isCentre: "Este es el centro del mapa",
    centreShort: "Centrar el mapa aquí",
    ownPage: "Su propia página",
    ownPageTitle: "Una página propia a la que puedes enlazar, en una pestaña nueva",
    isCentreShort: "Centrado aquí",
    comparisonsLabel: "Para hacerte una idea",
    rightNowLabel: "Ahora mismo",
    seeItLabel: "Verlo desde aquí",
    actionsLabel: "Lo que puedes hacer",
    unknownName: "Objeto sin nombre",
    unknownKind: "{name} está en el mapa, pero no sabemos qué tipo de objeto es",
    rows: {
      altitude: "Altura sobre el suelo",
      speed: "Velocidad",
      groundPoint: "Sobrevolando",
      below: "Debajo ahora",
      fromYou: "Distancia a ti",
      fromGuess: "Distancia a {place}, lo que suponemos que es tu lugar",
      distanceFromEarth: "Distancia a la Tierra",
      distanceFromSun: "Distancia al Sol",
      distanceToCentre: "Distancia hasta su centro",
      lightLeft: "Su luz partió",
      sunlight: "Ahora mismo está",
      hostStar: "Su estrella",
      across: "Ancho",
      mass: "Masa",
      spin: "Una vuelta tarda",
      source: "Leído de",
      whySource: "Por qué se conoce, leído de",
      widthSource: "Ancho leído de",
      distanceNote: "Más o menos esa distancia",
      objectType: "Qué es",
      constellation: "Constelación",
      constellationCentre: "Su centro está en la constelación",
      distanceRange: "Distancia, mejores estimaciones",
      planetRadius: "Ancho, en Tierras",
      planetMass: "Masa, en Tierras",
      yearLength: "Un año allí",
      found: "Descubierto",
      catalogueCopy: "Copia del catálogo",
      spectralType: "Tipo de estrella",
      brightness: "Brillo aparente",
      luminosity: "Luz visible que emite",
      starWidth: "Ancho",
      catalogue: "Catálogo",
      lightTime: "Tiempo de radio en cada sentido",
      nextPass: "Próximo paso sobre ti",
      crew: "Personas a bordo",
      operator: "Operado por",
      launched: "Lanzado",
      ended: "Terminó",
      pathEnds: "Su trayectoria termina",
      pathBegins: "Su trayectoria empieza",
      period: "Una vuelta tarda",
      location: "Dónde está",
      onWorld: "Sobre",
      orbiting: "En órbita alrededor de",
      heightAbove: "Altura sobre {world}",
      closestApproach: "Lo más cerca de la Tierra",
      moons: "Lunas",
      perihelion: "Lo más cerca del Sol",
      magnitude: "Brillo",
      phase: "Fase",
      liftoff: "Despegue",
      pad: "Desde",
      destination: "Rumbo a",
      whereabouts: "Dónde está",
      lastSeen: "Último dato conocido",
      stormNow: "En el último aviso",
      stormWind: "Viento más fuerte en su trayectoria",
      stormAdvisory: "Último aviso",
      stormCentre: "Su centro",
      stormAgency: "Aviso de",
      stormAlert: "Nivel de alerta de GDACS"
    },
    values: {
      km: "{n} km",
      kmh: "{n} km/h",
      belowBorder: "cerca de la frontera entre {a} y {b}",
      belowLand: "tierra firme",
      belowWater: "mar abierto",
      stormWind: "{n} km/h, incluida la previsión",
      stormWindCategory: "{n} km/h, categoría {cat}, incluida la previsión",
      stormAdvisory: "{time} UTC, {ago}",
      stormAdvisoryDated: "{date}, {time} UTC, {ago}",
      stormStatus: {
        hurricane: "intensidad de huracán",
        typhoon: "intensidad de tifón",
        cyclone: "intensidad de ciclón",
        storm: "tormenta tropical",
        depression: "depresión tropical"
      },
      stormAlert: {
        green: "verde",
        orange: "naranja",
        red: "rojo"
      },
      launchedAgo: "hace {n} días, el {date}",
      au: "{n} UA",
      lightYears: "{n} años luz",
      inSunlight: "a la luz del Sol",
      inShadow: "en la sombra de la Tierra",
      yearsAgo: "hace {n} años",
      monthsAgo: "hace {n} meses",
      suns: "{n} veces el Sol",
      sunsWide: "{n} veces el Sol, estimado",
      sunsWideMeasured: "{n} veces el Sol, medido",
      earths: "{n} veces la Tierra",
      earthsWide: "{n}× el ancho de la Tierra",
      lightYearsAbout: "unos {n} años luz",
      magnitudeVaries: "magnitud de unos {n}, variable",
      magnitudeSpread: "magnitud {n}, repartida en {deg}° de cielo",
      lightYearsRange: "de {lo} a {hi} años luz",
      kmRange: "de {lo} a {hi} km",
      noMoonsKnown: "ninguna conocida",
      sunsRange: "de {lo} a {hi} veces el Sol",
      millionSuns: "{n} millones de Soles",
      billionSuns: "{n} mil millones de Soles",
      milliseconds: "{n} milisegundos",
      billionYearsAgo: "hace {n} mil millones de años",
      millionYearsAgo: "hace {n} millones de años",
      days: "{n} días",
      hours: "{n} h",
      yearByMethod: "{year}, {method}",
      asOf: "a fecha de {date}",
      magnitude: "magnitud {n}",
      lunar: "{n} veces la distancia a la Luna",
      minutes: "{n} min",
      seconds: "{n} s",
      degrees: "{n}°",
      people: "{n}",
      latLon: "{lat}, {lon}",
      latLonOn: "{lat}, {lon} en {world}",
      north: "{n}° N",
      south: "{n}° S",
      east: "{n}° E",
      west: "{n}° O"
    },
    couldNotLook: "No se pudo calcular",
    nobodyKnows: "Nadie lo sabe",
    wouldNeed: "Haría falta {wouldNeed}.",
    endedLine: "Su misión terminó el {date}. Sus hitos, más abajo, te llevan de vuelta a ella.",
    lastOrbitLine: "La misión terminó el {date}. El mapa dibuja su última órbita conocida, así que el lugar es aproximado.",
    lastOrbitUnknownLine: "La misión terminó el {date}. El mapa dibuja su última órbita seguida; dónde está en ella no se sabe.",
    pathEndedLine: "La trayectoria que guarda el JPL termina el {date}. Sus hitos, más abajo, te llevan de vuelta a ella.",
    pathBeginsLine: "La trayectoria que guarda el JPL empieza el {date}. Sus hitos, más abajo, te llevan de vuelta a ella.",
    elementsOutLine: "Sin posición para esta fecha: su órbita solo se conoce hasta cerca de un mes antes o después del {date}.",
    notLaunchedLine: "Sin posición para esta fecha: se lanzó en {year}.",
    actions: {
      flyTo: "Ir allí",
      flyToTitle: "Mover la cámara a este objeto",
      flyEnded: "Terminó el {date}. Elige un hito de su misión para ir allí",
      flyPathEnded: "Su trayectoria termina el {date}. Elige un hito de su misión para ir allí",
      flyPathBegins: "Su trayectoria empieza el {date}. Elige un hito de su misión para ir allí",
      flyNowhere: "Este objeto no tiene posición en este momento",
      seeFromHere: "Verlo desde aquí",
      seeFromHereTitle: "Mirar hacia arriba desde tu propio lugar de la Tierra",
      follow: "Seguir",
      followTitle: "Volar hasta él y mantenerlo en el centro de la vista",
      ride: "Acompañarlo",
      rideShort: "Acompañar",
      seeShort: "Verlo",
      postcard: "Postal",
      share: "Compartir"
    },
    micro: "{klass} · {regime}",
    microKlass: {
      planet: "Planeta",
      moon: "Luna",
      dwarf: "Planeta enano",
      ourStar: "Estrella",
      exoplanet: "Exoplaneta"
    },
    regime: {
      leo: "Órbita terrestre baja",
      meo: "Órbita terrestre media",
      geo: "Órbita geoestacionaria",
      heo: "Órbita terrestre alta",
      inner: "Sistema solar interior",
      outer: "Sistema solar exterior",
      belt: "Cinturón de asteroides",
      beyondNeptune: "Más allá de Neptuno",
      round: "Alrededor de {world}",
      passing: "Pasando por {world}",
      inCon: "En {con}",
      onWorld: "En {world}",
      centre: "Centro del sistema solar",
      nearby: "Entre los más cercanos"
    },
    hero: {
      label: "En tres números",
      missing: "—",
      million: "millones de {u}",
      billion: "mil millones de {u}",
      captions: {
        altitude: "{u} de altura",
        away: "a {u}",
        toCentre: "{u} hasta su centro",
        speed: "{u}",
        period: "{u} por vuelta",
        distanceFromSun: "{u} del Sol",
        distanceFromEarth: "{u} de la Tierra",
        lightTime: "{u} en cada sentido",
        spin: "{u} para girar una vez",
        yearLength: "{u} para dar la vuelta al Sol",
        brightness: "magnitud",
        spectralType: "clase de estrella",
        across: "{u} de ancho",
        lightLeft: "a {u}",
        launched: "días en el espacio",
        fromYou: "a {u} de ti",
        heightAbove: "{u} de altura",
        yearLong: "{u} para dar la vuelta al Sol, {y} años terrestres",
        lightFromSun: "{u} para que su luz nos llegue",
        planetRadius: "{u} de ancho",
        planetMass: "{u} de masa",
        mass: "masa en {u}",
        other: "{u}"
      },
      starClass: {
        line: "{size} {temp}",
        temp: { O: "azul", B: "azul-blanquecina", A: "blanca", F: "blanco-amarillenta", G: "amarilla", K: "naranja", M: "roja" },
        size: { V: "estrella de media vida", IV: "subgigante", III: "gigante", II: "gigante brillante", I: "supergigante", VI: "subenana", none: "estrella" },
        brownDwarf: "enana marrón",
        whiteDwarf: "enana blanca",
      },
      units: {
        minutes: "min",
        hours: "h",
        days: "días",
        seconds: "s",
        milliseconds: "ms",
        "astronomical units": "UA",
        "light-years": "a. l.",
        "years ago": "a. l.",
        "million years ago": "millones de a. l.",
        "billion years ago": "miles de millones de a. l.",
        "months ago": "meses luz"
      }
    },
    sections: {
      label: "Más sobre él",
      see: "Cuándo puedes verlo",
      path: "Su trayectoria",
      aboard: "Quién está a bordo",
      ridingOn: "Sobre qué viaja",
      about: "Sobre él",
      sources: "Fuentes de este registro",
      placeGuessed: "lugar supuesto",
      needsPlace: "necesita tu lugar",
      passAt: "{time} UTC"
    }
  },
  sun: {
    spots: "Se dibujan {n} grupos de manchas solares, de la lista de NOAA del {date}: cada uno como una mancha redonda en el lugar y con el tamaño comunicados, desplazada desde entonces por el giro del Sol.",
    spotsOne: "Se dibuja un grupo de manchas solares, de la lista de NOAA del {date}: como una mancha redonda en el lugar y con el tamaño comunicados, desplazada desde entonces por el giro del Sol.",
    spotsPaired: "Se dibujan {n} grupos de manchas solares, de la lista de NOAA del {date}, desplazados desde entonces por el giro del Sol. {pairs} con varias manchas se dibujan como una mancha líder al oeste y una mancha seguidora al este; la separación y cómo se reparte el área entre las dos son ilustrativas. El resto son una sola mancha redonda.",
    spotsPairedOne: "Se dibuja un grupo de manchas solares, de la lista de NOAA del {date}, desplazado desde entonces por el giro del Sol: como una mancha líder al oeste y una mancha seguidora al este. La separación y cómo se reparte el área entre las dos son ilustrativas.",
    regionsCredit: "Grupos de manchas solares de hoy: NOAA Space Weather Prediction Center, resumen de regiones solares",
    flaresCredit: "Llamaradas solares: NOAA Space Weather Prediction Center, lista editada de eventos",
    cmeCredit: "Eyecciones de masa coronal: NASA DONKI (Moon to Mars Space Weather Analysis Office y CCMC)"
  },
  clouds: {
    live: "Nubes: vistas {when}, {ago}, en infrarrojo por {satellites}, a través de NASA GIBS. Las cimas más frías, donde hay tormentas, se dibujan más altas y más blancas que el resto. Sobre Europa, África, el océano Índico y los polos, que ninguno de esos satélites ve, son ilustrativas.",
    at: "a las {time} UTC",
    between: "entre las {from} y las {to} UTC",
    atDated: "el {date} a las {time} UTC",
    betweenDated: "el {date} entre las {from} y las {to} UTC",
    clockElsewhere: " El reloj marca las {time} UTC del {date}; las nubes siguen como las vio esa imagen.",
    and: " y ",
    illustrative: "Nubes: ilustrativas. Es una sola imagen de un día pasado, que se desplaza despacio; no es el tiempo de hoy.",
    illustrativeSaveData: "Nubes: ilustrativas. Las imágenes de satélite de hoy no se descargan en una conexión que ahorra datos.",
    illustrativeScrubbed: "Nubes: ilustrativas, porque el reloj está a más de 12 horas de la imagen de satélite más reciente, del {date} a las {time} UTC.",
    gibsAcknowledgement: "Reconocemos el uso de imágenes proporcionadas por los servicios Global Imagery Browse Services (GIBS) de la NASA, parte del sistema de datos e información de ciencias de la Tierra (ESDIS) de la NASA.",
    satelliteCredit: "Nubes en vivo: imágenes infrarrojas de GOES-East y GOES-West, NOAA; imágenes infrarrojas de Himawari, Agencia Meteorológica de Japón (JMA)."
  },
  aurora: {
    live: "Aurora: donde el modelo OVATION de NOAA la espera en la próxima hora (su pronóstico para las {time} UTC, hecho {ago}), no una fotografía. Los pliegues finos están dibujados.",
    liveNoFolds: "Aurora: donde el modelo OVATION de NOAA la espera en la próxima hora (su pronóstico para las {time} UTC, hecho {ago}), no una fotografía.",
    waiting: "Aurora: el pronóstico de NOAA aún no ha llegado.",
    failed: "Aurora: no se pudo leer el pronóstico de NOAA en este momento, así que no se dibuja ninguna.",
    far: "Aurora: no se dibuja, porque el reloj está a más de tres horas del último pronóstico de NOAA.",
    saveData: "Aurora: el pronóstico de NOAA no se descarga en una conexión que ahorra datos.",
    switchedOff: "Aurora: desactivada en las capas.",
    credit: "Aurora: pronóstico del modelo OVATION Prime del NOAA Space Weather Prediction Center (dominio público).",
    rightNow: "Aurora probable cerca de los polos",
    rightNowReach: "Aurora probable hasta los {lat}° de latitud",
    rightNowValue: "Kp {kp}",
    showMe: "Volar hasta la aurora del lado nocturno"
  },
  weather: {
    lightning: {
      live: "Rayos: unas {n} descargas por minuto donde llega el mapa de NOAA, en América y el Pacífico (su recuento hasta las {time}, {ago}). Dónde caen y con qué frecuencia es un dato medido; el instante de cada destello está dibujado, y más grande que en la realidad.",
      quiet: "Rayos: casi ninguno donde llega el mapa de NOAA, en América y el Pacífico (su recuento hasta las {time}, {ago}).",
      waiting: "Rayos: el mapa de NOAA aún no ha llegado.",
      failed: "Rayos: no se pudo leer el mapa de NOAA en este momento, así que no se dibuja ninguno.",
      away: "Rayos: no se dibujan, porque el reloj está a más de una hora del último mapa de NOAA.",
      off: "Rayos: no se descargan en este dispositivo ni con esta conexión.",
      reducedMotion: "Rayos: no se dibujan, porque este dispositivo pide menos movimiento.",
      switchedOff: "Rayos: desactivados en las capas.",
      credit: "Rayos: densidad de descargas de NOAA nowCOAST, elaborada por el Ocean Prediction Center del NWS a partir de las redes terrestres NLDN y GLD360 (dominio público)."
    },
    worlds: {
      jupiter: "Clima: las bandas se deslizan unas junto a otras a las velocidades del viento medidas desde Hubble, y la Gran Mancha Roja gira. Movimiento modelado: no se dibuja ninguna nube donde está hoy.",
      saturn: "Clima: las bandas se mueven a las velocidades del viento que midió Cassini. Movimiento modelado, no las nubes de hoy. El hexágono del polo norte se dibuja en su lugar medido; su aspecto es ilustrativo.",
      venus: "Clima: la capa de nubes da la vuelta en unos cuatro días, como midió Venus Express, sesenta veces más rápido que el suelo. Movimiento modelado, no las nubes de hoy.",
      uranus: "Clima: el aire gira a las velocidades del viento medidas desde Keck y Gemini. Movimiento modelado, no las nubes de hoy.",
      neptune: "Clima: el aire fluye alrededor del planeta a las velocidades del viento que midió la Voyager 2, las más rápidas de cualquier planeta. Movimiento modelado, no las nubes de hoy.",
      mars: "Clima: en Marte es {season}. Los casquetes de escarcha y el polvo del aire, con una profundidad óptica cercana a {tau}, son lo que esa estación suele traer: estacional e ilustrativo, no el tiempo de hoy.",
      titan: "Clima: las vetas pálidas del norte representan las nubes de metano que los telescopios Webb y Keck vieron allí en noviembre de 2022 y julio de 2023. Ilustrativo: no se sabe dónde están hoy las nubes de Titán."
    },
    also: {
      venus: "A simple vista Venus es casi lisa y así se dibuja; faltan las bandas y la Y del ultravioleta, y las tenues vetas son ilustrativas. Se ha informado de rayos en Venus, pero aún se debate; no se dibuja ninguno.",
      uranus: "El casquete brillante sobre el polo norte es real: su brillo y su color, latitud por latitud, se toman del mapa de Hubble de octubre de 2025, y Hubble lo ha visto aclararse año tras año a medida que se acerca el verano boreal de 2028.",
      neptune: "El óvalo oscuro del mapa del artista es la Gran Mancha Oscura de la Voyager 2 de 1989, desaparecida en 1994: ilustrativo, no se dibuja en el aspecto Medido. En el aspecto Cine, los cirros de metano proyectan sombras, dibujadas seis veces más anchas y más altas de lo medido; cada veta la hemos dibujado nosotros."
    },
    flashes: {
      jupiter: "En su lado nocturno, destellos poco frecuentes representan los rayos que encontró Juno, casi todos en el lejano norte: las latitudes son medidas, cada destello es ilustrativo y se dibuja más grande que en la realidad.",
      saturn: "En su lado nocturno, destellos poco frecuentes a 36 grados sur representan los rayos que Cassini fotografió allí en 2009: ilustrativos y más grandes que en la realidad, y ahora nada los vigila."
    },
    seasons: ["primavera boreal", "verano boreal", "otoño boreal", "invierno boreal"]
  },
  drawing: {
    orbitLine: "La línea es una vuelta por delante, calculada con los mismos elementos que el punto.",
    orbitLineYear: "La línea es el próximo año de su trayectoria, calculado con los mismos elementos que el punto.",
    orbitLineWhole: "La línea es toda su órbita alrededor del Sol, calculada con los mismos elementos que el punto.",
    orbitLinePassage: "La línea es su único paso por el sistema solar, de entrada y de salida, calculado con los mismos elementos que el punto.",
    variant: "se dibuja con las dimensiones publicadas de {name}",
    family: "se dibuja como {name}: la forma y la altura de la familia, no esta versión exacta",
    generic: "se dibuja como un cohete genérico; no tenemos las dimensiones de {name}",
    genericUnnamed: "se dibuja como un cohete genérico; no tenemos las dimensiones de este vehículo",
    disputed: "las fuentes no coinciden en su altura ({disputed})",
    objectVariant: "se dibuja con las dimensiones publicadas de {name}",
    objectModel: "se dibuja a partir de un modelo publicado de {name}",
    padEmpty: "la plataforma es un lugar medido; {name} se dibuja sobre ella solo en torno a los lanzamientos de la lista",
    objectMapped: {
      dawn: "su superficie es el mosaico en blanco y negro de la nave Dawn, teñido de un gris que hemos elegido nosotros; las sombras de sus cráteres son las que fotografió Dawn y aquí no se mueven con el Sol"
    },
    objectFamily: "se dibuja como {name}: el tipo de objeto, no este en concreto",
    // b200-m2-buses: begin
    objectBus: "Plataforma: {bus} ({source}). Se dibuja con una plataforma de sustitución.",
    // b200-m2-buses: end
    objectOwn: "se dibuja como {name}",
    objectMade: {
      images: "forma construida a partir de fotografías; proporciones aproximadas",
      render: "forma construida a partir de una recreación artística; proporciones aproximadas",
      dimensions: "forma construida a partir de dimensiones publicadas e imágenes; detalles simplificados",
      // b200-m4-buses: begin -- a geostationary bus built here from published sizes and the maker's renders (registry/geo-buses.yaml `made: renders`), machine-drafted
      renders: "forma construida a partir de dimensiones publicadas y recreaciones del fabricante; detalles estimados",
      // b200-m4-buses: end
      // models-milcom-7: an illustrative form of ours (registry kind: illustrative, origin: built; data/familyroutes.js made 'form', always generic)
      form: "forma ilustrativa; no hay ninguna imagen pública de este objeto"
    },
    objectWas: {
      hitomi: "se muestra entero, tal como se lanzó en febrero de 2016; se rompió cinco semanas después, y lo que se sigue aquí es su cuerpo principal, sin los paneles solares",
      envisat: "se muestra estable, con sus instrumentos hacia la Tierra, como volaba mientras funcionaba; está inactivo desde 2012 y nadie lo gobierna",
      ers1: "se muestra estable, con sus instrumentos hacia la Tierra, como volaba mientras funcionaba; su misión terminó en 2000 y nadie lo gobierna"
    },
    sitePlace: "de cerca y de día, el terreno a su alrededor (la explanada o la plataforma de hormigón, la carretera, las colinas) es ilustrativo: el tipo de paisaje en el que está, no una imagen del lugar",
    attitude: {
      lead: "hacia dónde apunta es un modelo, no una medición: {rule}",
      rules: {
        nadir: "una cara hacia el mundo que tiene debajo y los paneles solares vueltos hacia el Sol",
        geo: "una cara hacia la Tierra y los paneles solares de norte a sur",
        lvlh: "siempre el mismo lado hacia abajo y el mismo extremo por delante, durante toda la vuelta",
        sun: "un lado hacia el Sol, mirando a un mismo punto del cielo",
        earth: "la antena apuntando a la Tierra",
        spin: "la antena apuntando a la Tierra, girando alrededor de esa línea",
      },
    },
    objectGeneric: "se dibuja como un objeto genérico; no tenemos una forma para {name}",
    classShape: {
      satellite: "un satélite genérico",
      station: "una estación espacial genérica",
      debris: "un trozo de basura espacial",
      rocket: "un cohete genérico",
      probe: "una sonda genérica",
      telescope: "un telescopio genérico",
      asteroid: "un asteroide genérico",
      dwarf: "un cuerpo redondo y liso de su tamaño medido",
      comet: "un cometa genérico",
      site: "un lugar genérico en tierra",
      star: "un punto de luz, con un tamaño según cuánto brilla visto desde donde estás",
      exoplanet: "una marca en su estrella: la órbita en sí es demasiado pequeña para dibujarla",
      dso: "un resplandor suave, al estilo de los de su tipo, a su distancia medida y tan ancho como se mide; el patrón que contiene es ilustrativo y su forma real no se dibuja",
      exotic: "un anillo a su distancia medida; un agujero negro no tiene forma que dibujar y un púlsar es demasiado pequeño",
      exoticStar: "un anillo a su distancia medida; la estrella en sí es un punto a esta escala"
    },
    storm: "se dibuja como una marca en su centro; la tormenta en sí es la nube que lo rodea",
    feature: "un lugar con nombre: aquí no se dibuja más que una marca en su centro, colocada según la fuente citada; el suelo bajo ella es el propio mapa", // 0077 W3-d
    objectSpin: { spin: "gira alrededor de su polo medido, a su ritmo medido; qué cara mira al Sol en este momento no es una predicción", pair: "los dos giran alrededor de su polo medido, a sus ritmos medidos, y Dimorphos da la vuelta a la distancia y en el periodo medidos tras el impacto de DART; dónde está en esa órbita es ilustrativo", comet: "gira alrededor de su polo medido, al ritmo medido en 2014, que el Sol ha cambiado en unos minutos en cada paso desde entonces; qué cara mira al Sol en este momento no es una predicción", still: "está dibujado con la orientación de su modelo de radar y aquí no gira: el modelo no dice hacia dónde apunta su eje de giro", moonSpin: "mantiene una cara hacia Saturno y gira alrededor del polo que le dan las constantes de la UAI una vez por vuelta; qué lado mira a la cámara en este momento lo da esa fórmula, no es una predicción", moonStill: "se dibuja en la orientación de su modelo y aquí no gira: las constantes que lee esta aplicación no le dan un polo ni un ritmo estables" }, // 0077 W3-d 0079 B2
    objectSeen: { osirisrex: "la forma es la de OSIRIS-REx, a partir de las medidas de su altímetro láser sobre toda la superficie; las rocas y la cresta están medidas", donj: "la forma está construida con las imágenes de Lucy mediante fotogrametría estéreo y ajustando su contorno; el lado que Lucy no vio es el del ajuste", arrokoth: "las imágenes de New Horizons cubren el lado junto al que pasó; el otro lado está deducido, no fotografiado, y el color es su mapa de albedo con un tinte rojo", radar: "la forma está construida con ecos de radar, no con imágenes: su contorno está medido y sus detalles más finos no", comet: "la forma es la de Rosetta, a partir de más de 20 000 imágenes a lo largo de dos años, y cubre toda la superficie", cassini: "la forma está construida con las imágenes de Cassini y suele tener una incertidumbre muy inferior a medio kilómetro; lo que Cassini no vio es del ajuste, no está fotografiado" }, // 0079 B1 0079 B2
    objectRelief: "el modelo está simplificado, y el relieve fino que lleva es el del modelo completo, integrado en la superficie", // 0079 B1
    worldFlat: "se dibuja como una bola lisa: aquí no hay un mapa de la superficie de {name}, y su único color está elegido a partir de descripciones publicadas, no medido",
    worldFlatIrregular: "se dibuja como una bola lisa del tamaño de su radio medio: aquí no hay un mapa de la superficie de {name}, su único color está elegido a partir de descripciones publicadas, no medido, y {name} es en realidad una roca irregular cuya forma verdadera no se dibuja",
    worldFlatShaped: "se dibuja con su forma medida y de un solo color: aquí no hay un mapa de la superficie de {name}, y el color está elegido a partir de descripciones publicadas, no medido",
    worldShaped: "se dibuja con su forma medida",
    worldMap: {
      tinted: "su superficie es un mosaico en blanco y negro, teñido de un color elegido a partir de descripciones publicadas",
      toned: "sus colores vienen de imágenes en infrarrojo, verde y ultravioleta, atenuados hacia lo que vería un ojo",
      redblue: "sus colores vienen de las imágenes roja y azul de New Horizons, con el verde tomado a medio camino entre ambas y el color una vez y media más intenso; las partes fotografiadas solo en blanco y negro reciben el color medio del mapa",
      enhanced: "sus colores son los que publicó la NASA, compuestos con tres de los filtros de color de New Horizons, ninguno de ellos verde: es color realzado, más intenso que lo que vería un ojo y no igual a ello",
      balanced: "sus colores vienen de imágenes naranja, verde y azul, equilibradas con su color publicado y atenuadas hacia lo que vería un ojo",
      infrared: "su superficie es un mapa en infrarrojo cercano hecho a través de la bruma, teñido y suavizado; en luz visible la bruma oculta el suelo",
      natural: "sus colores son color natural, de la luz roja y azul que midió la cámara de color de New Horizons, con el verde, para el que no tenía filtro, estimado entre ambas, y reforzados unas dos veces y media respecto a los de la cámara, como los muestran las imágenes en color natural de la NASA", // 0078 r14-pluto
      matched: "sus colores parten de la luz roja y azul que midió la cámara de color de New Horizons, con el verde, para el que no tenía filtro, estimado entre ambas, y luego se igualan, tono a tono, a la propia imagen en color de la NASA de esta cara (PIA19952): más intensos que los de la cámara, como los publicó la NASA" // 0078 r14-pluto
    },
    worldCoverage: {
      miranda: "solo se fotografió la mitad sur, por la Voyager 2 en 1986; el resto se deja liso, no se adivina",
      ariel: "solo se fotografió la mitad sur, por la Voyager 2 en 1986; el resto se deja liso, no se adivina",
      umbriel: "solo se fotografió la mitad sur, por la Voyager 2 en 1986; el resto se deja liso, no se adivina",
      titania: "solo se fotografió la mitad sur, por la Voyager 2 en 1986; el resto se deja liso, no se adivina",
      oberon: "solo se fotografió la mitad sur, por la Voyager 2 en 1986; el resto se deja liso, no se adivina",
      triton: "la Voyager 2 fotografió una parte en 1989; el resto se deja liso, no se adivina",
      pluto: "el extremo sur estaba en la oscuridad del invierno cuando pasó New Horizons en 2015: el suelo que se dibuja allí está modelado, una textura tenue en los colores de la tierra de más arriba, no una fotografía", // 0078 r14-pluto
      charon: "el extremo sur estaba en la oscuridad del invierno cuando pasó New Horizons en 2015: el suelo que se dibuja allí está modelado, una textura tenue en los colores de la tierra de más arriba, no una fotografía" // 0078 r14-pluto
    },
    worldLit: "se ilumina como lo mostraría una cámara expuesta para su propia luz solar",
    worldLight: "visto desde lejos es una luz con su brillo calculado: el resplandor es como una cámara registra un punto demasiado brillante para resolverlo",
    exoticDeparture: {
      pulseSlowed: "su parpadeo se dibuja {n} veces más lento de lo que gira, para que un ojo pueda seguirlo",
      pulseTrue: "su parpadeo se dibuja al ritmo al que gira",
      beams: "dos haces finos giran con cada vuelta, como los de un faro: su forma, anchura e inclinación son ilustrativas",
      beamsAxis: "dos haces finos giran alrededor de su eje de rotación, cuya dirección se mide por el anillo de luz de rayos X que lo rodea (Ng y Romani 2008); su anchura e inclinación respecto a ese eje son ilustrativas",
      portrait: "mientras esta ficha está abierta, se dibuja en su lugar un modelo, mucho más grande de lo que se vería desde aquí: la sombra y la luz curvada como las da su masa, el disco modelado",
      sstars: "las estrellas que lo rodean se dibujan en sus órbitas medidas cuando uno se acerca a cerca de un año luz: 39 de ellas (S2 según el ajuste de GRAVITY, las demás según Gillessen y otros, 2017), cada una donde el reloj la sitúa en su órbita; sus tamaños y colores son ilustrativos, y la imagen del agujero les cede el sitio"
    },
    worldDeparture: {
      earth: "en una pantalla más grande, sus montañas salen de las alturas ETOPO 2022 de NOAA, dibujadas {relief} veces más empinadas de lo que son para que un Sol bajo las muestre; el resplandor del aire alrededor de su borde se dibuja {air} veces más alto que el aire; desde una órbita baja y en una pantalla más grande, sus nubes se alzan hacia el horizonte y bajo un Sol bajo, dibujadas {clouds} veces más gruesas de lo que son para que se vean su inclinación, sus largas sombras y la última luz en sus cimas (con su grosor verdadero en el aspecto Medido), con la altura de cada cima tomada de su temperatura medida donde cubre la imagen de hoy y del brillo del mapa de nubes en el resto",
      titan: "justo encima de su bruma, a unos 500 km de altura, se dibuja una capa fina y separada de bruma donde la vio la Cassini entre 2005 y 2007; se hundió y se desvaneció en los años siguientes, y no se sabe dónde está ahora",
      mercury: "en una pantalla más grande, su relieve sale del modelo de elevación de MESSENGER, dibujado {steep} veces más empinado de lo medido para que los bordes de los cráteres atrapen la luz",
      pluto: "su suelo claro y oscuro se dibuja con {plutoContrast} veces el contraste de la imagen de la cámara, más cerca de los albedos medidos; el lado que New Horizons solo vio de lejos se suaviza a su propia nitidez; en una pantalla más grande, su relieve sale de las alturas estéreo de New Horizons, donde las hay, dibujado {plutoSteep} veces más empinado de lo medido; la fina bruma azul de su borde se dibuja como un brillo, más fuerte a contraluz, cuya intensidad es elegida", // 0078 r14-pluto
      mars: "en una pantalla más grande, su relieve sale de las alturas que midió el altímetro láser de Mars Global Surveyor, dibujadas {mola} veces más empinadas y más altas de lo que son para que un Sol bajo las muestre: las sombras que proyectan el Monte Olimpo y las paredes del cañón son demasiado largas en esa misma proporción.",
      venus: "el resplandor alrededor de su borde y más allá de su lado diurno representa una bruma profunda; su grosor dibujado y hasta dónde llega son ilustrativos; sus nubes se dibujan como las ve el ojo, un disco de color crema pálido, con vetas cuyo contraste es el del mapa de artista del que parte multiplicado por {uv}, en ambos aspectos; dónde caen las tenues vetas es ilustrativo, y las bandas marcadas y la Y que ven las cámaras ultravioleta no se dibujan; su suelo, visto por radar, está en relieve con el altímetro de Magellan, dibujado {ground} veces más empinado y alto de lo medido",
      neptune: "en el aspecto Cine, los cinco arcos de su anillo exterior se dibujan como los vio la Voyager 2 en 1989, girando a su velocidad medida; no se calcula dónde están hoy a lo largo del anillo, y dos de ellos se han desvanecido o se han movido desde entonces",
      saturn: "sus bandas se dibujan con {contrast} veces el contraste de su mapa, un ajuste nuestro; «Como lo vio Hubble» no está ajustado; en una pantalla más grande y de cerca, los anillos finos y los huecos de sus anillos están donde los midió Cassini a través de la luz de una estrella en 2008, superpuestos al mapa, y en el aspecto Cine se dibuja además el destello de los granos, aún más de cerca; a pocos kilómetros de los anillos, en una pantalla más grande y en el aspecto Cine, sus partículas más grandes, de dos a cinco metros, se dibujan como bolas de hielo: cuántas hay y de qué tamaño siguen la distribución de tamaños medida y la profundidad óptica de los anillos, pero dónde está cada una, y los grumos del anillo A, son ilustrativos, y se dibujan quietas, como si viajaras con ellas"
    },
    worldEarthshine: "su lado oscuro brilla con la luz cenicienta, la propia luz de la Tierra, dibujada {n} veces más brillante de lo que la captaría esa cámara, más o menos como la ve el ojo",
    worldAir: "su aire se dibuja {n} veces más grueso de lo que es para que se vea a este tamaño, y el color de su bruma es ilustrativo",
    worldAirTrue: "su bruma se dibuja a su altura medida, y su color es ilustrativo",
    worldRings: "sus anillos están a sus distancias medidas, dibujados {w} veces más anchos y mucho más brillantes de lo que son para que se vean: los reales son hilos tan oscuros como el carbón, y sobre el cielo oscuro apenas se verían",
    worldRingsDense: "sus anillos están a sus distancias medidas, dibujados {w} veces más anchos, {d} veces más opacos y mucho más brillantes de lo que son para que se vean: los reales son hilos tenues tan oscuros como el carbón, y sobre el cielo oscuro apenas se verían",
    worldSun: "se dibuja blanco, como lo ve el ojo, y no del naranja con que muchas fotografías lo tiñen: su mapa es el de su editor, llevado al blanco, con solo un leve moteado; de cerca, su borde se oscurece y enrojece como dice que debe hacerlo un modelo de su atmósfera; el grano representa su superficie en ebullición: sus celdas nacen, se iluminan y se apagan como lo hacen los gránulos reales, dibujadas más gruesas de lo que son (hasta su tamaño real desde muy cerca) y mucho más rápido, y la red brillante hacia el borde es ilustrativa; desde muy cerca el mapa fotografiado deja paso a esa superficie dibujada, que también es ilustrativa; la corona es ilustrativa, y se dibuja mucho más brillante de lo que es para que pueda verse; los arcos y las protuberancias de su borde están donde las regiones activas de NOAA están cerca del limbo, y sus formas y alturas son ilustrativas; las estrellas a su lado están atenuadas, porque su resplandor las oculta a cualquier cámara",
    worldMosaic: "Bajo la cámara ahora: {title}, dibujado aquí a unos {res} por píxel.",
    worldMosaicDetail: "Bajo la cámara ahora: {title}, que afina el mapa de color a unos {res} por píxel.",
    worldRelief: "Su relieve viene de {title}: un dibujo de pendientes bajo una luz fija. Las pendientes en la dirección de esa luz se iluminan de nuevo con el Sol donde está ahora, {n} veces más empinadas de lo medido; las pendientes transversales a ella no se dibujan.",
    worldReliefTrue: "Su relieve viene de {title}: un dibujo de pendientes bajo una luz fija. Las pendientes en la dirección de esa luz se iluminan de nuevo con el Sol donde está ahora; las pendientes transversales a ella no se dibujan.",
    worldReliefBaked: "Sus colinas están sombreadas en este mapa bajo una luz fija, no por el Sol donde está ahora.",
    mount: "el lugar donde lo colgamos en el modelo es una disposición nuestra, y se dibuja mucho más grande de lo que es: a su tamaño real sería demasiado pequeño para verse"
  },
  padDrawing: {
    padNight: "de noche está a oscuras, así que Ir allí muestra la Tierra entera y el borde de la luz del día, no el cohete de cerca. Una plataforma real está iluminada con focos; aquí solo se dibuja la luz del Sol, e Iluminarlo muestra el modelo con nuestra lámpara"
  },
  trip: {
    notEnoughStops: "Ahora mismo solo se pueden encontrar {count} de las paradas de este viaje, y hacen falta {min}.",
    heldBody: "No hemos podido encontrar esta parada ahora mismo. Todo lo demás del viaje sigue funcionando.",
    heldTitle: "No hemos podido encontrar esta parada",
    stopOf: "parada {n} de {count}",
    planning: "Calculando qué se puede mostrar…",
    shape: "{count} paradas · {mins} min",
    shapeOneMinute: "{count} paradas · 1 min",
    startTitle: "Hacer este viaje",
    nextEventLine: "Siguiente: {date}",
    introStart: "Empezar",
    introSkip: "Ahora no",
    introMicro: "Viaje guiado",
    stopsLabel: "Paradas",
    startAtTitle: "Empezar el viaje en la parada {n}",
    droppedOne: "Hoy no se puede mostrar una parada y no se cuenta arriba.",
    droppedMany: "Hoy no se pueden mostrar {n} paradas y no se cuentan arriba.",
    clockClamped: "El tiempo ha vuelto a la velocidad normal para este viaje.",
    clockMoves: "Este viaje mueve el reloj. Se restablece cuando sales.",
    clockRestored: "Al salir, el reloj vuelve a donde lo tenías.",
    stopTimeNow: "Se muestra ahora",
    stopTimeAt: "Mostrado el {when}",
    stopTimeRate: "Mostrado el {when}, con el tiempo corriendo {rate}",
    stopTimePaused: "Mostrado el {when}, detenido mientras el viaje está en pausa",
    shownAtUtc: "{when} UTC",
    eclipseLine: "Sombra calculada a partir de las posiciones de la Luna y del Sol; los tiempos, de Astronomy Engine, con una precisión de un minuto aproximadamente. Las líneas finas y la banda pálida marcan los bordes de la sombra y la trayectoria de su núcleo: líneas en un mapa, no luz.",
    eclipseLineLatched: "La sombra no se dibuja en este dispositivo; los tiempos son correctos.",
    eclipseColour: "El color es una ilustración; la sombra está calculada.",
    orbitsLine: "Los planetas se dibujan más grandes de lo que son, como puntos; sus lugares y trayectorias están calculados.",
    moonPathLine: "La Tierra y la Luna se dibujan más grandes de lo que son, como puntos, cada una iluminada en el lado que mira al Sol. El lugar de la Luna y su trayectoria están calculados.",
    systemLine: "Tamaños y órbitas del NASA Exoplanet Archive; los colores y la inclinación de las órbitas son ilustrativos.",
    systemLineGuessed: "Tamaños y órbitas del NASA Exoplanet Archive; los colores, la posición de los planetas en sus órbitas y la inclinación de las órbitas son ilustrativos.",
    systemPhaseUnknown: ", la posición de los planetas en sus órbitas",
    rateWords: {
      "10": "diez veces más rápido que la vida real",
      "60": "un minuto por segundo",
      "600": "diez minutos por segundo",
      "3600": "una hora por segundo",
      "36000": "diez horas por segundo",
      "525600": "seis días por segundo"
    },
    rateGeneric: "{n} veces más rápido que la vida real",
    yourPlace: "Tu lugar",
    observerSet: "Tu lugar: {place}, fijado por ti.",
    observerDevice: "Tu lugar: cerca de donde dice tu dispositivo que estás.",
    observerGuess: "Tu lugar es una suposición a partir de la zona horaria de tu reloj: {place}. Fíjalo en «Dónde estás» para tener uno mejor.",
    needsPlace: "Necesita un lugar. Fija primero dónde estás.",
    early: "Acceso anticipado para Pro hasta el {date}; después, gratis para todos.",
    stationFromYou: "Ahora mismo está a {km} km de ti.",
    drawnAtClassSize: "El modelo se dibuja con {px} píxeles de ancho sea cual sea la distancia; la estación real sería un punto brillante.",
    passNight: "En este paso está iluminada por el Sol sobre un cielo oscuro: podrías verla, si el tiempo lo permite.",
    passDay: "No verías este paso: tu cielo está demasiado claro, o la estación está en la sombra de la Tierra.",
    lookMoonUp: "La Luna está iluminada al {pct}%, {alt}, hacia el {az}.",
    lookMoonDown: "La Luna está bajo tu horizonte a esta hora. Sale a las {time}.",
    lookMoonDownNoRise: "La Luna está bajo tu horizonte a esta hora.",
    lookWorldUp: "{name} está {alt}, hacia el {az}.",
    lookWorldDown: "{name} está bajo tu horizonte a esta hora.",
    lookPlanet: "El planeta más brillante en el cielo a esta hora es {name}: {alt}, hacia el {az}.",
    lookNoPlanet: "A esta hora no hay en el cielo ningún planeta que puedas ver a simple vista. La vista mira hacia donde pasarán.",
    lookStar: "La estrella más brillante en el cielo a esta hora es {name}: {alt}, hacia el {az}.",
    lookFigure: "Lo mejor situado a esta hora: {name}, {alt}, hacia el {az}.",
    lookNoFigure: "Ninguna de las figuras más conocidas está bien situada a esta hora.",
    lookNoPass: "No se encontró ningún paso de la estación sobre tu lugar en la próxima semana.",
    lookDaylight: "Tu cielo no está oscuro a esta hora, así que todavía no hay nada que distinguir.",
    lookMilkyWay: "La vista mira hacia la Vía Láctea donde atraviesa {name}, {alt}, hacia el {az}. Los tres cielos son un modelo de una noche despejada media.",
    lookNoMilkyWay: "La Vía Láctea está baja sobre tu horizonte a esta hora, así que la vista mira en cambio a lo alto del cielo.",
    lookShower: "La próxima lluvia de meteoros: {name}, en su mejor momento hacia el {date}.",
    lookShowerUp: "Su radiante está {alt}, hacia el {az}, a esta hora.",
    lookShowerDown: "Su radiante está bajo tu horizonte a esta hora; la vista mira hacia donde saldrá.",
    lookShowerRate: "En el máximo, desde un lugar oscuro y con el radiante alto: unos {rate} meteoros por hora.",
    lookShowerMoon: {
      dark: "Esa noche la Luna está iluminada al {pct}%, así que el cielo sigue oscuro.",
      some: "Esa noche la Luna está iluminada al {pct}% y ocultará algunos de los meteoros débiles.",
      bright: "Esa noche la Luna está iluminada al {pct}% y ocultará todos menos los brillantes."
    },
    approachNext: "Lo siguiente en la tabla del JPL de la NASA: {name}, el {date}, a {ld} veces la distancia de la Luna.",
    approachNextFar: "Lo siguiente en la tabla del JPL de la NASA: {name}, el {date}.",
    approachNone: "La tabla de pasos cercanos del JPL de la NASA no se ha cargado, así que no se nombra ningún paso siguiente.",
    satellitesCount: "{n} satélites en funcionamiento en el catálogo que esta página cargó de CelesTrak, {starlink} de ellos Starlink.",
    satellitesLoading: "El catálogo aún se está cargando; el recuento aparece cuando termine.",
    portraitLine: "Un modelo, no la fotografía: la sombra y el anillo de luz curvada a su alrededor son los que da su masa, el disco luminoso está modelado y las estrellas de detrás no se curvan. Se dibuja mucho más grande de lo que se vería desde aquí; el lugar es medido. La fotografía del Event Horizon Telescope está en su ficha: {credit} · {licence}.",
    tonightUp: "Desde {place} esta noche: sobre el horizonte de {begin} a {end}, en su punto más alto a las {time}, {alt}, hacia el {az}.",
    tonightGlare: "Desde {place} esta noche: {name} está demasiado cerca del Sol para verse.",
    tonightDown: "Desde {place} esta noche: {name} no está sobre el horizonte mientras el cielo está oscuro.",
    frameLabel: "viaje guiado",
    stopRole: "parada",
    liveLabel: "parada {n} de {count}: {title}",
    stopMicro: "Parada {n} de {count}",
    progressShort: "{n} / {count}",
    pause: "Pausa",
    pauseTitle: "Pausa (Espacio)",
    play: "Reproducir",
    resume: "Reanudar",
    resumeTitle: "Volver a la parada y seguir (Espacio)",
    back: "Parada anterior",
    backTitle: "Parada anterior (←)",
    next: "Parada siguiente",
    nextTitle: "Parada siguiente (→)",
    replay: "Repetir",
    replayTitle: "Volar este movimiento otra vez (R)",
    share: "Compartir",
    shareTitle: "Compartir un enlace a esta parada",
    collapse: "Ocultar ficha",
    collapseTitle: "Ocultar la ficha y mirar (C)",
    expand: "Mostrar ficha",
    expandTitle: "Recuperar la ficha (C)",
    soundOn: "Sonido",
    volume: "Volumen",
    volumeTitle: "Volumen de la música, los sonidos y la voz",
    volumeValue: "{pct} por ciento",
    voiceWill: "Una voz leerá esto. Es sintética.",
    voiceCan: "Una voz sintética puede leer esto: pulsa Voz.",
    soundOnTitle: "La música y los sonidos están activados: desactívalos (M)",
    soundOffTitle: "La música y los sonidos están desactivados: actívalos (M)",
    voice: "Voz",
    voiceOnTitle: "Una voz sintética lee cada parada: desactívala y deja la música (V)",
    voiceOffTitle: "Que una voz sintética lea en voz alta cada parada (V)",
    present: "Presentar",
    presentTitle: "Mostrar este viaje a una sala: palabras grandes, sin paneles, y tú pulsas Siguiente",
    presentOffTitle: "Salir del modo presentación y recuperar los paneles",
    presentAuto: "Automático",
    presentAutoOffTitle: "Cada parada espera a «Siguiente»: deja que el viaje avance solo (A)",
    presentAutoOnTitle: "El viaje avanza solo: haz que cada parada espere a «Siguiente» (A)",
    fullScreen: "Pantalla completa",
    fullScreenTitle: "Llenar toda la pantalla (F)",
    fullScreenOffTitle: "Salir de la pantalla completa (F)",
    leave: "Salir",
    leaveTitle: "Salir del viaje. La cámara se queda exactamente donde está. (Escape)",
    leaveTitleStage: "Salir del viaje. El mapa vuelve al mundo en el que estaba centrado antes, lo que mueve la cámara. (Escape)",
    progressLabel: "Cuánto llevas del viaje",
    controlsLabel: "Controles del viaje",
    pausedChip: "Viaje en pausa",
    endMicro: "Fin del viaje",
    endBody: "La cámara se queda donde está. Aquí nada vuelve atrás.",
    endBodyStage: "«Seguir volando» te deja aquí fuera. «Volver a casa» devuelve el mapa al mundo en el que estaba centrado antes del viaje.",
    endExplore: "Seguir volando",
    endExploreTitle: "Conservar esta vista y seguir por tu cuenta",
    endStayTitleStage: "Quedarte aquí fuera y volar desde donde terminó el viaje",
    endHome: "Volver a casa",
    endExploreTitleStage: "Seguir por tu cuenta, de vuelta en el mapa del que partiste",
    endSend: "Enviar imagen",
    endSendTitle: "Hacer una postal de donde terminó el viaje, con sus palabras y un enlace",
    endReplay: "Verlo otra vez",
    endReplayTitle: "Ver este viaje otra vez desde el principio",
    endShareTitle: "Compartir un enlace a este viaje",
    endNextMicro: "Siguiente viaje",
    endNext: "Siguiente: {title}",
    docTitle: "Space Radar — {title} — parada {n} de {count}"
  },
  sky: {
    radiant: "radiante de {name}",
    bodies: {
      sun: "Sol",
      moon: "Luna",
      mercury: "Mercurio",
      venus: "Venus",
      mars: "Marte",
      jupiter: "Júpiter",
      saturn: "Saturno",
      uranus: "Urano",
      neptune: "Neptuno"
    },
    fov: {
      degrees: "campo de {deg}° · {name}",
      arcmin: "campo de {min}′ · {name}",
      names: {
        eye: "ojo",
        binoculars: "prismáticos",
        telescope: "telescopio"
      }
    },
    lines: {
      sunPath: "Trayectoria del Sol",
      equator: "Ecuador celeste",
      poleNorth: "Polo norte celeste",
      poleSouth: "Polo sur celeste"
    },
    what: {
      star: "Estrella",
      starMag: "estrella · mag {mag}",
      planet: "planeta · mag {mag}",
      sun: "nuestra estrella",
      moon: "la luna de la Tierra",
      dso: "cielo profundo",
      dsoMag: "{kind} · mag {mag}",
      open: "{name}, {sub}. Abrir su ficha.",
      plain: "{name}, {sub}.",
      openTitle: "Abrir su ficha"
    },
    compassShort: ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSO", "SO", "OSO", "O", "ONO", "NO", "NNO"],
    lookLine: "Mira hacia el {dir}, {fists}, a las {time}. Se mueve durante unos {mins} minutos.",
    lookLineNoDuration: "Mira hacia el {dir}, {fists}, a las {time}.",
    sunlit: "Aún recibe luz del Sol, y eso es lo que lo hace visible.",
    notSunlit: "En este paso está en la sombra de la Tierra, así que no lo verás.",
    fistsHorizon: "justo sobre el horizonte",
    fistsOverhead: "casi en vertical",
    fistsOne: "a un puño más o menos sobre el horizonte",
    fistsMany: "a unos {n} puños sobre el horizonte",
    noObserver: "Fija dónde estás y esta línea te dirá hacia dónde mirar.",
    noPass: "No sube por encima de tu horizonte en las próximas 24 horas.",
    notVisibleFromGround: "Este está demasiado lejos para distinguirlo a simple vista.",
    leftGround: "Has dejado el suelo para volar hasta allí. El cielo está en «Esta noche».",
    nakedEye: "Lo bastante brillante para verlo a simple vista desde un lugar oscuro.",
    needsTelescope: "Demasiado débil para el ojo; un telescopio, o una fotografía de larga exposición, lo muestra.",
    starOnly: "Solo se puede ver su estrella, y solo con telescopio; el planeta en sí es demasiado débil.",
    onTheGround: "Este está en el suelo, así que no hay nada que mirar hacia arriba.",
    storm: "Desde el suelo es el tiempo mismo. Desde la órbita es una espiral de nubes de cientos de kilómetros de ancho.",
    onAnotherWorld: "Este está en {world}. No lo distinguirás a simple vista desde aquí, por clara que sea la noche.",
    worldRise: "Desde donde estás, sale a las {time}.",
    worldHere: "donde estás",
    worldFrom: {
      down: "Desde {place}: sale a las {rise} por el {riseDir}, alcanza su punto más alto a las {highTime}, {highAlt}; se pone a las {set} por el {setDir}.",
      downNoSet: "Desde {place}: sale a las {rise} por el {riseDir} y alcanza su punto más alto a las {highTime}, {highAlt}.",
      up: "Desde {place}: está sobre el horizonte ahora, {alt}, hacia el {dir}. Su punto más alto, a las {highTime}, {highAlt}; se pone a las {set} por el {setDir}.",
      upPast: "Desde {place}: está sobre el horizonte ahora, {alt}, hacia el {dir}. Ya pasó su punto más alto; se pone a las {set} por el {setDir}.",
      never: "Desde {place} no sale en el próximo día y medio.",
      always: "Desde {place}: está sobre el horizonte ahora, {alt}, hacia el {dir}. Hoy no se pone.",
      honest: "Calculado para un horizonte a nivel del mar; no cuenta con colinas ni casas."
    },
    worldNoRise: "Puedes verlo a simple vista. Indica dónde estás y esta línea dirá cuándo sale y se pone desde allí.",
    worldSee: {
      pluto: "Ni a simple vista ni con prismáticos: Plutón es casi 3 000 veces más débil que la estrella más débil que puedes ver, así que hace falta un telescopio.",
      io: "Unos prismáticos comunes lo muestran como un punto de luz junto a Júpiter; a simple vista se pierde en el resplandor de Júpiter.",
      europa: "Unos prismáticos comunes la muestran como un punto de luz junto a Júpiter; a simple vista se pierde en el resplandor de Júpiter.",
      ganymede: "Unos prismáticos comunes lo muestran como un punto de luz junto a Júpiter; a simple vista se pierde en el resplandor de Júpiter.",
      callisto: "Unos prismáticos comunes lo muestran como un punto de luz junto a Júpiter; a simple vista se pierde en el resplandor de Júpiter.",
      titan: "No a simple vista: Titán tiene magnitud 8.2 en su máximo brillo, así que hace falta un telescopio pequeño o unos prismáticos potentes, y el resplandor de Saturno a su lado lo dificulta incluso así.",
      enceladus: "No a simple vista: Encélado tiene magnitud 11.7 y está tan cerca del brillante Saturno y de sus anillos que cuesta verlo incluso con un telescopio pequeño.",
      triton: "Ni a simple vista ni con prismáticos: Tritón tiene magnitud 13.5, unas 600 veces más débil que la estrella más débil que puedes ver, así que hace falta un telescopio.",
      charon: "Apenas: Caronte tiene magnitud 16.8, 13 000 veces más débil que la estrella más débil que puedes ver, y está tan cerca de Plutón que en 2008 unos aficionados separaron la pareja fotografiándola con un telescopio de 14 pulgadas.",
      phobos: "No a simple vista: Fobos tiene magnitud 11.3 en su mejor momento y se pega a Marte, cuyo resplandor lo ahoga; se descubrió en 1877 con un telescopio de 26 pulgadas.",
      deimos: "No a simple vista: Deimos tiene magnitud 12.4 en su mejor momento y está cerca de Marte, cuyo resplandor lo ahoga; se descubrió en 1877 con un telescopio de 26 pulgadas.",
      neptune: "No a simple vista: Neptuno tiene magnitud 7.7 a 7.9, demasiado débil para verlo sin ayuda. Unos prismáticos potentes o un telescopio lo muestran como un pequeño disco azul.",
      mimas: "No a simple vista: Mimas tiene magnitud 12.9 y se pega a Saturno, así que hace falta un telescopio grande y una noche estable.",
      tethys: "No a simple vista: Tetis tiene magnitud 10.2, al alcance de un telescopio pequeño, aunque el resplandor de Saturno a su lado lo dificulta.",
      dione: "No a simple vista: Dione tiene magnitud 10.4, al alcance de un telescopio pequeño, aunque el resplandor de Saturno a su lado lo dificulta.",
      rhea: "No a simple vista: Rea tiene magnitud 10, la más brillante de las lunas de Saturno después de Titán, y un telescopio pequeño la mostrará.",
      iapetus: "No a simple vista: Jápeto va de magnitud 10.2 a 11.9 según su lado brillante y su lado oscuro se turnan para mirarnos, así que un telescopio pequeño lo capta en su mejor momento.",
      miranda: "Apenas: Miranda tiene magnitud 16.6, se pierde en el resplandor de Urano y es invisible para muchos telescopios de aficionado.",
      ariel: "Ni a simple vista ni con prismáticos: Ariel tiene magnitud 14.8, tan débil como Plutón cerca de su máxima aproximación, así que hace falta un buen telescopio y un cielo oscuro.",
      umbriel: "Ni a simple vista ni con prismáticos: Umbriel tiene magnitud 15.1, la más débil de las cuatro grandes de Urano, así que hace falta un buen telescopio y un cielo oscuro.",
      titania: "No a simple vista: Titania tiene magnitud 13.9, la más brillante de las lunas de Urano, y aun así necesita un telescopio de cierto tamaño.",
      oberon: "No a simple vista: Oberón tiene magnitud 14.1 y es la más alejada de Urano de las cinco, así que hace falta un telescopio y una noche estable."
    },
    couldNotLook: "No se pudo calcular un paso desde aquí.",
    nowhereToLook: "Nadie sabe dónde está este, así que no hay dónde mirar."
  },
  controls: {
    title: "Controles",
    layersTitle: "Qué mostrar",
    layerCount: "{n}",
    layerCountLoading: "contando",
    layerHint: {
      exoplanets: "Desactivado por defecto. Márcalo para mostrarlos."
    },
    layerName: {
      worlds: "Planetas y lunas",
      stars: "Estrellas",
      exoplanets: "Planetas de otras estrellas",
      systems: "Sistemas estelares",
      'deep-sky': "Nebulosas, cúmulos y galaxias",
      galaxy: "La Vía Láctea",
      exotics: "Agujeros negros y extremos",
      'extremes-more': "Magnetares y estrellas muertas",
      pulsars: "Púlsares",
      'beyond-more': "Grupo Local y cúmulos",
      quasars: "Cuásares",
      stations: "Estaciones tripuladas",
      notable: "Satélites que conviene conocer",
      'starlink-trains': "Trenes recientes de Starlink",
      'just-launched': "Recién lanzados",
      active: "Todo lo activo",
      'geo-ring': "El anillo geoestacionario",
      'debris-notable': "Basura espacial famosa",
      'debris-field': "Toda la basura rastreada",
      launches: "Cohetes en ascenso",
      asteroids: "Asteroides de paso",
      'far-bodies': "Planetas enanos y viajeros",
      moons: "Lunas de los planetas",
      companions: "Lunas de asteroides y TNO",
      pha: "Asteroides peligrosos",
      comets: "Cometas",
      'deep-space': "Sondas y telescopios",
      visual: "Visibles a simple vista",
      'ground-sites': "Rampas, antenas y observatorios",
      'hand-kept-sites': "Antenas, módulos y róveres",
      storms: "Tormentas tropicales ahora",
      aurora: "Auroras",
      lightning: "Rayos",
      'earth-events': "Incendios, volcanes e icebergs",
      reentries: "Lo que cayó",
      oddities: "Cosas raras que enviamos",
      observatories: "Todos los observatorios",
      'launch-sites': "Todas las bases de lanzamiento",
      'landing-sites': "Aterrizajes e impactos",
      'meteor-showers': "Lluvias de meteoros"
    },
    layerCountEmpty: "vacía",
    layerCountEmptyTitle: "Esta capa volvió vacía: no se pudo leer su fuente, o ahora no contiene nada.",
    layerWaits: "aún no",
    layerWaitsTitle: "Se carga cuando la activas, para ahorrar datos.",
    layersFailed: "{n} capas volvieron vacías.",
    layersFailedOne: "Una capa volvió vacía.",
    layersFailedWhy: "Ver fuentes",
    layerCountParts: {
      onMap: "{n} en el mapa",
      riding: "{n} montados sobre otra cosa",
      unplaceable: "{n} que no podemos situar",
      auroraPeak: "hasta un {n} % de probabilidad",
      lightningPerMin: "{n} descargas por minuto"
    },
    layersEmpty: "Todavía no se ha cargado ninguna capa.",
    groups: {
      "around-earth": "Alrededor de la Tierra",
      earth: "Tiempo y suelo",
      "solar-system": "Sistema solar",
      beyond: "Estrellas y más allá"
    },
    groupCount: "{on} de {n}",
    groupAll: "Todas",
    groupNone: "Ninguna",
    groupAllLabel: "Mostrar todas las capas de {group}",
    groupNoneLabel: "Ocultar todas las capas de {group}",
    layerFilter: "Buscar una capa",
    layersKeys: "Capas. Muévete con las flechas arriba y abajo; Espacio activa o desactiva una.",
    layerFilterEmpty: "Ninguna capa con ese nombre.",
    keysRow: "Teclas",
    keysRowTouch: "Gestos",
    keysRowTitle: "Mostrar las teclas que mueven la vista",
    keysRowTitleTouch: "Mostrar los gestos que mueven la vista",
    swatchMixed: "Dibujado con sus propios colores",
    keyedNote: "Puntos coloreados según {key}: la clave está debajo.",
    localTimeFallback: "local",
    locationPlaceholder: "Una ciudad",
    locationSearchLabel: "Buscar una ciudad",
    locationUseMine: "Usar mi ubicación",
    locationUseMineTitle: "Preguntar al navegador dónde estás",
    locationInsecure: "El navegador solo comparte tu ubicación con páginas servidas por https. Esta página está en http simple, así que el botón está desactivado. Elige una ciudad, o abre la dirección https cuando exista.",
    locationUnsupported: "El navegador no ofrece ubicación. Elige una ciudad.",
    locationDenied: "El navegador dijo que no. Elige una ciudad.",
    locationFailed: "El navegador no pudo encontrarte. Elige una ciudad.",
    locationAsking: "Preguntando al navegador",
    locationClear: "Borrar",
    locationNoMatch: "Ninguna ciudad de la lista incluida coincide.",
    tonightCouldNotLook: "No se pudo calcular: no hay satélites cargados."
  },
  search: {
    title: "Buscar un objeto",
    placeholder: "Planetas, estrellas, satélites",
    placeholderPhone: "Buscar en el espacio",
    inputLabel: "Buscar un objeto por nombre o número de catálogo",
    listLabel: "Objetos que coinciden",
    fly: "Ir allí",
    flyTitle: "Mover la cámara al objeto resaltado y abrir su ficha",
    hint: "Con dos letras basta. Intro elige el primero.",
    noMatch: "Nada llamado «{q}» aquí.",
    closest: "Nombres más cercanos",
    more: "{n} coincidencias más. Escribe más para afinar.",
    searching: "{n} objetos buscados.",
    searchingOne: "Un objeto buscado.",
    searchingBut: "{n} objetos buscados, {m} capas todavía no.",
    searchingButOne: "{n} objetos buscados, una capa todavía no.",
    empty: "Todavía no se ha cargado nada donde buscar.",
    inputTitle: "Buscar (/)",
    key: "/",
    notLoaded: "Sin cargar, y por eso sin buscar: {layers}.",
    stillLoading: "Aún cargando, así que todavía sin buscar: {layers}.",
    loadsWhenOn: "Se cargan solo cuando las activas, para ahorrar datos, así que todavía sin buscar: {layers}.",
    couldNotRead: "No se pudieron leer, así que sin buscar: {layers}.",
    fallback: "Nada empieza así. Estos lo contienen.",
    switchedOn: "Activada: {layer}.",
    belowHorizon: "{name} está bajo el horizonte.",
    notLoadedCount: "No se puede saber cuántos objetos quedan fuera hasta que se carguen."
  },
  quality: {
    dataSaver: "Ahorro de datos activado: las dos listas más grandes esperan.",
    lowered: "Fotogramas lentos ({ms} ms): imagen simple.",
    tierPhone: "Mapas a 2k, a la medida de un teléfono.",
    tierSaver: "Mapas a 2k, para ahorrar datos.",
    tierSmall: "Mapas a 2k, a medida de este dispositivo.",
    tierLatched: "Mapas a 2k otra vez: fotogramas lentos.",
    tierLow: "Mapas a 2k, como pide Baja.",
    tier1: "Mapas a 4k, descargados sin prisa.",
    tier2: "Mapas a 4k, con más mundos nítidos.",
    promoted: "Un nivel más tras fotogramas rápidos.",
    mapsWorn: "Mapas en este dispositivo: {credits}.",
    panelTitle: "Calidad",
    choices: {
      auto: "Auto",
      low: "Baja",
      medium: "Media",
      high: "Alta",
      ultra: "Ultra"
    },
    autoNow: "Auto: {tier}",
    titles: {
      auto: "Elegida según este dispositivo y su tasa de fotogramas",
      low: "La imagen más ligera: para una batería o un portátil viejo",
      medium: "Mapas, relieve y tiempo más nítidos",
      high: "Más mundos nítidos a la vez",
      ultra: "Resolución completa y los pasos más finos de cerca"
    },
    fellBack: "Los fotogramas iban lentos: la calidad vuelve a Auto.",
    restore: "Recargar con calidad completa",
    restoreTitle: "Recarga esta vista con la calidad que merece tu dispositivo."
  },
  status: {
    title: "Fuentes",
    intro: "Cada fuente que lee, qué antigüedad tiene esa lectura y de dónde viene. Aquí no hay nada escondido en un pie de página.",
    stateOk: "correcta",
    stateStale: "desactualizada",
    stateUnknown: "no se pudo consultar",
    stateOkTitle: "Leída hace poco y dentro de su ventana de actualización.",
    stateStaleTitle: "Tenemos una copia, pero es más antigua de lo que promete esta fuente.",
    stateUnknownTitle: "En este navegador nunca hemos tenido una buena lectura de esta fuente. Eso no es lo mismo que estar bien, ni lo mismo que un error en una copia que tenemos.",
    ageNever: "nunca leída",
    ageLabel: "última lectura {age}",
    ageNeverLine: "todavía no hay una buena copia en este navegador",
    viaSnapshotLine: "de nuestra copia, descargada {age}",
    viaLiveLine: "leída en vivo de {publisher} {age}",
    snapshotOverdue: "una copia más reciente se retrasa",
    snapshotChecking: "(buscando una más nueva)",
    couldNotLookLine: "no se pudo consultar: {reason}",
    reasonNoRoute: "{why}, y un navegador no puede leer {publisher} directamente",
    snapshotWhy: {
      "no-index": "no se pudo leer el índice de nuestras copias",
      "not-in-index": "nuestras copias no incluyen esta fuente",
      refused: "su última recolección fue rechazada",
      error: "su última recolección falló",
      skipped: "el recolector la omitió",
      unreadable: "no se pudo leer nuestra copia de ella"
    },
    harvestUnchecked: "Nuestras copias: todavía sin comprobar.",
    harvestUnavailable: "Nuestras copias no están disponibles ahora mismo, así que cada fuente de abajo se lee en vivo de su editor, o no se lee.",
    harvestLine: "Nuestras copias: escritas {age} · {ok} fuentes correctas · {refused} rechazadas · {error} fallidas",
    errorLabel: "Último error",
    attributionTitle: "Créditos",
    attributionIntro: "Los datos de este mapa son obra de otras personas.",
    footCreditsIntro: "Imágenes y texturas:",
    footCreditsTextures: "Solar System Scope",
    footCreditsTexturesTitle: "Texturas de planetas, con licencia CC BY 4.0",
    footCreditsTexturesHref: "https://www.solarsystemscope.com/textures/",
    footCreditsNasa: "NASA",
    footCreditsNasaTitle: "Imágenes de nubes, del lado nocturno y de la superficie, y los modelos 3D",
    footCreditsNasaHref: "https://www.nasa.gov/",
    footCreditsSep: " · ",
    cloudsTitle: "Nubes",
    auroraTitle: "Aurora",
    weatherTitle: "Rayos",
    layersTitle: "En vivo o incluido",
    layersIntro: "«En vivo» se lee de su editor, o se calcula para este momento, mientras miras. Un catálogo viene con la aplicación: las estrellas, las galaxias y las antenas y los lugares de alunizaje en el suelo no se mueven mientras miras. Una muestra incluida sustituye a una fuente a la que un navegador no puede llamar de ningún modo.",
    layerLive: "en vivo",
    layerCatalogue: "catálogo",
    layerSample: "muestra incluida",
    layerIllustrative: "dibujado, no seguido",
    layerMixed: "mixto",
    layerEmpty: "nada cargado",
    layerCountLabel: "{n} mostrados",
    sourcesEmpty: "No se ha declarado ninguna fuente.",
    notAsked: "{n} fuentes más se leen solo cuando se activa una capa que las necesita."
  },
  time: {
    justNow: "ahora mismo",
    aMinuteAgo: "hace un minuto",
    minutesAgo: "hace {n} minutos",
    anHourAgo: "hace una hora",
    hoursAgo: "hace {n} horas",
    aDayAgo: "hace un día",
    daysAgo: "hace {n} días",
    lessThanAMinute: "menos de un minuto",
    aMinute: "un minuto",
    minutes: "{n} minutos",
    anHour: "una hora",
    hours: "{n} horas",
    aDay: "un día",
    days: "{n} días",
    months: "{n} meses",
    years: "{n} años",
    inFuture: "dentro de {d}",
    ago: "hace {d}"
  },
  sheet: {
    handle: "Altura de la hoja",
    closed: "cerrada",
    peek: "bajada",
    half: "medio abierta",
    full: "totalmente abierta",
    state: "{height}. Las flechas arriba y abajo la cambian",
    title: "Altura de la hoja: {height}. Toca o arrastra para cambiarla"
  },
  print: {
    title: "Guardar esta vista como una postal de 6 por 4 pulgadas (JPEG)",
    making: "Haciendo la postal",
    saved: "Postal guardada",
    failed: "No se pudo hacer la postal en este momento",
    fileName: "space-radar-postal-{id}-{date}.{ext}",
    when: "{date}, {time} UTC",
    mark: "spaceradar.ai",
    credit: "Mapas y datos: NASA, ESA, Solar System Scope, HYG y otros (CC BY, CC BY-SA). Créditos: spaceradar.ai/creators",
    exposure: {
      eye: "Como lo ve el ojo",
      deep: "Estiramiento profundo: luz tenue realzada"
    },
    look: {
      measured: "Aspecto Medido"
    }
  },
  hud: {
    fromYou: "de ti",
    fromPlace: "de {place}",
    behind: "detrás de {world}",
    offScreen: "{name}, a {distance}, fuera de pantalla: volar allí",
    live: "{name}: {readouts}"
  },
  clean: {
    hide: "Ocultar todos los paneles (H)",
    show: "Mostrar los paneles otra vez (H o Escape)",
    hint: "H o Escape para los paneles. Mayús+H conserva las etiquetas y la hora"
  },
  mark: {
    label: "Código en GitHub",
    title: "Código fuente de Space Radar en GitHub",
    href: "https://github.com/Sara-Managed-Projects/space-radar",
    press: "Dossier de prensa",
    pressTitle: "Qué es, imágenes y la marca que se puede usar",
    pressHref: "press/index.html"
  },
  klass: {
    station: "Estación",
    satellite: "Satélite",
    debris: "Basura espacial",
    rocket: "Cohete",
    probe: "Sonda",
    telescope: "Telescopio",
    asteroid: "Asteroide",
    comet: "Cometa",
    site: "Lugar en tierra",
    world: "Mundo",
    star: "Estrella",
    exoplanet: "Planeta de otra estrella",
    dso: "Objeto del cielo profundo",
    exotic: "Objeto extremo",
    storm: "Ciclón tropical",
    earthevent: "Suceso en la Tierra",
    oddity: "Rareza",
    unknown: "Objeto"
  },
  cls: {
    nearEarthApprox: "Tan cerca de la Tierra, su posición es aproximada: la órbita dibujada tiene en cuenta solo el Sol y deja fuera la atracción de la Tierra.",
    label: "Cómo sabemos dónde está",
    measured: "posición medida",
    companionOrbit: "posición a partir de su órbita alrededor de A",
    inferred: "posición propagada a partir de elementos de hace {n} {unit}",
    inferredBefore: "posición calculada hacia atrás, {n} {unit} antes de la fecha de sus elementos",
    noPositionForDate: "no se dibuja ninguna posición para esta fecha",
    inferredUnknownAge: "posición propagada a partir de elementos de antigüedad desconocida",
    inferredNoElements: "posición calculada en lugar de medida",
    basisTheory: "posición calculada a partir de su órbita",
    basisComputed: "posición calculada",
    basisFitted: "posición calculada a partir de su órbita ajustada",
    basisHorizons: "posición según NASA JPL Horizons",
    basisLanding: "en su lugar de aterrizaje publicado",
    basisCoordinates: "en sus coordenadas publicadas",
    basisCatalogue: "posición de catálogo",
    stormAdvisory: "su centro en el aviso de las {time} UTC, {ago}; una tormenta se mueve, así que ya se ha movido desde entonces",
    stormAdvisoryDated: "su centro en el aviso de las {time} UTC del {date}, {ago}; una tormenta se mueve, así que ya se ha movido desde entonces",
    illustrative: "se dibuja para mostrar por dónde va; la trayectoria real no es pública",
    placeIllustrative: "su órbita real, del catálogo de CelesTrak, en un lugar inventado de ella; no tenemos elementos actuales suyos",
    sample: "datos de muestra incluidos, no una posición en vivo",
    provisional: "todavía no está en el catálogo público: estos son los elementos del propio operador, publicados a través de CelesTrak; llegará un número permanente cuando Space-Track lo incluya",
    unknown: "no podemos decir cómo se calculó esta posición",
    unplaced: "nadie sabe dónde está, así que no se dibuja nada para él",
    inferredArc: "la última vez que alguien lo vio fue el {date}, y {caveat}",
    precisionSplit: "La posición de {anchorName} se ha medido con una precisión de {anchorM} m; la de este objeto fue {how} y se conoce con un margen de {objectM} m",
    precisionSplitUnknown: "La posición de {anchorName} se ha medido con una precisión de {anchorM} m; la de este objeto nunca se ha medido",
    precisionSplitHowOnly: "La posición de {anchorName} se ha medido con una precisión de {anchorM} m; la de este objeto fue {how}, y nadie ha publicado con qué precisión",
    precisionOwn: "su posición se conoce con una precisión de {objectM} m, {how}",
    aboard: "esta es la posición propia de {carrier}, porque el objeto está atornillado a su exterior y lo acompaña adondequiera que vaya",
    how: {
      surveyed: "medida desde la órbita",
      photogrammetric: "hallada en fotografías",
      orbital_imaging: "hallada en imágenes orbitales",
      unsurveyed: "nunca medida",
      map_reference: "tomada de un mapa"
    },
    hourWord: "hora",
    hoursWord: "horas",
    dayWord: "día",
    daysWord: "días",
    minuteWord: "minuto",
    minutesWord: "minutos",
    yearWord: "año",
    yearsWord: "años"
  },
  unplaced: {
    why: "{whyUnknown}"
  },
  earthEvent: {
    kinds: {
      wildfire: "Incendio",
      volcano: "Volcán en erupción",
      iceberg: "Iceberg"
    },
    rows: {
      kind: "Qué es",
      reported: "Último informe",
      since: "En erupción desde",
      first: "Primer informe",
      size: "Tamaño",
      where: "Dónde",
      by: "Informado por"
    },
    sizeValue: "{n} km²",
    sizeSmall: "menos de 1 km²",
    by: "{agencies}, a través de NASA EONET",
    sky: "Está en el suelo. Desde la órbita un incendio es una columna de humo, un volcán una columna de ceniza y un iceberg una losa blanca sobre agua oscura.",
    drawn: "se dibuja como una marca en su último lugar informado; su extensión sobre el terreno no se dibuja",
    honesty: "Un punto de EONET de la NASA, informado por última vez el {date} y leído {read}. Para mirar, no un registro oficial de dónde ni cuándo."
  },
  deepFacts: {
    methodRow: "Distancia hallada por",
    billionLightYears: "{n} mil millones de años luz",
    lessThan: "Menos de {v}",
    moreThan: "Más de {v}",
    methods: {
      parallax: "paralaje: el desplazamiento de su estrella respecto al cielo lejano",
      "eclipsing-binary": "estrellas binarias eclipsantes en ella",
      cepheid: "estrellas variables cefeidas en ella",
      TRGB: "las gigantes rojas más brillantes en ella",
      "standard-candle": "estrellas o explosiones de brillo conocido",
      redshift: "su corrimiento al rojo, a través de una cosmología",
      kinematic: "lo rápido que se mueve con la rotación de la galaxia",
      "assumed-member-of-parent": "ninguno propio: se sitúa a la distancia de su galaxia"
    },
    drawnTag: {
      reconstruction: "· reconstruido",
      model: "· modelo",
      photograph: "· fotografía",
      catalogue: "· catálogo",
      illustration: "· ilustración"
    },
    drawnWords: {
      reconstruction: "una reconstrucción en 3D a partir de un estudio publicado",
      model: "un modelo de su tipo, no de sus propias estrellas",
      photograph: "una fotografía real, desde nuestro lado",
      catalogue: "posiciones del catálogo",
      illustration: "un resplandor y una marca ilustrativos de su tipo"
    },
    drawnLine: "Lo que se dibuja: {drawn}.",
    drawnJoin: "; en otras partes, ",
    records: {
      "dso-milky-way": {
        drawn: "una ilustración construida sobre mediciones",
        split: "Medido: las estrellas a pocos miles de años luz (Gaia), el ángulo de la barra, las direcciones a lo largo de los brazos y los brazos más cercanos (Reid et al. 2019). Deducido: el lado lejano más allá del centro, oculto por el polvo; sus brazos son los cercanos llevados al otro lado. Cuatro corrientes estelares (Sagitario, Huérfana-Chenab, GD-1, Palomar 5) se dibujan con la biblioteca galstreams (Mateu 2023): se mide dónde está cada una en el cielo y también su distancia, salvo la de GD-1, que se supone; la cinta de estrellas alrededor de cada línea es ilustrativa."
      },
      "dso-local-bubble": {
        "drawn": "puntos de polvo muestreados de un mapa medido",
        "split": "Medido: dónde está el polvo y cuán denso es, en celdas de 8 pársecs, a partir de la luz estelar de Gaia (Edenhofer y otros, 2024), y con ello el hueco alrededor del Sol: nada de polvo dentro de 40 pársecs y una pared a 170 pársecs de media, de unos 35 de grosor (O’Neill y otros, 2024). Modelado: cada punto es un sorteo al azar de esa densidad, no un grano ni una nube, y el polvo aún no atenúa las estrellas que hay detrás. Ilustrativo: el color cálido, porque el polvo es oscuro frente a las estrellas. No medido aquí: el gas dentro del hueco, su edad y cómo se formó. El artículo no da un centro; este registro está en el medio que muestran los puntos, con unos 10 pársecs de margen. Aún no revisado por un astrónomo."
      }
    }
  },
  truth: {
    label: "Cómo lo sabemos",
    hints: {
      measured: "Medido",
      inferred: "Modelado",
      illustrative: "Ilustrativo",
      sample: "Muestra",
      unknown: "Desconocido",
      unplaced: "Sin ubicar",
      reconstruction: "Reconstruido",
      model: "Típico de su clase",
      photograph: "Fotografía",
      catalogue: "Catálogo",
      illustration: "Ilustrativo",
      placeElements: "Propagado a partir de elementos",
      placeTheory: "Calculado a partir de su órbita",
      placeComputed: "Calculado",
      placeFitted: "Calculado a partir de su órbita ajustada",
      placeHorizons: "NASA JPL Horizons",
      placeLanding: "Lugar de aterrizaje publicado",
      placeCoordinates: "Coordenadas publicadas",
      placeCatalogue: "Catálogo",
      placeDirection: "Dirección en el cielo"
    },
    placeWord: "Lugar: {word}",
    pictureWord: "Imagen: {word}",
    loading: "Abriendo la leyenda.",
    failed: "No se cargó la leyenda. La línea de abajo lo resume."
  },
  weatherStorms: {
    turning: {
      jupiter: "De cerca, pequeños remolinos giran donde los vientos medidos se cizallan y en la estela de la Gran Mancha Roja, y el Óvalo BA y tres óvalos blancos giran. Dónde está la cizalladura es un dato medido; cada remolino está generado, más fino que el mapa: ilustrativo."
    },
    poles: {
      jupiter: "Los ciclones alrededor de cada polo están modelados a partir de las observaciones de Juno de 2017, ocho alrededor del polo norte y cinco alrededor del polo sur: una reconstrucción, no una fotografía. La capa más oscura en los huecos es ilustrativa."
    }
  },
  weatherDetail: "Cuando te acercas más de lo que permite la nitidez del mapa, se genera una fina textura de nubes con vetas que sostiene la imagen: se mueve con los vientos medidos y conserva los colores del propio mapa, y ni una sola de sus vetas es una nube real. Ilustrativo.",
  weatherVortex: {
    turning: {
      saturn: "De cerca, un pequeño ciclón gira dentro del hexágono: su ojo mide 2 000 km de ancho y su pared da la vuelta a 150 metros por segundo, como midió Cassini en 2012. La espiral dibujada a su alrededor es ilustrativa, y ahora nada lo vigila."
    },
    still: {
      saturn: "De cerca, un pequeño ciclón está dentro del hexágono: su ojo mide 2 000 km de ancho, como midió Cassini en 2012, cuando su pared daba la vuelta a 150 metros por segundo. La espiral dibujada a su alrededor es ilustrativa, y ahora nada lo vigila."
    }
  },
  sunAlive: {
    prominences: "Se alzan {n} protuberancias en su borde, en las regiones activas que NOAA lista a menos de quince grados del limbo. Los lugares son medidos; las formas, las alturas y el movimiento son ilustrativos.",
    prominencesOne: "Se alza una protuberancia en su borde, en una región activa que NOAA lista a menos de quince grados del limbo. El lugar es medido; la forma, la altura y el movimiento son ilustrativos.",
    flare: "Se muestra una llamarada de clase {cls} en la región {region}: alcanzó su máximo a las {time} UTC del {date}, según la lista de eventos de NOAA. Su hora, su clase, su región y su decaimiento son medidos; el brillo con que se dibuja es ilustrativo.",
    cme: "Una eyección de masa coronal que salió a las {time} UTC del {date} a {speed} km/s se dibuja como la muestra un coronógrafo: un lazo brillante que avanza hacia fuera, un hueco más oscuro detrás y un núcleo brillante. Su inicio, dirección, anchura y velocidad son del catálogo DONKI de la NASA; la nube mantiene esa velocidad, cosa que las reales no hacen, y su aspecto es ilustrativo."
  },
  starSystem: {
    zoneLabel: "Zona habitable, calculada",
    orbitOf: {
      mercury: "La órbita de Mercurio, como escala",
      earth: "La órbita de la Tierra, como escala",
      jupiter: "La órbita de Júpiter, como escala",
      neptune: "La órbita de Neptuno, como escala"
    },
    rows: {
      known: "Lo que se sabe",
      orbit: "Distancia a su estrella",
      temperature: "Temperatura, calculada",
      zone: "Zona habitable, calculada",
      starTemperature: "Temperatura de la superficie",
      starWidth: "Ancho",
      starGlow: "Brillo",
      planetMark: "Dibujo",
      orbitAroundA: "Órbita alrededor de A",
      starMass: "Masa",
      planets: "Planetas dibujados",
      stars: "Estrellas del sistema",
      companion: "Segundo sol"
    },
    unseen: "Nadie ha visto su superficie.",
    measuredOne: "Se ha medido su {what}.",
    measuredMany: "Se han medido su {what}.",
    estimatedOne: "Su {what} es una estimación.",
    estimatedMany: "Su {what} son estimaciones.",
    unmeasuredOne: "Su {what} no se ha medido.",
    and: " y ",
    what: {
      size: "tamaño",
      year: "año",
      mass: "masa",
      least: "masa mínima posible"
    },
    au: "{n} UA",
    auComputed: "{n} UA, calculada a partir de su año y de la masa de su estrella",
    earthsEstimated: "{n}× el ancho de la Tierra, estimación del archivo a partir de su masa",
    massEstimated: "{n}× la Tierra, estimación del archivo a partir de su tamaño",
    massLeast: "Al menos {n}× la Tierra",
    massLimit: "Menos de {n}× la Tierra: un límite superior, no una medida",
    massLimitKnown: "De su masa solo se conoce un límite superior.",
    sizeDefault: "Sin medir: se dibuja del tamaño de la Tierra",
    temperature: "{k} K ({c} °C), si refleja el {pct} % de su luz como lo hace la Tierra",
    zone: {
      inside: "Dentro de ella",
      edge: "En su borde: solo dentro de los límites más amplios",
      hotter: "Más cerca de la estrella que ella",
      colder: "Más lejos de la estrella que ella"
    },
    zoneNone: {
      "too-hot": "No calculada: la fórmula no cubre una estrella tan caliente",
      "too-cool": "No calculada: la fórmula no cubre una estrella tan fría",
      "no-temperature": "No calculada: no se ha medido la temperatura de la estrella",
      "no-luminosity": "No calculada: no se ha medido el brillo de la estrella",
      twoStars: "No calculada: orbita dos estrellas y el catálogo describe una"
    },
    zoneRange: "De {a} a {b} UA de la estrella (Kopparapu et al. 2014)",
    overlay: {
      title: "Superponer al mapa",
      zone: "Zona habitable",
      orbits: "Órbitas de nuestros planetas",
      zoneTitle: "Dónde podría mantenerse agua líquida en la superficie de un planeta, calculado a partir de la temperatura y el brillo de la estrella",
      orbitsTitle: "Las órbitas de los planetas de nuestro propio sistema solar, dibujadas alrededor de esta estrella como escala",
      note: {
        none: "No se superpone nada al sistema.",
        zone: "La banda verde es la zona habitable, calculada (Kopparapu et al. 2014), no observada.",
        orbits: "Los anillos de trazos son órbitas de nuestro propio sistema solar, como escala. Nada de aquí las sigue.",
        both: "La banda verde es la zona habitable, calculada; los anillos de trazos son las órbitas de nuestros propios planetas, como escala."
      }
    },
    kelvin: "{n} K",
    notMeasured: "Sin medir",
    starPoint: "Sin medir: se dibuja como un punto de luz",
    starWhite: "Sin medir: se dibuja blanca",
    starGlowValue: "Se dibuja más ancho que la estrella, de su color, para que se vea desde muy lejos",
    planetMarkValue: "Su disco a su tamaño real; desde lejos, un punto marca dónde está",
    orbitAroundAValue: "Cada {days} días, a {a} UA de media, excentricidad {e}",
    companionSee: "Demasiado débil para el ojo y demasiado cerca de su otra estrella para que un solo telescopio las separe; la pareja se conoce por sus eclipses.",
    starsOne: "{n} en el catálogo; se dibuja una",
    starsBoth: "Dos, las dos dibujadas",
    companionValue: "{width} de ancho, {mass} de masa, {k} K{derived}",
    companionDerived: " (un valor de modelo; su color es ilustrativo)",
    zoneBoth: "De {a} a {b} UA, sumando la luz de los dos soles",
    pairLine: "Los dos soles giran uno alrededor del otro cada {days} días, a {a} UA de distancia en promedio, en la órbita que midieron los artículos; el planeta gira alrededor de ambos. Sus posiciones se calculan a partir de esa órbita; el plano en el que se dibujan, el plano de los planetas, es el que usa la vista del cielo.",
    line: "Tamaños y años del NASA Exoplanet Archive, leídos el {date}. Las órbitas se dibujan como círculos{computed}; los colores{phase} y la inclinación de las órbitas son ilustrativos{defaults}.",
    lineComputed: ", {n} de ellas con el tamaño calculado a partir del año y de la masa de la estrella",
    lineDefaults: "; un planeta sin tamaño medido se dibuja del tamaño de la Tierra"
  },
  shells: {
    radio: "La radio desde la Tierra ha llegado a {n} años luz"
  },
  "groundDoor": {
    "stand": "Estar aquí",
    "drive": "Estar aquí y conducir",
    "standTitle": "Pisar el suelo medido en {name}",
    "driveTitle": "Pisar el suelo medido en {name} y conducir el rover",
    "noDrive": "Este rover no se puede conducir aquí: su suelo aún no está medido en la app. Curiosity, Perseverance, Zhurong y Opportunity sí, desde sus propias fichas."
  },
  flood: {
    on: "Iluminarlo",
    off: "Luz real",
    title: "Iluminar el modelo de forma uniforme, para poder verlo en la sombra. No es la luz real.",
    note: "Nuestra lámpara, no la luz real."
  },
  night: {
    line: "Es de noche aquí: el Sol está {deg}° bajo el horizonte y sale {when}.",
    unknown: "más tarde",
    earthshine: "Hasta entonces el suelo lo ilumina la luz cenicienta, la luz de la propia Tierra, dibujada {n} veces más brillante de lo que la captaría una cámara, más o menos como la ve un ojo acostumbrado a la oscuridad.",
    earthshinePlain: "Hasta entonces el suelo lo ilumina la luz cenicienta, la luz de la propia Tierra.",
    farSide: "La Tierra está bajo el horizonte de este lugar y no le llega luz cenicienta: la noche es oscura.",
    go: "Ir al amanecer",
    goTitle: "Llevar el reloj al próximo amanecer en este lugar",
    short: "Es de noche aquí: el Sol sale {when}.",
    shortUnknown: "Es de noche aquí: el Sol está bajo el horizonte.",
  },
  inShadow: {
    line: "En la sombra de {planet} hasta las {time}, hora local ({when}): {planet} tapa el Sol y {name} queda a oscuras.",
    lineLong: "En la sombra de {planet}: {planet} tapa el Sol y {name} queda a oscuras.",
    short: "A oscuras: en la sombra de {planet} hasta las {time}, hora local.",
    shortLong: "A oscuras: en la sombra de {planet}.",
  },
  "modelCredits": {
    "line": "Modelo: {credit} · {licence}",
    "sources": "Imágenes y páginas abiertas de las que se dibujó o con las que se comparó:",
  },
  "frame": {
    "label": "Girar con él",
    "title": "Pulsado, la cámara gira con este mundo y el mismo suelo sigue a la vista. Sin pulsar, la cámara se queda quieta respecto a las estrellas."
  },
  ephemeris: {
    drawn: "Dibujado a partir de JPL Horizons, interpolado: con un margen de unos {km} km respecto a la trayectoria del propio JPL.",
    note: "El mapa guarda su trayectoria de ese día, de JPL Horizons, con una precisión de unos {km} km.",
    noteLate: "La trayectoria del JPL empieza {n} minutos después de este momento, y el reloj va allí. Precisión de unos {km} km.",
    noteDay: "La página de la NASA da el día. El reloj va a las {time} UTC, el paso más cercano en la trayectoria del JPL ese día, con una precisión de unos {km} km.",
    failed: "Su trayectoria de ese día no se cargó, así que el reloj se queda donde está. Elígelo otra vez para reintentar.",
    span: "La trayectoria del JPL para él va de {from} a {to}.",
    before: "El reloj está antes de eso, así que el mapa no tiene posición para él.",
    after: "El reloj está después de eso, así que el mapa no tiene posición para él.",
    go: "Ir a la fecha disponible más cercana",
    goBefore: "Llevar el reloj al {date}, donde empieza la trayectoria del JPL para él",
    goAfter: "Llevar el reloj al {date}, donde termina la trayectoria del JPL para él"
  },
  offline: {
    updateReady: "Hay una versión más nueva lista",
    reload: "Recargar"
  },
  keepTrip: {
    keep: "Guardar sin conexión",
    keepTitle: "Guardar la voz, los modelos y los mapas de este viaje en este dispositivo para que se reproduzca sin conexión",
    keeping: "Guardando {done} de {total}",
    kept: "Guardado sin conexión",
    keptTitle: "Guardado en este dispositivo. Pulsa para descargarlo otra vez.",
    keptNote: "{n} archivos, {size}, guardados en este dispositivo. Los datos en vivo (tiempo, tormentas, satélites) no se guardan.",
    again: "Intentar de nuevo",
    failedNote: "Guardados {done} de {total} archivos. Comprueba la conexión e inténtalo de nuevo."
  },
  autopilot: {
    mark: "spaceradar.ai",
    gateTitle: "Pulsa cualquier tecla para empezar con sonido",
    gateTitleTouch: "Toca la pantalla para empezar con sonido",
    gateNote: "Si no hay nadie, empieza en silencio, con subtítulos, en {n} segundos.",
    upNext: "Siguiente viaje",
    shape: "{n} paradas · {m} min",
    take: "Tomar los mandos",
    takeTitle: "Detener los viajes y mover tú el mapa"
  },
  drift: {
    name: "Deriva",
    pause: "Pausa (Espacio)",
    resume: "Seguir (Espacio)",
    next: "Siguiente lugar (N)",
    options: "Opciones",
    optionsTitle: "Por dónde viajar, qué mostrar y a qué ritmo",
    leave: "Dejar de derivar (Escape)",
    through: "Viajar por",
    cats: {
      craft: "Naves",
      worlds: "Mundos",
      small: "Cuerpos pequeños",
      stars: "Estrellas",
      deep: "Cielo profundo"
    },
    show: "Mostrar",
    real: "Modelos reales",
    realTitle: "Solo cosas con un modelo, un mapa o una fotografía reales",
    names: "Nombres",
    namesTitle: "El nombre y los números junto a cada lugar",
    bare: "Solo espacio",
    bareTitle: "Nada más que el cielo y lo que hay en él: sin nombres, marcas, líneas ni paneles",
    pace: "Ritmo",
    paces: {
      calm: "Tranquilo",
      steady: "Constante",
      brisk: "Ágil"
    },
    hint: "A la deriva. Arrastra el mapa para tomar los mandos",
    nothing: "No hay nada por lo que derivar con estas opciones",
    notFromGround: "La deriva empieza desde el espacio, no desde el suelo"
  },
  tour: {
    label: "El recorrido",
    micro: "Recorrido",
    count: "{n} / {of}",
    next: "Siguiente",
    nextTitle: "El paso siguiente (N)",
    done: "Hecho",
    doneTitle: "Terminar el recorrido",
    skip: "Omitir",
    skipTitle: "Salir del recorrido (Escape)",
    voice: "Voz",
    voiceTitle: "Leer cada paso en voz alta, con una voz sintética",
    waited: "Echa un vistazo y sigue.",
    invite: "Primera vez aquí: haz el recorrido",
    inviteTitle: "Ocho pasos por el mapa"
  },
  undo: {
    moved: "Movido a {name}",
    movedNowhere: "La vista se movió",
    night: "Noche en {name}: la vista amplia",
    back: "Volver a donde estabas",
    done: "De vuelta donde estabas"
  },
  searchRows: {
    kinds: {
      sun: "Estrella",
      planet: "Planeta",
      moon: "Luna",
      station: "Estación espacial",
      satellite: "Satélite",
      telescope: "Telescopio espacial",
      probe: "Nave espacial",
      rocket: "Cohete",
      launch: "Lanzamiento",
      debris: "Basura espacial",
      asteroid: "Asteroide",
      comet: "Cometa",
      site: "Lugar",
      landing: "Lugar de aterrizaje",
      star: "Estrella",
      exoplanet: "Planeta de otra estrella",
      dso: "Objeto del cielo profundo",
      storm: "Ciclón tropical",
      oddity: "Rareza",
      earthevent: "Suceso en la Tierra",
      blackhole: "Agujero negro",
      pulsar: "Púlsar",
      magnetar: "Magnetar",
      quasar: "Cuásar"
    },
    upNow: "sobre el horizonte ahora, hacia el {compass}",
    lowNow: "bajo, hacia el {compass}, ahora",
    downNow: "bajo tu horizonte ahora",
    trip: "Viaje",
    starPattern: "Constelación de estrellas",
    asterism: "Figura de estrellas en {name}",
    fleet: "Constelación de satélites · pulsa para iluminarla en el globo",
    mission: "Misión",
    eventName: "{mission}: {title}",
    event: "Hito de misión · {date}",
    eventNoDate: "Hito de misión",
    group: "Constelación · {n} satélites en el mapa · pulsa para listarlos",
    nearMe: "Cerca de mí esta noche",
    nearMeSub: "Lo que hay en tu cielo"
  },
  countdown: {
    go: "Listo para el lanzamiento",
    tbc: "Hora por confirmar",
    tbd: "Hora sin fijar",
    hold: "En espera: la cuenta atrás está en pausa",
    inFlight: "En vuelo",
    success: "Lanzado",
    deployed: "Carga útil desplegada",
    failure: "El lanzamiento falló",
    partial: "Fallo parcial",
    byPlan: "Según el plan. Sin novedades",
    byPlanClimbing: "Según el plan, ascendiendo. Sin novedades",
    age: "leído {age}"
  },
  today: {
    title: "Hoy",
    moonTitle: "Luna: {phase}",
    moonLine: "{pct} % iluminada · {next} el {date}",
    moonNext: ["luna nueva", "cuarto creciente", "luna llena", "cuarto menguante"],
    approachLine: "{value} · {detail}",
    launchedKicker: "Últimos 30 días",
    launched: "{n} objetos nuevos en órbita",
    launchedLine: "El más reciente: {name}",
    debris: "La basura espacial, en cifras",
    debrisClose: "Cerrar la vista de basura espacial",
    debrisTitle: "Cuenta todo lo que se sigue en órbita. Lee todo el catálogo, unos 1.5 MB"
  },
  sentence: {
    one: "{a}.",
    two: "{a} y {b}.",
    title: "De {sources}. Pulsa para ir allí",
    names: {
      "sat-25544": "la EEI",
      "sat-48274": "Tiangong"
    },
    pass: "{name} pasa sobre ti {when}",
    launch: "{name} despegará {when}",
    showerToday: "{name}: máximo hoy",
    showerTomorrow: "{name}: máximo mañana",
    moonName: "La Luna",
    moonPhases: ["nueva", "", "llena", ""],
    moonToday: "hoy hay luna {phase}",
    moonOne: "falta un día para la luna {phase}",
    moonDays: "faltan {n} días para la luna {phase}",
    moonLit: "la Luna está iluminada al {pct} %",
    crew: "{n} personas están en órbita ahora mismo",
    crewOne: "una persona está en órbita ahora mismo",
    storms: "{n} tormentas en marcha",
    stormOne: "una tormenta en marcha",
    approach: "{name} pasa cerca de la Tierra {when}",
    launched: "{n} objetos nuevos en órbita en 30 días",
    dateToday: "hoy es {date}",
    dateClock: "el reloj marca el {date}",
    sources: {
      pass: "elementos de CelesTrak",
      launch: "Launch Library 2",
      shower: "el calendario de lluvias de la IMO",
      moon: "Astronomy Engine",
      crew: "Launch Library 2",
      storms: "GDACS",
      approach: "NASA JPL",
      launched: "CelesTrak",
      clock: "el reloj de tu dispositivo"
    }
  },
  wonder: {
    kicker: "Maravilla del día",
    label: "Maravilla del día: {title}"
  },
  story: {
    kicker: "La historia de esta semana · semana {week}",
    label: "La historia de esta semana: {title}",
    ruleTitle: "Cómo se calculó: {rule}",
    lowest: {
      title: "Lo más bajo de nuestro catálogo: {name}",
      line: "Nunca por encima de {apogee} km, hasta {perigee} km, una vuelta en {min} min.",
      rule: "Punto más alto más bajo de {n} conjuntos de elementos de menos de 7 días"
    },
    farthest: {
      title: "Lo más lejano de nuestro catálogo: {name}",
      line: "Hasta {apogee} km, de vuelta a {perigee} km, una vuelta en {lap}.",
      hours: "{n} horas",
      days: "{n} días",
      rule: "Punto más alto de {n} conjuntos de elementos de menos de 7 días"
    },
    busiest: {
      title: "La altura más concurrida que tenemos: de {lo} a {hi} km",
      line: "{n} de los {total} objetos que tenemos vuelan ahí: {pct} de cada 100.",
      rule: "Los {band} km más poblados de altura media en {n} conjuntos de menos de 7 días"
    },
    oldest: {
      title: "El lanzamiento más antiguo de nuestro catálogo: {name}",
      line: "Lanzado en {year}, {years} años en el espacio, una vuelta en {min} min.",
      rule: "Año de lanzamiento más antiguo de {n} conjuntos de elementos de menos de 7 días"
    }
  },
  happened: {
    flown: "Despegó {age}",
    lost: "Lanzamiento fallido {age}"
  },
  passport: {
    title: "Pasaporte",
    openTitle: "Dónde has estado, guardado solo en este navegador",
    summary: "{places} · {n} de {total} viajes",
    places: "{n} lugares",
    placeOne: "{n} lugar",
    kept: "Guardado solo en este navegador, nunca enviado.",
    notKept: "Este navegador no guarda nada: aquí no hay nada.",
    placesTitle: "Lugares que abriste",
    tripsTitle: "Viajes terminados",
    outOf: "{n} de {total}",
    barLabel: "{n} de {total} viajes terminados",
    placeTitle: "Ir a {name}",
    noPlaces: "Todavía no hay lugares. Abre uno en el mapa.",
    noTrips: "Todavía no hay viajes terminados.",
    seenTitle: "Visto con tus propios ojos",
    noSeen: "Aún nada marcado. Cada ficha tiene un botón «Lo he visto».",
    seenIt: "Lo he visto",
    toolsLabel: "Más para este objeto",
    seenOn: "Visto el {date}",
    seenTitleOff: "Márcalo cuando lo hayas visto con tus propios ojos",
    seenTitleOn: "Marcado como visto. Pulsa para quitar la marca",
    seenNotKept: "Este navegador no guarda nada: la marca no se queda",
    remind: "Recuérdamelo",
    remindTitle: "Descarga un archivo de calendario con un recordatorio: {title}",
    forget: "Olvidarme",
    forgetConfirm: "Sí, olvidar",
    forgetTitle: "Borra de aquí el pasaporte, los corazones, los resultados, las rutas y el sonido",
    forgotten: "Olvidado. Este navegador ya no guarda nada.",
    stamp: "Viaje {n} de {total} · {date}",
    stampPlaces: "Lugares abiertos hasta ahora: {places}",
    resume: "Seguir desde la parada {n}"
  },
  kept: {
    title: "Lo que este sitio guarda en tu dispositivo",
    lines: [
      "Tu pasaporte: lugares abiertos, viajes terminados, cosas marcadas como vistas.",
      "Tus corazones: lo que guardas como favorito.",
      "Tu resultado en las tres preguntas de cada viaje y los pasos de las rutas de aprendizaje que marcaste como hechos.",
      "Tu elección de sonido y de voz, y cómo dejaste los paneles.",
      "Una copia de los últimos datos que leyó, para que el mapa se abra sin conexión.",
      "Mientras una pantalla se reproduce sola, un breve registro de sus viajes, solo para esta pestaña."
    ],
    place: "Tu lugar se redondea a una décima de grado y se conserva solo mientras esta página está abierta.",
    none: "Nada de esto se envía a ningún sitio. El mapa no necesita cuenta, y la analítica solo funciona si dices que sí. «Olvidarme», en el Pasaporte, borra el pasaporte, los corazones, los resultados, las rutas marcadas y la elección de sonido."
  },
  buildInfo: {
    line: "Generado a partir de {sha}, {date}",
    title: "El commit a partir del que se generó este sitio, en GitHub",
    href: "https://github.com/Sara-Managed-Projects/space-radar/commit/{sha}"
  },
  realLook: {
    title: "¿Así se ve el espacio?",
    lead: "Dónde están las cosas y cómo se mueven es algo medido o calculado. Su aspecto viene de tres tipos de imagen.",
    kinds: [
      [
        "Un modelo 3D",
        "Las nebulosas y las galaxias son modelos 3D hechos con medidas publicadas, con la luz tomada de fotografías de telescopio (de larga exposición); las que aún no tienen modelo son un resplandor suave de su tamaño. Para el ojo, el mismo gas es un tenue resplandor gris. Una ficha puede mostrar la fotografía junto a su modelo."
      ],
      [
        "Un mapa sobre un modelo",
        "Los planetas y las lunas son globos que llevan mapas hechos con imágenes de naves, algunos suavizados por un artista. Las naves son modelos 3D: los archivos publicados por la NASA cuando existen, y modelos nuestros hechos a partir de medidas e imágenes publicadas. Cada tarjeta dice cuál. La luz que reciben se calcula para el momento mostrado."
      ],
      [
        "Una recreación artística",
        "Nadie ha visto la superficie de un planeta de otra estrella. Esas caras se imaginan a partir de un tamaño y una temperatura medidos, y sus fichas lo dicen."
      ]
    ],
    foot: "A veces se cambian los tamaños y las distancias para que algo pueda verse siquiera. Cuando es así, la ficha o la imagen lo dice."
  },
  debris: {
    title: "Basura en órbita",
    reading: "Leyendo el catálogo, unos 1.5 MB",
    failed: "No se pudo leer el catálogo.",
    retry: "Intentar de nuevo",
    empty: "El catálogo no lista nada en órbita.",
    lead: "{gone} de los {total} objetos que se siguen en órbita ya no funcionan.",
    kinds: {
      debris: "fragmentos de basura",
      rocket: "cuerpos de cohete agotados",
      dead: "satélites muertos",
      working: "satélites en funcionamiento"
    },
    bandsTitle: "Por altura",
    bands: {
      low: "Menos de 600 km",
      crowded: "De 600 a 1 000 km",
      upper: "De 1 000 a 2 000 km",
      medium: "De 2 000 a 34 000 km",
      geo: "Alrededor de 36 000 km",
      beyond: "Más allá de 37 600 km",
      stretched: "Órbitas alargadas"
    },
    bandAria: "{band}: {total} en total. {debris} fragmentos de basura, {rocket} cuerpos de cohete, {dead} satélites muertos, {working} en funcionamiento.",
    show: "Mostrar en el mapa",
    hide: "Ocultar del mapa",
    showTitle: "Cada fragmento de basura y cada cohete agotado, coloreados por tipo",
    drawn: "{n} puntos: el gris es basura y el amarillo un cohete agotado. Cada uno está a su altura e inclinación reales, en un lugar inventado de su órbita.",
    storiesTitle: "Del catálogo",
    oneObject: "Un objeto",
    objects: "{n} objetos",
    oneLaunch: "un lanzamiento",
    launches: "{n} lanzamientos",
    oneThing: "Una cosa",
    things: "{n} cosas",
    storyLaunched: "{objects} de {launches} se sumaron al catálogo en la semana hasta el {date}.",
    storyCameDown: "Cayeron esa semana: {things}.",
    storyCameDownBiggest: "Cayeron esa semana: {things}; la mayor, {name}.",
    storyCloud: "La mayor nube de basura es la de {name}: {pieces} fragmentos que siguen en órbita.",
    storyClouds: "Las mayores nubes de basura: {name}, {pieces} fragmentos aún en órbita; después {name2}, {pieces2}, y {name3}, {pieces3}.",
    storyOldest: "Lo más antiguo que sigue en órbita es {name}, lanzado en {year}: {years} años de vueltas.",
    untracked: "Demasiado pequeños para seguirlos, según el modelo de la ESA: unos {mid} millones de fragmentos de 1 a 10 cm y {small} millones de 1 mm a 1 cm, con datos de {when}. Una estimación, no un recuento.",
    untrackedSource: "Estadísticas del entorno espacial de la ESA",
    honesty: "Contado a partir del catálogo de CelesTrak leído el {date}: lo que el radar puede seguir, a partir de unos 10 cm de ancho. Los fragmentos más pequeños son mucho más numerosos y no están en ningún catálogo. Dónde está un punto a lo largo de su órbita es ilustrativo.",
    drawnPlaced: "{n} puntos: el gris es basura y el amarillo un cohete agotado. {placed} están donde los pone su propio conjunto de elementos; los otros {rest} están a su altura e inclinación reales, en un lugar inventado de la órbita.",
    honestyPlaced: "Contado a partir del catálogo de CelesTrak leído el {date}: lo que el radar puede seguir, a partir de unos 10 cm de ancho. Los fragmentos más pequeños son mucho más numerosos y no están en ningún catálogo. Los lugares vienen de los conjuntos de elementos de CelesTrak del {built}; un punto sin conjunto de elementos publicado está en un lugar inventado de su órbita, y su ficha lo dice."
  },
  klassFar: {
    dwarf: "Planeta enano",
    interstellar: "Objeto interestelar"
  },
  moments: {
    title: "Para qué estás aquí",
    wonder: {
      id: "wonder",
      label: "Asombro",
      hint: "Vuela y toca cualquier cosa."
    },
    now: {
      id: "now",
      label: "Ahora",
      hint: "Lo que hay sobre tu cabeza este minuto."
    },
    next: {
      id: "next",
      label: "Después",
      hint: "Lo que viene y cuándo."
    }
  },
  audio: {
    on: "Sonido: activado",
    off: "Sonido: desactivado",
    toggleTitle: "Música y sonidos. Desactivados hasta que los actives; se recuerda en este dispositivo.",
    mute: "Silenciar",
    unmute: "Sonido",
    muteTitle: "Desactivar la música y los sonidos",
    unmuteTitle: "Activar la música y los sonidos",
    panelTitle: "Sonido",
    panelNote: "Una banda sonora tranquila para el mapa y sus viajes. No se descarga nada hasta que la actives.",
    creditsLine: "Música y sonidos: {credits}",
    narrationCredit: "Narración: una voz sintética, Kokoro-82M (af_heart), Apache-2.0"
  },
  dwarfLook: {
    colour: "Dibujado del color que mide su luz (B−V {bv}, V−R {vr}), tan brillante como lo refleja su superficie (albedo {albedo}) en una escala comprimida para que el más oscuro de estos mundos aún se vea.",
    colourRed: "Dibujado del color que mide su luz (B−V {bv}, V−R {vr}), una de las cosas más rojas del Sistema Solar, tan brillante como lo refleja su superficie (albedo {albedo}) en una escala comprimida para que el más oscuro de estos mundos aún se vea.",
    shapeEgg: "Su forma es el huevo que midieron su curva de luz y una ocultación estelar de 2017, de {a} × {b} × {c} km.",
    shapeMeasured: "Su forma es la que midieron las ocultaciones estelares.",
    shapeUnknown: "Su forma nunca se ha medido, así que se dibuja redonda.",
    ring: "Su anillo está a su distancia, anchura y opacidad medidas; no se dibuja cómo está inclinado el anillo en el cielo.",
    faintRings: "Sus dos anillos, hallados en 2023, son demasiado tenues para verse con su opacidad real, así que no se dibujan.",
    surface: "Ningún telescopio ha resuelto su superficie: no se dibuja nada en ella, y se dibuja quieto, sin girar.",
    source: "Cifras: {src}."
  },
  worldFace: {
    titan: {
      title: "Titán, de dos maneras",
      modes: {
        own: "Infrarrojo",
        radar: "Radar"
      },
      notes: {
        own: "El suelo de Titán como lo vio la cámara de la Cassini a través de la bruma, con luz del infrarrojo cercano (938 nm), en el naranja de la bruma. Los mares del norte se oscurecen siguiendo los contornos que dibujó el radar de la Cassini y, de cerca, donde el Sol se refleja en ellos, brillan: dónde cae el destello está calculado; su tamaño y su brillo son ilustrativos.",
        radar: "Franjas del suelo de Titán como las vio el radar de la Cassini a través de la bruma, de 2004 a 2015: lo brillante es terreno rugoso o inclinado hacia el radar, lo oscuro es liso, y los mares de metano y etano líquidos son negros. El gris es nuestro: el radar no tiene color. El radar vio el 61 % de Titán; entre sus franjas se ve, atenuado y en naranja, el mapa infrarrojo. USGS Astrogeology y NASA/JPL-Caltech, dominio público."
      }
    },
    venus: {
      title: "Venus, de dos maneras",
      modes: {
        own: "Nubes",
        surface: "Suelo"
      },
      notes: {
        own: "Las cimas de las nubes, que es todo lo que un ojo o un telescopio ven de Venus.",
        surface: "El suelo bajo las nubes, cartografiado por radar desde la órbita por la Magellan de la NASA entre 1990 y 1992. Lo brillante es terreno rugoso y lo oscuro, liso. El naranja está añadido, y las franjas que Magellan no cubrió se rellenan desde sus bordes. Está iluminado por el Sol como si las nubes no estuvieran: sus montañas y escarpes, según el altímetro de Magellan y dibujados seis veces más altos, proyectan sus sombras. No se mueve con las nubes."
      }
    },
    jupiter: {
      title: "Júpiter, de dos maneras",
      modes: {
        own: "Mapa del artista",
        hubble: "Como lo vio Hubble"
      },
      notes: {
        own: "Un mapa del artista, hecho a partir de imágenes de naves y suavizado (Solar System Scope). Es la imagen que la mayoría de la gente conoce.",
        hubble: "Júpiter tal como lo cartografió Hubble el 11 de diciembre de 2025. Las bandas están donde estaban ese día, y ninguna nube está donde está hoy. Los colores son los de los filtros rojo, verde y violeta de Hubble, un poco más amarillos de lo que vería un ojo. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, adaptado."
      }
    },
    saturn: {
      title: "Saturno, de dos maneras",
      modes: {
        own: "Mapa del artista",
        hubble: "Como lo vio Hubble"
      },
      notes: {
        own: "Un mapa del artista, hecho a partir de imágenes de naves y suavizado (Solar System Scope). Es la imagen que la mayoría de la gente conoce.",
        hubble: "Saturno tal como lo cartografió Hubble el 29 de agosto de 2025, en sus filtros rojo, verde y violeta, un poco más amarillo de lo que vería un ojo. La franja del ecuador que los anillos taparon ese día se rellena con las nubes de ambos lados. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, adaptado."
      }
    },
    uranus: {
      title: "Urano, de dos maneras",
      modes: {
        own: "Mapa del artista",
        hubble: "Como lo vio Hubble"
      },
      notes: {
        own: "Un mapa del artista, hecho a partir de imágenes de naves y suavizado (Solar System Scope). Es la imagen que la mayoría de la gente conoce.",
        hubble: "Urano tal como lo cartografió Hubble el 23 de octubre de 2025. El planeta está de costado, con su polo norte hacia nosotros, así que Hubble solo vio la mitad norte; a la mitad sur se le da el color del ecuador, no se adivina. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, adaptado."
      }
    },
    neptune: {
      title: "Neptuno, de dos maneras",
      modes: {
        own: "Mapa del artista",
        hubble: "Como lo vio Hubble"
      },
      notes: {
        own: "Un mapa del artista, hecho a partir de imágenes de naves y suavizado (Solar System Scope). Es la imagen que la mayoría de la gente conoce.",
        hubble: "Neptuno tal como lo cartografió Hubble el 24 de agosto de 2025: más pálido que las imágenes famosas. El extremo norte quedaba fuera de la vista de Hubble y se le da el color de las últimas nubes que vio, no se adivina. NASA, ESA, A.A. Simon, M.H. Wong (OPAL), CC BY 4.0, adaptado."
      }
    }
  },
  exposure: {
    panelTitle: "Exposición",
    modes: {
      eye: "Ojo",
      camera: "Cámara",
      deep: "Profunda"
    },
    notes: {
      eye: "Lo que verías desde un lugar oscuro: tenue y gris.",
      camera: "Una exposición larga: minutos de luz, como la conserva una cámara.",
      deep: "Un procesado de observatorio: se realza el gas más tenue."
    },
    real: "El gas es real, y tenue: para el ojo ante un telescopio es un resplandor gris, porque el ojo nocturno no ve color. El mapa lo dibuja como un modelo 3D; la fotografía que muestra el deslizador es una exposición larga.",
    colours: {
      broadband: "Se tomó con filtros de color de banda ancha ({filters}), así que los colores se acercan a lo que vería un ojo mucho más sensible.",
      mixed: "Se tomó con filtros de color de banda ancha y uno estrecho para el hidrógeno incandescente ({filters}), así que el gas rojo es aquí más intenso de lo que lo vería un ojo.",
      narrowband: "Sus colores están asignados: cada uno es la luz de un solo gas a través de un filtro estrecho ({filters}), elegidos para mostrar la estructura, no lo que vería un ojo.",
      infrared: "Se tomó en luz infrarroja, que ningún ojo puede ver ({filters}), así que todos los colores de aquí están elegidos: muestra lo que hay, no lo que vería un ojo.",
      unstated: "Su archivo no dice qué filtros se usaron, así que no decimos si estos son los colores que vería un ojo."
    },
    part: "Muestra {part}, no su totalidad.",
    creditLead: "Imagen: ",
    creditTail: " · {licence}, con los bordes atenuados y el cielo oscurecido por nosotros"
  },
  look: {
    panelTitle: "Aspecto",
    modes: {
      measured: "Medido",
      film: "Cine"
    },
    titles: {
      measured: "Solo lo medido o modelado, a ritmo real",
      film: "Añade detalle generado y tiempo atmosférico ilustrativo"
    }
  },
  lookSaid: {
    measured: "Aspecto Medido: no se dibuja nada generado ni ilustrativo.",
    film: "Aspecto Cine: se dibujan detalle generado y tiempo atmosférico ilustrativo.",
    worlds: {
      saturn: "Clima: las bandas se mueven a las velocidades del viento que midió Cassini. Movimiento modelado, no las nubes de hoy."
    },
    also: {
      venus: "Se ha informado de rayos en Venus, pero aún se debate; no se dibuja ninguno."
    },
    turning: {
      jupiter: "De cerca, el Óvalo BA y tres óvalos blancos giran donde el mapa los tiene."
    },
    poles: {
      jupiter: "Los ciclones alrededor de cada polo están modelados a partir de las observaciones de Juno de 2017, ocho alrededor del polo norte y cinco alrededor del polo sur: una reconstrucción, no una fotografía."
    },
    sun: {
      measured: "Aspecto Medido: el grano generado está desactivado, y la corona y las protuberancias se mantienen quietas.",
      film: "Aspecto Cine: el grano se genera, y la corona y las protuberancias se mueven como se dibujan, no como se miden."
    }
  },
  otherLight: {
    panelTitle: "Otras luces",
    bands: {
      visible: "Visible",
      nearinfrared: "Infrarrojo cercano",
      infrared: "Infrarrojo medio",
      microwave: "Microondas",
      gamma: "Rayos gamma"
    },
    notes: {
      visible: "El cielo como lo ven los ojos y las cámaras.",
      nearinfrared: "Infrarrojo cercano, en falso color: luz estelar a través del polvo.",
      infrared: "Infrarrojo medio, en falso color: polvo cálido y estrellas frías.",
      microwave: "Microondas, como brillo: la Galaxia sobre la luz más antigua.",
      gamma: "Rayos gamma, en falso color: púlsares, blazares, resplandor de rayos cósmicos."
    },
    colours: {
      nearinfrared: "El rojo es 2.2 µm, el verde 1.7 µm, el azul 1.2 µm (2MASS)",
      infrared: "El rojo es 22 µm, el verde 4.6 µm, el azul 3.4 µm (WISE)",
      microwave: "Una sola banda, 94 GHz, dibujada como brillo (WMAP)",
      gamma: "El rojo es de 0.3 a 1 GeV, el verde de 1 a 3, el azul por encima de 3 (Fermi)"
    },
    mixLabel: "Del cielo visible a {band}",
    mixLabelFrom: "De {from} a {band}",
    mixValue: "{pct} % {band}",
    fromLabel: "Desde",
    fromGroup: "La luz desde la que empieza el control",
    blink: "Parpadear",
    blinkTitle: "Saltar al otro extremo del control deslizante",
    whyPair: { nearinfrared_infrared: "El infrarrojo cercano atraviesa el polvo; el medio lo ve brillar." },
    whyAny: "Dos luces, un cielo: cada una muestra lo que la otra oculta.",
    loading: "Descargando la imagen de todo el cielo.",
    failed: "Esa imagen no llegó. El cielo sigue como estaba.",
    creditLead: "Sondeo: ",
    creditAnd: " y ",
    creditTail: ". Teselas: CDS, Estrasburgo."
  },
  overlay: {
    panelTitle: "Datos de la Tierra",
    keyTitle: "En el globo ahora",
    keyOff: "Quitarlo",
    keyOffTitle: "Mostrar la Tierra tal como es",
    none: "Ninguno",
    loading: "Pidiendo la imagen a la NASA.",
    failed: "Esa imagen no llegó. El globo sigue como estaba.",
    noEarth: "Se muestra en la Tierra, cuando está a la vista.",
    line: "{what} {dated} {made} {credit}",
    dated: {
      daily: "La imagen es del {date}.",
      monthly: "La imagen es la media de {date}."
    },
    made: {
      measured: "Medido desde la órbita; despejado donde no se vio nada.",
      analysed: "Medido, con los huecos rellenados.",
      modelled: "Un modelo meteorológico alimentado con mediciones, no una imagen directa."
    },
    credit: "Datos: {credit}, a través de NASA GIBS. Un mapa de datos, no una fotografía.",
    wind: {
      title: "Viento",
      loading: "Pidiendo el campo de viento.",
      failed: "El campo de viento no llegó. El globo sigue como estaba.",
      what: "El viento a diez metros del suelo; el color es su velocidad.",
      dated: "El pronóstico es para el {date}, {time} UTC.",
      mean: "Unos {mean} m/s de media, hasta {max}.",
      sped: "Las líneas mueven {n} horas de viento en un segundo.",
      spedDay: "Las líneas mueven un día de viento en un segundo.",
      still: "Cada línea es un trozo del flujo, detenido.",
      credit: "Datos: {credit}. Un modelo meteorológico, no una medición."
    },
    currents: {
      title: "Corrientes oceánicas",
      loading: "Pidiendo las corrientes oceánicas.",
      failed: "Aquí no están las corrientes oceánicas de hoy. El globo sigue como estaba.",
      what: "Corrientes en la superficie del mar; el color es la temperatura del agua.",
      dated: "Calculadas a partir de la altura del mar que midieron los satélites el {date}: el flujo estable, sin mareas ni deriva del viento, con menos certeza en el ecuador.",
      tempDated: "Temperatura medida el {date}, con los huecos rellenados.",
      tempMissing: "Una línea gris es agua sin temperatura en los datos.",
      sped: "Las líneas mueven {n} días de deriva en un segundo; una línea larga es agua rápida.",
      spedHours: "Las líneas mueven {n} horas de deriva en un segundo; una línea larga es agua rápida.",
      still: "Cada línea es un trozo del flujo, detenido; una larga es agua rápida.",
      credit: "Datos: {credit}."
    },
    legendAria: "{title}, de {low} a {high} {unit}",
    legendHigh: "{high} {unit}"
  },
  figures: {
    line: "Las figuras son una tradición, dibujadas por nosotros; las estrellas de sus esquinas están a sus distancias medidas.",
    lineSky: "Las figuras son una tradición, dibujadas por nosotros, sobre las estrellas tal como se ven desde la Tierra.",
    ecliptic: "La línea de trazos es la eclíptica, el camino del Sol a lo largo del año.",
    distance: "{n} a. l.",
    namedDistance: "{name}, {n} a. l."
  },
  colourKey: {
    title: "Color según",
    unknown: "no se conoce para estos",
    scope: "Cuenta lo que se dibuja desde aquí, en las capas activas.",
    byLayer: "La forma es lo que es; el color es su capa.",
    crewed: "de ellos, construidos para llevar tripulación",
    swarm: "de ellos, en una gran constelación"
  },
  trajectory: {
    label: "Su trayectoria, la próxima vuelta y media",
    ariaLabel: "Altura a lo largo del tiempo y traza sobre la Tierra en un mapa plano",
    km: "{n} km",
    now: "ahora",
    laps: "1½ vueltas después",
    north: "N",
    south: "S",
    note: "Calculada con los mismos elementos que el punto; el mapa es el suelo justo debajo de él."
  },
  timeFacts: {
    label: "Los próximos 90 minutos",
    barLabel: "Luz del Sol y sombra durante los próximos 90 minutos: {parts}",
    barSunlit: "{mins} min a la luz del Sol",
    barShadow: "{mins} min en la sombra de la Tierra",
    now: "ahora",
    end: "+90 min",
    entersShadowIn: "Entra en la sombra de la Tierra en {mins}",
    entersSunlightIn: "Sale a la luz del Sol en {mins}",
    entersShadowAt: "Entra en la sombra de la Tierra a las {time}",
    entersSunlightAt: "Sale a la luz del Sol a las {time}",
    allSunlit: "A la luz del Sol durante todos los próximos 90 minutos",
    allShadow: "En la sombra de la Tierra durante todos los próximos 90 minutos",
    minutes: "{n} min",
    underAMinute: "menos de un minuto",
    lapIn: "Completa esta vuelta en {mmss}",
    lapAt: "Completa esta vuelta a las {time}",
    orbit: "Órbita {n} desde el lanzamiento",
    orbitNote: "Deducido: el recuento del catálogo en la época de los elementos, más las vueltas desde entonces.",
    launched: "Lanzado en {year}",
    nowSunlit: "A la luz del Sol",
    nowShadow: "En la sombra de la Tierra",
    shadowIn: "sombra en {mins}",
    sunlightIn: "sol en {mins}",
    shadowAt: "sombra a las {time}",
    sunlightAt: "sol a las {time}",
    lapEndsIn: "la vuelta termina en {mmss}",
    lapEndsAt: "la vuelta termina a las {time}"
  },
  train: {
    label: "En un tren de satélites",
    oneOf: "Uno de {n} lanzados juntos ({designator}).",
    youLead: "Este va en cabeza.",
    leads: "{name} va en cabeza; este es el número {position} de la fila.",
    stillRaising: "Todavía sube como una sola fila, a unos {alt} km de altura: la hilera de luces de la que habla la gente.",
    spreadOut: "Ya está disperso, a unos {alt} km de altura; ya no es una fila en el cielo."
  },
  aboard: {
    label: "También a bordo",
    openTitle: "Abrir la ficha de esto",
    note: "Estos no tienen un punto propio. Están exactamente donde está esta nave, porque están atornillados a ella.",
    backTitle: "Abrir la ficha de la nave que lleva esto"
  },
  myth: {
    label: "Se dice a menudo",
    line: "{claim} — {correction}",
    contested: "Se dice a menudo, y es realmente discutido: {claim} — {correction}"
  },
  source: {
    prefix: "Fuente",
    unknown: "Fuente no registrada",
    fetched: "leído {age}",
    waypoint: "Posición: punto de ruta de la NASA del sol {sol} ({date})"
  },
  photo: {
    title: "Componer una imagen",
    barLabel: "Imagen",
    shapesLabel: "Formato",
    shapes: {
      "16:9": "16:9",
      "1:1": "1:1",
      "4:5": "4:5",
      "9:16": "9:16"
    },
    shapeTitle: "Encuadrar la imagen en {shape}",
    caption: "Pie de foto",
    captionTitle: "La tira con el nombre, la fecha y la dirección",
    save: "Guardar imagen",
    saveTitle: "Guardar lo que hay dentro del marco como JPEG",
    saveTitlePng: "Guardar lo que hay dentro del marco como PNG",
    timeLabel: "Hora",
    earlier: "Antes",
    later: "Después",
    timeTitle: "{dir}, en pasos de {unit}, como avanza el indicador de hora",
    lens: "Objetivo",
    lensValue: "{n}°",
    lensTitle: "Campo de visión, {n} grados. Estrecho es un teleobjetivo; ancho abarca más",
    png: "PNG",
    pngTitle: "Guardar sin pérdida, en un archivo más grande",
    share: "Compartir",
    shareTitle: "Pasar la imagen al menú de compartir de este dispositivo",
    sharedSaved: "Este dispositivo no quiso compartirla. Se guardó la imagen en su lugar",
    done: "Salir del modo foto",
    making: "Haciendo la imagen",
    saved: "Imagen guardada",
    failed: "No se pudo hacer la imagen en este momento",
    honesty: "Dibujado a partir de posiciones medidas, no una fotografía"
  },
  tonight: {
    title: "Esta noche",
    placeGuess: "Cerca de {place}, deducido de tu zona horaria",
    placeSet: "Desde {place}",
    placeMine: "Desde cerca de tu lugar",
    placeShared: "Desde {place}, compartido contigo",
    noPlace: "Fija dónde estás para ver qué pasa por encima.",
    coords: "{lat}, {lon}",
    working: "Calculando los pasos de esta noche…",
    passLine: "{name} · {time} · del {from} al {to}, {fists} en su punto más alto ({deg}°) · {mins} min",
    startsIn: "Empieza en {countdown}",
    startsAt: "Empieza a las {time}",
    upNow: "Visible ahora, mira hacia el {dir}",
    showMe: "Muéstramelo",
    showMeTitle: "Abrir el cielo desde tu lugar, mirando hacia donde sale",
    guessCaveat: "Lugar supuesto: indica tu ciudad para ver horas reales.",
    satLaunched: "un satélite lanzado en {year}",
    rocketLaunched: "una etapa de cohete agotada, lanzada en {year}",
    setPlace: "Indica tu lugar",
    unitRises: "sale",
    unitHigh: "en su punto más alto",
    unitLong: "min a la vista",
    degrees: "{deg}°",
    path: "Del {from} al {to}",
    rowDetail: "{time} · {deg}° arriba · {mins} min",
    nothingTonight: "Esta noche no pasa nada brillante sobre ti.",
    nextPass: "Siguiente: {when} · {name}",
    nothingAtAll: "Tres días sin nada brillante sobre ti.",
    darkFrom: "Oscuro desde las {time}",
    darkUntil: "Oscuro hasta las {time}",
    darkNow: "Oscuro ahora",
    neverDark: "Esta noche no oscurece",
    moonRises: "Luna {pct} %, sale a las {time}",
    moonUp: "Luna {pct} %, visible ahora",
    moonDown: "Luna {pct} %, bajo el horizonte",
    more: "Más pasos",
    fewer: "Menos pasos",
    arcLabel: "Su trayecto por el cielo: sale por el {from}, llega a {deg}° en su punto más alto y se pone por el {to}",
    cardinals: {
      N: "N",
      E: "E",
      S: "S",
      W: "O"
    },
    best: {
      title: "Lo mejor de esta noche",
      nothing: "Esta noche nada destaca.",
      rowTitle: "Mostrarlo en el cielo",
      passLine: "{t0} {d0} · {t1} {deg}° {d1} · {t2} {d2}",
      mag: "mag {mag}",
      passAria: "{name}: aparece a las {t0} {d0}; máx. a las {t1}, {deg}° {d1}; fin a las {t2} {d2}; mag. {mag}.",
      fades: "Se apaga en la sombra de la Tierra antes de ponerse.",
      appears: "Sale de la sombra de la Tierra a media altura.",
      notVisible: "No visible: el cielo está claro o está en sombra.",
      rocket: "Cuerpo de cohete · {name}",
      debris: "Basura · {name}",
      planetLine: "mejor {time} · {deg}° arriba, {dir}",
      moonTitle: "Luna · {phase} · {pct} %",
      moonSets: "se pone a las {time}",
      moonRises: "sale a las {time}",
      moonAllNight: "visible toda la noche",
      phases: {
        new: "nueva",
        waxingCrescent: "creciente",
        firstQuarter: "cuarto creciente",
        waxingGibbous: "gibosa creciente",
        full: "llena",
        waningGibbous: "gibosa menguante",
        lastQuarter: "cuarto menguante",
        waningCrescent: "menguante"
      },
      showerLine: "hasta {zhr}/h · mejor {time}, {dir}",
      dsoLine: "mejor {time} · {deg}° arriba, {dir} · {how}",
      dsoNeeds: {
        eye: "a ojo",
        binoculars: "prismáticos"
      },
      view: "Mi vista",
      viewHeight: "A qué altura debe estar",
      facings: {
        any: "Todo",
        n: "Norte",
        e: "Este",
        s: "Sur",
        w: "Oeste"
      },
      facingTitles: {
        any: "Todo el cielo",
        n: "Solo lo mejor del norte",
        e: "Solo lo mejor del este",
        s: "Solo lo mejor del sur",
        w: "Solo lo mejor del oeste"
      },
      heights: {
        "0": "Cualquier altura",
        "15": "Más de 15°",
        "30": "Más de 30°"
      },
      viewNothing: "Esta noche no pasa nada por esa parte del cielo.",
      darkHours: "Oscuro de {from} a {to}",
      moonless: "sin Luna, una noche oscura",
      moonBright: "La Luna al {pct} % oculta las estrellas débiles",
      moonFaint: "Luna {pct} %, poca luz",
      neverDark: "Esta noche no oscurece.",
      markEnds: "{time} {dir}",
      markPeak: "{time} {deg}°",
      honesty: "Calculado para tu lugar. El brillo es una estimación."
    },
    settings: "Más ajustes del cielo",
    skybar: {
      title: "El cielo",
      field: "Campo de visión",
      fields: {
        eye: "Ojo",
        binoculars: "Prismáticos",
        telescope: "Telescopio"
      },
      fieldNotes: {
        eye: "Tan ancho como ves. Desplaza o pellizca para acercar.",
        binoculars: "Un campo de 7°: salen estrellas más débiles.",
        telescope: "Un campo de 1°: los planetas se convierten en discos."
      },
      following: "Siguiendo a {name}. Arrastra para soltar.",
      followSet: "{name} se puso; la vista lo soltó.",
      show: "Líneas y nombres",
      toggles: {
        figures: "Figuras",
        names: "Nombres",
        art: "Dibujos",
        bounds: "Fronteras",
        sunPath: "Camino del Sol",
        equator: "Ecuador",
        grid: "Cuadrícula",
        starGrid: "Cuadrícula estelar",
        meteors: "Meteoros",
        trails: "Estelas",
        seeThrough: "Suelo transparente"
      },
      toggleTitles: {
        seeThrough: "Dibujar el suelo transparente, para encontrar lo que hay bajo el horizonte",
        figures: "Las figuras de las constelaciones",
        names: "Nombres de constelaciones y de estrellas brillantes",
        sunPath: "El camino que siguen el Sol, la Luna y los planetas",
        equator: "El ecuador del cielo, sobre el de la Tierra",
        grid: "Altura y dirección, con la línea norte-sur",
        starGrid: "La cuadrícula sobre la que se cartografían las estrellas",
        art: "Las figuras occidentales como dibujos, de Johan Meuris",
        bounds: "Las fronteras oficiales de las 88 constelaciones",
        meteors: "Estelas de las lluvias activas esta noche, al ritmo de esta noche",
        trails: "Última hora de cada estrella brillante, en exposición larga"
      },
      time: "Hora en el cielo",
      timeNow: "Ahora",
      timeNowTitle: "Volver al presente",
      timeDusk: "Anochecer",
      timeMidnight: "Medianoche",
      timeDawn: "Amanecer",
      timeTitles: {
        dusk: "El final del crepúsculo civil de esta tarde",
        midnight: "La mitad de la noche",
        dawn: "El comienzo del crepúsculo civil de la mañana"
      },
      timeStrip: "Arrastra para girar el cielo",
      timeTicks: {
        dusk: "Ocaso",
        midnight: "0 h",
        dawn: "Alba"
      },
      timeStripAria: "La hora del cielo: arrastra o usa las flechas, diez minutos por paso",
      timeAt: "{time} · {phase}",
      timePhases: {
        day: "día",
        golden: "Sol bajo",
        civil: "crepúsculo civil",
        nautical: "crepúsculo náutico",
        astronomical: "último crepúsculo",
        night: "noche"
      },
      timeFar: "Sin satélites tan lejos de hoy: sus órbitas caducan.",
      eyepiece: "Ocular",
      eyepieces: {
        low: "Bajo · 1°",
        medium: "Medio · 30′",
        high: "Alto · 12′"
      },
      eyepieceTitles: {
        low: "Un campo de un grado: dos Lunas llenas de ancho",
        medium: "Medio grado: toda la Luna",
        high: "Una quinta parte de grado: los planetas como discos"
      },
      centre: "Qué hay en el centro",
      centreTitle: "Nombrar lo que hay en el centro de la vista; Intro abre su ficha",
      con: {
        kind: "constelación",
        label: "{name}, una constelación.",
        inside: "en {name}"
      },
      landscape: {
        city: "Horizonte: el de una ciudad, dibujado. No tu calle.",
        hills: "Horizonte: colinas, dibujadas. No las tuyas.",
        coast: "Mar al {dir}, según el mapa del agua. Tierra dibujada.",
        real: "Horizonte: el terreno real, según {what}. Sin edificios ni árboles."
      },
      artWesternOnly: "Los dibujos son de las figuras occidentales",
      culture: "De quién es el cielo",
      cultures: {
        western: "Occidental",
        chinese: "Chino",
        maori: "Maorí",
        hawaiian: "Hawaiano",
        samoan: "Samoano",
        tongan: "Tongano",
        norse: "Nórdico",
        boorong: "Boorong"
      },
      cultureNotes: {
        western: "Las 88 constelaciones acordadas por los astrónomos en 1922.",
        chinese: "Unos 300 asterismos pequeños. Una lectura de un cielo vivo.",
        maori: "Seis figuras. Los nombres varían entre iwi; el cielo está vivo.",
        hawaiian: "Líneas estelares de navegantes, aún usadas para guiarse.",
        samoan: "Catorce figuras de la tradición samoana. Una tradición viva.",
        tongan: "Caminos y figuras estelares de Tonga. Una tradición viva.",
        norse: "Seis figuras, una reconstrucción del cielo nórdico.",
        boorong: "El cielo de una familia boorong, contado en 1857. Vivo aún."
      },
      cultureCredits: {
        western: "Dibujos: Johan Meuris, para Stellarium, Free Art License. Carina, Puppis y Vela comparten un dibujo; Serpens no tiene ninguno.",
        chinese: "Figuras: Sun Shuwei y Karrie Berglund, para Stellarium, CC BY-SA 4.0. Una reconstrucción documentada.",
        maori: "Figuras: Dan Smale, para Stellarium, CC BY-SA 4.0. Una reconstrucción documentada.",
        hawaiian: "Figuras: según Nainoa Thompson, por Kamehameha Schools Kapālama, para Stellarium, CC BY-SA 4.0.",
        samoan: "Figuras: Jake Fitisemanu con custodios samoanos, para Stellarium, CC BY-SA 4.0. Una reconstrucción documentada.",
        tongan: "Figuras: Dan Smale, para Stellarium, CC BY-SA 4.0. Una reconstrucción documentada a partir de fuentes limitadas.",
        norse: "Figuras: Jonas Persson, para Stellarium, CC BY-SA 4.0. Una reconstrucción, no un registro.",
        boorong: "Figuras: John Morieson y Alex Cherney, para Stellarium, CC BY-SA 4.0. Una lectura de un cielo vivo."
      },
      meteorNote: "{name}: unos {n} por hora en tu cielo.",
      meteorFew: "{name}: menos de uno por hora en tu cielo.",
      meteorDown: "{name}: radiante abajo, sin estelas.",
      meteorHonest: "El ritmo es un modelo; las estelas son ilustrativas.",
      meteorSporadic: "Esta noche no hay lluvia. Fuente antihelio: {n} por hora.",
      darkness: "Tu cielo",
      darknessModes: {
        city: "Ciudad",
        town: "Pueblo",
        dark: "Lugar oscuro"
      },
      darknessAuto: "Auto",
      darknessAutoTitle: "Leer el tipo de cielo a partir de las luces nocturnas de tu lugar",
      darknessBy: {
        place: "Estimado con el mapa de luces nocturnas de la NASA en tu lugar.",
        reading: "Leyendo las luces nocturnas de tu lugar.",
        unread: "No se pudo leer el mapa de luces nocturnas: elige tu cielo.",
        trip: "Fijado por esta parada del viaje."
      },
      darknessNotes: {
        city: "Ciudad: estrellas hasta magnitud 4, sin Vía Láctea.",
        town: "Afueras de un pueblo: estrellas hasta magnitud 5.3.",
        dark: "Lugar oscuro: estrellas hasta 6.5 y la Vía Láctea."
      },
      point: {
        row: "Apunta con tu teléfono",
        on: "Apunta con tu teléfono",
        title: "Levanta el teléfono: la vista gira con él",
        note: "Levanta el teléfono al cielo y gira; la vista te sigue.",
        noPlace: "Necesita tu lugar, para saber dónde está el norte.",
        denied: "Sin permiso para el sensor de movimiento. Puedes arrastrar.",
        deniedHow: "Para permitirlo, recarga y elige Permitir cuando pregunte.",
        none: "Ningún sensor de movimiento responde. Puedes arrastrar.",
        unsupported: "El navegador no da sensor de movimiento. Puedes arrastrar.",
        lineUpWith: "¿No coincide? Arrastra hasta que {name} encaje.",
        lineUpPlain: "¿No coincide? Arrastra hasta alinear una estrella brillante.",
        lined: "Alineado a mano, a {n}° de la brújula.",
        reset: "Deshacer la alineación",
        resetTitle: "Volver al norte de la propia brújula",
        accuracy: "La brújula indica una precisión de unos {n}°.",
        relative: "Aquí no hay brújula. Arrastra el cielo para alinearlo.",
        declination: "Norte verdadero: brújula corregida {n}° al {dir}.",
        east: "este",
        west: "oeste",
        honest: "Norte según la brújula del teléfono; el metal lo desvía."
      },
      red: "Luz roja",
      redTitle: "Poner la página en rojo para que tus ojos sigan acostumbrados a la oscuridad",
      honesty: "Estrellas medidas, planetas calculados, aire modelado, tierra dibujada."
    }
  },
  tripQuiz: {
    "open": "Tres preguntas",
    "openTitle": "Tres preguntas sobre este viaje; cada respuesta está en una de sus paradas",
    "intro": "Cada respuesta está en una de las paradas de este viaje.",
    "groupLabel": "Pregunta {n} de {total}",
    "right": "Correcto.",
    "wrong": "No del todo. La respuesta: {answer}",
    "from": "Dónde lo dice el viaje: parada {n}, {title}",
    "score": "{n} de {total} correctas",
    "kept": "Se guarda solo en este navegador.",
    "again": "Preguntar otra vez",
    "trips": {
      "people-in-space": [
        {
          "q": "¿Cuánto tarda la estación espacial en dar una vuelta a la Tierra?",
          "a": [
            "Alrededor de un día",
            "Unos 93 minutos",
            "Unos ocho minutos"
          ]
        },
        {
          "q": "¿Cuántos amaneceres ve al día la tripulación de la estación?",
          "a": [
            "Uno, como nosotros",
            "Quince o dieciséis",
            "Unos cien"
          ]
        },
        {
          "q": "¿Cuántas personas viven a la vez en Tiangong?",
          "a": [
            "Tres",
            "Siete",
            "Doce"
          ]
        }
      ],
      "moon-landings": [
        {
          "q": "¿Cuánto tiempo estuvieron Neil Armstrong y Buzz Aldrin en la Luna?",
          "a": [
            "Unas dos horas",
            "21 horas y 36 minutos",
            "Tres días"
          ]
        },
        {
          "q": "¿Quién conducía el rover Lunojod 1?",
          "a": [
            "Dos cosmonautas a bordo",
            "Un equipo de cinco controladores en la Tierra",
            "Nadie: elegía su propio camino"
          ]
        },
        {
          "q": "Chang’e 4 aterrizó en la cara de la Luna que nunca nos mira. ¿Cómo hablaba con la Tierra?",
          "a": [
            "A través de un satélite repetidor, Queqiao",
            "Directamente con la Tierra por radio",
            "Nunca pudo"
          ]
        }
      ],
      "outer-solar-system": [
        {
          "q": "¿Por qué Ío tiene cientos de volcanes?",
          "a": [
            "Es la luna más cercana al Sol",
            "Júpiter y otras dos lunas no dejan de amasarla",
            "Los cometas no dejan de chocar contra ella"
          ]
        },
        {
          "q": "¿Qué grosor tienen los anillos de Saturno en algunos sitios?",
          "a": [
            "Unos diez metros",
            "Unos mil kilómetros",
            "Tanto como el ancho de la Tierra"
          ]
        },
        {
          "q": "¿Cuántas naves espaciales han visitado Neptuno?",
          "a": [
            "Ninguna",
            "Una, la Voyager 2",
            "Cinco"
          ]
        }
      ],
      "the-sun-today": [
        {
          "q": "¿Cuánto tarda la luz del Sol en llegar a la Tierra?",
          "a": [
            "Nada de tiempo",
            "Unos ocho minutos y veinte segundos",
            "Alrededor de un día"
          ]
        },
        {
          "q": "¿Más o menos cada cuánto sube y baja el número de manchas solares?",
          "a": [
            "Cada año",
            "Más o menos cada once años",
            "Más o menos cada mil años"
          ]
        },
        {
          "q": "¿Cuántas Tierras cabrían dentro del Sol?",
          "a": [
            "Unas diez",
            "Unas mil",
            "Más de un millón"
          ]
        }
      ],
      "life-of-a-star": [
        {
          "q": "¿Qué hace brillar al Sol?",
          "a": [
            "Arde como un fuego de carbón",
            "En su interior convierte hidrógeno en helio",
            "Refleja la luz de otras estrellas"
          ]
        },
        {
          "q": "¿Qué queda en el centro de la nebulosa de la Hélice?",
          "a": [
            "Un agujero negro",
            "Una estrella pequeña y muy caliente: una enana blanca",
            "Nada en absoluto"
          ]
        },
        {
          "q": "¿Quién vio, en el año 1054, la explosión que dejó la nebulosa del Cangrejo?",
          "a": [
            "Astrónomos chinos",
            "Galileo, con su telescopio",
            "El telescopio espacial Hubble"
          ]
        }
      ],
      "black-holes": [
        {
          "q": "¿Qué es un agujero negro?",
          "a": [
            "Un agujero vacío en el espacio",
            "Un lugar donde la gravedad es tan fuerte que nada sale, ni siquiera la luz",
            "Una estrella que se ha apagado un tiempo"
          ]
        },
        {
          "q": "¿Cuánta masa tiene el agujero negro del centro de nuestra galaxia?",
          "a": [
            "Más o menos la del Sol",
            "Unos cuatro millones de veces la del Sol",
            "Tanta como toda la galaxia"
          ]
        },
        {
          "q": "Si cambiáramos el Sol por un agujero negro de la misma masa, ¿qué harían los planetas?",
          "a": [
            "Caer dentro",
            "Seguir en sus órbitas, y hacer mucho más frío",
            "Salir disparados al espacio"
          ]
        }
      ],
      "mars-where-we-have-driven": [
        {
          "q": "¿Cuánto dura un día en Marte?",
          "a": [
            "Cuarenta minutos más que el nuestro",
            "El doble que el nuestro",
            "La mitad que el nuestro"
          ]
        },
        {
          "q": "Opportunity se construyó para durar noventa días marcianos. ¿Cuánto tiempo siguió funcionando?",
          "a": [
            "Noventa días, como estaba previsto",
            "Más de catorce años",
            "Alrededor de un año"
          ]
        },
        {
          "q": "¿Cuántos vuelos hizo el pequeño helicóptero Ingenuity?",
          "a": [
            "Uno",
            "Doce",
            "72"
          ]
        }
      ]
    }
  },

  keyHint: {
    title: "Controles",
    titleTouch: "Gestos",
    label: "Teclas que mueven la vista",
    labelTouch: "Gestos que mueven la vista",
    close: "Cerrar",
    closeTitle: "Cerrar (Escape)",
    does: {
      turn: "Girar",
      zoom: "Acercar, alejar",
      pan: "Mover de lado",
      pick: "Elegir algo",
      search: "Buscar",
      hide: "Ocultar todo",
      show: "Qué mostrar",
      share: "Compartir",
      esc: "Cerrar",
      keys: "Todas las teclas",
      tripPlay: "Reproducir, pausar",
      tripStep: "Atrás, siguiente",
      tripCard: "Ocultar ficha",
      tripReplay: "Repetir",
      tripSound: "Sonido",
      tripLeave: "Salir"
    },
    how: {
      drag: "Arrastrar",
      wheel: "Rueda",
      pinch: "Pellizcar",
      two: "Dos dedos",
      tap: "Tocar"
    },
    caps: {
      up: "↑",
      left: "←",
      down: "↓",
      right: "→",
      w: "W",
      s: "S",
      plus: "+",
      minus: "−",
      slash: "/",
      pgUp: "RePág",
      pgDn: "AvPág",
      h: "H",
      l: "L",
      p: "P",
      esc: "Esc",
      help: "?",
      space: "Espacio",
      c: "C",
      r: "R",
      m: "M"
    },
    labelAll: "Atajos de teclado",
    tripTitle: "En un viaje"
  },
  render: {
    eyebrow: "Space Radar · un viaje",
    site: "spaceradar.ai",
    fly: "Recórrelo tú mismo",
    music: "Música: John Bartmann, CC0. Créditos completos en spaceradar.ai."
  },
  glossary: {
    title: "Palabras de esta página",
    hint: "Toca un término para ver una frase sencilla."
  },
  // forge #571: a Moment's flight data (copy/en.moments.telemetry.js), machine-drafted 2026-11-24, not native-reviewed
  momentTelemetry: {
    button: "Datos de vuelo",
    buttonTitle: "Mostrar u ocultar las alturas y velocidades publicadas",
    title: "Datos de vuelo",
    rocket: {
      "saturn-v": "Saturno V"
    },
    flights: {
      apollo11: "Apolo 11",
      apollo13: "Apolo 13"
    },
    legendCompare: "{flight}, el mismo cohete",
    height: "Altura",
    speed: "Velocidad respecto a la Tierra",
    unitKm: "km",
    unitKms: "km/s",
    unitMin: "min",
    events: {
      liftoff: "Despegue",
      mach1: "Mach 1",
      maxQ: "Max Q",
      sicCeco: "Se apaga el motor central de la primera etapa",
      sicOeco: "Se apagan los motores de la primera etapa",
      sicSep: "Se suelta la primera etapa",
      siiCeco: "Se apaga el motor central de la segunda etapa",
      siiPlannedCeco: "Cuando ese motor debía apagarse",
      siiOeco: "Se apagan los motores de la segunda etapa",
      siiSep: "Se suelta la segunda etapa",
      sivbCutoff: "Se apaga el motor de la tercera etapa",
      orbit: "En órbita"
    },
    markStaging: "Separación",
    before: "Esperando el despegue",
    readout: "{event}, {time}: a {height} km de altura, {speed} km/s",
    commanded: "(hora ordenada)",
    after: "La tabla acaba en la órbita, {time}",
    maxQLine: "Max Q {kpa} kPa en {time}, a {height} km de altura",
    dots: "Los puntos son la tabla publicada por la NASA; las líneas entre ellos no son mediciones.",
    truth: "Calculado después del vuelo a partir de los informes del vuelo.",
    source: "Apollo by the Numbers, NASA SP-2000-4029",
    sourceTitle: "El libro, un PDF de la NASA; tablas en sus páginas {pages}",
    tableCaption: "Las filas publicadas de {flight}",
    colTime: "Hora",
    colEvent: "Suceso",
    colHeight: "Altura, km",
    colSpeed: "Velocidad, km/s",
    seekHint: "Elige un punto para ir a ese segundo"
  },
  templates: {
    earthevent: {
      lead: {
        wildfire: "{name} es un incendio que estaba aquí en su último informe, el {date}",
        volcano: "{name} está en erupción desde el {date}",
        iceberg: "{name} estaba aquí en su último informe, el {date}"
      },
      size: "unos {n} km² en ese informe"
    },
    storm: {
      lead: "{name} es {a} {status} cuyo centro estuvo aquí {ago}",
      leadUnknown: "{name} es un ciclón tropical cuyo centro estuvo aquí {ago}",
      leadBefore: "{name} es {a} {status} cuyo centro llegará aquí {ago}",
      leadBeforeUnknown: "{name} es un ciclón tropical cuyo centro llegará aquí {ago}",
      wind: "los vientos más fuertes de su trayectoria, previsión incluida, alcanzan los {n} km/h",
      statuses: {
        hurricane: "huracán",
        typhoon: "tifón",
        cyclone: "ciclón tropical",
        storm: "tormenta tropical",
        depression: "depresión tropical"
      }
    },
    exotic: {
      leadBlackhole: "{name} es un agujero negro a {dist} años luz",
      leadPulsar: "{name} es un púlsar a {dist} años luz",
      leadMagnetar: "{name} es un magnetar a {dist} años luz",
      leadQuasar: "{name} es un cuásar a {dist} años luz",
      leadStar: "{name} es una estrella a {dist} años luz",
      leadRange: "{name} es {a} {kind} a una distancia de entre {lo} y {hi} años luz",
      mass: "con una masa de {n} Soles",
      massRange: "con una masa de entre {lo} y {hi} Soles",
      massMillions: "con una masa de {n} millones de Soles",
      massBillions: "con una masa de {n} mil millones de Soles",
      spins: "que gira {n} veces por segundo",
      spinsSlow: "que gira una vez cada {n} segundos",
      kinds: {
        blackhole: "agujero negro",
        pulsar: "púlsar",
        magnetar: "magnetar",
        star: "estrella",
        quasar: "cuásar"
      }
    },
    dso: {
      leadHome: "{name} es la galaxia en la que vivimos; su centro está a unos {dist} años luz",
      lead: "{name} es {a} {type} a {dist} años luz",
      leadRange: "{name} es {a} {type} a una distancia de entre {lo} y {hi} años luz",
      leadUntyped: "{name} está a {dist} años luz",
      size: "unos {n} años luz de ancho",
      seenAs: "lo que vemos es como era hace {n} años",
      seenAsMillions: "lo que vemos es como era hace {n} millones de años",
      constellation: "en {con}",
      kinds: {
        galaxy: "galaxia",
        nebula: "nebulosa",
        cluster: "cúmulo estelar",
        other: "objeto del cielo profundo"
      }
    },
    exoplanet: {
      lead: "{name} es un planeta que gira alrededor de la estrella {host}, a {dist} años luz",
      leadNoHost: "{name} es un planeta que gira alrededor de otra estrella, a {dist} años luz",
      size: "unas {n} veces más ancho que la Tierra",
      sizeSmaller: "aproximadamente {n} del ancho de la Tierra",
      mass: "{n} veces la masa de la Tierra",
      year: "su año dura {n} días",
      yearHours: "su año dura {n} horas",
      found: "descubierto en {year} por el método {method}",
      foundYear: "descubierto en {year}",
      asOf: "de una copia del catálogo a fecha de {date}"
    },
    star: {
      lead: "{name} es una estrella a {dist} años luz",
      leadColour: "{name} es {a} estrella {colour} a {dist} años luz",
      near: "una de las más cercanas que existen",
      seenAs: "lo que vemos es como era hace {n} años",
      seenAsMonths: "lo que vemos es como era hace {n} meses",
      luminosity: "que brilla {n} veces más que el Sol en luz visible",
      dimmer: "que brilla con {n} del brillo del Sol",
      colours: {
        O: "azul",
        B: "blanco-azulada",
        A: "blanca",
        F: "amarillo-blanquecina",
        G: "amarilla",
        K: "naranja",
        M: "roja"
      }
    },
    station: {
      lead: "{name} es una estación espacial tripulada que gira alrededor de la Tierra",
      whyPass: "cruza tu cielo a las {time}",
      crew: "con {crew} personas a bordo",
      altitude: "a {alt} km de altura",
      speed: "da una vuelta cada {period} minutos"
    },
    satellite: {
      lead: "{name} es un satélite que da vueltas alrededor de la Tierra",
      leadKind: "{name} es {kind} que da vueltas alrededor de la Tierra",
      leadDocked: "{name} es {kind} acoplada a la {station}",
      aSpacecraft: "una nave espacial",
      aTelescope: "un telescopio espacial",
      whyLaunchedDays: "se lanzó hace {n} días",
      whyLaunchedYear: "se lanzó en {year}",
      operator: "a cargo de {operator}",
      purpose: "{purpose}",
      altitude: "a {alt} km de altura",
      whyPass: "cruza tu cielo a las {time}"
    },
    debris: {
      lead: "{name} es un fragmento de basura espacial en seguimiento",
      origin: "resto de {origin}",
      brokeUp: "que se fragmentó en {year}",
      decay: "se espera que vuelva a caer a la atmósfera hacia el {date}",
      altitude: "a {alt} km de altura",
      burnsUp: "casi todo se desintegra durante el descenso"
    },
    rocket: {
      lead: "{name} es un lanzamiento de cohete",
      leadWithPad: "{name} es un lanzamiento de cohete desde {pad}",
      leadStage: "{name} es una etapa de cohete agotada que da vueltas alrededor de la Tierra",
      stageLaunched: "lanzada en {year}",
      whyCountdown: "despega {when}",
      whyFlown: "que despegó {when}",
      destination: "con rumbo a {destination}",
      missionType: "una misión de {missionType}",
      illustrative: "la trayectoria dibujada aquí es un esbozo del ascenso, no una trayectoria medida"
    },
    probe: {
      lead: "{name} es una nave espacial que viaja por el sistema solar",
      leadOrbits: "{name} es una nave espacial que orbita {world}",
      destination: "de camino a {destination}",
      lightTime: "tan lejos que un mensaje de radio tarda {mins} minutos en cada sentido",
      lightTimeSeconds: "tan cerca que un mensaje de radio tarda {secs} segundos en cada sentido",
      lightTimeHours: "tan lejos que un mensaje de radio tarda {hours} horas en cada sentido",
      distanceSun: "a {au} unidades astronómicas del Sol",
      leadPastWas: "{name} fue una nave espacial que {was}",
      leadPast: "{name} fue una nave espacial que voló desde {year} hasta el {date}",
      leadPastNoYear: "{name} fue una nave espacial hasta el {date}",
      endedWas: {
        "deep-maven": "orbitó Marte desde 2014 hasta perder el contacto el {lost}; la NASA cerró la misión el {date}",
        "deep-cassini": "orbitó Saturno desde 2004 hasta el {date}",
        "deep-galileo": "orbitó Júpiter desde 1995 hasta el {date}",
        "deep-messenger": "orbitó Mercurio desde marzo de 2011 hasta el {date}",
        "deep-mars-2020": "llevó el rover Perseverance de Florida a Marte, de 2020 hasta que llegó a Marte el {date}",
        "deep-dawn": "orbitó el asteroide Vesta y luego el planeta enano Ceres hasta que enmudeció el {date}",
        "deep-clementine": "orbitó la Luna desde febrero de 1994 hasta que dejó su órbita el {date}",
      },
      milestone: "con {milestone} previsto para el {date}"
    },
    telescope: {
      lead: "{name} es un telescopio espacial",
      leadPastWas: "{name} fue un telescopio espacial que {was}",
      leadPast: "{name} fue un telescopio espacial que trabajó desde {year} hasta el {date}",
      leadPastNoYear: "{name} fue un telescopio espacial hasta el {date}",
      endedWas: {
        "deep-gaia": "midió posición y movimiento de unos dos mil millones de estrellas hasta pasar a órbita de retiro el {date}",
        "deep-spitzer": "observó en infrarrojo desde 2003 hasta que fue dado de baja el {date}",
        "deep-kepler": "encontró más de 2 600 planetas en torno a otras estrellas hasta que se agotó su combustible el {date}",
      },
      observing: "apuntando a {target} esta semana",
      station: "aparcado en {station}",
      altitude: "a {alt} km de altura",
      sees: "ve en {band}"
    },
    asteroid: {
      lead: "{name} es un objeto cercano a la Tierra, con su propia órbita alrededor del Sol",
      leadMainBelt: "{name} es un asteroide del cinturón principal, entre Marte y Júpiter",
      leadBeyond: "{name} es un cuerpo pequeño más allá de Neptuno, en su propia órbita alrededor del Sol", // 0079 B1
      leadDwarf: "{name} es un planeta enano con su propia órbita alrededor del Sol",
      leadDwarfBelt: "{name} es un planeta enano del cinturón de asteroides, entre Marte y Júpiter",
      leadDwarfBeyond: "{name} es un planeta enano más allá de Neptuno",
      leadDwarfFarBeyond: "{name} es un planeta enano muy lejos, más allá de Neptuno",
      leadInterstellarOut: "{name} vino de otra estrella y está saliendo del sistema solar",
      leadInterstellarIn: "{name} vino de otra estrella y cae hacia el Sol",
      distanceSun: "a {au} unidades astronómicas del Sol",
      whyApproach: "pasa junto a la Tierra el {date} a {ld}× la distancia de la Luna",
      size: "{size}",
      willNotHit: "no chocará con la Tierra"
    },
    comet: {
      lead: "{name} es un cometa en un largo bucle alrededor del Sol",
      leadPeriodic: "{name} es un cometa que vuelve junto al Sol cada {n} años",
      leadInterstellarOut: "{name} es un cometa de otra estrella, que sale del sistema solar",
      leadInterstellarIn: "{name} es un cometa de otra estrella, que cae hacia el Sol",
      whyPerihelion: "en su punto más cercano al Sol el {date}",
      nakedEye: "lo bastante brillante para encontrarlo sin telescopio",
      faint: "demasiado débil para verlo sin telescopio",
      distanceSun: "a {au} unidades astronómicas del Sol"
    },
    oddity: {
      lead: "{fact}",
      fallback: "{name} es una de las cosas curiosas que la gente ha enviado fuera del planeta"
    },
    site: {
      lead: "{name} es un lugar en tierra que trabaja con naves espaciales",
      leadKind: "{name} es {a} {kind}",
      where: "en {where}",
      whyDsn: "hablando ahora mismo con {spacecraft}",
      whyLaunch: "con {launch} previsto {when}",
      kinds: {
        pad: "plataforma de lanzamiento",
        dish: "antena parabólica",
        observatory: "observatorio",
        tracking: "estación de seguimiento"
      }
    },
    world: {
      lead: "{name} es un mundo del sistema solar",
      leadMoon: "{name} es el satélite natural de la Tierra",
      leadSun: "{name} es la estrella en el centro del sistema solar",
      distanceKm: "a {n} km",
      whyPhase: "{phase} esta noche",
      whyRise: "sale a las {time} desde donde estás",
      distance: "{distance}",
      diameter: "unos {n} km de ancho",
      leadWhat: "{name} es {what}",
      what: {
        pluto: "un planeta enano más allá de Neptuno, contado como el noveno planeta hasta 2006",
        io: "una de las cuatro grandes lunas de Júpiter, y el mundo más volcánico del sistema solar",
        europa: "una de las cuatro grandes lunas de Júpiter, con un océano de agua salada bajo su hielo",
        ganymede: "la luna más grande de Júpiter y la más grande del sistema solar, mayor que Mercurio",
        callisto: "una de las cuatro grandes lunas de Júpiter, y el objeto con más cráteres del sistema solar",
        titan: "la luna más grande de Saturno, bajo una espesa bruma anaranjada y con lagos de metano; la sonda Huygens aterrizó allí en 2005",
        enceladus: "una pequeña luna helada de Saturno cuyos géiseres lanzan al espacio el océano que hay bajo su hielo",
        triton: "la luna más grande de Neptuno; orbita al revés y probablemente es un objeto del cinturón de Kuiper capturado",
        charon: "la luna más grande de Plutón, de la mitad de su tamaño; los dos se muestran siempre la misma cara",
        phobos: "la mayor de las dos lunas de Marte, una roca irregular que se acerca en espiral a Marte a razón de 1.8 m por siglo",
        deimos: "la menor de las dos lunas de Marte, una pequeña roca irregular cubierta de cráteres",
        mimas: "la luna redonda más interior de Saturno, marcada por un cráter de un tercio del ancho de la propia luna",
        tethys: "la quinta luna más grande de Saturno, de hielo de agua casi puro, partida por un abismo y un enorme cráter",
        dione: "una luna helada de Saturno cuya cara trasera está surcada por una red de brillantes acantilados de hielo",
        rhea: "la segunda luna más grande de Saturno, una bola de nieve sucia congelada de hielo y roca",
        iapetus: "la tercera luna más grande de Saturno: un lado tan oscuro como el carbón y el otro diez veces más brillante",
        miranda: "la menor de las cinco grandes lunas de Urano, con cañones de hasta 12 veces la profundidad del Gran Cañón",
        ariel: "la más brillante y de aspecto más joven de las cinco grandes lunas de Urano, atravesada por valles de falla",
        umbriel: "la más oscura de las grandes lunas de Urano, que refleja una quinta parte de la luz que le llega",
        titania: "la mayor luna de Urano, de un gris neutro, partida por valles de falla de casi 1 600 km de largo",
        oberon: "la segunda luna más grande de Urano, oscura, con cráteres y una montaña de 6 km de altura"
      }
    }
  },
  live: {
    label: "Desde la Tierra, ahora",
    km: "km",
    light: "La luz tarda",
    lightYears: "años luz",
    noteFar: "Calculado a partir de la posición dibujada, con tres cifras. No avanza.",
    note: "Calculado a partir de la órbita dibujada. Las últimas cifras muestran que se mueve, no su lugar al kilómetro.",
    seconds: "{s} s",
    minSec: "{min} min {s} s",
    hourMinSec: "{h} h {min} min {s} s",
    sparkLabel: "Distancia a la Tierra",
    sparkAria: "Distancia a la Tierra de {from} a {to}. {closest}",
    sparkNow: "ahora",
    closest: "Lo más cerca: {date} · {dist}",
    closestAbout: "Lo más cerca: hacia el {date} · {dist}",
    months: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
    shortDate: "{day} {month} {year}",
    closestTitle: "Poner el reloj en este máximo acercamiento",
    moonDistances: "{n} distancias lunares",
    au: "{n} UA",
    sparkNote: "Calculado a partir de la órbita dibujada, un punto cada seis días.",
    sparkApprox: "Tan cerca, la fecha y la distancia son aproximadas: se omite la atracción de la Tierra.",
    upYears: "En el espacio desde hace {n} años: lanzado el {date}",
    upOneYear: "En el espacio desde hace 1 año: lanzado el {date}",
    upUnderAYear: "En el espacio desde hace menos de un año: lanzado el {date}",
    upSinceYear: "Lanzado en {year}: unos {n} años en el espacio",
    upSinceYearNew: "Lanzado en {year}",
    smallBodyHonest: "Calculado a partir de su órbita para un horizonte a nivel del mar. Estar sobre el horizonte no es ser lo bastante brillante para verse: la mayoría necesita un telescopio."
  },
  crew: {
    label: "Personas a bordo",
    count: "{n} personas a bordo",
    countOne: "1 persona a bordo",
    hint: "{n} a bordo",
    person: "{agency} · {days} días en el espacio",
    personNoAgency: "{days} días en el espacio",
    dockedLabel: "Naves acopladas ahora, y desde cuándo",
    docked: "{port} · {date}",
    asOf: "Leído {age} de Launch Library 2 (The Space Devs).",
    stale: "Leído el {date}: tiene más de dos días, así que puede haber cambiado.",
    joined: "Los nombres son las tripulaciones de los vehículos acoplados ahora.",
    unmatched: "Los nombres que tenemos no coincidían con este recuento, así que no se muestra ninguno.",
    otherDate: "La lista de tripulantes es la de hoy. El mapa muestra otra fecha, así que no se indica a nadie.",
    waiting: "Leyendo la lista de la tripulación.",
    none: "No hay lista de tripulación para esta estación."
  },
  happened7: {
    launchesFrom: "desde {place}",
    reached: "llegó a la órbita",
    failed: "no llegó a la órbita",
    partial: "llegó a la órbita, pero no a la prevista",
    launchDetail: "{rocket}: {status}, {from}",
    launchDetailNoPlace: "{rocket}: {status}",
    cameDown: "Cayó el {date} (fecha de decaimiento del catálogo)",
    debris: "y {n} fragmentos de basura",
    debrisOne: "y 1 fragmento de basura",
    showAll: "Mostrar los {n}",
    showFewer: "Mostrar menos",
    asOf: "Lanzamientos leídos {age} de Launch Library 2.",
    stale: "Lanzamientos leídos el {date}: tienen más de dos días.",
    none: "Nada registrado de los últimos siete días.",
    waiting: "Leyendo lo que ocurrió.",
    decays: "Lo que cayó",
    decaysTitle: "Lee todo el catálogo, unos 1.5 MB",
    decaysNone: "Ningún objeto entero cayó en los últimos siete días.",
    decaysFailed: "No se pudo leer el catálogo.",
    flyTitle: "Volar hasta donde se lanzó",
    ago: "{age}"
  },
  oldest: {
    label: "Los que llevan más tiempo en órbita",
    row: "{years} años · lanzado el {date}",
    note: "Cargas útiles y cuerpos de cohete que siguen en órbita, por fecha de lanzamiento en el catálogo.",
    showTitle: "Mostrarlo en el mapa"
  },
  links: {
    row: "{words} · {publisher}",
    title: "Abre la propia página de {publisher} en una pestaña nueva"
  },
  language: {
    title: "Idioma",
    close: "Cerrar",
    listLabel: "Idiomas",
    note: "La página se carga de nuevo en ese idioma, en la misma vista. Todos los idiomas salvo el inglés son traducciones automáticas revisadas frente al inglés.",
    machineNote: "Traducido automáticamente del original en inglés.",
    machineEnglish: "Original en inglés",
    machineEnglishTitle: "Abrir esta vista en inglés"
  },
  showMemory: {
    note: "Lo que elijas aquí se guarda en este navegador.",
    reset: "Restablecer opciones",
    resetTitle: "Devuelve las capas, los colores y la capa de datos a como estaban al principio, y olvida lo elegido"
  },
  placeKeep: {
    group: "Dónde estás",
    change: "Cambiar lugar",
    changeTitle: "Una ciudad, o donde dice el navegador que estás",
    remember: "Recordar este lugar",
    rememberTitle: "Lo guarda solo en este navegador, con una precisión de 0.1°",
    forget: "Olvidar este lugar",
    forgetTitle: "Elimina el lugar guardado en este navegador",
    kept: "Guardado solo en este navegador.",
    share: "Compartir este lugar",
    shareTitle: "Copia un enlace que lleva este lugar con una precisión de 0.1°",
    copied: "Enlace copiado. Lleva este lugar con una precisión de 0.1°.",
    copyFailed: "No se pudo copiar el enlace."
  },
  scale: {
    least: "Planetas dibujados al menos ×{n} más grandes",
    one: "{name} se dibuja ×{n} más grande",
    title: "Los puntos son más anchos que los planetas. Pulsa para ver el tamaño real.",
    trueLine: "Tamaño real: {name} mide aquí {px} px de ancho",
    trueTitle: "El planeta más ancho, sin los puntos. Pulsa para volver a dibujarlos."
  },
  launchChip: {
    rocket: "Lanzamiento de cohete: {name}",
    opens: "pulsa para ver su ficha",
    train: "Nuevo tren Starlink de {n}, sobre ti {when}"
  },
  firstPass: {
    title: "El próximo paso que puedes ver",
    remind: "Recuérdamelo",
    remindTitle: "Un aviso por correo o notificación, 15 minutos antes",
    show: "Muéstramelo",
    showTitle: "Abre Esta noche, con el paso en el cielo",
    notMine: "No es mi ciudad",
    notMineTitle: "Elige tu ciudad para ver sus propias horas"
  },
  welcome: {
    label: "Primera visita",
    title: "Primera vez aquí",
    dots: "Cada punto es algo real. Pulsa uno.",
    move: "Arrastra para girar. Rueda para acercar.",
    moveTouch: "Arrastra para girar. Pellizca para acercar.",
    trips: "Un viaje guiado: una historia en minutos.",
    trip: "Viaje guiado",
    tripTitle: "Empieza el primer viaje de la lista",
    look: "Echar un vistazo",
    lookTitle: "Oculta estas líneas"
  },
  opening: {
    label: "Apertura",
    from: "Desde {source}",
    wait: "Preparando el viaje",
    skip: "Cualquier tecla o pulsación lo omite"
  },
  base: {
    label: "Volver a la base",
    title: "Volver a la base: la Tierra, ahora, sin nada seleccionado",
    name: "base",
    trip: "Salir del viaje y volver a la base"
  },
  exoface: {
    tag: "Recreación artística",
    measured: "Medido: {parts}.",
    estimated: "Estimado: {parts}.",
    least: "Al menos {n} masas terrestres.",
    radius: "{n} radios terrestres",
    mass: "{n} masas terrestres",
    a: "un",
    an: "un",
    yearHours: "{a} año de {n} horas",
    yearDays: "{a} año de {n} días",
    yearYears: "una vuelta de {n} años",
    join: ", ",
    missing: "—",
    surface: "La superficie es imaginada.",
    clouds: "Las cimas de las nubes son imaginadas.",
    nothingMeasured: "Aquí no se ha medido nada.",
    whole: "Todo este mundo es imaginado.",
    imaginedName: "Un mundo imaginado n.º {n}",
    another: "Otro mundo",
    back: "Volver al mapa",
    stageLabel: "Un mundo imaginado",
    why: "Se dibuja como {cls}, {climate}: calculado, no visto.",
    whyGiant: "Se dibuja como {cls}: calculado a partir de su tamaño, no visto.",
    cls: {
      rock: "un mundo rocoso",
      superEarth: "una supertierra",
      water: "un mundo de agua",
      miniNeptune: "un minineptuno",
      iceGiant: "un gigante helado",
      gasGiant: "un gigante gaseoso"
    },
    climate: {
      lava: "con la superficie fundida bajo su estrella",
      desert: "con un clima cálido y seco",
      temperate: "con un clima lo bastante suave para tener mares",
      snowball: "con la superficie helada por completo",
      eyeball: "con una cara siempre hacia su estrella"
    }
  },
  deep: {
    inside: "Dentro de {parent}",
    companion: "Acompaña a {parent}",
    kinds: {
      HII: "nebulosa de emisión",
      PN: "nebulosa planetaria",
      SNR: "remanente de supernova",
      RfN: "nebulosa de reflexión",
      DrkN: "nebulosa oscura",
      GCl: "cúmulo globular"
    },
    back: "Volver a {parent}",
    backTitle: "Volar hasta {parent}, que lo rodea"
  },
  deepHelix: {
    card: {
      helix: "Su luz procede de la fotografía de ESO y su forma de O’Dell, McCullough y Meixner (2004): un disco interior inclinado 23° y un anillo exterior inclinado 53°. Los nudos están colocados a sus distancias medidas. Aún no revisado por un astrónomo."
    },
    how: "Hubble y los telescopios en tierra muestran dos elipses, de 499″ por 459″ y de 742″ por 446″. Leídas como círculos vistos en oblicuo, son dos anillos inclinados 23° y 53°, y las velocidades de los nudos hacia nosotros y alejándose de nosotros dicen qué lado de cada uno está más cerca (O’Dell, McCullough y Meixner 2004)."
  },
  deepLmc: {
    card: {
      lmc: "Este modelo se construye a partir de su fotografía y de los recuentos de Gaia de sus propias estrellas, inclinado tal como se ha medido."
    },
    rows: {
      "dso-lmc": [
        [
          "Profundidad de sus estrellas",
          "No medida estrella por estrella: a esta distancia el paralaje de una estrella es demasiado pequeño. El modelo reparte sus estrellas dentro del grosor conocido del disco."
        ],
        ["Revisión", "Este modelo aún no ha sido revisado por un astrónomo."]
      ],
      "dso-tarantula-nebula": [
        [
          "Profundidad dentro de la Gran Nube de Magallanes",
          "No medida: se dibuja a la distancia de la Gran Nube de Magallanes en su propia dirección. En el disco inclinado podría estar unos 2 000 años luz más cerca."
        ],
        ["Revisión", "Este modelo aún no ha sido revisado por un astrónomo."]
      ]
    }
  },
  deepGalaxy: {},
  deepCosmos: {
    horizon: "El borde del universo observable",
    horizonNow: "Ahora, a unos {n} mil millones de años luz",
    horizonWhy: "Su luz partió hace {age} mil millones de años; el espacio se ha estirado desde entonces",
    edge: "{n} mil millones de años luz: más allá de todo lo que podemos ver",
    edgeWhy: "El universo observable termina a unos {h} mil millones de años luz.",
    edgeNothing: "Aquí fuera no hay nada medido: esta banda es una ilustración.",
    cmbTitle: "La luz más antigua, tal como la muestra nuestro cielo",
    cmbWhen: "Salió unos {k} años después del Big Bang",
    cmbPainted: "Pintada dentro de la esfera de la que salió: una ilustración",
    cmbElse: "Vista desde cualquier otro lugar, el mapa es distinto",
    cmbCold: "−{n} µK",
    cmbMid: "media {t} K",
    cmbWarm: "+{n} µK",
    cmbSay: "Escala de color: azul hasta {n} millonésimas de grado más frío que {t} kelvin, naranja hasta {n} más cálido",
    cmbSource: "Mapa de nueve años de WMAP, NASA",
    desiTitle: "Galaxias de DESI DR1, 1 de cada {k} · CC BY 4.0",
    desiSky: "Solo el {p} % del cielo, dentro del contorno; el resto sin observar",
    desiKey: "Azul: galaxias brillantes · naranja: rojas, más lejos",
    desiSay: "Galaxias de la Data Release 1 de DESI (el Instrumento Espectroscópico de Energía Oscura), CC BY 4.0: {n} puntos, 1 de cada {k} de sus galaxias brillantes y rojas luminosas con buen corrimiento al rojo, cada una a su distancia comóvil en Planck 2018. Los puntos blanco azulados son las galaxias brillantes; los naranjas, las rojas luminosas, más lejanas: el color indica la muestra, no la galaxia. DESI observó unos {sq} grados cuadrados, el {p} % del cielo, dentro del contorno dibujado. Fuera de él no se observó nada, lo que no significa que esté vacío."
  },
  deepOrion: {
    card: {
      orion: "Una capa fina y brillante de gas en la cara cercana de una nube oscura, iluminada por las estrellas del Trapecio. Su luz está tomada de la fotografía de ESO y su forma está reconstruida a partir de Wen y O’Dell (1995) y O’Dell (2001), con el Trapecio a unos 0.65 años luz por delante de la capa. Aún no revisada por un astrónomo."
    },
    rows: {
      "dso-m42": [
        [
          "Su forma en profundidad",
          "Reconstruido. Cerca del Trapecio está medido: la capa brillante queda a unos 0.65 años luz por detrás de su estrella más brillante. Más lejos, la profundidad sigue la imagen publicada de un cuenco que se abre hacia nosotros, no una medición."
        ],
        [
          "Detrás de ella",
          "La nube molecular oscura de la que está tallada la nebulosa. Vista desde atrás, la nebulosa queda oculta en ella."
        ],
        ["Revisión", "Este modelo aún no ha sido revisado por un astrónomo."]
      ],
      "dso-m43": [
        [
          "Su forma en profundidad",
          "Reconstruida: una cavidad menor en la misma nube, iluminada por la estrella NU Orionis. Su profundidad no está medida."
        ],
        ["Revisión", "Este modelo aún no ha sido revisado por un astrónomo."]
      ]
    },
    how: "El resplandor de la nebulosa viene de una fina capa donde la luz de la estrella más brillante del Trapecio se abre paso en una nube oscura. Wen y O’Dell (1995) cartografiaron a qué distancia detrás de la estrella se halla esa capa a partir de su brillo, ya que una parte más cercana recibe más luz."
  },
  r12Truth: {
    here: "En esta ficha",
    words: "Las palabras, en todas partes",
    terms: "Palabras de esta ficha",
    rows: {
      where: "Dónde está",
      drawnNow: "Dibujado ahora",
      drawn: "Qué se dibuja",
      photo: "Fotografía de",
      filters: "Filtros",
      colours: "Colores",
      taken: "Fecha de la toma",
      released: "Fecha de publicación",
      sky: "Cielo mostrado",
      survey: "Sondeo de",
      look: "Aspecto"
    },
    span: "de {a} a {b}",
    notPublished: "Fecha sin publicar",
    position: {
      measured: "Calculado a partir de los datos de quien los publica, de una antigüedad indicada",
      inferred: "Modelado hacia delante a partir de datos más antiguos o de la física",
      illustrative: "Dibujado para mostrar la idea, no medido",
      sample: "Datos de muestra incluidos, no en vivo"
    },
    drawn: {
      photograph: "Luz real, fotografiada desde nuestro lado",
      reconstruction: "Una forma en 3D a partir de un estudio publicado",
      model: "Un modelo de su tipo, no de sus propias estrellas",
      catalogue: "Posiciones que midió un sondeo",
      illustration: "Dibujado para mostrar su tipo, no a él mismo"
    },
    colours: {
      broadband: "Filtros de color de banda ancha",
      mixed: "Filtros de color e hidrógeno",
      narrowband: "Gases asignados a colores",
      unstated: "No indicado"
    },
    falseColour: "{band}, en falso color",
    glossary: [
      {
        term: "pársec",
        match: ["kpc"],
        say: "Unos 3.26 años luz: la distancia desde la que la distancia entre la Tierra y el Sol se vería de un segundo de arco de ancho. Los artículos escriben pc, y kpc para mil."
      },
      {
        term: "millones de años luz",
        match: ["millones de años"],
        say: "Un millón de años luz, escrito Mly. Andrómeda, la galaxia grande más cercana, está a unos 2.5 millones."
      },
      {
        term: "mil millones de años luz",
        match: ["mil millones de años"],
        say: "Mil millones de años luz, escrito Gly. El borde de lo que podemos ver está ahora a unos 46 mil millones de años luz."
      },
      {
        term: "tiempo de retrospección",
        match: ["luz partió"],
        say: "Cuánto hace que partió de algo la luz que vemos. De las galaxias lejanas son miles de millones de años: las vemos como eran entonces."
      },
      {
        term: "distancia comóvil",
        match: ["comóvil", "mil millones de años luz"],
        say: "A qué distancia está algo ahora, contando cuánto se ha estirado el espacio desde que salió su luz. Muy lejos es más de lo que sugiere el tiempo de viaje de la luz."
      }
    ],
    termLine: "{term}: {say}",
    lookWord: "Aspecto {mode}"
  },
  r12Sun: {
    image: "La mitad del Sol que miraba a la Tierra es la imagen del Solar Dynamics Observatory tomada a las {time} UTC del {date}, girada con el Sol desde entonces: luz ultravioleta extrema de {wl} ångström procedente de gas a cerca de un millón de grados en los lazos sobre la superficie, en el falso color de SDO y dibujada más brillante. La cara oculta, que no vio, se dibuja a partir de un modelo en el mismo falso color, y las dos se mezclan donde se encuentran. Es una imagen de vista previa, no una imagen para la ciencia. Cortesía de NASA/SDO y de los equipos científicos de AIA, EVE y HMI.",
    loops: "Los lazos dorados sobre {n} de las regiones activas de hoy son ilustrativos: sus lugares son los de NOAA; sus formas, alturas y número no. En el aspecto Medido se quitan.",
    loopsOne: "Los lazos dorados sobre una de las regiones activas de hoy son ilustrativos: el lugar es el de NOAA; las formas, alturas y número no. En el aspecto Medido se quitan.",
    none: "No se pudo leer ninguna imagen del Sol de hoy, así que se dibuja todo el disco."
  },
  r12Nearby: {
    castShadows: "Sus sombras las proyectan las propias alturas del terreno, de {title}, donde está ahora el Sol y a escala real: medido, una altura cada 670 m como mucho, así que un cráter de menos de unos dos kilómetros no proyecta ninguna.",
    sunriseModelled: "Su color al amanecer y al atardecer es modelado: luz solar enrojecida por el aire que rozó, solo dispersión de Rayleigh."
  },
  r12Giants: {
    spot: "Salvo una: la Gran Mancha Roja se sitúa a {l2}° de longitud Sistema II, llevada desde donde la midieron el equipo JUPOS y la British Astronomical Association el {date} ({at}°) a {rate}° al mes, el punto medio de las dos derivas que midieron ese año ({lo} y {hi}), así que ahora puede estar {pm}° a cada lado. El mapa se gira para ponerla allí, y sus demás nubes giran con ella.",
    rings: {
      uranus: "sus anillos están a sus distancias medidas y son tan oscuros como son: sus partículas reflejan alrededor del 1.5 % de la luz, una treintava parte de lo que reflejan sus nubes, así que delante del planeta son hilos oscuros; se dibujan 10 veces más anchos de lo que son para que se vean, y la exposición Profunda los realza 4 veces, como lo hace una exposición larga",
      jupiter: "su tenue anillo está a las distancias y profundidades ópticas que da la hoja de datos de la NASA: el halo y el anillo principal, polvo y granos oscuros que detienen unas millonésimas de la luz; los dos anillos de telaraña, más tenues, que hay más allá no se dibujan. Desde el lado del Sol no es casi nada; con el Sol detrás, el polvo dispersa la luz hacia delante y se ve, como les ocurrió a Galileo y a New Horizons desde el lado nocturno. Para que se vea, se dibuja 8 000 veces más brillante de lo que es con la exposición Cámara y 40 000 veces con Profunda; con Ojo no se dibuja, que es como se vería, y tampoco en la calidad más baja. El halo tiene unos 10 000 km de grosor y se dibuja plano, no más brillante de lo que permite su grosor; cómo se desvanece el halo hacia dentro y cómo se hace más denso el anillo principal hacia su borde exterior nítido, cuánta de la luz es del polvo, cuánto la dispersa hacia delante, el color rojizo del anillo y lo más brillante que se dibuja son ilustrativos"
    }
  },
  r12Plumes: {
    line: "Penachos dibujados como se vieron: {list}.",
    item: "{name}, de unos {km} km de altura ({by}, {when})",
    jets: "los chorros de las cuatro rayas de tigre, de al menos {km} km de altura ({by}, {when})",
    truth: "Sus lugares y alturas son medidos; los arcos de los granos son un modelo, y su luz se estira para que se vean. Puede que ahora no estén en erupción.",
    stripes: "Las rayas se dibujan rectas a partir de los centros y longitudes del nomenclátor, y los lugares de los 101 chorros a lo largo de ellas son un modelo.",
    column: "Son columnas oscuras que el viento llevó hacia el oeste en su parte alta; se desconoce lo ancha que es una columna y se dibuja estrecha.",
    hot: "Los puntos naranjas del lado nocturno son puntos calientes donde brilla la lava ({list}): sus lugares son medidos, su brillo no.",
    film: "En el aspecto Cine los granos vuelan sus arcos {k} veces más rápido que el reloj.",
    still: "Se mantienen quietos, como en el aspecto Medido o con movimiento reducido.",
    review: "Aún no revisado por un astrónomo.",
    span: "de {a} a {b}"
  },
  r12Clusters: {
    rows: {},
    templates: {
      starsLabel: "Sus estrellas",
      lightLabel: "Su luz",
      depthLabel: "Su profundidad",
      reviewLabel: "Revisión",
      globularStars: "Un modelo de su tipo, no de sus propias estrellas: {n} estrellas más brillantes que el punto de desvío, colocadas según el perfil de King con el radio del núcleo de Harris ({rc} años luz) y el radio de marea ({rt}). Su número, brillo y colores son un modelo.",
      globularLight: "En conjunto, alrededor del {pct}% de la luz del cúmulo (magnitud absoluta {mv}); las estrellas débiles que ningún punto representa son el resplandor. Dibujado hasta la magnitud 10, como lo muestra la exposición de una cámara.",
      globularReal: "Sus propias estrellas: las {n} más brillantes de los {of} miembros que midió Gaia (Vasiliev y Baumgardt 2021, probabilidad de pertenencia de al menos {p}, dentro del radio de marea), dibujadas hasta la magnitud 10, como las muestra la exposición de una cámara. Medido: su lugar en el cielo, su brillo y su color. Gaia no separa el centro abarrotado, así que allí faltan estrellas; el resplandor las representa.",
      globularRealDepth: "Modelado: cuánto está cada estrella delante o detrás del centro del cúmulo. Gaia no puede medirlo a esta distancia, así que se saca del perfil de King con el radio del núcleo de Harris ({rc} años luz) y el radio de marea ({rt}). El brillo absoluto usa la distancia del mapa y el enrojecimiento de Harris; los colores son aproximados.",
      openStars: "{n} miembros de Gaia (Hunt y Reffert 2023, {name}), cada uno con una probabilidad de pertenencia de al menos {p}, dentro de su radio de marea. Dibujados hasta la magnitud 10, como los muestra la exposición de una cámara.",
      openStarsHyg: "{n} miembros de Gaia (Hunt y Reffert 2023, {name}), cada uno con una probabilidad de pertenencia de al menos {p}, dentro de su radio de marea; {h} más brillantes son las estrellas del propio catálogo del mapa. Dibujados hasta la magnitud 10, como los muestra la exposición de una cámara.",
      openDepthSome: "{m} se sitúan por su propio paralaje; las otras {k}, a la distancia del cúmulo, con su profundidad dentro de él modelada.",
      openDepthNone: "Sus direcciones son medidas; su profundidad dentro del cúmulo es modelada, ya que a esta distancia el paralaje de una estrella no es lo bastante preciso.",
      review: "Este modelo aún no ha sido revisado por un astrónomo."
    }
  },
  r12Far: {
    quasar: {
      shape: "un punto brillante donde lo sitúa su corrimiento al rojo, con un anillo que marca el lugar; su disco y su chorro son demasiado pequeños para dibujarlos",
      host: "Su galaxia anfitriona se dibuja tenue y redonda con el tamaño angular que da la fuente, {size} segundos de arco de ancho vistos desde aquí; en realidad son unos {ly} años luz. No se dibujan su aplanamiento ni su inclinación.",
      point: "La fuente no da ningún tamaño para su galaxia anfitriona, así que no se dibuja ninguno."
    },
    cluster: {
      members: "{n} galaxias miembro de {catalogue}; {own} de ellas están a distancias medidas una por una.",
      membersNoOwn: "{n} galaxias miembro de {catalogue}.",
      distanceSbf: "El cúmulo está a {mpc} megapársecs ({mly} millones de años luz), una media de distancias halladas a partir de las fluctuaciones de brillo superficial.",
      distanceZ: "El cúmulo está a {mly} millones de años luz: el corrimiento al rojo medio de sus miembros ({z}), llevado a una distancia comóvil en la única cosmología del mapa.",
      depthMeasured: "Una galaxia sin distancia propia se reparte en profundidad según la dispersión medida del cúmulo, {rms} megapársecs; esa colocación es un modelo.",
      depthModelled: "Ninguna galaxia de aquí tiene una distancia propia, así que se reparten en profundidad tan ampliamente como en el cielo, como si el cúmulo fuera redondo; esa colocación es un modelo.",
      size: "Cada galaxia es tan ancha como dice el radio de media luz de su catálogo, dibujada como una forma redonda y brillante en el centro; no se dibujan su aplanamiento ni su inclinación."
    }
  },
  deepRing: {
    card: {
      "m27": "Su luz procede de la fotografía de NOIRLab, mostrada en los tonos propios de sus gases; su forma es una reconstrucción: la cintura brillante, un anillo grueso visto casi de canto; las «orejas» más tenues, sus lóbulos, según las velocidades de sus capas medidas por Meaburn y otros (2005). Aún no revisado por un astrónomo.",
      "southern-ring": "Su luz procede de la fotografía infrarroja del Webb; su forma sigue a Kastner y otros (2024) y De Marco y otros (2022): un anillo visto casi a lo largo de su eje, una burbuja que lo atraviesa y un halo molecular alrededor de ambos. Aún no revisado por un astrónomo.",
      m57: "Su luz procede de la fotografía de Hubble y su forma de O’Dell, Ferland, Henney y Peimbert (2013): un anillo grueso inclinado 13.5°, visto casi a lo largo de su eje, con el gas más azul de su centro dibujado extendiéndose hacia nosotros y alejándose de nosotros. Sus colores son los de la fotografía, tomada con filtros estrechos. Aún no revisado por un astrónomo."
    },
    rows: {
      "dso-m27": [["Su forma en profundidad", "Reconstruida. Su tamaño, su ángulo en el cielo y las velocidades de sus capas están medidos; que la cintura sea un anillo casi de canto, y cómo sus «orejas» se extienden hacia nosotros y en sentido contrario, es la lectura habitual de una nebulosa de este aspecto, dibujada como ilustración."], ["Sus colores", "Los tonos propios de sus gases, a partir de los filtros estrechos de la fotografía: oxígeno verde azulado, hidrógeno y azufre rojos. Cuánto se muestra cada uno es elección nuestra."], ["Revisión", "Este modelo aún no ha sido revisado por un astrónomo."]],
      "dso-southern-ring-nebula": [["Su forma en profundidad", "Reconstruida. Que su anillo brillante se ve a 15–30° de su eje está medido (Kastner y otros, 2024); qué lado está más cerca, el grosor del anillo y la longitud de la burbuja son ilustrativos."], ["Sus colores", "Luz infrarroja que ningún ojo puede ver, coloreada por los autores de la imagen del Webb."], ["Revisión", "Este modelo aún no ha sido revisado por un astrónomo."]],
      "dso-m57": [
        [
          "Su distancia",
          "Paralaje (Gaia DR3) de su estrella central, Gaia DR3 2090486618786534784: 1.270 ± 0.044 milisegundos de arco, unos 2 570 años luz (de 2 480 a 2 660)."
        ],
        [
          "Su forma en profundidad",
          "Reconstruida. El tamaño del anillo en el cielo, la inclinación de su eje largo y qué extremo está más cerca son medidos. Su grosor y la forma del gas que lo atraviesa por el centro no lo son: se dibujan como una ilustración."
        ],
        ["Revisión", "Este modelo aún no ha sido revisado por un astrónomo."]
      ]
    },
    how: "Las imágenes de Hubble en luz de un solo color, con las velocidades del gas medidas a lo largo de la nebulosa, muestran un anillo grueso casi de frente: su eje largo está inclinado 13.5° y su extremo noreste está más cerca de nosotros. El gas más rápido llena su centro y se extiende hacia nosotros y alejándose a lo largo de nuestra línea de visión (O’Dell, Ferland, Henney y Peimbert 2013)."
  },
  r12Dust: {
    card: {
      "m45": "Su luz es la fotografía de NOIRLab: una nube de polvo que atraviesa el cúmulo, justo delante de sus estrellas, y que dispersa su luz azul (Ritchey y otros, 2006). Su profundidad está reconstruida. Aún no revisado por un astrónomo.",
      crab: "Una jaula de filamentos alrededor del resplandor del viento del púlsar, sobre el contorno que midieron Martin, Milisavljevic y Drissen (2021). El lugar de cada filamento está modelado y los colores siguen la imagen en falso color de Hubble. Aún no revisado por un astrónomo.",
      veil: "Su luz procede de la fotografía de NOIRLab, en falso color, llevada sobre una esfera delgada de 37 pársecs de ancho (Fesen y otros, 2018): los filamentos son su borde visto de canto. Aún no revisado por un astrónomo.",
      horsehead: "Su oscuridad se lee en la fotografía de NOIRLab: polvo delante del gas incandescente de IC 434, que absorbe y enrojece lo que hay detrás y no emite luz. Aún no revisado por un astrónomo.",
      coalsack: "Su oscuridad se lee en la Vía Láctea que lo rodea: una nube de polvo a unos 590 años luz que atenúa y enrojece las estrellas que hay detrás. Su contorno está medido; su profundidad, modelada. Aún no revisado por un astrónomo.",
      m78: "Su luz es la fotografía de NOIRLab: polvo que dispersa la luz azul de la estrella que tiene delante, en la cara de una nube oscura. Su profundidad está reconstruida. Aún no revisado por un astrónomo.",
      iris: "Su luz es la fotografía de NOIRLab: polvo que dispersa la luz de la joven estrella HD 200775 en un hueco de su nube. Su profundidad está reconstruida. Aún no revisado por un astrónomo."
    },
    rows: {
      "dso-m45": [["Su forma en profundidad", "Reconstruida. El gas está delante de las estrellas, como muestra su luz; a qué distancia delante y qué grosor tiene el polvo son ilustrativos, y las profundidades de las estrellas dentro del cúmulo son un modelo fijo, no medidas."], ["Lo que hace el polvo", "Dispersa la luz de las estrellas, sobre todo la azul, así que brilla en azul alrededor de las más brillantes, Mérope y Maia sobre todo. Es una nube de paso, no aquella de la que nacieron las estrellas."], ["Revisión", "Este modelo aún no ha sido revisado por un astrónomo."]],
      "dso-m1": [["Su forma","Un contorno medido con filamentos modelados. No hay gas a más de 2 pársecs del centro a lo largo del eje del púlsar ni a menos de medio pársec; la cintura está estrechada y sobresalen dos lóbulos (Martin y otros, 2021). Los filamentos forman un panal del tamaño medido, pero el lugar donde se dibuja cada uno está modelado."],["El viento del púlsar","Anillos medidos, chorros modelados. Dos anillos de rayos X rodean el púlsar; el interior mide un año luz de ancho y están inclinados 63 grados respecto a nuestra línea de visión. El gas sale de ellos a la mitad de la velocidad de la luz, así que el lado que se mueve hacia quien mira es más brillante (Ng y Romani, 2004 y 2008). La longitud de los chorros está modelada."],["Sus colores","Ilustrativos. Los filamentos y el resplandor toman sus colores de la imagen en falso color de Hubble en el mismo lugar del cielo. El viento del púlsar es luz de rayos X, que ningún ojo puede ver, dibujada en azul violáceo."],["En el reloj","La estrella se vio estallar en 1054 y la nube crece cerca de una décima de un uno por ciento al año (medido). El modelo crece con el reloj de la aplicación desde 1054; cómo cambió el crecimiento a lo largo de los siglos está modelado."],["Revisión","Este modelo aún no ha sido revisado por un astrónomo."]],
      "dso-veil-nebula": [
        [
          "Su forma en profundidad",
          "Reconstruida: una esfera de 37 pársecs de ancho, el tamaño y la distancia que midieron Fesen y otros (2018). El grosor de la cáscara es ilustrativo."
        ],
        [
          "Sus colores",
          "Falso color: los filtros estrechos de la fotografía para el oxígeno, el azufre y el hidrógeno, asignados a colores por el autor de la imagen."
        ],
        ["Revisión", "Este modelo aún no ha sido revisado por un astrónomo."]
      ],
      "dso-horsehead-nebula": [
        [
          "Su forma en profundidad",
          "Reconstruida. El polvo está delante del gas incandescente de IC 434, como se observa; a qué distancia delante, y lo grueso que es, son ilustrativos."
        ],
        [
          "Lo que hace el polvo",
          "Solo absorbe: las estrellas y el resplandor que hay detrás se atenúan, y más en el azul que en el rojo, así que parecen más rojizos. No emite luz propia."
        ],
        ["Revisión", "Este modelo aún no ha sido revisado por un astrónomo."]
      ],
      "dso-coalsack": [["Su contorno y su profundidad","El contorno está medido en el mapa de la Vía Láctea que se dibuja aquí (NASA, a partir de los recuentos de estrellas de Gaia): una región oscura de unos 7 por 4 grados. Las manchas oscuras cercanas son otras nubes y se dejan fuera. La profundidad está modelada: una lámina delgada e irregular a una sola distancia."],["Lo oscura que es","Se lee a partir de cuánto más oscura es aquí la Vía Láctea que a la misma distancia de su línea media en las cercanías. Es una estimación y menor que la de los mapas infrarrojos, porque las estrellas que están delante de la nube añaden su luz."],["Lo que hace el polvo","Solo absorbe: las estrellas que hay detrás se atenúan y enrojecen. Las que están delante, no. Parte de la oscuridad del noreste es una segunda nube mucho más lejana, dibujada aquí a la distancia cercana."],["Revisión","Este modelo aún no ha sido revisado por un astrónomo."]],
      "dso-m78": [
        [
          "Su forma en profundidad",
          "Reconstruida: el polvo iluminado como una lámina con su estrella delante y una nube oscura detrás. Las profundidades son ilustrativas."
        ],
        [
          "Desde otro lado",
          "Modelado: el polvo dispersa más luz hacia delante que hacia los lados, así que desde otro lado el mismo polvo parece más o menos brillante."
        ],
        ["Revisión", "Este modelo aún no ha sido revisado por un astrónomo."]
      ],
      "dso-iris-nebula": [
        [
          "Su forma en profundidad",
          "Reconstruida: las paredes iluminadas como una lámina con la estrella delante y una nube oscura detrás. Las profundidades son ilustrativas."
        ],
        [
          "Desde otro lado",
          "Modelado: el polvo dispersa más luz hacia delante que hacia los lados, así que desde otro lado el mismo polvo parece más o menos brillante."
        ],
        ["Revisión", "Este modelo aún no ha sido revisado por un astrónomo."]
      ]
    },
    how: "El gas de un remanente sale despedido a una velocidad constante, así que su velocidad hacia nosotros o alejándose de nosotros dice a qué distancia delante o detrás del centro está. Martin, Milisavljevic y Drissen (2021) convirtieron 310 000 espectros de la Nebulosa del Cangrejo en su forma de este modo."
  },
  r12Navigate: {
    chainLabel: "Dónde está",
    chainTitle: "Volar hasta {name}",
    milkyWay: "Vía Láctea",
    outside: "Fuera de la Vía Láctea",
    the: ["Sol", "Moon", "Milky Way"],
    theWord: "el",
    backParent: "Volver hacia {parent}",
    backParentTitle: "Alejarse hasta {parent}",
    legendTitle: "Abrir la leyenda: qué significa cada una de estas palabras",
    label: "Dónde estás",
    title: "Dónde está la cámara en la escalera, desde la Tierra hasta el Grupo Local",
    back: "Atrás",
    backTo: "Volver a {name}",
    sep: "›",
    rungs: {
      earth: "Tierra",
      sun: "Sistema solar",
      stellar: "Estrellas cercanas",
      galaxy: "Vía Láctea",
      "local-group": "Grupo Local"
    },
    beyond: "Más allá del Grupo Local",
    notes: {
      sun: "Acelerado: el Sol está a {distance}",
      stellar: "Acelerado: la estrella más cercana está a {distance}",
      galaxy: "Acelerado: el centro de nuestra galaxia está a {distance}",
      "local-group": "Acelerado: Andrómeda está a {distance}"
    }
  },
  r12Search: {
    group: "{label} · {n}",
    groups: {
      SUN: "El Sol",
      ROCKY_PLANET: "Planetas rocosos",
      GAS_GIANT: "Gigantes gaseosos",
      ICE_GIANT: "Gigantes helados",
      RINGS: "Anillos",
      VOLCANIC_MOON: "Luna volcánica",
      ICY_MOON: "Lunas heladas",
      TITAN: "Luna con atmósfera",
      AIRLESS_MOON: "Lunas sin atmósfera",
      DWARF_PLANET: "Planetas enanos",
      ASTEROID: "Asteroides",
      COMET: "Cometas",
      ARTIFICIAL_SATELLITE: "Satélites",
      LAUNCH_AND_ROCKET: "Lanzamientos y cohetes",
      SPACE_PROBE: "Sondas espaciales",
      LANDING_SITE: "Lugares de aterrizaje",
      EXOPLANET: "Exoplanetas",
      STAR: "Estrellas",
      BINARY_AND_MULTIPLE: "Estrellas dobles y múltiples",
      COMPACT_REMNANT: "Estrellas muertas",
      BLACK_HOLE: "Agujeros negros",
      OPEN_CLUSTER: "Cúmulos abiertos",
      GLOBULAR_CLUSTER: "Cúmulos globulares",
      EMISSION_NEBULA: "Nebulosas de emisión",
      PLANETARY_NEBULA: "Nebulosas planetarias",
      DARK_NEBULA: "Nebulosas oscuras",
      REFLECTION_NEBULA: "Nebulosas de reflexión",
      SUPERNOVA_REMNANT: "Remanentes de supernova",
      GALAXY_SPIRAL: "Galaxias espirales",
      GALAXY_IRREGULAR: "Galaxias irregulares",
      GALAXY_ELLIPTICAL: "Galaxias elípticas",
      GALAXY_INTERACTION: "Galaxias en interacción",
      AGN_QUASAR: "Cuásares",
      GALAXY_GROUP: "Grupos de galaxias",
      GROUND_SITE: "Estaciones terrestres",
      ODDITY: "Rarezas"
    },
    other: "Otras cosas",
    byName: "Por nombre",
    of: "{label} de {world}",
    only: "Modelos 3D",
    onlyTitle: "Mostrar solo lo que se dibuja a partir de un modelo 3D: un modelo real o una reconstrucción",
    real: "modelo 3D real",
    rebuilt: "reconstrucción 3D",
    noneWithModel: "Ninguno de estos tiene un modelo 3D.",
    counting: "contando…"
  },
  r12Access: {
    motion: {
      panelTitle: "Movimiento",
      choices: {
        on: "Activado",
        off: "Desactivado"
      },
      titles: {
        on: "Los vuelos se deslizan y los viajes avanzan solos, como está hecho el mapa",
        off: "Cada vuelo es un salto instantáneo, no se mueve nada que no esté medido y un viaje espera a «Siguiente»"
      },
      device: "Tu dispositivo pide menos movimiento, así que está desactivado."
    },
    summary: {
      label: "Lo que hay en pantalla",
      stage: "Mirando {stage}.",
      selected: "Seleccionado: {name}, {kind}.",
      nothing: "No hay nada seleccionado.",
      trip: "Parada {n} de {count} del viaje: {title}.",
      tripIntro: "Viaje abierto: {title}.",
      measured: "Se dibuja tal como se midió."
    }
  }
};

// 0079 int: begin -- the strings stages A4, A5 and A6 of release 1.5.0 added to the English copy, in Spanish like the rest of this file
// (machine-drafted until two native speakers have read it). A key this file already has is left as it is.
{
  const topUp = (dst, src) => {
    for (const k of Object.keys(src)) {
      if (src[k] && typeof src[k] === 'object' && !Array.isArray(src[k]) && dst[k] && typeof dst[k] === 'object') topUp(dst[k], src[k]);
      else if (!(k in dst)) dst[k] = src[k];
    }
  };
  topUp(COPY, {
    card: { rows: { iauName: "Nombre aprobado por la UAI", onBody: "En", whenSite: "Cuándo" } },
    drawing: {
      markOnly: "una marca en su lugar; no hay nada allí que dibujar",
      noPlace: "no se dibuja: no hay un lugar suyo que marcar",
      shower: "un nombre en el punto de donde parecen venir sus meteoros, en la vista del cielo cerca de su máximo; una dirección, no un lugar del espacio"
    },
    klass: { shower: "Lluvia de meteoros" },
    cls: {
      shower: "una dirección en el cielo: la mediana de las soluciones publicadas por la UAI para esta lluvia",
      noPlace: "no se dibuja ningún lugar para él: el cuerpo en que está no es un mundo de esta aplicación",
      approxPlace: "situado según coordenadas publicadas, con una precisión de unos {n} grados"
    },
    unplaced: { noDistanceRow: "Sin medir: el catálogo no tiene paralaje para ella", iauApproved: "{name}, aprobado el {date}" },
    starSystem: { auYearComputed: "{n} UA; su año, de unos {y} años, se calcula a partir de eso y de la masa de su estrella" },
    searchRows: { kinds: { galaxy: "Galaxia", cluster: "Cúmulo de galaxias", browndwarf: "Enana marrón", whitedwarf: "Enana blanca" } },
    templates: {
      exotic: {
        kinds: { galaxy: "galaxia", cluster: "cúmulo de galaxias", browndwarf: "enana marrón", whitedwarf: "enana blanca" },
        leadGalaxy: "{name} es una galaxia a {dist} años luz, donde está ahora",
        leadCluster: "{name} es un cúmulo de galaxias a {dist} años luz, donde está ahora",
        leadBrowndwarf: "{name} es una enana marrón a {dist} años luz",
        leadWhitedwarf: "{name} es una enana blanca a {dist} años luz"
      },
      site: { mpc: "su código del Minor Planet Center es {code}", closed: "cerrado en {year}", kinds: { "launch-site": "base de lanzamiento", "landing-site": "lugar de aterrizaje" } },
      shower: { lead: "{name} es una lluvia de meteoros", peak: "con su máximo hacia el {date}", speed: "con meteoros que entran en el aire a {n} km por segundo", parent: "del polvo de {parent}" }
    }
  });
}
// 0079 int: end

// 1.6.2 (internal #1057): the words of the Moments (copy/en.moments.js and its three story files), Spanish. Machine-drafted like the rest of this file
// (docs/TRANSLATING.md): drafted by a program from the English, NOT read by a native speaker. The spoken lines of the recordings
// (Armstrong's first words) stay in the language they were said in. Added to COPY here; the story files call HOOK.localise after they load.
Object.assign(COPY, {
  "momentPlayer": {
    "micro": "Momento",
    "play": "Reproducir",
    "pause": "Pausa",
    "replay": "Ver otra vez",
    "close": "Cerrar el momento",
    "chapters": "Capítulos",
    "chaptersTitle": "Saltar a un capítulo",
    "share": "Copiar un enlace a este segundo",
    "copied": "Enlace copiado",
    "copyFailed": "Copia este enlace: {url}",
    "director": "Director",
    "directorTitle": "Devolver la cámara al director",
    "freeNote": "Tu cámara. Arrastra para mirar alrededor; Director te la quita.",
    "scrubber": "Tiempo de misión",
    "met": "Tiempo transcurrido de la misión",
    "rateTitle": "Aquí el tiempo corre {rate} más rápido que el real",
    "realTime": "Tiempo real",
    "loading": "Cargando el momento…",
    "missing": "No hay ningún momento llamado {id}.",
    "unreachable": "Este momento no se cargó. Solo queda guardado en este dispositivo después de abrirlo una vez con conexión.",
    "modelMissing": "El modelo {model} no se cargó; su trayectoria y sus llamas siguen dibujadas.",
    "chapterOf": "Capítulo {n} de {m}",
    "quoteBy": "{who}, {at}",
    "truthWords": {
      "measured": "Medido",
      "reconstructed": "Reconstruido",
      "illustrative": "Ilustrativo"
    },
    "truthLine": "{truth}: {path}.",
    "cutNote": "Por ahora, las etapas se recortan de un único modelo.",
    "drawnNote": "Las llamas, el vapor, los paracaídas y el resplandor de la reentrada están dibujados.",
    "groundNote": "El suelo junto a la plataforma es ilustrativo; mapa de la Tierra de Solar System Scope, CC BY 4.0.",
    "groundNoteMars": "El suelo junto al sitio es ilustrativo; mapa de Marte de Solar System Scope, CC BY 4.0.",
    "keys": "Espacio reproduce o pausa, las flechas avanzan, Escape cierra"
  },
  "momentShelf": {
    "title": "Momentos",
    "note": "Misiones repetidas en un solo reloj, con las horas reales de los sucesos. Las trayectorias son reconstruidas o ilustrativas, y lo dicen.",
    "minutes": "{m} min",
    "all": "Los {n} momentos",
    "fewer": "Menos momentos",
    "replay": "Repetir este momento",
    "replayTitle": "Repetir {title} en el reloj de la misión",
    "replayNamed": "Repetir {title}",
    "cards": {
      "apollo-11": {
        "title": "Apolo 11",
        "when": "del 16 al 24 de julio de 1969",
        "blurb": "De la plataforma 39A al Pacífico pasando por la Base Tranquilidad: despegue, la Luna, el alunizaje, el ascenso, el regreso."
      },
      "apollo-13": {
        "title": "Apolo 13",
        "when": "del 11 al 17 de abril de 1970",
        "blurb": "De la plataforma 39A al Pacífico: el alunizaje que no ocurrió, un tanque de oxígeno que estalló y el módulo lunar como bote salvavidas."
      },
      "artemis-ii": {
        "title": "Artemis II",
        "when": "del 1 al 10 de abril de 2026",
        "blurb": "De la plataforma 39B al Pacífico frente a San Diego, por la cara oculta de la Luna. Se dice qué se realizó y qué estaba planeado."
      },
      "sputnik-1": {
        "title": "Sputnik 1",
        "when": "4 de octubre de 1957",
        "blurb": "De Baikonur a la primera vuelta a la Tierra: el primer satélite artificial, una esfera pulida de 585 mm, y su pitido."
      },
      "voskhod-2": {
        "title": "Voskhod 2",
        "when": "del 18 al 19 de marzo de 1965",
        "blurb": "Alexei Leonov sale al espacio durante doce minutos por una esclusa inflable, y la tripulación aterriza a mano en la taiga, lejos de su campo."
      },
      "sts-1": {
        "title": "STS-1",
        "when": "del 12 al 14 de abril de 1981",
        "blurb": "El primer transbordador espacial: el Columbia desde la plataforma 39A, los cohetes y el tanque, 54 horas en órbita y un planeo hasta el lecho seco de Edwards."
      },
      "curiosity-edl": {
        "title": "Aterrizaje de Curiosity",
        "when": "6 de agosto de 2012",
        "blurb": "Los siete minutos desde lo alto del aire marciano hasta el cráter Gale: el escudo térmico, el paracaídas, la mochila cohete y la grúa celeste, con el reloj del JPL."
      },
      "new-horizons-pluto": {
        "title": "New Horizons en Plutón",
        "when": "14 de julio de 2015",
        "blurb": "La primera visita a Plutón: de seis horas antes al paso a 13.8 km/s, por la trayectoria del propio JPL, Plutón y Caronte como discos, la media luna que queda atrás."
      },
      "hubble-deployment": {
        "title": "La suelta del Hubble",
        "when": "25 de abril de 1990",
        "blurb": "El brazo del Discovery saca el telescopio espacial Hubble de la bodega en la STS-31, un panel solar se detiene y a las 19:38 UTC el telescopio queda suelto."
      },
      "falcon9-og2-2": {
        "title": "El primer aterrizaje de un Falcon 9",
        "when": "21 de diciembre de 2015",
        "blurb": "El vuelo 20 del Falcon 9 lanza 11 satélites de ORBCOMM desde Cabo Cañaveral, y su primera etapa vuelve volando y aterriza en Landing Zone 1: el primer aterrizaje de la primera etapa de un cohete orbital."
      },
      "vostok-1": {
        "title": "Vostok 1",
        "when": "12 de abril de 1961",
        "blurb": "Yuri Gagarin, una vuelta a la Tierra en 108 minutos, de Baikonur a un campo cerca de Smelovka."
      }
    }
  },
  "momentStories": {
    "demo-saturn": {
      "title": "Saturno V: de la ignición a la separación de etapas",
      "blurb": "Los tres primeros minutos del Apolo 11, el 16 de julio de 1969, desde la plataforma del Complejo de Lanzamiento 39A.",
      "chIgnition": "Ignición",
      "chLiftoff": "Despegue",
      "chClimb": "Máxima presión dinámica",
      "chStaging": "Separación de etapas",
      "ignition": "T−8.9 s: la secuencia de ignición enciende los cinco motores F-1, primero el central y luego los pares exteriores.",
      "holddown": "Los brazos de sujeción mantienen el cohete en la plataforma hasta que los cinco motores alcanzan el empuje total.",
      "liftoff": "Despegue, 13:32:00.6 UTC: cinco F-1, unos 33 800 kN, elevando casi 3 000 toneladas.",
      "tower": "Libre de la torre, el cohete gira hacia su acimut de vuelo, 72 grados al este del norte.",
      "maxq": "Pasada la velocidad del sonido, al minuto de vuelo, llega la máxima presión dinámica, cuando el aire empuja con más fuerza: 35 kPa (735 lb/ft²).",
      "ceco": "T+135 s: el motor central se apaga para mantener la aceleración por debajo de 4 g.",
      "staging": "T+161.7 s: los motores exteriores se apagan. A unos 67 km de altura la S-IC se separa y cae, con sus retrocohetes encendidos.",
      "sii": "T+163.0 s: se encienden los cinco motores J-2 de la S-II. El hidrógeno arde con una llama pálida y casi transparente.",
      "interstage": "El anillo de interetapa se desprende; a T+197.9 s sale la torre de escape. La órbita de aparcamiento está 8.5 minutos más adelante.",
      "pathAscent": "horas del Informe de la misión Apolo 11, con alturas intermedias aproximadas",
      "sources": "Informe de la misión Apolo 11, NASA MSC-00171, 1969 (tabla 3-I, secuencia de sucesos; sección 7.1, lanzamiento)"
    },
    "vostok-1": {
      "title": "Vostok 1: la primera persona en el espacio",
      "blurb": "Yuri Gagarin, 12 de abril de 1961: de Baikonur, una vuelta a la Tierra, hasta un campo cerca de Smelovka, en el reloj de la misión y en 108 minutos.",
      "chPad": "La plataforma de Gagarin",
      "chAscent": "Ascenso",
      "chOrbit": "Una órbita",
      "chRetro": "Retrofrenado",
      "chEntry": "Reentrada",
      "chEject": "Eyección",
      "chLand": "Aterrizaje",
      "ready": "Baikonur, Sitio 1, 06:07 UTC. Yuri Gagarin, de 27 años, está en la cápsula sobre el cohete R-7.",
      "korolev": "Serguéi Koroliov por radio: «Etapa preliminar… intermedia… principal… ¡despegue!»",
      "liftoff": "Despegue. Gagarin: «¡Poyekhali!», «¡Vamos!»",
      "boosters": "T+119 s: los cuatro propulsores laterales se agotan y se separan.",
      "shroud": "T+156 s: se expulsa la cofia que cubre la cápsula.",
      "core": "T+300 s: la etapa central se agota y se separa; se enciende la última etapa.",
      "earth": "Hacia T+6 min, Gagarin: «Veo la Tierra. La visibilidad es buena».",
      "kosberg": "Hacia T+10 min se apaga la última etapa. Gagarin: «¡Kosberg ha funcionado!», por el diseñador de su motor.",
      "orbit": "En órbita: 181 por 327 km, inclinada 64.95 grados respecto al ecuador, 89.1 minutos por vuelta. La cápsula se separa de la etapa.",
      "retro": "T+1 h 18 min, sobre la costa occidental de África: el retrocohete se enciende unos 42 segundos. Su hora y su lugar están publicados; aquí su magnitud se ajusta al aterrizaje.",
      "wires": "El módulo de instrumentos debía separarse diez segundos después del retrofrenado. Un haz de cables lo sujeta; los dos caen juntos dando vueltas hacia el aire.",
      "entry": "Los cables se queman y la esfera se orienta con el escudo térmico por delante. Gagarin contó después más de 10 g.",
      "eject": "A 7 km se expulsa la escotilla y el asiento lanza a Gagarin al exterior. La esfera de la Vostok aterrizaba demasiado fuerte para una persona en su interior.",
      "chutes": "A 2.5 km se abre el paracaídas principal de la cápsula, de 27 m de ancho; el paracaídas del piloto se abrió casi de inmediato. El asiento cae libre.",
      "landing": "T+1 h 48 min: Gagarin aterriza a 26 km al suroeste de Engels, en la región de Sarátov, 108 minutos después del lanzamiento. Las fuentes difieren en diez minutos sobre el aterrizaje.",
      "pathAscent": "el ascenso son las horas publicadas de los sucesos unidas con curvas suaves; las alturas y distancias intermedias son nuestras",
      "pathOrbit": "la órbita, el retrofrenado y la reentrada son arcos de dos cuerpos ajustados a las horas publicadas y al campo de aterrizaje, no datos de seguimiento",
      "pathPilot": "el descenso bajo el paracaídas del piloto es dibujado; ninguna fuente da la distancia hasta la cápsula",
      "srcWiki": "Wikipedia, Vostok 1 (horas de los sucesos, órbita, citas; leído el 2 de noviembre de 2026)",
      "srcNssdc": "NASA NSSDCA, Vostok 1 (órbita, nave)"
    },
    "apollo-11": {
      "title": "Apolo 11: a la Luna y de vuelta",
      "blurb": "Del Complejo de Lanzamiento 39A, el 16 de julio de 1969, al Pacífico el día 24: despegue, la Luna, la Base Tranquilidad y el regreso, en el reloj de la misión.",
      "chIgnition": "Ignición",
      "chLiftoff": "Despegue",
      "chStaging": "Separación de etapas",
      "chParking": "Órbita de aparcamiento",
      "chTli": "Rumbo a la Luna",
      "chCoast": "Tres días de viaje",
      "chLoi": "A la órbita lunar",
      "chUndock": "Eagle se separa",
      "chDescent": "Descenso propulsado",
      "chSurface": "Base Tranquilidad",
      "chAscent": "De vuelta arriba",
      "chDock": "Acoplamiento",
      "chTei": "Hacia casa",
      "chEntry": "Reentrada",
      "chSplash": "Amerizaje",
      "ignition": "T−8.9 s: la secuencia de ignición enciende los cinco motores F-1, primero el central y luego los pares exteriores.",
      "liftoff": "Despegue, 13:32:00 UTC: cinco F-1, unos 33 800 kN, elevando casi 3 000 toneladas.",
      "tower": "Libre de la torre, el cohete gira hacia su acimut de vuelo, 72 grados al este del norte.",
      "maxq": "Pasada la velocidad del sonido al minuto de vuelo; luego la máxima presión dinámica, cuando el aire empuja con más fuerza: 35 kPa.",
      "ceco": "T+135 s: el motor central se apaga para mantener la aceleración por debajo de 4 g.",
      "staging": "T+161.7 s: los motores exteriores se apagan. A unos 67 km de altura la S-IC se separa y cae, con sus retrocohetes encendidos.",
      "sii": "T+163.0 s: se encienden los cinco motores J-2 de la S-II. El hidrógeno arde con una llama pálida y casi transparente.",
      "interstage": "El anillo de interetapa se desprende; a T+197.9 s sale la torre de escape.",
      "siicut": "T+9 min 13 s: la S-II se apaga y se separa; se enciende la S-IVB.",
      "parking": "T+11 min 52 s: órbita de aparcamiento, a 185 km. Dos horas y media de comprobaciones, una vuelta y media a la Tierra.",
      "tli": "2:44:16: la S-IVB se enciende otra vez durante 5 min 48 s y lleva el conjunto a 10.8 km/s. El destino es la Luna.",
      "sla": "3:17: los cuatro paneles que rodean el módulo lunar se abren. Columbia se separa, da la vuelta y se acopla morro con morro a Eagle (no dibujado).",
      "extract": "Hacia 3:57: Columbia saca a Eagle de la S-IVB. La etapa agotada se queda atrás.",
      "coast": "Tres días hasta la Luna, 384 000 km, dibujados a unas 8 000 veces la velocidad real. La nave mide 11 metros, así que es un punto.",
      "loi": "75:49:50, detrás de la Luna y sin contacto por radio: el motor de servicio arde seis minutos para que la Luna capture la nave.",
      "lunarorbit": "Órbita lunar, a unos 100 km de altura, dos horas por vuelta.",
      "undock": "100:12: Eagle, con Armstrong y Aldrin, se separa de Columbia, donde se queda Collins.",
      "pdi": "102:33:05: empieza el descenso propulsado, a 15 km de altura y a unos 500 km del lugar.",
      "landing": "El ordenador aterrizaría en un cráter lleno de rocas. Armstrong toma los mandos y sigue volando, con menos de un minuto de combustible.",
      "landed": "102:45:40, 20:17:40 UTC. «Houston, Tranquility Base here. The Eagle has landed.»",
      "step": "109:24:15, 02:56 UTC del 21 de julio: Armstrong baja de la escalerilla.",
      "smallstep": "«That's one small step for [a] man, one giant leap for mankind.» Armstrong, 109:24:48; el audio es la grabación de la NASA.",
      "liftoffe": "124:22: la etapa de ascenso despega de la etapa de descenso, que se queda en la Luna. 17:54 UTC del 21 de julio.",
      "rendezvous": "Eagle persigue a Columbia desde 18 km hasta 100 km. Las maniobras se dibujan como una forma, no las de la misión.",
      "docked": "128:03, 21:35 UTC: acoplados. La tripulación y 21.5 kg de roca lunar pasan a Columbia.",
      "jettison": "130:09: se suelta la etapa de ascenso de Eagle, que seguirá girando alrededor de la Luna.",
      "tei": "135:23:42, en la cara oculta: el motor de servicio se enciende 2 min 30 s. A casa.",
      "home": "Dos días y medio de vuelta, los mismos 384 000 km.",
      "smsep": "194:49: se corta el módulo de servicio y la cápsula gira con el escudo térmico por delante.",
      "entry": "195:03, interfaz de reentrada, a 122 km de altura y 11 km/s. El escudo brilla; hasta unos 6 g.",
      "drogue": "Hacia 195:12: dos paracaídas estabilizadores y luego tres principales.",
      "mains": "Tres paracaídas principales, de 25 m de ancho, frenan la cápsula hasta unos 9 m/s.",
      "splash": "195:18:35, 16:50:35 UTC del 24 de julio: amerizaje en el Pacífico, a 24 km del portaaviones USS Hornet (no dibujado). Ocho días, tres horas, 18 minutos.",
      "pathAscent": "las horas de los sucesos del Informe de la misión, con alturas y distancias intermedias aproximadas",
      "pathTrip": "reconstruido a partir de las horas del Diario de vuelo como arcos de dos cuerpos: una cónica de ida, un círculo alrededor de la Luna, una cónica de vuelta; no son datos de seguimiento",
      "pathLm": "el descenso se dibuja hacia atrás desde la Base Tranquilidad y el encuentro es una forma; las horas de los sucesos son las de la misión",
      "srcReport": "Informe de la misión Apolo 11, NASA MSC-00171, 1969 (horas de los sucesos, lanzamiento, alunizaje)",
      "srcJournal": "Diario de vuelo del Apolo 11, NASA (horas de los sucesos al segundo)",
      "srcClip": "Las primeras palabras de Armstrong en la Luna: grabación de la NASA, dominio público, de Wikimedia Commons",
      "srcLanding": "El aviso del alunizaje: grabación de la NASA, dominio público, de Wikimedia Commons"
    },
    "artemis-ii": {
      "title": "Artemis II: alrededor de la Luna",
      "blurb": "Del Complejo de Lanzamiento 39B, el 1 de abril de 2026, al Pacífico frente a San Diego el día 10: cuatro personas por la cara oculta de la Luna, en el reloj de la misión.",
      "chPad": "Plataforma 39B",
      "chLiftoff": "Despegue",
      "chStaging": "Propulsores fuera",
      "chOrbit": "Órbita terrestre alta",
      "chTli": "Rumbo a la Luna",
      "chMoon": "La cara oculta",
      "chHome": "De regreso",
      "chEntry": "Reentrada",
      "chSplash": "Amerizaje",
      "ready": "Complejo de Lanzamiento 39B, Centro Espacial Kennedy, 1 de abril de 2026. Wiseman, Glover, Koch y Hansen van a bordo de Orion, sobre el Sistema de Lanzamiento Espacial.",
      "cored": "T−6.4 s: se encienden los cuatro motores RS-25 de la etapa central. Realizado, como estaba planeado.",
      "liftoff": "Despegue, 22:35:12 UTC (6:35 p.m. EDT): los dos propulsores de cinco segmentos se encienden en el cero. Realizado.",
      "srb": "Hacia T+2 min: los propulsores se agotan y se separan a 48 km, a 5 000 km/h. Realizado; caen al Atlántico.",
      "las": "Planeado, T+3 min 22 s: se expulsa la torre de aborto del lanzamiento. Los informes del vuelo no dan el segundo; este es el del plan de vuelo.",
      "meco": "Planeado, T+8 min: la etapa central se apaga, en un arco suborbital con apogeo cercano a 2 300 km. Es la hora del plan de vuelo.",
      "coresep": "La etapa central se suelta y cae en una reentrada destructiva sobre el Pacífico, unas dos horas después del lanzamiento. Realizado.",
      "prb": "Hacia T+50 min, en lo alto del arco: la etapa superior arde para subir el punto bajo fuera del aire. Realizado; el segundo no está publicado.",
      "arb": "Una hora después, en el punto bajo: una quema de 15 minutos eleva el lado lejano de la órbita a 70 000 km, una vuelta de casi un día. Realizado.",
      "fairings": "Planeado: se expulsan los tres paneles que rodean el módulo de servicio; se despliegan los cuatro paneles solares. Es la hora del plan de vuelo, dibujados ya desplegados.",
      "arrays": "Los cuatro paneles de Orion están desplegados: producirán su energía durante diez días.",
      "sep": "Planeado: Orion se separa de la etapa superior; Glover la pilota después a mano junto a la etapa durante unos 70 minutos. La hora de la separación no está publicada.",
      "tli": "Día de vuelo 2, hacia las 25 horas: el motor principal del módulo de servicio arde 5 min 49 s, rumbo a la Luna. Realizado; el minuto mostrado es el del plan de vuelo.",
      "outbound": "Cuatro días de ida. Se realizó una quema de corrección de ida, de 17.5 s el día de vuelo 5; es demasiado pequeña para dibujarla.",
      "record": "17:56 UTC del 6 de abril: Orion supera el récord de distancia del Apolo 13 de 1970, 248 655 millas de la Tierra. Realizado.",
      "moon": "Día de vuelo 6: Orion entra en la esfera de influencia de la Luna. No entrará en órbita: da la vuelta por la cara oculta y cae hacia casa.",
      "los": "22:46 UTC: detrás de la Luna, sin contacto durante 38 minutos. Realizado.",
      "closest": "Máxima aproximación, 23:00 UTC del 6 de abril: 6 545 km sobre la cara oculta de la Luna. Realizado.",
      "far": "23:02 UTC: máxima distancia a la Tierra, 406 771 km. Realizado.",
      "aos": "23:24 UTC: contacto de nuevo desde detrás de la Luna. Realizado.",
      "home": "Cuatro días de vuelta. Se realizaron tres quemas de corrección de regreso, de 15, 9 y 8 segundos; son demasiado pequeñas para dibujarlas.",
      "esmsep": "Planeado: el módulo de servicio se suelta unos 20 minutos antes de la reentrada. La hora de la separación no está publicada; se dibuja la del plan de vuelo.",
      "entry": "Interfaz de reentrada, planeada unos 13 minutos antes del amerizaje: a 122 km de altura y 11 km/s, con el escudo térmico brillando. Una reentrada directa más pronunciada sustituyó a la reentrada con rebote prevista. Realizado.",
      "drogue": "Paracaídas estabilizadores, luego piloto y tres paracaídas principales, de 35 m de ancho. Realizado; las horas son las del plan de vuelo.",
      "mains": "Tres principales bajan la cápsula hasta el mar.",
      "splash": "Amerizaje, 00:07:27 UTC del 11 de abril (5:07 p.m. PDT, 10 de abril), 32.3 N 117.8 O, al suroeste de San Diego; el USS John P. Murtha recoge a la tripulación (barco no dibujado). Nueve días, una hora, 32 minutos. Realizado.",
      "pathAscent": "las horas del plan de vuelo, con alturas y distancias intermedias nuestras; el despegue y la separación de los propulsores son los del vuelo real",
      "pathTrip": "reconstruido a partir de la órbita real, la máxima aproximación y el amerizaje, como arcos de dos cuerpos y una hipérbola alrededor de la Luna; no son datos de seguimiento",
      "srcWiki": "Wikipedia, Artemis II (lo que se realizó, con horas y distancias; leído el 2 de noviembre de 2026)",
      "srcNasa": "NASA, Artemis II (el plan de vuelo; modelo del cohete y de la cápsula: NASA 3D Resources)"
    },
    "apollo-13": {
      "title": "Apolo 13: el viaje de regreso",
      "blurb": "Del Complejo de Lanzamiento 39A, el 11 de abril de 1970, al Pacífico el día 17: un alunizaje que no ocurrió, un tanque de oxígeno que estalló y el módulo lunar como bote salvavidas.",
      "chIgnition": "Ignición",
      "chLiftoff": "Despegue",
      "chStaging": "Separación de etapas",
      "chParking": "Órbita de aparcamiento",
      "chTli": "Rumbo a la Luna",
      "chCoast": "Dos días de viaje",
      "chBang": "El estallido",
      "chLifeboat": "Aquarius, el bote salvavidas",
      "chReturn": "De nuevo en trayectoria de regreso",
      "chMoon": "Por la cara oculta",
      "chBurn": "La quema hacia casa",
      "chHome": "Tres días hacia casa",
      "chSm": "El módulo de servicio",
      "chUndock": "Aquarius se suelta",
      "chEntry": "Reentrada",
      "chSplash": "Amerizaje",
      "ignition": "Hacia T−9 s: se encienden los cinco motores F-1, primero el central. Complejo de Lanzamiento 39A, 2:13 p.m. hora del este.",
      "liftoff": "Despegue, 19:13:00 UTC, 11 de abril de 1970: James Lovell, Jack Swigert y Fred Haise, rumbo a las tierras altas de Fra Mauro.",
      "roll": "A los 12.6 s el cohete gira hacia su acimut de vuelo, 72.043 grados al este del norte.",
      "staging": "2:44: los motores exteriores de la primera etapa se apagan y la etapa se separa; la segunda etapa se enciende a los 2:45.",
      "tower": "3:21: sale la torre de escape del lanzamiento.",
      "pogo": "A los 5:30 el motor central de la segunda etapa se apaga solo, 132 segundos antes de lo previsto, después de que la etapa empezara a vibrar demasiado fuerte. Los otros cuatro arden 34 segundos más para compensar.",
      "siicut": "9:53: la segunda etapa se apaga y se separa; se enciende la S-IVB.",
      "parking": "12:30: órbita de aparcamiento, de 190 por 185 km de altura. Siguen dos horas y media de comprobaciones.",
      "tli": "2:35:46: la S-IVB se enciende otra vez durante 5 min 51 s y envía la nave hacia la Luna a casi 11 km/s.",
      "sep": "3:06:39: Odyssey se separa de la S-IVB, da la vuelta y se acopla a Aquarius a las 3:19:09. Los cuatro paneles del adaptador se desprenden.",
      "extract": "4:01: Odyssey saca a Aquarius de la etapa agotada, que se queda atrás.",
      "coast": "Dos días hasta la Luna, dibujados a unas 9 000 veces la velocidad real. La nave mide 11 metros, así que es un punto.",
      "tv": "55:53:20: el Control de la Misión pide una agitación rutinaria de los tanques de oxígeno. Hace minutos terminó una transmisión de televisión; la tripulación está ordenando.",
      "bang": "55:54:53, 03:07 UTC del 14 de abril: un estallido. El tanque de oxígeno 2 ha reventado y ha arrancado el panel exterior del compartimento 4 del módulo de servicio. El vuelo del panel es dibujado, no medido.",
      "problem": "55:55:20: «Okay, Houston, we've had a problem here.» Jack Swigert; la grabación de la NASA, reproducida como se registró.",
      "problem2": "55:55:42: «Houston, we've had a problem.» James Lovell; la grabación de la NASA.",
      "barber": "En pocos minutos también se escapa el oxígeno del tanque 1. Las pilas de combustible producen la energía y el agua de la nave a partir de ese oxígeno, y están fallando.",
      "lifeboat": "Aquarius se convierte en el bote salvavidas: construido para mantener vivos a dos hombres durante dos días, ha de mantener vivos a tres durante cuatro. Odyssey se apaga para guardar sus baterías para la reentrada.",
      "mcc2": "61:29:43: el motor de descenso del módulo lunar arde 34 s, 11.5 m/s, para poner la nave en una trayectoria que vuelve a la Tierra. La trayectoria dibujada no se curva por ello.",
      "impact": "77:56:40: la S-IVB agotada, enviada por delante, se estrella en la Luna en 2.4 S 27.9 O, y el sismómetro del Apolo 12 lo registra (no dibujado).",
      "farside": "77:08, detrás de la Luna y 25 minutos sin contacto por radio. La cara oculta pasa a 254 km por debajo, en el punto más cercano.",
      "closest": "Máxima aproximación, 254 km sobre la cara oculta. A unos 400 000 km de la Tierra: más lejos de lo que había llegado nunca ningún ser humano.",
      "tei": "79:27:39, dos horas después de la Luna: el motor de descenso arde 4 min 24 s, 262 m/s, para adelantar el regreso de las 152 horas a las 143 y llevarlo al Pacífico.",
      "home": "Tres días de regreso, con frío, escasez de agua y la nave apagada al mínimo.",
      "mcc3": "105:18: el motor de descenso arde 14 s al 10 por ciento, 2.4 m/s, para hacer la reentrada algo más pronunciada.",
      "mcc4": "137:39:52: una última corrección de 0.9 m/s, hecha con los pequeños propulsores del módulo lunar (no dibujada).",
      "smsep": "138:01:48, 4 horas 39 minutos antes de la reentrada: se corta el módulo de servicio. Su panel lleva 82 horas desaparecido.",
      "photo": "La tripulación fotografía el módulo mientras se aleja: falta un panel entero y el aislante desgarrado sobresale. El compartimento se dibuja a partir de AS13-59-8500; el daño a una antena parabólica, no.",
      "undock": "141:30: Aquarius, que ha mantenido vivos a tres hombres unas 83 horas, se suelta con la presión del túnel de acoplamiento. El módulo de mando se queda solo.",
      "entry": "142:40:46, interfaz de reentrada, a 122 km de altura y 11 km/s. El primer pico es de unos 5 g.",
      "drogue": "Hacia 142:48: dos paracaídas estabilizadores, luego tres principales.",
      "mains": "Tres paracaídas principales frenan la cápsula hasta unos 9 m/s.",
      "splash": "142:54:41, 18:07 UTC del 17 de abril: amerizaje en el Pacífico Sur, a la vista del USS Iwo Jima. Los tres están a bordo en menos de 45 minutos.",
      "pathAscent": "las horas de los sucesos del Informe de la misión, con alturas y distancias intermedias aproximadas",
      "pathTrip": "los estados y las horas del Informe de la misión, una trayectoria integrada con un ajuste de la velocidad de inyección y un arco de Lambert de regreso; no son datos de seguimiento",
      "pathLm": "acoplado a Odyssey hasta 141:30; la deriva tras el desacoplamiento es ilustrativa",
      "pathSm": "ilustrativo: la velocidad de deriva del módulo de servicio agotado es nuestra",
      "srcReport": "Informe de la misión Apolo 13, NASA MSC-02680, 1971 (horas de los sucesos, estados, reentrada)",
      "srcJournal": "Diario de vuelo del Apolo 13, NASA (la radio, al segundo)",
      "srcClip": "Las dos frases de radio: grabación de la NASA, dominio público, de Wikimedia Commons",
      "srcPhoto": "El compartimento 4 del módulo de servicio: fotografía AS13-59-8500 de la NASA, dominio público, de Wikimedia Commons"
    },
    "sputnik-1": {
      "title": "Sputnik 1: el primer satélite",
      "blurb": "Baikonur, 4 de octubre de 1957: el primer satélite artificial, una esfera pulida de 585 mm, de la plataforma a su primera vuelta a la Tierra, con su pitido.",
      "chPad": "Sitio 1",
      "chAscent": "Despegue",
      "chBoosters": "Los propulsores laterales",
      "chCore": "La etapa central",
      "chSep": "Se suelta el PS-1",
      "chOrbit": "Una vuelta",
      "ready": "T−10 s en el Sitio 1, Baikonur: el cohete 8K71PS y, bajo su cofia, una esfera de 585 mm. 19:28:34 UTC del 4 de octubre de 1957, ya el día 5 en el lugar de lanzamiento. La luz de la plataforma es nuestra: era una plataforma a oscuras, y el cohete se ilumina para que se vea.",
      "liftoff": "Despegue. La etapa central y los cuatro bloques laterales del R-7 arden a la vez; al cohete militar le han quitado la ojiva para esto.",
      "regulator": "Hacia los 16 s falla un regulador de combustible: la etapa central quema el queroseno demasiado rápido y su empuje es un 4 por ciento más alto durante casi todo el vuelo. La misión lo supera.",
      "boosters": "T+116 s: los cuatro bloques laterales se separan, como muestra la telemetría. La etapa central sigue sola.",
      "core": "T+295.4 s: la etapa central se apaga, a 223 km de altura y unos 7.8 km/s, un segundo antes de lo previsto, cuando un sensor ve que la bomba de queroseno vacía se acelera.",
      "sep": "T+315.3 s, 19.9 s después del apagado: se suelta el PS-1. La cofia se desprende, las cuatro antenas se abren (no animadas aquí) y el transmisor se enciende.",
      "beep": "Los primeros pitidos se oyen en la estación de seguimiento IP-1 durante dos minutos, hasta que el satélite se hunde bajo el horizonte. El sonido es la grabación de la señal hecha por la NASA.",
      "shadow": "El lanzamiento fue poco después de medianoche en el lugar, y durante sus primeros 13 minutos el PS-1 vuela en la sombra de la Tierra, así que se dibuja oscuro. Entra en la luz del Sol hacia T+13 min.",
      "orbit": "Órbita: 215 por 939 km, 65.1 grados, 96.2 minutos por vuelta. La etapa central lo sigue en su vuelta (no dibujada).",
      "lap": "Una vuelta en esta repetición. Las baterías se agotaron el 26 de octubre, tras 326 órbitas; la esfera cayó el 4 de enero de 1958, tras unas 1 440.",
      "pathAscent": "las horas publicadas de los sucesos, con alturas y distancias intermedias aproximadas",
      "pathOrbit": "la órbita publicada como una cónica desde el final del lanzamiento, una vuelta; el volteo del satélite no se dibuja",
      "srcWiki": "Sputnik 1, Wikipedia (horas de los sucesos, órbita, dimensiones), a partir de la NASA, el NSSDC y las fuentes rusas que cita",
      "srcNssdc": "Sputnik 1, Catálogo maestro NSSDCA de la NASA (lanzamiento y órbita)",
      "srcClip": "El pitido: grabación de la NASA, dominio público, de Wikimedia Commons"
    },
    // 1.7.2 (public #525): Voskhod 2 and STS-1. Machine-drafted like the rest of this file (docs/TRANSLATING.md). Young's words stay as he said them.
    "voskhod-2": {
      "title": "Voskhod 2: el primer paseo espacial",
      "blurb": "Baikonur, 18 de marzo de 1965: Alexei Leonov sale de la nave por una esclusa inflable durante 12 minutos y, un día después, la tripulación aterriza a mano en la taiga, a 386 km de donde debía.",
      "chPad": "Sitio 1",
      "chAscent": "Despegue",
      "chOrbit": "Órbita",
      "chEva": "La esclusa y el paseo",
      "chBack": "El regreso al interior",
      "chFail": "Falla el aterrizaje automático",
      "chRetro": "Retrofrenado a mano",
      "chEntry": "Reentrada",
      "chLand": "La taiga",
      "ready": "T−10 s en el Sitio 1, Baikonur: el cohete Voskhod y, bajo su cofia, la Voskhod 3KD con Pavel Belyayev y Alexei Leonov. 07:00:00 UTC del 18 de marzo de 1965. El cohete dibujado es el de la Vostok-K; el real tenía una tercera etapa distinta.",
      "liftoff": "Despegue. Como en la Voskhod 1, no hay forma de abortar en los primeros minutos, hasta que se va la cofia.",
      "boosters": "T+119 s: los cuatro bloques laterales se separan.",
      "shroud": "Hacia T+2.5 minutos: se expulsa la cofia y se ve la nave por primera vez, con la esclusa Volga plegada contra su esfera.",
      "core": "T+301 s: se suelta la etapa central y la tercera etapa, el Blok I, toma el relevo durante otros 240 segundos.",
      "orbit": "Órbita: 167 por 475 km, 64.8 grados, 90.9 minutos por vuelta. Una esfera Vostok, un retrocohete de reserva encima y dos asientos de tripulación donde la Vostok tenía un asiento eyectable.",
      "volga": "Belyayev infla la esclusa Volga: unos 40 tubos de aire rigidizan un tubo de tela de 2.5 m de largo y 1.2 m de ancho en unos siete minutos. El momento en que lo hizo es nuestro; se dibuja ya desplegada, no inflándose.",
      "depress": "08:28:13 UTC: Leonov, con el traje Berkut y su mochila blanca, despresuriza la esclusa. La electrónica de la nave se enfriaba con su aire, y por eso hacía falta una esclusa.",
      "hatch": "08:32:54: se abre la escotilla exterior de la esclusa.",
      "out": "08:34:51: Leonov sale de la esclusa, a gran altura sobre el centro-norte de África, y se empuja hasta el extremo de su cordón umbilical de 5.35 m. La primera persona en el espacio fuera de una nave.",
      "tether": "Fija una cámara en el borde de la esclusa y mira desde el estrecho de Gibraltar hasta el mar Caspio. Su pose aquí se lee de un fotograma de la película.",
      "swell": "Su traje se ha hinchado en el vacío: no alcanza el obturador de la cámara del pecho en la pierna, y los guantes y las botas se han endurecido. Para volver a entrar tendrá que soltar aire del traje.",
      "back": "Entra de cabeza, en contra del procedimiento, y se queda atravesado en el tubo al girar para cerrar la escotilla exterior. Deja que la presión del traje baje por debajo del límite de seguridad para poder doblarse.",
      "inside": "08:47:00: de vuelta en la esclusa; la escotilla se cierra a las 08:48:40. 12 minutos 9 segundos fuera, desde el centro-norte de África hasta el este de Siberia.",
      "repress": "08:51:54: se represuriza la esclusa. Un poco después Belyayev dispara los pernos y se suelta la esclusa (el momento es nuestro).",
      "jettison": "La Volga se suelta y se aleja dando vueltas; la nave no puede usarla otra vez.",
      "auto": "En la revolución 16 el sistema de aterrizaje automático se programa desde tierra, pero su orden «6» no llega, al parecer por un fallo del sistema de orientación al Sol. La quema prevista hacia ahora (su reloj es nuestro, aproximado) no ocurre.",
      "manual": "07:16 UTC, 19 de marzo: una estación en tierra con el indicativo Vjezna-3 (la grafía de Sven Grahn) dice a la tripulación por onda corta que apaguen el sistema automático y usen el descenso manual. Belyayev tiene otra revolución para prepararse.",
      "late": "Los dos hombres, con los trajes puestos, no pueden volver a sus asientos una vez que Belyayev ha girado la nave a mano con el visor óptico Vzor. El retrofrenado llega 46 segundos tarde.",
      "retro": "Retrofrenado a mano con el motor KTDU-60. Su hora y su lugar son nuestros: fue unos 45 minutos antes del aterrizaje publicado, y las fuentes no lo dicen.",
      "wires": "El módulo de instrumentos no se separa bien; la esfera gira con violencia hasta que los cables se queman hacia los 100 km. (Dibujado separado en la reentrada, un poco pronto.)",
      "entry": "Reentrada. Los 46 segundos llevan la nave unos 386 km más allá de su campo, al bosque de las tierras altas del Alto Kama, al norte de Perm.",
      "chutes": "Los paracaídas. A diferencia de la Vostok, nadie se eyecta: la tripulación aterriza dentro de la esfera, con un cohete sólido que se enciende a cerca de un metro para suavizar el impacto (no dibujado).",
      "landing": "09:02:17 UTC: tocan tierra hacia 59.57 N 55.47 E, en nieve profunda en la taiga, a unos 180 km al norte de Perm.",
      "taiga": "Los pilotos de los helicópteros de búsqueda encuentran el paracaídas rojo solo horas después. La tripulación pasa dos noches en el bosque a −5 °C o menos antes de esquiar hasta un helicóptero.",
      "pathAscent": "las horas publicadas de los sucesos, con alturas y distancias intermedias aproximadas",
      "pathOrbit": "la órbita publicada, con la deriva de un día, el retrofrenado a una hora y un lugar que son nuestros, y la reentrada y el paracaídas dibujados entre medias",
      "srcWiki": "Voskhod 2, Wikipedia (las horas del paseo espacial, la órbita, el aterrizaje)",
      "srcRocket": "Voskhod (cohete), Wikipedia (los tiempos de combustión de las tres etapas)",
      "srcGrahn": "Sven Grahn, «The Voskhod 2 mission revisited» (el fallo del descenso automático, la llamada al manual, citando el diario del general Kamanin)",
      "srcNssdc": "Voskhod 2, Catálogo maestro NSSDCA de la NASA (lanzamiento y órbita)"
    },
    "sts-1": {
      "title": "STS-1: el primer vuelo del Columbia",
      "blurb": "Kennedy, 12 de abril de 1981: John Young y Robert Crippen llevan el primer transbordador espacial del Complejo de Lanzamiento 39A a órbita y, 54 horas después, lo hacen planear hasta el lecho seco de Edwards.",
      "chPad": "Complejo de Lanzamiento 39A",
      "chAscent": "Despegue",
      "chSrb": "Los propulsores",
      "chMeco": "Motores principales apagados",
      "chOrbit": "Órbita",
      "chHome": "El camino de vuelta",
      "chEntry": "Reentrada",
      "chLand": "Pista 23",
      "ready": "T−10 s en el Complejo de Lanzamiento 39A, Centro Espacial Kennedy: el Columbia, un tanque externo blanco y dos propulsores de combustible sólido. 12:00:04 UTC del 12 de abril de 1981, veinte años justos después de la Vostok 1. El STS-1 y el STS-2 volaron con el tanque pintado de blanco.",
      "ignition": "T−6.6 s: se encienden los tres motores principales y todo el conjunto se balancea hacia delante, hacia los pies de la tripulación, y vuelve atrás.",
      "liftoff": "Despegue: los propulsores se encienden al volver el conjunto a la vertical. Crippen lo comparó con una catapulta de vapor. La plataforma se dibuja llana y el foso de llamas es nuestra.",
      "roll": "Libre de la torre, el conjunto gira a su rumbo, 067 grados, y se inclina cabeza abajo, el orbitador bajo el tanque, para proteger las alas. (Dibujado ya en el rumbo.)",
      "maxq": "T+56 s: Max Q, a Mach 1.06 y 29 kPa. Los motores principales se han reducido al 65 por ciento para atravesarla.",
      "srb": "T+2 min 12 s: los propulsores, que rindieron mejor de lo esperado, se sueltan a 53 km, 2.8 km más alto de lo planeado. Caen al Atlántico con paracaídas.",
      "meco": "T+8 min 34 s: apagado de los motores principales a 118 km.",
      "tank": "18 segundos después se suelta el tanque externo. Se rompe en el aire y cae en el océano Índico.",
      "oms1": "T+10 min 34 s: la primera quema del OMS, 86 segundos, con los dos motores de las góndolas de cola del orbitador (no dibujada: la llama es casi invisible).",
      "oms2": "T+44 min 2 s: la segunda quema, 75 segundos, en lo alto del ascenso: 246 por 248 km, 40.3 grados, 89.9 minutos. La hora del apogeo es la del informe; la trayectoria hasta él es nuestra.",
      "doors": "Se abren las puertas de la bahía de carga para que trabajen los radiadores; antes del final de la segunda órbita, o la tripulación habría tenido que volver. La hora es nuestra. En la televisión ven losetas perdidas de las góndolas del OMS.",
      "oms3": "T+6 h 20 min 46 s y 7 h 05 min 32 s: dos quemas de un solo motor suben la órbita a 274 km. La tripulación pasa unas 53 horas en órbita probando la máquina.",
      "wake": "Día 3: desayuno, guardar, los trajes de eyección y las puertas de la bahía cerradas para la reentrada. Young y Crippen se abrochan. Su órbita ha dado 35 vueltas.",
      "deorbit": "En la órbita 36, sobre el sur del océano Índico, una quema de 160 segundos de ambos motores OMS. Su hora y su lugar son nuestros, unos 55 minutos antes del campo. Young inclina el Columbia a la actitud de reentrada con el morro alto.",
      "entry": "Interfaz de reentrada a 120 km, a unos 8 110 km del campo a 28 240 km/h. El ángulo de ataque es de 40 grados hasta que pasa lo peor del calor. Esta reconstrucción pone la interfaz sobre el Pacífico occidental; el informe dice el oriental.",
      "blackout": "Un resplandor rosa a 100 km; los dos bajan las viseras. Unos 21 minutos sin radio, 16 de ellos por el aire ionizado. La mayor parte de la reentrada la vuelan los ordenadores, con inversiones de alabeo a Mach 18.5 y 9.8.",
      "bigsur": "La costa de California cerca de Big Sur a Mach 7 y 41 km. El Columbia ha volado 583 km a través de la traza de su órbita para llegar al campo, que se dibuja.",
      "hac": "Young toma los mandos. Hechas las inversiones a Mach 4.8 y 2.8, un amplio giro a la izquierda hacia la pista 23 del lecho seco, con un T-38 de persecución. El tamaño del giro es nuestro.",
      "touch": "T+54 h 20 m 53 s, 18:20:57 UTC: el tren principal toca tierra a 339 km/h, más lento y unos 800 m más adelante en la pista de lo planeado, en Edwards, pista 23. La bajada del tren se dibuja unos segundos antes.",
      "stop": "Young: «This is the world's greatest all-electric flying machine. I'll tell you that. That was super!» 36 órbitas, 1 729 348 km, 2 días 6 horas 20 minutos 53 segundos.",
      "pathAscent": "las horas y alturas publicadas de los sucesos, con las distancias entre ellas aproximadas",
      "pathOrbit": "las quemas y órbitas publicadas unidas por arcos, la quema de desorbitación, la reentrada y la aproximación dibujadas entre medias; las horas y los lugares que elegimos se dicen en los pies de foto",
      "srcWiki": "STS-1, Wikipedia (horas y alturas de los sucesos, las órbitas, las quemas, la reentrada y el aterrizaje), a partir de los documentos de la misión de la NASA",
      "srcNssdc": "STS-1 Columbia, Catálogo maestro NSSDCA de la NASA (lanzamiento y aterrizaje)"
    },
    "hubble-deployment": {
      "title": "La suelta del Hubble desde el Discovery",
      "blurb": "STS-31, 25 de abril de 1990: el brazo saca el telescopio espacial Hubble de la bodega del Discovery, sus paneles solares se despliegan (uno se detiene), sus antenas se abren y a las 19:38 UTC Steven Hawley lo suelta.",
      "chBay": "En la bodega",
      "chLift": "Fuera de la bodega",
      "chArrays": "Los paneles",
      "chStop": "Uno se detiene",
      "chAntennas": "Las antenas",
      "chSwing": "Hacia el punto de suelta",
      "chRelease": "Suelta",
      "chAway": "Alejándose",
      "ready": "Día de vuelo 2, 25 de abril de 1990, a 613 km de altura. La bodega del Discovery está abierta y el telescopio espacial Hubble, de 13.2 m de largo, descansa en su soporte. Dónde está el transbordador sobre la Tierra, y todos los relojes de aquí salvo el de la suelta, son nuestros: las fuentes dan la hora de la suelta y poco más.",
      "grapple": "El efector final del brazo cierra su lazo sobre el punto de agarre junto a uno de los accionamientos de antena del telescopio. Steven Hawley maneja el brazo desde la cubierta de vuelo trasera. Las articulaciones del brazo se dibujan como un brazo de dos tramos que llega a cada lugar; no son telemetría.",
      "umbilical": "El telescopio pasa a su propia energía y se corta la alimentación del transbordador (NASA). Los cierres que lo sujetaban en la bodega, dos en los bordes y uno en el suelo, son nuestros en su forma y en su hora.",
      "unberth": "El brazo levanta el telescopio en vertical, fuera de su soporte. El reloj y la altura son nuestros.",
      "arrays": "Los paneles solares, enrollados en tambores y plegados a lo largo del tubo durante el lanzamiento, se despliegan hacia los lados. Cómo estaban guardados se dibuja a partir de fotografías, no de planos. Estos primeros paneles, amarillo dorado, se sustituyeron en 1993.",
      "unroll": "El primer panel se desenrolla a lo largo de sus brazos hasta unos 7 m por 2.5 m. Cuánto tardó es nuestro.",
      "stop": "El segundo panel sale a medias y se detiene. McCandless y Sullivan esperan en la esclusa parcialmente despresurizada por si hace falta un paseo espacial para liberarlo. Cuál de los paneles fue se cuenta de dos maneras; el que se dibuja lo hemos elegido nosotros.",
      "wait": "Los controladores lo intentan una y otra vez, y la órbita entra en la sombra de la Tierra y sale de ella. La suelta, prevista para la órbita 19, se retrasa una órbita. Cuánto tardó, y cuándo, es nuestro.",
      "free": "El último intento desde tierra funciona y el panel se desenrolla del todo; el paseo espacial no hace falta. La hora es nuestra.",
      "antennas": "Los dos brazos de las antenas de alta ganancia saltan hacia abajo y hacia fuera, y sus platos quedan libres. Cómo estaban plegados, y cuándo, es nuestro.",
      "swing": "El brazo gira el telescopio hasta la posición de suelta, sobre la bodega. La ruta es nuestra.",
      "readyRelease": "Los sistemas de apuntado del Hubble se encienden y se prueban con el brazo aún sujetándolo. Cada sistema se comprueba antes de que el brazo lo suelte (NASA).",
      "release": "19:38 UTC, 25 de abril de 1990, 31 horas 4 minutos después del despegue: Hawley abre el lazo y el Hubble queda libre. Jonathan's Space Report da las 19:38; America Space dice las 3:37 p.m. EDT.",
      "away": "El telescopio queda donde lo han puesto y el Discovery se aparta. America Space cuenta que en la cubierta de vuelo gritaron pidiendo una cámara. El brazo se retira.",
      "pulses": "El Discovery enciende dos veces sus propulsores para subir un poco su órbita, de modo que se va quedando atrás poco a poco. Las horas y el tamaño de los impulsos son nuestros.",
      "trail": "El Discovery se queda cerca del Hubble unos dos días por precaución (NASA); el plan era seguirlo a unas 40 millas náuticas por si la puerta de la abertura daba problemas.",
      "pathOrbit": "un círculo de 613 km a 28.45 grados, como está publicado; el lugar a lo largo de él lo hemos elegido nosotros para que esté a la luz del sol",
      "pathHst": "el telescopio desde la suelta, en la órbita en la que fue soltado",
      "srcNasa": "STS-31, página del archivo del transbordador espacial de la NASA (hora de lanzamiento, órbita)",
      "srcKit": "Dossier de prensa de STS-31, NASA (el plan de despliegue, las tareas de la tripulación, la órbita 19, el seguimiento)",
      "srcJsr": "Jonathan's Space Report n.º 36 (suelta a las 19:38 UTC, el retraso de una órbita, el panel que no se abría)",
      "srcAmerica": "America Space, «Somebody Get a Camera» (los paneles, las antenas, los impulsos de los propulsores, 3:37 p.m. EDT)"
    },
    "falcon9-og2-2": {
      "title": "El primer aterrizaje de un Falcon 9",
      "blurb": "Cabo Cañaveral, 21 de diciembre de 2015: el vuelo 20 del Falcon 9 lanza 11 satélites de ORBCOMM y su primera etapa vuelve a Landing Zone 1, el primer aterrizaje de la primera etapa de un cohete orbital.",
      "chPad": "Complejo de Lanzamiento 40",
      "chAscent": "Despegue",
      "chSep": "Apagado y separación",
      "chReturn": "Boostback",
      "chEntry": "El camino de bajada",
      "chLanding": "Landing Zone 1",
      "ready": "T−10 s, Space Launch Complex 40, Cabo Cañaveral, 8:29 p.m. del 21 de diciembre de 2015: un Falcon 9 Full Thrust, de 70 m de alto, en su primer vuelo, con 11 satélites de ORBCOMM. Es de noche; el cohete se dibuja con la luz de una lámpara nuestra. SpaceX llama al aterrizaje «un objetivo secundario de la prueba».",
      "ignition": "T−3 s: arrancan los nueve motores Merlin de la primera etapa.",
      "liftoff": "Despegue a las 01:29:00 UTC del 22 de diciembre. La primera etapa son 41 m de los 70.",
      "mach1": "T+1:05: Mach 1, según la reconstrucción de la retransmisión.",
      "maxq": "T+1:13: max Q, el momento en que el aire aprieta con más fuerza; los motores se redujeron para pasarlo.",
      "meco": "T+2:23: apagado de los motores principales a 75 km y 1.67 km/s (la reconstrucción de la retransmisión; SpaceX había previsto T+2:20).",
      "sep": "T+2:25: las etapas se separan. La primera etapa gira con la cola por delante con sus propulsores de gas frío, algo que se dibuja a lo largo de medio minuto; cuánto tardó es nuestro.",
      "s2": "T+2:34: el motor de vacío de la segunda etapa se enciende y se aleja. Su trayectoria se dibuja solo un trecho, y es nuestra.",
      "fairing": "T+2:48: se sueltan las dos mitades de la cofia, de 5.2 m de ancho.",
      "boostback": "T+3:47: tres motores de la primera etapa se encienden para la quema de boostback, que vuelve su trayectoria hacia el Cabo. Cuánto arden es nuestro: unos 35 segundos en este dibujo.",
      "fins": "Las cuatro aletas reticuladas se abren para guiar la etapa por el aire. Cuándo lo hicieron es nuestro.",
      "coast": "La etapa avanza por inercia sobre la cima, a unos 190 km de altura en este dibujo (nuestro), y empieza a bajar.",
      "entry": "T+8:01: tres motores se encienden otra vez para la quema de entrada, que frena la etapa antes del aire denso.",
      "entryEnd": "T+8:21: termina la quema de entrada. Cayendo por el aire, la etapa se guía con sus aletas.",
      "landingBurn": "T+9:11: un motor se enciende para la quema de aterrizaje, que ha de detener la etapa sobre la plataforma. Dura 33 segundos.",
      "legs": "Las cuatro patas de aterrizaje, plegadas a lo largo del costado durante el vuelo, se abren hacia abajo unos segundos antes del contacto. Cuándo lo hacen es nuestro.",
      "touch": "T+9:44, 01:38:44 UTC: la primera etapa se posa en Landing Zone 1, una plataforma circular de 86 m de ancho con una cruz, a unos 9 km al sur de la plataforma de la que salió. Ninguna primera etapa de un cohete orbital había aterrizado antes.",
      "sats": "Mientras tanto la segunda etapa despliega los 11 satélites, de T+14:26 a T+19:05 (no dibujado), y luego vuelve a encender su motor para demostrar que puede, de cara a un vuelo futuro.",
      "pathAscent": "las horas publicadas de los sucesos, y la altura y la velocidad publicadas en el apagado de los motores principales, con el ascenso entre ellas nuestro; el cohete voló en la oscuridad y se dibuja iluminado por una lámpara",
      "pathBooster": "las horas publicadas de las quemas y el lugar de aterrizaje, con el arco, sus velocidades y la duración del boostback calculados por nosotros como una masa puntual; dibujado iluminado por una lámpara",
      "pathStage2": "la segunda etapa desde la separación, empujada por nosotros en la dirección que llevaba; se detiene donde acaba el dibujo",
      "srcKit": "SpaceX, dossier de prensa de la misión ORBCOMM-2, 21 de diciembre de 2015 (el plan: las horas, las quemas, el aterrizaje como objetivo secundario de la prueba)",
      "srcRecon": "Spaceflight101, «Reconstruction: Milestone Falcon 9 Flight with eleven OG2 Satellites» (las horas de los sucesos según la retransmisión, MECO a 75 km y 1.67 km/s)",
      "srcWiki": "Falcon 9 flight 20, Wikipedia (la hora de lanzamiento, la carga, el reencendido de la segunda etapa)",
      "srcLz": "Landing Zones 1 and 2, Wikipedia (el lugar, y las plataformas de 282 ft marcadas con una X)"
    }
  }
});

// 1.6.3 (internal #995): the sections and strings this file did not have yet (r13Deep, compare, passportKinds, photoCompare, entrances,
// the 1.5 strings and the gaps in card, drawing, cls, templates and the rest), es. Machine-drafted like the rest of this file (docs/TRANSLATING.md):
// drafted by a program from the English, NOT read by a native speaker. A key this file already has is left as it is.
{
  const topUp = (dst, src) => {
    for (const k of Object.keys(src)) {
      if (src[k] && typeof src[k] === 'object' && !Array.isArray(src[k]) && dst[k] && typeof dst[k] === 'object') topUp(dst[k], src[k]);
      else if (!(k in dst)) dst[k] = src[k];
    }
  };
  topUp(COPY, {
    "a45": {
      "farNote": "a qué distancia está ahora ({how}), según su corrimiento al rojo de {z} en la cosmología de Planck 2018",
      "comoving": "distancia comóvil",
      "pulsarDistance": [
        "del propio paralaje del púlsar",
        "la distancia del cúmulo globular, del remanente de supernova o del otro objeto al que pertenece",
        "una estimación de un modelo a partir de la señal de radio (el modelo YMW16 de los electrones libres de la Galaxia), no una medición: puede errar bastante"
      ],
      "shape": {
        "galaxy": "una marca a la distancia que da su corrimiento al rojo; una galaxia tan lejana mide como mucho unos pocos píxeles, así que su forma no se dibuja",
        "browndwarf": "un anillo a su distancia medida; una enana marrón es un punto a esta escala y casi no da luz visible",
        "whitedwarf": "un anillo a su distancia medida; la propia enana blanca es un punto a esta escala",
        "cluster": "una marca en el centro del cúmulo en rayos X; las galaxias miembro se dibujan solo para Virgo, Coma, Fornax y Perseus (la etapa del Grupo Local)"
      },
      "quasarZ7": "Un cuásar visto como era unos {age} millones de años después del Big Bang: uno de los {n} conocidos más allá del corrimiento al rojo 7.",
      "unplaced": {
        "unnamed": "Estrella HYG {id}",
        "lead": "{name} es una estrella en la dirección en la que miras; nadie ha medido a qué distancia está",
        "leadColour": "{name} es {a} estrella {colour} en la dirección en la que miras; nadie ha medido a qué distancia está",
        "note": "Dibujada en el cielo y en ningún lugar del espacio, porque un lugar necesita una distancia.",
        "cite": "HYG Stellar Database v4.4 (CC BY-SA 4.0): solo dirección y magnitud"
      }
    },
    "r13Deep": {
      "card": {
        "dso-tarantula-nebula": "Su luz cerca de nuestra línea de visión es la fotografía de Webb; su gas es un modelo de una cavidad alrededor del cúmulo R136, dentro de una envoltura de gas brillante contenida por nubes moleculares, según Pellegrini, Baldwin y Ferland (2011). Aún no revisado por un astrónomo.",
        "dso-m43": "Su luz está tomada de la fotografía de ESO y su forma está reconstruida como un hueco más pequeño en la misma nube oscura que la Nebulosa de Orión, iluminado por la estrella NU Orionis. Aún no revisado por un astrónomo.",
        "dso-m51": "Construida a partir de su inclinación y estructura publicadas: una espiral de dos brazos vista casi de frente, su compañera NGC 5195 detrás del extremo de su brazo norte y el brazo que llega hasta ella; las profundidades son un modelo. Aún no revisado por un astrónomo.",
        "dso-m81": "Construida a partir de su inclinación y estructura publicadas: un bulbo grande y viejo y dos brazos muy apretados con polvo en su borde interior. Aún no revisado por un astrónomo.",
        "dso-m101": "Construida a partir de su inclinación y estructura publicadas: un disco grande visto casi de frente, con muchos brazos y sus gigantescas regiones de formación de estrellas donde las pone el cielo. Aún no revisado por un astrónomo.",
        "dso-m104": "Construida a partir de su inclinación y estructura publicadas: un enorme bulbo redondo y un disco fino visto casi de canto, con su anillo de polvo por delante. Aún no revisado por un astrónomo.",
        "dso-antennae-galaxies": "Dos galaxias que chocan, donde las pone el cielo, y sus dos colas de marea; lo lejos o cerca que está cada parte es un modelo, según las simulaciones de la colisión. Aún no revisado por un astrónomo.",
        "dso-m83": "Construida a partir de su inclinación y estructura publicadas: una espiral barrada vista casi de frente, con brazos ricos en estrellas jóvenes e hidrógeno brillante. Aún no revisado por un astrónomo.",
        "dso-ngc-1300": "Construida a partir de su estructura publicada: una barra larga con bandas de polvo en sus bordes delanteros y dos brazos que salen de sus extremos, con su forma ajustada a la fotografía de Hubble. Aún no revisado por un astrónomo.",
        "dso-centaurus-a": "Construida a partir de números publicados: una galaxia elíptica gigante cruzada por un disco deformado de polvo y estrellas jóvenes, según un modelo ajustado a las imágenes de Spitzer; sus dos chorros se dibujan en falso color, porque brillan en rayos X y en ondas de radio, no en luz visible. Aún no revisado por un astrónomo."
      }
    },
    "compare": {
      "row": "Comparar",
      "hint": "a escala",
      "missing": "—",
      "none": "Ninguno",
      "yes": "Sí",
      "no": "No",
      "range": "{a} a {b}",
      "numUnit": "{num} {unit}",
      "modeLabel": "Vista",
      "modes": {
        "pair": "Lado a lado",
        "lab": "Todos los mundos"
      },
      "withLabel": "Comparar con",
      "scaleLabel": "Escala",
      "scales": {
        "true": "A escala",
        "same": "Mismo ancho"
      },
      "propLabel": "Ordenar todos los mundos por",
      "props": {
        "across": "Anchura",
        "mass": "Masa",
        "gravity": "Gravedad",
        "temp": "Temperatura",
        "spin": "Duración de un giro",
        "year": "Duración de un año",
        "dist": "Distancia al Sol",
        "moons": "Número de lunas"
      },
      "names": {
        "sun": "El Sol",
        "mercury": "Mercurio",
        "venus": "Venus",
        "earth": "Tierra",
        "moon": "La Luna",
        "mars": "Marte",
        "jupiter": "Júpiter",
        "saturn": "Saturno",
        "uranus": "Urano",
        "neptune": "Neptuno",
        "pluto": "Plutón"
      },
      "the": {
        "sun": "el Sol",
        "moon": "la Luna"
      },
      "wider": "{big} tiene {n} veces el ancho de {small}.",
      "same": "{a} y {b} tienen más o menos el mismo ancho.",
      "figure": "{a} y {b}, dibujados {how}.",
      "figureTrue": "a una sola escala",
      "figureSame": "con el mismo ancho, sin escala",
      "tableLabel": "{a} junto a {b}",
      "rows": {
        "across": "Diámetro",
        "mass": "Masa",
        "gravity": "Gravedad",
        "temp": "Temperatura",
        "spin": "Un giro dura",
        "year": "Un año allí",
        "dist": "Desde el Sol",
        "air": "Atmósfera",
        "pressure": "Presión del aire",
        "moons": "Lunas",
        "rings": "Anillos"
      },
      "units": {
        "km": "km",
        "earthOne": "Tierra",
        "earths": "Tierras",
        "g": "m/s²",
        "c": "°C",
        "hours": "horas",
        "days": "días",
        "years": "años",
        "au": "UA",
        "bar": "bar",
        "microbar": "µbar"
      },
      "notes": {
        "average": "media",
        "flattened": "de media; está achatado",
        "range": "su intervalo",
        "bar1": "al nivel de 1 bar",
        "edge": "en el borde visible",
        "photosphere": "la superficie visible",
        "retro": "gira hacia atrás",
        "sunSpin": "a 16° de latitud; el ecuador tarda unos 25 días y los polos unos 34",
        "withEarth": "con la Tierra",
        "exosphere": "una exosfera tenue",
        "photosphereAir": "en la fotosfera, por número de átomos",
        "airVolume": "por volumen"
      },
      "air": {
        "part": "{share}% {gas}",
        "join": ", ",
        "almostNone": "Casi ninguna",
        "noSurface": "Sin superficie"
      },
      "gas": {
        "hydrogen": "hidrógeno",
        "helium": "helio",
        "methane": "metano",
        "nitrogen": "nitrógeno",
        "oxygen": "oxígeno",
        "argon": "argón",
        "carbon dioxide": "dióxido de carbono"
      },
      "source": "Hojas de datos planetarios de la NASA, leídas el {date}.",
      "giantNote": "Un gigante no tiene superficie: su gravedad y su temperatura son las del nivel de 1 bar.",
      "moonsNote": "El número de lunas es el de la lista de lunas conocidas del JPL, consultada el {date}; crece a medida que se confirman otras nuevas.",
      "spinNote": "El Sol no gira como un solo cuerpo: el valor de la hoja es a 16° de latitud, y el ecuador gira más rápido que los polos.",
      "drawnTrue": "Dibujados a una sola escala a partir del radio medio de cada uno; no son fotografías.",
      "drawnSame": "Mismo ancho, así que no están a escala. Los anillos conservan su parte proporcional.",
      "tiny": "{name} mide menos de un píxel aquí y se dibuja como un punto.",
      "ringsDrawn": "Los anillos se inclinan para el dibujo; sus radios son los de la NASA.",
      "labLog": "Las barras son logarítmicas, para que los valores pequeños se sigan viendo.",
      "labLinear": "Las barras son proporcionales a la cantidad.",
      "labTitle": "Comparar con {name}",
      "thisCard": "El mundo de esta ficha"
    },
    "passportKinds": {
      "kindsTitle": "Abiertos, por tipo",
      "noKinds": "Aún no hay nada que contar por tipo.",
      "kinds": {
        "worlds": "Planetas, lunas y el Sol",
        "stations": "Estaciones espaciales",
        "satellites": "Satélites y sus cohetes",
        "spacecraft": "Sondas y telescopios espaciales",
        "small": "Cometas y asteroides",
        "stars": "Estrellas",
        "exoplanets": "Planetas de otras estrellas",
        "deep": "Nebulosas, galaxias y el cielo profundo",
        "earth": "Lugares y tiempo en la Tierra"
      },
      "notedTitle": "Anotado",
      "noNoted": "Aún no hay nada anotado. Abre un lugar en el mapa.",
      "notedFine": "El día en que se vio por primera vez que una nota se cumplía en este navegador. Se guarda aquí, nunca se clasifica ni se envía.",
      "noted": {
        "first": {
          "name": "Un primer lugar",
          "said": "Abriste un lugar en el mapa."
        },
        "planets": {
          "name": "Los ocho planetas",
          "said": "Abriste todos los planetas, de Mercurio a Neptuno."
        },
        "station": {
          "name": "Una estación espacial",
          "said": "Abriste una estación en órbita."
        },
        "craft": {
          "name": "Una nave allá fuera",
          "said": "Abriste una sonda o un telescopio espacial."
        },
        "small": {
          "name": "Un cometa o un asteroide",
          "said": "Abriste un cuerpo pequeño del Sistema Solar."
        },
        "star": {
          "name": "Una estrella",
          "said": "Abriste una estrella más allá del Sol."
        },
        "exoplanet": {
          "name": "El planeta de otra estrella",
          "said": "Abriste un planeta que gira alrededor de otra estrella."
        },
        "deep": {
          "name": "El cielo profundo",
          "said": "Abriste una nebulosa, una galaxia o un cúmulo."
        },
        "trip": {
          "name": "Un viaje hasta el final",
          "said": "Terminaste un viaje guiado."
        },
        "eyes": {
          "name": "Visto con tus propios ojos",
          "said": "Marcaste algo como visto."
        },
        "every": {
          "name": "Uno de cada tipo",
          "said": "Abriste al menos una cosa de cada tipo de arriba."
        }
      }
    },
    "photoCompare": {
      "title": "Comparar con la fotografía",
      "reconstruction": "Reconstrucción",
      "photograph": "Fotografía",
      "valueText": "{n}% fotografía",
      "flying": "Yendo al punto desde el que se tomó la fotografía.",
      "note": "El mapa dibuja un modelo 3D. La fotografía se muestra solo aquí: plana y de cara al Sol, así que si te giras se desvanece."
    },
    "entrances": {
      "label": "Tres formas de entrar",
      "tonight": "Esta noche",
      "tonightTitle": "Qué hay sobre ti esta noche, desde tu lugar",
      "explore": "Explorar",
      "exploreTitle": "Mira todo el mapa",
      "trip": "Viaje guiado",
      "tripTitle": "Empieza el primer viaje guiado de la lista"
    }
  });
}
// 1.6.3: end

// b200-f2-worlds: begin (forge #144, #145, #148) -- the Size and Distance sliders, the cutaways and the heliosphere (copy/en.later.js orrery, cutaway, helio). Machine-drafted like the rest of this file, not read by a native speaker.
Object.assign(COPY, {
  // forge #572 (Name the stars in your photo): begin
  "skyPhoto": {
    "pick": "Elige una foto",
    "drop": "o suéltala aquí",
    "private": "Tu foto se lee en este dispositivo y nunca se sube. No se guarda ni se envía nada de ella.",
    "loading": "Leyendo la foto…",
    "notImage": "Ese archivo no es una imagen que este navegador pueda abrir.",
    "tooBig": "La foto se muestra a {w} × {h} píxeles: lo bastante grande para nombrar sus estrellas y lo bastante pequeña para este dispositivo.",
    "another": "Otra foto",
    "modeLabel": "Cómo alinearla",
    "modeStars": "Dos estrellas",
    "modeRough": "Hora y dirección",
    "howStars": "Toca en la foto una estrella que conozcas y di cuál es. Dos estrellas alinean el cielo; una tercera lo comprueba.",
    "howRough": "Di cuándo, dónde y hacia dónde apuntaba la cámara para un primer cielo aproximado. Luego fíjalo con dos estrellas.",
    "tapStar": "Toca la estrella {n} en la foto",
    "whichStar": "¿Qué estrella es esta?",
    "allStars": "Todas las estrellas brillantes",
    "starMark": "Estrella {n}: {name}",
    "undo": "Quitar la última estrella",
    "aligned": "Alineada con {count} estrellas: la foto abarca {w}°.",
    "alignedTwo": "Alineada con dos estrellas. Añade una tercera para comprobar el ajuste.",
    "fit": "Las estrellas quedan, de media, a {px} píxeles de su lugar.",
    "fitPoor": "Las estrellas fallan su lugar por {px} píxeles de media: un objetivo gran angular u ojo de pez curva el cielo, o una estrella se nombró mal.",
    "mirrored": "Esta foto está en espejo, como la toma una cámara frontal. Se lee así.",
    "snap": "Ajustar a las estrellas de la foto",
    "snapped": "Ajustada a {count} estrellas encontradas en la foto.",
    "snapNone": "Ninguna estrella destacaba lo bastante para ajustarse a ella. Las que nombraste siguen valiendo.",
    "when": "Cuándo se tomó",
    "whenNote": "En la zona horaria de este dispositivo.",
    "whenFromPhoto": "Leída de la foto, en este dispositivo.",
    "whenNone": "Sin una hora no hay planetas ni Luna: se mueven respecto a las estrellas.",
    "where": "Dónde se tomó",
    "whereNone": "En algún lugar de la Tierra",
    "whereNote": "Basta una ciudad cercana. Sin ella, la Luna puede desviarse hasta un grado.",
    "facing": "La cámara miraba hacia",
    "height": "Altura sobre el horizonte",
    "heightValue": "{n}°",
    "field": "Anchura de la foto",
    "fieldValue": "{n}°",
    "fieldNote": "La cámara principal de un móvil abarca unos 65°; su zoom, de 25 a 35°.",
    "drawRough": "Dibujar el cielo",
    "roughDone": "Un cielo aproximado a partir de la hora y la dirección. Toca dos estrellas para fijarlo.",
    "roughNeeds": "Elige primero una hora y un lugar.",
    "compass": {
      "n": "N",
      "ne": "NE",
      "e": "E",
      "se": "SE",
      "s": "S",
      "sw": "SO",
      "w": "O",
      "nw": "NO"
    },
    "show": "Mostrar",
    "showLines": "Líneas de las constelaciones",
    "showNames": "Nombres de las constelaciones",
    "showStars": "Nombres de las estrellas",
    "showBodies": "Planetas y Luna",
    "save": "Guardar la imagen",
    "saved": "Guardada como {file}.",
    "saveFailed": "No se pudo crear la imagen en este dispositivo.",
    "credit": "Estrellas y constelaciones nombradas por Space Radar, spaceradar.ai/sky-photo",
    "creditData": "Estrellas: HYG y d3-celestial. Planetas: Astronomy Engine.",
    "canvasLabel": "Tu foto con las estrellas nombradas",
    "planetsFailed": "No se pudieron calcular los planetas aquí.",
    "bodies": {
      "moon": "Luna",
      "mercury": "Mercurio",
      "venus": "Venus",
      "mars": "Marte",
      "jupiter": "Júpiter",
      "saturn": "Saturno",
      "uranus": "Urano",
      "neptune": "Neptuno"
    }
  },
  // forge #572: end
  "orrery": {
    "title": "Tamaño y distancia",
    "size": "Tamaño extra",
    "sizeTrue": "ninguno",
    "sizeValue": "×{n}",
    "sizeTitle": "Cuánto más grandes se dibujan los mundos, además de los puntos ya más grandes que la realidad que son, de ninguno a ×{max}",
    "dist": "Distancia",
    "distTrue": "real",
    "distLog": "logarítmica",
    "distSome": "{p}% del camino a logarítmica",
    "distTitle": "Cuánto se comprimen las distancias al Sol, de real a logarítmica. Las direcciones siguen siendo medidas.",
    "presets": "Vistas listas",
    "presetTrue": "Escala real",
    "presetTrueTitle": "Cada mundo con su tamaño real y a su distancia real",
    "presetClass": "En clase",
    "presetClassTitle": "Mundos ×{n} y distancias logarítmicas, como en un planetario mecánico",
    "held": "Un viaje lo dibuja todo a escala real. Los controles vuelven cuando termina.",
    "note": "La posición de cada mundo en el cielo siempre es medida. La etiqueta dice cuánto más grande se dibuja.",
    "noteSize": "{name} se dibuja ×{n} más grande de lo que es, por el control Tamaño.",
    "noteDist": "Se dibuja a {drawn} UA del Sol, aunque está a {au} UA, en su dirección real (el control Distancia).",
    "noteMoon": "Se dibuja {n} veces más lejos de {parent} de lo que está, en su dirección real, para que quede fuera del planeta agrandado.",
    "noteSun": "El Sol se dibuja ×{n} más grande de lo que es, por el control Tamaño, y se mantiene apartado de Mercurio.",
    "badgeSun": "Sol ×{n}",
    "badgeLog": "distancias log.",
    "badgeSome": "distancias {p}% a log.",
    "badgeJoin": " · ",
    "badgeTitle": "Los controles Tamaño y Distancia de la pestaña Planetas dibujan esta vista."
  },
  "cutaway": {
    "button": "Mirar dentro",
    "buttonTitle": "Abre {name} hasta sus capas, a las profundidades que dan las mediciones",
    "title": "Interior: {name}",
    "close": "Cerrar el corte",
    "model": "Capas según {model}.",
    "source": "Fuente",
    "layers": "Capas, de la superficie hacia abajo",
    "depthRange": "{top}–{bottom} km",
    "toCentre": "{top} km hasta el centro",
    "cls": {
      "measured": "medido",
      "modelled": "modelado",
      "inferred": "deducido"
    },
    "clsTitle": "{cls}: {source}",
    "probe": "Profundidad",
    "probeTitle": "Desliza desde la superficie hasta el centro",
    "depth": "{km} km de profundidad",
    "atCentre": "el centro",
    "layer": "Capa",
    "pressure": "Presión",
    "temperature": "Temperatura",
    "density": "Densidad",
    "valueCls": "{value} ({cls})",
    "note": "Las profundidades son las de las fuentes; los colores son elegidos. Entre la parte de arriba y la de abajo de una capa, la sonda da valores intermedios.",
    "unknown": "Todavía no hay un corte de ese mundo.",
    "units": {
      "gpa": "{n} GPa",
      "mpa": "{n} MPa",
      "kpa": "{n} kPa",
      "millionGpa": "{n} millones de GPa",
      "k": "{n} K",
      "millionK": "{n} millones de K",
      "rho": "{n} g/cm³"
    },
    "kinds": {
      "crust": "Corteza",
      "mantle": "Manto",
      "upper-mantle": "Manto superior",
      "lower-mantle": "Manto inferior",
      "outer-core": "Núcleo externo líquido",
      "inner-core": "Núcleo interno sólido",
      "liquid-core": "Núcleo líquido",
      "iron-core": "Núcleo de hierro",
      "molten-silicate": "Capa de roca fundida",
      "partial-melt": "Capa parcialmente fundida",
      "ice-shell": "Capa de hielo",
      "ocean": "Océano",
      "hp-ice": "Hielo de alta presión",
      "rock-mantle": "Manto rocoso",
      "rock-core": "Núcleo rocoso",
      "hydrated-core": "Núcleo de roca y hielo",
      "molecular": "Hidrógeno y helio",
      "metallic": "Hidrógeno metálico",
      "dilute-core": "Núcleo diluido",
      "ice-mantle": "Agua, amoníaco y metano",
      "convective": "Zona convectiva",
      "radiative": "Zona radiativa",
      "solar-core": "Núcleo"
    }
  },
  "helio": {
    "chip": "Heliosfera · modelada",
    "chipTitle": "En qué se basa el dibujo de la burbuja que rodea el sistema solar",
    "legendTitle": "La heliosfera",
    "rowTs": "Choque de terminación, donde el viento solar baja de la velocidad del sonido. Forma modelada que pasa por los dos cruces: Voyager 1 a {a} UA, Voyager 2 a {b} UA (medidos).",
    "rowHp": "Heliopausa, donde el viento del Sol se encuentra con el gas interestelar. Forma modelada (Parker 1961) que pasa por los cruces: Voyager 1 a {a} UA, Voyager 2 a {b} UA (medidos).",
    "rowBow": "Onda de proa, donde el gas interestelar se amontona por delante. Ilustrativa: al doble de la distancia de la heliopausa (McComas et al. 2012).",
    "rowRibbon": "Cinta de IBEX, una banda brillante que IBEX midió en el cielo (Funsten et al. 2013). Su distancia no está medida: se dibuja a {au} UA.",
    "rowMotion": "El camino del Sol a través del gas interestelar local, {v} km/s (IBEX, McComas et al. 2015). La flecha son {years} años de ese camino, {au} UA.",
    "sources": "Lugares de los cruces según las trayectorias de las Voyager en JPL Horizons, en las fechas de cruce de la NASA. Formas: Parker 1961, Wilkin 1996, siguiendo a Izmodenov & Alexashov 2015 y Opher et al. 2015.",
    "crossing": "{craft}: {surface}, {au} UA, {date}",
    "motion": "El camino del Sol, {v} km/s",
    "craft": {
      "deep-voyager-1": "Voyager 1",
      "deep-voyager-2": "Voyager 2"
    },
    "surface": {
      "ts": "choque de terminación",
      "hp": "heliopausa"
    },
    "surfaceLabel": {
      "ts": "Choque de terminación (modelado)",
      "hp": "Heliopausa (modelada)",
      "bow": "Onda de proa (ilustrativa)",
      "ribbon": "Cinta de IBEX (medida en el cielo)"
    },
    "date": "{d} {m} {y}",
    "months": [
      "ene",
      "feb",
      "mar",
      "abr",
      "may",
      "jun",
      "jul",
      "ago",
      "sep",
      "oct",
      "nov",
      "dic"
    ]
  }
});
// b200-f2-worlds: end

// 2.0.x (internal #300, #302, #303): the glossary's star and deep-sky words (glossaryMore), the paragraphs of the Sun, Moon and planets, and the planets' lead lines. es: machine-drafted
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
      "black hole": "Un lugar donde la gravedad es tan fuerte que nada puede salir, ni siquiera la luz. No es un agujero, sino mucha materia apretada en un espacio pequeño.",
      "neutron star": "Lo que puede dejar una estrella masiva cuando muere: más que la masa del Sol comprimida en una bola tan ancha como una ciudad.",
      "pulsar": "Una estrella de neutrones que gira rápido y lanza haces de luz como un faro. Vemos un destello cada vez que un haz pasa por encima de nosotros.",
      "white dwarf": "El núcleo caliente que queda cuando una estrella como el Sol ha soltado sus capas externas. Es más o menos tan grande como la Tierra, no produce calor nuevo y se enfría poco a poco.",
      "brown dwarf": "Un objeto demasiado grande para ser un planeta y demasiado pequeño para brillar como una estrella: de unas 13 a 80 veces la masa de Júpiter. Casi no da luz visible.",
      "nebula": "Una nube de gas y polvo en el espacio. Algunas brillan, otras tapan las estrellas que tienen detrás, y en algunas se están formando estrellas nuevas.",
      "galaxy": "Una enorme familia de estrellas, gas y polvo unidos por la gravedad. La nuestra, la Vía Láctea, es una espiral de unos 100 000 años luz de ancho.",
      "globular cluster": "Una bola de decenas de miles a millones de estrellas muy juntas por la gravedad, más densa en el centro.",
      "habitable zone": "El margen de distancias a una estrella donde un planeta podría tener agua líquida en la superficie. Dice que allí podría ser posible la vida, no que viva alguien.",
      "exoplanet": "Un planeta que gira alrededor de una estrella que no es el Sol.",
      "redshift": "Luz estirada hacia ondas más largas y más rojas, porque su fuente se aleja o el espacio se estiró por el camino. En las galaxias lejanas, más corrimiento al rojo significa más lejos.",
      "supernova": "La explosión de una estrella al final de su vida, o de una enana blanca. Durante unas semanas puede brillar tanto como una galaxia entera.",
      "light curve": "Un gráfico de cuánto brilla algo a lo largo del tiempo. Un pulso o una caída puede mostrar una estrella que se hincha y se encoge, o algo que pasa por delante."
    },
    "worldAbout": {
      "about": {
        "sun": "El Sol es una estrella: una bola de gas muy caliente y brillante, sobre todo hidrógeno y helio, de unos 4.5 mil millones de años. Es unas 100 veces más ancho que la Tierra. Su núcleo está a unos 15 millones de grados Celsius, lo bastante caliente para la fusión nuclear, y la energía que sale de él es de la que depende casi toda la vida de la Tierra. Su gravedad mantiene unido todo el sistema solar.",
        "moon": "La Luna es el único satélite natural de la Tierra, de menos de un tercio de su ancho. Es una bola de roca llena de cráteres, a unos 384 000 km de distancia de media. Da una vuelta a la Tierra en unos 27 días y gira sobre sí misma una vez en el mismo tiempo, así que siempre vemos la misma cara. Las manchas oscuras son llanuras de lava antigua. Es el único mundo más allá de la Tierra que las personas han visitado hasta ahora.",
        "mercury": "Mercurio es el planeta más pequeño y el más cercano al Sol, solo un poco más grande que la Luna. Su suelo rocoso está lleno de cráteres. Casi no tiene aire que retenga el calor, así que pasa de unos 430 °C de día a unos menos 180 °C de noche. Da una vuelta al Sol en 88 días, más rápido que cualquier otro planeta.",
        "venus": "Venus es casi del tamaño de la Tierra: 12 104 km de ancho, frente a 12 742. Su aire espeso es sobre todo dióxido de carbono, con nubes de ácido sulfúrico, y retiene el calor. El suelo está a unos 464 °C, más caliente que Mercurio y lo bastante para fundir el plomo, y el aire presiona sobre él unas 92 veces más fuerte que en la Tierra. Venus gira despacio y al revés: una vuelta dura 243 días terrestres, más que su año de 225.",
        "earth": "La Tierra es el único lugar que sabemos que tiene seres vivos. Es el único planeta con agua líquida en la superficie, y la mayor parte está cubierta por océano. Una vuelta sobre sí misma dura 23.9 horas y una vuelta al Sol 365.25 días, por eso añadimos un día bisiesto cada cuatro años. La luz del Sol tarda unos ocho minutos en llegar aquí.",
        "mars": "Marte es un desierto frío y polvoriento, más o menos la mitad de ancho que la Tierra. El hierro de sus rocas y de su polvo se ha oxidado, y por eso se ve rojo. Tiene el volcán más grande del sistema solar, el Olympus Mons, y un sistema de cañones, Valles Marineris, más de diez veces más largo y más ancho que el Gran Cañón. Antes fluían allí ríos y lagos; ahora el aire es delgado y su agua es hielo o muy salada.",
        "jupiter": "Júpiter es el planeta más grande: 11 veces más ancho que la Tierra, con espacio para unas mil Tierras dentro. Es sobre todo hidrógeno y helio, y no tiene suelo sólido donde pisar. Sus franjas son nubes frías y ventosas de amoníaco y agua. La Gran Mancha Roja es una tormenta más ancha que la Tierra que la gente observa desde hace más de 300 años. Una vuelta sobre sí mismo dura solo 9.9 horas, el día más corto de todos los planetas.",
        "saturn": "Saturno es una bola formada sobre todo de hidrógeno y helio, 9 veces más ancha que la Tierra. Sus anillos son miles de millones de trozos de hielo y roca, desde granos de polvo hasta bloques grandes como casas. Se extienden unos 282 000 km, pero suelen tener solo unos 10 metros de grosor. Saturno es el único planeta menos denso que el agua, así que una bañera lo bastante grande lo haría flotar.",
        "uranus": "Urano es un gigante helado cuatro veces más ancho que la Tierra, descubierto en 1781 por William Herschel con un telescopio. Casi todo él es un fluido caliente y denso de agua, metano y amoníaco. El metano de su aire absorbe la luz roja, y eso le da un color azul verdoso. Está inclinado unos 98 grados, así que rueda alrededor del Sol de lado, y cada polo pasa unos 21 años de invierno oscuro.",
        "neptune": "Neptuno es un gigante helado cuatro veces más ancho que la Tierra, y el único planeta que no se puede ver a simple vista. Allí el mediodía es tan tenue como nuestro crepúsculo. Un año dura unos 165 años terrestres. Se encontró en 1846 primero con cálculos: Urbain Le Verrier calculó dónde debía estar a partir del extraño movimiento de Urano, y Johann Galle lo vio la primera noche que lo buscó."
      },
      "source": "NASA Science, {page} (science.nasa.gov/{path}/), leído el 15 de noviembre de 2026"
    },
    "templates": {
      "world": {
        "what": {
          "earth": "el tercer planeta desde el Sol, el único mundo que sabemos que tiene vida",
          "mercury": "el planeta más pequeño, y el más cercano al Sol",
          "venus": "el segundo planeta desde el Sol, casi del tamaño de la Tierra",
          "mars": "el cuarto planeta desde el Sol, un mundo desértico y frío",
          "jupiter": "el quinto planeta desde el Sol, y el más grande de todos",
          "saturn": "el sexto planeta desde el Sol, famoso por sus anillos",
          "uranus": "el séptimo planeta desde el Sol, inclinado de lado",
          "neptune": "el octavo planeta desde el Sol, y el más lejano"
        }
      }
    }
  });
}

export const GLOSSARY = {
  orbit: "Un camino alrededor de algo, sostenido por la gravedad. Si vas lo bastante rápido de lado, sigues cayendo al lado de la Tierra en lugar de caer sobre ella.",
  "low Earth orbit": "La capa concurrida de unos 200 a 2 000 km de altura. Aquí están la estación, la mayoría de los satélites y la mayor parte de la basura.",
  geostationary: "Una órbita a 35 786 km de altura en la que una vuelta dura lo que tarda la Tierra en girar una vez, 23 horas y 56 minutos. Por eso el satélite parece colgar sobre un punto.",
  "polar orbit": "Una órbita sobre los polos. La Tierra gira debajo, así que el satélite acaba viendo todas sus partes.",
  elements: "Seis números y una fecha que describen una órbita. Con las matemáticas adecuadas dan una posición.",
  epoch: "El momento en que un conjunto de elementos orbitales era cierto. Cuanto más lejos estás de él, menos exacta es la respuesta.",
  apogee: "El punto más alto de una órbita alrededor de la Tierra.",
  perigee: "El punto más bajo de una órbita alrededor de la Tierra.",
  perihelion: "El punto en que algo que orbita el Sol se acerca más a él.",
  inclination: "Cuánto está inclinada una órbita respecto al ecuador. Con noventa grados pasa sobre los polos.",
  propagated: "Calculado hacia delante a partir de una medición más antigua. No es una observación reciente, y se desvía.",
  "lunar distance": "La distancia de la Tierra a la Luna, unos 384 000 km. Una regla práctica para los pasos de asteroides.",
  "astronomical unit": "La distancia de la Tierra al Sol, unos 150 millones de km.",
  "light-time": "Lo que tarda la luz en cruzar una distancia. También es lo que tarda un mensaje de radio.",
  "light-year": "La distancia que recorre la luz en un año juliano, unos 9.46 billones de km. Una regla para los huecos entre estrellas.",
  magnitude: "Cuánto brilla algo a la vista. La escala va al revés: los números menores son más brillantes.",
  azimuth: "Una dirección de brújula en grados. Cero es el norte, 90 es el este.",
  elevation: "A qué altura está algo sobre el horizonte, en grados. Noventa es justo arriba.",
  terminator: "La línea entre el día y la noche en un mundo.",
  twilight: "El tiempo después de la puesta de sol en que el cielo todavía no está del todo oscuro. Es cuando más fácil resulta ver los satélites.",
  sunlit: "Aún recibe luz del Sol aunque el suelo de debajo esté oscuro. Eso es lo que hace visible a un satélite.",
  radiant: "El punto del cielo del que parece venir una lluvia de meteoros.",
  ZHR: "Más o menos cuántos meteoros por hora verías bajo un cielo oscuro perfecto con el radiante en lo alto. Normalmente ves menos.",
  "close approach": "Cuando un asteroide pasa cerca de la Tierra. «Cerca» en astronomía suele significar más lejos que la Luna.",
  "near-Earth object": "Un asteroide o cometa cuya órbita lo acerca a la de la Tierra.",
  reentry: "Cuando algo vuelve a caer a la atmósfera. La mayor parte se desintegra durante el descenso.",
  debris: "Satélites muertos, etapas de cohete agotadas y fragmentos. Se siguen decenas de miles de piezas.",
  constellation: "Un patrón de estrellas al que la gente puso nombre hace mucho. Las estrellas de una constelación no suelen estar cerca unas de otras.",
  L1: "Un punto de equilibrio entre la Tierra y el Sol, a unos 1.5 millones de km hacia el Sol. Bueno para vigilar el Sol.",
  L2: "Un punto de equilibrio a 1.5 millones de km de la Tierra, del lado opuesto al Sol, donde un telescopio puede mantener la Tierra y el Sol a su espalda y seguir frío.",
  transit: "Cuando una cosa pasa por delante de otra vista desde donde estás.",
  conjunction: "Cuando dos cosas parecen estar juntas en el cielo. No están cerca en el espacio.",
  ephemeris: "Una tabla de dónde estará algo, calculada de antemano.",
  umbra: "La parte oscura del centro de una sombra, donde la luz queda bloqueada del todo. En la umbra de la Luna, el Sol desaparece.",
  penumbra: "La parte exterior y más clara de una sombra, donde solo se bloquea parte de la luz. Una Luna en la penumbra de la Tierra solo se oscurece un poco.",
  totality: "Los minutos de un eclipse total en que el Sol queda cubierto por completo. El cielo se oscurece lo bastante para ver estrellas.",
  annular: "En forma de anillo. En un eclipse anular la Luna está demasiado lejos para cubrir todo el Sol, y queda un anillo brillante a su alrededor."
};

// b200-f1-find: begin -- Find, the owners, the clouds and the date field (copy/en.find.js, forge #150, #152, #153, #154), machine-drafted
COPY.timePill.dateJump = "Ir a una fecha (UTC)";
Object.assign(COPY, {
  "findEntry": {
    "title": "Buscar",
    "property": "Buscar por propiedades",
    "countries": "Satélites por país",
    "operators": "Por operador",
    "clouds": "Nubes de basura espacial",
    "chartOurs": "Nuestros planetas lado a lado"
  },
  "find": {
    "title": "Buscar",
    "label": "Buscar por propiedades, por país y por nube de basura",
    "tabs": {
      "property": "Por propiedades",
      "country": "Por país",
      "clouds": "Basura y flotas"
    },
    "kindsLabel": "Qué buscar",
    "kinds": {
      "stars": "Estrellas",
      "exoplanets": "Planetas",
      "satellites": "Satélites",
      "comets": "Cometas"
    },
    "presetsLabel": "Preguntas",
    "refine": "Afinar",
    "presets": {
      "rockyHz50": "Planetas rocosos en la zona habitable a menos de 50 años luz",
      "nearStars": "Estrellas a menos de 20 años luz",
      "temperate": "Planetas más o menos tan cálidos como la Tierra",
      "hotJupiters": "Gigantes calientes",
      "cometsSoon": "Cometas en su punto más cercano al Sol hasta 2030",
      "geo": "Satélites activos en el anillo geoestacionario",
      "low": "Satélites activos por debajo de 400 km"
    },
    "fields": {
      "within": "A menos de (años luz)",
      "fromHere": "Medido desde la cámara, no desde el Sol",
      "radius": "Radio (Tierras)",
      "mass": "Masa (Tierras)",
      "teq": "Temperatura (K)",
      "insol": "Luz estelar (Tierra = 1)",
      "height": "Altura (km)",
      "year": "Lanzado (año)",
      "perihelion": "Máximo acercamiento al Sol (año)",
      "from": "desde",
      "to": "hasta",
      "zone": "En la zona habitable",
      "zoneWide": "Dentro o en su borde",
      "rocky": "Rocoso",
      "working": "Solo activos",
      "owner": "Propietario",
      "operator": "Operador",
      "any": "Cualquiera",
      "range": "{label}: {word}"
    },
    "columns": {
      "name": "Nombre",
      "dist": "Distancia (a.l.)",
      "radius": "Radio (Tierras)",
      "teq": "Temp. (K)",
      "insol": "Luz",
      "zone": "Zona",
      "spect": "Tipo",
      "mag": "Magnitud",
      "owner": "Propietario",
      "height": "Altura (km)",
      "year": "Lanzado",
      "perihelion": "Perihelio",
      "qAu": "Mínima (UA)"
    },
    "zones": {
      "inside": "dentro",
      "edge": "borde",
      "hotter": "demasiado caliente",
      "colder": "demasiado frío"
    },
    "sortTitle": "Ordenar por {col}",
    "tableLabel": "Lo que coincide, una fila cada uno: pulsa una fila para ir allí",
    "status": "{n} encontrados",
    "statusSome": "{n} encontrados; se listan los primeros {shown}",
    "none": "Nada coincide. Amplía un rango o quita una casilla.",
    "looking": "Buscando…",
    "loading": "Cargando dónde buscar…",
    "failed": "La búsqueda no se hizo. Inténtalo de nuevo en un momento.",
    "rowTitle": "Ir a {name}",
    "noRecord": "No está dibujado en el mapa",
    "modelled": "Calculado con una masa estelar estimada: modelado",
    "copyLink": "Copiar el enlace a esta pregunta",
    "copied": "Enlace copiado",
    "honesty": {
      "stars": "Las estrellas con nombre de HYG v4.4, 3 390, a sus distancias medidas. Medido.",
      "exoplanets": "Radio, masa, periodo y estrella: medidos, NASA Exoplanet Archive. Tamaño de la órbita, luz estelar, temperatura y zona: calculados; marcados con * donde la masa de la estrella se estima a partir de su luz, modelado. Rocoso: 1.6 radios terrestres o menos, o 3 masas terrestres si no hay radio (Rogers 2015).",
      "satellites": "Catálogo de CelesTrak, leído el {date}. La altura es la media entre el punto más alto y el más bajo de la órbita. Medido.",
      "comets": "Fechas de perihelio de la Small-Body Database del JPL. Calculadas a partir de órbitas medidas."
    },
    "chart": {
      "open": "Lado a lado",
      "openTitle": "Los planetas de {host} lado a lado, a escala",
      "title": "{host}, a escala",
      "ours": "El sistema solar",
      "label": "Los planetas de {host} dibujados lado a lado a su tamaño real, por orden desde la estrella",
      "note": "Una sola escala para todos los planetas; los huecos no son distancias. Un planeta sin radio medido se dibuja discontinuo, con el tamaño mediano.",
      "close": "Cerrar el gráfico"
    },
    "pill": "{name}: {n} resaltados",
    "pillClear": "Quitar el resaltado"
  },
  "owners": {
    "modesLabel": "Agrupar por",
    "modes": {
      "countries": "Países",
      "operators": "Operadores",
      "points": "Puntos de Lagrange",
      "nopath": "Sin trayectoria pública"
    },
    "reading": "Leyendo el catálogo de CelesTrak (7 MB)…",
    "failed": "El catálogo no se cargó.",
    "retry": "Reintentar",
    "lead": "{n} propietarios tienen algo en órbita: {total} objetos seguidos.",
    "row": "{n} en órbita",
    "rowSub": "{working} activos · {debris} restos",
    "rowTitle": "Resaltar lo que {name} tiene en órbita",
    "joint": "{a} y {b}",
    "ussr": "El catálogo cuenta la Unión Soviética y Rusia como un solo propietario.",
    "unknown": "Aún desconocido",
    "byName": "por nombre",
    "byNameTitle": "Contado por los nombres que llevan sus satélites en el catálogo",
    "kinds": "{working} activos, {dead} que ya no funcionan, {rocket} cuerpos de cohete, {debris} fragmentos de basura.",
    "lit": "{n} de ellos están dibujados y resaltados en el mapa.",
    "litNone": "Ninguno está dibujado en el mapa.",
    "show": "Resaltarlos",
    "clear": "Quitar",
    "page": "Página de {name}",
    "noPathTitle": "Sin trayectoria pública: {n}",
    "noPathNone": "Todas sus cargas útiles en órbita tienen una trayectoria pública.",
    "why": {
      "no-elements": "Sin órbita pública: el catálogo lo incluye, pero no se publican elementos orbitales",
      "deep-space": "Más allá de la órbita terrestre, y aquí no hay trayectoria para él",
      "deep-drawn": "Más allá de la órbita terrestre: dibujado con su trayectoria del JPL"
    },
    "points": {
      "sel1": "Sol–Tierra L1",
      "sel2": "Sol–Tierra L2",
      "eml2": "Tierra–Luna L2",
      "sel1Why": "A 1.5 millones de km hacia el Sol: una vista del Sol que nunca se pone.",
      "sel2Why": "A 1.5 millones de km en dirección contraria al Sol: frío y oscuro, para telescopios.",
      "eml2Why": "Más allá de la cara oculta de la Luna: un relé que ve a la vez la cara oculta y la Tierra.",
      "empty": "Ahora no hay nada aquí."
    },
    "nopathLead": "{n} cargas útiles en órbita no tienen trayectoria pública. Las más nuevas primero:",
    "source": "Catálogo de satélites de CelesTrak, leído el {date}: medido. Banderas: Wikimedia Commons, dominio público."
  },
  "breakups": {
    "cloudsTitle": "Nubes de basura",
    "fleetsTitle": "Constelaciones",
    "names": {
      "fy1c": "Fengyun-1C",
      "cosmos1408": "Cosmos 1408",
      "iridium33": "Iridium 33",
      "cosmos2251": "Cosmos 2251"
    },
    "why": {
      "fy1c": "Un satélite meteorológico chino, destruido por un misil antisatélite chino a 865 km el 11 de enero de 2007: la nube más grande jamás creada.",
      "cosmos1408": "Un satélite soviético muerto, destruido por un misil antisatélite ruso a unos 480 km el 15 de noviembre de 2021.",
      "iridium33": "Un satélite telefónico activo, golpeado por el Cosmos 2251 muerto a 789 km sobre Siberia el 10 de febrero de 2009: la primera colisión entre dos satélites enteros.",
      "cosmos2251": "Un satélite ruso muerto que chocó con Iridium 33 a 789 km el 10 de febrero de 2009."
    },
    "counts": "{up} de los {catalogued} fragmentos catalogados siguen en órbita.",
    "lit": "{n} resaltados en el mapa.",
    "spreadTitle": "Ver cómo se dispersa",
    "steps": {
      "event": "En el momento",
      "week": "Una semana después",
      "year": "Un año después",
      "today": "Hoy"
    },
    "play": "Reproducir desde el suceso",
    "stop": "Parar",
    "places": "Volver a las posiciones de hoy",
    "spreadNote": "Modelado: cada fragmento parte de un mismo punto, en la órbita que tiene hoy, y deriva a medida que el abultamiento de la Tierra gira su plano. Los fragmentos que ya cayeron no se dibujan.",
    "source": "Fuente:",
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
    "fleetLit": "{n} resaltados en el mapa.",
    "fleetNote": "Reconocidos por los nombres que sus operadores les dan en el catálogo.",
    "loadingActive": "Cargando primero todos los satélites activos (7 MB)…",
    "loadingDebris": "Cargando primero todos los fragmentos seguidos (7 MB)…",
    "moment": "2007: Fengyun-1C",
    "momentTitle": "Ir al minuto en que Fengyun-1C fue destruido y resaltar su nube"
  },
  "dateJump": {
    "title": "Ir a una fecha",
    "field": "Fecha y hora (UTC)",
    "text": "O escríbela",
    "placeholder": "1969-07-20 20:17, next total eclipse",
    "go": "Ir",
    "hint": "Cualquier momento de 1700 a 2200, en UTC.",
    "errors": {
      "unknown": "No entiendo esa fecha. Prueba 1969-07-20 20:17, 20 July 1969 o next total eclipse.",
      "range": "Fuera de 1700 a 2200.",
      "empty": "Escribe primero una fecha.",
      "eclipse": "No hay un eclipse así entre 1700 y 2200."
    },
    "searching": "Buscando…",
    "gone": "Ahora {when}.",
    "eclipse": "{what}, {when}.",
    "eclipses": {
      "sunTotal": "Eclipse total de Sol",
      "sunAnnular": "Eclipse anular de Sol",
      "sunPartial": "Eclipse parcial de Sol",
      "moonTotal": "Eclipse total de Luna",
      "moonPartial": "Eclipse parcial de Luna",
      "moonPenumbral": "Eclipse penumbral de Luna"
    },
    "rangesTitle": "Con qué precisión, y cuándo",
    "ranges": {
      "worlds": "Sol, Luna y planetas: de 1700 a 2200, calculado (astronomy-engine).",
      "satellites": "Satélites: precisos a una semana de hoy; atenuados pasado un mes.",
      "craft": "Sondas espaciales: solo dentro de sus propias trayectorias del JPL.",
      "stars": "Estrellas: en la vista del cielo, desplazadas por sus movimientos medidos cuando la fecha está a más de 50 años de hoy."
    },
    "quick": {
      "total": "Próximo eclipse total de Sol",
      "lunar": "Próximo eclipse de Luna"
    },
    "missionsTitle": "De nuestras misiones",
    "momentsTitle": "Momentos",
    "presetsLabel": "Fechas a las que ir",
    "faded": "Satélites atenuados: sus órbitas están medidas para hoy, no para {year}.",
    "close": "Cerrar"
  }
});
// b200-f1-find: end
// b200-f4-cards: begin -- a card's Wikipedia block and Read aloud (copy/en.cards.js, forge #151), machine-drafted
Object.assign(COPY, {
  "wikiCard": {
    "label": "De Wikipedia",
    "quotedLive": "Citado de Wikipedia tal como se lee hoy, sin comprobar por nosotros.",
    "quotedBaked": "Citado de Wikipedia tal como se leía el {date}, sin comprobar por nosotros.",
    "textCredit": "Texto: colaboradores de Wikipedia, CC BY-SA 4.0.",
    "readArticle": "Leer el artículo completo",
    "inEnglish": "Todavía no hay artículo en este idioma, así que este es el inglés.",
    "family": "Sobre {fleet} en conjunto: no hay artículo para este satélite en concreto.",
    "photo": "Foto: {artist}, {licence}, vía Wikimedia Commons.",
    "photoNoArtist": "Foto: {licence}, vía Wikimedia Commons.",
    "photoAlt": "La imagen de cabecera del artículo de Wikipedia {title}",
    "loading": "Preguntando a Wikipedia…",
    "read": "Leer en voz alta",
    "readTitle": "Lee esta ficha en voz alta con la voz de tu dispositivo",
    "stop": "Dejar de leer",
    "reading": "Leyendo en voz alta"
  }
});
// b200-f4-cards: end
// b200-f3-stars: begin -- deep time, the variable stars and the turning black holes (copy/en.stars.js, forge #141, #142, #149), machine-drafted
Object.assign(COPY, {
  "companions": {
    "sirius-b": "Una enana blanca del tamaño de la Tierra con la masa del Sol, que gira alrededor de Sirio cada 50 años. Su lugar es la órbita medida; su profundidad no está medida.",
    "procyon-b": "Una enana blanca fría que gira alrededor de Proción cada 41 años: 0.6 masas solares en una esfera algo mayor que la Tierra. Su profundidad en nuestra línea de visión no está medida.",
    "40-eri-b": "Una enana blanca y su compañera enana roja, que giran una alrededor de la otra cada 230 años, a 415 ua de 40 Eridani A. Su profundidad en nuestra línea de visión no está medida.",
    "algol-b": "Una subgigante fría que gira alrededor de Algol A cada 2.87 días, a 0.06 ua: cuando pasa por delante, Algol pierde una magnitud durante horas. El eclipse se dibuja tal como ocurre.",
    "bet-lyr-gainer": "Una estrella caliente oculta en el gas que arranca a su compañera: un disco opaco de 60 soles de ancho. Su tamaño está medido; la estrella interior y la luz del disco son de un modelo.",
  },
  "beDisc": {
    "row": "Disco",
    "value": "Medido por interferometría: su tamaño e inclinación; su brillo está dibujado",
  },
  "dimmingVeil": {
    "row": "Gran Oscurecimiento",
    "value": "En 2019–20 una nube de polvo oscureció su mitad sur (VLT/SPHERE, Montargès et al. 2021); dibujada como un velo, de forma ilustrativa",
  },
  "rotators": {
    "widthEq": "Ancho en el ecuador",
    "widthPole": "Ancho de polo a polo",
    "spin": "Rotación",
    "spinShape": "Aplanada por su giro rápido: polos a unos {pole} K, ecuador a unos {eq} K (un modelo ajustado a imágenes de telescopio)",
  },
  "starSurface": {
    "row": "Superficie",
    "value": "Ilustrativa: dibujada según su tipo, a partir de su temperatura y su tamaño",
  },
  "deepTime": {
    "title": "Tiempo profundo",
    "back": "−{n} años",
    "on": "+{n} años",
    "backTitle": "Retroceder {n} años, con la misma fecha y hora",
    "onTitle": "Avanzar {n} años, con la misma fecha y hora",
    "presetsLabel": "Otras estrellas polares",
    "presets": {
      "thuban": "Thuban, 2800 a. C.",
      "vega": "Vega, 13 700 d. C.",
      "far": "50 000 d. C."
    },
    "presetTitles": {
      "thuban": "Cuando se construyeron las pirámides, Thuban, en el Dragón, era la estrella polar",
      "vega": "Hacia el 13 700 d. C. el polo pasa a 6.5° de Vega",
      "far": "El cielo dentro de cincuenta mil años"
    },
    "yearAd": "{n} d. C.",
    "yearBc": "{n} a. C.",
    "moved": "El cielo de {year}: cada estrella desplazada por su propio movimiento medido.",
    "far": "Tan lejos de hoy no se dibujan la Luna ni los planetas, y el Sol está donde lo pone el calendario.",
    "pole": "Estrella polar: {name}, a {deg}° del polo.",
    "noPole": "Ninguna estrella brillante marca el polo: la más cercana, {name}, está a {deg}°.",
    "unnamed": "una estrella de magnitud {mag}",
    "honest": "Los movimientos están medidos (Hipparcos y Gaia, a través de HYG); prolongarlos en línea recta durante milenios es un modelo. El giro del eje de la Tierra: Vondrák, Capitaine y Wallace 2011."
  },
  "variables": {
    "label": "Cómo cambia su luz",
    "types": {
      "eclipse": "Una pareja eclipsante: dos estrellas que pasan una delante de la otra.",
      "binary": "Una pareja cercana deformada, cuya luz nunca está quieta.",
      "pulse": "Una estrella pulsante: se hincha y se encoge.",
      "sine": "Una estrella pequeña de pulsación rápida.",
      "sr": "Una gigante semirregular: su período y su rango están medidos, pero no en qué punto del ciclo está, así que la curva es un esbozo.",
      "irregular": "Una variable irregular: ningún reloj puede decir su brillo, así que el cielo mantiene el del catálogo."
    },
    "periodDays": "Período {n} días.",
    "periodYears": "Período {n} años.",
    "aria": "Curva de luz de {name}, de magnitud {bright} a {faint}; ahora {now}.",
    "now": "ahora",
    "nowLine": "Ahora magnitud {mag} ({band}); varía de {bright} a {faint}.",
    "range": "Varía de magnitud {bright} a {faint} ({band}).",
    "far": "Su curva no se prolonga más de {years} años desde hoy; varía de magnitud {bright} a {faint} ({band}).",
    "nextMin": "Próximo mínimo: {when}",
    "measured": "Medido: las magnitudes fechadas del Gran Oscurecimiento. Elementos: {cite}.",
    "modelled": "Modelado: la forma se dibuja a partir del período, la época y el rango del catálogo ({cite}).",
    "notes": {
      "alf-ori": "En 2019 y 2020 se atenuó hasta la magnitud 1.6, la Gran Atenuación: una nube de polvo que había expulsado tapó parte de ella. Los 6.4 años de arriba son su ciclo largo y lento; el pulso que conocen la mayoría de los observadores dura unos 400 días.",
      "omi-cet": "Los máximos de Mira llegan semanas antes o después de un ciclo a otro; estas fechas pueden desviarse otro tanto.",
      "bet-lyr": "Su período crece 19 segundos al año; la curva sigue la efeméride cuadrática de Harmanec y Scholz (1993).",
      "bet-per": "Los eclipses de Algol son puntuales al minuto: se debilita unas diez horas cada 2.87 días.",
      "eps-aur": "Eclipsada casi dos años cada 27 por un disco oscuro alrededor de su compañera; el último eclipse fue de 2009 a 2011.",
      "eta-car": "En su Gran Erupción de la década de 1840 llegó a ser la segunda estrella más brillante del cielo.",
      "t-crb": "Una nova recurrente: llegó a magnitud 2 en 1866 y en 1946."
    }
  },
  "blackHoleSpin": {
    "spin": "Dibujado girando, con espín a = {a}: la sombra tiene la forma que proyecta un agujero que gira (Bardeen 1973), desplazada lejos del lado que viene hacia nosotros. {why} La luz a su alrededor se sigue trazando sin espín, así que la forma es un modelo.",
    "spinWhy": {
      "m87-star": "El espín es elegido: los modelos que mejor ajustan del artículo V del EHT 2019 giran a 0.94.",
      "sgr-a-star": "El espín es elegido: el artículo V del EHT 2022 favorece de 0.5 a 0.94."
    }
  }
});
// b200-f3-stars: end
// b200-c1-culture: begin -- a sky figure's story and the other cultures' pictures (copy/en.later.js skyLore, forge #143), machine-drafted
Object.assign(COPY, {
  "skyLore": {
    "figure": "una figura del cielo {culture}",
    "figureLabel": "{name}, una figura del cielo {culture}. Pulsa para leer su historia.",
    "openTitle": "Pulsa para leer su historia",
    "sub": "El cielo {culture}",
    "close": "Cerrar la historia",
    "loading": "Cargando la historia…",
    "failed": "La historia no se cargó. Inténtalo de nuevo en un momento.",
    "fromStellarium": "De la descripción de esta cultura del cielo en Stellarium. {credit}.",
    "ours": "Con nuestras propias palabras, según: {cite}.",
    "honesty": "Ilustrativo: un relato, tal como lo recoge su fuente. Los nombres y las historias cambian entre pueblos y narradores.",
    "none": "Ninguna de las fuentes que podemos compartir recoge una historia de esta figura. Son tradiciones vivas, así que lo decimos en lugar de adivinar.",
    "inEnglish": "La historia está en inglés, el idioma de su fuente: no existe una traducción con licencia.",
    "artTitles": {
      "maori": "Las figuras maoríes en dibujos, de la cultura del cielo maorí de Stellarium, CC BY-SA 4.0",
      "hawaiian": "Las líneas estelares hawaianas en dibujos de Kealoha Kaneakua, para Stellarium, CC BY-SA 4.0",
      "boorong": "Las figuras boorong en dibujos, de la cultura del cielo boorong de Stellarium, CC BY-SA 4.0"
    },
    "artNone": "No hay dibujos de este cielo con una licencia que podamos compartir: sus figuras se quedan en líneas."
  }
});
// b200-c1-culture: end
// b200-f5-make: begin -- the flight editor, Record and Dome and 360 (copy/en.make.js, forge #155, #156, #157), machine-drafted
Object.assign(COPY, {
  "plugins": {
    "close": "Cerrar este panel",
    "sheet": "{title}: arrastra para cambiar el tamaño"
  },
  "make": {
    "flight": "Trayectoria",
    "flightTitle": "Planifica un recorrido de cámara entre vistas, previsualízalo y compártelo como enlace",
    "record": "Grabar",
    "recordTitle": "Graba esta vista, una trayectoria o un viaje como vídeo",
    "dome": "Cúpula y 360",
    "domeTitle": "Muestra el cielo como una cúpula de planetario o una imagen de 360 grados",
    "failed": "No se ha cargado. Inténtalo de nuevo en un momento."
  },
  "flight": {
    "title": "Trayectoria",
    "sheet": "Trayectoria: arrastra para cambiar el tamaño",
    "close": "Cerrar la trayectoria",
    "play": "Reproducir",
    "playTitle": "Vuela la trayectoria desde donde está el control",
    "stop": "Parar",
    "stopTitle": "Detener el vuelo donde está",
    "scrub": "Punto de la trayectoria",
    "scrubAt": "{at} de {total}",
    "hint": "Lleva el mapa a una vista que te guste y pulsa Añadir esta vista. Dos vistas forman una trayectoria.",
    "hintOne": "Una vista. Vuela a otro sitio y añade otra.",
    "hintMany": "{n} vistas. Pulsa Reproducir o arrastra el control para mirar a lo largo de la trayectoria.",
    "add": "Añadir esta vista",
    "addTitle": "Guarda dónde está la cámara, qué mira y el reloj",
    "keysLabel": "Las vistas de la trayectoria, en orden",
    "keyName": "{n}. {name}",
    "goTitle": "Ir a esta vista",
    "keyLive": "el reloj tal como avanza",
    "point": "Un punto del espacio",
    "duration": "Vuelo",
    "seconds": "{n} s",
    "ease": "Curva",
    "eases": {
      "smooth": "Arranque y parada suaves",
      "cruise": "Crucero",
      "constant": "Velocidad constante"
    },
    "rate": "Reloj",
    "rateLive": "Tiempo real",
    "up": "↑",
    "upLabel": "Adelantar la vista {n}",
    "down": "↓",
    "downLabel": "Retrasar la vista {n}",
    "replace": "Usar esta vista",
    "replaceLabel": "Sustituir la vista {n} por la actual",
    "remove": "Quitar",
    "removeLabel": "Quitar la vista {n}",
    "copyLink": "Copiar enlace",
    "copyLinkTitle": "Toda la trayectoria en un enlace: no se guarda nada en ningún sitio",
    "linkCopied": "Enlace copiado ({n} caracteres). Quien lo abra verá este vuelo.",
    "linkInBar": "El enlace está en la barra de direcciones: cópialo de ahí.",
    "draft": "Guardar borrador de viaje",
    "draftTitle": "Un borrador de archivo de viaje para los viajes del mapa, para que una persona lo termine",
    "draftSaved": "Borrador guardado. Las fichas las escribes tú.",
    "record": "Grabar este vuelo",
    "recordTitle": "Grabar el vuelo como vídeo",
    "clear": "Vaciar",
    "clearTitle": "Quitar todas las vistas",
    "needTwo": "Una trayectoria necesita al menos dos vistas.",
    "full": "Una trayectoria admite {n} vistas como máximo.",
    "noView": "Esta vista no se puede guardar: mira algo primero.",
    "badLink": "No se ha podido leer este enlace de vuelo.",
    "honesty": "Cada vista muestra las cosas donde están a la hora de su reloj. Los vuelos entre vistas son movimientos de cámara que dibujamos, no la ruta de una nave."
  },
  "record": {
    "title": "Grabar",
    "sheet": "Grabar: arrastra para cambiar el tamaño",
    "close": "Cerrar Grabar",
    "whatLabel": "Qué grabar",
    "sourceView": "Esta vista",
    "sourcePath": "La trayectoria",
    "sourceTrip": "El viaje, hasta el final",
    "length": "Duración",
    "seconds": "{n} segundos",
    "shapeLabel": "Formato",
    "crops": {
      "wide": "16:9 (YouTube)",
      "square": "Cuadrado",
      "tall": "Vertical 9:16 (Reels, TikTok, Shorts)"
    },
    "smooth": "Fotograma a fotograma (fluido en cualquier dispositivo)",
    "smoothNote": "La página vuelve a cargar esta vista con un reloj propio y dibuja cada fotograma antes de tomarlo: un dispositivo lento graba despacio, pero nunca a saltos.",
    "silent": "Fotograma a fotograma no graba sonido.",
    "withSound": "El sonido que oyes también se graba.",
    "noSound": "El sonido está apagado, así que el vídeo será mudo. Activa el sonido antes para conservar la voz y la música del viaje.",
    "start": "Empezar a grabar",
    "stop": "Parar",
    "save": "Guardar el vídeo",
    "share": "Compartir el vídeo",
    "saved": "Vídeo guardado.",
    "cannot": "Este navegador no puede grabar vídeo. Las versiones recientes de Chrome, Edge, Safari y Firefox sí pueden.",
    "rolling": "Grabando: {at} s",
    "made": "Listo: {mb} MB. Guárdalo o compártelo.",
    "empty": "El navegador no ha grabado nada. Inténtalo de nuevo o marca Fotograma a fotograma.",
    "date": "{when} UTC",
    "credit": "spaceradar.ai · mapas y datos: NASA, ESA, Solar System Scope, HYG y otros (CC BY, CC BY-SA)",
    "endTitle": "Míralo tú mismo",
    "endLine": "Space Radar: gratis, en tu navegador.",
    "endCredit": "Mapas y datos: NASA, ESA, USGS, Solar System Scope, HYG y otros, con sus propias licencias (CC BY, CC BY-SA). Créditos en spaceradar.ai.",
    "filmTitle": "Grabando fotograma a fotograma",
    "filmWarming": "Preparando la vista…",
    "filmFrame": "Fotograma {n} de {total}",
    "filmDone": "Listo: {mb} MB, {s} segundos. El archivo está guardado.",
    "filmFailed": "La grabación se detuvo: {why}",
    "back": "Volver al mapa"
  },
  "dome": {
    "title": "Cúpula y 360",
    "sheet": "Cúpula y 360: arrastra para cambiar el tamaño",
    "close": "Cerrar Cúpula y 360",
    "kindLabel": "Cómo se dibuja el cielo",
    "normal": "Normal",
    "dome": "Cúpula, 180 grados (planetario)",
    "wide": "360 grados (YouTube 360)",
    "tilt": "Inclinación de la cúpula",
    "tiltDeg": "{n}°",
    "size": "Tamaño",
    "px": "{n} px",
    "pxSquare": "{n} × {n} px",
    "pxWide": "{w} × {h} px",
    "saveFrame": "Guardar este fotograma",
    "skySize": "Cara del skybox",
    "saveSky": "Guardar un skybox",
    "saved": "Guardado: {w} × {h} px.",
    "saveFailed": "No se ha podido dibujar la imagen.",
    "intro": "Una imagen de cúpula o de 360 grados de lo que ve la cámara, en directo. Los nombres se ocultan mientras está activa.",
    "live": "En directo, {n} px por cara.",
    "livePhone": "En directo a {n} px por cara: en un teléfono es una vista previa. Guarda un fotograma para tener uno nítido.",
    "noGpu": "Los gráficos de este dispositivo no pueden dibujarlo.",
    "busy": "Cierra antes el mundo imaginado o el Momento: dibuja su propia imagen.",
    "off": "De vuelta a la imagen normal.",
    "credit": "Libre de uso, también comercial, con este crédito: Space Radar, spaceradar.ai. Mapas y datos: NASA, ESA, USGS, Solar System Scope, HYG y otros, cada uno con su propia licencia (el panel Fuentes las indica). Algunas capas no están autorizadas para uso comercial: spaceradar.ai/creators.",
    "how": "Para una cúpula, añade #proj=dome,30 al enlace de un viaje y ábrelo a pantalla completa. docs/PLANETARIUMS.md explica los pasos."
  }
});
// b200-f5-make: end
// b200-f6-learn: begin -- the daily challenges (copy/en.play.js, forge #160), machine-drafted
Object.assign(COPY, {
  "play": {
    "label": "Reto diario",
    "close": "Cerrar",
    "day": "El reto del {day} (UTC), el mismo para todos hoy.",
    "games": {
      "find-earth": {
        "title": "Encuentra la Tierra",
        "blurb": "Desde las galaxias hasta nuestro planeta, en los menos intentos posibles."
      },
      "which-world": {
        "title": "¿Qué mundo es este?",
        "blurb": "Un primer plano de un mapa real: elige el mundo entre cuatro."
      },
      "guess-distance": {
        "title": "Adivina la distancia",
        "blurb": "Desliza hasta los años luz a los que está."
      }
    },
    "other": "Otros retos",
    "loading": "El mapa aún se está cargando; el reto empieza cuando esté listo.",
    "failed": "El reto no pudo cargar sus distancias.",
    "retry": "Reintentar",
    "rung": "Paso {n} de {of}: {where}",
    "rungs": {
      "local-group": "el Grupo Local",
      "galaxy": "la Vía Láctea",
      "stellar": "el vecindario del Sol",
      "sun": "el sistema solar"
    },
    "ask": {
      "local-group": "¿Qué marca es nuestra galaxia, la Vía Láctea?",
      "galaxy": "¿Qué marca es el Sol?",
      "stellar": "¿Qué marca es el Sol?",
      "sun": "¿Qué marca es la Tierra?"
    },
    "hints": {
      "local-group": "La nuestra tiene dos pequeñas compañeras muy cerca, las Nubes de Magallanes.",
      "galaxy": "El Sol está a unos 27 000 años luz del agujero negro del centro, en un brazo tranquilo.",
      "stellar": "Las estrellas más cercanas al Sol son enanas rojas débiles y Alfa Centauri, a 4.4 años luz.",
      "sun": "La Tierra es el tercer mundo contando desde el Sol."
    },
    "hint": "Pista (cuesta un intento)",
    "mark": "Marca {letter}, {where}",
    "places": {
      "tl": "arriba a la izquierda",
      "tc": "arriba",
      "tr": "arriba a la derecha",
      "ml": "izquierda",
      "mc": "centro",
      "mr": "derecha",
      "bl": "abajo a la izquierda",
      "bc": "abajo",
      "br": "abajo a la derecha"
    },
    "milkyWay": "la Vía Láctea",
    "sunName": "el Sol",
    "tries": "Intento {n} de {max}",
    "wrong": "Esa no: {letter} es {name}.",
    "right": "Sí, {name}. Acercándonos.",
    "found": "Encontraste la Tierra en {n} intentos.",
    "lost": "Sin intentos. La Tierra era el tercer mundo desde el Sol.",
    "honest": "Las marcas están donde el mapa dibuja cada objeto. En el paso del sistema solar los mundos se dibujan más cerca de lo que están, como en todo ese escenario.",
    "round": "Ronda {n} de {of}",
    "worldAsk": "¿De qué mundo es este primer plano?",
    "more": "Ver más del mapa",
    "worldRight": "Sí: {name}.",
    "worldWrong": "No: era {name}.",
    "credit": "Mapa: {credit}",
    "worldPicture": "Un primer plano de un mapa real de un mundo del sistema solar",
    "distAsk": "¿A qué distancia está {name}?",
    "slider": "Distancia en años luz",
    "guess": "Adivinar",
    "reveal": "{name} está a {value}: tu estimación quedó {off}.",
    "offs": {
      "hit": "con menos de un cuarto de error",
      "near": "dentro del doble",
      "far": "dentro del quíntuple",
      "miss": "con más de cinco veces de error"
    },
    "source": "Distancia: {source}",
    "units": {
      "ly": "{n} años luz",
      "kly": "{n} mil años luz",
      "mly": "{n} millones de años luz",
      "bly": "{n} mil millones de años luz"
    },
    "next": "Siguiente",
    "scores": {
      "find-earth": "{n} de 10 intentos",
      "which-world": "{n} de 3 mundos",
      "guess-distance": "{n} de 3 dentro del doble"
    },
    "shareTitle": "Space Radar: {game}",
    "share": "Compartir el resultado",
    "copied": "Copiado. Pégalo donde quieras.",
    "copyFailed": "No se pudo copiar: selecciona el texto de arriba.",
    "played": "Listo por hoy. Uno nuevo llega a medianoche UTC.",
    "streak": "{n} días seguidos"
  }
});
// b200-f6-learn: end
// b200-f8-xr: begin -- the gamepad and the headset (copy/en.xr.js, forge #164, #158), machine-drafted
Object.assign(COPY, {
  "pad": {
    "title": "Mando",
    "label": "Controles del mando",
    "close": "Cerrar los controles del mando",
    "capStickL": "Stick izquierdo",
    "capStickR": "Stick derecho",
    "capTriggers": "RT · LT",
    "capA": "A · Equis",
    "capX": "X · Cuadrado",
    "capB": "B · Círculo",
    "capY": "Y · Triángulo",
    "capDpad": "Cruceta ↑ ↓",
    "capView": "Vista · Share",
    "turn": "Girar alrededor",
    "fly": "Acercarse y alejarse, deslizarse de lado",
    "speed": "Más rápido, más lento",
    "choose": "Elegir lo que está en el anillo",
    "go": "Ir allí",
    "back": "Volver",
    "ship": "Activar o desactivar la física de nave",
    "ladder": "Subir y bajar por la escalera de distancias",
    "controls": "Estos controles (también Menú)",
    "shipToggle": "Física de nave",
    "shipHow": "Sigues a la deriva cuando sueltas. Pulsa un stick para detenerte.",
    "notStandard": "Este mando no dice dónde están sus botones: su stick izquierdo gira la vista, sus botones no se usan.",
    "connected": "Mando conectado. Pulsa Y para ver sus controles.",
    "disconnected": "Mando desconectado.",
    "shipOn": "Física de nave activada: sigues a la deriva cuando sueltas.",
    "shipOff": "Física de nave desactivada.",
    "nothing": "No hay nada en el anillo para elegir.",
    "chooseFirst": "Elige algo primero: A toma lo que está en el anillo.",
    "rung": "{label}, {distance}",
    "home": "La Tierra",
    "trip": "Un viaje tiene la cámara. Sus propios botones están en pantalla."
  },
  "headset": {
    "enter": "Entrar en el visor",
    "enterTitle": "Estar bajo el cielo o recorrer la escalera de distancias con un visor de realidad virtual",
    "noteTitle": "Antes de ponértelo",
    "comfort": "Los movimientos son saltos, no deslizamientos, y los giros son pasos de 30 grados, así el horizonte queda recto. Siéntate o despeja el espacio a tu alrededor.",
    "seizure": "Un pequeño número de personas sufre convulsiones por luces o patrones intermitentes. Si te mareas, sientes náuseas o ves algo extraño, para y quítate el visor.",
    "how": "Mira algo y pulsa A o el gatillo derecho para elegirlo. X va allí, B vuelve, Y muestra los controles, como en un mando. Dentro de un Momento, A reproduce y pausa y B vuelve al mapa. Mantén B un segundo para salir.",
    "untried": "Nuevo, y aún no probado en un visor real: cuéntanos lo que ves.",
    "go": "Entrar",
    "cancel": "Ahora no",
    "busy": "Cierra primero el mundo imaginado, Cúpula y 360 o la grabación: cada uno dibuja su propia imagen.",
    "failed": "El visor no se inició.",
    "left": "De vuelta en la pantalla.",
    "panelHelp": "A elegir   X ir   B volver   Y controles",
    "panelMove": "Stick izquierdo: alrededor, y por la escalera   Stick derecho: girar, acercarse y alejarse",
    "panelLeave": "Mantén B para salir",
    "chosen": "Elegido: {name}",
    "nothing": "Nada justo delante",
    "momentHelp": "A reproducir o pausar   B volver al mapa   Y controles",
    "frame": "Fotograma {ms} ms, {fps} por segundo (meta: 72)",
    "lighter": "Los fotogramas tardaban demasiado: se dibuja menos."
  }
});
// b200-f8-xr: end
// b200-f9-reach: begin -- the real recordings' panel (copy/en.sound.js, forge #163), machine-drafted
Object.assign(COPY, {
  "realSound": {
    "region": "Grabaciones reales de aquí",
    "play": "Escuchar {name}",
    "stop": "Detener",
    "hide": "Ocultar las grabaciones de aquí",
    "sonified": "Datos reales convertidos en sonido",
    "microphone": "Sonido real, de un micrófono",
    "playing": "Sonando: {name}. {how}.",
    "failed": "Esa grabación no se cargó.",
    "names": {
      "real-voyager-plasma": "la Voyager 1 en el espacio interestelar",
      "real-juno-ganymede": "Juno pasando junto a Ganímedes",
      "real-cassini-saturn": "la radio de Saturno",
      "real-insight-impact": "un meteoroide que choca con Marte",
      "real-insight-wind": "el viento en Marte",
      "real-perseverance-dust-devil": "un remolino de polvo en Marte"
    }
  }
});
// b200-f9-reach: end
// b200-f7-ground: begin -- standing on another world and its sky (copy/en.ground.js, forge #146, #147), machine-drafted
Object.assign(COPY, {
  "ground": {
    "stageLabel": "De pie en otro mundo",
    "tagGround": "En la superficie · {world}",
    "tagSky": "El cielo desde {world}",
    "kindMeasured": "suelo medido",
    "kindPlain": "suelo no medido",
    "kindModelled": "modelado",
    "placeAt": "{world}, {lat}°, {lon}° este",
    "worlds": {
      "moon": "la Luna",
      "mars": "Marte",
      "titan": "Titán",
      "europa": "Europa",
      "earth": "la Tierra",
      "proxima-b": "Proxima Centauri b",
      "trappist-1e": "TRAPPIST-1 e"
    },
    "measuredGround": "Medido: las alturas son el modelo estereoscópico del terreno a escala real, y el suelo es la propia imagen del orbitador (sus sombras son las del día en que se tomó). No se ha inventado ninguna roca ni ningún cráter.",
    "plainGround": "El suelo aquí no está dibujado a partir de mediciones: una llanura hasta el horizonte. El cielo está calculado.",
    "modelLine": "En las coordenadas del aterrizaje: {what}. Hacia dónde mira no sale de una imagen.",
    "timeLine": "{local} hora solar local · {utc} · el Sol a {sun}°",
    "timeLineStar": "{utc} · {star} a {sun}° de altura, donde está siempre",
    "drive": "Conducir el rover",
    "walk": "Caminar",
    "driving": "Conduciendo, unas {x} veces más rápido de lo que puede ir el rover.",
    "walking": "Caminando.",
    "skyOpen": "El cielo",
    "skyClose": "Ocultar el cielo",
    "leave": "Salir",
    "sources": "Fuentes y licencias",
    "padLabel": "Caminar: desliza el pulgar hacia donde quieras ir",
    "keys": "W A S D o las flechas para caminar, Q y E para girar, R y F para mirar arriba y abajo, Mayús para correr, + y - para acercar o alejar, Esc para salir.",
    "padDrive": "Conducir: desliza el pulgar hacia arriba para avanzar, hacia abajo para retroceder, a los lados para girar",
    "keysDrive": "W o la flecha arriba para avanzar, S o abajo para retroceder, A y D o las flechas laterales para girar, R y F para mirar arriba y abajo, Mayús para ir más rápido, Esc para salir.",
    "howtoKeys": "Estás conduciendo. W o ↑ para avanzar, S o ↓ para retroceder, A y D o ← y → para girar. Arrastra para mirar alrededor.",
    "howtoTouch": "Estás conduciendo. Empuja el círculo hacia arriba para avanzar, hacia abajo para retroceder, a los lados para girar. Arrastra el cielo para mirar alrededor.",
    "driveHint": "Este rover se puede conducir: pulsa «Conducir el rover».",
    "tripDriveTitle": "Salir del viaje aquí y conducir este rover",
    "skyTitle": "Este cielo",
    "poleStar": "Estrella polar: {name}, a {sep}° del polo (magnitud {mag}).",
    "noPoleStar": "Ninguna estrella más brillante que la magnitud 4.5 a menos de 10° del polo de este mundo.",
    "unnamedStar": "una estrella sin nombre común",
    "poleLabel": "{name} (estrella polar)",
    "rises": "{name} sale a las {local}, hora solar local ({utc}).",
    "sets": "{name} se pone a las {local}, hora solar local ({utc}).",
    "neverSets": "{name} ni sale ni se pone desde aquí: permanece en la misma parte del cielo.",
    "notToday": "{name} ni sale ni se pone en el intervalo buscado.",
    "transit": "{front} cruza el disco del Sol a las {local}, hora solar local ({utc}), durante {s} segundos.",
    "noTransit": "Desde aquí, ni Fobos ni Deimos cruzan por delante del Sol en los próximos {days} soles.",
    "working": "Calculando las salidas y puestas…",
    "earthNow": "La Tierra: {alt}° de altura, rumbo {az}°, iluminada al {lit} %, magnitud {mag}.",
    "airNotes": {
      "mars": "Colores medidos: el cielo diurno, del panorama en color real de Spirit (PIA07882); la puesta de sol azul, de la de Curiosity en Gale (PIA19400).",
      "moon": "Sin aire, el cielo es negro a mediodía. Un ojo real, deslumbrado por el suelo iluminado por el Sol, vería pocas de estas estrellas.",
      "europa": "Sin aire, el cielo es negro a mediodía. Júpiter permanece inmóvil en el cielo de la cara que mira hacia él.",
      "titan": "Color ilustrativo: la neblina anaranjada oculta a la vista las estrellas y Saturno; se dibujan tenues donde están.",
      "earth": "",
      "proxima-b": "Modelado: se supone que Proxima b muestra siempre la misma cara a su estrella, como esperan sus descubridores (Anglada-Escudé et al. 2016); la inclinación de su órbita y la posición de Proxima b y Proxima d en sus órbitas no se conocen, así que se suponen. El color del cielo es ilustrativo: nadie sabe si el planeta tiene aire. Alfa Centauri A y B están en su posición real; las demás estrellas se dibujan como las ve el Sol.",
      "trappist-1e": "Modelado: se supone que TRAPPIST-1 e muestra siempre la misma cara a su estrella (Gillon et al. 2017); sus planetas hermanos están donde los sitúan sus tiempos de tránsito medidos, en órbitas circulares en un mismo plano, girado de una forma supuesta alrededor de nuestra línea de visión. El color del cielo es ilustrativo: nadie sabe si el planeta tiene aire. Las demás estrellas se dibujan como las ve el Sol."
    },
    "parentNote": "Esta luna muestra siempre la misma cara a su planeta, así que el planeta ni sale ni se pone.",
    "starNote": "Se supone que este planeta muestra siempre la misma cara a su estrella, así que la estrella ni sale ni se pone.",
    "discNote": "El Sol, la Tierra, Fobos y los demás cuerpos extensos son discos de su tamaño y fase reales en colores lisos, no sus mapas ni sus formas.",
    "frameNote": "Rotación: el informe IAU WGCCRE 2015 (Archinal et al. 2018). Posiciones: las efemérides propias de la aplicación.",
    "compass": {
      "N": "N",
      "E": "E",
      "S": "S",
      "W": "O"
    },
    "bodies": {
      "sun": "El Sol",
      "mercury": "Mercurio",
      "venus": "Venus",
      "earth": "La Tierra",
      "moon": "La Luna",
      "mars": "Marte",
      "phobos": "Fobos",
      "deimos": "Deimos",
      "jupiter": "Júpiter",
      "io": "Ío",
      "europa": "Europa",
      "ganymede": "Ganímedes",
      "callisto": "Calisto",
      "saturn": "Saturno",
      "titan": "Titán",
      "uranus": "Urano",
      "neptune": "Neptuno",
      "proxima": "Proxima Centauri",
      "proxima-d": "Proxima d",
      "alpha-cen-a": "Alfa Centauri A",
      "alpha-cen-b": "Alfa Centauri B",
      "trappist-1": "TRAPPIST-1",
      "trappist-1b": "TRAPPIST-1 b",
      "trappist-1c": "TRAPPIST-1 c",
      "trappist-1d": "TRAPPIST-1 d",
      "trappist-1f": "TRAPPIST-1 f",
      "trappist-1g": "TRAPPIST-1 g",
      "trappist-1h": "TRAPPIST-1 h"
    },
    "earthAndMoon": "La Tierra y la Luna",
    "nightOpened": "Ahora es de noche en este lugar, así que el reloj se puso en las {local} de hora solar local, con el Sol a {sun}° de altura. El reloj te devuelve al presente.",
    "unknownGround": "Todavía no hay un modelo del terreno para ese lugar.",
    "unknownSky": "Este mapa aún no permite estar de pie en ese lugar: solo en la Luna, Marte, Titán, Europa, Proxima b o TRAPPIST-1 e."
  }
});
// b200-f7-ground: end
// b200-c3-learn: begin -- the Fengyun-1C Moment (copy/en.moments.fengyun.js and its shelf card, forge #153), machine-drafted
COPY.momentShelf.cards['fengyun-1c'] = {
  "title": "2007: Fengyun-1C",
  "when": "11 de enero de 2007 hasta hoy",
  "blurb": "Un misil chino destruye un viejo satélite meteorológico a 865 km de altura, y sus 3 531 fragmentos catalogados se extienden desde un punto hasta formar una capa alrededor de la Tierra, todo ello narrado por una voz."
};
COPY.momentStories['fengyun-1c'] = {
  "title": "2007: Fengyun-1C",
  "blurb": "Un misil chino destruye un viejo satélite meteorológico a 865 km de altura, y sus fragmentos se extienden desde un punto hasta formar una capa alrededor de la Tierra que sigue ahí.",
  "chBefore": "Fengyun-1C",
  "chHit": "La prueba",
  "chRing": "Un anillo",
  "chMonths": "Dos meses",
  "chYear": "El primer año",
  "chShell": "Una capa",
  "chToday": "Hoy",
  "v1a": "La tarde del 11 de enero de 2007. Fengyun-1C, un satélite meteorológico chino retirado de 960 kg, da vueltas a la Tierra sobre los polos, a entre 845 y 865 km de altura.",
  "v1b": "Un misil lanzado cerca de Xichang sube a su encuentro. Su trayectoria nunca se publicó, así que no está dibujada.",
  "v2a": "22:26 UTC: el interceptor golpea el satélite de frente, acercándose a unos 8 km/s, y lo rompe en miles de pedazos.",
  "v2b": "Cada pedazo sigue un poco más rápido o más lento que los demás, así que cada uno queda en su propia órbita.",
  "v3a": "Una órbita más alta tarda más en dar la vuelta. Vuelta tras vuelta, los pedazos se estiran a lo largo de la vieja órbita y en pocos días se cierran en un anillo.",
  "v4a": "El abultamiento de la Tierra hace girar el plano de cada órbita, un poco más rápido o más lento según la altura y la inclinación, y el anillo empieza a abrirse en abanico.",
  "v4b": "Dos meses después de la prueba se habían catalogado más de 1 200 pedazos y se seguían casi 400 más, informó el Orbital Debris Quarterly News de la NASA.",
  "v5a": "A finales de 2007 el catálogo tenía 2 317 pedazos, y solo 22 habían caído. La NASA estimó al menos 150 000 pedazos de un centímetro o más, demasiado pequeños para seguirlos.",
  "v6a": "Año tras año los planos se reparten por todo el contorno. En enero de 2013 la nube es una capa alrededor de la Tierra: 3 378 pedazos catalogados, 3 076 aún en órbita.",
  "v6b": "Los satélites tienen que esquivarlos. La Estación Espacial Internacional se apartó de uno en enero de 2012.",
  "v7a": "Hoy el catálogo tiene 3 531 pedazos de Fengyun-1C, y 2 310 siguen arriba, casi veinte años después. El 10 de noviembre de 2021 la estación volvió a apartarse de uno.",
  "v7b": "Las cifras están medidas. La imagen es un modelo: los supervivientes de hoy en sus órbitas de hoy, llevados de vuelta al momento de la prueba.",
  "pathSat": "la órbita de Fengyun-1C, de 845 por 865 km a 98.6 grados (NASA ODQN, abril de 2007), como una cónica; dónde fue golpeado el satélite en ella es ilustrativo",
  "cloudNote": "Los pedazos son los 2 310 que el catálogo aún conserva, en las órbitas que da hoy, repartidos desde un punto por un modelo (movimiento de dos cuerpos y la deriva que causa el abultamiento de la Tierra); los pedazos que cayeron no se dibujan, y las cifras de los subtítulos están medidas. En el impacto, cada pieza parte de su punto más bajo de hoy, así que la nube empieza como una línea bajo el satélite y no como un punto: el rozamiento del aire ha bajado muchas órbitas desde 2007.",
  "drawnNote": "Ilustrativo: Fengyun-1C es una marca con anillo y cada pieza un punto del mismo tamaño, nada a escala; el impacto en sí no se dibuja.",
  "footMore": "Más",
  "footLess": "Menos",
  "srcOdqn07": "NASA Orbital Debris Quarterly News 11(2), abril de 2007: el satélite, su órbita, las primeras cifras",
  "srcOdqn08": "NASA Orbital Debris Quarterly News 12(1), enero de 2008: la cifra a finales de 2007",
  "srcOdqn13": "NASA Orbital Debris Quarterly News 17(1), enero de 2013: catalogados, caídos y aún en órbita",
  "srcOdqn14": "NASA Orbital Debris Quarterly News 18(1), enero de 2014: la maniobra de la estación de enero de 2012",
  "srcOdqn22": "NASA Orbital Debris Quarterly News 26(1), marzo de 2022: la maniobra de la estación del 10 de noviembre de 2021",
  "srcCelestrak": "CelesTrak, Chinese ASAT test: la hora más probable del suceso, 22:26:10 UTC",
  "srcSatcat": "Catálogo de satélites de CelesTrak (SATCAT), leído el 2026-11-07: la cifra de hoy y la órbita de cada pedazo",
  "srcWiki": "Wikipedia, 2007 Chinese anti-satellite missile test: la velocidad de acercamiento"
};
// b200-c3-learn: end
// research train (ops): the Iridium-Cosmos Moment: begin -- copy/en.moments.iridium.js and its shelf card (forge #561), machine-drafted
COPY.momentShelf.cards['iridium-cosmos-2009'] = {
  "title": "2009: Iridium 33 y Kosmos 2251",
  "when": "10 de febrero de 2009 hasta hoy",
  "blurb": "Un satélite telefónico en servicio y uno ruso ya muerto chocan a 789 km sobre Siberia, y sus 2 370 pedazos catalogados se vuelven dos nubes alrededor de la Tierra."
};
COPY.momentStories['iridium-cosmos-2009'] = {
  "title": "2009: Iridium 33 y Kosmos 2251",
  "blurb": "Dos satélites se encuentran por accidente a 789 km sobre Siberia, y cada uno se convierte en una nube de pedazos que aún da vueltas a la Tierra.",
  "chBefore": "Dos satélites",
  "chClose": "Acercándose",
  "chHit": "La colisión",
  "chRing": "Dos anillos",
  "chDays": "Días",
  "chFan": "Abriéndose en abanico",
  "chShell": "Tres años después",
  "chToday": "Hoy",
  "c1a": "10 de febrero de 2009, un cuarto de hora antes. Iridium 33, un satélite en servicio de la red telefónica Iridium, de 556 kg, vuela hacia el norte sobre el Ártico a unos 789 km de altura.",
  "c1b": "Kosmos 2251, un satélite militar ruso de 900 kg, vuela hacia el sur en una órbita inclinada 74 grados. Quedó fuera de servicio en 1995 y no tenía motor con el que moverse.",
  "c2a": "Sus trayectorias se cruzan sobre la península de Taimyr, en Siberia. El cribado de CelesTrak de ese día predijo que pasarían a 584 m, y no era el paso más cercano de su lista.",
  "c2b": "Esta es la forma de la familia Iridium, dibujada a tamaño real: un cuerpo de 3.1 m de largo con alas de 9.4 m de punta a punta. Kosmos 2251 no tiene modelo aquí; visto de lejos, es una marca con anillo.",
  "c3a": "16:55:59 UTC: se encuentran casi en ángulo recto, acercándose a unos 11.7 km/s, y ambos se rompen.",
  "c4a": "Dos nubes, no una: los pedazos de cada satélite siguen cerca de su propia órbita, así que se forman dos anillos que se cruzan donde se cruzaron los satélites.",
  "c5a": "Un pedazo más alto tarda más en dar la vuelta. Vuelta tras vuelta, cada nube se estira a lo largo de su órbita.",
  "c6a": "El abultamiento de la Tierra hace girar cada plano a un ritmo que depende de su altura e inclinación. Los pedazos de Kosmos 2251, inclinados 74 grados, se abren en abanico unas cuatro veces más rápido que los del Iridium polar.",
  "c7a": "El 22 de junio de 2012 CelesTrak contaba 598 pedazos de Iridium 33, 93 ya caídos, y 1 603 de Kosmos 2251, 222 caídos.",
  "c8a": "Hoy el catálogo tiene 656 pedazos de Iridium 33 y 1 714 de Kosmos 2251; 115 y 604 siguen en órbita, más de diecisiete años después.",
  "c8b": "Las cifras son medidas. La imagen es un modelo: los supervivientes de hoy en las órbitas de hoy, extendidos hacia atrás hasta el momento de la colisión.",
  "pathIridium": "Iridium 33 como un círculo a 789 km (NASA ODQN 13(2)), inclinado 86.4 grados y rumbo al norte (CelesTrak), que pasa por un punto que elegimos en la península de Taimyr; su órbita real estaba a unos 15 km de él",
  "pathKosmos": "Kosmos 2251 como un círculo a la misma altura, inclinado 74.0 grados y rumbo al sur, que pasa por el mismo punto: los dos se encuentran a 101.5 grados y 11.55 km/s, cerca de los 11.7 publicados",
  "cloudNote": "Los pedazos son los 115 de Iridium 33 y los 604 de Kosmos 2251 que el catálogo aún tiene, en las órbitas que da hoy, extendidos desde el punto de la colisión por un modelo (movimiento de dos cuerpos y la deriva que causa el abultamiento de la Tierra); los pedazos que han caído no se dibujan, y las cifras de los subtítulos son medidas. En el instante del choque cada pedazo parte de su propio punto más bajo de hoy, así que cada nube empieza como una línea corta y no como un punto: el rozamiento ha bajado muchas órbitas desde 2009.",
  "drawnNote": "Ilustrativo: Iridium 33 lleva la forma de la familia Iridium (el cuerpo de los primeros satélites era distinto), Kosmos 2251 es una marca con anillo y cada pedazo un punto del mismo tamaño; la colisión en sí no se dibuja.",
  "drawnNoteLamp": "Ilustrativo: la colisión ocurrió en la sombra de la Tierra, así que Iridium 33 está iluminado por una lámpara para que se vea; lleva la forma de la familia Iridium (el cuerpo de los primeros satélites era distinto), Kosmos 2251 es una marca con anillo y cada pedazo un punto del mismo tamaño; la colisión en sí no se dibuja.",
  "footMore": "Más",
  "footLess": "Menos",
  "srcOdqn09": "NASA Orbital Debris Quarterly News 13(2), abril de 2009: la colisión y su altura",
  "srcCelestrak": "CelesTrak, Iridium 33/Cosmos 2251 Collision: el segundo, hacia dónde volaba cada uno, las masas, la distancia prevista, las cifras de 2012",
  "srcJsr": "Jonathan's Space Report 606: la península de Taimyr, y Kosmos 2251 fuera de servicio desde 1995 y sin motor",
  "srcSatcat": "Catálogo de satélites de CelesTrak (SATCAT), leído el 2026-11-23: las cifras de hoy y la órbita de cada pedazo",
  "srcWiki": "Wikipedia, colisión de satélites de 2009: la velocidad de acercamiento de unos 11.7 km/s"
};
// research train (ops): the Iridium-Cosmos Moment: end
// b200-c2-deep: begin -- the 3D stars over deep time, the variable stars worth going out for, the black holes against the EHT's pictures and the cards in the trips' voice (copy/en.deep.js, forge #141, #142, #149, #151), machine-drafted
Object.assign(COPY, {
  "depthNote": { "modelled": "Profundidad modelada: solo las distancias de las estrellas están medidas." },
  "starDeep": {
    "moved": "Las estrellas de {year}: cada una movida por su propio movimiento medido (Hipparcos y Gaia, a través de HYG); prolongarlos en línea recta tanto tiempo es modelado.",
    "hidden": "Las estrellas sin movimiento medido no se dibujan tan lejos de hoy.",
    "noPluto": "Plutón y sus lunas no se dibujan tan lejos de hoy: su efeméride (astronomy-engine) solo tiene tabla para los años 0 a 4000.",
    "selected": "{name} está entonces a {d} años luz del Sol (modelado); su ficha y su etiqueta dan la distancia de hoy, {today}."
  },
  "varEvents": {
    "min": "{name} en su mínimo",
    "max": "{name} cerca de su máximo brillo",
    "minLine": "Hasta magnitud {mag}, a {alt}° de altura hacia el {dir}.",
    "maxLine": "Magnitud {mag} aproximadamente, a {alt}° de altura hacia el {dir}.",
    "minClass": "Calculado a partir de sus mínimos medidos (Kreiner 2004) y prolongado con su período: acertado a un cuarto de hora, más o menos.",
    "maxClass": "Modelado a partir del período y la época del catálogo: los máximos de una Mira llegan semanas antes o después.",
    "aria": "{title}, {when}. {line}"
  },
  "holeCompare": {
    "fromEarth": "Visto desde la Tierra",
    "fromEarthTitle": "Ponerse en la línea del agujero a la Tierra, con el norte arriba y el este a la izquierda, como se imprimen las imágenes del EHT",
    "compare": "Comparar con la imagen del EHT",
    "compareTitle": "Mostrar la imagen del Event Horizon Telescope junto al agujero dibujado, ambos vistos desde la Tierra con el norte arriba",
    "hide": "Ocultar la imagen del EHT",
    "caption": "EHT, {date}",
    "orient": "Norte arriba, este a la izquierda, como está dibujado ahora el agujero.",
    "credit": "Imágenes: EHT Collaboration, CC BY 4.0.",
    "source": "Fuente",
    "alt": "La imagen del Event Horizon Telescope de {name}, {date}: un anillo de luz naranja alrededor de un centro oscuro.",
    "brightest": "Visto desde la Tierra con el norte arriba, el anillo dibujado es más brillante en un ángulo de posición de unos {ours}° (medido en el dibujo); la imagen del EHT del {date} es más brillante hacia los {theirs}°.",
    "approx": {
      "m87-star": "Ajustado: la inclinación (17° respecto a nuestra línea de visión) y el ángulo del chorro en el cielo (288°) están medidos (Walker et al. 2018), y con el flujo girando en sentido horario (EHT 2019, artículo V) el lado que se acerca, avivado por su movimiento, queda al sur. Medido en brillo lineal alrededor del anillo, nuestro lado brillante es unas 2.5 veces el débil (2.1 difuminado a los 20 µas del EHT); el suyo, 2.7 en 2017 y 4.2 en 2018, así que el nuestro coincide con el de 2017. Aproximado: la luz se traza como alrededor de un agujero que no gira y el gas es un disco delgado en órbitas circulares, no el flujo caliente y grueso de los modelos del EHT. Su mancha brillante se movió unos 30° en un año; la nuestra no se mueve.",
      "sgr-a-star": "Ajustado: visto a 30° de su eje, como los modelos que mejor encajan del artículo V de EHT 2022, girando en sentido horario como las fulguraciones de GRAVITY. Elegido: hacia dónde apunta el eje en el cielo, que nadie ha medido; está girado para que el lado más brillante caiga donde la imagen del EHT es más brillante. Aproximado: la luz se traza alrededor de un agujero que no gira y de un disco delgado; la imagen del EHT es un promedio de una noche de un flujo que cambia en minutos, y sus tres nudos brillantes no son todos reales, dicen sus autores. Nuestro lado brillante es unas cinco veces el débil (4.5 difuminado a los 20 µas del EHT); el suyo, 1.7: a 30°, las órbitas circulares avivan el lado cercano mucho más de lo que muestra el promedio de una noche del EHT."
    }
  },
  "cardVoice": {
    "readTitle": "Leer esta ficha en voz alta: el texto citado de Wikipedia con la voz sintética de los viajes",
    "credit": "Voz: Kokoro-82M (af_heart), una voz sintética, Apache-2.0; las palabras son de Wikipedia (CC BY-SA 4.0)."
  }
});
// b200-c2-deep: end

// b200-s1-fixes: begin -- the long mission clock's units (copy/en.moments.js momentPlayer metYears, metDays), machine-drafted
COPY.momentPlayer.metYears = "{y} a {d} d";
COPY.momentPlayer.metDays = "{d} d";
COPY.truth.exoPacked = "nuestra copia comprimida del {date}"; // forge #88: which list an exoplanet came from
COPY.truth.exoLive = "la lista del Archivo, leída el {date}";
// The deep-sky catalogue's type phrases (data/dso.json `typeText`), lowercased, in this language: the card's lead and its
// "What it is" row read them through RULES.typeWords; a phrase not here stays English, which is data.
const S1_TYPES = {"pre-planetary nebula": "nebulosa preplanetaria", "two-lobed nebula of dust and gas": "nebulosa bilobulada de polvo y gas", "globular cluster": "cúmulo globular", "open cluster": "cúmulo abierto", "dwarf spheroidal galaxy": "galaxia esferoidal enana", "wave of gas clouds in our galaxy": "onda de nubes de gas en la Vía Láctea", "ring galaxy": "galaxia anular", "spiral galaxy": "galaxia espiral", "emission nebula": "nebulosa de emisión", "planetary nebula": "nebulosa planetaria", "dwarf irregular galaxy": "galaxia irregular enana", "barred spiral galaxy": "galaxia espiral barrada", "elliptical galaxy": "galaxia elíptica", "lenticular galaxy": "galaxia lenticular", "h ii region nebula with cluster": "región H II con cúmulo", "dwarf elliptical galaxy": "galaxia elíptica enana", "h ii region nebula": "región H II", "barred irregular galaxy": "galaxia irregular barrada", "ultra-faint dwarf galaxy": "galaxia enana ultradébil", "dark nebula": "nebulosa oscura", "young open cluster in an emission nebula": "cúmulo abierto joven dentro de una nebulosa de emisión", "supernova remnant": "remanente de supernova", "pulsar wind nebula": "nebulosa de viento de púlsar", "nebula with cluster": "nebulosa con cúmulo", "milky way star cloud": "nube estelar de la Vía Láctea", "optical double": "doble óptica", "asterism": "asterismo", "diffuse nebula": "nebulosa difusa", "starburst galaxy": "galaxia con brote estelar", "dwarf irregular starburst galaxy": "galaxia irregular enana con brote estelar", "transition dwarf galaxy, part irregular, part spheroidal": "galaxia enana de transición, en parte irregular, en parte esferoidal", "barred irregular galaxy, seen edge-on": "galaxia irregular barrada, vista de canto", "ultra-faint dwarf galaxy, or perhaps a star cluster": "galaxia enana ultradébil, o quizá un cúmulo estelar", "transition dwarf galaxy, part spheroidal, part irregular": "galaxia enana de transición, en parte esferoidal, en parte irregular", "spiral galaxy, seen nearly edge-on and bursting with new stars": "galaxia espiral, vista casi de canto y llena de estrellas nuevas", "peculiar galaxy with a giant black hole firing radio jets": "galaxia peculiar con un agujero negro gigante que lanza chorros de radio", "pair of open clusters": "par de cúmulos abiertos", "spiral galaxy seen exactly edge-on": "galaxia espiral vista exactamente de canto", "reflection nebula": "nebulosa de reflexión", "reflection and emission nebula": "nebulosa de reflexión y de emisión", "spiral galaxy seen edge-on": "galaxia espiral vista de canto", "barred spiral galaxy seen edge-on": "galaxia espiral barrada vista de canto", "spiral galaxy seen face-on": "galaxia espiral vista de frente", "barred spiral galaxy seen nearly edge-on": "galaxia espiral barrada vista casi de canto", "pair of colliding galaxies": "par de galaxias en colisión", "cavity in the interstellar medium": "cavidad en el medio interestelar", "light echo round an erupted star": "eco de luz alrededor de una estrella en erupción"};
const S1_PLACES = [[" in the large magellanic cloud", " en la Gran Nube de Magallanes"], [" in the small magellanic cloud", " en la Pequeña Nube de Magallanes"], [" in the milky way", " en la Vía Láctea"], [" in the local group", " en el Grupo Local"]];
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
    "unnamed": "Una estrella sin nombre (AT-HYG {n})",
    "cite": "AT-HYG v4.0 (CC BY-SA 4.0, David Nash): posición y brillo de Tycho-2, distancia según {dist}",
    "from": {
      "gaia-dr3": "Gaia DR3",
      "gaia-dr2": "Gaia DR2",
      "hipparcos": "Hipparcos",
      "gliese": "el catálogo de Gliese",
      "other": "un catálogo más antiguo"
    },
    "error": "Distancia precisa a ±{pct} % aproximadamente (paralaje entre su error, unos {poe}): modelado a partir del error típico de la misión con este brillo ({mas} milisegundos de arco), porque AT-HYG no incluye el error propio de esta estrella",
    "noError": "AT-HYG no da ningún error para esta distancia",
    "guess": "Esta distancia es una suposición: más allá de 3 kpc (unos 10 000 años luz) un paralaje mide pocas décimas de milisegundo de arco, y el error propio de la estrella no está en AT-HYG, que solo guarda un paralaje mayor que su error",
    "lineHyg": "Estrellas en 3D: las 109 389 de HYG.",
    "lineAthyg": "Estrellas en 3D: las 109 389 de HYG y {n} millones de AT-HYG, cargadas alrededor de la cámara en un peldaño de la escalera (hasta {k} millones a la vez) y dibujadas hasta la magnitud {lim} vista desde la cámara, más débiles de lo que ve un ojo, desvaneciéndose al final.",
    "shell": "En el escenario de un mundo las estrellas en 3D son solo las de HYG: {n} estrellas de AT-HYG de magnitud 7.5 o más brillantes vistas desde el Sol no se dibujan allí.",
    "why": {
      "low": "La calidad baja dibuja solo HYG.",
      "latched": "La frecuencia de fotogramas era baja: solo HYG.",
      "saver": "Ahorro de datos: solo HYG.",
      "none": ""
    },
    "gaiaHeld": "Gaia DR3 no es un nivel: la ESA licencia los datos de su archivo solo para uso no comercial (CC BY-NC 3.0 IGO).",
    "farTime": "Las estrellas de AT-HYG se dibujan solo en la fecha de hoy: la vista del tiempo lejano usa solo HYG."
  }
});
// b200-f10-stars3d: end
// b200-s4a-look: begin -- how a world is drawn (its card's note), the Earth in a card's breadcrumb and our missions' event titles in the date field (copy/en.js worldView, sky.bodies; copy/en.find.js dateJump.eventTitles; 2.0.0 look finding 8) and what a tap no figure of another sky reaches says (copy/en.later.js skyLore; finding 10), machine-drafted
COPY.worldView.nearer = "{name} se dibuja en su dirección real, pero más cerca y más grande de lo que es, para que lo encuentres.";
COPY.worldView.asIs = "{name} se dibuja donde está, con el tamaño que tiene.";
COPY.sky.bodies.earth = "Tierra";
COPY.dateJump.eventTitles = {
  "Into orbit round Mars": "En órbita alrededor de Marte",
  "Into orbit round Venus": "En órbita alrededor de Venus",
  "Radar mapping begins": "Empieza la cartografía por radar",
  "Aerobraking": "Aerofrenado",
  "First flyby of Venus": "Primer paso junto a Venus",
  "Second flyby of Venus": "Segundo paso junto a Venus",
  "First flyby of Mercury": "Primer paso junto a Mercurio",
  "Second flyby of Mercury": "Segundo paso junto a Mercurio",
  "Third flyby of Mercury": "Tercer paso junto a Mercurio",
  "Into orbit round Mercury": "En órbita alrededor de Mercurio",
  "Down on Mercury": "Caída sobre Mercurio",
  "Over the Sun's south pole": "Sobre el polo sur del Sol",
  "Over the Sun's north pole": "Sobre el polo norte del Sol",
  "Contact lost": "Contacto perdido",
  "Past asteroid Braille": "Junto al asteroide Braille",
  "Past comet Borrelly": "Junto al cometa Borrelly",
  "Switched off": "Apagada",
  "Down on the Moon": "Caída sobre la Luna",
  "Leaves the Moon": "Deja la Luna",
  "Mission ended": "Misión terminada",
  "Launch": "Lanzamiento",
  "Closest to Jupiter": "Máxima aproximación a Júpiter",
  "Closest to Saturn": "Máxima aproximación a Saturno",
  "The Pale Blue Dot": "El punto azul pálido",
  "The most distant thing we made": "Lo más lejano que hemos fabricado",
  "The termination shock": "El choque de terminación",
  "Into interstellar space": "Hacia el espacio interestelar",
  "Closest to Uranus": "Máxima aproximación a Urano",
  "Closest to Neptune": "Máxima aproximación a Neptuno",
  "Jupiter's push": "El impulso de Júpiter",
  "Saturn's orbit": "La órbita de Saturno",
  "Closest to Pluto": "Máxima aproximación a Plutón",
  "Arrokoth": "Arrokoth",
  "The first full-colour pictures": "Las primeras imágenes a todo color",
  "The first big batch of data": "El primer gran lote de datos",
  "Back past Earth": "De nuevo junto a la Tierra",
  "Into orbit round Jupiter": "En órbita alrededor de Júpiter",
  "Past Venus": "Junto a Venus",
  "Past Venus again": "Otra vez junto a Venus",
  "Past Jupiter": "Junto a Júpiter",
  "Arrival at Saturn": "Llegada a Saturno",
  "Huygens let go": "Huygens se suelta",
  "Huygens lands on Titan": "Huygens se posa en Titán",
  "Earth, seen from Saturn": "La Tierra vista desde Saturno",
  "The Grand Finale begins": "Empieza el Gran Final",
  "Into Saturn": "Dentro de Saturno",
  "Out of the shuttle": "Fuera del transbordador",
  "The first asteroid visit": "La primera visita a un asteroide",
  "Past Earth a second time": "Junto a la Tierra por segunda vez",
  "Ida and its moon": "Ida y su luna",
  "Into Jupiter": "Dentro de Júpiter",
  "Past Mars": "Junto a Marte",
  "Into orbit round Vesta": "En órbita alrededor de Vesta",
  "Leaving Vesta": "Dejando Vesta",
  "Into orbit round Ceres": "En órbita alrededor de Ceres",
  "The last contact": "El último contacto",
  "Into the asteroid belt": "Hacia el cinturón de asteroides",
  "Past the farthest planet": "Más allá del planeta más lejano",
  "The last signal": "La última señal",
  "The first craft at Saturn": "La primera nave en Saturno",
  "Past the orbit of Neptune": "Más allá de la órbita de Neptuno",
  "Arrival at L2": "Llegada a L2",
  "The first pictures": "Las primeras imágenes",
  "Into orbit round the Moon": "En órbita alrededor de la Luna",
  "The Eagle has landed": "El Águila ha aterrizado",
  "One small step": "Un pequeño paso",
  "Leaving the Moon": "Dejando la Luna",
  "Splashdown": "Amerizaje",
  "Apollo 8 leaves for the Moon": "El Apolo 8 sale hacia la Luna",
  "Apollo 11 leaves for the Moon": "El Apolo 11 sale hacia la Luna",
  "Apollo 17, at night": "El Apolo 17, de noche",
  "Flying again": "Volando de nuevo",
  "Hubble goes up": "Hubble sube",
  "The last Shuttle from 39B": "El último transbordador desde la 39B",
  "Past Mathilde": "Junto a Mathilde",
  "A first pass of Eros": "Un primer paso junto a Eros",
  "Into orbit round Eros": "En órbita alrededor de Eros",
  "Down on Eros": "Posada en Eros",
  "Through the coma of Wild 2": "A través de la coma del Wild 2",
  "The capsule lands": "La cápsula aterriza",
  "Past Tempel 1": "Junto a Tempel 1",
  "The impact": "El impacto",
  "Earth and Moon flyby": "Sobrevuelo de la Tierra y la Luna",
  "Past Hartley 2": "Junto a Hartley 2",
  "The course correction": "La corrección de rumbo",
  "Let go": "Se suelta",
  "Europa and Io, on the way in": "Europa e Ío, de camino",
  "Into Jupiter’s air": "En el aire de Júpiter",
  "Landing in Jezero": "Aterrizaje en Jezero",
  "The first flight": "El primer vuelo",
  "The first rock core": "El primer núcleo de roca",
  "Two become one": "Dos se vuelven uno",
  "People move in": "Llegan los primeros habitantes",
  "The last shuttle sets off": "Sale el último transbordador",
  "Discovered": "Descubierto",
  "Past Earth": "Junto a la Tierra",
};
// 2.0.0 look finding 10: a tap no figure of another people's sky reaches (copy/en.later.js skyLore)
COPY.skyLore.notHereTitle = "Ninguna figura del cielo {culture} aquí";
COPY.skyLore.notHere = "Donde pulsaste no hay dibujada ninguna figura del cielo {culture}. La más cercana es {name}, a {deg}°.";
COPY.skyLore.notHereNone = "Donde pulsaste no hay dibujada ninguna figura del cielo {culture}.";
COPY.skyLore.nearest = "La historia de {name}";
// b200-s4a-look: end

// redesign 2026-11-10: begin -- machine-drafted: the Games link of the explore panel (copy/en.js games), the rail's
// email updates (rail.subscribe), their popover and the row under Coming up (copy/en.subscribe.js emailUpdates;
// comingUp is the old subscribe.heading, moved)
COPY.rail.subscribe = "Novedades por correo";
COPY.rail.coffee = "Invítanos a un café";
COPY.rail.coffeeLabel = "Apoya a Space Radar en Buy Me a Coffee";
COPY.games = {"label": "Juegos", "title": "Juegos espaciales del equipo de Space Radar (se abre en una pestaña nueva)", "href": "https://games.spaceradar.ai/"};
COPY.emailUpdates = {
  "title": "Novedades gratis por correo",
  "text": "Elige de qué quieres saber. No se envía nada hasta que lo confirmes.",
  "pick": "Elige al menos una",
  "news": "Noticias de Space Radar",
  "journal": "El Diario",
  "games": "Juegos espaciales",
  "sky": "Alertas del cielo",
  "models": "Modelos de Space Radar",
  "video": "Vídeos de Space Radar",
  "email": "Correo electrónico",
  "placeholder": "tu@example.org",
  "button": "Suscribirme",
  "sending": "Enviando…",
  "retry": "Reintentar",
  "check": "Revisa tu bandeja de entrada: enviamos un enlace a {email}. No se envía nada hasta que hagas clic en él.",
  "invalidEmail": "Esa dirección no parece correcta.",
  "rateLimited": "Demasiados intentos desde aquí. Vuelve a probar en unos minutos.",
  "busy": "Hoy hay muchas suscripciones. Vuelve a probar mañana.",
  "sendFailed": "No pudimos enviar el correo. Vuelve a probar más tarde.",
  "invalidLists": "Elige al menos una lista.",
  "other": "Algo salió mal. Vuelve a probar.",
  "unreachable": "No se pudo contactar con el servidor.",
  "privacy": "Guardamos tu dirección y las listas que elijas, nada más. Sin píxeles de seguimiento ni enlaces reescritos. Cada correo trae una baja con un clic.",
  "privacyLink": "Privacidad",
  "honeypot": "Deja esto vacío",
  "close": "Cerrar",
  "comingUp": "Lo que viene, por correo",
  "skyButton": "Recibir alertas del cielo"
};
// redesign 2026-11-10: end

// internal #442: begin -- the seven sections the checker did not count (it read a hand-kept list of English files): moon cards, nebula and Carina/SMC texts, confidence, share views and presets
COPY.klass.moon = "Luna";
COPY.klassFar.candidate = "Candidato a planeta enano";
COPY.templates.asteroid.leadCandidate = "{name} es un objeto grande más allá de Neptuno que podría ser un planeta enano, algo que la UAI aún no ha decidido";
COPY.momentStories["curiosity-edl"] = {
  "title": "Curiosity: siete minutos hasta Marte",
  "blurb": "6 de agosto de 2012: el Mars Science Laboratory desde lo alto de la atmósfera marciana hasta el cráter Gale: el escudo térmico, el paracaídas, la mochila cohete y la grúa celeste, según el propio reloj del JPL.",
  "chEntry": "La atmósfera",
  "chHeat": "Calentamiento máximo",
  "chChute": "El paracaídas",
  "chPowered": "Descenso con cohetes",
  "chCrane": "La grúa celeste",
  "chLanded": "Contacto con el suelo",
  "ready": "Marte, 30 s antes de la atmósfera. La etapa de crucero se soltó hace diez minutos; Curiosity viaja dentro de su cápsula, con el escudo térmico por delante, a unos 5.9 km/s. Reloj: segundos desde la entrada, 05:10:45.7 UTC del 6 de agosto de 2012.",
  "entry": "Entrada, 05:10:45.7 UTC: a 131 km sobre el suelo del lugar de aterrizaje (cifra de la NASA; el punto de entrada está muy aguas arriba del lugar), a 5.9 km/s. El vehículo vuela inclinado, con algo de sustentación, para poder dirigirse.",
  "guided": "Pequeños propulsores en la cápsula trasera dirigen la sustentación en curvas en S para aterrizar en el objetivo (no dibujado). Más de nueve décimas partes del frenado antes del paracaídas las realiza el aire.",
  "heating": "Hacia los 80 s: calentamiento máximo, unos 2 100 C en la cara del escudo. El pico de frenado llega unos diez segundos después; en esta reconstrucción es de unos 9.6 g.",
  "slow": "El resplandor se apaga a medida que el aire se espesa y la velocidad baja. Nueve minutos antes de la entrada, el vehículo soltó dos bloques de tungsteno de 75 kg para desplazar su centro de masas fuera del eje durante el vuelo con sustentación (no dibujado).",
  "weights": "Unos 20 s antes del paracaídas se suelta el último lastre: seis bloques de 25 kg, para devolver el peso al eje durante el descenso bajo el dosel (no dibujado).",
  "chute": "259.2 s, 05:15:04.9 UTC: se abre el paracaídas, a 11 km de altura y unos 405 m/s: un dosel de unos 16 m de diámetro sujeto con 80 cuerdas, de más de 50 m cada una. Se dibuja con los colores del vuelo real.",
  "shield": "278.9 s, 05:15:24.6 UTC: se suelta el escudo térmico, a unos 8 km de altura y a 125 m/s, y cae. La cámara de descenso del rover empieza a filmar el suelo y el radar de la etapa a leerlo.",
  "radar": "Bajo el paracaídas, el rover cuelga dentro de la cápsula trasera, recogido bajo su mochila cohete. El radar mide la altura y la velocidad; el ordenador de vuelo espera el momento de soltarse.",
  "backshell": "Unos 80 s después del escudo, a unos 1.6 km y 80 m/s, la cápsula trasera suelta al rover y su mochila cohete. Se encienden los ocho motores de frenado, de 400 a 3 100 N cada uno.",
  "divert": "La etapa de descenso se aleja en picado y realiza una maniobra de 300 m para apartarse de la cápsula trasera y del paracaídas, que derivan (su caída aquí es ilustrativa). Frena hasta 0.75 m/s.",
  "skycrane": "412.9 s, 05:17:38.6 UTC: a unos 20 m de altura el rover suelta la etapa, y cuatro de sus ocho motores se apagan. La etapa lo baja con un cable de 7.6 m formado por tres cuerdas; las ruedas se despliegan.",
  "touchdown": "431.6 s, 05:17:57.3 UTC: contacto con el suelo, a unos 0.75 m/s, en el cráter Gale, a 2.4 km del centro de la elipse objetivo. Siete minutos y once segundos desde la entrada en la atmósfera.",
  "cut": "El rover espera dos segundos, detectando su peso en las ruedas, y después dispara los explosivos que cortan las cuerdas. La etapa acelera.",
  "flyaway": "La etapa se aleja para estrellarse unos 650 m más allá, para no caer sobre el rover (su trayectoria aquí es ilustrativa).",
  "earth": "La señal tardó 13 min 48 s en llegar a la Tierra: 05:31:45.4 UTC, las 22:31 en Pasadena. «¡Contacto confirmado. Estamos a salvo en Marte!» (Allen Chen, JPL).",
  "pathEdl": "los tiempos, alturas y velocidades publicados de los sucesos, unidos por una masa puntual ajustada a ellos; el rumbo de la brújula es nuestro",
  "pathDescent": "las velocidades y tiempos publicados, los últimos 135 m de la etapa y la grúa celeste unidos entre ellos; la caída de la etapa es ilustrativa",
  "pathBackshell": "nuestro: la cápsula trasera y su paracaídas derivan y caen; no hay trayectoria suya publicada en lo que se leyó",
  "pathRover": "los tiempos del JPL y los 20 m y 0.75 m/s de la NASA, con el cable desenrollándose durante los 18.7 s entre ambos",
  "srcJpl": "JPL, «Timeline of Major Mission Events During Curiosity's Landing» (los tiempos de entrada, paracaídas, escudo térmico, separación del rover y contacto con el suelo)",
  "srcKit": "NASA, Mars Science Laboratory Landing press kit, julio de 2012 (entrada a 131 km y 5.9 km/s, alturas y velocidades del paracaídas, el escudo y la cápsula trasera; dominio público)",
  "srcPowered": "Sell y otros, «Powered Flight Design and Reconstructed Performance Summary for the Mars Science Laboratory Mission», AAS 13-424 (la maniobra de 300 m)",
  "srcWiki": "Mars Science Laboratory, Wikipedia (el paracaídas, el cable, los motores y la caída de la etapa)"
};
COPY.momentStories["new-horizons-pluto"] = {
  "title": "New Horizons en Plutón",
  "blurb": "14 de julio de 2015: la primera visita a Plutón, desde seis horas antes hasta el paso a 13.8 km/s, según la trayectoria del propio JPL: Plutón y Caronte como discos, la media luna detrás.",
  "chApproach": "La aproximación",
  "chClosest": "Máxima proximidad",
  "chAway": "Mirando atrás",
  "chCharon": "Caronte",
  "ready": "05:48 UTC, seis horas antes: a 300 000 km de Plutón, tras más de nueve años y 3 000 millones de millas (NASA). Plutón y Caronte aún son puntos. El reloj cuenta segundos desde la máxima proximidad según la trayectoria Horizons del JPL, 11:48:29 UT.",
  "approach": "Plutón mide unos 2 380 km de diámetro y Caronte unos 1 210 km; se orbitan cada 6.4 días. En esta reproducción Caronte está sobre la longitud 0 del ecuador de Plutón, a 19 591 km, que es donde ambos mantienen la misma cara vuelta el uno hacia el otro (nuestro dibujo).",
  "last": "La nave va por su cuenta: durante buena parte del día apunta sus instrumentos a Plutón y no tiene contacto con el control de la misión (NASA). Está iluminada desde el lado del Sol y se dirige a la línea donde termina el día en Plutón.",
  "closest": "Máxima proximidad a Plutón: 12 490 km sobre la superficie, a 13.78 km/s según la trayectoria del JPL a las 11:48:29 UT. El horario de la NASA indica sobre las 7:49 EDT, 11:49:57 UTC, a 12 500 km de altura y 30 800 mph; los 88 s de diferencia entre ambos relojes no se concilian aquí.",
  "pluto": "La nave sobrevuela ahora el lado nocturno de Plutón: cruzó la línea entre día y noche hace unos cinco minutos y mira hacia el planeta iluminado. Con la luz detrás, la neblina de Plutón brillaría (no dibujada: solo se dibuja el borde del planeta).",
  "away": "Detrás, Plutón es una media luna que se hace más delgada a medida que la nave se aleja. La Tierra está a 4.77 millones de millones de km, es decir, a 4 horas 25 minutos por radio (nuestra suma a partir de la posición de los planetas).",
  "charon": "Unos 14 minutos después de Plutón, Caronte: a menos de 28 860 km (NASA). En esta reproducción está más cerca a las 12:02:36 UT, es decir, el segundo de Plutón del JPL más 14 min 7 s; Wikipedia indica las 12:02:22.",
  "clock": "Lo que la nave ve ahora llega a la Tierra 4 horas 25 minutos tarde, y una respuesta tardaría otro tanto en volver: no se podría dirigir la nave desde tierra.",
  "home": "Hacia las 00:53 UTC del 15 de julio (las 20:53 EDT del día 14) llegó la señal de «llamada a casa»: New Horizons había sobrevivido al paso y estaba bien (revista Astronomy, a partir de la NASA).",
  "pathFlyby": "La trayectoria de la nave alrededor de Plutón según Horizons del JPL, tal como la tiene el archivo propio de este sitio; su actitud se dibuja con la nariz hacia delante, y es nuestra",
  "srcTimetable": "El calendario del encuentro del 14 de julio de 2015, tal como lo imprimió la NASA, «Pluto's time to shine just hours away» (la máxima proximidad, 30 800 mph, Caronte 14 minutos después)",
  "srcHorizons": "JPL Horizons, nave -98 alrededor de Plutón (la trayectoria: la tasa de variación de distancia cambia de signo entre las 11:48 y las 11:49 UT), y el archivo de este sitio",
  "srcWiki": "New Horizons, Wikipedia (máxima proximidad de Caronte, 12:02:22 UTC)",
  "srcPhone": "«Phoning home from Pluto», revista Astronomy (la señal de las 20:53 EDT)"
};
Object.assign(COPY, {
  "deepCarina": {
    "card": {
      "carina": "Su luz procede de la fotografía de ESO; su forma se reconstruye siguiendo a Smith y otros (2000) y a Smith y Brooks (2008): una cavidad de dos lóbulos soplada por sus cúmulos, con su pared luminosa detrás de Eta Carinae y el oscuro carril de polvo en forma de V delante. Aún no revisado por un astrónomo."
    },
    "rows": {
      "dso-carina-nebula": [
        [
          "Su forma en profundidad",
          "Reconstruida. A la mayor escala, la nebulosa es una cavidad de dos lóbulos de unos 40 parsecs de ancho, a lo largo de un eje perpendicular al plano de la Vía Láctea. El brillo se dibuja en la pared lejana de la cavidad; la profundidad de cada lóbulo no se ha medido."
        ],
        [
          "Delante de ella",
          "El oscuro carril en forma de V es polvo y gas molecular delante del gas luminoso, tal como se observa. Cuánto está delante no se mide: se dibuja a 20 años luz de los cúmulos."
        ],
        [
          "Sus estrellas",
          "Eta Carinae y catorce de sus estrellas calientes más brillantes, en sus posiciones medidas; sus profundidades no se miden, así que están en un mismo plano. Los cúmulos Trumpler 14 y 16 son una muestra sembrada de sus estrellas."
        ],
        [
          "Revisión",
          "Este modelo aún no ha sido revisado por un astrónomo."
        ]
      ]
    },
    "how": "Las imágenes infrarrojas de toda la nebulosa muestran una sola estructura: una burbuja con dos lóbulos expulsados fuera del plano de la Vía Láctea por los cúmulos de su cintura (Smith y otros, 2000). Eta Carinae está dentro: su luz se refleja a lo largo del Keyhole, y el polvo que la rodea oculta el gas luminoso detrás de ella, pero no delante."
  },
  "deepSmc": {
    "card": {
      "smc": "Este modelo se construye a partir de su fotografía y de los recuentos de sus propias estrellas hechos por Gaia, con la profundidad a lo largo de nuestra línea de visión que se mide para sus Cefeidas pulsantes y sus gigantes rojas viejas (Ripepi y otros, 2017; Scowcroft y otros, 2016; Tatton y otros, 2021). Aún no revisado por un astrónomo."
    },
    "rows": {
      "dso-smc": [
        [
          "Su forma en profundidad",
          "No es un disco plano: sus estrellas jóvenes se extienden más de 25 000 parsecs a lo largo de nuestra línea de visión, con el extremo nororiental más cercano a nosotros, y sus estrellas viejas se sitúan cerca de un plano inclinado unos 40°. Medido como tendencias; la profundidad de cada estrella dibujada es un modelo, nunca una medición."
        ],
        [
          "A su alrededor",
          "El Puente y la Corriente Magallánicos: gas de hidrógeno arrancado de las Nubes, cartografiado por su brillo de radio (HI4PI). Ningún ojo ni cámara lo ve, así que se dibuja tenue y en color falso. Dónde se encuentra a lo largo de nuestra línea de visión es un modelo: solo su extremo en las Nubes está anclado."
        ],
        [
          "Revisión",
          "Este modelo aún no ha sido revisado por un astrónomo."
        ]
      ]
    },
    "how": "Los astrónomos midieron la distancia de cientos de sus Cefeidas, estrellas cuyas pulsaciones revelan lo brillantes que son. Se alinean en una franja de más de 25 000 parsecs de largo que apunta casi hacia nosotros, con el extremo nororiental más cercano: la Nube Pequeña está siendo desgarrada por la Grande (Ripepi y otros, 2017)."
  },
  "moonCard": {
    "lead": "{name} es una luna de {planet}",
    "leadBackwards": "{name} es una luna de {planet}, que gira en sentido contrario al del propio recorrido de {planet} alrededor del Sol (retrógrada)",
    "leadFar": "{name} es una luna de {parent}",
    "leadFarKnown": "{name} es una luna de {parent}, descubierta en {year}",
    "leadAsteroid": "{name} es una luna del asteroide {parent}",
    "leadAsteroidKnown": "{name} es una luna del asteroide {parent}, descubierta en {year}",
    "leadFarWorld": "{name} es una luna del mundo lejano {parent}",
    "across": "unos {n} km de diámetro",
    "acrossRange": "unos {lo} a {hi} km de diámetro",
    "acrossAtMost": "menos de {n} km de diámetro",
    "lap": "que tarda {n} en dar una vuelta",
    "lapDays": "{n} días",
    "lapYears": "{n} años",
    "lapHours": "{n} horas",
    "distance": "{n} km del centro de {planet} de media",
    "found": "descubierta en {year}",
    "size": "su tamaño no está medido",
    "clsIllustrative": "órbita según la efemérides del JPL, la posición en ella es ilustrativa",
    "rows": {
      "orbits": "Gira alrededor",
      "lap": "Una vuelta",
      "mean": "Distancia media al centro de {planet}",
      "shape": "Forma de la órbita",
      "across": "Diámetro",
      "found": "Descubierta",
      "designation": "Nombre provisional",
      "place": "Su posición en la órbita",
      "moonOf": "Luna de",
      "separation": "Distancia media a su cuerpo madre",
      "reported": "Comunicada por",
      "lapKnown": "Una vuelta, según el informe"
    },
    "values": {
      "km": "{n} km",
      "days": "{n} días",
      "years": "{n} años",
      "hours": "{n} horas",
      "shapeNear": "casi un círculo (excentricidad {e})",
      "shape": "una elipse (excentricidad {e})",
      "shapeLong": "una elipse alargada (excentricidad {e})",
      "acrossMeasured": "{n} km",
      "acrossRange": "de {lo} a {hi} km",
      "acrossAtMost": "menos de {n} km",
      "acrossNone": "no medido",
      "foundBy": "{year}, por {by}",
      "foundYear": "{year}",
      "placeGood": "se mantuvo a menos de {deg}° de la del JPL en las {n} lunas de su tipo que se compararon, diez y veintidós meses después de {epoch}",
      "placeLost": "no se conoce: las lunas de su tipo estaban hasta {deg}° de la posición del JPL dentro del año siguiente a {epoch}",
      "placeUnchecked": "no se conoce: el JPL no tiene ahora una posición para ella",
      "sameAsParent": "dibujada en su cuerpo madre: el JPL no tiene órbita alrededor de ella",
      "backwards": "en contra del recorrido del propio planeta alrededor del Sol (retrógrada)",
      "forwards": "a favor del recorrido del propio planeta alrededor del Sol"
    },
    "orbitKnown": "la órbita es la del JPL para {epoch}, según la efeméride de satélites, y la luna avanza por ella con el periodo medio del JPL; las lunas de este tipo (una vuelta de 100 días o más, una órbita que el Sol apenas curva) se compararon con el JPL el {days}, {n} de ellas, y ninguna estaba a más de {deg}° de donde la pone el JPL",
    "orbitKnownLost": "la órbita es la del JPL para {epoch}, según la efeméride de satélites, y es real; avanzando por ella con el periodo medio del JPL, las lunas de este tipo (una vuelta rápida, o una órbita que el Sol curva con fuerza) estaban hasta {deg}° de donde las pone el JPL dentro del año siguiente, así que no sabemos dónde está esta luna en su órbita y la marca es ilustrativa",
    "orbitKnownUnchecked": "la órbita es la media del JPL para {epoch}, porque el JPL no tiene una posición para esta luna el 1 de enero de 2026, y la luna avanza por ella con el periodo medio del JPL; no se pudo comprobar nada, así que su lugar en la órbita es ilustrativo",
    "orbitFar": "el tamaño, la forma y la vuelta de la órbita proceden del artículo citado abajo; su inclinación y el lugar de la luna en ella no los conocemos, así que el anillo se dibuja plano en la eclíptica y la marca es ilustrativa",
    "orbitFarTilted": "el tamaño, la forma, la vuelta y la inclinación de la órbita proceden del artículo citado abajo; el lugar de la luna en ella no lo conocemos, así que la marca es ilustrativa",
    "orbitFull": "la órbita y el lugar de la luna en ella proceden del artículo citado abajo, fechados el {epoch}; cuanto más lejos esté el reloj de ese día, menos fiable es el lugar",
    "atParent": "el JPL no tiene órbita para ella alrededor de {parent}: se dibuja en la posición de {parent}, y su distancia a {parent} no se dibuja",
    "drawn": "dibujada como un punto en su órbita: nadie ha fotografiado su forma, así que no se dibuja ninguna",
    "drawnBig": "dibujada como un punto en su órbita: su tamaño está medido pero su forma no, así que no se dibuja ninguna",
    "candidate": "{name} es un objeto grande más allá de Neptuno que podría ser un planeta enano; la UAI aún no lo ha decidido",
    "candidateWhy": "Tamaño: {src}.",
    "sourceMoons": "NASA/JPL Solar System Dynamics, elementos medios de los satélites planetarios y circunstancias de su descubrimiento (ssd.jpl.nasa.gov/sats), consultado el {read}; la órbita del {epoch} según JPL Horizons",
    "sourceCompanion": "NASA/JPL Small-Body Database, satélites de {parent} (ssd-api.jpl.nasa.gov/sbdb.api), consultado el {read}",
    "sourceFar": "{ref}; consultado a través del artículo de Wikipedia sobre {name} (CC BY-SA 4.0) el {read}",
    "sourceBody": "NASA/JPL Small-Body Database, {name} (órbita resuelta {solution}), consultado el {read}",
    "layerMoons": "Todas las lunas de Júpiter, Saturno, Urano, Neptuno y Plutón de las que el mapa no tenía registro, cada una en su órbita el 1 de enero de 2026.",
    "layerCompanions": "Las lunas de los asteroides y de los mundos lejanos, entre ellas las de los planetas enanos, y los objetos grandes más allá de Neptuno que podrían ser planetas enanos."
  },
  "deepNebulae": {
    "card": {
      "m8": "Su luz es la de su fotografía (ESO); su forma se reconstruye: gas luminoso en la cara cercana de su nube oscura, el Reloj de Arena alrededor de Herschel 36, el carril oscuro delante y el cúmulo NGC 6530 frente a ella (siguiendo a Tothill y otros, 2008). Aún no revisado por un astrónomo.",
      "m20": "Su luz es la de su fotografía (Observatorio Rubin); su forma se reconstruye: una joven burbuja de gas luminoso alrededor de su estrella O, cortada por tres carriles oscuros delante, en la luz azul que sus estrellas dispersan del polvo que la rodea (siguiendo a Lefloch y Cernicharo, 2000). Aún no revisado por un astrónomo.",
      "m16": "Su luz es la de su fotografía (ESO); su forma se reconstruye: la cavidad que el cúmulo NGC 6611 ha excavado en su nube, su pared lejana luminosa, y los Pilares de la Creación en primer plano con sus puntas hacia el cúmulo (siguiendo a Hester y otros, 1996, y a McLeod y otros, 2015). Aún no revisado por un astrónomo.",
      "m17": "Su luz es la de su fotografía (ESO); su forma se reconstruye: gas luminoso en el borde de una nube oscura gigante, su barra brillante es un frente visto casi de canto (siguiendo a Pellegrini y otros, 2007). Aún no revisado por un astrónomo.",
      "rosette": "Su luz es la de su fotografía (NOIRLab); su forma se reconstruye: un anillo grueso de gas luminoso alrededor de la cavidad que los vientos del cúmulo NGC 2244 han excavado en una nube fina, en forma de lámina (siguiendo a Wareing y otros, 2018). Aún no revisado por un astrónomo.",
      "california": "Su luz es la de su fotografía (NOIRLab); su forma en profundidad no está medida: se dibuja como una lámina larga y poco profunda de hidrógeno iluminada por Xi Persei. Aún no revisado por un astrónomo.",
      "north-america": "Su luz es la de su fotografía (NOIRLab); su forma se reconstruye: una región de gas luminoso alrededor de la Estrella Bajamar, que la nube oscura LDN 935 situada delante divide en la Norteamérica y el Pelícano (siguiendo a Kuhn y Hillenbrand, 2020). Aún no revisado por un astrónomo.",
      "cats-paw": "Su luz es la de su fotografía (ESO); su forma se reconstruye: burbujas de gas luminoso soplando a lo largo de un filamento oscuro de unos 50 parsecs, las almohadillas de la pata (siguiendo a Arzoumanian y otros, 2022). Aún no revisado por un astrónomo."
    },
    "rows": {
      "dso-m8": [
        [
          "Su forma en profundidad",
          "Reconstruida. El gas luminoso está en la cara cercana de su nube oscura, más profundo alrededor del Reloj de Arena; la profundidad no se ha medido."
        ],
        [
          "Delante de ella",
          "El oscuro carril que le da nombre y los pequeños glóbulos oscuros son polvo delante del resplandor; cuánto está delante no se mide. El cúmulo NGC 6530 es una muestra sembrada de sus estrellas."
        ],
        [
          "Su luz",
          "Medida: la luz de cada punto es la de su fotografía, con las estrellas retiradas (las brillantes se dibujan como estrellas). Desde nuestro lado el modelo muestra exactamente esa luz; girado, la misma luz se sitúa sobre las paredes reconstruidas."
        ],
        [
          "Revisión",
          "Este modelo aún no ha sido revisado por un astrónomo."
        ]
      ],
      "dso-m20": [
        [
          "Su forma en profundidad",
          "Reconstruida. Una burbuja de gas luminoso alrededor de su estrella O; parte de su luz se dibuja en el lado lejano y parte en el cercano; no se ha medido ninguna de las dos profundidades. La luz azul se dibuja sobre la nube que queda detrás."
        ],
        [
          "Delante de ella",
          "Los tres carriles oscuros son polvo visto contra el resplandor; cuánto está delante no se mide."
        ],
        [
          "Su luz",
          "Medida: la luz de cada punto es la de su fotografía, con las estrellas retiradas (las brillantes se dibujan como estrellas). Desde nuestro lado el modelo muestra exactamente esa luz; girado, la misma luz se sitúa sobre las paredes reconstruidas."
        ],
        [
          "Revisión",
          "Este modelo aún no ha sido revisado por un astrónomo."
        ]
      ],
      "dso-m16": [
        [
          "Su forma en profundidad",
          "Reconstruida. El resplandor se dibuja en la pared lejana de la cavidad detrás del cúmulo; no se ha medido la profundidad de la cavidad."
        ],
        [
          "Los Pilares",
          "Columnas de polvo y gas cuyas puntas la luz del cúmulo va evaporando, tal como se observa. Se dibujan como polvo delante de la pared luminosa; sus profundidades no se miden."
        ],
        [
          "Su luz",
          "Medida: la luz de cada punto es la de su fotografía, con las estrellas retiradas (las brillantes se dibujan como estrellas). Desde nuestro lado el modelo muestra exactamente esa luz; girado, la misma luz se sitúa sobre las paredes reconstruidas."
        ],
        [
          "Revisión",
          "Este modelo aún no ha sido revisado por un astrónomo."
        ]
      ],
      "dso-m17": [
        [
          "Su forma en profundidad",
          "Reconstruida. Gas luminoso en el borde de una nube oscura gigante al oeste; su barra brillante es el punto donde el gas se encuentra con la nube, visto casi de canto, tal como se observa. Las profundidades no se miden."
        ],
        [
          "Sus estrellas",
          "Su cúmulo, NGC 6618, está casi oculto por el polvo: algunas de sus estrellas calientes se dibujan en sus posiciones medidas, y el resto es una muestra sembrada."
        ],
        [
          "Su luz",
          "Medida: la luz de cada punto es la de su fotografía, con las estrellas retiradas (las brillantes se dibujan como estrellas). Desde nuestro lado el modelo muestra exactamente esa luz; girado, la misma luz se sitúa sobre las paredes reconstruidas."
        ],
        [
          "Revisión",
          "Este modelo aún no ha sido revisado por un astrónomo."
        ]
      ],
      "dso-rosette-nebula": [
        [
          "Su forma en profundidad",
          "Reconstruida. Un anillo grueso alrededor de una cavidad excavada por los vientos de su cúmulo en una nube fina, en forma de lámina; parte de su luz se dibuja en la cara lejana del anillo y parte en la cercana. No se ha medido ninguna de las dos profundidades."
        ],
        [
          "Sus estrellas",
          "Las estrellas calientes del cúmulo NGC 2244 en sus posiciones medidas, y el resto es una muestra sembrada; sus profundidades no se miden."
        ],
        [
          "Su luz",
          "Medida: la luz de cada punto es la de su fotografía, con las estrellas retiradas (las brillantes se dibujan como estrellas). Desde nuestro lado el modelo muestra exactamente esa luz; girado, la misma luz se sitúa sobre las paredes reconstruidas."
        ],
        [
          "Revisión",
          "Este modelo aún no ha sido revisado por un astrónomo."
        ]
      ],
      "dso-california-nebula": [
        [
          "Su forma en profundidad",
          "No medida. Se dibuja como una lámina larga y poco profunda de hidrógeno luminoso cuyo relieve sigue su brillo: una ilustración de su profundidad, no una medición."
        ],
        [
          "Su estrella",
          "Xi Persei, la estrella caliente que la hace brillar, en su posición medida."
        ],
        [
          "Su luz",
          "Medida: la luz de cada punto es la de su fotografía, con las estrellas retiradas (las brillantes se dibujan como estrellas). Desde nuestro lado el modelo muestra exactamente esa luz; girado, la misma luz se sitúa sobre las paredes reconstruidas."
        ],
        [
          "Revisión",
          "Este modelo aún no ha sido revisado por un astrónomo."
        ]
      ],
      "dso-north-america-nebula": [
        [
          "Su forma en profundidad",
          "Reconstruida. La Norteamérica y el Pelícano son una sola región de gas luminoso alrededor de la Estrella Bajamar; el resplandor se dibuja en su cara lejana, a una profundidad no medida."
        ],
        [
          "Delante de ella",
          "La nube oscura LDN 935 queda delante del resplandor y lo divide en dos en nuestro cielo; cuánto está delante no se mide."
        ],
        [
          "Su luz",
          "Medida: la luz de cada punto es la de su fotografía, con las estrellas retiradas (las brillantes se dibujan como estrellas). Desde nuestro lado el modelo muestra exactamente esa luz; girado, la misma luz se sitúa sobre las paredes reconstruidas."
        ],
        [
          "Revisión",
          "Este modelo aún no ha sido revisado por un astrónomo."
        ]
      ],
      "dso-cats-paw-nebula": [
        [
          "Su forma en profundidad",
          "Reconstruida. Cada almohadilla es una burbuja de gas luminoso a lo largo de un filamento oscuro; sus tamaños están medidos en el cielo, sus profundidades no."
        ],
        [
          "Su luz",
          "Medida: la luz de cada punto es la de su fotografía, con las estrellas retiradas (las brillantes se dibujan como estrellas). Desde nuestro lado el modelo muestra exactamente esa luz; girado, la misma luz se sitúa sobre las paredes reconstruidas."
        ],
        [
          "Revisión",
          "Este modelo aún no ha sido revisado por un astrónomo."
        ]
      ]
    },
    "how": "Una fotografía registra cuánta luz llega de cada punto de una nebulosa, pero no a qué distancia a lo largo de nuestra línea de visión está. Estos modelos conservan la luz de cada nebulosa y la colocan sobre paredes cuya forma sigue lo que los astrónomos han medido: una ampolla, una cavidad, un anillo o burbujas, con el polvo que vieron delante."
  },
  "confidence": {
    "title": "Cómo lo sabemos",
    "onlyMeasured": "Solo medidos",
    "onlyMeasuredTitle": "Mostrar solo los puntos vistos por un instrumento en un momento conocido",
    "all": "Todos",
    "allTitle": "Volver a mostrar todos los puntos",
    "status": "Mostrando {n} de {m} puntos",
    "scope": "Filtra los puntos; el campo de estrellas no cambia.",
    "railNote": "Algunos puntos están ocultos: Cómo lo sabemos"
  },
  "views": {
    "row": "Vistas de llegada",
    "label": "Vistas de este lugar",
    "curatedLabel": "De la hoja",
    "savedLabel": "Guardadas aquí",
    "act": "{act}: {what}",
    "go": "Ir",
    "copy": "Copiar",
    "remove": "Quitar",
    "save": "Guardar esta vista",
    "saveTitle": "Guarda dónde está la cámara, solo en este navegador",
    "saved": "Vista guardada en este navegador.",
    "savedPage": "Se conserva hasta que se cierre esta página.",
    "full": "Hay doce vistas guardadas. Quita primero una.",
    "copied": "Enlace a esta vista copiado.",
    "copyRefused": "No se pudo copiar. El enlace está en la barra de direcciones.",
    "none": "Todavía no hay nada guardado.",
    "goTitle": "Volar hasta allí y situarse donde estaba encuadrado",
    "copyTitle": "Un enlace que abre esta vista",
    "removeTitle": "Olvidar esta vista",
    "pose": "{az}° de giro, {pol}° desde el polo, {km} km",
    "away": "a {km} km",
    "curated": {
      "above": "Desde encima del plano",
      "inPlane": "En el plano"
    },
    "aboveTitle": "Desde encima del plano de los planetas: mirando hacia abajo, al lado norte del Sistema Solar",
    "inPlaneTitle": "En el plano de los planetas: a la altura de sus órbitas, de perfil"
  },
  "presets": {
    "row": "Ajustes de foto",
    "label": "Ajustes de foto",
    "go": "Abrir",
    "science": "Encuadre científico",
    "scienceNote": "Aspecto medido, con pie de foto",
    "cinematic": "Encuadre cinematográfico",
    "cinematicNote": "Amplio, objetivo largo, obturación lenta",
    "telescope": "Vista de telescopio",
    "telescopeNote": "Objetivo más estrecho, cuadrado",
    "card": "Ficha del objeto",
    "cardNote": "Vertical, etiqueta en la imagen guardada",
    "title": "{name}: {note}"
  }
});
// internal #442: end
// ds2: begin -- the words of the Homunculus Nebula and Cassiopeia A (copy/en.deepdata.js), machine-drafted
Object.assign(COPY, {
  "deepHomunculus": {
    "card": {
      "homunculus": "Su forma es un modelo 3D publicado, construido a partir de la velocidad medida de cada parte de la nebulosa (Steffen y otros, 2014), girado y escalado con las medidas de Smith (2006). Su brillo y su moteado son ilustrativos. Modelo: Centro de Vuelos Espaciales Goddard de la NASA/Ed Campion y UNAM/W. Steffen, a través de ESO. Aún no revisado por un astrónomo."
    },
    "rows": {
      "dso-homunculus-nebula": [
        [
          "Su forma",
          "Medida. Un modelo 3D construido con el corrimiento Doppler de su gas de hidrógeno, leído a lo largo de 92 franjas de la nebulosa con el Very Large Telescope de ESO (Steffen y otros, 2014). El hueco de cada polo, el surco que lo rodea y los dos bultos cerca de la cintura están en los datos."
        ],
        [
          "Su inclinación y su tamaño",
          "Medidos. El lóbulo lejano apunta al noroeste, a 41° de nuestra línea de visión; el cercano apunta hacia nosotros en la misma medida. En 2005 cada polo estaba a 21 690 veces la distancia Tierra–Sol de la estrella (Smith, 2006)."
        ],
        [
          "Crece",
          "Cada parte ha salido disparada en línea recta a su propia velocidad desde la erupción de la década de 1840, así que su tamaño sigue la fecha del reloj. Antes de la erupción no se dibuja."
        ],
        [
          "Su superficie",
          "Ilustrativa. El brillo y el moteado representan polvo iluminado desde dentro por la estrella; el modelo solo contiene la forma. El aspecto Medido quita el moteado."
        ],
        [
          "Modelo 3D",
          "Centro de Vuelos Espaciales Goddard de la NASA/Ed Campion y UNAM/W. Steffen, a través de ESO (CC BY 4.0). No se movió ningún punto."
        ],
        [
          "Revisión",
          "Este dibujo aún no ha sido revisado por un astrónomo."
        ]
      ]
    },
    "how": "El gas que viene hacia nosotros desplaza su luz al azul y el que se aleja, al rojo, y el Homúnculo se expande de forma pareja desde la década de 1840, así que la velocidad de un punto a lo largo de nuestra línea también dice cuánto está por delante de la estrella o por detrás. Los astrónomos leyeron la velocidad de su hidrógeno a lo largo de 92 franjas de la nebulosa y construyeron su forma a partir de eso (Steffen y otros, 2014)."
  },
  "deepSn1987a": {
    "card": {
      "sn1987a": "Los anillos se dibujan con los tamaños e inclinaciones que los astrónomos midieron a partir de los ecos de luz de la explosión y del movimiento de los propios anillos (Sugerman y otros, 2005; Panagia, 2003; Tziamtzis y otros, 2011). Los puntos que los marcan y los colores son ilustrativos. Aún no revisado por un astrónomo."
    },
    "rows": {
      "dso-sn-1987a": [
        [
          "Anillo ecuatorial",
          "Medido. Unos 0.8 segundos de arco de radio, que a 51.4 miles de pársecs son unos dos tercios de año luz, inclinado 43° respecto a la vista de frente, con su borde norte más cerca de nosotros (Panagia, 2003; Sugerman y otros, 2005)."
        ],
        [
          "Anillos exteriores",
          "Medido. Dos anillos mayores, de unos 1.4 y 1.6 años luz de radio, uno a cada lado del plano de la estrella, inclinados unos 45° y 38° (Sugerman y otros, 2005; Tziamtzis y otros, 2011). El del sur no es exactamente una elipse."
        ],
        [
          "A qué distancia",
          "El retraso del brillo del anillo interior tras la explosión da su tamaño real; su tamaño en el cielo da entonces la distancia a la supernova: 51.4 ± 1.2 miles de pársecs (Panagia, 2003)."
        ],
        [
          "No se dibuja",
          "Los nudos brillantes del anillo, los restos en su interior, las nebulosas mayores más lejos y el lento crecimiento del anillo (unos 10 km/s)."
        ],
        [
          "Puntos y colores",
          "Ilustrativo. Cada anillo se dibuja como una elipse plana de puntos; los colores cálido y azul pálido solo distinguen los anillos."
        ],
        [
          "Revisión",
          "Este dibujo todavía no ha sido revisado por un astrónomo."
        ]
      ]
    },
    "how": "El destello de la explosión iluminó los anillos, y su brillo nos llegó más tarde desde el lado lejano del anillo que desde el cercano. Ese retraso da el tamaño real del anillo, y el tamaño que ocupa en el cielo da la distancia. Los anillos exteriores se sitúan a partir de ecos del destello en el gas cercano (Sugerman y otros, 2005)."
  },
  "deepCasA": {
    "card": {
      "casa": "Cada punto es un lugar donde se midió ese gas: su velocidad hacia nosotros o alejándose da su profundidad (DeLaney y otros, 2010). Los colores son una leyenda, no lo que vería un ojo. Modelo: NASA/CXC/MIT/T. Delaney y otros. Aún no revisado por un astrónomo."
    },
    "rows": {
      "dso-cassiopeia-a": [
        [
          "Verde",
          "Hierro, visto en rayos X por el telescopio Chandra. Lugares medidos."
        ],
        [
          "Amarillo",
          "Argón y silicio, vistos en rayos X y en luz infrarroja, con los dos chorros y los nudos exteriores vistos en luz visible. Lugares medidos."
        ],
        [
          "Rojo",
          "Silicio frío en el centro, visto en luz infrarroja por el telescopio Spitzer: restos que la onda de choque interior aún no ha calentado. Lugares medidos."
        ],
        [
          "Cáscara azul",
          "La onda expansiva exterior, a 153 segundos de arco del centro. Modelada: una esfera lisa del tamaño medido, en lugar de los filamentos reales, como en el propio modelo de Chandra."
        ],
        [
          "Punto blanco",
          "La estrella de neutrones que dejó la explosión. Su lugar en el cielo está medido; su profundidad, no."
        ],
        [
          "Cómo se conoce su profundidad",
          "Los restos han salido en línea recta desde un punto desde la explosión, así que el gas que se mueve hacia nosotros está delante de ese punto y el que se aleja, detrás: cada 1 000 km/s son 22 segundos de arco de profundidad."
        ],
        [
          "Crece",
          "En el reloj, cada parte a su propio ritmo medido: 0.3 % al año los restos libres, 0.2 % el gas de rayos X frenado, unos 4 900 km/s la onda expansiva. Antes de 1671 no se dibuja."
        ],
        [
          "Brillo",
          "No está en el modelo. Cada punto de un color es igual de brillante, y su tamaño es la nitidez de los datos, no el tamaño de un grumo."
        ],
        [
          "Modelo 3D",
          "NASA/CXC/MIT/T. Delaney y otros, a partir de los archivos del Centro de Rayos X Chandra. Reducido a 24 219 puntos."
        ],
        [
          "Revisión",
          "Este dibujo aún no ha sido revisado por un astrónomo."
        ]
      ]
    },
    "how": "Cada elemento químico brilla en sus propios colores, y el gas que se acerca o se aleja los desplaza, así que un telescopio que descompone la luz averigua a qué velocidad se mueve a lo largo de nuestra línea cada mancha de hierro, silicio o argón. Como todo salió de un punto hace unos 350 años, esa velocidad es también una distancia por delante o por detrás de ese punto: los rayos X de Chandra y la luz infrarroja de Spitzer dieron juntos el primer mapa 3D de una estrella que explotó (DeLaney y otros, 2010)."
  }
});
// ds2: end
// ds3: begin -- the words of the Vela pulsar wind nebula and the Cat's Eye (copy/en.deepdata.js), machine-drafted
Object.assign(COPY, {
  "deepVela": {
    "card": {
      "vela": "Dos anillos de luz de rayos X y un par de chorros, dibujados con la geometría ajustada a la imagen de Chandra (Ng y Romani, 2004 y 2008). La longitud de los chorros y qué extremo del eje está más cerca son un modelo; el color es ilustrativo. Aún no revisado por un astrónomo."
    },
    "rows": {
      "dso-vela-pulsar-wind-nebula": [
        [
          "Los dos anillos",
          "Medidos. Ajustados a la imagen de rayos X de Chandra: cada anillo de 21.25 segundos de arco de radio, el eje de giro inclinado 63.6° respecto a nuestra línea de visión y en el ángulo de posición 130.6° del cielo, con los anillos a 11.61 segundos de arco entre sí tal como los vemos (Ng y Romani, 2004, 2008)."
        ],
        [
          "Por qué un lado brilla más",
          "Medido. El flujo a lo largo de cada anillo va a 0.44 de la velocidad de la luz, lo que ilumina el lado que viene hacia la cámara; el patrón cambia al girar la vista."
        ],
        [
          "Los chorros",
          "Su velocidad está medida (0.45 de la de la luz). Su longitud y su brillo son un modelo: el chorro real se curva y cambia de un año a otro."
        ],
        [
          "Qué extremo está cerca",
          "Modelado. Los artículos no dicen qué extremo del eje apunta hacia nosotros."
        ],
        [
          "Color",
          "Ilustrativo. Los rayos X no son luz que vea un ojo; se dibujan en azul violeta."
        ],
        [
          "Revisión",
          "Este dibujo aún no ha sido revisado por un astrónomo."
        ]
      ]
    }
  },
  "deepCatsEye": {
    "card": {
      "catseye": "Sus partes, ángulos y velocidades vienen de un modelo 3D publicado (Clairmont, Steffen y Koning, 2022); los tamaños se leen en la imagen de Hubble. Los colores son ilustrativos. Aún no revisado por un astrónomo."
    },
    "rows": {
      "dso-cats-eye-nebula": [
        [
          "Sus partes",
          "Medidas. Una cáscara interior en forma de huevo dentro de una cáscara exterior de dos lóbulos redondos, un anillo en la cintura, dos grumos en el eje y dos chorros: un modelo ajustado a la imagen de Hubble y a cinco mapas de la velocidad del gas (Clairmont y otros, 2022)."
        ],
        [
          "Los dos anillos parciales",
          "Medidos. Cada uno es la base de un cono a 38° del eje, inclinado 17°, abierto en 300° de su vuelta: la huella de un chorro que se bamboleaba y nunca completó un círculo. Dónde queda cada hueco es un modelo."
        ],
        [
          "Velocidades",
          "Medidas. Todo se mueve en línea recta hacia fuera: la cáscara exterior a 25–33.5 km/s, el anillo de la cintura a 24, los grumos a 44, los chorros a 72. La edad del modelo es de 2 136 años, a 4 272 años luz (Gaia)."
        ],
        [
          "Tamaños y eje",
          "Leídos en la imagen de Hubble por Space Radar, con una precisión de un décimo: el artículo muestra su modelo en imágenes, no en una tabla."
        ],
        [
          "Inclinación",
          "Modelada. El artículo solo dice que el eje está algo inclinado; se dibuja a 80° de nuestra línea de visión, con el extremo norte hacia nosotros."
        ],
        [
          "Color",
          "Ilustrativo. El falso color de Hubble, que el modelo no tiene. El aspecto Medido lo muestra en gris."
        ],
        [
          "Revisión",
          "Este dibujo aún no ha sido revisado por un astrónomo."
        ]
      ]
    }
  },
  "deepV838": {
    "card": {
      "v838": "La luz de la erupción de 2002 de la estrella, dispersada por el polvo que la rodea y dibujada sobre la superficie que describen los artículos sobre ecos de luz (Sparks y otros, 2008; Bond y otros, 2003). El polvo es modelado; los colores son ilustrativos. Aún no revisado por un astrónomo."
    },
    "rows": {
      "dso-v838-monocerotis": [
        [
          "El eco",
          "Física. El polvo que se ilumina ahora está sobre un paraboloide alrededor de la estrella: su distancia a la estrella menos su distancia hacia nosotros a lo largo de la visual es la velocidad de la luz por el tiempo transcurrido desde que la erupción nos alcanzó (Sparks y otros, 2008). Los anillos parecen crecer más rápido que la luz porque lo que se mueve es esa superficie, no el polvo (Bond y otros, 2003)."
        ],
        [
          "El tiempo",
          "Medido. La erupción empezó a principios de enero de 2002; se cuenta desde su fecha media, el 9 de marzo de 2002, y la curva de luz abarcó desde 36 días antes hasta 61 después (Sparks y otros, 2008). En el reloj el eco crece desde entonces; antes no hay ninguno, y después de mediados de 2008 se queda fijo, porque el polvo modelado termina ahí."
        ],
        [
          "La distancia",
          "Medido. 6.1 ± 0.6 kiloparsecs, unos 19 900 años luz, a partir del anillo de luz polarizada que forma el eco (Sparks y otros, 2008). La duda principal es sistemática."
        ],
        [
          "El polvo",
          "Modelado. Los artículos dicen que el polvo es grumoso y no dan la profundidad de ninguna parte. Se dibuja como siete capas de grumos alrededor de un centro vacío de 0.15 parsecs (medido), hasta 2 parsecs, el polvo más lejano visto (Bond y otros, 2003). Dónde se ilumina un anillo y con qué brillo es modelado; que un anillo de ese tamaño se ilumine en esa fecha es física."
        ],
        [
          "Color y brillo",
          "Ilustrativo. La luz temprana era más azul que la tardía (Sparks y otros, 2008); aquí va del azul al rojo, y el brillo es una simple ventana."
        ],
        [
          "Las imágenes de Hubble",
          "No se incluyen: están en ESA/Hubble, heic0304a (NASA, ESA y H. E. Bond (STScI), marzo de 2003) y heic0503a (NASA, ESA y el Hubble Heritage Team (AURA/STScI), febrero de 2005), CC BY 4.0."
        ],
        [
          "Revisión",
          "Este dibujo aún no ha sido revisado por un astrónomo."
        ]
      ]
    }
  }
});
// ds3: end
// A constellation seen from the side (ui/figureside.js, copy/en.side.js): begin
COPY.figureSide = {
  "open": "Verla de lado",
  "openTitle": "Deja el Sol y mira cómo se deshace {name}",
  "searchRow": "{name}, de lado",
  "searchSub": "Deja el Sol y mira cómo se deshace la figura",
  "title": "{name}, de lado",
  "loading": "Cargando las distancias de las estrellas…",
  "lede": "Desde el Sol estas estrellas forman una figura. Cada una está a su propia distancia, así que de lado la figura se deshace.",
  "angle": "Cuánto girar hacia el lado",
  "where": "{deg}° hacia el lado, a {ly} años luz del Sol",
  "home": "En el Sol: la figura como la vemos",
  "range": "Sus estrellas están entre {near} y {far} años luz.",
  "play": "Salir volando",
  "playTitle": "Deja el Sol y gira hasta verla de lado, en veinte segundos",
  "pause": "Pausa",
  "jump": "Ir al lado",
  "back": "Volver al Sol",
  "another": "Otra figura",
  "honest": "Medido: dónde está cada estrella, por su paralaje (Hipparcos y Gaia, catálogo HYG); las más lejanas son las menos seguras. Tradición: las líneas entre ellas.",
  "unplaced": "{n} de sus esquinas no tienen una estrella con distancia medida: se dibujan a la distancia media de la figura.",
  "close": "Cerrar la vista de lado",
  "unknown": "Aquí no se dibuja ninguna figura de estrellas con ese nombre.",
  "inTrip": "Sal primero del viaje para ver una figura de lado.",
  "failed": "No se cargaron las distancias de las estrellas. Inténtalo de nuevo en un momento.",
  "names": {
    "bigDipper": "El Carro"
  },
  "notes": {
    "bigDipper": "Cinco de sus siete estrellas sí viajan juntas, a unos 80 años luz. Las dos de los extremos, Dubhe y Alkaid, no."
  }
};
// A constellation seen from the side: end

// research train (ops): begin -- machine-translated, agent-reviewed 2026-11-24 (not native-reviewed): forge #558, #561, #562, #563.
// The live operations view (copy/en.ops.js), and the two kinds an Earth event card gains (copy/en.facts.js, en.later.js).
COPY.ops = {
  "label": "Operaciones en directo",
  "tabs": {
    "state": "Cifras",
    "reentry": "Roces",
    "dsn": "Red DSN",
    "events": "Tierra"
  },
  "titles": {
    "state": "El estado del espacio",
    "reentry": "Reentradas y roces",
    "dsn": "Quién habla con quién",
    "events": "Sucesos en la Tierra"
  },
  "loading": "Leyendo nuestra copia…",
  "couldNot": "No se pudo consultar: nuestra copia aún no está.",
  "retry": "Reintentar",
  "asOf": "A {date}",
  "read": "leído {ago}",
  "source": "Fuente: {source}",
  "flyTo": "Volar allí",
  "openCard": "Abrir su ficha",
  "entry": {
    "title": "En directo",
    "state": "El estado del espacio",
    "reentry": "Reentradas y roces",
    "dsn": "La Red del Espacio Profundo ahora",
    "events": "Incendios, tormentas, volcanes, inundaciones"
  },
  "state": {
    "lead": "Lo que hay ahí arriba, contado a partir de catálogos públicos.",
    "live": "En directo",
    "frozen": "Congelado {quarter}",
    "quarter": "T{n} de {year}",
    "heroLabel": "Las tres cifras",
    "labels": {
      "earth_orbit": "Objetos en órbita terrestre",
      "payloads": "Satélites en órbita terrestre",
      "working_payloads": "Satélites que aún funcionan",
      "rocket_bodies": "Etapas de cohete gastadas",
      "debris": "Fragmentos de basura seguidos",
      "starlink": "Satélites Starlink en órbita",
      "owners": "Países y grupos que tienen alguno",
      "launches_year": "Lanzamientos orbitales en {year}",
      "beyond_earth": "Naves más allá de la órbita terrestre",
      "beyond_working": "De ellas, aún en servicio",
      "came_down_30d": "Caídos en los últimos 30 días",
      "people": "Personas en las estaciones espaciales",
      "dsn_now": "Naves que hablan ahora con la DSN"
    },
    "short": {
      "earth_orbit": "objetos en órbita terrestre",
      "people": "personas en las estaciones",
      "launches_year": "lanzamientos orbitales en {year}"
    },
    "ownersHead": "Satélites por propietario",
    "ownersOther": "Todos los demás",
    "sparkHead": "Desde 2016, un punto por trimestre",
    "sparkPayloads": "Satélites en órbita",
    "sparkDebris": "Basura seguida",
    "sparkLaunches": "Lanzamientos por trimestre",
    "howLive": "Contado a partir del catálogo de CelesTrak leído el {date}.",
    "howBack": "Contado hacia atrás hasta el {date} a partir del catálogo de hoy.",
    "peopleSource": "Launch Library 2, The Space Devs",
    "dsnSource": "DSN Now de la NASA",
    "cite": "Citar",
    "citeText": "Space Radar, «El estado del espacio», {quarter}, congelado el {frozen}, spaceradar.ai/state-of-space/ (datos: CelesTrak SATCAT).",
    "copied": "Copiado",
    "pageLink": "La página, con cada trimestre",
    "owners": {
      "US": "Estados Unidos",
      "PRC": "China",
      "CIS": "Rusia y la antigua URSS",
      "UK": "Reino Unido",
      "JPN": "Japón",
      TBD: "Propietario aún sin conocer",
      "FR": "Francia",
      "IND": "India",
      "IT": "Italia",
      "GER": "Alemania",
      "ITSO": "Intelsat",
      "ESA": "Agencia Espacial Europea",
      "CA": "Canadá",
      "SKOR": "Corea del Sur"
    },
    "note": "Un lanzamiento cuenta cuando llegó a órbita. En servicio significa que CelesTrak lo da como operativo."
  },
  "reentry": {
    "recentHead": "Caídos en los últimos 30 días",
    "recentNone": "Nada del catálogo cayó en los últimos 30 días.",
    "recentRow": "{kind}, {owner} · cayó el {date}",
    "lowestHead": "Los más bajos ahora",
    "lowestLead": "Las {n} órbitas completas más bajas de {total} por debajo de {km} km: las próximas en caer.",
    "lowestRow": "de {peri} a {apo} km",
    "noPrediction": "No se da fecha: el catálogo dice cuán bajo, no cuándo. Las ventanas de Space-Track piden una cuenta.",
    "closeHead": "Acercamientos más próximos esta semana",
    "closeLead": "Las predicciones de CelesTrak, la mayor probabilidad primero. No calculamos ninguna.",
    "closeRow": "a {range} m · {speed} km/s",
    "closeWhen": "{date} UTC",
    "closeChance": "1 entre {n}",
    "closeChanceHigh": "más de 1 entre 10",
    "closeNote": "La probabilidad de CelesTrak supone que nadie maniobra. La mayoría de las parejas en servicio son Starlink que pueden apartarse.",
    "closePro": "Con Pro, te avisamos cuando un satélite que sigues tenga un acercamiento previsto.",
    "closeProLink": "Ver Pro",
    "approachNote": "Máximo acercamiento el {when} UTC: a {m} m, según la predicción de CelesTrak SOCRATES.",
    "approachNoteNoRange": "Máximo acercamiento el {when} UTC, según la predicción de CelesTrak SOCRATES.",
    "approachMissing": "NORAD {n} no está en este mapa.",
    "approachNone": "Ninguno de los dos objetos está en este mapa.",
    "approachOld": "Fue hace días; las órbitas han cambiado desde entonces.",
    "approachDrawn": "El mapa dibuja ambos con órbitas públicas, que pueden desviarse varios kilómetros.",
    "approachShadow": "Ambos están en la sombra de la Tierra en este momento.",
    "approachEpoch": "Elementos de NORAD {n}: CelesTrak, {when}.",
    "approachOther": "{name} · NORAD {n}",
    "approachRange": "{m} m",
    "approachBad": "Este mapa no puede leer ese enlace de acercamiento.",
    "filters": {
      "all": "Todos",
      "debris": "Con basura",
      "rocket": "Con una etapa de cohete",
      "working": "Dos en servicio"
    },
    "filterLabel": "Mostrar acercamientos",
    "closeNone": "Ninguno de este tipo en la lista de CelesTrak.",
    "closeCouldNot": "No se pudo consultar: nuestra copia de la lista de CelesTrak aún no está.",
    "kinds": {
      "payload": "Satélite",
      "rocket_body": "Etapa de cohete",
      "debris": "Basura",
      "unknown": "Desconocido"
    },
    "momentHead": "2009: la primera colisión entre dos satélites",
    "moment": "Ver Iridium 33 y Kosmos 2251",
    "momentHint": "Un momento: el choque y las dos nubes a lo largo de los años",
    "sources": "El catálogo: CelesTrak SATCAT, leído el {date}. Acercamientos: CelesTrak SOCRATES Plus, leído el {close}."
  },
  "dsn": {
    "lead": "Qué antena habla con qué nave, según DSN Now de la NASA.",
    "lines": "Líneas en el mapa",
    "linesTitle": "Trazar una línea de cada antena a la nave que escucha",
    "linesNote": "Solo hay línea hacia una nave que el mapa muestra; las líneas necesitan Sondas y telescopios activado.",
    "none": "Ninguna nave está en contacto ahora mismo.",
    "stale": "Los datos tienen {ago}: estos contactos pueden haber terminado.",
    "row": "{dishes} · {dir}",
    "both": "en los dos sentidos",
    "down": "enviando a la Tierra",
    "up": "escuchando a la Tierra",
    "light": "{t} de ida",
    "lightS": "{n} s",
    "lightMin": "{m} min {s} s",
    "lightH": "{h} h {m} min",
    "notDrawn": "no está en este mapa",
    "sites": {
      "gdscc": "Goldstone",
      "mdscc": "Madrid",
      "cdscc": "Canberra"
    },
    "sources": "Red del Espacio Profundo de la NASA, DSN Now, leído {ago}. Un canal no oficial sin condiciones propias."
  },
  "events": {
    "lead": "Sucesos abiertos que sigue la NASA, con su último lugar comunicado.",
    "filterLabel": "Mostrar sucesos",
    "kinds": {
      "all": "Todos",
      "wildfire": "Incendios",
      "storm": "Tormentas",
      "volcano": "Volcanes",
      "flood": "Inundaciones"
    },
    "kindOne": {
      "wildfire": "Incendio",
      "storm": "Tormenta",
      "volcano": "Volcán",
      "flood": "Inundación"
    },
    "row": "{kind} · {date}",
    "none": "Ningún suceso abierto de este tipo en la lista de la NASA.",
    "map": "Con el mapa de {map}",
    "noMap": "Aquí no hay mapa diario de esto",
    "mapOff": "Quitar el mapa",
    "disclaimer": "EONET de la NASA: para mirar, no un registro oficial de dónde ni cuándo.",
    "sources": "NASA EONET, leído {ago}. Mapas: NASA GIBS."
  }
};
COPY.earthEvent.kinds.storm = "Tormenta fuerte";
COPY.earthEvent.kinds.flood = "Inundación";
COPY.templates.earthevent.lead.storm = "{name} es una tormenta fuerte cuyo centro estaba aquí en su último aviso, el {date}";
COPY.templates.earthevent.lead.flood = "{name} es una inundación comunicada aquí, por última vez el {date}";
// research train (ops): end
// The platform bridge (copy/en.js favs, copy/en.later.js account): begin -- machine-drafted, agent-read, not native-reviewed
COPY.favs = {"add": "Añadir a tus favoritos", "remove": "En tus favoritos. Pulsa para quitarlo", "addTrip": "Añadir {name} a tus favoritos", "removeTrip": "{name} está en tus favoritos. Pulsa para quitarlo"};
COPY.account = {"signIn": "Iniciar sesión", "open": "Tu cuenta", "openNamed": "Tu cuenta, {name}"};
// The platform bridge: end

// research train (live): begin -- machine-translated, agent-reviewed 2026-11-24 (not native-reviewed): forge #544, #546, #547, #548.
// A catalogue's day in Coming up (copy/en.js nextList), and the four sections of copy/en.live.js.
COPY.nextList.dataRelease = "{name} se publica el {date}: el día que da la agencia, sin hora";
COPY.nextList.classOf.dataRelease = "El día que da la agencia; no publica ninguna hora";
COPY.nextList.row.dataReleaseTitle = "{name} se publica";
COPY.nextList.row.dataRelease = "{date} · el día de la agencia";
COPY.releaseDay = {
  "chipDays": "{name} · en {n} días",
  "chipTomorrow": "{name} · mañana",
  "chipToday": "{name} · hoy",
  "chipOut": "{name} ya salió",
  "chipLabel": "{name} se publica el {date}. Abre la ficha de {object}",
  "section": "{name}, {date}",
  "inDays": "Sale en {n} días, el {date}, el día que da la agencia. No se ha publicado ninguna hora.",
  "tomorrow": "Sale mañana, {date}, el día que da la agencia. No se ha publicado ninguna hora.",
  "today": "Sale hoy, {date}. La agencia no publica ninguna hora.",
  "out": "Disponible desde el {date}.",
  "hintDays": "en {n} días",
  "hintTomorrow": "mañana",
  "hintToday": "hoy",
  "hintOut": "ya salió",
  "sources": "Fecha y contenido: {publisher}, leído el {date}.",
  "sourceLink": "La página de la agencia",
  "journal": "Léelo en el Diario",
  "dates": {
    "gaia-dr4": {
      "what": "Gaia DR4 es el cuarto catálogo de Gaia de la ESA: 66 meses de mediciones, de julio de 2014 a enero de 2020, de unos 2800 millones de estrellas y otras fuentes. La mayor parte de sus 400 terabytes son las mediciones sueltas que hay detrás de los promedios.",
      "stars": "Ese día no cambia nada en este mapa. Sus 2.5 millones de estrellas en 3D vienen de los catálogos HYG y AT-HYG, cuyas distancias salen sobre todo de Gaia DR3, la publicación anterior a esta.",
      "after": "Después de ese día leeremos los nuevos datos y sus condiciones de uso, y decidiremos qué actualizar, empezando por las distancias y los movimientos de las estrellas. Hasta que eso esté hecho y lo contemos aquí, las estrellas se quedan como están.",
      "where": "Gaia se apagó en marzo de 2025 y la alejaron de L2 hacia una órbita propia alrededor del Sol. Esta ficha muestra dónde está ahora.",
      "publisher": "ESA"
    }
  }
};
COPY.spacePanel = {
  "section": "Clima espacial",
  "hintKp": "Kp {kp}",
  "hintNone": "Índice Kp de NOAA",
  "measuredHead": "Medido",
  "forecastHead": "Pronóstico, próximos tres días",
  "day": "{day}",
  "dayValue": "hasta Kp {kp}",
  "dayWords": "{word}",
  "noForecast": "El archivo de NOAA no trae ningún pronóstico para los próximos días.",
  "kindNote": "Medido es la lectura de NOAA de los últimos periodos de tres horas; los próximos días son su pronóstico, hecho de tres en tres horas, y pueden cambiar.",
  "stormHead": "Qué hace una tormenta",
  "storm": {
    "satellites": "Satélites: desde G2 cambia el frenado del aire en las órbitas bajas y sus trayectorias previstas se desvían; desde G3 los satélites bajos caen más rápido.",
    "navigation": "Navegación: desde G3 la navegación por satélite puede fallar de vez en cuando; con G4 y G5 funciona peor durante horas, incluso días.",
    "radio": "Radio: la onda corta se debilita cerca de los polos desde G2, y con G5 puede desaparecer uno o dos días.",
    "aurora": "Auroras: una tormenta G1 se ve en el extremo norte y el extremo sur; cada nivel la acerca unos 5 grados de latitud magnética al ecuador, hasta unos 40 con G5."
  },
  "aurora": "Mostrar la aurora en el globo",
  "auroraTitle": "La capa de auroras: el pronóstico de NOAA para los próximos 30 a 90 minutos",
  "sources": "Kp: NOAA SWPC, dominio público. Qué hace una tormenta: las escalas de clima espacial de NOAA, leídas el {date}.",
  "scalesLink": "Las escalas de NOAA",
  "none": "No se pudo leer el clima espacial de NOAA en este momento."
};
COPY.issCam = {
  "section": "Cámara en vivo",
  "hint": "Emisión de la NASA",
  "lead": "La NASA emite lo que ven las cámaras de la estación. Solo se carga cuando lo pides, desde YouTube.",
  "watch": "Ver en vivo desde la estación",
  "watchTitle": "Abre el vídeo en vivo de la NASA junto al mapa; se conecta a YouTube",
  "privacy": "Al pulsarlo te conectas a YouTube en su modo de privacidad mejorada; desde ese momento se aplican las condiciones y la política de privacidad de YouTube.",
  "dark": "La imagen suele salir negra, azul o con una imagen de prueba: la estación pasa más de un tercio de casi todas sus órbitas en la sombra de la Tierra, y la señal se corta cuando pierde el contacto con tierra.",
  "sunlit": "Ahora mismo la estación está al sol: si la señal funciona, puede mostrar el lado de día.",
  "shadow": "Ahora mismo la estación está en la sombra de la Tierra: espera una imagen oscura, como mucho luces de ciudades.",
  "title": "En vivo desde la estación",
  "close": "Cerrar la cámara en vivo",
  "frameTitle": "Vídeo en vivo de la NASA desde la Estación Espacial Internacional, en YouTube",
  "loading": "Pidiendo a YouTube la emisión de la NASA…",
  "credit": "Vídeo: NASA, en YouTube. El globo de al lado es nuestro mapa, no la cámara.",
  "onYoutube": "Abrir en YouTube",
  "nasaLive": "NASA Live",
  "checked": "Enlace de la emisión comprobado el {date}."
};
COPY.dayCard = {
  "thisDayKicker": "Un día como hoy · {year}",
  "nearKicker": "{date} {year}",
  "thisDayTitle": "{mission}: {event}",
  "earthKicker": "La Tierra hoy",
  "earthTitleNorth": "El Sol está en el cenit a {deg}° N",
  "earthTitleSouth": "El Sol está en el cenit a {deg}° S",
  "earthLine": "Faltan {n} días para el {season}.",
  "earthLineOne": "El {season} es mañana.",
  "earthLineToday": "El {season} es hoy.",
  "skyKicker": "El cielo hoy",
  "skyTitle": "Luna: {phase}, iluminada al {pct} %",
  "skyMorning": "Antes del amanecer: {list}.",
  "skyEvening": "Después del anochecer: {list}.",
  "skyNoPlanets": "Ningún planeta brillante se libra del resplandor del Sol.",
  "share": "Compartir la ficha de hoy",
  "shareTitle": "Compartir la ficha de hoy: el enlace, el texto y una imagen",
  "shareName": "Hoy en el espacio, {date}",
  "sources": "Fuentes: {list}.",
  "sourceMission": "{name}",
  "sourceSky": "el Sol, la Luna y los planetas, calculados aquí (Astronomy Engine)"
};
// research train (live): end
// A card's Pictures and news (ui/cardmedia.js, copy/en.media.js; forge internal #556), machine-drafted: begin
COPY.media = {
  "pictures": "Fotografías",
  "journal": "Del Diario",
  "reads": "Lecturas largas",
  "pages": "Páginas oficiales",
  "archives": "Buscar en los archivos",
  "credit": "{credit}, {licence}",
  "photoAlt": "{name}, fotografiado por {by}",
  "photoAltPlain": "Una fotografía de {name}",
  "photoOpen": "La imagen en {site}",
  "own": "Imagen propia",
  "posted": "Publicado el {date}",
  "readOnTitle": "La lectura larga, con sus imágenes, en este sitio",
  "onJournal": "En el Diario",
  "pageTitle": "{name}: la página de la propia agencia, en una pestaña nueva",
  "nasa": "Biblioteca de imágenes y vídeos de la NASA",
  "nasaTitle": "Imágenes, vídeos y sonidos de la NASA sobre {name}, en una pestaña nueva",
  "esahubble": "Imágenes de ESA/Hubble",
  "esahubbleTitle": "Las imágenes de ESA/Hubble de {name}, en una pestaña nueva",
  "esawebb": "Imágenes de ESA/Webb",
  "esawebbTitle": "Las imágenes de ESA/Webb de {name}, en una pestaña nueva",
  "archivesNote": "Abren la búsqueda propia de cada archivo con el nombre; sus condiciones están en sus páginas y aquí no mostramos nada suyo.",
  "empty": "Aún no tenemos ninguna fotografía, entrada ni lectura larga sobre {name}. Los archivos de abajo quizá tengan algo."
};
COPY.mediaRow = {
  "row": "Imágenes y noticias",
  "loading": "Reuniendo lo que tenemos…",
  "failed": "La lista no se cargó. Cierra esta fila y ábrela de nuevo."
};
// A card's Pictures and news: end

// The train of 2026-11-24 (forge internal #545, #554, #555): begin -- the Embed tab of the share sheet (copy/en.embedtab.js), the star of your year (copy/en.yourstar.js), the network chips (copy/en.networks.js) and the search's new rows (copy/en.later.js searchRows), machine-drafted
COPY.embedTab = {
  "tabsLabel": "Compartir o insertar",
  "share": "Compartir",
  "embed": "Insertar",
  "lede": "Pon esta vista en directo en tu propia página: la web de una clase, un blog o una diapositiva.",
  "size": "Tamaño",
  "sizes": {
    "small": "Pequeño",
    "medium": "Mediano",
    "large": "Grande"
  },
  "sizeTitle": "{w} por {h} píxeles; se estrecha para caber en un móvil",
  "credit": "Añadir una línea de crédito debajo",
  "creditLine": "Vista en directo de {link}",
  "code": "Código para pegar",
  "copy": "Copiar el código",
  "copyTitle": "Copia el código que pone esta vista en directo en una página web",
  "preview": "Vista previa",
  "previewTitle": "Abre la vista insertada sola en una pestaña nueva",
  "note": "Los lectores ven la vista en directo y un enlace Abrir en Space Radar. No se guarda nada en su dispositivo: ni cookies ni rastreadores.",
  "docs": "Más tamaños, viajes y el mapa entero: la página de inserción"
};
COPY.yourStar = {
  "title": "La estrella de tu año",
  "close": "Cerrar la estrella de tu año",
  "lede": "La luz tarda un año en recorrer un año luz. Así que la estrella que está a tantos años luz como años tienes se ve esta noche con luz que salió de ella cuando naciste.",
  "dateLabel": "Cumpleaños",
  "placeLabel": "Ciudad, para el cielo de esa noche (opcional)",
  "placeHint": "Madrid, Lagos, Lima…",
  "placeUnknown": "Esa ciudad no está en la lista, así que el cielo se calcula para las 21:00 de tu reloj.",
  "go": "Buscar mi estrella",
  "finding": "Buscando entre las estrellas con nombre…",
  "needDate": "Escribe primero un cumpleaños.",
  "badDate": "No se puede leer ese día. Elige uno entre 1900 y hoy.",
  "future": "Ese día aún no ha llegado. Elige un día del pasado.",
  "noStars": "Las estrellas no se han cargado. Inténtalo de nuevo en un momento.",
  "eyebrow": "La estrella de tu año",
  "eyebrowOnWay": "La luz de tu estrella está en camino",
  "where": "En {constellation}, a {ly} años luz",
  "distance": "A {ly} años luz",
  "left": "La luz que ves de ella esta noche salió en {when}, cuando naciste.",
  "leftYear": "La luz que ves de ella esta noche salió en {when}, más o menos cuando naciste en {year}.",
  "band": "Su distancia se conoce con unos {err} años luz de margen hacia cada lado, así que esa luz salió entre {from} y {to}.",
  "monthsIn": "",
  "monthsFrom": "",
  "monthYear": "{month} {year}",
  "onItsWay": "Todavía no hay ninguna estrella tan cerca. La luz que salió de {name} el día que naciste aún cruza los {ly} años luz: llega en {when}.",
  "errFrom": {
    "gaia": "El error es el de Gaia: el paralaje de la estrella y su propia incertidumbre.",
    "range": "El error es el intervalo que da el catálogo para esta estrella.",
    "modelled": "El error está modelado a partir de la precisión de Hipparcos (medio milisegundo de arco); el catálogo no da ninguno para esta estrella."
  },
  "moon": "La Luna: {phase}, iluminada al {pct} %",
  "planetsPlace": "Visibles tras el anochecer desde {place}: {list}",
  "planetsClock": "En el cielo de la tarde: {list}",
  "planetsNone": "No había ningún planeta brillante en el cielo de la tarde.",
  "formatLabel": "Forma de la tarjeta",
  "formats": {
    "landscape": "Ancha",
    "square": "Cuadrada",
    "story": "Historia"
  },
  "share": "Compartir",
  "shareTitle": "Comparte la tarjeta y su enlace",
  "download": "Descargar",
  "downloadTitle": "Guarda la tarjeta como imagen PNG",
  "copyLink": "Copiar enlace",
  "copyLinkTitle": "Un enlace que vuelve a abrir esta tarjeta",
  "fly": "Volar a la estrella",
  "flyTitle": "Cierra esto y vuela a la estrella en el mapa 3D",
  "sky": "Ver esa noche",
  "skyTitle": "Ponte en el suelo y mira el cielo de aquella tarde",
  "copied": "Enlace copiado",
  "copyRefused": "No se ha podido copiar ahora",
  "shareFailed": "Compartir no ha funcionado aquí. Descarga la tarjeta.",
  "cardAlt": "Una tarjeta: {name}, la estrella cuya luz salió el año en que naciste, con las estrellas que la rodean.",
  "privacy": "No se guarda ni se envía nada. La fecha se queda en esta página, y en el enlace solo si lo compartes; la ciudad, nunca.",
  "footer": "SPACERADAR.AI · UN MAPA DEL ESPACIO EN DIRECTO"
};
COPY.networks = {
  "title": "Redes de satélites",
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
    "stations": "Estaciones",
    "debris": "Basura espacial",
    "geo": "Geoestacionarios"
  },
  "chipCount": "{name}: {n} en el mapa ahora. Iluminarlos",
  "chipNoCount": "{name}: iluminarlos en el mapa",
  "clear": "Quitar",
  "clearTitle": "Vuelve a mostrar todos los puntos",
  "noteLoad": "Las cifras aparecen cuando se cargan los satélites: toca una red (7 MB).",
  "noteCounted": "Contados en el catálogo cargado ahora (CelesTrak), por los nombres que les dan sus operadores."
};
Object.assign(COPY.searchRows, {
  "yourStar": "La estrella de tu año",
  "yourStarSub": "Su luz salió de ella cuando naciste",
  "yourStarWords": "cumpleaños nacimiento naci nací año mi estrella estrella de mi año estrella de tu año edad años luz",
  "ask": "Entendido: {what}",
  "askSub": "Pulsa para iluminarlo en el mapa",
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
    "stations": "estaciones tripuladas",
    "debris": "basura espacial",
    "geo": "el anillo geoestacionario",
    "sats": "satélites"
  },
  "askPlace": "sobre {place}",
  "askOwner": "de {owner}",
  "askToday": "lanzados hoy",
  "askDays": "lanzados en los últimos {n} días",
  "askYear": "lanzados en {year}",
  "askWords": {
    "over": "sobre|encima de|en",
    "from": "de|desde",
    "launched": "lanzados|lanzado|lanzamiento|nuevos",
    "today": "hoy",
    "week": "esta semana|semana",
    "month": "este mes|mes",
    "year": "este año",
    "groups": {
      "stations": "estaciones|estaciones espaciales|estación espacial",
      "debris": "basura espacial|escombros|chatarra espacial",
      "geo": "geoestacionarios|geoestacionario",
      "sats": "satélites|satélite"
    }
  }
});
COPY.yourStar.skyOn = "El cielo del {date}";
COPY.yourStar.leftNear = "La luz que ves de ella esta noche salió en {when}: ninguna estrella con nombre está justo a tantos años luz como años tienes, y esta es la más cercana.";
// The train of 2026-11-24: end
// research train (catalogues): begin -- machine-translated, agent-reviewed 2026-11-24 (not native-reviewed): forge #551, #553, #560, #564.
// The catalogues' shared words (copy/en.catalogues.js); each catalogue's own words sit between its markers below.
COPY.catalogueEntry = {
  "title": "Catálogos",
  "launches": "Todos los lanzamientos orbitales y de espacio profundo desde 1957",
  "calendar": "Calendario del cielo",
  "eclipse": "Eclipse del 2 de agosto de 2027: ¿lo veré?",
  "asteroids": "Asteroides cercanos a la Tierra",
  "exoplanets": "Explorador de exoplanetas"
};
COPY.catalogue = {
  "label": "Catálogos",
  "titles": {
    "launches": "Todos los lanzamientos orbitales y de espacio profundo desde 1957",
    "calendar": "Calendario del cielo",
    "eclipse": "Eclipse del 2 de agosto de 2027",
    "asteroids": "Asteroides cercanos a la Tierra",
    "exoplanets": "Explorador de exoplanetas"
  },
  "loading": "Leyendo el catálogo…",
  "failed": "No se pudo cargar este catálogo. Inténtalo más tarde.",
  "retry": "Reintentar",
  "sortTitle": "Ordenar por {col}",
  "rowTitle": "Ir a {name}",
  "showing": "Se muestran {shown} de {n}",
  "showingAll": "{n} filas",
  "none": "Nada coincide con estos filtros.",
  "more": "Mostrar {n} más",
  "all": "Todos",
  "search": "Filtrar por nombre",
  "clear": "Quitar filtros",
  "sourceLabel": "Fuente",
  "licenceLabel": "Licencia",
  "sourceTail": ". {text}",
  "asOf": "A fecha de {date}",
  "savedCopy": "Nuestra copia guardada, leída el {date}",
  "bundledCopy": "La copia incluida en el mapa, leída el {date}",
  "unknown": "—"
};
// research train (catalogues): launch archive: begin
COPY.launchArchive = {
  "lead": "{n} intentos de lanzamiento desde el Sputnik 1, a la órbita terrestre y más allá. Elige uno para volar a su sitio de lanzamiento.",
  "tableLabel": "Intentos de lanzamiento",
  "columns": {
    "date": "Fecha (UTC)",
    "vehicle": "Cohete",
    "site": "Sitio",
    "payload": "Carga",
    "outcome": "Resultado"
  },
  "outcome": {
    "S": "Éxito",
    "F": "Fallo",
    "P": "Parcial",
    "E": "Explosión en la plataforma",
    "A": "Aborto en la plataforma",
    "U": "Desconocido"
  },
  "partial": "Parcial, {pct} %",
  "outcomeTitle": "GCAT le cuenta un {pct} % en sus cifras de fiabilidad",
  "filters": {
    "outcome": "Resultado",
    "when": "Cuándo",
    "country": "Sitio de lanzamiento en",
    "text": "Cohete, carga o sitio"
  },
  "outcomeChips": {
    "all": "Todos",
    "S": "Éxito",
    "F": "Fallo",
    "P": "Parcial",
    "other": "Otros"
  },
  "whenAny": "Cualquier año",
  "decades": "Décadas",
  "years": "Años",
  "decade": "Los años {d}",
  "countryAll": "En cualquier lugar",
  "elsewhere": "En otros lugares",
  "soviet": "Unión Soviética",
  "noPlace": "GCAT aún no da un lugar para este sitio, así que el globo no puede ir allí.",
  "flewTo": "En el globo: {site}, plataforma {pad}",
  "flewToNoPad": "En el globo: {site}",
  "replay": {
    "title": "Repetición en el globo",
    "play": "Reproducir",
    "pause": "Pausa",
    "playTitle": "Reproduce cada lanzamiento desde {year}, dos años por segundo",
    "year": "Año",
    "yearValue": "{year}: {n} intentos de lanzamiento",
    "reduced": "El movimiento está reducido: mueve el control para recorrer los años.",
    "note": "Arcos ilustrativos: cada uno parte del sitio de lanzamiento real y se dirige como permite la órbita prevista, hacia el ecuador; hacia el este cuando GCAT no da la órbita. Un fallo se queda corto."
  },
  "sourceName": "GCAT, Jonathan McDowell",
  "licence": "CC BY 4.0"
};
// research train (catalogues): launch archive: end

// research train (catalogues): sky calendar: begin
COPY.skyCalendar = {
  "lead": "Los acontecimientos del cielo con fecha, calculados con la astronomía del propio mapa. Horas en UTC.",
  "prev": "Mes anterior",
  "next": "Mes siguiente",
  "filterLabel": "Mostrar",
  "cats": {
    "all": "Todo",
    "eclipses": "Eclipses",
    "showers": "Lluvias de estrellas",
    "moons": "Lunas llenas",
    "planets": "Planetas",
    "seasons": "Solsticios",
    "missions": "Misiones",
    "launches": "Lanzamientos"
  },
  "titles": {
    "shower": "Máximo de las {shower}",
    "solarTotal": "Eclipse total de Sol",
    "solarAnnular": "Eclipse anular de Sol",
    "solarPartial": "Eclipse parcial de Sol",
    "lunarTotal": "Eclipse total de Luna",
    "lunarPartial": "Eclipse parcial de Luna",
    "fullMoon": "Luna llena",
    "conjunction": "{a} y {b}, muy juntos",
    "juneSolstice": "Solsticio de junio",
    "decemberSolstice": "Solsticio de diciembre",
    "missionOrbit": "{mission} entra en órbita alrededor de {world}"
  },
  "details": {
    "shower": "Hasta unas {zhr} por hora con un cielo oscuro perfecto",
    "conjunction": "A {deg}° en su máximo acercamiento",
    "fullMoon": "A {km} km de la Tierra",
    "eclipse": "Máximo del eclipse a esta hora",
    "mission": "La fecha de la agencia, todo el día",
    "launch": "Tal como lo lista ahora Launch Library 2",
    "launchRough": "Aún no se ha anunciado una hora exacta"
  },
  "when": "{date}, {time} UTC",
  "allDay": "{date}, todo el día",
  "open": "Abrir el mapa en ese momento: {name}",
  "add": "Añadir al calendario",
  "addTitle": "Añadir {name} a tu calendario (un archivo .ics)",
  "more": "Saber más",
  "moreTitle": "La página sobre {name}",
  "empty": "Nada en nuestro calendario este mes.",
  "count": "{n} este mes",
  "subscribe": "Suscribirse",
  "subscribeLead": "Una app de calendario suscrita vuelve a mirar una vez al día.",
  "subscribeAll": "Suscribirse a todos los acontecimientos del cielo",
  "subscribeTitle": "Suscribirse a {name} en tu app de calendario",
  "sourceName": "El registro de las páginas /events/, calculado con Astronomy Engine",
  "checked": "revisado por una persona el {date}",
  "launchesSource": "Lanzamientos: Launch Library 2 (The Space Devs), tal como los tiene el mapa",
  "showers": {
    "quadrantids": "Cuadrántidas",
    "lyrids": "Líridas",
    "eta-aquariids": "Eta Acuáridas",
    "alpha-capricornids": "Alfa Capricórnidas",
    "southern-delta-aquariids": "Delta Acuáridas del Sur",
    "perseids": "Perseidas",
    "draconids": "Dracónidas",
    "orionids": "Oriónidas",
    "southern-taurids": "Táuridas del Sur",
    "northern-taurids": "Táuridas del Norte",
    "leonids": "Leónidas",
    "geminids": "Gemínidas",
    "ursids": "Úrsidas"
  },
  "feeds": {
    "sky-events.ics": "Todos los acontecimientos del cielo",
    "eclipses.ics": "Eclipses de Sol y de Luna",
    "showers.ics": "Lluvias de estrellas",
    "moons.ics": "Lunas llenas",
    "planets.ics": "Planetas muy juntos",
    "seasons.ics": "Solsticios",
    "missions.ics": "Acontecimientos de misiones",
    "sky.ics": "Solsticios, encuentros de planetas y misiones"
  }
};
// research train (catalogues): sky calendar: end

// research train (catalogues): eclipse checker: begin
COPY.eclipseCheck = {
  "lead": "El 2 de agosto de 2027 la sombra de la Luna cruza el sur de España, el norte de África y Arabia. Elige un lugar para ver lo que se ve desde allí.",
  "placeLabel": "Lugar",
  "placeholder": "Un pueblo o una ciudad",
  "check": "Comprobar",
  "useMine": "Usar mi ubicación",
  "locating": "Preguntando a tu navegador…",
  "denied": "Tu navegador no ha compartido un lugar.",
  "noMatch": "No hay ningún lugar con ese nombre en nuestra lista. Prueba con una ciudad más grande cercana.",
  "suggestions": "Lugares",
  "placeRow": "{name}, {country}",
  "yours": "Tu lugar",
  "at": "En {place}",
  "total": "Total: {dur} de oscuridad",
  "annular": "Anular: un anillo de Sol durante {dur}",
  "partial": "Parcial: {pct} del Sol cubierto",
  "none": "No se ve desde aquí: la sombra de la Luna no pasa por este lugar.",
  "below": "No se ve desde aquí: el Sol está bajo el horizonte.",
  "rises": "El Sol sale con el eclipse ya empezado.",
  "sets": "El Sol se pone antes de que termine el eclipse.",
  "low": "El Sol está bajo: necesitas una vista despejada hasta el horizonte.",
  "rows": {
    "obscuration": "Sol cubierto",
    "magnitude": "Magnitud",
    "c1": "Empieza",
    "c2": "Empieza la totalidad",
    "max": "Máximo",
    "c3": "Termina la totalidad",
    "c4": "Termina",
    "duration": "La totalidad dura",
    "sunAlt": "Altura del Sol en el máximo"
  },
  "rowsAnnular": {
    "c2": "Empieza el anillo",
    "c3": "Termina el anillo",
    "duration": "El anillo dura"
  },
  "time": "{utc} UTC · {local} tu hora",
  "dur": "{m} min {s} s",
  "pct": "{n} %",
  "deg": "{n}°",
  "openMap": "Verlo en el globo",
  "openTitle": "Abrir el mapa en el máximo, sobre la Tierra",
  "safety": "Mira solo con gafas de eclipse fabricadas según la norma ISO 12312-2. Quítatelas solo mientras el Sol esté cubierto del todo.",
  "method": "Calculado aquí con los elementos besselianos de la NASA (ΔT 71.7 s), con una precisión de un segundo aproximadamente.",
  "sourceName": "Predicciones de eclipses del GSFC de la NASA, por Fred Espenak",
  "licence": "Contenido de la NASA, sin derechos de autor en Estados Unidos",
  "placesNote": "Lugares de Natural Earth (dominio público) y las ciudades del propio mapa. Lo que escribes se queda en esta página."
};
// research train (catalogues): eclipse checker: end

// research train (catalogues): asteroids: begin
COPY.neo = {
  "lead": "{rows} de los {neo} asteroides cercanos a la Tierra conocidos: todos los peligrosos, todos los de un kilómetro o más y todos los que pasarán a menos de 0.05 UA en los próximos diez años.",
  "tableLabel": "Asteroides cercanos a la Tierra",
  "whichLabel": "Cuáles",
  "which": {
    "all": "Todos",
    "pha": "Peligrosos",
    "km": "Un kilómetro o más",
    "close": "Pasan cerca"
  },
  "classLabel": "Órbita",
  "classes": {
    "APO": "Apolo",
    "ATE": "Atón",
    "AMO": "Amor",
    "IEO": "Atira"
  },
  "classTitles": {
    "APO": "Cruza la órbita de la Tierra desde fuera",
    "ATE": "Cruza la órbita de la Tierra desde dentro",
    "AMO": "Se acerca a la órbita de la Tierra desde fuera, sin cruzarla",
    "IEO": "Toda su órbita queda dentro de la de la Tierra"
  },
  "searchPlaceholder": "Apophis, 2024 YR4, 433",
  "columns": {
    "name": "Nombre",
    "size": "Tamaño",
    "next": "Próximo paso",
    "dist": "Distancia",
    "cls": "Órbita",
    "dv": "Delta-v",
    "moid": "MOID"
  },
  "km": "{n} km",
  "m": "{n} m",
  "range": "{min} a {max}",
  "estimated": "{range} (estimado)",
  "sizeMeasured": "Medido por el JPL",
  "sizeEstimated": "Estimado a partir de su brillo (H {h}): una roca clara es el tamaño menor, una oscura el mayor",
  "ld": "{n} DL",
  "ldTitle": "{n} veces la distancia a la Luna, {au} UA, a {kms} km/s",
  "kms": "{n} km/s",
  "au": "{n} UA",
  "moidTitle": "Lo más que se acercan las dos órbitas, no un paso",
  "passes": "{n} pasos en los próximos diez años",
  "notes": {
    "size": "Los tamaños son mediciones del JPL cuando existen; si no, un intervalo calculado a partir del brillo, para una roca tan clara como un asteroide rocoso o tan oscura como uno rico en carbono.",
    "dv": "El delta-v estima lo difícil que es llegar a una roca: el cambio de velocidad desde una órbita baja de la Tierra hasta encontrarse con ella (Shoemaker y Helin, 1978, como lo calcula la tabla de Lance Benner). Una misión real espera su ventana de lanzamiento.",
    "place": "Al elegir una fila, el mapa vuela hasta la roca y dibuja su órbita. Su posición se calcula a partir de la órbita del JPL con el movimiento de dos cuerpos, así que es inferida y se aleja de la del JPL con los meses desde la fecha de la órbita.",
    "hazard": "«Peligroso» designa una órbita que se acerca a menos de 0.05 UA de la de la Tierra y una roca de más de unos 140 metros. No es un pronóstico."
  },
  "recordWhy": "Está en el catálogo de asteroides cercanos a la Tierra porque {reasons}. La órbita es el ajuste del JPL a observaciones reales; su posición en esa órbita se calcula aquí con el movimiento de dos cuerpos, así que es inferida.",
  "reasonJoin": ", y ",
  "reasons": {
    "pha": "el JPL lo clasifica como potencialmente peligroso",
    "km": "mide alrededor de un kilómetro o más",
    "close": "pasa a menos de 0.05 UA de la Tierra en los próximos diez años"
  },
  "recordSource": "Base de datos de cuerpos menores del NASA/JPL y acercamientos del CNEOS, leídos el {date}",
  "cloud": {
    "title": "Todos los asteroides numerados",
    "toggle": "Mostrar como puntos los asteroides numerados más brillantes",
    "shown": "{shown} de {numbered} asteroides numerados, primero los más brillantes (H {h} o más brillantes)",
    "loading": "Leyendo los puntos…",
    "failed": "No se pudieron cargar los puntos.",
    "more": "Añadir {n} más",
    "all": "Están activos todos los niveles que guardamos",
    "legend": {
      "neo": "Cercanos a la Tierra",
      "belt": "Cinturón principal",
      "trojan": "Troyanos de Júpiter",
      "far": "Más allá de Júpiter"
    },
    "note": "Solo puntos, calculados a partir de las órbitas del JPL con el movimiento de dos cuerpos y redondeados a una diezmilésima de su distancia al Sol. No son todos los asteroides: faltan los débiles."
  },
  "sourceSbdb": "Base de datos de cuerpos menores del NASA/JPL (las órbitas)",
  "sourceCad": "Acercamientos del NASA/JPL CNEOS (los pasos)",
  "licence": "Dominio público (NASA/JPL)"
};
// research train (catalogues): asteroids: end

// research train (catalogues): exoplanets: begin
COPY.exoExplorer = {
  "lead": "Cada planeta confirmado alrededor de otra estrella, dos números cualesquiera frente a frente. Toca un punto para ir allí.",
  "views": "Vistas",
  "presets": {
    "periodRadius": "Duración del año y tamaño",
    "zone": "Luz de la estrella y estrella (zona habitable)",
    "massRadius": "Masa y tamaño",
    "years": "Hallados cada año"
  },
  "xLabel": "Horizontal",
  "yLabel": "Vertical",
  "scaleLabel": "Escala de {axis}",
  "linear": "Lineal",
  "log": "Log",
  "axes": {
    "period": "Duración del año",
    "radius": "Tamaño",
    "mass": "Masa",
    "distance": "Distancia",
    "year": "Año del hallazgo",
    "starTeff": "Temperatura de la estrella",
    "starRadius": "Tamaño de la estrella",
    "aAu": "Tamaño de la órbita",
    "insol": "Luz recibida",
    "teq": "Temperatura del planeta",
    "starMass": "Masa de la estrella"
  },
  "units": {
    "period": "días",
    "radius": "Tierras",
    "mass": "Tierras",
    "distance": "a. l.",
    "year": "",
    "starTeff": "K",
    "starRadius": "Soles",
    "aAu": "UA",
    "insol": "Tierra = 1",
    "teq": "K",
    "starMass": "Soles"
  },
  "axisTitle": "{name} ({unit})",
  "methods": "Hallado por",
  "method": {
    "transit": "Tránsito",
    "rv": "Bamboleo",
    "microlensing": "Microlente",
    "imaging": "Imagen",
    "other": "Otras vías"
  },
  "methodTitle": "Mostrar u ocultar los planetas hallados por {method}",
  "drawn": "{n} planetas dibujados.",
  "missing": "{n} no tienen valor en uno de los dos ejes.",
  "nonPositive": "{n} tienen un valor de cero o menos, que una escala logarítmica no puede colocar.",
  "hidden": "{n} están ocultos por las fichas de «Hallado por».",
  "canvasLabel": "{y} frente a {x}: {n} planetas. Las flechas los recorren; Intro abre uno.",
  "readout": "{name}: {x}, {y}. {method}",
  "readoutHint": "Señala un punto, o enfoca el gráfico y usa las flechas.",
  "open": "Abrir {name}",
  "noRecord": "{name} aún no está en el mapa.",
  "zoneBoth": "Banda verde: donde el agua líquida podría durar, para cada temperatura de estrella (Kopparapu et al. 2014). Más clara: la banda optimista, más ancha.",
  "zoneSun": "Banda verde: la zona habitable de una estrella como el Sol (Kopparapu et al. 2014). En las estrellas más frías queda con menos luz.",
  "zoneNone": "Elige Luz recibida en un eje para ver la zona habitable.",
  "zoneLab": "Prueba la zona habitable en el Laboratorio",
  "honesty": "Valores medidos de la tabla combinada del Archivo; el tamaño de la órbita, la luz, la temperatura del planeta y la masa de la estrella son del propio Archivo, y algunos los calculó a partir de los demás. Las masas y tamaños dados solo como límites se dejan fuera.",
  "extraMissing": "No se pudieron leer las columnas extra: tamaño de la órbita, luz, temperatura del planeta y masa de la estrella no tienen valores.",
  "source": "NASA Exoplanet Archive, tabla combinada (DOI 10.26133/NEA13)",
  "licence": "Público; el Archivo pide que se le reconozca",
  "fresh": {
    "chip": "Nuevos este mes",
    "lead": "Planetas que el NASA Exoplanet Archive publicó del {from} al {to}, los más recientes primero. Toca uno para ir allí.",
    "meaning": "Publicado: el día en que el Archivo publicó los datos del artículo de descubrimiento del planeta. El artículo suele haber salido semanas o meses antes.",
    "tableLabel": "Planetas que el Archivo publicó en los últimos 30 días",
    "colPlanet": "Planeta",
    "colReleased": "Publicado",
    "releasedTitle": "El día en que el NASA Exoplanet Archive publicó los datos del artículo de descubrimiento de {name}",
    "empty": "No hay planetas nuevos en los últimos 30 días.",
    "emptyRead": "No hay planetas nuevos en los últimos 30 días. Nuestra copia del Archivo se leyó el {date}.",
    "noDates": "No hay fechas de publicación que mostrar: llegan con nuestra copia semanal del Archivo, y esta no las tiene.",
    "source": "NASA Exoplanet Archive, tabla de sistemas planetarios (DOI 10.26133/NEA12)"
  }
};
// research train (catalogues): exoplanets: end

// research train (catalogues): end

// Morpho-kinematic planetary nebulae and Wolf-Rayet bubbles (2026-11-30)
Object.assign(COPY, {
  "deepButterfly": {
    "card": {
      "butterfly": "Dibujada a partir de una fotografía real: su luz, sus colores y sus lugares en el cielo son los de la foto. Su profundidad es un modelo de Space Radar. Aún no revisado por un astrónomo."
    },
    "rows": {
      "dso-butterfly-nebula": [
        [
          "La luz",
          "De la fotografía, sin sus estrellas: el lugar en el cielo, el color y el brillo de cada punto."
        ],
        [
          "La profundidad",
          "Modelada. Una foto no tiene profundidad: Space Radar colocó los puntos sobre una forma sugerida por estudios publicados. Vista de lado es nuestra mejor imagen, no una medida."
        ],
        [
          "La fotografía",
          "NASA, ESA and the Hubble SM4 ERO Team · public domain"
        ],
        [
          "Revisión",
          "Este dibujo aún no ha sido revisado por un astrónomo."
        ]
      ]
    },
    "how": "Comparar imágenes de Hubble tomadas con una década de diferencia con espectros echelle de alta resolución muestra que cada nudo de las alas de la Mariposa vuela hacia fuera en línea recta a una velocidad proporcional a su distancia a la cintura central, lo que fija tanto su distancia de 3 800 años luz como su inclinación en 3D (Szyszka y otros, 2011; Meaburn y otros, 2005, 2008)."
  },
  "deepSaturnNebula": {
    "card": {
      "saturn-nebula": "Dibujada a partir de una fotografía real: su luz, sus colores y sus lugares en el cielo son los de la foto. Su profundidad es un modelo de Space Radar. Aún no revisado por un astrónomo."
    },
    "rows": {
      "dso-saturn-nebula": [
        [
          "La luz",
          "De la fotografía, sin sus estrellas: el lugar en el cielo, el color y el brillo de cada punto."
        ],
        [
          "La profundidad",
          "Modelada. Una foto no tiene profundidad: Space Radar colocó los puntos sobre una forma sugerida por estudios publicados. Vista de lado es nuestra mejor imagen, no una medida."
        ],
        [
          "La fotografía",
          "NASA/ESA Hubble data, processed by Judy Schmidt · CC BY 2.0"
        ],
        [
          "Revisión",
          "Este dibujo aún no ha sido revisado por un astrónomo."
        ]
      ]
    },
    "how": "La espectroscopia echelle de rendija larga en doce ángulos de posición cartografió la velocidad Doppler de cada ion en NGC 7009, permitiendo a los astrónomos cortar la nebulosa tomográficamente en su borde interior alargado, su barril exterior y sus ansas polares (Sabbadin y otros, 2004; Steffen y otros, 2009)."
  },
  "deepEskimo": {
    "card": {
      "eskimo": "Dibujada a partir de una fotografía real: su luz, sus colores y sus lugares en el cielo son los de la foto. Su profundidad es un modelo de Space Radar. Aún no revisado por un astrónomo."
    },
    "rows": {
      "dso-eskimo-nebula": [
        [
          "La luz",
          "De la fotografía, sin sus estrellas: el lugar en el cielo, el color y el brillo de cada punto."
        ],
        [
          "La profundidad",
          "Modelada. Una foto no tiene profundidad: Space Radar colocó los puntos sobre una forma sugerida por estudios publicados. Vista de lado es nuestra mejor imagen, no una medida."
        ],
        [
          "La fotografía",
          "NASA, ESA, Andrew Fruchter (STScI), and the ERO team (STScI + ST-ECF) · public domain"
        ],
        [
          "Revisión",
          "Este dibujo aún no ha sido revisado por un astrónomo."
        ]
      ]
    },
    "how": "Como la Nebulosa Esquimal se ve casi directamente a lo largo de su eje polar, su verdadera forma en 3D permaneció oculta hasta que los cortes de velocidad Doppler separaron el rápido elipsoide interior de 115 km/s visto desde el polo del lento anillo ecuatorial de 24 km/s de filamentos radiales que lo rodea (García-Díaz y otros, 2012)."
  },
  "deepThorsHelmet": {
    "card": {
      "thors-helmet": "Dibujada a partir de una fotografía real: su luz, sus colores y sus lugares en el cielo son los de la foto. Su profundidad es un modelo de Space Radar. Aún no revisado por un astrónomo."
    },
    "rows": {
      "dso-thors-helmet": [
        [
          "La luz",
          "De la fotografía, sin sus estrellas: el lugar en el cielo, el color y el brillo de cada punto."
        ],
        [
          "La profundidad",
          "Modelada. Una foto no tiene profundidad: Space Radar colocó los puntos sobre una forma sugerida por estudios publicados. Vista de lado es nuestra mejor imagen, no una medida."
        ],
        [
          "La fotografía",
          "SSRO/PROMPT/CTIO and NOIRLab/NSF/AURA · CC BY 4.0"
        ],
        [
          "Revisión",
          "Este dibujo aún no ha sido revisado por un astrónomo."
        ]
      ]
    },
    "how": "Los mapas de radio en la línea de 21 cm y la cinemática de líneas de emisión ópticas alrededor de la estrella Wolf-Rayet WR 7 trazan tanto la burbuja esférica de viento que se expande a 26 km/s como el gradiente de densidad donde la cáscara se frena contra una nube molecular por un lado mientras escapa en dos cuernos curvos por el otro (Cappa y otros, 1999; Toalá y otros, 2015)."
  }
});

// batch b: begin (the galaxies and the Bullet Cluster read off their photographs, 2026-11-30; machine-drafted)
Object.assign(COPY, {
  "deepPhotoGalaxies": {
    "card": {
      "cartwheel": "Dibujada a partir de una fotografía real: su luz, sus colores y sus lugares en el cielo son los de la foto. Su profundidad es un modelo de Space Radar. Aún no revisado por un astrónomo.",
      "hoag": "Dibujada a partir de una fotografía real: su luz, sus colores y sus lugares en el cielo son los de la foto. Su profundidad es un modelo de Space Radar. Aún no revisado por un astrónomo.",
      "ngc4565": "Dibujada a partir de una fotografía real: su luz, sus colores y sus lugares en el cielo son los de la foto. Su profundidad es un modelo de Space Radar. Aún no revisado por un astrónomo.",
      "bullet-cluster": "Dibujada a partir de una fotografía real: su luz, sus colores y sus lugares en el cielo son los de la foto. Su profundidad es un modelo de Space Radar. Aún no revisado por un astrónomo.",
      "m82": "Dibujada a partir de dos fotografías reales, del Hubble y del Webb. Fuera de la vista desde la Tierra, el disco y la profundidad del viento son un modelo de Space Radar. Aún no revisado por un astrónomo.",
      "el-gordo": "Dibujado a partir de la foto del Webb de sus galaxias y de la imagen de rayos X del Chandra de su gas. Su profundidad es un modelo de Space Radar. Aún no revisado por un astrónomo.",
      "radcliffe-wave": "Dibujada a partir de lugares medidos de nubes y cúmulos jóvenes. El gas entre ellos y los colores son una ilustración de Space Radar. Aún no revisado por un astrónomo."
    },
    "rows": {
      "dso-cartwheel-galaxy": [
        [
          "La luz",
          "De la fotografía, sin sus estrellas: el lugar en el cielo, el color y el brillo de cada punto."
        ],
        [
          "La profundidad",
          "Modelada. Una foto no tiene profundidad: Space Radar colocó los puntos sobre una forma sugerida por estudios publicados. Vista de lado es nuestra mejor imagen, no una medida."
        ],
        [
          "La fotografía",
          "NASA, ESA, CSA, STScI · public domain"
        ],
        [
          "Revisión",
          "Este dibujo aún no ha sido revisado por un astrónomo."
        ]
      ],
      "dso-hoags-object": [
        [
          "La luz",
          "De la fotografía, sin sus estrellas: el lugar en el cielo, el color y el brillo de cada punto."
        ],
        [
          "La profundidad",
          "Modelada. Una foto no tiene profundidad: Space Radar colocó los puntos sobre una forma sugerida por estudios publicados. Vista de lado es nuestra mejor imagen, no una medida."
        ],
        [
          "La fotografía",
          "NASA and The Hubble Heritage Team (STScI/AURA) · public domain"
        ],
        [
          "Revisión",
          "Este dibujo aún no ha sido revisado por un astrónomo."
        ]
      ],
      "dso-needle-galaxy": [
        [
          "La luz",
          "De la fotografía, sin sus estrellas: el lugar en el cielo, el color y el brillo de cada punto."
        ],
        [
          "La profundidad",
          "Modelada. Una foto no tiene profundidad: Space Radar colocó los puntos sobre una forma sugerida por estudios publicados. Vista de lado es nuestra mejor imagen, no una medida."
        ],
        [
          "La fotografía",
          "KPNO/NOIRLab/NSF/AURA/Bruce Hugo and Leslie Gaul/Adam Block · CC BY 4.0"
        ],
        [
          "Revisión",
          "Este dibujo aún no ha sido revisado por un astrónomo."
        ]
      ],
      "exotic-cl-bullet-cluster": [
        [
          "La luz",
          "De la fotografía, sin sus estrellas: el lugar en el cielo, el color y el brillo de cada punto."
        ],
        [
          "La profundidad",
          "Modelada. Una foto no tiene profundidad: Space Radar colocó los puntos sobre una forma sugerida por estudios publicados. Vista de lado es nuestra mejor imagen, no una medida."
        ],
        [
          "El gas",
          "De la imagen de rayos X de Chandra. Los rayos X no tienen color para el ojo: el rosa es un color falso."
        ],
        [
          "Materia oscura",
          "No se dibuja. No da luz: los astrónomos la deducen de cómo desvía la luz de las galaxias que hay detrás."
        ],
        [
          "La fotografía",
          "NASA, ESA, CSA, STScI, J. Jee, S. Cha, K. Finner · CC BY 4.0; NASA/CXC/CfA/M. Markevitch et al."
        ],
        [
          "Revisión",
          "Este dibujo aún no ha sido revisado por un astrónomo."
        ]
      ],
      "dso-m82": [
        [
          "La luz",
          "Medido: en la línea de visión desde la Tierra, el lugar, el color y el brillo de cada punto son los de las fotos, sin las estrellas brillantes."
        ],
        [
          "El viento",
          "Gas y polvo expulsados del núcleo. La luz del hidrógeno vista por el Hubble y el brillo infrarrojo del polvo visto por el Webb, dibujados juntos en rojo: un color falso."
        ],
        [
          "La profundidad",
          "Modelada. Los hilos del viento están sobre un doble cono hueco y, fuera de la vista desde la Tierra, el disco es un modelo con la inclinación, la barra y los brazos publicados. Sus bandas de polvo y sus nudos son nuestros, según la imagen del Hubble."
        ],
        [
          "La fotografía",
          "NASA, ESA and The Hubble Heritage Team (STScI/AURA) · public domain; NASA, ESA, CSA, A. Smercina (STScI), T. Williams (University of Manchester), A. Pagan (STScI) · CC BY 4.0"
        ],
        [
          "Revisión",
          "Este dibujo aún no ha sido revisado por un astrónomo."
        ]
      ],
      "exotic-cl-el-gordo": [
        [
          "La luz",
          "Medido: el lugar, el color y el brillo de las galaxias, de la imagen del Webb, un poco más cálidos. Cuáles pertenecen al cúmulo se juzga por el color y la forma, no por el corrimiento al rojo de cada una."
        ],
        [
          "La profundidad",
          "Modelada: cada galaxia está a una profundidad al azar dentro de su cúmulo, y el gas es tan profundo como ancho."
        ],
        [
          "El gas",
          "De la imagen de rayos X del Chandra, con forma de cometa. Los rayos X no tienen color para el ojo: el azul es un color falso."
        ],
        [
          "No se dibuja",
          "Los arcos rojos de la imagen del Webb son galaxias muy lejanas, detrás, deformadas por la gravedad del cúmulo. Se omiten, igual que las estrellas y galaxias de delante. Tampoco se dibuja la materia oscura: no da luz."
        ],
        [
          "La fotografía",
          "NASA, ESA, CSA, J. Diego, B. Frye, P. Kamieneski, T. Carleton, R. Windhorst, A. Pagan, J. Summers, J. D’Silva, A. Koekemoer, A. Robotham · CC BY 4.0; NASA/CXC/Rutgers/J. Hughes et al."
        ],
        [
          "Revisión",
          "Este dibujo aún no ha sido revisado por un astrónomo."
        ]
      ],
      "dso-radcliffe-wave": [
        [
          "Medido",
          "128 líneas de visión hacia nubes, 54 hacia el gas tenue entre ellas y 89 cúmulos jóvenes, cada uno a la distancia que dan sus estrellas (Zucker y otros 2020; Alves y otros 2020; Konietzka y otros 2024)."
        ],
        [
          "Modelado",
          "La curva que sigue el gas es el mejor ajuste publicado: unos 9 000 años luz de largo, subiendo y bajando unos 500 años luz a través del plano de la Vía Láctea."
        ],
        [
          "Ilustración",
          "Cada hilo de gas a lo largo de esa curva, su grosor aparente y los colores: cálido para las nubes, azul para el gas tenue. No es una fotografía, y el ojo apenas vería nada."
        ],
        [
          "A su lado",
          "El polvo alrededor del Sol viene de otro mapa de las mismas nubes (Edenhofer y otros 2024), en los mismos ejes."
        ],
        [
          "Revisión",
          "Este dibujo aún no ha sido revisado por un astrónomo."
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
   "ic443": "Dibujada a partir de una fotografía real: su luz, sus colores y sus lugares en el cielo son los de la foto. Su profundidad es un modelo de Space Radar. Aún no revisado por un astrónomo.",
   "tycho": "Dibujada a partir de una fotografía real: su luz, sus colores y sus lugares en el cielo son los de la foto. Su profundidad es un modelo de Space Radar. Aún no revisado por un astrónomo.",
   "sn1006": "Dibujada a partir de una fotografía real: su luz, sus colores y sus lugares en el cielo son los de la foto. Su profundidad es un modelo de Space Radar. Aún no revisado por un astrónomo.",
   "boomerang": "Dibujada a partir de una fotografía real: su luz, sus colores y sus lugares en el cielo son los de la foto. Su profundidad es un modelo de Space Radar. Aún no revisado por un astrónomo.",
   "bubble": "Dibujada a partir de una fotografía real: su luz, sus colores y sus lugares en el cielo son los de la foto. Su profundidad es un modelo de Space Radar. Aún no revisado por un astrónomo."
  },
  "rows": {
   "dso-ic-443": [
    [
     "La luz",
     "De la fotografía, sin sus estrellas: el lugar en el cielo, el color y el brillo de cada punto."
    ],
    [
     "Los colores",
     "El brillo de gases distintos, cada uno con el color que le dieron los autores de la foto. Un ojo lo vería de otro modo."
    ],
    [
     "La profundidad",
     "Modelada. Una foto no tiene profundidad: Space Radar colocó los puntos sobre una forma sugerida por estudios publicados. Vista de lado es nuestra mejor imagen, no una medida."
    ],
    [
     "La fotografía",
     "Carsten Frenzl · CC BY 2.0"
    ],
    [
     "Revisión",
     "Este dibujo aún no ha sido revisado por un astrónomo."
    ]
   ],
   "dso-tycho-remnant": [
    [
     "La luz",
     "De la fotografía, sin sus estrellas: el lugar en el cielo, el color y el brillo de cada punto."
    ],
    [
     "Los colores",
     "Rayos X, que ningún ojo ve, mostrados como colores: rojo los menos energéticos, azul los más."
    ],
    [
     "La profundidad",
     "Modelada. Una foto no tiene profundidad: Space Radar colocó los puntos sobre una forma sugerida por estudios publicados. Vista de lado es nuestra mejor imagen, no una medida."
    ],
    [
     "La fotografía",
     "NASA/CXC/Chinese Academy of Sciences/F. Lu et al. · public domain"
    ],
    [
     "Revisión",
     "Este dibujo aún no ha sido revisado por un astrónomo."
    ]
   ],
   "dso-sn-1006": [
    [
     "La luz",
     "De la fotografía, sin sus estrellas: el lugar en el cielo, el color y el brillo de cada punto."
    ],
    [
     "Los colores",
     "Rayos X, que ningún ojo ve, mostrados como colores: rojo los menos energéticos, azul los más."
    ],
    [
     "La profundidad",
     "Modelada. Una foto no tiene profundidad: Space Radar colocó los puntos sobre una forma sugerida por estudios publicados. Vista de lado es nuestra mejor imagen, no una medida."
    ],
    [
     "La fotografía",
     "NASA/CXC/Middlebury College/F. Winkler · public domain"
    ],
    [
     "Revisión",
     "Este dibujo aún no ha sido revisado por un astrónomo."
    ]
   ],
   "dso-boomerang-nebula": [
    [
     "La luz",
     "De la fotografía, sin sus estrellas: el lugar en el cielo, el color y el brillo de cada punto."
    ],
    [
     "Los colores",
     "La luz de un solo filtro, teñida de azul por los autores de la foto. Un ojo la vería de otro modo."
    ],
    [
     "La profundidad",
     "Modelada. Una foto no tiene profundidad: Space Radar colocó los puntos sobre una forma sugerida por estudios publicados. Vista de lado es nuestra mejor imagen, no una medida."
    ],
    [
     "La fotografía",
     "European Space Agency, NASA · public domain"
    ],
    [
     "Revisión",
     "Este dibujo aún no ha sido revisado por un astrónomo."
    ]
   ],
   "dso-bubble-nebula": [
    [
     "La luz",
     "De la fotografía, sin sus estrellas: el lugar en el cielo, el color y el brillo de cada punto."
    ],
    [
     "Los colores",
     "El brillo de gases distintos, cada uno con el color que le dieron los autores de la foto. Un ojo lo vería de otro modo."
    ],
    [
     "La profundidad",
     "Modelada. Una foto no tiene profundidad: Space Radar colocó los puntos sobre una forma sugerida por estudios publicados. Vista de lado es nuestra mejor imagen, no una medida."
    ],
    [
     "La fotografía",
     "NASA, ESA, Hubble Heritage Team · public domain"
    ],
    [
     "Revisión",
     "Este dibujo aún no ha sido revisado por un astrónomo."
    ]
   ]
  }
 }
});
// batch A: end
// The search's miss while a layer is not loaded (copy/en.searchwait.js, live fault of 2026-12-02), machine-drafted, agent-reviewed
COPY.searchWait = {
  "network": "Aún no está cargado: ilumina {name} para buscar entre sus satélites.",
  "light": "Iluminar {name}",
  "lightTitle": "Ilumina {name} en el globo y vuelve a buscar",
  "lighting": "Cargando {name}…",
  "deferred": "«{q}» no está en lo cargado hasta ahora.",
  "loadRest": "Cargar el resto",
  "loadRestTitle": "Carga las capas que esperan a que las actives y vuelve a buscar",
  "loadingRest": "Cargando el resto…",
  "loading": "«{q}» no está en lo que ha llegado. Viene más.",
  "unread": "«{q}» no está en lo cargado. Algunas capas no se pudieron leer."
};

// research train (ops), Compare dates (forge #563): begin -- machine-translated, agent-reviewed 2026-12-03 (not native-reviewed).
// The Earth events pane's swipe between two days of NASA GIBS's true-colour photograph (copy/en.ops.js ops.events.compare).
COPY.ops.events.compare = {
  "open": "Comparar fechas",
  "title": "Este lugar en dos días",
  "close": "Cerrar la comparación de fechas",
  "lead": "La foto diaria por satélite de la NASA de {name}, de unos {km} km de lado.",
  "first": "Primer día",
  "second": "Segundo día",
  "range": "Cualquier día del {min} al {max}.",
  "swipe": "Desliza entre los dos días",
  "only": "Solo {date}",
  "split": "{date} sobre el {n}% de la imagen",
  "side": "{side}: {date}, {credit}",
  "left": "A la izquierda de la línea",
  "right": "A la derecha de la línea",
  "credit": "NASA GIBS, VIIRS en NOAA-20, color real",
  "defaults": "Se abre en el día anterior al primer aviso de la NASA y en el último día completo.",
  "early": "El primer aviso de la NASA es anterior a estas fotos, así que el primer día es el primero que hay.",
  "mark": "El anillo marca el último lugar comunicado del suceso.",
  "honest": "Fotos reales de un paso al día: las nubes son reales y pueden tapar el suelo; las franjas negras son huecos entre pasos.",
  "loading": "Pidiendo las dos fotos a la NASA…",
  "blank": "La NASA no tiene foto de este lugar el {date}.",
  "failed": "NASA GIBS no respondió para el {date}. Prueba otro día."
};
COPY.eventCompareCard = {"open": "Comparar fechas", "openTitle": "Este lugar en las fotos diarias de la NASA en dos días"};
// research train (ops), Compare dates: end

// The rung's key of its marks (copy/en.stagekey.js, forge internal #285), machine-drafted, agent-reviewed (not native-reviewed)
COPY.stageKey = {
  "title": "Qué significan las marcas",
  "close": "Cerrar la leyenda",
  "note": "Cada capa y su color están en Qué mostrar.",
  "marks": {
    "planets": "Una estrella con planetas",
    "extremes": "Agujero negro, estrella muerta o enana marrón",
    "named": "Nebulosa, cúmulo o galaxia: la forma dice cuál",
    "clusters": "Cúmulo estelar: gris azulado, un anillo de puntos de cerca",
    "galaxies": "Galaxia con ficha propia",
    "typed": "Galaxia, coloreada por tipo: cálida, blanca, azul",
    "inferred": "Galaxia de distancia deducida, no medida"
  }
};

// models/layers-3: what of a small body's shape was measured (copy/en.later.js objectSeenLater), machine-drafted, agent-reviewed (not native-reviewed)
COPY.objectSeenLater = {
  "lutetiaAo": "la forma se construyó con imágenes tomadas desde la Tierra con óptica adaptativa y se ajustó a sus cambios de brillo, antes de que Rosetta pasara: su contorno está medido, sus detalles más finos no",
  "form67p": "dibujado como un núcleo de cometa, el tipo de cosa, no este exactamente: dos lóbulos del tamaño que publicó la ESA, de unos 4,1 y 2,6 km de largo, unidos por un cuello; la forma es nuestra",
  "phoebe": "la forma se construyó a partir de las imágenes de Cassini de su sobrevuelo de junio de 2004; esta versión, simplificada aquí, muestra detalles de unos pocos kilómetros y nada más fino, y la parte que Cassini no vio es del ajuste, no fotografiada",
  "pallas": "la forma se construyó con imágenes tomadas desde la Tierra con la óptica adaptativa del Very Large Telescope y se ajustó a sus cambios de brillo: se ven sus grandes cráteres, no su detalle más fino",
  "convex": "la forma se ajustó a sus cambios de brillo al girar, no se fotografió: es un ajuste convexo, así que no se dibuja ninguna hondonada que tenga, y está escalada a su tamaño medido",
  "apophis": "la forma se ajustó a sus cambios de brillo, no se fotografió: es un ajuste convexo, así que no se dibuja ninguna hondonada que tenga. Apophis da tumbos, con dos periodos de unas 27,4 y 262 horas; aquí se dibuja quieto, en los ejes de su propio modelo",
  "halley": "dibujado como un núcleo de cometa — el tipo de cosa, no este exactamente: sus proporciones son las del Halley, unos 15 por 8 por 8 km, y la forma es nuestra. La forma propia del Halley, trazada con las imágenes de Giotto y de las Vega de 1986, no se dibuja aquí",
  "axes": "su tamaño y sus proporciones medidos, sus tres ejes tal como se publicaron; la superficie es nuestra, y también hacia dónde mira",
  "axesProlate": "su tamaño y sus proporciones medidos: su largo y su ancho tal como se publicaron, y su grosor tomado igual al ancho, como hizo la medición; la superficie es nuestra, y también hacia dónde mira",
  "axesLobes": "su tamaño y sus proporciones medidos, y los dos lóbulos que vio New Horizons, con sus tamaños; la superficie es nuestra, y también dónde se unen los lóbulos y hacia dónde mira",
  "oumuamua": "dibujado como una roca larga y delgada, seis veces más larga que ancha: la forma se deduce de cómo subía y bajaba su brillo al girar, no se ha visto. Puede ser un disco plano, y mide entre 100 y 1000 m de largo; la superficie es nuestra"
};
