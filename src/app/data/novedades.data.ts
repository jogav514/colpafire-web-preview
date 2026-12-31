export type NewsCategory =
  | 'Todas'
  | 'Tecnología y Normativa'
  | 'Seguridad Industrial'
  | 'Movilidad Eléctrica'
  | 'Gestión Ambiental';

export interface NewsArticle {
  id: string;
  slug: string;
  category: Exclude<NewsCategory, 'Todas'>;
  dateLabel: string;
  readTime: string;
  featured?: boolean;
  title: string;
  excerpt: string;
  imageUrl: string;
  imageAlt: string;
  keyPoints: string[];
  body: string[];
  relatedRoute: string;
  relatedLabel: string;
}

export const NEWS_CATEGORIES: NewsCategory[] = [
  'Todas',
  'Tecnología y Normativa',
  'Seguridad Industrial',
  'Movilidad Eléctrica',
  'Gestión Ambiental',
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'nota-libre-pfas',
    slug: 'tecnologias-libres-de-fluor-pfas-estandar-proteccion',
    category: 'Tecnología y Normativa',
    dateLabel: '15 dic 2026 · Equipo técnico COLPA',
    readTime: '3 min de lectura',
    featured: true,
    title: 'Tecnologías libres de flúor (PFAS): el nuevo estándar en supresión de incendios',
    excerpt:
      'Por qué la industria está migrando de espumas fluoradas tradicionales hacia agentes encapsuladores biodegradables que cumplen NFPA 18A.',
    imageUrl: 'assets/images/novedades/nota-libre-pfas.jpg',
    imageAlt: 'Brigadista con EPP completo descargando extintor portátil F-500 EA libre de flúor sobre fuego industrial',
    keyPoints: [
      'Cero flúor y libre de PFAS: protege la salud de brigadas y fuentes hídricas.',
      'Encapsulamiento molecular que reduce humo, hollín y riesgo de reignición.',
      'Respaldo normativo internacional bajo NFPA 18A y pruebas UL/ULC.',
    ],
    body: [
      'La gestión moderna de emergencias industriales exige equilibrar máxima eficacia de extinción con responsabilidad ambiental y cuidado de la salud ocupacional. Durante décadas, las espumas tradicionales con compuestos fluorados (PFAS) generaron preocupación por su persistencia en suelos y agua.',
      'Las tecnologías encapsuladoras 100 % libres de flúor, como F-500 EA, representan una evolución técnica comprobada: actúan a nivel molecular formando micelas esféricas que neutralizan vapores inflamables, aceleran el enfriamiento y reducen significativamente el humo y los carcinógenos durante la intervención.',
      'Desde COLPA acompañamos a empresas, brigadas y responsables HSE en la transición ordenada hacia alternativas limpias, biodegradables y no corrosivas, adaptando dosificaciones y equipos a cada riesgo operativo.',
    ],
    relatedRoute: '/f-500-ea',
    relatedLabel: 'Conocer tecnología F-500 EA',
  },
  {
    id: 'nota-tableros-electricos',
    slug: 'proteccion-localizada-tableros-electricos-cuartos-tecnicos',
    category: 'Seguridad Industrial',
    dateLabel: '10 dic 2026 · Equipo técnico COLPA',
    readTime: '3 min de lectura',
    title: 'Protección localizada 24/7 en tableros eléctricos y cuartos técnicos',
    excerpt:
      'Cómo prevenir paradas críticas de operación mediante dispositivos de activación térmica autónoma sin energía eléctrica ni polvos abrasivos.',
    imageUrl: 'assets/images/novedades/nota-tableros-electricos.jpg',
    imageAlt: 'Técnico con casco, careta y guantes dieléctricos inspeccionando tablero eléctrico protegido con ampolla automática Bonpet',
    keyPoints: [
      'Activación térmica autónoma a 85 °C ± 5 °C en ampollas y a 68 °C estándar en sistemas B6/B12.',
      'Uso en presencia de equipos eléctricos hasta 1.000 V bajo condiciones del fabricante.',
      'Extinción limpia base acuosa sin halones que reduce daños secundarios y facilita la limpieza.',
    ],
    body: [
      'Un sobrecalentamiento o cortocircuito dentro de un tablero eléctrico o cuarto técnico puede escalar en segundos y detener líneas completas de producción o servicios esenciales, especialmente en horarios sin personal presente.',
      'La protección localizada autónoma con soluciones Bonpet permite actuar directamente en el foco del conato sin depender de electricidad, baterías ni cableado de detección, reduciendo el volumen de agente descargado.',
      'Al emplear una formulación base acuosa sin halones, se protege la integridad de los activos circundantes y se facilita la limpieza posterior para retomar la operación en menor tiempo.',
    ],
    relatedRoute: '/bonpet',
    relatedLabel: 'Explorar soluciones Bonpet',
  },
  {
    id: 'nota-baterias-litio',
    slug: 'retos-termicos-baterias-ion-litio-sistemas-bess',
    category: 'Movilidad Eléctrica',
    dateLabel: '4 dic 2026 · Equipo técnico COLPA',
    readTime: '4 min de lectura',
    title: 'Retos térmicos en baterías de ion litio y sistemas de almacenamiento BESS',
    excerpt:
      'Claves técnicas para el enfriamiento rápido y la mitigación de fuga térmica en flotas eléctricas, electrolineras y cuartos de baterías.',
    imageUrl: 'assets/images/novedades/nota-baterias-litio.jpg',
    imageAlt: 'Bombero con equipo SCBA aplicando niebla fina de F-500 EA sobre módulo de baterías de ion litio en fuga térmica',
    keyPoints: [
      'El enfriamiento profundo es determinante para frenar la propagación entre celdas.',
      'Reducción de tensión superficial para penetrar en puntos de alta temperatura.',
      'Menor escorrentía y mayor visibilidad para el personal de respuesta.',
    ],
    body: [
      'El crecimiento acelerado de la movilidad eléctrica, las electrolineras y los sistemas de almacenamiento de energía en baterías (BESS) introduce escenarios de incendio con dinámicas térmicas muy distintas a los combustibles convencionales.',
      'En estos eventos, la clave operativa radica en la capacidad de extraer calor rápidamente y controlar los gases liberados para evitar la reignición. Los agentes encapsuladores como F-500 EA al 3 % han sido evaluados internacionalmente precisamente por su desempeño en enfriamiento y control de vapores.',
      'Definir el equipamiento adecuado —desde extintores portátiles hasta boquillas dosificadoras o gabinetes en línea— requiere un diagnóstico previo de la carga energética y del entorno de instalación.',
    ],
    relatedRoute: '/f-500-ea',
    relatedLabel: 'Ver dosificaciones y equipos',
  },
  {
    id: 'nota-gestion-ambiental',
    slug: 'control-derrames-olores-remediacion-industrial-limpia',
    category: 'Gestión Ambiental',
    dateLabel: '28 nov 2026 · Equipo técnico COLPA',
    readTime: '3 min de lectura',
    title: 'Control de derrames, olores ofensivos y remediación limpia en industria',
    excerpt:
      'Aplicaciones ambientales e industriales que van más allá de la extinción: inertización de hidrocarburos, mitigación de olores y limpieza técnica.',
    imageUrl: 'assets/images/novedades/nota-gestion-ambiental.jpg',
    imageAlt: 'Especialista ambiental evaluando calidad de agua junto a instalación industrial sostenible',
    keyPoints: [
      'Derrames de combustible: 1 parte de F-500 EA, 8 de combustible y 40 de agua para neutralización y remediación.',
      'Mitigación de olores ofensivos y lavado técnico de superficies al 0,5 % – 1 %.',
      'Formulación 100 % biodegradable compatible con la gestión ambiental responsable.',
    ],
    body: [
      'Además de la atención de emergencias contra incendios, muchas operaciones industriales enfrentan desafíos cotidianos en el manejo de derrames de hidrocarburos, emisiones de olores ofensivos en plantas de residuos y limpieza técnica en tanques o espacios confinados.',
      'Gracias a su acción molecular encapsuladora y biodegradabilidad, F-500 EA permite inertizar vapores inflamables en derrames, apoyar procesos de remediación de suelos o fuentes hídricas y reducir olores sin introducir contaminantes fluorados.',
      'Nuestro equipo técnico diseña protocolos y configuraciones específicas para integrar estas capacidades dentro de los planes de contingencia ambiental de cada organización.',
    ],
    relatedRoute: '/contacto',
    relatedLabel: 'Solicitar asesoría ambiental',
  },
];
