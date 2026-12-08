import { aboutUsPage } from '../about-us';
import { IIMS_QUALIFICATION } from '../surveyor-credentials';
import type { SurveyTipArticlePageData, SurveyTipsImage } from './types';

const slug = 'yacht-navigation-light-checks-before-purchase';
const pathname = `/yacht-survey-tips/${slug}`;
const title = 'Before You Buy a Yacht, Check Every Navigation Light';
const seoTitle = 'Yacht Navigation Light Checks Before Purchase';
const metaDescription =
  'Learn how to check yacht navigation lights before purchase, inspect lenses, fittings and wiring, and understand the limitations of a dockside demonstration.';
const publicationDate = '8 December 2026';
const publicationDateTime = '2026-12-08';
const readingTime = '3-minute read';
const status = 'Published';
const image = {
  src: '/images/yacht-survey-tips/navigation-lights-survey-tip.png',
  alt: "A yacht's combined red and green navigation light in a marina.",
  width: 1080,
  height: 1350,
} satisfies SurveyTipsImage;
const standfirst = 'A lit switch cannot show what each lamp displays outside.';

export const yachtNavigationLightChecksBeforePurchaseArticle = {
  sourceUrl: `https://www.allyachtservice.com${pathname}`,
  title,
  seoTitle,
  description: metaDescription,
  metaDescription,
  slug,
  pathname,
  status,
  publicationDate,
  publicationDateTime,
  modifiedDateTime: publicationDateTime,
  readingTime,
  timeRequired: 'PT3M',
  standfirst,
  image,
  imageCaption:
    'Photo: Robert So / Pexels. The photograph illustrates a navigation-light fitting; it does not imply a defect on the yacht shown.',
  socialImageAlt: image.alt,
  author: {
    name: aboutUsPage.person.name,
    professionalDescription: IIMS_QUALIFICATION,
  },
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Yacht Survey Tips', href: '/yacht-survey-tips' },
    { label: seoTitle, href: pathname },
  ],
  introduction: {
    id: 'navigation-lights-introduction',
    label: 'Introduction',
    paragraphs: [
      'A navigation-light switch may glow at the helm even when the light it controls is not giving another vessel a clear, correct signal. During a pre-purchase viewing, ask to operate each fitted light and inspect it from outside the yacht. This is a practical check that can identify questions for the survey; it is not a certification of compliance.',
    ],
  },
  sections: [
    {
      id: 'lights-actually-fitted',
      title: 'Start with the lights actually fitted',
      paragraphs: [
        'Ask the seller or broker to show you the switches and to identify the lights they control. On many sailing yachts, these will include port and starboard sidelights and a stern light. Some boats also have a masthead tricolour, a separate steaming light for use under power, and an anchor light. The required arrangement depends on the yacht and how it is being used, so do not assume that one switch setting is suitable in every situation.',
        'With the appropriate circuit selected, look from outside the boat and confirm that each intended light illuminates. For a combined red and green fitting, check that both sectors illuminate. Where the fittings are accessible, look for a light hidden by canvas, equipment or an altered mounting position. A daytime check may make a weak light hard to judge, so note any uncertainty and arrange further testing.',
      ],
    },
    {
      id: 'inspect-fittings',
      title: 'Inspect the fittings, not just the switch panel',
      paragraphs: [
        'Look closely at accessible lenses and housings. Cracks, clouding, water inside, loose fasteners or corrosion are reasons to investigate. Check the visible wiring and connections where access permits, without dismantling equipment or working on an energised circuit. If a light fails, record which light and switch setting were involved. The cause might be a lamp, connection, switch, fuse or something else in the circuit; the viewing alone may not identify it.',
        [
          'Replacement LEDs deserve particular care. A lamp that lights up may still show the wrong colour or an unsuitable visible sector if it has been fitted to a housing designed for a different source. The ',
          {
            label: 'Royal Yachting Association’s guidance on navigation lights',
            href: 'https://www.rya.org.uk/water-safety/passage-planning-and-navigation/navigation-lights/',
          },
          ' explains why colour, range, position and cut-off angles matter.',
        ],
      ],
    },
    {
      id: 'dockside-check-limitations',
      title: 'What the quick check can and cannot tell you',
      paragraphs: [
        [
          'A dockside demonstration can show whether a particular light turns on and whether an obvious obstruction or damaged fitting is present. It cannot, on its own, verify the light’s required visibility range, precise arc, installation or compliance for the vessel. Those requirements vary with vessel size and whether it is sailing, motoring or at anchor. The ',
          {
            label:
              'International Regulations for Preventing Collisions at Sea, as presented by the US Coast Guard Navigation Center (PDF)',
            href: 'https://navcen.uscg.gov/sites/default/files/pdf/navRules/Handbook/Nav%20Rules%20Handbook_Corrected_08-12-2024.pdf#page=41',
          },
          ', set out different configurations for these situations. The RYA also advises checking that navigation lights work, that the correct ones are displayed and that crew or equipment do not obscure them ',
          {
            label: 'before setting off',
            href: 'https://www.rya.org.uk/water-safety/water-safety-at-night/be-prepared-from-dusk-to-dawn/',
          },
          '.',
        ],
        'For a buyer, the useful next step is to make a short list of any light that was not demonstrated, did not illuminate, appeared damaged or seemed obscured. Ask for repairs or further assessment to be documented. An independent pre-purchase survey can examine the accessible installation and report the limitations of what could be tested on the day.',
        [
          'For the steps beyond a dockside viewing, see the ',
          {
            label: 'complete pre-purchase yacht survey guide',
            href: '/pre-purchase-yacht-survey-guide',
          },
          '.',
        ],
      ],
    },
    {
      id: 'navigation-lights-faq',
      title: 'Frequently asked questions',
      paragraphs: [],
      subsections: [
        {
          id: 'lit-switch',
          title:
            'Is a lit switch enough to show that a navigation light works?',
          paragraphs: [
            'No. Observe the actual fitting from outside. A switch indicator shows the state of the switch or circuit, not necessarily the light’s output or how it appears from another vessel.',
          ],
        },
        {
          id: 'mast-mounted-lights',
          title: 'Should I check the masthead light during a viewing?',
          paragraphs: [
            'Ask for every fitted light to be demonstrated, including mast-mounted lights where it is practical and safe to do so. If access or daylight prevents a meaningful check, record that limitation and arrange a follow-up test.',
          ],
        },
        {
          id: 'dockside-compliance',
          title: 'Does a dockside check prove that the lights meet the rules?',
          paragraphs: [
            'No. Correct colour, position, visibility arc and range depend on the applicable arrangement. A visual demonstration is useful evidence of operation, but it does not prove full compliance.',
          ],
        },
      ],
    },
  ],
  keyPoint: {
    id: 'navigation-lights-key-point',
    title: 'Surveyor’s Key Point',
    body: 'An illuminated lamp does not confirm its colour or visibility arc.',
  },
  authorBio: {
    id: 'navigation-lights-author',
    title: 'About the Author',
    paragraphs: [
      `Aleksandrs Tolkacovs is a licensed captain and holds the ${IIMS_QUALIFICATION}. He has more than 20 years of engineering, quality-assurance and management experience, alongside practical yacht-operation experience.`,
    ],
  },
  sources: {
    id: 'navigation-lights-photo-sources',
    title: 'Photograph and Licence',
    links: [
      {
        label: 'Robert So / Pexels — Original photograph',
        href: 'https://www.pexels.com/photo/close-up-of-the-navigational-lights-on-a-yacht-19750390/',
      },
      { label: 'Pexels License', href: 'https://www.pexels.com/license/' },
    ],
  },
  relatedServices: [
    {
      title: 'Pre-Purchase Yacht Survey',
      description:
        'Arrange an independent inspection of the yacht before buying.',
      href: '/pre-purchase-survey',
    },
  ],
  finalCta: {
    heading: 'Buying a yacht in Spain or the Mediterranean?',
    body: 'All Yacht Service provides independent yacht and small craft marine surveys.',
    links: [
      {
        label: 'Request a Pre-Purchase Survey Quote',
        href: '/contact?service=pre-purchase-survey',
      },
      {
        label: 'Estimate Survey Cost',
        href: '/pre-purchase-survey-calculator',
      },
      { label: 'Call +34 695 718 540', href: 'tel:+34695718540' },
      {
        label: 'WhatsApp +34 695 718 540',
        href: 'https://wa.me/34695718540',
        external: true,
      },
      {
        label: 'Email info@allyachtservice.com',
        href: 'mailto:info@allyachtservice.com',
      },
    ],
  },
  labels: {
    breadcrumb: 'Breadcrumb',
    published: 'Published',
    readingTime: 'Reading time',
    author: 'Author',
    authorPrefix: 'By',
    professionalSupport: 'Professional support',
    relatedServices: 'Related Services',
    viewService: 'View service',
    moreTips: 'More Yacht Survey Tips',
    moreTipsBody:
      'Continue with related buyer guidance or browse the complete knowledge hub.',
    finalCtaEyebrow: 'Pre-purchase support',
  },
  card: {
    title,
    description:
      'Check the fitted navigation lights, lenses and accessible wiring before buying. Learn what a dockside demonstration can and cannot tell you.',
    href: pathname,
    status,
    publicationDate,
    publicationDateTime,
    readingTime: '3 minutes',
    image,
  },
} as const satisfies SurveyTipArticlePageData;
