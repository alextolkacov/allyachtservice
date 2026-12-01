import type {
  SurveyTipArticlePageData,
  SurveyTipsArticle,
  SurveyTipsImage,
} from './types';

const articleImage = {
  src: '/images/yacht-survey-tips/yacht-liferaft-checks-before-purchase.png',
  alt: 'All Yacht Service infographic showing a liferaft canister and four pre-purchase checks: service, capacity, stowage and launch arrangements',
  width: 1080,
  height: 1350,
} as const satisfies SurveyTipsImage;

export const yachtLiferaftChecksBeforePurchaseArticle = {
  sourceUrl:
    'https://www.allyachtservice.com/yacht-survey-tips/yacht-liferaft-checks-before-purchase',
  title: 'A Liferaft Is on Board: What Yacht Buyers Should Check',
  seoTitle:
    'Yacht Liferaft Checks Before Purchase: Service, Capacity and Stowage',
  description:
    'A liferaft label is only part of the picture. Check service records, capacity, stowage and how the crew would launch the fitted raft before buying a yacht.',
  metaDescription:
    'A liferaft label is only part of the picture. Check service records, capacity, stowage and how the crew would launch the fitted raft before buying a yacht.',
  slug: 'yacht-liferaft-checks-before-purchase',
  pathname: '/yacht-survey-tips/yacht-liferaft-checks-before-purchase',
  category: 'Pre-Purchase Checks · Safety Equipment',
  status: 'Published',
  publicationDate: '1 December 2026',
  publicationDateTime: '2026-12-01',
  modifiedDateTime: '2026-12-01',
  readingTime: '5-minute read',
  timeRequired: 'PT5M',
  standfirst:
    'A service date is only one part of a liferaft check. The crew also needs a suitable raft that can be reached and launched from where it is stowed.',
  image: articleImage,
  imageCaption:
    'Photograph: Life raft on Aranda 20260827.jpg, by VynedJ / Wikimedia Commons, licensed under CC BY 4.0. Cropped and incorporated into the All Yacht Service infographic. The photograph shows a liferaft canister on the Finnish research vessel Aranda. It is illustrative; it does not depict a yacht surveyed by All Yacht Service or establish the pictured liferaft’s service condition. Links to the original and the license are below.',
  socialImageAlt:
    'Yacht liferaft Survey Tip with a canister photo and checks for servicing, capacity, access and launch',
  author: {
    name: 'Aleksandrs Tolkacovs',
    professionalDescription:
      'IIMS-Certified Yacht and Small Craft Marine Surveyor',
  },
  breadcrumbs: [
    {
      label: 'Home',
      href: '/',
    },
    {
      label: 'Yacht Survey Tips',
      href: '/yacht-survey-tips',
    },
    {
      label: 'Yacht Liferaft Checks Before Purchase',
      href: '/yacht-survey-tips/yacht-liferaft-checks-before-purchase',
    },
  ],
  introduction: {
    id: 'liferaft-introduction',
    label: 'Introduction',
    paragraphs: [
      'Seeing a liferaft on a used yacht does not answer whether it is suitable for the intended crew, has been serviced as required, or can be launched from its present stowage. Raise these questions before a pre-purchase survey so the seller can make the equipment and its records available.',
      'This is practical inspection guidance, not a statement that every recreational yacht must carry a particular raft. What is suitable or required depends on the yacht’s flag, how it is operated, its cruising area and the applicable rules. Check the requirements for the individual yacht and its planned use.',
    ],
  },
  sections: [
    {
      id: 'service-status',
      title: 'Identify the Raft and Its Service Status',
      paragraphs: [
        'Ask to see the make, model, serial number, capacity and next recommended service date on the canister or valise label. Compare them with the latest service certificate and any invoice. The certificate should identify the same raft and record the work and date. If the label is obscured, the record is missing or the dates conflict, note exactly what needs clarification.',
        'There is no universal service interval. Follow the actual product’s instructions and any applicable rules. The Royal Yachting Association (RYA) recommends following the manufacturer’s instructions and using an approved service agent. VIKING recommends three years between services for its RescYou range; that is a product-specific recommendation, not a rule for another model.',
        'An exterior label cannot verify what is inside a sealed container. During authorised servicing the raft can be unpacked, inspected and pressure-tested, the emergency pack checked for expired items, and the raft repacked. The survey should distinguish the service history on paper from what was actually observed on board.',
      ],
    },
    {
      id: 'capacity-and-pack',
      title: 'Check Capacity and the Equipment Pack',
      paragraphs: [
        'Compare the stated capacity with the number of people you expect aboard. Identify the raft type and equipment pack too: as the RYA explains, the cruising area affects raft choice, and packs differ. A raft of the right size is not necessarily suitable for the intended voyage.',
        'Ask for the manual or product specification if the label does not identify the model and pack. If the new crew or cruising area differs from the previous owner’s plans, ask a competent supplier to assess suitability. Do not infer the contents of the sealed pack from a faded exterior marking alone.',
      ],
    },
    {
      id: 'stowage-and-access',
      title: 'Look at Stowage and Physical Access',
      paragraphs: [
        'Can the expected crew reach the raft quickly from the cockpit or deck? Look at the visible parts of a canister cradle and its securing straps without disturbing them. A valise needs dry, protected, accessible stowage. Note obstructions, awkward lifts, damaged visible fastenings or a release arrangement that nobody can explain. The RYA points out that raft weight and the crew’s ability to move it matter.',
        'The right arrangement varies with the model and yacht. VIKING’s yacht instructions discuss canister lashings and cradles and dry, accessible valise stowage. Use the instructions for the fitted raft to assess the installation; those examples are not a specification for every raft.',
      ],
    },
    {
      id: 'painter-and-launch',
      title: 'Ask About the Painter and Launch Arrangements',
      paragraphs: [
        'On many liferafts the painter is part of the inflation sequence. For a manually launched raft, the RYA guidance explains why a strong attachment point matters. Do not assume the same attachment arrangement applies to a float-free installation: use the fitted model’s instructions, including any hydrostatic release and weak link where fitted.',
        'Ask the owner or a competent skipper to point out the intended attachment and explain the route the raft would take off the yacht without touching or deploying it. Do not pull the painter, undo lashings, open the container, release the raft or try to activate a hydrostatic release. A wrong action can deploy or damage the equipment. If the arrangement is unclear, record the limitation and arrange specialist review. Brief the crew using the instructions for the fitted model.',
      ],
    },
    {
      id: 'missing-records-or-access',
      title: 'What if Records or Access Are Missing?',
      paragraphs: [
        'Record which label was visible, which documents were supplied, whether the raft could be reached and which parts of the installation remained hidden. Request the missing service certificate, manual or seller’s explanation before completing the purchase. If the raft is overdue or its identity cannot be matched to the records, ask an authorised service station what inspection or servicing is needed.',
        'A clean canister does not prove readiness, and missing paperwork alone does not establish a defect. Both warrant investigation. An independent survey reports accessible observations and states inspection limits; it does not replace authorised liferaft servicing.',
      ],
    },
    {
      id: 'liferaft-faq',
      title: 'Frequently Asked Questions',
      paragraphs: [],
      subsections: [
        {
          id: 'current-service-sticker',
          title: 'Does a Current Service Sticker Prove the Raft Will Work?',
          paragraphs: [
            'No. It records servicing information; it cannot guarantee future operation or show everything inside a sealed container. Compare it with the certificate and the raft’s identity.',
          ],
        },
        {
          id: 'annual-service',
          title: 'Is Every Liferaft Serviced Annually?',
          paragraphs: [
            'No. Intervals vary by model and applicable requirements. Check the actual manufacturer’s instructions and the rules relevant to the yacht.',
          ],
        },
        {
          id: 'opening-the-canister',
          title: 'Should a Buyer Open the Canister to Inspect the Raft?',
          paragraphs: [
            'No. Opening and repacking belong to authorised service. A buyer can inspect labels, records, stowage and accessible installation details.',
          ],
        },
        {
          id: 'sealed-contents',
          title: 'Can a Surveyor Confirm the Sealed Contents?',
          paragraphs: [
            'Not from an exterior inspection. A survey can record the stated pack, documentation and any visible concerns, and recommend authorised servicing or specialist advice when needed.',
          ],
        },
      ],
    },
  ],
  keyPoint: {
    id: 'liferaft-key-point',
    title: 'Surveyor’s Key Point',
    body: 'Treat the liferaft as a system: the raft and its pack, service records, mounting, access, painter and launch route all matter. A useful pre-purchase check distinguishes what was seen, what is documented and what still needs verification.',
  },
  authorBio: {
    id: 'liferaft-author',
    title: 'About the Author',
    paragraphs: [
      'Aleksandrs Tolkacovs is an IIMS-Certified Yacht and Small Craft Marine Surveyor and licensed captain. He has more than 20 years of engineering, quality-assurance and management experience, alongside practical yacht-operation experience.',
    ],
  },
  sources: {
    id: 'liferaft-sources',
    title: 'Sources and Further Reading',
    links: [
      {
        label: 'RYA — Liferaft guidance',
        href: 'https://www.rya.org.uk/water-safety/safety-equipment/liferaft/',
      },
      {
        label: 'VIKING — Servicing your RescYou liferaft',
        href: 'https://www.viking-life.com/industries/yachting/liferafts-yachting/servicing/',
      },
      {
        label: 'VIKING — Liferaft user instructions',
        href: 'https://www.viking-life.com/industries/yachting/liferafts-yachting/liferaft-user-instructions/',
      },
      {
        label: 'VynedJ / Wikimedia Commons — Life raft on Aranda 20260827.jpg',
        href: 'https://commons.wikimedia.org/wiki/File:Life_raft_on_Aranda_20260827.jpg',
      },
      {
        label: 'Creative Commons — CC BY 4.0 license',
        href: 'https://creativecommons.org/licenses/by/4.0/',
      },
      {
        label: 'Pre-Purchase Yacht Survey',
        href: '/pre-purchase-survey',
      },
    ],
  },
  relatedServices: [
    {
      title: 'Pre-Purchase Yacht Survey',
      description:
        'Independent inspection before buying, including accessible safety equipment and its records where agreed.',
      href: '/pre-purchase-survey',
    },
  ],
  relatedArticles: [
    {
      label: 'Documents to Request Before a Yacht Survey',
      href: '/yacht-survey-tips/documents-before-yacht-survey',
    },
    {
      label: 'Planning a Pre-Purchase Yacht Sea Trial',
      href: '/yacht-survey-tips/plan-pre-purchase-yacht-sea-trial',
    },
    {
      label: 'All Yacht Survey Tips',
      href: '/yacht-survey-tips',
    },
  ],
  finalCta: {
    heading: 'Planning to Buy a Yacht in Spain or the Mediterranean?',
    body: 'All Yacht Service provides independent pre-purchase yacht surveys. We can agree access to the safety equipment and its records as part of the survey scope.',
    links: [
      {
        label: 'Request a Pre-Purchase Survey Quote',
        href: '/contact?service=pre-purchase-survey',
      },
      {
        label: 'View Pre-Purchase Yacht Survey',
        href: '/pre-purchase-survey',
      },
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
    title: 'Yacht Liferaft Checks Before Purchase',
    description:
      'A liferaft on board does not automatically establish its readiness. Learn what buyers should check in service records, capacity, stowage and launch arrangements.',
    href: '/yacht-survey-tips/yacht-liferaft-checks-before-purchase',
    category: 'Pre-Purchase Checks · Safety Equipment',
    status: 'Published',
    publicationDate: '1 December 2026',
    publicationDateTime: '2026-12-01',
    readingTime: '5 minutes',
    image: articleImage,
  } satisfies SurveyTipsArticle,
} as const satisfies SurveyTipArticlePageData;
