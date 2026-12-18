import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Card, { staggerContainerVariants } from './Card';
import Tag from './Tag';
import '../styles/Skills.css';

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading eyebrow={skills.eyebrow} title={skills.title} />

        <motion.div
          className="skills-grid"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {skills.categories.map((group) => (
            <Card key={group.category} staggered>
              <h3 className="skill-category-title">
                <span className="skill-category-dot" aria-hidden="true" />
                {group.category}
              </h3>
              <div className="chip-list">
                {group.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
