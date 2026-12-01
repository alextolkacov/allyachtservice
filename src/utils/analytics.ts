import { contactServiceOptions } from './contact';

export type MeasurementEvent =
  | 'generate_lead'
  | 'survey_estimate_calculated'
  | 'delivery_estimate_calculated'
  | 'quote_request_clicked';
type Parameters = Record<string, string>;
let sender:
  ((event: MeasurementEvent, parameters: Parameters) => void) | undefined;
const acceptedLeads = new Set<string>();

export function setAnalyticsSender(value: typeof sender): void {
  sender = value;
}

// This boundary constructs the payload: never forward a caller's object or FormData.
export function trackMeasurement(
  event: MeasurementEvent,
  language: string,
  service: string,
  source: string,
): void {
  if (!sender || !['en', 'es', 'ru'].includes(language)) return;
  if (!contactServiceOptions.some((option) => option.value === service)) return;
  if (
    !['contact-page', 'survey-calculator', 'delivery-calculator'].includes(
      source,
    )
  )
    return;
  if (
    ![
      'generate_lead',
      'survey_estimate_calculated',
      'delivery_estimate_calculated',
      'quote_request_clicked',
    ].includes(event)
  )
    return;
  if (
    event === 'quote_request_clicked' &&
    !(
      (service === 'pre-purchase-survey' && source === 'survey-calculator') ||
      (service === 'yacht-delivery' && source === 'delivery-calculator')
    )
  )
    return;
  try {
    sender(event, {
      page_language: language,
      service_type: service,
      lead_source: source,
    });
  } catch {
    // Measurement must never change the enquiry or calculator outcome.
  }
}

export function trackAcceptedEnquiry(
  httpOk: boolean,
  payload: { ok?: boolean; leadAccepted?: boolean; reference?: string },
  submissionId: string,
  language: string,
  service: string,
  source: string,
): void {
  if (
    !httpOk ||
    !payload.ok ||
    payload.leadAccepted !== true ||
    !payload.reference ||
    !submissionId ||
    acceptedLeads.has(submissionId)
  )
    return;
  acceptedLeads.add(submissionId);
  trackMeasurement('generate_lead', language, service, source);
}

// Only public campaign taxonomy is permitted. Unregistered/free-text values are dropped,
// rather than attempting to detect every possible customer name in arbitrary strings.
export const campaignValues: Record<string, readonly string[]> = {
  utm_source: [
    'google',
    'bing',
    'instagram',
    'facebook',
    'linkedin',
    'newsletter',
    'partner',
  ],
  utm_medium: ['organic', 'social', 'referral', 'email', 'cpc', 'paid-social'],
  utm_campaign: [
    'yacht-surveys',
    'pre-purchase-survey',
    'insurance-survey',
    'yacht-delivery',
    'survey-tips',
  ],
  utm_content: ['profile', 'bio', 'post', 'story', 'link', 'header', 'footer'],
  utm_term: [
    'yacht-surveyor-spain',
    'pre-purchase-yacht-survey',
    'yacht-delivery',
  ],
};

export function safeAttribution(
  origin: string,
  pathname: string,
  search: string,
  rawReferrer: string,
): { page_location: string; page_path: string; page_referrer: string } {
  const query = new URLSearchParams(search);
  const safeQuery = new URLSearchParams();
  let referrer = '';
  let internal = false;
  try {
    const url = new URL(rawReferrer);
    if (
      url.protocol === 'https:' &&
      !url.username &&
      !url.password &&
      !url.port
    ) {
      internal =
        url.origin === origin ||
        ['www.allyachtservice.com', 'allyachtservice.com'].includes(
          url.hostname,
        );
      // Origins retain search/social/referral classification without paths or search terms.
      // Only ordinary DNS names: never forward IP literals or custom/local hostnames.
      if (/^(?:[a-z0-9-]+\.)+[a-z]{2,63}$/u.test(url.hostname))
        referrer = url.origin + '/';
    }
  } catch {
    /* Direct visit or malformed referrer. */
  }
  if (!internal) {
    for (const [name, values] of Object.entries(campaignValues)) {
      const entries = query.getAll(name);
      const value = entries[0]?.toLowerCase();
      if (
        entries.length === 1 &&
        value &&
        value.length <= 64 &&
        values.includes(value)
      )
        safeQuery.set(name, value);
    }
  }
  const suffix = safeQuery.toString();
  return {
    page_location: `${origin}${pathname}${suffix ? `?${suffix}` : ''}`,
    page_path: pathname,
    page_referrer: referrer,
  };
}
