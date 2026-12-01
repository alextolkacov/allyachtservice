import { serviceLimits } from '../data/service-limits';
import type { SurveyValidationCode } from '../lib/calculators/prePurchaseSurvey';

export type CalculatorLocale = 'en' | 'es' | 'ru';

export function getCalculatorLocale(locale: string): CalculatorLocale {
  return locale === 'es' || locale === 'ru' ? locale : 'en';
}

export const surveyCalculatorCopy = {
  en: {
    heading: {
      eyebrow: 'Initial fee estimate',
      title: 'Calculate Your Survey Cost',
      introduction:
        'Enter the yacht details and select the inspection scope. The result is an approximate professional fee, not a binding quotation.',
    },
    fields: {
      loa: 'Yacht length overall, metres',
      loaPlaceholder: 'Example: 12.5',
      loaHelp: `Automatic estimates are available for yachts from 5 to ${serviceLimits.surveyMaxLengthMetres} metres.`,
      scopeEnquiry: 'Ask about service scope',
      vesselType: 'Vessel type',
      vesselTypeHelp:
        'For catamarans, multihulls and unusual vessel configurations, the result provides only an initial indication. The final quotation will be confirmed after reviewing the vessel.',
      package: 'Survey package',
      hullInspection: 'Hull inspection',
      hullHelp: 'Select the access arrangement expected for the survey.',
      fullHullNote:
        'Hull-out inspection is included in the Full Inspection Package, so this selection is fixed while that package is active.',
      additional: 'Additional inspections',
      additionalHelp:
        'Select any additional inspections required for the Custom Survey.',
      location: 'Yacht location',
      locationPlaceholder: 'Marina, city and country',
      locationHelp:
        'Travel and location-related expenses are confirmed separately in the formal quotation.',
    },
    labels: {
      vesselType: {
        sailing: 'Sailing yacht',
        motor: 'Motor yacht',
      },
      packageType: {
        base: 'Base Survey',
        custom: 'Custom Survey',
        full: 'Full Inspection Package',
      },
      packageDescription: {
        base: 'Core pre-purchase condition survey with the selected afloat or hull-out arrangement.',
        custom:
          'Base survey with individually selected additional inspections.',
        full: 'Base survey, hull-out inspection, sea trial, engine inspection and rigging inspection where applicable, including the approved package discount.',
      },
      hullInspection: {
        afloat: 'Afloat inspection only',
        'hull-out': 'Hull-out inspection',
      },
      item: {
        'base-survey': 'Base pre-purchase condition survey',
        'afloat-inspection': 'Afloat inspection only',
        'hull-out-inspection': 'Hull-out inspection',
        'sea-trial': 'Sea trial',
        'engine-inspection': 'Engine inspection',
        'rigging-sails-inspection': 'Rigging and sails inspection',
      },
      itemDescription: {
        'sea-trial':
          'Operational assessment under way where conditions permit.',
        'engine-inspection': 'Accessible machinery and propulsion inspection.',
        'rigging-sails-inspection': 'Available for sailing yachts only.',
      },
    },
    calculate: 'Calculate Estimate',
    result: {
      eyebrow: 'Initial estimate',
      heading: 'Your Estimated Survey Cost',
      priceLabel: 'Approximate professional survey fee',
      loa: 'Yacht LOA',
      vesselType: 'Vessel type',
      package: 'Survey package',
      hullInspection: 'Hull inspection',
      location: 'Yacht location',
      reference: 'Estimate reference',
      date: 'Estimate creation date',
      included: 'Included inspection items',
      discountHeading: 'Full package discount included',
      discountBody:
        'The Full Inspection Package includes a 15% discount compared with booking its included survey components separately.',
      discountLabel: 'Rounded discount:',
      exclusionsHeading: 'Important exclusions',
      exclusions: [
        'Boatyard and haul-out fees, marina charges, fuel, vessel operation, skipper or crew required for a sea trial, travel expenses, accommodation, oil analysis, specialist diagnostics, repairs and third-party services are not included unless confirmed in writing.',
        'Any applicable taxes will be confirmed in the formal quotation.',
        'This calculator provides an initial estimate only and does not constitute a quotation, contract or invoice. The final quotation depends on the yacht’s specifications, age, construction, systems, location, accessibility, haul-out arrangements, sea-trial requirements and the final agreed inspection scope.',
      ],
      requestQuote: 'Request a Survey Quote',
      whatsapp: 'Open WhatsApp',
      whatsappMessage:
        'Hello, I would like to request a pre-purchase yacht survey.',
      edit: 'Edit Calculation',
      reset: 'Start a New Calculation',
      privacy:
        'Review the saved estimate in the Contact form before sending. This is not a booking.',
      storageUnavailable:
        'This browser couldn’t save your estimate. You can still request a quote and describe your yacht in the form.',
    },
    client: {
      locale: 'en-GB',
      metres: 'metres',
      validation: {
        'missing-or-invalid-loa':
          'Please enter the yacht LOA in metres. The minimum LOA for this calculator is 5 metres.',
        'below-minimum-loa':
          'The calculator is available for yachts from 5 metres. Please contact us for an individual quotation for a smaller vessel.',
        'above-maximum-loa': `Yacht surveying is offered up to ${serviceLimits.surveyMaxLengthMetres} metres. For clarification, send a general enquiry.`,
        'invalid-vessel-type': 'Select a valid vessel type.',
        'invalid-package': 'Select a valid survey package.',
        'invalid-hull-inspection':
          'Select a valid hull inspection arrangement.',
        'invalid-options': 'Select valid additional inspections.',
      } satisfies Record<SurveyValidationCode, string>,
      liveResult: (price: string, reference: string) =>
        `Estimated survey cost ${price}. Estimate reference ${reference}.`,
    },
  },
  es: {
    heading: {
      eyebrow: 'Estimación inicial de honorarios',
      title: 'Calculadora del coste de una inspección precompra',
      introduction:
        'Introduzca los datos del yate y seleccione el alcance de la inspección. El resultado es una estimación aproximada de los honorarios profesionales, no un presupuesto vinculante.',
    },
    fields: {
      loa: 'Eslora total del yate, en metros',
      loaPlaceholder: 'Ejemplo: 12,5',
      loaHelp: `Las estimaciones automáticas están disponibles para yates de entre 5 y ${serviceLimits.surveyMaxLengthMetres} metros.`,
      scopeEnquiry: 'Consultar el alcance del servicio',
      vesselType: 'Tipo de yate',
      vesselTypeHelp:
        'Para catamaranes, multicascos y configuraciones poco habituales, el resultado ofrece únicamente una indicación inicial. El presupuesto final se confirmará después de revisar el yate.',
      package: 'Alcance de la inspección',
      hullInspection: 'Inspección del casco',
      hullHelp:
        'Seleccione el tipo de acceso previsto para realizar la inspección.',
      fullHullNote:
        'La varada e inspección fuera del agua están incluidas en el paquete de inspección completa; por ello, esta selección permanece fija mientras el paquete esté activo.',
      additional: 'Inspecciones adicionales',
      additionalHelp:
        'Seleccione las inspecciones adicionales necesarias para la inspección personalizada.',
      location: 'Ubicación del yate',
      locationPlaceholder: 'Puerto deportivo, ciudad y país',
      locationHelp:
        'Los gastos de desplazamiento y los relacionados con la ubicación se confirman por separado en el presupuesto formal.',
    },
    labels: {
      vesselType: {
        sailing: 'Yate a vela',
        motor: 'Yate a motor',
      },
      packageType: {
        base: 'Inspección base',
        custom: 'Inspección personalizada',
        full: 'Inspección completa',
      },
      packageDescription: {
        base: 'Inspección precompra básica del estado con el yate a flote o fuera del agua, según la opción seleccionada.',
        custom:
          'Inspección base con las inspecciones adicionales seleccionadas individualmente.',
        full: 'Inspección base, varada, prueba de mar, inspección de motores e inspección del aparejo cuando corresponda, incluido el descuento del paquete.',
      },
      hullInspection: {
        afloat: 'Inspección a flote',
        'hull-out': 'Varada e inspección fuera del agua',
      },
      item: {
        'base-survey': 'Inspección precompra básica del estado',
        'afloat-inspection': 'Inspección a flote',
        'hull-out-inspection': 'Varada e inspección fuera del agua',
        'sea-trial': 'Prueba de mar',
        'engine-inspection': 'Inspección de motores',
        'rigging-sails-inspection': 'Inspección del aparejo y las velas',
      },
      itemDescription: {
        'sea-trial':
          'Evaluación operativa durante la navegación cuando las condiciones lo permitan.',
        'engine-inspection':
          'Inspección de la maquinaria y la propulsión accesibles.',
        'rigging-sails-inspection': 'Disponible únicamente para yates a vela.',
      },
    },
    calculate: 'Calcular estimación',
    result: {
      eyebrow: 'Estimación aproximada',
      heading: 'Coste estimado de la inspección',
      priceLabel: 'Honorarios profesionales aproximados de la inspección',
      loa: 'Eslora del yate',
      vesselType: 'Tipo de yate',
      package: 'Alcance seleccionado',
      hullInspection: 'Inspección del casco',
      location: 'Ubicación del yate',
      reference: 'Referencia de la estimación',
      date: 'Fecha de creación de la estimación',
      included: 'Elementos de inspección incluidos',
      discountHeading: 'Descuento del paquete completo incluido',
      discountBody:
        'La inspección completa incluye un descuento del 15 % respecto a la contratación por separado de los componentes incluidos.',
      discountLabel: 'Descuento redondeado:',
      exclusionsHeading: 'Exclusiones importantes',
      exclusions: [
        'Las tarifas del varadero y de la varada, los gastos de puerto deportivo, el combustible, el manejo del yate, el patrón o la tripulación necesarios para una prueba de mar, los desplazamientos, el alojamiento, el análisis de aceite, los diagnósticos especializados, las reparaciones y los servicios de terceros no están incluidos salvo confirmación por escrito.',
        'Los impuestos aplicables se confirmarán en el presupuesto formal.',
        'Esta calculadora ofrece únicamente una estimación inicial y no constituye un presupuesto, contrato o factura. El presupuesto final depende de las especificaciones, la antigüedad, la construcción, los sistemas, la ubicación y la accesibilidad del yate, así como de la organización de la varada, los requisitos de la prueba de mar y el alcance final acordado.',
      ],
      requestQuote: 'Solicitar presupuesto de inspección',
      whatsapp: 'Abrir WhatsApp',
      whatsappMessage:
        'Hola, me gustaría solicitar un presupuesto para una inspección precompra de un yate.',
      edit: 'Recalcular',
      reset: 'Nueva estimación',
      privacy:
        'Revise la estimación guardada en el formulario de contacto antes de enviarlo. No se realizará ninguna reserva.',
      storageUnavailable:
        'El navegador no ha podido guardar la estimación. Puede solicitar un presupuesto y describir el yate en el formulario.',
    },
    client: {
      locale: 'es-ES',
      metres: 'metros',
      validation: {
        'missing-or-invalid-loa':
          'Introduzca una eslora válida. La eslora mínima admitida por esta calculadora es de 5 metros.',
        'below-minimum-loa':
          'La eslora mínima admitida es de 5 metros. Solicite un presupuesto individual para una embarcación de menor eslora.',
        'above-maximum-loa': `Las inspecciones se ofrecen para embarcaciones de hasta ${serviceLimits.surveyMaxLengthMetres} metros de eslora. Si necesita aclararlo, envíe una consulta general.`,
        'invalid-vessel-type': 'Seleccione un tipo de yate válido.',
        'invalid-package': 'Seleccione un alcance de inspección válido.',
        'invalid-hull-inspection':
          'Seleccione un tipo válido de inspección del casco.',
        'invalid-options': 'Seleccione inspecciones adicionales válidas.',
      } satisfies Record<SurveyValidationCode, string>,
      liveResult: (price: string, reference: string) =>
        `Coste estimado de la inspección: ${price}. Referencia de la estimación: ${reference}.`,
    },
  },
  ru: {
    heading: {
      eyebrow: 'Предварительный расчёт стоимости',
      title: 'Калькулятор стоимости предпокупочного сюрвейерского осмотра',
      introduction:
        'Укажите данные яхты и выберите объём осмотра. Результат представляет собой ориентировочную стоимость профессиональных услуг, а не обязательное ценовое предложение.',
    },
    fields: {
      loa: 'Габаритная длина яхты, метры',
      loaPlaceholder: 'Например: 12,5',
      loaHelp: `Автоматический расчёт доступен для яхт длиной от 5 до ${serviceLimits.surveyMaxLengthMetres} метров.`,
      scopeEnquiry: 'Уточнить объём услуг',
      vesselType: 'Тип яхты',
      vesselTypeHelp:
        'Для катамаранов, многокорпусных и других яхт с нестандартной конфигурацией результат служит только первоначальным ориентиром. Окончательная стоимость подтверждается после рассмотрения данных яхты.',
      package: 'Объём осмотра',
      hullInspection: 'Осмотр корпуса',
      hullHelp: 'Выберите предполагаемые условия доступа для осмотра.',
      fullHullNote:
        'Подъём яхты и осмотр вне воды входят в полный пакет, поэтому при выборе этого пакета данный вариант фиксирован.',
      additional: 'Дополнительные виды осмотра',
      additionalHelp:
        'Выберите дополнительные виды проверки для индивидуального объёма осмотра.',
      location: 'Местонахождение яхты',
      locationPlaceholder: 'Марина, город и страна',
      locationHelp:
        'Расходы на поездку и затраты, связанные с местонахождением яхты, подтверждаются отдельно в окончательном предложении.',
    },
    labels: {
      vesselType: {
        sailing: 'Парусная яхта',
        motor: 'Моторная яхта',
      },
      packageType: {
        base: 'Базовый сюрвейерский осмотр',
        custom: 'Индивидуальный объём осмотра',
        full: 'Полный пакет осмотра',
      },
      packageDescription: {
        base: 'Базовый предпокупочный осмотр состояния с выбранным осмотром на плаву или вне воды.',
        custom:
          'Базовый осмотр с индивидуально выбранными дополнительными видами проверки.',
        full: 'Базовый осмотр, подъём яхты, ходовые испытания, осмотр двигателей и такелажа, где применимо, с учётом утверждённой скидки за пакет.',
      },
      hullInspection: {
        afloat: 'Осмотр на плаву',
        'hull-out': 'Подъём яхты и осмотр вне воды',
      },
      item: {
        'base-survey': 'Базовый предпокупочный осмотр состояния',
        'afloat-inspection': 'Осмотр на плаву',
        'hull-out-inspection': 'Подъём яхты и осмотр вне воды',
        'sea-trial': 'Ходовые испытания',
        'engine-inspection': 'Осмотр двигателей',
        'rigging-sails-inspection': 'Осмотр такелажа и парусов',
      },
      itemDescription: {
        'sea-trial': 'Оценка работы яхты на ходу, когда это позволяют условия.',
        'engine-inspection':
          'Осмотр доступных механизмов и элементов силовой установки.',
        'rigging-sails-inspection': 'Доступно только для парусных яхт.',
      },
    },
    calculate: 'Рассчитать стоимость',
    result: {
      eyebrow: 'Ориентировочный расчёт',
      heading: 'Ориентировочная стоимость сюрвейерского осмотра',
      priceLabel: 'Ориентировочная стоимость профессионального осмотра',
      loa: 'Габаритная длина яхты',
      vesselType: 'Тип яхты',
      package: 'Выбранный объём осмотра',
      hullInspection: 'Осмотр корпуса',
      location: 'Местонахождение яхты',
      reference: 'Номер расчёта',
      date: 'Дата создания расчёта',
      included: 'Включённые виды осмотра',
      discountHeading: 'Учтена скидка за полный пакет',
      discountBody:
        'Полный пакет включает скидку 15 % по сравнению с отдельным заказом входящих в него видов осмотра.',
      discountLabel: 'Округлённая сумма скидки:',
      exclusionsHeading: 'Важные исключения',
      exclusions: [
        'Услуги верфи и подъём яхты, сборы марины, топливо, эксплуатация яхты, капитан или экипаж для ходовых испытаний, поездки, проживание, анализ масла, специализированная диагностика, ремонт и услуги третьих лиц не включены, если иное не подтверждено письменно.',
        'Применимые налоги будут указаны в окончательном предложении.',
        'Калькулятор предоставляет только предварительный расчёт и не является ценовым предложением, договором или счётом. Окончательная стоимость зависит от характеристик, возраста, конструкции, систем, местонахождения и доступности яхты, условий подъёма, требований к ходовым испытаниям и окончательно согласованного объёма осмотра.',
      ],
      requestQuote: 'Запросить стоимость осмотра',
      whatsapp: 'Открыть WhatsApp',
      whatsappMessage:
        'Здравствуйте! Хочу запросить стоимость осмотра яхты перед покупкой.',
      edit: 'Пересчитать',
      reset: 'Новый расчёт',
      privacy:
        'Перед отправкой проверьте сохранённый расчёт в форме связи. Это не бронирование.',
      storageUnavailable:
        'Браузер не смог сохранить расчёт. Вы можете запросить стоимость, описав яхту в форме.',
    },
    client: {
      locale: 'ru-RU',
      metres: 'метров',
      validation: {
        'missing-or-invalid-loa':
          'Укажите корректную длину яхты. Минимальная поддерживаемая длина — 5 метров.',
        'below-minimum-loa':
          'Минимальная поддерживаемая длина яхты — 5 метров. Для яхты меньшей длины запросите индивидуальное предложение.',
        'above-maximum-loa': `Осмотры предлагаются для яхт длиной до ${serviceLimits.surveyMaxLengthMetres} метров. Для уточнения можно отправить общий запрос.`,
        'invalid-vessel-type': 'Выберите корректный тип яхты.',
        'invalid-package': 'Выберите корректный объём осмотра.',
        'invalid-hull-inspection':
          'Выберите корректный вариант осмотра корпуса.',
        'invalid-options': 'Выберите корректные дополнительные виды осмотра.',
      } satisfies Record<SurveyValidationCode, string>,
      liveResult: (price: string, reference: string) =>
        `Ориентировочная стоимость сюрвейерского осмотра: ${price}. Номер расчёта: ${reference}.`,
    },
  },
} as const;

