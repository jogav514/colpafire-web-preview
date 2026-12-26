import { IconName } from '../shared/components/icon/icon.component';

export interface F500Mechanism {
  icon: IconName;
  title: string;
  description: string;
}

export interface F500DosageItem {
  rate: string;
  title: string;
  applications: string[];
}

export interface F500ComparisonRow {
  criterion: string;
  f500: string;
  water: string;
  foam: string;
}

export interface F500EquipmentCard {
  category: string;
  title: string;
  subtitle: string;
  specs: string[];
  imageUrl?: string;
}

export const F500_DATA = {
  eyebrow: 'Hazard Control Technologies — Estados Unidos',
  title: 'F-500 EA',
  subtitle: 'Tecnología encapsuladora: ciencia molecular a tu servicio.',
  badges: ['100 % Libre de Flúor', 'Libre de PFAS', 'Biodegradable', 'No corrosivo', 'NFPA 18A'],
  intro:
    'F-500 EA es un agente encapsulador de última generación que actúa simultáneamente sobre los cuatro elementos del tetraedro del fuego, brindando control rápido, enfriamiento extremo y protección ambiental sin compuestos fluorados.',
  mechanisms: [
    {
      icon: 'shield',
      title: 'Poder de encapsulamiento',
      description:
        'Encapsula hidrocarburos y combustibles a nivel molecular, neutralizando vapores inflamables y reduciendo drásticamente el riesgo de reignición.',
    },
    {
      icon: 'zap',
      title: 'Reducción rápida de temperatura',
      description:
        'Acelera la transferencia térmica y enfría superficies críticas de forma drástica (referencia de 649 °C a 53 °C), minimizando la generación de vapor caliente.',
    },
    {
      icon: 'flame',
      title: 'Interrupción de radicales libres',
      description:
        'Interrumpe la reacción química en cadena de la combustión, logrando un control rápido del fuego (≈ 3 segundos en pruebas de referencia) y menor humo.',
    },
    {
      icon: 'leaf',
      title: 'No corrosivo, no tóxico y 100 % biodegradable',
      description:
        'Formulación 100 % libre de flúor y PFAS que protege la salud de los operadores, los equipos intervenidos y las fuentes hídricas.',
    },
  ] as F500Mechanism[],
  certifications: [
    'cULus Classified',
    'NFPA 18A',
    'U.S. EPA',
    'MSHA (U.S. Dept. of Labor)',
    'FAA (Federal Aviation Administration)',
    'MPA Dresden',
    'RINA (1861)',
  ],
  dosages: [
    {
      rate: '0,5 % a 1 %',
      title: 'Fuego Clase A y aplicaciones operativas',
      applications: [
        'Incendios de combustibles sólidos (Clase A)',
        'Lavado técnico de superficies y equipos',
        'Descontaminación de procesos operativos',
        'Control de olores ofensivos en plantas y residuos',
      ],
    },
    {
      rate: '3 %',
      title: 'Riesgos especiales, hidrocarburos y remediación',
      applications: [
        'Incendios Clases B, C, D y K',
        'Baterías de ion litio, transformadores y paneles solares',
        'Control y encapsulamiento de derrames inflamables',
        'Remediación de suelos y fuentes hídricas contaminadas por hidrocarburos',
      ],
    },
  ] as F500DosageItem[],
  comparison: [
    { criterion: 'Riesgo de reignición', f500: 'Menor riesgo (encapsulamiento molecular)', water: 'Alto riesgo', foam: 'Riesgo si se rompe la manta' },
    { criterion: 'Enfriamiento térmico', f500: 'Avanzado (649 °C a 53 °C)', water: 'Moderado con alto vapor', foam: 'Limitado' },
    { criterion: 'Control del fuego', f500: 'Rápido (≈ 3 segundos)', water: 'Lento en combustibles complejos', foam: 'Progresivo' },
    { criterion: 'Visibilidad en emergencia', f500: 'Hasta ≈ 68 % mayor visibilidad', water: 'Baja por humo y vapor', foam: 'Reducida' },
    { criterion: 'Humo y hollín', f500: '≈ 97 % menos humo y hollín', water: 'Alto nivel', foam: 'Moderado a alto' },
    { criterion: 'Exposición a carcinógenos', f500: '≈ 97 % menos carcinógenos', water: 'Sin encapsulamiento', foam: 'Presencia de subproductos' },
    { criterion: 'Escorrentía y consumo de agua', f500: '≈ 60 % menos escorrentía', water: 'Escorrentía elevada', foam: 'Residuo químico contaminante' },
  ] as F500ComparisonRow[],
  presentations: [
    { name: 'Jerrican', capacity: '1 gal / 5 gal', detail: 'Ideal para recarga rápida, brigadas y gabinetes en línea.' },
    { name: 'Bidón industrial', capacity: '55 gal', detail: 'Suministro para plantas industriales, minería y cuerpos de bomberos.' },
    { name: 'Contenedor IBC', capacity: '250 gal', detail: 'Operaciones de gran escala, sistemas fijos y remediación ambiental.' },
  ],
  equipment: [
    {
      category: 'Equipos portátiles',
      title: 'Extintores portátiles F-500 EA',
      subtitle: 'Clases A, B, C, D, K · Baterías de ion litio · Paneles solares',
      specs: [
        'Modelos: 0,8 gal (~1,5 L) · 1,5 gal (~4 L) · 2,5 gal (~6 L) · 3,5 gal (~9 L)',
        'Respuesta inmediata en plantas, cuartos de baterías, talleres y vehículos',
      ],
    },
    {
      category: 'Alta capacidad móvil',
      title: 'Equipo sobre ruedas',
      subtitle: 'Capacidad aprox. 10 gal / 40 L',
      specs: [
        'Diseñado para áreas industriales de mayor carga combustible',
        'Fácil desplazamiento por un solo operador en zonas de riesgo',
      ],
    },
    {
      category: 'Accesorio dosificador',
      title: 'TKO Nozzle',
      subtitle: 'Boquilla dosificadora de alta precisión',
      specs: [
        'Reservorio 2 L · Caudal 75 lpm / 20 gpm · Presión 7 bar',
        'Alcance chorro 8 m / niebla 4 m · Conexión 1½" NH-NST',
        'Dial de dosificación ajustable: 0,5 %, 1 % o 3 %',
      ],
      imageUrl: 'assets/images/products/f500-tko-nozzle.jpg',
    },
    {
      category: 'Incendios profundos',
      title: 'Piercing Rod System',
      subtitle: 'Inyección directa para silos, bunkers y depósitos a granel',
      specs: [
        'Protocolo en 4 pasos: 1) Localizar con cámara termográfica, 2) Preparar washdown, 3) Inyectar F-500 EA, 4) Monitorear',
        'Ataca focos internos sin dispersar material combustible',
      ],
    },
    {
      category: 'Forestal y movilidad',
      title: 'Sistema portátil a batería (Mochila 20 L)',
      subtitle: 'Autonomía ergonómica para incendios forestales y zonas remotas',
      specs: [
        'Capacidad 20 litros con recipiente de premezcla y manguera',
        'Pistola de presión con boquillas de chorro directo y abanico/niebla',
        'Incluye batería recargable, cargador y maletín ergonómico',
      ],
      imageUrl: 'assets/images/products/ambiental-forestal.jpg',
    },
    {
      category: 'Intervención fija / móvil',
      title: 'Gabinete en línea y soluciones móviles',
      subtitle: 'Configuraciones listas para red hidráulica o remolque a medida',
      specs: [
        'Gabinete en acero al carbono rojo: 2 jerricanes F-500 EA, eductor en línea 1½", manguera doble chaqueta 30 m y boquilla en bronce',
        'Soluciones móviles y remolques diseñados caso a caso según riesgo',
      ],
    },
  ] as F500EquipmentCard[],
};
