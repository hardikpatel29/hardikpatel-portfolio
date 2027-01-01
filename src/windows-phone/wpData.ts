export type ClaimTag = 'Fact' | 'Estimate' | 'Hypothesis';

export interface TldrDecision {
  badge: string;
  tone: 'nogo' | 'go' | 'conditional';
  meaning: string;
  tag: ClaimTag;
}

export interface TimelineEntry {
  period: string;
  event: string;
  why: string;
  tag: ClaimTag;
  serious?: boolean;
}

export interface MarketMetricRow {
  metric: string;
  figure: string;
  caveat: string;
  tag: ClaimTag;
}

export interface CompetitorRow {
  platform: string;
  position: string;
  strengths: string;
  implication: string;
  tag: ClaimTag;
}

export interface SegmentRow {
  segment: string;
  needs: string;
  angle: string;
  evidence: string;
}

export interface OptionRow {
  option: string;
  title: string;
  failureRisk: string;
  assessment: string;
  recommended?: boolean;
}

export interface HypothesisCard {
  id: string;
  title: string;
  evidence: string;
  assessment: string;
  verdict: 'Unsupported' | 'Unproven' | 'Weak' | 'Speculative' | 'Possible Niche';
  validate: string;
  tag: ClaimTag;
}

export interface RiskItem {
  risk: string;
  probability: 'Low' | 'Medium' | 'High';
  impact: 'Medium' | 'High' | 'Practical / High';
  probLevel: 1 | 2 | 3;
  impLevel: 2 | 3;
  why: string;
  mitigation: string;
}

export interface ContradictionRow {
  issue: string;
  whatDocsSay: string;
  howToHandle: string;
}

export const WP_META = {
  title: 'The Windows Phone Comeback: Why Reviving It Might Be the Wrong Product Decision',
  label: 'Independent APM proof-of-work, secondary research, December 2026',
  researchQuestion:
    'Should Microsoft revive Windows Phone as a new smartphone operating system in 2026, and if not, where should it invest instead?',
  verdict: 'NO-GO',
  topReasons: [
    {
      title: 'Entrenched duopoly + high loyalty',
      detail: 'Android (~74%) and iOS (~21%) hold >95% global share in Q3 2026, with 96.4% iPhone and 86.4% Android users intending to stay.',
      tag: 'Estimate' as ClaimTag,
    },
    {
      title: 'Missing ecosystem + zero partner commits',
      detail: 'No demonstrated unmet consumer need, no current OEM or carrier commitments, and the historical app/developer death spiral.',
      tag: 'Fact' as ClaimTag,
    },
    {
      title: 'Weak illustrative hardware economics',
      detail: '$7.2B–$10.8B revenue scenarios yield only $360M–$540M gross profit at an assumed 5% gross margin—before $1–2B upfront and operating costs.',
      tag: 'Estimate' as ClaimTag,
    },
  ],
};

export const TLDR_CARDS: TldrDecision[] = [
  {
    badge: 'NO-GO',
    tone: 'nogo',
    meaning: 'Do not restart a mass-market Windows mobile OS or fund a broad consumer phone launch on current evidence.',
    tag: 'Hypothesis',
  },
  {
    badge: 'GO / INVESTIGATE',
    tone: 'go',
    meaning: 'Improve Microsoft experiences across Android and iOS (Windows/phone continuity, Microsoft 365, Teams, Outlook, OneDrive, cloud & AI workflows) where users and apps already exist.',
    tag: 'Hypothesis',
  },
  {
    badge: 'CONDITIONAL EXPLORATION',
    tone: 'conditional',
    meaning: 'Test a narrow enterprise/security opportunity only if actual primary research validates a painful unmet need and a buyer/partner commits.',
    tag: 'Hypothesis',
  },
];

export const SOURCE_DOCS = [
  {
    doc: 'Research Architecture (6 pages)',
    role: 'Research plan',
    contents: 'Six research modules, questions, source strategy, sequencing, evidence standards, limitations and open questions.',
  },
  {
    doc: 'Market & Customer Landscape (6 pages)',
    role: 'Market & strategy analysis',
    contents: '2026 market data, customer segments/JTBDs, five strategic options, risk register, opportunity sizing, MVP/roadmap and go/no-go gates.',
  },
  {
    doc: 'Windows Phone Revival Research (12 pages)',
    role: 'Main evidence & decision',
    contents: 'History, market share, app/developer gap, partner landscape, competition, customer demand gaps, four product hypotheses, financial scenarios, survey/interview guides and NO-GO recommendation.',
  },
];

