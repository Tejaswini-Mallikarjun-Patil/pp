import { useEffect, useMemo, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { useActiveSection } from '../hooks/useActiveSection';
import '../styles/Navbar.css';

export default function Navbar() {
  const { brand, nav } = portfolioData;
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const sectionIds = useMemo(() => nav.links.map((item) => item.id), [nav.links]);
  const { activeId, scrollToSection } = useActiveSection(sectionIds);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (event, id) => {
    event.preventDefault();
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="site-header">
      <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />
      <div className="container nav-container">
        <a
          href="#top"
          className="nav-logo"
          aria-label={brand.homeAriaLabel}
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            const prefersReduced =
              window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
          }}
        >
          <span className="nav-logo-badge">{brand.initials}</span>
        </a>

        <nav className="nav-desktop" aria-label="Primary Navigation">
          {nav.links.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeId === item.id ? 'active' : ''}`}
              aria-current={activeId === item.id ? 'location' : undefined}
              onClick={(e) => handleLinkClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            aria-pressed={theme === 'light'}
          >
            {theme === 'dark' ? <FiSun size={18} aria-hidden="true" /> : <FiMoon size={18} aria-hidden="true" />}
          </button>

          <a
            href={nav.resumeUrl}
            download
            className="btn btn-primary btn-sm nav-resume-desktop"
          >
            {nav.resumeLabel}
          </a>

          <button
            type="button"
            className="icon-btn hamburger-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
          >
            {menuOpen ? <FiX size={18} aria-hidden="true" /> : <FiMenu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-menu" className="mobile-menu" aria-label="Mobile Navigation">
          {nav.links.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeId === item.id ? 'active' : ''}`}
              aria-current={activeId === item.id ? 'location' : undefined}
              onClick={(e) => handleLinkClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={nav.resumeUrl}
            download
            className="btn btn-primary btn-sm mobile-resume-btn"
            onClick={() => setMenuOpen(false)}
          >
            {nav.resumeLabel}
          </a>
        </nav>
      )}
    </header>
  );
}
