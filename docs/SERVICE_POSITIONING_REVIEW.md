# Service positioning review — Sprint 03

Last reviewed: 2026-11-30

## Status and evidence

The shared-operator wording below records Sprint 03 as implemented then. It is
superseded for the local candidate by the [Sprint 11 migration](LEGAL_OPERATOR_MIGRATION_SPRINT_11.md).

Local implementation for owner review, **not release approval**. At the start,
`main` and the locally recorded `origin/main` pointed to `ec427a0` (Implementing
GA4). There were 27 uncommitted Sprint 01/02 files, recorded by SHA-256 before
editing. Those changes are not commits on this branch; Git alone does not prove
which earlier artifacts are deployed. No remote fetch, commit, push, deployment
or provider change was performed for this sprint.

Sources: current [business rules](BUSINESS_AND_LEGAL.md),
[project specification](PROJECT_SPECIFICATION.md),
[legal configuration](../src/data/legal.ts), [site facts](../src/data/site.ts),
EN/ES/RU page/data modules, [route map](../src/data/navigation.ts),
[calculator implementation](features/CALCULATORS.md) and existing relationship
disclosures on About, Buyer Representation and Yachts for Sale. This review does
not approve new business facts or replace the legal configuration.

## Implemented and verified against current sources

- Retained the effective EN/ES/RU surveyor H1s and existing SEO titles. The hero
  now focuses on pre-purchase assessment, observed condition and agreed scope,
  identifies Altea/Alicante and qualifies Mediterranean work by arrangement.
- Added two existing-style hero buttons: a service-selected quotation enquiry
  and the localized pre-purchase page. The existing homepage Contact button now
  selects that service too. Both use `createContactHref`, with `home-hero` and
  `home-contact` source values. These are navigation attribution, not new
  analytics events. Direct phone, WhatsApp, email and calculator paths remain.
- Pre-purchase remains the first service card, followed by insurance and
  valuation/damage. Descriptions distinguish accessible assessment, insurer
  decisions, technical buyer support versus brokerage/legal advice, and
  operational delivery arrangements. No detailed service-page rewrite.
- Replaced Yachts for Sale in desktop/mobile primary navigation with localized
  Survey Tips. The shared footer navigation follows the same data. Removed the
  sales card; six complete cards remain, with no blank grid placeholder.
- Preserved all three Yachts for Sale URLs, their indexing behavior, metadata,
  images and relationship/conflict disclosures. Added contextual links from
  each Buyer Representation page; existing Contact guidance links remain.
- Named Aleksandrs personally alongside the homepage IIMS qualification, added
  the missing explicit IIMS reference in the Russian trust list, and linked to
  localized About evidence. Qualification wording, certificate assets, native
  viewer and compact credential components remain unchanged.
- Corrected the Business schema description: it previously used the personal
  `siteConfig.professionalDescription` (IIMS-certified surveyor/licensed captain).
  It now uses a separate factual `businessDescription` for surveying/technical
  support and the Altea base. Personal wording remains intact; neither stable
  Business/Person ID nor the schema structure changed.
- Added concise homepage relationship text and a shared localized pre-purchase
  relationship note. These restate the already published facts: the brands
  share the legal operator, technical impartiality is not separate corporate
  ownership, relationships are disclosed before appointment, the client can
  choose another surveyor, and findings serve the commissioning client within
  the agreed scope. Existing fuller conflict-management statements remain.

The relationship additions are **owner-review wording before publication**.
They do not create a new procedure, guarantee, contractual duty or approved
change to the existing independence policy. No ADR is needed: architecture,
stable identities and the existing business policy have not changed.

## Size discrepancies at Sprint 03 — resolved in Sprint 05.1

The owner subsequently confirmed 40 m for surveying and 24 m for delivery.
The table below records the original discrepancy and decision state, not
current instructions. See the [Sprint 05.1 inventory and release checklist](SERVICE_LIMITS_RELEASE_REVIEW.md)
for actual corrections. It does not establish licence particulars.

