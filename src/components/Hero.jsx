import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiArrowRight, FiDownload, FiMail } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import { useTypewriter } from '../hooks/useTypewriter';
import RobotMascot from './RobotMascot';
import '../styles/Hero.css';

function renderSocialIcon(iconKey) {
  if (iconKey === 'github') return <FaGithub size={18} aria-hidden="true" />;
  if (iconKey === 'linkedin') return <FaLinkedin size={18} aria-hidden="true" />;
  return <FiMail size={18} aria-hidden="true" />;
}

export default function Hero() {
  const { hero, brand, socials } = portfolioData;
  const { text: typedRole, reducedMotion } = useTypewriter(hero.typingRoles);
  const [imgError, setImgError] = useState(false);

  return (
    <section className="hero" aria-label="Introduction">
      <div className="container hero-grid">
        <motion.div
          className="hero-visual-stage"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <RobotMascot />

          <motion.div
            className="hero-photo-float"
            animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="hero-photo-frame">
              {!imgError ? (
                <img
                  src={hero.photoUrl}
                  alt={hero.photoAlt}
                  className="hero-photo"
                  width="150"
                  height="150"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="hero-photo-fallback" aria-label={hero.photoAlt}>
                  {brand.initials}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{hero.statusBadge}</span>
          </div>

          <p className="hero-greeting">{hero.greeting}</p>
          <h1 className="hero-name">{hero.name}</h1>
          <p className="hero-headline">{hero.headline}</p>

          <p className="hero-role-line" aria-live="polite">
            <span className="typing-text">{typedRole}</span>
            {!reducedMotion && <span className="typing-cursor" aria-hidden="true" />}
          </p>

          <p className="hero-intro">{hero.intro}</p>

          <div className="hero-ctas">
            <a href={hero.ctas.projects.href} className="btn btn-primary">
              {hero.ctas.projects.label}
              <FiArrowRight size={17} aria-hidden="true" />
            </a>
            <a href={hero.ctas.cv.href} download className="btn btn-secondary">
              <FiDownload size={17} aria-hidden="true" />
              {hero.ctas.cv.label}
            </a>
            <a href={hero.ctas.contact.href} className="btn btn-secondary">
              {hero.ctas.contact.label}
            </a>
          </div>

          <div className="social-row" aria-label="Social links">
            {socials.map((item) => {
              const isExternal = item.url.startsWith('http');
              return (
                <a
                  key={item.name}
                  href={item.url}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="social-link"
                  aria-label={item.name}
                  title={item.name}
                >
                  {renderSocialIcon(item.icon)}
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
