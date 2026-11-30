# Pre-purchase survey SEO and conversion — Sprint 04

Last reviewed: 2026-11-30

## Scope and initial state

Local owner-review implementation, not a deployment or a claim of improved
rankings. Started on `main` at `ec427a0` (Implementing GA4), with 50 dirty paths
from Sprints 01–03. Recorded their SHA-256 values and captured pre-edit content
of overlapping files. Used the current tree because a clean worktree would omit
the earlier uncommitted dependencies. No reset, staging, commit, push, remote
fetch, provider change or indexing request.

English is the source for equivalent ES/RU service meaning. The three existing
pre-purchase URLs, layout, design tokens, images, header/footer, route map,
schema identity and Contact/calculator/consent domain logic are unchanged.

## Evidence and search intent

The owner supplied the original Performance, Coverage and Breadcrumbs exports
during this sprint. Originals were read in place, unchanged. Verified hashes,
sheet/cell ranges, filters, aggregation caveats and complete baseline are in
[SEO Growth Baseline](SEO_GROWTH_BASELINE.md). Earlier sprint notes about not
finding exports describe their earlier evidence state, not their availability
after this handoff.

The Performance workbook's actual daily range is **28 December 2025–28 November
2026**, Web (text-based), filter label Last 12 months. Canonical page references:

| Page                      | Clicks | Impressions | Recomputed CTR | Exported position |
| ------------------------- | -----: | ----------: | -------------: | ----------------: |
| `/pre-purchase-survey`    |      2 |         394 |          0.51% |             32.07 |
| `/es/pre-purchase-survey` |      1 |         253 |          0.40% |             25.22 |
| `/ru/pre-purchase-survey` |      0 |           3 |          0.00% |              7.67 |

These are whole-export-period page rows, **not a 28-day page baseline**. RU is
too sparse to infer strong rankings. Site-wide query rows support the concepts
pre-purchase yacht survey and inspección precompra de embarcaciones. The larger
`superyacht pre purchase survey` count is not evidence of approved capability.
No superyacht targeting or new size claim was added. Country/device tabs are
site-wide and cannot be joined to these individual URLs.

Read-only GSC access independently returned finalized **25–27 November** only,
without filters/comparison: EN 0 clicks/9 impressions/position 38.11; ES 0/13/22.31;
RU no rows (unknown, not measured zero). The English exact pre-purchase query
had two impressions at position 17; the Spanish precompra query had four at
37.5. This small sample supports conservative improvements, not keyword-volume
or ranking forecasts. Successful organic enquiries remain unknown; GA4
property reception and Enhanced Measurement review remain Sprint 01 follow-ups.

### Limited search/competitor review, 30 November 2026

Searched pre-purchase yacht survey Spain, yacht surveyor Alicante, marine
surveyor Costa Blanca, inspección precompra de embarcaciones and inspección
precompra de yates. This is a limited current search sample, not a controlled
Google location/device rank study or a competitor-qualification audit.