export const RESEARCH_MODULES = [
  'Historical performance: Windows Phone timeline, Lumia sales, market share, corporate decisions and financial write-offs.',
  'Failure analysis: app availability, developer participation, carrier/retail distribution, technology gaps, leadership and platform execution.',
  'Current market: global and regional smartphone size, OS shares, growth, component costs and customer needs.',
  'Competitive analysis: Android, iOS, HarmonyOS and niche platforms; compare ecosystems, services, hardware partners and differentiation.',
  'Customer research: identify candidate segments, jobs-to-be-done, switching barriers and possible unmet needs; plan surveys/interviews.',
  'Product/economic strategy: define concepts, business models, partnerships, costs, revenue, break-even and validation gates.',
];

export const EVIDENCE_RULES = [
  'Prioritize Microsoft filings and press releases, IDC, Counterpoint, Omdia, OEM statements and reputable reporting.',
  'Separate verified facts from estimates, interpretations and hypotheses. Timestamp market figures and define whether they refer to shipments, sales or installed base.',
  'No access to Microsoft’s internal roadmap, cost structure, customer research or partner negotiations.',
  'Full-year 2026 figures were unavailable as of the research’s stated date (10 December 2026); annual figures include estimates.',
  'Historical post-mortems may be biased; contemporaneous financial reports and announcements are stronger evidence.',
  'Forum/community signals are anecdotal unless supported by formal research.',
];

export const TIMELINE: TimelineEntry[] = [
  { period: 'October 2010', event: 'Windows Phone 7 launched.', why: 'Microsoft restarted its mobile OS strategy.', tag: 'Fact' },
  { period: '29 October 2012', event: 'Windows Phone 8 released; incompatible with WP7 devices.', why: 'Platform transition and continuity concerns.', tag: 'Fact' },
  { period: 'February 2011', event: 'Nokia partnership announced.', why: 'Nokia became the central hardware partner.', tag: 'Fact' },
  { period: '3 September 2013', event: 'Microsoft announced acquisition of Nokia Devices & Services.', why: 'Microsoft moved deeper into phone hardware.', tag: 'Fact' },
  { period: '25 April 2014', event: 'Acquisition completed.', why: 'Lumia became part of Microsoft Mobile.', tag: 'Fact' },
  { period: 'FY2014', event: '5.8M Lumia phones sold.', why: 'Small base before 2015 rise.', tag: 'Fact' },
  { period: 'FY2015', event: '36.8M Lumia phones sold.', why: 'Volume increased but did not create a durable ecosystem.', tag: 'Fact' },
  { period: 'FY2016', event: '13.8M Lumia phones sold.', why: 'Sharp decline after FY2015.', tag: 'Fact' },
  { period: '8 July 2015', event: 'About 7,800 jobs cut; $7.6B Nokia-related impairment.', why: 'Major financial and strategic retreat.', tag: 'Fact', serious: true },
  { period: 'May 2016', event: 'Nokia-branded feature-phone assets sold to HMD Global.', why: 'Microsoft exited mass-market feature phones.', tag: 'Fact' },
  { period: 'October 2017', event: 'Microsoft confirmed no new Windows phones would be developed.', why: 'Platform shifted to maintenance.', tag: 'Fact' },
  { period: '14 January 2020', event: 'Windows 10 Mobile support ended.', why: 'Effective end of the consumer Windows Phone platform.', tag: 'Fact' },
];

export const FAILURE_FACTORS = [
  { title: 'App gap', detail: 'In mid-2014, Windows Phone Store had ~300,000 apps vs. ~1.3M on Android and ~1.2M on iOS.', tag: 'Estimate' as ClaimTag },
  { title: 'Developer economics', detail: 'A 2015 Strategy Analytics report found only ~2% of mobile developers planned to primarily support Windows platforms.', tag: 'Estimate' as ClaimTag },
  { title: 'App abandonment', detail: 'Facebook, Instagram and WhatsApp ended Windows phone support by the end of 2019, according to the research.', tag: 'Fact' as ClaimTag },
  { title: 'Network effects', detail: 'Users prefer platforms with needed apps; developers prioritize platforms with users and revenue. Low adoption discourages developers; low app availability discourages users.', tag: 'Fact' as ClaimTag },
  { title: 'Distribution', detail: 'Nokia/Microsoft was the primary hardware route; smaller OEM attempts did not create scale. No current carrier or OEM commitments exist.', tag: 'Fact' as ClaimTag },
  { title: 'Execution & continuity', detail: 'WP7-to-WP8 incompatibility, strategic changes and the move to maintenance weakened confidence in the platform’s future.', tag: 'Fact' as ClaimTag },
  { title: 'Economics', detail: 'Large investment and limited scale culminated in a $7.6B impairment. Brand recognition alone could not overcome ecosystem and distribution barriers.', tag: 'Fact' as ClaimTag },
];

