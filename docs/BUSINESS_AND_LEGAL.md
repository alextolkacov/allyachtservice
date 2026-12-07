# Business and legal invariants

Last reviewed: 2026-12-07

This is internal engineering guidance, not legal advice. Legal/business documentation is not a substitute for the source-of-truth legal configuration and must be updated whenever approved legal facts change.

## Sources of truth

- Public business/contact/service-area data: [`src/data/site.ts`](../src/data/site.ts).
- Legal operator, registry, retention, approval and review status: [`src/data/legal.ts`](../src/data/legal.ts).
- Localized policy explanations: English legal Astro pages and typed Spanish/Russian legal modules.
- Independence/conflict wording: current About, Buyer Representation and Yachts for Sale content.

Do not copy a legal identifier from this document into code. Read and verify the current approved module.

## Brand and operator

### Durable rule

Distinguish the public trading brand from its legal operator in notices, privacy handling, contracts and structured data. Use the approved operator for each business; separate operators do not eliminate commercial conflicts.

### Current factual value

- Trading brand: **All Yacht Service**.
- Owner-approved operator: **SIA "Šķiperis"**, a company registered in Latvia. This identity was visible in the production legal pages checked on 7 December 2026.
- Premium Yachts Spain provides its own brokerage and yacht-sales services. The surveyor's COO role at Premium Yachts Spain and all conflict disclosures still apply.

The [central legal configuration](../src/data/legal.ts) stores the company registration number and registered Latvian address separately from the [Spanish operational office](../src/data/site.ts). The company registration number is not a tax identifier. See the [Sprint 11 migration report](LEGAL_OPERATOR_MIGRATION_SPRINT_11.md) for the cutover gate.

## Surveyor identity and role

### Durable rule

Use only approved professional descriptions and separate a professional role from a statutory corporate office. Do not infer insurance, regulatory status or legal authority from a qualification.

### Current factual value

- Aleksandrs Tolkacovs holds the **IIMS Professional Qualification in Yacht & Small Craft Marine Surveying** and is a licensed captain. Use the exact English qualification name inside naturally localized Spanish and Russian copy. It is an award, not a job title, company certification or membership.
- Current public company context identifies him as Chief Operating Officer of Premium Yachts Spain.
- The responsible contact named in the Legal Notices is Aleksandrs Tolkacovs — Chief Operating Officer (COO), SIA "Šķiperis", separate from his COO role at Premium Yachts Spain. Do not infer statutory representation or signing authority.

The IIMS qualification and its supporting certificate belong to Aleksandrs personally. The full credential evidence is presented on the localized About pages, while relevant survey-service pages may use the compact [`SurveyorCredentials`](../src/components/SurveyorCredentials.astro) presentation. Never describe the trading brand or legal operator as IIMS-certified, and never imply IIMS endorsement of the business or a guaranteed survey outcome.

The Business schema uses the neutral `siteConfig.businessDescription`; the
personal `professionalDescription` remains separate. Do not reuse a person's
qualification as the company's own certification or licensed role.

Do not describe him as statutory administrator or legal representative unless verified and approved. Do not describe IIMS as a Spanish regulator or imply that the qualification makes surveys legally mandatory. Do not edit the existing certificate, preview or original Survey Tips image bytes to update terminology.

