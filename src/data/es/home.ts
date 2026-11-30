import type { HomeService } from '../home';
import { legalConfig } from '../legal';
import { createContactHref } from '../../utils/contact';

export const spanishHomeHero = {
  heading: 'Inspector naval independiente de yates en España',
  supportingText:
    'Inspecciones precompra para conocer el estado observado del yate y los riesgos de compra, dentro de un alcance acordado',
  serviceLine:
    'Con base en Altea, Alicante. Inspecciones de yates en España y encargos en el Mediterráneo previa coordinación.',
  primaryCta: {
    label: 'Solicitar presupuesto de inspección precompra',
    href: createContactHref({
      service: 'pre-purchase-survey',
      source: 'home-hero',
      locale: 'es',
    }),
  },
  secondaryCta: {
    label: 'Ver inspecciones precompra',
    href: '/es/pre-purchase-survey',
  },
  image: {
    src: '/images/hero-sailing-yacht.webp',
    alt: 'Velero navegando en el mar',
    width: 1277,
    height: 618,
  },
} as const;

export const spanishHomeIntroduction = {
  eyebrow: 'Inspección de yates en España',
  heading: 'Inspector naval independiente en la Costa Blanca, España',
  body: 'All Yacht Service realiza inspecciones técnicas de yates desde Marina Greenwich / Puerto Campomanes, en Altea, Alicante. Las inspecciones precompra y de estado para seguros, las valoraciones y las evaluaciones de daños ayudan a compradores y propietarios a tomar decisiones dentro de un alcance acordado. Trabajamos en la Costa Blanca y España; los encargos en otros destinos del Mediterráneo se coordinan previamente.',
  trustLine:
    'Inspecciones realizadas por Aleksandrs Tolkacovs, inspector naval de yates y embarcaciones menores certificado por IIMS y capitán titulado.',
} as const;

export const spanishHomeServices = [
  {
    title: 'Inspección precompra',
    description:
      'Evaluación del casco, la estructura, los sistemas, la maquinaria y los equipos de seguridad accesibles antes de comprar, dentro del alcance acordado.',
    href: '/es/pre-purchase-survey',
    image: {
      src: '/images/pre-purchase-survey.webp',
      alt: 'Medidor de humedad utilizado durante la inspección del casco de un yate',
      width: 1200,
      height: 674,
    },
  },
  {
    title: 'Inspección de condición para seguro',
    description:
      'Evaluación del estado e informe para solicitudes y renovaciones de seguro; la aceptación y la cobertura las decide la aseguradora.',
    href: '/es/insurance-survey',
    image: {
      src: '/images/insurance-condition-survey.webp',
      alt: 'Veleros evaluados después de daños provocados por una tormenta',
      width: 1280,
      height: 720,
    },
  },
  {
    title: 'Valoración y evaluación de daños',
    description:
      'Valoración independiente basada en el estado y evaluación documentada de daños para un propósito acordado.',
    href: '/es/valuation-damage-survey',
    image: {
      src: '/images/yacht-damage-assessment.webp',
      alt: 'Velero dañado en tierra junto a un muelle',
      width: 638,
      height: 480,
    },
  },
  {
    title: 'Entrega profesional de yates',
    description:
      'Traslados con planificación de travesía y coordinación de tripulación, sujetos al estado del yate, la ruta y los requisitos operativos acordados.',
    href: '/es/yacht-delivery',
    image: {
      src: '/images/yacht-delivery.webp',
      alt: 'Tripulación profesional preparando un velero para su entrega',
      width: 1280,
      height: 719,
    },
  },
  {
    title: 'Representación del comprador',
    description:
      'Asistencia técnica centrada en el comprador antes, durante y después de la compra, distinta del corretaje y del asesoramiento jurídico.',
    href: '/es/buyer-representation',
    image: {
      src: '/images/buyer-representation.webp',
      alt: 'Comprador revisando documentación con asistencia independiente',
      width: 1280,
      height: 719,
    },
  },
  {
    title: 'Sobre All Yacht Service',
    description:
      'Inspección independiente de yates y asistencia técnica desde Marina Greenwich, Altea.',
    href: '/es/about-us',
    image: {
      src: '/images/about-all-yacht-service.webp',
      alt: 'Trabajo en equipo para coordinar un servicio técnico profesional',
      width: 1280,
      height: 719,
    },
  },
] satisfies readonly HomeService[];