export const MARKET_NUMBERS: MarketMetricRow[] = [
  { metric: 'Global shipments, 2025', figure: '~1.25B units', caveat: 'Omdia figure quoted in revival research.', tag: 'Estimate' },
  { metric: 'Global shipments, 2026', figure: '~1.1–1.2B; midpoint ~1.15B', caveat: 'Full-year number not available; estimate.', tag: 'Estimate' },
  { metric: 'Alternative 2026 estimate', figure: '~1.09B units; 13.9% YoY decline', caveat: 'Market & Customer Landscape figure; conflicts with ~1.15B midpoint.', tag: 'Estimate' },
  { metric: 'Q3 2026 global OS share', figure: 'Android ~74%; iOS ~21%; HarmonyOS ~5%', caveat: 'As reported in revival research; check denominator/method.', tag: 'Estimate' },
  { metric: 'India OS share, Q3 2026', figure: 'Android ~92%; iOS ~8%', caveat: 'Shows Android dominance in an important emerging market.', tag: 'Estimate' },
  { metric: 'China OS share, Q3 2026', figure: 'HarmonyOS ~22%; Android ~78%', caveat: 'Harmony strength is concentrated in China.', tag: 'Estimate' },
  { metric: 'US OS share, Q3 2026', figure: 'Android ~46%; iOS ~54%', caveat: 'From Market & Customer Landscape.', tag: 'Estimate' },
  { metric: 'Average selling price, 2026', figure: '~$550; up about $100 from 2025', caveat: 'Market document figure; verify definition/date.', tag: 'Estimate' },
  { metric: 'Foldables, 2026', figure: 'Forecast +20%; still below 2% of volume', caveat: 'High growth from a small base.', tag: 'Estimate' },
  { metric: 'iPhone OS loyalty', figure: '96.4% intend to stay', caveat: 'SellCell 2026 survey cited in revival research.', tag: 'Estimate' },
  { metric: 'Android OS loyalty', figure: '86.4% intend to stay', caveat: 'Same survey; switching pool is limited.', tag: 'Estimate' },
  { metric: 'Android share in enterprise devices', figure: '60% in one cited survey', caveat: 'One survey, not a universal global estimate.', tag: 'Estimate' },
];

export const DEMAND_INDICATORS = [
  'Chipset/CPU/GPU and camera were top global priorities in one survey: 35% and 29% respectively.',
  'About 30% of consumers reportedly rank durability in their top three concerns.',
  'Screen cracks and battery failures are cited as major replacement triggers; AI features reportedly influence only about 5% of purchase decisions in the referenced analysis.',
  'One EU survey cited in the market document found 75% preferred device/data protection even if it limited AI assistant access.',
  'About 24% of US adults reportedly used an advanced AI assistant by 2026.',
];

export const COMPETITORS: CompetitorRow[] = [
  { platform: 'Android', position: '~74% global Q3 2026; ~92% India', strengths: 'Millions of apps, many OEMs, broad price range, AOSP base and Google services.', implication: 'Dominant incumbent; serves budget through premium.', tag: 'Estimate' },
  { platform: 'iOS', position: '~21% global Q3 2026; stronger in US/premium', strengths: 'High loyalty, controlled hardware/software, integrated services, security/privacy image.', implication: 'Very high customer retention and strong ecosystem.', tag: 'Estimate' },
  { platform: 'HarmonyOS', position: '~5% global; ~22% China', strengths: 'Huawei backing and strong domestic position.', implication: 'Regional success; not proof of easy global entry.', tag: 'Estimate' },
  { platform: 'KaiOS', position: 'Feature-phone category, not directly comparable', strengths: 'Very low-cost smart feature phones in some emerging markets.', implication: 'Not a direct full-smartphone OS competitor.', tag: 'Fact' },
  { platform: 'Tizen / niche Linux mobile OSes', position: 'No meaningful smartphone scale reported', strengths: 'Narrow device or use-case niches.', implication: 'No evidence of a new mass-market alternative OS breaking through.', tag: 'Fact' },
];

