import type { Locale } from './languages';

export type RouteId =
  | 'home'
  | 'prePurchaseSurvey'
  | 'yachtSurveyorAlicante'
  | 'prePurchaseSurveyCalculator'
  | 'yachtDeliveryCalculator'
  | 'insuranceSurvey'
  | 'valuationDamageSurvey'
  | 'buyerRepresentation'
  | 'aboutUs'
  | 'contact'
  | 'yachtDelivery'
  | 'yachtsForSale'
  | 'yachtSurveyTips'
  | 'prePurchaseYachtSurveyGuide'
  | 'yachtNavigationLightChecksBeforePurchase'
  | 'yachtLiferaftChecksBeforePurchase'
  | 'yachtWinchChecksBeforePurchase'
  | 'yachtAnchoringGearBeforePurchase'
  | 'planPrePurchaseYachtSeaTrial'
  | 'yachtHatchPortlightLeakChecks'
  | 'yachtGeneratorChecksBeforePurchase'
  | 'propellerShaftInspection'
  | 'yachtSailConditionChecks'
  | 'keelToHullJoint'
  | 'documentsBeforeYachtSurvey'
  | 'yachtEngineMounts'
  | 'antifoulingTellsAStory'
  | 'checkYachtBilge'
  | 'standingRiggingWarningSigns'
  | 'yachtElectricalCorrosion'
  | 'checkYachtSteering'
  | 'checkYachtSeacocks'
  | 'deckMoistureSoftSpots'
  | 'shinyHull'
  | 'privacyPolicy'
  | 'cookiePolicy'
  | 'legalNotice'
  | 'termsAndConditions';

/**
 * Add a locale only after that translated page exists. SEO alternates and the
 * language switcher both read this map, so unpublished translations must not
 * be listed here.
 */
export const translatedRoutes: Record<
  RouteId,
  Partial<Record<Locale, string>>
