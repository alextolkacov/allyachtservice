import type { Locale } from './languages';
import { serviceLimits } from './service-limits';

const maximum = serviceLimits.surveyMaxLengthMetres;

interface LocalSurveyCopy {
  title: string;
  description: string;
  heading: string;
  summary: string;
  home: string;
  breadcrumb: string;
  breadcrumbLabel: string;
  discoveryLink: string;
  quote: string;
  serviceType: string;
  calculator: string;
  officeHeading: string;
  office: string;
  surveyor: string;
  profile: string;
  yardsHeading: string;
  yards: string;
  facilities: readonly [string, string, string];
  arrangementsHeading: string;
  arrangements: readonly string[];
  service: string;
  otherSurveyTypes: string;
  insurance: string;
  valuation: string;
  quoteHeading: string;
  quoteDetails: string;
  estimate: string;
  questionsHeading: string;
  berthQuestion: string;
  berthAnswer: string;
  seaTrialTip: string;
}

export const alicanteFacilities = [
  {
    name: 'Marina Alicante',
    official: {
      en: 'https://www.marinaalicante.com/en/marina-varadero-en/',
      es: 'https://www.marinaalicante.com/marina-varadero/',
    },
  },
  {
    name: 'Real Club Náutico de Calpe',
    official: { en: 'https://www.rcnc.es/' },
  },
  {
    name: 'Port Dénia',
    official: { en: 'https://www.portdenia.com/superyacht-shipyard/' },
  },
] as const;

