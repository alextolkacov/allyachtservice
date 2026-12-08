# Sprint 12: Legal, measurement consent and professional wording

Sprint 12–12.2 revision date: 7 December 2026. **Website changes are live.** See [Production verification](#production-verification--7-december-2026) for the deployed commit, tests, and remaining issues. The earlier review describes the unpublished candidate and its then-current gates. Google Workspace administrative changes are deferred and the applicable processing terms and safeguards remain unverified. This is an engineering record, not legal advice or independent approval.

## Production verification — 7 December 2026

| Item               | Observed result                                                                                                                                                                                                                                                                               |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Intended release   | `ed944e8d5da8552d75595595801e0d4024bc8151`; its diff against `7dfde1dbe4bcdf9327a5edcea74bca2a9d0d2327` matched all 135 manifest paths. The working tree was clean at intake.                                                                                                                 |
| Cloudflare Pages   | The existing GitHub integration had already started the production build for that commit on `main`. Cloudflare marked it successful and active on **7 December 2026 at 13:56:29 CET (12:56:29 UTC)**, deployment `a20d991c-7ae3-4cc3-80fb-89a434e6d5da`. No second push or deploy was needed. |
| Rollback reference | Previous successful production deployment `5fa9db3d-9915-4125-9646-3c203ed3e6f9`, commit `7dfde1dbe4bcdf9327a5edcea74bca2a9d0d2327`. No rollback was made.                                                                                                                                    |

- **Release checks:** Preview-safe and indexable builds of the exact commit passed. Formatting, ESLint, Astro and Functions TypeScript, documentation, legal, EN/ES/RU and credential checks, analytics/Contact mocks, calculator, positioning, pre-purchase, Spanish SEO and Survey Tips passed. Local Pages verified 66 exact redirects and genuine 404s; build checks covered 6,764 internal link and anchor checks. A redacted secret scan and Git whitespace checks passed.
- **Live content and indexing:** All 12 localized legal pages matched the reviewed release sections. The registered Latvian entity, company registration and tax identifier, Altea office, COO wording, personal IIMS qualification, five-year survey retention rule and inactive Advertising copy were present. The live sitemap contained 111 URLs and matched the indexable build. All 112 HTML routes matched title, description, robots, canonical, hreflang, social metadata and JSON-LD. All 66 native redirects returned a single 301 to a live canonical target, both without and with a query string. Five unknown/unsupported paths returned noindex 404s.
- **Live privacy:** All consent combinations, persisted preferences, legacy preference migration and withdrawal passed in Chrome using the normal GA4 tag. Ten consented loads produced ten page views, with nine cached tag loads. Advertising alone loaded neither Analytics nor Ads; accepting both still did not enable Ads. No Ads requests or cookies, unexpected automatic form/search/outbound events, or synthetic enquiry values were seen. Google collectors were intercepted. History changes did not produce duplicate page views. The browser observed survey and quote-intent requests; this does not verify receipt of `quote_request_clicked` or `generate_lead` in the GA4 property.
- **Live Contact and calculators:** Both calculators, service preselection and estimate revision/removal passed at representative widths across EN/ES/RU. The certificate preview and PDF worked. Contact and its Turnstile widget loaded in three languages. All production submissions were blocked in the checks; no enquiry was sent, and a completed challenge and inbox delivery were not reverified. Local mocked accepted, invalid and duplicate Contact cases passed separately.
- **Scope and open items:** Nothing in this release changed Premium Yachts Spain's website, tag or Ads settings. Its public homepage still responded, but its private Ads delivery and conversion reporting were not independently tested. No provider settings were changed. The unrelated GitHub Pages build failed; it is not the successful Cloudflare deployment for the canonical site. Workspace arrangements and independent legal/accounting review remain open.
- **Public repository exposure:** The release commit was already publicly accessible on GitHub at intake and included internal provider-review notes. The Cloudflare site returned 404 for this document and does not serve the source repository. Rolling back Cloudflare would not remove the Git history. Do not push another internal report or rewrite shared history without separate approval. This production-verification update is local only.

## Sprint 12 and 12.1 — what changed

- EN/ES/RU cookie settings now offer Necessary (always on), Analytics, and Advertising, with equal Accept all and Reject all actions, independent settings and footer withdrawal. Valid legacy Analytics choices carry over without enabling Advertising; visitors see the updated panel. Unreadable or invalid preferences do not grant optional access.
- The Analytics loader, approved payloads, and four event definitions are retained. The existing Gmail API acknowledgement still gates `generate_lead`; quote clicks still measure intent, not accepted enquiries. Contact and calculators do not require optional consent.
- Privacy §8 and Cookie §§2 and 5 distinguish the existing GA4-to-Ads account link from inactive browser-side Ads measurement. No Ads cookie names, durations or current operation are asserted. The Advertising option saves a preference but does not activate measurement. Any future website Ads tag would require explicit Advertising consent and revised disclosures. No ad personalization, remarketing, enhanced conversions, user uploads or advertising URL passthrough were introduced.
- Privacy §§9–10 and Cookie §§2 and 4 explain Turnstile security and Workspace enquiry handling in client-facing language. Developer configuration and verification steps moved to [Security and Secrets](SECURITY_AND_SECRETS.md) and [Contact](features/CONTACT_FORM.md). Retained the existing approved storage periods other than the distinct survey-record rule.
- Terms §7 and Legal Notice §3 no longer describe external yacht listings as a site feature. The Terms retain the independent operators, Premium Yachts Spain COO relationship and disclosure of conflicts before acceptance/start of an assignment. The three dedicated yacht-sales routes still returned 200 publicly and each linked to Premium Yachts Spain, so the routes, localized links, sitemap and redirects were not changed. If the owner retires the pages, approve localized replacements first, then use a specific 301 where a genuinely equivalent destination exists; otherwise consider 410 after reviewing links, traffic and indexing.
- The Legal Notices name Aleksandrs Tolkacovs as Chief Operating Officer (COO), SIA "Šķiperis", with localized roles. This does not claim statutory management or signing authority. No change to the registration number, tax ID, addresses, contact data, operator, governing law or dispute resolution.
- Privacy §12 applies the owner-approved five-year rule to survey reports and associated inspection records only, starting at final report issue to the client or formal assignment closure where no report is issued, with legal/claims exceptions. No automated deletion was added.
- The affected legal pages already carry 7 December 2026, the actual Sprint 12.1 revision date. The shared content revision date is distinguished from outside legal review. The 4 December 2026 approval records Sprint 11; the owner separately approved the survey-record wording in Sprint 12.1, not publication or provider changes.
- Editorial, metadata and Person/Article copy now distinguish Aleksandrs's profession and personal qualification. The official title is **IIMS Professional Qualification in Yacht & Small Craft Marine Surveying**. [IIMS's graduate register](https://www.iims.org.uk/graduate-roll-of-honour/) lists the award on 14 September 2026 using an ampersand; the supplied certificate shows the same award spelled with “and”. Kept the licensed-captain fact and preserved the original certificate, preview, dialog, issuer link, company and Person schema IDs. The credential is recorded on the Person, not the Business. No claim of membership, statutory authority or company certification was added.

## Sprint 12 and 12.1 — historical provider findings and release gates

### Google Analytics and Google Ads

The shared layout loads `gtm.js?id=G-3WDX4NP4TW` only with Analytics consent.
The normal public Google script identifies `GT-TQDN8HNQ`. The final browser
retest saw no direct Ads requests or advertising cookies. That tests the
website's behavior and cannot detect data sharing between Google products.

Authorized read-only inspection confirmed:

- The intended property and web stream are `www.allyachtservice.com`, with Measurement ID `G-3WDX4NP4TW`. GA4 displayed general stream receipt; the candidate's intercepted test events were not verified in the property.
- Google Tag Manager **Workspace → Settings → Google destinations** listed that GA4 stream as the only destination. No connected Google Ads destination appeared. The workspace listed one Google Analytics tag and no pending changes; Versions reported **Empty Container is Live** with zero published container tags. These views are separate from the on-page Google tag and from GA4 product links.
- Enhanced Measurement showed page views on and outbound clicks, site search and form interactions off. The stream had zero connected site tags and no event-modification rules.
- **GA4 Admin → Product links → Google Ads links** showed one completed Ads account link with Personalised Advertising disabled. That is a different mechanism from an Ads tag destination.
- The stream's custom event `ads_conversion_Purchase_1` is marked as a **key event**. It derives from `page_view` when `page_path` starts with `/en/pre-purchase-yacht-survey`. That legacy URL redirected 301 to `/pre-purchase-survey`; the rule does not describe an accepted enquiry. The linked customer's current imports and actual use of this event or other GA4 data were not verified. Do not equate the event's name or link with a verified conversion or claim Ads is fully disconnected.

### Sprint 12.1 Ads dependency check

The direct link to the customer listed in GA4 opened a different Ads customer
in the existing personal session. That session's Ads account switcher offered
only the different customer; the company session showed no Ads accounts.
Nothing from the other customer was used to infer AYS's dependencies. A user
with access to the exact linked customer is needed to finish this check.

| Dependency                     | Result and exact remaining check                                                                                                                                                                                                                                                                                                             |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ads_conversion_Purchase_1`    | Confirmed as a GA4 key event only. In the linked customer, check **Goals → Conversions → Summary → View all conversion actions**. Match the GA4 property and source event, not just the Ads action name. Confirm whether imported and, if so, status, goal category, Primary/Secondary, counting, value, attribution and conversion windows. |
| Active campaign dependencies   | Unverified. Check enabled campaigns for account-default, campaign-specific and custom goals, bidding use and any audiences from this property. A Secondary action can still affect bidding through a custom goal. Check campaign use, not just recent conversion count.                                                                      |
| Other AYS events               | Unverified. Inspect conversion actions for all imports sourced from the AYS property, including any renamed actions or any of the four existing website events. Do not classify a quotation click, calculation or page view as a purchase.                                                                                                   |
| Audiences and website metrics  | Unverified. In **Tools → Data manager → Connected products → Google Analytics (GA4)**, open the exact AYS property and check audience and app/web metrics imports. Cross-check audience origin and usage in the linked customer's Audience manager and enabled campaigns.                                                                    |
| Other advertising integrations | Unverified in the linked customer. Review the full Connected products list, manager-account or cross-account conversion tracking and other conversion data sources. Separately confirm there is still no additional Ads destination in the production tag.                                                                                   |

**Recommendation:** If the Ads owner confirms that no active campaigns or
required reporting depend on this link, separately approve unlinking the AYS
property and retiring the obsolete custom rule/key-event designation without
deleting historical Analytics data. If dependencies exist, keep the link and
campaign configuration unchanged during review. Record the affected goals,
audiences, reporting and bidding use; agree a separately approved transition
away from the obsolete page-view signal to an appropriately authorized setup
before unlinking. Do not repoint the rule at the current survey page. Preserve
the four genuine GA4 events; only an accepted backend enquiry qualifies for
`generate_lead`. No provider settings, campaign configuration or historical
data were changed. See [Google Ads product-link controls](https://support.google.com/google-ads/answer/7519537)
and [Google's explanation of Primary, Secondary and custom goals](https://support.google.com/google-ads/answer/10995103).

### Cloudflare Turnstile and Google Workspace

An authorized, read-only [Cloudflare API check](https://developers.cloudflare.com/api/resources/turnstile/subresources/widgets/methods/list/)
matched the widget on the production Contact page to the production Pages
account. The widget is **Managed**, with configured hostnames
`allyachtservice.com` and `allyachtservice.pages.dev` (the root entry covers
`www` under [Cloudflare's hostname rules](https://developers.cloudflare.com/turnstile/additional-configuration/hostname-management/)).
Pre-clearance is **off** (`no_clearance`). Fresh production EN/ES/RU Contact
loads made Turnstile requests and showed no cookies or top-level browser
storage entries in the test. The browser did not complete a challenge and did
not submit the production form. This does not establish all storage behavior
or rule out cookies from other Cloudflare security features.

The application uses implicit rendering with action `contact` and a light
theme, and verifies the token and allowed hostname server-side before email.
The three localized policies describe this security purpose without promising
universally cookie-free operation or making a provider-wide advertising claim.
Recheck if the production widget or WAF configuration changes.

The existing company Workspace admin session again required reauthentication,
so no administrative setting was verified or changed. In source, email uses the
Gmail API with an OAuth refresh-token flow; that is not proof of a Google
service account, the account that owns the OAuth app, the authorized mailbox
users, or any contract. The code review and mocked acceptance test did not
reverify production mailbox delivery or inspect credentials.

**Owner action:** Use authorized Google Admin access and verify:

- **Account → Account settings → Legal and compliance** and the subscription/customer records: confirm the SIA "Šķiperis" contracting entity, applicable Cloud Data Processing Addendum, and who administers the organization. Review admin roles and ownership of the website's Google Cloud OAuth project.
- **Directory → Users** and Gmail administration: identify the production sender and enquiry mailbox and confirm authorized users, delegates, groups, aliases, routing and forwarding for both. Do not disclose mailbox contents.
- **Security → Access and data control → API controls → App access control** and the corresponding OAuth consent-grant records: verify the authorized production app and mailbox, its intended Gmail send-only access, and any domain-wide delegation. Do not expose secrets or authorize a new app.
- **Data regions**: confirm the effective covered policy for Gmail and Drive for the correct users or organizational units. Review subprocessors and applicable transfer safeguards with counsel. A Europe setting, if present, is not a blanket residency guarantee.
- **Vault → Retention / Holds**, if used, and the actual mailbox and document-storage procedures: verify Gmail and Drive retention independently against the public policy and the approved assignment-level rule, including exceptions and backups. If Vault is not used, document the actual controls.

Compare this evidence against §§8, 10–12 of the EN/ES/RU Privacy Policy. The
current copy describes Workspace use and transfers without asserting a
specific data region, agreement approval or processor guarantee. See
[Workspace data-processing terms](https://knowledge.workspace.google.com/admin/compliance/privacy-compliance-and-records-for-google-workspace-and-cloud-identity)
and [Google's data-region guidance](https://knowledge.workspace.google.com/admin/compliance/choose-a-geographic-location-for-your-data).

### Approved survey-record retention

> Survey reports and associated inspection records are retained for five years
> from the date the final survey report is issued to the client or, where no
> report is issued, from the date the assignment is formally closed, unless
> longer retention is required by applicable law or necessary for the
> establishment, exercise or defence of legal claims.

The owner approved this exact English rule in Sprint 12.1. It is implemented
in Privacy §12 for all three languages. The [localized source](../src/i18n/policy.ts)
is authoritative; the Sprint 12.1 published-candidate translations are:

**ES**

> Los informes de inspección y la documentación asociada se conservan durante cinco años desde la fecha en que se emite al cliente el informe definitivo de inspección o, si no se emite ningún informe, desde la fecha de cierre formal del encargo, salvo que la legislación aplicable exija un plazo superior o que la conservación durante más tiempo sea necesaria para la formulación, el ejercicio o la defensa de reclamaciones.

**RU**

> Сюрвейерские отчёты и сопутствующая документация осмотров хранятся пять лет с даты выдачи клиенту окончательного сюрвейерского отчёта, а если отчёт не выдаётся — с даты официального закрытия задания. Более длительное хранение допускается, если этого требует применимое законодательство или если это необходимо для предъявления, осуществления либо защиты правовых требований.

Enquiry, unsuccessful-quotation, other client/service, security-record and
accounting retention rules remain separate and unchanged.

1. Assign an owner to a restricted assignment-level register. Capture the date of final issue and evidence of delivery, or, if no report is issued, the formal closure date and authorizing person. Record the applicable start event, review date and covered record locations; flag missing historic evidence rather than inventing a date.
2. Locate copies in report storage, working files, email/attachments, shared drives and backups. Verify access, exception handling and who can approve disposal. Define how to handle corrected or reissued reports, reopened assignments and older operators' records before applying the rule to them.
3. Before any disposal, review holds and applicable legal, contractual and accounting obligations with responsible staff. For extensions document the reason, scope, authorizer, review date and release of the hold. Apply the agreed rule to eligible copies and backup expiry without deleting records subject to holds.
4. Approve a manual review and disposition process, with evidence of approvals and completed action. No automatic deletion, mailbox rule, Vault setting or existing record has been changed. Have the legal and accounting reviewers confirm how the survey-specific period interacts with claims and separate invoice/statutory records.

Obtain independent EN/ES/RU review and current owner authorization before
deployment. Passing a build does not approve provider changes or publication.

## Historical artwork

All 19 tracked original Survey Tips PNGs were reviewed by text recognition and spot inspection. The original qualification wording is embedded in the graphics for deck moisture, shiny hull, seacocks, steering, electrical corrosion, standing rigging, engine mounts, antifouling, bilge, documents, keel joint, sails, propeller/shaft, generator, hatches/portlights, sea trial, anchoring gear, winch and liferaft. These are legacy editorial assets, not current editable qualification claims. No image, logo, certificate file, credit, route, or article publication date was edited. Review the historical images separately if the wording should be replaced.

## Validation evidence

Chrome used Google's normal tag URL, including nine observed cache hits. The
test intercepted collection requests and Contact posts. It saw 10 intended
page views across 10 consented document loads and no duplicate page views.
No advertising request, advertising cookie, unexpected automatic form,
search or outbound event, or synthetic enquiry/query value was observed.
No advertising conversion or enquiry was sent. The custom events also ran
against the repository's simulated browser and Contact Function tests,
including the delivery calculator.

| Scenario                                | Candidate result                                                                                                                                                                                                                                                               |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1. Fresh session, no selection          | No optional script, request or cookie.                                                                                                                                                                                                                                         |
| 2. Reject all                           | No optional script, request or cookie.                                                                                                                                                                                                                                         |
| 3. Analytics only                       | GA4 loaded; normal page view and both Analytics cookies; no Ads.                                                                                                                                                                                                               |
| 4. Advertising only                     | Distinct preference persisted; no Google tag, measurement or optional cookies.                                                                                                                                                                                                 |
| 5. Accept all                           | Both preferences saved; only GA4 loaded because Ads is inactive.                                                                                                                                                                                                               |
| 6. Reload after each choice             | All four combinations persisted; only the Analytics-enabled reloads sent a page view.                                                                                                                                                                                          |
| 7. EN/ES/RU navigation                  | Shared preference respected; one page view per consented locale load.                                                                                                                                                                                                          |
| 8. Withdraw Advertising; keep Analytics | No new request or reload; GA4 remained enabled and Ads remained blocked.                                                                                                                                                                                                       |
| 9. Withdraw Analytics; keep Advertising | Sender and tag stopped; reload removed GA cookies and kept the Advertising preference.                                                                                                                                                                                         |
| 10. Withdraw all                        | Both choices denied; no optional requests/cookies. VM also withdrew both directly from an active Analytics session.                                                                                                                                                            |
| 11. Legacy choice                       | Preserved a legacy Analytics grant; Advertising unchecked and the updated panel shown. Legacy denial/invalid storage covered in VM.                                                                                                                                            |
| 12. Calculator and Contact handoff      | Survey calculation and quote events reached the intercepted collector. The test held navigation briefly to observe the asynchronous quote event, then checked the exact Contact destination. Synthetic Contact, query, mailto and WhatsApp values were absent from collection. |
| 13. Mocked accepted Contact             | One `generate_lead` request, with no form data or reference.                                                                                                                                                                                                                   |
| 14. Mocked failed and duplicate Contact | Zero additional lead events.                                                                                                                                                                                                                                                   |

Responsive Chrome QA covered **240 page visits at 360, 390, 820 and 1440 px**,
144 unique same-site links/images, 12 keyboard consent/focus checks and 12
certificate dialog checks across EN/ES/RU. No unwanted overflow, browser
errors, broken checked images or links occurred. Locale and policy dates,
the company name, personal qualification and PDF access were checked.
Four additional browser journeys exercised both calculators, quote handoff,
revising/removing estimates and certificate keyboard handling at the four
widths across EN/ES/RU with optional measurement rejected.

The final review repeated the complete regression suite in both build modes
and the 14 fresh/cached network and storage scenarios. The independent
comparison of all 12 built legal pages confirmed the approved Latvian details
and Altea office, COO and qualification wording, captain statement, conflict
disclosures, revision date and unchanged governing-law and dispute terms.
References to user-supplied third-party listing links and the separate historic
sales routes do not describe an internal listing service.

The browser evidence does not establish receipt of the candidate's intercepted
events in GA4, use of any conversion import in Ads, or formal compliance sign-off.

The full build and regression suite passed using an exact temporary copy of
the working changes plus the unchanged tracked files, with a clean
`npm ci`. This avoided intermittent macOS read errors on the original
repository's certificate and installed dependencies without modifying them.

- Format, ESLint, Astro and Functions TypeScript, documentation, and working-tree whitespace checks passed.
- The redacted secret scan found no leaks in the diff and new files; real environment files remain ignored and untracked.
- Legal foundations (12 policy routes), EN/ES/RU localization, credential/asset integrity, analytics and mocked Contact Function, both calculators, service positioning, EN/ES/RU pre-purchase, Spanish local SEO and Survey Tips passed.
- Preview-safe and indexable builds each produced 112 HTML documents and 111 sitemap URLs. Technical checks verified canonical/hreflang/schema, 6,761 internal links and anchors, and all 66 exact legacy mappings; the native local Cloudflare Pages runtime returned the intended permanent redirects and 404s. The indexable build was a local test artifact, not release authorization.

Existing production: the live Legal Notice showed SIA "Šķiperis" and the
expected registration/tax numbers. GitHub reports Cloudflare Pages success
for the starting commit. A separate GitHub Pages/Jekyll workflow on that
commit failed because it attempted to parse Astro frontmatter as YAML; it is
not the production Astro/Cloudflare build. No setting or unrelated workflow
was changed. Sprint 12 was not submitted to any provider.

### Sprint 12.1 retest

- Both build modes and the full applicable suite passed again: format, lint, Astro and Functions TypeScript, documentation, 12 legal pages, EN/ES/RU and credential checks, Contact and Analytics mocks, calculators, positioning, Spanish SEO, Survey Tips, and native Pages 301 and 404 checks. Whitespace and the redacted secret scan passed.
- Both builds still contain 112 HTML documents, 111 sitemap URLs and 66 exact redirects. The only generated file changes across HTML, CSS, JS and sitemap XML were the six localized Privacy and Cookie pages. The new localized policy cross-links bring the checked internal link and anchor count to 6,764.
- The fresh/cached normal-tag retest passed all 14 scenarios (nine cache hits and ten intended page views). There were no observed direct Ads requests, advertising cookies or sensitive synthetic enquiry values in measurement payloads. One mocked accepted enquiry generated one intercepted lead event; failed and duplicate submissions generated none. The suite also preserved both estimate events and quote intent. No production form submission or advertising conversion was sent.
- The responsive retest covered 240 browser page visits in EN/ES/RU at 360, 390, 820 and 1440 px, 12 keyboard preference checks and 12 certificate checks. Both calculator-to-Contact journeys passed with optional consent denied.
- The browser evidence does not establish whether linked Google products import data from GA4. Publication is on hold pending the linked customer's dependency review, Workspace verification and independent sign-off. No provider changes were authorized or made.

## Sprint 12.2 final compliance review

### Provider evidence

- **Owner dashboard review, 7 December 2026:** GA4 property `www.allyachtservice.com`, web stream `13361636601`, measurement ID `G-3WDX4NP4TW`. The owner reviewed 11 visible conversion actions in the formerly linked Ads customer; none was identified as AYS. The legacy Contact action derives from `ads_conversion_Request_quote_1` in the `premiumyachts.es` property, and `premiumyachts.es (web) generate_lead` also belongs to Premium Yachts Spain. AYS does not run Google Ads campaigns; the businesses use separate tags, and the brokerage campaigns were not changed by this task.
- **Owner screenshots as described in the brief:** Google Ads links showed **Completed (0)** after unlinking. The owner unmarked the legacy `ads_conversion_Purchase_1` key event and deleted its old-URL page-view generation rule. No custom creation rule remained in that section. The default `purchase` event and historical data were left alone. Whether audiences or website metrics were historically shared was not established.
- **Owner dashboard reception:** Recent events showed page views, first visits, session starts, user engagement and both calculator events, with collection active in the preceding 48 hours. The owner registered `generate_lead` with code as a key event (once per event, no default value). Receipt of `generate_lead` and `quote_request_clicked` remains unverified. Historical 28-day form, click, scroll and search events do not prove ongoing collection.
- **Independent read-only GA4 recheck:** matched the production stream and saw collection in the past 48 hours, **Completed (0)** Ads links, `generate_lead` (no stream data detected) and `purchase` registered as key events, and the same six received events. The owner's rule deletion and key-event counting/value settings are recorded from the brief. The saved Enhanced Measurement editor showed page loads on and browser-history changes, scrolls, outbound clicks, site search, form interactions, video and file downloads off. See [Analytics](ANALYTICS.md#remaining-verification).
- **Earlier independent read-only Cloudflare check:** production Turnstile uses Managed mode, pre-clearance off, and covers the production hostname. Fresh EN/ES/RU Contact loads showed no cookies or top-level storage; no challenge was completed and no live enquiry was sent. The implementation and wording are unchanged.

### Website corrections

Privacy §8 removes Ads from the current recipients list and discloses the removed link, inactive Ads measurement and remarketing, and Analytics opt-in. Privacy §§10–11 describe Workspace enquiry processing, link to Google's terms for information, and distinguish applicable transfer obligations from assurances that specific safeguards have been verified. Cookie §§2 and 5 remove Ads from the technologies-in-use inventory and explain the current inactive state. The independent Advertising preference is visibly inactive; a stored choice neither starts tracking nor authorizes future tracking. No consent logic or storage behavior changed. The six affected pages already carry the actual revision date, 7 December 2026. The survey-specific five-year rule and every other retention period are unchanged; no records were deleted.

### Workspace and publication gate

**Owner instruction:** Google Workspace administrative and contractual changes have been deferred at the owner's instruction until the establishment of a new company.

The owner's administrative review did not establish which Cloud Data Processing Addendum (CDPA) or other processing terms apply. Keep non-public settings and evidence out of the public repository. Dashboard evidence does not establish whether the contract incorporates terms by reference. See [Google's documentation on incorporation by reference](https://knowledge.workspace.google.com/admin/compliance/privacy-compliance-and-records-for-google-workspace-and-cloud-identity).

Before publication, have the independent reviewer confirm the actual contracting party, applicable processing terms and CDPA status, authorized mailbox and OAuth access, data-region settings or limits, retention/holds and international transfer safeguards. Confirm the related Spanish/Latvian operator disclosures, consumer and supervisory authority matters, legacy records and tax/invoicing obligations as appropriate. Do not infer the need for a DPO solely from a blank field or assume an EU data location. No administrative deferral resolves these obligations. SIA "Šķiperis" remains the approved operator; no future company is identified. Owner authorization after independent review is required. No contract, provider settings, mailbox authorization or infrastructure changed.

### Local validation

- Preview-safe and indexable builds passed: each has 112 HTML documents and 111 sitemap URLs. Compared with Sprint 12.1, the HTML changes consist of the shared consent copy and six policy bodies. All non-HTML build files, including CSS, JavaScript, images, sitemap and redirect files, are byte-identical.
- Formatting, ESLint, Astro and Functions TypeScript, documentation, EN/ES/RU localization, credential integrity, 12 legal pages, consent and mocked Contact, calculators, positioning, pre-purchase, Spanish SEO and Survey Tips all passed. Both builds passed technical SEO (6,764 page/anchor checks); all 66 exact native Pages redirects and intentional 404s passed. A redacted secret scan and `git diff --check` passed. Tests used a byte-equivalent temporary source tree because of earlier local file-read issues.
- All 14 established Chrome consent scenarios passed with the real normal Google tag, including nine cached loads. Ten consented loads produced ten page views. Synthetic search queries, enquiry fields, mailto and WhatsApp links did not expose values; no automatic form/search/outbound events, Ads requests or advertising cookies were observed. Same-document history changes did not produce extra page views. Chrome captured one survey estimate, one quote-intent event and one mocked accepted lead; failures and duplicates produced no additional lead. Local mocks also passed for delivery estimates, invalid/legacy preferences and cross-tab withdrawal. Collectors and Contact posts were intercepted: local responses do not establish Google receipt or inbox delivery.
- Independent built-page checks confirmed the revision date, legal identity, both offices, personal qualification/captain statement, conflict disclosure, five-year wording and the unchanged governing-law and dispute terms. Contact preselection, server-side estimate recalculation, prices, accepted service limits (40 m surveying; 24 m delivery), buyer guides and certificates remained intact.
- Chrome covered 240 page visits at 360, 390, 820 and 1440 px, 12 keyboard preference checks and 12 certificate checks across EN/ES/RU. Four additional calculator-to-Contact journeys passed with optional consent rejected. No production enquiry was submitted.

### Readiness decision

- **Technical GO:** both build modes and the local functional, privacy, legal, localization and SEO regressions passed.
- **Content:** EN/ES/RU are consistent with the website's observed behavior and owner-confirmed provider status, ready for independent review. This is not a legal opinion.
- **Provider and contractual:** GA4 configuration was rechecked read-only; the two event-specific receipt checks and the Workspace processing and transfer evidence remain open.
- **Publication:** **NO-GO** until independent review resolves or confirms the applicable terms and safeguards, and the owner explicitly authorizes publication.

### Independent reviewer access

The twelve paths below are live on `https://www.allyachtservice.com`. Before
publication, the same paths were reviewed using a private preview-safe build
with `PUBLIC_SITE_INDEXABLE=false`. Do not publish a separate review build or
share environment files.

| Document     | English                 | Spanish                    | Russian                    |
| ------------ | ----------------------- | -------------------------- | -------------------------- |
| Legal Notice | `/legal-notice`         | `/es/legal-notice`         | `/ru/legal-notice`         |
| Privacy      | `/privacy-policy`       | `/es/privacy-policy`       | `/ru/privacy-policy`       |
| Cookies      | `/cookie-policy`        | `/es/cookie-policy`        | `/ru/cookie-policy`        |
| Terms        | `/terms-and-conditions` | `/es/terms-and-conditions` | `/ru/terms-and-conditions` |

## File manifest (135 files)

The files below are the combined release, verified against the committed diff from `7dfde1dbe4bcdf9327a5edcea74bca2a9d0d2327` to `ed944e8d5da8552d75595595801e0d4024bc8151`, including three new files. Sprint 12.2 changed only this report, `docs/ANALYTICS.md`, `docs/BUSINESS_AND_LEGAL.md`, `src/components/CookieConsent.astro`, the six EN/ES/RU Privacy and Cookie pages, and `scripts/check-legal-foundation.mjs`.

### Documentation

- `docs/ANALYTICS.md`
- `docs/ARCHITECTURE.md`
- `docs/BUSINESS_AND_LEGAL.md`
- `docs/DEVELOPMENT_HANDOFF.md`
- `docs/README.md`
- `docs/SECURITY_AND_SECRETS.md`
- `docs/TESTING_AND_QUALITY.md`
- `docs/adr/README.md`
- `docs/features/CONTACT_FORM.md`
- `docs/features/YACHT_SURVEY_TIPS.md`
- `docs/LEGAL_COMPLIANCE_SPRINT_12.md`
- `docs/adr/0008-independent-measurement-consent.md`

### Validation

- `scripts/check-analytics.mjs`
- `scripts/check-legal-foundation.mjs`
- `scripts/check-russian-localisation.mjs`
- `scripts/check-spanish-localisation.mjs`
- `scripts/check-surveyor-credentials.mjs`

### Website, shared and localized

- `src/components/CookieConsent.astro`
- `src/components/Footer.astro`
- `src/components/PolicyPartyDetails.astro`
- `src/components/SurveyTipArticlePage.astro`
- `src/data/about-us.ts`
- `src/data/buyer-representation.ts`
- `src/data/es/about-us.ts`
- `src/data/es/buyer-representation.ts`
- `src/data/es/home.ts`
- `src/data/es/insurance-survey.ts`
- `src/data/es/legal/cookie-policy.ts`
- `src/data/es/legal/terms-and-conditions.ts`
- `src/data/es/pre-purchase-survey.ts`
- `src/data/es/valuation-damage-survey.ts`
- `src/data/es/yacht-delivery.ts`
- `src/data/home.ts`
- `src/data/insurance-survey.ts`
- `src/data/legal.ts`
- `src/data/pre-purchase-survey.ts`
- `src/data/ru/about-us.ts`
- `src/data/ru/buyer-representation.ts`
- `src/data/ru/home.ts`
- `src/data/ru/insurance-survey.ts`
- `src/data/ru/legal/cookie-policy.ts`
- `src/data/ru/legal/terms-and-conditions.ts`
- `src/data/ru/pre-purchase-survey.ts`
- `src/data/ru/valuation-damage-survey.ts`
- `src/data/site.ts`
- `src/data/surveyor-credentials.ts`
- `src/data/valuation-damage-survey.ts`
- `src/data/yacht-surveyor-alicante.ts`
- `src/i18n/policy.ts`
- `src/pages/about-us.astro`
- `src/pages/buyer-representation.astro`
- `src/pages/cookie-policy.astro`
- `src/pages/es/about-us.astro`
- `src/pages/es/cookie-policy.astro`
- `src/pages/es/legal-notice.astro`
- `src/pages/es/privacy-policy.astro`
- `src/pages/es/terms-and-conditions.astro`
- `src/pages/es/yacht-survey-tips/deck-moisture-soft-spots.astro`
- `src/pages/es/yacht-survey-tips/shiny-hull.astro`
- `src/pages/index.astro`
- `src/pages/insurance-survey.astro`
- `src/pages/legal-notice.astro`
- `src/pages/pre-purchase-survey.astro`
- `src/pages/privacy-policy.astro`
- `src/pages/ru/about-us.astro`
- `src/pages/ru/cookie-policy.astro`
- `src/pages/ru/legal-notice.astro`
- `src/pages/ru/privacy-policy.astro`
- `src/pages/ru/terms-and-conditions.astro`
- `src/pages/ru/yacht-survey-tips/deck-moisture-soft-spots.astro`
- `src/pages/ru/yacht-survey-tips/shiny-hull.astro`
- `src/pages/terms-and-conditions.astro`
- `src/pages/valuation-damage-survey.astro`
- `src/pages/yacht-delivery.astro`
- `src/pages/yacht-survey-tips/deck-moisture-soft-spots.astro`
- `src/pages/yacht-survey-tips/shiny-hull.astro`
- `src/styles/global.css`
- `src/utils/consent.ts`

### EN Survey Tips data

- `src/data/yacht-survey-tips/antifouling-tells-a-story.ts`
- `src/data/yacht-survey-tips/check-yacht-bilge.ts`
- `src/data/yacht-survey-tips/check-yacht-seacocks.ts`
- `src/data/yacht-survey-tips/check-yacht-steering.ts`
- `src/data/yacht-survey-tips/deck-moisture-soft-spots.ts`
- `src/data/yacht-survey-tips/documents-before-yacht-survey.ts`
- `src/data/yacht-survey-tips/keel-to-hull-joint.ts`
- `src/data/yacht-survey-tips/plan-pre-purchase-yacht-sea-trial.ts`
- `src/data/yacht-survey-tips/propeller-shaft-inspection.ts`
- `src/data/yacht-survey-tips/shiny-hull.ts`
- `src/data/yacht-survey-tips/standing-rigging-warning-signs.ts`
- `src/data/yacht-survey-tips/yacht-anchoring-gear-before-purchase.ts`
- `src/data/yacht-survey-tips/yacht-electrical-corrosion.ts`
- `src/data/yacht-survey-tips/yacht-engine-mounts.ts`
- `src/data/yacht-survey-tips/yacht-generator-checks-before-purchase.ts`
- `src/data/yacht-survey-tips/yacht-hatch-portlight-leak-checks.ts`
- `src/data/yacht-survey-tips/yacht-liferaft-checks-before-purchase.ts`
- `src/data/yacht-survey-tips/yacht-sail-condition-checks.ts`
- `src/data/yacht-survey-tips/yacht-winch-checks-before-purchase.ts`

### ES Survey Tips data

- `src/data/es/yacht-survey-tips/antifouling-tells-a-story.ts`
- `src/data/es/yacht-survey-tips/check-yacht-bilge.ts`
- `src/data/es/yacht-survey-tips/check-yacht-seacocks.ts`
- `src/data/es/yacht-survey-tips/check-yacht-steering.ts`
- `src/data/es/yacht-survey-tips/deck-moisture-soft-spots.ts`
- `src/data/es/yacht-survey-tips/documents-before-yacht-survey.ts`
- `src/data/es/yacht-survey-tips/keel-to-hull-joint.ts`
- `src/data/es/yacht-survey-tips/plan-pre-purchase-yacht-sea-trial.ts`
- `src/data/es/yacht-survey-tips/propeller-shaft-inspection.ts`
- `src/data/es/yacht-survey-tips/shiny-hull.ts`
- `src/data/es/yacht-survey-tips/standing-rigging-warning-signs.ts`
- `src/data/es/yacht-survey-tips/yacht-anchoring-gear-before-purchase.ts`
- `src/data/es/yacht-survey-tips/yacht-electrical-corrosion.ts`
- `src/data/es/yacht-survey-tips/yacht-engine-mounts.ts`
- `src/data/es/yacht-survey-tips/yacht-generator-checks-before-purchase.ts`
- `src/data/es/yacht-survey-tips/yacht-hatch-portlight-leak-checks.ts`
- `src/data/es/yacht-survey-tips/yacht-liferaft-checks-before-purchase.ts`
- `src/data/es/yacht-survey-tips/yacht-sail-condition-checks.ts`
- `src/data/es/yacht-survey-tips/yacht-winch-checks-before-purchase.ts`

### RU Survey Tips data

- `src/data/ru/yacht-survey-tips/antifouling-tells-a-story.ts`
- `src/data/ru/yacht-survey-tips/check-yacht-bilge.ts`
- `src/data/ru/yacht-survey-tips/check-yacht-seacocks.ts`
- `src/data/ru/yacht-survey-tips/check-yacht-steering.ts`
- `src/data/ru/yacht-survey-tips/deck-moisture-soft-spots.ts`
- `src/data/ru/yacht-survey-tips/documents-before-yacht-survey.ts`
- `src/data/ru/yacht-survey-tips/keel-to-hull-joint.ts`
- `src/data/ru/yacht-survey-tips/plan-pre-purchase-yacht-sea-trial.ts`
- `src/data/ru/yacht-survey-tips/propeller-shaft-inspection.ts`
- `src/data/ru/yacht-survey-tips/shiny-hull.ts`
- `src/data/ru/yacht-survey-tips/standing-rigging-warning-signs.ts`
- `src/data/ru/yacht-survey-tips/yacht-anchoring-gear-before-purchase.ts`
- `src/data/ru/yacht-survey-tips/yacht-electrical-corrosion.ts`
- `src/data/ru/yacht-survey-tips/yacht-engine-mounts.ts`
- `src/data/ru/yacht-survey-tips/yacht-generator-checks-before-purchase.ts`
- `src/data/ru/yacht-survey-tips/yacht-hatch-portlight-leak-checks.ts`
- `src/data/ru/yacht-survey-tips/yacht-liferaft-checks-before-purchase.ts`
- `src/data/ru/yacht-survey-tips/yacht-sail-condition-checks.ts`
- `src/data/ru/yacht-survey-tips/yacht-winch-checks-before-purchase.ts`
