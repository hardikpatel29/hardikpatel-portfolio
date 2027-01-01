import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export default function CaseStudyModal({
  project,
  onClose,
  onSelectProject,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    document.body.classList.add('modal-open');

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div
      className="case-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <article className="case-sheet" onClick={(e) => e.stopPropagation()}>
        {/* Sticky Top Bar */}
        <div className="case-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <span className="mono-label accent-orange">
              PROJECT {project.number}
            </span>
            <span className="mono-micro">/ CASE STUDY</span>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close case study"
          >
            <X size={16} />
          </button>
        </div>

        {/* Main Content */}
        <div className="case-content">
          <header className="case-hero">
            <p className="mono-label">{project.category}</p>
            <h2 id="case-study-title" className="case-title">
              {project.title}
            </h2>
            <p className="folder-card__headline" style={{ fontSize: '0.9rem' }}>
              {project.headline}
            </p>
            <p className="folder-card__desc" style={{ maxWidth: '66ch' }}>
              {project.shortDescription}
            </p>

            {project.externalUrl && (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="case-external-btn"
              >
                <span>{project.externalLabel || 'Visit Live Product'}</span>
                <ArrowUpRight size={15} />
              </a>
            )}
          </header>

          <div className="case-meta-grid">
            <div className="case-meta-cell">
              <span className="mono-micro">Role</span>
              <strong>{project.meta.role}</strong>
            </div>
            <div className="case-meta-cell">
              <span className="mono-micro">Focus</span>
              <strong>{project.meta.focus}</strong>
            </div>
            <div className="case-meta-cell">
              <span className="mono-micro">Timeline</span>
              <strong>{project.meta.timeline}</strong>
            </div>
            <div className="case-meta-cell">
              <span className="mono-micro">Outcome</span>
              <strong>{project.meta.outcome}</strong>
            </div>
          </div>

          <div className="case-sections">
            {project.sections.map((sec) => (
              <div key={sec.number} className="case-section">
                <div className="case-section__label">
                  <span className="case-section__num">{sec.number}</span>
                  <h3 className="case-section__heading">{sec.heading}</h3>
                </div>
                <div className="case-section__body">
                  {sec.paragraphs?.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                  {sec.bullets && (
                    <ul className="case-section__list">
                      {sec.bullets.map((b, idx) => (
                        <li key={idx}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {sec.placeholderNote && (
                    <div className="case-placeholder-note">
                      {sec.placeholderNote}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Supporting Visual Placeholders */}
          <div className="case-media-grid">
            {project.mediaPlaceholders.map((slot) => (
              <div
                key={slot.label}
                className="editorial-placeholder case-media-slot"
              >
                <div
                  className="editorial-placeholder__corners"
                  aria-hidden="true"
                />
                <span className="mono-micro">{slot.label}</span>
                <p className="personal-card__note" style={{ color: 'var(--text-secondary)' }}>
                  {slot.caption}
                </p>
              </div>
            ))}
          </div>

          {/* Prev / Next Navigation */}
          <div className="case-footer-nav">
            <button
              type="button"
              className="contact-link"
              onClick={() => onSelectProject(prevProject)}
            >
              <ArrowLeft size={15} />
              <span>{prevProject.title}</span>
            </button>
            <button
              type="button"
              className="contact-link"
              onClick={() => onSelectProject(nextProject)}
            >
              <span>{nextProject.title}</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
