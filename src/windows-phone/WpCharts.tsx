import { useState } from 'react';
import { RISKS, type RiskItem } from './wpData';
import { ClaimBadge, useInView } from './WpShared';

function ChartFrame({
  title,
  meta,
  source,
  tag,
  children,
}: {
  title: string;
  meta: string;
  source: string;
  tag: 'Fact' | 'Estimate';
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#211F1F] p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
        <div>
          <h4 className="text-base sm:text-lg font-bold text-[#F5F5F3] tracking-tight">
            {title}
          </h4>
          <p className="text-xs text-[#9A9795] mt-0.5">{meta}</p>
        </div>
        <ClaimBadge tag={tag} />
      </div>
      {children}
      <p className="mt-4 pt-3 border-t border-white/10 text-[11px] text-[#9A9795]">
        Source: {source}
      </p>
    </div>
  );
}

/* 1. Lumia Sales Chart */
export function LumiaSalesChart() {
  const { ref, visible } = useInView();
  const data = [
    { label: 'FY2014', value: 5.8, note: 'Small base' },
    { label: 'FY2015', value: 36.8, note: 'Volume spike' },
    { label: 'FY2016', value: 13.8, note: 'Sharp decline' },
  ];
  const max = 40;

  return (
    <div ref={ref}>
      <ChartFrame
        title="Lumia Phones Sold (FY2014–FY2016)"
        meta="Units: Millions of Lumia phones sold · Period: FY2014–FY2016"
        source="Microsoft 2016 Annual Report / Windows Central & Nielsen (cited in revival research)"
        tag="Fact"
      >
        <div className="grid grid-cols-3 gap-4 items-end h-52 pt-6">
          {data.map((d) => {
            const pct = (d.value / max) * 100;
            return (
              <div key={d.label} className="flex flex-col items-center h-full justify-end">
                <span className="text-sm sm:text-base font-bold text-[#F5F5F3] mb-1.5">
                  {d.value}M
                </span>
                <div className="w-full max-w-[84px] h-36 bg-white/5 rounded-t-xl flex items-end overflow-hidden border border-white/10">
                  <div
                    className={`w-full rounded-t-xl transition-all duration-700 ease-out wp-no-motion ${
                      d.label === 'FY2015' ? 'bg-[#C8F169]' : 'bg-[#F5F5F3]/75'
                    }`}
                    style={{ height: visible ? `${pct}%` : '0%' }}
                  />
                </div>
                <span className="mt-2 text-xs font-bold text-[#F5F5F3]">{d.label}</span>
                <span className="text-[11px] text-[#9A9795]">{d.note}</span>
              </div>
            );
          })}
        </div>
      </ChartFrame>
    </div>
  );
}