export const SEGMENTS: SegmentRow[] = [
  { segment: 'Value / budget users', needs: 'Affordable reliable phone; battery, basic apps, dual-SIM, durability.', angle: 'Low-cost Windows phone.', evidence: 'Weak: Android covers low-price tiers; profitability doubtful.' },
  { segment: 'Mainstream consumer', needs: 'Camera, performance, battery, reliability and familiar apps.', angle: 'New OS with Microsoft features.', evidence: 'No clear reason to switch.' },
  { segment: 'Premium / enterprise', needs: 'Security, reliability, long support, Microsoft 365/Teams and device management.', angle: 'Secure Microsoft-integrated device/service.', evidence: 'Possible niche, but fleets already use iOS/Android and MDM.' },
  { segment: 'Tech enthusiasts / AI-aware', needs: 'Performance, new features and on-device AI.', angle: 'Copilot/AI-centric phone.', evidence: 'Early-adopter niche; AI interest does not prove OS-switch demand.' },
  { segment: 'Privacy-focused users', needs: 'Data protection, transparency and security.', angle: 'Privacy-first Microsoft device.', evidence: 'iOS and Android forks already address parts of this need.' },
  { segment: 'Mobile professionals', needs: 'Calls, meetings, Office/Teams continuity and cross-device productivity.', angle: 'Deeper PC–phone workflows.', evidence: 'Hypothesis; no primary evidence that this is a top unmet need.' },
];

export const SYNTHESIZED_JTBDS = [
  '“I need a phone that reliably takes photos/videos and lasts a full day on one charge.”',
  '“I replace my phone when it breaks, not simply for new features.”',
  '“I want my phone to integrate seamlessly with my laptop/tablet for work.”',
  '“I will not trust a device that jeopardizes my privacy.”',
];

export const STRATEGIC_OPTIONS: OptionRow[] = [
  { option: 'A', title: 'New Windows-native phone/OS', failureRisk: 'App ecosystem gap and developer death spiral.', assessment: 'Reject. No existing user base or proven unmet need; rebuilding apps and distribution is extremely difficult.' },
  { option: 'B', title: 'Android-based Microsoft phone', failureRisk: 'Weak differentiation and limited traction.', assessment: 'Very high risk. Microsoft apps already run on Android/iOS; a Microsoft skin is not a must-have.' },
  { option: 'C', title: 'Deeper Windows-PC / Android integration', failureRisk: 'Users may not care enough to adopt/use it.', assessment: 'Most plausible direction to investigate. Avoids a new OS and leverages Windows/Azure, but demand needs validation.', recommended: true },
  { option: 'D', title: 'Enterprise/security device', failureRisk: 'Small niche and existing iOS/Android fleet lock-in.', assessment: 'Explore cautiously only if a buyer has a specific unmet need and commits to pilot/purchase.' },
  { option: 'E', title: 'Licensing/partnerships/no new hardware', failureRisk: 'Limited control and potentially limited impact.', assessment: 'Lower investment; extends software reach but does not create a standalone Windows Phone market.' },
];

export const PRODUCT_DIRECTION = [
  'Improve Link to Windows / phone-to-PC continuity.',
  'Make file transfer, shared clipboard, notifications and cross-device workflows reliable and simple.',
  'Deepen Microsoft 365, Teams, Outlook and OneDrive experiences across Android and iOS.',
  'Test whether Copilot/Azure capabilities solve a recurring differentiated workflow—not merely add novelty.',
  'Explore enterprise integration through existing Android/iOS device-management and security models before proposing new hardware.',
];

