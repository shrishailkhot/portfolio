import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMapPin, FiCalendar } from 'react-icons/fi';
import { experiences } from '../../data/experience';
import './Experience.scss';

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="section experience">
      <div className="container" ref={ref}>
        <motion.div
          className="experience__header"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="experience__label">Experience</span>
          <h2 className="experience__title">Where I've worked</h2>
        </motion.div>

        <div className="experience__timeline">
          <div className="experience__line" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              className="experience__item"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
            >
              <div className="experience__marker">
                <div className="experience__dot" />
              </div>

              <div className="experience__card">
                <div className="experience__card-top">
                  <div>
                    <span className="experience__period">
                      <FiCalendar size={12} />
                      {exp.period}
                    </span>
                    <h3 className="experience__role">{exp.role}</h3>
                    <p className="experience__company">{exp.company}</p>
                  </div>
                  <span className="experience__location">
                    <FiMapPin size={12} />
                    {exp.location}
                  </span>
                </div>

                <ul className="experience__list">
                  {exp.description.map((item, j) => (
                    <li key={j} className="experience__list-item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
