# Release 02 — readiness, manifest and rollout plan

Evidence reviewed 1 December 2026 (Europe/Madrid). **Do not deploy yet.** The local candidate is available for owner review. No confirmed live analytics privacy leak remained in the checks below. The owner must approve the exact manifest and authorize deployment, and either verify GA4 property reception or explicitly accept the existing measurement limitation. This document does not authorize either deployment or a production test enquiry.

## Status and scope

- **Current production:** GitHub's successful Cloudflare Pages check for Release 01 `b479f3d` completed 30 November at 18:08:17 Madrid (17:08:17 UTC). For `dd2ee06` (1 December Liferaft Tip), the successful check completed 1 December at 12:34:50 Madrid (11:34:50 UTC). Public routes independently exhibit both; these are check-completion times, not precise traffic cutovers. Verify the Cloudflare dashboard's active SHA before any rollout or rollback. The separate GitHub Pages/Jekyll failure was already present and does not serve the Cloudflare website.
- **Initial worktree:** `main` at `dd2ee06`, aligned with `origin/main`; 127 modified + 23 untracked files, nothing staged or deleted. These were the local Sprints 06–09, not part of live Release 01. **Final candidate:** same branch and SHA; 127 modified + 25 untracked, nothing staged or deleted. Sprint 10 adds this report and the external-growth report and appends to two already modified documents; no website application change in this sprint.
- **Six new intended public routes:** `/yacht-surveyor-alicante` and `/pre-purchase-yacht-survey-guide`, each at EN root, `/es` and `/ru`. All six returned 404 live before deployment and are verified in the local candidate. Existing article URLs remain unchanged. No new public assets, dependencies, lockfile, provider configuration, redirect config, secret variables or external service. `package.json` adds a regression command. Sample reports and genuine case studies (Sprint 07.1) are **deferred** until the owner supplies approved originals, not a Release 02 blocker.

| Sprint | Objective / implementation and status                                                                                                                                                           | Remaining or owner action                                                                     |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| 01     | [Analytics and consent](ANALYTICS.md), controlled conversions and measurement baseline; live in Release 01. Local regression and live privacy probes passed; private reporting not verified.    | Confirm stream/destination, reception, filters and Key Event; see below.                      |
| 02     | [Technical SEO and legacy URL cleanup](SEO_TECHNICAL_ISSUES.md); live. Native redirect, canonical, sitemap and 404 checks passed.                                                               | Review latest indexing exports and unverified cross-host cases. No speculative redirects.     |
| 03     | [Survey-first positioning and independence](SERVICE_POSITIONING_REVIEW.md); live. Candidate positioning, localized routes, disclosures and schema verified again.                               | Preserve explicit Premium Yachts Spain disclosure and independent instructions.               |
| 04     | [Pre-purchase commercial SEO and conversion](SEO_PRE_PURCHASE_SPRINT_04.md); live. EN/ES/RU regression passed.                                                                                  | Compare finalized commercial query-page cohorts after release.                                |
| 05     | [Spanish SEO and local relevance](SEO_SPANISH_LOCAL_SPRINT_05.md); live. Current candidate office/NAP and ES links verified.                                                                    | Confirm actual staffed and customer-facing hours before aligning Google profile.              |
| 05.1   | [Scope limits and calculator alignment](SERVICE_LIMITS_RELEASE_REVIEW.md); live. Candidate verifies surveying ≤40 m, delivery ≤24 m, unchanged valid pricing and limits.                        | Preserve limits in any later profile or directory edits.                                      |
| 06     | [Quote handoff and Contact conversion](QUOTATION_CONVERSION_SPRINT_06.md); local. Both calculators, Contact validation, and controlled analytics tested.                                        | After release and only if separately authorized, do one controlled inbox-delivery smoke test. |
| 07     | [Professional evidence](TRUST_PROFESSIONAL_EVIDENCE_SPRINT_07.md); local. Personal qualification, certificate/PDF and absence of standalone IIMS logo checked.                                  | No expansion of qualification, membership or endorsement.                                     |
| 07.1   | Sample report and genuine cases: **deferred**, not implemented.                                                                                                                                 | Owner to supply appropriately approved originals and permission; separately scope work.       |
| 08     | [Alicante/Costa Blanca page](SEO_LOCAL_LANDING_PAGES_SPRINT_08.md); local, three equivalent language routes and geographic intent verified.                                                     | Inspect live/sitemap after release; do not imply other offices.                               |
| 09     | [Survey Tips architecture and Buyer Guide](SURVEY_TIPS_CONTENT_ARCHITECTURE_SPRINT_09.md); local. Six categories, archive fallback, related tips, images/credits and localized guide validated. | Confirm live EN/ES/RU journeys and inspect guide URLs.                                        |
| 10     | [Local authority and measurement](LOCAL_AUTHORITY_GROWTH_SPRINT_10.md); local documentation, analysis, privacy retest and readiness review.                                                     | Approve owner/provider follow-ups separately; no external edits made.                         |

