import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, X } from 'lucide-react';
import { EXPERIENCES, SKILLS_GROUPS, type ExperienceNode } from './experienceData';
import { SilhouetteFigure } from './Silhouettes';
import { CountUpMetric, ExperienceMicroScene } from './ExperienceScenes';

export default function ExperienceExhibition() {
  const [active, setActive] = useState<ExperienceNode | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  // Architectural 3x2 / asymmetric block positions matching the reference installation
  const blockConfigs: Record<
    string,
    {
      wrapClass: string;
      blockClass: string;
      figClass: string;
      invertFig?: boolean;
    }
  > = {
    mindle: {
      wrapClass: 'md:col-start-1 md:col-span-4 md:row-start-1',
      blockClass: 'h-[195px] sm:h-[215px]',
      figClass: 'w-24 sm:w-28 absolute left-2 md:-left-2 bottom-2',
    },
    'main-kavi-nahi': {
      wrapClass: 'md:col-start-5 md:col-span-4 md:row-start-1',
      blockClass: 'h-[195px] sm:h-[215px]',
      figClass: 'w-20 sm:w-24 md:w-28 absolute right-4 top-3 md:-top-14',
      invertFig: true,
    },
    drdo: {
      wrapClass: 'md:col-start-9 md:col-span-4 md:row-start-1',
      blockClass: 'h-[195px] sm:h-[215px] md:rotate-[28deg] md:scale-[0.82]',
      figClass: 'w-20 sm:w-24 md:w-28 absolute left-3 bottom-2 md:-left-4 md:-bottom-10 md:-rotate-[28deg]',
      invertFig: true,
    },
    'code-kumbh': {
      wrapClass: 'md:col-start-5 md:col-span-4 md:row-start-2',
      blockClass: 'h-[195px] sm:h-[215px]',
      figClass: 'w-24 sm:w-28 md:w-32 absolute left-1/2 -translate-x-1/2 top-4 md:-top-12',
      invertFig: true,
    },
    tedx: {
      wrapClass: 'md:col-start-1 md:col-span-4 md:row-start-2',
      blockClass: 'h-[195px] sm:h-[215px]',
      figClass: 'w-20 sm:w-24 md:w-28 absolute left-3 md:-left-8 top-4',
      invertFig: true,
    },
    sports: {
      wrapClass: 'md:col-start-9 md:col-span-4 md:row-start-2',
      blockClass: 'h-[195px] sm:h-[215px]',
      figClass: 'w-24 sm:w-28 md:w-32 absolute right-4 md:right-6 bottom-1',
    },
  };

  return (
    <div
      className="bg-black text-white w-full relative overflow-hidden"
      style={{
        backgroundColor: '#000000',
        color: '#ffffff',
        backgroundImage:
          'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
        backgroundSize: '44px 44px',
      }}
    >
      {/* PART A — ARCHITECTURAL INSTALLATION */}
      <div
        className="w-full px-6 sm:px-10 py-20 sm:py-28"
        style={{ maxWidth: '980px', marginLeft: 'auto', marginRight: 'auto' }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16 sm:mb-24">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/55 mb-2">
              Exhibition · 01 — 06
            </p>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-[-0.035em] leading-[0.96] text-white">
              Experience
            </h2>
          </div>
          <p className="max-w-sm text-xs sm:text-sm text-white/65 leading-relaxed">
            Every silhouette represents something I have built, researched, grown,
            organised or competed in. Click any block or figure.
          </p>
        </div>

        {/* Spaced Architectural Grid with Silhouettes on Edges, Tops & Inside */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-y-16 gap-x-8 md:gap-12 pt-8 pb-6">
          {EXPERIENCES.map((item) => {
            const cfg = blockConfigs[item.id];
            return (
              <div key={item.id} className={`relative ${cfg.wrapClass}`}>
                <motion.button
                  type="button"
                  layoutId={`exp-block-${item.id}`}
                  onClick={() => setActive(item)}
                  whileHover={reduce ? undefined : { scale: 1.03 }}
                  whileTap={reduce ? undefined : { scale: 0.97 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  aria-label={`Explore ${item.title} — ${item.role}`}
                  style={{ backgroundColor: '#ffffff', color: '#000000' }}
                  className={`group relative w-full bg-white text-black text-left p-5 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 ${cfg.blockClass}`}
                >
                  <div className="relative z-10 flex items-center justify-between w-full">
                    <span className="text-[10px] font-bold tracking-[0.18em] text-black/45">
                      {item.index}
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-black/45 group-hover:text-black transition-colors">
                      Inspect ↗
                    </span>
                  </div>

                  {/* Animated Silhouette (can stand on top/edge or inside) */}
                  <div className={cfg.figClass} aria-hidden="true">
                    <SilhouetteFigure id={item.id} invert={cfg.invertFig} />
                  </div>

                  <div className="relative z-10 w-full mt-auto text-right">
                    <h3 className="text-sm sm:text-base font-bold tracking-[-0.02em] leading-tight text-black">
                      {item.title}
                    </h3>
                    <p className="text-[10px] uppercase tracking-[0.08em] text-black/60 mt-0.5">
                      {item.role}
                    </p>
                  </div>
                </motion.button>
              </div>
            );
          })}
        </div>
      </div>

      {/* CLICK-TO-DISCOVER EXPANDED WHITE EXHIBITION CANVAS */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="exp-active-title"
          >
            <motion.article
              layoutId={`exp-block-${active.id}`}
              onClick={(e) => e.stopPropagation()}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ backgroundColor: '#ffffff', color: '#000000' }}
              className="relative w-full max-w-[920px] max-h-[92vh] overflow-y-auto bg-white text-black p-6 sm:p-10 my-auto"
            >
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-black/15">
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black/70 hover:text-black transition-colors"
                >
                  <ArrowLeft size={14} /> Back to Exhibition
                </button>
                <span className="text-[11px] font-bold tracking-[0.18em] text-black/45">
                  {active.index} / 06
                </span>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  aria-label="Close experience detail"
                  className="w-8 h-8 border border-black/20 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors"
                >
                  <X size={15} />
                </button>
              </div>

              <div className="mt-6">
                <ExperienceMicroScene id={active.id} />
              </div>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14, duration: 0.4 }}
                className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-5">
                  {active.period && (
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-black/55 mb-2">
                      {active.period}
                    </p>
                  )}
                  <h3
                    id="exp-active-title"
                    className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[0.98] text-black"
                  >
                    {active.title}
                  </h3>
                  {active.organisation && (
                    <p className="text-sm font-bold text-black/75 mt-1.5">
                      {active.organisation}
                    </p>
                  )}
                  <p className="text-xs uppercase tracking-[0.12em] text-black/60 mt-1">
                    {active.role}
                  </p>

                  {active.link && (
                    <a
                      href={active.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-4 border border-black px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-black hover:bg-black hover:text-white transition-colors"
                    >
                      {active.link.label} <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <p className="text-base text-black/85 leading-relaxed">
                    {active.narrative}
                  </p>
                  <ul className="space-y-2 border-t border-black/15 pt-4">
                    {active.highlights.map((h) => (
                      <li
                        key={h}
                        className="relative pl-4 text-sm text-black/75 leading-relaxed"
                      >
                        <span
                          className="absolute left-0 top-[0.65em] w-2 h-[1px] bg-black"
                          aria-hidden="true"
                        />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {active.metrics.map((m) => (
                  <CountUpMetric key={m.label} metric={m} />
                ))}
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PART B — SEPARATE SKILLS SECTION */}
      <div className="border-t border-white/15 bg-black">
        <div
          className="px-6 sm:px-10 py-16 sm:py-20"
          style={{ maxWidth: '980px', marginLeft: 'auto', marginRight: 'auto' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/50 mb-3">
                Capabilities
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[0.98] text-white">
                What I bring to the table.
              </h2>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-10">
              {SKILLS_GROUPS.map((group) => (
                <div key={group.category} className="border-t border-white/25 pt-5">
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white/55 mb-4">
                    {group.category}
                  </h3>
                  <ul className="space-y-2.5">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="text-lg sm:text-xl font-medium tracking-[-0.015em] text-white"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