export const deliveryCalculatorCopy = {
  en: {
    heading: {
      eyebrow: 'Initial route and fee estimate',
      title: 'Calculate Your Yacht Delivery Cost',
      introduction:
        'Select a genuine departure and destination from the supported port list, then add the yacht and delivery conditions. The result is approximate and non-binding.',
    },
    route: {
      legend: 'Route',
      departure: 'Departure port',
      departurePlaceholder:
        'Search a port, for example Altea, Barcelona or Cannes',
      departureAria: 'Departure ports',
      departureHelp: 'Start typing and choose a departure port from the list.',
      destination: 'Destination port',
      destinationPlaceholder:
        'Search a port, for example Palma, Genoa or Athens',
      destinationAria: 'Destination ports',
      destinationHelp:
        'Start typing and choose a destination port from the list.',
      swapAria: 'Swap departure and destination',
      swap: 'Swap ports',
      coverageBefore:
        'The calculator currently supports the listed Mediterranean and nearby Atlantic ports. For a port not shown,',
      coverageLink: 'please request an individual route quotation',
    },
    fields: {
      yachtType: 'Yacht type',
      lengthBand: 'Yacht length band',
      lengthHelp: `Delivery is limited to ${serviceLimits.deliveryMaxLengthMetres} m. The final quotation depends on the yacht’s exact dimensions, displacement, systems and condition.`,
      complexity: 'Delivery complexity',
      complexityHelp:
        'The selected category provides an initial estimate only. The final delivery classification will be confirmed after route and vessel review.',
      timing: 'Timing',
      timingHelp:
        'Urgent delivery means a request requiring accelerated preparation or mobilisation and remains subject to availability.',
    },
    labels: {
      yachtType: {
        sailing: 'Sailing yacht',
        motor: 'Motor yacht',
      },
      lengthBand: {
        small: 'Up to 12 m',
        medium: 'Over 12 m to 18 m',
        large: `Over 18 m to ${serviceLimits.deliveryMaxLengthMetres} m`,
      },
      complexity: {
        standard: 'Standard Mediterranean Delivery',
        offshore: 'Long Passage / Offshore Delivery',
        complex: 'Complex Delivery / Multiple Formalities',
      },
      complexityDescription: {
        standard:
          'A normally planned coastal or Mediterranean delivery without unusual formalities identified at the initial enquiry stage.',
        offshore:
          'A longer or offshore passage requiring additional planning and operational consideration.',
        complex:
          'A delivery involving additional borders, formalities, route constraints or other operational complexity.',
      },
      urgency: {
        standard: 'Standard planning',
        urgent: 'Urgent delivery',
      },
    },
    calculate: 'Calculate Estimate',
    result: {
      eyebrow: 'Initial estimate',
      heading: 'Your Estimated Yacht Delivery Cost',
      distance: 'Approximate sea-route distance',
      fee: 'Estimated starting professional delivery fee',
      departure: 'Departure port',
      destination: 'Destination port',
      corridor: 'Approximate marine corridor',
      yachtType: 'Yacht type',
      lengthBand: 'Yacht length band',
      complexity: 'Delivery complexity',
      timing: 'Timing selection',
      reference: 'Estimate reference',
      date: 'Estimate date',
      assumptionsHeading: 'Important Route Assumptions',
      assumptions: [
        'The distance is an approximate sea-route distance calculated from a simplified marine route graph. It is not a navigational route, passage plan or substitute for current marine charts.',
        'Final passage planning must be confirmed using current marine charts, Notices to Mariners, weather routing, port and border restrictions, the yacht’s actual condition, equipment, range, performance and crew requirements.',
      ],
      exclusionsHeading: 'Excluded Costs',
      exclusions: [
        'The estimated starting professional delivery fee does not automatically include fuel, lubricants, provisions, marina or berthing fees, flights, crew travel, local transport, accommodation, customs or agent fees, canal or lock charges, permits, repairs, spare parts, surveys, haul-out, weather waiting, owner-requested waiting time or third-party services unless confirmed in writing.',
        'Any applicable taxes will be confirmed in the formal quotation.',
      ],
      disclaimerHeading: 'Non-Binding Estimate',
      disclaimer:
        'This calculator provides an initial estimate only and does not constitute a quotation, contract or invoice. The final quotation depends on the yacht’s exact specifications, condition, location, route, required crew, preparation requirements, operational complexity, timing and the agreed delivery scope.',
      requestQuote: 'Request a Yacht Delivery Quote',
      whatsapp: 'Open WhatsApp',
      whatsappMessage:
        'Hello, I would like to request a quotation for yacht delivery.',
      edit: 'Edit Route',
      reset: 'Start a New Route',
      privacy:
        'Review the saved route and indicative fee in the Contact form before sending. This is not a booking.',
      storageUnavailable:
        'This browser couldn’t save your estimate. You can still request a quote and describe your route in the form.',
    },
    client: {
      locale: 'en-GB',
      nauticalMiles: 'nautical miles',
      startTyping: 'Start typing to filter ports',
      noPorts: 'No ports found',
      invalidDeparture: 'Please select a valid departure port from the list.',
      invalidDestination:
        'Please select a valid destination port from the list.',
      samePorts: 'Departure and destination cannot be the same port.',
      routeUnavailable:
        'No approximate sea route was found for this combination. Please contact us for an individual route quotation.',
      liveResult: (distance: string, price: string, reference: string) =>
        `Approximate sea-route distance ${distance}. Estimated starting professional delivery fee ${price}. Estimate reference ${reference}.`,
    },
  },
  es: {
    heading: {
      eyebrow: 'Estimación inicial de ruta y honorarios',
      title: 'Calculadora de entrega profesional de yates',
      introduction:
        'Seleccione un puerto de salida y un destino de la lista disponible y añada los datos del yate y de la entrega. El resultado es aproximado y no vinculante.',
    },
    route: {
      legend: 'Ruta',
      departure: 'Puerto de salida',
      departurePlaceholder:
        'Buscar puerto, por ejemplo Altea, Barcelona o Cannes',
      departureAria: 'Puertos de salida',
      departureHelp:
        'Empiece a escribir y seleccione un puerto de salida de la lista.',
      destination: 'Puerto de destino',
      destinationPlaceholder:
        'Buscar puerto, por ejemplo Palma, Génova o Atenas',
      destinationAria: 'Puertos de destino',
      destinationHelp:
        'Empiece a escribir y seleccione un puerto de destino de la lista.',
      swapAria: 'Intercambiar los puertos de salida y destino',
      swap: 'Intercambiar puertos',
      coverageBefore:
        'La calculadora admite actualmente los puertos indicados del Mediterráneo y del Atlántico próximo. Si el puerto no aparece,',
      coverageLink: 'solicite un presupuesto de ruta individual',
    },
    fields: {
      yachtType: 'Tipo de yate',
      lengthBand: 'Intervalo de eslora del yate',
      lengthHelp: `El traslado se limita a ${serviceLimits.deliveryMaxLengthMetres} m de eslora. El presupuesto final depende de las dimensiones exactas, el desplazamiento, los sistemas y el estado del yate.`,
      complexity: 'Complejidad de la entrega',
      complexityHelp:
        'La categoría seleccionada ofrece únicamente una estimación inicial. La clasificación definitiva de la entrega se confirmará después de revisar la ruta y el yate.',
      timing: 'Urgencia',
      timingHelp:
        'La entrega urgente requiere una preparación o movilización aceleradas y está sujeta a disponibilidad.',
    },
    labels: {
      yachtType: {
        sailing: 'Yate a vela',
        motor: 'Yate a motor',
      },
      lengthBand: {
        small: 'Hasta 12 m',
        medium: 'Más de 12 m y hasta 18 m',
        large: `Más de 18 m y hasta ${serviceLimits.deliveryMaxLengthMetres} m`,
      },
      complexity: {
        standard: 'Entrega estándar en el Mediterráneo',
        offshore: 'Travesía larga o entrega en alta mar',
        complex: 'Entrega compleja o con múltiples formalidades',
      },
      complexityDescription: {
        standard:
          'Entrega costera o mediterránea con planificación normal y sin formalidades inusuales detectadas en la consulta inicial.',
        offshore:
          'Travesía más larga o en alta mar que requiere planificación adicional y consideraciones operativas.',
        complex:
          'Entrega con fronteras, formalidades, limitaciones de ruta u otros factores operativos adicionales.',
      },
      urgency: {
        standard: 'Planificación estándar',
        urgent: 'Entrega prioritaria',
      },
    },
    calculate: 'Calcular entrega',
    result: {
      eyebrow: 'Estimación aproximada',
      heading: 'Estimación de la entrega profesional',
      distance: 'Distancia marítima aproximada',
      fee: 'Honorarios profesionales iniciales estimados',
      departure: 'Puerto de salida',
      destination: 'Puerto de destino',
      corridor: 'Corredor marítimo aproximado',
      yachtType: 'Tipo de yate',
      lengthBand: 'Intervalo de eslora',
      complexity: 'Complejidad de la entrega',
      timing: 'Urgencia seleccionada',
      reference: 'Referencia de la estimación',
      date: 'Fecha de la estimación',
      assumptionsHeading: 'Supuestos importantes de la ruta',
      assumptions: [
        'La distancia indicada corresponde a una ruta marítima aproximada calculada mediante un grafo simplificado de rutas marítimas. No es una ruta de navegación, un plan de travesía ni sustituye a las cartas náuticas actualizadas.',
        'La planificación definitiva de la travesía debe confirmarse mediante cartas náuticas actualizadas, Avisos a los Navegantes, información meteorológica, restricciones portuarias y fronterizas, y una evaluación del estado, el equipo, la autonomía, el rendimiento y las necesidades de tripulación del yate.',
      ],
      exclusionsHeading: 'Costes excluidos',
      exclusions: [
        'Los honorarios profesionales iniciales estimados no incluyen automáticamente combustible, lubricantes, provisiones, tasas de puerto o atraque, vuelos, viajes de la tripulación, transporte local, alojamiento, aduanas o agentes, tasas de canales o esclusas, permisos, reparaciones, repuestos, inspecciones, varada, esperas por meteorología, esperas solicitadas por el propietario ni servicios de terceros, salvo confirmación por escrito.',
        'Los impuestos aplicables se confirmarán en el presupuesto formal.',
      ],
      disclaimerHeading: 'Estimación no vinculante',
      disclaimer:
        'Esta calculadora ofrece únicamente una estimación inicial y no constituye una ruta de navegación, un plan de travesía, un presupuesto, contrato o factura. El presupuesto final depende de las especificaciones exactas, el estado y la ubicación del yate, la ruta, la tripulación necesaria, la preparación, la complejidad operativa, los plazos y el alcance acordado de la entrega.',
      requestQuote: 'Solicitar presupuesto de traslado',
      whatsapp: 'Abrir WhatsApp',
      whatsappMessage:
        'Hola, me gustaría solicitar un presupuesto para el traslado de un yate.',
      edit: 'Recalcular',
      reset: 'Nueva ruta',
      privacy:
        'Revise la ruta guardada y los honorarios orientativos en el formulario de contacto antes de enviarlo. No se realizará ninguna reserva.',
      storageUnavailable:
        'El navegador no ha podido guardar la estimación. Puede solicitar un presupuesto e indicar la ruta en el formulario.',
    },
    client: {
      locale: 'es-ES',
      nauticalMiles: 'millas náuticas',
      startTyping: 'Empiece a escribir para filtrar los puertos',
      noPorts: 'No se encontraron puertos',
      invalidDeparture: 'Seleccione un puerto de salida válido de la lista.',
      invalidDestination: 'Seleccione un puerto de destino válido de la lista.',
      samePorts:
        'El puerto de salida y el puerto de destino deben ser diferentes.',
      routeUnavailable:
        'No se ha podido calcular una ruta marítima aproximada entre los puertos seleccionados. Solicite un presupuesto de ruta individual.',
      liveResult: (distance: string, price: string, reference: string) =>
        `Distancia marítima aproximada: ${distance}. Honorarios profesionales iniciales estimados: ${price}. Referencia de la estimación: ${reference}.`,
    },
  },
  ru: {
    heading: {
      eyebrow: 'Предварительный расчёт маршрута и стоимости',
      title: 'Калькулятор стоимости профессионального перегона яхты',
      introduction:
        'Выберите порт отправления и назначения из списка, затем укажите данные яхты и условия перегона. Результат является ориентировочным и не имеет обязательной силы.',
    },
    route: {
      legend: 'Маршрут',
      departure: 'Порт отправления',
      departurePlaceholder: 'Поиск порта, например Altea, Barcelona или Cannes',
      departureAria: 'Порты отправления',
      departureHelp: 'Начните ввод и выберите порт отправления из списка.',
      destination: 'Порт назначения',
      destinationPlaceholder: 'Поиск порта, например Palma, Genoa или Athens',
      destinationAria: 'Порты назначения',
      destinationHelp: 'Начните ввод и выберите порт назначения из списка.',
      swapAria: 'Поменять местами порт отправления и порт назначения',
      swap: 'Поменять порты',
      coverageBefore:
        'Калькулятор поддерживает указанные порты Средиземноморья и близлежащей части Атлантики. Если нужного порта нет в списке,',
      coverageLink: 'запросите индивидуальный расчёт маршрута',
    },
    fields: {
      yachtType: 'Тип яхты',
      lengthBand: 'Диапазон длины яхты',
      lengthHelp: `Предельная длина яхты для перегона — ${serviceLimits.deliveryMaxLengthMetres} м. Окончательная стоимость зависит от точных размеров, водоизмещения, систем и состояния яхты.`,
      complexity: 'Сложность перегона',
      complexityHelp:
        'Выбранная категория даёт только первоначальный ориентир. Окончательная классификация перегона подтверждается после рассмотрения маршрута и яхты.',
      timing: 'Срочность',
      timingHelp:
        'Срочный перегон предполагает ускоренную подготовку или мобилизацию и зависит от доступности команды.',
    },
    labels: {
      yachtType: {
        sailing: 'Парусная яхта',
        motor: 'Моторная яхта',
      },
      lengthBand: {
        small: 'До 12 м',
        medium: 'Более 12 м, до 18 м',
        large: `Более 18 м, до ${serviceLimits.deliveryMaxLengthMetres} м`,
      },
      complexity: {
        standard: 'Стандартный перегон по Средиземноморью',
        offshore: 'Дальний или морской переход',
        complex: 'Сложный перегон или дополнительные формальности',
      },
      complexityDescription: {
        standard:
          'Обычно планируемый прибрежный или средиземноморский перегон без нестандартных формальностей, выявленных при первоначальном запросе.',
        offshore:
          'Более продолжительный или морской переход, требующий дополнительного планирования и учёта эксплуатационных факторов.',
        complex:
          'Перегон с дополнительными границами, формальностями, ограничениями маршрута или другими эксплуатационными сложностями.',
      },
      urgency: {
        standard: 'Стандартный срок',
        urgent: 'Приоритетный перегон',
      },
    },
    calculate: 'Рассчитать перегон',
    result: {
      eyebrow: 'Ориентировочный расчёт',
      heading: 'Ориентировочная стоимость перегона яхты',
      distance: 'Ориентировочное расстояние по морскому маршруту',
      fee: 'Ориентировочная начальная стоимость профессионального перегона',
      departure: 'Порт отправления',
      destination: 'Порт назначения',
      corridor: 'Ориентировочный морской коридор',
      yachtType: 'Тип яхты',
      lengthBand: 'Диапазон длины яхты',
      complexity: 'Сложность перегона',
      timing: 'Выбранная срочность',
      reference: 'Номер расчёта',
      date: 'Дата расчёта',
      assumptionsHeading: 'Важные допущения по маршруту',
      assumptions: [
        'Указанное расстояние рассчитано по ориентировочному морскому маршруту с помощью упрощённого графа. Оно не является навигационным маршрутом, планом перехода или заменой актуальных морских карт.',
        'Окончательное планирование перехода должно выполняться с использованием актуальных морских карт, Извещений мореплавателям, метеорологической информации, портовых и пограничных ограничений, а также с учётом фактического состояния, оборудования, автономности, ходовых характеристик яхты и требований к экипажу.',
      ],
      exclusionsHeading: 'Не включённые расходы',
      exclusions: [
        'Ориентировочная начальная стоимость профессионального перегона не включает автоматически топливо, смазочные материалы, провизию, сборы марины или за стоянку, авиабилеты, поездки экипажа, местный транспорт, проживание, таможенные или агентские сборы, оплату каналов или шлюзов, разрешения, ремонт, запасные части, осмотры, подъём яхты, ожидание погоды, ожидание по просьбе владельца и услуги третьих лиц, если иное не подтверждено письменно.',
        'Применимые налоги будут указаны в окончательном предложении.',
      ],
      disclaimerHeading: 'Расчёт не имеет обязательной силы',
      disclaimer:
        'Калькулятор предоставляет только предварительный расчёт и не является навигационным маршрутом, планом перехода, ценовым предложением, договором или счётом. Окончательная стоимость зависит от точных характеристик, состояния и местонахождения яхты, маршрута, требуемого экипажа, подготовки, эксплуатационной сложности, сроков и согласованного объёма перегона.',
      requestQuote: 'Запросить стоимость перегона',
      whatsapp: 'Открыть WhatsApp',
      whatsappMessage: 'Здравствуйте! Хочу запросить стоимость перегона яхты.',
      edit: 'Пересчитать',
      reset: 'Новый маршрут',
      privacy:
        'Перед отправкой проверьте сохранённый маршрут и ориентировочную стоимость в форме связи. Это не бронирование.',
      storageUnavailable:
        'Браузер не смог сохранить расчёт. Вы можете запросить стоимость, указав маршрут в форме.',
    },
    client: {
      locale: 'ru-RU',
      nauticalMiles: 'морских миль',
      startTyping: 'Начните ввод для поиска порта',
      noPorts: 'Порты не найдены',
      invalidDeparture: 'Выберите корректный порт отправления из списка.',
      invalidDestination: 'Выберите корректный порт назначения из списка.',
      samePorts: 'Порт отправления и порт назначения должны отличаться.',
      routeUnavailable:
        'Не удалось рассчитать ориентировочный морской маршрут между выбранными портами. Запросите индивидуальный расчёт маршрута.',
      liveResult: (distance: string, price: string, reference: string) =>
        `Ориентировочное расстояние по морскому маршруту: ${distance}. Ориентировочная начальная стоимость профессионального перегона: ${price}. Номер расчёта: ${reference}.`,
    },
  },
} as const;

export function formatCalculatorCurrency(
  locale: CalculatorLocale,
  value: number,
): string {
  return new Intl.NumberFormat(surveyCalculatorCopy[locale].client.locale, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatCalculatorDate(
  locale: CalculatorLocale,
  value: Date,
): string {
  return new Intl.DateTimeFormat(surveyCalculatorCopy[locale].client.locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(value);
}

export function formatCalculatorMetres(
  locale: CalculatorLocale,
  value: number,
): string {
  const copy = surveyCalculatorCopy[locale].client;
  return `${value.toLocaleString(copy.locale, {
    maximumFractionDigits: 1,
  })} ${copy.metres}`;
}

export function formatCalculatorDistance(
  locale: CalculatorLocale,
  value: number,
): string {
  const copy = deliveryCalculatorCopy[locale].client;
  return `${value.toLocaleString(copy.locale)} ${copy.nauticalMiles}`;
}
