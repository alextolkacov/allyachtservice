import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { relative, resolve } from 'node:path';
import process from 'node:process';

const projectRoot = resolve(import.meta.dirname, '..');
const read = (path) => readFileSync(resolve(projectRoot, path), 'utf8');
const failures = [];
const assert = (condition, message) => {
  if (!condition) failures.push(message);
};

const walkHtml = (directory) =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(directory, entry.name);

    if (entry.isDirectory()) return walkHtml(path);
    return entry.isFile() && entry.name.endsWith('.html') ? [path] : [];
  });

const getHreflangs = (html) =>
  [
    ...html.matchAll(
      /<link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]+)"/gu,
    ),
  ].map((match) => ({ hreflang: match[1], href: match[2] }));

const getOpenGraphLocale = (html) =>
  html.match(/<meta\s+property="og:locale"\s+content="([^"]+)"/u)?.[1];

const getOpenGraphAlternates = (html) =>
  [
    ...html.matchAll(
      /<meta\s+property="og:locale:alternate"\s+content="([^"]+)"/gu,
    ),
  ].map((match) => match[1]);

const getSchemas = (html, pageName) => {
  const schemas = [];

  for (const match of html.matchAll(
    /<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gu,
  )) {
    try {
      const parsed = JSON.parse(match[1]);
      schemas.push(...(Array.isArray(parsed) ? parsed : [parsed]));
    } catch (error) {
      failures.push(`${pageName} contains invalid JSON-LD: ${error.message}`);
    }
  }

  return schemas;
};

const getLinkTexts = (fragment) =>
  [...fragment.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gu)].map((match) =>
    match[1]
      .replace(/<[^>]+>/gu, '')
      .replace(/&amp;/gu, '&')
      .replace(/\s+/gu, ' ')
      .trim(),
  );

