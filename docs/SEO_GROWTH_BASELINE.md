# SEO growth measurement baseline

Last reviewed: 2026-12-01

## Provenance

Sprint 01 could not locate the original All Yacht Service workbooks in the
project/Documents/Desktop/Downloads filename searches. During Sprint 04 the owner
provided the three original exports from Trash. They were read without moving,
restoring, modifying or exporting them. Other-domain exports were not used.

`allyachtservice.com-Performance-on-Search-2026-11-30.xlsx` has SHA-256
`abc0344b3becc6ada6680818b4cc8ac5b202ea8d94066a09e3b71e3fb1bbf897`.
`Filters!A1:B3` says Web (text-based), Last 12 months; `Chart!A2:A337` actually
contains 336 daily rows from 2025-12-28 to 2026-11-28. No country/device/page
filter is recorded. The workbook name identifies the domain, but it does not
embed the GSC property's permission, domain-versus-URL-prefix identity or final
versus preliminary state. The filename supplies the export date, not a signed
audit timestamp. Retain the originals in durable owner-controlled storage;
Trash is not an archival location.

| Period                | Clicks | Impressions |   CTR | Evidence                                                      |
| --------------------- | -----: | ----------: | ----: | ------------------------------------------------------------- |
| 2025-12-28–2026-11-28 |    104 |       6,879 | 1.51% | Verified sum of `Chart!B2:C337`; CTR recomputed               |
| 2026-11-01–2026-11-28 |     33 |       2,176 | 1.52% | Verified daily subset; 28 days, not a complete calendar month |

Supplied opportunity queries: yacht surveyor spain; yacht surveyor; superyacht pre
purchase survey; inspección pre compra de embarcaciones; yacht transport cost estimate.
These are all-site candidate queries, not evidence that every query belongs to a
particular landing page. Detailed Sprint 04 evidence follows below. Conversion
rates, qualified enquiries and bookings are not supplied by Search Console.

## Verified pre-purchase reference — Sprint 04

The `Pages` tab contains whole-export-period aggregates, not daily per-page data.
These are **not** a 28-day per-page baseline and must not be compared directly
with a future 28-day period.

| Canonical landing path    | Source range      | Clicks | Impressions | Recomputed CTR | Exported position |
| ------------------------- | ----------------- | -----: | ----------: | -------------: | ----------------: |
| `/pre-purchase-survey`    | `Pages!A10:E10`   |      2 |         394 |          0.51% |             32.07 |
| `/es/pre-purchase-survey` | `Pages!A14:E14`   |      1 |         253 |          0.40% |             25.22 |
| `/ru/pre-purchase-survey` | `Pages!A109:E109` |      0 |           3 |          0.00% |              7.67 |

Historical legacy rows are also present: `/es/inspeccion-precompra`
(`Pages!A31:E31`) 0 clicks/219 impressions/position 18;
`/en/pre-purchase-yacht-survey` (`A33:E33`) 0/161/54.39; and
`https://es.allyachtservice.com/inspecciones-previas-a-la-compra`
(`A35:E35`) 0/134/46.9. They establish historical exposure, not present HTTP
status, current indexing or proof that existing redirects have improved results.
The Sprint 02 redirect configuration is unchanged.

Site-wide query evidence: `Queries!A4:E5`, `A9:E10` and `A40:E40` show
`superyacht pre purchase survey` (0 clicks/479 impressions/32.32),
`inspección pre compra de embarcaciones` (0/353/27.63), `yacht surveyor spain`
(0/149/37.27), `yacht surveyor` (0/112/18.71), and `pre-purchase yacht survey`
(0/15/26.47). Do not infer commercial superyacht capability or URL-specific
query relationships from these separate tables.

Countries are site-wide: Spain (`Countries!A2:E2`) 20/2,488, Russia (`A3:E3`)
13/227 and UK (`A7:E7`) 6/573. Devices (`Devices!A2:E4`) show Desktop
64/5,162, Mobile 40/1,638 and Tablet 0/79. They cannot be joined to individual
landing pages or treated as language segments. Query rows sum to 4 clicks and
3,444 impressions; page rows sum to 104 and 7,791; country/device/chart rows
sum to 104 and 6,879. Keep these distinct aggregation populations rather than
forcing reconciliation or adding them together.