export const alicanteSurveyCopy = {
  en: {
    title: 'Yacht Surveyor in Alicante & Costa Blanca | All Yacht Service',
    description:
      'Arrange an independent pre-purchase yacht survey in Alicante or on the Costa Blanca. Check berth access, haul-out and sea trial arrangements with our Altea office.',
    heading: 'Yacht Surveyor in Alicante and on the Costa Blanca',
    summary:
      'Buying a yacht in Alicante or elsewhere on the Costa Blanca? Find out what to arrange with the seller, marina and boatyard before requesting an independent pre-purchase survey.',
    home: 'Home',
    breadcrumb: 'Alicante and Costa Blanca',
    breadcrumbLabel: 'Breadcrumb',
    discoveryLink:
      'Arranging a yacht survey in Alicante or on the Costa Blanca',
    quote: 'Request a pre-purchase survey quote',
    serviceType: 'Independent pre-purchase yacht survey',
    calculator: 'Estimate your survey cost',
    officeHeading: 'Survey at the yacht; office in Altea',
    office:
      'Our office is at Marina Greenwich in Altea. The survey takes place where the yacht is berthed or at an agreed yard, not at the office. If you want to meet in Altea first, please arrange a visit in advance. We do not have a separate office in Alicante city.',
    surveyor:
      'Aleksandrs Tolkacovs is an IIMS-certified Yacht and Small Craft Marine Surveyor and licensed captain. His engineering and quality-assurance background informs how he documents findings, limitations and priorities for buyers.',
    profile: 'Meet your surveyor and see his qualifications',
    yardsHeading: 'Which marina or boatyard should you speak to?',
    yards:
      'Start with the exact berth, harbour or yard, not just the nearest town. For a yacht in Calpe, Dénia or Torrevieja, ask the berth holder which facility can receive it if an underwater inspection is needed. These are examples of independently operated facilities, not partners or guaranteed bookings:',
    facilities: [
      'In Alicante city, the marina publishes details of its dedicated boatyard and lifting facilities.',
      'The club in Calpe lists a boatyard with a travel lift.',
      'The operator in Dénia publishes details of its refit and shipyard facilities.',
    ],
    arrangementsHeading:
      'Agree access, lifting and any sea trial before the visit',
    arrangements: [
      'Ask the seller or broker to confirm permission to board, who will provide the keys and whether the marina or yard requires visitor or contractor clearance.',
      'If a haul-out is within scope, ask the operator to confirm suitability for the yacht’s dimensions and weight, the available slot, how long the yacht can stay ashore and who books and pays. Allow time for access to the underwater hull before relaunch.',
      'If a sea trial is agreed, confirm who will operate the yacht, what can be assessed and a date that works for the crew and conditions. A berth visit alone does not provide the same access or observations.',
    ],
    service: 'Read what a pre-purchase yacht survey covers',
    otherSurveyTypes:
      'If you already own the yacht, choose the service that fits your purpose so we can agree access and scope for that assignment:',
    insurance: 'Insurance condition survey',
    valuation: 'Yacht valuation and damage assessment',
    quoteHeading: 'What to send for a local survey quote',
    quoteDetails: `Send the yacht’s make, model, type and length, exact berth or yard, preferred dates and the seller’s access contact if agreed. Tell us whether the yacht is already ashore and whether you want a haul-out or sea trial considered. Surveys are available for yachts up to ${maximum} m, inclusive, subject to access, scope and applicable professional, vessel and operating requirements.`,
    estimate:
      'The calculator gives a planning estimate, not a quotation. Check which travel and third-party charges, such as lifting and yard time, are included or billed separately before agreeing to the inspection.',
    questionsHeading: 'A practical question before booking',
    berthQuestion:
      'Can I ask for a quote if the survey berth is not confirmed?',
    berthAnswer:
      'Yes. Tell us where the yacht is now and which marina or yard may receive it. Flag anything still provisional so we can identify what must be confirmed before a date or price is agreed.',
    seaTrialTip: 'Read our checklist for planning a pre-purchase sea trial',
  },
  es: {
    title:
      'Inspección precompra de yates en Alicante y Costa Blanca | All Yacht Service',
    description:
      'Organice una inspección precompra independiente en Alicante o la Costa Blanca. Consulte el acceso al amarre, la varada y la prueba de mar desde nuestra oficina en Altea.',
    heading: 'Inspección de yates en Alicante y la Costa Blanca',
    summary:
      '¿Va a comprar un yate o una embarcación en Alicante o la Costa Blanca? Antes de pedir presupuesto para una inspección precompra independiente, sepa qué conviene acordar con el vendedor, el puerto deportivo y el varadero.',
    home: 'Inicio',
    breadcrumb: 'Alicante y Costa Blanca',
    breadcrumbLabel: 'Ruta de navegación',
    discoveryLink:
      'Cómo organizar una inspección de yates en Alicante y la Costa Blanca',
    quote: 'Solicitar presupuesto de inspección precompra',
    serviceType: 'Inspección precompra independiente de embarcaciones',
    calculator: 'Estimar el coste de la inspección',
    officeHeading: 'La inspección se realiza a bordo; la oficina está en Altea',
    office:
      'Nuestra oficina está en Marina Greenwich, en Altea. La inspección se realiza en el amarre de la embarcación o en el varadero que se acuerde. Si prefiere reunirse primero con nosotros en Altea, concierte una visita. No tenemos otra oficina en la ciudad de Alicante.',
    surveyor:
      'Aleksandrs Tolkacovs es inspector de yates y pequeñas embarcaciones certificado por el IIMS y capitán titulado. Su trayectoria en ingeniería y control de calidad se refleja en cómo documenta los hallazgos, las limitaciones y las prioridades para el comprador.',
    profile: 'Conozca al inspector y consulte sus cualificaciones',
    yardsHeading: '¿Con qué puerto deportivo o varadero conviene hablar?',
    yards:
      'Indique el amarre, puerto o varadero exacto, no solo el municipio más cercano. Si la embarcación está en Calpe, Dénia o Torrevieja y hace falta inspeccionar la obra viva, pregunte al titular del amarre qué varadero puede recibirla. Estas instalaciones son ejemplos de operadores independientes: no son socios ni representan una reserva garantizada.',
    facilities: [
      'En la ciudad de Alicante, el puerto deportivo publica información sobre su varadero y sus medios de izado.',
      'El club de Calpe dispone de un varadero con grúa pórtico, según su web.',
      'El operador de Dénia describe las instalaciones de su astillero para trabajos de reparación y reacondicionamiento.',
    ],
    arrangementsHeading:
      'Acuerde el acceso, la varada y, si procede, la prueba de mar',
    arrangements: [
      'Pida al vendedor o al bróker que confirme el permiso para subir a bordo, quién entregará las llaves y si el puerto o el varadero exige autorización de acceso.',
      'Si se acuerda una varada, confirme con el varadero que puede izar una embarcación de esas dimensiones y peso, qué turno tiene libre, cuánto tiempo podrá permanecer en tierra y quién hará la reserva y asumirá el coste. Prevea tiempo para inspeccionar la obra viva antes de volver a botarla.',
      'Si se acuerda una prueba de mar, confirme quién gobernará la embarcación, qué se podrá comprobar y una fecha compatible con la tripulación y las condiciones. La visita en el amarre no permite las mismas comprobaciones.',
    ],
    service: 'Consulte qué incluye la inspección precompra de embarcaciones',
    otherSurveyTypes:
      'Si ya es propietario de la embarcación, elija el servicio que necesita para que podamos acordar el acceso y el alcance del encargo:',
    insurance: 'Inspección de condición para seguro',
    valuation: 'Valoración de yates y evaluación de daños',
    quoteHeading: 'Qué datos enviar para solicitar un presupuesto',
    quoteDetails: `Indique la marca, el modelo, el tipo y la eslora, el amarre o varadero exacto, las fechas que le interesan y, si se ha acordado, quién facilitará el acceso. Diga si la embarcación ya está en seco y si quiere valorar una varada o una prueba de mar. Realizamos inspecciones de embarcaciones de hasta ${maximum} m inclusive, según el acceso, el alcance acordado y los requisitos profesionales, de la embarcación y de la operación que correspondan.`,
    estimate:
      'La calculadora ofrece una estimación orientativa, no un presupuesto. Antes de acordar la inspección, compruebe qué gastos de desplazamiento o de terceros, como el izado o la estancia en varadero, están incluidos y cuáles se facturan aparte.',
    questionsHeading: 'Una pregunta habitual antes de reservar',
    berthQuestion:
      '¿Puedo pedir presupuesto si aún no se ha confirmado el amarre de la inspección?',
    berthAnswer:
      'Sí. Indique dónde se encuentra ahora la embarcación y a qué puerto o varadero podría trasladarse. Señale qué datos son provisionales para saber qué falta por confirmar antes de acordar la fecha o el precio.',
    seaTrialTip:
      'Consulte nuestra guía para preparar una prueba de mar antes de la compra',
  },
  ru: {
    title: 'Яхтенный сюрвейер в Аликанте и на Коста-Бланке | All Yacht Service',
    description:
      'Независимый предпокупочный осмотр яхт в Аликанте и на Коста-Бланке. Поможем согласовать доступ к яхте, осмотр на берегу и ходовые испытания. Офис в Альтеа.',
    heading: 'Яхтенный сюрвейер в Аликанте и на Коста-Бланке',
    summary:
      'Покупаете яхту в Аликанте или на побережье Коста-Бланка? Прежде чем запрашивать стоимость независимого предпокупочного осмотра, уточните, о чём нужно договориться с продавцом, мариной и судоремонтной площадкой.',
    home: 'Главная',
    breadcrumb: 'Аликанте и Коста-Бланка',
    breadcrumbLabel: 'Навигационная цепочка',
    discoveryLink: 'Как организовать осмотр яхты в Аликанте и на Коста-Бланке',
    quote: 'Запросить стоимость предпокупочного осмотра',
    serviceType: 'Независимый предпокупочный осмотр яхт',
    calculator: 'Рассчитать ориентировочную стоимость осмотра',
    officeHeading: 'Осмотр на яхте, офис в Альтеа',
    office:
      'Наш офис находится в Marina Greenwich в Альтеа. Осмотр проводится на стоянке яхты или на согласованной судоремонтной площадке. Если вам удобнее сначала встретиться в Альтеа, договоритесь о визите заранее. Отдельного офиса в городе Аликанте у нас нет.',
    surveyor:
      'Александр Толкачёв (Aleksandrs Tolkacovs) — сертифицированный IIMS сюрвейер яхт и маломерных судов и капитан с действующей квалификацией. Опыт в инженерии и обеспечении качества помогает ему описывать выявленные недостатки и ограничения осмотра и выделять то, что важно покупателю.',
    profile: 'О сюрвейере и его квалификации',
    yardsHeading: 'В какую марину или на какую площадку обратиться?',
    yards:
      'Уточните не только ближайший город, но и точное место стоянки. Если яхта находится в Кальпе, Дении или Торревьехе и нужен осмотр подводной части, спросите держателя места в марине, где яхту можно поднять. Ниже — примеры независимых операторов, а не партнёров. Возможность и время подъёма нужно согласовывать отдельно.',
    facilities: [
      'Марина в городе Аликанте публикует сведения о своей судоремонтной зоне и подъёмном оборудовании.',
      'Яхт-клуб в Кальпе указывает, что на его площадке есть мобильный портальный подъёмник.',
      'Оператор в Дении публикует информацию о возможностях своей судоремонтной верфи.',
    ],
    arrangementsHeading:
      'Согласуйте доступ, подъём и при необходимости выход в море',
    arrangements: [
      'Уточните у продавца или брокера, кто разрешит доступ на борт и передаст ключи, а также нужен ли пропуск в марину или на площадку.',
      'Если в объём осмотра входит подъём, выясните у оператора, подходит ли оборудование для размеров и массы яхты, когда есть свободное время, сколько яхта сможет оставаться на берегу и кто оформляет и оплачивает подъём. Оставьте время для осмотра подводной части до спуска на воду.',
      'Если согласованы ходовые испытания, уточните, кто будет управлять яхтой, что можно будет проверить и когда экипаж и условия позволят выйти в море. Осмотр у причала не заменяет проверку на ходу.',
    ],
    service: 'Что входит в предпокупочный осмотр яхты',
    otherSurveyTypes:
      'Если яхта уже ваша, выберите нужную услугу, чтобы мы могли согласовать доступ и объём работ:',
    insurance: 'Осмотр состояния яхты для страхования',
    valuation: 'Оценка стоимости яхты и повреждений',
    quoteHeading: 'Какие данные нужны для расчёта стоимости',
    quoteDetails: `Укажите производителя, модель, тип и длину яхты, точное место стоянки, удобные даты и, по договорённости, контакт для доступа на борт. Сообщите, находится ли яхта на берегу и нужно ли рассмотреть подъём или ходовые испытания. Осматриваем яхты длиной до ${maximum} м включительно с учётом доступа, согласованного объёма работ и требований к специалисту, судну и условиям проведения осмотра.`,
    estimate:
      'Калькулятор даёт ориентир для планирования, а не окончательную цену. До согласования осмотра уточните, включены ли выезд, подъём и время на площадке или эти расходы оплачиваются отдельно.',
    questionsHeading: 'Частый вопрос перед согласованием осмотра',
    berthQuestion:
      'Можно ли запросить стоимость, если место осмотра ещё не подтверждено?',
    berthAnswer:
      'Да. Укажите, где яхта находится сейчас и какая марина или площадка может её принять. Отметьте, что пока не решено: так мы сможем уточнить, какие сведения нужны до согласования даты и стоимости.',
    seaTrialTip: 'Памятка по подготовке ходовых испытаний перед покупкой',
  },
} as const satisfies Record<Locale, LocalSurveyCopy>;
