import assert from 'node:assert/strict';
import console from 'node:console';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { URL, URLSearchParams } from 'node:url';
import { webcrypto as crypto } from 'node:crypto';
import { TextEncoder } from 'node:util';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';
import {
  CONSENT_KEY as storageKey,
  LEGACY_CONSENT_KEY,
  readConsent,
} from '../src/utils/consent.ts';

const { Request, Response, FormData } = globalThis;

const root = resolve(import.meta.dirname, '..');
const component = readFileSync(
  resolve(root, 'src/components/CookieConsent.astro'),
  'utf8',
);
const scriptSource = component.match(/<script>([\s\S]*?)<\/script>/u)?.[1];
assert.ok(scriptSource, 'Cookie consent browser script is present');
const browserScript = ts.transpileModule(scriptSource, {
  compilerOptions: {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.CommonJS,
  },
}).outputText;

function loadAnalytics() {
  const contact = { exports: {} };
  const compile = (path) =>
    ts.transpileModule(readFileSync(resolve(root, path), 'utf8'), {
      compilerOptions: {
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.CommonJS,
      },
    }).outputText;
  runInNewContext(compile('src/utils/contact.ts'), {
    exports: contact.exports,
  });
  const analytics = { exports: {} };
  runInNewContext(compile('src/utils/analytics.ts'), {
    exports: analytics.exports,
    require: () => contact.exports,
    URL,
    URLSearchParams,
  });
  return analytics.exports;
}

function browser({
  store = new Map(),
  pathname = '/',
  search = '',
  referrer = 'https://example.org/from?email=referrer@example.com',
} = {}) {
  const analytics = loadAnalytics();
  const handlers = new Map();
  const buttons = Object.fromEntries(
    [
      'settings',
      'accept',
      'reject',
      'preferences',
      'form',
      'analytics',
      'advertising',
      'error',
    ].map((name) => [
      name,
      {
        addEventListener: (_event, handler) => handlers.set(name, handler),
        setAttribute() {},
        querySelector: () => ({ focus() {} }),
        focus() {},
      },
    ]),
  );
  const panel = {
    hidden: true,
    dataset: { measurementId: 'G-3WDX4NP4TW' },
    addEventListener() {},
    querySelector: (selector) =>
      buttons[selector.slice('[data-consent-'.length, -1)],
  };
  const loadedScripts = [];
  const cookies = new Map();
  let reloads = 0;
  const document = {
    referrer,
    querySelector: (selector) =>
      selector.includes('canonical')
        ? { href: `https://www.allyachtservice.com${pathname}` }
        : selector.includes('cookie-consent')
          ? panel
          : buttons.settings,
    head: { append: (script) => loadedScripts.push(script) },
    createElement: () => ({}),
    get cookie() {
      return [...cookies].map(([key, value]) => `${key}=${value}`).join('; ');
    },
    set cookie(value) {
      const [pair] = value.split(';');
      const [name, cookieValue] = pair.split('=');
      if (value.includes('Max-Age=0')) cookies.delete(name);
      else cookies.set(name, cookieValue);
    },
  };
  const window = {
    addEventListener: (event, handler) => handlers.set(event, handler),
  };
  const location = {
    origin: 'https://www.allyachtservice.com',
    hostname: 'www.allyachtservice.com',
    pathname,
    search,
    reload: () => reloads++,
  };
  const localStorage = {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => store.set(key, value),
    removeItem: (key) => store.delete(key),
  };
  runInNewContext(browserScript, {
    document,
    window,
    location,
    localStorage,
    Date,
    URL,
    encodeURIComponent,
    exports: {},
    require: (id) =>
      id.endsWith('/consent')
        ? {
            CONSENT_KEY: storageKey,
            LEGACY_CONSENT_KEY,
            readConsent,
            NO_CONSENT: { analytics: false, advertising: false },
          }
        : analytics,
  });
  return {
    panel,
    loadedScripts,
    cookies,
    window,
    store,
    analytics,
    click: (name) => handlers.get(name)?.(),
    choose(analyticsChoice, advertisingChoice) {
      buttons.analytics.checked = analyticsChoice;
      buttons.advertising.checked = advertisingChoice;
      handlers.get('form')({ preventDefault() {} });
    },
    storageChange: () => handlers.get('storage')({ key: storageKey }),
    get reloads() {
      return reloads;
    },
  };
}

