import type { Locale } from './languages';

export const IIMS_QUALIFICATION =
  'IIMS Professional Qualification in Yacht & Small Craft Marine Surveying';

export const surveyorCredentialAssets = {
  iimsGraduateRegisterHref: 'https://www.iims.org.uk/graduate-roll-of-honour/',
  certificate: {
    src: '/images/credentials/aleksandrs-tolkacovs-iims-certificate.pdf',
    previewSrc:
      '/images/credentials/aleksandrs-tolkacovs-iims-certificate-preview.png',
    previewWidth: 1323,
    previewHeight: 1871,
  },
} as const;

export const surveyorQualificationSchema = {
  '@type': 'EducationalOccupationalCredential',
  name: IIMS_QUALIFICATION,
  credentialCategory: 'Professional qualification',
  url: surveyorCredentialAssets.iimsGraduateRegisterHref,
} as const;

export const surveyorJobTitles = {
  en: 'Marine surveyor and licensed captain',
  es: 'Inspector naval y capitán titulado',
  ru: 'Яхтенный сюрвейер и лицензированный капитан',
} as const satisfies Record<Locale, string>;

export const surveyorCredentialCopy = {
  en: {
    sectionHeading: 'Professional Qualifications',
    compactHeading: 'Professional surveyor credentials',
    name: 'Aleksandrs Tolkacovs',
    title: IIMS_QUALIFICATION,
    description: `Aleksandrs Tolkacovs holds the ${IIMS_QUALIFICATION}. His qualification supports a structured, independent approach to yacht condition assessment, pre-purchase surveys and related marine surveying assignments.`,
    certificateAlt: 'IIMS certificate for Aleksandrs Tolkacovs',
    viewCertificate: 'View IIMS Certificate',
    verifyQualification:
      'Verify the qualification in the IIMS graduate register',
    certificateDialogTitle: 'IIMS certificate for Aleksandrs Tolkacovs',
    closeCertificate: 'Close certificate',
    openOriginal: 'Open original PDF',
    opensNewTab: 'opens in a new tab',
    viewCredentials: 'View professional credentials',
    aboutHref: '/about-us#professional-qualifications',
  },
  es: {
    sectionHeading: 'Cualificaciones profesionales',
    compactHeading: 'Credenciales profesionales del inspector naval',
    name: 'Aleksandrs Tolkacovs',
    title: `Cualificación profesional: ${IIMS_QUALIFICATION}`,
    description: `Aleksandrs Tolkacovs posee la cualificación «${IIMS_QUALIFICATION}». Esta formación respalda su enfoque metódico e independiente en las inspecciones precompra, las evaluaciones de estado y otros encargos de inspección naval.`,
    certificateAlt: 'Certificado IIMS de Aleksandrs Tolkacovs',
    viewCertificate: 'Ver certificado IIMS',
    verifyQualification:
      'Verificar la cualificación en el registro de titulados de IIMS (en inglés)',
    certificateDialogTitle: 'Certificado IIMS de Aleksandrs Tolkacovs',
    closeCertificate: 'Cerrar certificado',
    openOriginal: 'Abrir PDF original',
    opensNewTab: 'se abre en una pestaña nueva',
    viewCredentials: 'Ver credenciales profesionales',
    aboutHref: '/es/about-us#professional-qualifications',
  },
  ru: {
    sectionHeading: 'Профессиональная квалификация',
    compactHeading: 'Профессиональная квалификация сюрвейера',
    name: 'Aleksandrs Tolkacovs',
    title: `Профессиональная квалификация: ${IIMS_QUALIFICATION}`,
    description: `Aleksandrs Tolkacovs имеет профессиональную квалификацию «${IIMS_QUALIFICATION}». Эта подготовка помогает ему системно и независимо оценивать состояние яхт, проводить предпокупочные осмотры и выполнять другие сюрвейерские задания.`,
    certificateAlt: 'Сертификат IIMS Aleksandrs Tolkacovs',
    viewCertificate: 'Посмотреть сертификат IIMS',
    verifyQualification:
      'Проверить квалификацию в реестре выпускников IIMS (на английском)',
    certificateDialogTitle: 'Сертификат IIMS Aleksandrs Tolkacovs',
    closeCertificate: 'Закрыть сертификат',
    openOriginal: 'Открыть оригинал в PDF',
    opensNewTab: 'откроется в новой вкладке',
    viewCredentials: 'Посмотреть профессиональную квалификацию',
    aboutHref: '/ru/about-us#professional-qualifications',
  },
} as const satisfies Record<Locale, object>;
