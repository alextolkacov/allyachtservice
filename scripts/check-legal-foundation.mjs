import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import process from 'node:process';

const projectRoot = resolve(import.meta.dirname, '..');
const read = (path) => readFileSync(resolve(projectRoot, path), 'utf8');
const failures = [];
const assert = (condition, message) => {
  if (!condition) failures.push(message);
};

const policies = [
  {
    route: '/privacy-policy',
    file: 'dist/privacy-policy.html',
    locale: 'en',
    equivalentRoute: '/es/privacy-policy',
    title: 'Privacy Policy | All Yacht Service',
    description:
      'Learn how All Yacht Service handles personal data submitted through enquiries, attachments, calculators and website security services.',
    h1: 'Privacy Policy',
  },
  {
    route: '/cookie-policy',
    file: 'dist/cookie-policy.html',
    locale: 'en',
    equivalentRoute: '/es/cookie-policy',
    title: 'Cookie and Browser Storage Policy | All Yacht Service',
    description:
      'Learn how All Yacht Service uses browser storage and manages Analytics and Advertising preferences.',
    h1: 'Cookie and Browser Storage Policy',
  },
  {
    route: '/legal-notice',
    file: 'dist/legal-notice.html',
    locale: 'en',
    equivalentRoute: '/es/legal-notice',
    title: 'Legal Notice | All Yacht Service',
    description:
      'Legal and website-operator information for the All Yacht Service website.',
    h1: 'Legal Notice',
  },
  {
    route: '/terms-and-conditions',
    file: 'dist/terms-and-conditions.html',
    locale: 'en',
    equivalentRoute: '/es/terms-and-conditions',
    title: 'Website Terms and Conditions | All Yacht Service',
    description:
      'Terms governing use of the All Yacht Service website, calculators, educational content and external links.',
    h1: 'Website Terms and Conditions',
  },
  {
    route: '/es/privacy-policy',
    file: 'dist/es/privacy-policy.html',
    locale: 'es',
    equivalentRoute: '/privacy-policy',
    title: 'Política de privacidad | All Yacht Service',
    description:
      'Conozca cómo All Yacht Service trata los datos personales enviados mediante consultas, archivos adjuntos, calculadoras y servicios de seguridad del sitio web.',
    h1: 'Política de privacidad',
  },
  {
    route: '/es/cookie-policy',
    file: 'dist/es/cookie-policy.html',
    locale: 'es',
    equivalentRoute: '/cookie-policy',
    title: 'Política de cookies y almacenamiento | All Yacht Service',
    description:
      'Información sobre las cookies, el almacenamiento y las preferencias de analítica y publicidad de All Yacht Service.',
    h1: 'Política de cookies y almacenamiento del navegador',
  },
  {
    route: '/es/legal-notice',
    file: 'dist/es/legal-notice.html',
    locale: 'es',
    equivalentRoute: '/legal-notice',
    title: 'Aviso legal | All Yacht Service',
    description:
      'Información legal y datos del operador del sitio web de All Yacht Service.',
    h1: 'Aviso legal',
  },
  {
    route: '/es/terms-and-conditions',
    file: 'dist/es/terms-and-conditions.html',
    locale: 'es',
    equivalentRoute: '/terms-and-conditions',
    title: 'Términos y condiciones del sitio web | All Yacht Service',
    description:
      'Condiciones aplicables al uso del sitio web, calculadoras, artículos educativos y enlaces externos de All Yacht Service.',
    h1: 'Términos y condiciones del sitio web',
  },
  {
    route: '/ru/privacy-policy',
    file: 'dist/ru/privacy-policy.html',
    locale: 'ru',
    title: 'Политика конфиденциальности | All Yacht Service',
    description:
      'Информация о том, как All Yacht Service обрабатывает персональные данные, полученные через сайт, форму обратной связи и деловую переписку.',
    h1: 'Политика конфиденциальности',
  },
  {
    route: '/ru/cookie-policy',
    file: 'dist/ru/cookie-policy.html',
    locale: 'ru',
    title: 'Политика cookies и хранения данных | All Yacht Service',
    description:
      'Информация о cookies, хранилище браузера и настройках аналитики и рекламы на сайте All Yacht Service.',
    h1: 'Политика использования cookies и хранения данных в браузере',
  },
  {
    route: '/ru/legal-notice',
    file: 'dist/ru/legal-notice.html',
    locale: 'ru',
    title: 'Юридическая информация | All Yacht Service',
    description:
      'Юридическая информация об операторе сайта All Yacht Service, профессиональных услугах, контактах и условиях использования сайта.',
    h1: 'Юридическая информация',
  },
  {
    route: '/ru/terms-and-conditions',
    file: 'dist/ru/terms-and-conditions.html',
    locale: 'ru',
    title: 'Условия использования сайта | All Yacht Service',
    description:
      'Условия использования сайта All Yacht Service, онлайн-калькуляторов, информационных материалов и форм обратной связи.',
    h1: 'Условия использования сайта',
  },
];
const footer = read('src/components/Footer.astro');
const navigation = read('src/data/navigation.ts');
const contactForm = read('src/components/ContactForm.astro');
const cookieConsent = read('src/components/CookieConsent.astro');
const consentStorage = read('src/utils/consent.ts');
const analyticsConfig = read('src/data/analytics.ts');
const contactCopy = read('src/i18n/contact.ts');
const contactValidation = read('functions/_lib/contact-form.ts');
const contactEndpoint = read('functions/api/contact.ts');
const turnstileValidation = read('functions/_lib/turnstile.ts');
const surveyEstimate = read('src/lib/calculators/prePurchaseSurveyEstimate.ts');
const deliveryEstimate = read('src/lib/calculators/yachtDeliveryEstimate.ts');
const legalConfiguration = read('src/data/legal.ts');
const astroConfiguration = read('astro.config.ts');
const spanishPolicySources = [
  'src/pages/es/privacy-policy.astro',
  'src/pages/es/cookie-policy.astro',
  'src/pages/es/legal-notice.astro',
  'src/pages/es/terms-and-conditions.astro',
].map(read);
const russianPolicySources = [
  'src/pages/ru/privacy-policy.astro',
  'src/pages/ru/cookie-policy.astro',
  'src/pages/ru/legal-notice.astro',
  'src/pages/ru/terms-and-conditions.astro',
].map(read);
const russianPolicyDataSources = [
  'src/data/ru/legal/privacy-policy.ts',
  'src/data/ru/legal/cookie-policy.ts',
  'src/data/ru/legal/legal-notice.ts',
  'src/data/ru/legal/terms-and-conditions.ts',
].map(read);
const sourceFiles = [
  'src/components/ContactForm.astro',
  'src/components/SeoHead.astro',
  'src/components/YachtDeliveryCalculator.astro',
  'src/components/PrePurchaseSurveyCalculator.astro',
  'src/layouts/BaseLayout.astro',
  'src/pages/contact.astro',
].map(read);
const sourceCorpus = sourceFiles.join('\n');
const walkAuditedSource = (directory) =>
  readdirSync(directory, { withFileTypes: true })
    .flatMap((entry) => {
      const path = resolve(directory, entry.name);
      if (entry.isDirectory()) return walkAuditedSource(path);
      if (
        entry.isFile() &&
        /\.(?:astro|css|js|mjs|ts)$/u.test(entry.name) &&
        entry.name !== 'types.d.ts'
      ) {
        return readFileSync(path, 'utf8');
      }
      return [];
    })
    .join('\n');
