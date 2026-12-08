import type { Locale } from './languages';

type Topic = { label: string; description: string };

export const surveyTipTopics = {
  'hull-structure': {
    en: {
      label: 'Hull & structure',
      description:
        'Hull surfaces, deck cores, keel joints and protective coatings.',
    },
    es: {
      label: 'Casco y estructura',
      description:
        'Superficies del casco, núcleos de cubierta, uniones de la quilla y recubrimientos.',
    },
    ru: {
      label: 'Корпус и конструкция',
      description:
        'Поверхности корпуса, заполнитель палубы, соединение киля с корпусом и защитные покрытия.',
    },
  },
  'machinery-propulsion': {
    en: {
      label: 'Machinery & propulsion',
      description:
        'Engine mounts, generators and the parts that transmit power to the water.',
    },
    es: {
      label: 'Maquinaria y propulsión',
      description:
        'Soportes del motor, generadores y elementos que transmiten la potencia al agua.',
    },
    ru: {
      label: 'Механизмы и движители',
      description:
        'Опоры двигателя, генераторы и элементы, передающие тягу на воду.',
    },
  },
  'rigging-deck-equipment': {
    en: {
      label: 'Rigging & deck equipment',
      description: 'Standing rigging, sails, winches and anchoring gear.',
    },
    es: {
      label: 'Aparejo y equipo de cubierta',
      description: 'Aparejo fijo, velas, winches y equipo de fondeo.',
    },
    ru: {
      label: 'Такелаж и палубное оборудование',
      description: 'Стоячий такелаж, паруса, лебёдки и якорное устройство.',
    },
  },
  'onboard-systems': {
    en: {
      label: 'Onboard systems',
      description: 'Electrical installations and steering systems.',
    },
    es: {
      label: 'Sistemas de a bordo',
      description: 'Instalaciones eléctricas y sistemas de gobierno.',
    },
    ru: {
      label: 'Бортовые системы',
      description: 'Электрооборудование и рулевое управление.',
    },
  },
  'safety-water-ingress': {
    en: {
      label: 'Safety & water ingress',
      description:
        'Liferafts, below-waterline fittings, bilges and clues that water is getting in.',
    },
    es: {
      label: 'Seguridad y vías de agua',
      description:
        'Balsas salvavidas, accesorios bajo la flotación, sentinas e indicios de entrada de agua.',
    },
    ru: {
      label: 'Безопасность и поступление воды',
      description:
        'Спасательные плоты, забортная арматура, трюмы и признаки попадания воды.',
    },
  },
  'survey-preparation': {
    en: {
      label: 'Preparing for a survey',
      description:
        'Documents, access and a useful plan for a pre-purchase sea trial.',
    },
    es: {
      label: 'Preparación de la inspección',
      description:
        'Documentación, acceso y planificación de la prueba de mar precompra.',
    },
    ru: {
      label: 'Подготовка к осмотру',
      description:
        'Документы, доступ к яхте и план ходовых испытаний перед покупкой.',
    },
  },
} as const satisfies Record<string, Record<Locale, Topic>>;

export type SurveyTipCategoryId = keyof typeof surveyTipTopics;

interface EditorialEntry {
  category: SurveyTipCategoryId;
  related?: readonly string[];
  buyerGuide?: boolean;
}