export const HYPOTHESES: HypothesisCard[] = [
  { id: 'H1', title: 'Strong latent demand exists for a new OS.', evidence: 'No direct evidence. 96.4% iPhone and 86.4% Android users intend to stay.', assessment: 'Unsupported; likely weak for mass market.', verdict: 'Unsupported', validate: 'Neutral survey, concept test and real purchase-intent study in a defined segment.', tag: 'Hypothesis' },
  { id: 'H2', title: 'Microsoft can win profitable enterprise/premium niche.', evidence: 'One survey reports 60% Android corporate devices; past high-end Lumia volumes were insufficient; no buyer commitment.', assessment: 'Possible only as a narrow buyer-led opportunity; unproven.', verdict: 'Possible Niche', validate: 'Interview CIOs/IT admins/procurement; identify costly unmet need; secure paid pilot/LOI/volume commitment.', tag: 'Hypothesis' },
  { id: 'H3', title: 'Developers will support revived Windows ecosystem.', evidence: 'Only ~2% planned primary Windows support in 2015; key apps later ended support.', assessment: 'Historical evidence strongly negative; future unknown.', verdict: 'Unsupported', validate: 'Written commitments from critical app developers; test compatibility and ongoing update economics.', tag: 'Hypothesis' },
  { id: 'H4', title: 'Office/Teams/PC integration can drive phone uptake.', evidence: 'Office/Teams were ported to Android/iOS; no evidence users choose phones for PC integration; Continuum had limited take-up.', assessment: 'Unproven; may be a feature, not a switching reason.', verdict: 'Unproven', validate: 'Observe real workflows; prototype against current workarounds; measure repeat use and task-time improvement.', tag: 'Hypothesis' },
  { id: 'H5', title: '1–3% share makes hardware viable.', evidence: '12M/$600 and 36M/$300 scenarios yield $360M/$540M gross profit at assumed 5%.', assessment: 'Model does not prove profitability.', verdict: 'Weak', validate: 'Full model: BOM, warranty, returns, channel, CAC, marketing, R&D, support, inventory and service attach.', tag: 'Estimate' },
  { id: 'H6', title: 'Alternative OS trend opens a gap.', evidence: 'HarmonyOS grew in China; no broad new OS has grown globally; KaiOS is a different category.', assessment: 'No clear global opening for Windows.', verdict: 'Unsupported', validate: 'Monitor regulation and regional shifts; validate a concrete opening.', tag: 'Hypothesis' },
  { id: 'H7', title: 'Android app compatibility solves the app gap.', evidence: 'Raised as a possible bridge; no turnkey solution or evidence of full-scale viability.', assessment: 'Speculative technical escape hatch.', verdict: 'Speculative', validate: 'Prototype critical apps, Google Play/service dependencies, performance, security and developer economics.', tag: 'Hypothesis' },
  { id: 'H8', title: 'Budget phones can win volume.', evidence: 'Android covers low price points, including sub-$100; Microsoft lacks scale and margins likely thin.', assessment: 'Weak economics and differentiation.', verdict: 'Weak', validate: 'Validate price ceiling, BOM, channel access and willingness to sacrifice app parity.', tag: 'Hypothesis' },
];

export const OTHER_FINANCIAL_ASSUMPTIONS = [
  '1% of a 1.09B market is about 11M phones; at $500 ASP, sales are about $5.5B.',
  'Another illustrative model assumes 5M phones × $500 = $2.5B hardware sales plus $50 per user/year service revenue.',
  'That example mentions R&D of ~$1B+ and marketing of ~$0.5B, but does not fully calculate contribution or break-even.',
  'The revival research cites a phone OS development estimate of ~$40.5M and flagship hardware estimate of ~$26M from a secondary source. These are narrow estimates, not the full cost of a global competitive business.',
  'The assumed upfront investment is roughly $1–2B. Exact R&D, marketing, support, supply-chain and channel costs are unknown.',
];