## Release decisions

| Classification                 | Decision / next step                                                                                                                                                                                                                                                                    |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Critical release blocker       | Stop on a confirmed privacy leak, missing Contact dependencies, failing required regressions or a wrong/unapproved source commit. None observed in successful local suites and the scoped live privacy retest. Verify on the final candidate again.                                     |
| Owner decision required        | Review the manifest and separately authorize publication. Owner must verify GA4 property receipt or explicitly sign off on the reporting limitation; absence of evidence is not a privacy defect or an automatic waiver. Separately authorize the post-release Contact test if desired. |
| Provider verification required | Read-only GA4 checks below; verify exact Cloudflare project, production branch, expected build/runtime variables and previous active deployment in the provider UI before any push.                                                                                                     |
| Post-deployment verification   | Confirm SHA, pages, consent/privacy, scope and Contact smoke; monitor authorized inbox test and follow Search Console checks.                                                                                                                                                           |
| Non-blocking follow-up         | Google profile fields/hours, directory/referral decisions, fresh indexing/Breadcrumbs exports, historical-host retests and separate GitHub Pages workflow. These do not imply issues in the candidate.                                                                                  |
| Deferred future development    | Sprint 07.1; no sample or case artifacts staged or published.                                                                                                                                                                                                                           |

## Validation

| Check                                                           | Result                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Preview-safe build and localized regressions                    | `PUBLIC_SITE_INDEXABLE=false npm run build` passed; preview directives/404 and 66-rule static inventory passed, with 112 HTML documents and 111 sitemap candidates in this run. EN/ES/RU localisation, credentials, legal (12 routes), positioning, pre-purchase, Spanish SEO and Survey Tips passed. The first certificate hash read was blocked by macOS; a clean build and subsequent PDF checks passed without altering permissions.                                                         |
| Indexable build and SEO                                         | `PUBLIC_SITE_INDEXABLE=true npm run build`, `check:seo` and `check:survey-tips` passed. Actual output: **112 HTML documents, 111 sitemap URLs, 6,646 internal page/anchor links**. Canonicals, reciprocal hreflang, sitemap inclusion, business/person identities, JSON-LD, no-index 404 and 19 articles per locale verified. These counts are observations, not fixed gates.                                                                                                                    |
| Astro, TypeScript, lint and regression suites                   | Astro/TypeScript (281 files, zero errors/warnings/hints), ESLint, `check:analytics` and `check:calculators` passed. Mocked Contact Function covers acceptance, rejection and duplicate handling, no lead on failure; calculator fixtures cover stable prices, valid references, tampering/expiry and server-side recalculation and bounds. No real mail or Google event sent by these mocked tests.                                                                                              |
| Native Pages local runtime                                      | All 66 native 301 rules resolve to the intended 200s, tested query preservation and intentional 404s; Survey Tips runtime passed. Certificate PDF 200 `application/pdf`; Contact API GET 405 with `Allow: POST` and `Cache-Control: no-store`. No provider secrets needed for these tests.                                                                                                                                                                                                       |
| Browser — tips and guide                                        | 360/390/820/1440 px, across EN/ES/RU: 88 page checks, 72 category checks, 24 related-tip checks, 12 swaps each for hub and guide, 12 guide quotation and 12 calculator links. The three no-script archives retained all crawlable articles. No screenshots used as tests.                                                                                                                                                                                                                        |
| Browser — Contact/calculators, geographic pages and credentials | Four full journeys: EN at 360/1440, ES at 390, RU at 820 px. Verified both calculator-to-Contact journeys, preselection, revise/restore and remove; general enquiry, survey 40.1 m rejection, generic WhatsApp, rejected-consent no tag, localized geographic pages, and certificate preview/PDF/modal/focus on Escape. No page errors, overflow, provider traffic or Contact submission. Two test-harness retries adjusted page readiness and an ambiguous CTA selector; no application change. |
| Repository hygiene                                              | Format, documentation validation and `git diff --check` passed. Only four Markdown files changed in Sprint 10, all earlier application work preserved; manifest reconciled with Git. No new application assets, environment files, secret values or test artefacts in the candidate.                                                                                                                                                                                                             |

