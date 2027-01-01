import { useEffect, useRef, useState } from 'react';
import { FaExternalLinkAlt, FaGithub, FaInfoCircle, FaTimes } from 'react-icons/fa';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from '../data/projects';

export function Portfolio() {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  // Modal keyboard & scroll-lock handling
  useEffect(() => {
    if (!selectedProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [selectedProject]);

  return (
    <section
      className="section section-light portfolio"
      id="portfolio"
      aria-labelledby="portfolio-heading"
    >
      <div className="max-width">
        <div className="section-header">
          <h2 id="portfolio-heading" className="section-title">
            Portfolio
          </h2>
          <p className="section-subtitle">Selected projects</p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter projects by category">
          {PROJECT_FILTERS.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-btn${filter === category ? ' active' : ''}`}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-media">
                <img
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  width={960}
                  height={600}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="project-body">
                <span className="project-category-inline">{project.category}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>

                <ul className="tech-tags" aria-label={`${project.title} technologies`}>
                  {project.tech.map((tech) => (
                    <li key={tech} className="tech-tag">
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="project-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={(event) => {
                      triggerRef.current = event.currentTarget;
                      setSelectedProject(project);
                    }}
                  >
                    <FaInfoCircle aria-hidden="true" />
                    <span>Details</span>
                  </button>

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-dark btn-sm"
                    aria-label={`View ${project.title} source code on GitHub`}
                  >
                    <FaGithub aria-hidden="true" />
                    <span>Code</span>
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-dark btn-sm"
                      aria-label={`Open ${project.title} live demo`}
                    >
                      <FaExternalLinkAlt aria-hidden="true" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="modal-card">
            <button
              ref={closeBtnRef}
              type="button"
              className="modal-close"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
            >
              <FaTimes aria-hidden="true" />
            </button>

            <div className="modal-media">
              <img
                src={selectedProject.imageUrl}
                alt={selectedProject.imageAlt}
                width={960}
                height={600}
              />
            </div>

            <div className="modal-body">
              <span className="modal-badge">{selectedProject.category}</span>
              <h3 id="modal-project-title" className="modal-title">
                {selectedProject.title}
              </h3>
              <p className="modal-description">{selectedProject.description}</p>

              <ul className="tech-tags" aria-label="Technologies used">
                {selectedProject.tech.map((tech) => (
                  <li key={tech} className="tech-tag">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="modal-actions">
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <FaGithub aria-hidden="true" />
                  <span>View Source Code</span>
                </a>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-dark"
                  >
                    <FaExternalLinkAlt aria-hidden="true" />
                    <span>Open Live Demo</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
