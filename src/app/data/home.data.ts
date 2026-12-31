import { IconName } from '../shared/components/icon/icon.component';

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
  fragment?: string;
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
    fragment: 'aplicaciones-industriales',
    imageUrl: 'assets/images/editorial/solucion-industrial.jpg',
    imageAlt: 'Operador con casco, careta facial y traje impermeable aplicando F-500 EA con boquilla TKO Nozzle en lavado técnico de tanques industriales',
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