// One editorial record per locale-independent slug. The archive order is derived from the articles.
export const surveyTipEditorial: Readonly<Record<string, EditorialEntry>> = {
  'antifouling-tells-a-story': {
    category: 'hull-structure',
    related: ['shiny-hull', 'check-yacht-seacocks', 'keel-to-hull-joint'],
  },
  'check-yacht-bilge': {
    category: 'safety-water-ingress',
    related: [
      'check-yacht-seacocks',
      'yacht-electrical-corrosion',
      'yacht-hatch-portlight-leak-checks',
    ],
  },
  'check-yacht-seacocks': {
    category: 'safety-water-ingress',
    related: ['check-yacht-bilge', 'antifouling-tells-a-story'],
  },
  'check-yacht-steering': {
    category: 'onboard-systems',
    related: [
      'plan-pre-purchase-yacht-sea-trial',
      'propeller-shaft-inspection',
    ],
  },
  'deck-moisture-soft-spots': {
    category: 'hull-structure',
    related: ['yacht-hatch-portlight-leak-checks', 'shiny-hull'],
  },
  'documents-before-yacht-survey': {
    category: 'survey-preparation',
    related: [
      'plan-pre-purchase-yacht-sea-trial',
      'yacht-engine-mounts',
      'antifouling-tells-a-story',
    ],
    buyerGuide: true,
  },
  'keel-to-hull-joint': {
    category: 'hull-structure',
    related: [
      'shiny-hull',
      'documents-before-yacht-survey',
      'antifouling-tells-a-story',
    ],
  },
  'plan-pre-purchase-yacht-sea-trial': {
    category: 'survey-preparation',
    related: ['check-yacht-steering', 'propeller-shaft-inspection'],
    buyerGuide: true,
  },
  'propeller-shaft-inspection': {
    category: 'machinery-propulsion',
    related: [
      'yacht-engine-mounts',
      'plan-pre-purchase-yacht-sea-trial',
      'check-yacht-steering',
    ],
  },
  'shiny-hull': {
    category: 'hull-structure',
    related: ['deck-moisture-soft-spots', 'keel-to-hull-joint'],
  },
  'standing-rigging-warning-signs': {
    category: 'rigging-deck-equipment',
    related: [
      'yacht-sail-condition-checks',
      'yacht-winch-checks-before-purchase',
    ],
  },
  'yacht-anchoring-gear-before-purchase': {
    category: 'rigging-deck-equipment',
    related: [
      'documents-before-yacht-survey',
      'yacht-winch-checks-before-purchase',
    ],
  },
  'yacht-electrical-corrosion': {
    category: 'onboard-systems',
    related: ['check-yacht-bilge', 'yacht-generator-checks-before-purchase'],
  },
  'yacht-engine-mounts': {
    category: 'machinery-propulsion',
    related: [
      'propeller-shaft-inspection',
      'check-yacht-bilge',
      'plan-pre-purchase-yacht-sea-trial',
    ],
  },
  'yacht-generator-checks-before-purchase': {
    category: 'machinery-propulsion',
    related: [
      'yacht-engine-mounts',
      'yacht-electrical-corrosion',
      'documents-before-yacht-survey',
    ],
  },
  'yacht-hatch-portlight-leak-checks': {
    category: 'safety-water-ingress',
    related: [
      'deck-moisture-soft-spots',
      'check-yacht-bilge',
      'documents-before-yacht-survey',
    ],
  },
  'yacht-liferaft-checks-before-purchase': {
    category: 'safety-water-ingress',
    related: [
      'documents-before-yacht-survey',
      'plan-pre-purchase-yacht-sea-trial',
    ],
    buyerGuide: true,
  },
  'yacht-navigation-light-checks-before-purchase': {
    category: 'onboard-systems',
    related: [
      'yacht-electrical-corrosion',
      'plan-pre-purchase-yacht-sea-trial',
      'yacht-liferaft-checks-before-purchase',
    ],
  },
  'yacht-sail-condition-checks': {
    category: 'rigging-deck-equipment',
    related: [
      'standing-rigging-warning-signs',
      'yacht-winch-checks-before-purchase',
      'plan-pre-purchase-yacht-sea-trial',
    ],
  },
  'yacht-winch-checks-before-purchase': {
    category: 'rigging-deck-equipment',
    related: ['standing-rigging-warning-signs', 'yacht-sail-condition-checks'],
  },
};

export function getSurveyTipCategory(slug: string, locale: Locale) {
  const editorial = surveyTipEditorial[slug];
  if (!editorial) throw new Error(`Missing Survey Tip category: ${slug}`);
  return surveyTipTopics[editorial.category][locale];
}

export const surveyTipArchiveCopy = {
  en: {
    eyebrow: 'Recently published',
    heading: 'Latest Yacht Survey Articles',
    filter: 'Filter by topic',
    all: 'All articles',
    guideNote:
      'Buying a yacht? Start with the process, from preparing for inspection to reading the report.',
    guideLink: 'Read the pre-purchase yacht survey guide',
    related: 'Related Survey Tips',
    browse: 'Browse all Survey Tips',
    results: { one: '{count} article', other: '{count} articles' },
  },
  es: {
    eyebrow: 'Publicaciones recientes',
    heading: 'Últimos artículos sobre inspección de yates',
    filter: 'Filtrar por tema',
    all: 'Todos los artículos',
    guideNote:
      '¿Va a comprar un yate? Conozca el proceso, desde la preparación de la inspección hasta la lectura del informe.',
    guideLink: 'Leer la guía de inspección precompra',
    related: 'Artículos relacionados',
    browse: 'Ver todos los consejos',
    results: { one: '{count} artículo', other: '{count} artículos' },
  },
  ru: {
    eyebrow: 'Недавние публикации',
    heading: 'Последние статьи об осмотре яхт',
    filter: 'Выбрать тему',
    all: 'Все статьи',
    guideNote:
      'Покупаете яхту? Узнайте, как проходит осмотр: от подготовки яхты до чтения отчёта.',
    guideLink: 'Читать руководство по предпокупочному осмотру',
    related: 'Статьи по теме',
    browse: 'Все советы по осмотру яхт',
    results: {
      one: '{count} статья',
      few: '{count} статьи',
      many: '{count} статей',
      other: '{count} статьи',
    },
  },
} as const;
