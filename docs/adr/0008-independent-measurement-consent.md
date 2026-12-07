# ADR-0008: Independent measurement consent

- Status: Accepted
- Decision date: 2026-12-07
- Last reviewed: 2026-12-07
- Decision owners: All Yacht Service website owner (Sprint 12 brief)
- Related documentation: [Analytics](../ANALYTICS.md), [Sprint 12 review](../LEGAL_COMPLIANCE_SPRINT_12.md)

## Context

The site used a single Analytics decision. Advertising and analytics are distinct
purposes, and a Google tag can have additional destinations configured outside
the repository. A denied advertising storage value does not guarantee that an
advertising destination sends no cookieless requests.

## Decision

Keep basic consent: block optional providers until independent, explicit consent
for their own purpose. Keep necessary storage available. Preserve a valid previous
Analytics choice without granting Advertising. Advertising must remain inactive
until its approved purpose, isolated destination, trigger and verified provider
inventory are known and visitors have consented to the actual processing, not to
the current inactive option. Do not enable personalization or user-data features. Contact
acceptance, calculators and security are independent of measurement.

## Alternatives considered

One combined consent switch would allow one purpose to imply the other. Loading
the tag before consent and relying on denied storage would not meet the network
boundary. Neither is used.

## Consequences

- Users can reject, accept or withdraw each optional purpose independently.
- Advertising measurement is unavailable in this candidate; there is no invented
  conversion destination or label.
- Browser proof is necessary but does not replace account-level destination and
  enhanced-measurement review. Later changes to destinations require retesting.

## Implementation references

- [CookieConsent](../../src/components/CookieConsent.astro)
- [Preference storage](../../src/utils/consent.ts)
- [Analytics regression](../../scripts/check-analytics.mjs)

## Supersedes / Superseded by

None.
