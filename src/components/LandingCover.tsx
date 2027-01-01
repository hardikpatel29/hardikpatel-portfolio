import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface MoodState {
  id: string;
  line1: string;
  line2: string;
  tagline: string;
  roomWash: string;
  lampCore: string;
  lampGlow: string;
  taglineColor: string;
}

const MOODS: MoodState[] = [
  {
    id: 'growth',
    line1: 'GROWTH',
    line2: 'STRATEGIST',
    tagline: 'Love thinking beyond the obvious',
    roomWash: 'rgba(195, 118, 36, 0.22)',
    lampCore: '#FFD28A',
    lampGlow: 'rgba(255, 180, 74, 0.42)',
    taglineColor: '#E9A84C',
  },
  {
    id: 'pm',
    line1: 'PRODUCT',
    line2: 'MANAGER',
    tagline: 'Love thinking beyond the obvious',
    roomWash: 'rgba(26, 78, 175, 0.28)',
    lampCore: '#4ADE80',
    lampGlow: 'rgba(74, 222, 128, 0.34)',
    taglineColor: '#B8A9FF',
  },
  {
    id: 'builder',
    line1: 'AI + PRODUCT',
    line2: 'BUILDER',
    tagline: 'Turning ideas into real execution',
    roomWash: 'rgba(116, 86, 212, 0.22)',
    lampCore: '#FF9B71',
    lampGlow: 'rgba(255, 121, 77, 0.32)',
    taglineColor: '#FF9B71',
  },
];

export default function LandingCover() {
  const [moodIndex, setMoodIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setMoodIndex((prev) => (prev + 1) % MOODS.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [paused]);

  const current = MOODS[moodIndex];

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="landing-cover"
      aria-label="Opening cover"
      style={
        {
          '--cover-wash': current.roomWash,
          '--lamp-core': current.lampCore,
          '--lamp-glow': current.lampGlow,
          '--tagline-color': current.taglineColor,
        } as React.CSSProperties
      }
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Atmospheric Room Background & Shifting Lamp Light */}
      <div className="cover-room" aria-hidden="true">
        <div className="cover-room__wash" />
        <div className="cover-room__vignette" />

        {/* Subtle Architectural Room Elements (Right-side lamp, wall frames, sofa) */}
        <svg
          className="cover-room__scene"
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          {/* Wall Frames */}
          <rect x="360" y="68" width="136" height="190" stroke="currentColor" strokeOpacity="0.1" strokeWidth="6" />
          <rect x="382" y="92" width="92" height="142" fill="currentColor" fillOpacity="0.03" />
          <rect x="536" y="76" width="236" height="162" stroke="currentColor" strokeOpacity="0.1" strokeWidth="6" />

          {/* Hexagonal Shelves */}
          <polygon points="880,60 942,96 942,168 880,204 818,168 818,96" stroke="currentColor" strokeOpacity="0.08" strokeWidth="5" />
          <polygon points="944,174 1006,210 1006,282 944,318 882,282 882,210" stroke="currentColor" strokeOpacity="0.08" strokeWidth="5" />

          {/* Sofa Silhouette */}
          <rect x="380" y="470" width="480" height="210" rx="14" fill="currentColor" fillOpacity="0.05" />
          <rect x="380" y="435" width="480" height="75" rx="12" fill="currentColor" fillOpacity="0.04" />

          {/* Side Table & Lamp Base */}
          <rect x="935" y="470" width="120" height="195" rx="10" fill="currentColor" fillOpacity="0.06" />
          <rect x="988" y="410" width="14" height="62" rx="3" fill="currentColor" fillOpacity="0.14" />
        </svg>

        {/* Interactive Lamp Shade + Dynamic Light Spill */}
        <button
          type="button"
          className="cover-lamp-trigger"
          onClick={() => setMoodIndex((prev) => (prev + 1) % MOODS.length)}
          aria-label="Switch ambient room lighting and role"
          title="Click lamp to switch mood"
        >
          <span className="cover-lamp__halo" />
          <span className="cover-lamp__cone" />
          <span className="cover-lamp__shade" />
        </button>
      </div>

      {/* Foreground Content */}
      <div className="container cover-content">
        <div className="cover-text-block" key={current.id}>
          <h1 className="cover-title">
            <span>{current.line1}</span>
            <span>{current.line2}</span>
          </h1>
          <p className="cover-tagline">{current.tagline}</p>
        </div>

        {/* Subtle Mood Switcher Dots */}
        <div className="cover-mood-dots" role="tablist" aria-label="Role highlights">
          {MOODS.map((mood, idx) => (
            <button
              key={mood.id}
              type="button"
              role="tab"
              aria-selected={idx === moodIndex}
              aria-label={`${mood.line1} ${mood.line2}`}
              className={`cover-mood-dot ${idx === moodIndex ? 'is-active' : ''}`}
              onClick={() => setMoodIndex(idx)}
            />
          ))}
        </div>
      </div>

      {/* Bottom Scroll Chevron */}
      <button
        type="button"
        className="cover-scroll-btn"
        onClick={scrollToAbout}
        aria-label="Scroll to About Hardik Patel"
      >
        <ChevronDown size={28} strokeWidth={1.6} />
      </button>
    </section>
  );
}
