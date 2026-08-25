import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skillCategories } from '../../data/skills';
import './Skills.scss';

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="section skills">
      <div className="container" ref={ref}>
        <motion.div
          className="skills__header"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="skills__label">Skills</span>
          <h2 className="skills__title">Tech stack</h2>
          <p className="skills__subtitle">
            Technologies I use to build reliable, scalable software.
          </p>
        </motion.div>

        <div className="skills__categories">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              className="skills__category"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + catIdx * 0.08 }}
            >
              <h3 className="skills__category-title">{category.title}</h3>
              <div className="skills__grid">
                {category.skills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    className="skills__item"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.25 + catIdx * 0.08 + i * 0.04 }}
                  >
                    <span className="skills__item-name">{skill.name}</span>
                    <div className="skills__item-bar">
                      <motion.div
                        className="skills__item-fill"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{
                          duration: 0.8,
                          delay: 0.4 + catIdx * 0.08 + i * 0.04,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
