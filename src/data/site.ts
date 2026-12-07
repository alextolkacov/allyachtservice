import { IIMS_QUALIFICATION } from './surveyor-credentials';

export const siteConfig = {
  name: 'All Yacht Service',
  url: 'https://www.allyachtservice.com',
  surveyor: 'Aleksandrs Tolkacovs',
  businessDescription:
    'Professional yacht surveying and technical support based in Altea, Alicante, Spain, with Mediterranean assignments by arrangement.',
  professionalDescription:
    'Yacht and small craft marine surveyor and licensed captain.',
  qualification: IIMS_QUALIFICATION,
  contact: {
    phone: '+34 695 718 540',
    phoneHref: 'tel:+34695718540',
    whatsapp: '+34 695 718 540',
    whatsappHref: 'https://wa.me/34695718540',
    email: 'info@allyachtservice.com',
    emailHref: 'mailto:info@allyachtservice.com',
  },
  address: {
    lines: [
      'Edificio Timonel, Local 73',
      'Puerto Deportivo Luis Campomanes',
      'Marina Greenwich',
      '03599 Altea, Alicante, Spain',
    ],
    formatted:
      'Edificio Timonel, Local 73, Puerto Deportivo Luis Campomanes, Marina Greenwich, 03599 Altea, Alicante, Spain',
    streetAddress:
      'Edificio Timonel, Local 73, Puerto Deportivo Luis Campomanes, Marina Greenwich',
    postalCode: '03599',
    addressLocality: 'Altea',
    addressRegion: 'Alicante',
    addressCountry: 'ES',
  },
  workingHours: {
    label: 'Monday–Friday, 09:00–18:00',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
  officeVisits: 'Open every working day. Appointments are recommended.',
  primaryServiceAreas: [
    'Altea',
    'Alicante',
    'Costa Blanca',
    'Valencia',
    'Barcelona',
    'Spanish Mediterranean coast',
    'Mainland Spain',
    'Balearic Islands',
  ],
  additionalServiceAreas: ['France', 'Italy', 'Greece', 'Europe'],
  social: {
    instagram: 'https://www.instagram.com/allyachtservice/',
    linkedin: 'https://www.linkedin.com/company/all-yacht-service/',
  },
  businessProfiles: {
    google: 'https://share.google/WAqh1CRvuS0ogCGWO',
  },
} as const;

export type SiteConfig = typeof siteConfig;
