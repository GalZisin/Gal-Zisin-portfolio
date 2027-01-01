import { FaDownload } from 'react-icons/fa';
import { PROFILE } from '../data/profile';
import { useTypedText } from '../hooks/useTypedText';

export function About() {
  const typedRole = useTypedText(PROFILE.roles, {
    typeSpeed: 50,
    backSpeed: 35,
    pauseMs: 1800,
  });

  return (
    <section className="section section-light about" id="about" aria-labelledby="about-heading">
      <div className="max-width">
        <div className="section-header">
          <h2 id="about-heading" className="section-title">
            About Me
          </h2>
          <p className="section-subtitle">Who I am</p>
        </div>

        <div className="about-grid">
          <div className="about-image-wrap">
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.avatarAlt}
              width={380}
              height={380}
              loading="lazy"
              decoding="async"
              className="about-image"
            />
          </div>

          <div className="about-copy">
            <p className="about-lead">
              I&apos;m {PROFILE.name} and I&apos;m{' '}
              <span className="accent-text">{typedRole}</span>
            </p>
            <p className="about-bio">{PROFILE.bio}</p>

            <ul className="about-highlights" aria-label="Profile highlights">
              {PROFILE.highlights.map((item) => (
                <li key={item.label} className="highlight-card">
                  <span className="highlight-label">{item.label}</span>
                  <span className="highlight-value">{item.value}</span>
                </li>
              ))}
            </ul>

            <a
              className="btn btn-primary"
              href={PROFILE.cvUrl}
              download={PROFILE.cvFileName}
            >
              <FaDownload aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
