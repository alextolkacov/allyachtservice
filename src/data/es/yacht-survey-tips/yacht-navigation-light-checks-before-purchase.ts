import { aboutUsPage } from '../../about-us';
import { IIMS_QUALIFICATION } from '../../surveyor-credentials';
import type {
  SurveyTipArticlePageData,
  SurveyTipsImage,
} from '../../yacht-survey-tips/types';

const slug = 'yacht-navigation-light-checks-before-purchase';
const pathname = `/es/yacht-survey-tips/${slug}`;
const title =
  'Antes de comprar un yate, compruebe todas las luces de navegación';
const seoTitle = 'Luces de navegación: qué comprobar antes de comprar un yate';
const metaDescription =
  'Cómo comprobar las luces de navegación de un yate antes de comprarlo, revisar lentes, fijaciones y cableado y conocer los límites de una prueba en puerto.';
const publicationDate = '8 de diciembre de 2026';
const publicationDateTime = '2026-12-08';
const readingTime = '3 minutos de lectura';
const status = 'Publicado';
const image = {
  src: '/images/yacht-survey-tips/navigation-lights-survey-tip.png',
  alt: 'Luz de navegación combinada roja y verde de un yate en un puerto deportivo.',
  width: 1080,
  height: 1350,
} satisfies SurveyTipsImage;

