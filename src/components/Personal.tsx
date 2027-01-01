import { PERSONAL_GALLERY } from '../data/portfolioData';

export default function Personal() {
  return (
    <section
      id="personal"
      className="section-shell"
      aria-labelledby="personal-heading"
    >
      <div className="container">
        <div className="reveal">
          <div className="section-kicker">
            <span className="section-kicker-dot" aria-hidden="true" />
            <span className="mono-label">05 / Beyond Work</span>
          </div>
          <h2
            id="personal-heading"
            className="section-heading section-heading--compact"
          >
            There&apos;s more to me
            <br />
            than a LinkedIn profile.
          </h2>
        </div>

        <div className="personal-grid">
          {PERSONAL_GALLERY.map((item, idx) => (
            <div
              key={item.id}
              className={`personal-card personal-card--${item.layout} reveal`}
              style={{ transitionDelay: `${idx * 60}ms` }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span className="mono-micro">{item.label}</span>
                {item.hasOrangeAccent && (
                  <span className="personal-card__orange-mark" aria-hidden="true" />
                )}
              </div>

              <div>
                <h3 className="personal-card__title">{item.title}</h3>
                <p className="personal-card__note">{item.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
