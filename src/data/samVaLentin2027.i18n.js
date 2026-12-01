// src/data/samVaLentin2027.i18n.js
// Fuente única de verdad trilingüe (ES | CAT | EN) para el 3º Torneo Sam Va Lentín (2027)

export const SAM_EVENT_CONFIG = {
  mapsUrl: 'https://maps.app.goo.gl/bZ5RPMztxMeBDyaw5',
  bizumPhone: '613 018 609',
  bizumPhoneRaw: '613018609',
  amonsulUrl: 'https://amonsul.netlify.app/mis-partidas',
  listBuilderUrl: 'https://v2024.mesbg-list-builder.com/rosters',
  scenariosUrl: 'https://ningrael.github.io/CucharaLobelia',
  eventDateISO: '2027-02-21T09:00:00+01:00',
  deadlineDateISO: '2027-01-30T23:59:59+01:00'
};

export const SAM_TRANSLATIONS = {
  es: {
    metaTitle: '3º Torneo de Parejas Sam Va Lentín (2027) — Asociación Tessen',
    organizerBadge: 'Organiza: Asociación Tessen · Gavà',
    heroEyebrow: '3ª EDICIÓN · TORNEO DE PAREJAS MESBG',
    heroTitle: 'Sam Va Lentín 2027',
    heroSubtitle: '21 de febrero de 2027 · Asociación Tessen (Gavà, Barcelona)',
    heroQuote: '«No puedo llevarlo por usted, pero sí puedo llevarlo a usted... y a sus 400 puntos.»',
    ctaSignup: 'Cómo inscribirse',
    ctaRosters: 'Ver las 22 plazas',
    ctaPdf: 'Guardar / Imprimir PDF',
    viewFlyer: 'Ver cartel oficial 2027',
    hideFlyer: 'Ocultar cartel',
    quickStats: [
      { label: 'Fecha', value: '21 Feb 2027', icon: '📅' },
      { label: 'Formato', value: '2 × 400 pts', icon: '⚔️' },
      { label: 'Plazas', value: '20 + 2 Comodines', icon: '🛡️' },
      { label: 'Cierre listas y pago', value: '30 Ene 2027', icon: '⏳' }
    ],
    nav: {
      info: 'Inicio',
      signup: 'Inscripción',
      rules: 'Bases',
      doubles: 'Reglas 2vs2',
      rosters: 'Listas (22)'
    },
    scheduleTitle: 'Cronograma del Torneo',
    scheduleNote: '* Horarios orientativos sujetos a cambios que se avisarán con antelación.',
    schedule: [
      { time: '09:00 - 09:15', title: 'Apertura de puertas y recepción de participantes' },
      { time: '09:15 - 11:45', title: '1ª Partida (2h 30min)' },
      { time: '11:45 - 12:00', title: 'Emparejamientos 2ª ronda' },
      { time: '12:00 - 14:30', title: '2ª Partida (2h 30min)' },
      { time: '14:30 - 16:00', title: 'Descanso para comer, exposición de pintura y emparejamientos 3ª ronda' },
      { time: '16:00 - 18:30', title: '3ª Partida (2h 30min)' },
      { time: '18:30 - 19:00', title: 'Entrega de trofeos, diplomas y sorteos para todos' }
    ],
    venueTitle: 'Cómo llegar a la Sede',
    venueName: 'Asociación Tessen (Gavà)',
    venueAddress: 'Rambla de Joaquim Vayreda, 31, Planta 2 · 08850 Gavà, Barcelona',
    venueMapsBtn: 'Abrir en Google Maps',
    qrTitle: 'Grupo de WhatsApp del Torneo',
    qrDesc: 'Escanea el código QR con tu móvil para unirte al grupo oficial de participantes.',
    signupTitle: 'Inscripción en 2 Pasos Obligatorios',
    signupIntro: 'Únicamente el pago asegura la plaza. La prioridad para elegir bando (Luz u Oscuridad) sigue el estricto orden de inscripción completa (pago + AmonSul). Fecha límite: 30 de enero de 2027.',
    step1Title: '1. Pago por Bizum + Aviso',
    step1Price: '20 € por jugador · 15 € socios Tessen',
    step1Desc: 'Realiza el Bizum a Matías Alejandro Sosa al 613 018 609 e indica por WhatsApp al realizarlo para llevar el control. El 75% se destina a premios y el 25% a material del torneo (mesas, tapetes y escenografía).',
    copyPhoneBtn: 'Copiar 613 018 609',
    copiedPhoneMsg: '¡Teléfono copiado!',
    step2Title: '2. Registro en AmonSul y Lista',
    step2Desc: 'Inscribe a tu pareja en AmonSul y sube la lista en formato imagen generada desde MESBG List Builder v2024.',
    amonsulBtn: 'Ir a AmonSul',
    listBuilderBtn: 'Abrir List Builder v2024',
    rulesTitle: 'Reglamento Oficial (2027)',
    rulesSections: [
      {
        id: 'listas',
        title: '1. Listas y Restricciones',
        items: [
          'Dos fuerzas de 400 puntos cada una; ambas deben pertenecer a la misma Lista de Ejército según el libro Matched Play 2025.',
          'Se confeccionarán según los Armies de ESDLA y El Hobbit, FAQs, erratas y materiales oficiales de Games Workshop vigentes hasta el 30 de enero de 2027, incluidos suplementos Legacy.',
          'El equipo de las miniaturas debe ser claro para evitar confusiones. Se permiten proxys y marcas alternativas siempre que representen con claridad al modelo oficial.',
          'Las listas se cargarán en AmonSul siguiendo el formato imagen generado por MESBG List Builder v2024.',
          'El pago o envío fuera de plazo conlleva una penalización de 1 punto de torneo por cada día de retraso (pudiendo conllevar la cancelación de la inscripción).',
          'Se respetará Luz vs Oscuridad; la prioridad para elegir bando será por orden de inscripción fehaciente (pago + AmonSul).'
        ]
      },
      {
        id: 'escenarios',
        title: '2. Escenarios y Desarrollo',
        items: [
          'Se jugarán 3 escenarios escogidos entre los 6 mapas de parejas del manual Matched Play usando el selector oficial de escenarios.',
          'Primera ronda por sorteo; desde la segunda ronda, sistema suizo respetando emparejamientos Luz vs Oscuridad.',
          'Tres partidas de 2 horas y media (dos por la mañana y una por la tarde). La organización será escrupulosa con el tiempo y podrá cantar último turno según criterio propio.',
          'Ante discrepancias en partida, el criterio arbitral es definitivo; contradecirlo o mantener actitud antideportiva puede suponer derrota decisiva o descalificación.'
        ],
        ctaLabel: 'Consultar los 6 Mapas de Parejas'
      },
      {
        id: 'puntuacion',
        title: '3. Puntuación y Pintura',
        items: [
          'Victoria: 3 puntos | Empate: 1 punto | Derrota: 0 puntos.',
          'Pintura y peana obligatorias: todas las miniaturas deben estar pintadas y con su peana terminada; las miniaturas sin pintar se retirarán como baja al inicio de la partida.',
          'Desempates según Matched Play Guide: 1º Diferencia de Puntos de Victoria, 2º Total de Puntos de Victoria obtenidos, 3º Número de líderes eliminados.'
        ]
      },
      {
        id: 'premios',
        title: '4. Concursos y Premios',
        items: [
          'Exposición voluntaria al terminar la 2ª partida para votar por papeleta al Ejército mejor pintado y a la Miniatura mejor pintada.',
          'Diploma al Mejor Trasfondo: máximo media carilla de Word; el ganador deberá leerlo al público al recoger el premio.',
          'Trofeos: Pareja Campeona, Pareja Subcampeona y Pareja Tercera Clasificada.',
          'El Pincel Mágico: Ejército mejor pintado.',
          'El Pincel Heroico: Miniatura mejor pintada.',
          'La pluma más fuerte que la espada: Mejor trasfondo.',
          'Sorteos entre todos los participantes con la recaudación destinada a premios restante.'
        ]
      }
    ],
    doublesTitle: 'Reglas Clave en Parejas (Doubles Events)',
    doublesSubtitle: 'Resumen visual oficial para resolver dudas rápidas en mesa sin buscar en el manual.',
    doublesCards: [
      {
        num: '01',
        title: '400 + 400 pts (Sin compartir sobrantes)',
        badge: 'El Ejército',
        summary: 'Una única Lista de Ejército dividida en dos fuerzas de hasta 400 pts, una por jugador. Prohibido mezclar listas.',
        detail: 'Si el Jugador A gasta 395 pts, esos 5 pts sobrantes se pierden. El Jugador B sigue teniendo un tope estricto de 400 pts.'
      },
      {
        num: '02',
        title: 'Límite de Arcos y Arrojadizas Individual',
        badge: '33% por Fuerza',
        summary: 'El límite de arcos y armas arrojadizas se calcula por separado sobre cada fuerza de 400 pts.',
        detail: 'Nunca se suman ambas fuerzas para concentrar todos los arcos o arrojadizas en un solo jugador de la pareja.'
      },
      {
        num: '03',
        title: 'Fuerza Primaria y Secundaria',
        badge: 'Antes de desplegar',
        summary: 'Cada jugador designa un Héroe como General de su fuerza. Antes de tirar zonas de despliegue:',
        detail: 'El General con mayor Nivel Heroico hace que su fuerza sea la Primaria. Si empatan en Nivel Heroico, se tira 1D6 (repitiendo empates).'
      },
      {
        num: '04',
        title: 'Las 2 Excepciones Oficiales',
        badge: 'Casos Especiales',
        summary: '1) General fijo por lista: si la lista obliga a un Héroe concreto como General, su fuerza es siempre la Primaria (sin dado).',
        detail: '2) Partida de Guerra única (ej. La Compañía): se divide lo más igualada posible antes del torneo (división fija todo el evento); el lado con el General es la Primaria.'
      },
      {
        num: '05',
        title: 'Líder Conjunto y Punto de Ruptura',
        badge: 'En Partida',
        summary: 'El General de la Fuerza Primaria es el Líder (Leader) de todo el Ejército conjunto durante esa partida.',
        detail: 'El Punto de Ruptura (Breaking) se calcula siempre sobre el total de miniaturas del Ejército completo, no por fuerza individual.'
      }
    ],
    rostersTitle: 'Vitrina de Participantes y Listas',
    rostersSubtitle: '20 parejas titulares (10 Luz vs 10 Oscuridad) + 2 parejas comodín. Las listas definitivas se publicarán en este mismo enlace tras el cierre del 30 de enero de 2027.',
    filterAll: 'Todas (22)',
    filterLuz: 'Luz (10)',
    filterOscuridad: 'Oscuridad (10)',
    filterComodin: 'Comodines (2)',
    searchPlaceholder: 'Buscar pareja, jugador o facción...',
    statusOpen: 'Plaza abierta · Lista tras 30 ene',
    statusPublished: 'Lista publicada',
    viewListBtn: 'Ver lista',
    comodinBadge: 'COMODÍN (LUZ / OSCURIDAD)',
    comodinExplain: 'Pareja comodín adicional: jugará con el bando que haga falta el día del torneo.',
    noResults: 'No hay parejas que coincidan con tu búsqueda.',
    footerText: 'Asociación Tessen · Gavà (Barcelona) · 3º Torneo Sam Va Lentín 2027'
  },
  ca: {
    metaTitle: '3r Torneig de Parelles Sam Va Lentín (2027) — Associació Tessen',
    organizerBadge: 'Organitza: Associació Tessen · Gavà',
    heroEyebrow: '3a EDICIÓ · TORNEIG DE PARELLES MESBG',
    heroTitle: 'Sam Va Lentín 2027',
    heroSubtitle: '21 de febrer de 2027 · Associació Tessen (Gavà, Barcelona)',
    heroQuote: '«No puc portar-lo per vostè, però sí que puc portar-lo a vostè... i els seus 400 punts.»',
    ctaSignup: 'Com inscriure’s',
    ctaRosters: 'Veure les 22 places',
    ctaPdf: 'Desar / Imprimir PDF',
    viewFlyer: 'Veure cartell oficial 2027',
    hideFlyer: 'Amagar cartell',
    quickStats: [
      { label: 'Data', value: '21 Feb 2027', icon: '📅' },
      { label: 'Format', value: '2 × 400 pts', icon: '⚔️' },
      { label: 'Places', value: '20 + 2 Comodins', icon: '🛡️' },
      { label: 'Tancament llistes i pagament', value: '30 Gen 2027', icon: '⏳' }
    ],
    nav: {
      info: 'Inici',
      signup: 'Inscripció',
      rules: 'Bases',
      doubles: 'Regles 2vs2',
      rosters: 'Llistes (22)'
    },
    scheduleTitle: 'Horari del Torneig',
    scheduleNote: '* Horaris orientatius subjectes a canvis que s’avisaran amb antelació.',
    schedule: [
      { time: '09:00 - 09:15', title: 'Obertura de portes i recepció de participants' },
      { time: '09:15 - 11:45', title: '1a Partida (2h 30min)' },
      { time: '11:45 - 12:00', title: 'Emparellaments 2a ronda' },
      { time: '12:00 - 14:30', title: '2a Partida (2h 30min)' },
      { time: '14:30 - 16:00', title: 'Descans per dinar, exposició de pintura i emparellaments 3a ronda' },
      { time: '16:00 - 18:30', title: '3a Partida (2h 30min)' },
      { time: '18:30 - 19:00', title: 'Lliurament de trofeus, diplomes i sortejos per a tothom' }
    ],
    venueTitle: 'Com arribar a la Seu',
    venueName: 'Associació Tessen (Gavà)',
    venueAddress: 'Rambla de Joaquim Vayreda, 31, Planta 2 · 08850 Gavà, Barcelona',
    venueMapsBtn: 'Obrir a Google Maps',
    qrTitle: 'Grup de WhatsApp del Torneig',
    qrDesc: 'Escaneja el codi QR amb el mòbil per unir-te al grup oficial de participants.',
    signupTitle: 'Inscripció en 2 Passos Obligatoris',
    signupIntro: 'Només el pagament assegura la plaça. La prioritat per escollir bàndol (Llum o Foscor) segueix l’ordre estricte d’inscripció completa (pagament + AmonSul). Data límit: 30 de gener de 2027.',
    step1Title: '1. Pagament per Bizum + Avís',
    step1Price: '20 € per jugador · 15 € socis Tessen',
    step1Desc: 'Fes el Bizum a Matías Alejandro Sosa al 613 018 609 i avisa per WhatsApp en fer-ho per portar el control. El 75% es destina a premis i el 25% a material del torneig (taules, tapets i escenografia).',
    copyPhoneBtn: 'Copiar 613 018 609',
    copiedPhoneMsg: 'Telèfon copiat!',
    step2Title: '2. Registre a AmonSul i Llista',
    step2Desc: 'Inscriu la teva parella a AmonSul i puja la llista en format imatge generada des de MESBG List Builder v2024.',
    amonsulBtn: 'Anar a AmonSul',
    listBuilderBtn: 'Obrir List Builder v2024',
    rulesTitle: 'Reglament Oficial (2027)',
    rulesSections: [
      {
        id: 'listas',
        title: '1. Llistes i Restriccions',
        items: [
          'Dues forces de 400 punts cadascuna; ambdues han de pertànyer a la mateixa Llista d’Exèrcit segons el llibre Matched Play 2025.',
          'Es confeccionaran segons els Armies d’ESDLA i El Hobbit, FAQs, errates i materials oficials de Games Workshop vigents fins al 30 de gener de 2027, inclosos suplements Legacy.',
          'L’equipament de les miniatures ha de ser clar per evitar confusions. Es permeten proxys i marques alternatives sempre que representin clarament el model oficial.',
          'Les llistes es carregaran a AmonSul seguint el format imatge generat per MESBG List Builder v2024.',
          'El pagament o enviament fora de termini comporta una penalització d’1 punt de torneig per cada dia de retard (podent comportar la cancel·lació de la inscripció).',
          'Es respectarà Llum vs Foscor; la prioritat per triar bàndol serà per ordre d’inscripció fefaent (pagament + AmonSul).'
        ]
      },
      {
        id: 'escenarios',
        title: '2. Escenaris i Desenvolupament',
        items: [
          'Es jugaran 3 escenaris escollits entre els 6 mapes de parelles del manual Matched Play usant el selector oficial d’escenaris.',
          'Primera ronda per sorteig; des de la segona ronda, sistema suís respectant emparellaments Llum vs Foscor.',
          'Tres partides de 2 hores i mitja (dues al matí i una a la tarda). L’organització serà escrupolosa amb el temps i podrà cantar últim torn segons criteri propi.',
          'Davant discrepàncies en partida, el criteri arbitral és definitiu; contradir-lo o mantenir actitud antiesportiva pot suposar derrota decisiva o desqualificació.'
        ],
        ctaLabel: 'Consultar els 6 Mapes de Parelles'
      },
      {
        id: 'puntuacion',
        title: '3. Puntuació i Pintura',
        items: [
          'Victòria: 3 punts | Empat: 1 punt | Derrota: 0 punts.',
          'Pintura i peana obligatòries: totes les miniatures han d’estar pintades i amb la peana acabada; les miniatures sense pintar es retiraran com a baixa a l’inici de la partida.',
          'Desempats segons Matched Play Guide: 1r Diferència de Punts de Victòria, 2n Total de Punts de Victòria obtinguts, 3r Nombre de líders eliminats.'
        ]
      },
      {
        id: 'premios',
        title: '4. Concursos i Premis',
        items: [
          'Exposició voluntària en acabar la 2a partida per votar per papereta a l’Exèrcit millor pintat i a la Miniatura millor pintada.',
          'Diploma al Millor Rerefons: màxim mitja pàgina de Word; el guanyador haurà de llegir-lo al públic en recollir el premi.',
          'Trofeus: Parella Campiona, Parella Subcampiona i Parella Tercera Classificada.',
          'El Pinzell Màgic: Exèrcit millor pintat.',
          'El Pinzell Heroic: Miniatura millor pintada.',
          'La ploma més forta que l’espasa: Millor rerefons.',
          'Sortejos entre tots els participants amb la recaptació destinada a premis restant.'
        ]
      }
    ],
    doublesTitle: 'Regles Clau en Parelles (Doubles Events)',
    doublesSubtitle: 'Resum visual oficial per resoldre dubtes ràpids a taula sense buscar al manual.',
    doublesCards: [
      {
        num: '01',
        title: '400 + 400 pts (Sense compartir sobrants)',
        badge: 'L’Exèrcit',
        summary: 'Una única Llista d’Exèrcit dividida en dues forces de fins a 400 pts, una per jugador. Prohibit barrejar llistes.',
        detail: 'Si el Jugador A gasta 395 pts, aquests 5 pts sobrants es perden. El Jugador B segueix tenint un límit estricte de 400 pts.'
      },
      {
        num: '02',
        title: 'Límit d’Arcs i Llancívoles Individual',
        badge: '33% per Força',
        summary: 'El límit d’arcs i armes llancívoles es calcula per separat sobre cada força de 400 pts.',
        detail: 'Mai no se sumen ambdues forces per concentrar tots els arcs o llancívoles en un sol jugador de la parella.'
      },
      {
        num: '03',
        title: 'Força Primària i Secundària',
        badge: 'Abans de desplegar',
        summary: 'Cada jugador designa un Heroi com a General de la seva força. Abans de tirar zones de desplegament:',
        detail: 'El General amb major Nivell Heroic fa que la seva força sigui la Primària. Si empaten en Nivell Heroic, es tira 1D6 (repetint empats).'
      },
      {
        num: '04',
        title: 'Les 2 Excepcions Oficials',
        badge: 'Casos Especials',
        summary: '1) General fix per llista: si la llista obliga un Heroi concret com a General, la seva força és sempre la Primària (sense dau).',
        detail: '2) Partida de Guerra única (ex. La Companyia): es divideix tan igualada com sigui possible abans del torneig (divisió fixa tot l’esdeveniment); el costat amb el General és la Primària.'
      },
      {
        num: '05',
        title: 'Líder Conjunt i Punt de Ruptura',
        badge: 'En Partida',
        summary: 'El General de la Força Primària és el Líder (Leader) de tot l’Exèrcit conjunt durant aquella partida.',
        detail: 'El Punt de Ruptura (Breaking) es calcula sempre sobre el total de miniatures de l’Exèrcit complet, no per força individual.'
      }
    ],
    rostersTitle: 'Vitrina de Participants i Llistes',
    rostersSubtitle: '20 parelles titulars (10 Llum vs 10 Foscor) + 2 parelles comodí. Les llistes definitives es publicaran en aquest mateix enllaç després del tancament del 30 de gener de 2027.',
    filterAll: 'Totes (22)',
    filterLuz: 'Llum (10)',
    filterOscuridad: 'Foscor (10)',
    filterComodin: 'Comodins (2)',
    searchPlaceholder: 'Cercar parella, jugador o facció...',
    statusOpen: 'Plaça oberta · Llista després 30 gen',
    statusPublished: 'Llista publicada',
    viewListBtn: 'Veure llista',
    comodinBadge: 'COMODÍ (LLUM / FOSCOR)',
    comodinExplain: 'Parella comodí addicional: jugarà amb el bàndol que calgui el dia del torneig.',
    noResults: 'No hi ha parelles que coincideixin amb la cerca.',
    footerText: 'Associació Tessen · Gavà (Barcelona) · 3r Torneig Sam Va Lentín 2027'
  },
  en: {
    metaTitle: '3rd Sam Va Lentín Doubles Tournament (2027) — Asociación Tessen',
    organizerBadge: 'Hosted by: Asociación Tessen · Gavà',
    heroEyebrow: '3RD EDITION · MESBG DOUBLES TOURNAMENT',
    heroTitle: 'Sam Va Lentín 2027',
    heroSubtitle: 'February 21, 2027 · Asociación Tessen (Gavà, Barcelona)',
    heroQuote: '«I can’t carry it for you, but I can carry you... and your 400 points.»',
    ctaSignup: 'How to register',
    ctaRosters: 'View all 22 slots',
    ctaPdf: 'Save / Print PDF',
    viewFlyer: 'View official 2027 flyer',
    hideFlyer: 'Hide flyer',
    quickStats: [
      { label: 'Date', value: 'Feb 21, 2027', icon: '📅' },
      { label: 'Format', value: '2 × 400 pts', icon: '⚔️' },
      { label: 'Slots', value: '20 + 2 Wildcards', icon: '🛡️' },
      { label: 'Payment & List Deadline', value: 'Jan 30, 2027', icon: '⏳' }
    ],
    nav: {
      info: 'Overview',
      signup: 'Sign Up',
      rules: 'Rules',
      doubles: 'Doubles Rules',
      rosters: 'Lists (22)'
    },
    scheduleTitle: 'Tournament Schedule',
    scheduleNote: '* Indicative schedule, subject to changes announced in advance.',
    schedule: [
      { time: '09:00 - 09:15', title: 'Doors open & player check-in' },
      { time: '09:15 - 11:45', title: 'Round 1 (2h 30min)' },
      { time: '11:45 - 12:00', title: 'Round 2 pairings' },
      { time: '12:00 - 14:30', title: 'Round 2 (2h 30min)' },
      { time: '14:30 - 16:00', title: 'Lunch break, painting showcase & Round 3 pairings' },
      { time: '16:00 - 18:30', title: 'Round 3 (2h 30min)' },
      { time: '18:30 - 19:00', title: 'Trophies, diplomas & raffles for all players' }
    ],
    venueTitle: 'How to Get to the Venue',
    venueName: 'Asociación Tessen (Gavà)',
    venueAddress: 'Rambla de Joaquim Vayreda, 31, 2nd Floor · 08850 Gavà, Barcelona',
    venueMapsBtn: 'Open in Google Maps',
    qrTitle: 'Tournament WhatsApp Group',
    qrDesc: 'Scan the QR code with your phone camera to join the official players group.',
    signupTitle: '2-Step Mandatory Registration',
    signupIntro: 'Only payment secures a spot. Alignment priority (Good vs Evil) follows strict order of completed registration (payment + AmonSul). Deadline: January 30, 2027.',
    step1Title: '1. Bizum Payment + Notification',
    step1Price: '€20 per player · €15 Tessen members',
    step1Desc: 'Send Bizum to Matías Alejandro Sosa at 613 018 609 and notify via WhatsApp upon payment. 75% goes to prizes and 25% to tournament terrain, mats, and tables.',
    copyPhoneBtn: 'Copy 613 018 609',
    copiedPhoneMsg: 'Phone copied!',
    step2Title: '2. AmonSul Entry & List Upload',
    step2Desc: 'Register your team on AmonSul and upload your army list as an image exported from MESBG List Builder v2024.',
    amonsulBtn: 'Go to AmonSul',
    listBuilderBtn: 'Open List Builder v2024',
    rulesTitle: 'Official Tournament Rules (2027)',
    rulesSections: [
      {
        id: 'listas',
        title: '1. Army Lists & Restrictions',
        items: [
          'Two 400-point forces; both must belong to the same Army List under Matched Play 2025.',
          'Built using LOTR & The Hobbit Armies, FAQs, errata, and official Games Workshop publications active as of January 30, 2027, including Legacy supplements.',
          'Wargear must be clearly represented to avoid confusion. Proxies and alternative models are allowed if they clearly represent the official miniature.',
          'Lists must be uploaded to AmonSul using the image format generated by MESBG List Builder v2024.',
          'Late payment or list submission incurs a 1 tournament point penalty per day late (and may result in cancellation).',
          'Good vs Evil pairings will be respected; alignment choice priority follows strict order of completed registration (payment + AmonSul).'
        ]
      },
      {
        id: 'escenarios',
        title: '2. Scenarios & Structure',
        items: [
          'Three scenarios chosen from the 6 Doubles scenarios in the Matched Play Guide using the official scenario selector.',
          'Round 1 is random draw; Round 2 onwards uses Swiss pairings respecting Good vs Evil.',
          'Three 2.5-hour rounds (two in the morning, one in the afternoon). Strict timekeeping; TOs may call last turn at their discretion.',
          'Referee rulings during games are final; arguing or unsportsmanlike conduct may lead to a decisive loss or disqualification.'
        ],
        ctaLabel: 'View the 6 Doubles Scenarios'
      },
      {
        id: 'puntuacion',
        title: '3. Scoring & Painting',
        items: [
          'Win: 3 pts | Draw: 1 pt | Loss: 0 pts.',
          'Painting & basing mandatory: all models must be painted and based; unpainted models will be removed as casualties at the start of the game.',
          'Tiebreakers per Matched Play Guide: 1st VP Difference, 2nd Total VPs Scored, 3rd Enemy Leaders Slain.'
        ]
      },
      {
        id: 'premios',
        title: '4. Contests & Awards',
        items: [
          'Voluntary showcase after Round 2 to vote by ballot for Best Painted Army and Best Painted Miniature.',
          'Best Background Diploma: max half a Word page; the winner will read it aloud when receiving the award.',
          'Trophies: 1st Place Team, 2nd Place Team, and 3rd Place Team.',
          'El Pincel Mágico: Best Painted Army.',
          'El Pincel Heroico: Best Painted Miniature.',
          'La pluma más fuerte que la espada: Best Background.',
          'Raffles for all participants with the remaining prize pool.'
        ]
      }
    ],
    doublesTitle: 'Key Doubles Rules (Doubles Events)',
    doublesSubtitle: 'Official visual quick-reference to resolve table questions instantly.',
    doublesCards: [
      {
        num: '01',
        title: '400 + 400 pts (No Sharing Leftovers)',
        badge: 'The Army',
        summary: 'A single Army List split into two forces of up to 400 pts, one per player. No mixing Army Lists.',
        detail: 'If Player A spends 395 pts, those 5 spare points are lost. Player B still has a strict 400 pts cap.'
      },
      {
        num: '02',
        title: 'Individual Bow & Throwing Weapon Limit',
        badge: '33% per Force',
        summary: 'Bow and Throwing Weapon limits are calculated separately for each 400-point force.',
        detail: 'You cannot combine both forces to concentrate all bows or throwing weapons into one player.'
      },
      {
        num: '03',
        title: 'Primary & Secondary Force',
        badge: 'Before Deployment',
        summary: 'Each player notes a Hero as General of their own force. Before rolling for deployment zones:',
        detail: 'The General with the higher Heroic Tier automatically makes their force Primary. If tied, roll 1D6 (re-rolling ties).'
      },
      {
        num: '04',
        title: 'The 2 Official Exceptions',
        badge: 'Special Cases',
        summary: '1) Fixed Army General: if the Army List states a specific Hero is always the General, their force is always Primary (no roll).',
        detail: '2) Single Warband (e.g. The Fellowship): split as evenly as possible before the event (fixed all tournament); the side with the General is Primary.'
      },
      {
        num: '05',
        title: 'Joint Leader & Breaking Point',
        badge: 'In Game',
        summary: 'The General of the Primary Force is considered the Leader of the entire combined Army for that game.',
        detail: 'The Break Point is always calculated across the entire combined Army, not per individual force.'
      }
    ],
    rostersTitle: 'Participants & Army Lists Showcase',
    rostersSubtitle: '20 main teams (10 Good vs 10 Evil) + 2 wildcard teams. Final lists will be published at this same link after the January 30, 2027 deadline.',
    filterAll: 'All (22)',
    filterLuz: 'Good (10)',
    filterOscuridad: 'Evil (10)',
    filterComodin: 'Wildcards (2)',
    searchPlaceholder: 'Search team, player or faction...',
    statusOpen: 'Open slot · List after Jan 30',
    statusPublished: 'List published',
    viewListBtn: 'View list',
    comodinBadge: 'WILDCARD (GOOD / EVIL)',
    comodinExplain: 'Additional wildcard team: will play whichever alignment is needed on tournament day.',
    noResults: 'No teams match your search.',
    footerText: 'Asociación Tessen · Gavà (Barcelona) · 3rd Sam Va Lentín Tournament 2027'
  }
};