export const RISKS: RiskItem[] = [
  { risk: 'App ecosystem gap', probability: 'High', impact: 'High', probLevel: 3, impLevel: 3, why: 'Missing key apps blocks adoption.', mitigation: 'Compatibility/developer deals; warn if critical apps are absent.' },
  { risk: 'Demand too low', probability: 'High', impact: 'High', probLevel: 3, impLevel: 3, why: 'No evidence users want to switch.', mitigation: 'Neutral surveys and pilots; kill below predefined threshold.' },
  { risk: 'Competitive response', probability: 'Medium', impact: 'Medium', probLevel: 2, impLevel: 2, why: 'Apple/Google can copy features.', mitigation: 'Differentiate through Microsoft workflows; monitor competitor launches.' },
  { risk: 'Hardware cost/supply', probability: 'Medium', impact: 'Medium', probLevel: 2, impLevel: 2, why: 'Component costs and low scale damage margin.', mitigation: 'OEM/ODM and supply contracts; monitor BOM and memory prices.' },
  { risk: 'Regulation', probability: 'Low', impact: 'Medium', probLevel: 1, impLevel: 2, why: 'Platform rules could change or constrain the opportunity.', mitigation: 'Track DMA and privacy/security compliance.' },
  { risk: 'Brand perception', probability: 'Medium', impact: 'High', probLevel: 2, impLevel: 3, why: 'Users may see Windows Phone as dead.', mitigation: 'Test positioning/trust; watch for negative response.' },
  { risk: 'Execution delays', probability: 'Medium', impact: 'High', probLevel: 2, impLevel: 3, why: 'Long development increases cost and misses windows.', mitigation: 'MVP sprints and stage gates.' },
  { risk: 'Developer support', probability: 'High', impact: 'Practical / High', probLevel: 3, impLevel: 3, why: 'Without apps, users will not adopt.', mitigation: 'Get commitments before hardware investment.' },
  { risk: 'Supply-chain / partner support', probability: 'High', impact: 'High', probLevel: 3, impLevel: 3, why: 'Microsoft no longer has the old phone manufacturing footprint.', mitigation: 'Written partner commitments and credible unit economics.' },
];

export const PROPOSED_GATES = [
  'User demand: kill hardware if fewer than 10% of target users say they would use/buy it as their next phone. Another section suggests <5% interest as a kill signal.',
  'Enterprise interest: require roughly 10–20% of target users or pilot participants to express willingness; actual buyer commitment is stronger than stated interest.',
  'Developer gate: one proposal requires at least 100 major apps to integrate key Microsoft features; another suggests 50% support of targeted enterprise apps.',
  'Prototype gate: one proposal suggests >30% task completion and positive NPS; this needs task-specific definitions and baseline.',
  'Financial gate: do not proceed if break-even requires >50M unit sales while realistic estimate is below 10M.',
  'Operational gate: do not scale with serious hardware, battery, screen or security issues.',
];

export const POSSIBLE_MVPS = [
  'Android handset with deep Microsoft integration: Windows Hello-style login, long software support, Copilot integration and dock-to-PC mode.',
  'Enterprise Android device: Azure/Entra-style enrollment, Teams and enterprise management for a defined corporate/government use case.',
  'Software-only MVP: enhanced Link to Windows app with AI-assisted cross-device workflows.',
];

export const PROPOSED_ROADMAP = [
  { period: 'Q1 2026 (Passed)', work: 'Finalize requirements; clickable prototypes and concept tests.', decision: 'Select problem/feature worth testing.' },
  { period: 'Q2 2026 (Passed)', work: 'Alpha using OEM hardware; closed pilot with ~100 enterprises or power users; developer outreach.', decision: 'Measure usage, satisfaction and partner interest.' },
  { period: 'Q3 2026 (Passed)', work: 'Review pilot; pivot/scale; seek OEM/carrier partner and limited business-channel launch if positive.', decision: 'Scale only if evidence clears gates; otherwise software-only.' },
  { period: 'Q4 2026+ (Current/Passed)', work: 'Expand integration, AI and possible form factors.', decision: 'Iterate from sustained usage/value.' },
];

export const PROPOSED_METRICS = [
  'North-star candidates: monthly active users on a Microsoft-branded mobile platform, or devices enrolled in the Microsoft mobile ecosystem.',
  'Inputs: preview-program sign-ups, Office/Teams usage and developer integrations.',
  'Experiments: landing-page A/B test for a Microsoft Android phone concept; Copilot assistant pilot in an Android app; measure sign-ups and engagement.',
  'Recommended behavior-linked North-star (not yet validated): weekly active users completing a defined cross-device task, supported by task success, repeat use and time saved.',
];