const choice = (visit) => JSON.parse(visit.store.get(storageKey));
const rejectBoth = { analytics: false, advertising: false };
const acceptBoth = { analytics: true, advertising: true };
const analyticsOnly = { analytics: true, advertising: false };
const advertisingOnly = { analytics: false, advertising: true };
const firstVisit = browser({ search: '?email=private@example.com' });
assert.equal(firstVisit.panel.hidden, false);
assert.equal(firstVisit.loadedScripts.length, 0);
assert.equal(firstVisit.window.dataLayer, undefined);
assert.equal(firstVisit.cookies.size, 0);

firstVisit.click('reject');
assert.deepEqual(choice(firstVisit), rejectBoth);
assert.equal(firstVisit.loadedScripts.length, 0);
assert.equal(firstVisit.cookies.size, 0);

const rejectedReturn = browser({ store: firstVisit.store, pathname: '/es' });
assert.equal(rejectedReturn.panel.hidden, true);
assert.equal(rejectedReturn.loadedScripts.length, 0);
rejectedReturn.click('settings');
assert.equal(rejectedReturn.panel.hidden, false);
rejectedReturn.click('accept');
assert.deepEqual(choice(rejectedReturn), acceptBoth);
assert.equal(rejectedReturn.loadedScripts.length, 1);
assert.equal(
  rejectedReturn.loadedScripts[0].src,
  'https://www.googletagmanager.com/gtm.js?id=G-3WDX4NP4TW',
);
const commands = rejectedReturn.window.dataLayer.map((entry) => [...entry]);
assert.equal(Array.isArray(rejectedReturn.window.dataLayer[0]), false);
assert.equal(
  commands.map(([name]) => name).join(','),
  'consent,consent,set,js',
);
assert.equal(commands[0][1], 'default');
assert.equal(commands[1][1], 'update');
assert.equal(
  commands[2][1].page_location,
  'https://www.allyachtservice.com/es',
);
assert.equal(commands[2][1].page_path, '/es');
assert.equal(commands[2][1].page_referrer, 'https://example.org/');
assert.equal(commands[0][2].analytics_storage, 'denied');
assert.equal(commands[1][2].analytics_storage, 'granted');
for (const key of ['ad_storage', 'ad_user_data', 'ad_personalization']) {
  assert.equal(commands[0][2][key], 'denied');
  assert.equal(commands[1][2][key], 'denied');
}
assert.equal(
  commands.some(([name]) => name === 'config' || name === 'event'),
  false,
);
rejectedReturn.click('accept');
assert.equal(rejectedReturn.loadedScripts.length, 1);

for (const pathname of [
  '/ru',
  '/contact',
  '/yacht-survey-tips/check-yacht-steering',
]) {
  const navigated = browser({
    store: rejectedReturn.store,
    pathname,
    search: '?email=private@example.com',
  });
  assert.equal(navigated.loadedScripts.length, 1);
  const pageSet = [...navigated.window.dataLayer[2]];
  assert.equal(
    pageSet[1].page_location,
    `https://www.allyachtservice.com${pathname}`,
  );
  assert.equal(pageSet[1].page_path, pathname);
  assert.equal(
    JSON.stringify(navigated.window.dataLayer).includes('private@example.com'),
    false,
  );
  assert.equal(
    JSON.stringify(navigated.window.dataLayer).includes('referrer@example.com'),
    false,
  );
}

const reloaded = browser({ store: rejectedReturn.store, pathname: '/es' });
assert.equal(reloaded.panel.hidden, true);
assert.equal(reloaded.loadedScripts.length, 1);
reloaded.cookies.set('_ga', 'test');
reloaded.cookies.set('_ga_123', 'test');
reloaded.cookies.set('_gcl_au', 'test');
reloaded.cookies.set('security-token', 'test');
reloaded.click('settings');
reloaded.click('reject');
assert.deepEqual(choice(reloaded), rejectBoth);
assert.deepEqual([...reloaded.cookies.keys()], ['security-token']);
assert.equal(reloaded.reloads, 1);
assert.equal(reloaded.window['ga-disable-G-3WDX4NP4TW'], true);
assert.equal(
  reloaded.window.dataLayer.length,
  4,
  'No withdrawal ping is queued',
);
assert.equal(browser({ store: reloaded.store }).loadedScripts.length, 0);

