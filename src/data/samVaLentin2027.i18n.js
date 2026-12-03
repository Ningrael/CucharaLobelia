// src/data/samVaLentin2027.i18n.js
// Fuente única de verdad trilingüe (ES | CAT | EN) para el 3º Torneo de Parejas Sam Va Lentín (2027)

export const SAM_EVENT_CONFIG = {
  mapsUrl: 'https://maps.app.goo.gl/bZ5RPMztxMeBDyaw5',
  // Almacenado como códigos ASCII para no exponer el teléfono en texto plano a scrapers/bots
  bizumCodes: [54, 49, 51, 32, 48, 49, 56, 32, 54, 48, 57],
  amonsulUrl: 'https://amonsul.netlify.app/detalle-evento/1321',
  scenariosUrl: 'https://ningrael.github.io/CucharaLobelia',
  rulesPdfUrl: '/CucharaLobelia/sam-va-lentin-2027/Bases_Sam_Va_Lentin_2027.pdf',
  rulesPdfByLang: {
    es: '/CucharaLobelia/sam-va-lentin-2027/Bases_Sam_Va_Lentin_2027.pdf',
    ca: '/CucharaLobelia/sam-va-lentin-2027/Bases_Sam_Va_Lentin_2027_CA.pdf',
    en: '/CucharaLobelia/sam-va-lentin-2027/Bases_Sam_Va_Lentin_2027_EN.pdf'
  }
};

export function decodeBizumPhone() {
  return String.fromCharCode(...SAM_EVENT_CONFIG.bizumCodes);
}

