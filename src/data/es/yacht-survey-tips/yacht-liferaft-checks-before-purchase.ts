import type {
  SurveyTipArticlePageData,
  SurveyTipsArticle,
  SurveyTipsImage,
} from '../../yacht-survey-tips/types';

const articleImage = {
  src: '/images/yacht-survey-tips/yacht-liferaft-checks-before-purchase.png',
  alt: 'Infografía de All Yacht Service con un contenedor de balsa salvavidas y cuatro comprobaciones precompra: revisión, capacidad, estiba y puesta a flote',
  width: 1080,
  height: 1350,
} as const satisfies SurveyTipsImage;

export const spanishYachtLiferaftChecksBeforePurchaseArticle = {
  sourceUrl:
    'https://www.allyachtservice.com/yacht-survey-tips/yacht-liferaft-checks-before-purchase',
  title: 'Balsa salvavidas a bordo: qué comprobar antes de comprar un yate',
  seoTitle:
    'Balsa salvavidas: revisión, capacidad y estiba antes de comprar un yate',
  description:
    'La etiqueta no basta. Antes de comprar un yate, compruebe la documentación de la balsa salvavidas, su capacidad, su estiba y cómo se pondría a flote.',
  metaDescription:
    'La etiqueta no basta. Antes de comprar un yate, compruebe la documentación de la balsa salvavidas, su capacidad, su estiba y cómo se pondría a flote.',
  slug: 'yacht-liferaft-checks-before-purchase',
  pathname: '/es/yacht-survey-tips/yacht-liferaft-checks-before-purchase',
  category: 'Inspección precompra · Equipo de seguridad',
  status: 'Publicado',
  publicationDate: '1 de diciembre de 2026',
  publicationDateTime: '2026-12-01',
  modifiedDateTime: '2026-12-01',
  readingTime: '5 minutos de lectura',
  timeRequired: 'PT5M',
  standfirst:
    'La fecha de revisión es solo un dato. La balsa debe ser adecuada para la tripulación, que tiene que poder acceder a ella y ponerla a flote desde su lugar de estiba.',
  image: articleImage,
  imageCaption:
    'Fotografía: Life raft on Aranda 20260827.jpg, de VynedJ / Wikimedia Commons, con licencia CC BY 4.0. Recortada e incorporada a la infografía de All Yacht Service. La fotografía muestra un contenedor de balsa salvavidas en el buque de investigación finlandés Aranda. Es ilustrativa: no muestra un yate inspeccionado por All Yacht Service ni acredita el estado de mantenimiento de la balsa que aparece en ella. Más abajo figuran los enlaces al original y a la licencia.',
  socialImageAlt:
    'Infografía sobre una balsa salvavidas: revisión, capacidad, acceso y puesta a flote',
  author: {
    name: 'Aleksandrs Tolkacovs',
    professionalDescription:
      'Inspector naval de yates y embarcaciones menores certificado por IIMS',
  },
  breadcrumbs: [
    {
      label: 'Inicio',
      href: '/es',
    },
    {
      label: 'Consejos para la inspección de yates',
      href: '/es/yacht-survey-tips',
    },
    {
      label: 'Balsa salvavidas: comprobaciones precompra',
      href: '/es/yacht-survey-tips/yacht-liferaft-checks-before-purchase',
    },
  ],
  introduction: {
    id: 'liferaft-introduction',
    label: 'Introducción',
    paragraphs: [
      'Ver una balsa salvavidas en un yate usado no aclara si es adecuada para la tripulación prevista, si se ha revisado según corresponde ni si puede ponerse a flote desde su lugar de estiba. Plantee estas cuestiones antes de la inspección precompra, para que el vendedor pueda facilitar el acceso al equipo y a sus documentos.',
      'Esta es una guía práctica de inspección, no una afirmación de que todos los yates de recreo deban llevar un tipo concreto de balsa. La idoneidad y los requisitos dependen del pabellón del yate, su uso, la zona de navegación y la normativa aplicable. Compruebe qué corresponde a la embarcación y al uso previsto.',
    ],
  },
  sections: [
    {
      id: 'service-status',
      title: 'Identifique la balsa y compruebe su historial de revisión',
      paragraphs: [
        'Pida ver la marca, el modelo, el número de serie, la capacidad y la fecha recomendada de la próxima revisión en la etiqueta del contenedor rígido o de la bolsa de transporte. Contraste los datos con el último certificado de revisión y con la factura, si está disponible. El certificado debe identificar la misma balsa e indicar qué se hizo y cuándo. Si la etiqueta está tapada, falta un documento o las fechas no coinciden, anote qué debe aclararse.',
        'No existe un intervalo de revisión universal. Siga las instrucciones del equipo instalado y la normativa aplicable. La Royal Yachting Association (RYA) aconseja seguir las indicaciones del fabricante y acudir a una estación de servicio autorizada. VIKING recomienda un intervalo de tres años para su gama RescYou; no es una regla para otros modelos.',
        'Una etiqueta exterior no confirma el estado de lo que hay dentro de un contenedor sellado. Durante una revisión autorizada se puede desembalar e inspeccionar la balsa, realizar una prueba de presión, comprobar si hay elementos caducados en el equipo de emergencia y volver a embalarla. El informe de inspección debe distinguir entre el mantenimiento documentado y lo que realmente se observó a bordo.',
      ],
    },
    {
      id: 'capacity-and-pack',
      title: 'Compruebe la capacidad y el equipo de emergencia',
      paragraphs: [
        'Compare la capacidad indicada con el número de personas que prevé llevar a bordo. Identifique también el tipo de balsa y el equipo de emergencia que lleva de serie o como opción. Como señala la RYA, la zona de navegación influye en la elección y el equipo varía. Una balsa con plazas suficientes no es necesariamente adecuada para la travesía prevista.',
        'Pida el manual o la ficha técnica si la etiqueta no identifica bien el modelo o su dotación. Si va a navegar con otra tripulación o por una zona distinta a la prevista por el antiguo propietario, pida a un proveedor especializado que valore la idoneidad. Una inscripción exterior deteriorada no permite dar por hecho el contenido del equipo sellado.',
      ],
    },
    {
      id: 'stowage-and-access',
      title: 'Revise la estiba y el acceso',
      paragraphs: [
        '¿Puede la tripulación llegar rápidamente a la balsa desde la bañera o la cubierta? Observe las partes visibles de la cuna del contenedor y sus trincas sin manipularlas. La bolsa de transporte necesita una estiba seca, protegida y accesible. Anote los obstáculos, las dificultades para mover el equipo, los daños visibles en las fijaciones o cualquier dispositivo de liberación cuyo funcionamiento nadie pueda explicar. La RYA recuerda que importan tanto el peso de la balsa como la capacidad de la tripulación para moverla.',
        'La instalación apropiada depende del modelo y del yate. Las instrucciones de VIKING para yates se refieren a las trincas y a la cuna del contenedor y a la estiba seca y accesible de una bolsa. Valore la instalación conforme a las indicaciones de la balsa que lleva el yate, no como si esos ejemplos sirvieran para cualquier modelo.',
      ],
    },
    {
      id: 'painter-and-launch',
      title: 'Pregunte por la boza y la puesta a flote',
      paragraphs: [
        'En muchas balsas, la boza forma parte de la secuencia de inflado. Para la puesta a flote manual, la RYA explica la importancia de un punto de amarre resistente. No dé por hecho que el mismo montaje sirve en una instalación de liberación automática: siga las instrucciones del modelo instalado, incluidas las del dispositivo de liberación hidrostática y el enlace fusible, cuando los lleve.',
        'Pida al propietario o a un patrón competente que señale el punto de amarre previsto y explique por dónde saldría la balsa, sin tocarla ni desplegarla. No tire de la boza, suelte las trincas, abra el contenedor, libere la balsa ni intente activar el dispositivo hidrostático. Una maniobra equivocada puede desplegar o dañar el equipo. Si el montaje no está claro, deje constancia de la limitación y solicite la revisión de un especialista. Explique el procedimiento a la tripulación con las instrucciones del modelo instalado.',
      ],
    },
    {
      id: 'missing-records-or-access',
      title:
        '¿Qué hacer si faltan documentos o no se puede acceder a la balsa?',
      paragraphs: [
        'Deje constancia de qué etiqueta se pudo leer, qué documentos se entregaron, si se podía llegar a la balsa y qué partes del montaje quedaron ocultas. Solicite el certificado de revisión, el manual o la explicación del vendedor antes de cerrar la compra. Si la revisión está vencida o no se puede vincular la balsa con sus registros, consulte a una estación autorizada qué inspección o mantenimiento procede.',
        'Un contenedor limpio no acredita que la balsa esté lista para usarse, y que falte un documento tampoco demuestra por sí solo un defecto. Ambas situaciones merecen aclararse. Una inspección independiente documenta lo que es accesible y explica sus límites; no sustituye la revisión en una estación de servicio autorizada.',
      ],
    },
    {
      id: 'liferaft-faq',
      title: 'Preguntas frecuentes',
      paragraphs: [],
      subsections: [
        {
          id: 'current-service-sticker',
          title:
            '¿Una etiqueta de revisión vigente demuestra que la balsa funcionará?',
          paragraphs: [
            'No. Da información sobre el mantenimiento documentado, pero no garantiza el funcionamiento futuro ni permite conocer todo lo que contiene un contenedor sellado. Contrástela con el certificado y la identificación de la balsa.',
          ],
        },
        {
          id: 'annual-service',
          title: '¿Todas las balsas pasan una revisión anual?',
          paragraphs: [
            'No. El intervalo depende del modelo y de los requisitos aplicables. Consulte las instrucciones del fabricante de la balsa y las reglas aplicables al yate.',
          ],
        },
        {
          id: 'opening-the-canister',
          title:
            '¿Debe el comprador abrir el contenedor para inspeccionar la balsa?',
          paragraphs: [
            'No. Abrirlo y volver a embalar la balsa forma parte de una revisión autorizada. El comprador puede examinar las etiquetas, los documentos, la estiba y los elementos accesibles del montaje.',
          ],
        },
        {
          id: 'sealed-contents',
          title: '¿Puede un inspector confirmar el contenido sellado?',
          paragraphs: [
            'No mediante un examen exterior. La inspección puede registrar la dotación declarada, los documentos y las anomalías visibles, y recomendar una revisión autorizada o asesoramiento especializado si procede.',
          ],
        },
      ],
    },
  ],
  keyPoint: {
    id: 'liferaft-key-point',
    title: 'Punto clave del inspector',
    body: 'La balsa forma parte de un sistema: importan su equipo de emergencia, el historial de revisión, la fijación, el acceso, la boza y el recorrido de puesta a flote. Una inspección precompra útil distingue lo observado, lo documentado y lo que queda por comprobar.',
  },
  authorBio: {
    id: 'liferaft-author',
    title: 'Sobre el autor',
    paragraphs: [
      'Aleksandrs Tolkacovs es inspector naval de yates y embarcaciones menores certificado por IIMS y capitán titulado. Cuenta con más de 20 años de experiencia en ingeniería, aseguramiento de la calidad y gestión, además de experiencia práctica en la operación de yates.',
    ],
  },
  sources: {
    id: 'liferaft-sources',
    title: 'Fuentes y lecturas complementarias',
    links: [
      {
        label: 'RYA — Guía sobre balsas salvavidas',
        href: 'https://www.rya.org.uk/water-safety/safety-equipment/liferaft/',
      },
      {
        label: 'VIKING — Revisión de balsas RescYou',
        href: 'https://www.viking-life.com/industries/yachting/liferafts-yachting/servicing/',
      },
      {
        label: 'VIKING — Instrucciones de uso de balsas salvavidas',
        href: 'https://www.viking-life.com/industries/yachting/liferafts-yachting/liferaft-user-instructions/',
      },
      {
        label: 'VynedJ / Wikimedia Commons — Life raft on Aranda 20260827.jpg',
        href: 'https://commons.wikimedia.org/wiki/File:Life_raft_on_Aranda_20260827.jpg',
      },
      {
        label: 'Creative Commons — Licencia CC BY 4.0',
        href: 'https://creativecommons.org/licenses/by/4.0/',
      },
      {
        label: 'Inspección precompra de yates',
        href: '/es/pre-purchase-survey',
      },
    ],
  },
  relatedServices: [
    {
      title: 'Inspección precompra de yates',
      description:
        'Evaluación independiente antes de comprar, con acceso al equipo de seguridad y sus documentos si se acuerda.',
      href: '/es/pre-purchase-survey',
    },
  ],
  relatedArticles: [
    {
      label: 'Documentos que conviene pedir antes de una inspección',
      href: '/es/yacht-survey-tips/documents-before-yacht-survey',
    },
    {
      label: 'Cómo planificar una prueba de mar precompra',
      href: '/es/yacht-survey-tips/plan-pre-purchase-yacht-sea-trial',
    },
    {
      label: 'Todos los consejos para la inspección de yates',
      href: '/es/yacht-survey-tips',
    },
  ],
  finalCta: {
    heading: '¿Está pensando en comprar un yate en España o el Mediterráneo?',
    body: 'All Yacht Service realiza inspecciones precompra independientes. Podemos acordar el acceso al equipo de seguridad y a sus registros como parte del alcance de la inspección.',
    links: [
      {
        label: 'Solicitar presupuesto de inspección precompra',
        href: '/es/contact?service=pre-purchase-survey',
      },
      {
        label: 'Ver la inspección precompra de yates',
        href: '/es/pre-purchase-survey',
      },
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
    professionalSupport: 'Apoyo profesional',
    relatedServices: 'Servicios relacionados',
    viewService: 'Ver servicio',
    moreTips: 'Más consejos sobre inspección de yates',
    moreTipsBody:
      'Continúe con otros consejos para compradores o consulte todo el centro de conocimiento.',
    finalCtaEyebrow: 'Apoyo precompra',
  },
  card: {
    title: 'Qué comprobar en la balsa salvavidas antes de comprar un yate',
    description:
      'Llevar una balsa a bordo no demuestra que esté lista para usarse. Qué revisar en la documentación, la capacidad, la estiba y la puesta a flote antes de comprar.',
    href: '/es/yacht-survey-tips/yacht-liferaft-checks-before-purchase',
    category: 'Inspección precompra · Equipo de seguridad',
    status: 'Publicado',
    publicationDate: '1 de diciembre de 2026',
    publicationDateTime: '2026-12-01',
    readingTime: '5 minutos',
    image: articleImage,
  } satisfies SurveyTipsArticle,
} as const satisfies SurveyTipArticlePageData;
