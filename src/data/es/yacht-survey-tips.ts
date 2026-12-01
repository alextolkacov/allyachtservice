import type { SurveyTipsImage } from '../yacht-survey-tips/types';

const surveyInspectionImage = {
  src: '/images/yacht-survey-tips-background.jpg',
  alt: 'Casco de un yate reflejado en el agua tranquila de un puerto deportivo',
  width: 1536,
  height: 1024,
} as const satisfies SurveyTipsImage;

export const spanishYachtSurveyTipsPage = {
  title: 'Consejos para la inspección de yates | All Yacht Service',
  description:
    'Consejos profesionales para compradores y propietarios de yates sobre inspecciones, defectos habituales, mantenimiento y evaluación del estado.',
  pathname: '/es/yacht-survey-tips',
  heading: 'Consejos para la inspección de yates',
  summary:
    'Orientación práctica de un inspector naval independiente para ayudar a propietarios y compradores a comprender mejor el estado de un yate, los defectos habituales y la preparación de una inspección.',
  heroImage: surveyInspectionImage,
  breadcrumbs: [
    { label: 'Inicio', href: '/es' },
    {
      label: 'Consejos para la inspección de yates',
      href: '/es/yacht-survey-tips',
    },
  ],
  primaryCta: {
    label: 'Leer los últimos consejos',
    href: '#latest-survey-articles-heading',
  },
  secondaryCta: {
    label: 'Ver servicios de inspección',
    href: '/es/pre-purchase-survey',
  },
  guideReasons: [
    'Perspectiva técnica independiente',
    'Experiencia práctica con yates a vela y a motor',
    'Conocimiento de defectos habituales detectados durante las inspecciones',
    'Explicaciones claras sin tecnicismos innecesarios',
    'Orientación para compradores, propietarios y aficionados a la náutica',
  ],
  relatedServices: [
    {
      title: 'Inspección precompra',
      description:
        'Evaluación independiente del estado antes de completar la compra de un yate.',
      href: '/es/pre-purchase-survey',
    },
    {
      title: 'Inspección de condición para seguro',
      description:
        'Inspección profesional e informe para solicitudes y renovaciones de seguro.',
      href: '/es/insurance-survey',
    },
    {
      title: 'Valoración y evaluación de daños',
      description:
        'Valoración independiente e informe de daños para un propósito y alcance acordados.',
      href: '/es/valuation-damage-survey',
    },
  ],
  finalCta: {
    heading: '¿Está planificando una inspección de un yate?',
    body: 'Si está comprando un yate, renovando un seguro o necesita una evaluación independiente, contacte con All Yacht Service para comentar sus necesidades.',
    primaryLink: {
      label: 'Solicitar presupuesto de inspección',
      href: '/es/contact?service=pre-purchase-survey',
    },
    secondaryLink: {
      label: 'Contactar por WhatsApp',
      href: 'https://wa.me/34695718540',
    },
  },
} as const;
