import { ArrowUpRight } from 'lucide-react';
import { CONTACT_CONFIG, PROJECTS, type ProjectItem } from '../data/portfolioData';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FOLDER_META: Record<
  string,
  { shortTitle: string; subtitle: string; backLabel: string; frontLabel: string; accentSheet?: boolean }
> = {
  mindle: {
    shortTitle: 'Mindle',
    subtitle: 'Daily thinking product',
    backLabel: 'playmindle.com',
    frontLabel: 'Concept & UX',
  },
  'main-kavi-nahi': {
    shortTitle: 'Main Kavi Nahi',
    subtitle: 'Organic growth experiment',
    backLabel: '0 → 2K / 45d',
    frontLabel: '1M monthly views',
  },
  'drdo-bird-vs-drone': {
    shortTitle: 'DRDO Detection',
    subtitle: 'Bird vs drone AI research',
    backLabel: '7,255 images',
    frontLabel: 'YOLOv11 · 98.7%',
    accentSheet: true,
  },
  'hackathon-execution': {
    shortTitle: 'Hackathon Ops',
    subtitle: '5 → 40+ teams scaled',
    backLabel: '300+ attendees',
    frontLabel: 'Growth & ops',
  },
};

export default function Projects({ onSelectProject }: ProjectsProps) {
  return (
    <section id="work" className="section-shell" aria-labelledby="work-heading">
      <div className="container">
        <div className="projects__header reveal">
          <h2 id="work-heading" className="section-heading">
            Featured
            <br />
            Projects
          </h2>

          {CONTACT_CONFIG.githubUrl ? (
            <a
              href={CONTACT_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="projects__ext-link"
            >
              <span>GitHub</span>
              <ArrowUpRight size={13} />
            </a>
          ) : (
            <a
              href="#contact"
              className="projects__ext-link"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById('contact')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>Links</span>
              <ArrowUpRight size={13} />
            </a>
          )}
        </div>

        <p className="projects__sub reveal">
          Independent experiments, research and execution work. Open a folder to
          explore each project or case study.
        </p>

        <div className="folders-grid">
          {PROJECTS.map((project, index) => {
            const meta = FOLDER_META[project.id] ?? {
              shortTitle: project.title,
              subtitle: project.meta.focus,
              backLabel: project.meta.timeline,
              frontLabel: project.previewMetric,
            };

            return (
              <div
                key={project.id}
                className="folder-tile reveal"
                style={{ transitionDelay: `${index * 65}ms` }}
              >
                <button
                  type="button"
                  className="folder-widget"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Open case study for ${project.title}`}
                >
                  <div className="folder-back" />

                  {/* Peeking fanned document sheets */}
                  <div className="folder-sheet folder-sheet--back">
                    <span className="folder-sheet__title">{meta.backLabel}</span>
                    <span>Case study {project.number}</span>
                  </div>
                  <div
                    className={`folder-sheet folder-sheet--mid ${
                      meta.accentSheet ? 'folder-sheet--accent' : ''
                    }`}
                  >
                    <span className="folder-sheet__title">{meta.frontLabel}</span>
                  </div>
                  <div className="folder-sheet folder-sheet--front">
                    <span className="folder-sheet__title">
                      {project.meta.role}
                    </span>
                  </div>

                  {/* Front pocket cover */}
                  <div className="folder-front">
                    <div className="folder-front__row">
                      <h3 className="folder-front__title">{meta.shortTitle}</h3>
                      <span className="folder-front__arrow" aria-hidden="true">
                        <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </div>
                </button>

                <div className="folder-caption">
                  <div className="folder-caption__top">
                    <span>{meta.subtitle}</span>
                    <button
                      type="button"
                      className="folder-caption__link"
                      onClick={() => onSelectProject(project)}
                    >
                      <span>{index === 0 ? 'Read case study' : 'View project'}</span>
                      <ArrowUpRight size={12} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
