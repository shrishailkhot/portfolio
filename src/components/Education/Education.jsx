import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBookOpen } from 'react-icons/fi';
import { education } from '../../data/experience';
import './Education.scss';

export default function Education() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="education" className="section education">
      <div className="container" ref={ref}>
        <motion.div
          className="education__header"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="education__label">Education</span>
          <h2 className="education__title">Background</h2>
        </motion.div>

        <div className="education__list">
          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              className="education__card"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.08 }}
            >
              <div className="education__card-left">
                <div className="education__icon">
                  <FiBookOpen size={16} />
                </div>
                <span className="education__period">{edu.period}</span>
              </div>
              <div className="education__card-content">
                <h3 className="education__degree">{edu.degree}</h3>
                <p className="education__institution">{edu.institution}</p>
                {edu.highlights && (
                  <ul className="education__highlights">
                    {edu.highlights.map((h, j) => (
                      <li key={j}>{h}</li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
