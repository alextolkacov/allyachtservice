# Sprint 11 — Legal operator migration

## Approval follow-up — 4 December 2026

The Cloudflare build for `12c3771` failed the original publication check before deployment; the previous site remained live. The owner approved public display of `LV40003450628` as the tax identifier (distinct from company registration `40003450628`), final EN/ES/RU policy publication, and using 4 December 2026 for both approval and operator/controller effectiveness. The local follow-up records those inputs without changing or bypassing the build guard. No VAT/VIES registration claim or external legal sign-off is recorded, and the governing-law and dispute provisions are unchanged.

The follow-up is local only. It does not verify payment/contract readiness, confirm provider agreements or authorize a transfer of existing contracts or previously collected data. Confirm those operational items and separately authorize deployment before publishing. The rest of this report records the original pre-approval sprint and its then-current worktree and validation evidence.

Reviewed **4 December 2026** (Europe/Madrid). This is an unpublished website candidate for owner review, not a transfer instrument, legal opinion or approval to start trading under the new entity.

## Current release and approved facts

Started with a clean `main` aligned with remote `main` at `fbcda487e9d8e53fdd797e326695f5b69fbbe5ce`. The Cloudflare production check for Release 02 succeeded on 1 December at 15:52 CET (deployment `f3355438-a88f-4956-b83a-336a753fc0ed`); the live Legal Notice still showed the former operator on 4 December. Sprint 11 stays local. Release 02, its Survey Tips and Sprint 07.1's deferred status are unchanged.

| Field                                       | Approved local value                                                                                         |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Trading name                                | All Yacht Service                                                                                            |
| Former operator                             | PREMIUM YACHTS SPAIN, S.L. (historical for All Yacht Service; its brokerage remains separate)                |
| Intended legal operator and data controller | SIA "Šķiperis"                                                                                               |
| Country and company registration            | Latvia; 40003450628 (company registration number, not a tax ID)                                              |
| Registered legal address                    | Zaru iela 3, Spilve, Babītes pag., Mārupes nov., LV-2101, Latvia                                             |
| Actual operational office                   | Edificio Timonel, Local 73, Puerto Deportivo Luis Campomanes, Marina Greenwich, 03599 Altea, Alicante, Spain |
| Public email / telephone and WhatsApp       | info@allyachtservice.com / +34 695 718 540                                                                   |
| Responsible contact                         | Aleksandrs Tolkacovs — Marine Surveyor, All Yacht Service; equivalent roles in ES/RU                         |

Company facts are owner-supplied; no independent registry extract or professional legal review was obtained. [Legal configuration](../src/data/legal.ts) and [operational office/contact data](../src/data/site.ts) are authoritative in code.

## Reference inventory and implementation

| Classification                              | Findings and changes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Outdated registration and title             | Removed the Spanish NIF, Alicante Mercantile Registry and inscription, IRUS, CNAE, Spanish company form and Calp registered address from current All Yacht Service copy/configuration. Removed former tax ID from JSON-LD. The Legal Notice names a Marine Surveyor as the responsible contact, not a COO.                                                                                                                                                                                                                                                                                                                |
| Genuine brokerage references                | Retained external Premium Yachts Spain links, sales listings, broker-controlled prices/availability and image-source statements. No brokerage or sale is attributed to the Latvian company. Kept Aleksandrs’s separate COO role at Premium Yachts Spain and his personal IIMS qualification, graduate-register link, biography and certificate.                                                                                                                                                                                                                                                                           |
| Revised commercial relationships            | Home, About, Pre-Purchase Survey, Buyer Representation and Yachts for Sale in EN/ES/RU identify All Yacht Service as operated separately by the Latvian company, retain the role disclosure and preserve prior conflict, independent findings and alternative-surveyor/decline safeguards where applicable. Separate entities do not eliminate conflicts.                                                                                                                                                                                                                                                                 |
| Legal Notice, Privacy, Terms, Cookie Policy | All 12 pages use one shared facts component; visible mailto, both offices in Legal Notice/Privacy, controller in Privacy/Cookie and contractual provider in Terms. Policy revision date is 4 December 2026, not an effective date or legal sign-off. The Spanish governing-law clause changed only in the operator name; the draft preserves the existing mandatory consumer-protection and disputes/jurisdiction text pending advice.                                                                                                                                                                                    |
| Contact, footer, email, schema              | Each Contact notice names the new controller. The footer links the operator name to each locale’s Legal Notice and retains the Altea office. Both plain-text and HTML internal enquiry emails already read the legal module; mailbox, reply-to, signatures/acknowledgements, routing, Turnstile, Gmail, calculator handoff and server recalculation were not changed. The single Business entity keeps its ID and Altea address and uses a generic `PropertyValue` registration identifier. The Person ID, Service/Article references, visible authors, dates, URLs, canonical/hreflang and sitemap model stay unchanged. |
| Historical evidence                         | Earlier sprint and release reports describe the former operator or former shared-brand relationship. They remain historical, not instructions for the new entity.                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Awaiting approval                           | Tax/publication requirements, actual effective date, authority/DPA decisions, payment and existing-agreement handling; see below.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

