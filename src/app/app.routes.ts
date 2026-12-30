import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.page').then((m) => m.HomePageComponent),
    title: 'COLPA | Fire Innovation & Green Tech — Soluciones Sostenibles contra Incendios',
    data: {
      description:
        'Representantes autorizados de F-500 EA y Bonpet en Colombia. Protección contra incendios multiclase, baterías de ion litio, soluciones ambientales e industriales.',
    },
  },
  {
    path: 'nosotros',
    loadComponent: () =>
      import('./pages/nosotros/nosotros.page').then((m) => m.NosotrosPageComponent),
    title: 'Nosotros | COLPA Fire Innovation & Green Tech',
    data: {
      description:
        'Conozca a COLPA Fire Innovation S.A.S., representantes autorizados en Colombia de F-500 EA y Bonpet con sede en La Estrella, Antioquia.',
    },
  },
  {
    path: 'f-500-ea',
    loadComponent: () =>
      import('./pages/f500/f500.page').then((m) => m.F500PageComponent),
    title: 'F-500 EA Tecnología Encapsuladora | COLPA',
    data: {
      description:
        'Agente encapsulador F-500 EA libre de flúor y PFAS que cumple NFPA 18A. Extintores portátiles, TKO Nozzle, Piercing Rod, mochila 20 L y sistemas móviles NEXO y AXIS.',
    },
  },
  {
    path: 'bonpet',
    loadComponent: () =>
      import('./pages/bonpet/bonpet.page').then((m) => m.BonpetPageComponent),
    title: 'Bonpet Protección Localizada | COLPA',
    data: {
      description:
        'Protección localizada Bonpet sin halones: ampollas automáticas 600 ml, sistemas B6/B12, extintores BFE 2 L y 6 L y granada manual 500 ml para Colombia.',
    },
  },
  {
    path: 'novedades',
    loadComponent: () =>
      import('./pages/novedades/novedades.page').then((m) => m.NovedadesPageComponent),
    title: 'Novedades y Notas de Interés | COLPA Fire Innovation',
    data: {
      description:
        'Notas técnicas del equipo COLPA sobre baterías de ion litio, agentes libres de PFAS, protección en tableros eléctricos y gestión ambiental con F-500 EA.',
    },
  },
  {
    path: 'preguntas-comunes',
    loadComponent: () =>
      import('./pages/preguntas/preguntas.page').then((m) => m.PreguntasPageComponent),
    title: 'Preguntas Comunes | COLPA Fire Innovation',
    data: {
      description:
        'Respuestas técnicas sobre certificaciones UL y NFPA 18A de F-500 EA, funcionamiento de ampollas Bonpet, aplicaciones en baterías de litio y mantenimiento.',
    },
  },
  {
    path: 'contacto',
    loadComponent: () =>
      import('./pages/contacto/contacto.page').then((m) => m.ContactoPageComponent),
    title: 'Contáctenos | COLPA Fire Innovation',
    data: {
      description:
        'Solicite asesoría técnica y cotización de soluciones F-500 EA y Bonpet en Colombia. Sede en La Estrella, Antioquia · info@colpafire.com.',
    },
  },
  {
    path: 'politica-de-datos',
    loadComponent: () =>
      import('./pages/politica-datos/politica-datos.page').then((m) => m.PoliticaDatosPageComponent),
    title: 'Política de Tratamiento de Datos Personales | COLPA Fire Innovation',
    data: {
      description:
        'Política de tratamiento de datos personales de COLPA Fire Innovation S.A.S. conforme a la Ley 1581 de 2012 en Colombia.',
    },
  },
  {
    path: '**',
    redirectTo: '',
  },
];