### Production normal-tag privacy retest — passed

The same production Google tag URL for `G-3WDX4NP4TW` was tested in an isolated browser first cold (HTTP 200 without cache), then warm (confirmed cache hits), without cache busting. The older warm-cache result had emitted automatic `form_start` and `view_search_results`, so a cold-only result would not suffice.

- No Analytics before consent or after explicitly rejecting. Accepting granted only analytics; ad storage, ad user data and ad personalization remained denied. After withdrawal/reload there was no Google tag and no Analytics cookie; subsequent collection stopped.
- Exercised real Contact field interactions and controlled submit, synthetic website query terms, and two intercepted synthetic outbound enquiry links. No observed automatic form start/submit, site-search event or outbound-click event. No tested event URL/body or referrer carried the synthetic enquiry details, invalid campaign data or unapproved query parameters. Only sanitized page views allowed through for HTTP verification; the collector replied **204** on both cold and warm runs. Other observed clean standard engagement requests and the controlled calculator event were inspected and intercepted. The custom `survey_estimate_calculated` payload contained only `lead_source`, `page_language` and `service_type`. Local regression covered accepted-contact, delivery and quote events and no fake enquiry reached production.
- **Not property receipt:** browser payloads and HTTP 204 do not prove which property reports the event, filter treatment or Key Event configuration. The accessible GA browser showed the Analytics setup screen, not an authorized view of the intended property. No account/settings changes were made. Previous owner-confirmed inbox delivery remains historical success, not a new inbox test.

### GA4 owner steps (read only before sign-off)

1. In the correct Google account, open the intended All Yacht Service GA4 property; record its display name and property ID privately. **Admin → Data streams → Web**: match the production canonical site and `G-3WDX4NP4TW`. In the stream's Google tag settings, check destinations against that property. Do not start a new property if you see only the setup screen.
2. Open Enhanced Measurement settings read-only: confirm Page views stays enabled, and Form interactions, Outbound clicks and Site search are off; confirm unused file-download/listening settings match the plan. Check configured query redaction and do not test with real enquiry data. In **Admin → Data collection and modification → Data filters**, record the statuses of internal and developer filters and how they affect test traffic.
3. Use a clean browser on the canonical site and accept Analytics. Verify a plain `page_view` in **Reports → Realtime**, then a clean test-only debug session in **Admin → DebugView** (e.g. Tag Assistant). Check a non-lead calculator event and the allowlisted fields only. Absence with filters or reporting delay is not proof of a privacy failure. Review the existing `generate_lead` Key Event setting in **Admin → Events / Key events** without editing. Do not create a false lead or send another application during this review.
4. Record local time, result, property/stream and any limitation. Provide owner acceptance before release if private reporting still cannot be verified; if a privacy leak is seen, stop rather than signing it off. See the [analytics checklist](ANALYTICS.md).

## Authorized rollout and rollback

