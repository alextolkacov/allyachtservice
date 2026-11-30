import type { HomeService } from '../home';
import { legalConfig } from '../legal';
import { createContactHref } from '../../utils/contact';

export const russianHomeHero = {
  heading: 'Независимый яхтенный сюрвейер в Испании',
  supportingText:
    'Предпокупочные осмотры для оценки наблюдаемого состояния яхты и рисков покупки в рамках согласованного задания',
  serviceLine:
    'База в Альтеа, Аликанте. Сюрвейерские осмотры в Испании и задания в Средиземноморье по согласованию.',
  primaryCta: {
    label: 'Запросить стоимость предпокупочного осмотра',
    href: createContactHref({
      service: 'pre-purchase-survey',
      source: 'home-hero',
      locale: 'ru',
    }),
  },
  secondaryCta: {
    label: 'О предпокупочном осмотре',
    href: '/ru/pre-purchase-survey',
  },
  image: {
    src: '/images/hero-sailing-yacht.webp',
    alt: 'Парусная яхта в море',
    width: 1277,
    height: 618,
  },
} as const;

export const russianHomeIntroduction = {
  eyebrow: 'Сюрвейерские осмотры яхт в Испании',
  heading: 'Независимый яхтенный сюрвейер на Коста-Бланке, Испания',
  body: 'All Yacht Service проводит профессиональные сюрвейерские осмотры яхт из Альтеа, Аликанте, в Испании и, по согласованию, в Средиземноморье. Предпокупочные и страховые осмотры, оценка стоимости и ущерба помогают покупателям и владельцам понять наблюдаемое состояние яхты в рамках согласованного задания.',
  trustLine:
    'Осмотры проводит Aleksandrs Tolkacovs — сертифицированный IIMS сюрвейер яхт и маломерных судов с квалификацией Yacht & Small Craft и лицензированный капитан.',
} as const;

export const russianHomeServices = [
  {
    title: 'Предпокупочный сюрвейерский осмотр',
    description:
      'Оценка доступных частей корпуса, конструкции, систем, механизмов и средств безопасности перед покупкой в рамках согласованного задания.',
    href: '/ru/pre-purchase-survey',
    image: {
      src: '/images/pre-purchase-survey.webp',
      alt: 'Измеритель влажности во время осмотра корпуса яхты',
      width: 1200,
      height: 674,
    },
  },
  {
    title: 'Сюрвейерский осмотр для страхования',
    description:
      'Оценка состояния и отчёт для оформления или продления полиса; принятие отчёта и предоставление покрытия решает страховщик.',
    href: '/ru/insurance-survey',
    image: {
      src: '/images/insurance-condition-survey.webp',
      alt: 'Осмотр парусных яхт после повреждений во время шторма',
      width: 1280,
      height: 720,
    },
  },
  {
    title: 'Оценка стоимости и ущерба',
    description:
      'Независимая оценка стоимости с учётом состояния яхты и документированная оценка ущерба в рамках согласованного задания.',
    href: '/ru/valuation-damage-survey',
    image: {
      src: '/images/yacht-damage-assessment.webp',
      alt: 'Повреждённая парусная яхта на берегу у пирса',
      width: 638,
      height: 480,
    },
  },
  {
    title: 'Перегон яхт',
    description:
      'Перегон с планированием перехода и подбором экипажа с учётом состояния яхты, маршрута и согласованных эксплуатационных требований.',
    href: '/ru/yacht-delivery',
    image: {
      src: '/images/yacht-delivery.webp',
      alt: 'Профессиональная команда готовит парусную яхту к перегону',
      width: 1280,
      height: 719,
    },
  },
  {
    title: 'Представительство покупателя',
    description:
      'Техническая поддержка покупателя до, во время и после покупки, отдельно от брокерских услуг и юридических консультаций.',
    href: '/ru/buyer-representation',
    image: {
      src: '/images/buyer-representation.webp',
      alt: 'Покупатель изучает документы при независимой поддержке',
      width: 1280,
      height: 719,
    },
  },
  {
    title: 'О компании All Yacht Service',
    description:
      'Независимые сюрвейерские осмотры яхт и техническая поддержка из Marina Greenwich в Альтеа.',
    href: '/ru/about-us',
    image: {
      src: '/images/about-all-yacht-service.webp',
      alt: 'Координация профессиональной технической поддержки',
      width: 1280,
      height: 719,
    },
  },
] satisfies readonly HomeService[];

