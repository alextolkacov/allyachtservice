import assert from 'node:assert/strict';
import console from 'node:console';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { URL } from 'node:url';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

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
    module: ts.ModuleKind.None,
  },
}).outputText;

function browser({ store = new Map(), pathname = '/', search = '' } = {}) {
  const handlers = new Map();
  const buttons = Object.fromEntries(
    ['settings', 'accept', 'reject'].map((name) => [
      name,
      {
        addEventListener: (_event, handler) => handlers.set(name, handler),
        focus() {},
      },
    ]),
  );
  const panel = {
    hidden: true,
    dataset: { measurementId: 'G-3WDX4NP4TW' },
    querySelector: (selector) =>
      selector.includes('accept') ? buttons.accept : buttons.reject,
  };
  const loadedScripts = [];
  const cookies = new Map();
  let reloads = 0;
  const document = {
    referrer: 'https://example.org/from?email=referrer@example.com',
    querySelector: (selector) =>
      selector.includes('cookie-consent') ? panel : buttons.settings,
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
  const window = {};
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
  };
  runInNewContext(browserScript, {
    document,
    window,
    location,
    localStorage,
    Date,
    URL,
    encodeURIComponent,
  });
  return {
    panel,
    loadedScripts,
    cookies,
    window,
    store,
    click: (name) => handlers.get(name)?.(),
    get reloads() {
      return reloads;
    },
  };
}

const storageKey = 'ays:analytics-consent:v1';
const firstVisit = browser({ search: '?email=private@example.com' });
assert.equal(firstVisit.panel.hidden, false);
assert.equal(firstVisit.loadedScripts.length, 0);
assert.equal(firstVisit.window.dataLayer, undefined);
assert.equal(firstVisit.cookies.size, 0);

firstVisit.click('reject');
assert.equal(firstVisit.store.get(storageKey), 'denied');
assert.equal(firstVisit.loadedScripts.length, 0);
assert.equal(firstVisit.cookies.size, 0);

const rejectedReturn = browser({ store: firstVisit.store, pathname: '/es' });
assert.equal(rejectedReturn.panel.hidden, true);
assert.equal(rejectedReturn.loadedScripts.length, 0);
rejectedReturn.click('settings');
assert.equal(rejectedReturn.panel.hidden, false);
rejectedReturn.click('accept');
assert.equal(rejectedReturn.store.get(storageKey), 'granted');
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
assert.equal(commands[2][1].page_referrer, '');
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
reloaded.click('settings');
reloaded.click('reject');
assert.equal(reloaded.store.get(storageKey), 'denied');
assert.equal(reloaded.cookies.size, 0);
assert.equal(reloaded.reloads, 1);
assert.equal(
  [...reloaded.window.dataLayer.at(-1)][2].analytics_storage,
  'denied',
);
assert.equal(browser({ store: reloaded.store }).loadedScripts.length, 0);

assert.ok(component.includes('location.pathname'));
assert.equal(component.includes("gtag('config'"), false);
assert.equal(component.includes("gtag('event', 'page_view'"), false);
console.log('Analytics consent and page-view regression passed.');