const auditedImplementationCorpus = [
  walkAuditedSource(resolve(projectRoot, 'src')),
  walkAuditedSource(resolve(projectRoot, 'functions')),
].join('\n');
const auditedSourceOutsideConsentAndPolicy = [
  'src/components/CookieConsent.astro',
  'src/utils/consent.ts',
  'src/pages/cookie-policy.astro',
  'src/pages/es/cookie-policy.astro',
  'src/pages/ru/cookie-policy.astro',
].reduce(
  (source, path) => source.replace(read(path), ''),
  auditedImplementationCorpus,
);

for (const route of [
  '/es/privacy-policy',
  '/es/cookie-policy',
  '/es/legal-notice',
  '/es/terms-and-conditions',
  '/ru/privacy-policy',
  '/ru/cookie-policy',
  '/ru/legal-notice',
  '/ru/terms-and-conditions',
]) {
  const locale = route.startsWith('/ru/') ? 'ru' : 'es';
  assert(
    navigation.includes(`${locale}: '${route}'`),
    `Route equivalence is missing ${route}.`,
  );
}

assert(
  contactForm.includes("getRoutePath('privacyPolicy', contactLocale)") &&
    contactForm.includes("getRequiredRoutePath('privacyPolicy', 'en')") &&
    contactCopy.includes('I confirm that I have read the') &&
    contactCopy.includes(
      'and understand how my enquiry information will be handled.',
    ) &&
    contactCopy.includes('Confirmo que he leído la') &&
    contactCopy.includes(
      'y comprendo cómo se tratará la información de mi consulta.',
    ) &&
    contactCopy.includes("privacyLanguageNote: ''"),
  'Contact acknowledgement wording or direct Privacy Policy link has changed.',
);
assert(
  contactValidation.includes(
    'Confirm that you have read the Privacy Policy and understand how your enquiry information will be handled.',
  ),
  'Server-side acknowledgement validation wording is missing.',
);
assert(
  !/(connect\.facebook\.net|clarity\.ms|plausible\.io|segment\.com|googleadservices\.com|doubleclick\.net|AW-\d{5,}|GTM-[A-Z0-9]{5,})/iu.test(
    auditedImplementationCorpus,
  ) &&
    analyticsConfig.includes("'G-3WDX4NP4TW'") &&
    cookieConsent.includes('googletagmanager.com/gtm.js?id=') &&
    !/googletagmanager\.com|google-analytics\.com/iu.test(
      auditedImplementationCorpus.replace(cookieConsent, ''),
    ),
  'Analytics must use only the consent-controlled Google tag.',
);
assert(
  !/\bSet-Cookie\b|\bindexedDB\b|\bnavigator\.serviceWorker\b/iu.test(
    auditedImplementationCorpus,
  ) &&
    !/\bdocument\.cookie\b|\blocalStorage\b/iu.test(
      auditedSourceOutsideConsentAndPolicy,
    ),
  'Browser storage must remain limited to the documented consent component.',
);
assert(
  !/<iframe\b|fonts\.googleapis\.com|use\.typekit\.net|@font-face/iu.test(
    auditedImplementationCorpus,
  ),
  'An external embed or external-font implementation was found; update the storage and consent assessment.',
);
assert(
  !/querySelector(?:All)?\([^)]*data-analytics-event|dataset\.analytics/iu.test(
    auditedImplementationCorpus,
  ),
  'The previously inert analytics data attributes now have runtime handling; update the tracking audit.',
);
assert(
  consentStorage.includes("'ays:analytics-consent:v1'") &&
    consentStorage.includes("'ays:cookie-consent:v2'") &&
    cookieConsent.includes('savedChoice().consent.analytics') &&
    cookieConsent.includes("ad_personalization: 'denied'") &&
    cookieConsent.includes("ad_user_data: 'denied'") &&
    cookieConsent.includes("ad_storage: 'denied'"),
  'Separate consent storage, isolation or legacy migration changed.',
);
assert(
  sourceCorpus.includes('sessionStorage'),
  'Calculator sessionStorage implementation was not found.',
);
assert(
  surveyEstimate.includes("'ays:pre-purchase-survey-estimate:v1'") &&
    surveyEstimate.includes('SURVEY_ESTIMATE_MAX_AGE_MS = 24 * 60 * 60 * 1000'),
  'Survey calculator storage key or 24-hour validation has changed.',
);
assert(
  deliveryEstimate.includes("'ays:yacht-delivery-estimate:v1'") &&
    deliveryEstimate.includes(
      'DELIVERY_ESTIMATE_MAX_AGE_MS = 24 * 60 * 60 * 1000',
    ),
  'Delivery calculator storage key or 24-hour validation has changed.',
);
assert(
  contactForm.includes("readSessionValue('ays:contact-prefill')") &&
    contactForm.includes("removeSessionValue('ays:contact-prefill')") &&
    !/sessionStorage\.setItem\(\s*['"]ays:contact-prefill['"]/u.test(
      auditedImplementationCorpus,
    ),
  'The Contact prefill compatibility key behaviour changed; re-audit the cookie inventory.',
);
assert(
  [
    read('src/pages/cookie-policy.astro'),
    ...spanishPolicySources.slice(1, 2),
    russianPolicySources[1],
  ].every(
    (source) =>
      source.includes('<code>ays:contact-prefill</code>') &&
      source.includes('<code>ays:pre-purchase-survey-estimate:v1</code>') &&
      source.includes('<code>ays:yacht-delivery-estimate:v1</code>'),
  ),
  'One or more localized cookie policies omit a current sessionStorage key.',
);
assert(
  [
    read('src/pages/cookie-policy.astro'),
    ...spanishPolicySources.slice(1, 2),
    russianPolicySources[1],
  ].every(
    (source) =>
      source.includes('<code>ays:cookie-consent:v2</code>') &&
      source.includes('Google Analytics') &&
      source.includes('Google Ads') &&
      !/cf_clearance|configurar preautorizaci|репозиторий|\brepository\b/iu.test(
        source,
      ),
  ),
  'Localized cookie policies must disclose analytics and consent storage.',
);
assert(
  contactValidation.includes('attachmentCount: 3') &&
    contactValidation.includes('attachmentBytes: 2_000_000') &&
    contactValidation.includes('totalAttachmentBytes: 3_000_000') &&
    contactValidation.includes("['application/pdf', ['pdf']]") &&
    contactValidation.includes("['image/webp', ['webp']]"),
  'Contact attachment count, size or type validation has changed.',
);
assert(
  contactForm.includes('class="cf-turnstile"') &&
    contactForm.includes('data-action="contact"') &&
    contactForm.includes('data-theme="light"') &&
    !contactForm.includes('data-appearance=') &&
    !contactForm.includes('data-execution='),
  'Turnstile browser configuration has changed; re-audit the policy wording.',
);
assert(
  contactEndpoint.includes('await verifyTurnstile({') &&
    turnstileValidation.includes(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    ) &&
    turnstileValidation.includes("result.action !== 'contact'"),
  'Turnstile server-side validation contract has changed.',
);
for (const confirmedField of [
  `const legalOperatorName = 'SIA "Šķiperis"'`,
  "operatorType: 'legal-entity'",
  "legalForm: 'SIA'",
  "companyRegistrationNumber: '40003450628'",
  "countryOfRegistration: 'LV'",
  "taxIdRequirement: 'required'",
  "taxId: 'LV40003450628'",
  'finalPolicyOwnerApproved: true',
  "policyOwnerApprovalDate: '2026-12-04'",
  "operatorTransitionEffectiveDate: '2026-12-04'",
  'legalContactAddressConfirmed: true',
  'enquiryRetentionMonths: 12',
  'unsuccessfulQuoteRetentionMonths: 12',
  'externalLegalReviewCompleted: false',
]) {
  assert(
    legalConfiguration.includes(confirmedField),
    `Central confirmed legal field is missing or changed: ${confirmedField}.`,
  );
}
assert(
  astroConfiguration.includes(
    'assertLegalConfigurationForIndexableBuild(process.env.PUBLIC_SITE_INDEXABLE)',
  ) &&
    legalConfiguration.includes("if (siteIndexable !== 'true') return;") &&
    legalConfiguration.includes('getMissingProductionLegalFields(config)') &&
    legalConfiguration.includes('if (!config.taxIdRequirement)') &&
    legalConfiguration.includes('!config.finalPolicyOwnerApproved') &&
    legalConfiguration.includes('!config.policyOwnerApprovalDate') &&
    legalConfiguration.includes('if (!config.operatorTransitionEffectiveDate)'),
  'The indexable-build legal guard is missing or weakened.',
);

const sitemap = ['dist/sitemap-0.xml', 'dist/sitemap-index.xml']
  .map((path) => {
    try {
      return read(path);
    } catch {
      return '';
    }
  })
  .join('\n');

const operator = 'SIA "Šķiperis"';
const registeredOffice =
  'Zaru iela 3, Spilve, Babītes pag., Mārupes nov., LV-2101, Latvia';
const office =
  'Edificio Timonel, Local 73, Puerto Deportivo Luis Campomanes, Marina Greenwich, 03599 Altea, Alicante, Spain';
const visibleText = (html) =>
  html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/giu, '')
    .replace(/<[^>]+>/gu, '')
    .replace(/&(?:quot|#34|#x22);/gu, '"')
    .replace(/\s+/gu, ' ');

for (const policy of policies) {
  const html = read(policy.file);
  const absoluteUrl = `https://www.allyachtservice.com${policy.route}`;
  const englishRoute = policy.route.replace(/^\/(?:es|ru)/u, '');
  const spanishRoute = `/es${englishRoute}`;
  const russianRoute = `/ru${englishRoute}`;
  const h1Count = (html.match(/<h1(?:\s|>)/gu) ?? []).length;
  const ids = [...html.matchAll(/\sid="([^"]+)"/gu)].map((match) => match[1]);
  const duplicateIds = ids.filter((id, index) => ids.indexOf(id) !== index);
  const internalAnchors = [...html.matchAll(/href="#([^"]+)"/gu)].map(
    (match) => match[1],
  );
  const schemaScripts = [
    ...html.matchAll(
      /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gu,
    ),
  ].map((match) => JSON.parse(match[1]));
  const schemaTypes = schemaScripts.flatMap((schema) =>
    Array.isArray(schema)
      ? schema.map((item) => item['@type'])
      : schema['@type'],
  );
  const hreflangs = [
    ...html.matchAll(/<link rel="alternate" hreflang="([^"]+)"/gu),
  ].map((match) => match[1]);
  const openGraphLocale =
    policy.locale === 'es'
      ? 'es_ES'
      : policy.locale === 'ru'
        ? 'ru_RU'
        : 'en_GB';
  const alternateOpenGraphLocales = ['en_GB', 'es_ES', 'ru_RU'].filter(
    (locale) => locale !== openGraphLocale,
  );

  assert(h1Count === 1, `${policy.route} must contain exactly one H1.`);
  const facts =
    html.match(/<dl class="policy-facts">([\s\S]*?)<\/dl>/u)?.[1] ?? '';
  const plainFacts = visibleText(facts);
  assert(
    plainFacts.includes(operator) &&
      plainFacts.includes('40003450628') &&
      plainFacts.includes(registeredOffice) &&
      /href="mailto:info@allyachtservice\.com">info@allyachtservice\.com<\/a>/u.test(
        facts,
      ),
    `${policy.route} must show the exact operator, registration, registered office and mailto in its policy facts.`,
  );
  if (englishRoute === '/legal-notice' || englishRoute === '/privacy-policy') {
    assert(
      plainFacts.includes(office),
      `${policy.route} must distinguish the Altea office.`,
    );
  }
  if (englishRoute === '/legal-notice') {
    const taxLabel = {
      en: 'Tax identification number',
      es: 'Número de identificación fiscal',
      ru: 'Налоговый идентификатор',
    }[policy.locale];
    assert(
      facts.includes('<dd>40003450628</dd>') &&
        new RegExp(`<dt>${taxLabel}</dt>\\s*<dd>LV40003450628</dd>`, 'u').test(
          facts,
        ),
      `${policy.route} must display the tax ID separately from the registration number.`,
    );
    const role = {
      en: 'Chief Operating Officer (COO)',
      es: 'Director de Operaciones (COO)',
      ru: 'Операционный директор (COO)',
    }[policy.locale];
    assert(
      plainFacts.includes(`Aleksandrs Tolkacovs — ${role}, ${operator}`),
      `${policy.route} responsible contact role mismatch.`,
    );
  }
  if (englishRoute === '/privacy-policy' || englishRoute === '/cookie-policy') {
    const label = {
      en: 'Data controller',
      es: 'Responsable del tratamiento',
      ru: 'Контролёр персональных данных',
    }[policy.locale];
    assert(
      plainFacts.includes(label),
      `${policy.route} controller label mismatch.`,
    );
  }
  assert(
    (html.match(/<time datetime="2026-12-07"/gu) ?? []).length === 1,
    `${policy.route} revision date mismatch.`,
  );
  const section = (id) =>
    visibleText(
      html.match(
        new RegExp(`<section id="${id}"[^>]*>([\\s\\S]*?)</section>`, 'u'),
      )?.[1] ?? '',
    );
  const adsDisclosure = {
    en: {
      link: /Google Analytics property is no longer linked to a Google Ads account/u,
      direct: /website does not load a Google Ads/u,
      inactive: /advertising measurement and remarketing are not active/iu,
      consent: /explicit Advertising consent/u,
      activeLink: /property is linked to a Google Ads account/u,
      newChoice:
        /does not activate tracking or authorize future advertising tracking/u,
      inactiveLabel: /Advertising \(inactive\)/u,
    },
    es: {
      link: /propiedad de Google Analytics de All Yacht Service ya no está vinculada a ninguna cuenta de Google Ads/u,
      direct: /sitio no carga ninguna etiqueta (?:de medición )?de Google Ads/u,
      inactive:
        /no tiene activados ni la medición publicitaria ni el remarketing/iu,
      consent: /consentimiento expreso/u,
      activeLink: /Google Analytics está vinculada a una cuenta de Google Ads/u,
      newChoice:
        /no activa el seguimiento ni autoriza el seguimiento publicitario futuro/u,
      inactiveLabel: /Publicidad \(inactiva\)/u,
    },
    ru: {
      link: /ресурс Google Analytics компании All Yacht Service больше не связан ни с одним аккаунтом Google Ads/iu,
      direct: /[Сс]айт не загружает тег (?:измерения )?Google Ads/u,
      inactive:
        /Измерение эффективности рекламы и ремаркетинг на сайте не используются/iu,
      consent: /явное согласие на рекламу/u,
      activeLink: /ресурс Google Analytics связан с аккаунтом Google Ads/iu,
      newChoice:
        /не включает отслеживание и не даёт разрешения на рекламное отслеживание в будущем/u,
      inactiveLabel: /Реклама \(отключена\)/u,
    },
  }[policy.locale];
  if (englishRoute === '/privacy-policy' || englishRoute === '/cookie-policy') {
    const adsSection = section(
      englishRoute === '/privacy-policy' ? 'recipients' : 'analytics-marketing',
    );
    assert(
      [
        adsDisclosure.link,
        adsDisclosure.direct,
        adsDisclosure.inactive,
        adsDisclosure.consent,
      ].every((pattern) => pattern.test(adsSection)) &&
        !adsDisclosure.activeLink.test(visibleText(html)),
      `${policy.route} must disclose the removed Ads link, inactive measurement and remarketing, and future consent.`,
    );
  }
  if (englishRoute === '/cookie-policy') {
    assert(
      adsDisclosure.newChoice.test(section('analytics-marketing')) &&
        adsDisclosure.inactiveLabel.test(visibleText(html)) &&
        section('technologies').includes('Google Analytics') &&
        !/Google Ads|_gcl_au/u.test(section('technologies')),
      `${policy.route} must explain the inactive preference without listing Ads as active storage or reusing the choice.`,
    );
  }
  if (englishRoute === '/privacy-policy') {
    const retention = section('retention');
    const approvedRetention = {
      en: /five years from the date the final survey report is issued to the client or, where no report is issued, from the date the assignment is formally closed, unless longer retention is required by applicable law or necessary for the establishment, exercise or defence of legal claims\./u,
      es: /cinco años desde la fecha en que se emite al cliente el informe definitivo de inspección o, si no se emite ningún informe, desde la fecha de cierre formal del encargo, salvo que la legislación aplicable exija un plazo superior o que la conservación durante más tiempo sea necesaria para la formulación, el ejercicio o la defensa de reclamaciones\./u,
      ru: /пять лет с даты выдачи клиенту окончательного сюрвейерского отчёта, а если отчёт не выдаётся — с даты официального закрытия задания\. Более длительное хранение допускается, если этого требует применимое законодательство или если это необходимо для предъявления, осуществления либо защиты правовых требований\./u,
    }[policy.locale];
    assert(
      approvedRetention.test(retention),
      `${policy.route} must state the approved retention start dates and exceptions.`,
    );
    assert(
      (retention.match(/12 (?:months|meses|месяцев)/gu) ?? []).length === 3,
      `${policy.route} must preserve the separate twelve-month retention periods.`,
    );
  }
  if (englishRoute === '/terms-and-conditions') {
    assert(
      /Premium Yachts Spain/u.test(section('brokerage')) &&
        /\bCOO\b/u.test(section('brokerage')),
      `${policy.route} lost the Premium Yachts Spain disclosure.`,
    );
  }
  if (
    englishRoute === '/terms-and-conditions' ||
    englishRoute === '/legal-notice'
  ) {
    assert(
      !/yacht listings|brokerage listings|anuncios de yates|anuncios externos|объявлени.{0,30}продаже яхт/iu.test(
        section(englishRoute === '/legal-notice' ? 'purpose' : 'brokerage'),
      ),
      `${policy.route} has outdated listing wording.`,
    );
  }
  assert(
    !/\brepository\b|\brepositorio\b|репозиторий|must be confirmed in the Cloudflare dashboard/iu.test(
      visibleText(html),
    ),
    `${policy.route} shows internal implementation notes.`,
  );
  assert(
    html.includes(`<html lang="${policy.locale}">`) &&
      html.includes(`<h1>${policy.h1}</h1>`),
    `${policy.route} has an incorrect document language or H1.`,
  );
  assert(
    duplicateIds.length === 0,
    `${policy.route} contains duplicate IDs: ${[...new Set(duplicateIds)].join(', ')}.`,
  );
  assert(
    internalAnchors.every((anchor) => ids.includes(anchor)),
    `${policy.route} contains a broken same-page anchor.`,
  );
  assert(
    html.includes(`<title>${policy.title}</title>`),
    `${policy.route} has an incorrect title.`,
  );
  assert(
    html.includes(`<meta name="description" content="${policy.description}">`),
    `${policy.route} has an incorrect meta description.`,
  );
  assert(
    html.includes(`<link rel="canonical" href="${absoluteUrl}">`),
    `${policy.route} has an incorrect canonical.`,
  );
  assert(
    html.includes('<meta name="robots" content="noindex, nofollow">'),
    `${policy.route} preview must be noindex, nofollow.`,
  );
  assert(
    hreflangs.length === 4 &&
      hreflangs.includes('en') &&
      hreflangs.includes('es') &&
      hreflangs.includes('ru') &&
      hreflangs.includes('x-default'),
    `${policy.route} must expose en, es, ru and x-default hreflang.`,
  );
  assert(
    html.includes(
      `<link rel="alternate" hreflang="en" href="https://www.allyachtservice.com${englishRoute}">`,
    ) &&
      html.includes(
        `<link rel="alternate" hreflang="es" href="https://www.allyachtservice.com${spanishRoute}">`,
      ) &&
      html.includes(
        `<link rel="alternate" hreflang="ru" href="https://www.allyachtservice.com${russianRoute}">`,
      ) &&
      html.includes(
        `<link rel="alternate" hreflang="x-default" href="https://www.allyachtservice.com${englishRoute}">`,
      ),
    `${policy.route} has incorrect legal-policy hreflang URLs.`,
  );
  assert(
    html.includes(`<meta property="og:locale" content="${openGraphLocale}">`) &&
      alternateOpenGraphLocales.every((locale) =>
        html.includes(
          `<meta property="og:locale:alternate" content="${locale}">`,
        ),
      ),
    `${policy.route} has incorrect Open Graph locale metadata.`,
  );
  assert(
    schemaTypes.includes('WebPage') &&
      schemaTypes.includes('BreadcrumbList') &&
      schemaTypes.includes('ProfessionalService'),
    `${policy.route} is missing required structured data.`,
  );
  assert(
    schemaScripts.some(
      (schema) =>
        schema['@type'] === 'WebPage' &&
        schema['@id'] === `${absoluteUrl}#page` &&
        schema.inLanguage === policy.locale,
    ) &&
      JSON.stringify(schemaScripts).includes(
        'https://www.allyachtservice.com/#business',
      ),
    `${policy.route} has incomplete or unstable WebPage structured data.`,
  );
  assert(
    schemaScripts.some(
      (schema) =>
        schema['@type'] === 'BreadcrumbList' &&
        schema.itemListElement?.[0]?.name ===
          (policy.locale === 'es'
            ? 'Inicio'
            : policy.locale === 'ru'
              ? 'Главная'
              : 'Home') &&
        schema.itemListElement?.[1]?.name === policy.h1,
    ),
    `${policy.route} has incorrect localized BreadcrumbList data.`,
  );
  assert(
    !schemaTypes.some((type) =>
      [
        'LegalService',
        'Product',
        'Offer',
        'FAQPage',
        'Review',
        'AggregateRating',
        'TermsOfService',
        'PrivacyPolicy',
      ].includes(type),
    ),
    `${policy.route} contains unsupported structured data.`,
  );
  assert(
    !/\b(null|undefined|company name here)\b/iu.test(
      html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/giu, ''),
    ),
    `${policy.route} renders an unresolved placeholder value.`,
  );
  assert(
    !/(draft legal information|borrador de información jurídica|черновая версия юридической информации|awaiting confirmation|pendiente de confirmación|ожидает подтверждения)/iu.test(
      html,
    ),
    `${policy.route} renders a draft or unresolved-policy warning.`,
  );
  assert(
    !/(spanish limited company|incorporated company|vat registered|professionally insured|fully gdpr compliant|certified gdpr compliant|all data remains in (spain|the eu))/iu.test(
      html,
    ),
    `${policy.route} contains a prohibited unsupported claim.`,
  );
  assert(
    !/((we|all yacht service) guarantees? absolute security|is absolutely secure)/iu.test(
      html,
    ),
    `${policy.route} contains an absolute-security guarantee.`,
  );
  assert(
    sitemap.includes(`<loc>${absoluteUrl}</loc>`),
    `Sitemap is missing ${policy.route}.`,
  );

  if (policy.locale === 'es' || policy.locale === 'ru') {
    for (const englishLabel of [
      'Last reviewed',
      'On this page',
      'Draft legal information',
      'Questions about this information',
      'Related legal information',
      'Return to top',
      'Opens in a new tab',
      'Privacy Policy',
      'Cookie Policy',
      'Legal Notice',
      'Terms and Conditions',
      'Data controller',
      'Your rights',
      'Contact us',
      'Related policies',
    ]) {
      assert(
        !html.includes(englishLabel),
        `${policy.route} contains untranslated interface text: ${englishLabel}.`,
      );
    }
  }
}

