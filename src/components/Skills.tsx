import { useState } from 'react';
import { Plus } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export default function Skills() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="skills" className="section-shell" aria-labelledby="skills-heading">
      <div className="container">
        <div className="reveal">
          <div className="section-kicker">
            <span
              className="section-kicker-dot section-kicker-dot--violet"
              aria-hidden="true"
            />
            <span className="mono-label">04 / Capabilities</span>
          </div>
          <h2 id="skills-heading" className="section-heading section-heading--compact">
            A mix of thinking
            <br />
            and execution.
          </h2>
        </div>

        <div className="skills-grid reveal">
          {SKILL_CATEGORIES.map((category, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={category.number}
                className={`skill-panel ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  className="skill-panel__trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span className="skill-panel__num">{category.number}</span>
                  <span className="skill-panel__title">{category.title}</span>
                  <span className="skill-panel__icon" aria-hidden="true">
                    <Plus size={18} />
                  </span>
                </button>

                <div className="skill-panel__body">
                  <div className="skill-panel__inner">
                    <div className="skill-panel__content">
                      <p className="skill-panel__summary">{category.summary}</p>
                      <div className="skill-chips">
                        {category.skills.map((skill) => (
                          <span key={skill} className="skill-chip">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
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
