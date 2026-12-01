export const contactServiceOptions = [
  {
    value: 'pre-purchase-survey',
    label: 'Pre-Purchase Yacht Survey',
  },
  {
    value: 'insurance-survey',
    label: 'Insurance Condition Yacht Survey',
  },
  {
    value: 'buyer-representation',
    label: 'Yacht Buyer Representation',
  },
  {
    value: 'yacht-delivery',
    label: 'Yacht Delivery',
  },
  {
    value: 'valuation-damage-survey',
    label: 'Yacht Valuation or Damage Assessment',
  },
  {
    value: 'general-enquiry',
    label: 'General Enquiry',
  },
] as const;

export type ContactService = (typeof contactServiceOptions)[number]['value'];

// Controlled route labels used by existing public CTAs. Unlike the calculator
// sources, they are not evidence of an attached estimate or conversion.
const contactSources = new Set([
  'home-hero',
  'home-contact',
  'about-us-hero',
  'about-us-final-cta',
  'pre-purchase-survey-hero',
  'pre-purchase-survey-final-cta',
  'pre-purchase-survey-final',
  'insurance-survey-hero',
  'insurance-survey-final-cta',
  'insurance-survey-final',
  'valuation-damage-survey-hero',
  'valuation-damage-survey-final',
  'buyer-representation-hero',
  'buyer-representation-final-cta',
  'buyer-representation-final',
  'yacht-delivery-hero',
  'yacht-delivery-final-cta',
  'yacht-delivery-final',
]);

export function directContactSource(value: string): string {
  return contactSources.has(value) ? value : 'contact-page';
}

interface ContactHrefOptions {
  service?: ContactService;
  source?: string;
  locale?: 'en' | 'es' | 'ru';
}

export function createContactHref(options: ContactHrefOptions = {}): string {
  const search = new URLSearchParams();

  if (options.service) search.set('service', options.service);
  if (options.source) search.set('source', options.source);

  const query = search.toString();
  const pathname =
    options.locale === 'es'
      ? '/es/contact'
      : options.locale === 'ru'
        ? '/ru/contact'
        : '/contact';
  return query ? `${pathname}?${query}` : pathname;
}