1. In Cloudflare Pages verify the active source SHA, project, `main`, package build command, `dist` and the production environment. Keep the known-good `dd2ee06` available, unless a newer independently verified deployment is active then. Confirm `PUBLIC_SITE_INDEXABLE=true`, the existing Turnstile site key and hostname scope, required Gmail/Turnstile encrypted secrets and Contact sender/recipient wiring by name/status only. No new variable or provider architecture is required; see [Deployment and Operations](DEPLOYMENT_AND_OPERATIONS.md) and [Security and Secrets](SECURITY_AND_SECRETS.md).
2. After owner authorization and GA sign-off, compare the live remote SHA with local `main` and inspect the complete diff including untracked files. If either changed, re-audit the manifest and rerun checks. Run the full [validation suite](TESTING_AND_QUALITY.md) for both builds, the native Pages runtime and the browser paths. Recheck `git diff --check` and staged hygiene before a commit.
3. Stage **only the approved explicit manifest paths**, never a blanket add. Review `git diff --cached --name-status` and `git diff --cached --check`; use one reviewable release commit, e.g. `feat: release conversion, trust, local SEO and knowledge base improvements`. Push the approved `main` to `origin` through the existing Git integration; no independent manual deploy in this plan. Do not infer publication from a push. Confirm successful Cloudflare Pages **production** deployment for the exact commit, record SHA, deployment ID and local completion time.
4. Run the post-deploy checklist below. If a serious regression or privacy leak is confirmed, stop further traffic-affecting actions, notify the owner and use the [Cloudflare Pages rollback procedure](https://developers.cloudflare.com/pages/configuration/rollbacks/) only with authorization: **Pages project → Deployments → previous successful production deployment for the verified SHA → Rollback to this deployment**. Verify active SHA and repeat the minimum smoke. Preserve history; reconcile the source with a separate approved revert or fix. Do not force-push, reset shared history, alter DNS or assume rollback changes provider settings.

### Post-deployment checklist

- For EN/ES/RU open home, pre-purchase, insurance, valuation/damage, About, Contact, both calculators, Alicante landing, Survey Tips hub, one recent and one evergreen Tip and the Buyer Guide. Confirm correct release content, 200 responses, usable mobile/desktop layout, no console errors and genuine page-to-page language switching.
- Verify six new self-canonical indexable routes and reciprocal EN/ES/RU hreflang plus the English default where expected; sitemap entries, genuine 404, robots and representative JSON-LD/Business and Person IDs. Spot-check native redirects and exact targets, noting separately any unresolved legacy host/provider probes.
- Verify accessible filtering, no-script crawlable archive, related links, original images and credits; check personal qualification text, no standalone logo, preview/dialog/PDF; local 40 m/24 m limits and consistent copy. Check calculator quotation handoff, revise/remove, service preselection and generic WhatsApp link.
- Verify consent denial, accept and withdrawal and repeat the normal/memory-cache privacy retest with **synthetic** only, intercepting nonessential collection. Check property reception independently using the steps above. Confirm no secrets in deploy artifacts/logs.
- **Only if authorized separately:** do one label-marked synthetic production Contact submission without attachments, private data or vessel-specific enquiry content. Owner confirms inbox delivery and Reply-To in the approved mailbox; compare accepted response and sanitized Function status, check lead only after acceptance, and use local mocked tests for further rejects/duplicates. Do not send test messages to brokers, marinas or directories.
- After successful publication, inspect the six new routes in Search Console, confirm canonical fetch, sitemap inclusion and index status. Consider one URL Inspection request per priority new English/Spanish page, then Russian equivalents where useful, only if separately authorized. Do not repeatedly submit old articles, remove URLs without evidence, or resubmit an already healthy sitemap. Record actual deployment timestamp and run the [28/56/84-day review](LOCAL_AUTHORITY_GROWTH_SPRINT_10.md#measurement-and-owner-review-schedule).

## Complete candidate manifest

The codes below describe the candidate relative to `dd2ee06`: `M` = modified and `A` = new/untracked, **not staged**. There are no deletions or renames. No temporary browser scripts, results, original exports, environment files, secret values, customer records, reports, correspondence or unapproved photos belong in the candidate. Existing public certificate/preview and article assets are unchanged.

Intentional overlaps: `src/data/navigation.ts`, localized home/pre-purchase copy and `src/styles/global.css` integrate the Alicante, Survey Tips and Buyer Guide journeys; `src/components/SurveyorCredentials.astro` and About data/pages intentionally coordinate the personal credential and image presentation. Contact and calculator changes pair their shared handoff code with locale copy, policies, analytics and regression scripts. Survey Tips shared components, all 57 existing article data records, archives, fixtures and the publication workflow coordinate the taxonomy without renaming article URLs. `docs/README.md` and `docs/SEO_GROWTH_BASELINE.md` include Sprints 06 and 10; the two new reports are Sprint 10 only. Local evidence and planned provider checks above do not change production configuration.

```text
 M .agents/skills/add-yacht-survey-tip/SKILL.md
 M docs/ANALYTICS.md
 M docs/BUSINESS_AND_LEGAL.md
 M docs/features/CALCULATORS.md
 M docs/features/CONTACT_FORM.md
 M docs/features/YACHT_SURVEY_TIPS.md
 A docs/LOCAL_AUTHORITY_GROWTH_SPRINT_10.md
 A docs/QUOTATION_CONVERSION_SPRINT_06.md
 M docs/README.md
 A docs/RELEASE_02_READINESS.md
 M docs/SEO_AND_INDEXING.md
 M docs/SEO_GROWTH_BASELINE.md
 A docs/SEO_LOCAL_LANDING_PAGES_SPRINT_08.md
 A docs/SURVEY_TIPS_CONTENT_ARCHITECTURE_SPRINT_09.md
 M docs/TESTING_AND_QUALITY.md
 A docs/TRUST_PROFESSIONAL_EVIDENCE_SPRINT_07.md
 M functions/_lib/contact-form.ts
 M package.json
 M scripts/check-analytics.mjs
 M scripts/check-calculator-localisation.mjs
 M scripts/check-russian-localisation.mjs
 M scripts/check-spanish-local-seo.mjs
 M scripts/check-spanish-localisation.mjs
 A scripts/check-survey-tips.mjs
 M scripts/check-surveyor-credentials.mjs
 M scripts/check-technical-seo.mjs
 A src/components/AboutProfileImage.astro
 A src/components/AlicanteSurveyPage.astro
 A src/components/BuyerSurveyGuidePage.astro
 M src/components/ContactForm.astro
 M src/components/ContactSection.astro
 M src/components/LocalizedServiceSections.astro
 M src/components/PrePurchaseSurveyCalculator.astro
 A src/components/RelatedSurveyTips.astro
 M src/components/SurveyArticleCard.astro
 M src/components/SurveyorCredentials.astro
 A src/components/SurveyTipArchive.astro
 M src/components/SurveyTipArticlePage.astro
 M src/components/YachtDeliveryCalculator.astro
 M src/data/about-us.ts
 M src/data/es/about-us.ts
 M src/data/es/buyer-representation.ts
 M src/data/es/home.ts
 M src/data/es/pre-purchase-survey.ts
 A src/data/es/pre-purchase-yacht-survey-guide.ts
 M src/data/es/yacht-delivery.ts
 M src/data/es/yacht-survey-tips.ts
 M src/data/es/yacht-survey-tips/antifouling-tells-a-story.ts
 M src/data/es/yacht-survey-tips/check-yacht-bilge.ts
 M src/data/es/yacht-survey-tips/check-yacht-seacocks.ts
 M src/data/es/yacht-survey-tips/check-yacht-steering.ts
 M src/data/es/yacht-survey-tips/deck-moisture-soft-spots.ts
 M src/data/es/yacht-survey-tips/documents-before-yacht-survey.ts
 M src/data/es/yacht-survey-tips/keel-to-hull-joint.ts
 M src/data/es/yacht-survey-tips/plan-pre-purchase-yacht-sea-trial.ts
 M src/data/es/yacht-survey-tips/propeller-shaft-inspection.ts
 M src/data/es/yacht-survey-tips/shiny-hull.ts
 M src/data/es/yacht-survey-tips/standing-rigging-warning-signs.ts
 M src/data/es/yacht-survey-tips/yacht-anchoring-gear-before-purchase.ts
 M src/data/es/yacht-survey-tips/yacht-electrical-corrosion.ts
 M src/data/es/yacht-survey-tips/yacht-engine-mounts.ts
 M src/data/es/yacht-survey-tips/yacht-generator-checks-before-purchase.ts
 M src/data/es/yacht-survey-tips/yacht-hatch-portlight-leak-checks.ts
 M src/data/es/yacht-survey-tips/yacht-liferaft-checks-before-purchase.ts
 M src/data/es/yacht-survey-tips/yacht-sail-condition-checks.ts
 M src/data/es/yacht-survey-tips/yacht-winch-checks-before-purchase.ts
 M src/data/home.ts
 M src/data/navigation.ts
 A src/data/pre-purchase-yacht-survey-guide.ts
 M src/data/ru/about-us.ts
 M src/data/ru/buyer-representation.ts
 M src/data/ru/home.ts
 M src/data/ru/pre-purchase-survey.ts
 A src/data/ru/pre-purchase-yacht-survey-guide.ts
 M src/data/ru/yacht-delivery.ts
 M src/data/ru/yacht-survey-tips.ts
 M src/data/ru/yacht-survey-tips/antifouling-tells-a-story.ts
 M src/data/ru/yacht-survey-tips/check-yacht-bilge.ts
 M src/data/ru/yacht-survey-tips/check-yacht-seacocks.ts
 M src/data/ru/yacht-survey-tips/check-yacht-steering.ts
 M src/data/ru/yacht-survey-tips/deck-moisture-soft-spots.ts
 M src/data/ru/yacht-survey-tips/documents-before-yacht-survey.ts
 M src/data/ru/yacht-survey-tips/keel-to-hull-joint.ts
 M src/data/ru/yacht-survey-tips/plan-pre-purchase-yacht-sea-trial.ts
 M src/data/ru/yacht-survey-tips/propeller-shaft-inspection.ts
 M src/data/ru/yacht-survey-tips/shiny-hull.ts
 M src/data/ru/yacht-survey-tips/standing-rigging-warning-signs.ts
 M src/data/ru/yacht-survey-tips/yacht-anchoring-gear-before-purchase.ts
 M src/data/ru/yacht-survey-tips/yacht-electrical-corrosion.ts
 M src/data/ru/yacht-survey-tips/yacht-engine-mounts.ts
 M src/data/ru/yacht-survey-tips/yacht-generator-checks-before-purchase.ts
 M src/data/ru/yacht-survey-tips/yacht-hatch-portlight-leak-checks.ts
 M src/data/ru/yacht-survey-tips/yacht-liferaft-checks-before-purchase.ts
 M src/data/ru/yacht-survey-tips/yacht-sail-condition-checks.ts
 M src/data/ru/yacht-survey-tips/yacht-winch-checks-before-purchase.ts
 A src/data/survey-tip-catalogue.ts
 A src/data/survey-tip-taxonomy.ts
 M src/data/surveyor-credentials.ts
 M src/data/yacht-survey-tips.ts
 M src/data/yacht-survey-tips/antifouling-tells-a-story.ts
 M src/data/yacht-survey-tips/check-yacht-bilge.ts
 M src/data/yacht-survey-tips/check-yacht-seacocks.ts
 M src/data/yacht-survey-tips/check-yacht-steering.ts
 M src/data/yacht-survey-tips/deck-moisture-soft-spots.ts
 M src/data/yacht-survey-tips/documents-before-yacht-survey.ts
 M src/data/yacht-survey-tips/keel-to-hull-joint.ts
 M src/data/yacht-survey-tips/plan-pre-purchase-yacht-sea-trial.ts
 M src/data/yacht-survey-tips/propeller-shaft-inspection.ts
 M src/data/yacht-survey-tips/shiny-hull.ts
 M src/data/yacht-survey-tips/standing-rigging-warning-signs.ts
 M src/data/yacht-survey-tips/types.ts
 M src/data/yacht-survey-tips/yacht-anchoring-gear-before-purchase.ts
 M src/data/yacht-survey-tips/yacht-electrical-corrosion.ts
 M src/data/yacht-survey-tips/yacht-engine-mounts.ts
 M src/data/yacht-survey-tips/yacht-generator-checks-before-purchase.ts
 M src/data/yacht-survey-tips/yacht-hatch-portlight-leak-checks.ts
 M src/data/yacht-survey-tips/yacht-liferaft-checks-before-purchase.ts
 M src/data/yacht-survey-tips/yacht-sail-condition-checks.ts
 M src/data/yacht-survey-tips/yacht-winch-checks-before-purchase.ts
 A src/data/yacht-surveyor-alicante.ts
 M src/i18n/calculators.ts
 M src/i18n/contact.ts
 M src/layouts/ServiceLayout.astro
 M src/pages/about-us.astro
 M src/pages/buyer-representation.astro
 M src/pages/cookie-policy.astro
 M src/pages/es/cookie-policy.astro
 A src/pages/es/pre-purchase-yacht-survey-guide.astro
 M src/pages/es/privacy-policy.astro
 M src/pages/es/yacht-survey-tips.astro
 M src/pages/es/yacht-survey-tips/deck-moisture-soft-spots.astro
 M src/pages/es/yacht-survey-tips/shiny-hull.astro
 A src/pages/es/yacht-surveyor-alicante.astro
 M src/pages/pre-purchase-survey.astro
 A src/pages/pre-purchase-yacht-survey-guide.astro
 M src/pages/privacy-policy.astro
 M src/pages/ru/cookie-policy.astro
 A src/pages/ru/pre-purchase-yacht-survey-guide.astro
 M src/pages/ru/privacy-policy.astro
 M src/pages/ru/yacht-survey-tips.astro
 M src/pages/ru/yacht-survey-tips/deck-moisture-soft-spots.astro
 M src/pages/ru/yacht-survey-tips/shiny-hull.astro
 A src/pages/ru/yacht-surveyor-alicante.astro
 M src/pages/yacht-delivery.astro
 M src/pages/yacht-survey-tips.astro
 M src/pages/yacht-survey-tips/deck-moisture-soft-spots.astro
 M src/pages/yacht-survey-tips/shiny-hull.astro
 A src/pages/yacht-surveyor-alicante.astro
 M src/styles/global.css
 M src/utils/analytics.ts
 M src/utils/contact.ts
 A src/utils/estimate-handoff.ts
```
