import type { SurveyTipsImage } from '../yacht-survey-tips/types';

const surveyInspectionImage = {
  src: '/images/yacht-survey-tips-background.jpg',
  alt: 'Корпус яхты, отражающийся в спокойной воде марины',
  width: 1536,
  height: 1024,
} as const satisfies SurveyTipsImage;

export const russianYachtSurveyTipsPage = {
  title: 'Советы по осмотру яхт | All Yacht Service',
  description:
    'Профессиональные советы для покупателей и владельцев яхт о сюрвейерских осмотрах, типичных дефектах, техническом состоянии и обслуживании.',
  pathname: '/ru/yacht-survey-tips',
  heading: 'Советы по сюрвейерскому осмотру яхт',
  summary:
    'Практические рекомендации независимого яхтенного сюрвейера, которые помогут покупателям и владельцам лучше понимать техническое состояние яхты, типичные дефекты и подготовку к осмотру.',
  heroImage: surveyInspectionImage,
  breadcrumbs: [
    { label: 'Главная', href: '/ru' },
    {
      label: 'Советы по сюрвейерскому осмотру яхт',
      href: '/ru/yacht-survey-tips',
    },
  ],
  primaryCta: {
    label: 'Читать последние статьи',
    href: '#latest-survey-articles-heading',
  },
  secondaryCta: {
    label: 'Услуги сюрвейерского осмотра',
    href: '/ru/pre-purchase-survey',
  },
  guideReasons: [
    'Независимый технический взгляд',
    'Практический опыт работы с парусными и моторными яхтами',
    'Знание типичных дефектов, выявляемых во время осмотров',
    'Понятные объяснения без лишних технических терминов',
    'Рекомендации для покупателей, владельцев и любителей яхтинга',
  ],
  relatedServices: [
    {
      title: 'Предпокупочный сюрвейерский осмотр',
      description:
        'Независимая оценка состояния яхты перед завершением покупки.',
      href: '/ru/pre-purchase-survey',
    },
    {
      title: 'Сюрвейерский осмотр для страхования',
      description:
        'Профессиональный осмотр и отчёт для оформления или продления страхового полиса.',
      href: '/ru/insurance-survey',
    },
    {
      title: 'Оценка стоимости и ущерба яхты',
      description:
        'Независимая оценка стоимости и документирование ущерба в рамках согласованного задания.',
      href: '/ru/valuation-damage-survey',
    },
  ],
  finalCta: {
    heading: 'Планируете сюрвейерский осмотр яхты?',
    body: 'Если вы покупаете яхту, продлеваете страховой полис или вам нужна независимая оценка, свяжитесь с All Yacht Service и расскажите о своей задаче.',
    primaryLink: {
      label: 'Запросить предложение на осмотр',
      href: '/ru/contact?service=pre-purchase-survey',
    },
    secondaryLink: {
      label: 'Написать в WhatsApp',
      href: 'https://wa.me/34695718540',
    },
  },
} as const;
