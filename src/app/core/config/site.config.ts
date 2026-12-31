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
    certBadge: 'F-500 EA (NFPA 18A · Sin PFAS) · Bonpet (Sin Halones)',
    tagline: 'Fire Innovation & Green Tech',
    description:
      'Soluciones tecnológicas sostenibles para la atención de emergencias, la gestión de riesgos y las aplicaciones técnicas en entornos industriales y ambientales. Representantes autorizados de F-500 EA y Bonpet en Colombia.',
    copyrightLocation: 'La Estrella, Antioquia, Colombia',
  },
  contact: {
    phoneDisplay: '305 430 71 48',
    phoneRaw: '573054307148',
    whatsappDefaultUrl:
      'https://wa.me/573054307148?text=Hola,%20quiero%20recibir%20asesor%C3%ADa%20t%C3%A9cnica%20sobre%20las%20soluciones%20de%20COLPA',
    whatsappAdvisoryUrl:
      'https://wa.me/573054307148?text=Hola,%20quisiera%20cotizar%20una%20soluci%C3%B3n%20con%20F-500%20EA%20o%20Bonpet',
    whatsappDirectUrl: 'https://wa.me/573054307148',
    emailTopBar: 'info@colpafire.com',
    emailPrimary: 'info@colpafire.com',
    emailInfo: 'info@colpafire.com',
    address: 'Calle 92 B Sur #49 – 76, La Estrella – Colombia',
    addressShort: 'Calle 92 B Sur #49 – 76, La Estrella',
    schedule: 'Lunes a Viernes 8:00 AM - 5:30 PM',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Calle+92+B+Sur+%2349-76,+La+Estrella,+Antioquia,+Colombia&output=embed',
    mapExternalUrl:
      'https://www.google.com/maps/search/?api=1&query=Calle+92+B+Sur+%2349-76,+La+Estrella,+Antioquia,+Colombia',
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