export const russianOnlineTools = {
  heading: 'Онлайн-инструменты',
  introduction:
    'Используйте инструменты планирования, чтобы получить предварительный расчёт перед обращением в All Yacht Service.',
  items: [
    {
      title: 'Калькулятор стоимости предпокупочного осмотра',
      description:
        'Рассчитайте ориентировочную стоимость с учётом длины и типа яхты, а также объёма осмотра.',
      label: 'Рассчитать стоимость',
      href: '/ru/pre-purchase-survey-calculator',
    },
    {
      title: 'Калькулятор стоимости перегона яхты',
      description:
        'Рассчитайте ориентировочное расстояние по морю и начальную стоимость профессионального перегона.',
      label: 'Рассчитать стоимость',
      href: '/ru/yacht-delivery-calculator',
    },
  ],
} as const;

export const russianKnowledgeResources = [
  {
    title: 'Советы по сюрвейерскому осмотру яхт',
    description:
      'Профессиональные материалы о типичных дефектах, методах обследования и важных вопросах перед покупкой яхты.',
    href: '/ru/yacht-survey-tips',
    image: {
      src: '/images/yacht-survey-tips-background.jpg',
      alt: 'Корпус яхты, отражающийся в воде марины',
      width: 1536,
      height: 1024,
    },
  },
] satisfies readonly HomeService[];

export const russianWhyChooseUs = {
  eyebrow: 'Независимая морская экспертиза',
  heading: 'Почему выбирают All Yacht Service?',
  introduction:
    'Независимая техническая консультация, практический морской опыт и понятные отчёты для владельцев и покупателей яхт.',
  points: [
    'Независимый подход с приоритетом интересов покупателя',
    'Aleksandrs Tolkacovs — сертифицированный IIMS сюрвейер яхт и маломерных судов',
    'Профессиональная квалификация Yacht & Small Craft',
    'Лицензированный капитан с опытом перегона яхт и участия в регатах',
    'Более 20 лет опыта в инженерии, обеспечении качества и управлении',
    'Понятные, подробные и практичные отчёты',
    'Офис в Marina Greenwich, Альтеа',
    'Осмотры в Испании; задания в Средиземноморье по согласованию',
    'Осмотры и перегоны в других странах Европы и за её пределами по предварительному согласованию',
  ],
  image: {
    src: '/images/why-choose-all-yacht-service.webp',
    alt: 'Подписание профессиональной документации по осмотру яхты',
    width: 1280,
    height: 719,
  },
} as const;

export const russianHomeAbout = {
  eyebrow: 'О компании All Yacht Service',
  heading: 'Опыт, точность и персональный подход',
  paragraphs: [
    'All Yacht Service возглавляет Aleksandrs Tolkacovs — сюрвейер яхт и маломерных судов с профессиональной квалификацией Yacht & Small Craft и лицензированный капитан с практическим опытом управления парусными и моторными яхтами в Средиземном и Балтийском морях, Ла-Манше и Бискайском заливе.',
    'В основе услуг — более 20 лет опыта в инженерии, обеспечении качества и управлении.',
    'Клиенты получают понятные, практичные и объективные отчёты, которые помогают принимать более обоснованные решения.',
    `All Yacht Service и Premium Yachts Spain — отдельные коммерческие бренды и направления услуг, оператором которых является ${legalConfig.legalOperatorName} Техническая беспристрастность не означает раздельную корпоративную собственность; соответствующие коммерческие связи раскрываются до принятия задания.`,
  ],
  link: {
    label: 'О сюрвейере и его профессиональной квалификации',
    href: '/ru/about-us',
  },
  image: {
    src: '/images/about-all-yacht-service.webp',
    alt: 'Координация профессиональной технической поддержки',
    width: 1280,
    height: 719,
  },
} as const;
