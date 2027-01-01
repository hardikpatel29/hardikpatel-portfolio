import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ExternalLink, ShieldAlert, X } from 'lucide-react';
import {
  ASSUMPTIONS_TO_VALIDATE,
  COMPETITORS,
  CONTRADICTIONS,
  DEMAND_INDICATORS,
  EVIDENCE_RULES,
  FAILURE_FACTORS,
  GLOSSARY,
  INTERVIEW_PROMPTS,
  MARKET_NUMBERS,
  NEXT_STEPS,
  OTHER_FINANCIAL_ASSUMPTIONS,
  OVERTURN_EVIDENCE,
  POSSIBLE_MVPS,
  PRODUCT_DIRECTION,
  PROPOSED_GATES,
  PROPOSED_METRICS,
  PROPOSED_ROADMAP,
  RESEARCH_MODULES,
  SEGMENTS,
  SOURCE_DOCS,
  SOURCES,
  STRATEGIC_OPTIONS,
  SURVEY_QUESTIONS,
  SYNTHESIZED_JTBDS,
  TIMELINE,
  TLDR_CARDS,
  WP_META,
} from './wpData';
import {
  AppGapChart,
  EconomicsChart,
  LoyaltyChart,
  LumiaSalesChart,
  OsShareChart,
  RiskHeatmap,
} from './WpCharts';
import {
  AppStoreTumbleweedMeme,
  ShrinkingMarginMeme,
  ThreeDoorsMeme,
  WaitingSurveyMeme,
} from './WpMemes';
import { HypothesisFlipGrid, ScenarioCalculator } from './WpInteractive';
import { ClaimBadge, DeepDive, SectionHeader } from './WpShared';

const NAV_SECTIONS = [
  { id: 'wp-hero', label: 'Verdict' },
  { id: 'wp-tldr', label: 'TL;DR' },
  { id: 'wp-method', label: 'Method' },
  { id: 'wp-history', label: 'History' },
  { id: 'wp-failure', label: 'Failure' },
  { id: 'wp-market', label: '2026 Market' },
  { id: 'wp-customers', label: 'Segments' },
  { id: 'wp-options', label: 'Options' },
  { id: 'wp-hypotheses', label: 'H1–H8' },
  { id: 'wp-economics', label: 'Economics' },
  { id: 'wp-risks', label: 'Risks & Plan' },
  { id: 'wp-contradictions', label: 'Checks' },
  { id: 'wp-next', label: 'Next Steps' },
];

