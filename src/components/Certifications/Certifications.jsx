import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiAward } from 'react-icons/fi';
import { certifications } from '../../data/experience';
import './Certifications.scss';

export default function Certifications() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="certifications" className="section certifications">
      <div className="container" ref={ref}>
        <motion.div
          className="certifications__header"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="certifications__label">Certifications</span>
          <h2 className="certifications__title">Credentials</h2>
        </motion.div>

        <div className="certifications__grid">
          {certifications.map((cert, i) => (
            <motion.a
              key={cert.id}
              href={cert.url}
              className="certifications__card"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.06 }}
            >
              <div className="certifications__icon">
                <FiAward size={16} />
              </div>
              <div className="certifications__content">
                <h3 className="certifications__name">{cert.name}</h3>
                <div className="certifications__meta">
                  <span>{cert.issuer}</span>
                  <span className="certifications__dot" />
                  <span>{cert.date}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
