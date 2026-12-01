import type { BuyerSurveyGuide } from '../pre-purchase-yacht-survey-guide';

export const spanishBuyerSurveyGuide = {
  title: 'Guía de inspección precompra de yates | All Yacht Service',
  description:
    'Aprenda a preparar la inspección precompra de un yate, qué aportan la varada y la prueba de mar y cómo interpretar el informe antes de decidir.',
  heading: 'Guía completa de inspección precompra de yates',
  introduction:
    'Una inspección le ayuda a decidir sobre el yate concreto que tiene delante, no sobre todas las unidades del mismo modelo. Esta guía explica cómo preparar la visita, entender qué se pudo comprobar y utilizar el informe para decidir el siguiente paso.',
  home: 'Inicio',
  hub: 'Consejos para la inspección de yates',
  breadcrumb: 'Guía de inspección precompra',
  breadcrumbLabel: 'Migas de pan',
  eyebrow: 'Guía para compradores',
  by: 'Por',
  imageAlt:
    'Casco de un yate reflejado en el agua tranquila de un puerto deportivo',
  imageCaption:
    'Fotografía ilustrativa de un puerto deportivo. No muestra un encargo de inspección.',
  contents: 'En esta guía',
  sections: [
    {
      title: 'Para qué sirve una inspección independiente',
      paragraphs: [
        'Una inspección precompra es una evaluación técnica de una embarcación concreta antes de decidir si comprarla. Dentro del alcance acordado, el inspector documenta su estado en las zonas accesibles, explica en qué se basa y recomienda los pasos siguientes. Así puede distinguir un problema urgente de una tarea de mantenimiento o de una cuestión que requiere un especialista.',
        'Explique el uso que quiere dar a la embarcación y qué problemas influirían en su decisión. La descripción del bróker, el historial que aporta el vendedor y la inspección responden a preguntas distintas. Corresponde al comprador decidir si dispone de información suficiente para seguir adelante.',
      ],
    },
    {
      title: 'Cuándo organizarla',
      paragraphs: [
        'Cuando haya elegido una embarcación concreta, compruebe el plazo para decidir antes de contratar desplazamientos, izado o tripulación. Confirme con el vendedor o el bróker que el inspector podrá subir a bordo, abrir los compartimentos accesibles pertinentes y consultar la documentación disponible. Acuerde quién tendrá las llaves y quién debe estar presente.',
        'Averigüe qué se puede revisar en el amarre y qué requiere un turno en varadero o una prueba de mar. Reserve tiempo para leer el informe y aclarar las cuestiones pendientes. Las condiciones varían de un contrato a otro: consulte a su asesor jurídico sobre plazos, permisos y condiciones de compra.',
      ],
    },
    {
      title: 'Qué datos y documentos pedir',
      paragraphs: [
        'Empiece por la marca, el modelo, la antigüedad aproximada, la eslora y los datos de identificación. Pida los manuales disponibles, el modelo y los registros de servicio de la maquinaria, facturas de mantenimiento, antecedentes de reparaciones importantes, informes anteriores y certificados de revisión de los equipos que correspondan. Pregunte qué falta y si los registros corresponden al equipo realmente instalado.',
        'Un documento ayuda a interpretar una observación, pero no demuestra el estado actual. La revisión técnica tampoco acredita la titularidad, la matriculación, la situación fiscal ni los derechos contractuales. Encargue esas comprobaciones al profesional adecuado.',
      ],
      links: [
        {
          route: 'documentsBeforeYachtSurvey',
          label: 'Documentos que conviene pedir antes de la inspección',
        },
      ],
    },
    {
      title: 'Qué puede revisar el inspector',
      paragraphs: [
        'Según la embarcación y el alcance, pueden revisarse las zonas accesibles del casco, cubierta y superestructura, quilla y apéndices, maquinaria y propulsión, instalación eléctrica, fontanería, gobierno y otros sistemas de a bordo. En un velero, también pueden incluirse el aparejo, las velas y el equipo de cubierta accesibles. El equipo de seguridad se examina según lo pactado y las posibilidades de acceso; una etiqueta visible no permite conocer el estado ni el contenido de un equipo sellado.',
        'Confirme qué puede demostrarse de forma segura, a qué zonas se llega sin desmontar y qué requiere un especialista. Una inspección general no incluye automáticamente subir al mástil, diagnosticar el motor, realizar ensayos eléctricos fuera del alcance ni abrir equipos sellados.',
      ],
      links: [
        {
          route: 'deckMoistureSoftSpots',
          label:
            'Qué pueden indicar la humedad y las zonas blandas en cubierta',
        },
        {
          route: 'standingRiggingWarningSigns',
          label: 'Qué preguntar sobre el aparejo fijo',
        },
        {
          route: 'yachtLiferaftChecksBeforePurchase',
          label:
            'Cómo revisar la documentación y la estiba de la balsa salvavidas',
        },
      ],
    },
    {
      title: 'Qué aporta la varada',
      paragraphs: [
        'Una varada adecuada permite ver zonas que normalmente quedan ocultas a flote: la obra viva, la unión de la quilla al casco, el timón y elementos accesibles de la propulsión como la hélice y el eje. Mejora el acceso visual en ese momento; no confirma el estado de laminados ocultos o componentes internos.',
        'Si se acuerda el izado, confirme que el varadero admite la embarcación, cómo se accederá y cuánto tiempo estará en seco antes de la botadura. Aclare quién reserva y paga la maniobra y la estancia en tierra. Si solo se inspecciona a flote, pregunte qué quedará sin revisar y si haría falta una segunda visita.',
      ],
      links: [
        {
          route: 'keelToHullJoint',
          label: 'Cómo interpretar señales visibles en la unión quilla-casco',
        },
        {
          route: 'propellerShaftInspection',
          label: 'Qué puede mostrar una revisión de la hélice y el eje',
        },
      ],
    },
    {
      title: 'Qué se puede observar en una prueba de mar',
      paragraphs: [
        'Una prueba de mar acordada permite observar determinados equipos, la propulsión o el gobierno en las condiciones registradas ese día. Puede revelar, por ejemplo, una vibración en marcha que no aparece en el amarre. No permite predecir la fiabilidad futura.',
        'Acuerde qué se comprobará y quién gobernará la embarcación. La meteorología, el tráfico, el estado del yate y la disponibilidad de tripulación competente influyen en si se puede salir con seguridad. El informe debe diferenciar una prueba que no se pudo hacer de otra realizada sin incidencias observadas.',
      ],
      links: [
        {
          route: 'planPrePurchaseYachtSeaTrial',
          label:
            'Cómo planificar comprobaciones, tripulación y condiciones para la prueba de mar',
        },
      ],
    },
    {
      title: 'Cómo leer el informe',
      paragraphs: [
        'Lea primero el alcance y las limitaciones. Después, distinga qué se observó, dónde o con qué evidencia, cómo lo interpreta el inspector y qué recomienda hacer. Una fotografía puede mostrar una mancha sin identificar por dónde entró el agua. Recomendar que se investigue un indicio no equivale a confirmar una avería.',
        'Pregunte qué necesita atención antes del uso o la compra, qué puede incluirse en el plan de mantenimiento y qué queda pendiente de un especialista o un varadero. Si el coste condiciona la compra, solicite un presupuesto de reparación aparte: una recomendación no es una especificación de trabajos ni una oferta económica.',
      ],
    },
    {
      title: 'Qué no puede garantizar una inspección',
      paragraphs: [
        'La inspección depende del acceso, el tiempo, la información, las condiciones y los métodos no destructivos incluidos en el alcance. Revestimientos, depósitos, pinturas y equipos instalados pueden ocultar daños. Una prueba breve puede no revelar un fallo intermitente; si faltan documentos, pueden quedar dudas sobre reparaciones o revisiones anteriores.',
        'El informe no garantiza la navegabilidad, la fiabilidad futura ni la idoneidad para cualquier uso. Un sistema no probado no puede darse por válido. Si es importante para la compra, averigüe qué acceso adicional, qué documentación o qué prueba especializada permitirían aclararlo.',
      ],
    },
    {
      title: 'Qué influye en el coste',
      paragraphs: [
        'La eslora es solo uno de los factores. El tipo de embarcación, su configuración, su complejidad y las comprobaciones acordadas influyen en el tiempo de preparación, inspección e informe. También cuentan la ubicación y el desplazamiento. La varada, la prueba de mar o la asistencia especializada pueden requerir gestiones y gastos aparte.',
        'Utilice la calculadora para obtener una estimación no vinculante. Al pedir presupuesto, confirme qué incluye, qué gastos de terceros se pagan por separado y si será necesaria otra visita. No reserve el izado ni la prueba de mar dando por hecho que la estimación los incluye.',
      ],
      links: [
        {
          route: 'prePurchaseSurveyCalculator',
          label: 'Estimar el coste de una inspección precompra',
        },
      ],
    },
    {
      title: 'Cómo organizar la inspección',
      paragraphs: [
        'Indique marca, modelo, tipo y eslora, el amarre o varadero exacto si lo conoce, las fechas que le interesan y las cuestiones que más le preocupan. Diga si la embarcación está a flote o en seco y si quiere valorar una varada o una prueba de mar. Señale si el acceso o las fechas siguen pendientes.',
        'Acuerde con el inspector el alcance y sus límites antes de confirmar. Consulte al vendedor, al puerto deportivo o al varadero quién autoriza el acceso, quién reserva y paga las instalaciones y cuándo podrá comentar los resultados.',
      ],
      links: [
        {
          route: 'yachtSurveyorAlicante',
          label:
            'Cómo coordinar el acceso a puertos y varaderos en Alicante y la Costa Blanca',
        },
      ],
    },
  ],
  faqHeading: 'Preguntas antes de reservar',
  faq: [
    {
      question:
        '¿El informe reciente del vendedor sustituye una inspección propia?',
      answer:
        'No necesariamente. Compruebe quién lo encargó, cuándo se hizo, qué incluyó y qué pudo cambiar desde entonces. Pregunte al inspector si sirve como antecedente y qué cuestiones conviene revisar de nuevo.',
    },
    {
      question: '¿Puedo asistir a la inspección?',
      answer:
        'Consúltelo antes. Los permisos, el estado del yate y las normas del varadero pueden limitar la asistencia. Si no puede estar presente, acuerde cuándo comentar los hallazgos y las cuestiones pendientes con el inspector.',
    },
    {
      question:
        '¿Puedo encargar una inspección si ese día no se puede salir a navegar?',
      answer:
        'Valore si una visita con alcance limitado le resultaría útil. Acuerde qué quedará sin probar, qué se podría hacer en una segunda visita y cómo influye esa limitación en su decisión.',
    },
    {
      question:
        '¿Quién puede asesorarme sobre el contrato a partir de los hallazgos?',
      answer:
        'El inspector puede explicar las evidencias técnicas y los límites de la inspección. Un asesor jurídico cualificado debe explicar sus opciones contractuales: ni un hallazgo ni un presupuesto de reparación determinan por sí solos esos derechos.',
    },
  ],
  sourcesHeading: 'Referencia profesional',
  iimsLabel:
    'Código de práctica de IIMS para embarcaciones menores (en inglés)',
  sourceNote:
    'La guía pública de IIMS respalda la documentación del alcance y de las limitaciones. No establece por sí sola obligaciones legales ni sustituye el acuerdo específico de inspección.',
  nextHeading: '¿Quiere consultar el caso de una embarcación concreta?',
  nextBody:
    'Consulte el alcance del servicio o envíenos los datos del yate y su ubicación para solicitar un presupuesto individual.',
  quote: 'Solicitar presupuesto de inspección precompra',
  service: 'Ver el servicio de inspección precompra',
} as const satisfies BuyerSurveyGuide;
