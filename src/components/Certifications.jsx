import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Card, { staggerContainerVariants } from './Card';
import '../styles/Certifications.css';

export default function Certifications() {
  const { certifications } = portfolioData;

  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionHeading eyebrow={certifications.eyebrow} title={certifications.title} />

        <motion.div
          className="certs-grid"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {certifications.items.map((cert) => (
            <Card key={cert.title} staggered>
              <p className="cert-issuer">
                {cert.issuer} · {cert.year}
              </p>
              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-desc">{cert.description}</p>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
