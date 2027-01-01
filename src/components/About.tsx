import { useState } from 'react';
import { ArrowUpRight, Camera, Play, X } from 'lucide-react';

export default function About() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      <section
        id="about"
        className="section-shell about-intro-section"
        aria-labelledby="about-heading"
      >
        <div className="container">
          {/* 3-Column Intro Composition matching Mockup 2 */}
          <div className="about-intro__grid reveal">
            {/* LEFT COLUMN */}
            <div className="about-intro__left">
              <p className="about-intro__kicker">Hi, I am</p>
              <h2 id="about-heading" className="about-intro__name">
                Hardik
                <br />
                Patel
              </h2>

              <div className="about-intro__divider" />

              <p className="about-intro__bio">
                I&apos;m interested in the space between what people need, what
                technology can do, and what makes a product actually work. My
                background spans AI/ML research, product experimentation, organic
                growth and event execution.
              </p>

              <div className="about-intro__meta">
                <span>AI + Product Strategy</span>
                <span>India · Open to opportunities</span>
              </div>
            </div>

            {/* CENTRE COLUMN — PORTRAIT PLACEHOLDER (Ready for photo) */}
            <div className="about-intro__center">
              <div
                className="portrait-frame"
                role="img"
                aria-label="Portrait placeholder for Hardik Patel"
              >
                <div className="portrait-frame__top">
                  <span>Hardik Patel</span>
                  <span>PORTRAIT</span>
                </div>

                <div className="portrait-frame__center">
                  <div className="portrait-frame__icon" aria-hidden="true">
                    <Camera size={22} strokeWidth={1.4} />
                  </div>
                  <p className="portrait-frame__title">Photo Slot Ready</p>
                  <p className="portrait-frame__hint">
                    Send your portrait anytime — it drops cleanly right here.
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
            <div className="about-intro__right">
              <p className="about-intro__philosophy">
                I enjoy understanding a problem, questioning assumptions, finding
                opportunities and taking an idea from a blank page to something
                people can use.
              </p>
              <p className="about-intro__philosophy about-intro__philosophy--muted">
                I don&apos;t want to just talk about products. I want to build, test
                and improve them — connecting user behaviour, technology, and
                business outcomes.
              </p>

              <a
                href="#work"
                className="hero__cta"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('work')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Explore works</span>
                <ArrowUpRight size={15} />
              </a>

              <div className="hero__status">
                <span className="status-dot" aria-hidden="true" />
                <span>Currently building: Mindle</span>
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
                <code>About.tsx</code>.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
