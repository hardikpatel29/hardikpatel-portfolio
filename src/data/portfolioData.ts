export interface CaseStudySection {
  number: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  placeholderNote?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  headline: string;
  shortDescription: string;
  status?: string;
  externalUrl?: string;
  externalLabel?: string;
  previewMetric: string;
  previewMetricLabel: string;
  previewTags: string[];
  meta: {
    role: string;
    focus: string;
    timeline: string;
    outcome: string;
  };
  sections: CaseStudySection[];
  mediaPlaceholders: {
    label: string;
    caption: string;
  }[];
}

export interface ExperienceItem {
  period: string;
  organization: string;
  role: string;
  description: string;
  tag: string;
}

export interface SkillCategory {
  number: string;
  title: string;
  summary: string;
  skills: string[];
}

export interface PersonalItem {
  id: string;
  label: string;
  title: string;
  note: string;
  layout: 'wide' | 'tall' | 'third';
  hasOrangeAccent?: boolean;
}

/**
 * CONTACT LINKS — Leave as null until Hardik supplies exact verified URLs/email.
 * Never populate fabricated email addresses or profile links.
 */
export const CONTACT_CONFIG = {
  email: null as string | null,
  linkedinUrl: null as string | null,
  githubUrl: null as string | null,
};

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mindle',
    number: '01',
    title: 'MINDLE',
    category: 'PRODUCT THINKING / FOUNDER / EXPERIMENTATION',
    headline: 'FROM AN IDEA TO A LIVE SOCIAL-THINKING EXPERIMENT.',
    shortDescription:
      'Built a daily interactive experience around contrasting questions and how people think differently. Designed the concept, brand identity, landing page and product experience.',
    status: 'LIVE PRODUCT',
    externalUrl: 'https://playmindle.com',
    externalLabel: 'VISIT PLAYMINDLE.COM',
    previewMetric: 'LIVE',
    previewMetricLabel: 'DAILY INTERACTIVE EXPERIMENT',
    previewTags: ['Concept', 'Brand Identity', 'UX', 'Web Product'],
    meta: {
      role: 'Founder / Product Builder',
      focus: 'Product Concept, Design & Execution',
      timeline: '2026 – Present',
      outcome: 'Shipped live at playmindle.com',
    },
    sections: [
      {
        number: '01',
        heading: 'Project Overview',
        paragraphs: [
          'Mindle is a live daily interactive product built around contrasting questions and how people think differently.',
          'The project moves from an early product idea into a publicly accessible web experience at playmindle.com.',
        ],
      },
      {
        number: '02',
        heading: 'Problem or Opportunity',
        paragraphs: [
          'Most casual digital interactions reward fast scrolling rather than reflection or curiosity about how others think.',
          'Mindle explores a simple daily prompt mechanic that invites people to pause, choose, and engage with contrasting perspectives.',
        ],
        placeholderNote:
          'Placeholder: Add specific observations or inspiration moments that led to choosing this exact daily question format.',
      },
      {
        number: '03',
        heading: 'Context and Background',
        paragraphs: [
          'Built independently in 2026 as a hands-on product experimentation exercise — taking an idea end to end across concept definition, branding, interface design, and shipping.',
        ],
      },
      {
        number: '04',
        heading: 'My Role',
        bullets: [
          'Defined the core product concept and daily interaction loop.',
          'Designed the brand identity, visual tone, and landing page.',
          'Shaped the end-to-end product experience and brought it live.',
        ],
      },
      {
        number: '05',
        heading: 'Research and Observations',
        placeholderNote:
          'Placeholder: Add real user observations, informal feedback notes, or early playtest learnings once documented. No interviews or survey numbers are claimed here.',
      },
      {
        number: '06',
        heading: 'Decisions and Reasoning',
        bullets: [
          'Focused on a single daily contrasting-question experience to keep onboarding effortless and reduce decision friction.',
          'Invested in a cohesive brand identity and clean landing page so the concept reads immediately on first visit.',
        ],
        placeholderNote:
          'Placeholder: Add specific trade-offs considered during scoping and visual direction.',
      },
      {
        number: '07',
        heading: 'Execution and Implementation',
        paragraphs: [
          'Designed and launched the live product experience at playmindle.com, covering landing page architecture, visual styling, and interactive question flow.',
        ],
        placeholderNote:
          'Placeholder: Add tech stack details, iteration timeline, and launch checklist notes.',
      },
      {
        number: '08',
        heading: 'Results and Measurable Evidence',
        paragraphs: [
          'Product is live and publicly playable at playmindle.com.',
        ],
        placeholderNote:
          'Placeholder: Add verified analytics (sessions, returning players, completion rates) only once exported from real tracking.',
      },
      {
        number: '09',
        heading: 'Challenges and Lessons',
        placeholderNote:
          'Placeholder: Document the biggest product, design, or distribution challenges encountered and what changed after launch.',
      },
      {
        number: '10',
        heading: 'Screenshots & Supporting Material',
        paragraphs: [
          'Visual slots below are reserved for verified product screenshots, brand explorations, and interaction flows.',
        ],
      },
    ],
    mediaPlaceholders: [
      {
        label: 'SCREENSHOT 01',
        caption: 'Mindle landing page — hero & brand presentation',
      },
      {
        label: 'SCREENSHOT 02',
        caption: 'Daily contrasting question interaction flow',
      },
      {
        label: 'BRAND SHEET',
        caption: 'Typography, identity explorations & tone notes',
      },
      {
        label: 'ARCHITECTURE NOTE',
        caption: 'Simple product loop & roadmap sketches',
      },
    ],
  },
  {
    id: 'main-kavi-nahi',
    number: '02',
    title: 'MAIN KAVI NAHI',
    category: 'GROWTH STRATEGY / CONTENT EXPERIMENTATION / AUDIENCE BEHAVIOUR',
    headline: 'TURNING CONTENT EXPERIMENTS INTO ORGANIC GROWTH.',
    shortDescription:
      'Grew a Hindi/Urdu storytelling page from zero to 2,000 followers in 45 days, with monthly views reaching 1 million. Experimented with content formats, hooks, captions, publishing times and audience responses.',
    previewMetric: '1M',
    previewMetricLabel: 'MONTHLY VIEWS REACHED',
    previewTags: ['0 → 2K in 45 Days', 'Storytelling', 'Hooks', 'Organic Growth'],
    meta: {
      role: 'Organic Growth & Content Creator',
      focus: 'Audience Behaviour & Content Experimentation',
      timeline: '2026 – Present',
      outcome: '0 → 2,000 followers in 45 days · 1M monthly views',
    },
    sections: [
      {
        number: '01',
        heading: 'Project Overview',
        paragraphs: [
          'Main Kavi Nahi is a Hindi/Urdu storytelling page built from scratch as an organic growth and audience behaviour experiment.',
          'Within 45 days, the page grew from zero to 2,000 followers, with monthly views reaching 1 million.',
        ],
      },
      {
        number: '02',
        heading: 'Problem or Opportunity',
        paragraphs: [
          'Short-form storytelling competes for attention in the first seconds. Understanding what makes viewers pause, finish, and share requires treating every post as a structured experiment rather than guessing.',
        ],
      },
      {
        number: '03',
        heading: 'Context and Background',
        paragraphs: [
          'Launched in 2026 with zero existing audience or paid promotion, relying purely on organic content craft and iterative feedback loops.',
        ],
      },
      {
        number: '04',
        heading: 'My Role',
        bullets: [
          'Owned content direction, storytelling formats, and publishing cadence.',
          'Tested opening hooks, captions, and posting times systematically.',
          'Tracked audience responses to guide subsequent content iterations.',
        ],
      },
      {
        number: '05',
        heading: 'Research and Observations',
        placeholderNote:
          'Placeholder: Add specific observations comparing high-performing vs. lower-performing storytelling formats once screenshots are attached.',
      },
      {
        number: '06',
        heading: 'Decisions and Reasoning',
        bullets: [
          'Prioritised experimentation across hooks, captions, and timing rather than locking into a single rigid template early.',
          'Used audience response signals to refine tone and storytelling pacing.',
        ],
      },
      {
        number: '07',
        heading: 'Execution and Implementation',
        paragraphs: [
          'Operated a repeatable publishing loop across Hindi/Urdu storytelling pieces, testing variations across content formats, hooks, captions, and publishing windows.',
        ],
      },
      {
        number: '08',
        heading: 'Results and Measurable Evidence',
        bullets: [
          'Grew from 0 to 2,000 followers in 45 days.',
          'Reached 1 million monthly views organically.',
        ],
        placeholderNote:
          'Placeholder: Attach platform insights screenshots showing follower curve and monthly reach.',
      },
      {
        number: '09',
        heading: 'Challenges and Lessons',
        placeholderNote:
          'Placeholder: Add reflections on consistency, creative fatigue, and what surprised you most about audience behaviour.',
      },
      {
        number: '10',
        heading: 'Screenshots & Supporting Material',
        paragraphs: [
          'Reserved slots for platform analytics screenshots, top-performing posts, and hook comparison notes.',
        ],
      },
    ],
    mediaPlaceholders: [
      {
        label: 'INSIGHTS 01',
        caption: 'Account overview — 0 to 2,000 followers in 45 days',
      },
      {
        label: 'INSIGHTS 02',
        caption: 'Monthly views snapshot (1M reach)',
      },
      {
        label: 'CONTENT SAMPLE',
        caption: 'Representative Hindi/Urdu storytelling formats',
      },
      {
        label: 'EXPERIMENT LOG',
        caption: 'Hooks, captions & publishing-time notes',
      },
    ],
  },
  {
    id: 'drdo-bird-vs-drone',
    number: '03',
    title: 'DRDO BIRD VS DRONE DETECTION',
    category: 'AI/ML RESEARCH / COMPUTER VISION / TECHNICAL EXECUTION',
    headline: 'EVALUATING AI MODELS FOR AERIAL OBJECT DETECTION.',
    shortDescription:
      "Led a research team during an AI/ML internship at DRDO's Scientific Analysis Group. Evaluated YOLOv8, YOLOv11 and RT-DETR on a 7,255-image dataset. YOLOv11 achieved 98.7% mAP50 in the reported evaluation.",
    previewMetric: '98.7%',
    previewMetricLabel: 'YOLOV11 mAP50 (REPORTED)',
    previewTags: ['7,255 Images', 'YOLOv8', 'YOLOv11', 'RT-DETR'],
    meta: {
      role: 'AI/ML Research Intern (Team Lead)',
      focus: 'Computer Vision & Model Benchmarking',
      timeline: 'June 2026 – July 2026',
      outcome: 'YOLOv11: 98.7% mAP50 on 7,255-image dataset',
    },
    sections: [
      {
        number: '01',
        heading: 'Project Overview',
        paragraphs: [
          "During an AI/ML research internship at DRDO's Scientific Analysis Group (SAG), led a research team evaluating object detection models for distinguishing birds from drones in aerial imagery.",
        ],
      },
      {
        number: '02',
        heading: 'Problem or Opportunity',
        paragraphs: [
          'Distinguishing small aerial objects such as birds and drones poses significant challenges for automated visual monitoring systems due to visual similarity, scale variation, and background complexity.',
        ],
      },
      {
        number: '03',
        heading: 'Context and Background',
        paragraphs: [
          'Conducted at DRDO — Scientific Analysis Group (June 2026 – July 2026) using a 7,255-image dataset curated for aerial object detection evaluation.',
        ],
      },
      {
        number: '04',
        heading: 'My Role',
        bullets: [
          'Led a research team across the model evaluation workflow.',
          'Coordinated experiments comparing YOLOv8, YOLOv11, and RT-DETR.',
          'Synthesised reported evaluation metrics to support technical comparison.',
        ],
      },
      {
        number: '05',
        heading: 'Research and Observations',
        bullets: [
          'Benchmarked three distinct detector architectures: YOLOv8, YOLOv11, and RT-DETR.',
          'Evaluated performance on the 7,255-image aerial dataset.',
        ],
        placeholderNote:
          'Placeholder: Add non-classified dataset split notes, class balance observations, and comparative findings for YOLOv8 and RT-DETR.',
      },
      {
        number: '06',
        heading: 'Decisions and Reasoning',
        paragraphs: [
          'Selected YOLOv8, YOLOv11, and RT-DETR to evaluate both established CNN-based YOLO detectors and a transformer-based detection architecture (RT-DETR) within the same evaluation setup.',
        ],
      },
      {
        number: '07',
        heading: 'Execution and Implementation',
        paragraphs: [
          'Structured team coordination and evaluation runs across the three model families against the 7,255-image dataset.',
        ],
        placeholderNote:
          'Placeholder: Add public-safe training parameters, hardware environment, and preprocessing notes if cleared for sharing.',
      },
      {
        number: '08',
        heading: 'Results and Measurable Evidence',
        bullets: [
          'Dataset size: 7,255 images.',
          'Models evaluated: YOLOv8, YOLOv11, and RT-DETR.',
          'YOLOv11 achieved 98.7% mAP50 in the reported evaluation.',
        ],
        placeholderNote:
          'Placeholder: Add comparative metrics table for YOLOv8 and RT-DETR once exact verified figures are supplied.',
      },
      {
        number: '09',
        heading: 'Challenges and Lessons',
        placeholderNote:
          'Placeholder: Add key lessons on leading a technical research team, managing evaluation consistency, and translating ML metrics into practical trade-offs.',
      },
      {
        number: '10',
        heading: 'Screenshots & Supporting Material',
        paragraphs: [
          'Only public-safe, cleared visuals should be placed here (e.g., architecture comparisons, high-level evaluation charts, or certificate).',
        ],
      },
    ],
    mediaPlaceholders: [
      {
        label: 'DIAGRAM 01',
        caption: 'High-level bird vs. drone evaluation pipeline',
      },
      {
        label: 'BENCHMARK CHART',
        caption: 'YOLOv8 vs. YOLOv11 (98.7% mAP50) vs. RT-DETR',
      },
      {
        label: 'DATASET OVERVIEW',
        caption: '7,255-image aerial dataset summary (public-safe)',
      },
      {
        label: 'DOCUMENTATION',
        caption: 'Internship summary / cleared visual reference',
      },
    ],
  },
  {
    id: 'hackathon-execution',
    number: '04',
    title: 'HACKATHON EXECUTION',
    category: 'LEADERSHIP / COMMUNITY GROWTH / STAKEHOLDER MANAGEMENT',
    headline: 'SCALING AN EVENT FROM 5 TEAMS TO 40+.',
    shortDescription:
      'Contributed to growing and executing a college hackathon through participant acquisition, sponsor outreach, coordination and event management. Reached 40+ teams and 300+ participants.',
    previewMetric: '40+',
    previewMetricLabel: 'TEAMS · 300+ PARTICIPANTS',
    previewTags: ['5 → 40+ Teams', 'Sponsors', 'Operations', 'Community'],
    meta: {
      role: 'Organising / Execution Contributor',
      focus: 'Growth, Sponsorship & Operations',
      timeline: 'College Event Cycle',
      outcome: '5 teams → 40+ teams · 300+ participants',
    },
    sections: [
      {
        number: '01',
        heading: 'Project Overview',
        paragraphs: [
          'Contributed to scaling a college hackathon from an early baseline of 5 teams to over 40 participating teams and 300+ participants.',
        ],
      },
      {
        number: '02',
        heading: 'Problem or Opportunity',
        paragraphs: [
          'Turning a small campus hackathon into a high-energy, well-run event requires solving two coupled problems simultaneously: driving credible participant acquisition and coordinating sponsors, logistics, and event-day operations.',
        ],
      },
      {
        number: '03',
        heading: 'Context and Background',
        paragraphs: [
          'Started from a baseline of 5 teams and scaled participation through structured outreach, community engagement, and execution discipline.',
        ],
      },
      {
        number: '04',
        heading: 'My Role',
        bullets: [
          'Participant acquisition and outreach efforts.',
          'Sponsor outreach and stakeholder coordination.',
          'Event planning, team coordination, and on-ground management.',
        ],
      },
      {
        number: '05',
        heading: 'Research and Observations',
        placeholderNote:
          'Placeholder: Add specific observations on which outreach channels or messaging drove the strongest team registrations.',
      },
      {
        number: '06',
        heading: 'Decisions and Reasoning',
        placeholderNote:
          'Placeholder: Document key prioritisation calls around sponsor outreach, scheduling, and participant experience.',
      },
      {
        number: '07',
        heading: 'Execution and Implementation',
        paragraphs: [
          'Coordinated across participants, sponsors, and organising teammates to move from outreach and registrations into smooth live event delivery.',
        ],
      },
      {
        number: '08',
        heading: 'Results and Measurable Evidence',
        bullets: [
          'Scaled participation from 5 teams to 40+ teams.',
          'Reached 300+ total participants.',
        ],
        placeholderNote:
          'Placeholder: Add verified sponsor count or post-event feedback summaries only if available.',
      },
      {
        number: '09',
        heading: 'Challenges and Lessons',
        placeholderNote:
          'Placeholder: Add lessons on stakeholder alignment, last-minute operational pivots, and sustaining team momentum.',
      },
      {
        number: '10',
        heading: 'Screenshots & Supporting Material',
        paragraphs: [
          'Reserved for event photography, sponsor deck excerpts, and behind-the-scenes coordination photos.',
        ],
      },
    ],
    mediaPlaceholders: [
      {
        label: 'PHOTO 01',
        caption: 'Main floor — 300+ participants during the hackathon',
      },
      {
        label: 'PHOTO 02',
        caption: 'Organising team coordination & briefing',
      },
      {
        label: 'COLLATERAL',
        caption: 'Outreach posters or sponsor pitch deck excerpt',
      },
      {
        label: 'TIMELINE',
        caption: 'Run-of-show & milestone execution notes',
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: 'JUNE 2026 – JULY 2026',
    organization: 'DRDO — SCIENTIFIC ANALYSIS GROUP',
    role: 'AI/ML Research Intern',
    description:
      'Worked on computer vision research involving bird-versus-drone classification, model evaluation and research team coordination.',
    tag: 'AI / RESEARCH',
  },
  {
    period: '2026 – PRESENT',
    organization: 'MINDLE',
    role: 'Founder / Product Builder',
    description:
      'Building a live digital product, working across product concept, design, user experience and implementation.',
    tag: 'PRODUCT / FOUNDER',
  },
  {
    period: '2026 – PRESENT',
    organization: 'MAIN KAVI NAHI',
    role: 'Organic Growth & Content',
    description:
      'Built and grew an organic storytelling community through content experimentation and audience analysis.',
    tag: 'GROWTH / CONTENT',
  },
  {
    period: '2025',
    organization: 'TEDX JEC',
    role: 'Management Team',
    description:
      'Contributed to event execution, speaker-related coordination and management of a sold-out event with 200+ attendees.',
    tag: 'LEADERSHIP / EVENTS',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    number: '01',
    title: 'PRODUCT THINKING',
    summary:
      'Moving from ambiguous problems to clear hypotheses, structured priorities, and tangible user experiences.',
    skills: [
      'Product discovery',
      'Problem definition',
      'Prioritisation',
      'Product strategy',
      'User experience',
      'PRD development',
    ],
  },
  {
    number: '02',
    title: 'GROWTH & ANALYTICS',
    summary:
      'Treating content, distribution, and audience behaviour as measurable experiments that compound over time.',
    skills: [
      'SQL',
      'Data analysis',
      'Audience behaviour',
      'Content strategy',
      'Experimentation',
      'Growth metrics',
    ],
  },
  {
    number: '03',
    title: 'AI & TECHNOLOGY',
    summary:
      'Hands-on technical depth to evaluate models realistically, collaborate with engineers, and ship working products.',
    skills: [
      'Python',
      'Machine learning',
      'Computer vision',
      'LLMs',
      'Technical product understanding',
    ],
  },
  {
    number: '04',
    title: 'EXECUTION & LEADERSHIP',
    summary:
      'Coordinating people, timelines, and stakeholders to take ideas off slides and into real-world outcomes.',
    skills: [
      'Team leadership',
      'Stakeholder coordination',
      'Communication',
      'Planning',
      'Execution',
    ],
  },
];

export const PERSONAL_GALLERY: PersonalItem[] = [
  {
    id: 'building',
    label: 'FRAME 01 / PRODUCT BUILDING',
    title: 'PRODUCT-BUILDING MOMENTS',
    note: 'Add a real photo: whiteboard sketches, late-night builds, or Mindle prototypes.',
    layout: 'wide',
    hasOrangeAccent: true,
  },
  {
    id: 'tech',
    label: 'FRAME 02 / EXPERIMENTS',
    title: 'TECHNOLOGY & CREATIVE EXPERIMENTS',
    note: 'Add a real photo: workspace, experiments, or technical explorations.',
    layout: 'tall',
  },
  {
    id: 'storytelling',
    label: 'FRAME 03 / CONTENT',
    title: 'STORYTELLING & CONTENT CREATION',
    note: 'Add a real photo: drafting scripts, notebooks, or Main Kavi Nahi moments.',
    layout: 'third',
  },
  {
    id: 'sports',
    label: 'FRAME 04 / COMPETITIVE',
    title: 'SPORTS & COMPETITIVE EXPERIENCES',
    note: 'Add a real photo: match day, training, or team competition.',
    layout: 'third',
    hasOrangeAccent: true,
  },
  {
    id: 'bts',
    label: 'FRAME 05 / BTS',
    title: 'BEHIND-THE-SCENES WORK',
    note: 'Add a real photo: TEDx JEC backstage, hackathon prep, or team debriefs.',
    layout: 'third',
  },
];
