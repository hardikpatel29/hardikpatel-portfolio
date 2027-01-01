export const DARKLENS_META = {
  title: 'DarkLens',
  subtitle: 'Explainable AI Framework for Dark Pattern Detection',
  badge: 'Technical APM Case Study · AI Product Architecture',
  oneLiner:
    'Visits any website URL, analyses its rendered DOM, text, and screenshot across three independent detectors, and outputs a calibrated 0–100 Trust Score with plain-English reasoning and redesign fixes.',
  stack: [
    { name: 'FastAPI', role: 'Async REST API' },
    { name: 'Playwright', role: 'Headless Browser & PDF' },
    { name: 'DistilBERT', role: '10-Class NLP' },
    { name: 'YOLOv8 + EasyOCR', role: 'Visual CV + OCR' },
    { name: 'Docker', role: 'Reproducible Runtime' },
  ],
};

export const DETECTOR_ENGINES = [
  {
    id: '01',
    name: 'Deterministic Rule Engine',
    badge: '4 DOM Rules · 0.9 Floor',
    summary:
      'Catches structural tricks with 100% reproducibility: pre-checked opt-outs, CSS-hidden unsubscribe links, forced registration gates, and asymmetric cookie consent buttons.',
  },
  {
    id: '02',
    name: 'DistilBERT NLP Classifier',
    badge: '97.8% F1 · 10 Classes',
    summary:
      'Classifies manipulative copy (false urgency, confirmshaming, hidden costs, roach motel, etc.). Chosen over GPT-4 API for CPU speed, calibrated probabilities, and zero external API dependency.',
  },
  {
    id: '03',
    name: 'YOLOv8 + EasyOCR CV Pipeline',
    badge: 'Code Complete · Annotating',
    summary:
      'Inspects full-page screenshots for visual tricks (countdown timers, fake stock/purchase alerts). Gracefully degrades so Rule + NLP scans still run without a trained YOLO checkpoint.',
  },
];

export const PM_TRADEOFFS = [
  {
    decision: 'Noisy-OR Fusion',
    why: 'Combines independent detectors via 1 − Π(1 − cᵢ) so corroborating signals raise confidence instead of averaging down.',
  },
  {
    decision: 'Explainable Output',
    why: 'Every flag includes category, severity, calibrated confidence, DOM/box evidence, plain-English reasoning, and a redesign fix.',
  },
  {
    decision: 'Clean Architecture',
    why: '4 decoupled layers let us swap Playwright or DistilBERT in 1 file and unit-test without launching a real browser.',
  },
  {
    decision: 'Playwright + Docker',
    why: 'Runs JS and computes final CSS in 1–2s, outputs identical HTML/PDF reports, and packages Chromium cleanly.',
  },
];

export const PENDING_ROADMAP = [
  'Annotate 200+ collected screenshots for the 6 visual CV classes.',
  'Run YOLOv8 fine-tuning (train_cv_detector.py) and tune thresholds.',
  'Calibrate the 0.6 NLP threshold and 0.9 rule floor on labeled scans.',
  'Wire SQLite persistence + rate limiting for public API deployment.',
];
