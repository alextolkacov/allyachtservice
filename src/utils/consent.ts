export const CONSENT_KEY = 'ays:cookie-consent:v2';
export const LEGACY_CONSENT_KEY = 'ays:analytics-consent:v1';

export type Consent = Readonly<{ analytics: boolean; advertising: boolean }>;
export const NO_CONSENT: Consent = { analytics: false, advertising: false };

export function readConsent(storage: Pick<Storage, 'getItem'>): {
  consent: Consent;
  current: boolean;
} {
  const value = storage.getItem(CONSENT_KEY);
  if (value !== null) {
    try {
      const { analytics, advertising } = JSON.parse(value) ?? {};
      if (typeof analytics === 'boolean' && typeof advertising === 'boolean') {
        return { consent: { analytics, advertising }, current: true };
      }
    } catch {
      /* Invalid current choices must not fall through to a historical grant. */
    }
    return { consent: NO_CONSENT, current: false };
  }
  return {
    consent: {
      analytics: storage.getItem(LEGACY_CONSENT_KEY) === 'granted',
      advertising: false,
    },
    current: false,
  };
}
