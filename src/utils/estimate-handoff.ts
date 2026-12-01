import { createContactHref } from './contact';

export type EstimateLocale = 'en' | 'es' | 'ru';
export type EstimateKind = 'survey' | 'delivery';

const workflows = {
  survey: {
    service: 'pre-purchase-survey',
    source: 'survey-calculator',
    calculator: '/pre-purchase-survey-calculator',
    pattern: /^AYS-SURVEY-\d{8}-[A-Z0-9]{4}$/u,
  },
  delivery: {
    service: 'yacht-delivery',
    source: 'delivery-calculator',
    calculator: '/yacht-delivery-calculator',
    pattern: /^AYS-DELIVERY-\d{8}-[A-Z0-9]{4}$/u,
  },
} as const;

export function estimateQuoteHref(
  locale: EstimateLocale,
  kind: EstimateKind,
  reference?: string,
): string {
  const { service, source, pattern } = workflows[kind];
  if (!reference || !pattern.test(reference))
    return createContactHref({ service, locale });
  return `${createContactHref({ service, source, locale })}#estimate=${reference}`;
}

export function reviseEstimateHref(
  locale: EstimateLocale,
  kind: EstimateKind,
  reference?: string,
): string {
  const { calculator, pattern } = workflows[kind];
  const path = locale === 'en' ? calculator : `/${locale}${calculator}`;
  return reference && pattern.test(reference)
    ? `${path}#estimate=${reference}`
    : path;
}

export function fragmentEstimateReference(
  kind: EstimateKind,
  hash: string,
): string | null {
  const entries = new URLSearchParams(hash.replace(/^#/u, '')).getAll(
    'estimate',
  );
  const [reference] = entries;
  return entries.length === 1 &&
    reference &&
    workflows[kind].pattern.test(reference)
    ? reference
    : null;
}

export function readEstimateHandoff(
  search: string,
  hash: string,
): { kind: EstimateKind; reference: string | null } | null {
  const query = new URLSearchParams(search);
  const kind =
    query.getAll('source').length === 1 && query.getAll('service').length === 1
      ? (Object.keys(workflows) as EstimateKind[]).find(
          (key) =>
            query.get('source') === workflows[key].source &&
            query.get('service') === workflows[key].service,
        )
      : undefined;
  if (!kind) return null;
  const legacy = query.getAll('estimateReference');
  if (hash.startsWith('#estimate=') && legacy.length === 0)
    return { kind, reference: fragmentEstimateReference(kind, hash) };
  if (legacy.length === 1 && !hash.startsWith('#estimate=')) {
    const [reference] = legacy;
    return {
      kind,
      reference:
        reference && workflows[kind].pattern.test(reference) ? reference : null,
    };
  }
  return { kind, reference: null };
}

// The storage accessor itself can throw when browser storage is blocked.
export function readEstimateStorage(key: string): unknown {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as unknown) : null;
  } catch {
    return null;
  }
}
