import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiDownload } from 'react-icons/fi';
import { personalInfo } from '../../data/personal';
import './Resume.scss';

export default function Resume() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="resume" className="section resume">
      <div className="container" ref={ref}>
        <motion.div
          className="resume__content"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="resume__label">Resume</span>
          <h2 className="resume__title">Download my resume</h2>
          <p className="resume__desc">
            Get a detailed overview of my experience, skills, and qualifications.
          </p>
          <motion.a
            href={personalInfo.resumeUrl}
            className="resume__btn"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <FiDownload size={16} />
            Download Resume
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
