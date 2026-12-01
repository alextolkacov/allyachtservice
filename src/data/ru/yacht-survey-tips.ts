import type {
  SurveyTipsCategory,
  SurveyTipsImage,
} from '../yacht-survey-tips/types';
import { russianAntifoulingTellsAStoryArticle } from './yacht-survey-tips/antifouling-tells-a-story';
import { russianCheckYachtBilgeArticle } from './yacht-survey-tips/check-yacht-bilge';
import { russianCheckYachtSeacocksArticle } from './yacht-survey-tips/check-yacht-seacocks';
import { russianCheckYachtSteeringArticle } from './yacht-survey-tips/check-yacht-steering';
import { russianDeckMoistureSoftSpotsArticle } from './yacht-survey-tips/deck-moisture-soft-spots';
import { russianDocumentsBeforeYachtSurveyArticle } from './yacht-survey-tips/documents-before-yacht-survey';
import { russianKeelToHullJointArticle } from './yacht-survey-tips/keel-to-hull-joint';
import { russianPlanPrePurchaseYachtSeaTrialArticle } from './yacht-survey-tips/plan-pre-purchase-yacht-sea-trial';
import { russianYachtAnchoringGearBeforePurchaseArticle } from './yacht-survey-tips/yacht-anchoring-gear-before-purchase';
import { russianYachtLiferaftChecksBeforePurchaseArticle } from './yacht-survey-tips/yacht-liferaft-checks-before-purchase';
import { russianYachtWinchChecksBeforePurchaseArticle } from './yacht-survey-tips/yacht-winch-checks-before-purchase';
import { russianPropellerShaftInspectionArticle } from './yacht-survey-tips/propeller-shaft-inspection';
import { russianShinyHullArticle } from './yacht-survey-tips/shiny-hull';
import { russianStandingRiggingWarningSignsArticle } from './yacht-survey-tips/standing-rigging-warning-signs';
import { russianYachtElectricalCorrosionArticle } from './yacht-survey-tips/yacht-electrical-corrosion';
import { russianYachtEngineMountsArticle } from './yacht-survey-tips/yacht-engine-mounts';
import { russianYachtGeneratorChecksBeforePurchaseArticle } from './yacht-survey-tips/yacht-generator-checks-before-purchase';
import { russianYachtHatchPortlightLeakChecksArticle } from './yacht-survey-tips/yacht-hatch-portlight-leak-checks';
import { russianYachtSailConditionChecksArticle } from './yacht-survey-tips/yacht-sail-condition-checks';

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
  categories: [
    {
      title: 'Состояние конструкций',
      description:
        'Корпус, палуба, влага, состояние ламината, осмос и наблюдения за конструкциями.',
      futureArticles: [
        'Осмос стеклопластика',
        'Основы осмотра корпуса',
        'Состояние соединения киля с корпусом',
      ],
    },
    {
      title: 'Механизмы и системы',
      description:
        'Двигатели, электрооборудование, водяные системы и бортовое оборудование.',
      futureArticles: [
        'Проверка двигателя перед покупкой',
        'Распространённые неисправности электрооборудования',
      ],
    },
    {
      title: 'Системы парусной яхты',
      description: 'Мачты, такелаж, паруса и палубное оборудование.',
      futureArticles: [
        'Осмотр стоячего такелажа',
        'Проверка мачты и гика',
        'Оценка состояния парусов',
      ],
    },
    {
      title: 'Подводная часть и корпус',
      description:
        'Киль, руль, гребной винт, вал и оборудование ниже ватерлинии.',
      futureArticles: [
        'Осмотр яхты после подъёма',
        'Состояние противообрастающего покрытия',
      ],
    },
    {
      title: 'Подготовка к осмотру',
      description:
        'Как владельцу или покупателю подготовить яхту к полноценному сюрвейерскому осмотру.',
      futureArticles: [
        'Документы для подготовки',
        'Как проходит сюрвейерский осмотр',
      ],
    },
  ] satisfies readonly SurveyTipsCategory[],
  latestArticles: [
    russianYachtLiferaftChecksBeforePurchaseArticle.card,
    russianYachtWinchChecksBeforePurchaseArticle.card,
    russianYachtAnchoringGearBeforePurchaseArticle.card,
    russianPlanPrePurchaseYachtSeaTrialArticle.card,
    russianYachtHatchPortlightLeakChecksArticle.card,
    russianYachtGeneratorChecksBeforePurchaseArticle.card,
    russianPropellerShaftInspectionArticle.card,
    russianYachtSailConditionChecksArticle.card,
    russianKeelToHullJointArticle.card,
    russianDocumentsBeforeYachtSurveyArticle.card,
    russianYachtEngineMountsArticle.card,
    russianAntifoulingTellsAStoryArticle.card,
    russianCheckYachtBilgeArticle.card,
    russianStandingRiggingWarningSignsArticle.card,
    russianYachtElectricalCorrosionArticle.card,
    russianCheckYachtSteeringArticle.card,
    russianCheckYachtSeacocksArticle.card,
    russianShinyHullArticle.card,
    russianDeckMoistureSoftSpotsArticle.card,
  ],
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
