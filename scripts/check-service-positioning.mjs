import assert from 'node:assert/strict';
import { log } from 'node:console';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const read = (path) => readFileSync(resolve(root, path), 'utf8');
const page = (path) =>
  read(`dist/${path === '/' ? 'index' : path.slice(1)}.html`);
const section = (html, id) => {
  const match = html.match(
    new RegExp(`<section\\b[^>]*id="${id}"[^>]*>([\\s\\S]*?)</section>`, 'u'),
  );
  assert.ok(match, `Missing section ${id}`);
  return match[1];
};
const htmlFiles = (path) =>
  readdirSync(resolve(root, path), { withFileTypes: true }).flatMap((entry) => {
    const file = `${path}/${entry.name}`;
    return entry.isDirectory()
      ? htmlFiles(file)
      : entry.name.endsWith('.html')
        ? [file]
        : [];
  });

for (const prefix of ['', '/es', '/ru']) {
  const home = page(prefix || '/');
  const services = section(home, 'services');
  const serviceLinks = [...services.matchAll(/href="([^"]+)"/gu)].map(
    (match) => match[1],
  );
  assert.equal(
    serviceLinks[0],
    `${prefix}/pre-purchase-survey`,
    'Pre-purchase must lead the grid',
  );
  for (const slug of [
    'pre-purchase-survey',
    'insurance-survey',
    'valuation-damage-survey',
    'buyer-representation',
    'yacht-delivery',
    'about-us',
  ]) {
    assert.ok(
      serviceLinks.includes(`${prefix}/${slug}`),
      `Missing homepage card: ${prefix}/${slug}`,
    );
  }
  assert.equal(
    new Set(serviceLinks).size,
    6,
    'The six existing cards must render without an empty sales slot',
  );
  assert.ok(
    !home.includes(`href="${prefix}/yachts-for-sale"`),
    'Do not promote sales on the homepage',
  );
  for (const source of ['home-hero', 'home-contact']) {
    assert.ok(
      home.includes(
        `href="${prefix}/contact?service=pre-purchase-survey&amp;source=${source}"`,
      ),
      `Lost localized quote selection/attribution: ${source}`,
    );
  }
  assert.ok(home.includes(`href="${prefix}/about-us"`));
  assert.ok(home.includes(`href="${prefix}/pre-purchase-survey-calculator"`));
  assert.ok(home.includes('Aleksandrs Tolkacovs') && home.includes('IIMS'));
  assert.ok(home.includes('PREMIUM YACHTS SPAIN, S.L.'));
  const survey = page(`${prefix}/pre-purchase-survey`);
  assert.ok(
    survey.includes('id="survey-relationship-heading"') &&
      survey.includes('PREMIUM YACHTS SPAIN, S.L.'),
  );
  assert.ok(survey.includes(`href="${prefix}/about-us"`));
  const buyer = page(`${prefix}/buyer-representation`);
  assert.ok(
    buyer.includes(`href="${prefix}/yachts-for-sale"`),
    'Sales page must remain contextually reachable',
  );
  const sales = page(`${prefix}/yachts-for-sale`);
  assert.ok(
    sales.includes('PREMIUM YACHTS SPAIN, S.L.') &&
      sales.includes('https://www.premiumyachts.es/yacht-brokerage'),
  );
  assert.ok(
    sales.includes(
      `<link rel="canonical" href="https://www.allyachtservice.com${prefix}/yachts-for-sale">`,
    ),
  );
  const about = page(`${prefix}/about-us`);
  assert.ok(
    about.includes('data-certificate-open') &&
      about.includes('data-certificate-dialog') &&
      about.includes('data-certificate-close'),
  );
  assert.ok(
    about.includes(
      '/images/credentials/aleksandrs-tolkacovs-iims-certificate.pdf',
    ),
  );
  assert.ok(
    about.includes(
      'https://www.allyachtservice.com/about-us#aleksandrs-tolkacovs',
    ),
  );
}

const files = htmlFiles('dist');
for (const file of files) {
  const html = read(file);
  // Genuine sales-page translations remain in the language selector, not the primary menu.
  const header = (
    html.match(/<header\b[^>]*>[\s\S]*?<\/header>/u)?.[0] ?? ''
  ).replace(/<nav class="language-switcher\b[\s\S]*?<\/nav>/gu, '');
  assert.ok(
    !/href="\/(?:es\/|ru\/)?yachts-for-sale"/u.test(header),
    `${file}: sales remains in navigation`,
  );
  assert.ok(
    !html.includes('/images/credentials/iims-logo.png'),
    `${file}: standalone IIMS logo returned`,
  );
  const schemas = [
    ...html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/gu,
    ),
  ].flatMap((match) => {
    const parsed = JSON.parse(match[1]);
    return Array.isArray(parsed) ? parsed : [parsed];
  });
  for (const business of schemas.filter(
    (schema) => schema['@type'] === 'ProfessionalService',
  )) {
    assert.equal(business['@id'], 'https://www.allyachtservice.com/#business');
    assert.ok(
      !/IIMS|certif|licensed captain/iu.test(business.description),
      `${file}: personal qualifications attributed to business`,
    );
    assert.ok(business.description.includes('Altea, Alicante, Spain'));
  }
  if (!file.endsWith('/404.html')) {
    assert.ok(
      /href="\/(?:es\/|ru\/)?yacht-survey-tips"/u.test(header),
      `${file}: navigation lacks surveying resources`,
    );
  }
}
assert.ok(
  read('public/_redirects').includes('/en/home / 301'),
  'Legacy redirects must remain present',
);
log(
  `Service positioning: EN/ES/RU cards, quotation links, disclosures, contextual sales routes, credentials and ${files.length} page headers passed.`,
);
