import type { SurveyTipsImage } from './yacht-survey-tips/types';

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
