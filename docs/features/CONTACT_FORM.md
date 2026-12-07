# Contact form

Last reviewed: 2026-12-01

## Purpose and scope

The Contact feature provides one EN/ES/RU enquiry workflow while keeping validation, anti-abuse and email delivery on the server. The public pages are `/contact`, `/es/contact` and `/ru/contact`; all post to `/api/contact`.

Relevant sources:

- UI and browser handoff: [`src/components/ContactForm.astro`](../../src/components/ContactForm.astro).
- Localized interface copy: [`src/i18n/contact.ts`](../../src/i18n/contact.ts).
- Canonical service values: [`src/utils/contact.ts`](../../src/utils/contact.ts).
- Pages Function: [`functions/api/contact.ts`](../../functions/api/contact.ts).
- Validation, Turnstile and Gmail: [`functions/_lib`](../../functions/_lib).

## Request flow

```mermaid
sequenceDiagram
  participant V as Visitor
  participant UI as Localized Contact form
  participant T as Turnstile
  participant F as Cloudflare Pages Function
  participant G as Gmail API
  V->>UI: Enter enquiry and optional files
  UI->>T: Request token for action contact
  UI->>F: POST multipart form to /api/contact
  F->>F: Validate origin, timing, fields, files and abuse controls
  F->>T: Verify token, action and expected hostname
  T-->>F: Verification result
  F->>G: Send MIME email with OAuth
  F-->>UI: Safe JSON result and reference
  UI-->>V: Localized success or actionable errors
```

## Canonical payload

Service values remain canonical across locales:

- `pre-purchase-survey`
- `insurance-survey`
- `buyer-representation`
- `yacht-delivery`
- `valuation-damage-survey`
- `general-enquiry`

Do not translate these codes. Localized labels are presentation only. The form also submits `locale`, source/page context and, when valid, a calculator reference and structured payload. Visitor text remains as submitted.

## Validation and privacy

