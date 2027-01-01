import { useState } from 'react';
import { RotateCw } from 'lucide-react';
import { HYPOTHESES, type HypothesisCard } from './wpData';
import { ClaimBadge } from './WpShared';

function HypothesisFlipCard({ item }: { item: HypothesisCard }) {
  const [flipped, setFlipped] = useState(false);

  const verdictStyle: Record<HypothesisCard['verdict'], string> = {
    Unsupported: 'border-red-400/35 bg-red-400/10 text-red-300',
    Unproven: 'border-amber-400/35 bg-amber-400/10 text-amber-200',
    Weak: 'border-orange-400/35 bg-orange-400/10 text-orange-200',
    Speculative: 'border-purple-400/35 bg-purple-400/10 text-purple-200',
    'Possible Niche': 'border-[#C8F169]/35 bg-[#C8F169]/10 text-[#C8F169]',
  };

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      className="wp-perspective group relative w-full h-[270px] text-left focus-visible:outline-none"
    >
      <div
        className={`wp-preserve-3d relative w-full h-full transition-transform duration-500 wp-no-motion ${
          flipped ? 'wp-rotate-y-180' : ''
        }`}
      >
        {/* Front */}
        <div className="wp-backface-hidden absolute inset-0 rounded-2xl border border-white/10 bg-[#211F1F] p-5 flex flex-col justify-between group-hover:border-white/25 transition-colors">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-bold tracking-widest text-[#C8F169]">
                {item.id}
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${verdictStyle[item.verdict]}`}
              >
                {item.verdict}
              </span>
            </div>
            <h4 className="text-base font-bold text-[#F5F5F3] leading-snug mb-2">
              {item.title}
            </h4>
            <p className="text-xs text-[#9A9795] leading-relaxed line-clamp-4">
              <strong className="text-[#F5F5F3]/80">Evidence:</strong> {item.evidence}
            </p>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-white/10 text-[11px] text-[#9A9795]">
            <ClaimBadge tag={item.tag} />
            <span className="inline-flex items-center gap-1 font-bold text-[#F5F5F3] group-hover:text-[#C8F169] transition-colors">
              <RotateCw size={12} /> Flip
            </span>
          </div>
        </div>

        {/* Back */}
        <div className="wp-backface-hidden wp-rotate-y-180 absolute inset-0 rounded-2xl border border-[#C8F169]/40 bg-[#1B1A1A] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <span className="text-xs font-bold tracking-widest text-[#C8F169]">
                {item.id} · Assessment
              </span>
              <span className="text-[11px] font-bold text-[#9A9795]">
                {item.verdict}
              </span>
            </div>
            <p className="text-sm font-bold text-[#F5F5F3] mb-3 leading-snug">
              {item.assessment}
            </p>
            <div className="rounded-xl border border-white/10 bg-[#161515] p-3">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#C8F169] mb-1">
                How to validate / falsify
              </p>
              <p className="text-xs text-[#C8C4C0] leading-relaxed">{item.validate}</p>
            </div>
          </div>
          <div className="flex justify-end text-[11px] text-[#9A9795]">
            <span className="inline-flex items-center gap-1 font-bold text-[#C8F169]">
              <RotateCw size={12} /> Flip back
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}

export function HypothesisFlipGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {HYPOTHESES.map((h) => (
        <HypothesisFlipCard key={h.id} item={h} />
      ))}
    </div>
  );
}

export function ScenarioCalculator() {
  const [devicesM, setDevicesM] = useState(12);
  const [asp, setAsp] = useState(600);
  const [marginPct, setMarginPct] = useState(5);

  const revenueB = (devicesM * asp) / 1000;
  const grossProfitM = devicesM * asp * (marginPct / 100);

  const applyPreset = (d: number, a: number) => {
    setDevicesM(d);
    setAsp(a);
    setMarginPct(5);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#211F1F] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#C8F169]">
            Interactive Model
          </span>
          <h4 className="text-lg sm:text-xl font-bold text-[#F5F5F3]">
            Hardware Unit Economics Simulator
          </h4>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => applyPreset(12, 600)}
            className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
              devicesM === 12 && asp === 600 && marginPct === 5
                ? 'border-[#C8F169] bg-[#C8F169] text-[#161515]'
                : 'border-white/15 bg-white/5 text-[#F5F5F3] hover:bg-white/10'
            }`}
          >
            Preset A: 12M × $600 (1%)
          </button>
          <button
            type="button"
            onClick={() => applyPreset(36, 300)}
            className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
              devicesM === 36 && asp === 300 && marginPct === 5
                ? 'border-[#C8F169] bg-[#C8F169] text-[#161515]'
                : 'border-white/15 bg-white/5 text-[#F5F5F3] hover:bg-white/10'
            }`}
          >
            Preset B: 36M × $300 (3%)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        <label className="block rounded-xl border border-white/10 bg-[#161515] p-4">
          <div className="flex justify-between text-xs mb-2">
            <span className="text-[#9A9795]">Devices / year</span>
            <span className="font-bold text-[#F5F5F3]">{devicesM}M units</span>
          </div>
          <input
            type="range"
            min={1}
            max={50}
            step={1}
            value={devicesM}
            onChange={(e) => setDevicesM(Number(e.target.value))}
            className="w-full accent-[#C8F169]"
          />
        </label>

        <label className="block rounded-xl border border-white/10 bg-[#161515] p-4">
          <div className="flex justify-between text-xs mb-2">
            <span className="text-[#9A9795]">Average Selling Price (ASP)</span>
            <span className="font-bold text-[#F5F5F3]">${asp}</span>
          </div>
          <input
            type="range"
            min={150}
            max={900}
            step={25}
            value={asp}
            onChange={(e) => setAsp(Number(e.target.value))}
            className="w-full accent-[#C8F169]"
          />
        </label>

        <label className="block rounded-xl border border-white/10 bg-[#161515] p-4">
          <div className="flex justify-between text-xs mb-2">
            <span className="text-[#9A9795]">Assumed Gross Margin</span>
            <span className="font-bold text-[#C8F169]">{marginPct}%</span>
          </div>
          <input
            type="range"
            min={2}
            max={15}
            step={1}
            value={marginPct}
            onChange={(e) => setMarginPct(Number(e.target.value))}
            className="w-full accent-[#C8F169]"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div className="rounded-xl border border-white/10 bg-[#161515] p-4">
          <p className="text-xs text-[#9A9795]">Annual Hardware Revenue</p>
          <p className="text-3xl font-bold text-[#F5F5F3] mt-1">
            ${revenueB.toFixed(2)}B
          </p>
        </div>
        <div className="rounded-xl border border-[#C8F169]/35 bg-[#C8F169]/10 p-4">
          <p className="text-xs text-[#C8F169]">
            Gross Profit at {marginPct}% (NOT Net Profit)
          </p>
          <p className="text-3xl font-bold text-[#C8F169] mt-1">
            ${grossProfitM >= 1000 ? `${(grossProfitM / 1000).toFixed(2)}B` : `${Math.round(grossProfitM)}M`}
          </p>
        </div>
      </div>

      <p className="text-xs text-[#9A9795] leading-relaxed">
        <strong className="text-[#F5F5F3]">Important caveat:</strong> Gross profit excludes R&amp;D (assumed ~$1–2B upfront), marketing, support, warranty, channel margin, inventory, returns, and overhead. This directional math does not establish a viable break-even path.
      </p>
    </div>
  );
}