for (const state of [rejectBoth, acceptBoth, analyticsOnly, advertisingOnly]) {
  const visit = browser();
  visit.choose(state.analytics, state.advertising);
  assert.deepEqual(choice(visit), state);
  for (const pathname of ['/', '/es', '/ru']) {
    const returned = browser({ store: visit.store, pathname });
    assert.equal(returned.loadedScripts.length, Number(state.analytics));
    assert.equal(returned.panel.hidden, true);
    if (state.analytics) {
      assert.equal(
        returned.loadedScripts[0].src,
        'https://www.googletagmanager.com/gtm.js?id=G-3WDX4NP4TW',
      );
      for (const key of ['ad_storage', 'ad_user_data', 'ad_personalization']) {
        assert.equal([...returned.window.dataLayer[1]][2][key], 'denied');
      }
    } else assert.equal(returned.window.dataLayer, undefined);
  }
}

for (const legacy of ['granted', 'denied', 'unknown']) {
  const store = new Map([[LEGACY_CONSENT_KEY, legacy]]);
  const returning = browser({ store });
  assert.equal(returning.panel.hidden, false);
  assert.equal(returning.loadedScripts.length, Number(legacy === 'granted'));
  assert.equal(store.has(storageKey), false);
  returning.choose(legacy === 'granted', false);
  assert.equal(store.has(LEGACY_CONSENT_KEY), false);
  assert.deepEqual(
    choice(returning),
    legacy === 'granted' ? analyticsOnly : rejectBoth,
  );
}
for (const invalid of [
  'null',
  'true',
  '{bad',
  '{"analytics":true}',
  '{"analytics":"true","advertising":false}',
]) {
  const malformed = browser({
    store: new Map([
      [storageKey, invalid],
      [LEGACY_CONSENT_KEY, 'granted'],
    ]),
  });
  assert.equal(malformed.panel.hidden, false);
  assert.equal(malformed.loadedScripts.length, 0);
}

const withdrawing = browser();
withdrawing.click('accept');
withdrawing.choose(true, false);
assert.deepEqual(choice(withdrawing), analyticsOnly);
assert.equal(withdrawing.loadedScripts.length, 1);
assert.equal(withdrawing.reloads, 0);
withdrawing.choose(false, true);
assert.deepEqual(choice(withdrawing), advertisingOnly);
assert.equal(withdrawing.reloads, 1);
assert.equal(browser({ store: withdrawing.store }).loadedScripts.length, 0);
const otherTab = browser({
  store: new Map([[storageKey, JSON.stringify(analyticsOnly)]]),
});
otherTab.store.set(storageKey, JSON.stringify(rejectBoth));
otherTab.storageChange();
assert.equal(otherTab.window['ga-disable-G-3WDX4NP4TW'], true);
assert.equal(otherTab.reloads, 1);

const blockedStorage = browser({
  store: {
    get() {
      throw new Error('blocked');
    },
    set() {
      throw new Error('blocked');
    },
  },
});
blockedStorage.click('accept');
assert.equal(blockedStorage.loadedScripts.length, 0);
assert.equal(blockedStorage.window.dataLayer, undefined);

assert.ok(component.includes('canonical.href'));
assert.equal(component.includes("gtag('config'"), false);
assert.equal(component.includes("gtag('event', 'page_view'"), false);
console.log('Analytics consent and page-view regression passed.');