export default function WindowsPhoneStudy({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('wp-hero');

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!open || !el) return;

    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0);

      for (let i = NAV_SECTIONS.length - 1; i >= 0; i--) {
        const sec = document.getElementById(NAV_SECTIONS[i].id);
        if (sec && sec.getBoundingClientRect().top <= 140) {
          setActiveId(NAV_SECTIONS[i].id);
          break;
        }
      }
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => el.removeEventListener('scroll', onScroll);
  }, [open]);

  if (!open) return null;

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      ref={scrollRef}
      role="dialog"
      aria-modal="true"
      aria-label={WP_META.title}
      className="wp-shell fixed inset-0 z-50 overflow-y-auto bg-[#0E0D0D] text-[#F5F5F3]"
    >
      {/* Sticky Progress Nav */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0E0D0D]/90 backdrop-blur-md">
        <div className="h-[2px] w-full bg-white/10">
          <div
            className="h-full bg-[#C8F169] transition-[width] duration-150 wp-no-motion"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold text-[#F5F5F3] hover:bg-white/10 transition-colors shrink-0"
          >
            <ArrowLeft size={14} /> Back to Portfolio
          </button>

          <nav
            aria-label="Case study sections"
            className="hidden lg:flex items-center gap-1 overflow-x-auto no-scrollbar"
          >
            {NAV_SECTIONS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => jumpTo(s.id)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors whitespace-nowrap ${
                  activeId === s.id
                    ? 'bg-[#C8F169] text-[#161515]'
                    : 'text-[#9A9795] hover:text-[#F5F5F3]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/15 bg-white/5 text-[#F5F5F3] hover:bg-white/10"
          >
            <X size={15} />
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1120px] px-4 sm:px-6 pb-24">
        {/* 1. HERO */}
        <section id="wp-hero" className="pt-8 sm:pt-12 pb-14 sm:pb-20 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#9A9795]">
              {WP_META.label}
            </span>
            <span className="rounded-full border border-[#C8F169]/35 bg-[#C8F169]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C8F169]">
              No Primary Research Run Yet
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#C8F169] mb-2">
                  The Windows Phone Comeback
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-bold tracking-[-0.025em] leading-[1.08] text-[#F5F5F3]">
                  Why Reviving It Might Be the Wrong Product Decision
                </h1>
              </div>

              <p className="text-sm sm:text-base text-[#9A9795] max-w-xl leading-relaxed">
                <strong className="text-[#F5F5F3]">Research question:</strong>{' '}
                {WP_META.researchQuestion}
              </p>

              <div className="inline-flex flex-wrap items-center gap-4 rounded-2xl border-2 border-[#C8F169] bg-[#C8F169]/10 px-5 py-3.5 shadow-[0_0_40px_rgba(200,241,105,0.1)]">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#C8F169]">
                    Final Verdict
                  </p>
                  <p className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#C8F169] leading-none mt-0.5">
                    {WP_META.verdict}
                  </p>
                </div>
                <div className="h-9 w-px bg-[#C8F169]/30 hidden sm:block" />
                <p className="text-xs text-[#F5F5F3]/85 max-w-[26ch]">
                  For a mass-market Windows smartphone OS on current evidence
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center lg:items-end wp-perspective py-4">
              <div className="relative w-full max-w-[400px]">
                <figure className="wp-levitate-card relative rounded-2xl border border-white/20 bg-[#161515] overflow-hidden shadow-[0_32px_70px_rgba(0,0,0,0.85),0_0_0_1px_rgba(200,241,105,0.22)]">
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.06] to-white/[0.14]"
                    aria-hidden="true"
                  />
                  <img
                    src="./wp-hero.jpg"
                    alt="Windows Phone comeback question: Bring it back or let it rest?"
                    className="w-full h-auto block object-cover"
                  />
                </figure>
                <div
                  className="wp-levitate-shadow mx-auto mt-6 h-5 w-4/5 rounded-full bg-black/80 blur-xl"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {WP_META.topReasons.map((r, idx) => (
              <div
                key={r.title}
                className="rounded-2xl border border-white/10 bg-[#211F1F] p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-xs font-bold text-[#C8F169]">
                      Reason 0{idx + 1}
                    </span>
                    <ClaimBadge tag={r.tag} />
                  </div>
                  <h3 className="text-base font-bold text-[#F5F5F3] mb-1.5">
                    {r.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9A9795] leading-relaxed">
                    {r.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. TL;DR DECISION CARDS */}
        <section id="wp-tldr" className="py-16 sm:py-24 border-b border-white/10">
          <SectionHeader
            index="02 · Executive Summary"
            title="Three Calls in 30 Seconds"
            subtitle="Do not recreate a discontinued product because the brand was once loved. Identify a current customer problem, prove it matters, and choose the smallest solution that can solve it."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TLDR_CARDS.map((c) => {
              const border =
                c.tone === 'nogo'
                  ? 'border-red-400/35 bg-red-400/[0.06]'
                  : c.tone === 'go'
                  ? 'border-[#C8F169]/45 bg-[#C8F169]/[0.07]'
                  : 'border-white/15 bg-[#211F1F]';
              const badgeColor =
                c.tone === 'nogo'
                  ? 'text-red-300'
                  : c.tone === 'go'
                  ? 'text-[#C8F169]'
                  : 'text-[#F5F5F3]';
              return (
                <div key={c.badge} className={`rounded-2xl border p-6 ${border}`}>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`text-sm font-bold tracking-wider uppercase ${badgeColor}`}>
                      {c.badge}
                    </span>
                    <ClaimBadge tag={c.tag} />
                  </div>
                  <p className="text-sm text-[#C8C4C0] leading-relaxed">{c.meaning}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. RESEARCH QUESTION, 6 MODULES & EVIDENCE RULES */}
        <section id="wp-method" className="py-16 sm:py-24 border-b border-white/10">
          <SectionHeader
            index="03 · Scope & Method"
            title="Six Modules & Strict Evidence Rules"
            subtitle="Objective: Assess whether Microsoft should re-enter smartphones with a new Windows-based phone by evaluating historical performance, current market conditions, ecosystems, competition, strategic options and financial feasibility."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {RESEARCH_MODULES.map((m, i) => (
              <div key={m} className="rounded-2xl border border-white/10 bg-[#211F1F] p-5">
                <span className="text-xs font-bold text-[#C8F169]">Module 0{i + 1}</span>
                <p className="mt-2 text-sm text-[#C8C4C0] leading-relaxed">{m}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <DeepDive
              title="Source Document Contributions (3 PDFs)"
              subtitle="Research Architecture (6p) · Market & Customer Landscape (6p) · Windows Phone Revival Research (12p)"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-[#9A9795]">
                      <th className="py-2 pr-4">Document</th>
                      <th className="py-2 pr-4">Role</th>
                      <th className="py-2">Main contents</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SOURCE_DOCS.map((d) => (
                      <tr key={d.doc} className="border-b border-white/5">
                        <td className="py-2.5 pr-4 font-bold text-[#F5F5F3]">{d.doc}</td>
                        <td className="py-2.5 pr-4 text-[#C8F169]">{d.role}</td>
                        <td className="py-2.5 text-[#9A9795]">{d.contents}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-amber-200">
                Important: The Architecture document describes a research plan. Survey and interview questions are proposed instruments—not completed primary research.
              </p>
            </DeepDive>

            <DeepDive title="Evidence Rules & Limitations" subtitle="6 rules governing how facts, estimates, and gaps are separated">
              <ul className="space-y-2 list-disc pl-5 text-xs sm:text-sm text-[#C8C4C0]">
                {EVIDENCE_RULES.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </DeepDive>
          </div>
        </section>

        {/* 4. HISTORY (2010–2020) */}
        <section id="wp-history" className="py-16 sm:py-24 border-b border-white/10">
          <SectionHeader
            index="04 · Historical Evidence (2010–2020)"
            title="A Decade From Launch to Sunset"
            subtitle="Windows Phone peaked at roughly 3–4% global share in late 2012–2013, then collapsed. Even the FY2015 Lumia spike of 36.8M units did not build a durable ecosystem."
            tag="Fact"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 relative pl-6 border-l border-white/15 space-y-5">
              {TIMELINE.map((t) => (
                <div
                  key={t.period}
                  className={`relative rounded-xl border p-4 ${
                    t.serious
                      ? 'border-white/25 bg-[#1B1A1A]'
                      : 'border-white/10 bg-[#211F1F]'
                  }`}
                >
                  <span
                    className={`absolute -left-[29px] top-5 w-2.5 h-2.5 rounded-full border ${
                      t.serious
                        ? 'bg-[#F5F5F3] border-[#F5F5F3]'
                        : 'bg-[#161515] border-[#C8F169]'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-[#C8F169]">{t.period}</span>
                    <ClaimBadge tag={t.tag} />
                  </div>
                  <p className="text-sm font-bold text-[#F5F5F3]">{t.event}</p>
                  <p className="text-xs text-[#9A9795] mt-1">{t.why}</p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-20 space-y-5">
              <LumiaSalesChart />
              <div className="rounded-2xl border border-white/20 bg-[#1B1A1A] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#F5F5F3] mb-1.5">
                  8 July 2015 — Financial &amp; Human Cost
                </p>
                <p className="text-sm text-[#C8C4C0] leading-relaxed">
                  Microsoft announced roughly <strong>7,800 job cuts</strong> and a{' '}
                  <strong>$7.6B Nokia-related impairment</strong>. Brand recognition alone could not overcome ecosystem and distribution barriers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. WHY IT FAILED */}
        <section id="wp-failure" className="py-16 sm:py-24 border-b border-white/10">
          <SectionHeader
            index="05 · Failure Diagnosis"
            title="Great Phone. Where’s My App?"
            subtitle="Seven interacting failure factors documented in the research. Note: the source documents do not quantify how much each factor individually caused the decline—so no blame-splitting pie chart is shown."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {FAILURE_FACTORS.map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/10 bg-[#211F1F] p-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-base font-bold text-[#F5F5F3]">{f.title}</h3>
                  <ClaimBadge tag={f.tag} />
                </div>
                <p className="text-xs sm:text-sm text-[#9A9795] leading-relaxed">{f.detail}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <AppGapChart />
            <AppStoreTumbleweedMeme />
            <ThreeDoorsMeme />
          </div>
        </section>

        {/* 6. 2026 MARKET & COMPETITORS */}
        <section id="wp-market" className="py-16 sm:py-24 border-b border-white/10">
          <SectionHeader
            index="06 · 2026 Market & Competitive Landscape"
            title="95%+ Duopoly & Locked-In Users"
            subtitle="Android and iOS control over 95% of the global smartphone market. HarmonyOS (~22% in China, ~5% globally) is a regional exception backed by Huawei—not proof of easy global entry."
            tag="Estimate"
          />

          {/* Conflicting 2026 Shipments Shown Side by Side */}
          <div className="rounded-2xl border border-amber-400/35 bg-amber-400/[0.06] p-5 sm:p-6 mb-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-200">
                Conflicting 2026 Global Shipment Figures (Shown Side by Side — Not Averaged)
              </span>
              <ClaimBadge tag="Estimate" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl border border-white/10 bg-[#161515] p-4">
                <p className="text-xs text-[#9A9795]">2025 Baseline (Omdia)</p>
                <p className="text-2xl font-bold text-[#F5F5F3] mt-1">~1.25B units</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#161515] p-4">
                <p className="text-xs text-[#9A9795]">Revival Research Estimate</p>
                <p className="text-2xl font-bold text-[#F5F5F3] mt-1">~1.15B midpoint</p>
                <p className="text-[11px] text-[#9A9795] mt-0.5">Range ~1.1–1.2B (full-year unavailable)</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#161515] p-4">
                <p className="text-xs text-[#9A9795]">Market &amp; Customer Landscape</p>
                <p className="text-2xl font-bold text-amber-200 mt-1">~1.09B units</p>
                <p className="text-[11px] text-[#9A9795] mt-0.5">13.9% YoY decline; conflicts with ~1.15B</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
            <OsShareChart />
            <LoyaltyChart />
          </div>

          <div className="space-y-4">
            <DeepDive
              title="All 12 Key Market Numbers & Consumer Demand Indicators"
              subtitle="Includes ASP (~$550), foldables (+20%, <2% share), enterprise Android (60% in one survey), and caveats"
            >
              <div className="overflow-x-auto mb-5">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-[#9A9795]">
                      <th className="py-2 pr-4">Metric</th>
                      <th className="py-2 pr-4">Figure</th>
                      <th className="py-2">Interpretation / Caveat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MARKET_NUMBERS.map((m) => (
                      <tr key={m.metric} className="border-b border-white/5">
                        <td className="py-2 pr-4 font-bold text-[#F5F5F3]">{m.metric}</td>
                        <td className="py-2 pr-4 text-[#C8F169]">{m.figure}</td>
                        <td className="py-2 text-[#9A9795]">{m.caveat}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs font-bold text-[#F5F5F3] mb-2">
                Other consumer demand indicators (from different studies/regions—not a single global survey):
              </p>
              <ul className="space-y-1.5 list-disc pl-5 text-xs text-[#9A9795]">
                {DEMAND_INDICATORS.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </DeepDive>

            <DeepDive title="Competitive Landscape Table (5 Platforms)" subtitle="Android, iOS, HarmonyOS, KaiOS, Tizen/niche Linux">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-[#9A9795]">
                      <th className="py-2 pr-4">Platform</th>
                      <th className="py-2 pr-4">Position</th>
                      <th className="py-2 pr-4">Strengths</th>
                      <th className="py-2">Implication for Microsoft</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPETITORS.map((c) => (
                      <tr key={c.platform} className="border-b border-white/5">
                        <td className="py-2.5 pr-4 font-bold text-[#F5F5F3]">{c.platform}</td>
                        <td className="py-2.5 pr-4 text-[#C8F169]">{c.position}</td>
                        <td className="py-2.5 pr-4 text-[#9A9795]">{c.strengths}</td>
                        <td className="py-2.5 text-[#C8C4C0]">{c.implication}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </DeepDive>
          </div>
        </section>

        {/* 7. CUSTOMER SEGMENTS & JTBDS */}
        <section id="wp-customers" className="py-16 sm:py-24 border-b border-white/10">
          <SectionHeader
            index="07 · Customer Landscape (Unvalidated)"
            title="Candidate Segments & Synthesized JTBDs"
            subtitle="Important: No survey or focus group has been run yet. These six personas are unvalidated candidate segments synthesized from secondary research."
            tag="Hypothesis"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {SEGMENTS.map((s) => (
              <div key={s.segment} className="rounded-2xl border border-white/10 bg-[#211F1F] p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-base font-bold text-[#F5F5F3]">{s.segment}</h3>
                    <span className="rounded-full border border-white/15 px-2 py-0.5 text-[10px] font-bold uppercase text-[#9A9795]">
                      Unvalidated
                    </span>
                  </div>
                  <p className="text-xs text-[#9A9795] mb-2">
                    <strong className="text-[#F5F5F3]">Needs:</strong> {s.needs}
                  </p>
                  <p className="text-xs text-[#9A9795] mb-2">
                    <strong className="text-[#F5F5F3]">Angle:</strong> {s.angle}
                  </p>
                </div>
                <p className="pt-3 border-t border-white/10 text-xs text-[#C8F169]">{s.evidence}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#1B1A1A] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-base font-bold text-[#F5F5F3]">
                Synthesized Jobs-to-be-Done (Secondary Research — Not Verbatim Interviews)
              </h3>
              <ClaimBadge tag="Hypothesis" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SYNTHESIZED_JTBDS.map((j) => (
                <div key={j} className="rounded-xl border border-white/10 bg-[#161515] p-3.5 text-sm text-[#C8C4C0]">
                  {j}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. FIVE STRATEGIC OPTIONS & RECOMMENDED DIRECTION */}
        <section id="wp-options" className="py-16 sm:py-24 border-b border-white/10">
          <SectionHeader
            index="08 · Strategic Alternatives"
            title="Five Options, One Clear Path"
            subtitle="Do not make people switch phones to experience Microsoft better. Make the phones they already own work better with Microsoft."
            tag="Hypothesis"
          />

          <div className="space-y-3 mb-8">
            {STRATEGIC_OPTIONS.map((o) => (
              <div
                key={o.option}
                className={`rounded-2xl border p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center ${
                  o.recommended
                    ? 'border-[#C8F169]/55 bg-[#C8F169]/[0.07]'
                    : 'border-white/10 bg-[#211F1F]'
                }`}
              >
                <div className="md:col-span-4">
                  <span className="text-xs font-bold text-[#C8F169]">Option {o.option}</span>
                  <h3 className="text-base font-bold text-[#F5F5F3]">{o.title}</h3>
                </div>
                <div className="md:col-span-4 text-xs text-[#9A9795]">
                  <strong className="text-[#F5F5F3]">Biggest risk:</strong> {o.failureRisk}
                </div>
                <div className="md:col-span-4 text-xs text-[#C8C4C0]">{o.assessment}</div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#C8F169]/35 bg-[#1B1A1A] p-6">
            <h3 className="text-lg font-bold text-[#C8F169] mb-3">
              Recommended Product Direction (Software &amp; Continuity First)
            </h3>
            <ul className="space-y-2 list-disc pl-5 text-sm text-[#C8C4C0]">
              {PRODUCT_DIRECTION.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 9. HYPOTHESES H1–H8 FLIP CARDS */}
        <section id="wp-hypotheses" className="py-16 sm:py-24 border-b border-white/10">
          <SectionHeader
            index="09 · Hypotheses & Evidence Matrix"
            title="H1 to H8: Flip to Inspect Verdicts"
            subtitle="Overall, no hypothesis validates a mass-market Windows Phone opportunity. Click or tap any card to flip between the evidence and how to test or falsify it."
          />
          <HypothesisFlipGrid />
        </section>

        {/* 10. ECONOMICS & SCENARIO CALCULATOR */}
        <section id="wp-economics" className="py-16 sm:py-24 border-b border-white/10">
          <SectionHeader
            index="10 · Unit Economics & Scenarios"
            title="“$10.8B in Revenue Sounds Lovely. Then You Meet the Margin.”"
            subtitle="All scenarios are illustrative math created in the research—not Microsoft disclosures. Even at 1–3% share, an assumed 5% gross margin leaves thin gross profit before R&D and operating costs."
            tag="Estimate"
          />

          <div className="space-y-6">
            <ScenarioCalculator />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <EconomicsChart />
              <ShrinkingMarginMeme />
            </div>
            <DeepDive
              title="Additional Financial Assumptions & Cost Estimates"
              subtitle="Other illustrative models ($5.5B / $2.5B), narrow OS/hardware build estimates (~$40.5M / ~$26M), and $1–2B upfront"
            >
              <ul className="space-y-2 list-disc pl-5 text-xs sm:text-sm text-[#C8C4C0]">
                {OTHER_FINANCIAL_ASSUMPTIONS.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </DeepDive>
          </div>
        </section>

        {/* 11. RISKS, GATES, MVPS, ROADMAP & METRICS */}
        <section id="wp-risks" className="py-16 sm:py-24 border-b border-white/10">
          <SectionHeader
            index="11 · Risks, Proposed Gates & Roadmap"
            title="What Could Break & How to Gate It"
            subtitle="All gates, MVPs, roadmap quarters, and metrics below are draft proposals—not observed outcomes or executed milestones."
          />

          <div className="mb-6">
            <RiskHeatmap />
          </div>

          <div className="space-y-4">
            <DeepDive title="Proposed Go/No-Go & Kill Gates (Not Observed Results)" subtitle="6 draft thresholds requiring calibration before formal use">
              <ul className="space-y-2 list-disc pl-5 text-xs sm:text-sm text-[#C8C4C0]">
                {PROPOSED_GATES.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </DeepDive>

            <DeepDive
              title="Proposed MVPs, Roadmap & Metrics"
              subtitle="Note: The Q1–Q4 2026 roadmap quarters have already passed as of December 2026 and must be re-dated before use"
            >
              <div className="space-y-5">
                <div>
                  <h4 className="font-bold text-[#F5F5F3] mb-2">Possible MVPs Listed</h4>
                  <ul className="space-y-1.5 list-disc pl-5 text-xs sm:text-sm text-[#9A9795]">
                    {POSSIBLE_MVPS.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-amber-400/30 bg-amber-400/[0.06] p-4">
                  <p className="text-xs font-bold text-amber-200 mb-2">
                    Proposed Roadmap (Illustrative Proposal — 2026 Quarters Have Passed)
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-white/10 text-[#9A9795]">
                          <th className="py-1.5 pr-4">Period</th>
                          <th className="py-1.5 pr-4">Proposed Work</th>
                          <th className="py-1.5">Output / Decision</th>
                        </tr>
                      </thead>
                      <tbody>
                        {PROPOSED_ROADMAP.map((r) => (
                          <tr key={r.period} className="border-b border-white/5">
                            <td className="py-2 pr-4 font-bold text-[#F5F5F3]">{r.period}</td>
                            <td className="py-2 pr-4 text-[#C8C4C0]">{r.work}</td>
                            <td className="py-2 text-[#9A9795]">{r.decision}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-[#F5F5F3] mb-2">Proposed Metrics</h4>
                  <ul className="space-y-1.5 list-disc pl-5 text-xs sm:text-sm text-[#9A9795]">
                    {PROPOSED_METRICS.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </DeepDive>
          </div>
        </section>

        {/* 12. CONTRADICTIONS, ASSUMPTIONS & WHAT WOULD CHANGE MY MIND */}
        <section id="wp-contradictions" className="py-16 sm:py-24 border-b border-white/10">
          <SectionHeader
            index="12 · Quality Checks & Falsifiability"
            title="Contradictions, Weak Assumptions & Reversal Criteria"
            subtitle="Good PM work surfaces where the source numbers disagree and defines upfront what evidence would overturn the recommendation."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
            <div className="rounded-2xl border border-white/10 bg-[#211F1F] p-5">
              <div className="flex items-center gap-2 mb-3">
                <ShieldAlert size={16} className="text-[#C8F169]" />
                <h3 className="text-base font-bold text-[#F5F5F3]">
                  7 Assumptions Explicitly Requiring Validation
                </h3>
              </div>
              <ul className="space-y-2 list-disc pl-5 text-xs sm:text-sm text-[#9A9795]">
                {ASSUMPTIONS_TO_VALIDATE.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#C8F169]/35 bg-[#C8F169]/[0.06] p-5">
              <h3 className="text-base font-bold text-[#C8F169] mb-3">
                What Would Change My Mind (6-Point Evidence Bar)
              </h3>
              <ul className="space-y-2 list-disc pl-5 text-xs sm:text-sm text-[#C8C4C0]">
                {OVERTURN_EVIDENCE.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          </div>

          <DeepDive title="Contradictions & Quality Checks Across the 3 PDFs (8 Issues)" subtitle="Shipments, global vs China HarmonyOS, 5% gross vs net margin, primary research, personas & dates">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-[#9A9795]">
                    <th className="py-2 pr-4">Issue</th>
                    <th className="py-2 pr-4">What the documents say</th>
                    <th className="py-2">How to handle it</th>
                  </tr>
                </thead>
                <tbody>
                  {CONTRADICTIONS.map((c) => (
                    <tr key={c.issue} className="border-b border-white/5">
                      <td className="py-2.5 pr-4 font-bold text-[#F5F5F3]">{c.issue}</td>
                      <td className="py-2.5 pr-4 text-[#9A9795]">{c.whatDocsSay}</td>
                      <td className="py-2.5 text-[#C8F169]">{c.howToHandle}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DeepDive>
        </section>

        {/* 13. NEXT STEPS, PLANNED SURVEY/INTERVIEWS, SOURCES & GLOSSARY */}
        <section id="wp-next" className="py-16 sm:py-24">
          <SectionHeader
            index="13 · Next Steps, Planned Research & Appendix"
            title="What Comes Next (And What Hasn’t Been Run Yet)"
            subtitle="The strongest APM signal is not simply researching a famous product—it is converting ambiguous information into a defensible decision, identifying what is unknown, and designing a test."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8 items-start">
            <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#211F1F] p-5 sm:p-6">
              <h3 className="text-base font-bold text-[#F5F5F3] mb-3">
                6 Concrete Next Steps to Strengthen This Case Study
              </h3>
              <ol className="space-y-2.5 list-decimal pl-5 text-xs sm:text-sm text-[#C8C4C0]">
                {NEXT_STEPS.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ol>
            </div>
            <div className="lg:col-span-5">
              <WaitingSurveyMeme />
            </div>
          </div>

          <div className="space-y-4">
            <DeepDive
              title="PLANNED Research Instruments (10-Question Survey & 10 Interview Prompts)"
              subtitle="Zero responses collected — drafted instruments only, with skip logic"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bold text-[#F5F5F3] mb-2">
                    10-Question Survey Structure (Planned)
                  </h4>
                  <ol className="space-y-1.5 list-decimal pl-5 text-xs text-[#C8C4C0]">
                    {SURVEY_QUESTIONS.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ol>
                  <p className="mt-3 text-[11px] text-[#9A9795]">
                    Skip logic: non-smartphone users exit after Q1; non-Microsoft-service users skip Q5; respondents definitely unwilling to consider another OS may exit after Q7.
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-[#F5F5F3] mb-2">
                    10 Interview Prompts (Planned)
                  </h4>
                  <ol className="space-y-1.5 list-decimal pl-5 text-xs text-[#C8C4C0]">
                    {INTERVIEW_PROMPTS.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </DeepDive>

            <DeepDive title="Source Register (14 Listed References)" subtitle="Listed in the supplied research; check exact URLs and metric dates before external publication">
              <ul className="space-y-2 text-xs">
                {SOURCES.map((s) => (
                  <li key={s.url} className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-2">
                    <span className="text-[#C8C4C0]">{s.label}</span>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#C8F169] hover:underline"
                    >
                      Source <ExternalLink size={11} />
                    </a>
                  </li>
                ))}
              </ul>
            </DeepDive>

            <DeepDive title="Glossary (15 Plain-English Terms)" subtitle="OS, ASP, TAM, Network effects, BYOD, MDM, OEM/ODM, BOM, Gross margin, JTBD, MVP, NPS, Go/No-Go">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {GLOSSARY.map((g) => (
                  <div key={g.term} className="rounded-xl border border-white/10 bg-[#161515] p-3">
                    <p className="text-xs font-bold text-[#C8F169]">{g.term}</p>
                    <p className="text-xs text-[#9A9795] mt-1">{g.meaning}</p>
                  </div>
                ))}
              </div>
            </DeepDive>
          </div>
        </section>
      </main>
    </div>
  );
}
