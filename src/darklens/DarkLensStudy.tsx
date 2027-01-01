import { useEffect } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import {
  DARKLENS_META,
  DETECTOR_ENGINES,
  PENDING_ROADMAP,
  PM_TRADEOFFS,
} from './darklensData';

export default function DarkLensStudy({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={DARKLENS_META.title}
      className="wp-shell fixed inset-0 z-50 overflow-y-auto bg-[#0E0D0D] text-[#F5F5F3]"
    >
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0E0D0D]/90 backdrop-blur-md">
        <div className="mx-auto max-w-[1040px] px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-bold text-[#F5F5F3] hover:bg-white/10 transition-colors"
          >
            <ArrowLeft size={14} /> Back to Portfolio
          </button>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#C8F169] hidden sm:inline">
            {DARKLENS_META.badge}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close DarkLens case study"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/15 bg-white/5 text-[#F5F5F3] hover:bg-white/10"
          >
            <X size={15} />
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1040px] px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        {/* HERO */}
        <section className="border-b border-white/10 pb-10">
          <span className="inline-block rounded-full border border-[#C8F169]/35 bg-[#C8F169]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#C8F169] mb-4">
            {DARKLENS_META.badge}
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[0.96] text-[#F5F5F3]">
            {DARKLENS_META.title}
          </h1>
          <p className="mt-2 text-lg sm:text-xl font-medium text-[#C8F169]">
            {DARKLENS_META.subtitle}
          </p>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#9A9795] leading-relaxed">
            {DARKLENS_META.oneLiner}
          </p>

          <div className="mt-7 grid grid-cols-2 sm:grid-cols-5 gap-3">
            {DARKLENS_META.stack.map((s) => (
              <div
                key={s.name}
                className="rounded-xl border border-white/10 bg-[#211F1F] p-3.5"
              >
                <p className="text-sm font-bold text-[#F5F5F3]">{s.name}</p>
                <p className="text-[11px] text-[#9A9795] mt-0.5">{s.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3 DETECTION ENGINES */}
        <section className="border-b border-white/10 pb-10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#F5F5F3] mb-5">
            Three Independent Detectors
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {DETECTOR_ENGINES.map((eng) => (
              <div
                key={eng.id}
                className="rounded-2xl border border-white/10 bg-[#211F1F] p-5"
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs font-bold text-[#C8F169]">
                    {eng.id}
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] font-bold text-[#F5F5F3]">
                    {eng.badge}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#F5F5F3] mb-2">
                  {eng.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#9A9795] leading-relaxed">
                  {eng.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-[#C8F169]/30 bg-[#C8F169]/[0.06] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-[#F5F5F3]">
              <strong className="text-[#C8F169]">Trust Score (0–100):</strong>{' '}
              <code>max(0, 100 − Σ(severity_weight × confidence))</code> across JSON, HTML, CSV, and PDF reports.
            </p>
            <span className="text-[11px] font-mono text-[#9A9795] shrink-0">
              LOW 5 · MED 12 · HIGH 20 · CRIT 30
            </span>
          </div>
        </section>

        {/* KEY PM TRADE-OFFS */}
        <section className="border-b border-white/10 pb-10">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#F5F5F3] mb-5">
            Key Product &amp; Technical Trade-offs
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PM_TRADEOFFS.map((t) => (
              <div
                key={t.decision}
                className="rounded-xl border border-white/10 bg-[#211F1F] p-5"
              >
                <p className="text-sm font-bold text-[#C8F169] mb-1.5">
                  {t.decision}
                </p>
                <p className="text-xs sm:text-sm text-[#C8C4C0] leading-relaxed">
                  {t.why}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* STATUS & NEXT STEPS */}
        <section>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#F5F5F3] mb-2">
            Current Status &amp; Next Steps
          </h2>
          <p className="text-xs sm:text-sm text-[#9A9795] mb-5">
            Core pipeline (Rule Engine, DistilBERT NLP, FastAPI, Docker, Noisy-OR Fusion) is built with 17 passing unit &amp; integration tests. Remaining work:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PENDING_ROADMAP.map((p, idx) => (
              <div
                key={p}
                className="rounded-xl border border-white/10 bg-[#1B1A1A] p-4 flex items-start gap-3"
              >
                <span className="text-xs font-bold text-[#C8F169] mt-0.5">
                  0{idx + 1}
                </span>
                <p className="text-xs sm:text-sm text-[#C8C4C0]">{p}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
