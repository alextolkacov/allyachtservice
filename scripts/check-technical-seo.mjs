import assert from 'node:assert/strict';
import { log } from 'node:console';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { resolve, relative } from 'node:path';
import process from 'node:process';
import { URL } from 'node:url';

const { fetch } = globalThis;

const root = resolve(import.meta.dirname, '..');
const dist = resolve(root, 'dist');
const origin = 'https://www.allyachtservice.com';
const preview = process.argv.includes('--preview');
const decode = (s) =>
  s.replaceAll('&amp;', '&').replaceAll('&#39;', "'").replaceAll('&quot;', '"');
const parseSchemas = (html) =>
  [
    ...html.matchAll(
      /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gu,
    ),
  ].map((match) => JSON.parse(match[1]));
function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory()
      ? files(resolve(dir, e.name))
      : e.name.endsWith('.html')
        ? [resolve(dir, e.name)]
        : [],
  );
}
const pages = new Map(
  files(dist).map((file) => {
    const path =
      '/' +
      relative(dist, file)
        .replace(/\.html$/u, '')
        .replace(/^index$/u, '');
    const html = readFileSync(file, 'utf8');
    return [
      path,
      {
        html,
        ids: new Set(
          [...html.matchAll(/\bid="([^"]+)"/gu)].map((m) => decode(m[1])),
        ),
      },
    ];
  }),
);
const redirects = readFileSync(resolve(root, 'public/_redirects'), 'utf8')
  .split('\n')
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith('#'))
  .map((l) => l.split(/\s+/u));
const sources = new Set();
const inventory = JSON.parse(
  readFileSync(resolve(root, 'ops/legacy-url-inventory.json'), 'utf8'),
);
for (const [source, target, status, ...extra] of redirects) {
  assert.equal(extra.length, 0);
  assert.equal(status, '301');
  assert.ok(
    source.startsWith('/') && !/[?*]/u.test(source),
    `Non-exact redirect: ${source}`,
  );
  assert.ok(!sources.has(source), `Duplicate redirect ${source}`);
  assert.ok(!pages.has(source), `Redirect masks a generated page: ${source}`);
  assert.ok(pages.has(target) && target !== '/404', `Missing target ${target}`);
  sources.add(source);
}
for (const [, target] of redirects)
  assert.ok(!sources.has(target), `Redirect chain: ${target}`);
for (const entry of inventory.entries) {
  if (!entry.url.startsWith(origin + '/')) continue;
  const source = new URL(entry.url).pathname;
  if (entry.category === 'A') {
    assert.ok(
      redirects.some(([from, to]) => from === source && to === entry.target),
      `Inventory move missing: ${source}`,
    );
    assert.ok(
      redirects.some(
        ([from, to]) => from === source + '/' && to === entry.target,
      ),
      `Slash variant missing: ${source}`,
    );
  } else
    assert.ok(!sources.has(source), `Unapproved inventory redirect: ${source}`);
}