/* 2. Mid-2014 App Store Gap */
export function AppGapChart() {
  const { ref, visible } = useInView();
  const data = [
    { name: 'Android', value: 1.3, label: '~1.3M apps', highlight: false },
    { name: 'iOS', value: 1.2, label: '~1.2M apps', highlight: false },
    { name: 'Windows Phone', value: 0.3, label: '~300K apps', highlight: true },
  ];
  const max = 1.4;

  return (
    <div ref={ref}>
      <ChartFrame
        title="App Store Ecosystem Gap (Mid-2014)"
        meta="Units: Approximate number of available apps · Period: Mid-2014"
        source="Mobil.se (August 2014, cited in revival research)"
        tag="Estimate"
      >
        <div className="space-y-4 py-2">
          {data.map((d) => {
            const pct = (d.value / max) * 100;
            return (
              <div key={d.name}>
                <div className="flex justify-between text-xs sm:text-sm mb-1.5">
                  <span className="font-bold text-[#F5F5F3]">{d.name}</span>
                  <span className={d.highlight ? 'font-bold text-[#C8F169]' : 'text-[#9A9795]'}>
                    {d.label}
                  </span>
                </div>
                <div className="h-7 w-full rounded-lg bg-white/5 border border-white/10 overflow-hidden">
                  <div
                    className={`h-full rounded-lg transition-all duration-700 ease-out wp-no-motion ${
                      d.highlight ? 'bg-[#C8F169]' : 'bg-[#F5F5F3]/75'
                    }`}
                    style={{ width: visible ? `${pct}%` : '0%' }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </ChartFrame>
    </div>
  );
}

/* 3. Q3 2026 OS Market Share */
export function OsShareChart() {
  const { ref, visible } = useInView();
  const regions = [
    { region: 'Global', android: 74, ios: 21, harmony: 5 },
    { region: 'India', android: 92, ios: 8, harmony: 0 },
    { region: 'United States', android: 46, ios: 54, harmony: 0 },
    { region: 'China', android: 78, ios: 0, harmony: 22 },
  ];

  return (
    <div ref={ref}>
      <ChartFrame
        title="OS Market Share by Region (Q3 2026)"
        meta="Units: % share · Period: Q3 2026 · Note: Windows OS ~0%"
        source="Counterpoint Research / Market & Customer Landscape (Q3 2026)"
        tag="Estimate"
      >
        <div className="flex flex-wrap gap-4 text-xs mb-4">
          <span className="inline-flex items-center gap-1.5 text-[#F5F5F3]">
            <i className="w-2.5 h-2.5 rounded-sm bg-[#F5F5F3] inline-block" /> Android
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#9A9795]">
            <i className="w-2.5 h-2.5 rounded-sm bg-[#6E6B69] inline-block" /> iOS
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#C8F169]">
            <i className="w-2.5 h-2.5 rounded-sm bg-[#C8F169] inline-block" /> HarmonyOS
          </span>
        </div>

        <div className="space-y-3.5">
          {regions.map((r) => (
            <div key={r.region}>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-bold text-[#F5F5F3]">{r.region}</span>
                <span className="text-[#9A9795]">
                  {r.android > 0 && `Android ${r.android}%`}
                  {r.ios > 0 && ` · iOS ${r.ios}%`}
                  {r.harmony > 0 && ` · Harmony ${r.harmony}%`}
                </span>
              </div>
              <div className="h-6 w-full rounded-lg bg-white/5 overflow-hidden flex border border-white/10">
                <div
                  className="h-full bg-[#F5F5F3] transition-all duration-700 wp-no-motion"
                  style={{ width: visible ? `${r.android}%` : '0%' }}
                  title={`Android ${r.android}%`}
                />
                <div
                  className="h-full bg-[#6E6B69] transition-all duration-700 wp-no-motion"
                  style={{ width: visible ? `${r.ios}%` : '0%' }}
                  title={`iOS ${r.ios}%`}
                />
                <div
                  className="h-full bg-[#C8F169] transition-all duration-700 wp-no-motion"
                  style={{ width: visible ? `${r.harmony}%` : '0%' }}
                  title={`HarmonyOS ${r.harmony}%`}
                />
              </div>
            </div>
          ))}
        </div>
      </ChartFrame>
    </div>
  );
}

/* 4. Loyalty Chart */
export function LoyaltyChart() {
  const { ref, visible } = useInView();
  const rows = [
    { name: 'iPhone (iOS)', value: 96.4, note: 'Only 3.6% open to switching' },
    { name: 'Android', value: 86.4, note: 'Switching pool is limited' },
  ];

  return (
    <div ref={ref}>
      <ChartFrame
        title="Platform Loyalty: Users Intending to Stay (2026)"
        meta="Units: % intending to stay with current OS · Period: 2026"
        source="SellCell 2026 Survey (cited in revival research)"
        tag="Estimate"
      >
        <div className="space-y-5 py-2">
          {rows.map((r) => (
            <div key={r.name}>
              <div className="flex justify-between items-baseline mb-1.5">
                <span className="text-sm font-bold text-[#F5F5F3]">{r.name}</span>
                <span className="text-xl font-bold text-[#C8F169]">{r.value}%</span>
              </div>
              <div className="h-7 w-full rounded-lg bg-white/5 border border-white/10 overflow-hidden">
                <div
                  className="h-full rounded-lg bg-[#C8F169] transition-all duration-700 ease-out wp-no-motion"
                  style={{ width: visible ? `${r.value}%` : '0%' }}
                />
              </div>
              <p className="text-[11px] text-[#9A9795] mt-1">{r.note}</p>
            </div>
          ))}
        </div>
      </ChartFrame>
    </div>
  );
}

/* 5. Revenue vs Gross Profit Chart */
export function EconomicsChart() {
  const { ref, visible } = useInView();
  const scenarios = [
    { name: 'Scenario A (12M × $600)', revB: 7.2, gpB: 0.36, gpLabel: '$360M' },
    { name: 'Scenario B (36M × $300)', revB: 10.8, gpB: 0.54, gpLabel: '$540M' },
  ];
  const max = 12;

  return (
    <div ref={ref}>
      <ChartFrame
        title="Illustrative Revenue vs. 5% Gross Profit (Not Net Profit)"
        meta="Units: USD ($B revenue vs $M gross profit) · Excludes R&D, marketing, support, warranty, channel & returns"
        source="Illustrative scenario math created in supplied research"
        tag="Estimate"
      >
        <div className="space-y-5 py-1">
          {scenarios.map((s) => (
            <div key={s.name} className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-[#F5F5F3]">{s.name}</span>
                <span className="text-[#9A9795]">
                  Revenue <strong className="text-[#F5F5F3]">${s.revB}B</strong> → Gross Profit (5%){' '}
                  <strong className="text-[#C8F169]">{s.gpLabel}</strong>
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="h-5 rounded bg-white/5 overflow-hidden border border-white/10">
                  <div
                    className="h-full bg-[#F5F5F3]/80 transition-all duration-700 wp-no-motion"
                    style={{ width: visible ? `${(s.revB / max) * 100}%` : '0%' }}
                  />
                </div>
                <div className="h-5 rounded bg-white/5 overflow-hidden border border-white/10">
                  <div
                    className="h-full bg-[#C8F169] transition-all duration-700 wp-no-motion"
                    style={{ width: visible ? `${Math.max(3, (s.gpB / max) * 100)}%` : '0%' }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </ChartFrame>
    </div>
  );
}

/* 6. Risk Heatmap */
export function RiskHeatmap() {
  const [selected, setSelected] = useState<RiskItem>(RISKS[0]);

  const cells = [
    { p: 3, i: 2, label: 'High Prob / Med Impact' },
    { p: 3, i: 3, label: 'High Prob / High Impact' },
    { p: 2, i: 2, label: 'Med Prob / Med Impact' },
    { p: 2, i: 3, label: 'Med Prob / High Impact' },
    { p: 1, i: 2, label: 'Low Prob / Med Impact' },
    { p: 1, i: 3, label: 'Low Prob / High Impact' },
  ];

  const probRows = [
    { level: 3 as const, label: 'High Prob.' },
    { level: 2 as const, label: 'Med Prob.' },
    { level: 1 as const, label: 'Low Prob.' },
  ];

  return (
    <ChartFrame
      title="Risk Register Heatmap (Probability × Impact)"
      meta="9 risks from consolidated risk table · Click any risk pill to inspect mitigation"
      source="Market & Customer Landscape / Consolidated Risk Register"
      tag="Estimate"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7 overflow-x-auto">
          <div className="min-w-[340px]">
            <div className="grid grid-cols-3 gap-2 text-[11px] font-bold uppercase tracking-wider text-[#9A9795] mb-2 pl-20">
              <span>Medium Impact</span>
              <span>High Impact</span>
              <span className="text-right">Count</span>
            </div>
            <div className="space-y-2">
              {probRows.map((pr) => {
                const medItems = RISKS.filter((r) => r.probLevel === pr.level && r.impLevel === 2);
                const highItems = RISKS.filter((r) => r.probLevel === pr.level && r.impLevel === 3);
                const rowCount = medItems.length + highItems.length;
                return (
                  <div key={pr.level} className="grid grid-cols-[72px_1fr_1fr_44px] gap-2 items-stretch">
                    <div className="flex items-center text-[11px] font-bold text-[#9A9795]">
                      {pr.label}
                    </div>
                    {[medItems, highItems].map((items, cIdx) => {
                      const isCritical = pr.level === 3 && cIdx === 1;
                      return (
                        <div
                          key={cIdx}
                          className={`rounded-xl border p-2.5 min-h-[78px] flex flex-wrap gap-1.5 content-start ${
                            isCritical
                              ? 'border-[#C8F169]/40 bg-[#C8F169]/10'
                              : 'border-white/10 bg-[#161515]'
                          }`}
                        >
                          {items.length === 0 ? (
                            <span className="text-[11px] text-[#9A9795]/50">—</span>
                          ) : (
                            items.map((item) => (
                              <button
                                key={item.risk}
                                type="button"
                                onClick={() => setSelected(item)}
                                className={`rounded-lg px-2 py-1 text-[11px] font-bold text-left transition-colors ${
                                  selected.risk === item.risk
                                    ? 'bg-[#C8F169] text-[#161515]'
                                    : 'bg-white/10 text-[#F5F5F3] hover:bg-white/20'
                                }`}
                              >
                                {item.risk}
                              </button>
                            ))
                          )}
                        </div>
                      );
                    })}
                    <div className="flex items-center justify-end text-xs font-bold text-[#9A9795]">
                      {rowCount}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          {/* Keep cells array referenced cleanly */}
          <span className="sr-only">{cells.length} risk matrix zones</span>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-white/10 bg-[#161515] p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C8F169]">
              Selected Risk
            </span>
            <span className="text-[11px] text-[#9A9795]">
              {selected.probability} Prob · {selected.impact} Impact
            </span>
          </div>
          <h5 className="text-base font-bold text-[#F5F5F3] mb-2">{selected.risk}</h5>
          <p className="text-xs text-[#C8C4C0] mb-3">
            <strong className="text-[#F5F5F3]">Why it matters:</strong> {selected.why}
          </p>
          <p className="text-xs text-[#9A9795]">
            <strong className="text-[#F5F5F3]">Mitigation / warning:</strong> {selected.mitigation}
          </p>
        </div>
      </div>
    </ChartFrame>
  );
}
