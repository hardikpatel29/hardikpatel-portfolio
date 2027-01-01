import { motion, useReducedMotion } from 'framer-motion';
import type { ExperienceId } from './experienceData';

/**
 * Animated monochrome architectural human silhouettes (#000000 / #FFFFFF)
 * Each figure has a distinct pose and subtle continuous movement.
 */
export function SilhouetteFigure({
  id,
  className = '',
  invert = false,
}: {
  id: ExperienceId;
  className?: string;
  invert?: boolean;
}) {
  const reduce = useReducedMotion();
  const colorClass = invert ? 'text-black md:text-white' : 'text-black';

  switch (id) {
    /* 01 — Mindle: Person seated at desk, typing / leaning subtly */
    case 'mindle':
      return (
        <svg viewBox="0 0 180 150" fill="currentColor" className={`${colorClass} ${className}`} aria-hidden="true">
          <rect x="86" y="88" width="74" height="6" />
          <rect x="96" y="94" width="5" height="46" />
          <rect x="148" y="94" width="5" height="46" />
          <polygon points="118,52 152,48 148,82 115,82" />
          <rect x="128" y="82" width="6" height="6" />
          <motion.g
            animate={reduce ? undefined : { rotate: [-1.5, 2, -1.5] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '54px', originY: '104px' }}
          >
            <circle cx="58" cy="34" r="11" />
            <path d="M48 48 C58 46, 70 50, 74 62 L84 74 L112 78 L110 86 L76 83 L66 72 L64 96 L88 102 L86 140 L75 140 L75 110 L46 104 L42 140 L32 140 L36 96 C36 74, 38 52, 48 48 Z" />
          </motion.g>
          <rect x="28" y="76" width="6" height="64" />
          <rect x="28" y="106" width="38" height="5" />
        </svg>
      );

    /* 02 — Main Kavi Nahi: Orator / creator standing & gesturing on edge */
    case 'main-kavi-nahi':
      return (
        <svg viewBox="0 0 160 170" fill="currentColor" className={`${colorClass} ${className}`} aria-hidden="true">
          <motion.g
            animate={reduce ? undefined : { y: [0, -3, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="80" cy="28" r="10.5" />
            <path d="M68 43 C76 41, 86 41, 93 44 L106 68 L122 52 L128 58 L108 82 L94 64 L92 92 L98 134 L86 134 L81 96 L75 96 L70 134 L58 134 L64 90 L64 62 L52 84 L44 80 L58 50 C61 45, 64 44, 68 43 Z" />
          </motion.g>
        </svg>
      );

    /* 03 — DRDO: Seated / perched figure reaching toward tilted block */
    case 'drdo':
      return (
        <svg viewBox="0 0 160 165" fill="currentColor" className={`${colorClass} ${className}`} aria-hidden="true">
          <motion.g
            animate={reduce ? undefined : { rotate: [-2, 2.5, -2] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '64px', originY: '110px' }}
          >
            <circle cx="52" cy="34" r="10" />
            <path d="M44 48 C54 46, 62 50, 66 58 L98 46 L102 53 L68 68 L66 96 L94 104 L104 146 L93 148 L85 114 L52 108 L46 148 L36 146 L42 96 C42 74, 41 54, 44 48 Z" />
          </motion.g>
        </svg>
      );

    /* 04 — Code Kumbh: Collaborators walking / striding across block */
    case 'code-kumbh':
      return (
        <svg viewBox="0 0 180 140" fill="currentColor" className={`${colorClass} ${className}`} aria-hidden="true">
          <motion.g
            animate={reduce ? undefined : { x: [-4, 4, -4] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="42" cy="34" r="9" />
            <path d="M32 47 C40 45, 48 46, 52 51 L62 72 L56 76 L48 62 L48 90 L52 128 L43 128 L40 96 L36 96 L33 128 L24 128 L29 88 L28 60 Z" />
            <circle cx="90" cy="26" r="10" />
            <path d="M78 40 C86 38, 94 38, 102 40 L114 66 L106 70 L98 54 L98 86 L103 128 L93 128 L90 92 L87 92 L84 128 L74 128 L79 86 L79 54 L70 70 L63 66 Z" />
            <circle cx="138" cy="34" r="9" />
            <path d="M128 47 C136 45, 144 46, 148 51 L154 88 L158 128 L149 128 L145 96 L141 96 L138 128 L129 128 L133 90 L133 62 L124 76 L118 72 Z" />
          </motion.g>
        </svg>
      );

    /* 05 — TEDx JEC Jabalpur: Sitting on edge with legs dangling */
    case 'tedx':
      return (
        <svg viewBox="0 0 160 155" fill="currentColor" className={`${colorClass} ${className}`} aria-hidden="true">
          <motion.g
            animate={reduce ? undefined : { rotate: [-2.5, 1.5, -2.5] }}
            transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '72px', originY: '96px' }}
          >
            <circle cx="76" cy="30" r="10" />
            <path d="M66 44 C76 42, 85 46, 86 58 L82 92 L50 100 L36 142 L26 138 L42 90 L66 84 L66 56 C66 49, 64 46, 66 44 Z" />
            <path d="M80 86 L62 106 L52 146 L42 144 L54 100 L72 82 Z" opacity="0.88" />
          </motion.g>
        </svg>
      );

    /* 06 — Beyond the Desk: Dynamic leaping / running athlete across top */
    case 'sports':
      return (
        <svg viewBox="0 0 180 150" fill="currentColor" className={`${colorClass} ${className}`} aria-hidden="true">
          <motion.g
            animate={reduce ? undefined : { x: [-8, 10, -8], y: [0, -6, 0] }}
            transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="114" cy="28" r="10" />
            <path d="M92 42 C102 38, 114 40, 120 48 L142 64 L136 72 L116 60 L102 82 L134 102 L128 128 L116 128 L118 106 L88 94 L60 126 L48 120 L78 82 L88 60 L64 68 L60 60 L84 46 Z" />
            <circle cx="148" cy="48" r="7" />
          </motion.g>
        </svg>
      );
  }
}