for (const locale of ['en', 'es', 'ru']) {
  const visit = browser({
    pathname: locale === 'en' ? '/contact' : `/${locale}/contact`,
  });
  const lead = (
    id,
    payload = { ok: true, leadAccepted: true, reference: 'AYS-test' },
  ) =>
    visit.analytics.trackAcceptedEnquiry(
      true,
      payload,
      id,
      locale,
      'pre-purchase-survey',
      'contact-page',
    );
  const quote = () =>
    visit.analytics.trackMeasurement(
      'quote_request_clicked',
      locale,
      'yacht-delivery',
      'delivery-calculator',
    );
  lead('before-consent');
  quote();
  visit.click('reject');
  lead('rejected');
  quote();
  assert.equal(visit.window.dataLayer, undefined);
  visit.click('accept');
  lead('success');
  lead('success');
  lead('honeypot', { ok: true });
  lead('duplicate-backend', { ok: true, reference: 'AYS-test' });
  lead('failed', { ok: false });
  visit.analytics.trackAcceptedEnquiry(
    false,
    { ok: true, leadAccepted: true, reference: 'AYS-test' },
    'http-failed',
    locale,
    'general-enquiry',
    'contact-page',
  );
  visit.analytics.trackMeasurement(
    'survey_estimate_calculated',
    locale,
    'pre-purchase-survey',
    'survey-calculator',
  );
  visit.analytics.trackMeasurement(
    'delivery_estimate_calculated',
    locale,
    'yacht-delivery',
    'delivery-calculator',
  );
  visit.analytics.trackMeasurement(
    'generate_lead',
    locale,
    'customer@example.com',
    'private-message',
  );
  quote();
  for (const [service, source] of [
    ['yacht-delivery', 'survey-calculator'],
    ['yacht-delivery', 'contact-page'],
    ['synthetic@example.invalid', 'delivery-calculator'],
    ['yacht-delivery', 'https://example.invalid/?location=synthetic'],
  ])
    visit.analytics.trackMeasurement(
      'quote_request_clicked',
      locale,
      service,
      source,
    );
  let events = visit.window.dataLayer
    .map((e) => [...e])
    .filter((e) => e[0] === 'event');
  assert.equal(events.filter((e) => e[1] === 'generate_lead').length, 1);
  assert.equal(events.length, 4);
  assert.deepEqual(
    { ...events.find((event) => event[1] === 'quote_request_clicked')[2] },
    {
      page_language: locale,
      service_type: 'yacht-delivery',
      lead_source: 'delivery-calculator',
      send_to: 'G-3WDX4NP4TW',
    },
  );
  assert.doesNotMatch(JSON.stringify(events), /synthetic|location=|wa\.me/u);
  assert.equal(events[0][2].send_to, 'G-3WDX4NP4TW');
  assert.equal(events[0][2].page_language, locale);
  assert.deepEqual(Object.keys(events[0][2]).sort(), [
    'lead_source',
    'page_language',
    'send_to',
    'service_type',
  ]);
  visit.click('reject');
  lead('after-withdrawal');
  quote();
  assert.equal(
    visit.window.dataLayer.filter((e) => e[0] === 'event').length,
    4,
  );
}