const visibleText = (html) =>
  html
    .replace(/<script\b[\s\S]*?<\/script>/giu, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/giu, ' ')
    .replace(/<[^>]+>/gu, ' ')
    .replace(/&(?:amp|#38);/gu, '&')
    .replace(/&(?:nbsp|#160);/gu, ' ')
    .replace(/\s+/gu, ' ')
    .trim();

const assertSameValues = (actual, expected, message) => {
  assert(
    actual.length === expected.length &&
      expected.every((value) => actual.includes(value)),
    `${message} Expected ${expected.join(', ')}; received ${actual.join(', ')}.`,
  );
};

const assertHreflangs = (html, expected, pageName) => {
  const actual = getHreflangs(html);
  const actualCodes = actual.map(({ hreflang }) => hreflang);

  assertSameValues(
    actualCodes,
    Object.keys(expected),
    `${pageName} has incorrect hreflang codes.`,
  );

  for (const [hreflang, href] of Object.entries(expected)) {
    assert(
      actual.some(
        (alternate) =>
          alternate.hreflang === hreflang && alternate.href === href,
      ),
      `${pageName} has an incorrect ${hreflang} hreflang URL.`,
    );
  }
};

const assertOpenGraphLocales = (
  html,
  primary,
  expectedAlternates,
  pageName,
) => {
  assert(
    getOpenGraphLocale(html) === primary,
    `${pageName} has an incorrect primary Open Graph locale.`,
  );
  assertSameValues(
    getOpenGraphAlternates(html),
    expectedAlternates,
    `${pageName} has incorrect alternate Open Graph locales.`,
  );
};

const absolute = (pathname) =>
  `https://www.allyachtservice.com${pathname === '/' ? '/' : pathname}`;
const routeToFile = (pathname) => {
  if (pathname === '/') return 'index.html';
  return `${pathname.slice(1)}.html`;
};

const localeSource = read('src/data/languages.ts');
const navigationSource = read('src/data/navigation.ts');
const astroConfig = read('astro.config.ts');
const footerSource = read('src/i18n/footer.ts');
const uiSource = read('src/i18n/ui.ts');
const headerSource = read('src/components/Header.astro');
const globalStyles = read('src/styles/global.css');
const centralLocaleSources = [
  localeSource,
  navigationSource,
  astroConfig,
  footerSource,
  uiSource,
].join('\n');

assert(
  localeSource.includes(
    "export const localeCodes = ['en', 'es', 'ru'] as const;",
  ),
  'The Locale union must contain exactly en, es and ru.',
);
assert(
  !/(?:code|htmlLang|hreflang):\s*['"](?:fr|it|gr|el)['"]/u.test(
    centralLocaleSources,
  ),
  'A removed French, Italian or Greek locale remains in central configuration.',
);
assert(
  !/(?:^|\s)(?:fr|it|gr|el):\s*['"]/mu.test(centralLocaleSources),
  'A removed French, Italian or Greek locale key remains in central configuration.',
);
assert(
  !/['"]\/(?:fr|it|gr)(?:\/|['"])/u.test(centralLocaleSources),
  'A removed French, Italian or Greek route remains in central configuration.',
);
assert(
  /<details\s+class="desktop-services-item"\s+data-services-menu>/u.test(
    headerSource,
  ) &&
    /<summary[\s\S]*?class="desktop-navigation-link desktop-services-trigger"[\s\S]*?data-services-trigger/u.test(
      headerSource,
    ) &&
    globalStyles.includes(
      '.desktop-services-item:not([open]) .desktop-services-dropdown',
    ),
  'The desktop Services menu must retain its native clickable disclosure.',
);
assert(
  !/dropdown\.addEventListener\(\s*['"]click['"]/u.test(headerSource),
  'The desktop Services menu must not intercept native link clicks.',
);

for (const locale of ['fr', 'it', 'gr']) {
  assert(
    !existsSync(resolve(projectRoot, `src/pages/${locale}/index.astro`)),
    `src/pages/${locale}/index.astro must not exist.`,
  );
}

if (existsSync(resolve(projectRoot, 'public/_redirects'))) {
  assert(
    !/^\/\*\s+\/index\.html\s+200(?:\s|$)/mu.test(read('public/_redirects')),
    'The SPA fallback rewrite must not be present.',
  );
}

const translatedPages = [
  {
    en: '/pre-purchase-survey',
    es: '/es/pre-purchase-survey',
    ru: '/ru/pre-purchase-survey',
    title: 'Inspección precompra de yates en España | All Yacht Service',
    description:
      'Inspección precompra de embarcaciones en España desde Altea, Alicante. Conozca el estado observado del yate y solicite un presupuesto con alcance acordado.',
    h1: 'Inspección precompra de yates en España',
    pageType: 'WebPage',
    serviceCount: 1,
    serviceCode: 'pre-purchase-survey',
  },
  {
    en: '/insurance-survey',
    es: '/es/insurance-survey',
    ru: '/ru/insurance-survey',
    title: 'Inspección de yates para seguro en España | All Yacht Service',
    description:
      'Inspección del estado de yates para solicitudes y renovaciones de seguro en España, desde Altea, Alicante. Informe sujeto al alcance y requisitos acordados.',
    h1: 'Inspección de yates para seguro en España',
    pageType: 'WebPage',
    serviceCount: 1,
    serviceCode: 'insurance-survey',
  },
  {
    en: '/buyer-representation',
    es: '/es/buyer-representation',
    ru: '/ru/buyer-representation',
    title: 'Representación para compradores de yates | All Yacht Service',
    description:
      'Asistencia técnica al comprador de yates en España desde Altea, Alicante. Comprenda los hallazgos de la inspección y planifique los siguientes pasos.',
    h1: 'Representación independiente para compradores de yates',
    pageType: 'WebPage',
    serviceCount: 1,
    serviceCode: 'buyer-representation',
  },
  {
    en: '/yacht-delivery',
    es: '/es/yacht-delivery',
    ru: '/ru/yacht-delivery',
    title: 'Traslado de yates en España | All Yacht Service',
    description:
      'Traslado de yates por mar en España y el Mediterráneo, con base en Altea. Planificación de ruta y tripulación según el yate. Solicite presupuesto.',
    h1: 'Entrega profesional de yates en España y el Mediterráneo',
    pageType: 'WebPage',
    serviceCount: 1,
    serviceCode: 'yacht-delivery',
  },
  {
    en: '/valuation-damage-survey',
    es: '/es/valuation-damage-survey',
    ru: '/ru/valuation-damage-survey',
    title: 'Valoración y evaluación de daños de yates | All Yacht Service',
    description:
      'Valoración de embarcaciones y evaluación de daños desde Altea, Alicante. Informe técnico según el propósito, el estado observado y el alcance acordado.',
    h1: 'Valoración y evaluación de daños de yates en España',
    pageType: 'WebPage',
    serviceCount: 2,
    serviceCode: 'valuation-damage-survey',
  },
  {
    en: '/about-us',
    es: '/es/about-us',
    ru: '/ru/about-us',
    title: 'Sobre All Yacht Service | Inspector naval de yates',
    description:
      'Conozca a Aleksandrs Tolkacovs, inspector naval independiente y capitán titulado con base en Altea, España.',
    h1: 'Sobre All Yacht Service',
    pageType: 'AboutPage',
    serviceCount: 0,
  },
  {
    en: '/pre-purchase-survey-calculator',
    es: '/es/pre-purchase-survey-calculator',
    ru: '/ru/pre-purchase-survey-calculator',
    title: 'Calculadora de inspección precompra | All Yacht Service',
    description:
      'Calcule una estimación inicial del coste de una inspección precompra de un yate según su eslora, tipo y alcance de inspección.',
    h1: 'Calculadora del coste de una inspección precompra',
    pageType: 'WebPage',
    serviceCount: 0,
    serviceCode: 'pre-purchase-survey',
  },
  {
    en: '/yacht-delivery-calculator',
    es: '/es/yacht-delivery-calculator',
    ru: '/ru/yacht-delivery-calculator',
    title: 'Calculadora de entrega de yates | All Yacht Service',
    description:
      'Calcule una estimación inicial de la distancia marítima y los honorarios profesionales para la entrega de un yate en el Mediterráneo.',
    h1: 'Calculadora de entrega profesional de yates',
    pageType: 'WebPage',
    serviceCount: 0,
    serviceCode: 'yacht-delivery',
  },
];

const spanishSurveyTipsPages = [
  {
    en: '/yacht-survey-tips',
    es: '/es/yacht-survey-tips',
    ru: '/ru/yacht-survey-tips',
    title: 'Consejos para la inspección de yates | All Yacht Service',
    description:
      'Consejos profesionales para compradores y propietarios de yates sobre inspecciones, defectos habituales, mantenimiento y evaluación del estado.',
    h1: 'Consejos para la inspección de yates',
    article: false,
  },
  {
    en: '/yacht-survey-tips/yacht-navigation-light-checks-before-purchase',
    es: '/es/yacht-survey-tips/yacht-navigation-light-checks-before-purchase',
    ru: '/ru/yacht-survey-tips/yacht-navigation-light-checks-before-purchase',
    title: 'Luces de navegación: qué comprobar antes de comprar un yate',
    description:
      'Cómo comprobar las luces de navegación de un yate antes de comprarlo, revisar lentes, fijaciones y cableado y conocer los límites de una prueba en puerto.',
    h1: 'Antes de comprar un yate, compruebe todas las luces de navegación',
    article: true,
    datePublished: '2026-12-08',
    dateModified: '2026-12-08',
    timeRequired: 'PT3M',
    image: '/images/yacht-survey-tips/navigation-lights-survey-tip.png',
    width: 1080,
    height: 1350,
    authorLine: 'Por Aleksandrs Tolkacovs',
  },
  {
    en: '/yacht-survey-tips/yacht-liferaft-checks-before-purchase',
    es: '/es/yacht-survey-tips/yacht-liferaft-checks-before-purchase',
    ru: '/ru/yacht-survey-tips/yacht-liferaft-checks-before-purchase',
    title:
      'Balsa salvavidas: revisión, capacidad y estiba antes de comprar un yate',
    description:
      'La etiqueta no basta. Antes de comprar un yate, compruebe la documentación de la balsa salvavidas, su capacidad, su estiba y cómo se pondría a flote.',
    h1: 'Balsa salvavidas a bordo: qué comprobar antes de comprar un yate',
    article: true,
    datePublished: '2026-12-01',
    dateModified: '2026-12-01',
    timeRequired: 'PT5M',
    image:
      '/images/yacht-survey-tips/yacht-liferaft-checks-before-purchase.png',
    width: 1080,
    height: 1350,
    authorLine: 'Por Aleksandrs Tolkacovs',
  },
  {
    en: '/yacht-survey-tips/yacht-winch-checks-before-purchase',
    es: '/es/yacht-survey-tips/yacht-winch-checks-before-purchase',
    ru: '/ru/yacht-survey-tips/yacht-winch-checks-before-purchase',
    title: 'Winches de un yate usado: funcionamiento, trinquetes y fijación',
    description:
      'Un winche que gira a mano puede necesitar mantenimiento. Sepa qué pedir que se inspeccione y demuestre antes de comprar un velero.',
    h1: 'Revisar los winches antes de comprar un yate: más allá del tambor',
    article: true,
    datePublished: '2026-11-24',
    dateModified: '2026-11-24',
    timeRequired: 'PT5M',
    image: '/images/yacht-survey-tips/yacht-winch-checks-before-purchase.png',
    width: 1080,
    height: 1350,
    authorLine: 'Por Aleksandrs Tolkacovs',
  },
  {
    en: '/yacht-survey-tips/yacht-anchoring-gear-before-purchase',
    es: '/es/yacht-survey-tips/yacht-anchoring-gear-before-purchase',
    ru: '/ru/yacht-survey-tips/yacht-anchoring-gear-before-purchase',
    title: 'Inspección precompra del fondeo: cadena, molinete y caja',
    description:
      'El ancla visible no muestra el estado de toda la cadena, el cabo, las conexiones, el molinete ni la caja de cadenas. Qué revisar antes de comprar un yate.',
    h1: 'Equipo de fondeo antes de comprar un yate: revise todo el sistema',
    article: true,
    datePublished: '2026-11-17',
    dateModified: '2026-11-17',
    timeRequired: 'PT5M',
    image: '/images/yacht-survey-tips/yacht-anchoring-gear-before-purchase.png',
    width: 1080,
    height: 1350,
    authorLine: 'Por Aleksandrs Tolkacovs',
  },
  {
    en: '/yacht-survey-tips/plan-pre-purchase-yacht-sea-trial',
    es: '/es/yacht-survey-tips/plan-pre-purchase-yacht-sea-trial',
    ru: '/ru/yacht-survey-tips/plan-pre-purchase-yacht-sea-trial',
    title: 'Cómo planificar una prueba de mar antes de comprar un yate',
    description:
      'Prepare una prueba de mar precompra útil: acuerde el alcance, el patrón, la ruta, los límites meteorológicos y las observaciones antes de zarpar.',
    h1: 'Planificar una prueba de mar antes de comprar un yate: acuerde las comprobaciones',
    article: true,
    datePublished: '2026-11-10',
    dateModified: '2026-11-10',
    timeRequired: 'PT6M',
    image: '/images/yacht-survey-tips/plan-pre-purchase-yacht-sea-trial.png',
    width: 1080,
    height: 1350,
    authorLine: 'Por Aleksandrs Tolkacovs',
  },
  {
    en: '/yacht-survey-tips/yacht-hatch-portlight-leak-checks',
    es: '/es/yacht-survey-tips/yacht-hatch-portlight-leak-checks',
    ru: '/ru/yacht-survey-tips/yacht-hatch-portlight-leak-checks',
    title: 'Filtraciones en escotillas y portillos antes de comprar un yate',
    description:
      'Qué pueden indicar las manchas, juntas gastadas y reparaciones alrededor de escotillas y portillos, y por qué conviene localizar el origen de la filtración.',
    h1: 'Escotillas y portillos de un yate: siga el recorrido del agua',
    article: true,
    datePublished: '2026-11-03',
    dateModified: '2026-11-03',
    timeRequired: 'PT6M',
    image: '/images/yacht-survey-tips/yacht-hatch-portlight-leak-checks.png',
    width: 1080,
    height: 1350,
    authorLine: 'Por Aleksandrs Tolkacovs',
  },
  {
    en: '/yacht-survey-tips/yacht-generator-checks-before-purchase',
    es: '/es/yacht-survey-tips/yacht-generator-checks-before-purchase',
    ru: '/ru/yacht-survey-tips/yacht-generator-checks-before-purchase',
    title: 'Qué revisar en el generador de un yate usado | All Yacht Service',
    description:
      'Qué preguntar y observar al probar el generador de un yate usado: mantenimiento, refrigeración, escape, fugas y funcionamiento bajo carga.',
    h1: 'Generador de un yate antes de comprarlo: por qué no basta con arrancarlo',
    article: true,
    datePublished: '2026-10-27',
    dateModified: '2026-10-27',
    timeRequired: 'PT6M',
    image:
      '/images/yacht-survey-tips/yacht-generator-checks-before-purchase.png',
    width: 1080,
    height: 1350,
    authorLine: 'Por Aleksandrs Tolkacovs',
  },
  {
    en: '/yacht-survey-tips/propeller-shaft-inspection',
    es: '/es/yacht-survey-tips/propeller-shaft-inspection',
    ru: '/ru/yacht-survey-tips/propeller-shaft-inspection',
    title: 'Inspección de la hélice y el eje antes de comprar un yate',
    description:
      'Aprenda qué revisar en la hélice, el eje, el cojinete y el sello del eje durante la varada y la prueba de mar antes de comprar un yate usado.',
    h1: 'Hélice y eje de un yate: qué revisar antes de comprar',
    article: true,
    datePublished: '2026-10-20',
    dateModified: '2026-10-20',
    timeRequired: 'PT6M',
    image: '/images/yacht-survey-tips/propeller-shaft-inspection.png',
    width: 1080,
    height: 1350,
    authorLine: 'Por Aleksandrs Tolkacovs',
  },
  {
    en: '/yacht-survey-tips/yacht-sail-condition-checks',
    es: '/es/yacht-survey-tips/yacht-sail-condition-checks',
    ru: '/ru/yacht-survey-tips/yacht-sail-condition-checks',
    title: 'Estado de las velas antes de comprar un yate | All Yacht Service',
    description:
      'Aprenda a revisar las velas de un yate antes de comprar: protección UV, costuras, rozaduras, reparaciones, forma y límites de la inspección.',
    h1: 'Estado de las velas de un yate: qué revisar antes de comprar',
    article: true,
    datePublished: '2026-10-13',
    dateModified: '2026-10-13',
    timeRequired: 'PT6M',
    image: '/images/yacht-survey-tips/yacht-sail-condition-checks.png',
    width: 1080,
    height: 1350,
    authorLine: 'Por Aleksandrs Tolkacovs',
  },
  {
    en: '/yacht-survey-tips/keel-to-hull-joint',
    es: '/es/yacht-survey-tips/keel-to-hull-joint',
    ru: '/ru/yacht-survey-tips/keel-to-hull-joint',
    title:
      'Revisión de la unión quilla-casco para compradores | All Yacht Service',
    description:
      'Conozca las señales visibles en la unión quilla-casco de un velero que pueden justificar una investigación más detallada antes de comprar.',
    h1: 'Unión quilla-casco: señales de alerta que debe revisar el comprador de un yate',
    article: true,
    datePublished: '2026-10-06',
    dateModified: '2026-10-06',
    timeRequired: 'PT6M',
    image: '/images/yacht-survey-tips/keel-to-hull-joint.png',
    width: 1080,
    height: 1350,
    authorLine: 'Por Aleksandrs Tolkacovs',
  },
  {
    en: '/yacht-survey-tips/documents-before-yacht-survey',
    es: '/es/yacht-survey-tips/documents-before-yacht-survey',
    ru: '/ru/yacht-survey-tips/documents-before-yacht-survey',
    title: 'Documentos antes de una inspección precompra | All Yacht Service',
    description:
      'Sepa qué documentos y registros de mantenimiento solicitar antes de una inspección precompra, qué datos comparar y cómo apoyan la revisión del yate.',
    h1: 'Antes de una inspección de yates: ¿qué documentos debe solicitar el comprador?',
    article: true,
    datePublished: '2026-09-29',
    dateModified: '2026-09-29',
    timeRequired: 'PT6M',
    image: '/images/yacht-survey-tips/documents-before-yacht-survey.png',
    width: 1080,
    height: 1350,
    authorLine: 'Por Aleksandrs Tolkacovs',
  },
  {
    en: '/yacht-survey-tips/yacht-engine-mounts',
    es: '/es/yacht-survey-tips/yacht-engine-mounts',
    ru: '/ru/yacht-survey-tips/yacht-engine-mounts',
    title: 'Soportes del motor de un yate: qué revisar | All Yacht Service',
    description:
      'Aprenda a reconocer señales visibles de deterioro en los soportes del motor, vibraciones y fijaciones dañadas antes de comprar un yate.',
    h1: 'Soportes del motor de un yate: señales que conviene revisar antes de comprar',
    article: true,
    datePublished: '2026-09-22',
    dateModified: '2026-09-22',
    timeRequired: 'PT5M',
    image: '/images/yacht-survey-tips/yacht-engine-mounts.png',
    width: 1092,
    height: 1440,
    authorLine: 'Por Aleksandrs Tolkacovs',
  },
  {
    en: '/yacht-survey-tips/antifouling-tells-a-story',
    es: '/es/yacht-survey-tips/antifouling-tells-a-story',
    ru: '/ru/yacht-survey-tips/antifouling-tells-a-story',
    title: 'Antiincrustante en yates usados: qué revisar | All Yacht Service',
    description:
      'Sepa qué pueden revelar el antiincrustante desprendido, la incrustación marina, las ampollas y las reparaciones antes de comprar un yate usado.',
    h1: 'El antiincrustante cuenta una historia: qué debe comprobar al comprar un yate usado',
    article: true,
    datePublished: '2026-09-15',
    dateModified: '2026-09-15',
    timeRequired: 'PT6M',
    image: '/images/yacht-survey-tips/antifouling-tells-a-story.png',
    width: 1080,
    height: 1350,
    authorLine: 'Por Aleksandrs Tolkacovs',
  },
  {
    en: '/yacht-survey-tips/check-yacht-bilge',
    es: '/es/yacht-survey-tips/check-yacht-bilge',
    ru: '/ru/yacht-survey-tips/check-yacht-bilge',
    title: 'Qué revisar en la sentina de un yate usado | All Yacht Service',
    description:
      'Sepa qué pueden revelar el agua estancada, los residuos, la corrosión y el estado de la bomba de achique al revisar un yate usado.',
    h1: 'Revise la sentina antes de confiar en el barco: qué debe comprobar un comprador de yate',
    article: true,
    datePublished: '2026-09-08',
    dateModified: '2026-09-08',
    timeRequired: 'PT5M',
    image: '/images/yacht-survey-tips/check-yacht-bilge.png',
    width: 1122,
    height: 1402,
    authorLine: 'Por Aleksandrs Tolkacovs',
  },
  {
    en: '/yacht-survey-tips/standing-rigging-warning-signs',
    es: '/es/yacht-survey-tips/standing-rigging-warning-signs',
    ru: '/ru/yacht-survey-tips/standing-rigging-warning-signs',
    title: 'Señales de alerta en el aparejo fijo | All Yacht Service',
    description:
      'Conozca las señales visibles del aparejo fijo que un comprador puede comprobar y por qué importan la antigüedad, el historial y una inspección especializada.',
    h1: 'No juzgue el aparejo fijo por su brillo: qué debe comprobar un comprador',
    article: true,
    datePublished: '2026-09-01',
    dateModified: '2026-09-01',
    timeRequired: 'PT5M',
    image: '/images/yacht-survey-tips/standing-rigging-warning-signs.png',
    width: 1092,
    height: 1440,
    authorLine: 'Por Aleksandrs Tolkacovs',
  },
  {
    en: '/yacht-survey-tips/check-yacht-steering',
    es: '/es/yacht-survey-tips/check-yacht-steering',
    ru: '/ru/yacht-survey-tips/check-yacht-steering',
    title:
      'Comprobar el gobierno de un yate antes de comprar | All Yacht Service',
    description:
      'Conozca las señales de alerta del sistema de gobierno de un yate y por qué una prueba de mar bien realizada importa antes de comprar.',
    h1: 'Compruebe el sistema de gobierno antes de confiar en él: qué debe observar un comprador',
    article: true,
    datePublished: '2026-08-19',
    dateModified: '2026-08-19',
    timeRequired: 'PT5M',
    image:
      '/images/yacht-survey-tips/check-yacht-steering-before-you-trust-it.png',
    width: 1092,
    height: 1440,
  },
  {
    en: '/yacht-survey-tips/yacht-electrical-corrosion',
    es: '/es/yacht-survey-tips/yacht-electrical-corrosion',
    ru: '/ru/yacht-survey-tips/yacht-electrical-corrosion',
    title: 'Corrosión eléctrica en yates | All Yacht Service',
    description:
      'Conozca las señales visibles de corrosión eléctrica en un yate, por qué importan y qué comprobaciones visuales pueden realizarse con seguridad.',
    h1: 'Corrosión en los sistemas eléctricos del yate: señales para compradores y propietarios',
    article: true,
    datePublished: '2026-08-25',
    dateModified: '2026-08-25',
    timeRequired: 'PT5M',
    image: '/images/yacht-survey-tips/electrical-corrosion-on-yachts.png',
    width: 1122,
    height: 1402,
    authorLine: 'Por Aleksandrs Tolkacovs',
  },
  {
    en: '/yacht-survey-tips/check-yacht-seacocks',
    es: '/es/yacht-survey-tips/check-yacht-seacocks',
    ru: '/ru/yacht-survey-tips/check-yacht-seacocks',
    title:
      'Válvulas de fondo: qué debe comprobar al comprar | All Yacht Service',
    description:
      'Sepa qué comprobar en válvulas de fondo, mangueras y abrazaderas, y por qué la corrosión o las fugas requieren más investigación.',
    h1: 'No ignore las válvulas de fondo: qué debe comprobar un comprador de un yate usado',
    article: true,
    datePublished: '2026-08-05',
    dateModified: '2026-08-05',
    timeRequired: 'PT4M',
    image: '/images/yacht-survey-tips/check-yacht-seacocks-below-waterline.png',
    width: 1092,
    height: 1440,
  },
  {
    en: '/yacht-survey-tips/deck-moisture-soft-spots',
    es: '/es/yacht-survey-tips/deck-moisture-soft-spots',
    ru: '/ru/yacht-survey-tips/deck-moisture-soft-spots',
    title: 'Humedad y zonas blandas en la cubierta | All Yacht Service',
    description:
      'Aprenda por qué aparece humedad en la cubierta de un yate, qué señales debe buscar un comprador y cómo se evalúan durante una inspección precompra.',
    h1: 'Humedad y zonas blandas en la cubierta: qué deben saber los compradores de yates',
    article: true,
    datePublished: '2026-07',
    dateModified: '2026-07-28',
    timeRequired: 'PT5M',
    image: '/images/yacht-survey-tips/deck-moisture-soft-spots.png',
    width: 1122,
    height: 1402,
  },
  {
    en: '/yacht-survey-tips/shiny-hull',
    es: '/es/yacht-survey-tips/shiny-hull',
    ru: '/ru/yacht-survey-tips/shiny-hull',
    title: 'Casco brillante y reparaciones anteriores | All Yacht Service',
    description:
      'Un casco brillante puede hacer menos visibles reparaciones o daños anteriores. Descubra qué debe comprobar un comprador antes de adquirir un yate usado.',
    h1: '¿Se puede confiar en un casco brillante? Qué debe comprobar un comprador de un yate usado',
    article: true,
    datePublished: '2026-07-28',
    dateModified: '2026-07-28',
    timeRequired: 'PT5M',
    image: '/images/yacht-survey-tips/shiny-yacht-hull-hidden-repairs.png',
    width: 1122,
    height: 1402,
  },
];

const spanishYachtsForSalePage = {
  en: '/yachts-for-sale',
  es: '/es/yachts-for-sale',
  ru: '/ru/yachts-for-sale',
  title: 'Yates en venta y asistencia al comprador | All Yacht Service',
  description:
    'Consulte yates en venta a través de Premium Yachts Spain y solicite representación del comprador o una inspección precompra independiente.',
  h1: 'Yates en venta y asistencia independiente al comprador',
};

const spanishLegalPages = [
  {
    en: '/privacy-policy',
    es: '/es/privacy-policy',
    ru: '/ru/privacy-policy',
  },
  {
    en: '/cookie-policy',
    es: '/es/cookie-policy',
    ru: '/ru/cookie-policy',
  },
  {
    en: '/legal-notice',
    es: '/es/legal-notice',
    ru: '/ru/legal-notice',
  },
  {
    en: '/terms-and-conditions',
    es: '/es/terms-and-conditions',
    ru: '/ru/terms-and-conditions',
  },
];

const distDirectory = resolve(projectRoot, 'dist');
assert(
  existsSync(distDirectory),
  'dist is missing. Run the preview-safe production build first.',
);

if (existsSync(distDirectory)) {
  const htmlFiles = walkHtml(distDirectory);
  const builtPages = new Map(
    htmlFiles.map((path) => [
      relative(distDirectory, path),
      readFileSync(path, 'utf8'),
    ]),
  );
  const getBuiltPage = (pathname) =>
    builtPages.get(routeToFile(pathname)) ?? '';

  const requiredRoutes = [
    '/',
    '/es',
    '/ru',
    '/contact',
    '/es/contact',
    '/ru/contact',
    ...translatedPages.flatMap(({ en, es, ru }) => [
      en,
      es,
      ...(ru ? [ru] : []),
    ]),
    ...spanishSurveyTipsPages.flatMap(({ en, es, ru }) => [en, es, ru]),
    spanishYachtsForSalePage.en,
    spanishYachtsForSalePage.es,
    spanishYachtsForSalePage.ru,
    ...spanishLegalPages.flatMap(({ en, es, ru }) => [en, es, ru]),
  ];
  for (const pathname of requiredRoutes) {
    assert(
      builtPages.has(routeToFile(pathname)),
      `dist/${routeToFile(pathname)} is missing.`,
    );
  }

  const forbiddenRoutes = ['/fr', '/it', '/gr'];
  for (const pathname of forbiddenRoutes) {
    assert(
      !builtPages.has(routeToFile(pathname)),
      `An unsupported route generated dist/${routeToFile(pathname)}.`,
    );
  }

  const englishHome = getBuiltPage('/');
  const spanishHome = getBuiltPage('/es');
  const russianHome = getBuiltPage('/ru');
  const englishContact = getBuiltPage('/contact');
  const spanishContact = getBuiltPage('/es/contact');
  const russianContact = getBuiltPage('/ru/contact');
  const homepageAlternates = {
    en: absolute('/'),
    es: absolute('/es'),
    ru: absolute('/ru'),
    'x-default': absolute('/'),
  };
  const contactAlternates = {
    en: absolute('/contact'),
    es: absolute('/es/contact'),
    ru: absolute('/ru/contact'),
    'x-default': absolute('/contact'),
  };

  assertHreflangs(englishHome, homepageAlternates, '/');
  assertHreflangs(spanishHome, homepageAlternates, '/es');
  assertHreflangs(russianHome, homepageAlternates, '/ru');
  assertHreflangs(englishContact, contactAlternates, '/contact');
  assertHreflangs(spanishContact, contactAlternates, '/es/contact');
  assertHreflangs(russianContact, contactAlternates, '/ru/contact');
  assertOpenGraphLocales(englishHome, 'en_GB', ['es_ES', 'ru_RU'], '/');
  assertOpenGraphLocales(spanishHome, 'es_ES', ['en_GB', 'ru_RU'], '/es');
  assertOpenGraphLocales(russianHome, 'ru_RU', ['en_GB', 'es_ES'], '/ru');
  assertOpenGraphLocales(
    englishContact,
    'en_GB',
    ['es_ES', 'ru_RU'],
    '/contact',
  );
  assertOpenGraphLocales(
    spanishContact,
    'es_ES',
    ['en_GB', 'ru_RU'],
    '/es/contact',
  );
  assertOpenGraphLocales(
    russianContact,
    'ru_RU',
    ['en_GB', 'es_ES'],
    '/ru/contact',
  );
  assert(
    spanishHome.includes(
      'Inspecciones precompra para conocer el estado observado del yate y los riesgos de compra, dentro de un alcance acordado',
    ) &&
      spanishHome.includes(
        'Con base en Altea, Alicante. Inspecciones de yates en España y encargos en el Mediterráneo previa coordinación.',
      ) &&
      !spanishHome.includes('Contenido pendiente'),
    'The Spanish homepage hero must contain the completed Spanish copy.',
  );
  for (const requiredSpanishHomeCopy of [
    'Inspector naval independiente en la Costa Blanca, España',
    '¿Por qué elegir All Yacht Service?',
    'Experiencia, precisión y atención personalizada',
    'Con base en Marina Greenwich, Altea. Inspecciones en España y encargos en el Mediterráneo previa coordinación.',
    'href="/es/contact"',
  ]) {
    assert(
      spanishHome.includes(requiredSpanishHomeCopy),
      `/es homepage is missing its translated content: ${requiredSpanishHomeCopy}`,
    );
  }
  for (const unintendedEnglishHomeCopy of [
    'Independent marine expertise',
    'About All Yacht Service',
    'Based at Marina Greenwich in Altea and available throughout Spain and the Mediterranean.',
    'Send an Enquiry',
    'Opening hours',
  ]) {
    assert(
      !spanishHome.includes(unintendedEnglishHomeCopy),
      `/es homepage exposes untranslated English UI: ${unintendedEnglishHomeCopy}`,
    );
  }
  assert(
    spanishHome.includes(
      '<meta property="og:image:alt" content="Velero navegando en el mar">',
    ) &&
      spanishHome.includes(
        '<meta name="twitter:image:alt" content="Velero navegando en el mar">',
      ),
    '/es homepage must use a Spanish social-image description.',
  );
  assert(
    spanishContact.includes(
      '<meta property="og:image:alt" content="Velero en el Mediterráneo, dentro de la zona de servicio de All Yacht Service">',
    ) &&
      spanishContact.includes(
        '<meta name="twitter:image:alt" content="Velero en el Mediterráneo, dentro de la zona de servicio de All Yacht Service">',
      ),
    '/es/contact must use a Spanish social-image description.',
  );
  assert(
    spanishContact.includes('>Fecha preferida<') &&
      !spanishContact.includes('>Fecha preferida para la inspección<'),
    '/es/contact must use a service-neutral preferred-date label.',
  );
  const spanishHomeIds = [...spanishHome.matchAll(/\sid="([^"]+)"/gu)].map(
    (match) => match[1],
  );
  assert(
    new Set(spanishHomeIds).size === spanishHomeIds.length,
    '/es homepage must not contain duplicate IDs.',
  );
  assert(
    spanishHome.includes(
      '<section id="knowledge-resources" class="section services-section" aria-labelledby="knowledge-resources-heading">',
    ),
    '/es homepage knowledge resources must have an independent accessible section label.',
  );

  for (const page of translatedPages) {
    const english = getBuiltPage(page.en);
    const spanish = getBuiltPage(page.es);
    const alternates = {
      en: absolute(page.en),
      es: absolute(page.es),
      ...(page.ru ? { ru: absolute(page.ru) } : {}),
      'x-default': absolute(page.en),
    };

    assertHreflangs(english, alternates, page.en);
    assertHreflangs(spanish, alternates, page.es);
    assertOpenGraphLocales(
      english,
      'en_GB',
      page.ru ? ['es_ES', 'ru_RU'] : ['es_ES'],
      page.en,
    );
    assertOpenGraphLocales(
      spanish,
      'es_ES',
      page.ru ? ['en_GB', 'ru_RU'] : ['en_GB'],
      page.es,
    );
    if (!page.ru) {
      assert(
        !getHreflangs(english).some(({ hreflang }) => hreflang === 'ru') &&
          !getHreflangs(spanish).some(({ hreflang }) => hreflang === 'ru'),
        `${page.en} or ${page.es} exposes a Russian homepage fallback as hreflang.`,
      );
    }
    assert(
      spanish.includes('<html lang="es">'),
      `${page.es} must use html lang="es".`,
    );
    assert(
      (spanish.match(/<h1(?:\s|>)/gu) ?? []).length === 1,
      `${page.es} must contain exactly one H1.`,
    );
    assert(
      spanish.includes(`<h1>${page.h1}</h1>`),
      `${page.es} has an incorrect H1.`,
    );
    assert(
      spanish.includes(`<title>${page.title}</title>`),
      `${page.es} has an incorrect title.`,
    );
    assert(
      spanish.includes(
        `<meta name="description" content="${page.description}">`,
      ),
      `${page.es} has an incorrect description.`,
    );
    assert(
      spanish.includes(`<link rel="canonical" href="${absolute(page.es)}">`) &&
        spanish.includes(
          `<meta property="og:url" content="${absolute(page.es)}">`,
        ),
      `${page.es} canonical or Open Graph URL is incorrect.`,
    );
    assert(
      spanish.includes(`<meta property="og:title" content="${page.title}">`) &&
        spanish.includes(`<meta name="twitter:title" content="${page.title}">`),
      `${page.es} Open Graph or Twitter title is incorrect.`,
    );
    assert(
      spanish.includes('<meta name="robots" content="noindex, nofollow">'),
      `${page.es} preview must be noindex, nofollow.`,
    );

    const schemas = getSchemas(spanish, page.es);
    const pageId = `${absolute(page.es)}#page`;
    assert(
      schemas.some(
        (schema) =>
          schema['@type'] === page.pageType && schema['@id'] === pageId,
      ),
      `${page.es} is missing its ${page.pageType} schema with the stable page ID.`,
    );
    assert(
      schemas.some((schema) => schema['@type'] === 'BreadcrumbList'),
      `${page.es} is missing BreadcrumbList schema.`,
    );
    assert(
      schemas.filter((schema) => schema['@type'] === 'Service').length ===
        page.serviceCount,
      `${page.es} has an incorrect number of Service schemas.`,
    );
    for (const service of schemas.filter(
      (schema) => schema['@type'] === 'Service',
    )) {
      assert(
        service.provider?.['@id'] ===
          'https://www.allyachtservice.com/#business',
        `${page.es} Service schema has an incorrect provider ID.`,
      );
    }
    assert(
      JSON.stringify(schemas).includes(
        'https://www.allyachtservice.com/#business',
      ),
      `${page.es} does not reference the stable business entity.`,
    );

    if (page.serviceCode) {
      assert(
        spanish.includes(`href="/es/contact?service=${page.serviceCode}`),
        `${page.es} does not preserve the canonical Contact service code.`,
      );
    }
  }

  for (const page of spanishSurveyTipsPages) {
    const english = getBuiltPage(page.en);
    const spanish = getBuiltPage(page.es);
    const russian = getBuiltPage(page.ru);
    const alternates = {
      en: absolute(page.en),
      es: absolute(page.es),
      ru: absolute(page.ru),
      'x-default': absolute(page.en),
    };

    assertHreflangs(english, alternates, page.en);
    assertHreflangs(spanish, alternates, page.es);
    assertHreflangs(russian, alternates, page.ru);
    assertOpenGraphLocales(english, 'en_GB', ['es_ES', 'ru_RU'], page.en);
    assertOpenGraphLocales(spanish, 'es_ES', ['en_GB', 'ru_RU'], page.es);
    assertOpenGraphLocales(russian, 'ru_RU', ['en_GB', 'es_ES'], page.ru);
    assert(
      spanish.includes('<html lang="es">'),
      `${page.es} must use html lang="es".`,
    );
    assert(
      (spanish.match(/<h1(?:\s|>)/gu) ?? []).length === 1 &&
        spanish.includes(`<h1>${page.h1}</h1>`),
      `${page.es} must contain its single required H1.`,
    );
    assert(
      spanish.includes(`<title>${page.title}</title>`) &&
        spanish.includes(
          `<meta name="description" content="${page.description}">`,
        ),
      `${page.es} has incorrect Spanish metadata.`,
    );
    assert(
      spanish.includes(`<link rel="canonical" href="${absolute(page.es)}">`) &&
        spanish.includes(
          `<meta property="og:url" content="${absolute(page.es)}">`,
        ) &&
        spanish.includes(
          `<meta property="og:title" content="${page.title}">`,
        ) &&
        spanish.includes(`<meta name="twitter:title" content="${page.title}">`),
      `${page.es} has incorrect canonical or social metadata.`,
    );
    assert(
      spanish.includes('<meta name="robots" content="noindex, nofollow">'),
      `${page.es} preview must be noindex, nofollow.`,
    );

    const schemas = getSchemas(spanish, page.es);
    const pageId = `${absolute(page.es)}#page`;
    assert(
      schemas.some(
        (schema) =>
          schema['@type'] === 'WebPage' &&
          schema['@id'] === pageId &&
          schema.inLanguage === 'es',
      ),
      `${page.es} is missing its Spanish WebPage schema.`,
    );
    assert(
      schemas.some((schema) => schema['@type'] === 'BreadcrumbList'),
      `${page.es} is missing BreadcrumbList schema.`,
    );
    assert(
      JSON.stringify(schemas).includes(
        'https://www.allyachtservice.com/#business',
      ),
      `${page.es} does not reference the stable business entity.`,
    );

    if (page.article) {
      const articleSchema = schemas.find(
        (schema) => schema['@type'] === 'Article',
      );
      assert(
        articleSchema?.['@id'] === `${absolute(page.es)}#article` &&
          articleSchema.inLanguage === 'es' &&
          articleSchema.datePublished === page.datePublished &&
          articleSchema.dateModified === page.dateModified &&
          articleSchema.timeRequired === page.timeRequired &&
          articleSchema.author?.name === 'Aleksandrs Tolkacovs' &&
          articleSchema.author?.['@id'] ===
            'https://www.allyachtservice.com/about-us#aleksandrs-tolkacovs' &&
          articleSchema.publisher?.['@id'] ===
            'https://www.allyachtservice.com/#business',
        `${page.es} has incomplete or unstable Article schema.`,
      );
      assert(
        spanish.includes(`src="${page.image}"`) &&
          spanish.includes(`width="${page.width}"`) &&
          spanish.includes(`height="${page.height}"`),
        `${page.es} does not preserve the complete intrinsic article graphic.`,
      );
      if (page.authorLine) {
        assert(
          visibleText(spanish).includes(page.authorLine),
          `${page.es} has incorrect visible author spacing.`,
        );
      }
    }
  }

  {
    const page = spanishYachtsForSalePage;
    const english = getBuiltPage(page.en);
    const spanish = getBuiltPage(page.es);
    const russian = getBuiltPage(page.ru);
    const alternates = {
      en: absolute(page.en),
      es: absolute(page.es),
      ru: absolute(page.ru),
      'x-default': absolute(page.en),
    };

    assertHreflangs(english, alternates, page.en);
    assertHreflangs(spanish, alternates, page.es);
    assertHreflangs(russian, alternates, page.ru);
    assertOpenGraphLocales(english, 'en_GB', ['es_ES', 'ru_RU'], page.en);
    assertOpenGraphLocales(spanish, 'es_ES', ['en_GB', 'ru_RU'], page.es);
    assertOpenGraphLocales(russian, 'ru_RU', ['en_GB', 'es_ES'], page.ru);
    assert(
      spanish.includes('<html lang="es">') &&
        (spanish.match(/<h1(?:\s|>)/gu) ?? []).length === 1 &&
        spanish.includes(`<h1>${page.h1}</h1>`),
      `${page.es} must use Spanish and contain its single required H1.`,
    );
    assert(
      spanish.includes(`<title>${page.title}</title>`) &&
        spanish.includes(
          `<meta name="description" content="${page.description}">`,
        ) &&
        spanish.includes(
          `<link rel="canonical" href="${absolute(page.es)}">`,
        ) &&
        spanish.includes(
          `<meta property="og:url" content="${absolute(page.es)}">`,
        ),
      `${page.es} has incorrect metadata, canonical or Open Graph URL.`,
    );

    const schemas = getSchemas(spanish, page.es);
    assert(
      schemas.some(
        (schema) =>
          schema['@type'] === 'WebPage' &&
          schema['@id'] === `${absolute(page.es)}#page` &&
          schema.inLanguage === 'es',
      ) &&
        schemas.some((schema) => schema['@type'] === 'BreadcrumbList') &&
        JSON.stringify(schemas).includes(
          'https://www.allyachtservice.com/#business',
        ),
      `${page.es} has incomplete or unstable structured data.`,
    );
    assert(
      !schemas.some((schema) =>
        ['Product', 'Offer', 'ItemList'].includes(schema['@type']),
      ),
      `${page.es} must not expose brokerage inventory or offer schema.`,
    );

    for (const href of [
      '/es/buyer-representation',
      '/es/pre-purchase-survey',
      '/es/pre-purchase-survey-calculator',
      '/es/valuation-damage-survey',
      '/es/yacht-survey-tips',
      '/es/contact?service=buyer-representation',
      '/es/contact?service=pre-purchase-survey',
    ]) {
      assert(
        spanish.includes(`href="${href}"`),
        `${page.es} does not link to ${href}.`,
      );
    }

    for (const href of [
      'https://www.premiumyachts.es/yacht-brokerage',
      'https://www.premiumyachts.es/yacht-brokerage/sailing-boats',
      'https://www.premiumyachts.es/yacht-brokerage/power-boats',
    ]) {
      assert(
        spanish.includes(`href="${href}"`) &&
          spanish.includes('target="_blank"') &&
          spanish.includes('rel="noopener noreferrer"'),
        `${page.es} does not preserve secure external brokerage links.`,
      );
    }
    assert(
      spanish.includes(
        'Aleksandrs Tolkacovs también es Director de Operaciones de Premium Yachts Spain.',
      ) &&
        spanish.includes(
          'El posible comprador mantiene plena libertad para designar a cualquier inspector naval independiente.',
        ),
      `${page.es} is missing the commercial relationship disclosure.`,
    );
  }

  const aboutSchemas = getSchemas(getBuiltPage('/es/about-us'), '/es/about-us');
  assert(
    aboutSchemas.some(
      (schema) =>
        schema['@type'] === 'Person' &&
        schema['@id'] ===
          'https://www.allyachtservice.com/about-us#aleksandrs-tolkacovs',
    ),
    '/es/about-us does not reuse the stable Aleksandrs Person ID.',
  );

  const translatedServiceRoutes = translatedPages.map(({ es }) => es);
  for (const pathname of translatedServiceRoutes) {
    assert(
      spanishHome.includes(`href="${pathname}"`),
      `/es homepage does not link to ${pathname}.`,
    );
  }
  assert(
    !spanishHome.includes('href="/es/yachts-for-sale"') &&
      getBuiltPage('/es/buyer-representation').includes(
        'href="/es/yachts-for-sale"',
      ),
    'Yachts for Sale must remain reachable contextually, not promoted on the Spanish homepage.',
  );
  for (const pathname of translatedServiceRoutes.filter(
    (route) => route !== '/es/about-us',
  )) {
    assert(
      spanishContact.includes(`href="${pathname}"`),
      `/es/contact guidance does not link to ${pathname}.`,
    );
  }

  const navigationRoutes = translatedServiceRoutes.filter(
    (route) => route !== '/es/about-us',
  );
  for (const page of translatedPages) {
    const spanish = getBuiltPage(page.es);
    for (const pathname of [...navigationRoutes, '/es/about-us']) {
      assert(
        spanish.includes(`href="${pathname}"`),
        `${page.es} shared Spanish navigation does not link to ${pathname}.`,
      );
    }
    assert(
      !spanish.includes('href="/yachts-for-sale"') &&
        !/<a class="desktop-navigation-link" href="\/es\/yachts-for-sale"/u.test(
          spanish,
        ),
      `${page.es} promotes sales in the header or uses an English sales fallback.`,
    );
  }

  assert(
    getBuiltPage('/es/pre-purchase-survey').includes(
      'href="/es/pre-purchase-survey-calculator"',
    ) &&
      !getBuiltPage('/es/pre-purchase-survey').includes(
        'calculadora disponible actualmente en inglés',
      ),
    'The Spanish survey service does not link to the translated calculator.',
  );
  assert(
    getBuiltPage('/es/yacht-delivery').includes(
      'href="/es/yacht-delivery-calculator"',
    ) &&
      !getBuiltPage('/es/yacht-delivery').includes(
        'calculadora disponible actualmente en inglés',
      ),
    'The Spanish delivery service does not link to the translated calculator.',
  );
  assert(
    spanishHome.includes('href="/es/yacht-survey-tips"'),
    'The Spanish homepage does not link to the translated Survey Tips hub.',
  );
  assert(
    getBuiltPage('/es/yacht-survey-tips').includes(
      'href="/es/yacht-survey-tips/keel-to-hull-joint"',
    ) &&
      getBuiltPage('/es/yacht-survey-tips').includes(
        'href="/es/yacht-survey-tips/documents-before-yacht-survey"',
      ) &&
      getBuiltPage('/es/yacht-survey-tips').includes(
        'href="/es/yacht-survey-tips/yacht-engine-mounts"',
      ) &&
      getBuiltPage('/es/yacht-survey-tips').includes(
        'href="/es/yacht-survey-tips/antifouling-tells-a-story"',
      ) &&
      getBuiltPage('/es/yacht-survey-tips').includes(
        'href="/es/yacht-survey-tips/check-yacht-bilge"',
      ) &&
      getBuiltPage('/es/yacht-survey-tips').includes(
        'href="/es/yacht-survey-tips/check-yacht-steering"',
      ) &&
      getBuiltPage('/es/yacht-survey-tips').includes(
        'href="/es/yacht-survey-tips/check-yacht-seacocks"',
      ) &&
      getBuiltPage('/es/yacht-survey-tips').includes(
        'href="/es/yacht-survey-tips/shiny-hull"',
      ) &&
      getBuiltPage('/es/yacht-survey-tips').includes(
        'href="/es/yacht-survey-tips/deck-moisture-soft-spots"',
      ),
    'The Spanish Survey Tips hub does not link to all published articles.',
  );

  for (const [path, html] of builtPages) {
    const switchers = [
      ...html.matchAll(
        /<nav\s+class="language-switcher[^"]*"[^>]*>[\s\S]*?<\/nav>/gu,
      ),
    ].map((match) => match[0]);

    assert(
      switchers.length > 0,
      `dist/${path} does not contain the shared language switcher.`,
    );
    for (const switcher of switchers) {
      assertSameValues(
        getLinkTexts(switcher),
        ['EN', 'ES', 'RU'],
        `dist/${path} has incorrect visible language-switcher labels.`,
      );
    }

    assert(
      !/<a\b[^>]*href="\/(?:fr|it|gr)(?:\/|")/u.test(html),
      `dist/${path} links to a removed language route.`,
    );
    assert(
      !/<link\b[^>]*hreflang="(?:fr|it|el)"/u.test(html),
      `dist/${path} exposes a removed hreflang locale.`,
    );
    assert(
      !/<meta\b[^>]*content="(?:fr_FR|it_IT|el_GR)"/u.test(html),
      `dist/${path} exposes a removed Open Graph locale.`,
    );
    for (const pathname of forbiddenRoutes.filter((route) =>
      route.startsWith('/es/'),
    )) {
      assert(
        !html.includes(`href="${pathname}"`),
        `dist/${path} links to missing translated route ${pathname}.`,
      );
    }
  }

  const builtRouteSet = new Set(
    [...builtPages.keys()].map((path) => {
      if (path === 'index.html') return '/';
      return `/${path.replace(/\.html$/u, '')}`;
    }),
  );
  for (const [path, html] of builtPages) {
    for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/gu)) {
      const href = match[1].replace(/&amp;/gu, '&');
      if (!href.startsWith('/') || href.startsWith('//')) continue;
      const pathname = href.split(/[?#]/u)[0] || '/';
      if (pathname.startsWith('/api/')) continue;
      const builtAssetExists = existsSync(
        resolve(projectRoot, 'dist', pathname.slice(1)),
      );
      assert(
        builtRouteSet.has(pathname) || builtAssetExists,
        `dist/${path} contains a broken internal link to ${href}.`,
      );
    }
  }

  assert(
    spanishContact.includes('name="locale" value="es"') &&
      spanishContact.includes('value="pre-purchase-survey"') &&
      spanishContact.includes('value="insurance-survey"') &&
      spanishContact.includes('value="valuation-damage-survey"') &&
      spanishContact.includes('value="buyer-representation"') &&
      spanishContact.includes('value="yacht-delivery"'),
    'Spanish Contact does not preserve locale or canonical service values.',
  );
  assert(
    getBuiltPage('/pre-purchase-survey-calculator').includes(
      'data-survey-calculator',
    ) &&
      getBuiltPage('/es/pre-purchase-survey-calculator').includes(
        'data-survey-calculator data-locale="es"',
      ) &&
      getBuiltPage('/yacht-delivery-calculator').includes(
        'data-delivery-calculator',
      ) &&
      getBuiltPage('/es/yacht-delivery-calculator').includes(
        'data-delivery-calculator data-locale="es"',
      ),
    'An English or Spanish calculator is missing or structurally incompatible.',
  );

  const terminologySources = [
    'src/data/es/pre-purchase-survey.ts',
    'src/data/es/insurance-survey.ts',
    'src/data/es/buyer-representation.ts',
    'src/data/es/yacht-delivery.ts',
    'src/data/es/valuation-damage-survey.ts',
    'src/data/es/about-us.ts',
    'src/data/es/yacht-survey-tips.ts',
    'src/data/es/yacht-survey-tips/yacht-liferaft-checks-before-purchase.ts',
    'src/data/es/yacht-survey-tips/yacht-winch-checks-before-purchase.ts',
    'src/data/es/yacht-survey-tips/yacht-anchoring-gear-before-purchase.ts',
    'src/data/es/yacht-survey-tips/plan-pre-purchase-yacht-sea-trial.ts',
    'src/data/es/yacht-survey-tips/yacht-hatch-portlight-leak-checks.ts',
    'src/data/es/yacht-survey-tips/yacht-generator-checks-before-purchase.ts',
    'src/data/es/yacht-survey-tips/propeller-shaft-inspection.ts',
    'src/data/es/yacht-survey-tips/yacht-sail-condition-checks.ts',
    'src/data/es/yacht-survey-tips/keel-to-hull-joint.ts',
    'src/data/es/yacht-survey-tips/documents-before-yacht-survey.ts',
    'src/data/es/yacht-survey-tips/yacht-engine-mounts.ts',
    'src/data/es/yacht-survey-tips/antifouling-tells-a-story.ts',
    'src/data/es/yacht-survey-tips/check-yacht-bilge.ts',
    'src/data/es/yacht-survey-tips/standing-rigging-warning-signs.ts',
    'src/data/es/yacht-survey-tips/check-yacht-steering.ts',
    'src/data/es/yacht-survey-tips/check-yacht-seacocks.ts',
    'src/data/es/yacht-survey-tips/yacht-electrical-corrosion.ts',
    'src/data/es/yacht-survey-tips/deck-moisture-soft-spots.ts',
    'src/data/es/yacht-survey-tips/shiny-hull.ts',
    'src/data/es/yachts-for-sale.ts',
  ]
    .map(read)
    .join('\n');
  for (const term of [
    'Inspección precompra',
    'Inspección de condición para seguro',
    'Representación del comprador',
    'Entrega profesional de yates',
    'Valoración de yates',
    'Evaluación de daños',
    'Inspector naval',
    'Informe de inspección',
    'Prueba de mar',
    'Varada',
    'Casco',
    'Cubierta',
    'Aparejo',
    'Inspector naval',
    'Núcleo de la cubierta',
    'Medidor de humedad',
    'Termografía',
    'Prueba de percusión',
    'Cadenotes',
    'Molinete de ancla',
    'Regularidad de las líneas del casco',
    'Enmasillado y alisado',
    'Relaminación',
    'Antiincrustante',
    'Ósmosis',
    'Barras colectoras',
  ]) {
    assert(
      terminologySources
        .toLocaleLowerCase('es')
        .includes(term.toLocaleLowerCase('es')),
      `The Spanish terminology audit could not find “${term}”.`,
    );
  }
  assert(
    !/\bencuesta\b/iu.test(terminologySources),
    'A marine survey was mistranslated as “encuesta”.',
  );

  const spanishHub = getBuiltPage('/es/yacht-survey-tips');
  const latestSection =
    spanishHub.match(
      /survey-tips-latest-section[\s\S]*?survey-tips-trust-section/u,
    )?.[0] ?? '';
  const hatchTitle = 'Escotillas y portillos: siga el recorrido del agua';
  const winchTitle = 'Winches del yate: más allá del tambor';
  const liferaftTitle =
    'Qué comprobar en la balsa salvavidas antes de comprar un yate';
  const anchoringTitle = 'Equipo de fondeo del yate: revise todo el sistema';
  const seaTrialTitle = 'Planificar una prueba de mar precompra';
  const generatorTitle =
    'Generador de un yate: por qué no basta con arrancarlo';
  const propellerTitle =
    'Hélice y eje de un yate: qué revisar antes de comprar';
  const sailTitle = 'Estado de las velas: qué revisar antes de comprar';
  const keelTitle = 'Revise la unión quilla-casco';
  const documentsTitle = 'Antes de la inspección, pida los documentos';
  const engineMountsTitle =
    'Soportes del motor: piezas pequeñas, consecuencias costosas';
  const antifoulingTitle = 'El antiincrustante cuenta una historia';
  const bilgeTitle = 'Revise la sentina antes de confiar en el barco';
  const riggingTitle = 'No juzgue el aparejo fijo por su brillo';
  const corrosionTitle =
    'Corrosión en los sistemas eléctricos del yate: qué comprobar';
  const steeringTitle =
    'Compruebe el sistema de gobierno antes de confiar en él';
  const seacocksTitle = 'No ignore las válvulas de fondo';
  const shinyTitle =
    '¿Se puede confiar en un casco brillante? Qué debe comprobar un comprador de un yate usado';
  const deckTitle =
    'Humedad y zonas blandas en la cubierta: qué deben saber los compradores de yates';
  assert(
    !spanishHub.includes('survey-tips-featured-section') &&
      !visibleText(spanishHub).includes(
        'Guía destacada de inspección de yates',
      ),
    'The Spanish Featured Guide must be removed.',
  );
  assert(
    spanishHub.indexOf('survey-tips-introduction') >= 0 &&
      spanishHub.indexOf('survey-tips-introduction') <
        spanishHub.indexOf('survey-tips-latest-section') &&
      spanishHub.indexOf('survey-tips-latest-section') <
        spanishHub.indexOf('survey-tips-trust-section'),
    'The Spanish Latest Articles section must follow the introduction and precede the professional perspective.',
  );
  assert(
    latestSection.indexOf(liferaftTitle) >= 0 &&
      latestSection.indexOf(liferaftTitle) <
        latestSection.indexOf(winchTitle) &&
      latestSection.indexOf(winchTitle) >= 0 &&
      latestSection.indexOf(winchTitle) <
        latestSection.indexOf(anchoringTitle) &&
      latestSection.indexOf(anchoringTitle) >= 0 &&
      latestSection.indexOf(anchoringTitle) <
        latestSection.indexOf(seaTrialTitle) &&
      latestSection.indexOf(seaTrialTitle) >= 0 &&
      latestSection.indexOf(seaTrialTitle) <
        latestSection.indexOf(hatchTitle) &&
      latestSection.indexOf(hatchTitle) >= 0 &&
      latestSection.indexOf(hatchTitle) <
        latestSection.indexOf(generatorTitle) &&
      latestSection.indexOf(generatorTitle) >= 0 &&
      latestSection.indexOf(generatorTitle) <
        latestSection.indexOf(propellerTitle) &&
      latestSection.indexOf(propellerTitle) >= 0 &&
      latestSection.indexOf(propellerTitle) <
        latestSection.indexOf(sailTitle) &&
      latestSection.indexOf(sailTitle) >= 0 &&
      latestSection.indexOf(sailTitle) < latestSection.indexOf(keelTitle) &&
      latestSection.indexOf(keelTitle) >= 0 &&
      latestSection.indexOf(keelTitle) <
        latestSection.indexOf(documentsTitle) &&
      latestSection.indexOf(documentsTitle) >= 0 &&
      latestSection.indexOf(documentsTitle) <
        latestSection.indexOf(engineMountsTitle) &&
      latestSection.indexOf(engineMountsTitle) >= 0 &&
      latestSection.indexOf(engineMountsTitle) <
        latestSection.indexOf(antifoulingTitle) &&
      latestSection.indexOf(antifoulingTitle) <
        latestSection.indexOf(bilgeTitle) &&
      latestSection.indexOf(bilgeTitle) < latestSection.indexOf(riggingTitle) &&
      latestSection.indexOf(riggingTitle) <
        latestSection.indexOf(corrosionTitle) &&
      latestSection.indexOf(corrosionTitle) <
        latestSection.indexOf(steeringTitle) &&
      latestSection.indexOf(steeringTitle) <
        latestSection.indexOf(seacocksTitle) &&
      latestSection.indexOf(seacocksTitle) <
        latestSection.indexOf(shinyTitle) &&
      latestSection.indexOf(shinyTitle) < latestSection.indexOf(deckTitle),
    'Spanish latest articles are not in newest-first order.',
  );
  assert(
    (latestSection.match(/class="survey-article-card"/gu) ?? []).length ===
      spanishSurveyTipsPages.filter((page) => page.article).length,
    'The Spanish archive must contain all published Survey Tips exactly once.',
  );
  const esLiferaft = getBuiltPage(
    '/es/yacht-survey-tips/yacht-liferaft-checks-before-purchase',
  );
  for (const heading of [
    'Identifique la balsa y compruebe su historial de revisión',
    'Compruebe la capacidad y el equipo de emergencia',
    'Revise la estiba y el acceso',
    'Pregunte por la boza y la puesta a flote',
    '¿Qué hacer si faltan documentos o no se puede acceder a la balsa?',
    '¿Una etiqueta de revisión vigente demuestra que la balsa funcionará?',
    '¿Todas las balsas pasan una revisión anual?',
    '¿Debe el comprador abrir el contenedor para inspeccionar la balsa?',
    '¿Puede un inspector confirmar el contenido sellado?',
  ]) {
    assert(
      visibleText(esLiferaft).includes(heading),
      `The ES liferaft article is missing heading: ${heading}`,
    );
  }
  assert(
    visibleText(esLiferaft).includes(
      'Fotografía: Life raft on Aranda 20260827.jpg, de VynedJ / Wikimedia Commons, con licencia CC BY 4.0. Recortada e incorporada a la infografía de All Yacht Service. La fotografía muestra un contenedor de balsa salvavidas en el buque de investigación finlandés Aranda. Es ilustrativa: no muestra un yate inspeccionado por All Yacht Service ni acredita el estado de mantenimiento de la balsa que aparece en ella. Más abajo figuran los enlaces al original y a la licencia.',
    ) &&
      esLiferaft.includes(
        'href="https://commons.wikimedia.org/wiki/File:Life_raft_on_Aranda_20260827.jpg"',
      ) &&
      esLiferaft.includes(
        'href="https://creativecommons.org/licenses/by/4.0/"',
      ),
    'The ES liferaft article must visibly credit the source and link the original and license.',
  );
  const enLiferaft = getBuiltPage(
    '/yacht-survey-tips/yacht-liferaft-checks-before-purchase',
  );
  for (const heading of [
    'Identify the Raft and Its Service Status',
    'Check Capacity and the Equipment Pack',
    'Look at Stowage and Physical Access',
    'Ask About the Painter and Launch Arrangements',
    'What if Records or Access Are Missing?',
    'Does a Current Service Sticker Prove the Raft Will Work?',
    'Is Every Liferaft Serviced Annually?',
    'Should a Buyer Open the Canister to Inspect the Raft?',
    'Can a Surveyor Confirm the Sealed Contents?',
  ]) {
    assert(
      visibleText(enLiferaft).includes(heading),
      `The EN liferaft article is missing heading: ${heading}`,
    );
  }
  assert(
    visibleText(enLiferaft).includes(
      'Photograph: Life raft on Aranda 20260827.jpg, by VynedJ / Wikimedia Commons, licensed under CC BY 4.0. Cropped and incorporated into the All Yacht Service infographic. The photograph shows a liferaft canister on the Finnish research vessel Aranda. It is illustrative; it does not depict a yacht surveyed by All Yacht Service or establish the pictured liferaft’s service condition. Links to the original and the license are below.',
    ) &&
      enLiferaft.includes(
        'href="https://commons.wikimedia.org/wiki/File:Life_raft_on_Aranda_20260827.jpg"',
      ) &&
      enLiferaft.includes(
        'href="https://creativecommons.org/licenses/by/4.0/"',
      ),
    'The EN liferaft article must visibly credit the source and link the original and license.',
  );
  const spanishWinch = getBuiltPage(
    '/es/yacht-survey-tips/yacht-winch-checks-before-purchase',
  );
  const englishWinch = getBuiltPage(
    '/yacht-survey-tips/yacht-winch-checks-before-purchase',
  );
  for (const heading of [
    '¿Que un winche gire libremente significa que está en buen estado?',
    '¿Debe el comprador desmontar un winche durante la visita?',
    '¿Qué hacer si la carraca parece patinar?',
    '¿Puede una inspección incluir winches eléctricos?',
  ]) {
    assert(
      visibleText(spanishWinch).includes(heading),
      `The Spanish winch article is missing FAQ: ${heading}`,
    );
  }
  for (const heading of [
    'Does a Winch Turning Freely Mean It Is in Good Condition?',
    'Should a Buyer Dismantle a Winch During the Viewing?',
    'What if the Ratchet Seems to Slip?',
    'Can a Survey Include Electric Winches?',
  ]) {
    assert(
      visibleText(englishWinch).includes(heading),
      `The English winch article is missing FAQ: ${heading}`,
    );
  }
  const englishHub = getBuiltPage('/yacht-survey-tips');
  const englishLatestSection =
    englishHub.match(
      /survey-tips-latest-section[\s\S]*?survey-tips-trust-section/u,
    )?.[0] ?? '';
  assert(
    !englishHub.includes('survey-tips-featured-section') &&
      !visibleText(englishHub).includes('Featured Yacht Survey Advice') &&
      englishHub.indexOf('survey-tips-introduction') <
        englishHub.indexOf('survey-tips-latest-section') &&
      englishHub.indexOf('survey-tips-latest-section') <
        englishHub.indexOf('survey-tips-trust-section') &&
      englishLatestSection.indexOf('Yacht Liferaft Checks Before Purchase') >=
        0 &&
      englishLatestSection.indexOf('Yacht Liferaft Checks Before Purchase') <
        englishLatestSection.indexOf(
          'Yacht Winch Checks: Look Beyond the Drum',
        ) &&
      englishLatestSection.indexOf(
        'Yacht Winch Checks: Look Beyond the Drum',
      ) >= 0 &&
      englishLatestSection.indexOf('Yacht Winch Checks: Look Beyond the Drum') <
        englishLatestSection.indexOf(
          'Yacht Anchoring Gear: Check the Whole System',
        ) &&
      englishLatestSection.indexOf(
        'Yacht Anchoring Gear: Check the Whole System',
      ) >= 0 &&
      englishLatestSection.indexOf(
        'Yacht Anchoring Gear: Check the Whole System',
      ) <
        englishLatestSection.indexOf(
          'Planning a Pre-Purchase Yacht Sea Trial',
        ) &&
      englishLatestSection.indexOf('Planning a Pre-Purchase Yacht Sea Trial') >=
        0 &&
      englishLatestSection.indexOf('Planning a Pre-Purchase Yacht Sea Trial') <
        englishLatestSection.indexOf(
          'Yacht Hatches and Portlights: Follow the Water',
        ) &&
      englishLatestSection.indexOf(
        'Yacht Hatches and Portlights: Follow the Water',
      ) >= 0 &&
      englishLatestSection.indexOf(
        'Yacht Hatches and Portlights: Follow the Water',
      ) <
        englishLatestSection.indexOf(
          'Yacht Generator Checks: Why Starting Is Not Enough',
        ) &&
      englishLatestSection.indexOf(
        'Yacht Generator Checks: Why Starting Is Not Enough',
      ) >= 0 &&
      englishLatestSection.indexOf(
        'Yacht Generator Checks: Why Starting Is Not Enough',
      ) <
        englishLatestSection.indexOf(
          'Propeller and Shaft Inspection: What Yacht Buyers Should Check',
        ) &&
      englishLatestSection.indexOf(
        'Propeller and Shaft Inspection: What Yacht Buyers Should Check',
      ) >= 0 &&
      englishLatestSection.indexOf(
        'Propeller and Shaft Inspection: What Yacht Buyers Should Check',
      ) <
        englishLatestSection.indexOf(
          'Yacht Sail Condition: What Buyers Should Check',
        ) &&
      englishLatestSection.indexOf(
        'Yacht Sail Condition: What Buyers Should Check',
      ) >= 0 &&
      englishLatestSection.indexOf(
        'Yacht Sail Condition: What Buyers Should Check',
      ) < englishLatestSection.indexOf('Check the Keel-to-Hull Joint') &&
      englishLatestSection.indexOf('Check the Keel-to-Hull Joint') >= 0 &&
      englishLatestSection.indexOf('Check the Keel-to-Hull Joint') <
        englishLatestSection.indexOf(
          'Before the Survey, Ask for the Documents',
        ) &&
      englishLatestSection.indexOf(
        'Before the Survey, Ask for the Documents',
      ) >= 0 &&
      englishLatestSection.indexOf('Before the Survey, Ask for the Documents') <
        englishLatestSection.indexOf(
          'Engine Mounts: Small Components, Expensive Consequences',
        ) &&
      englishLatestSection.indexOf(
        'Engine Mounts: Small Components, Expensive Consequences',
      ) >= 0 &&
      englishLatestSection.indexOf(
        'Engine Mounts: Small Components, Expensive Consequences',
      ) < englishLatestSection.indexOf('Antifouling Tells a Story') &&
      englishLatestSection.indexOf('Antifouling Tells a Story') <
        englishLatestSection.indexOf(
          'Check the Bilge Before You Trust the Boat',
        ) &&
      englishLatestSection.indexOf(
        'Check the Bilge Before You Trust the Boat',
      ) <
        englishLatestSection.indexOf(
          'Don’t Judge Standing Rigging by Its Shine',
        ) &&
      englishLatestSection.indexOf(
        'Don’t Judge Standing Rigging by Its Shine',
      ) <
        englishLatestSection.indexOf(
          'Electrical Corrosion on Yachts: What to Look For',
        ),
    'The English hub must remove Featured content and show the newest articles first after the introduction.',
  );
  assert(
    (englishLatestSection.match(/class="survey-article-card"/gu) ?? [])
      .length ===
      spanishSurveyTipsPages.filter((page) => page.article).length &&
      englishLatestSection.indexOf(
        'Yacht Sail Condition: What Buyers Should Check',
      ) < englishLatestSection.indexOf('Check the Keel-to-Hull Joint') &&
      englishLatestSection.indexOf('Check the Keel-to-Hull Joint') <
        englishLatestSection.indexOf(
          'Before the Survey, Ask for the Documents',
        ) &&
      englishLatestSection.indexOf('Before the Survey, Ask for the Documents') <
        englishLatestSection.indexOf(
          'Engine Mounts: Small Components, Expensive Consequences',
        ) &&
      englishLatestSection.indexOf(
        'Engine Mounts: Small Components, Expensive Consequences',
      ) < englishLatestSection.indexOf('Antifouling Tells a Story') &&
      englishLatestSection.indexOf('Antifouling Tells a Story') <
        englishLatestSection.indexOf(
          'Check the Bilge Before You Trust the Boat',
        ) &&
      englishLatestSection.indexOf(
        'Check the Bilge Before You Trust the Boat',
      ) <
        englishLatestSection.indexOf(
          'Don’t Judge Standing Rigging by Its Shine',
        ) &&
      englishLatestSection.indexOf(
        'Don’t Judge Standing Rigging by Its Shine',
      ) <
        englishLatestSection.indexOf(
          'Electrical Corrosion on Yachts: What to Look For',
        ) &&
      englishLatestSection.indexOf(
        'Electrical Corrosion on Yachts: What to Look For',
      ) <
        englishLatestSection.indexOf(
          'Check the Steering Before You Trust It',
        ) &&
      englishLatestSection.indexOf('Check the Steering Before You Trust It') <
        englishLatestSection.indexOf('Do Not Ignore Seacocks') &&
      englishLatestSection.indexOf('Do Not Ignore Seacocks') <
        englishLatestSection.indexOf(
          'Can You Trust a Shiny Hull? What Used-Yacht Buyers Should Check',
        ) &&
      englishLatestSection.indexOf(
        'Can You Trust a Shiny Hull? What Used-Yacht Buyers Should Check',
      ) <
        englishLatestSection.indexOf(
          'Deck Moisture and Soft Spots: What Yacht Buyers Should Know',
        ),
    'The English archive must contain all fifteen articles in newest-first order.',
  );
  const englishSailPath = '/yacht-survey-tips/yacht-sail-condition-checks';
  const englishSail = getBuiltPage(englishSailPath);
  const englishSailSchemas = getSchemas(englishSail, englishSailPath);
  const englishSailArticleSchema = englishSailSchemas.find(
    (schema) => schema['@type'] === 'Article',
  );
  assert(
    englishSail.includes(
      '<title>Yacht Sail Condition Checks for Buyers | All Yacht Service</title>',
    ) &&
      englishSail.includes(
        '<meta name="description" content="Learn how to inspect yacht sails for UV damage, failed stitching, chafe, repairs and poor shape before buying a used sailing yacht.">',
      ) &&
      englishSail.includes(
        `<link rel="canonical" href="${absolute(englishSailPath)}">`,
      ) &&
      englishSail.includes(
        '<meta property="og:image" content="https://www.allyachtservice.com/images/yacht-survey-tips/yacht-sail-condition-checks.png">',
      ) &&
      visibleText(englishSail).includes('By Aleksandrs Tolkacovs'),
    'The English sail-condition article has incorrect metadata, image or author spacing.',
  );
  assert(
    englishSailArticleSchema?.['@id'] ===
      `${absolute(englishSailPath)}#article` &&
      englishSailArticleSchema.datePublished === '2026-10-13' &&
      englishSailArticleSchema.dateModified === '2026-10-13' &&
      englishSailArticleSchema.timeRequired === 'PT6M' &&
      englishSailArticleSchema.image ===
        'https://www.allyachtservice.com/images/yacht-survey-tips/yacht-sail-condition-checks.png' &&
      englishSailArticleSchema.author?.name === 'Aleksandrs Tolkacovs' &&
      englishSailArticleSchema.author?.['@id'] ===
        'https://www.allyachtservice.com/about-us#aleksandrs-tolkacovs' &&
      englishSailArticleSchema.publisher?.['@id'] ===
        'https://www.allyachtservice.com/#business' &&
      englishSailSchemas.some((schema) => schema['@type'] === 'BreadcrumbList'),
    'The English sail-condition article has incomplete or unstable structured data.',
  );
  const englishKeelPath = '/yacht-survey-tips/keel-to-hull-joint';
  const englishKeel = getBuiltPage(englishKeelPath);
  const englishKeelSchemas = getSchemas(englishKeel, englishKeelPath);
  const englishKeelArticleSchema = englishKeelSchemas.find(
    (schema) => schema['@type'] === 'Article',
  );
  assert(
    englishKeel.includes(
      '<title>Keel-to-Hull Joint Checks for Yacht Buyers | All Yacht Service</title>',
    ) &&
      englishKeel.includes(
        '<meta name="description" content="Learn which visible signs at a sailing yacht’s keel-to-hull joint may warrant closer investigation before purchase and why context matters.">',
      ) &&
      englishKeel.includes(
        `<link rel="canonical" href="${absolute(englishKeelPath)}">`,
      ) &&
      englishKeel.includes(
        `<meta property="og:url" content="${absolute(englishKeelPath)}">`,
      ) &&
      englishKeel.includes(
        '<meta property="og:image" content="https://www.allyachtservice.com/images/yacht-survey-tips/keel-to-hull-joint.png">',
      ) &&
      visibleText(englishKeel).includes('By Aleksandrs Tolkacovs'),
    'The English keel-to-hull article has incorrect metadata, image or author spacing.',
  );
  assert(
    englishKeelArticleSchema?.['@id'] ===
      `${absolute(englishKeelPath)}#article` &&
      englishKeelArticleSchema.datePublished === '2026-10-06' &&
      englishKeelArticleSchema.dateModified === '2026-10-06' &&
      englishKeelArticleSchema.timeRequired === 'PT6M' &&
      englishKeelArticleSchema.image ===
        'https://www.allyachtservice.com/images/yacht-survey-tips/keel-to-hull-joint.png' &&
      englishKeelArticleSchema.author?.name === 'Aleksandrs Tolkacovs' &&
      englishKeelArticleSchema.author?.['@id'] ===
        'https://www.allyachtservice.com/about-us#aleksandrs-tolkacovs' &&
      englishKeelArticleSchema.publisher?.['@id'] ===
        'https://www.allyachtservice.com/#business' &&
      englishKeelSchemas.some((schema) => schema['@type'] === 'BreadcrumbList'),
    'The English keel-to-hull article has incomplete or unstable structured data.',
  );
  const englishDocumentsPath =
    '/yacht-survey-tips/documents-before-yacht-survey';
  const englishDocuments = getBuiltPage(englishDocumentsPath);
  const englishDocumentsSchemas = getSchemas(
    englishDocuments,
    englishDocumentsPath,
  );
  const englishDocumentsArticleSchema = englishDocumentsSchemas.find(
    (schema) => schema['@type'] === 'Article',
  );
  assert(
    englishDocuments.includes(
      '<title>Yacht Documents to Check Before a Pre-Purchase Survey | All Yacht Service</title>',
    ) &&
      englishDocuments.includes(
        '<meta name="description" content="Learn which yacht documents and maintenance records to request before a pre-purchase survey, what to compare and how records support an inspection.">',
      ) &&
      englishDocuments.includes(
        `<link rel="canonical" href="${absolute(englishDocumentsPath)}">`,
      ) &&
      englishDocuments.includes(
        `<meta property="og:url" content="${absolute(englishDocumentsPath)}">`,
      ) &&
      englishDocuments.includes(
        '<meta property="og:image" content="https://www.allyachtservice.com/images/yacht-survey-tips/documents-before-yacht-survey.png">',
      ) &&
      visibleText(englishDocuments).includes('By Aleksandrs Tolkacovs'),
    'The English documents article has incorrect metadata, image or author spacing.',
  );
  assert(
    englishDocumentsArticleSchema?.['@id'] ===
      `${absolute(englishDocumentsPath)}#article` &&
      englishDocumentsArticleSchema.datePublished === '2026-09-29' &&
      englishDocumentsArticleSchema.dateModified === '2026-09-29' &&
      englishDocumentsArticleSchema.timeRequired === 'PT6M' &&
      englishDocumentsArticleSchema.image ===
        'https://www.allyachtservice.com/images/yacht-survey-tips/documents-before-yacht-survey.png' &&
      englishDocumentsArticleSchema.author?.name === 'Aleksandrs Tolkacovs' &&
      englishDocumentsArticleSchema.author?.['@id'] ===
        'https://www.allyachtservice.com/about-us#aleksandrs-tolkacovs' &&
      englishDocumentsArticleSchema.publisher?.['@id'] ===
        'https://www.allyachtservice.com/#business' &&
      englishDocumentsSchemas.some(
        (schema) => schema['@type'] === 'BreadcrumbList',
      ),
    'The English documents article has incomplete or unstable structured data.',
  );
  const englishEngineMountsPath = '/yacht-survey-tips/yacht-engine-mounts';
  const englishEngineMounts = getBuiltPage(englishEngineMountsPath);
  const englishEngineMountsSchemas = getSchemas(
    englishEngineMounts,
    englishEngineMountsPath,
  );
  const englishEngineMountsArticleSchema = englishEngineMountsSchemas.find(
    (schema) => schema['@type'] === 'Article',
  );
  assert(
    englishEngineMounts.includes(
      '<title>Yacht Engine Mounts: Warning Signs for Buyers | All Yacht Service</title>',
    ) &&
      englishEngineMounts.includes(
        `<link rel="canonical" href="${absolute(englishEngineMountsPath)}">`,
      ) &&
      englishEngineMounts.includes(
        `<meta property="og:url" content="${absolute(englishEngineMountsPath)}">`,
      ) &&
      englishEngineMounts.includes(
        '<meta property="og:image" content="https://www.allyachtservice.com/images/yacht-survey-tips/yacht-engine-mounts.png">',
      ) &&
      visibleText(englishEngineMounts).includes('By Aleksandrs Tolkacovs'),
    'The English engine-mount article has incorrect metadata, image or author spacing.',
  );
  assert(
    englishEngineMountsArticleSchema?.['@id'] ===
      `${absolute(englishEngineMountsPath)}#article` &&
      englishEngineMountsArticleSchema.datePublished === '2026-09-22' &&
      englishEngineMountsArticleSchema.dateModified === '2026-09-22' &&
      englishEngineMountsArticleSchema.image ===
        'https://www.allyachtservice.com/images/yacht-survey-tips/yacht-engine-mounts.png' &&
      englishEngineMountsArticleSchema.author?.name ===
        'Aleksandrs Tolkacovs' &&
      englishEngineMountsArticleSchema.author?.['@id'] ===
        'https://www.allyachtservice.com/about-us#aleksandrs-tolkacovs' &&
      englishEngineMountsArticleSchema.publisher?.['@id'] ===
        'https://www.allyachtservice.com/#business' &&
      englishEngineMountsSchemas.some(
        (schema) => schema['@type'] === 'BreadcrumbList',
      ),
    'The English engine-mount article has incomplete or unstable structured data.',
  );
  const englishAntifoulingPath = '/yacht-survey-tips/antifouling-tells-a-story';
  const englishAntifouling = getBuiltPage(englishAntifoulingPath);
  const englishAntifoulingSchemas = getSchemas(
    englishAntifouling,
    englishAntifoulingPath,
  );
  const englishAntifoulingArticleSchema = englishAntifoulingSchemas.find(
    (schema) => schema['@type'] === 'Article',
  );
  assert(
    englishAntifouling.includes(
      '<title>Antifouling on Used Yachts: What Buyers Should Check | All Yacht Service</title>',
    ) &&
      englishAntifouling.includes(
        `<link rel="canonical" href="${absolute(englishAntifoulingPath)}">`,
      ) &&
      englishAntifouling.includes(
        `<meta property="og:url" content="${absolute(englishAntifoulingPath)}">`,
      ) &&
      englishAntifouling.includes(
        '<meta property="og:image" content="https://www.allyachtservice.com/images/yacht-survey-tips/antifouling-tells-a-story.png">',
      ) &&
      visibleText(englishAntifouling).includes('By Aleksandrs Tolkacovs') &&
      englishAntifouling.includes('<h3 id="peeling-flaking-antifouling">'),
    'The English antifouling article has incorrect metadata, heading hierarchy, image or author spacing.',
  );
  assert(
    englishAntifoulingArticleSchema?.['@id'] ===
      `${absolute(englishAntifoulingPath)}#article` &&
      englishAntifoulingArticleSchema.datePublished === '2026-09-15' &&
      englishAntifoulingArticleSchema.dateModified === '2026-09-15' &&
      englishAntifoulingArticleSchema.image ===
        'https://www.allyachtservice.com/images/yacht-survey-tips/antifouling-tells-a-story.png' &&
      englishAntifoulingArticleSchema.author?.name === 'Aleksandrs Tolkacovs' &&
      englishAntifoulingArticleSchema.author?.['@id'] ===
        'https://www.allyachtservice.com/about-us#aleksandrs-tolkacovs' &&
      englishAntifoulingArticleSchema.publisher?.['@id'] ===
        'https://www.allyachtservice.com/#business' &&
      englishAntifoulingSchemas.some(
        (schema) => schema['@type'] === 'BreadcrumbList',
      ),
    'The English antifouling article has incomplete or unstable structured data.',
  );
  const englishBilgePath = '/yacht-survey-tips/check-yacht-bilge';
  const englishBilge = getBuiltPage(englishBilgePath);
  const englishBilgeSchemas = getSchemas(englishBilge, englishBilgePath);
  const englishBilgeArticleSchema = englishBilgeSchemas.find(
    (schema) => schema['@type'] === 'Article',
  );
  assert(
    englishBilge.includes(
      '<title>Yacht Bilge Checks for Used-Boat Buyers | All Yacht Service</title>',
    ) &&
      englishBilge.includes(
        `<link rel="canonical" href="${absolute(englishBilgePath)}">`,
      ) &&
      englishBilge.includes(
        `<meta property="og:url" content="${absolute(englishBilgePath)}">`,
      ) &&
      englishBilge.includes(
        '<meta property="og:image" content="https://www.allyachtservice.com/images/yacht-survey-tips/check-yacht-bilge.png">',
      ) &&
      visibleText(englishBilge).includes('By Aleksandrs Tolkacovs'),
    'The English bilge article has incorrect metadata, image or author spacing.',
  );
  assert(
    englishBilgeArticleSchema?.['@id'] ===
      `${absolute(englishBilgePath)}#article` &&
      englishBilgeArticleSchema.datePublished === '2026-09-08' &&
      englishBilgeArticleSchema.dateModified === '2026-09-08' &&
      englishBilgeArticleSchema.image ===
        'https://www.allyachtservice.com/images/yacht-survey-tips/check-yacht-bilge.png' &&
      englishBilgeArticleSchema.author?.name === 'Aleksandrs Tolkacovs' &&
      englishBilgeArticleSchema.author?.['@id'] ===
        'https://www.allyachtservice.com/about-us#aleksandrs-tolkacovs' &&
      englishBilgeArticleSchema.publisher?.['@id'] ===
        'https://www.allyachtservice.com/#business' &&
      englishBilgeSchemas.some(
        (schema) => schema['@type'] === 'BreadcrumbList',
      ),
    'The English bilge article has incomplete or unstable structured data.',
  );
  const englishRiggingPath =
    '/yacht-survey-tips/standing-rigging-warning-signs';
  const englishRigging = getBuiltPage(englishRiggingPath);
  const englishRiggingSchemas = getSchemas(englishRigging, englishRiggingPath);
  const englishRiggingArticleSchema = englishRiggingSchemas.find(
    (schema) => schema['@type'] === 'Article',
  );
  assert(
    englishRigging.includes(
      '<title>Standing Rigging Warning Signs for Buyers | All Yacht Service</title>',
    ) &&
      englishRigging.includes(
        `<link rel="canonical" href="${absolute(englishRiggingPath)}">`,
      ) &&
      englishRigging.includes(
        `<meta property="og:url" content="${absolute(englishRiggingPath)}">`,
      ) &&
      englishRigging.includes(
        '<meta property="og:image" content="https://www.allyachtservice.com/images/yacht-survey-tips/standing-rigging-warning-signs.png">',
      ) &&
      visibleText(englishRigging).includes('By Aleksandrs Tolkacovs'),
    'The English standing-rigging article has incorrect metadata, image or author spacing.',
  );
  assert(
    englishRiggingArticleSchema?.['@id'] ===
      `${absolute(englishRiggingPath)}#article` &&
      englishRiggingArticleSchema.datePublished === '2026-09-01' &&
      englishRiggingArticleSchema.dateModified === '2026-09-01' &&
      englishRiggingArticleSchema.image ===
        'https://www.allyachtservice.com/images/yacht-survey-tips/standing-rigging-warning-signs.png' &&
      englishRiggingArticleSchema.author?.name === 'Aleksandrs Tolkacovs' &&
      englishRiggingArticleSchema.author?.['@id'] ===
        'https://www.allyachtservice.com/about-us#aleksandrs-tolkacovs' &&
      englishRiggingArticleSchema.publisher?.['@id'] ===
        'https://www.allyachtservice.com/#business' &&
      englishRiggingSchemas.some(
        (schema) => schema['@type'] === 'BreadcrumbList',
      ),
    'The English standing-rigging article has incomplete or unstable structured data.',
  );
  const englishCorrosionPath = '/yacht-survey-tips/yacht-electrical-corrosion';
  const englishCorrosion = getBuiltPage(englishCorrosionPath);
  const englishCorrosionSchemas = getSchemas(
    englishCorrosion,
    englishCorrosionPath,
  );
  const englishCorrosionArticleSchema = englishCorrosionSchemas.find(
    (schema) => schema['@type'] === 'Article',
  );
  assert(
    englishCorrosion.includes(
      '<title>Electrical Corrosion on Yachts | All Yacht Service</title>',
    ) &&
      englishCorrosion.includes(
        `<link rel="canonical" href="${absolute(englishCorrosionPath)}">`,
      ) &&
      englishCorrosion.includes(
        `<meta property="og:url" content="${absolute(englishCorrosionPath)}">`,
      ) &&
      englishCorrosion.includes(
        '<meta property="og:image" content="https://www.allyachtservice.com/images/yacht-survey-tips/electrical-corrosion-on-yachts.png">',
      ) &&
      englishCorrosion.includes('By Aleksandrs Tolkacovs'),
    'The English corrosion article has incorrect metadata, image or author spacing.',
  );
  assert(
    englishCorrosionArticleSchema?.['@id'] ===
      `${absolute(englishCorrosionPath)}#article` &&
      englishCorrosionArticleSchema.datePublished === '2026-08-25' &&
      englishCorrosionArticleSchema.dateModified === '2026-08-25' &&
      englishCorrosionArticleSchema.image ===
        'https://www.allyachtservice.com/images/yacht-survey-tips/electrical-corrosion-on-yachts.png' &&
      englishCorrosionArticleSchema.author?.name === 'Aleksandrs Tolkacovs' &&
      englishCorrosionArticleSchema.author?.['@id'] ===
        'https://www.allyachtservice.com/about-us#aleksandrs-tolkacovs' &&
      englishCorrosionArticleSchema.publisher?.['@id'] ===
        'https://www.allyachtservice.com/#business' &&
      englishCorrosionSchemas.some(
        (schema) => schema['@type'] === 'BreadcrumbList',
      ),
    'The English corrosion article has incomplete or unstable structured data.',
  );
  const articleGraphicCss =
    read('src/styles/global.css').match(
      /\.survey-article-image-link img\s*\{([\s\S]*?)\}/u,
    )?.[1] ?? '';
  const guideGraphicCss =
    read('src/styles/global.css').match(
      /\.survey-guide-figure img\s*\{([\s\S]*?)\}/u,
    )?.[1] ?? '';
  assert(
    /width:\s*100%/u.test(articleGraphicCss) &&
      /height:\s*auto/u.test(articleGraphicCss) &&
      /object-fit:\s*contain/u.test(articleGraphicCss) &&
      !/object-fit:\s*cover/u.test(articleGraphicCss) &&
      /width:\s*100%/u.test(guideGraphicCss) &&
      /height:\s*auto/u.test(guideGraphicCss) &&
      /object-fit:\s*contain/u.test(guideGraphicCss) &&
      !/object-fit:\s*cover/u.test(guideGraphicCss),
    'Article graphics must retain the shared full-image no-crop rules.',
  );
  const englishImageHashes = {
    'public/images/yacht-survey-tips/yacht-liferaft-checks-before-purchase.png':
      '2ecc42a097ae79172a019a09ebec557517c13f39b8f3f4638401020851b9a94b',
    'public/images/yacht-survey-tips/yacht-winch-checks-before-purchase.png':
      '994956d60d65ad474dd6a47ff6647f7f0fe34539041cf79c0d8336000882bcff',
    'public/images/yacht-survey-tips/yacht-anchoring-gear-before-purchase.png':
      'bd27f2287404dfa38ef83182dc726e72d723e7fd6d865216df2b0e9b481e384e',
    'public/images/yacht-survey-tips/plan-pre-purchase-yacht-sea-trial.png':
      '4ea5f6b7bcb2e2cc0b40bd3cae0c00dded2d5d2c2b58a541a24389053bd92ea2',
    'public/images/yacht-survey-tips/yacht-hatch-portlight-leak-checks.png':
      'c206adc239c0d5c5ad6947c1f919f2ed805a23c5df27622c8d71700c0b74dcf0',
    'public/images/yacht-survey-tips/yacht-generator-checks-before-purchase.png':
      '895148f49898e39a5a006781adb40f9d1e55e0626f3152f4c8f3dc4df0e667bd',
    'public/images/yacht-survey-tips/propeller-shaft-inspection.png':
      'fdd68311c1df6601bb5b4ee53812a7948cb5fcc44150fbb298c05920213535e3',
    'public/images/yacht-survey-tips/yacht-sail-condition-checks.png':
      'dd7978f16943d7b6e0a52f30fcb814ae3ca64a3ea88601b5ab95ef6549bf9da8',
    'public/images/yacht-survey-tips/keel-to-hull-joint.png':
      'e15be265bc2ce4d40147233d0c46a58e9faeefe313342711d3733fa2fa8655ef',
    'public/images/yacht-survey-tips/documents-before-yacht-survey.png':
      'b2364af49b45b83fe2cdce222f85379c9e97ed6d2e9e115b68121e7e8e33de84',
    'public/images/yacht-survey-tips/yacht-engine-mounts.png':
      '4d877f28bb8802f5b807a2400cbb71d5c398a611b92e9c12dea0b066a5e4d953',
    'public/images/yacht-survey-tips/antifouling-tells-a-story.png':
      '991a489c0e1c0e8755af334790729ada42a86c850fea36c6034b6b441d3a6522',
    'public/images/yacht-survey-tips/check-yacht-bilge.png':
      '78dc74b2eb45f324371a054226ddf33bef4796c7d7b0a12bbc8aaef29aa15da4',
    'public/images/yacht-survey-tips/check-yacht-steering-before-you-trust-it.png':
      '6f19bb491e63b46e3b3e25bdd50ead416fcfede145f792644aedca6e4d7b2799',
    'public/images/yacht-survey-tips/check-yacht-seacocks-below-waterline.png':
      '243ed2c54a5b11406214480e7cf01a62765f5b855239462a3b736146d7643062',
    'public/images/yacht-survey-tips/electrical-corrosion-on-yachts.png':
      '0fb2ad0962ff4b359af0f00a7b3ec3e86035a8eb6ab36f99410da1f7bbd22396',
    'public/images/yacht-survey-tips/standing-rigging-warning-signs.png':
      '59ec4e30a3631944ffd41d6ab755e8c7af78b0f35c70ea7a84650706e869c596',
    'public/images/yacht-survey-tips/deck-moisture-soft-spots.png':
      '77c20ed2604f30518f9e56b2e122b24ddd15481261f1861d38504279ec006404',
    'public/images/yacht-survey-tips/shiny-yacht-hull-hidden-repairs.png':
      'e2e93efaba4cf5ee1c9280ce9c6d017f5836cbb7fd61ceb6a022abd507668ada',
  };
  for (const [path, expectedHash] of Object.entries(englishImageHashes)) {
    const actualHash = createHash('sha256')
      .update(readFileSync(resolve(projectRoot, path)))
      .digest('hex');
    assert(
      actualHash === expectedHash,
      `${path} changed during Spanish localisation.`,
    );
  }

  const sitemap = ['dist/sitemap-0.xml', 'dist/sitemap-index.xml']
    .filter((path) => existsSync(resolve(projectRoot, path)))
    .map(read)
    .join('\n');
  for (const pathname of [
    '/es',
    '/es/contact',
    ...translatedServiceRoutes,
    ...spanishSurveyTipsPages.map(({ en }) => en),
    ...spanishSurveyTipsPages.map(({ es }) => es),
    ...spanishSurveyTipsPages.map(({ ru }) => ru),
    spanishYachtsForSalePage.es,
    spanishYachtsForSalePage.ru,
    ...spanishLegalPages.map(({ es }) => es),
    ...spanishLegalPages.map(({ ru }) => ru),
  ]) {
    assert(
      sitemap.includes(`<loc>${absolute(pathname)}</loc>`),
      `The sitemap is missing ${pathname}.`,
    );
  }
  for (const pathname of forbiddenRoutes) {
    assert(
      !sitemap.includes(`<loc>${absolute(pathname)}</loc>`),
      `The sitemap exposes unsupported route ${pathname}.`,
    );
  }
}

if (failures.length > 0) {
  process.stderr.write('Localisation validation failed:\n');
  for (const failure of failures) process.stderr.write(`- ${failure}\n`);
  process.exitCode = 1;
} else {
  process.stdout.write(
    'Localisation validation passed for EN/ES Batch 6 equivalents, Spanish legal policies, Yachts for Sale, Survey Tips, calculators, navigation, metadata, schemas, sitemap, terminology, article ordering, image integrity, and route boundaries.\n',
  );
}
