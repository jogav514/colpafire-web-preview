import { IconName } from '../shared/components/icon/icon.component';

export interface CorporateValueItem {
  icon: IconName;
  title: string;
  description: string;
}

export interface BrandPersonalityItem {
  title: string;
  description: string;
}

export interface RepresentedBrandItem {
  name: string;
  manufacturer: string;
  origin: string;
  tagline: string;
  highlights: string[];
  route: string;
  accent: 'green' | 'orange';
}

export const NOSOTROS_DATA = {
  eyebrow: 'Identidad Corporativa COLPA',
  headline: 'Innovación, sostenibilidad y criterio técnico al servicio de la protección.',
  concept:
    'COLPA es una marca especializada en soluciones tecnológicas para la atención de emergencias, la gestión de riesgos y el desarrollo de aplicaciones técnicas en entornos industriales y ambientales. Combina capacidad técnica, seguridad operativa y responsabilidad ambiental para ofrecer alternativas más limpias y eficientes, orientadas a la protección de las personas, los activos y el entorno.',
  commercialApproach:
    'Más que ofrecer productos aislados, estructuramos soluciones acordes con el tipo de riesgo, la criticidad del activo y las condiciones reales de uso, acompañando a nuestros clientes desde la identificación de la necesidad hasta la selección de la alternativa más conveniente.',
  quote:
    'Comprar equipos es solo el primer paso. Con COLPA, usted adquiere soluciones con respaldo técnico diseñadas para proteger vidas, asegurar sus activos y garantizar la continuidad de su operación.',
  mission:
    'Integrar soluciones tecnológicas para la atención de emergencias, la gestión de riesgos y las aplicaciones técnicas en entornos industriales y ambientales, combinando seguridad, eficiencia y responsabilidad ambiental con acompañamiento técnico especializado.',
  vision:
    'Ser una marca referente en Colombia en soluciones tecnológicas para la atención de emergencias, la gestión de riesgos y las aplicaciones técnicas en entornos industriales y ambientales, reconocida por su capacidad técnica, su compromiso con la seguridad y su responsabilidad ambiental.',
  differentiators: [
    'Enfoque técnico y aplicado, no solo comercial.',
    'Soluciones integrales para fuego, ambiente e industria.',
    'Alternativas manuales, automáticas y móviles.',
    'Acompañamiento desde la selección hasta el uso.',
    'Visión integral de la emergencia y del riesgo.',
    'Tecnologías innovadoras y sostenibles.',
  ],
  values: [
    {
      icon: 'leaf',
      title: 'Sostenibilidad',
      description:
        'Promovemos soluciones y prácticas orientadas a reducir el impacto ambiental y a fomentar una operación más responsable con el entorno.',
    },
    {
      icon: 'zap',
      title: 'Innovación',
      description:
        'Impulsamos la mejora continua mediante tecnologías y soluciones que fortalecen la seguridad, la eficiencia y el desempeño operativo.',
    },
    {
      icon: 'shield',
      title: 'Seguridad',
      description:
        'Actuamos con enfoque preventivo y criterio técnico para proteger a las personas, los activos y los entornos de operación.',
    },
    {
      icon: 'users',
      title: 'Compromiso',
      description:
        'Acompañamos a nuestros clientes con cercanía, responsabilidad y respaldo técnico en cada etapa del proceso.',
    },
  ] as CorporateValueItem[],
  personality: [
    {
      title: 'Experta',
      description:
        'Comunica solidez técnica, conocimiento especializado y criterio en la atención de emergencias, la gestión de riesgos y las aplicaciones técnicas.',
    },
    {
      title: 'Responsable',
      description:
        'Actúa con compromiso frente a la seguridad, el desempeño operativo y el cuidado del entorno, promoviendo decisiones técnicas y ambientalmente responsables.',
    },
    {
      title: 'Cercana',
      description:
        'Se relaciona con sus clientes de forma clara, humana y profesional, generando confianza a través del acompañamiento y la asesoría técnica.',
    },
    {
      title: 'Innovadora',
      description:
        'Impulsa soluciones tecnológicas que responden a los desafíos actuales de la industria con eficiencia, confiabilidad y visión de mejora continua.',
    },
  ] as BrandPersonalityItem[],
  representedBrands: [
    {
      name: 'F-500 EA',
      manufacturer: 'Hazard Control Technologies',
      origin: 'Estados Unidos',
      tagline: '100 % Libre de Flúor · Tecnología encapsuladora (NFPA 18A)',
      highlights: [
        'Biodegradable, no corrosivo y libre de PFAS',
        'Incendios clases A, B, C, D y K, baterías de ion litio y paneles solares',
        'Control de derrames, remediación ambiental y descontaminación industrial',
      ],
      route: '/f-500-ea',
      accent: 'green',
    },
    {
      name: 'Bonpet',
      manufacturer: 'Bonpet Systems d.o.o.',
      origin: 'Eslovenia, Unión Europea',
      tagline: 'Activación manual o automática · Solución base acuosa sin halones',
      highlights: [
        'Protección localizada para respuesta inicial en espacios cerrados y activos críticos',
        'Apto en presencia de equipos eléctricos hasta 1.000 V bajo condiciones del fabricante',
        'Ampollas automáticas, sistemas B6/B12, extintores BFE 2L/6L y granada 500 ml',
      ],
      route: '/bonpet',
      accent: 'orange',
    },
  ] as RepresentedBrandItem[],
};
