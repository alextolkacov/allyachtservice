# Analytics

Last reviewed: 2026-12-07

## Initialization and consent

The public Measurement ID `G-3WDX4NP4TW` lives in [analytics.ts](../src/data/analytics.ts).
[CookieConsent](../src/components/CookieConsent.astro) remains the only loader on all
EN/ES/RU pages. It queues arguments-object commands: denied Consent Mode v2 default,
analytics-only grant, sanitized `set`, then `js`. It loads `gtm.js?id=G-…` once per
document; the site does not embed a separate GTM loader or issue explicit
`config` or manual `page_view` commands.
This matches [Google's current snippet](https://developers.google.com/tag-platform/gtagjs).
The automatic page view handles full-document navigation. No installation defect was
established from the reported empty Realtime screen; replacing the tag would not
diagnose property-side configuration.

Basic consent mode blocks the script before any Analytics grant and after rejection.
Necessary storage is always on. Analytics and Advertising are independent
booleans in `ays:cookie-consent:v2`. A valid legacy Analytics grant or denial
(`ays:analytics-consent:v1`) is respected with Advertising off; the preferences are
shown again. An explicit save writes v2 and retires v1. A malformed v2 record or
failed storage operation cannot grant tracking. Footer settings permit withdrawal:
switch off the sender and tag, clear accessible first-party analytics cookies, then
reload. Other open tabs react to the stored change. The site cannot erase prior
provider data or directly delete inaccessible/third-party cookies.

The website's Advertising preference does not initialize an Ads tag or send
Ads conversion requests. The normal public GA4 tag also identifies Google tag
`GT-TQDN8HNQ`. Read-only review on 7 December 2026 confirmed the upgraded
container has only the GA4 web stream as its destination. Separately, the owner
removed the GA4-to-Google Ads **product link** on 7 December 2026. AYS does not
run Google Ads campaigns; Premium Yachts Spain uses its own tag and campaigns.
Historical sharing through the former link is not established. The consent UI
labels Advertising inactive and the policies do not list Ads cookies as currently
used. Advertising storage, user data and personalization stay denied; Google signals and ad
personalization signals are disabled. The site does not forward ad-click IDs.
If an Ads destination is attached, separate it from the Analytics tag and verify
both fresh and cached normal-tag requests before release. Do not rely on denied
storage alone to block advertising pings. Do not enable Ads without explicit
owner approval, verified destination, label, scope and privacy copy, plus a
loader gated only by Advertising. Reconfirm Advertising consent against the
new disclosure; an inactive preference must not silently authorize activation.
Do not add remarketing, enhanced conversions
or customer-data uploads as part of this consent work.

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

Run `npm run check:analytics` (browser simulation and response mocks; never sends email), plus
[Testing and Quality](TESTING_AND_QUALITY.md). At 360/390/820/1440 verify each
preference separately, no optional requests before the applicable consent, one
loader and one automatic page view per consented document, and Contact/calculator
functionality without optional consent. Exercise withdrawal, EN/ES/RU navigation,
legacy/malformed storage and fresh and cached normal tag URLs. Use synthetic data
and intercept conversion requests. Local tests do not prove property reception.

Keep four evidence levels separate: (1) queued browser command; (2) outgoing collection
with tid G-3WDX4NP4TW, expected en and sanitized dl/dr; (3) endpoint HTTP 204; (4) event
visible in the intended GA4 property. A 204 is not proof of property receipt. Blockers,
filters, wrong property/stream, disconnected destination and testing without debug mode
remain possible explanations, not established causes.

### Owner dashboard evidence — 7 December 2026

The intended property is `www.allyachtservice.com`, web stream `13361636601`,
Measurement ID `G-3WDX4NP4TW`. **Google Ads links** showed **Completed (0)**
after the owner unlinked the account. The owner unmarked
`ads_conversion_Purchase_1` as a key event and deleted its rule based on
`page_view` and the old `/en/pre-purchase-yacht-survey` path. Historical data
and the default `purchase` event were not changed. The owner registered
`generate_lead` as a code-generated key event, counted once per event, with no
default monetary value. Do not create a replacement page-view lead.

The Recent events screen showed `page_view`, `first_visit`, `session_start`,
`user_engagement`, `survey_estimate_calculated` and
`delivery_estimate_calculated`, and the stream showed collection within the
previous 48 hours. This confirms property reception for the listed events, not
receipt of `generate_lead` (registration only) or `quote_request_clicked`.
Historical `click`, `form_start`, `scroll` and `view_search_results` entries
from the 28-day window are not evidence of fresh automatic collection.

The read-only 7 December recheck confirmed **Completed (0)**, the registered key
events `generate_lead` and `purchase`, and the six received events above.
In [Enhanced Measurement](https://support.google.com/analytics/answer/9216061)
the saved **Page loads** setting was on and **Page changes based on browser
history events** was off. Scrolls, outbound clicks, site search, form
interactions, video engagement and file downloads were also off.

### Remaining verification

- Keep history-based page views off for this full-document site. Recheck the
  saved setting and network behavior if the provider or navigation changes.
- Match `quote_request_clicked` to Recent events/DebugView with a consented
  synthetic calculator journey. Confirm `generate_lead` only with a real
  accepted enquiry observed in the property or a separately authorized
  production delivery test. Check traffic filters if troubleshooting.
- Keep refreshed and cached normal-tag privacy tests as a release check. Document
  evidence separately from provider reception in the
  [Sprint 12.2 review](LEGAL_COMPLIANCE_SPRINT_12.md#sprint-122-final-compliance-review).

See [SEO Growth Baseline](SEO_GROWTH_BASELINE.md) for reporting and provenance.