See the [Sprint 07 evidence inventory](TRUST_PROFESSIONAL_EVIDENCE_SPRINT_07.md#verified-claims-and-evidence-inventory) for issuer verification, approved public assets and material still awaiting approval.

## Independence and conflicts

### Durable rule

- The commissioning client receives findings based on observed condition and agreed scope.
- Repair or brokerage interests must not influence findings.
- A relevant commercial relationship or potential conflict is disclosed before appointment.
- The client may choose another surveyor.
- Decline the assignment or agree clear limitations where appropriate independence cannot be maintained.

This is especially important when a vessel or transaction is connected with Premium Yachts Spain. Do not remove these disclosures to simplify marketing copy.

## Tax, insurance and legal-review status

### Durable rule

Never derive a VAT number from a Spanish NIF, use `vatID` schema, claim VIES/ROI registration, claim professional liability insurance or claim external legal review without explicit verified approval.

### Current factual value

- The owner approved publication of the Latvian tax identifier in the localized Legal Notices and as `taxID` in structured data. It is separate from the company registration number; both are defined in the central legal configuration.
- No `vatID` is published and no VAT/VIES registration claim is made.
- No professional liability insurance claim is approved in the repository.
- `externalLegalReviewCompleted` is `false`.

The former operator's approval does not carry over. The owner approved the Sprint 11 policies and operator/controller effective date of 4 December 2026. The Sprint 12 content date of 7 December 2026 is not owner or independent legal approval of this revision. The Terms retain Spanish law and their existing mandatory consumer-protection and dispute provisions.

## Retention and privacy

### Durable rule

Do not casually change enquiry, unsuccessful-quote, client-record or security-record retention language. The localized policies and Contact implementation must remain consistent with the central legal configuration and actual storage/processors.

### Current factual value

General enquiries and unsuccessful quotations are configured for 12 months. The owner approved a five-year period for survey reports and associated inspection records from final report issue to the client, or from formal assignment closure if no report is issued, with longer retention only where required by law or necessary for establishing, exercising or defending legal claims. The localized candidate implements the rule in Privacy §12; it is not a blanket period. Follow the [operating requirements](LEGAL_COMPLIANCE_SPRINT_12.md#approved-survey-record-retention). Do not implement automatic deletion. See [legal configuration](../src/data/legal.ts) and [localized policy wording](../src/i18n/policy.ts) for the other approved periods and exceptions.

The Contact privacy checkbox acknowledges that the visitor has read the Privacy Policy and understands enquiry handling. It is not blanket consent for every processing activity.

The site change does not transfer historical enquiries, processor agreements, contracts or invoices. Confirm access, retention, lawful handling and any required notices for earlier records before the cutover.

The owner removed the All Yacht Service GA4-to-Google Ads account link on
7 December 2026. Website advertising measurement remains inactive; Premium
Yachts Spain's separate advertising is outside this change. The owner deferred
Google Workspace administrative and contractual changes until a new company is
established. This does not change the current website operator or resolve the
applicable processor terms and safeguards. See the [Sprint 12.2 release
assessment](LEGAL_COMPLIANCE_SPRINT_12.md#sprint-122-final-compliance-review).

## Service and reporting claims

The owner confirmed in Sprint 05.1 that **yacht surveying is offered up to
40 m** and **professional yacht delivery up to 24 m**, both inclusive. These
commercial limits are centralized in [service-limits.ts](../src/data/service-limits.ts).
No additional company-specific restrictions were specified. The surveying limit
applies to pre-purchase, insurance-condition and valuation/damage survey requests,
not to general enquiries or standalone Buyer Representation.

Acceptance of an assignment requires review of applicable licensing, vessel
requirements, crew qualifications, professional competence, operating conditions,
availability and agreed scope. This confirmation is not an independent legal or
licensing assessment, nor authorization for every vessel within these lengths.
See the [release checklist](SERVICE_LIMITS_RELEASE_REVIEW.md) for remaining gates.

- “Reports normally issued within 48 hours” is qualified by completion and, on some pages, applicability or assignment scope. Do not turn it into a guarantee.
- Standard-English reporting and optional paid translation are owner-approved operating context but are not centralized in executable configuration; verify before changing or expanding the public claim.
- Mediterranean travel fees are scope-dependent.
- A survey is limited by access, conditions and agreed scope and does not replace specialist investigation automatically.
- Buyer support does not replace legal, tax, customs, registration or contract advisers.

## Change procedure

1. Obtain verified owner/legal input.
2. Update the central source module first.
3. Update all affected EN/ES/RU policies, visible pages, email content and schema.
4. Update this document and, for a policy-level decision, add or supersede an ADR.
5. Run the legal, localization and indexable-build checks from [Testing and Quality](TESTING_AND_QUALITY.md).
