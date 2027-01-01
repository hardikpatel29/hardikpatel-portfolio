import { useRef, useState } from 'react';
import { ArrowUpRight, Camera, Play, X } from 'lucide-react';

export default function Hero() {
  const [videoOpen, setVideoOpen] = useState(false);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  const handleMagneticMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ctaRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.14;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleMagneticLeave = () => {
    if (ctaRef.current) {
      ctaRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  return (
    <>
      <section id="top" className="hero" aria-label="Introduction">
        <div className="container">
          <div className="hero__grid">
            {/* LEFT COLUMN */}
            <div className="hero__left">
              <h1 className="hero__name hero-stagger hero-stagger-1">
                Hi, I&apos;m
                <br />
                Hardik.
              </h1>

              <div className="hero__role hero-stagger hero-stagger-2">
                <span>AI + Product Strategy</span>
                <span className="hero__role-sub">&amp; Builder.</span>
              </div>

              <div className="hero__divider hero-stagger hero-stagger-3" />

              <div className="hero__meta hero-stagger hero-stagger-4">
                <span>Currently building</span>
                <strong>Mindle</strong>
                <span>India · Open to opportunities</span>
              </div>
            </div>

            {/* CENTRE COLUMN — CLEAN MONOCHROME PORTRAIT MAT */}
            <div className="hero__center hero-portrait-enter">
              <div
                className="portrait-frame"
                role="img"
                aria-label="Monochrome portrait placeholder for Hardik Patel"
              >
                <div className="portrait-frame__top">
                  <span>Hardik Patel</span>
                  <span>B&amp;W</span>
                </div>

                <div className="portrait-frame__center">
                  <div className="portrait-frame__icon" aria-hidden="true">
                    <Camera size={22} strokeWidth={1.4} />
                  </div>
                  <p className="portrait-frame__title">Portrait Placeholder</p>
                  <p className="portrait-frame__hint">
                    Add a monochrome portrait photo (1:1 or 4:5).
                  </p>
                </div>

                <div className="portrait-frame__bottom">
                  <button
                    type="button"
                    className="portrait-play-btn"
                    onClick={() => setVideoOpen(true)}
                  >
                    <Play size={10} fill="currentColor" />
                    <span>Intro reel</span>
                  </button>
                  <span style={{ fontSize: '0.68rem', opacity: 0.5 }}>2026</span>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="hero__right">
              <p className="hero__statement hero-stagger hero-stagger-2">
                I connect <strong>technology</strong>, <strong>user behaviour</strong>{' '}
                and <strong>business thinking</strong> to build products that solve
                real problems.
              </p>

              <a
                ref={ctaRef}
                href="#work"
                className="hero__cta hero-stagger hero-stagger-3"
                onMouseMove={handleMagneticMove}
                onMouseLeave={handleMagneticLeave}
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('work')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Explore projects</span>
                <ArrowUpRight size={15} />
              </a>

              <div className="hero__status hero-stagger hero-stagger-4">
                <span className="status-dot" aria-hidden="true" />
                <span>Building Mindle · playmindle.com</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Optional Intro Video Modal */}
      {videoOpen && (
        <div
          className="video-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Introduction video placeholder"
          onClick={() => setVideoOpen(false)}
        >
          <div className="video-modal" onClick={(e) => e.stopPropagation()}>
            <div className="video-modal__top">
              <span className="mono-label">Intro reel — Hardik Patel</span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setVideoOpen(false)}
                aria-label="Close intro video modal"
              >
                <X size={15} />
              </button>
            </div>
            <div className="video-modal__stage">
              <div className="portrait-frame__icon" aria-hidden="true">
                <Play size={20} />
              </div>
              <p style={{ fontWeight: 500 }}>Optional short intro video slot</p>
              <p className="mono-micro" style={{ maxWidth: '38ch' }}>
                Drop your intro clip in <code>public/intro.mp4</code> and link it in{' '}
                <code>Hero.tsx</code>.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
