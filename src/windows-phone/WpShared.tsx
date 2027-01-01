import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ClaimTag } from './wpData';

export function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, visible };
}

export function ClaimBadge({ tag }: { tag: ClaimTag }) {
  const styles: Record<ClaimTag, string> = {
    Fact: 'border-white/20 bg-white/10 text-[#F5F5F3]',
    Estimate: 'border-amber-400/30 bg-amber-400/10 text-amber-200',
    Hypothesis: 'border-[#C8F169]/35 bg-[#C8F169]/10 text-[#C8F169]',
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${styles[tag]}`}
    >
      {tag}
    </span>
  );
}

export function DeepDive({
  title,
  subtitle,
  defaultOpen = false,
  children,
}: {
  title: string;
  subtitle?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-2xl border border-white/10 bg-[#1B1A1A] overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-white/[0.03] transition-colors"
      >
        <div>
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C8F169]">
              Deep dive
            </span>
            <span className="text-sm sm:text-base font-bold text-[#F5F5F3]">
              {title}
            </span>
          </div>
          {subtitle && (
            <p className="text-xs text-[#9A9795] mt-0.5">{subtitle}</p>
          )}
        </div>
        <ChevronDown
          size={18}
          className={`shrink-0 text-[#9A9795] transition-transform duration-300 ${
            open ? 'rotate-180 text-[#C8F169]' : ''
          }`}
        />
      </button>
      {open && (
        <div className="border-t border-white/10 px-5 py-5 text-sm text-[#C8C4C0]">
          {children}
        </div>
      )}
    </div>
  );
}

export function SectionHeader({
  index,
  title,
  subtitle,
  tag,
}: {
  index: string;
  title: string;
  subtitle?: string;
  tag?: ClaimTag;
}) {
  return (
    <div className="mb-8">
      <div className="flex flex-wrap items-center gap-2.5 mb-2.5">
        <span className="text-xs font-bold tracking-widest uppercase text-[#C8F169]">
          {index}
        </span>
        {tag && <ClaimBadge tag={tag} />}
      </div>
      <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[0.98] text-[#F5F5F3]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base text-[#9A9795] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