Read-only connector cross-check on 30 November: `sc-domain:allyachtservice.com`,
finalized 25–27 November only, no filters/comparison (`free_recent_three_days`).
EN pre-purchase: 0/9, CTR 0%, position 38.11; ES: 0/13, 0%, position 22.31;
RU returned no rows (unknown, not a measured zero). EN query rows include
`pre-purchase yacht survey` 0/2/17 and `superyacht pre purchase survey` 0/4/35.
ES includes `inspección pre compra de embarcaciones` 0/4/37.5. The short sample
does not replace a comparable 28-day baseline. No page×country/device breakdown
or successful organic-enquiry counts are available.

The supplied Coverage export (SHA-256
`c10a0ba0e3a44552faf3e59f23b00b34d5ec9b4dc64f6825a9be37f6fe004404`)
confirms 99 not indexed / 92 indexed at `Chart!A89:D89` (27 November), and
42 not found, 36 canonical alternatives, 3 redirects, 8 crawled/not indexed,
10 discovered/not indexed at `Critical issues!A2:D6`. It has no affected-URL
table, so the specific missing URLs remain unknown. The Breadcrumbs export
(SHA-256 `2f1a4875aa0f532187ed571256a3e4c6d60d0dc196939d867529f0c47f17c4c9`)
has 0 invalid / 17 valid at `Chart!A91:C91` (29 November), not proof every live
page has been processed. No indexing or redirect configuration was changed.

See [Sprint 04 review](SEO_PRE_PURCHASE_SPRINT_04.md) for decisions, metadata,
source URLs, unresolved business scope and the post-publication 28/56/84-day plan.

## Definitions and monthly procedure

Use complete calendar months, comparing the previous month and, when available, the
same month last year. Keep the incomplete November reference separate. Export GSC
daily totals, queries, pages, countries and devices with identical filters. Record row
limits, anonymisation and final/preliminary state. CTR = summed clicks / summed
impressions, not an average of row percentages. Never average positions without
impression weights; interpret position by query/page/device/country, not as one site ranking.

Use [canonical route groups](../src/data/navigation.ts) for EN/ES/RU commercial service
pages and calculators. Segment language by landing path, not country. Keep informational
Survey Tips separate. Examine query/page pairs for cannibalisation without combining
unrelated intents. Store source exports and private business records outside the public repo.

| Metric                           | Definition/source                                                             | Current availability                                           |
| -------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------- |
| Organic clicks, impressions, CTR | GSC web-search totals; CTR = clicks/impressions                               | Original export verified; comparable new windows still needed  |
| Average position                 | GSC query/page with matching filters                                          | Exported per-page/query values and three-day connector sample  |
| Commercial landing pages         | GSC clicks/impressions/CTR/position by canonical service/locale               | Whole-period pre-purchase reference above, not daily page data |
| Country/language                 | GSC country and route-language segments                                       | Site-wide countries/devices only; language from page paths     |
| Organic-origin enquiries         | GA4 generate_lead in Organic Search sessions                                  | Newly instrumented; property reception unverified              |
| Successful lead conversion rate  | Consented organic sessions with ≥1 accepted lead / consented organic sessions | Unknown; never divide all enquiries by GSC clicks              |
| Accepted website enquiries       | Backend Gmail API acceptance, not mailbox delivery                            | No historical count asserted                                   |
| Qualified enquiries              | Owner-confirmed, deduplicated business records                                | Manual private data required                                   |
| Paid survey assignments          | Confirmed paid work in business records                                       | Private records required; not inferred from Analytics          |

GSC measures search-result interactions; GA4 consented activity; backend success
acceptance; business records quality and paid work. Consent rejection, blockers,
attribution loss, date/timezone differences, repeated visits and anonymisation prevent
perfect reconciliation. A tracked lead is not necessarily qualified or paid.

## Quotation funnel — Sprint 06

