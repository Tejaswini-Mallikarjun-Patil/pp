import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Card from './Card';
import '../styles/Experience.css';

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading eyebrow={experience.eyebrow} title={experience.title} />

        <div className="timeline">
          {experience.items.map((item) => (
            <Card key={`${item.role}-${item.period}`} className="timeline-item">
              <span className="timeline-marker" aria-hidden="true" />
              <div className="timeline-header">
                <h3 className="timeline-role">{item.role}</h3>
                <span className="timeline-date">{item.period}</span>
              </div>
              <p className="timeline-company">{item.company}</p>
              <ul className="bullet-list">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
