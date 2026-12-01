import assert from 'node:assert/strict';
import { log } from 'node:console';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { URL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const page = (path) =>
  readFileSync(resolve(root, `dist/${path.slice(1)}.html`), 'utf8');
const origin = 'https://www.allyachtservice.com';
const businessId = `${origin}/#business`;
const personId = `${origin}/about-us#aleksandrs-tolkacovs`;
const schemas = (html) =>
  [
    ...html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/gu,
    ),
  ].flatMap((match) => {
    const parsed = JSON.parse(match[1]);
    return Array.isArray(parsed) ? parsed : [parsed];
  });
const links = (html) =>
  [...html.matchAll(/href="([^"]+)"/gu)].map((match) =>
    match[1].replaceAll('&amp;', '&'),
  );
const home = page('/es');
assert.ok(
  home.includes(
    '<title>Inspector de yates en Altea, Alicante | All Yacht Service</title>',
  ),
);
assert.ok(
  home.includes(
    'Inspección precompra de yates y embarcaciones desde Altea, Alicante.',
  ),
);
assert.equal(
  home.match(/<h1\b[^>]*>([^<]+)<\/h1>/u)?.[1],
  'Inspector naval independiente de yates en España',
);
assert.ok(home.includes('Marina Greenwich / Puerto Campomanes'));

const services = [
  [
    'pre-purchase-survey',
    'pre-purchase-survey-hero',
    'Solicitar presupuesto de inspección precompra',
  ],
  [
    'insurance-survey',
    'insurance-survey-hero',
    'Solicitar presupuesto de inspección para seguro',
  ],
  [
    'valuation-damage-survey',
    null,
    'Solicitar presupuesto de valoración o daños',
  ],
  [
    'buyer-representation',
    'buyer-representation-hero',
    'Comentar la compra de su yate',
  ],
  ['yacht-delivery', 'yacht-delivery-hero', 'Solicitar presupuesto de entrega'],
];
for (const [slug, source, label] of services) {
  const html = page(`/es/${slug}`);
  assert.ok(links(home).includes(`/es/${slug}`));
  const hero =
    html.match(/<header class="service-hero">[\s\S]*?<\/header>/u)?.[0] ?? '';
  const quote = links(hero)
    .map((href) => new URL(href, origin))
    .find((url) => url.pathname === '/es/contact');
  assert.ok(quote, `${slug}: missing Spanish hero enquiry`);
  assert.equal(quote.searchParams.get('service'), slug);
  assert.equal(quote.searchParams.get('source'), source);
  assert.ok(hero.includes(label));
  assert.ok(html.includes('https://wa.me/34695718540'));
  assert.ok(html.includes('mailto:info@allyachtservice.com'));
}

for (const slug of [
  '',
  ...services.map(([slug]) => slug),
  'about-us',
  'contact',
  'pre-purchase-survey-calculator',
]) {
  const route = slug ? `/es/${slug}` : '/es';
  const html = page(route);
  assert.equal((html.match(/<h1(?:\s|>)/gu) ?? []).length, 1, route);
  assert.ok(html.includes(`<link rel="canonical" href="${origin}${route}">`));
  const data = schemas(html);
  const businesses = data.filter(
    (entity) => entity['@type'] === 'ProfessionalService',
  );
  assert.equal(businesses.length, 1, `${route}: one business identity only`);
  const business = businesses[0];
  assert.equal(business['@id'], businessId);
  assert.equal(business.name, 'All Yacht Service');
  assert.equal(business.telephone, '+34 695 718 540');
  assert.equal(business.email, 'info@allyachtservice.com');
  assert.equal(business.founder['@id'], personId);
  assert.deepEqual(business.address, {
    '@type': 'PostalAddress',
    streetAddress:
      'Edificio Timonel, Local 73, Puerto Deportivo Luis Campomanes, Marina Greenwich',
    postalCode: '03599',
    addressLocality: 'Altea',
    addressRegion: 'Alicante',
    addressCountry: 'ES',
  });
  assert.equal(business.openingHoursSpecification.opens, '09:00');
  assert.equal(business.openingHoursSpecification.closes, '18:00');
  assert.equal(business.openingHoursSpecification.dayOfWeek.length, 5);
  assert.ok(!/IIMS|certif|licensed captain/iu.test(business.description));
  assert.ok(!('aggregateRating' in business) && !('review' in business));
  for (const service of data.filter(
    (entity) => entity['@type'] === 'Service',
  )) {
    assert.equal(service.provider['@id'], businessId);
  }
  assert.ok(html.includes('Edificio Timonel, Local 73'));
  assert.ok(html.includes('03599 Altea, Alicante, España'));
  assert.ok(html.includes('Lunes–viernes, 09:00–18:00'));
  assert.ok(!html.includes('/images/credentials/iims-logo.png'));
}

for (const [service, article] of [
  ['insurance-survey', 'yacht-electrical-corrosion'],
  ['insurance-survey', 'check-yacht-bilge'],
  ['valuation-damage-survey', 'keel-to-hull-joint'],
]) {
  const articlePath = `/es/yacht-survey-tips/${article}`;
  assert.ok(links(page(`/es/${service}`)).includes(articlePath));
  assert.ok(links(page(articlePath)).includes(`/es/${service}`));
}
assert.ok(
  links(page('/es/buyer-representation')).includes(
    '/es/pre-purchase-survey-calculator',
  ),
);
assert.ok(
  links(page('/es/pre-purchase-survey-calculator')).includes(
    '/es/pre-purchase-survey',
  ),
);
assert.ok(links(home).includes('/es/yacht-survey-tips'));
for (const [slug] of services) {
  assert.ok(page('/es/contact').includes(`value="${slug}"`));
}
assert.ok(
  readFileSync(resolve(root, 'src/i18n/contact.ts'), 'utf8').includes(
    'Gracias. Su consulta se ha enviado. Revisaremos los datos y nos pondremos en contacto con usted para comentar los próximos pasos.',
  ),
);
log(
  'Spanish local SEO passed: existing service journeys, contextual links, canonical identity, consistent office/NAP/hours and preserved personal credentials.',
);