The current business/legal documentation does **not** establish an approved
numerical survey or delivery limit. The task's proposed 40 m surveys / 24 m
delivery cannot by itself be treated as confirmed. No size claim or calculator
range was changed. Existing copy and calculation support are evidence of
implementation, not proof of licence authority or operational approval.

| Current wording / implementation                                              | Source                                                                                                                                                | Language | Proposed correction and verification                                                                                                                                     |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Services “up to 24 metres”                                                    | [About route](../src/pages/about-us.astro)                                                                                                            | EN       | Await separate survey/delivery limits; not verified; owner approval required.                                                                                            |
| Services “hasta 24 metros”                                                    | [About data](../src/data/es/about-us.ts)                                                                                                              | ES       | Same conflict; do not infer a universal 24 m limit.                                                                                                                      |
| Survey services “до 24 метров”                                                | [About data](../src/data/ru/about-us.ts)                                                                                                              | RU       | Conflicts directly with RU pre-purchase 40 m; owner approval required.                                                                                                   |
| Pre-purchase “up to 40 metres” in summary/body                                | [Page data](../src/data/pre-purchase-survey.ts), [route](../src/pages/pre-purchase-survey.astro)                                                      | EN       | Retained pending approved survey scope, vessel categories and constraints.                                                                                               |
| Pre-purchase “hasta 40 metros” in summary/body                                | [Page data](../src/data/es/pre-purchase-survey.ts)                                                                                                    | ES       | Same as EN.                                                                                                                                                              |
| Pre-purchase “до 40 метров”                                                   | [Page data](../src/data/ru/pre-purchase-survey.ts)                                                                                                    | RU       | Same as EN; contradicts About.                                                                                                                                           |
| Insurance surveys “up to 40 metres” / “hasta 40 metros”                       | [EN route](../src/pages/insurance-survey.astro), [ES data](../src/data/es/insurance-survey.ts)                                                        | EN/ES    | Retained; RU does not assert a numerical maximum. Confirm service-specific approval, not translation by inference.                                                       |
| Valuation/damage “up to 40 metres” / “hasta 40 metros”                        | [EN route](../src/pages/valuation-damage-survey.astro), [ES data](../src/data/es/valuation-damage-survey.ts)                                          | EN/ES    | Retained; RU does not assert a numerical maximum. Confirm assessment limits.                                                                                             |
| Delivery “up to 40 metres” / “hasta 40 metros” in summary/body                | [EN data](../src/data/yacht-delivery.ts), [EN route](../src/pages/yacht-delivery.astro), [ES data](../src/data/es/yacht-delivery.ts)                  | EN/ES    | Proposed 24 m is unverified. RU states no numerical maximum. Owner must confirm licence/crew/vessel/route conditions.                                                    |
| Survey estimator accepts 5–40 m; over 40 m directs to an individual quotation | [Formula](../src/lib/calculators/prePurchaseSurvey.ts), [payload validator](../src/lib/calculators/prePurchaseSurveyEstimate.ts), shared localized UI | All      | A calculator range is not operational approval. No pricing/range changes.                                                                                                |
| Delivery estimator includes “Over 24 m” band                                  | [Formula and bands](../src/lib/calculators/yachtDelivery.ts), shared localized UI                                                                     | All      | If 24 m becomes the approved cap, review this band, validation, stored payloads and tests in a separately approved business-logic change. Do not silently remove it now. |

No numerical vessel limit was found in shared footer/Business schema identity
configuration. Relevant service descriptions and all localized pages were
searched; stable schema URLs/IDs and `areaServed` were left unchanged.

## Other claims and service boundaries

