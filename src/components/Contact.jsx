import { useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Card from './Card';
import '../styles/Contact.css';

function renderSocialIcon(iconKey) {
  if (iconKey === 'github') return <FaGithub size={18} aria-hidden="true" />;
  if (iconKey === 'linkedin') return <FaLinkedin size={18} aria-hidden="true" />;
  return <FiMail size={18} aria-hidden="true" />;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const { contact, socials } = portfolioData;
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    message: '',
    botcheck: '',
  });
  const [status, setStatus] = useState({ text: '', type: 'idle' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const triggerMailtoFallback = (name, email, message, statusText) => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    setStatus({ text: statusText, type: 'info' });
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setFormValues({ name: '', email: '', message: '', botcheck: '' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Ignore automated bot submissions that fill the hidden honeypot field
    if (formValues.botcheck) return;

    const name = formValues.name.trim();
    const email = formValues.email.trim();
    const message = formValues.message.trim();

    if (!name || !email || !message) {
      setStatus({ text: contact.form.validationError, type: 'error' });
      return;
    }

    if (!EMAIL_PATTERN.test(email)) {
      setStatus({ text: contact.form.invalidEmailError, type: 'error' });
      return;
    }

    const accessKey = (contact.web3formsAccessKey || '').trim();
    if (!accessKey) {
      triggerMailtoFallback(name, email, message, contact.form.mailtoStatus);
      return;
    }

    setIsSubmitting(true);
    setStatus({ text: contact.form.sendingLabel, type: 'info' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          message,
          subject: `Portfolio Inquiry from ${name}`,
          from_name: 'Tejaswini Patil Portfolio',
          botcheck: false,
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || `Request failed with status ${response.status}`);
      }

      setStatus({ text: contact.form.successMessage, type: 'success' });
      setFormValues({ name: '', email: '', message: '', botcheck: '' });
    } catch {
      triggerMailtoFallback(name, email, message, contact.form.errorFallbackMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading eyebrow={contact.eyebrow} title={contact.title} />

        <div className="contact-grid">
          <Card as="div">
            <p className="contact-lead">{contact.message}</p>

            <div className="contact-direct">
              <a href={`mailto:${contact.email}`} className="btn btn-primary">
                <FiMail size={17} aria-hidden="true" />
                {contact.email}
              </a>
            </div>

            <div className="social-row" aria-label="Contact social links">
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
          </Card>

          <Card as="div">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              {/* Hidden honeypot field for spam protection */}
              <input
                type="text"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                className="form-honeypot"
                aria-hidden="true"
                value={formValues.botcheck}
                onChange={handleChange}
              />

              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">
                  {contact.form.nameLabel}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  className="form-input"
                  placeholder={contact.form.namePlaceholder}
                  value={formValues.name}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">
                  {contact.form.emailLabel}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  className="form-input"
                  placeholder={contact.form.emailPlaceholder}
                  value={formValues.email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  {contact.form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="form-textarea"
                  placeholder={contact.form.messagePlaceholder}
                  value={formValues.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                {isSubmitting ? contact.form.sendingLabel : contact.form.submitLabel}
              </button>

              <p
                className={`form-status form-status--${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.text}
              </p>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
