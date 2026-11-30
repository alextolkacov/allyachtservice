# Service limits and combined release review — Sprint 05.1

Reviewed: 2026-11-30. Local implementation for owner review, not publication or
independent legal or licensing confirmation. The authoritative rules are in
[Business and Legal](BUSINESS_AND_LEGAL.md#service-and-reporting-claims).

## Decision and discrepancy inventory

The owner confirmed inclusive maxima of **40 m for yacht surveying** and **24 m
for professional yacht delivery**. Individual assignments still depend on
applicable licensing, crew qualifications, professional competence, vessel and
operating requirements, availability and agreed scope. No new limits apply to
Buyer Representation or general enquiries.

| Location                                                                     | Before                                                                                                                                  | Correction                                                                                                                                                   |
| ---------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| About Us, EN page and ES/RU content                                          | EN/ES 24 m wording could cover all services; RU explicitly capped surveying at 24 m                                                     | Separate 40 m survey and 24 m delivery scopes                                                                                                                |
| Yacht Delivery, EN page and EN/ES hero/summary data; RU content module       | EN/ES offered up to 40 m; RU did not clearly state the applicable maximum                                                               | Remove conflicting 40 m language and give the qualified 24 m limit in each service body                                                                      |
| Pre-Purchase Survey, EN page and ES/RU content                               | EN/ES/RU already mentioned 40 m, with separate literals                                                                                 | Use the shared, qualified 40 m scope without repeating it in the hero                                                                                        |
| Insurance and Valuation/Damage, EN pages and ES/RU content                   | EN/ES stated 40 m; RU did not state a maximum                                                                                           | State the qualified 40 m scope once in each service body                                                                                                     |
| Survey calculator data, component, pricing and estimate validation           | Supported 5–40 m separately, and over-limit copy suggested an individual quote for the same service                                     | Keep 5–40 m and prices; explain the maximum and offer a general enquiry instead                                                                              |
| Delivery calculator option labels, rates, client, model and stored estimates | Legacy `xlarge` band included lengths above 24 m, with its own rates                                                                    | Reject that band in the client, calculator and handoff; keep all valid bands, inputs and prices                                                              |
| Contact form and function validator                                          | Length optional with generic 1–99 m validation; calculator-origin text/reference could be supplied without validated calculation inputs | Keep length optional, apply the selected service's maximum when provided, check band consistency and calculate the summary server-side from validated inputs |

Other occurrences of 24 or 40 are not necessarily limits: the pre-purchase
calculator's pricing breakpoint, analytics or contact time intervals, and
technical measurements remain unchanged. Home and Buyer Representation copy did
not need a new vessel-length claim. Site URLs, translated equivalents, SEO titles,
sitemap behavior, redirect mappings, schema types and stable IDs remain as they
were. No new schema property was added to express the limits.

### Implementation and worktree

The shared rules live in `src/data/service-limits.ts`. The client and Contact
Function use the same service-to-limit lookup. The survey calculator validates
an exact length; delivery uses three bands ending at 12, 18 and 24 m. Contact
accepts an optional exact length and checks that it belongs to the quoted band,
if an estimate is attached. A just-outside or invalid value is not clamped.
Calculator references and summaries are not accepted as free-text URL data.
Contact recalculates eligible estimates from their structured inputs. Older open
tabs using the summary-only handoff should refresh and recalculate, or remove
the estimate and send an ordinary enquiry.

Started on `main` at `ec427a0` with 61 uncommitted paths from Sprints 01–05.
The combined worktree now has 84 uncommitted paths and nothing staged. The
before/after SHA-256 inventory found 45 earlier paths unchanged byte-for-byte;
16 earlier paths were intentionally extended, and 23 paths became newly dirty.
Those 39 changes match the manifest below. No earlier path disappeared; no
earlier work was reset or reverted. Git status is local evidence only, not
proof of which changes are deployed.

### Sprint 05.1 file manifest (39 paths)

- New files: `src/data/service-limits.ts` and this report.
- English service copy: `src/pages/about-us.astro`, `pre-purchase-survey.astro`,
  `insurance-survey.astro`, `valuation-damage-survey.astro`,
  `yacht-delivery.astro`; service hero data in `src/data/yacht-delivery.ts`.
- Localized service copy: `about-us.ts`, `pre-purchase-survey.ts`,
  `insurance-survey.ts`, `valuation-damage-survey.ts` and `yacht-delivery.ts`
  in both `src/data/es/` and `src/data/ru/`.
- Calculators and Contact: the `PrePurchaseSurveyCalculator.astro`,
  `YachtDeliveryCalculator.astro` and `ContactForm.astro` components;
  `src/i18n/{calculators,contact}.ts`;
  `src/lib/calculators/{prePurchaseSurvey,prePurchaseSurveyEstimate,yachtDelivery,yachtDeliveryEstimate}.ts`;
  and `functions/_lib/contact-form.ts`.
- Tests: `scripts/check-calculator-localisation.mjs`.
- Existing documentation: `docs/{BUSINESS_AND_LEGAL,PROJECT_SPECIFICATION,DEVELOPMENT_HANDOFF,SERVICE_POSITIONING_REVIEW,SEO_PRE_PURCHASE_SPRINT_04,SEO_SPANISH_LOCAL_SPRINT_05,README,TESTING_AND_QUALITY}.md`
  and `docs/features/{CALCULATORS,CONTACT_FORM}.md`. The business rules have
  one authoritative location; no new ADR was needed.

## Local validation

- Formatting, ESLint, Astro (257 files, zero findings), Function TypeScript,
  documentation validation and `git diff --check` passed.
- EN/ES/RU localization, legal, credential, positioning, pre-purchase and
  Spanish local SEO regressions passed. Earlier CTA attribution, disclosures,
  certificate behavior and article assets/order remain covered by those suites.
- Calculator regression passed for exact/fractional boundaries (survey
  39, 39.9, 40 and 40.1 m; delivery 23, 23.9, 24, 24.1 and 40 m), missing or
  invalid values where a length is required, old or manipulated bands/payloads,
  service selection and server summary reconstruction. All retained price and
  route fixtures passed; the legacy oversized delivery band is no longer
  eligible. General enquiries and Buyer Representation retain existing treatment.
- Analytics regression passed with mocks. Eligible calculator events and
  `generate_lead` retain consent gates; unsuccessful estimates and rejected
  forms do not produce successful events. Neither real email nor Google events
  were sent. Six synthetic invalid native Contact requests returned HTTP 400
  without `leadAccepted`.
- Preview-safe and indexable builds each generated 103 HTML documents.
  Technical SEO verified 102 sitemap URLs, 6,018 internal links/anchors and
  66 exact redirect rules. The sitemap URL file matched Sprint 05 byte-for-byte.
  Local Pages runtime checks passed for permanent redirects, preserved query
  strings, single-hop 200 targets and intentional 404s. The SEO suites checked
  canonical URLs, reciprocal hreflang, English `x-default`, robots and JSON-LD.
- Browser QA: nine routes in EN/ES/RU at 390, 820 and 1440 px (81 page checks);
  no horizontal overflow, failed image loads or console errors observed.
  Verified valid calculator summaries and service selection in Contact, rejection
  and localized feedback for excessive lengths, and rejection of a forged URL
  handoff. No real form submission from the browser.

No staging, commits, push, deployment, provider settings, DNS changes or
indexing requests were made.

## Combined release gates

| Classification                        | Item and action                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Resolved                              | Commercial size decision; Sprint 03 and 04 positioning previously approved for continuation. This does not confirm statutory scope, individual assignment eligibility or release approval. No additional professional claim is introduced.                                                                                                                                                                                                                                                                                                                                                                                  |
| Requires owner decision               | Review the combined diff before authorizing release. Confirm actual Google Business Profile (GBP) hours: the 30 November public snapshot showed weekdays 08:00–19:00 and Saturday 10:00–16:00; the site's approved hours remain weekdays 09:00–18:00. Approve replacement for the GBP “risk-free” description and correct NAP/hours only when confirmed. Confirm eligibility separately for any assignment where licensing, competence or scope is uncertain.                                                                                                                                                               |
| Requires provider verification        | Verify GA4 property reception and `generate_lead` Key Event configuration. Review Enhanced Measurement and provider automatic events (including form interactions and outbound links) for consent and privacy before public activation. Local regression tests do not prove property reception. Confirm authorized GBP access, category, pin, final canonical website destination and current business information. Confirm production Turnstile/Gmail configuration and authorize any real delivery test separately. Verify the hosting/redirect behavior of the old language subdomains; no speculative rules were added. |
| Requires post-deployment verification | Test exact legacy paths and host-to-final redirects as permanent single-hop responses with no loops; confirm live canonical 200s, reciprocal hreflang, sitemap/robots and Contact. Verify consent and GA4/Contact flows in approved production tests; check Google recrawl and indexing over time.                                                                                                                                                                                                                                                                                                                          |
| Non-blocking follow-up                | Obtain more dated Search Console URL examples for unmapped historical variants, monitor coverage and comparable search-performance periods, and review GBP service entries and links after an authorized release. Unavailable history is not evidence that a redirect works.                                                                                                                                                                                                                                                                                                                                                |

The proposed GBP wording below is **for review only**; nothing was changed on the
profile:

> Based in Altea, Alicante, All Yacht Service provides independent yacht surveys
> for vessels up to 40 metres, subject to the yacht and agreed inspection scope.
> We document the condition observed within the available access and inspection
> conditions, helping buyers and owners make informed decisions. Yacht delivery
> is available for vessels up to 24 metres, subject to applicable licensing,
> crew qualifications, vessel requirements and operating conditions.

**Production recommendation: NO-GO pending owner authorization and the release
verification above**, particularly GA4 automatic-event privacy and the Contact
provider configuration. The GBP content/hours corrections are separate owner
actions; the site must not change its approved hours based on a public listing.
For provider procedures, see [Analytics](ANALYTICS.md),
[Deployment and Operations](DEPLOYMENT_AND_OPERATIONS.md) and
[Legacy Language Redirects](LEGACY_LANGUAGE_REDIRECTS.md).
