import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiArrowDown, FiArrowRight } from 'react-icons/fi';
import { personalInfo } from '../../data/personal';
import './Hero.scss';

const techStack = ['C#', 'React', 'Java', 'Azure DevOps', 'Docker', 'Git'];

function DeveloperVisual() {
  return (
    <div className="hero__visual">
      <div className="hero__visual-glow" />
      <div className="hero__terminal">
        <div className="hero__terminal-bar">
          <span className="hero__terminal-dot hero__terminal-dot--red" />
          <span className="hero__terminal-dot hero__terminal-dot--yellow" />
          <span className="hero__terminal-dot hero__terminal-dot--green" />
          <span className="hero__terminal-title">terminal</span>
        </div>
        <div className="hero__terminal-body">
          <div className="hero__terminal-line">
            <span className="hero__terminal-prompt">$</span>
            <span className="hero__terminal-cmd"> whoami</span>
          </div>
          <div className="hero__terminal-line hero__terminal-line--output">
            Software Engineer @ Prescient
          </div>
          <div className="hero__terminal-line">
            <span className="hero__terminal-prompt">$</span>
            <span className="hero__terminal-cmd"> cat stack.json</span>
          </div>
          <div className="hero__terminal-line hero__terminal-line--json">
            <span className="hero__terminal-bracket">{'{'}</span>
          </div>
          <div className="hero__terminal-line hero__terminal-line--json hero__terminal-line--indent">
            <span className="hero__terminal-key">"backend"</span>: <span className="hero__terminal-string">"C# / .NET"</span>,
          </div>
          <div className="hero__terminal-line hero__terminal-line--json hero__terminal-line--indent">
            <span className="hero__terminal-key">"frontend"</span>: <span className="hero__terminal-string">"React"</span>,
          </div>
          <div className="hero__terminal-line hero__terminal-line--json hero__terminal-line--indent">
            <span className="hero__terminal-key">"devops"</span>: <span className="hero__terminal-string">"Azure DevOps"</span>,
          </div>
          <div className="hero__terminal-line hero__terminal-line--json hero__terminal-line--indent">
            <span className="hero__terminal-key">"languages"</span>: [<span className="hero__terminal-string">"C#"</span>, <span className="hero__terminal-string">"Java"</span>, <span className="hero__terminal-string">"Python"</span>]
          </div>
          <div className="hero__terminal-line hero__terminal-line--json">
            <span className="hero__terminal-bracket">{'}'}</span>
          </div>
          <div className="hero__terminal-line">
            <span className="hero__terminal-prompt">$</span>
            <span className="hero__terminal-cursor">_</span>
          </div>
        </div>
      </div>
      <div className="hero__floating-badges">
        {techStack.map((tech, i) => (
          <motion.span
            key={tech}
            className="hero__floating-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2 + i * 0.1, duration: 0.4, ease: 'easeOut' }}
          >
            {tech}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const scrollToProjects = (e) => {
    e.preventDefault();
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = (e) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero">
      <div className="hero__bg">
        <div className="hero__gradient-orb hero__gradient-orb--1" />
        <div className="hero__gradient-orb hero__gradient-orb--2" />
        <div className="hero__gradient-orb hero__gradient-orb--3" />
      </div>

      <div className="hero__container container">
        <div className="hero__layout">
          <motion.div
            className="hero__content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="hero__status"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <span className="hero__status-dot" />
              Available for opportunities
            </motion.div>

            <h1 className="hero__name">
              <span className="hero__name-line">Shrishail</span>
              <span className="hero__name-line hero__name-line--accent">Khot</span>
            </h1>

            <div className="hero__role-wrapper">
              <span className="hero__role">{personalInfo.title}</span>
              <span className="hero__role-separator" />
              <span className="hero__location">{personalInfo.location}</span>
            </div>

            <p className="hero__tagline">{personalInfo.tagline}</p>

            <div className="hero__actions">
              <motion.button
                className="hero__btn hero__btn--primary"
                onClick={scrollToProjects}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View Projects
                <FiArrowRight size={16} />
              </motion.button>

              <motion.button
                className="hero__btn hero__btn--ghost"
                onClick={scrollToContact}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Get in Touch
              </motion.button>
            </div>

            <div className="hero__socials">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
                aria-label="GitHub"
              >
                <FiGithub size={17} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__social-link"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={17} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero__visual-wrapper"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <DeveloperVisual />
          </motion.div>
        </div>

        <motion.div
          className="hero__scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <a
            href="#about"
            onClick={(e) => { e.preventDefault(); document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }); }}
            aria-label="Scroll down"
          >
            <FiArrowDown className="hero__scroll-icon" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