export const spanishOnlineTools = {
  heading: 'Herramientas en línea',
  introduction:
    'Utilice nuestras herramientas de planificación para obtener una estimación inicial antes de contactar con All Yacht Service.',
  items: [
    {
      title: 'Calculadora del coste de una inspección precompra',
      description:
        'Calcule unos honorarios aproximados según la eslora, el tipo de yate y el alcance de la inspección.',
      label: 'Calcular coste de inspección',
      href: '/es/pre-purchase-survey-calculator',
    },
    {
      title: 'Calculadora de entrega profesional de yates',
      description:
        'Calcule una distancia marítima aproximada y los honorarios profesionales iniciales para una entrega.',
      label: 'Calcular coste de entrega',
      href: '/es/yacht-delivery-calculator',
    },
  ],
} as const;

export const spanishKnowledgeResources = [
  {
    title: 'Consejos para la inspección de yates',
    description:
      'Guías profesionales para comprender defectos habituales, métodos de inspección y cuestiones importantes antes de comprar un yate.',
    href: '/es/yacht-survey-tips',
    image: {
      src: '/images/yacht-survey-tips-background.jpg',
      alt: 'Casco de un yate reflejado en el agua de un puerto deportivo',
      width: 1536,
      height: 1024,
    },
  },
] satisfies readonly HomeService[];

export const spanishWhyChooseUs = {
  eyebrow: 'Experiencia náutica independiente',
  heading: '¿Por qué elegir All Yacht Service?',
  introduction:
    'Asesoramiento técnico independiente, experiencia náutica práctica e informes claros para propietarios y compradores de yates.',
  points: [
    'Enfoque independiente centrado en el comprador',
    'Aleksandrs Tolkacovs — inspector naval de yates y embarcaciones menores certificado por IIMS',
    'Yacht & Small Craft Professional Qualification',
    'Capitán titulado con experiencia en entrega de yates y regatas',
    'Más de 20 años de experiencia en ingeniería, control de calidad y gestión',
    'Informes de inspección claros, detallados y prácticos',
    'Con base en Marina Greenwich, Altea',
    'Inspecciones en España; encargos en el Mediterráneo previa coordinación',
    'Inspecciones y entregas de yates en otros lugares de Europa e internacionalmente, previa consulta',
  ],
  image: {
    src: '/images/why-choose-all-yacht-service.webp',
    alt: 'Firma de documentación profesional para la inspección de un yate',
    width: 1280,
    height: 719,
  },
} as const;

export const spanishHomeAbout = {
  eyebrow: 'Sobre All Yacht Service',
  heading: 'Experiencia, precisión y atención personalizada',
  paragraphs: [
    'All Yacht Service está dirigido por Aleksandrs Tolkacovs, inspector naval de yates y embarcaciones menores certificado por IIMS y capitán titulado, con experiencia práctica en la operación de veleros y yates a motor en el Mediterráneo, el mar Báltico, el canal de la Mancha y el golfo de Vizcaya.',
    'Los servicios cuentan con el respaldo de más de 20 años de experiencia en ingeniería, control de calidad y gestión.',
    'Los clientes reciben informes claros, prácticos e imparciales, concebidos para ayudarles a tomar decisiones más seguras y mejor fundamentadas.',
    `All Yacht Service y Premium Yachts Spain son marcas comerciales y áreas de servicio separadas operadas por ${legalConfig.legalOperatorName} La imparcialidad técnica no implica una titularidad empresarial distinta; las relaciones comerciales pertinentes se comunican antes de aceptar el encargo.`,
  ],
  link: {
    label: 'Conocer al inspector y consultar sus cualificaciones',
    href: '/es/about-us',
  },
  image: {
    src: '/images/about-all-yacht-service.webp',
    alt: 'Coordinación de asistencia técnica profesional',
    width: 1280,
    height: 719,
  },
} as const;
