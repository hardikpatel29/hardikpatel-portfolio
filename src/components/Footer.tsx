import { ArrowUp } from 'lucide-react';
import { CONTACT_CONFIG, NAV_ITEMS } from '../data/portfolioData';

export default function Footer() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const renderSocial = (label: string, url: string | null, isEmail = false) => {
    if (url) {
      return (
        <a
          key={label}
          href={isEmail ? `mailto:${url}` : url}
          target={isEmail ? undefined : '_blank'}
          rel={isEmail ? undefined : 'noopener noreferrer'}
        >
          {label} ↗
        </a>
      );
    }
    return (
      <button
        key={label}
        type="button"
        onClick={() => scrollToSection('contact')}
      >
        {label} ↗
      </button>
    );
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-dark">
        <div className="container">
          <div className="footer-dark__top">
            <div>
              <p className="footer-dark__brand">Hardik.</p>
              <p className="footer-dark__sub">
                AI + Product Strategy
                <br />
                Product Thinker &amp; Builder.
              </p>
            </div>

            <div>
              <p className="footer-dark__col-label">Explore</p>
              <nav className="footer-dark__nav" aria-label="Footer navigation">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div>
              <p className="footer-dark__col-label">Get in touch</p>
              <div className="footer-dark__social">
                {renderSocial('Email', CONTACT_CONFIG.email, true)}
                {renderSocial('LinkedIn', CONTACT_CONFIG.linkedinUrl)}
                {renderSocial('GitHub', CONTACT_CONFIG.githubUrl)}
              </div>
            </div>
          </div>

          <div className="footer-dark__bottom">
            <p className="footer-dark__closing">See you around.</p>
            <button
              type="button"
              className="back-to-top"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <span>Back to top</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* White Transition with Giant Faint Name & Custom Crowd Illustration */}
      <div className="footer-white">
        <div className="footer-white__giant" aria-hidden="true">
          HARDIK
        </div>

        <div className="footer-white__illustration-wrap">
          <img
            src="/footer-crowd.jpg"
            alt="Custom monochrome editorial ink illustration of a crowd centered around Hardik Patel with a tiny orange lapel pin"
            className="footer-white__illustration"
            loading="lazy"
          />
        </div>

        <div className="footer-white__bar">
          <span>© 2026–2027 Hardik Patel</span>
          <span>AI + Product Strategy</span>
        </div>
      </div>
    </footer>
  );
}
