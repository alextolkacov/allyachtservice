# Technical SEO issue register — Sprint 02

Last reviewed: 2026-11-30

## Scope and evidence

Audited local `main` at `ec427a0` with the 19 pre-existing Sprint 01 files preserved.
No separate worktree was needed: Sprint 02 changes do not edit those files; their
before/after SHA-256 values are compared at handoff. No deployment or provider setting
change is part of this sprint. GA4 property reception remains unresolved in Sprint 01.

Sources:

- [Machine-readable inventory](../ops/legacy-url-inventory.json): exact source URLs,
  language/topic, A–F classification, live status/error, target, evidence, traffic
  limitations and action. This is not a redirect generator or a second router.
- Existing [cross-host CSV](../ops/legacy-language-redirects.csv), unchanged. Its rows
  are provider-import candidates, not proof that every source existed or is active.
- [Historical English page](https://www.allyachtservice.com/en/pre-purchase-yacht-survey)
  and [Spanish page](https://www.allyachtservice.com/es/inspeccion-precompra): the search
  fetch returned cached legacy navigation, identifying exact URLs and page topics.
  Direct GET probes, separately, established their current 404 responses. Cached search
  content is not treated as a live 200 or evidence of clicks/backlinks.
- Git `a36598f` intentionally removed FR/IT/GR placeholder language landings. The older
  navigation also identifies specific service pages beyond those placeholders.
- Live canonical sitemap, robots and direct GET checks on 30 November: every one of
  the 102 sitemap URLs returned 200, index/follow, self-canonical and no X-Robots-Tag.
  These are dated audit observations, not invariant page-count requirements.
- Authorized GSC property `sc-domain:allyachtservice.com`: the available read-only
  connector is restricted to finalized **25–27 November 2026**, no comparison. It
  exposes performance opportunities/page insights, not coverage/URL Inspection. The
  named EN/ES legacy pre-purchase pages returned no rows in that short window; that
  does not establish no historical value.

The four owner-named workbooks were not found in project/Desktop/Documents/Downloads
filename searches. The historical **104 clicks / 6,879 impressions / 1.51% CTR**,
**92 indexed / 99 non-indexed**, breakdown **42 404 / 36 canonical alternatives /
3 redirects / 8 crawled / 10 discovered**, and **17 valid / zero invalid breadcrumbs**
are previously supplied values, not independently verified current measurements.
The individual 42, 8 and 10 URL examples remain missing. Do not equate the recovered
navigation URLs with those report populations or try to fill their identities by inference.

## Inventory decisions and redirects

The inventory has 98 records: **96 legacy/candidate URLs and two current canonical
controls** (`/es`, `/ru`). This consists of 42 URLs recovered from historical navigation
plus 56 existing cross-host CSV rows. Classification on the audit date:

| Category                         | Records | Decision                                                            |
| -------------------------------- | ------: | ------------------------------------------------------------------- |
| A — equivalent current page      |      33 | Exact native Pages 301; slash variants included                     |
| B — relevant without equivalent  |       0 | None established by available evidence                              |
| C — retired language landing     |       6 | Keep 404; no replacement translation                                |
| D — already correctly redirected |       2 | Spanish root and historical pre-purchase subdomain URL; leave alone |
| E — current canonical control    |       2 | `/es`, `/ru`, unchanged                                             |
| F — unknown/unverified           |      55 | `/en` plus 54 cross-host probes that timed out; no speculative rule |

[public/_redirects](../public/_redirects) is Cloudflare Pages' native static redirect
mechanism, not a client router. It contains 33 topic-level moves, each in exact
non-slash and slash forms (66 rules). No wildcard, SPA rewrite or language-wide
fallback is used. All destinations are real generated canonical pages.

- EN: `/en/home` → `/`; pre-purchase-yacht-survey → `/pre-purchase-survey`;
  insurance-yacht-survey → `/insurance-survey`; yacht-delivery-mediterranean →
  `/yacht-delivery`; buyer-representation-yachts → `/buyer-representation`; about → `/about-us`.
- ES: `/es/inicio` → `/es`; inspeccion-precompra → `/es/pre-purchase-survey`;
  inspeccion-aseguradoras → `/es/insurance-survey`; traslado-de-yates → `/es/yacht-delivery`;
  representacion-del-comprador → `/es/buyer-representation`; acerca-de → `/es/about-us`.
- RU: six exact historical Cyrillic paths map to the matching Russian homepage,
  pre-purchase, insurance, delivery, buyer and About routes. The inventory and native
  rules retain their exact percent-encoded source paths; no new Cyrillic route is created.
- FR/IT/GR: the five identified service/company pages per language map individually
  to the equivalent English pre-purchase, insurance, delivery, buyer and About pages.
  Rationale: the service still exists, but no current translation exists. These are
  content-topic replacements, not translated equivalents and are never added to hreflang.

Deliberately retained 404s: `/fr`, `/it`, `/gr`, `/fr/accueil`, `/it/home`,
`/gr/αρχική` (retired language landings), `/en` (unverified landing equivalence), random
unknown URLs and unlisted former-language paths. No 410 is introduced. No unrelated
service URL is sent to a homepage. Existing `es.`/`ru.` host redirect artifacts and
host/HTTPS rules are unchanged. Native Pages retains query strings on same-site
redirects (tested only with harmless `seo_probe=1`); no query interpolation, logging,
cross-host forwarding code or additional tracking is introduced. Sprint 01 sanitization
continues to exclude arbitrary queries from analytics.

## Issue register

| ID / priority / category   | Verified evidence and impact                                                                                                        | Correction/status                                                                                                 | Remaining verification                                                                               |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| T01 / P1 / redirects       | 33 historical page paths return 404 although their topic has a current equivalent; useful commercial navigation signals can be lost | Fixed locally with native exact 301s; targets live 200                                                            | Owner review/deploy, then live 301→200 and subsequent GSC crawl                                      |
| T02 / P1 / legacy hosts    | Only two of 56 CSV sources returned the expected 301; 54 timed out during bounded GET checks, including Russian host                | CSV unchanged; timeout is NOT proof of DNS failure, 404 or inactive redirect                                      | Owner/provider verify HTTPS, rule activation and all required source paths; no provider changes made |
| T03 / P2 / structured data | Two older EN articles (deck-moisture-soft-spots and shiny-hull) had named Person authors without the stable Person ID               | Added existing About Person ID only; article text, schemas' existing IDs and dates unchanged                      | Local JSON-LD/identity regressions; live after review/deployment                                     |
| T04 / P2 / GSC follow-up   | Missing historical coverage URL examples prevent assigning causes to the 8 crawled / 10 discovered URLs                             | Evidence gap documented; no mass rewrite or noindex changes                                                       | Export those groups with dates, last crawl, user/Google canonicals; inspect each URL                 |
| T05 / P2 / internal links  | Existing SEO checks did not audit every internal anchor or all native redirect behavior                                             | Added dynamic full-build link/anchor and reachability checks, source/target/loop checks and native runtime probes | Run the new checks whenever adding a page or move                                                    |

Canonical, hreflang, indexability, sitemap and robots audit: no correction was needed.
Production-mode ordinary pages, including legal pages, remain indexable per existing
policy; 404 remains noindex/nofollow and absent from sitemap. Preview-mode ordinary
pages remain noindex/nofollow. Robots allows public crawling and references the canonical
sitemap index; it is not used to hide errors. The preview artifact's sitemap still
lists the potential canonical production URLs, as before; do not submit preview hosts.
No canonicals, hreflang groups, sitemap serializer, legal-page policy or robots file changed.
Existing internal page/anchor checks pass: no direct link corrections were needed.

## Crawled/discovered follow-up and later content sprints

For each actual example, record current HTTP/robots/canonical/hreflang/sitemap/link
reachability, last crawl/publication dates and Google-selected canonical. Technical
failures justify focused fixes; a recently published, technically valid URL may need
monitoring. A canonical alternative or redirect is not automatically an error. Indexable
does not mean indexed. No rankings or reindexing improvement is claimed.

The small available GSC sample supports later **review**, not automatic rewriting:

- Delivery calculator: 86 impressions, zero clicks, average position 15.53 on 25–27
  November; review snippet/intent in the planned commercial content sprint.
- `superyacht pre purchase survey`: documents article 5 impressions/position 3.6,
  commercial pre-purchase page 4/35, hub 3/22.67. This is a possible intent overlap,
  not proof those pages are among the non-indexed group. Preserve ranking article copy
  and assess service scope before any future change. No content optimization was made here.

## Reproducible validation

No hardcoded article/sitemap totals are used in the new checker. It discovers built
documents and child sitemaps, checks self-canonicals/robots, valid/unique supported
hreflang, every internal page/anchor destination and reachability from home, stable
Business/Person/provider IDs and breadcrumb targets. Existing `check:seo` additionally
checks reciprocal hreflang, unique metadata and the existing cross-host CSV.

```sh
PUBLIC_SITE_INDEXABLE=false npm run build
node scripts/check-technical-seo.mjs --preview
npm run check:legal
npm run check:i18n
PUBLIC_SITE_INDEXABLE=true npm run build
npm run check:seo
WRANGLER_SEND_METRICS=false npx wrangler pages dev dist --ip 127.0.0.1 --port 4332
# In a second terminal, while the local server runs:
node scripts/check-technical-seo.mjs --base-url http://127.0.0.1:4332
```

The last command sends GETs only to localhost: every exact rule must return 301, target
must return 200 without another redirect, with/without a harmless query; intentional
missing routes must return actual 404 content. It does not change Cloudflare, send an
enquiry or request indexing. Preview and indexable builds are tested separately, with
the legal/i18n scripts expecting the preview build. Also run the existing format,
typecheck, lint, docs, analytics, calculators, credential and diff checks.

Browser QA covers representative home/service/recent article routes in EN/ES/RU at
390/820/1440 px for navigation, language links and console errors. Screenshots are not
automated tests. Provider-origin redirects cannot be made live or fully proven with
localhost tests. Original exports, provider checks and post-deployment GSC inspection
remain owner actions. Do not request indexing or change settings without authorization.

### Validation result, 30 November 2026

Both build modes passed. Format, Astro/Function TypeScript (zero diagnostics), ESLint,
documentation, analytics mocks, EN/ES/RU localization, legal, calculator, credential,
SEO and `git diff --check` checks passed. The new native runtime suite passed all 66
exact rules, including query retention and percent-encoded legacy paths, plus genuine
404 checks. The generated output remained 103 HTML documents / 102 sitemap URLs;
6,099 internal page/anchor links passed and all public pages were reachable from home.
All 19 pre-existing Sprint 01 file hashes matched their pre-sprint values.

Browser samples covered 27 locale/page/viewport combinations plus actual EN→ES→RU
service-switcher clicks and a legacy-to-current navigation. No console errors were
reported. One initial tablet overflow measurement did not reproduce on a focused
local or production recheck. The Mac intermittently raised EPERM on unchanged assets
and dependencies (including two asset reads in the local server log); command reruns
passed without changing assets or permissions. Recheck on a stable local environment
before release; do not misdiagnose these access errors as confirmed production defects.
No local validation proves Google indexing or legacy-host provider activation.