> = {
  home: {
    en: '/',
    es: '/es',
    ru: '/ru',
  },
  prePurchaseSurvey: {
    en: '/pre-purchase-survey',
    es: '/es/pre-purchase-survey',
    ru: '/ru/pre-purchase-survey',
  },
  yachtSurveyorAlicante: {
    en: '/yacht-surveyor-alicante',
    es: '/es/yacht-surveyor-alicante',
    ru: '/ru/yacht-surveyor-alicante',
  },
  prePurchaseSurveyCalculator: {
    en: '/pre-purchase-survey-calculator',
    es: '/es/pre-purchase-survey-calculator',
    ru: '/ru/pre-purchase-survey-calculator',
  },
  yachtDeliveryCalculator: {
    en: '/yacht-delivery-calculator',
    es: '/es/yacht-delivery-calculator',
    ru: '/ru/yacht-delivery-calculator',
  },
  insuranceSurvey: {
    en: '/insurance-survey',
    es: '/es/insurance-survey',
    ru: '/ru/insurance-survey',
  },
  valuationDamageSurvey: {
    en: '/valuation-damage-survey',
    es: '/es/valuation-damage-survey',
    ru: '/ru/valuation-damage-survey',
  },
  buyerRepresentation: {
    en: '/buyer-representation',
    es: '/es/buyer-representation',
    ru: '/ru/buyer-representation',
  },
  aboutUs: {
    en: '/about-us',
    es: '/es/about-us',
    ru: '/ru/about-us',
  },
  contact: {
    en: '/contact',
    es: '/es/contact',
    ru: '/ru/contact',
  },
  yachtDelivery: {
    en: '/yacht-delivery',
    es: '/es/yacht-delivery',
    ru: '/ru/yacht-delivery',
  },
  yachtsForSale: {
    en: '/yachts-for-sale',
    es: '/es/yachts-for-sale',
    ru: '/ru/yachts-for-sale',
  },
  yachtSurveyTips: {
    en: '/yacht-survey-tips',
    es: '/es/yacht-survey-tips',
    ru: '/ru/yacht-survey-tips',
  },
  prePurchaseYachtSurveyGuide: {
    en: '/pre-purchase-yacht-survey-guide',
    es: '/es/pre-purchase-yacht-survey-guide',
    ru: '/ru/pre-purchase-yacht-survey-guide',
  },
  yachtNavigationLightChecksBeforePurchase: {
    en: '/yacht-survey-tips/yacht-navigation-light-checks-before-purchase',
    es: '/es/yacht-survey-tips/yacht-navigation-light-checks-before-purchase',
    ru: '/ru/yacht-survey-tips/yacht-navigation-light-checks-before-purchase',
  },
  yachtLiferaftChecksBeforePurchase: {
    en: '/yacht-survey-tips/yacht-liferaft-checks-before-purchase',
    es: '/es/yacht-survey-tips/yacht-liferaft-checks-before-purchase',
    ru: '/ru/yacht-survey-tips/yacht-liferaft-checks-before-purchase',
  },
  yachtWinchChecksBeforePurchase: {
    en: '/yacht-survey-tips/yacht-winch-checks-before-purchase',
    es: '/es/yacht-survey-tips/yacht-winch-checks-before-purchase',
    ru: '/ru/yacht-survey-tips/yacht-winch-checks-before-purchase',
  },
  yachtAnchoringGearBeforePurchase: {
    en: '/yacht-survey-tips/yacht-anchoring-gear-before-purchase',
    es: '/es/yacht-survey-tips/yacht-anchoring-gear-before-purchase',
    ru: '/ru/yacht-survey-tips/yacht-anchoring-gear-before-purchase',
  },
  planPrePurchaseYachtSeaTrial: {
    en: '/yacht-survey-tips/plan-pre-purchase-yacht-sea-trial',
    es: '/es/yacht-survey-tips/plan-pre-purchase-yacht-sea-trial',
    ru: '/ru/yacht-survey-tips/plan-pre-purchase-yacht-sea-trial',
  },
  yachtHatchPortlightLeakChecks: {
    en: '/yacht-survey-tips/yacht-hatch-portlight-leak-checks',
    es: '/es/yacht-survey-tips/yacht-hatch-portlight-leak-checks',
    ru: '/ru/yacht-survey-tips/yacht-hatch-portlight-leak-checks',
  },
  yachtGeneratorChecksBeforePurchase: {
    en: '/yacht-survey-tips/yacht-generator-checks-before-purchase',
    es: '/es/yacht-survey-tips/yacht-generator-checks-before-purchase',
    ru: '/ru/yacht-survey-tips/yacht-generator-checks-before-purchase',
  },
  propellerShaftInspection: {
    en: '/yacht-survey-tips/propeller-shaft-inspection',
    es: '/es/yacht-survey-tips/propeller-shaft-inspection',
    ru: '/ru/yacht-survey-tips/propeller-shaft-inspection',
  },
  yachtSailConditionChecks: {
    en: '/yacht-survey-tips/yacht-sail-condition-checks',
    es: '/es/yacht-survey-tips/yacht-sail-condition-checks',
    ru: '/ru/yacht-survey-tips/yacht-sail-condition-checks',
  },
  keelToHullJoint: {
    en: '/yacht-survey-tips/keel-to-hull-joint',
    es: '/es/yacht-survey-tips/keel-to-hull-joint',
    ru: '/ru/yacht-survey-tips/keel-to-hull-joint',
  },
  documentsBeforeYachtSurvey: {
    en: '/yacht-survey-tips/documents-before-yacht-survey',
    es: '/es/yacht-survey-tips/documents-before-yacht-survey',
    ru: '/ru/yacht-survey-tips/documents-before-yacht-survey',
  },
  yachtEngineMounts: {
    en: '/yacht-survey-tips/yacht-engine-mounts',
    es: '/es/yacht-survey-tips/yacht-engine-mounts',
    ru: '/ru/yacht-survey-tips/yacht-engine-mounts',
  },
  antifoulingTellsAStory: {
    en: '/yacht-survey-tips/antifouling-tells-a-story',
    es: '/es/yacht-survey-tips/antifouling-tells-a-story',
    ru: '/ru/yacht-survey-tips/antifouling-tells-a-story',
  },
  checkYachtBilge: {
    en: '/yacht-survey-tips/check-yacht-bilge',
    es: '/es/yacht-survey-tips/check-yacht-bilge',
    ru: '/ru/yacht-survey-tips/check-yacht-bilge',
  },
  standingRiggingWarningSigns: {
    en: '/yacht-survey-tips/standing-rigging-warning-signs',
    es: '/es/yacht-survey-tips/standing-rigging-warning-signs',
    ru: '/ru/yacht-survey-tips/standing-rigging-warning-signs',
  },
  yachtElectricalCorrosion: {
    en: '/yacht-survey-tips/yacht-electrical-corrosion',
    es: '/es/yacht-survey-tips/yacht-electrical-corrosion',
    ru: '/ru/yacht-survey-tips/yacht-electrical-corrosion',
  },
  checkYachtSteering: {
    en: '/yacht-survey-tips/check-yacht-steering',
    es: '/es/yacht-survey-tips/check-yacht-steering',
    ru: '/ru/yacht-survey-tips/check-yacht-steering',
  },
  checkYachtSeacocks: {
    en: '/yacht-survey-tips/check-yacht-seacocks',
    es: '/es/yacht-survey-tips/check-yacht-seacocks',
    ru: '/ru/yacht-survey-tips/check-yacht-seacocks',
  },
  deckMoistureSoftSpots: {
    en: '/yacht-survey-tips/deck-moisture-soft-spots',
    es: '/es/yacht-survey-tips/deck-moisture-soft-spots',
    ru: '/ru/yacht-survey-tips/deck-moisture-soft-spots',
  },
  shinyHull: {
    en: '/yacht-survey-tips/shiny-hull',
    es: '/es/yacht-survey-tips/shiny-hull',
    ru: '/ru/yacht-survey-tips/shiny-hull',
  },
  privacyPolicy: {
    en: '/privacy-policy',
    es: '/es/privacy-policy',
    ru: '/ru/privacy-policy',
  },
  cookiePolicy: {
    en: '/cookie-policy',
    es: '/es/cookie-policy',
    ru: '/ru/cookie-policy',
  },
  legalNotice: {
    en: '/legal-notice',
    es: '/es/legal-notice',
    ru: '/ru/legal-notice',
  },
  termsAndConditions: {
    en: '/terms-and-conditions',
    es: '/es/terms-and-conditions',
    ru: '/ru/terms-and-conditions',
  },
};

