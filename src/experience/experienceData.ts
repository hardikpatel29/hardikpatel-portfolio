export type ExperienceId =
  | 'mindle'
  | 'main-kavi-nahi'
  | 'drdo'
  | 'code-kumbh'
  | 'tedx'
  | 'sports';

export interface ExperienceMetric {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
}

export interface ExperienceNode {
  id: ExperienceId;
  index: string;
  title: string;
  organisation?: string;
  role: string;
  period?: string;
  link?: { label: string; url: string };
  narrative: string;
  highlights: string[];
  metrics: ExperienceMetric[];
  /** Asymmetric desktop grid placement & proportions */
  layoutClass: string;
}

export const EXPERIENCES: ExperienceNode[] = [
  {
    id: 'mindle',
    index: '01',
    title: 'MINDLE',
    role: 'Founder & Product Builder',
    period: '2026 – Present',
    link: { label: 'playmindle.com', url: 'https://playmindle.com' },
    narrative:
      'Took an idea from a blank page to a live daily social-thinking game in 10 days—owning product concept, UX, full-stack build, analytics, deployment, and post-launch iteration.',
    highlights: [
      'Took an idea from concept to a live product in 10 days at playmindle.com.',
      '106 visitors in the first 10 days with 37.7% player conversion.',
      '87.5% gameplay completion rate and 28.9% sharing rate.',
      '42.1% Day-7 retention.',
    ],
    metrics: [
      { value: 10, suffix: ' days', label: 'Idea to live' },
      { value: 106, label: 'Visitors' },
      { value: 37.7, suffix: '%', decimals: 1, label: 'Player conversion' },
      { value: 87.5, suffix: '%', decimals: 1, label: 'Completion rate' },
      { value: 28.9, suffix: '%', decimals: 1, label: 'Sharing rate' },
      { value: 42.1, suffix: '%', decimals: 1, label: 'Day-7 retention' },
    ],
    layoutClass: 'col-span-2 row-span-2 min-h-[260px] sm:min-h-[290px]',
  },
  {
    id: 'main-kavi-nahi',
    index: '02',
    title: 'MAIN KAVI NAHI',
    role: 'Growth & Content Strategist',
    period: '2026 – Present',
    narrative:
      'Treated Hindi/Urdu storytelling as an organic growth loop—testing opening hooks, pacing, and formats against audience retention signals rather than posting blindly.',
    highlights: [
      'Grew an Instagram poetry page from 0 to 2,000 followers in 2 months.',
      'Reduced skip rate from 80% to 15% in 10 days.',
      'Achieved 14L+ monthly views.',
      '94% of views came from non-followers.',
    ],
    metrics: [
      { value: 2000, label: 'Followers in 2 mo' },
      { value: 15, suffix: '%', label: 'Skip rate (from 80%)' },
      { value: 14, suffix: 'L+', label: 'Monthly views' },
      { value: 94, suffix: '%', label: 'Non-follower reach' },
    ],
    layoutClass: 'col-span-2 row-span-1 min-h-[125px] sm:min-h-[140px]',
  },
  {
    id: 'drdo',
    index: '03',
    title: 'DRDO',
    organisation: 'Scientific Analysis Group',
    role: 'AI/ML Research Intern (Team Lead)',
    period: 'June 2026 – July 2026',
    narrative:
      'Led a research team benchmarking three object-detection architectures for aerial threat detection, balancing accuracy and practical trade-offs to deliver ahead of deadline.',
    highlights: [
      'Led a research team evaluating YOLOv8, YOLOv11 and RT-DETR.',
      'Evaluated models across 7,255 images.',
      'YOLOv11: 98.7% mAP50 · YOLOv8: 98.4% · RT-DETR: 96.6%.',
      'Delivered the project one week ahead of schedule.',
    ],
    metrics: [
      { value: 7255, label: 'Images evaluated' },
      { value: 98.7, suffix: '%', decimals: 1, label: 'YOLOv11 mAP50' },
      { value: 98.4, suffix: '%', decimals: 1, label: 'YOLOv8' },
      { value: 96.6, suffix: '%', decimals: 1, label: 'RT-DETR' },
    ],
    layoutClass: 'col-span-2 row-span-1 min-h-[135px] sm:min-h-[145px]',
  },
  {
    id: 'code-kumbh',
    index: '04',
    title: 'CODE KUMBH',
    organisation: 'Jabalpur Engineering College',
    role: 'Hackathon Organiser',
    period: '2026',
    narrative:
      'Scaled a campus hackathon from 5 teams to 40+ teams—owning outreach, sponsorships, judging frameworks, and live event-day operations under single-day time pressure.',
    highlights: [
      'Expanded participation from 5 teams to 40+ teams (~300 participants).',
      'Secured sponsors, including McDonald’s.',
      'Resolved 10+ real-time operational issues without schedule slippage.',
      'Developed problem statement frameworks and evaluation rubrics for 10+ judges.',
    ],
    metrics: [
      { value: 40, suffix: '+', label: 'Teams (from 5)' },
      { value: 300, suffix: '+', label: 'Participants' },
      { value: 10, suffix: '+', label: 'Real-time issues solved' },
      { value: 10, suffix: '+', label: 'Judges on rubric' },
    ],
    layoutClass: 'col-span-1 row-span-1 min-h-[125px] sm:min-h-[140px]',
  },
  {
    id: 'tedx',
    index: '05',
    title: 'TEDx JEC JABALPUR',
    role: 'Content & Management Team Member',
    period: '2025',
    narrative:
      'Worked across content curation and event management—translating speaker ideas into clear narratives and audience engagement material for a sold-out campus edition.',
    highlights: [
      'Contributed to promotional content and audience engagement.',
      'Prepared speaker briefs and summaries.',
      'Helped execute a sold-out event with 200+ attendees.',
      'Created 5+ speaker summaries for social media and print collateral.',
    ],
    metrics: [
      { value: 200, suffix: '+', label: 'Sold-out attendees' },
      { value: 5, suffix: '+', label: 'Speaker summaries' },
    ],
    layoutClass: 'col-span-1 row-span-1 min-h-[125px] sm:min-h-[140px]',
  },
  {
    id: 'sports',
    index: '06',
    title: 'BEYOND THE DESK',
    role: 'National-level Sports Representation',
    narrative:
      'Competed at state and national levels across Roll Ball, Baseball, and Chess—building discipline under pressure, spatial awareness, and team coordination off the screen.',
    highlights: [
      'Bronze Medallist at the National Roll Ball Championship.',
      'Represented Madhya Pradesh at the national level in 2022 and 2023.',
      'Won multiple medals across 8+ state-level tournaments in Roll Ball, Baseball and Chess.',
    ],
    metrics: [
      { value: 2, label: 'National caps (2022, 2023)' },
      { value: 8, suffix: '+', label: 'State tournaments' },
    ],
    layoutClass: 'col-span-2 row-span-1 min-h-[135px] sm:min-h-[145px]',
  },
];

export const SKILLS_GROUPS = [
  {
    category: 'Product',
    items: [
      'Product Discovery',
      'User & Market Research',
      'Competitor Analysis',
      'Opportunity Sizing',
      'Prioritisation',
      'PRD Development',
    ],
  },
  {
    category: 'Technical',
    items: ['SQL', 'Python', 'React'],
  },
];
