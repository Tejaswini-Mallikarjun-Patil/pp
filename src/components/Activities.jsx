import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Card, { staggerContainerVariants } from './Card';
import '../styles/Activities.css';

export default function Activities() {
  const { activities } = portfolioData;

  return (
    <section id="activities" className="section">
      <div className="container">
        <SectionHeading eyebrow={activities.eyebrow} title={activities.title} />

        <motion.div
          className="activities-grid"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {activities.items.map((item) => (
            <Card key={item.title} className="activity-card" staggered>
              <div className="activity-header">
                <h3 className="activity-title">{item.title}</h3>
                <span className="activity-year">{item.year}</span>
              </div>
              <p className="activity-desc">{item.description}</p>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
