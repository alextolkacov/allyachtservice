import type { RouteId } from './navigation';

export interface BuyerSurveyGuide {
  title: string;
  description: string;
  heading: string;
  introduction: string;
  home: string;
  hub: string;
  breadcrumb: string;
  breadcrumbLabel: string;
  eyebrow: string;
  by: string;
  imageAlt: string;
  imageCaption: string;
  contents: string;
  sections: readonly {
    title: string;
    paragraphs: readonly string[];
    links?: readonly { route: RouteId; label: string }[];
  }[];
  faqHeading: string;
  faq: readonly { question: string; answer: string }[];
  sourcesHeading: string;
  iimsLabel: string;
  sourceNote: string;
  nextHeading: string;
  nextBody: string;
  quote: string;
  service: string;
}

export const buyerSurveyGuideSectionIds = [
  'purpose',
  'timing',
  'documents',
  'scope',
  'haul-out',
  'sea-trial',
  'report',
  'limitations',
  'cost',
  'arrangements',
] as const;

export const englishBuyerSurveyGuide = {
  title: 'Pre-Purchase Yacht Survey Guide for Buyers | All Yacht Service',
  description:
    'Learn how to plan a pre-purchase yacht survey, what a haul-out and sea trial can reveal, and how to read the report before deciding whether to buy.',
  heading: 'The Complete Guide to a Pre-Purchase Yacht Survey',
  introduction:
    'A yacht survey helps you decide what to do with the yacht in front of you, not what to expect from every boat of that model. Use this guide to prepare the inspection, understand what the surveyor could verify and turn the written report into a practical next step.',
  home: 'Home',
  hub: 'Yacht Survey Tips',
  breadcrumb: 'Pre-Purchase Survey Guide',
  breadcrumbLabel: 'Breadcrumb',
  eyebrow: 'Buyer’s guide',
  by: 'By',
  imageAlt: 'Yacht hull reflected in calm marina water',
  imageCaption:
    'Illustrative marina photograph; it does not depict a survey assignment.',
  contents: 'In this guide',
  sections: [
    {
      title: 'What an independent survey is for',
      paragraphs: [
        'A pre-purchase survey is a technical assessment of an individual yacht, commissioned before a purchase decision. The surveyor records accessible condition, explains relevant evidence and recommends next steps within an agreed scope. It can help you separate an immediate concern from a maintenance job or a question needing specialist investigation.',
        'Tell the surveyor how you plan to use the yacht and which problems would materially affect your decision. A broker’s description, a seller’s maintenance file and the survey answer different questions. The buyer remains responsible for deciding whether the evidence is sufficient to proceed.',
      ],
    },
    {
      title: 'When to arrange it',
      paragraphs: [
        'Once you have identified a particular yacht, check the decision timetable before booking transport, lifting or crew. Confirm with the seller or broker that the surveyor can board, open the relevant accessible compartments and see the available records. Agree who has the keys and who must be present.',
        'Find out what can be done at the berth and what may require a separate yard appointment or trial. Allow time to read the report and discuss unresolved points. Purchase and survey terms vary: ask your own legal adviser how deadlines, permissions and any purchase conditions apply to your agreement.',
      ],
    },
    {
      title: 'What information and documents to request',
      paragraphs: [
        'Start with the make, model, approximate age, length and identifying details. Ask for available manuals, machinery model and service records, maintenance invoices, significant repair history, previous reports and applicable equipment service certificates. Ask what is missing and whether records match the yacht and equipment actually on board.',
        'A record can put an observation in context but does not prove current condition. A technical review also does not verify title, registration, tax status or contractual rights. Have the appropriate adviser handle those separately.',
      ],
      links: [
        {
          route: 'documentsBeforeYachtSurvey',
          label: 'Documents to request before a yacht survey',
        },
      ],
    },
    {
      title: 'What the surveyor may examine',
      paragraphs: [
        'Depending on the yacht and scope, an inspection may cover accessible hull, deck and superstructure, keel and appendages, machinery and propulsion, electrical installations, plumbing, steering and other onboard systems. On a sailing yacht, agreed checks may also cover accessible rigging, sails and deck equipment. Safety equipment is reviewed to the extent agreed and accessible; a visible label cannot establish the contents or condition of sealed gear.',
        'Confirm which equipment can be demonstrated safely, which areas can be reached without dismantling and whether specialist work is needed. A general survey does not automatically include an aloft rig inspection, engine diagnostics, electrical testing beyond scope or opening sealed equipment.',
      ],
      links: [
        {
          route: 'deckMoistureSoftSpots',
          label: 'What deck moisture and soft spots can indicate',
        },
        {
          route: 'standingRiggingWarningSigns',
          label: 'What to ask about standing rigging',
        },
        {
          route: 'yachtLiferaftChecksBeforePurchase',
          label: 'How to assess liferaft records and stowage',
        },
      ],
    },
    {
      title: 'What access ashore can add',
      paragraphs: [
        'A suitable haul-out can expose areas not normally visible afloat, including the underwater hull, keel-to-hull joint, rudder and accessible propulsion components such as a propeller and shaft. It gives the surveyor a better view of what is visible at that time, not proof of the condition of concealed laminate or internal assemblies.',
        'If a lift is agreed, confirm the yard’s suitability for the yacht, access and the time available before relaunch. Check who is arranging and paying for lifting and yard time. If the yacht stays afloat, ask what the report will record as uninspected and whether a further visit is appropriate.',
      ],
      links: [
        {
          route: 'keelToHullJoint',
          label: 'Reading visible signs at the keel-to-hull joint',
        },
        {
          route: 'propellerShaftInspection',
          label: 'What a propeller and shaft inspection can show',
        },
      ],
    },
    {
      title: 'What you can learn from a sea trial',
      paragraphs: [
        'An agreed sea trial can show how selected machinery, steering or other systems behave under the conditions recorded that day. It can add observations about operation, such as a vibration under way, that a berth-side demonstration may not reveal. It is not a prediction of future reliability.',
        'Agree the checks and who will operate the yacht. Weather, traffic, the yacht’s condition and competent crew determine whether it is safe to proceed. If a check cannot be done, the report should distinguish it from a check performed with no concern observed.',
      ],
      links: [
        {
          route: 'planPrePurchaseYachtSeaTrial',
          label: 'Plan the checks, crew and conditions for a sea trial',
        },
      ],
    },
    {
      title: 'How to read the written report',
      paragraphs: [
        'Read the scope and limitations first. Then look for the observation, its location or evidence, the surveyor’s interpretation and the recommended action. A photograph may document where staining was seen without establishing where the water came from. A recommendation for further investigation is not the same as a confirmed fault.',
        'Ask which points need attention before use or purchase, which can go into a maintenance plan, and which remain uncertain until a specialist or a yard can investigate. If cost affects your decision, obtain a separate quote for the work rather than treating a survey recommendation as a repair specification or price.',
      ],
    },
    {
      title: 'What a survey cannot guarantee',
      paragraphs: [
        'An inspection is limited by access, time, information, conditions and non-destructive methods within the agreed scope. Linings, tanks, coatings and installed equipment can conceal defects. Short demonstrations may not reveal intermittent faults; unavailable records may leave previous repairs or service history uncertain.',
        'A report is not a guarantee of seaworthiness, future reliability or suitability for every intended use. An unchecked system is not an implicit pass. If an inaccessible or untested item matters to the purchase, ask what additional access, evidence or separate specialist work would be needed.',
      ],
    },
    {
      title: 'What affects the cost',
      paragraphs: [
        'Length is only one part of the estimate. Yacht type, configuration, complexity and agreed checks affect preparation, inspection and reporting time. Location and travel also matter. Haul-out, a sea trial or specialist support may involve separate arrangements and charges.',
        'Use the calculator for a non-binding estimate. For a quotation, confirm what is included, which third-party costs are separate and whether another visit would be needed. Do not book a lift or commit to a trial on the assumption the estimate includes it.',
      ],
      links: [
        {
          route: 'prePurchaseSurveyCalculator',
          label: 'Estimate the cost of a pre-purchase yacht survey',
        },
      ],
    },
    {
      title: 'How to arrange the inspection',
      paragraphs: [
        'Send the yacht’s make, model, type and length, its exact berth or yard if known, your preferred timing and any priority questions. Explain whether it is afloat or ashore and whether you want a lift or sea trial considered. If access or dates are provisional, say so.',
        'Discuss the agreed scope and any limits with the surveyor before confirming the booking. Confirm with the seller, marina or yard who can grant access, who books and pays for the facilities and when the findings can be discussed.',
      ],
      links: [
        {
          route: 'yachtSurveyorAlicante',
          label:
            'Arranging marina and yard access in Alicante and on the Costa Blanca',
        },
      ],
    },
  ],
  faqHeading: 'Questions before booking',
  faq: [
    {
      question: 'Does a recent survey supplied by the seller replace my own?',
      answer:
        'Not necessarily. Check who commissioned it, when it was done, which areas it covered and what may have changed. Ask your surveyor whether it is useful as background and which questions a new inspection should address.',
    },
    {
      question: 'Can I attend the survey?',
      answer:
        'Ask in advance. Access permissions, the yacht’s condition and the yard’s rules may limit attendance. If attending is not practical, agree when you can discuss observations and unresolved questions with your surveyor.',
    },
    {
      question:
        'Can I commission the survey if a sea trial is not possible that day?',
      answer:
        'Discuss whether a limited inspection would still meet your needs. Agree what will remain untested, what can be done in a later visit, and how those limitations may affect your decision.',
    },
    {
      question: 'Who can advise on a purchase contract after the findings?',
      answer:
        'Your surveyor can explain the technical evidence and limitations. A suitably qualified legal adviser should explain contractual options; neither a finding nor a repair estimate determines those rights.',
    },
  ],
  sourcesHeading: 'Professional reference',
  iimsLabel: 'IIMS Small Craft Code of Practice (English)',
  sourceNote:
    'The public IIMS guidance supports documenting inspection scope and limitations. It is not a statement of legal requirements or a substitute for an individual survey brief.',
  nextHeading: 'Ready to discuss a specific yacht?',
  nextBody:
    'Use the service page to review the professional scope, or send your yacht’s details and location for an individual quotation.',
  quote: 'Request a pre-purchase survey quote',
  service: 'View the pre-purchase survey service',
} as const satisfies BuyerSurveyGuide;
