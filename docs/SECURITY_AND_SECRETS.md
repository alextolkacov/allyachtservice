# Security and secrets

Last reviewed: 2026-11-29

## Rule

Credentials and tokens belong in local/provider secret stores, never in source, documentation, screenshots, logs or chat transcripts. Do not retrieve or display a secret merely to document the system. If a real credential is committed, stop feature work, report it privately and coordinate revocation/rotation rather than copying it.

## Environment classification

Names only:

| Class                            | Names                                                                                                        | Handling                                                                                                                                                   |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Public build settings            | `PUBLIC_SITE_INDEXABLE`, `PUBLIC_TURNSTILE_SITE_KEY`                                                         | Astro may embed values in client output. Never use the `PUBLIC_` prefix for a secret.                                                                      |
| Non-secret runtime configuration | `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`, `TURNSTILE_EXPECTED_HOSTNAMES`                                     | Configure per Cloudflare environment; values may be operationally sensitive even if not credentials.                                                       |
| Secrets                          | `TURNSTILE_SECRET_KEY`, `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET`, `GOOGLE_OAUTH_REFRESH_TOKEN` | Store encrypted in Cloudflare and untracked local `.dev.vars`; never expose client-side. Treat the OAuth client ID conservatively with the credential set. |

Tracked `.env.example` and `.dev.vars.example` document names and local setup. The latter uses provider-supplied local test values/placeholders; it is not a source for production credentials. `.gitignore` excludes real `.env*` and `.dev.vars*` files while retaining the examples.

[`wrangler.jsonc`](../wrangler.jsonc) also versions non-secret Function defaults for sender, recipient and expected hostnames. Those are not secret values; provider overrides and encrypted secrets still require separate verification. On a new Mac, copy examples only to ignored local files, then obtain any authorized test credentials through the approved secret holder rather than Git.

## Contact security controls

Verified in [`functions/api/contact.ts`](../functions/api/contact.ts), [`functions/_lib/contact-form.ts`](../functions/_lib/contact-form.ts) and [`functions/_lib/turnstile.ts`](../functions/_lib/turnstile.ts):

- same-origin POST requirement and multipart-only content type;
- request, field and message limits;
- timing check and hidden honeypot;
- Cloudflare Turnstile server-side verification for action `contact`, hostname allowlist and timeout;
- hashed client-IP rate key with a one-minute limit;
- submission-ID deduplication retained in cache for 24 hours;
- safe client responses and metadata-only structured logs;
- no-store API response/header policy.

Attachments are limited to three files, 2 MB each and 3 MB combined, with an overall request limit. Allowed types are PDF, JPEG, PNG and WebP; MIME type, extension and magic signature must agree. Filenames are normalized and sanitized. These controls reduce risk but are not a malware-scanning service.

## Gmail delivery boundary

The Function exchanges the stored refresh token for a short-lived Google access token and sends a MIME message through the Gmail API. OAuth and Gmail calls have timeouts. The browser never receives Gmail credentials. The current intended authorization is send-only; do not expand OAuth scope without explicit review.

## Browser storage and third parties

Current code uses `sessionStorage` for calculator handoff and a read/remove compatibility key. Independent Analytics and Advertising choices share a versioned first-party `localStorage` record. Only Analytics consent loads GA4; Advertising preference does not initialize any tag. Provider-side destinations may change without a code release, so verify them in addition to the browser. Do not retain or print real Contact data in network logs. Never let a local test submit a real enquiry or advertising conversion. See [Analytics](ANALYTICS.md) and the localized policies.

The Contact Turnstile widget renders implicitly with action `contact` and a light theme; it does not explicitly select widget mode or pre-clearance. Confirm the production widget's actual mode, hostname allowlist, pre-clearance and observed storage in Cloudflare. Do not claim that `cf_clearance` is used (or that Turnstile is cookie-free) solely from repository code. For Workspace, verify the mailbox's controller, applicable data-processing terms and account settings with the owner; do not infer a storage region or international-transfer arrangement.

## Headers and routing

[`public/_headers`](../public/_headers) sets nosniff, referrer, permissions and frame policies and marks `/api/*` no-store. [`public/_routes.json`](../public/_routes.json) limits Function invocation to `/api/*`. Reassess the security and legal inventory when changing either file.

## Secret review checklist

The [operator migration](LEGAL_OPERATOR_MIGRATION_SPRINT_11.md) does not
reassign provider accounts, data-processing terms or mailbox access. Verify
those administratively without passing around existing credentials or broadening scopes.

1. Review only filenames and variable names unless a credential holder is explicitly performing configuration.
2. Ensure real local env files remain ignored and untracked.
3. Scan the staged/current diff for key, token, password, cookie and private-key patterns without printing matched values.
4. Treat official provider test credentials as test-only; never deploy them as production settings.
5. If a real secret is found, stop, report the path/type, revoke or rotate in the authoritative provider and purge history through an owner-approved procedure.
