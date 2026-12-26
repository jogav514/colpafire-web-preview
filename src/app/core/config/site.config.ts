export interface NavItem {
  label: string;
  mobileLabel?: string;
  route: string;
  exact?: boolean;
}

export const SITE_CONFIG = {
  brand: {
    shortName: 'COLPA',
    countryBadge: 'Colombia',
    legalName: 'Colpa Fire Innovation S.A.S.',
    subtitle: 'Fire Innovation & Green Tech',
    nit: '901.403.626-9',
    certBadge: 'NFPA 18A · Libre de PFAS · Sin Halones',
    tagline: 'Fire Innovation & Green Tech',
    description:
      'Soluciones tecnológicas sostenibles para la atención de emergencias, la gestión de riesgos y las aplicaciones técnicas en entornos industriales y ambientales. Representantes autorizados de F-500 EA y Bonpet en Colombia.',
    copyright:
      'Todos los derechos reservados COLPA Fire Innovation S.A.S. © 2026 · Itagüí, Antioquia, Colombia',
  },
  contact: {
    phoneDisplay: '305 430 71 48',
    phoneRaw: '573054307148',
    whatsappDefaultUrl:
      'https://wa.me/573054307148?text=Hola,%20quiero%20recibir%20asesor%C3%ADa%20t%C3%A9cnica%20sobre%20las%20soluciones%20de%20COLPA',
    whatsappAdvisoryUrl:
      'https://wa.me/573054307148?text=Hola,%20quisiera%20cotizar%20una%20soluci%C3%B3n%20con%20F-500%20EA%20o%20Bonpet',
    whatsappDirectUrl: 'https://wa.me/573054307148',
    emailTopBar: 'contacto@colpafire.com',
    emailPrimary: 'contacto@colpafire.com',
    emailInfo: 'info@colpafire.com',
    address: 'Calle 39 #50A – 52, Itagüí – Colombia',
    addressShort: 'Calle 39 #50A – 52, Itagüí',
    schedule: 'Lunes a Viernes 8:00 AM - 5:30 PM',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.708936600271!2d-75.62014458488288!3d6.169714928885752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e46822affc43b87%3A0x5cecf05035ce6790!2sCl.%2039%20%2350a-28%2C%20Itag%C3%BCi%2C%20Antioquia!5e0!3m2!1ses!2sco!4v1612883592798!5m2!1ses!2sco',
  },
  social: {
    facebook: 'https://www.facebook.com/Colpa-Fire-Innovation-358788461879826',
    instagram: 'https://instagram.com/colpafireinnovation',
    youtube: 'https://www.youtube.com/channel/UCvgvkWthMlQAQhiWlkz9SVw',
  },
  resources: {
    downloadsDrive:
      'https://drive.google.com/drive/folders/11X2xhBlGkECShHHohhj7lJLtxDDRMNbP?usp=sharing',
    certificationsDrive:
      'https://drive.google.com/drive/folders/1bNZq4O5v_7F6Y_SMb_CVKQShVpAIG_Pj?usp=sharing',
    bonpetWhatsappShort: 'https://wa.link/h57qoj',
  },
  footerSolutions: [
    { label: 'Protección contra incendios', route: '/f-500-ea' },
    { label: 'Soluciones ambientales (F-500 EA)', route: '/f-500-ea' },
    { label: 'Soluciones industriales', route: '/f-500-ea' },
    { label: 'Protección localizada Bonpet', route: '/bonpet' },
    { label: 'Asesoría técnica y capacitación', route: '/contacto' },
  ],
} as const;

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', route: '/', exact: true },
  { label: 'Nosotros', route: '/nosotros' },
  { label: 'F-500 EA', mobileLabel: 'F-500 EA (Tecnología Encapsuladora)', route: '/f-500-ea' },
  { label: 'Bonpet', mobileLabel: 'Bonpet (Protección Localizada)', route: '/bonpet' },
  { label: 'Novedades', mobileLabel: 'Novedades y Notas de Interés', route: '/novedades' },
  { label: 'Preguntas', mobileLabel: 'Preguntas comunes', route: '/preguntas-comunes' },
  { label: 'Contacto', mobileLabel: 'Contáctenos', route: '/contacto' },
];