| Source                                                                                                | Observed structure and practical conclusion                                                                                                                                 |
| ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [AB Surveyors](https://ab-surveyors.com/yacht-pre-purchase-surveys-spain)                             | Separates scope, attendance restrictions, cost factors and quotation information. Make arrangements and exclusions easy to understand without copying its claims.           |
| [Baseline Yacht Surveys](https://www.baseline-yachts.com/yacht-surveys)                               | Explains preparation, observations afloat/ashore, maintenance context and illustrated reporting. Connect records and report usefulness to the existing service explanation. |
| [Salomon Marine Surveys, Spanish](https://salomonmarinesurveys.com/es/inspeccion-precompra-yate.html) | Uses natural precompra vocabulary, a buyer-preparation checklist and early enquiry paths. Clarify the information to send, retaining AYS's own operating scope.             |
| [ITB Surveyors, Spanish](https://www.itbsurveyors.com/inspeccion-precompra-embarcaciones.html)        | Uses embarcaciones, accessible systems, a short process and visible direct contact. Prefer useful buyer language over mechanically repeating surveyor keywords.             |

Existing AYS coverage already compares well on inspected systems, common
defects, cost factors and qualifications. Competitor text, pricing, timeframes,
testing capability and professional designations were not adopted as AYS facts.
Use the established inspector/surveyor terminology; no new perito naval or
regulated-role identity is inferred from search results.

## Page audit and implemented improvements

- **EN:** Strong existing title/H1, system cards and report/cost sections were
  retained. Generic quote wording and a hero size claim were less useful than
  explicit quotation intent and accessible-condition scope. Missing records
  context and sea-trial permissions/skipper/reliability caveats were added.
- **ES:** Existing precompra title/H1 and detailed sections were retained.
  Description now naturally uses embarcaciones, Altea/Alicante and a quotation
  invitation. Scope, technical records, access/operational boundaries and
  sea-trial arrangements now match the improved English intent.
- **RU:** Retained established сюрвейерский осмотр terminology and effective
  title/H1. Replaced the vague request-inspection CTA with a quotation request.
  Expanded the existing permissions/safety wording with skipper, reliability,
  records and cost qualifications rather than replacing the page.

All three introductions now establish the Altea/Alicante base, Costa Blanca
context and Mediterranean assignments by arrangement. System coverage remains
conditional on construction, safe access and agreed scope. Notes distinguish
visual/operational observations from separate specialist work, dismantling,
internal engine examination and destructive testing.

The existing process is clarified, not replaced with a new mandatory workflow:
initial yacht details and quotation; access/logistics; agreed inspection;
arranged haul-out/sea trial or discussion as currently presented; report and
findings discussion where included. RU retains its existing placement of an
initial findings discussion before report delivery. No fixed survey duration
was invented. Existing normal 48-hour reporting qualifications remain; no new
report language promise, deadline, insurer acceptance or defect-discovery
guarantee was added.

Technical-document sections explain available service records, repair history
and previous reports. They explicitly do not verify legal title, ownership,
registration or VAT status, and records do not prove present condition. The
report explanation now names scope, inspection conditions, access/testing
limitations and further investigation.

### Final metadata

Existing titles and H1s already identify the service and Spain appropriately;
they were deliberately retained. Only descriptions changed, also flowing to
Open Graph/Twitter through the existing SEO component.

| Locale | Title                                                        | H1                                               | Description                                                                                                                                                 |
| ------ | ------------------------------------------------------------ | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| EN     | Pre-Purchase Yacht Survey in Spain \| All Yacht Service      | Pre-Purchase Yacht Survey in Spain               | Pre-purchase yacht surveys in Spain from Altea, Alicante. Assess accessible condition before buying, with a photographic report. Request a survey quote.    |
| ES     | Inspección precompra de yates en España \| All Yacht Service | Inspección precompra de yates en España          | Inspección precompra de embarcaciones en España desde Altea, Alicante. Conozca el estado observado del yate y solicite un presupuesto con alcance acordado. |
| RU     | Предпокупочный осмотр яхт в Испании \| All Yacht Service     | Предпокупочный сюрвейерский осмотр яхт в Испании | Предпокупочный осмотр яхты в Испании: оценка доступных конструкций и систем, отчёт с фотографиями. База в Альтеа, Аликанте. Запросите стоимость.            |

Description lengths are 152/155/144 characters; these are not promises about
Google's chosen snippet or truncation. No FAQPage, review/rating, price or new
qualification schema was added. No FAQ section was added merely to repeat the
existing scope, cost and report sections.

## Conversion, links and trust

- Hero/final buttons explicitly request a pre-purchase quotation in each
  language. Existing `createContactHref` service/source values remain intact,
  including the existing RU final source (`pre-purchase-survey-final`).
- Final copy asks for listing/model, length, age, location, dates, haul-out/sea
  trial needs and known concerns. It does not promise availability or a fixed
  price. Existing localized calculator, WhatsApp and direct-contact paths stay.
- Added exactly three contextual article links per service page: documents
  before survey, planning a sea trial, and propeller/shaft inspection. Selected
  articles and all hubs already link back to their localized pre-purchase
  service; verified those links instead of adding repetitive article CTAs.
  Article content, dates, archive ordering and images are unchanged.
- Aleksandrs' personal approved qualification, 20+ years of engineering/QA/
  management context, compact credentials and certificate implementation are
  retained. No company IIMS certification claim or standalone logo returned.
- Sprint 03 relationship note is unchanged, still subject to owner review.
  No new conflict procedure, ownership claim or guarantee was introduced.

## Unresolved decisions at Sprint 04 and deferred work

The [Sprint 05.1 review](SERVICE_LIMITS_RELEASE_REVIEW.md) supersedes the
commercial length blocker below. The following records the Sprint 04 status.

The [Sprint 03 size inventory](SERVICE_POSITIONING_REVIEW.md) still applies:
About says 24 m; survey body copy says 40 m; EN/ES delivery says 40 m. Removed
the 40 m claim from EN/ES pre-purchase hero summaries without selecting a new
limit. Existing detailed body claims and calculator limits were not changed or
amplified; they still require owner confirmation. This is not a declaration that
all published size claims are correct. Relationship wording also still needs
review. No pending decision was marked approved.

Sprint 05/later: optimize other commercial pages only under their own scope;
resolve business-size/capability dependencies and previous analytics/legacy-host
release gates. Sprint 07: consider an authentic, permission-cleared, redacted
sample report or case study. Do not create fictional evidence or testimonials.
Coverage export totals do not identify the affected URLs, so URL-specific
indexing investigation remains an evidence-dependent follow-up, not a content fix.

## Measurement after owner-authorized publication

Define **T** as the first full day with the reviewed artifact live, not the local
edit date. Obtain a fresh exact-page Web-search export for baseline T−28 through
T−1, all three canonical paths and matching filters. The supplied whole-period
Pages sheet cannot reconstruct that 28-day page baseline. Record deployment
commit/date, property, filters, timezone, export date, source hashes and whether
the newest dates are finalized. Keep the three-day sample separate.

| Review | Matching 28-day window | Earliest practical review after approximately three days' finalization delay |
| ------ | ---------------------- | ---------------------------------------------------------------------------- |
| 28-day | T through T+27         | T+30 or later                                                                |
| 56-day | T+28 through T+55      | T+58 or later                                                                |
| 84-day | T+56 through T+83      | T+86 or later                                                                |

Compare each window with the baseline and previous window. Track clicks,
impressions, recomputed CTR, query/page position, country/device segments when
actually exported together, canonical/legacy URL distribution, and consenting
organic sessions with accepted `generate_lead`. Keep qualified enquiries and
paid assignments in private owner records. No historical lead count is known.
Do not divide all enquiries by GSC clicks, average CTR rows or join independent
country and page tables. Note seasonality, low samples, device mix and concurrent
Sprint 01–03 deployment/redirect changes as attribution limitations. No ranking,
traffic or conversion increase is promised. This plan does not schedule jobs or
authorize provider changes or indexing requests.

## Sprint 04 manifest and validation

Created: this review and `scripts/check-pre-purchase-survey.mjs`.

Modified:

- `src/data/pre-purchase-survey.ts`
- `src/data/es/pre-purchase-survey.ts`
- `src/data/ru/pre-purchase-survey.ts`
- `src/pages/pre-purchase-survey.astro`
- `scripts/check-spanish-localisation.mjs`, `scripts/check-russian-localisation.mjs`
- `package.json` (adds `check:pre-purchase`, no dependency change)
- `docs/SEO_GROWTH_BASELINE.md`, `docs/README.md`, `docs/TESTING_AND_QUALITY.md`

No new content system, component abstraction or architectural decision; no ADR
needed.

### Local validation results

- `PUBLIC_SITE_INDEXABLE=false npm run build`, then `check:pre-purchase`,
  `check:i18n`, `check:legal`, `check:credentials`, `check:positioning` and
  `node scripts/check-technical-seo.mjs --preview`: passed.
- `PUBLIC_SITE_INDEXABLE=true npm run build`, then `check:seo`,
  `check:pre-purchase` and `check:positioning`: passed. Both builds retain
  103 HTML documents / 102 sitemap URLs; the final link audit checks 6,014
  internal page/anchor links. All nine added contextual links resolve.
- Existing exact redirects were also tested using local Wrangler Pages on
  127.0.0.1, with `node scripts/check-technical-seo.mjs --base-url ...`:
  all 66 rules passed native 301→200, query-preservation and intentional-404
  checks. No remote Cloudflare operation occurred.
- `check:analytics`, `check:calculators`, `check:credentials`, `check:docs`,
  formatting, ESLint, Astro/Function TypeScript and `git diff --check`: passed.
  Astro reported 256 files with zero errors/warnings/hints. A format-check
  attempt encountered the known intermittent macOS `EPERM` reading the
  unchanged certificate PDF; an ordinary retry passed, with no permission,
  asset or configuration change.
- Final artifact retains self-canonicals, reciprocal EN/ES/RU hreflang and
  English x-default, localized Open Graph/Twitter, one H1, Service/provider
  and BreadcrumbList schema and sitemap inclusion. Business/Person IDs are
  unchanged; the EN Service description follows the changed page description
  through the existing implementation. No new schema type or entity was added.
- Browser rendered-DOM checks covered 36 combinations: service, Survey Tips
  hub, Contact and survey calculator × EN/ES/RU × 390/820/1440 px. No horizontal
  overflow, broken completed images or captured console errors. Representative
  visual inspection covered each language's hero and mobile records text;
  screenshots were not automated tests.
- Actual EN/ES/RU hero clicks selected `pre-purchase-survey` on the matching
  Contact page and preserved `pre-purchase-survey-hero`. Equivalent-page language
  clicks went EN→ES→RU. A synthetic 12 m sailing/base/afloat calculation worked
  and transferred its estimate to Contact in all three languages with
  `source=survey-calculator`, while analytics was rejected. No Google script
  loaded. Cookie settings reopened and rejection remained functional.
- Local Contact correctly shows submission disabled without a public Turnstile
  key. No customer data, form POST, real email, live Turnstile challenge or GA4
  event was submitted. The existing mocked real-Function/analytics regression
  passed; live delivery/property reception is not established by browser QA.
- Of the initial 50 dirty paths, 43 remain byte-identical. Seven intentionally
  overlapping files are the English route (retaining the Sprint 03 relationship
  component), two localization scripts, package scripts, docs index, testing
  guide and baseline. The localization-script deltas are exactly their new
  description fixtures, with prior assertions preserved. The manifest above
  contains 12 Sprint 04 files (two new, ten modified); 55 total dirty paths
  remain including earlier sprints. No earlier functionality was reverted.

The local indexable artifact is **not release approval**. Resolve/review the
Sprint 03 business claims and outstanding external checks before publication.
No commit, push, deployment, provider/DNS change or indexing request occurred.
