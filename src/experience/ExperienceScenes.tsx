import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { ExperienceId, ExperienceMetric } from './experienceData';
import { SilhouetteFigure } from './Silhouettes';

export function CountUpMetric({ metric }: { metric: ExperienceMetric }) {
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(() => (reduce ? metric.value : 0));

  useEffect(() => {
    if (reduce) {
      setDisplay(metric.value);
      return;
    }
    let raf = 0;
    const duration = 850;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(metric.value * eased);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [metric.value, reduce]);

  const formatted = metric.decimals
    ? display.toFixed(metric.decimals)
    : Math.round(display).toLocaleString();

  return (
    <div className="border-t border-black/15 pt-3">
      <div className="text-2xl sm:text-3xl font-bold tracking-tight text-black">
        {metric.prefix ?? ''}
        {formatted}
        {metric.suffix ?? ''}
      </div>
      <div className="text-[11px] uppercase tracking-wider text-black/60 mt-0.5">
        {metric.label}
      </div>
    </div>
  );
}

export function ExperienceMicroScene({ id }: { id: ExperienceId }) {
  const reduce = useReducedMotion();

  switch (id) {
    case 'mindle':
      return (
        <div className="relative h-56 sm:h-64 w-full border border-black/15 bg-black/[0.02] p-5 flex items-center justify-between overflow-hidden">
          <motion.div
            initial={reduce ? false : { x: -24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="w-36 sm:w-44 text-black shrink-0"
          >
            <SilhouetteFigure id="mindle" />
          </motion.div>
          <div className="flex flex-col items-end gap-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-black/50">
              Daily Thinking Loop
            </span>
            <div className="grid grid-cols-5 gap-2">
              {Array.from({ length: 10 }).map((_, idx) => (
                <motion.span
                  key={idx}
                  initial={reduce ? false : { scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: idx < 7 ? 1 : 0.35 }}
                  transition={{ delay: 0.22 + idx * 0.05, duration: 0.3 }}
                  className="w-3 h-3 rounded-full bg-black block"
                />
              ))}
            </div>
            <span className="text-[11px] font-medium text-black/70">
              106 visitors → 42.1% D7 retention
            </span>
          </div>
        </div>
      );

    case 'main-kavi-nahi':
      return (
        <div className="relative h-56 sm:h-64 w-full border border-black/15 bg-black/[0.02] p-5 flex items-end justify-between overflow-hidden">
          <motion.div
            initial={reduce ? false : { y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-32 sm:w-40 text-black shrink-0"
          >
            <SilhouetteFigure id="main-kavi-nahi" />
          </motion.div>
          <div className="flex flex-col items-end gap-3 pb-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-black/50">
              Audience Reach (94% Non-Followers)
            </span>
            <div className="flex items-end gap-2">
              {[18, 22, 26, 20, 28, 24, 30, 22].map((h, idx) => (
                <motion.div
                  key={idx}
                  initial={reduce ? false : { scaleY: 0, opacity: 0 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  transition={{ delay: 0.2 + idx * 0.06, duration: 0.35 }}
                  style={{ height: `${h * 2}px`, transformOrigin: 'bottom' }}
                  className="w-2.5 bg-black/85 rounded-t-full"
                />
              ))}
            </div>
            <span className="text-[11px] font-medium text-black/70">
              Skip rate: 80% → 15%
            </span>
          </div>
        </div>
      );

    case 'drdo': {
      const models = [
        { name: 'YOLOv11', score: '98.7% mAP50', pct: 98.7 },
        { name: 'YOLOv8', score: '98.4%', pct: 98.4 },
        { name: 'RT-DETR', score: '96.6%', pct: 96.6 },
      ];
      return (
        <div className="relative h-56 sm:h-64 w-full border border-black/15 bg-black/[0.02] p-5 flex items-center justify-between gap-4 overflow-hidden">
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            className="w-28 sm:w-36 text-black shrink-0"
          >
            <SilhouetteFigure id="drdo" />
          </motion.div>
          <div className="flex-1 max-w-xs space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-widest text-black/50 block">
              7,255-Image Benchmark
            </span>
            {models.map((m, idx) => (
              <div key={m.name}>
                <div className="flex justify-between text-[11px] font-bold text-black mb-1">
                  <span>{m.name}</span>
                  <span>{m.score}</span>
                </div>
                <div className="h-2 bg-black/10 overflow-hidden">
                  <motion.div
                    initial={reduce ? false : { width: 0 }}
                    animate={{ width: `${m.pct}%` }}
                    transition={{ delay: 0.25 + idx * 0.14, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full bg-black"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'code-kumbh':
      return (
        <div className="relative h-56 sm:h-64 w-full border border-black/15 bg-black/[0.02] p-5 flex items-center justify-between gap-4 overflow-hidden">
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
            className="w-36 sm:w-44 text-black shrink-0"
          >
            <SilhouetteFigure id="code-kumbh" />
          </motion.div>
          <div className="flex flex-col items-end gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-black/50">
              5 Teams → 40+ Teams
            </span>
            <div className="grid grid-cols-8 gap-1.5">
              {Array.from({ length: 24 }).map((_, idx) => (
                <motion.span
                  key={idx}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: idx < 5 ? 1 : 0.78, y: 0 }}
                  transition={{ delay: idx < 5 ? 0.1 : 0.25 + (idx - 5) * 0.025, duration: 0.25 }}
                  className="w-2.5 h-4 bg-black rounded-t-sm block"
                />
              ))}
            </div>
            <span className="text-[11px] font-medium text-black/70">
              ~300 participants · Zero slippage
            </span>
          </div>
        </div>
      );

    case 'tedx':
      return (
        <div className="relative h-56 sm:h-64 w-full border border-black/15 bg-black/[0.02] p-5 flex items-end justify-between gap-4 overflow-hidden">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-36 sm:w-44 text-black shrink-0"
          >
            <SilhouetteFigure id="tedx" />
          </motion.div>
          <div className="flex flex-col items-end gap-2.5 pb-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-black/50">
              Sold-Out Auditorium (200+)
            </span>
            <div className="space-y-1.5">
              {[6, 7, 8].map((count, rowIdx) => (
                <div key={rowIdx} className="flex justify-end gap-1.5">
                  {Array.from({ length: count }).map((_, cIdx) => (
                    <motion.span
                      key={cIdx}
                      initial={reduce ? false : { scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 0.4 + rowIdx * 0.25 }}
                      transition={{ delay: 0.2 + rowIdx * 0.12 + cIdx * 0.03 }}
                      className="w-2.5 h-2.5 rounded-full bg-black block"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'sports':
      return (
        <div className="relative h-56 sm:h-64 w-full border border-black/15 bg-black/[0.02] p-5 flex items-center justify-between gap-4 overflow-hidden">
          <motion.div
            initial={reduce ? false : { x: -32, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="w-36 sm:w-44 text-black shrink-0"
          >
            <SilhouetteFigure id="sports" />
          </motion.div>
          <motion.div
            initial={reduce ? false : { scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.45 }}
            className="border border-black px-4 py-3 text-right"
          >
            <p className="text-[10px] font-bold uppercase tracking-widest text-black/60">
              National Roll Ball
            </p>
            <p className="text-xl font-bold text-black mt-0.5">Bronze Medallist</p>
            <p className="text-[11px] text-black/70">Madhya Pradesh · 2022 &amp; 2023</p>
          </motion.div>
        </div>
      );
  }
}
