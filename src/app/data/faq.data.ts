export type FaqCategory = 'Todas' | 'F-500 EA' | 'Bonpet' | 'Aplicaciones' | 'Corporativo';

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'Todas'>;
  question: string;
  answer: string;
  relatedRoute?: string;
  relatedLabel?: string;
}

export const FAQ_CATEGORIES: FaqCategory[] = ['Todas', 'F-500 EA', 'Bonpet', 'Aplicaciones', 'Corporativo'];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'f500-vs-espuma',
    category: 'F-500 EA',
    question: '¿F-500 EA es un concentrado de espuma?',
    answer:
      'No. F-500 EA no es un concentrado de espuma y no hace espuma. Está compuesto por tensioactivos 100 % libres de flúor y PFAS que forman micelas esféricas para encapsular el combustible en una emulsión estable que no puede volver a encenderse, reduciendo el humo hasta en 97 % y las toxinas cancerígenas hasta en 98 %.',
    relatedRoute: '/f-500-ea',
    relatedLabel: 'Ver tecnología F-500 EA',
  },
  {
    id: 'f500-certificaciones',
    category: 'F-500 EA',
    question: '¿Qué certificaciones internacionales respaldan a F-500 EA?',
    answer:
      'F-500 EA se fabrica desde 1997. Está listado por UL para fuegos clase A y B, cumple NFPA 18A como agente encapsulador y está aprobado por MPA Dresden según DIN EN2 (SP 83/08). Figura en el listado NCP de la EPA como agente de lavado de superficies y en la circular AC 150/5210-6E de la FAA. También cuenta con los sellos MSHA y RINA.',
    relatedRoute: '/f-500-ea',
    relatedLabel: 'Consultar certificaciones',
  },
  {
    id: 'f500-litio',
    category: 'F-500 EA',
    question: '¿Por qué F-500 EA es recomendado para baterías de ion litio y vehículos eléctricos?',
    answer:
      'Gracias a su capacidad de enfriamiento rápido (referencia de 649 °C a 53 °C), reducción de tensión superficial e interrupción de radicales libres, F-500 EA controla eficazmente incendios en baterías de ion litio de alto voltaje, sistemas BESS, electrolineras, paneles solares y componentes automotrices modernos.',
    relatedRoute: '/f-500-ea',
    relatedLabel: 'Explorar equipos F-500 EA',
  },
  {
    id: 'f500-dosificaciones',
    category: 'F-500 EA',
    question: '¿Qué dosificación de F-500 EA se utiliza según el tipo de riesgo?',
    answer:
      'De acuerdo con la ficha técnica vigente: 0,5 % a 1 % para fuego Clase A, lavado técnico de superficies, descontaminación de equipos y control de olores ofensivos; y 3 % para fuegos Clases B, C, D y K, baterías de ion litio y paneles solares (para fuegos en transformadores, consulte con COLPA). Para derrames de combustible se emplea la proporción de 1 parte de F-500 EA, 8 de combustible y 40 de agua.',
  },
  {
    id: 'bonpet-mantenimiento',
    category: 'Bonpet',
    question: '¿Las soluciones Bonpet requieren energía eléctrica o mantenimiento frecuente?',
    answer:
      'No. La Ampolla automática Bonpet (600 ml) y la Granada Bonpet (500 ml) no requieren electricidad, baterías ni mantenimiento durante sus 5 años de vida útil. La ampolla se activa automáticamente por temperatura a 85 °C ± 5 °C. Los sistemas B6/B12 (5 años) y extintores BFE 2L/6L (20 años) cuentan con planes simples de inspección.',
    relatedRoute: '/bonpet',
    relatedLabel: 'Ver portafolio Bonpet',
  },
  {
    id: 'bonpet-electrico',
    category: 'Bonpet',
    question: '¿Bonpet puede utilizarse en presencia de equipos eléctricos energizados?',
    answer:
      'Sí. Las soluciones Bonpet (fabricadas por Bonpet Systems d.o.o., Eslovenia, Unión Europea) utilizan un agente base acuosa sin halones diseñado para actuar en presencia de equipos eléctricos hasta 1.000 V cumpliendo las condiciones y distancias del fabricante, sin dañar los equipos circundantes y con fácil limpieza.',
    relatedRoute: '/bonpet',
    relatedLabel: 'Ver fichas técnicas Bonpet',
  },
  {
    id: 'aplicaciones-ambientales',
    category: 'Aplicaciones',
    question: '¿Qué soluciones ambientales e industriales ofrece COLPA además de extinción de incendios?',
    answer:
      'Con F-500 EA (amigable con el ambiente) atendemos control de olores ofensivos, encapsulamiento de derrames de hidrocarburos, remediación de suelos y fuentes hídricas, descontaminación de procesos operativos y limpieza técnica en tanques y espacios confinados.',
    relatedRoute: '/f-500-ea',
    relatedLabel: 'Ver soluciones F-500 EA',
  },
  {
    id: 'aplicaciones-sectores',
    category: 'Aplicaciones',
    question: '¿En qué sectores industriales y comerciales operan sus soluciones?',
    answer:
      'Atendemos 12 sectores: industria y logística; energía, BESS y movilidad eléctrica; minería, petróleo, gas y petroquímica; transporte, aviación y sector marítimo-portuario; ambiente y residuos; infraestructura crítica; cocinas; oficinas, comercio y hoteles; cuartos técnicos y tableros; maquinaria y talleres; vehículos y embarcaciones; y espacios cerrados de riesgo localizado.',
  },
  {
    id: 'corp-servicios',
    category: 'Corporativo',
    question: '¿Cómo acompaña COLPA a sus clientes más allá de la venta de equipos?',
    answer:
      'Nuestro acompañamiento integral abarca 5 etapas: asesoría técnica para análisis del riesgo, recomendación de configuración óptima, suministro especializado oficial de F-500 EA y Bonpet, capacitación práctica para brigadas y usuarios, y soporte técnico continuo.',
    relatedRoute: '/contacto',
    relatedLabel: 'Solicitar asesoría',
  },
];