| Claim / possible ambiguity | Evidence and disposition                                                                                                                                                                                                                                               |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| IIMS qualification         | Personal to Aleksandrs in `site.ts`, About and credential copy. No company certification or endorsement introduced. Standalone logo remains unused; original logo, PDF and preview are retained. Existing approved article infographics are untouched.                 |
| Licensed captain           | Approved public wording; About already qualifies operation by confirmed licence scope. Licence class, flag, tonnage, area and maximum length are not independently documented here. Do not derive delivery limits from the title.                                      |
| 20+ years                  | Approved engineering, quality-assurance and management experience, not a claim of 20 years as a certified surveyor. Preserved. COO role is not a statutory administrator/legal representative role.                                                                    |
| Geography                  | Altea/Marina Greenwich, Alicante, Costa Blanca and Spain supported by `site.ts`. Mediterranean work is by arrangement; no new offices or guaranteed availability. Broader existing European/international wording remains conditional.                                 |
| 48-hour reports            | EN/ES/RU service bodies qualify normal timing by completion, scope and necessary information. Some short trust-list bullets abbreviate those qualifications. They are not fixed-deadline promises; agree timing per engagement. No new guarantee or turnaround policy. |
| Pre-purchase               | Existing accessible/non-destructive inspection, observed condition, specialist referrals, haul-out and sea-trial arrangements preserved. No promise to find every hidden defect.                                                                                       |
| Insurance condition        | Existing insurer instructions/report purpose and no-guarantee-of-cover limitations preserved. Homepage card now explicitly leaves acceptance/cover to the insurer.                                                                                                     |
| Valuation/damage           | Existing agreed purpose, market evidence, damage observations and further investigation boundaries preserved. No statutory authority, liability finding or claim settlement promise added.                                                                             |
| Buyer representation       | Existing technical support, client purchase decision and legal/tax/registration exclusions retained, as are commercial connection disclosures. New sales link is contextual, not a brokerage service claim.                                                            |
| Delivery                   | Existing passage/crew/weather/readiness arrangements remain distinct from surveying. “Safe, carefully planned” summary is not evidence of a numerical capacity; no arrival guarantee added. Size conflict is unresolved above.                                         |
| Fees and specialist work   | Both calculators are non-binding and exclude relevant third-party costs. Engine/rigging options do not make specialist diagnosis part of every standard survey. Formulas, rates, payloads, endpoints and event boundaries are unchanged.                               |

## Owner decisions recorded at Sprint 03

Historical requests below: Sprint 05.1 resolves items 1–2 for commercial
limits; the owner previously approved Sprint 03/04 positioning for
continuation. Assignment-specific verification still applies.

1. Confirm separate maximum lengths and any vessel-category, construction,
   licence, flag, crew and geographic restrictions for surveys, assessments and
   delivery. Resolve every 24/40 m claim together in EN/ES/RU. This is a release
   blocker for claiming complete service-size consistency.
2. If delivery is capped at 24 m, authorize the dependent estimator/payload/UI
   change and confirm treatment of existing estimates. If not, provide the
   correct approved scope. Do not treat the current over-24 m band as approval.
3. Review the new relationship wording and quotation prominence. The underlying
   disclosed relationship/policy is preserved, not newly approved by this sprint.
4. Confirm actual availability/scope and reporting deadlines when quoting each
   engagement. No new blanket promise is authorized here.

Detailed keyword/commercial-page optimization remains for Sprint 04/05. No
Survey Tip rewrite, price change, legal configuration change, new language,
route migration or infrastructure work is included. Sprint 01 provider-level
analytics verification and Sprint 02 unresolved legacy-host checks remain their
existing external follow-ups, not solved by positioning copy.

## Validation

### Sprint 03 file manifest

Created:

- `docs/SERVICE_POSITIONING_REVIEW.md`
- `src/components/SurveyRelationshipNote.astro`
- `scripts/check-service-positioning.mjs`

Modified (excluding all pre-existing Sprint 01/02 changes):

- `docs/README.md`, `docs/BUSINESS_AND_LEGAL.md`, `docs/TESTING_AND_QUALITY.md`
- `package.json`
- `scripts/check-spanish-localisation.mjs`, `scripts/check-russian-localisation.mjs`
- `src/components/Hero.astro`, `src/components/AboutSection.astro`,
  `src/components/ContactSection.astro`, `src/components/Footer.astro`
