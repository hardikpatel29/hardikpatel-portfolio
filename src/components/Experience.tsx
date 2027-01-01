import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-shell"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <div className="reveal">
          <div className="section-kicker">
            <span className="section-kicker-dot" aria-hidden="true" />
            <span className="mono-label">03 / Experience</span>
          </div>
          <h2 id="experience-heading" className="section-heading section-heading--compact">
            Where I&apos;ve built
            <br />
            and learned.
          </h2>
        </div>

        <div className="timeline">
          {EXPERIENCES.map((item, idx) => (
            <article
              key={`${item.organization}-${idx}`}
              className="timeline-item reveal"
              style={{ transitionDelay: `${idx * 70}ms` }}
            >
              <span className="timeline-item__marker" aria-hidden="true" />

              <div>
                <p className="timeline-item__period">{item.period}</p>
                <p className="mono-micro" style={{ marginTop: '0.4rem' }}>
                  {item.tag}
                </p>
              </div>

              <div>
                <h3 className="timeline-item__org">{item.organization}</h3>
                <p className="timeline-item__role">{item.role}</p>
                <p className="timeline-item__desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