export interface NavigationItem {
  id:
    | 'home'
    | 'prePurchaseSurvey'
    | 'insuranceSurvey'
    | 'valuationDamageSurvey'
    | 'buyerRepresentation'
    | 'aboutUs'
    | 'yachtDelivery'
    | 'yachtSurveyTips'
    | 'contact';
  routeId?: RouteId;
  href?: string;
  labels: Record<Locale, string>;
}

export const primaryNavigation = [
  {
    id: 'home',
    routeId: 'home',
    labels: {
      en: 'Home',
      es: 'Inicio',
      ru: 'Главная',
    },
  },
  {
    id: 'prePurchaseSurvey',
    routeId: 'prePurchaseSurvey',
    labels: {
      en: 'Pre-Purchase Survey',
      es: 'Inspección precompra',
      ru: 'Предпокупочный сюрвейерский осмотр',
    },
  },
  {
    id: 'insuranceSurvey',
    routeId: 'insuranceSurvey',
    labels: {
      en: 'Insurance Survey',
      es: 'Inspección de condición para seguro',
      ru: 'Сюрвейерский осмотр для страхования',
    },
  },
  {
    id: 'valuationDamageSurvey',
    routeId: 'valuationDamageSurvey',
    labels: {
      en: 'Valuation & Damage',
      es: 'Valoración y evaluación de daños',
      ru: 'Оценка стоимости и ущерба',
    },
  },
  {
    id: 'buyerRepresentation',
    routeId: 'buyerRepresentation',
    labels: {
      en: 'Buyer Representation',
      es: 'Representación del comprador',
      ru: 'Представительство покупателя',
    },
  },
  {
    id: 'yachtDelivery',
    routeId: 'yachtDelivery',
    labels: {
      en: 'Yacht Delivery',
      es: 'Entrega profesional de yates',
      ru: 'Перегон яхт',
    },
  },
  {
    id: 'yachtSurveyTips',
    routeId: 'yachtSurveyTips',
    labels: {
      en: 'Survey Tips',
      es: 'Consejos de inspección',
      ru: 'Советы по осмотру',
    },
  },
  {
    id: 'aboutUs',
    routeId: 'aboutUs',
    labels: {
      en: 'About Us',
      es: 'Sobre nosotros',
      ru: 'О нас',
    },
  },
  {
    id: 'contact',
    routeId: 'contact',
    labels: {
      en: 'Contact',
      es: 'Contacto',
      ru: 'Контакты',
    },
  },
] as const satisfies readonly NavigationItem[];

const serviceNavigationIds = new Set<NavigationItem['id']>([
  'prePurchaseSurvey',
  'insuranceSurvey',
  'valuationDamageSurvey',
  'buyerRepresentation',
  'yachtDelivery',
]);

export const serviceNavigation = primaryNavigation.filter((item) =>
  serviceNavigationIds.has(item.id),
);

export const desktopStandaloneNavigation = primaryNavigation.filter(
  (item) =>
    item.id === 'home' ||
    item.id === 'yachtSurveyTips' ||
    item.id === 'aboutUs' ||
    item.id === 'contact',
);

const serviceRouteIds = new Set<RouteId>([
  'prePurchaseSurvey',
  'prePurchaseSurveyCalculator',
  'insuranceSurvey',
  'valuationDamageSurvey',
  'buyerRepresentation',
  'yachtDelivery',
  'yachtDeliveryCalculator',
]);

export function isServiceRoute(routeId?: RouteId): boolean {
  return routeId ? serviceRouteIds.has(routeId) : false;
}

export function getRoutePath(
  routeId: RouteId,
  locale: Locale,
): string | undefined {
  return translatedRoutes[routeId][locale];
}

export function getRequiredRoutePath(routeId: RouteId, locale: Locale): string {
  const path = getRoutePath(routeId, locale);

  if (!path) {
    throw new Error(`No ${locale} route is published for ${routeId}`);
  }

  return path;
}

export function getNavigationHref(
  item: NavigationItem,
  locale: Locale,
): string {
  if (item.href) return item.href;
  if (!item.routeId) return '/';

  return (
    getRoutePath(item.routeId, locale) ??
    getRequiredRoutePath(item.routeId, 'en')
  );
}

export function getNavigationLinkLanguage(
  item: NavigationItem,
  locale: Locale,
): string | undefined {
  return item.routeId && !getRoutePath(item.routeId, locale) ? 'en' : undefined;
}