| Metric                     | Measurement                                                                                                                                   |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Calculator visits          | Consented GA4 page views or, for ratios, distinct consented sessions visiting the localized calculator paths                                  |
| Successful estimates       | `survey_estimate_calculated` / `delivery_estimate_calculated` after an explicit valid calculation; repeated estimates are actions, not people |
| Quotation CTA interactions | `quote_request_clicked` on a calculator CTA with a current saved estimate; intent only, not a loaded Contact page                             |
| Contact visits             | Consented page views/sessions for the localized Contact paths; inferred journeys require ordered activity in the same session                 |
| Accepted enquiries         | Gmail API acceptance through the Contact backend; GA4 `generate_lead` is the consented subset and is not an inbox-delivery count              |
| Qualified enquiries        | Deduplicated relevant opportunities identified by owner review                                                                                |
| Paid assignments           | Confirmed paid work in private business records                                                                                               |

No verified GA4 funnel or enquiry count was available for this sprint. The GSC
November reference above is search visibility, not a conversion baseline. Once
measurement privacy and property reception are verified, record a complete
28-day pre-change window if available. If not, designate the first complete
verified 28 days after release as the baseline and compare it with the next
28 complete days. Exclude release-day partial data; use the same property,
timezone, traffic filters, consent rules and service/locale grouping in both.
Record collection outages and campaign changes. Quote clicks do not have a
pre-sprint event baseline; compare them only between instrumented windows.

Use ordered, same-session progression and distinct consented sessions for
conversion ratios (e.g. calculator sessions with a later accepted lead /
calculator sessions). Do not divide raw events or all inbox messages by GSC
clicks. Compare backend acceptances, manually verified inbox delivery,
qualified enquiries and paid work as separate counts. Keep private records
outside the repository and GA4. See [Sprint 06 review](QUOTATION_CONVERSION_SPRINT_06.md).

## Monthly record template

- Month/comparison / export date / property / timezone / filters / source hashes:
- GSC clicks / impressions / computed CTR; query-page opportunities:
- Commercial pages by locale: clicks / impressions / CTR / position context:
- Country/device and route-language observations (or unavailable):
- GA4 consented Organic Search sessions / sessions with generate_lead / session lead rate:
- Backend accepted / privately verified qualified / paid assignments (or unknown):
- Changes deployed / collection outages / consent changes / caveats:
- Next action / owner / review date:

Keep one dated monthly record in the owner's reporting location, no complex dashboard
or public personal enquiry records. [Analytics](ANALYTICS.md) contains the property,
Key Event and privacy verification checklist.

## Release and local-authority reporting

Extend the monthly record with three small tables; keep the private source records out of this repository:

1. **Search and indexability:** split Google Web Search by canonical locale and intent: home, commercial services, calculators, geographic, Tips, and Buyer Guide. Save priority query/page pairs, device and country context, and a short local query group (e.g. Altea, Alicante, Costa Blanca). Record indexed/selected-canonical status of key routes, relevant changed exclusions and sample-size/filter limits. A missing query row is unknown, not zero.
2. **Acquisition and conversion:** after verifying property receipt, record consented GA4 sessions by Organic Search, Referral, Direct and relevant Social, and commercial landing visits by locale/service. Report `survey_estimate_calculated`, `delivery_estimate_calculated`, `quote_request_clicked` and `generate_lead` separately. Use same-session, deduplicated numerators for ratios; distinguish quote intent from backend acceptance. If a data filter, consent change or instrumentation change breaks comparability, mark it.
3. **Private monthly business totals:** use a row per month and service, with accepted website enquiries, qualified survey enquiries, qualified delivery enquiries, quotes issued, confirmed assignments, completed assignments and owner-supplied paid outcomes. Deduplicate privately, note any timing differences, and leave figures unknown until the owner supplies them. The history of outreach or listings only needs date, source, destination, status and aggregate referrals in the owner record.

In the release record, add D+28, D+56 and D+84 from the verified production date, excluding the release-day partial. Compare consecutive complete 28-day windows once Search Console finalizes them. First verify evidence and coverage, then assess useful query-page and referral cohorts, then look for sustained qualified outcomes. Record release overlap, weekly articles, seasonal demand, profile/partner changes, consent or tracking changes and known advertising; observational changes are not proof that one sprint caused the outcome. See [Sprint 10](LOCAL_AUTHORITY_GROWTH_SPRINT_10.md) for the dated evidence and [Release 02](RELEASE_02_READINESS.md) for provider checks.