### Privacy transition

Review current Contact and quotation data, session-stored estimates, email/attachments, Gmail, Cloudflare/Turnstile, GA4/cookies, security records, recipients and rights against the existing implementation. The draft keeps the existing legal bases, processor descriptions, data retention windows/criteria, transfers wording and consent logic. It does not claim that existing provider contracts or past enquiries transfer. It describes the right to complain to a competent supervisory authority, with AEPD as a Spanish contact, without naming an unverified lead authority. Confirm the final Spain/Latvia presentation with the adviser. Do not copy or merge old mailbox data as part of this software change.

Before cutover, inventory current/past enquiries and instructed assignments privately, identify their controller and legal basis, record what stays with the former operator, decide whether any lawful transfer is needed and what notice/data-subject process applies, restrict mailbox/attachment/log access, and handle open requests and exceptions. Record the effective date before publishing; do not backdate the revision or assume release date equals legal effective date.

### Documents and external accounts — not changed

No future-use quote, agreement, invoice, delivery, report-cover, letterhead or email-signature template was found among the repository files or supplied separately for this sprint. Website terms are not engagement terms. The internal enquiry email is application code, not an invoice or contract. Prepare future-only documents after confirming the approved operator, registration/addresses, tax treatment, payment/account ownership, effective date and authorized signer. Keep already issued/signed records and existing report archives unchanged.

| System                                                                                         | Evidence and correction to review                                                                                                                                                                                                                                    | Access / adviser review                                  | Status                          |
| ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------- |
| Google Business Profile                                                                        | Public All Yacht Service name/Altea location should stay. Check legal/admin ownership, terms and any billing fields privately; current private operator not verified. Do not create a duplicate or change public name/reviews.                                       | Owner; legal if administrative entity transfer needed.   | Not changed                     |
| Yachtxchange / surveying directories                                                           | Public Yachtxchange discovery reference and IIMS qualification are not proof of legal-operator data or professional membership. Check claimed profiles, intake routing, company fields and terms.                                                                    | Owner; provider/professional confirmation as applicable. | Not changed                     |
| Social profiles, marina, supplier records                                                      | Preserve trading identity and verified location. Inspect legal entity/contracting and billing fields privately; no current private values verified.                                                                                                                  | Owner; accounting for supplier contracts/invoices.       | Not changed                     |
| Quotes, survey/delivery agreements, invoices, report covers, letterhead and email signatures   | Confirm approved future-use versions with the trading brand plus registered company. Do not change old versions retroactively or issue/reissue documents from the sprint.                                                                                            | Owner + cross-border legal/accounting.                   | No templates supplied or edited |
| Payment and accounting                                                                         | Verify approved entity can contract and receive payments; check VAT/NIF, bank account ownership, invoice numbering, tax treatment and bookkeeping.                                                                                                                   | Owner + Spanish gestor and Latvian accountant.           | Not changed                     |
| Insurance and professional arrangements                                                        | Determine whether coverage, professional references, engagements and responsibilities must change; do not publish an insurance or licensing claim.                                                                                                                   | Owner + insurer/adviser.                                 | Not changed                     |
| Cloudflare/Turnstile, Google Workspace/Gmail/Google Cloud OAuth, GA4 and other data agreements | Website functionality is unchanged. Ownership/DPAs and account access under the new controller not independently verified. Confirm vendor roles, agreements, authorized mail access, retention, transfers and consent records; retain existing analytics safeguards. | Owner + privacy adviser/account administrators.          | Not changed                     |

### Decisions for the owner and advisers

1. Should future agreements retain Spanish law or use Latvian law, and what mandatory consumer safeguards/jurisdiction apply? Confirm current Terms at cutover; do not change the draft clauses without separate approval.
2. Which LSSI public-information requirements apply to this Latvian company with an Altea office? Does that presence require Spanish registrations, separate disclosures, a Spanish NIF, or other tax identification? Confirm disclosure requirements before opening the build gate.
3. Determine VAT registration, invoicing, payment ownership, permanent establishment and other Spanish/Latvian obligations.
4. Confirm the applicable supervisory authority or authorities, data-controller and processor arrangements, permitted transfers and any updated notices, and how to handle previously collected enquiries and outstanding rights requests.
5. Confirm responsibility for existing agreements, obligations, liabilities, issued invoices and unfinished assignments. The website change does not transfer or novate them.
6. Confirm applicable professional and insurance arrangements, authorize the localized policies for the new entity, and set the exact effective transition date. Coordinate publishing, new quotations, billing, mailbox access and external account changes with that date.

