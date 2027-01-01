import { FaArrowRight, FaFolderOpen } from 'react-icons/fa';
import { PROFILE } from '../data/profile';
import { useTypedText } from '../hooks/useTypedText';

export function Hero() {
  const typedRole = useTypedText(PROFILE.roles, {
    typeSpeed: 50,
    backSpeed: 35,
    pauseMs: 1600,
  });

  return (
    <section className="hero" id="home" aria-labelledby="hero-heading">
      <div className="hero-overlay" aria-hidden="true" />
      <div className="max-width hero-content">
        <p className="hero-greeting">{PROFILE.greeting}</p>
        <h1 id="hero-heading" className="hero-name">
          {PROFILE.name}
        </h1>
        <p className="hero-role">
          And I&apos;m{' '}
          <span className="typed-text" aria-live="polite">
            {typedRole}
          </span>
          <span className="typed-cursor" aria-hidden="true">
            |
          </span>
        </p>
        <div className="hero-actions">
          <a href="#portfolio" className="btn btn-primary">
            <FaFolderOpen aria-hidden="true" />
            <span>View Projects</span>
          </a>
          <a href="#contact" className="btn btn-outline">
            <span>Contact Me</span>
            <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
