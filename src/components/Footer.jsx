import { FiArrowUp } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import '../styles/Footer.css';

export default function Footer() {
  const { footer } = portfolioData;

  const handleBackToTop = (event) => {
    event.preventDefault();
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copy">{footer.copyright}</p>
        <a
          href="#top"
          className="btn btn-secondary btn-sm"
          onClick={handleBackToTop}
          aria-label={footer.backToTopLabel}
        >
          {footer.backToTopLabel}
          <FiArrowUp size={16} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
