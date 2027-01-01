export function AppStoreTumbleweedMeme() {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#161515] p-5 overflow-hidden">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#C8F169]">
          Original Graphic · Ecosystem Gap
        </span>
        <span className="text-xs text-[#9A9795]">Mid-2014</span>
      </div>
      <div className="relative rounded-xl border border-white/10 bg-[#211F1F] p-4 overflow-hidden">
        <div className="flex items-center justify-between text-xs text-[#9A9795] pb-2 border-b border-white/10">
          <span>Generic App Store</span>
          <span>Search: &ldquo;My daily banking &amp; social apps&rdquo;</span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 my-4 opacity-40">
          <div className="h-12 rounded-lg border border-dashed border-white/25 grid place-items-center text-[11px] text-[#9A9795]">
            404 App
          </div>
          <div className="h-12 rounded-lg border border-dashed border-white/25 grid place-items-center text-[11px] text-[#9A9795]">
            Unsupported
          </div>
          <div className="h-12 rounded-lg border border-dashed border-white/25 grid place-items-center text-[11px] text-[#9A9795]">
            Web Wrapper
          </div>
        </div>
        <div className="relative h-10 overflow-hidden border-t border-white/10 pt-2">
          <svg
            viewBox="0 0 36 36"
            className="w-7 h-7 text-[#C8F169] wp-tumbleweed-anim"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <circle cx="18" cy="18" r="14" strokeDasharray="4 3" />
            <path d="M8 14 C16 8, 24 26, 29 14 M10 24 C18 14, 22 10, 26 24" />
          </svg>
        </div>
      </div>
      <p className="mt-3 text-sm font-bold text-[#F5F5F3]">
        &ldquo;Great phone. Where&rsquo;s my app?&rdquo;
      </p>
      <p className="text-xs text-[#9A9795] mt-0.5">
        ~300K apps vs ~1.3M (Android) and ~1.2M (iOS) in mid-2014.
      </p>
    </div>
  );
}

export function ThreeDoorsMeme() {
  const doors = [
    { name: 'Door 1: Android', sub: 'Massive user base', pct: 'Primary target', dim: false },
    { name: 'Door 2: iOS', sub: 'High-spend users', pct: 'Primary target', dim: false },
    { name: 'Door 3: Windows', sub: '2015 dev survey', pct: '~2% primary support', dim: true },
  ];
  return (
    <div className="rounded-2xl border border-white/10 bg-[#161515] p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#C8F169]">
          Original Graphic · Developer Choice
        </span>
        <span className="text-xs text-[#9A9795]">Strategy Analytics, 2015</span>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {doors.map((d) => (
          <div
            key={d.name}
            className={`rounded-xl border p-3 flex flex-col justify-between min-h-[126px] ${
              d.dim
                ? 'border-[#C8F169]/40 bg-[#C8F169]/10'
                : 'border-white/10 bg-[#211F1F]'
            }`}
          >
            <div>
              <div className="w-4 h-6 rounded-sm border border-current opacity-50 mb-2" />
              <p className="text-xs font-bold text-[#F5F5F3]">{d.name}</p>
              <p className="text-[11px] text-[#9A9795] mt-0.5">{d.sub}</p>
            </div>
            <span
              className={`text-[11px] font-bold mt-2 ${
                d.dim ? 'text-[#C8F169]' : 'text-[#F5F5F3]/80'
              }`}
            >
              {d.pct}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm font-bold text-[#F5F5F3]">
        A developer standing before three doors.
      </p>
      <p className="text-xs text-[#9A9795] mt-0.5">
        Only ~2% of mobile developers planned to primarily support Windows platforms in 2015.
      </p>
    </div>
  );
}

export function ShrinkingMarginMeme() {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#161515] p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#C8F169]">
          Original Graphic · Unit Economics
        </span>
        <span className="text-xs text-[#9A9795]">Scenario B</span>
      </div>
      <div className="space-y-3 rounded-xl border border-white/10 bg-[#211F1F] p-4">
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-[#9A9795]">Headline Revenue (36M × $300)</span>
            <span className="font-bold text-[#F5F5F3]">$10.8B</span>
          </div>
          <div className="h-6 rounded bg-[#F5F5F3] w-full" />
        </div>
        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="text-[#9A9795]">Assumed 5% Gross Profit</span>
            <span className="font-bold text-[#C8F169]">$540M</span>
          </div>
          <div className="h-6 rounded bg-white/5 border border-white/10 overflow-hidden">
            <div className="h-full bg-[#C8F169]" style={{ width: '5%' }} />
          </div>
        </div>
        <div className="pt-2 border-t border-white/10 text-[11px] text-[#9A9795]">
          Still NOT deducted: R&amp;D ($1–2B assumed upfront), marketing, warranty, returns, channel margin &amp; support.
        </div>
      </div>
      <p className="mt-3 text-sm font-bold text-[#F5F5F3]">
        &ldquo;$10.8B in revenue sounds lovely. Then you meet the margin.&rdquo;
      </p>
    </div>
  );
}

export function WaitingSurveyMeme() {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#161515] p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#C8F169]">
          Original Graphic · Primary Discovery Status
        </span>
        <span className="rounded-full border border-[#C8F169]/40 bg-[#C8F169]/10 px-2 py-0.5 text-[10px] font-bold text-[#C8F169]">
          PLANNED
        </span>
      </div>
      <div className="rounded-xl border border-white/10 bg-[#211F1F] p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#F5F5F3]">
            10-Question Survey &amp; 10-Prompt Interview Guide
          </span>
          <span className="font-mono text-xs text-[#C8F169]">0 / 100 responses</span>
        </div>
        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full bg-[#C8F169] w-0" />
        </div>
        <p className="text-xs text-[#9A9795]">
          Status: Instruments drafted in source PDFs. Fieldwork not yet executed — zero user responses recorded.
        </p>
      </div>
    </div>
  );
}