const englishContact = read('dist/contact.html');
const spanishContact = read('dist/es/contact.html');
const russianContact = read('dist/ru/contact.html');
assert(
  englishContact.includes('href="/privacy-policy"') &&
    !englishContact.includes('href="/es/privacy-policy"'),
  'English Contact must continue using the English Privacy Policy.',
);
assert(
  spanishContact.includes('href="/es/privacy-policy"') &&
    !spanishContact.includes('Disponible actualmente en inglés'),
  'Spanish Contact must use the Spanish Privacy Policy without an English fallback note.',
);
assert(
  russianContact.includes('href="/ru/privacy-policy"') &&
    !russianContact.includes('href="/privacy-policy"') &&
    !russianContact.includes('В настоящее время доступна на английском языке.'),
  'Russian Contact must use the Russian Privacy Policy without an English fallback note.',
);
assert(
  footer.includes("'privacyPolicy'") &&
    footer.includes("'cookiePolicy'") &&
    footer.includes("'legalNotice'") &&
    footer.includes("'termsAndConditions'") &&
    footer.includes(
      "href={getRequiredRoutePath('privacyPolicy', currentLocale)}",
    ) &&
    footer.includes(
      "href={getRequiredRoutePath('termsAndConditions', currentLocale)}",
    ),
  'The shared footer no longer resolves all policy route IDs.',
);
for (const policy of policies.filter(({ locale }) => locale !== 'en')) {
  const html = read(policy.file);
  const prefix = policy.locale === 'ru' ? '/ru' : '/es';
  for (const route of [
    `${prefix}/privacy-policy`,
    `${prefix}/cookie-policy`,
    `${prefix}/legal-notice`,
    `${prefix}/terms-and-conditions`,
  ]) {
    assert(
      html.includes(`href="${route}"`) || route === policy.route,
      `${policy.route} footer or related navigation is missing ${route}.`,
    );
  }
}
assert(
  spanishPolicySources.every(
    (source) =>
      source.includes('locale="es"') && source.includes('<PolicyPartyDetails'),
  ),
  'Spanish policies do not reuse the shared locale-aware layout and central legal configuration.',
);
assert(
  russianPolicySources.every(
    (source) =>
      source.includes('locale="ru"') && source.includes('<PolicyPartyDetails'),
  ) &&
    !russianPolicyDataSources.some((source) =>
      /\b(?:legalOperatorName|operatorType|legalForm|taxId|registeredAddress|companyRegistrationNumber|countryOfRegistration|enquiryRetentionMonths|applicableLawText|finalPolicyOwnerApproved)\s*:/u.test(
        source,
      ),
    ),
  'Russian policies must reuse the shared layout and central legal facts without locale-specific factual values.',
);
assert(
  !spanishPolicySources.some((source) =>
    /(es una sociedad limitada|número de iva:\s*\S|número de identificación fiscal confirmado|dispone de seguro de responsabilidad profesional|se somete a la jurisdicción exclusiva)/iu.test(
      source,
    ),
  ),
  'A Spanish policy contains an invented company, tax, insurance or jurisdiction claim.',
);
assert(
  !russianPolicySources.some((source) =>
    /(номер ндс:\s*\S|инн:\s*\S|страховани[ея] профессиональной ответственности имеется|исключительн\w+ юрисдикци\w+ испанск\w+ суд)/iu.test(
      source,
    ),
  ),
  'A Russian policy contains an invented company, tax, insurance or jurisdiction claim.',
);

if (failures.length > 0) {
  process.stderr.write('Legal foundation validation failed:\n');
  for (const failure of failures) process.stderr.write(`- ${failure}\n`);
  process.exitCode = 1;
} else {
  process.stdout.write(
    `Legal foundation validation passed for ${policies.length} policy routes.\n`,
  );
}
