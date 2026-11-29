# Analytics

Last reviewed: 2026-11-29

## Implementation

The public GA4 Measurement ID is `G-3WDX4NP4TW`, defined once in [`src/data/analytics.ts`](../src/data/analytics.ts). The shared [`BaseLayout.astro`](../src/layouts/BaseLayout.astro) renders [`CookieConsent.astro`](../src/components/CookieConsent.astro) on every EN, ES and RU page. There is no separate GTM container, Ads tag or custom event tracking.

The site uses Google's current `gtm.js?id=G-3WDX4NP4TW` Google tag installation form with no `gtag('config')` call or separate GTM container. The Google snippet requires each data-layer command to be queued as the function's `arguments` object. A local browser check with the real loader and intercepted collection requests confirmed an automatic `page_view` after consent. The component queues a denied Consent Mode v2 default, then an analytics-only grant before loading the tag. `ad_storage`, `ad_user_data` and `ad_personalization` remain denied. In basic consent mode, no Google tag or measurement request is loaded before a grant. A rejected or absent choice never starts the tag.

The only persistent preference is first-party `localStorage` key `ays:analytics-consent:v1`, with values `granted` or `denied`. If storage cannot be saved, analytics stays off. Returning visitors who granted consent start the tag once on each full page load. The footer Cookie settings button reopens the choice on every page. Withdrawal updates consent to denied, deletes accessible first-party GA cookies and reloads into the blocked state. This cannot retroactively erase data already received by Google or cookies inaccessible to site JavaScript.

Astro uses ordinary document navigation, so the tag's automatic page view handles each eligible page. No explicit `page_view` event or `config` command is sent. The tag receives the current page title and a page location/path without URL query parameters or fragments. Same-site referrers are reduced to origin and path; external referrers are omitted. This keeps calculator handoff and other potentially personal query values out of Analytics. GA4 itself emitted `user_engagement` on navigation in local testing; enhanced measurement and other automatic collection are controlled in the Google property. Contact and calculator `data-analytics-event` attributes remain inert; successful `generate_lead` or quotation events could be a later, separately reviewed phase.

## Verification and operations

1. Run `npm run check:analytics` and the validation suite in [Testing and Quality](TESTING_AND_QUALITY.md).
2. On a local preview, clear site data and confirm no Google script, request or `_ga` cookie before a choice and after rejection.
3. Accept analytics, then confirm a single `gtm.js?id=G-3WDX4NP4TW` load and one `page_view` hit for the current page. Check `/`, `/es`, `/ru`, representative service, Contact, Survey Tips hub and article routes. Repeat after navigation and reload.
4. In the footer, reopen Cookie settings and reject analytics. Confirm first-party GA cookies are removed and later pages do not load the tag.
5. With access to the actual GA4 property, use Google Tag Assistant and Analytics **Reports → Realtime** (and optionally **Admin → DebugView**) to confirm the destination and consented visits. A local build cannot prove property-side reception. Check that the Google tag destination is connected to the intended GA4 data stream and automatic page views are enabled in Google settings; avoid a second page-view tag or event there. Review enhanced measurement if the property should collect only page views.

To disable analytics locally, remove the `CookieConsent` inclusion from `BaseLayout.astro` and rebuild. For a temporary immediate block without a release, disable the relevant Google tag/destination in Google's interface; this may not remove already served browser code or consent UI. Coordinate the public policy and consent copy before a production change.

The English, Spanish and Russian cookie and privacy pages have been updated for this implementation. Their legal wording should receive owner review before deployment; the repository's prior legal-review date was not advanced by this engineering change.