export const CONTRADICTIONS: ContradictionRow[] = [
  { issue: '2026 shipment estimate', whatDocsSay: '~1.09B with 13.9% YoY decline vs ~1.15B midpoint and ~1.2B in scenarios.', howToHandle: 'Do not average or silently choose. Check source/date/metric (shipments vs sales), then use one consistent base case.' },
  { issue: 'Global vs China HarmonyOS', whatDocsSay: '~5% global; ~22% China.', howToHandle: 'Keep distinct; verify OS definition and denominator.' },
  { issue: '5% margin terminology', whatDocsSay: 'Called gross margin in some sections and profit/net margin elsewhere.', howToHandle: 'Call it gross margin only where justified; do not treat gross profit as net profit.' },
  { issue: 'Primary research', whatDocsSay: 'Survey and interview guides exist, but no results.', howToHandle: 'Label as planned research, not completed discovery.' },
  { issue: 'Personas', whatDocsSay: 'Candidate segments listed without primary validation or sizing.', howToHandle: 'Call them hypotheses/candidate segments, not validated personas.' },
  { issue: 'Roadmap dates', whatDocsSay: 'Q1–Q4 2026 plan in a December 2026 document.', howToHandle: 'Treat as illustrative and re-date.' },
  { issue: 'MVP features', whatDocsSay: 'Hello, five-year updates, Copilot, dock-to-PC and enterprise enrollment proposed.', howToHandle: 'Do not claim feasibility, uniqueness or demand has been proven.' },
  { issue: 'Financial model', whatDocsSay: 'Revenue and gross profit scenarios omit many operating costs.', howToHandle: 'Directional scenario math only; not a complete business case.' },
];

export const ASSUMPTIONS_TO_VALIDATE = [
  'Capturing 1–3% of global smartphone share is achievable.',
  '$300–$600 ASP and ~5% margin are realistic for a new entrant.',
  'Users value Windows-PC integration enough to change behavior or buy hardware.',
  'Developer support can be rebuilt, or Android compatibility can bridge the app gap.',
  'R&D, marketing and support can be contained around the assumed $1–2B investment.',
  'OEMs, carriers and distribution partners can be recruited despite Microsoft’s historical exit.',
  'Supply-chain access can be secured without prohibitive capex or unit costs.',
];

export const OVERTURN_EVIDENCE = [
  'A defined segment has a frequent, expensive problem current Android/iOS + Microsoft apps do not solve.',
  'Users repeatedly use a working prototype and show measurable task improvement—not just positive survey responses.',
  'Enterprise buyers commit to paid pilots or purchase volumes.',
  'Critical developers/compatibility partners commit in writing.',
  'OEM/carrier partners provide credible distribution and manufacturing economics.',
  'A full model is positive after BOM, channel, warranty, support, marketing, R&D, inventory and service costs.',
];

export const NEXT_STEPS = [
  'Reconcile shipment estimates and verify market-share definitions against original source dates.',
  'Conduct 8–10 discovery interviews with smartphone users, prioritizing Windows PC and Microsoft 365 users. Ask about recent cross-device tasks and workarounds before pitching a solution.',
  'Rank pains by frequency, severity, current workaround and willingness to try a better solution.',
  'Build a clickable Figma prototype for one workflow—not a full imaginary phone OS.',
  'Test with five target users; record task completion, time, errors, confusion and repeat-use intent.',
  'Publish actual findings, including negative results and what changed because of them.',
];

export const SURVEY_QUESTIONS = [
  'Do you currently use a smartphone? Yes/No. If No, end survey.',
  'Which OS do you use? Android / iOS / Other.',
  'What would motivate you to switch platforms? Lower price, better security, exclusive apps, better PC integration, other.',
  'Do you regularly use Microsoft services (Windows PC, Microsoft 365/Office, Teams, OneDrive)? Yes/No.',
  'For Microsoft-service users: how appealing would native Office/Teams/OneDrive integration be? Likert 1–5.',
  'How important is it that all your favorite apps (banking, social, games) are available? Likert 1–5.',
  'Would you consider buying a phone with an OS other than Android/iOS? Definitely yes / Maybe / Unlikely / Definitely not.',
  'What features would a new smartphone need for you to consider it? Open response or selected options.',
  'How much do you trust Microsoft to deliver a reliable smartphone platform? Likert 1–5.',
  'Age, country/region and primary reason for current phone choice (business/personal).',
];

export const INTERVIEW_PROMPTS = [
  'Tell me about your current smartphone and what you like/dislike.',
  'How did you choose your current phone brand/OS?',
  'Have you heard of Windows Phone or Windows 10 Mobile? What do you know?',
  'If Microsoft offered a new phone with Windows, what might interest you? Probe Office, security, price and exclusive features.',
  'How important are apps and app availability when choosing a phone?',
  'What concerns would you have about switching to a new/lesser-known OS?',
  'If money and app availability were not issues, would you consider another OS? Why?',
  'What do you think Microsoft is good at in devices/software, and does that translate to phones?',
  'Would a lower price or unique productivity feature make you try a Windows phone?',
  'What else should we know about your smartphone preferences or Microsoft devices?',
];

