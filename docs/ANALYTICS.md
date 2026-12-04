# Analytics

Last reviewed: 2026-12-01

## Initialization and consent

The public Measurement ID `G-3WDX4NP4TW` lives in [analytics.ts](../src/data/analytics.ts).
[CookieConsent](../src/components/CookieConsent.astro) remains the only loader on all
EN/ES/RU pages. It queues arguments-object commands: denied Consent Mode v2 default,
analytics-only grant, sanitized `set`, then `js`. It loads `gtm.js?id=G-…` once per
document; there is no GTM container, explicit `config`, or manual `page_view`.
This matches [Google's current snippet](https://developers.google.com/tag-platform/gtagjs).
The automatic page view handles full-document navigation. No installation defect was
established from the reported empty Realtime screen; replacing the tag would not
diagnose property-side configuration.

Basic consent mode blocks the script entirely before grant and after rejection.
First-party preference `ays:analytics-consent:v1` stores granted/denied. Failure to
save keeps measurement off. Footer settings permit withdrawal: disable the event
sender, deny consent, clear accessible first-party GA cookies, then reload. Advertising
storage, user data and personalization remain denied; Google signals and advertising
personalization signals are also explicitly disabled. No Ads click IDs are forwarded.
Forms/calculators do not depend on consent or wait for measurement. No past events
are replayed after later consent. Withdrawal cannot erase data already received by Google.

## Attribution and payload boundary

[Analytics helpers](../src/utils/analytics.ts) construct payloads rather than forwarding
caller objects. Page paths/titles are static site content. Fragments and arbitrary query
parameters are excluded. External HTTPS DNS referrers are reduced to origin only (no
path, query, credentials or port), preserving search/social/referral classification
without search terms or identifying paths. Invalid, non-HTTPS and IP referrers are dropped.

The five standard UTMs are accepted only once per key, lowercased, at most 64 characters,
and only if present in the public `campaignValues` registry. Unregistered/free-text
labels are deliberately dropped: syntax alone cannot distinguish a person's name from
a campaign. Add a new non-personal campaign taxonomy and regression fixture before
using it. Same-site transitions ignore campaign UTMs, including language navigation.
GA4 handles session attribution; there is no custom attribution storage, acquisition
event or UTM propagation. Attribution lost before consent is not reconstructed.

Never send names, email, phone, vessel identifiers, files, messages, calculator values,
enquiry/reference IDs, raw form data or full query strings to GA4. Event parameters
are controlled `service_type`, `lead_source` (contact-page, survey-calculator or
delivery-calculator) and `page_language` (en/es/ru). `send_to` explicitly sets the destination.

## Events and acknowledgement

| Event                          | Trigger                                                                                                          | Excluded                                                                              |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `generate_lead`                | Successful HTTP response with ok, leadAccepted true, reference and submission ID after Gmail API accepts sending | Clicks, validation/CAPTCHA failures, timeout, failed send, honeypot, cached duplicate |
| `survey_estimate_calculated`   | Valid survey estimate displayed after explicit calculation                                                       | Keystrokes, errors and quote clicks                                                   |
| `delivery_estimate_calculated` | Valid delivery estimate displayed after explicit calculation                                                     | Keystrokes, invalid route and quote clicks                                            |
| `quote_request_clicked`        | Click on a calculator's quotation link with a current saved estimate                                             | Direct Contact links, WhatsApp, unavailable storage and actual submissions            |

The Contact Function adds `leadAccepted` only after `sendContactEmail` completes. This
is provider acceptance, **not mailbox delivery**, a qualified prospect or paid work.
All service selections share `/api/contact`. The browser has an in-flight lock and an
in-memory set of acknowledged submission IDs, neither sent to Google. Server duplicate
acknowledgements intentionally lack the tracking flag. A lost success response followed
by a retry can undercount, but does not create a lead event from a duplicate acknowledgement.
Existing server cache deduplication remains unchanged; it is not a transactional
exactly-once guarantee across concurrent independent clients. Repeated explicit
calculator submissions count actions, not unique people/leads. Old data-analytics-event
attributes remain inert; no generic click/form tracking is installed.

The Sprint 06 quote event measures intent, not an accepted enquiry or proof
that Contact loaded. It is emitted only from either calculator's result CTA or
its final CTA while a saved result is available, with the matching calculator
source and service. It sends neither the estimate reference nor the destination
URL. Keyboard activation uses the same click event. WhatsApp is not measured
as a lead or as this quote event.

## Tests and provider verification

Run `npm run check:analytics` (VM browser and response mocks; never sends email), plus
[Testing and Quality](TESTING_AND_QUALITY.md). At 390/820/1440 verify no script/cookies
without consent, one loader after acceptance, one auto page view per document,
working forms/calculators with rejection, withdrawal and EN/ES/RU navigation. Use only
synthetic public campaign labels. Local tests do not prove property reception.

Keep four evidence levels separate: (1) queued browser command; (2) outgoing collection
with tid G-3WDX4NP4TW, expected en and sanitized dl/dr; (3) endpoint HTTP 204; (4) event
visible in the intended GA4 property. A 204 is not proof of property receipt. Blockers,
filters, wrong property/stream, disconnected destination and testing without debug mode
remain possible explanations, not established causes.

Owner-supplied prior production observations: seven consented loads produced seven
page-view requests and a 204; Realtime zero, no DebugView device. In the Release 01
handoff the owner reported disabling automatic form interactions and outbound
clicks and retaining page views; the supplied screenshot also showed Site search
off. Earlier checks had found automatic form/search events with synthetic query
data under cached settings. A fresh-load pass alone does not close that gate.
Sprint 06 did not obtain a verified normal-tag network retest or confirmation
of reception in the intended GA4 property. Treat both as open until a dated
network capture and property check confirm them. No provider settings were changed.

Owner actions before release/acceptance:

1. Admin → Data streams: select the intended web stream; verify Measurement ID and
   Google tag destinations. Record property/stream IDs privately.
2. Inspect internal/developer traffic filters and Active/Testing state. Test a clean,
   consented browser without extensions/blockers and match Realtime to the intended stream.
3. Audit Enhanced Measurement and UI-managed tags. Disable automatic form interactions
   and outbound clicks where WhatsApp/mailto URLs include enquiry text; review site
   search/history collection for URL leakage. Avoid duplicate lead/page-view tags.
   In-page sanitization does not validate remote configuration; this is a privacy release gate.
4. Use Tag Assistant and synthetic data to inspect destination, consent and payload.
   DebugView requires an explicitly debug-enabled test device; debug is not enabled globally.
   Match the network event to the property, not just a 204. Do not send a real enquiry
   or test email to the business inbox without approval.
5. After an authorized success test, Admin → Data display → Events/Key events: mark
   or create `generate_lead` as a Key Event. Do not count form starts/calculations as
   enquiries. Event-scoped custom dimensions are optional for the three controlled parameters.
6. Review EN/ES/RU privacy/cookie wording with the owner/legal adviser. The
   [Sprint 11 operator migration](LEGAL_OPERATOR_MIGRATION_SPRINT_11.md) changes
   the intended controller, not the measurement ID, events, consent or tracking
   behavior. Verify agreement/account administration before cutover; prior
   approval does not transfer to the new controller.

See [SEO Growth Baseline](SEO_GROWTH_BASELINE.md) for reporting and provenance.