export const spanishYachtNavigationLightChecksBeforePurchaseArticle = {
  sourceUrl: `https://www.allyachtservice.com/yacht-survey-tips/${slug}`,
  title,
  seoTitle,
  description: metaDescription,
  metaDescription,
  slug,
  pathname,
  status,
  publicationDate,
  publicationDateTime,
  modifiedDateTime: publicationDateTime,
  readingTime,
  timeRequired: 'PT3M',
  standfirst:
    'Un interruptor iluminado no indica qué señal emite cada luz al exterior.',
  image,
  imageCaption:
    'Fotografía: Robert So / Pexels. La imagen muestra una luz de navegación con fines ilustrativos; no implica que el yate fotografiado presente ningún defecto.',
  socialImageAlt: image.alt,
  author: {
    name: aboutUsPage.person.name,
    professionalDescription: `Cualificación profesional: ${IIMS_QUALIFICATION}`,
  },
  breadcrumbs: [
    { label: 'Inicio', href: '/es' },
    {
      label: 'Consejos para la inspección de yates',
      href: '/es/yacht-survey-tips',
    },
    { label: 'Comprobación de las luces de navegación', href: pathname },
  ],
  introduction: {
    id: 'navigation-lights-introduction',
    label: 'Introducción',
    paragraphs: [
      'El indicador de un interruptor puede encenderse en el puesto de gobierno aunque la luz que controla no emita una señal clara y correcta para otras embarcaciones. Durante la visita previa a la compra, pida que le muestren cómo se enciende cada luz instalada y obsérvela desde fuera del yate. Esta comprobación práctica ayuda a detectar qué conviene revisar en la inspección; no certifica el cumplimiento de la normativa.',
    ],
  },
  sections: [
    {
      id: 'lights-actually-fitted',
      title: 'Empiece por identificar las luces instaladas',
      paragraphs: [
        'Pida al vendedor o al intermediario que le muestre los interruptores y le indique qué luces controla cada uno. En muchos veleros encontrará luces de costado, una de babor y otra de estribor, y una luz de alcance. Algunas embarcaciones también llevan un farol tricolor en el extremo superior del mástil, una luz blanca de tope separada para navegar a motor y una luz de fondeo. La configuración exigida depende del yate y de cómo se utilice; no dé por sentado que una misma posición del interruptor sirva en todas las situaciones.',
        'Una vez seleccionado el circuito adecuado, observe desde fuera de la embarcación si se encienden todas las luces que deben hacerlo. En un farol combinado rojo y verde, compruebe que se iluminan ambos sectores. Cuando los faroles sean accesibles, fíjese en si alguna luz queda tapada por una lona o por equipos, o por un cambio en su posición de montaje. De día puede ser difícil valorar si una luz es débil. Anote cualquier duda y acuerde una comprobación posterior.',
      ],
    },
    {
      id: 'inspect-fittings',
      title: 'Revise los faroles, no solo el cuadro de interruptores',
      paragraphs: [
        'Examine de cerca las lentes y carcasas accesibles. Las grietas, la pérdida de transparencia, el agua en el interior, las fijaciones flojas o la corrosión merecen una revisión más detallada. Compruebe el estado del cableado y de las conexiones visibles cuando el acceso lo permita, sin desmontar equipos ni trabajar en un circuito bajo tensión. Si una luz falla, anote cuál es y en qué posición estaba el interruptor. La causa puede ser la lámpara, una conexión, el interruptor, un fusible u otro elemento del circuito; no siempre se identifica en la visita.',
        [
          'Preste especial atención a las lámparas LED de sustitución. Aunque se enciendan, pueden emitir un color incorrecto o iluminar un sector inadecuado si se han montado en una carcasa diseñada para otro tipo de fuente luminosa. La ',
          {
            label:
              'guía sobre luces de navegación de la Royal Yachting Association',
            href: 'https://www.rya.org.uk/water-safety/passage-planning-and-navigation/navigation-lights/',
          },
          ' explica por qué importan el color, el alcance luminoso, la posición y los límites angulares de los sectores de visibilidad.',
        ],
      ],
    },
    {
      id: 'dockside-check-limitations',
      title: 'Qué puede comprobarse en puerto y qué queda por verificar',
      paragraphs: [
        [
          'Una demostración en el atraque permite ver si una luz se enciende y si hay algún obstáculo evidente o un farol dañado. Por sí sola no permite verificar que se cumplan el alcance luminoso, el sector de visibilidad, el montaje ni los demás requisitos aplicables a la embarcación. Las exigencias varían según la eslora y según se navegue a vela, a motor o se esté fondeado. El ',
          {
            label:
              'Reglamento Internacional para Prevenir los Abordajes, en la edición del Centro de Navegación de la Guardia Costera de Estados Unidos (PDF)',
            href: 'https://navcen.uscg.gov/sites/default/files/pdf/navRules/Handbook/Nav%20Rules%20Handbook_Corrected_08-12-2024.pdf#page=41',
          },
          ', establece configuraciones distintas para esas situaciones. La RYA también recomienda ',
          {
            label: 'comprobar antes de zarpar',
            href: 'https://www.rya.org.uk/water-safety/water-safety-at-night/be-prepared-from-dusk-to-dawn/',
          },
          ' que las luces de navegación funcionen, que se muestren las correctas y que ni la tripulación ni el equipo las oculten.',
        ],
        'Como comprador, haga una lista breve de las luces que no se demostraron, no se encendieron, parecían dañadas o quedaban aparentemente ocultas. Pida que se documenten las reparaciones o las comprobaciones adicionales. Una inspección precompra independiente puede examinar la parte accesible de la instalación e indicar qué no se pudo comprobar ese día.',
        [
          'Para conocer los pasos que siguen a la visita en el atraque, consulte la ',
          {
            label: 'guía completa de inspección precompra de yates',
            href: '/es/pre-purchase-yacht-survey-guide',
          },
          '.',
        ],
      ],
    },
    {
      id: 'navigation-lights-faq',
      title: 'Preguntas frecuentes',
      paragraphs: [],
      subsections: [
        {
          id: 'lit-switch',
          title:
            '¿Basta con que se ilumine el interruptor para saber si funciona la luz de navegación?',
          paragraphs: [
            'No. Observe el propio farol desde fuera. El indicador informa del estado del interruptor o del circuito, no necesariamente de la luz que emite el farol ni de cómo se ve desde otra embarcación.',
          ],
        },
        {
          id: 'mast-mounted-lights',
          title: '¿Debo comprobar las luces del mástil durante la visita?',
          paragraphs: [
            'Pida que le muestren el funcionamiento de todas las luces instaladas, incluidas las del mástil, siempre que sea práctico y seguro. Si el acceso o la luz del día impiden una comprobación útil, deje constancia de esa limitación y acuerde una prueba posterior.',
          ],
        },
        {
          id: 'dockside-compliance',
          title:
            '¿Una comprobación en puerto demuestra que las luces cumplen la normativa?',
          paragraphs: [
            'No. El color, la posición, el sector de visibilidad y el alcance exigidos dependen de la configuración aplicable. Una demostración visual aporta información sobre el funcionamiento, pero no acredita el pleno cumplimiento.',
          ],
        },
      ],
    },
  ],
  keyPoint: {
    id: 'navigation-lights-key-point',
    title: 'Punto clave del inspector',
    body: 'Que una lámpara se encienda no confirma que su color y su sector de visibilidad sean correctos.',
  },
  authorBio: {
    id: 'navigation-lights-author',
    title: 'Sobre el autor',
    paragraphs: [
      `Aleksandrs Tolkacovs es capitán titulado y posee la cualificación «${IIMS_QUALIFICATION}». Cuenta con más de 20 años de experiencia en ingeniería, aseguramiento de la calidad y gestión, además de experiencia práctica en la operación de yates.`,
    ],
  },
  sources: {
    id: 'navigation-lights-photo-sources',
    title: 'Fotografía y licencia',
    links: [
      {
        label: 'Robert So / Pexels — Fotografía original',
        href: 'https://www.pexels.com/photo/close-up-of-the-navigational-lights-on-a-yacht-19750390/',
      },
      { label: 'Licencia de Pexels', href: 'https://www.pexels.com/license/' },
    ],
  },
  relatedServices: [
    {
      title: 'Inspección precompra de yates',
      description:
        'Concierte una inspección independiente del yate antes de comprarlo.',
      href: '/es/pre-purchase-survey',
    },
  ],
  finalCta: {
    heading: '¿Está pensando en comprar un yate en España o el Mediterráneo?',
    body: 'All Yacht Service realiza inspecciones navales independientes de yates y embarcaciones menores.',
    links: [
      {
        label: 'Solicitar presupuesto de inspección precompra',
        href: '/es/contact?service=pre-purchase-survey',
      },
      {
        label: 'Calcular el coste de la inspección',
        href: '/es/pre-purchase-survey-calculator',
      },
      { label: 'Llamar al +34 695 718 540', href: 'tel:+34695718540' },
      {
        label: 'WhatsApp +34 695 718 540',
        href: 'https://wa.me/34695718540',
        external: true,
      },
      {
        label: 'Correo info@allyachtservice.com',
        href: 'mailto:info@allyachtservice.com',
      },
    ],
  },
  labels: {
    breadcrumb: 'Ruta de navegación',
    published: 'Publicado',
    readingTime: 'Tiempo de lectura',
    author: 'Autor',
    authorPrefix: 'Por',
    professionalSupport: 'Asistencia profesional',
    relatedServices: 'Servicios relacionados',
    viewService: 'Ver servicio',
    moreTips: 'Más consejos para la inspección de yates',
    moreTipsBody:
      'Consulte otros consejos para compradores o explore el archivo completo.',
    finalCtaEyebrow: 'Asistencia precompra',
  },
  card: {
    title,
    description:
      'Compruebe las luces de navegación, sus lentes y el cableado accesible antes de comprar. Sepa qué puede comprobarse en el atraque y qué no.',
    href: pathname,
    status,
    publicationDate,
    publicationDateTime,
    readingTime: '3 minutos',
    image,
  },
} as const satisfies SurveyTipArticlePageData;
