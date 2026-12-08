import assert from 'node:assert/strict';
import { log } from 'node:console';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import process from 'node:process';
import { URL } from 'node:url';
import {
  surveyTipEditorial,
  surveyTipTopics,
} from '../src/data/survey-tip-taxonomy.ts';

const dist = new URL('../dist/', import.meta.url);
const publicDir = new URL('../public/', import.meta.url);
const origin = 'https://www.allyachtservice.com';
const locales = [
  ['en', ''],
  ['es', '/es'],
  ['ru', '/ru'],
];
const hub = '/yacht-survey-tips';
const guide = '/pre-purchase-yacht-survey-guide';
const html = (path) => readFileSync(new URL(`.${path}.html`, dist), 'utf8');
const schemas = (markup) =>
  [
    ...markup.matchAll(
      /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gu,
    ),
  ].map(([, json]) => JSON.parse(json));
const articleSlugs = readdirSync(new URL(`.${hub}/`, dist))
  .filter((name) => name.endsWith('.html'))
  .map((name) => name.slice(0, -5));
assert.deepEqual(
  [...articleSlugs].sort(),
  Object.keys(surveyTipEditorial).sort(),
  'The taxonomy and published weekly routes must match',
);
const sitemap = readdirSync(dist)
  .filter((name) => /^sitemap-\d+\.xml$/u.test(name))
  .map((name) => readFileSync(new URL(name, dist), 'utf8'))
  .join('\n');
const sitemapEntries = new Map(
  [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/gu)].map(([, record]) => [
    record.match(/<loc>([^<]+)<\/loc>/u)?.[1],
    record,
  ]),
);
const authors = { en: 'By', es: 'Por', ru: 'Материал подготовил' };
const personName = 'Aleksandrs Tolkacovs';
const personId = `${origin}/about-us#aleksandrs-tolkacovs`;
const businessId = `${origin}/#business`;
const navigationLightsSlug = 'yacht-navigation-light-checks-before-purchase';
const navigationLightsImage =
  '/images/yacht-survey-tips/navigation-lights-survey-tip.png';
const navigationLightsPhoto = readFileSync(
  new URL('.' + navigationLightsImage, publicDir),
);
assert.equal(navigationLightsPhoto.readUInt32BE(16), 1080);
assert.equal(navigationLightsPhoto.readUInt32BE(20), 1350);
assert.equal(navigationLightsPhoto.length, 796883);
assert.equal(
  createHash('sha256').update(navigationLightsPhoto).digest('hex'),
  'f252707c12163b585ac7101af930403345a975c3e002bd506834b4c53b71427e',
  'The approved navigation-lights infographic must remain byte-identical',
);
const expectedRoutes = [];
const guideHeadings = new Set();

