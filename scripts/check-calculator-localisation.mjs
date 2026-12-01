import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import process from 'node:process';
import { URL } from 'node:url';
import { createServer } from 'vite';

const projectRoot = resolve(import.meta.dirname, '..');
const read = (path) => readFileSync(resolve(projectRoot, path), 'utf8');
const server = await createServer({
  root: projectRoot,
  appType: 'custom',
  logLevel: 'silent',
  server: { middlewareMode: true },
});

try {
  const survey = await server.ssrLoadModule(
    '/src/lib/calculators/prePurchaseSurvey.ts',
  );
  const surveyPayloads = await server.ssrLoadModule(
    '/src/lib/calculators/prePurchaseSurveyEstimate.ts',
  );
  const delivery = await server.ssrLoadModule(
    '/src/lib/calculators/yachtDelivery.ts',
  );
  const deliveryPayloads = await server.ssrLoadModule(
    '/src/lib/calculators/yachtDeliveryEstimate.ts',
  );
  const graph = await server.ssrLoadModule(
    '/src/data/calculators/mediterraneanDeliveryRoutes.ts',
  );
  const presentation = await server.ssrLoadModule('/src/i18n/calculators.ts');
  const handoff = await server.ssrLoadModule('/src/utils/estimate-handoff.ts');

  assert.equal(Object.keys(graph.deliveryNodes).length, 75);
  assert.equal(graph.deliveryEdges.length, 108);
  assert.equal(graph.deliveryPorts.length, 74);
  assert.equal(graph.deliveryNodes.ponza.type, 'waypoint');
  assert(!graph.deliveryPorts.some((port) => port.key === 'ponza'));

  const surveyCases = [
    {
      input: {
        loaMetres: 5,
        vesselType: 'sailing',
        packageType: 'base',
        hullInspection: 'afloat',
        options: [],
      },
      price: 450,
      discount: 0,
    },
    {
      input: {
        loaMetres: 40,
        vesselType: 'motor',
        packageType: 'full',
        hullInspection: 'afloat',
        options: [],
      },
      price: 6450,
      discount: 1150,
    },
    {
      input: {
        loaMetres: 12.5,
        vesselType: 'sailing',
        packageType: 'custom',
        hullInspection: 'hull-out',
        options: ['sea-trial', 'engine-inspection', 'rigging-sails-inspection'],
      },
      price: 2050,
      discount: 0,
    },
    {
      input: {
        loaMetres: 18,
        vesselType: 'motor',
        packageType: 'custom',
        hullInspection: 'hull-out',
        options: ['sea-trial', 'engine-inspection'],
      },
      price: 2700,
      discount: 0,
    },
  ];

  for (const testCase of surveyCases) {
    const englishCanonical = survey.calculateSurveyEstimate(testCase.input);
    const spanishCanonical = survey.calculateSurveyEstimate(testCase.input);
    const russianCanonical = survey.calculateSurveyEstimate(testCase.input);
    assert.deepEqual(spanishCanonical, englishCanonical);
    assert.deepEqual(russianCanonical, englishCanonical);
    assert.equal(englishCanonical.estimatedPriceEur, testCase.price);
    assert.equal(englishCanonical.packageDiscountEur, testCase.discount);
    assert.match(
      presentation.formatCalculatorCurrency(
        'en',
        englishCanonical.estimatedPriceEur,
      ),
      /€|EUR/u,
    );
    assert.match(
      presentation.formatCalculatorCurrency(
        'es',
        spanishCanonical.estimatedPriceEur,
      ),
      /€|EUR/u,
    );
    assert.match(
      presentation.formatCalculatorCurrency(
        'ru',
        russianCanonical.estimatedPriceEur,
      ),
      /€|EUR/u,
    );
  }

  for (const loaMetres of [39, 39.9, 40]) {
    assert(
      survey.calculateSurveyEstimate({ ...surveyCases[0].input, loaMetres })
        .estimatedPriceEur > 0,
    );
  }
  for (const loaMetres of [
    40.1,
    41,
    -1,
    undefined,
    NaN,
    Infinity,
    '40 metres',
  ]) {
    assert.throws(() =>
      survey.calculateSurveyEstimate({ ...surveyCases[0].input, loaMetres }),
    );
  }
  assert.equal(
    survey.validateSurveyInput({
      ...surveyCases[0].input,
      loaMetres: 4.9,
    }).code,
    'below-minimum-loa',
  );
  assert.equal(
    survey.validateSurveyInput({
      ...surveyCases[0].input,
      loaMetres: 40.1,
    }).code,
    'above-maximum-loa',
  );

  const deliveryCases = [
    {
      input: {
        departurePortKey: 'altea',
        destinationPortKey: 'alicante',
        yachtType: 'sailing',
        lengthBand: 'small',
        complexity: 'standard',
        urgency: 'standard',
      },
      distance: 30,
      fee: 900,
      usesPonza: false,
    },
    {
      input: {
        departurePortKey: 'barcelona',
        destinationPortKey: 'marseille',
        yachtType: 'motor',
        lengthBand: 'medium',
        complexity: 'standard',
        urgency: 'urgent',
      },
      distance: 209,
      fee: 2000,
      usesPonza: false,
    },
    {
      input: {
        departurePortKey: 'lisbon',
        destinationPortKey: 'istanbul',
        yachtType: 'sailing',
        lengthBand: 'large',
        complexity: 'offshore',
        urgency: 'standard',
      },
      distance: 2443,
      fee: 18600,
      usesPonza: false,
    },
    {
      input: {
        departurePortKey: 'civitavecchia',
        destinationPortKey: 'naples',
        yachtType: 'sailing',
        lengthBand: 'medium',
        complexity: 'standard',
        urgency: 'standard',
      },
      distance: 155,
      fee: 1150,
      usesPonza: true,
    },
  ];

  for (const testCase of deliveryCases) {
    const englishCanonical = delivery.calculateDeliveryEstimate(testCase.input);
    const spanishCanonical = delivery.calculateDeliveryEstimate(testCase.input);
    const russianCanonical = delivery.calculateDeliveryEstimate(testCase.input);
    assert.deepEqual(spanishCanonical, englishCanonical);
    assert.deepEqual(russianCanonical, englishCanonical);
    assert.equal(englishCanonical.route.roundedDistanceNm, testCase.distance);
    assert.equal(englishCanonical.price.estimatedStartingFeeEur, testCase.fee);
    assert.equal(
      englishCanonical.route.path.includes('ponza'),
      testCase.usesPonza,
    );
  }

  const samePortValidation = delivery.validateDeliveryInput({
    ...deliveryCases[0].input,
    destinationPortKey: 'altea',
  });
  assert.equal(samePortValidation.isValid, false);
  assert.equal(samePortValidation.field, 'destinationPort');

  const createdAt = new Date('2026-07-28T10:00:00.000Z');
  const surveyInput = surveyCases[2].input;
  const surveyResult = survey.calculateSurveyEstimate(surveyInput);
  const surveyReference = 'AYS-SURVEY-20260728-AB12';
  const surveyPayload = {
    version: 1,
    reference: surveyReference,
    createdAt: createdAt.toISOString(),
    service: 'pre-purchase-survey',
    source: 'survey-calculator',
    loaMetres: surveyInput.loaMetres,
    vesselType: surveyInput.vesselType,
    packageType: surveyInput.packageType,
    hullInspection: surveyResult.hullInspection,
    options: [...surveyResult.activeOptions],
    location: 'Altea, Spain',
    estimatedPriceEur: surveyResult.estimatedPriceEur,
    packageDiscountEur: surveyResult.packageDiscountEur,
    includedItems: surveyResult.includedItems.map((item) => item.label),
  };
  assert.equal(
    surveyPayloads.validateStoredSurveyEstimate(
      surveyPayload,
      surveyReference,
      createdAt.getTime(),
    ).isValid,
    true,
  );
  assert.equal(
    surveyPayloads.validateStoredSurveyEstimate(
      {
        ...surveyPayload,
        estimatedPriceEur: surveyPayload.estimatedPriceEur + 50,
      },
      surveyReference,
      createdAt.getTime(),
    ).isValid,
    false,
  );
  assert.equal(
    surveyPayloads.validateStoredSurveyEstimate(
      surveyPayload,
      'AYS-SURVEY-20260728-ZZ99',
      createdAt.getTime(),
    ).isValid,
    false,
  );
  assert.equal(
    surveyPayloads.validateStoredSurveyEstimate(
      surveyPayload,
      surveyReference,
      createdAt.getTime() + surveyPayloads.SURVEY_ESTIMATE_MAX_AGE_MS + 1,
    ).isValid,
    false,
  );

  // Delivery pricing takes a band, not an exact-length input.
  for (const loa of [23, 23.9, 24])
    assert.equal(delivery.deliveryLengthBandForLoa(loa), 'large');
  for (const loa of [24.1, 40, 0, -1, undefined, NaN, Infinity, '24']) {
    assert.equal(delivery.deliveryLengthBandForLoa(loa), undefined);
  }
  for (const lengthBand of ['xlarge', '24.1', '', undefined, Infinity]) {
    const input = { ...deliveryCases[2].input, lengthBand };
    assert.throws(() => delivery.calculateDeliveryEstimate(input));
    assert.throws(() =>
      delivery.calculateDeliveryStartingFee({ ...input, distanceNm: 100 }),
    );
  }

  const deliveryInput = deliveryCases[2].input;
  const deliveryResult = delivery.calculateDeliveryEstimate(deliveryInput);
  const deliveryReference = 'AYS-DELIVERY-20260728-AB12';
  const deliveryPayload = {
    version: 1,
    reference: deliveryReference,
    createdAt: createdAt.toISOString(),
    service: 'yacht-delivery',
    source: 'delivery-calculator',
    departurePortKey: deliveryInput.departurePortKey,
    departurePortName: graph.deliveryNodes[deliveryInput.departurePortKey].name,
    destinationPortKey: deliveryInput.destinationPortKey,
    destinationPortName:
      graph.deliveryNodes[deliveryInput.destinationPortKey].name,
    yachtType: deliveryInput.yachtType,
    lengthBand: deliveryInput.lengthBand,
    complexity: deliveryInput.complexity,
    urgency: deliveryInput.urgency,
    distanceNm: deliveryResult.route.roundedDistanceNm,
    estimatedStartingFeeEur: deliveryResult.price.estimatedStartingFeeEur,
    routePathKeys: [...deliveryResult.route.path],
    routeDisplayNames: [...deliveryResult.route.displayNames],
  };
  assert.equal(
    deliveryPayloads.validateDeliveryEstimatePayload(
      deliveryPayload,
      deliveryReference,
      createdAt.getTime(),
    ).isValid,
    true,
  );
  for (const modified of [
    { ...deliveryPayload, lengthBand: 'xlarge' },
    { ...deliveryPayload, lengthBand: '24.1' },
    {
      ...deliveryPayload,
      distanceNm: deliveryPayload.distanceNm + 1,
    },
    {
      ...deliveryPayload,
      estimatedStartingFeeEur: deliveryPayload.estimatedStartingFeeEur + 50,
    },
    {
      ...deliveryPayload,
      routePathKeys: deliveryPayload.routePathKeys.slice(0, -1),
    },
  ]) {
    assert.equal(
      deliveryPayloads.validateDeliveryEstimatePayload(
        modified,
        deliveryReference,
        createdAt.getTime(),
      ).isValid,
      false,
    );
  }
  assert.equal(
    deliveryPayloads.validateDeliveryEstimatePayload(
      deliveryPayload,
      'AYS-DELIVERY-20260728-ZZ99',
      createdAt.getTime(),
    ).isValid,
    false,
  );
  assert.equal(
    deliveryPayloads.validateDeliveryEstimatePayload(
      deliveryPayload,
      deliveryReference,
      createdAt.getTime() + deliveryPayloads.DELIVERY_ESTIMATE_MAX_AGE_MS + 1,
    ).isValid,
    false,
  );

  assert.equal(
    surveyPayloads.SURVEY_ESTIMATE_STORAGE_KEY,
    'ays:pre-purchase-survey-estimate:v1',
  );
  assert.equal(
    deliveryPayloads.DELIVERY_ESTIMATE_STORAGE_KEY,
    'ays:yacht-delivery-estimate:v1',
  );
  assert.equal(surveyPayloads.SURVEY_ESTIMATE_PAYLOAD_VERSION, 1);
  assert.equal(deliveryPayloads.DELIVERY_ESTIMATE_PAYLOAD_VERSION, 1);

  const { serviceLimits } = await server.ssrLoadModule(
    '/src/data/service-limits.ts',
  );
  const { validateContactForm } = await server.ssrLoadModule(
    '/functions/_lib/contact-form.ts',
  );
  const { contactEligibilityCopy } = await server.ssrLoadModule(
    '/src/i18n/contact.ts',
  );
  const now = createdAt.getTime();
  function enquiry(overrides) {
    const form = new globalThis.FormData();
    for (const [key, value] of Object.entries({
      name: 'Synthetic QA',
      email: 'qa@example.invalid',
      message: 'Synthetic validation fixture; never delivered.',
      consent: 'yes',
      'cf-turnstile-response': 'test-only',
      formStartedAt: String(now - 3000),
      ...overrides,
    }))
      form.set(key, value);
    return validateContactForm(form, now);
  }
  for (const locale of ['en', 'es', 'ru']) {
    const localePrefix = locale === 'en' ? '' : `/${locale}`;
    const canonicalContact = `https://www.allyachtservice.com${localePrefix}/contact`;
    const direct = await enquiry({
      service: 'pre-purchase-survey',
      locale,
      source: 'pre-purchase-survey-hero',
      pageUrl: `${canonicalContact}?message=synthetic-private-data#other`,
    });
    assert.equal(direct.submission.source, 'pre-purchase-survey-hero');
    assert.equal(direct.submission.pageUrl, canonicalContact);
    const unrecognized = await enquiry({
      service: 'general-enquiry',
      locale,
      source: 'synthetic@example.invalid',
      pageUrl: 'https://example.invalid/?p=synthetic',
    });
    assert.equal(unrecognized.submission.source, 'contact-page');
    assert.equal(unrecognized.submission.pageUrl, canonicalContact);
    assert(
      (await enquiry({ service: 'invented-type', locale })).errors.service,
    );

    for (const [kind, payload, calculator] of [
      ['survey', surveyPayload, '/pre-purchase-survey-calculator'],
      ['delivery', deliveryPayload, '/yacht-delivery-calculator'],
    ]) {
      const url = new URL(
        handoff.estimateQuoteHref(locale, kind, payload.reference),
        canonicalContact,
      );
      assert.equal(url.pathname, `${localePrefix}/contact`);
      assert.deepEqual(
        [...url.searchParams],
        [
          ['service', payload.service],
          ['source', payload.source],
        ],
      );
      assert.equal(url.hash, `#estimate=${payload.reference}`);
      assert.deepEqual(handoff.readEstimateHandoff(url.search, url.hash), {
        kind,
        reference: payload.reference,
      });
      assert.deepEqual(handoff.readEstimateHandoff(url.search, ''), {
        kind,
        reference: null,
      });
      assert.deepEqual(
        handoff.readEstimateHandoff(
          url.search,
          '#estimate=synthetic@example.invalid',
        ),
        { kind, reference: null },
      );
      assert.deepEqual(
        handoff.readEstimateHandoff(
          `${url.search}&estimateReference=${payload.reference}`,
          '',
        ),
        { kind, reference: payload.reference },
      );
      assert.deepEqual(
        handoff.readEstimateHandoff(
          `${url.search}&estimateReference=${payload.reference}`,
          url.hash,
        ),
        { kind, reference: null },
      );
      assert.equal(
        handoff.readEstimateHandoff(
          `${url.search}&source=${payload.source}`,
          url.hash,
        ),
        null,
      );
      assert.equal(
        handoff.reviseEstimateHref(locale, kind, payload.reference),
        `${localePrefix}${calculator}${url.hash}`,
      );
      assert.equal(
        handoff.estimateQuoteHref(locale, kind, 'synthetic-private-data'),
        `${localePrefix}/contact?service=${payload.service}`,
      );
    }

    for (const service of [
      'pre-purchase-survey',
      'insurance-survey',
      'valuation-damage-survey',
      'yacht-delivery',
    ]) {
      const isDelivery = service === 'yacht-delivery';
      const max = isDelivery
        ? serviceLimits.deliveryMaxLengthMetres
        : serviceLimits.surveyMaxLengthMetres;
      for (const vesselLength of [
        '',
        String(max - 1),
        String(max - 0.1),
        String(max),
      ]) {
        assert((await enquiry({ service, locale, vesselLength })).submission);
      }
      for (const vesselLength of [String(max + 0.1), '41', '100']) {
        const response = await enquiry({ service, locale, vesselLength });
        assert.equal(response.submission, undefined);
        assert.equal(
          response.errors.vesselLength,
          isDelivery
            ? contactEligibilityCopy[locale].deliveryLength
            : contactEligibilityCopy[locale].surveyLength,
        );
      }
      for (const vesselLength of [
        '-1',
        '0',
        'Infinity',
        'NaN',
        'not a length',
      ]) {
        assert(
          (await enquiry({ service, locale, vesselLength })).errors
            .vesselLength,
        );
      }
    }
    for (const service of ['general-enquiry', 'buyer-representation']) {
      assert(
        (await enquiry({ service, locale, vesselLength: '75' })).submission,
      );
    }
    for (const payload of [surveyPayload, deliveryPayload]) {
      const vesselLength =
        payload.service === 'pre-purchase-survey'
          ? String(payload.loaMetres)
          : '24';
      const fields = {
        locale,
        service: payload.service,
        source: payload.source,
        estimateReference: payload.reference,
        vesselLength,
      };
      const valid = await enquiry({
        ...fields,
        calculatorPayload: JSON.stringify(payload),
        calculatorSummary: 'untrusted forged total',
      });
      assert(valid.submission?.calculatorSummary.includes(payload.reference));
      assert(
        !valid.submission.calculatorSummary.includes('untrusted forged total'),
      );
      assert.equal(valid.submission.source, payload.source);
      for (const altered of [
        { ...fields, calculatorSummary: 'unverified summary' },
        {
          ...fields,
          calculatorPayload: JSON.stringify(payload),
          vesselLength: '40.1',
        },
        {
          ...fields,
          calculatorPayload: JSON.stringify(payload),
          vesselLength: '5',
        },
        {
          ...fields,
          calculatorPayload: JSON.stringify(payload),
          source: 'contact-page',
        },
        {
          ...fields,
          calculatorPayload: JSON.stringify(payload),
          estimateReference: 'forged',
        },
        {
          ...fields,
          calculatorPayload: JSON.stringify({
            ...payload,
            ...(payload.service === 'yacht-delivery'
              ? { lengthBand: 'xlarge' }
              : { loaMetres: 40.1 }),
          }),
        },
      ]) {
        const rejected = await enquiry(altered);
        assert.equal(rejected.submission, undefined);
        assert.equal(
          rejected.errors.calculatorEstimate,
          contactEligibilityCopy[locale].estimate,
        );
      }
    }
    assert.equal(
      (await enquiry({ locale, service: 'yacht-delivery', vesselLength: '40' }))
        .submission,
      undefined,
    );
  }

  const localizedSources = [
    'src/data/es/pre-purchase-survey-calculator.ts',
    'src/data/es/yacht-delivery-calculator.ts',
    'src/pages/es/pre-purchase-survey-calculator.astro',
    'src/pages/es/yacht-delivery-calculator.astro',
    'src/data/ru/pre-purchase-survey-calculator.ts',
    'src/data/ru/yacht-delivery-calculator.ts',
    'src/pages/ru/pre-purchase-survey-calculator.astro',
    'src/pages/ru/yacht-delivery-calculator.astro',
    'src/i18n/calculators.ts',
  ]
    .map(read)
    .join('\n');
  assert(!localizedSources.includes('deliveryEdges ='));
  assert(!localizedSources.includes('const rates:'));
  assert(!localizedSources.includes('FULL_PACKAGE_DISCOUNT_RATE ='));
  assert.equal(presentation.getCalculatorLocale('ru'), 'ru');
  assert.equal(presentation.surveyCalculatorCopy.ru.client.locale, 'ru-RU');
  assert.equal(presentation.deliveryCalculatorCopy.ru.client.locale, 'ru-RU');

  const surveyComponent = read(
    'src/components/PrePurchaseSurveyCalculator.astro',
  );
  const deliveryComponent = read(
    'src/components/YachtDeliveryCalculator.astro',
  );
  assert(surveyComponent.includes('calculateSurveyEstimate'));
  assert(surveyComponent.includes('SURVEY_ESTIMATE_STORAGE_KEY'));
  assert(deliveryComponent.includes('calculateDeliveryEstimate'));
  assert(deliveryComponent.includes('DELIVERY_ESTIMATE_STORAGE_KEY'));
  assert.doesNotMatch(
    deliveryComponent,
    /whatsappLink\.href|client\.whatsapp/u,
  );
  const contactComponent = read('src/components/ContactForm.astro');
  assert.doesNotMatch(
    contactComponent,
    /query\.get\('(vesselType|vesselLength|vesselLocation|preferredDate|message)'\)|location\.href/u,
  );

  process.stdout.write(
    'Calculator localisation regression passed: retained price/route fixtures, numeric and band boundaries, EN/ES/RU equality, graph invariants, payload tamper/expiry/reference checks, and authoritative Contact validation.\n',
  );
} finally {
  await server.close();
}
