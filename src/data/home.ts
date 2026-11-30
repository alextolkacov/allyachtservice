import { legalConfig } from './legal';
import { createContactHref } from '../utils/contact';

export interface HomeImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface HomeService {
  title: string;
  description: string;
  href?: string;
  image: HomeImage;
}

export const homeContent = {
  hero: {
    heading: 'Independent Yacht Surveyor in Spain',
    supportingText:
      'Pre-purchase yacht surveys to understand observed condition and purchase risks within an agreed inspection scope',
    serviceLine:
      'Based in Altea, Alicante. Yacht surveying across Spain and Mediterranean assignments by arrangement.',
    primaryCta: {
      label: 'Request a Pre-Purchase Survey Quote',
      href: createContactHref({
        service: 'pre-purchase-survey',
        source: 'home-hero',
      }),
    },
    secondaryCta: {
      label: 'Explore Pre-Purchase Surveys',
      href: '/pre-purchase-survey',
    },
    image: {
      src: '/images/hero-sailing-yacht.webp',
      alt: 'Sailing yacht underway at sea',
      width: 1277,
      height: 618,
    },
  },
  introduction: {
    heading: 'Independent Yacht Surveyor in Costa Blanca, Spain',
    body: 'All Yacht Service provides professional yacht surveys from Altea, Alicante, across Spain, with Mediterranean assignments by arrangement. Pre-purchase inspections, insurance condition surveys and valuation or damage assessments help buyers and owners understand a yacht’s observed condition within an agreed scope before important decisions.',
    trustLine:
      'Surveys performed by Aleksandrs Tolkacovs, an IIMS-Certified Yacht and Small Craft Marine Surveyor and Licensed Captain.',
  },
  services: [
    {
      title: 'Pre-Purchase Yacht Survey',
      description:
        'Assessment of accessible hull, structure, systems, machinery and safety equipment before purchase, within an agreed scope.',
      href: '/pre-purchase-survey',
      image: {
        src: '/images/pre-purchase-survey.webp',
        alt: 'Moisture meter used during a yacht hull inspection',
        width: 1200,
        height: 674,
      },
    },
    {
      title: 'Insurance Condition Survey',
      description:
        'Condition assessment and reporting for insurance applications and renewals; acceptance and cover remain the insurer’s decision.',
      href: '/insurance-survey',
      image: {
        src: '/images/insurance-condition-survey.webp',
        alt: 'Sailing yachts being assessed after storm damage',
        width: 1280,
        height: 720,
      },
    },
    {
      title: 'Yacht Valuation and Damage Assessment',
      description:
        'Independent condition-based valuation and damage reporting for an agreed purpose and inspection scope.',
      href: '/valuation-damage-survey',
      image: {
        src: '/images/yacht-damage-assessment.webp',
        alt: 'Damaged sailing yacht ashore near a pier',
        width: 638,
        height: 480,
      },
    },
    {
      title: 'Yacht Delivery',
      description:
        'Vessel transfers with passage planning and crew arrangements, subject to yacht condition, route and agreed operating requirements.',
      href: '/yacht-delivery',
      image: {
        src: '/images/yacht-delivery.webp',
        alt: 'Professional crew preparing a sailing yacht for delivery',
        width: 1280,
        height: 719,
      },
    },
    {
      title: 'Buyer Representation',
      description:
        'Buyer-focused technical support before, during and after purchase, distinct from brokerage and legal advice.',
      href: '/buyer-representation',
      image: {
        src: '/images/buyer-representation.webp',
        alt: 'Buyer completing documentation with independent support',
        width: 1280,
        height: 719,
      },
    },
    {
      title: 'About All Yacht Service',
      description:
        'Independent yacht surveying and technical support based at Marina Greenwich in Altea.',
      href: '/about-us',
      image: {
        src: '/images/about-all-yacht-service.webp',
        alt: 'Teamwork supporting a coordinated technical service',
        width: 1280,
        height: 719,
      },
    },
  ] satisfies readonly HomeService[],
  onlineTools: {
    heading: 'Online Tools',
    introduction:
      'Use our planning tools to prepare an initial service estimate before contacting All Yacht Service.',
    items: [
      {
        title: 'Pre-Purchase Survey Cost Calculator',
        description:
          'Calculate an approximate survey fee based on yacht length, vessel type and inspection scope.',
        label: 'Calculate Your Survey Cost',
        href: '/pre-purchase-survey-calculator',
      },
      {
        title: 'Yacht Delivery Cost Calculator',
        description:
          'Calculate an approximate sea-route distance and starting professional delivery fee.',
        label: 'Calculate Your Delivery Cost',
        href: '/yacht-delivery-calculator',
      },
    ],
  },
  knowledgeResources: [
    {
      title: 'Yacht Survey Tips',
      description:
        'Practical yacht inspection advice on common defects, maintenance observations and survey preparation.',
      href: '/yacht-survey-tips',
      image: {
        src: '/images/yacht-survey-tips-background.jpg',
        alt: 'Yacht hull reflected in marina water',
        width: 1536,
        height: 1024,
      },
    },
  ] satisfies readonly HomeService[],
  whyChooseUs: {
    heading: 'Why Choose All Yacht Service?',
    introduction:
      'Independent technical guidance, practical marine experience and clear reporting for yacht owners and buyers.',
    points: [
      'Independent, buyer-focused approach',
      'Aleksandrs Tolkacovs — IIMS-Certified Yacht and Small Craft Marine Surveyor',
      'Yacht & Small Craft Professional Qualification',
      'Licensed captain with yacht delivery and regatta experience',
      'More than 20 years of experience in engineering, quality assurance and management',
      'Clear, detailed and practical survey reports',
      'Based at Marina Greenwich in Altea',
      'Surveys across Spain; Mediterranean assignments by arrangement',
      'Surveys and yacht deliveries elsewhere in Europe and internationally available by arrangement',
    ],
    image: {
      src: '/images/why-choose-all-yacht-service.webp',
      alt: 'Signing professional yacht survey documentation',
      width: 1280,
      height: 719,
    },
  },
  about: {
    heading: 'Experience, Precision and Personal Attention',
    paragraphs: [
      'All Yacht Service is led by Aleksandrs Tolkacovs, an IIMS-Certified Yacht and Small Craft Marine Surveyor and Licensed Captain with practical experience operating sailing and motor yachts in the Mediterranean, Baltic Sea, English Channel and Bay of Biscay.',
      'Services are supported by more than 20 years of experience in engineering, quality assurance and management.',
      'Clients receive clear, practical and unbiased reports designed to support safer and better-informed decisions.',
      `All Yacht Service and Premium Yachts Spain are separate commercial brands and service areas operated by ${legalConfig.legalOperatorName} Technical impartiality does not mean separate corporate ownership; relevant commercial relationships are disclosed before appointment.`,
    ],
    link: {
      label: 'Meet the Surveyor and Review Professional Qualifications',
      href: '/about-us',
    },
    image: {
      src: '/images/about-all-yacht-service.webp',
      alt: 'Coordinated professional technical support',
      width: 1280,
      height: 719,
    },
  },
} as const;
