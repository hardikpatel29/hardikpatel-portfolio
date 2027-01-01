import { useState } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { CONTACT_CONFIG } from '../data/portfolioData';

export default function Contact() {
  const [notice, setNotice] = useState<string | null>(null);

  const renderLink = (
    label: string,
    url: string | null,
    isEmail: boolean,
    primary = false
  ) => {
    if (url) {
      return (
        <a
          key={label}
          href={isEmail ? `mailto:${url}` : url}
          target={isEmail ? undefined : '_blank'}
          rel={isEmail ? undefined : 'noopener noreferrer'}
          className={`contact-link ${primary ? 'contact-link--primary' : ''}`}
        >
          <span>{label}</span>
          <ArrowUpRight size={16} />
        </a>
      );
    }

    return (
      <button
        key={label}
        type="button"
        className={`contact-link ${primary ? 'contact-link--primary' : ''}`}
        onClick={() =>
          setNotice(
            `${label} link not supplied yet. Add your real URL in src/data/portfolioData.ts (CONTACT_CONFIG) to activate it.`
          )
        }
      >
        <span>{label}</span>
        <ArrowUpRight size={16} />
      </button>
    );
  };

  return (
    <section
      id="contact"
      className="section-shell"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact-inner reveal">
          <div className="section-kicker" style={{ marginBottom: 0 }}>
            <span
              className="section-kicker-dot section-kicker-dot--violet"
              aria-hidden="true"
            />
            <span className="mono-label">06 / Contact</span>
          </div>

          <h2 id="contact-heading" className="contact-headline">
            Have a problem
            <br />
            worth solving?
          </h2>

          <p className="contact-copy">
            I&apos;m always interested in conversations about products, technology,
            growth and opportunities to build something meaningful.
          </p>

          <div className="contact-links">
            {renderLink('EMAIL ME', CONTACT_CONFIG.email, true, true)}
            {renderLink('LINKEDIN', CONTACT_CONFIG.linkedinUrl, false)}
            {renderLink('GITHUB', CONTACT_CONFIG.githubUrl, false)}
          </div>

          {notice && (
            <div className="contact-notice" role="status">
              <Info size={14} style={{ flexShrink: 0, color: 'var(--accent-orange)' }} />
              <span>{notice}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
