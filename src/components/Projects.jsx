import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { FiExternalLink } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Card, { staggerContainerVariants } from './Card';
import Tag from './Tag';
import '../styles/Projects.css';

export default function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading eyebrow={projects.eyebrow} title={projects.title} />

        <motion.div
          className="projects-grid"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {projects.items.map((project) => (
            <Card key={project.title} className="project-card" staggered>
              <div>
                <div className="project-top">
                  <span className="project-year">{project.year}</span>
                  {project.badge && <Tag variant="badge">{project.badge}</Tag>}
                </div>
                <h3 className="project-title">{project.title}</h3>
                <ul className="bullet-list project-points">
                  {project.bullets.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="project-footer">
                <div className="chip-list">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>

                <div className="project-actions">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <FaGithub size={16} aria-hidden="true" />
                      {projects.githubButtonLabel}
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <FiExternalLink size={16} aria-hidden="true" />
                      {projects.demoButtonLabel}
                    </a>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
