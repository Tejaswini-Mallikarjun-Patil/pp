import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Card, { staggerContainerVariants } from './Card';
import '../styles/About.css';

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading eyebrow={about.eyebrow} title={about.title} />

        <div className="about-layout">
          <Card as="div">
            <p className="about-bio">{about.bio}</p>
          </Card>

          <motion.div
            className="facts-grid"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {about.quickFacts.map((fact) => (
              <Card key={fact.label} className="fact-card" staggered>
                <span className="fact-label">{fact.label}</span>
                <h3 className="fact-value">{fact.value}</h3>
                <p className="fact-sub">{fact.detail}</p>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
