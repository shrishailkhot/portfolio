import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiExternalLink, FiX, FiArrowUpRight } from 'react-icons/fi';
import { projects } from '../../data/projects';
import './Projects.scss';

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section projects">
      <div className="container" ref={ref}>
        <motion.div
          className="projects__header"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="projects__label">Projects</span>
          <h2 className="projects__title">Selected work</h2>
          <p className="projects__subtitle">
            A collection of projects I've built and contributed to.
          </p>
        </motion.div>

        <div className="projects__grid">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              className="projects__card"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter') setSelectedProject(project); }}
              aria-label={`View details for ${project.title}`}
            >
              <div className="projects__card-header">
                <span className="projects__card-index">0{project.id}</span>
                <div className="projects__card-links">
                  <a
                    href={project.github}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`${project.title} GitHub`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="projects__card-link"
                  >
                    <FiGithub size={15} />
                  </a>
                  <a
                    href={project.live}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`${project.title} Live Demo`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="projects__card-link"
                  >
                    <FiExternalLink size={15} />
                  </a>
                </div>
              </div>

              <h3 className="projects__card-title">{project.title}</h3>
              <p className="projects__card-desc">{project.description}</p>

              <div className="projects__card-footer">
                <div className="projects__card-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="projects__tag">{tag}</span>
                  ))}
                </div>
                <span className="projects__card-cta">
                  View Details
                  <FiArrowUpRight size={13} />
                </span>
              </div>

              <div className="projects__card-glow" />
            </motion.article>
          ))}
        </div>

        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="projects__overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                className="projects__modal"
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-label={selectedProject.title}
              >
                <button
                  className="projects__modal-close"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close dialog"
                >
                  <FiX size={18} />
                </button>

                <div className="projects__modal-header">
                  <span className="projects__modal-index">0{selectedProject.id}</span>
                  <h3 className="projects__modal-title">{selectedProject.title}</h3>
                </div>

                <p className="projects__modal-desc">{selectedProject.longDescription}</p>

                <div className="projects__modal-tags">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="projects__tag">{tag}</span>
                  ))}
                </div>

                <div className="projects__modal-actions">
                  <a
                    href={selectedProject.github}
                    className="projects__modal-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FiGithub size={15} /> Source Code
                  </a>
                  <a
                    href={selectedProject.live}
                    className="projects__modal-btn projects__modal-btn--primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FiExternalLink size={15} /> Live Demo
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
