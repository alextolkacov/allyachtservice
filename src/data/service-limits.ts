/** Owner-approved commercial maxima, not a determination of eligibility for any assignment. */
export const serviceLimits = {
  surveyMaxLengthMetres: 40,
  deliveryMaxLengthMetres: 24,
} as const;

export function serviceMaximumLength(service: string): number | undefined {
  switch (service) {
    case 'pre-purchase-survey':
    case 'insurance-survey':
    case 'valuation-damage-survey':
      return serviceLimits.surveyMaxLengthMetres;
    case 'yacht-delivery':
      return serviceLimits.deliveryMaxLengthMetres;
    default:
      return undefined;
  }
}