let links = 0;
const graph = new Map();
for (const [path, { html }] of pages) {
  graph.set(path, new Set());
  const expected = origin + path;
  const canonicals = [
    ...html.matchAll(/<link rel="canonical" href="([^"]+)"/gu),
  ];
  assert.equal(canonicals.length, 1, `${path}: canonical count`);
  assert.equal(
    canonicals[0][1],
    expected,
    `${path}: canonical doesn't match generated route`,
  );
  const robots = html.match(/<meta name="robots" content="([^"]+)"/u)?.[1];
  assert.equal(
    robots,
    path === '/404' || preview ? 'noindex, nofollow' : 'index, follow',
    `${path}: robots`,
  );
  const alternates = [
    ...html.matchAll(
      /<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/gu,
    ),
  ];
  assert.equal(
    new Set(alternates.map((m) => m[1])).size,
    alternates.length,
    `${path}: duplicate hreflang`,
  );
  for (const [, lang, href] of alternates) {
    assert.ok(['en', 'es', 'ru', 'x-default'].includes(lang));
    assert.ok(href.startsWith(origin + '/'));
    assert.ok(pages.has(new URL(href).pathname));
  }
  for (const [, raw] of html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/gu)) {
    if (!raw || /^(?:mailto:|tel:|javascript:)/iu.test(raw)) continue;
    const url = new URL(decode(raw), expected);
    if (url.origin !== origin) continue;
    assert.ok(
      !sources.has(url.pathname),
      `${path}: link through redirect ${url.pathname}`,
    );
    const target = pages.get(url.pathname);
    if (!target) {
      assert.ok(
        existsSync(resolve(dist, '.' + decodeURIComponent(url.pathname))),
        `${path}: broken link ${url.pathname}`,
      );
      continue;
    }
    graph.get(path).add(url.pathname);
    assert.ok(
      !url.pathname.endsWith('/') || url.pathname === '/',
      `${path}: trailing slash link`,
    );
    if (url.hash && url.hash !== '#')
      assert.ok(
        target.ids.has(decodeURIComponent(url.hash.slice(1))),
        `${path}: broken anchor ${url.pathname}${url.hash}`,
      );
    links++;
  }
  const schemas = parseSchemas(html);
  const business = schemas.filter((s) => s['@type'] === 'ProfessionalService');
  assert.equal(
    business.length,
    path === '/404' ? 0 : 1,
    `${path}: business entity count`,
  );
  if (business[0]) assert.equal(business[0]['@id'], origin + '/#business');
  for (const s of schemas) {
    assert.ok(!['Review', 'AggregateRating'].includes(s['@type']));
    if (
      ['WebPage', 'AboutPage', 'CollectionPage', 'Article', 'Service'].includes(
        s['@type'],
      )
    ) {
      assert.equal(s.url, expected, `${path}: schema URL`);
      if (s.inLanguage)
        assert.equal(
          s.inLanguage,
          path.startsWith('/es/') || path === '/es'
            ? 'es'
            : path.startsWith('/ru/') || path === '/ru'
              ? 'ru'
              : 'en',
          `${path}: schema language`,
        );
    }
    if (s['@type'] === 'Service')
      assert.equal(s.provider['@id'], origin + '/#business');
    if (s['@type'] === 'Article')
      assert.equal(s.author['@id'], origin + '/about-us#aleksandrs-tolkacovs');
    if (s['@type'] === 'Person')
      assert.equal(s['@id'], origin + '/about-us#aleksandrs-tolkacovs');
    if (s['@type'] === 'BreadcrumbList')
      for (const [i, item] of s.itemListElement.entries()) {
        assert.equal(item.position, i + 1);
        const url = new URL(item.item);
        assert.equal(url.origin, origin);
        assert.ok(
          pages.has(url.pathname),
          `${path}: broken breadcrumb ${item.item}`,
        );
      }
  }
}
const reachable = new Set(['/']);
const queue = ['/'];
for (const path of queue)
  for (const target of graph.get(path) ?? []) {
    if (!reachable.has(target)) {
      reachable.add(target);
      queue.push(target);
    }
  }
for (const path of pages.keys())
  if (path !== '/404') assert.ok(reachable.has(path), `Orphan route: ${path}`);
const index = readFileSync(resolve(dist, 'sitemap-index.xml'), 'utf8');
const sitemapFiles = [...index.matchAll(/<loc>([^<]+)<\/loc>/gu)].map(
  (m) => new URL(m[1]),
);
const sitemapUrls = [];
for (const url of sitemapFiles) {
  assert.equal(url.origin, origin);
  const xml = readFileSync(resolve(dist, '.' + url.pathname), 'utf8');
  assert.ok(!xml.includes('<lastmod>'), 'No fabricated lastmod');
  for (const [, loc] of xml.matchAll(/<loc>([^<]+)<\/loc>/gu)) {
    const page = new URL(loc);
    assert.equal(page.origin, origin);
    assert.ok(!sources.has(page.pathname) && page.pathname !== '/404');
    assert.ok(pages.has(page.pathname), `Sitemap missing page ${loc}`);
    sitemapUrls.push(page.href);
  }
}
assert.equal(new Set(sitemapUrls).size, sitemapUrls.length);
assert.equal(
  sitemapUrls.length,
  pages.size - 1,
  'Sitemap must include every current public page, excluding 404',
);