for (const [locale, prefix] of locales) {
  const routes = readdirSync(new URL(`.${prefix}${hub}/`, dist))
    .filter((name) => name.endsWith('.html'))
    .map((name) => name.slice(0, -5));
  assert.deepEqual(
    [...routes].sort(),
    [...articleSlugs].sort(),
    `${locale}: article parity`,
  );
  const hubHtml = html(prefix + hub);
  assert.doesNotMatch(
    hubHtml,
    /survey-tips-featured-section|survey-tips-categories-section|Planned guides|Próximas guías|Планируемые материалы/iu,
  );
  assert.match(
    hubHtml,
    /data-topic-filter[^>]*\bhidden\b/u,
    'Filter only appears when enhanced',
  );
  assert.match(
    hubHtml,
    /type="radio" name="survey-topic" value="all" checked/u,
    'The full archive is selected by default',
  );
  assert.ok(
    hubHtml.includes(`href="${prefix + guide}"`),
    `${locale}: guide discovery`,
  );
  const displayedCards = [
    ...hubHtml.matchAll(
      /<article class="survey-article-card" data-survey-topic="([^"]+)" data-survey-slug="([^"]+)"([^>]*)>/gu,
    ),
  ];
  assert.deepEqual(
    displayedCards.map(([, , slug]) => slug).sort(),
    [...articleSlugs].sort(),
    `${locale}: each weekly article present once in HTML`,
  );
  const articleDates = [];
  const occupiedTopics = new Set();
  for (const [, topic, slug, attributes] of displayedCards) {
    assert.doesNotMatch(
      attributes,
      /(?:\s|^)hidden\b/u,
      `${slug}: visible without JavaScript`,
    );
    const config = surveyTipEditorial[slug];
    assert.equal(topic, config.category);
    occupiedTopics.add(topic);
    assert.ok(surveyTipTopics[topic][locale].label);
    assert.ok(hubHtml.includes(`name="survey-topic" value="${topic}"`));
    const path = `${prefix}${hub}/${slug}`;
    expectedRoutes.push(path);
    const articleHtml = html(path);
    assert.ok(sitemapEntries.has(origin + path), `${path}: sitemap`);
    const article = schemas(articleHtml).find((s) => s['@type'] === 'Article');
    assert.equal(article.url, origin + path);
    assert.equal(article.author.name, personName);
    assert.equal(article.author['@id'], personId);
    assert.equal(article.publisher['@id'], businessId);
    const hasLegacyAuthorRow =
      locale === 'ru' &&
      ['shiny-hull', 'deck-moisture-soft-spots'].includes(slug) &&
      articleHtml.includes(`<dt>Автор</dt><dd>${personName}<span`);
    assert.ok(
      hasLegacyAuthorRow ||
        articleHtml.includes(`${authors[locale]} ${personName}`),
      `${path}: visible, separated author and author label`,
    );
    assert.doesNotMatch(
      articleHtml,
      /\/images\/credentials\/[^"]*iims[^"]*logo/iu,
    );
    articleDates.push(article.datePublished);
    const imagePath = new URL(article.image).pathname;
    assert.ok(
      readFileSync(new URL('.' + imagePath, dist)).equals(
        readFileSync(new URL('.' + imagePath, publicDir)),
      ),
      `${path}: image bytes`,
    );

    const related =
      articleHtml.match(
        /<ul[^>]*data-related-survey-tips[^>]*>([\s\S]*?)<\/ul>/u,
      )?.[1] ?? '';
    const relatedPaths = [...related.matchAll(/href="([^"]+)"/gu)].map(
      ([, href]) => href,
    );
    const topicPaths = relatedPaths.filter((href) => href !== prefix + guide);
    assert.equal(
      relatedPaths.length,
      new Set(relatedPaths).size,
      `${path}: duplicate recommendation`,
    );
    assert.ok(!relatedPaths.includes(path), `${path}: self recommendation`);
    const candidates = displayedCards.filter(
      ([, otherTopic, otherSlug]) => otherTopic === topic && otherSlug !== slug,
    );
    const expected =
      config.related ?? candidates.slice(0, 3).map(([, , target]) => target);
    assert.deepEqual(
      topicPaths,
      expected.map((target) => `${prefix}${hub}/${target}`),
      `${path}: same editorial or category fallback order`,
    );
    assert.equal(
      relatedPaths.includes(prefix + guide),
      Boolean(config.buyerGuide),
      `${path}: guide recommendation`,
    );
    assert.ok(
      topicPaths.every((href) => routes.includes(href.split('/').pop())),
      `${path}: published related routes`,
    );
    if (slug === navigationLightsSlug) {
      assert.equal(topic, 'onboard-systems');
      assert.equal(article.datePublished, '2026-12-08');
      assert.equal(article.dateModified, article.datePublished);
      assert.equal(article.image, origin + navigationLightsImage);
      assert.equal((articleHtml.match(/<h1(?:\s|>)/gu) ?? []).length, 1);
      const faq =
        articleHtml.match(
          /<section aria-labelledby="navigation-lights-faq">([\s\S]*?)<\/section>/u,
        )?.[1] ?? '';
      assert.deepEqual(
        [...faq.matchAll(/<h3 id="([^"]+)"/gu)].map(([, id]) => id),
        ['lit-switch', 'mast-mounted-lights', 'dockside-compliance'],
      );
      assert.match(articleHtml, /<figcaption>[^<]*Robert So \/ Pexels\./u);
      assert.ok(
        articleHtml.includes(
          'IIMS Professional Qualification in Yacht &amp; Small Craft Marine Surveying',
        ),
      );
      for (const [heading, source] of [
        [
          'inspect-fittings',
          'https://www.rya.org.uk/water-safety/passage-planning-and-navigation/navigation-lights/',
        ],
        [
          'dockside-check-limitations',
          'https://navcen.uscg.gov/sites/default/files/pdf/navRules/Handbook/Nav%20Rules%20Handbook_Corrected_08-12-2024.pdf#page=41',
        ],
        [
          'dockside-check-limitations',
          'https://www.rya.org.uk/water-safety/water-safety-at-night/be-prepared-from-dusk-to-dawn/',
        ],
        [
          'navigation-lights-photo-sources',
          'https://www.pexels.com/photo/close-up-of-the-navigational-lights-on-a-yacht-19750390/',
        ],
        ['navigation-lights-photo-sources', 'https://www.pexels.com/license/'],
      ]) {
        const content =
          articleHtml
            .split(`aria-labelledby="${heading}"`)[1]
            ?.split('</section>')[0] ?? '';
        assert.ok(
          content.includes(`href="${source}"`),
          `${path}: contextual reference or credit`,
        );
      }
      for (const href of [
        '/pre-purchase-survey',
        '/pre-purchase-survey-calculator',
        '/pre-purchase-yacht-survey-guide',
        '/contact?service=pre-purchase-survey',
      ]) {
        assert.ok(
          articleHtml.includes(`href="${prefix + href}"`),
          `${path}: localized CTA`,
        );
      }
    }
  }
  assert.deepEqual(
    articleDates,
    [...articleDates].sort().reverse(),
    `${locale}: newest first`,
  );
  assert.equal(
    (hubHtml.match(/name="survey-topic"/gu) ?? []).length,
    occupiedTopics.size + 1,
  );
  const guidePath = prefix + guide;
  const guideHtml = html(guidePath);
  expectedRoutes.push(guidePath);
  guideHeadings.add(guideHtml.match(/<h1>([^<]+)<\/h1>/u)?.[1]);
  assert.equal((guideHtml.match(/<h1(?:\s|>)/gu) ?? []).length, 1);
  assert.ok(
    guideHtml.includes(`${authors[locale]} <a`) &&
      guideHtml.includes(`>${personName}</a>`),
  );
  assert.equal((guideHtml.match(/data-guide-section=/gu) ?? []).length, 10);
  assert.equal((guideHtml.match(/data-guide-faq\b/gu) ?? []).length, 4);
  assert.match(guideHtml, /small-craft-code-of-practice/u);
  const localRoutes = [
    hub,
    '/pre-purchase-survey',
    '/pre-purchase-survey-calculator',
    '/yacht-surveyor-alicante',
    '/contact?service=pre-purchase-survey',
    '/about-us#professional-qualifications',
    ...articleSlugs
      .filter((slug) => surveyTipEditorial[slug].buyerGuide)
      .map((slug) => `${hub}/${slug}`),
  ];
  assert.ok(
    localRoutes.every((target) =>
      guideHtml.includes(`href="${prefix + target}"`),
    ),
  );
  const guideSchemas = schemas(guideHtml);
  const page = guideSchemas.find((schema) => schema['@type'] === 'WebPage');
  assert.equal(page.inLanguage, locale);
  assert.equal(page.url, origin + guidePath);
  assert.equal(page.author['@id'], personId);
  assert.equal(page.publisher['@id'], businessId);
  assert.equal(
    guideSchemas.filter((schema) => schema['@type'] === 'ProfessionalService')
      .length,
    1,
  );
  assert.ok(
    !guideSchemas.some((s) =>
      ['Person', 'Service', 'Article', 'FAQPage'].includes(s['@type']),
    ),
  );
  assert.deepEqual(
    guideSchemas
      .find((s) => s['@type'] === 'BreadcrumbList')
      .itemListElement.map((item) => item.item),
    [origin + (prefix || '/'), origin + prefix + hub, origin + guidePath],
  );
  const guideSitemap = sitemapEntries.get(origin + guidePath);
  assert.ok(guideSitemap);
  for (const [language, equivalentPrefix] of [...locales, ['x-default', '']]) {
    assert.ok(
      guideHtml.includes(
        `hreflang="${language}" href="${origin + equivalentPrefix + guide}"`,
      ),
    );
    assert.ok(
      guideSitemap.includes(`hreflang="${language}"`) &&
        guideSitemap.includes(`href="${origin + equivalentPrefix + guide}"`),
    );
  }
}
assert.equal(guideHeadings.size, locales.length);
const baseIndex = process.argv.indexOf('--base-url');
if (baseIndex >= 0) {
  const base = new URL(process.argv[baseIndex + 1]);
  assert.ok(
    ['127.0.0.1', 'localhost'].includes(base.hostname),
    'Use a local Pages runtime',
  );
  for (const path of expectedRoutes) {
    const response = await globalThis.fetch(new URL(path, base), {
      redirect: 'manual',
    });
    assert.equal(response.status, 200, `${path}: direct native Pages response`);
    assert.ok(
      (await response.text()).includes(
        `rel="canonical" href="${origin + path}"`,
      ),
    );
  }
}
log(
  `Survey Tips verified: ${articleSlugs.length} articles in each locale, full crawlable archives, recommendations, original images and three buyer guides.`,
);
