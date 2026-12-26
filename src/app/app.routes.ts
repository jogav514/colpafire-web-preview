import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.page').then((m) => m.HomePageComponent),
    title: 'COLPA | Fire Innovation & Green Tech — Soluciones Sostenibles contra Incendios',
  },
  {
    path: 'nosotros',
    loadComponent: () =>
      import('./pages/nosotros/nosotros.page').then((m) => m.NosotrosPageComponent),
    title: 'Nosotros | COLPA Fire Innovation & Green Tech',
  },
  {
    path: 'f-500-ea',
    loadComponent: () =>
      import('./pages/f500/f500.page').then((m) => m.F500PageComponent),
    title: 'F-500 EA Tecnología Encapsuladora | COLPA',
  },
  {
    path: 'bonpet',
    loadComponent: () =>
      import('./pages/bonpet/bonpet.page').then((m) => m.BonpetPageComponent),
    title: 'Bonpet Protección Localizada | COLPA',
  },
  {
    path: 'novedades',
    loadComponent: () =>
      import('./pages/novedades/novedades.page').then((m) => m.NovedadesPageComponent),
    title: 'Novedades y Notas de Interés | COLPA Fire Innovation',
  },
  {
    path: 'preguntas-comunes',
    loadComponent: () =>
      import('./pages/preguntas/preguntas.page').then((m) => m.PreguntasPageComponent),
    title: 'Preguntas Comunes | COLPA Fire Innovation',
  },
  {
    path: 'contacto',
    loadComponent: () =>
      import('./pages/contacto/contacto.page').then((m) => m.ContactoPageComponent),
    title: 'Contáctenos | COLPA Fire Innovation',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
