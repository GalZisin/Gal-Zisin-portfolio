import { type FormEvent, type ReactNode, useState } from 'react';
import {
  FaCheck,
  FaCopy,
  FaEnvelope,
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaUser,
} from 'react-icons/fa';
import { PROFILE, type SocialLink } from '../data/profile';

const SOCIAL_ICONS: Record<SocialLink['platform'], ReactNode> = {
  github: <FaGithub aria-hidden="true" />,
  linkedin: <FaLinkedin aria-hidden="true" />,
  facebook: <FaFacebook aria-hidden="true" />,
};

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatus({
        type: 'error',
        text: `Could not copy automatically. Email me at ${PROFILE.email}.`,
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );

    setStatus({
      type: 'success',
      text: 'Opening your email app with your message pre-filled. You can also copy my email directly.',
    });
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      className="section section-dark contact"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="max-width">
        <div className="section-header">
          <h2 id="contact-heading" className="section-title">
            Contact Me
          </h2>
          <p className="section-subtitle">Get in touch</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3 className="contact-heading">Let&apos;s build something together</h3>
            <p className="contact-text">
              Feel free to reach out for full-stack opportunities, collaborations, or questions
              about my projects.
            </p>

            <ul className="contact-details">
              <li className="contact-row">
                <span className="contact-icon">
                  <FaUser aria-hidden="true" />
                </span>
                <div>
                  <span className="contact-label">Name</span>
                  <span className="contact-value">{PROFILE.name}</span>
                </div>
              </li>

              <li className="contact-row">
                <span className="contact-icon">
                  <FaMapMarkerAlt aria-hidden="true" />
                </span>
                <div>
                  <span className="contact-label">Location</span>
                  <span className="contact-value">{PROFILE.location}</span>
                </div>
              </li>

              <li className="contact-row">
                <span className="contact-icon">
                  <FaEnvelope aria-hidden="true" />
                </span>
                <div className="contact-email-wrap">
                  <span className="contact-label">Email</span>
                  <div className="email-action-row">
                    <a className="contact-value contact-email-link" href={`mailto:${PROFILE.email}`}>
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      className="icon-copy-btn"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      title="Copy email address"
                    >
                      {copied ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
                      <span>{copied ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              </li>
            </ul>

            <div className="social-links" aria-label="Social media profiles">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="social-link"
                >
                  {SOCIAL_ICONS[social.platform]}
                </a>
              ))}
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Tell me about your project or opportunity..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-full">
              <FaPaperPlane aria-hidden="true" />
              <span>Send Message</span>
            </button>

            {status && (
              <p
                className={`form-status ${status.type}`}
                role={status.type === 'error' ? 'alert' : 'status'}
              >
                {status.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
