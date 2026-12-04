# Business and legal invariants

Last reviewed: 2026-12-04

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
- Owner-approved operator for the **local Sprint 11 candidate**: **SIA "Šķiperis"**, a company registered in Latvia. The released site still represents the former operator until an authorized cutover.
- Premium Yachts Spain provides its own brokerage and yacht-sales services. The surveyor's COO role at Premium Yachts Spain and all conflict disclosures still apply.

The [central legal configuration](../src/data/legal.ts) stores the company registration number and registered Latvian address separately from the [Spanish operational office](../src/data/site.ts). The company registration number is not a tax identifier. See the [Sprint 11 migration report](LEGAL_OPERATOR_MIGRATION_SPRINT_11.md) for the cutover gate.

## Surveyor identity and role

### Durable rule

Use only approved professional descriptions and separate a professional role from a statutory corporate office. Do not infer insurance, regulatory status or legal authority from a qualification.

### Current factual value

- Aleksandrs Tolkacovs is presented as an **IIMS-Certified Yacht and Small Craft Marine Surveyor and Licensed Captain**.
- The yacht and small craft credential is the Professional Qualification recorded by IIMS, not a second award.
- Current public company context identifies him as Chief Operating Officer of Premium Yachts Spain.
- His responsible-contact role for All Yacht Service is Marine Surveyor; it does not represent a company officer or statutory representative role.

The IIMS qualification and its supporting certificate belong to Aleksandrs personally. The full credential evidence is presented on the localized About pages, while relevant survey-service pages may use the compact [`SurveyorCredentials`](../src/components/SurveyorCredentials.astro) presentation. Never describe the trading brand or legal operator as IIMS-certified, and never imply IIMS endorsement of the business or a guaranteed survey outcome.

The Business schema uses the neutral `siteConfig.businessDescription`; the
personal `professionalDescription` remains separate. Do not reuse a person's
qualification as the company's own certification or licensed role.

Do not describe him as statutory administrator or legal representative unless verified and approved. Do not describe IIMS as a Spanish regulator or imply that IIMS certification makes every survey legally mandatory.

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

The former operator's approval does not carry over. The owner approved the localized policies for SIA "Šķiperis" and confirmed the operator and controller effective date as 4 December 2026. This is separate from external legal review and operational cutover. The Terms retain Spanish law and their existing mandatory consumer-protection and dispute provisions pending professional review.

## Retention and privacy

### Durable rule

Do not casually change enquiry, unsuccessful-quote, client-record or security-record retention language. The localized policies and Contact implementation must remain consistent with the central legal configuration and actual storage/processors.

### Current factual value

General enquiries and unsuccessful quotations are configured for 12 months. Client and service records, security records and exceptional extensions use approved criteria rather than one universal fixed period. Read the complete current wording in [`src/data/legal.ts`](../src/data/legal.ts).

The Contact privacy checkbox acknowledges that the visitor has read the Privacy Policy and understands enquiry handling. It is not blanket consent for every processing activity.

The site change does not transfer historical enquiries, processor agreements, contracts or invoices. Confirm access, retention, lawful handling and any required notices for earlier records before the cutover.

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
