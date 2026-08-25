import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { personalInfo } from '../../data/personal';
import './Footer.scss';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container container">
        <div className="footer__content">
          <div className="footer__left">
            <span className="footer__logo">
              <span className="footer__logo-bracket">{'<'}</span>
              SK
              <span className="footer__logo-bracket">{'/>'}</span>
            </span>
            <p className="footer__text">
              Designed & built by{' '}
              <span className="footer__name">{personalInfo.name}</span>
            </p>
          </div>

          <div className="footer__links">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FiGithub size={16} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FiLinkedin size={16} />
            </a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Email">
              <FiMail size={16} />
            </a>
          </div>
        </div>

        <div className="footer__divider" />

        <p className="footer__copyright">&copy; {year} {personalInfo.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
