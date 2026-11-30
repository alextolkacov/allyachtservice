import assert from 'node:assert/strict';
import { log } from 'node:console';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const read = (path) => readFileSync(resolve(root, path), 'utf8');
const page = (path) => read(`dist/${path.slice(1)}.html`);
const origin = 'https://www.allyachtservice.com';
const cases = [
  {
    prefix: '',
    lang: 'en',
    title: 'Pre-Purchase Yacht Survey in Spain | All Yacht Service',
    h1: 'Pre-Purchase Yacht Survey in Spain',
    cta: 'Request a Pre-Purchase Survey Quote',
    recordId: 'survey-documentation-heading',
    finalSource: 'pre-purchase-survey-final-cta',
    cautions: [
      'competent skipper',
      'owner’s permission',
      'future reliability',
      'VAT status',
      'specialist diagnosis',
      'not automatically included',
      'inspection conditions',
    ],
  },
  {
    prefix: '/es',
    lang: 'es',
    title: 'Inspección precompra de yates en España | All Yacht Service',
    h1: 'Inspección precompra de yates en España',
    cta: 'Solicitar presupuesto de inspección precompra',
    recordId: 'documentacion-inspeccion',
    finalSource: 'pre-purchase-survey-final-cta',
    cautions: [
      'patrón competente',
      'permiso del propietario',
      'fiabilidad futura',
      'situación del IVA',
      'diagnóstico especializado',
      'no están incluidos automáticamente',
      'condiciones de inspección',
    ],
  },
  {
    prefix: '/ru',
    lang: 'ru',
    title: 'Предпокупочный осмотр яхт в Испании | All Yacht Service',
    h1: 'Предпокупочный сюрвейерский осмотр яхт в Испании',
    cta: 'Запросить стоимость предпокупочного осмотра',
    recordId: 'tehnicheskie-dokumenty',
    finalSource: 'pre-purchase-survey-final',
    cautions: [
      'компетентный шкипер',
      'разрешение владельца',
      'будущую надёжность',
      'статуса НДС',
      'специализированную диагностику',
      'не включены автоматически',
      'условия осмотра',
    ],
  },
];

for (const item of cases) {
  const route = `${item.prefix}/pre-purchase-survey`;
  const html = page(route);
  assert.ok(html.includes(`<title>${item.title}</title>`));
  assert.ok(html.includes(`<h1>${item.h1}</h1>`));
  assert.equal((html.match(/<h1(?:\s|>)/gu) ?? []).length, 1);
  assert.ok(html.includes(`<link rel="canonical" href="${origin}${route}">`));
  assert.ok(html.includes(`id="${item.recordId}"`));
  const hero =
    html.match(/<header class="service-hero">[\s\S]*?<\/header>/u)?.[0] ?? '';
  assert.ok(hero.includes(item.cta));
  assert.ok(
    !/40 (?:metres|metros|метров)/u.test(hero),
    'Do not amplify an unconfirmed maximum in the hero',
  );
  for (const source of ['pre-purchase-survey-hero', item.finalSource]) {
    assert.ok(
      html.includes(
        `href="${item.prefix}/contact?service=pre-purchase-survey&amp;source=${source}"`,
      ),
      `${route}: lost service selection/source ${source}`,
    );
  }
  assert.ok(
    html.includes(`href="${item.prefix}/pre-purchase-survey-calculator"`),
  );
  const visible = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gu, '')
    .replace(/<[^>]+>/gu, ' ')
    .replace(/\s+/gu, ' ');
  for (const caution of item.cautions)
    assert.ok(visible.includes(caution), `${route}: missing caveat ${caution}`);
  for (const slug of [
    'documents-before-yacht-survey',
    'plan-pre-purchase-yacht-sea-trial',
    'propeller-shaft-inspection',
  ]) {
    const articlePath = `${item.prefix}/yacht-survey-tips/${slug}`;
    assert.ok(
      html.includes(`href="${articlePath}"`),
      `${route}: missing relevant resource ${slug}`,
    );
    assert.ok(
      page(articlePath).includes(`href="${route}"`),
      `${articlePath}: missing reverse service link`,
    );
  }
  assert.ok(
    page(`${item.prefix}/yacht-survey-tips`).includes(`href="${route}"`),
  );
  assert.ok(
    html.includes('surveyor-credential--compact') &&
      html.includes('id="survey-relationship-heading"'),
  );
  assert.ok(html.includes('https://www.allyachtservice.com/#business'));
  assert.ok(!html.includes('FAQPage'), 'Do not add FAQ rich-result markup');
}
log(
  'Pre-purchase survey EN/ES/RU regression passed: metadata, scope caveats, quote attribution, three contextual/reverse resources and preserved trust/disclosure markup.',
);
