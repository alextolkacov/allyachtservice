# Spanish SEO and local search — Sprint 05

Last reviewed: 2026-11-30

## Scope and worktree

The shared-operator observations in this report are historical. See the [Sprint 11 migration](LEGAL_OPERATOR_MIGRATION_SPRINT_11.md) for the later candidate and its cutover requirements.

Local implementation for owner review, not publication or evidence of improved
rankings. Started on `main` at `ec427a0` (Implementing GA4), also the locally
recorded `origin/main`. Recorded an initial manifest and SHA-256 values for 55
dirty paths from Sprints 01–04 before editing. Git alone cannot establish which
of those uncommitted changes is deployed; no remote fetch was performed.

The Sprint 05 brief approves the earlier positioning/pre-purchase implementation
for continuation. This does not approve numerical vessel limits or resolve the
earlier analytics/provider verification gaps. Preserved current English service
meaning, personal qualifications and commercial-relationship disclosures while
improving Spanish presentation. No new page, locale, architecture, image, design,
legal policy or operational service claim. No ADR is required.

## Search evidence and intent

Research date: 30 November 2026. Re-read the original Performance workbook in
place without changing or exporting it. Its SHA-256 remains
`abc0344b3becc6ada6680818b4cc8ac5b202ea8d94066a09e3b71e3fb1bbf897`.
`Filters!A1:B3` says Web (text-based), Last 12 months; the actual daily range in
`Chart!A2:A337` is **28 December 2025–28 November 2026**. Detailed provenance and
aggregation limits remain in [SEO Growth Baseline](SEO_GROWTH_BASELINE.md).
The original is still in owner-provided Trash storage; retain it in durable
owner-controlled storage before automatic deletion. No move/restore was made.

Current web research covered the candidate precompra/barcos/yates, peritaje,
perito naval, inspección técnica, revisión antes de comprar, informe técnico,
survey náutico and valoración concepts, with Altea/Alicante/Costa Blanca and
Calpe/Dénia/Valencia combinations. A direct Spanish Google result sample for
`inspección precompra de embarcaciones Alicante` showed full-survey, mechanical
inspection and broader engineering services together. Google's footer reported
Torrevieja from IP, results not personalized; this is not a controlled Altea
rank study. AI summaries were not treated as verified business evidence.

