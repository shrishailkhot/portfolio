import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiServer, FiCloud, FiAward } from 'react-icons/fi';
import { personalInfo } from '../../data/personal';
import './About.scss';

const icons = [FiCode, FiAward, FiServer, FiCloud];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="section about">
      <div className="container" ref={ref}>
        <motion.div
          className="about__header"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="about__label">About</span>
          <h2 className="about__title">A bit about me</h2>
        </motion.div>

        <div className="about__layout">
          <motion.div
            className="about__bio"
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="about__text">{personalInfo.about}</p>
          </motion.div>

          <div className="about__grid">
            {personalInfo.aboutHighlights.map((highlight, i) => {
              const Icon = icons[i] || FiCode;
              return (
                <motion.div
                  key={i}
                  className="about__card"
                  initial={{ opacity: 0, y: 16 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                >
                  <div className="about__card-icon">
                    <Icon size={16} />
                  </div>
                  <p className="about__card-text">{highlight}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