export const SAM_TRANSLATIONS = {
  es: {
    metaTitle: '3º Torneo de Parejas Sam Va Lentín (2027) — Asociación Tessen',
    organizerBadge: 'Asociación Tessen · Gavà',
    appCardTitle: 'Herramientas de Juego y Escenarios',
    appCardDesc: 'Misiones 2vs2, calculadora de dados, ligas y referí de reglas',
    heroTitle: '3º Torneo de Parejas Sam Va Lentín',
    heroSubtitle: '21 de febrero de 2027 · Asociación Tessen (Gavà, Barcelona)',
    heroMeta: '2 fuerzas de 400 pts · 20 Parejas (10 Luz / 10 Oscuridad) + 2 Comodines · Cierre: 30 Ene 2027',
    homeCards: [
      { id: 'signup', icon: '📝', title: 'Inscripción & Cómo Llegar', desc: 'AmonSul, Bizum, Google Maps y QR' },
      { id: 'rules', icon: '📜', title: 'Reglamento Oficial 2027', desc: 'Bases íntegras del torneo y descarga PDF' },
      { id: 'doubles', icon: '⚔️', title: 'Guía Reglas de Parejas (2vs2)', desc: 'Doubles Events y escenarios oficiales' },
      { id: 'rosters', icon: '🛡️', title: 'Parejas y Listas (Luz vs Oscuridad)', desc: '10 Luz · 10 Oscuridad · 2 Comodines' }
    ],
    nav: {
      home: 'Inicio',
      signup: 'Inscripción',
      rules: 'Bases',
      doubles: '2vs2',
      rosters: 'Parejas'
    },
    viewFlyer: 'Ver cartel oficial 2027',
    venueTitle: 'Cómo llegar a la Sede',
    venueName: 'Asociación Tessen (Gavà)',
    venueAddress: 'Rambla de Joaquim Vayreda, 31, Planta 2 · 08850 Gavà, Barcelona',
    venueMapsBtn: 'Abrir en Google Maps',
    qrTitle: 'Grupo de WhatsApp del Torneo',
    qrDesc: 'Escanea el código QR con tu móvil para unirte al grupo oficial.',
    signupTitle: 'Inscripción en 2 Pasos',
    signupIntro: 'Únicamente el pago de la inscripción asegura la plaza. La prioridad para elegir bando sigue el orden de inscripción fehaciente (AmonSul + pago). Fecha límite: 30 de enero de 2027.',
    step1Title: '1. Registro en AmonSul',
    step1Desc: 'Inscríbete con tu pareja en AmonSul y carga vuestra lista en formato imagen.',
    amonsulBtn: 'Ir a AmonSul',
    step2Title: '2. Pago por Bizum + Aviso',
    step2Price: '20€ por jugador (socios 15€)',
    step2Desc: 'Realiza el BIZUM a Matías Alejandro Sosa y avisa por WhatsApp al realizarlo para llevar el control.',
    revealPhoneBtn: '👁️ Ver teléfono para Bizum',
    copyPhoneBtn: 'Copiar teléfono',
    copiedPhoneMsg: '¡Teléfono copiado!',
    rulesHeaderTitle: '3º TORNEO DE PAREJAS SAM VA LENTIN',
    rulesOpenPdfBtn: 'Ver / Descargar PDF',
    rulesIndexTitle: 'Índice rápido',
    rulesBackToIndex: '⬆️ Índice',
    rulesMetaLines: [
      { label: 'FECHA:', value: '21 de febrero de 2027.' },
      { label: 'ORGANIZADORES:', value: 'Asociación Tessen' },
      { label: 'LUGAR:', value: 'Asociación Tessen Gava.' },
      { label: 'PLAZAS:', value: '20 parejas.' },
      { label: 'INSCRIPCIÓN:', value: '20€ por jugador (socios 15€). Únicamente el pago de la inscripción asegura la plaza. En caso de que el jugador no pueda asistir al evento, el importe de la inscripción no se devolverá a dicho jugador si ello produce un perjuicio económico a la organización.' },
      { label: '', value: 'El 75% de la recaudación irá destinada a premios. El 25% restante irá destinado a la compra de materiales para el torneo (como mesas, tapetes y escenografía).' },
      { label: '', value: 'El pago se realizará mediante BIZUM a Matías Alejandro Sosa (se ruega avisar por whatsapp cuando se haga para llevar el control).', hasBizumReveal: true },
      { label: '', value: 'Además del pago deberán inscribirse a través de la web AmonSul: https://amonsul.netlify.app/mis-partidas' },
      { label: 'FECHA LÍMITE DE PAGO:', value: '30 de enero de 2027.' },
      { label: 'FECHA LÍMITE DE ENTREGA DE LISTAS:', value: '30 de enero de 2027.' }
    ],
    rulesLiteralHeading: 'DATOS DE INTERÉS: BASES',
    rulesSections: [
      {
        id: 'listas',
        tab: '1. Listas',
        title: '1.- LISTAS:',
        paragraphs: [
          'Constará de dos fuerzas de 400 puntos, ambas deben pertenecer a la misma lista según las reglas del libro Matched Play 2025',
          'Se confeccionarán según lo establecido en los Armies de ESDLA; Tierra media y El Hobbit, así como en las FAQs y erratas, y cualesquiera otros perfiles, libros y materiales oficiales de Games Workshop que se hayan publicado y se encuentren en vigor hasta la fecha límite de la entrega de listas incluidos suplementos legacy.',
          'Además de lo expuesto, existirán las siguientes restricciones:',
          '• El equipo de las miniaturas tiene que ser lo suficientemente claro para evitar confusiones en los rivales. Se permiten proxys y miniaturas de marcas alternativas siempre y cuando representen con suficiente claridad al modelo oficial',
          'Las listas se cargarán a través de la web https://amonsul.netlify.app/ siguiendo el formato imagen generado por: https://v2024.mesbg-list-builder.com/rosters',
          'El pago de la inscripción o el envío de la lista fuera del plazo establecido conlleva una penalización para el jugador consistente en un punto de torneo por cada día de retraso. (Aunque también podría conllevar la cancelación de su inscripción).',
          'El torneo respetara Luz/Oscuridad y se dará prioridad para elegir bando según se vayan inscribiendo de forma fehaciente (tanto amonsul como pago). Por lo que inscribirse pronto asegura sitio en la faccion de tu elección.'
        ]
      },
      {
        id: 'horario',
        tab: '2. Horario',
        title: '2.- HORARIO:',
        paragraphs: [
          '09:00h-09:15h Apertura de puertas y recepción de participantes.',
          '09:15h-11:45h Primera partida.',
          '11:45h-12:00h Emparejamientos de la segunda ronda',
          '12:00h-14:30h Segunda partida',
          '14:30h-16:00h Descanso para comer y emparejamientos 3º',
          '16:00h-18:30h Tercera partida',
          '18:30h-19:00h Entrega de Trofeos y diplomas; además de sorteos',
          '*Horarios orientativos y sujetos a cambios.'
        ]
      },
      {
        id: 'escenarios',
        tab: '3. Escenarios',
        title: '3.- ESCENARIOS',
        paragraphs: [
          'Serán tres, escogidos entre los 6 mapas de parejas del viejo manual de Matched Play 2025 usando https://ningrael.github.io/CucharaLobelia'
        ]
      },
      {
        id: 'desarrollo',
        tab: '4. Desarrollo',
        title: '4.- DESARROLLO DEL TORNEO',
        paragraphs: [
          'Los emparejamientos de primera ronda se realizarán por sorteo. A partir de la segunda ronda se mantendrá el sistema suizo.',
          'Se respetarán emparejamientos Luz vs Oscuridad la elección de bandos se hará por orden de inscripción. Los primeros inscriptos son los que primero eligen bando',
          'Se disputarán tres partidas de dos horas y media de duración cada una, dos por la mañana y una por la tarde. Para garantizar el cumplimiento del horario antes expuesto, la organización se reserva el derecho de avisar que se juega el último turno según criterio propio. Dicho esto, se anuncia que se será especialmente escrupuloso con el tiempo, por respeto al resto de jugadores.',
          'En caso de discrepancias entre jugadores dentro de la partida, el criterio de los organizadores será definitivo. Contradecirlo, así como mantener una actitud antideportiva, podrá suponer la penalización de una derrota decisiva en la partida (con victoria decisiva para el rival) o la descalificación del torneo.'
        ]
      },
      {
        id: 'puntuacion',
        tab: '5. Puntuación',
        title: '5.- PUNTUACIÓN:',
        paragraphs: [
          '- Victoria: 3 Puntos.',
          '- Empate: 1 punto.',
          '- Derrota: 0 Puntos.',
          'Pintura y personalización: Todas las miniaturas tienen que estar pintadas y con su correspondiente peana terminada. Miniaturas que se traigan sin pintar, serán retiradas como baja al incio de la partida.',
          'Se seguirá todo lo planteado y recomendado en el libro Matched Play Guide en cuanto a sistema de puntuación y criterios de desempate, priorizando, por este orden, la diferencia de Puntos de Victoria, el total de Puntos de Victoria obtenidos durante el torneo y el número de líderes eliminados. Si persistiera el empate, la organización tomará una decisión razonada.'
        ]
      },
      {
        id: 'artistica',
        tab: '6. Artística',
        title: '6.- Premios, trofeos y artística:',
        paragraphs: [
          'Los jugadores que lo deseen podrán participar en el concurso para elegir al Ejército mejor pintado y a la miniatura mejor pintada.',
          '- Los ejércitos participantes se expondrán al acabar la segunda partida, identificando debidamente a qué jugador pertenecen.',
          'Los premios serán elegidos por los propios jugadores, quienes podrán optar a completar una papeleta con su voto de mejor ejercito y mejor miniatura.',
          'También se dará un diploma a mejor trasfondo, entre todos aquellos que presenten un trasfondo de sus ejércitos. El trasfondo debe tener un máximo de media carilla de word. (Al recibir el premio deberá leer el trasfondo al público)'
        ]
      },
      {
        id: 'premios',
        tab: '7. Premios',
        title: '7.- PREMIOS:',
        paragraphs: [
          '• Pareja Campeona',
          '• Pareja Subcampeona',
          '• Pareja Tercera Clasificada',
          '• El Pincel Mágico: Premio al ejército mejor pintado.',
          '• El Pincel Heroico: Miniatura mejor pintada.',
          '• La pluma más fuerte que la espada: Mejor trasfondo.',
          'Con la recaudación restante de las inscripciones se harán sorteos. En los sorteos participan todos los participantes.'
        ]
      }
    ],
    doublesTitle: 'Reglas Clave en Parejas (Doubles Events)',
    doublesSubtitle: 'Resumen oficial para resolver dudas rápidas en mesa sin buscar en el manual.',
    doublesCards: [
      { num: '01', title: '400 + 400 pts (Sin compartir sobrantes)', badge: 'El Ejército', summary: 'Una única Lista de Ejército dividida en dos fuerzas de hasta 400 pts, una por jugador. Prohibido mezclar listas.', detail: 'Si el Jugador A gasta 395 pts, esos 5 pts sobrantes se pierden. El Jugador B sigue teniendo un tope estricto de 400 pts.' },
      { num: '02', title: 'Límite de Arcos y Arrojadizas Individual', badge: '33% por Fuerza', summary: 'El límite de arcos y armas arrojadizas se calcula por separado sobre cada fuerza de 400 pts.', detail: 'Nunca se suman ambas fuerzas para concentrar todos los arcos o arrojadizas en un solo jugador de la pareja.' },
      { num: '03', title: 'Fuerza Primaria y Secundaria', badge: 'Antes de desplegar', summary: 'Cada jugador designa un Héroe como General de su fuerza. Antes de tirar zonas de despliegue:', detail: 'El General con mayor Nivel Heroico hace que su fuerza sea la Primaria. Si empatan en Nivel Heroico, se tira 1D6 (repitiendo empates).' },
      { num: '04', title: 'Las 2 Excepciones Oficiales', badge: 'Casos Especiales', summary: '1) General fijo por lista: si la lista obliga a un Héroe concreto como General, su fuerza es siempre la Primaria (sin dado).', detail: '2) Partida de Guerra única (ej. La Compañía): se divide lo más igualada posible antes del torneo (división fija todo el evento); el lado con el General es la Primaria.' },
      { num: '05', title: 'Líder Conjunto y Punto de Ruptura', badge: 'En Partida', summary: 'El General de la Fuerza Primaria es el Líder (Leader) de todo el Ejército conjunto durante esa partida.', detail: 'El Punto de Ruptura (Breaking) se calcula siempre sobre el total de miniaturas del Ejército completo, no por fuerza individual.' }
    ],
    doublesScenariosBtn: 'Ver los 6 Mapas de Parejas',
    rostersTitle: 'Parejas: Luz vs Oscuridad',
    rostersSubtitle: 'Toca cualquier fila para ver los miembros y abrir su lista en PDF.',
    colLuz: '☀️ LUZ (10)',
    colOscuridad: '👁️ OSCURIDAD (10)',
    colComodin: '⚖️ COMODINES (2)',
    comodinDesc: 'Jugarán con el bando que haga falta el día del torneo.',
    slotEmptyTitle: 'Plaza disponible',
    slotPendingMembers: 'Miembros por confirmar · Se publicarán tras el cierre del 30 de enero de 2027.',
    modalMembersLabel: 'Miembros de la pareja',
    modalFactionLabel: 'Lista de Ejército',
    modalViewPdfBtn: '📄 Ver Lista (PDF)',
    modalPdfPendingBtn: '📄 Lista PDF disponible tras el 30 de enero'
  },
  ca: {
    metaTitle: '3r Torneig de Parelles Sam Va Lentín (2027) — Associació Tessen',
    organizerBadge: 'Associació Tessen · Gavà',
    appCardTitle: 'Eines de Joc i Escenaris',
    appCardDesc: 'Missions 2vs2, calculadora de daus, lligues i àrbitre de regles',
    heroTitle: '3r Torneig de Parelles Sam Va Lentín',
    heroSubtitle: '21 de febrer de 2027 · Associació Tessen (Gavà, Barcelona)',
    heroMeta: '2 forces de 400 pts · 20 Parelles (10 Llum / 10 Foscor) + 2 Comodins · Tancament: 30 Gen 2027',
    homeCards: [
      { id: 'signup', icon: '📝', title: 'Inscripció & Com Arribar', desc: 'AmonSul, Bizum, Google Maps i QR' },
      { id: 'rules', icon: '📜', title: 'Reglament Oficial 2027', desc: 'Bases íntegres del torneig i descàrrega PDF' },
      { id: 'doubles', icon: '⚔️', title: 'Guia Regles de Parelles (2vs2)', desc: 'Doubles Events i escenaris oficials' },
      { id: 'rosters', icon: '🛡️', title: 'Parelles i Llistes (Llum vs Foscor)', desc: '10 Llum · 10 Foscor · 2 Comodins' }
    ],
    nav: {
      home: 'Inici',
      signup: 'Inscripció',
      rules: 'Bases',
      doubles: '2vs2',
      rosters: 'Parelles'
    },
    viewFlyer: 'Veure cartell oficial 2027',
    venueTitle: 'Com arribar a la Seu',
    venueName: 'Associació Tessen (Gavà)',
    venueAddress: 'Rambla de Joaquim Vayreda, 31, Planta 2 · 08850 Gavà, Barcelona',
    venueMapsBtn: 'Obrir a Google Maps',
    qrTitle: 'Grup de WhatsApp del Torneig',
    qrDesc: 'Escaneja el codi QR amb el mòbil per unir-te al grup oficial.',
    signupTitle: 'Inscripció en 2 Passos',
    signupIntro: 'Només el pagament de la inscripció assegura la plaça. La prioritat per triar bàndol segueix l’ordre d’inscripció fefaent (AmonSul + pagament). Data límit: 30 de gener de 2027.',
    step1Title: '1. Registre a AmonSul',
    step1Desc: 'Inscriu-te amb la teva parella a AmonSul i puja la vostra llista en format imatge.',
    amonsulBtn: 'Anar a AmonSul',
    step2Title: '2. Pagament per Bizum + Avís',
    step2Price: '20€ per jugador (socis 15€)',
    step2Desc: 'Fes el BIZUM a Matías Alejandro Sosa i avisa per WhatsApp en fer-ho per portar el control.',
    revealPhoneBtn: '👁️ Veure telèfon per a Bizum',
    copyPhoneBtn: 'Copiar telèfon',
    copiedPhoneMsg: 'Telèfon copiat!',
    rulesHeaderTitle: '3r TORNEIG DE PARELLES SAM VA LENTIN',
    rulesOpenPdfBtn: 'Veure / Descarregar PDF',
    rulesIndexTitle: 'Índex ràpid',
    rulesBackToIndex: '⬆️ Índex',
    rulesMetaLines: [
      { label: 'DATA:', value: '21 de febrer de 2027.' },
      { label: 'ORGANITZADORS:', value: 'Associació Tessen' },
      { label: 'LLOC:', value: 'Associació Tessen Gava.' },
      { label: 'PLACES:', value: '20 parelles.' },
      { label: 'INSCRIPCIÓ:', value: '20€ per jugador (socis 15€). Únicament el pagament de la inscripció assegura la plaça. En cas que el jugador no pugui assistir a l’esdeveniment, l’import de la inscripció no es retornarà a aquest jugador si això produeix un perjudici econòmic a l’organització.' },
      { label: '', value: 'El 75% de la recaptació anirà destinada a premis. El 25% restant anirà destinat a la compra de materials per al torneig (com taules, tapets i escenografia).' },
      { label: '', value: 'El pagament es realitzarà mitjançant BIZUM a Matías Alejandro Sosa (es prega avisar per whatsapp quan es faci per portar el control).', hasBizumReveal: true },
      { label: '', value: 'A més del pagament hauran d’inscriure’s a través del web AmonSul: https://amonsul.netlify.app/mis-partidas' },
      { label: 'DATA LÍMIT DE PAGAMENT:', value: '30 de gener de 2027.' },
      { label: 'DATA LÍMIT D’ENTREGA DE LLISTES:', value: '30 de gener de 2027.' }
    ],
    rulesLiteralHeading: 'DADES D’INTERÈS: BASES',
    rulesSections: [
      {
        id: 'listas',
        tab: '1. Llistes',
        title: '1.- LLISTES:',
        paragraphs: [
          'Constarà de dues forces de 400 punts, ambdues han de pertànyer a la mateixa llista segons les regles del llibre Matched Play 2025',
          'Es confeccionaran segons el que estableixen els Armies d’ESDLA; Terra Mitjana i El Hobbit, així com les FAQs i errates, i qualssevol altres perfils, llibres i materials oficials de Games Workshop que s’hagin publicat i es trobin en vigor fins a la data límit de l’entrega de llistes inclosos suplements legacy.',
          'A més del que s’ha exposat, existiran les següents restriccions:',
          '• L’equipament de les miniatures ha de ser prou clar per evitar confusions en els rivals. Es permeten proxys i miniatures de marques alternatives sempre que representin amb prou claredat el model oficial',
          'Les llistes es carregaran a través del web https://amonsul.netlify.app/ seguint el format imatge generat per: https://v2024.mesbg-list-builder.com/rosters',
          'El pagament de la inscripció o l’enviament de la llista fora del termini establert comporta una penalització per al jugador consistent en un punt de torneig per cada dia de retard. (Encara que també podria comportar la cancel·lació de la seva inscripció).',
          'El torneig respectarà Llum/Foscor i es donarà prioritat per triar bàndol segons es vagin inscrivint de forma fefaent (tant amonsul com pagament). Per la qual cosa inscriure’s aviat assegura lloc a la facció de la teva elecció.'
        ]
      },
      {
        id: 'horario',
        tab: '2. Horari',
        title: '2.- HORARI:',
        paragraphs: [
          '09:00h-09:15h Obertura de portes i recepció de participants.',
          '09:15h-11:45h Primera partida.',
          '11:45h-12:00h Emparellaments de la segona ronda',
          '12:00h-14:30h Segona partida',
          '14:30h-16:00h Descans per dinar i emparellaments 3a',
          '16:00h-18:30h Tercera partida',
          '18:30h-19:00h Lliurament de Trofeus i diplomes; a més de sortejos',
          '*Horaris orientatius i subjectes a canvis.'
        ]
      },
      {
        id: 'escenarios',
        tab: '3. Escenaris',
        title: '3.- ESCENARIS',
        paragraphs: [
          'Seran tres, escollits entre els 6 mapes de parelles del vell manual de Matched Play 2025 usant https://ningrael.github.io/CucharaLobelia'
        ]
      },
      {
        id: 'desarrollo',
        tab: '4. Desenvolupament',
        title: '4.- DESENVOLUPAMENT DEL TORNEIG',
        paragraphs: [
          'Els emparellaments de primera ronda es realitzaran per sorteig. A partir de la segona ronda es mantindrà el sistema suís.',
          'Es respectaran emparellaments Llum vs Foscor l’elecció de bàndols es farà per ordre d’inscripció. Els primers inscrits són els que primer trien bàndol',
          'Es disputaran tres partides de dues hores i mitja de durada cadascuna, dues al matí i una a la tarda. Per garantir el compliment de l’horari abans exposat, l’organització es reserva el dret d’avisar que es juga l’últim torn segons criteri propi. Dit això, s’anuncia que se serà especialment escrupolós amb el temps, per respecte a la resta de jugadors.',
          'En cas de discrepàncies entre jugadors dins la partida, el criteri dels organitzadors serà definitiu. Contradir-lo, així com mantenir una actitud antiesportiva, podrà suposar la penalització d’una derrota decisiva en la partida (amb victòria decisiva per al rival) o la desqualificació del torneig.'
        ]
      },
      {
        id: 'puntuacion',
        tab: '5. Puntuació',
        title: '5.- PUNTUACIÓ:',
        paragraphs: [
          '- Victòria: 3 Punts.',
          '- Empat: 1 punt.',
          '- Derrota: 0 Punts.',
          'Pintura i personalització: Totes les miniatures han d’estar pintades i amb la seva corresponent peana acabada. Miniatures que es portin sense pintar, seran retirades com a baixa a l’inici de la partida.',
          'Se seguirà tot el plantejat i recomanat al llibre Matched Play Guide pel que fa a sistema de puntuació i criteris de desempat, prioritzant, per aquest ordre, la diferència de Punts de Victòria, el total de Punts de Victòria obtinguts durant el torneig i el nombre de líders eliminats. Si persistís l’empat, l’organització prendrà una decisió raonada.'
        ]
      },
      {
        id: 'artistica',
        tab: '6. Artística',
        title: '6.- Premis, trofeus i artística:',
        paragraphs: [
          'Els jugadors que ho desitgin podran participar en el concurs per triar l’Exèrcit millor pintat i la miniatura millor pintada.',
          '- Els exèrcits participants s’exposaran en acabar la segona partida, identificant degudament a quin jugador pertanyen.',
          'Els premis seran escollits pels propis jugadors, els quals podran optar a completar una papereta amb el seu vot de millor exèrcit i millor miniatura.',
          'També es donarà un diploma a millor rerefons, entre tots aquells que presentin un rerefons dels seus exèrcits. El rerefons ha de tenir un màxim de mitja carilla de word. (En rebre el premi haurà de llegir el rerefons al públic)'
        ]
      },
      {
        id: 'premios',
        tab: '7. Premis',
        title: '7.- PREMIS:',
        paragraphs: [
          '• Parella Campiona',
          '• Parella Subcampiona',
          '• Parella Tercera Classificada',
          '• El Pinzell Màgic: Premi a l’exèrcit millor pintat.',
          '• El Pinzell Heroic: Miniatura millor pintada.',
          '• La ploma més forta que l’espasa: Millor rerefons.',
          'Amb la recaptació restant de les inscripcions es faran sortejos. Als sortejos hi participen tots els participants.'
        ]
      }
    ],
    doublesTitle: 'Regles Clau en Parelles (Doubles Events)',
    doublesSubtitle: 'Resum oficial per resoldre dubtes ràpids a taula sense buscar al manual.',
    doublesCards: [
      { num: '01', title: '400 + 400 pts (Sense compartir sobrants)', badge: 'L’Exèrcit', summary: 'Una única Llista d’Exèrcit dividida en dues forces de fins a 400 pts, una per jugador. Prohibit barrejar llistes.', detail: 'Si el Jugador A gasta 395 pts, aquests 5 pts sobrants es perden. El Jugador B segueix tenint un límit estricte de 400 pts.' },
      { num: '02', title: 'Límit d’Arcs i Llancívoles Individual', badge: '33% per Força', summary: 'El límit d’arcs i armes llancívoles es calcula per separat sobre cada força de 400 pts.', detail: 'Mai no se sumen ambdues forces per concentrar tots els arcs o llancívoles en un sol jugador de la parella.' },
      { num: '03', title: 'Força Primària i Secundària', badge: 'Abans de desplegar', summary: 'Cada jugador designa un Heroi com a General de la seva força. Abans de tirar zones de desplegament:', detail: 'El General amb major Nivell Heroic fa que la seva força sigui la Primària. Si empaten en Nivell Heroic, es tira 1D6 (repetint empats).' },
      { num: '04', title: 'Les 2 Excepcions Oficials', badge: 'Casos Especials', summary: '1) General fix per llista: si la llista obliga un Heroi concret com a General, la seva força és sempre la Primària (sense dau).', detail: '2) Partida de Guerra única (ex. La Companyia): es divideix tan igualada com sigui possible abans del torneig (divisió fixa tot l’esdeveniment); el costat amb el General és la Primària.' },
      { num: '05', title: 'Líder Conjunt i Punt de Ruptura', badge: 'En Partida', summary: 'El General de la Força Primària és el Líder (Leader) de tot l’Exèrcit conjunt durant aquella partida.', detail: 'El Punt de Ruptura (Breaking) es calcula sempre sobre el total de miniatures de l’Exèrcit complet, no per força individual.' }
    ],
    doublesScenariosBtn: 'Veure els 6 Mapes de Parelles',
    rostersTitle: 'Parelles: Llum vs Foscor',
    rostersSubtitle: 'Toca qualsevol fila per veure els membres i obrir la llista en PDF.',
    colLuz: '☀️ LLUM (10)',
    colOscuridad: '👁️ FOSCOR (10)',
    colComodin: '⚖️ COMODINS (2)',
    comodinDesc: 'Jugaran amb el bàndol que calgui el dia del torneig.',
    slotEmptyTitle: 'Plaça disponible',
    slotPendingMembers: 'Membres per confirmar · Es publicaran després del tancament del 30 de gener de 2027.',
    modalMembersLabel: 'Membres de la parella',
    modalFactionLabel: 'Llista d’Exèrcit',
    modalViewPdfBtn: '📄 Veure Llista (PDF)',
    modalPdfPendingBtn: '📄 Llista PDF disponible després del 30 de gener'
  },
  en: {
    metaTitle: '3rd Sam Va Lentín Doubles Tournament (2027) — Asociación Tessen',
    organizerBadge: 'Asociación Tessen · Gavà',
    appCardTitle: 'Game Tools & Scenarios',
    appCardDesc: '2v2 missions, dice calculator, leagues & rules referee',
    heroTitle: '3rd Sam Va Lentín Doubles Tournament',
    heroSubtitle: 'February 21, 2027 · Asociación Tessen (Gavà, Barcelona)',
    heroMeta: '2 × 400 pts forces · 20 Teams (10 Good / 10 Evil) + 2 Wildcards · Deadline: Jan 30, 2027',
    homeCards: [
      { id: 'signup', icon: '📝', title: 'Registration & Venue', desc: 'AmonSul, Bizum, Google Maps & QR' },
      { id: 'rules', icon: '📜', title: 'Official Rules 2027', desc: 'Full tournament rules & PDF download' },
      { id: 'doubles', icon: '⚔️', title: 'Doubles Rules Guide (2v2)', desc: 'Doubles Events & official scenarios' },
      { id: 'rosters', icon: '🛡️', title: 'Teams & Lists (Good vs Evil)', desc: '10 Good · 10 Evil · 2 Wildcards' }
    ],
    nav: {
      home: 'Home',
      signup: 'Sign Up',
      rules: 'Rules',
      doubles: '2v2',
      rosters: 'Teams'
    },
    viewFlyer: 'View official 2027 flyer',
    venueTitle: 'How to Get to the Venue',
    venueName: 'Asociación Tessen (Gavà)',
    venueAddress: 'Rambla de Joaquim Vayreda, 31, 2nd Floor · 08850 Gavà, Barcelona',
    venueMapsBtn: 'Open in Google Maps',
    qrTitle: 'Tournament WhatsApp Group',
    qrDesc: 'Scan the QR code with your phone camera to join the official players group.',
    signupTitle: '2-Step Registration',
    signupIntro: 'Only payment secures a spot. Alignment priority follows strict order of completed registration (AmonSul + payment). Deadline: January 30, 2027.',
    step1Title: '1. AmonSul Registration',
    step1Desc: 'Register your team on AmonSul and upload your army list in image format.',
    amonsulBtn: 'Go to AmonSul',
    step2Title: '2. Bizum Payment + Notice',
    step2Price: '€20 per player (€15 members)',
    step2Desc: 'Send BIZUM to Matías Alejandro Sosa and notify via WhatsApp upon payment.',
    revealPhoneBtn: '👁️ Reveal Bizum phone',
    copyPhoneBtn: 'Copy phone',
    copiedPhoneMsg: 'Phone copied!',
    rulesHeaderTitle: '3RD SAM VA LENTIN DOUBLES TOURNAMENT',
    rulesOpenPdfBtn: 'View / Download PDF',
    rulesIndexTitle: 'Quick Index',
    rulesBackToIndex: '⬆️ Index',
    rulesMetaLines: [
      { label: 'DATE:', value: 'February 21, 2027.' },
      { label: 'ORGANIZERS:', value: 'Asociación Tessen' },
      { label: 'VENUE:', value: 'Asociación Tessen Gava.' },
      { label: 'SLOTS:', value: '20 teams.' },
      { label: 'ENTRY FEE:', value: '€20 per player (€15 members). Only payment secures a spot. If a player cannot attend, the fee will not be refunded if it causes economic harm to the organization.' },
      { label: '', value: '75% of proceeds will go to prizes. The remaining 25% will go to purchasing tournament materials (tables, mats, and terrain).' },
      { label: '', value: 'Payment via BIZUM to Matías Alejandro Sosa (please notify via WhatsApp when sent).', hasBizumReveal: true },
      { label: '', value: 'In addition to payment, players must register via AmonSul: https://amonsul.netlify.app/mis-partidas' },
      { label: 'PAYMENT DEADLINE:', value: 'January 30, 2027.' },
      { label: 'LIST SUBMISSION DEADLINE:', value: 'January 30, 2027.' }
    ],
    rulesLiteralHeading: 'KEY INFORMATION: RULES',
    rulesSections: [
      {
        id: 'listas',
        tab: '1. Lists',
        title: '1.- ARMY LISTS:',
        paragraphs: [
          'It will consist of two 400-point forces; both must belong to the same army list under the Matched Play 2025 book rules.',
          'Lists will be built according to the LOTR and The Hobbit Armies, FAQs and errata, and any other official Games Workshop profiles, books, and materials published and active by the list submission deadline, including Legacy supplements.',
          'In addition, the following restrictions apply:',
          '• Miniature wargear must be clear enough to avoid confusion for opponents. Proxies and alternative brand miniatures are allowed provided they clearly represent the official model.',
          'Lists will be uploaded via https://amonsul.netlify.app/ following the image format generated by: https://v2024.mesbg-list-builder.com/rosters',
          'Late payment or list submission incurs a penalty of one tournament point per day late. (Though it may also result in cancellation of registration).',
          'The tournament will respect Good/Evil pairings and alignment choice priority will follow strict order of completed registration (both AmonSul and payment). Early registration secures your chosen alignment.'
        ]
      },
      {
        id: 'horario',
        tab: '2. Schedule',
        title: '2.- SCHEDULE:',
        paragraphs: [
          '09:00h-09:15h Doors open and player check-in.',
          '09:15h-11:45h First round.',
          '11:45h-12:00h Round 2 pairings.',
          '12:00h-14:30h Second round.',
          '14:30h-16:00h Lunch break and Round 3 pairings.',
          '16:00h-18:30h Third round.',
          '18:30h-19:00h Trophies, diplomas, and raffles.',
          '*Indicative schedule subject to change.'
        ]
      },
      {
        id: 'escenarios',
        tab: '3. Scenarios',
        title: '3.- SCENARIOS',
        paragraphs: [
          'Three scenarios, chosen from the 6 doubles maps of the Matched Play 2025 manual using https://ningrael.github.io/CucharaLobelia'
        ]
      },
      {
        id: 'desarrollo',
        tab: '4. Structure',
        title: '4.- TOURNAMENT STRUCTURE',
        paragraphs: [
          'Round 1 pairings will be by random draw. From Round 2 onwards, Swiss system will be used.',
          'Good vs Evil pairings will be respected; alignment choice is by registration order. Early registrants choose alignment first.',
          'Three 2.5-hour rounds will be played, two in the morning and one in the afternoon. To keep the schedule, organizers reserve the right to call last turn at their discretion. Strict timekeeping will be enforced out of respect for all players.',
          'In case of rule disputes during a game, the organizers’ ruling is final. Arguing it or unsportsmanlike conduct may result in a decisive loss penalty or disqualification.'
        ]
      },
      {
        id: 'puntuacion',
        tab: '5. Scoring',
        title: '5.- SCORING:',
        paragraphs: [
          '- Win: 3 Points.',
          '- Draw: 1 point.',
          '- Loss: 0 Points.',
          'Painting and basing: All miniatures must be painted and with their corresponding base finished. Unpainted miniatures will be removed as casualties at the start of the game.',
          'Matched Play Guide scoring and tiebreakers will apply, prioritizing in this order: VP difference, total VPs scored during the tournament, and number of leaders slain. If still tied, the organization will make a reasoned decision.'
        ]
      },
      {
        id: 'artistica',
        tab: '6. Hobby',
        title: '6.- Awards, trophies & hobby:',
        paragraphs: [
          'Players who wish may enter the contest for Best Painted Army and Best Painted Miniature.',
          '- Participating armies will be displayed after Round 2, clearly identifying their player.',
          'Awards will be voted by the players themselves via ballot for best army and best miniature.',
          'A diploma for Best Background will also be awarded among submitted army backgrounds. Max length: half a Word page. (The winner must read the background aloud upon receiving the award)'
        ]
      },
      {
        id: 'premios',
        tab: '7. Awards',
        title: '7.- AWARDS:',
        paragraphs: [
          '• Champion Team',
          '• Runner-up Team',
          '• Third Place Team',
          '• El Pincel Mágico: Best Painted Army.',
          '• El Pincel Heroico: Best Painted Miniature.',
          '• La pluma más fuerte que la espada: Best Background.',
          'Raffles will be held for all participants with the remaining registration proceeds.'
        ]
      }
    ],
    doublesTitle: 'Key Doubles Rules (Doubles Events)',
    doublesSubtitle: 'Official quick-reference to resolve table questions instantly.',
    doublesCards: [
      { num: '01', title: '400 + 400 pts (No Sharing Leftovers)', badge: 'The Army', summary: 'A single Army List split into two forces of up to 400 pts, one per player. No mixing Army Lists.', detail: 'If Player A spends 395 pts, those 5 spare points are lost. Player B still has a strict 400 pts cap.' },
      { num: '02', title: 'Individual Bow & Throwing Weapon Limit', badge: '33% per Force', summary: 'Bow and Throwing Weapon limits are calculated separately for each 400-point force.', detail: 'You cannot combine both forces to concentrate all bows or throwing weapons into one player.' },
      { num: '03', title: 'Primary & Secondary Force', badge: 'Before Deployment', summary: 'Each player notes a Hero as General of their own force. Before rolling for deployment zones:', detail: 'The General with the higher Heroic Tier automatically makes their force Primary. If tied, roll 1D6 (re-rolling ties).' },
      { num: '04', title: 'The 2 Official Exceptions', badge: 'Special Cases', summary: '1) Fixed Army General: if the Army List states a specific Hero is always the General, their force is always Primary (no roll).', detail: '2) Single Warband (e.g. The Fellowship): split as evenly as possible before the event (fixed all tournament); the side with the General is Primary.' },
      { num: '05', title: 'Joint Leader & Breaking Point', badge: 'In Game', summary: 'The General of the Primary Force is considered the Leader of the entire combined Army for that game.', detail: 'The Break Point is always calculated across the entire combined Army, not per individual force.' }
    ],
    doublesScenariosBtn: 'View the 6 Doubles Scenarios',
    rostersTitle: 'Teams: Good vs Evil',
    rostersSubtitle: 'Tap any row to view the team members and open their army list PDF.',
    colLuz: '☀️ GOOD (10)',
    colOscuridad: '👁️ EVIL (10)',
    colComodin: '⚖️ WILDCARDS (2)',
    comodinDesc: 'Will play whichever alignment is needed on tournament day.',
    slotEmptyTitle: 'Available slot',
    slotPendingMembers: 'Members TBD · Will be published after January 30, 2027.',
    modalMembersLabel: 'Team members',
    modalFactionLabel: 'Army List',
    modalViewPdfBtn: '📄 View List (PDF)',
    modalPdfPendingBtn: '📄 List PDF available after Jan 30'
  }
};
