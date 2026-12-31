import { IconName } from '../shared/components/icon/icon.component';

export interface HomeHeroSlide {
  id: string;
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  description: string;
  primaryCta: { label: string; route: string };
  secondaryCta: { label: string; route: string };
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface ValuePillarItem {
  icon: IconName;
  title: string;
  description: string;
}

export interface SolutionDomainItem {
  code: string;
  title: string;
  brandsTag: string;
  icon: IconName;
  description: string;
  bullets: string[];
  route: string;
  imageUrl: string;
  imageAlt: string;
}

export interface FeaturedProductItem {
  id: string;
  badge: string;
  title: string;
  manufacturer: string;
  subtitle: string;
  description: string;
  specs: string[];
  route: string;
  ctaLabel: string;
  accent: 'green' | 'orange';
  imageUrl: string;
  imageAlt: string;
}

export interface TechnicalMetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface ColpaServiceItem {
  number: string;
  icon: IconName;
  title: string;
  description: string;
}

export const HOME_HERO_SLIDES: HomeHeroSlide[] = [
  {
    id: 'soluciones-integrales',
    eyebrow: 'Fire Innovation & Green Tech',
    titlePrefix: 'Soluciones tecnológicas ',
    titleHighlight: 'sostenibles y seguras',
    titleSuffix: ' para emergencias e industria',
    description:
      'Desarrollamos, integramos y comercializamos tecnologías avanzadas para protección contra incendios, control ambiental y aplicaciones industriales, con respaldo técnico especializado en Colombia.',
    primaryCta: { label: 'Explorar soluciones', route: '/f-500-ea' },
    secondaryCta: { label: 'Solicitar asesoría', route: '/contacto' },
    highlights: ['100 % Libre de Flúor / PFAS', 'NFPA 18A · Sin Halones', 'Acompañamiento técnico integral'],
    imageUrl: 'assets/images/products/ambiental-forestal.jpg',
    imageAlt: 'Respuesta sostenible y protección ambiental con soluciones COLPA',
  },
  {
    id: 'f500-encapsulador',
    eyebrow: 'Hazard Control Technologies — EE.UU.',
    titlePrefix: 'F-500 EA: ',
    titleHighlight: 'tecnología encapsuladora',
    titleSuffix: ' 100 % libre de flúor',
    description:
      'Agente encapsulador que cumple NFPA 18A. Control rápido de incendios multiclase, baterías de ion litio, derrames de hidrocarburos, olores ofensivos y descontaminación industrial.',
    primaryCta: { label: 'Conocer F-500 EA', route: '/f-500-ea' },
    secondaryCta: { label: 'Ver dosificaciones', route: '/f-500-ea' },
    highlights: ['Enfriamiento 649 °C a 53 °C', 'Hasta 97 % menos humo y hollín', 'Biodegradable y no corrosivo'],
    imageUrl: 'assets/images/products/f500-tko-nozzle.jpg',
    imageAlt: 'Boquilla TKO Nozzle para aplicación dosificada de F-500 EA',
  },
  {
    id: 'bonpet-localizada',
    eyebrow: 'Bonpet Systems d.o.o. — Eslovenia, UE',
    titlePrefix: 'Bonpet: ',
    titleHighlight: 'protección localizada',
    titleSuffix: ' manual y automática',
    description:
      'Solución europea base acuosa sin halones para respuesta inicial inmediata en tableros eléctricos (hasta 1.000 V), cuartos técnicos, cocinas, vehículos y espacios cerrados.',
    primaryCta: { label: 'Conocer Bonpet', route: '/bonpet' },
    secondaryCta: { label: 'Cotizar protección', route: '/contacto' },
    highlights: ['Activación térmica automática 85 °C ± 5 °C', 'Sin mantenimiento en ampollas', 'Clases A, B, C, D y K'],
    imageUrl: 'assets/images/products/bonpet-granada.jpg',
    imageAlt: 'Granada Bonpet 500 ml para respuesta manual inmediata',
  },
];

export const VALUE_PILLARS: ValuePillarItem[] = [
  {
    icon: 'shield',
    title: 'Enfoque técnico aplicado',
    description: 'Estructuramos soluciones acordes al riesgo, la criticidad del activo y las condiciones reales de operación.',
  },
  {
    icon: 'leaf',
    title: 'Sostenibilidad comprobada',
    description: 'Tecnologías limpias libres de flúor, PFAS y halones, diseñadas para cuidar la salud y el entorno.',
  },
  {
    icon: 'zap',
    title: 'Respuesta manual y automática',
    description: 'Alternativas portátiles, sobre ruedas, móviles, en gabinete y sistemas automáticos sin energía eléctrica.',
  },
  {
    icon: 'users',
    title: 'Acompañamiento integral',
    description: 'Respaldo técnico desde el análisis de la necesidad y recomendación hasta capacitación y soporte.',
  },
];

export const SOLUTION_DOMAINS: SolutionDomainItem[] = [
  {
    code: '01',
    title: 'Protección contra incendios',
    brandsTag: 'F-500 EA + Bonpet',
    icon: 'flame',
    description:
      'Control de incendios multiclase y riesgos críticos mediante encapsulamiento molecular y respuesta localizada manual o automática.',
    bullets: [
      'Incendios clases A, B, C, D y K',
      'Baterías de ion litio y paneles solares (para transformadores, consulte con COLPA)',
      'Control de vapores inflamables y espacios confinados',
    ],
    route: '/f-500-ea',
    imageUrl: 'assets/images/editorial/solucion-incendios.jpg',
    imageAlt: 'Brigadista con equipo SCBA aplicando F-500 EA con boquilla dosificadora TKO Nozzle sobre fuego industrial',
  },
  {
    code: '02',
    title: 'Soluciones ambientales',
    brandsTag: 'F-500 EA · Amigable con el ambiente',
    icon: 'leaf',
    description:
      'Intervención limpia y biodegradable para mitigación de impactos ambientales sin generar contaminación secundaria por flúor.',
    bullets: [
      'Control de olores ofensivos en plantas y residuos',
      'Control y encapsulamiento de derrames de hidrocarburos',
      'Remediación de suelos y fuentes hídricas contaminadas',
    ],
    route: '/f-500-ea',
    imageUrl: 'assets/images/editorial/solucion-ambiental.jpg',
    imageAlt: 'Operador con EPP completo aplicando F-500 EA con boquilla TKO Nozzle sobre derrame contenido con barreras amarillas en planta industrial',
  },
  {
    code: '03',
    title: 'Soluciones industriales',
    brandsTag: 'F-500 EA · Amigable con el ambiente',
    icon: 'factory',
    description:
      'Operaciones técnicas de limpieza, inertización y descontaminación en activos industriales de alta criticidad.',
    bullets: [
      'Descontaminación de equipos y procesos operativos',
      'Lavado técnico de superficies y eliminación de grasas',
      'Limpieza técnica en tanques y espacios confinados',
    ],
    route: '/f-500-ea',
    imageUrl: 'assets/images/editorial/solucion-industrial.jpg',
    imageAlt: 'Operador con casco, careta facial y traje impermeable aplicando F-500 EA con boquilla TKO Nozzle en lavado técnico de tanques industriales',
  },
];

export const FEATURED_PRODUCTS: FeaturedProductItem[] = [
  {
    id: 'f500-ea',
    badge: 'Hazard Control Technologies · EE.UU.',
    title: 'F-500 EA',
    manufacturer: 'Agente Encapsulador · NFPA 18A',
    subtitle: '100 % Libre de Flúor · Libre de PFAS · Biodegradable',
    description:
      'Tecnología de encapsulamiento molecular que enfría rápidamente, interrumpe los radicales libres y reduce drásticamente el humo, los carcinógenos y el riesgo de reignición.',
    specs: [
      'Concentrado en Jerrican (1 / 5 gal), Bidón (55 gal) e IBC (250 gal)',
      'Portátiles (0,8 a 3,5 gal), ruedas (10 gal), mochila batería 20 L',
      'Accesorios TKO Nozzle, Piercing Rod System y gabinetes en línea',
    ],
    route: '/f-500-ea',
    ctaLabel: 'Ver portafolio F-500 EA',
    accent: 'green',
    imageUrl: 'assets/images/products/f500-tko-nozzle.jpg',
    imageAlt: 'F-500 EA TKO Nozzle',
  },
  {
    id: 'bonpet',
    badge: 'Bonpet Systems d.o.o. · Eslovenia, UE',
    title: 'Bonpet',
    manufacturer: 'Protección Localizada Manual y Automática',
    subtitle: 'Base Acuosa · Sin Halones · Hasta 1.000 V',
    description:
      'Solución compacta y confiable que redefine la respuesta inicial en cuartos técnicos, tableros eléctricos, cocinas, vehículos y maquinaria sin dañar los equipos circundantes.',
    specs: [
      'Ampolla automática 600 ml (activación 85 °C ± 5 °C, 5 años sin mantenimiento)',
      'Sistemas automáticos B6 (6 L) y B12 (12 L) con bulbo de 68 °C',
      'Extintores portátiles BFE 2 L / 6 L y Granada manual 500 ml',
    ],
    route: '/bonpet',
    ctaLabel: 'Ver portafolio Bonpet',
    accent: 'orange',
    imageUrl: 'assets/images/products/bonpet-granada.jpg',
    imageAlt: 'Granada Bonpet 500 ml',
  },
];

export const TECHNICAL_METRICS: TechnicalMetricItem[] = [
  {
    value: '0 % Flúor',
    label: 'Libre de PFAS y halones',
    detail: 'F-500 EA biodegradable y no corrosivo; Bonpet base acuosa sin halones.',
  },
  {
    value: 'Hasta 97 %',
    label: 'Menos humo y hollín',
    detail: 'Resultado en pruebas del fabricante con F-500 EA.',
  },
  {
    value: 'Hasta 68 %',
    label: 'Mayor visibilidad operativa',
    detail: 'Resultado en pruebas de la Universidad de Clemson.',
  },
  {
    value: 'Menos agua',
    label: 'Menor escorrentía',
    detail: 'Controla el fuego con menos agua y deja menos residuos líquidos.',
  },
];

export const COLPA_SERVICES: ColpaServiceItem[] = [
  {
    number: '01',
    icon: 'info',
    title: 'Asesoría técnica',
    description: 'Evaluamos el riesgo, la criticidad del activo y las condiciones de operación.',
  },
  {
    number: '02',
    icon: 'wrench',
    title: 'Recomendación de configuración',
    description: 'Definimos la combinación óptima de agente, dosificación y equipos.',
  },
  {
    number: '03',
    icon: 'bag',
    title: 'Suministro especializado',
    description: 'Disponibilidad de portafolio oficial F-500 EA y Bonpet con respaldo directo.',
  },
  {
    number: '04',
    icon: 'award',
    title: 'Capacitación',
    description: 'Entrenamiento práctico en uso, dosificación y respuesta inicial para brigadas.',
  },
  {
    number: '05',
    icon: 'shield',
    title: 'Soporte técnico',
    description: 'Acompañamiento continuo antes, durante y después de la implementación.',
  },
];