Intent matters more than inserting all candidate terms: precompra is buyer
condition assessment; insurance condition work serves insurer instructions;
valuation is an opinion of value; damage assessment documents observed damage.
General `perito naval` searches also return judicial reports, statutory work,
engineering and claims handling. No such authority is inferred for Aleksandrs.
The established **inspector naval** wording is retained. Broad `inspección
técnica de embarcaciones` can mean ITB, not an independent purchase inspection.
The [Transport Ministry's inspection guidance](https://sede.transportes.gob.es/areas-actividad/marina-mercantemaritimo/seguridad-inspeccion-maritima/inspeccion-auditorias-certificados/solicitud-actividad-inspectora)
distinguishes mandatory inspections by recognized collaborating entities. This
research does not establish any new AYS statutory authorization.

### Keyword-to-page mapping

All terms below are Spanish. **Q** means a site-wide query row in the original
export, not a query paired with the target URL. Unavailable means no matching
quantitative evidence in the reviewed data, not zero search demand. No search
volume or keyword difficulty was obtained or invented.

| Search term                                                                            | Intent                                             | Existing target                                                                                     | Evidence                                                                                             | Gap / action                                                                                                                         | Priority |
| -------------------------------------------------------------------------------------- | -------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| inspección precompra de embarcaciones; inspección pre compra de embarcaciones          | Pre-purchase                                       | `/es/pre-purchase-survey`                                                                           | Q `Queries!A5:E5`: 0 clicks / 353 impressions / 0% CTR / position 27.63 for the spaced spelling only | Sprint 04 already covers scope, cost, records and quotation; preserve it                                                             | P1       |
| inspección precompra de barcos                                                         | Pre-purchase                                       | `/es/pre-purchase-survey`                                                                           | Unavailable                                                                                          | Existing embarcación/yate language serves the same intent; no competing barcos page                                                  | P1       |
| inspección precompra de yates                                                          | Pre-purchase                                       | `/es/pre-purchase-survey`                                                                           | Target page: 1/253, 0.40%, position 25.22, full export period; not an exact-query ranking            | Retain strong title/H1 and calculator/Contact paths                                                                                  | P1       |
| revisión de barco antes de comprar                                                     | Buyer research / pre-purchase                      | `/es/pre-purchase-survey` and relevant `/es/yacht-survey-tips` articles                             | Unavailable                                                                                          | Separate introductory advice from a commissioned inspection; existing articles retained                                              | P2       |
| inspección de yates de segunda mano                                                    | Pre-purchase                                       | `/es/pre-purchase-survey`                                                                           | Unavailable; other used-yacht query variants are not substituted as exact evidence                   | Existing used-yacht risk/scope content is appropriate                                                                                | P2       |
| peritaje de embarcaciones                                                              | Mixed condition, damage, value or disputes         | `/es` for orientation, then relevant service                                                        | Unavailable                                                                                          | State purpose first; do not present every peritaje as one service or add judicial claims                                             | P2       |
| perito naval Alicante                                                                  | Surveyor search, with mixed authority expectations | `/es` → `/es/about-us`                                                                              | Q `Queries!A57:E57`: 0/7/0%/2.43, URL unknown                                                        | Clarify actual Altea base and personal qualification, not a new perito title                                                         | P2       |
| perito naval Altea                                                                     | Surveyor / local                                   | `/es` → `/es/contact`                                                                               | Unavailable                                                                                          | Actual office details already present; improved local snippet                                                                        | P2       |
| perito naval Costa Blanca                                                              | Surveyor / local                                   | `/es` and relevant service                                                                          | Unavailable                                                                                          | Natural Costa Blanca context, no keyword-stuffed location page                                                                       | P2       |
| perito naval Calpe / Calp; perito naval Dénia; perito naval Valencia                   | Mixed local surveyor / judicial / engineering      | `/es` for orientation; quotation to confirm location                                                | Unavailable                                                                                          | Valencia is in existing coverage; Calp/Dénia-specific availability not independently verified; no branch or guaranteed access claims | P3       |
| inspección técnica de embarcaciones                                                    | Mixed condition / statutory ITB                    | `/es` for independent technical work only                                                           | Unavailable                                                                                          | Do not target statutory certification or imply an authorized ITB entity                                                              | P2       |
| informe técnico de embarcaciones                                                       | General condition, insurer or dispute-dependent    | Purpose-specific `/es/pre-purchase-survey`, `/es/insurance-survey` or `/es/valuation-damage-survey` | Unavailable                                                                                          | Explain intended report purpose rather than create a generic competing page                                                          | P2       |
| inspección de estado para seguro; inspección para seguros de yates                     | Insurance condition                                | `/es/insurance-survey`                                                                              | Page 0/5/0%/25.80, full export period; no exact-query evidence                                       | Clearer H1, insurer-focused description/CTAs; insurer decides coverage                                                               | P2       |
| survey náutico España                                                                  | General condition / service research               | `/es` → purpose-specific survey page                                                                | Unavailable                                                                                          | Retain natural Spanish instead of mechanically adding an English loanword                                                            | P3       |
| valoración de embarcaciones; evaluación de daños                                       | Value / damage                                     | `/es/valuation-damage-survey`                                                                       | Page 0/15/0%/52.87, full export period; exact-query evidence unavailable                             | Description now uses embarcaciones; value and damage remain separate purposes                                                        | P2       |
| tasación de barcos y yates; tasacion de barcos y yates costa blanca                    | Valuation                                          | `/es/valuation-damage-survey`                                                                       | Q `Queries!A32:E32`: 0/22/0%/70.32; `A50:E50`: 0/8/0%/16.62                                          | Existing valuation explanation supports market-opinion intent; no tax/judicial appraisal claim                                       | P2       |
| coste de inspección precompra                                                          | Cost planning                                      | `/es/pre-purchase-survey-calculator`                                                                | Page 0/53/0%/42.81, full export period; exact-query evidence unavailable                             | Added contextual buyer-support link; formulas unchanged                                                                              | P2       |
| mantenimiento de barcos en Altea; taller de reparación en Altea; IWS / certificaciones | Other / irrelevant or potentially misleading       | No new target                                                                                       | Q includes repair and maintenance, plus `inspecciones a flote - iws`; not proof of service fit       | Do not expand to repair-shop, class, statutory, judicial or certification services for traffic                                       | Exclude  |

Local variants for precompra in Altea, Alicante and Costa Blanca belong to the
existing pre-purchase page; no separate city pages are justified by the available
evidence. Benidorm, Calp and Dénia remain research/quotation locations, not
asserted offices or promises. A future landing-page proposal would need distinct
buyer questions, verified operating details and enough useful unique information
to avoid competing with `/es` and the current service page. Not implemented.

## Implemented Spanish changes

- **Homepage:** Altea/Alicante in the title; a concise pre-purchase-led
  description and quotation invitation. Existing H1, hero buttons, personal
  credentials, trust statements, service ordering, six-card grid and
  relationship wording retained. Intro now identifies Marina Greenwich / Puerto
  Campomanes and naturally distinguishes inspections, valuations and damage
  assessments. Costa Blanca/Spain coverage and other Mediterranean work by
  prior coordination match existing facts.
- **Pre-purchase:** no Sprint 05 changes. Sprint 04 metadata, technical cautions,
  process, report, calculator, quotation and contextual links all retained.
- **Insurance:** retained title; clearer Spain H1 and insurer-purpose
  description. Intro uses natural Spanish for observed condition/safety rather
  than a literal underwriting phrase. Hero/final labels explicitly request an
  insurance inspection quote; existing service/source values unchanged.
  Existing local coverage now identifies Altea as in Alicante and qualifies
  appointments/access/travel. Coverage acceptance remains the insurer's decision.
- **Valuation/damage:** retained title/H1 and technical/legal limitations.
  Description naturally uses embarcaciones; early copy identifies the Altea base.
  Hero/final labels explicitly name valoración o daños. They still use the
  existing service selection without adding a new source parameter.
- **Buyer representation:** retained title/H1 and complete commercial-relationship
  disclosures. Description and introduction clarify technical support from
  Altea/Alicante. Added a calculator link with a warning that its estimate does
  not automatically include ongoing buyer assistance.
- **Delivery:** shortened the title around traslado de yates and made the
  description explicitly about relocation **by sea**. Existing delivery H1,
  scope, size wording, weather/licensing limitations, source values, calculator
  links and full content retained. This remains a supporting service, not the
  homepage's primary acquisition focus.
- **About, Contact, calculator, footer and articles:** audited, not rewritten.
  Current Spanish form labels, WhatsApp wording, confirmation/error messages,
  helper text, approximate-price caveats and direct-contact links were already
  clear. No Contact API, Gmail, Turnstile, consent, lead-event or calculation
  change was required.

### Final metadata

Descriptions flow to Open Graph/Twitter and existing WebPage metadata through
the same components; no second metadata system was added.

| URL                           | Old title                                                            | Final title                                                | H1 change                                                                                |
| ----------------------------- | -------------------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `/es`                         | Inspector de yates en España \| All Yacht Service                    | Inspector de yates en Altea, Alicante \| All Yacht Service | None: Inspector naval independiente de yates en España                                   |
| `/es/pre-purchase-survey`     | Inspección precompra de yates en España \| All Yacht Service         | Unchanged                                                  | None: Inspección precompra de yates en España                                            |
| `/es/insurance-survey`        | Inspección de yates para seguro en España \| All Yacht Service       | Unchanged                                                  | Inspección de condición para seguro de yates → Inspección de yates para seguro en España |
| `/es/valuation-damage-survey` | Valoración y evaluación de daños de yates \| All Yacht Service       | Unchanged                                                  | None: Valoración y evaluación de daños de yates en España                                |
| `/es/buyer-representation`    | Representación para compradores de yates \| All Yacht Service        | Unchanged                                                  | None: Representación independiente para compradores de yates                             |
| `/es/yacht-delivery`          | Entrega profesional de yates en el Mediterráneo \| All Yacht Service | Traslado de yates en España \| All Yacht Service           | None: Entrega profesional de yates en España y el Mediterráneo                           |

Final descriptions modified in this sprint:

- `/es`: “Inspección precompra de yates y embarcaciones desde Altea, Alicante.
  Inspecciones para seguros, valoración y daños en España. Solicite un presupuesto.”
- Insurance: “Inspección del estado de yates para solicitudes y renovaciones de
  seguro en España, desde Altea, Alicante. Informe sujeto al alcance y requisitos
  acordados.”
- Valuation/damage: “Valoración de embarcaciones y evaluación de daños desde
  Altea, Alicante. Informe técnico según el propósito, el estado observado y el
  alcance acordado.”
- Buyer representation: “Asistencia técnica al comprador de yates en España
  desde Altea, Alicante. Comprenda los hallazgos de la inspección y planifique
  los siguientes pasos.”
- Delivery: “Traslado de yates por mar en España y el Mediterráneo, con base en
  Altea. Planificación de ruta y tripulación según el yate. Solicite presupuesto.”

No keyword-stuffed headings, prices, new guarantees, perito/judicial credentials,
company-level IIMS claim or unconfirmed branch were added.

## Internal links and conversion

Added four contextual links, all to real Spanish routes:

1. Insurance → electrical corrosion advice.
2. Insurance → bilge-check advice.
3. Valuation/damage → keel-to-hull-joint advice, with a clue-not-diagnosis caveat.
4. Buyer representation → survey calculator, with separate-scope cost caveat.

The three articles already link to the matching insurance/damage service, so
their core content, dates and archive ordering remain unchanged. Existing home
cards, pre-purchase ↔ calculator, calculator → Contact, About evidence and
Survey Tips links already support the journey. No repetitive footer links or
English fallbacks were introduced. Canonical service codes and attribution
parameters are retained, including source-less valuation links.

## Local consistency and structured data

Audited home, About, Contact, pre-purchase, insurance, valuation and footer.
They identify the same office: Edificio Timonel, Local 73, Puerto Deportivo Luis
Campomanes / Marina Greenwich, 03599 Altea, Alicante, Spain. Spanish España and
the marina's alternate names refer to that office, not additional locations.
Phone/WhatsApp +34 695 718 540 and info@allyachtservice.com are consistent.
Repository hours remain Monday–Friday 09:00–18:00, appointments recommended.

The single ProfessionalService entity retains its Altea PostalAddress, contact
details, hours, existing areas served and legal operator. Personal qualifications
remain on Aleksandrs, not the company. Stable IDs remain:

- `https://www.allyachtservice.com/#business`
- `https://www.allyachtservice.com/about-us#aleksandrs-tolkacovs`

No additional LocalBusiness, branch, geo-coordinate, review/rating or
qualification entity was added. The insurance WebPage's existing `name` follows
its clearer H1; existing WebPage descriptions follow the edited descriptions.
Service provider references, purpose-specific Service descriptions, IDs,
BreadcrumbLists and areaServed are unchanged. Canonical/hreflang/sitemap/robots
configuration and all legacy redirect artifacts remain unchanged.

## Google Business Profile — read-only public findings

The existing [profile share link](https://share.google/WAqh1CRvuS0ogCGWO) resolved
to a Google business panel for **All Yacht Service**, category displayed as
**Marine surveyor in Spain**, matching phone and the Altea office. This verifies
a public profile, **not authorized owner/manager access or verification status**.

| Field                  | Public observation, 30 November                                                                                                                    | Owner action                                                                                                                                                                  |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name/category          | All Yacht Service; Marine surveyor                                                                                                                 | Keep real-world brand name; verify primary/additional categories in manager UI, no keyword/name stuffing                                                                      |
| Address                | Marina Campomanes, Edificio Timonel, Local 73, 03599 Altea, Alicante                                                                               | Same office as site; confirm map pin, public visiting arrangements and actual staffed hours                                                                                   |
| Website/phone          | Link to allyachtservice.com; 695 71 85 40                                                                                                          | Confirm final HTTPS www destination and phone in manager UI; no new UTM taxonomy added                                                                                        |
| Hours                  | Monday–Friday 08:00–19:00; Saturday 10:00–16:00; Sunday displayed closed with holiday annotation                                                   | **Confirmed mismatch** with site Monday–Friday 09:00–18:00. Owner must establish actual regular/special hours, then authorize consistent updates; neither side changed here   |
| Description            | Survey/delivery/buyer work; personal IIMS, engineering/QA context; also says risk-free decisions, deliveries up to 24 m and broad country coverage | Remove unsupported risk-free implication after owner review; resolve 24/40 m and actual geographic/licensing scope before updating. Do not infer new approved limits from GBP |
| Services/service areas | Full structured lists not verified in the public sample                                                                                            | Review pre-purchase, insurance condition, valuation/damage and supporting services; only actual travel areas, no invented local branches                                      |
| Photos                 | Public photo control present; full collection/rights/recency not audited                                                                           | Review genuine office/survey/equipment images with rights and privacy permission; no fabricated inspection scenes                                                             |
| Reviews                | Panel displayed 5.0 from 4 reviews; authenticity/eligibility not independently verified                                                            | Seek honest feedback only from genuine clients, respond without private vessel/client details; no purchased/incentivized reviews or website rating schema                     |
| Posts                  | Visible July survey-tip posts; one deck-moisture link goes to homepage                                                                             | Review useful current posts and destination links after approved website publication; sample does not prove no newer posts exist                                              |

No listing was created, edited, claimed or merged. Owner should sign into the
authorized manager account and review the existing listing rather than create
a duplicate. Follow [Google's business representation guidance](https://support.google.com/business/answer/3038177?hl=es)
on real names, correct addresses, minimal accurate categories and truthful
descriptions. Existing colocated brands do not by themselves establish listing
eligibility or justify another branch/profile. No GBP performance or calls data
was available.

## Limited competitor review

Official websites were reviewed for presentation only. Search visibility is a
bounded observation, not competitor traffic, proven qualifications or a basis
for adopting their claims/prices.

| Official source                                                                                       | Observation                                                                                        | Practical AYS decision                                                                                        |
| ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| [YEXPE, Alicante/Costa Blanca](https://yexpe.com/)                                                    | Local surveyor positioning, separate pre-purchase/insurance routes and online quotation navigation | Existing AYS structure already fits; make verified Altea base easier to see without copying assurances        |
| [GP Náutica, Alicante](https://gpnautica.es/servicios/inspeccion-pre-compra-de-barcos-en-alicante/)   | Mechanical inspection focus, direct WhatsApp/phone and explicit distinction from valuation         | Preserve AYS general survey vs separate specialist diagnosis boundaries; do not adopt engine-diagnostic scope |
| [Salomon Marine Surveys, Spanish](https://salomonmarinesurveys.com/es/inspeccion-precompra-yate.html) | Buyer intent, quote-preparation details and limitations clearly explained                          | Sprint 04 already provides these; preserve instead of rewriting again                                         |
| [ITB Surveyors, Spanish](https://www.itbsurveyors.com/inspeccion-precompra-embarcaciones.html)        | Concise accessible-condition scope, report/process and direct contact                              | Natural Spanish and purposeful links, not more repetitive keywords                                            |

Valencia search samples also surfaced judicial/engineering specialists, which
reinforces excluding those authority claims. Premium Yachts Spain is the same
operator's other brand, not treated as an independent competitor or evidence
of unrelated legal ownership. No competitor text, credentials, prices, client
claims or report timing were copied.

## Measurement baseline and follow-up

Whole-export-period canonical-page references from the original Performance
workbook, **not comparable 28-day baselines**:

| Page                                 | Range             | Clicks | Impressions | Recomputed CTR | Exported position |
| ------------------------------------ | ----------------- | -----: | ----------: | -------------: | ----------------: |
| `/es`                                | `Pages!A15:E15`   |      1 |         207 |          0.48% |             31.72 |
| `/es/pre-purchase-survey`            | `Pages!A14:E14`   |      1 |         253 |          0.40% |             25.22 |
| `/es/insurance-survey`               | `Pages!A100:E100` |      0 |           5 |             0% |             25.80 |
| `/es/valuation-damage-survey`        | `Pages!A74:E74`   |      0 |          15 |             0% |             52.87 |
| `/es/buyer-representation`           | `Pages!A104:E104` |      0 |           4 |             0% |             17.25 |
| `/es/yacht-delivery`                 | `Pages!A64:E64`   |      0 |          21 |             0% |             13.90 |
| `/es/pre-purchase-survey-calculator` | `Pages!A44:E44`   |      0 |          53 |             0% |             42.81 |

Historical `/es/inspeccion-precompra` and old Spanish subdomain query exposure
remain separately documented in the baseline; Sprint 02 redirects are preserved.
The site-wide query, page, country and device populations cannot be joined to
infer URL×query×country/device attribution. Spain's 20 clicks/2,488 impressions
(`Countries!A2:E2`), Desktop 64/5,162, Mobile 40/1,638 and Tablet 0/79
(`Devices!A2:E4`) are **all-site**, not Spanish-language or Spanish-page metrics.
Qualified organic enquiries and paid surveys remain unknown; they cannot be
inferred from Search Console or unverified GA4 reception.

Read-only connector cross-check: authorized `sc-domain:allyachtservice.com`,
finalized **25–27 November 2026**, no filters/comparison, access limited to three
days. `/es` returned 1 click/10 impressions/10% CTR/position 29; ES pre-purchase
0/13/0%/22.31; delivery 0/1/0%/1; survey calculator 0/3/0%/10.33. Insurance,
valuation and buyer representation returned null/no rows (**unknown, not zero**).
The precompra query paired to the service had 0/4/0%/37.5. Other rows included
mechanical-inspection wording and broad certification searches, not evidence to
expand scope. Tiny samples do not prove ranking success or cannibalisation.

Before authorized deployment define T as the first complete live day. Export
matching exact canonical Spanish-page and query/page data for T−28…T−1. After
publication compare complete windows T…T+27, T+28…T+55 and T+56…T+83, allowing
reporting finalization (approximately T+30/T+58/T+86 or later). Record deployment
commit/date, property, filters, source hashes and scope; do not compare these
full-period reference rows directly with a future 28-day window. Monitor clicks,
impressions, calculated CTR, query/page position, actual country/device segments
when jointly exported, canonical/legacy distribution and consented organic
accepted leads. Keep privately confirmed qualified enquiries/paid assignments
separate. Account for low counts, seasonality and concurrent sprints. No claimed
ranking, traffic or booking uplift before measurement. No scheduled monitoring,
indexing request or provider change is authorized by this plan.

## Release dependencies at Sprint 05

See the [Sprint 05.1 release checklist](SERVICE_LIMITS_RELEASE_REVIEW.md) for
the confirmed commercial limits and status of the external items below.

**NO-GO for publication approval**, separate from local implementation checks:

1. Owner must resolve service-specific 24/40 m limits and operational/licensing
   restrictions across locales and GBP. Existing claims remain unchanged in this
   sprint; no new numerical claim or calculator limit was introduced.
2. Confirm actual office hours and authorize the GBP/site reconciliation; review
   risk-free wording, coverage and delivery limit in the public profile.
3. Sprint 01 GA4 property reception, Enhanced Measurement/privacy and live safe
   Contact delivery checks remain external gates. Local mocks do not prove them.
4. Sprint 02 legacy-host provider activation and missing URL-level Coverage
   examples still require owner/provider evidence, not speculative content fixes.
5. Owner review of this Spanish wording before publication. Earlier Sprint 03/04
   approval for continuation is not a new scope/authority approval. No broad perito
   or judicial/statutory role was adopted.

No off-site authority problem is solved by code. Owner follow-up may include a
correct existing GBP, genuine IIMS profile link, relevant marina/yacht-club/yard
and broker citations where legitimately earned, and an authentic redacted sample
report in its separately approved sprint. No fake reviews, directory spam,
fabricated partnerships or purchased links.

## Files and validation

Created this review and `scripts/check-spanish-local-seo.mjs`.

Modified:

- `src/pages/es/index.astro`
- `src/data/es/home.ts`
- `src/data/es/insurance-survey.ts`
- `src/data/es/valuation-damage-survey.ts`
- `src/data/es/buyer-representation.ts`
- `src/data/es/yacht-delivery.ts`
- `scripts/check-spanish-localisation.mjs` (only deliberate metadata/H1 fixtures)
- `package.json` (adds `check:es-seo`, no dependencies)
- `docs/README.md`, `docs/TESTING_AND_QUALITY.md` (review index/check guidance)

The new check covers Spanish homepage positioning, each service's existing
quotation code/source, reciprocal contextual resources and single-office
Business/Person identity, NAP and hours. It runs on either build mode and does
not replace localization, legal, positioning or full technical SEO checks.

### Local validation results, 30 November 2026

- `PUBLIC_SITE_INDEXABLE=false npm run build` passed; `check:i18n`,
  `check:legal`, `check:es-seo` and
  `node scripts/check-technical-seo.mjs --preview` passed against that artifact.
- `PUBLIC_SITE_INDEXABLE=true npm run build` passed; `check:seo`,
  `check:es-seo`, `check:pre-purchase` and `check:positioning` passed against
  the indexable artifact. Both retain 103 HTML documents / 102 sitemap URLs;
  6,018 internal page/anchor links pass. Preview ordinary pages are noindex,
  production ordinary pages indexable, and 404 remains noindex.
- Formatting, Astro/Function TypeScript, ESLint, documentation, analytics mocks,
  calculators, credentials and `git diff --check` passed. Astro checked 256
  files with zero errors/warnings/hints; docs checked 37 Markdown files.
  One credential-check attempt encountered the previously observed intermittent
  macOS `EPERM` reading the unchanged certificate PDF; an ordinary read/retry
  passed. No asset, permissions or check was weakened to bypass it.
- Native Cloudflare Pages emulation on localhost verified all 66 unchanged
  exact rules return 301→200 without chains, including query preservation,
  percent-encoded legacy URLs and intentional genuine 404s. An initial probe
  ran before the local listener was ready; the completed runtime suite passed
  after startup. No remote Cloudflare operation or enquiry POST occurred.
- Output SHA-256 comparison with the pre-sprint indexable build identifies
  exactly five changed HTML documents: `/es`, insurance, valuation/damage,
  buyer representation and delivery. The other **98 documents**, including
  every EN/RU page and the Spanish pre-purchase, About, Contact, calculators,
  policies, archive and articles, are byte-identical. The child XML sitemap is
  byte-identical. Existing metadata architecture, canonical/hreflang, stable
  identities, provider relationships, redirects and route set are retained.
- Responsive rendered-DOM checks covered **39 page/viewport combinations**:
  nine Spanish pages (home, five services, About, Contact, survey calculator)
  and EN/RU home/pre-purchase, each at 390/820/1440 px. All had one H1, no
  horizontal overflow, no broken completed images and no captured console
  errors. Representative visual inspection covered the Spanish mobile home,
  tablet insurance and desktop valuation pages, plus mobile navigation and
  certificate dialog. Screenshots were not automated assertions.
- Actual home and five service hero clicks selected the correct Spanish
  Contact service and preserved their existing source parameters. A synthetic
  12 m sailing/base/afloat estimate displayed 750 € and transferred to Contact
  with `source=survey-calculator`. Analytics was rejected throughout; no Google
  script loaded. Cookie settings reopened and rejection worked. Actual Spanish
  → English → Russian insurance switcher clicks reached the equivalent pages.
- Spanish certificate dialog opened/closed, preview loaded without overflow,
  and direct original-PDF access remained. Certificate PDF, preview and unused
  standalone logo hashes match their existing regression values. No standalone
  IIMS logo was reintroduced into generated HTML/CSS.
- Local form submission remains correctly disabled without a public Turnstile
  site key. No real customer data, Turnstile challenge, email or GA4 event was
  submitted. Existing real-Function/analytics mocks passed; this does not prove
  production mailbox delivery or property reception.
- Of the initial 55 dirty paths, **49 remain byte-identical**. The six intended
  overlaps are Spanish home and buyer data, Spanish localization fixtures,
  package scripts, docs index and testing guide. The localization script's
  reverse-fixture reconstruction matches its initial SHA-256, proving no other
  assertion changed. Shared docs retain their prior content. No EN/RU source,
  Survey Tip, pre-purchase content, credential, domain logic or earlier sprint
  implementation was reverted. Twelve Sprint 05 files (two new, ten modified)
  leave **61 total dirty paths** across all sprints, with nothing staged.
- Diff and untracked-file credential-pattern scans found no exposed credentials;
  real environment files remain ignored/untracked. Local QA servers were stopped.

These passing local checks are not release approval. The business and external
dependencies above remain open. No commit, push, deployment, provider/DNS/GBP/GA
change or indexing request occurred. All changes remain local for owner review.