const { safeAttribution } = loadAnalytics();
const origin = 'https://www.allyachtservice.com';
for (const referrer of [
  '',
  'https://www.google.com/search?q=private',
  'https://www.bing.com/search?q=private',
  'https://www.instagram.com/profile/private',
  'https://partner.example/path?email=private',
]) {
  const result = safeAttribution(origin, '/es', '', referrer);
  assert.equal(result.page_location, `${origin}/es`);
  assert.equal(
    result.page_referrer,
    referrer ? `${new URL(referrer).origin}/` : '',
  );
}
const tagged = safeAttribution(
  origin,
  '/',
  '?utm_source=Instagram&utm_medium=social&utm_campaign=yacht-surveys&utm_content=bio&utm_term=yacht-surveyor-spain&email=private@example.com&gclid=private',
  '',
);
assert.equal(new URL(tagged.page_location).searchParams.size, 5);
assert.ok(!tagged.page_location.includes('private'));
for (const search of [
  '?utm_source=customer@example.com',
  '?utm_campaign=John-Smith',
  '?utm_term=34695718540',
  '?utm_source=google&utm_source=bing',
  '?utm_content=' + 'x'.repeat(200),
]) {
  assert.equal(
    safeAttribution(origin, '/', search, '').page_location,
    origin + '/',
  );
}
assert.equal(
  safeAttribution(origin, '/ru', '?utm_source=google', origin + '/es')
    .page_location,
  origin + '/ru',
);
assert.equal(
  safeAttribution(origin, '/', '', 'javascript:alert(1)').page_referrer,
  '',
);
const backend = readFileSync(resolve(root, 'functions/api/contact.ts'), 'utf8');
assert.equal((backend.match(/leadAccepted: true/gu) ?? []).length, 1);
assert.ok(
  backend.indexOf('leadAccepted: true') >
    backend.indexOf('await sendContactEmail'),
);
const contactSource = readFileSync(
  resolve(root, 'src/components/ContactForm.astro'),
  'utf8',
);
assert.ok(contactSource.includes('if (submissionInFlight) return'));
assert.ok(
  contactSource.indexOf('trackAcceptedEnquiry(\n') >
    contactSource.indexOf('await response.json()'),
);
for (const [name, event] of [
  ['PrePurchaseSurveyCalculator', 'survey_estimate_calculated'],
  ['YachtDeliveryCalculator', 'delivery_estimate_calculated'],
]) {
  const source = readFileSync(
    resolve(root, `src/components/${name}.astro`),
    'utf8',
  );
  assert.equal(
    (source.match(new RegExp(`trackMeasurement\\(\\s*'` + event, 'gu')) ?? [])
      .length,
    1,
  );
  assert.ok(
    source.search(new RegExp(`trackMeasurement\\(\\s*'${event}'`, 'u')) >
      source.indexOf('result.hidden = false'),
  );
  assert.equal(
    (source.match(/trackMeasurement\(\s*'quote_request_clicked'/gu) ?? [])
      .length,
    1,
  );
  assert.match(
    source,
    /link\.addEventListener\('click', \(\) => \{\s*if \(hasSavedEstimate\)/u,
  );
}
console.log(
  'Attribution and consent-gated EN/ES/RU lead/calculator/quote-intent events passed (mocked; no emails or Google events sent).',
);

// Execute the real Function with mocked validation, Turnstile, cache and Gmail.
// No network request or email is made, including on the successful path.
for (const scenario of [
  'sent',
  'honeypot',
  'invalid',
  'turnstile',
  'email-failed',
  'duplicate',
  'rate',
]) {
  let sends = 0;
  const module = { exports: {} };
  class MockEmailError extends Error {
    code = 'test';
    status = 503;
  }
  const code = ts.transpileModule(backend, {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.CommonJS,
    },
  }).outputText;
  runInNewContext(code, {
    exports: module.exports,
    require: (name) =>
      name.includes('contact-form')
        ? {
            CONTACT_FORM_LIMITS: { requestBytes: 4500000 },
            validateContactForm: async () => ({
              isHoneypot: scenario === 'honeypot',
              errors: scenario === 'invalid' ? { email: 'Invalid' } : {},
              submission: {
                submissionId: 'mock-id',
                reference: 'AYS-mock',
                attachments: [],
                service: 'general-enquiry',
                source: 'contact-page',
              },
            }),
          }
        : name.includes('turnstile')
          ? {
              verifyTurnstile: async () => ({
                success: scenario !== 'turnstile',
                reason: 'test',
              }),
            }
          : {
              EmailDeliveryError: MockEmailError,
              sendContactEmail: async () => {
                sends++;
                if (scenario === 'email-failed') throw new MockEmailError();
              },
            },
    Request,
    Response,
    TextEncoder,
    crypto,
    Uint8Array,
    URL,
    console: { log() {}, error() {} },
    caches: {
      default: {
        match: async (key) =>
          (scenario === 'duplicate' && key.url.includes('/submission/')) ||
          (scenario === 'rate' && key.url.includes('/rate/')),
        put: async () => {},
      },
    },
  });
  const request = new Request('https://www.allyachtservice.com/api/contact', {
    method: 'POST',
    headers: { Origin: 'https://www.allyachtservice.com' },
    body: new FormData(),
  });
  const response = await module.exports.onRequestPost({
    request,
    env: {},
    waitUntil() {},
  });
  const body = await response.json();
  assert.equal(body.leadAccepted === true, scenario === 'sent', scenario);
  assert.equal(
    sends,
    ['sent', 'email-failed'].includes(scenario) ? 1 : 0,
    scenario,
  );
}
console.log(
  'Real Contact Function mocked acceptance/rejection boundary passed.',
);
