import { motion } from 'framer-motion';
import { FiCalendar, FiMapPin } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Card, { staggerContainerVariants } from './Card';
import Tag from './Tag';
import '../styles/Experience.css';

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading eyebrow={experience.eyebrow} title={experience.title} />

        <motion.div
          className="timeline"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {experience.items.map((item) => (
            <Card key={`${item.role}-${item.company}`} className="timeline-item" staggered>
              <span className="timeline-marker" aria-hidden="true">
                <span className="timeline-marker-dot" />
              </span>

              <div className="timeline-header">
                <div className="timeline-title-group">
                  <h3 className="timeline-role">{item.role}</h3>
                  <p className="timeline-company">{item.company}</p>
                </div>

                {item.badge && (
                  <span
                    className={`timeline-status-badge ${
                      item.badge === 'CURRENT' ? 'timeline-status-badge--current' : ''
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </div>

              {(item.period || item.location) && (
                <div className="timeline-meta">
                  {item.period && (
                    <span className="timeline-meta-item">
                      <FiCalendar size={14} aria-hidden="true" />
                      <span>{item.period}</span>
                    </span>
                  )}
                  {item.location && (
                    <span className="timeline-meta-item">
                      <FiMapPin size={14} aria-hidden="true" />
                      <span>{item.location}</span>
                    </span>
                  )}
                </div>
              )}

              {item.bullets?.length > 0 && (
                <ul className="bullet-list timeline-bullets">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}

              {item.tags?.length > 0 && (
                <div className="timeline-tags">
                  {item.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              )}
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