export const GLOSSARY = [
  { term: 'OS', meaning: 'Operating system: core software running the phone, e.g. Android/iOS.' },
  { term: 'ASP', meaning: 'Average selling price per device.' },
  { term: 'TAM', meaning: 'Total addressable market.' },
  { term: 'Market share', meaning: 'A platform’s portion of sales/shipments in a defined market and period.' },
  { term: 'App ecosystem', meaning: 'Apps, developers, tools and services available on a platform.' },
  { term: 'Network effects', meaning: 'A platform becomes more useful as users, developers and partners join.' },
  { term: 'BYOD', meaning: 'Bring Your Own Device: employees use personal phones for work.' },
  { term: 'MDM', meaning: 'Mobile Device Management: tools organizations use to manage and secure phones.' },
  { term: 'OEM / ODM', meaning: 'Original Equipment Manufacturer / Original Design Manufacturer.' },
  { term: 'BOM', meaning: 'Bill of materials: component cost of making a device.' },
  { term: 'Gross margin', meaning: 'Revenue left after cost of goods sold, before operating expenses.' },
  { term: 'JTBD', meaning: 'Jobs-to-be-done: the task/outcome a customer is trying to achieve.' },
  { term: 'MVP', meaning: 'Minimum viable product: smallest testable product for a key assumption.' },
  { term: 'NPS', meaning: 'Net Promoter Score, a customer-recommendation measure.' },
  { term: 'Go/No-Go gate', meaning: 'A decision point to continue, change direction or stop.' },
];

export const SOURCES = [
  { label: 'Microsoft phone hardware restructuring announcement (8 July 2015)', url: 'https://news.microsoft.com/2015/07/08/microsoft-announces-restructuring-of-phone-hardware-business/' },
  { label: 'Microsoft 2016 Annual Report', url: 'https://www.microsoft.com/investor/reports/ar16/' },
  { label: 'Microsoft Nokia Devices & Services acquisition announcement (3 September 2013)', url: 'https://news.microsoft.com/2013/09/03/microsoft-to-acquire-nokias-devices-services-business-license-nokias-patents-and-mapping-services/' },
  { label: 'Counterpoint Research, global smartphone OS share (2026)', url: 'https://www.counterpointresearch.com/global-smartphone-os-share/' },
  { label: 'Omdia, global smartphone market grew in 2025 (January 2026)', url: 'https://omdia.tech.informa.com/pr/2026/jan/global-smartphone-market-grew-2percent-in-2025' },
  { label: 'Strategy Analytics, developer support for Windows 10 (May 2015)', url: 'https://www.strategyanalytics.com/strategy-analytics/news/strategy-analytics-press-releases/strategy-analytics-news/strategy-analytics-2015/05-28-2015--Will-Developers-Declare-Windows-10-Dead-On-Arr' },
  { label: 'Mobile World Live, Windows Phone developer sentiment (June 2015)', url: 'https://www.mobileworldlive.com/featured-content/top-three/strategy-analytics-windows-phone-will-struggle-for-developers/' },
  { label: 'Mobil.se, Windows Phone app count (August 2014)', url: 'https://www.mobil.se/nyheter/nu-finns-over-300-000-appar-for-windows-phone' },
  { label: 'SellCell, Apple loyalty and switching statistics (April 2026)', url: 'https://www.sellcell.com/blog/apple-loyalty-and-switching-stats/' },
  { label: 'Android Authority, custom phone OS development cost estimate (October 2025)', url: 'https://www.androidauthority.com/nothing-custom-os-cost-estimate-3607670/' },
  { label: 'Windows Central / Nielsen data on Windows Phone share and sales', url: 'https://www.windowscentral.com/windows-phone-shipping-record-high-2014-falls-short-expected' },
  { label: 'Microsoft Windows 10 Mobile end-of-support information', url: 'https://docs.microsoft.com/en-us/windows/whats-new/end-of-support' },
  { label: 'PCMag consumer satisfaction index (November 2011)', url: 'https://www.pcmag.com/archive/consumer-satisfaction-index-q4-2011-3005241846' },
  { label: 'Stratix enterprise smartphone OS survey', url: 'https://www.stratixcorp.com/resources/blog/survey-shows-why-android-leads-others-for-businesses' },
];