References for advisers, not conclusions: [Spanish LSSI, especially Art. 10 (BOE)](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758#a10), [Rome I (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2008/593/oj), [Brussels I recast (EUR-Lex)](https://eur-lex.europa.eu/eli/reg/2012/1215/oj), [GDPR, especially Arts. 13–14, 28, 56 and 77 (EUR-Lex)](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32016R0679), and [EDPB authority directory](https://www.edpb.europa.eu/about-edpb/our-members_en).

## Release status and validation

**NO-GO for publication.** The normal indexable build must remain blocked until the tax-disclosure decision, new operator’s final policy approval and actual operator/controller effective date are recorded. Also confirm business ability to act as provider and receive payments, and settle the controller/provider and existing-agreement transition. External discovery listing updates can be scheduled separately where they do not gate the legal/business cutover. No external actions, real enquiry, commit, push or deployment are authorized by this report.

### Validation evidence (no provider writes)

- Astro/TypeScript (including Functions), ESLint, formatting, docs, EN/ES/RU localization, all 12 legal pages, credentials, positioning, pre-purchase, Spanish SEO, Survey Tips, analytics and calculator/Contact regressions passed. The first direct build hit a macOS file-read error on the unchanged certificate; validation used an isolated copy of the exact candidate and unchanged tracked assets, with no permission or asset change.
- Preview-safe build: 112 HTML documents and 111 sitemap URLs. The URL set exactly matched the live Release 02 sitemap. Native local Pages checks passed all 66 exact 301 rules including query preservation, the landing targets and intentional 404s.
- The **normal indexable build correctly stopped** for the three pending fields. In a separate and non-deployable test copy, synthetic tax-disclosure, final-approval and transition inputs exercised the indexable rendering path. That build and SEO/schema/sitemap and Survey Tips checks passed (112 HTML / 111 URLs). No synthetic approvals are in the worktree.
- Local browser QA ran 108 page/viewport combinations (nine page groups × three locales × 360, 390, 820 and 1440 px), including footers, 48 visible and functional policy email links, and consent rejection, opt-in and withdrawal. No horizontal overflow, broken links in the SEO link sweep, or browser errors in the checked paths. All three Terms clauses matched production after substituting only the legal name. No test provider requests were transmitted.
- Calculator regression retained prices, service lengths, typed handoff, tamper/expiry and server recalculation. The real Contact Function was exercised with mocks; a separate mocked OAuth/Gmail check decoded both UTF-8 MIME bodies, found the exact new operator and verified the unchanged recipient. No inbox delivery or live GA4 receipt test was undertaken.

### Exact local manifest

Final branch remains `main` aligned with `origin/main` at `fbcda48`, with 49 modified and 3 new files, nothing staged or deleted. The manifest contains no new assets, legal templates, environment files or unrelated source changes.

```text
M docs/ANALYTICS.md
M docs/ARCHITECTURE.md
M docs/BUSINESS_AND_LEGAL.md
M docs/CONTENT_AND_LOCALISATION.md
M docs/DEVELOPMENT_HANDOFF.md
M docs/LOCAL_AUTHORITY_GROWTH_SPRINT_10.md
M docs/PROJECT_SPECIFICATION.md
M docs/README.md
M docs/SECURITY_AND_SECRETS.md
M docs/SEO_AND_INDEXING.md
M docs/SEO_SPANISH_LOCAL_SPRINT_05.md
M docs/SERVICE_POSITIONING_REVIEW.md
M docs/features/CONTACT_FORM.md
M scripts/check-legal-foundation.mjs
M scripts/check-russian-localisation.mjs
M scripts/check-service-positioning.mjs
M scripts/check-spanish-localisation.mjs
M src/components/Footer.astro
M src/components/SurveyRelationshipNote.astro
M src/data/es/about-us.ts
M src/data/es/buyer-representation.ts
M src/data/es/home.ts
M src/data/es/legal/cookie-policy.ts
M src/data/home.ts
M src/data/legal.ts
M src/data/ru/about-us.ts
M src/data/ru/buyer-representation.ts
M src/data/ru/home.ts
M src/data/ru/legal/cookie-policy.ts
M src/i18n/contact.ts
M src/pages/about-us.astro
M src/pages/buyer-representation.astro
M src/pages/contact.astro
M src/pages/cookie-policy.astro
M src/pages/es/cookie-policy.astro
M src/pages/es/legal-notice.astro
M src/pages/es/privacy-policy.astro
M src/pages/es/terms-and-conditions.astro
M src/pages/es/yachts-for-sale.astro
M src/pages/legal-notice.astro
M src/pages/privacy-policy.astro
M src/pages/ru/cookie-policy.astro
M src/pages/ru/legal-notice.astro
M src/pages/ru/privacy-policy.astro
M src/pages/ru/terms-and-conditions.astro
M src/pages/ru/yachts-for-sale.astro
M src/pages/terms-and-conditions.astro
M src/pages/yachts-for-sale.astro
M src/utils/seo.ts
A docs/LEGAL_OPERATOR_MIGRATION_SPRINT_11.md
A src/components/PolicyPartyDetails.astro
A src/i18n/commercial-relationship.ts
```
