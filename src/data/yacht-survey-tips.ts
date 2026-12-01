import { antifoulingTellsAStoryArticle } from './yacht-survey-tips/antifouling-tells-a-story';
import { checkYachtBilgeArticle } from './yacht-survey-tips/check-yacht-bilge';
import { checkYachtSeacocksArticle } from './yacht-survey-tips/check-yacht-seacocks';
import { checkYachtSteeringArticle } from './yacht-survey-tips/check-yacht-steering';
import { deckMoistureSoftSpotsArticle } from './yacht-survey-tips/deck-moisture-soft-spots';
import { documentsBeforeYachtSurveyArticle } from './yacht-survey-tips/documents-before-yacht-survey';
import { keelToHullJointArticle } from './yacht-survey-tips/keel-to-hull-joint';
import { planPrePurchaseYachtSeaTrialArticle } from './yacht-survey-tips/plan-pre-purchase-yacht-sea-trial';
import { propellerShaftInspectionArticle } from './yacht-survey-tips/propeller-shaft-inspection';
import { shinyHullArticle } from './yacht-survey-tips/shiny-hull';
import { standingRiggingWarningSignsArticle } from './yacht-survey-tips/standing-rigging-warning-signs';
import { yachtElectricalCorrosionArticle } from './yacht-survey-tips/yacht-electrical-corrosion';
import { yachtEngineMountsArticle } from './yacht-survey-tips/yacht-engine-mounts';
import { yachtGeneratorChecksBeforePurchaseArticle } from './yacht-survey-tips/yacht-generator-checks-before-purchase';
import { yachtAnchoringGearBeforePurchaseArticle } from './yacht-survey-tips/yacht-anchoring-gear-before-purchase';
import { yachtLiferaftChecksBeforePurchaseArticle } from './yacht-survey-tips/yacht-liferaft-checks-before-purchase';
import { yachtWinchChecksBeforePurchaseArticle } from './yacht-survey-tips/yacht-winch-checks-before-purchase';
import { yachtHatchPortlightLeakChecksArticle } from './yacht-survey-tips/yacht-hatch-portlight-leak-checks';
import { yachtSailConditionChecksArticle } from './yacht-survey-tips/yacht-sail-condition-checks';
import type {
  SurveyTipsCategory,
  SurveyTipsImage,
} from './yacht-survey-tips/types';

const surveyInspectionImage = {
  src: '/images/yacht-survey-tips-background.jpg',
  alt: 'Yacht hull reflected in calm marina water',
  width: 1536,
  height: 1024,
} as const satisfies SurveyTipsImage;

export const yachtSurveyTipsPage = {
  title: 'Yacht Survey Tips & Inspection Advice | All Yacht Service',
  description:
    'Practical yacht inspection advice for buyers and owners: common defects, maintenance observations and ways to prepare for a professional survey.',
  pathname: '/yacht-survey-tips',
  heading: 'Yacht Survey Tips and Inspection Advice',
  summary:
    'Practical inspection and maintenance observations to help owners and buyers recognise common defects and prepare useful questions.',
  heroImage: surveyInspectionImage,
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Yacht Survey Tips', href: '/yacht-survey-tips' },
  ],
  primaryCta: {
    label: 'Read Latest Survey Tips',
    href: '#latest-survey-articles-heading',
  },
  secondaryCta: {
    label: 'View Survey Services',
    href: '/pre-purchase-survey',
  },
  categories: [
    {
      title: 'Structural Condition',
      description:
        'Hull, decks, moisture, laminate condition, osmosis and structural observations.',
      futureArticles: [
        'Fiberglass osmosis',
        'Hull inspection basics',
        'Keel-to-hull joint observations',
      ],
    },
    {
      title: 'Machinery and Systems',
      description:
        'Engines, electrical systems, plumbing and onboard equipment.',
      futureArticles: [
        'Engine checks before purchase',
        'Common electrical issues',
      ],
    },
    {
      title: 'Sailing Yacht Systems',
      description: 'Masts, rigging, sails and deck hardware.',
      futureArticles: [
        'Standing rigging inspection',
        'Mast and boom checks',
        'Sail condition assessment',
      ],
    },
    {
      title: 'Underwater and Hull Condition',
      description:
        'Keels, rudders, propellers, shafts and underwater equipment.',
      futureArticles: ['Hull-out survey', 'Antifouling considerations'],
    },
    {
      title: 'Survey Preparation',
      description:
        'How owners and buyers can prepare for a successful yacht survey.',
      futureArticles: ['Documents to prepare', 'What happens during a survey'],
    },
  ] satisfies readonly SurveyTipsCategory[],
  latestArticles: [
    yachtLiferaftChecksBeforePurchaseArticle.card,
    yachtWinchChecksBeforePurchaseArticle.card,
    yachtAnchoringGearBeforePurchaseArticle.card,
    planPrePurchaseYachtSeaTrialArticle.card,
    yachtHatchPortlightLeakChecksArticle.card,
    yachtGeneratorChecksBeforePurchaseArticle.card,
    propellerShaftInspectionArticle.card,
    yachtSailConditionChecksArticle.card,
    keelToHullJointArticle.card,
    documentsBeforeYachtSurveyArticle.card,
    yachtEngineMountsArticle.card,
    antifoulingTellsAStoryArticle.card,
    checkYachtBilgeArticle.card,
    standingRiggingWarningSignsArticle.card,
    yachtElectricalCorrosionArticle.card,
    checkYachtSteeringArticle.card,
    checkYachtSeacocksArticle.card,
    shinyHullArticle.card,
    deckMoistureSoftSpotsArticle.card,
  ],
  guideReasons: [
    'Independent technical perspective',
    'Practical experience with sailing and motor yachts',
    'Understanding of common defects found during inspections',
    'Clear explanations without unnecessary technical language',
    'Guidance for buyers, owners and yacht enthusiasts',
  ],
  relatedServices: [
    {
      title: 'Pre-Purchase Yacht Survey',
      description:
        'An independent condition assessment before completing the purchase of a yacht.',
      href: '/pre-purchase-survey',
    },
    {
      title: 'Insurance Condition Survey',
      description:
        'Professional inspection and reporting for insurance applications and renewals.',
      href: '/insurance-survey',
    },
    {
      title: 'Yacht Valuation and Damage Assessment',
      description:
        'Independent valuation and damage reporting for an agreed purpose and scope.',
      href: '/valuation-damage-survey',
    },
  ],
  finalCta: {
    heading: 'Planning a Yacht Survey?',
    body: 'If you are buying a yacht, renewing insurance or need an independent assessment, contact All Yacht Service to discuss your requirements.',
    primaryLink: {
      label: 'Request a Survey Quote',
      href: '/contact?service=pre-purchase-survey',
    },
    secondaryLink: {
      label: 'WhatsApp Us',
      href: 'https://wa.me/34695718540',
    },
  },
} as const;