Browser validation provides localized feedback; the server repeats authoritative checks. Required elements include a valid name/email, a 20–5,000-character message, form-session timing, Turnstile token and Privacy Policy acknowledgement. Optional phone, vessel, date and location fields are bounded and normalized. A supplied length is checked against the [published service maximum](../BUSINESS_AND_LEGAL.md#service-and-reporting-claims) for the selected survey or delivery service in the browser and on the server. Length may be omitted for a direct enquiry. Buyer Representation and General Enquiry retain the existing contact field bounds without an additional service cap.

Vessel type, length, location and preferred date are grouped as optional details.
An attached estimate hides values already supplied; delivery still allows an
optional exact length and current location because a band and planned departure
port do not establish either. No form field became newly required. Only known
service/source values are accepted for URL preselection and routing attribution;
free-text and vessel-prefill query values are ignored. Both server-generated
email and metadata-only logs use controlled source labels. The email page is
derived from the locale's canonical Contact path, not a supplied URL.

The acknowledgement means the visitor has read the localized Privacy Policy and understands enquiry handling. It is not universal consent. A Contact or policy change must keep EN/ES/RU links and wording aligned with actual processing.

Contact, calculator handoff and Turnstile work even if both optional cookie categories are denied. A successful Gmail API acknowledgement can emit the existing GA4 lead event only with Analytics consent; no Google Ads conversion is configured here. Authorised Google Workspace mailbox users handle enquiries; confirm Workspace terms and administrative access as the operator. Survey reports and associated inspection records have a separate five-year standard, not a five-year Contact inbox retention rule. See [Business and Legal](../BUSINESS_AND_LEGAL.md#retention-and-privacy).

The [Sprint 11 candidate](../LEGAL_OPERATOR_MIGRATION_SPRINT_11.md) identifies
the new controller on each Contact page and in the existing operator field in
internal enquiry emails. The mailbox, OAuth, Turnstile, request contract and
acknowledgements are unchanged. Verify lawful access to current and historical
enquiries before the cutover; a local delivery mock is not proof of inbox receipt.

## Attachments

- At most three files.
- At most 2 MB per file.
- At most 3 MB combined; overall request limit is 4.5 MB.
- PDF, JPEG, PNG and WebP only.
- MIME type, extension and binary signature must agree.
- Filenames are normalized, control/path characters removed and length bounded.

Do not loosen these limits independently in the browser, server, policies or tests. The current validation is not an antivirus scanner; do not claim otherwise.

## Abuse and security controls

- same-origin and multipart-only requests;
- hidden honeypot with success-like response;
- valid form age (minimum two seconds, maximum four hours);
- server-side Turnstile verification for action `contact` and allowed hostnames;
- SHA-256-derived IP cache key and 60-second rate interval;
- 24-hour submission-ID deduplication;
- no-store API responses;
- sanitized, limited metadata logs without enquiry body or credential values.

See [Security and Secrets](../SECURITY_AND_SECRETS.md).

## Gmail delivery

The Function uses stored Google OAuth credentials to obtain a short-lived access token and calls the Gmail send API. It creates multipart plain-text/HTML email and optional attachment parts. `From` is the configured website sender, `To` is the business mailbox, and `Reply-To` is the validated visitor name/email. Successful responses include the generated `AYS-...` reference.

Browser-facing feedback distinguishes field errors, verification, rate limit,
temporary failure and a connection interruption without exposing provider
details. The in-flight lock and a live sending status prevent accidental repeat
submission. A recoverable failure keeps entered data and the request identifier.
Success displays the localized acknowledgement and existing reference without
claiming a booking, confirmed fee, inbox delivery or response time. Duplicate
acknowledgements do not ask for a retry. Direct phone, WhatsApp and email remain
visible alternatives.

## Calculator handoff

The shared success handler also emits consent-gated `generate_lead` only when the
Function returns `leadAccepted: true` after Gmail API acceptance. Honeypot and cached
duplicate acknowledgements omit it. See [Analytics](../ANALYTICS.md) for parameters,
deduplication limitations and the distinction between acceptance and delivery.

A calculator stores a versioned estimate in `sessionStorage`, then links to the
localized Contact route with a service/source query and a reference in the
fragment. The old reference query is read-only compatibility input. Contact
checks the matching key, age, shape and reference and recomputes the result
before displaying it. Missing, invalid or expired estimates provide a return
link or allow a direct enquiry without an estimate. A mismatched link does not
delete a newer saved estimate. Revise restores the inputs, not the enquiry
draft. Remove detaches the estimate and lets the visitor edit the vessel fields.

The server validates the submitted reference, service/source, age and canonical
inputs/results, then generates the email summary itself. A survey length must
match the estimate; an optional exact delivery length must match its eligible
band. A rejected attachment must be removed or recalculated. This verifies
calculator consistency, not real dimensions or operational eligibility.

The legacy `ays:contact-prefill` key is read/remove compatibility input only; current code does not write it.

## Operational dependencies

Names only:

- `PUBLIC_TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY`
- `TURNSTILE_EXPECTED_HOSTNAMES`
- `CONTACT_FROM_EMAIL`
- `CONTACT_TO_EMAIL`
- `GOOGLE_OAUTH_CLIENT_ID`
- `GOOGLE_OAUTH_CLIENT_SECRET`
- `GOOGLE_OAUTH_REFRESH_TOKEN`

Production requires a matching Turnstile widget/hostname configuration and Gmail authorization. Never put private values in public build variables.

### Provisioning checklist

1. Use the approved Google Cloud project for the existing Google Workspace mailbox and enable the Gmail API.
2. Create a server-side OAuth client and authorize the mailbox for offline access using only the Gmail send scope.
3. Put the OAuth values in encrypted Cloudflare secrets; never paste them into source, docs or public variables.
4. Create/configure the Turnstile widget for the exact production and intended preview hostnames.
5. Configure the public widget key at build time and the server key/expected hostnames at runtime in each relevant Cloudflare environment.
6. Verify the Turnstile widget mode, hostname allowlist, pre-clearance and other dashboard-only settings in Cloudflare; repository code cannot prove them.
7. Regenerate Function binding types when binding names change.

This Gmail API implementation does not require changing the domain's MX, SPF or DKIM records merely to send through the already-authorized mailbox.

## Change validation

Run the current scripts documented in [Testing and Quality](../TESTING_AND_QUALITY.md), with emphasis on Function typecheck, lint, legal/storage regression, EN/ES/RU validation and both build modes. For a behavior change, use Cloudflare local preview and, only when configured/authorized, a controlled delivery test. Verify Reply-To, attachments, localized errors, success reference and sanitized logs.