const alicanteSlug = '/yacht-surveyor-alicante';
const alicanteLocales = [
  ['en', ''],
  ['es', '/es'],
  ['ru', '/ru'],
];
for (const [locale, prefix] of alicanteLocales) {
  const path = prefix + alicanteSlug;
  const page = pages.get(path);
  assert.ok(page, `Missing Alicante survey page for ${locale}`);
  assert.ok(graph.get(prefix || '/')?.has(path), `${path}: no homepage link`);
  assert.ok(sitemapUrls.includes(origin + path), `${path}: not in sitemap`);
  const { html } = page;
  for (const [language, equivalentPrefix] of [
    ...alicanteLocales,
    ['x-default', ''],
  ]) {
    assert.ok(
      html.includes(
        `hreflang="${language}" href="${origin + equivalentPrefix + alicanteSlug}"`,
      ),
      `${path}: missing ${language} equivalent`,
    );
    if (language !== 'x-default')
      assert.ok(
        graph.get(path)?.has(equivalentPrefix + alicanteSlug),
        `${path}: missing ${language} switcher link`,
      );
  }
  for (const target of [
    '/pre-purchase-survey',
    '/pre-purchase-survey-calculator',
    '/insurance-survey',
    '/valuation-damage-survey',
    '/about-us',
    '/yacht-survey-tips/plan-pre-purchase-yacht-sea-trial',
  ]) {
    assert.ok(
      graph.get(path)?.has(prefix + target),
      `${path}: no ${target} link`,
    );
  }
  const contactLinks = [...html.matchAll(/href="([^"]+)"/gu)]
    .map(([, href]) => new URL(decode(href), origin))
    .filter((url) => url.pathname === `${prefix}/contact` && url.search);
  assert.ok(contactLinks.length >= 2, `${path}: missing quotation CTAs`);
  for (const url of contactLinks)
    assert.equal(url.search, '?service=pre-purchase-survey');
  assert.doesNotMatch(html, /class="service-hero-image"/u);
  const pageSchemas = parseSchemas(html);
  const pageSchema = pageSchemas.find(
    (schema) => schema['@type'] === 'WebPage',
  );
  const service = pageSchemas.find((schema) => schema['@type'] === 'Service');
  const breadcrumbs = pageSchemas.find(
    (schema) => schema['@type'] === 'BreadcrumbList',
  );
  assert.equal(pageSchema.inLanguage, locale);
  assert.equal(pageSchema.about['@id'], origin + '/#business');
  assert.equal(
    pageSchema.mentions['@id'],
    origin + '/about-us#aleksandrs-tolkacovs',
  );
  assert.equal(pageSchema.mainEntity['@id'], service['@id']);
  assert.deepEqual(
    service.areaServed.map(({ name }) => name),
    ['Alicante', 'Costa Blanca'],
  );
  assert.deepEqual(
    breadcrumbs.itemListElement.map(({ item }) => item),
    [origin + (prefix || '/'), origin + path],
  );
}
const robots = readFileSync(resolve(dist, 'robots.txt'), 'utf8');
assert.match(
  robots,
  /Sitemap: https:\/\/www\.allyachtservice\.com\/sitemap-index\.xml/u,
);
assert.ok(
  !/^Disallow:\s*\//mu.test(robots),
  'Public crawling unexpectedly blocked',
);

const baseIndex = process.argv.indexOf('--base-url');
if (baseIndex !== -1) {
  const base = new URL(process.argv[baseIndex + 1]);
  assert.ok(
    ['127.0.0.1', 'localhost'].includes(base.hostname),
    'Runtime test must be local',
  );
  for (const [, prefix] of alicanteLocales) {
    const path = prefix + alicanteSlug;
    const response = await fetch(new URL(path, base), { redirect: 'manual' });
    assert.equal(response.status, 200, `${path}: runtime status`);
    assert.ok(
      (await response.text()).includes(
        `rel="canonical" href="${origin + path}"`,
      ),
      `${path}: runtime canonical`,
    );
  }
  for (const [source, target] of redirects) {
    for (const suffix of ['', '?seo_probe=1']) {
      const response = await fetch(new URL(source + suffix, base), {
        redirect: 'manual',
      });
      assert.equal(response.status, 301, `${source}: runtime status`);
      const destination = new URL(response.headers.get('location'), base);
      assert.equal(
        destination.pathname,
        target,
        `${source}: runtime destination`,
      );
      assert.equal(
        destination.origin,
        base.origin,
        'Unexpected external redirect',
      );
      assert.equal(
        destination.search,
        suffix,
        `${source}: native query handling changed`,
      );
      const final = await fetch(destination, { redirect: 'manual' });
      assert.equal(final.status, 200, `${source}: target chain/broken`);
      assert.ok(
        (await final.text()).includes(
          `rel="canonical" href="${origin}${target}"`,
        ),
      );
    }
  }
  for (const path of [
    '/this-page-does-not-exist',
    '/fr',
    '/it',
    '/gr',
    '/fr/unknown-service',
  ]) {
    const r = await fetch(new URL(path, base), { redirect: 'manual' });
    assert.equal(r.status, 404, `${path}: must remain genuine 404`);
    assert.ok((await r.text()).includes('Page not found'));
  }
}
log(
  `Technical SEO verified (${preview ? 'preview' : 'indexable'}): ${pages.size} HTML documents, ${sitemapUrls.length} sitemap URLs, ${links} internal page/anchor links, ${redirects.length} exact redirects${baseIndex !== -1 ? '; native Pages runtime 301→200 and intentional 404 tests passed' : ''}.`,
);