- `src/data/home.ts`, `src/data/es/home.ts`, `src/data/ru/home.ts`
- `src/data/navigation.ts`, `src/data/site.ts`
- `src/data/es/buyer-representation.ts`, `src/data/ru/buyer-representation.ts`
- `src/pages/buyer-representation.astro`
- `src/pages/pre-purchase-survey.astro`, `src/pages/es/pre-purchase-survey.astro`,
  `src/pages/ru/pre-purchase-survey.astro`
- `src/utils/seo.ts`

Of the initial 27 dirty files, 25 remain byte-identical by SHA-256. The two
exceptions are the shared documentation index and testing guide: Sprint 03 adds
its link/check guidance and formats those documents without reverting their
Sprint 01/02 content. Contact, consent, calculator UI/domain logic, analytics
helper/tests, Survey Tips, redirect artifact/inventory/checks and original
credential assets were not modified by this sprint.

Run the standard [quality checks](TESTING_AND_QUALITY.md) in their documented
build modes, plus `npm run check:positioning`. The latter checks the three
homepages, localized service-selected/source-preserving quotation links,
survey-first cards, contextual sales access, relationship/credential evidence,
and every generated header. It runs against either build mode and supplements,
rather than replaces, legal/i18n/SEO regressions.

### Final local results (2026-11-30)

- `PUBLIC_SITE_INDEXABLE=false npm run build` passed, followed by
  `check:positioning`, `check:i18n`, `check:legal`, `check:credentials`,
  `check:calculators`, `check:analytics` and
  `node scripts/check-technical-seo.mjs --preview`.
- `PUBLIC_SITE_INDEXABLE=true npm run build` passed, followed by `check:seo`
  (including the extended technical check) and `check:positioning`.
- `format:check`, `lint`, `typecheck`, `check:docs` and `git diff --check`
  passed. Astro checked 256 files with zero errors, warnings or hints; the
  Function TypeScript check passed too.
- Both artifacts retain 103 HTML documents and 102 sitemap URLs. The final
  technical check validated 6,005 internal page/anchor links, 66 exact local
  redirects and the existing 56-row prepared cross-host map. No route,
  canonical, hreflang, title, H1 or sitemap entry was changed/removed. Business
  description is the sole schema-field change; stable IDs remain intact.
- Preview pages are noindex, production pages indexable, and 404 remains
  noindex. Retained sales pages remain in the sitemap. Generated HTML/CSS has
  no standalone `iims-logo` asset reference.
- Rendered-DOM responsive checks on the final indexable artifact covered 72
  combinations: EN/ES/RU home, pre-purchase, insurance, valuation/damage,
  delivery, buyer representation, sales and About at 390, 820 and 1440 px.
  Each had one H1, no horizontal overflow, no broken completed image and one
  footer Survey Tips link. No captured console errors. Representative visual
  inspection included home/hero, Russian mobile menu, mobile relationship text
  and certificate presentation; screenshots were not automated assertions.
- Certificate dialogs opened and closed in all three languages at mobile size;
  preview images loaded and original PDF links remained. Original PDF, preview
  and unused logo SHA-256 values are unchanged. Compact credential markup is
  covered by the existing regression.
- A rebuild intermittently failed with macOS `EPERM` reading an unchanged Astro
  dependency; subsequent ordinary sequential build/check runs passed. The
  failed build temporarily removed `dist`, so checks attempted against that
  incomplete artifact were rerun after a successful build. No permissions,
  dependency files or certificate bytes were changed to bypass the problem.

The final `dist` is an indexable **local** build. This is not release approval:
Sprint 03's checks were a historical snapshot; see the linked Sprint 05.1
checklist for current decisions and external release checks. No
commit, push, deployment, DNS/provider change or indexing request occurred.
