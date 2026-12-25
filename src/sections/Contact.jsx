import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { profile } from '../data/profile.js';
import SectionHeader from '../components/common/SectionHeader.jsx';
import GlassCard from '../components/common/GlassCard.jsx';
import Reveal from '../components/common/Reveal.jsx';
import { GitHubIcon, LinkedInIcon } from '../components/common/SocialIcons.jsx';
import styles from './Contact.module.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const nextErrors = {};

  if (!values.name.trim()) {
    nextErrors.name = 'Please enter your name.';
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail) {
    nextErrors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    nextErrors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    nextErrors.subject = 'Please enter a subject.';
  }

  if (values.message.trim().length < 10) {
    nextErrors.message = 'Please enter at least 10 characters.';
  }

  return nextErrors;
}

function defaultMailtoRedirect(mailtoUrl) {
  if (typeof window !== 'undefined') {
    window.location.assign(mailtoUrl);
  }
}

export default function Contact({
  endpoint = import.meta.env.VITE_CONTACT_ENDPOINT,
  onMailtoRedirect = defaultMailtoRedirect,
}) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    let didCopy = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy && typeof document !== 'undefined') {
      try {
        const helper = document.createElement('textarea');
        helper.value = profile.email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.select();
        didCopy = document.execCommand?.('copy') ?? false;
        document.body.removeChild(helper);
      } catch {
        didCopy = false;
      }
    }

    if (didCopy) {
      setCopied(true);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2500);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (formData.website.trim()) {
      return;
    }

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus(null);
      return;
    }

    const sanitized = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    const trimmedEndpoint = typeof endpoint === 'string' ? endpoint.trim() : '';

    if (trimmedEndpoint) {
      setIsSubmitting(true);
      setSubmitStatus(null);

      try {
        const response = await fetch(trimmedEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(sanitized),
        });

        if (!response.ok) {
          throw new Error('Request failed');
        }

        setFormData(INITIAL_FORM);
        setErrors({});
        setSubmitStatus({
          type: 'success',
          text: 'Thank you! Your message has been sent successfully.',
        });
      } catch {
        setSubmitStatus({
          type: 'error',
          text: `Unable to send via the form service right now. Please email ${profile.email} directly.`,
        });
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    const mailtoBody = `Name: ${sanitized.name}\nEmail: ${sanitized.email}\n\n${sanitized.message}`;
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      sanitized.subject
    )}&body=${encodeURIComponent(mailtoBody)}`;

    onMailtoRedirect(mailtoUrl);
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmitStatus({
      type: 'success',
      text: 'Your email client has been prepared with your message.',
      mailtoUrl,
    });
  };

  return (
    <section id="contact" className="container section" aria-labelledby="contact-heading">
      <Reveal>
        <SectionHeader
          id="contact-heading"
          eyebrow="06 / CONTACT"
          title="Get In Touch"
          subtitle="Connect directly by email, social profiles, or send a message below."
        />
      </Reveal>

      <Reveal delay={0.08} className={styles.grid}>
        <GlassCard className={styles.infoCard} hoverable={false}>
          <div>
            <h3 className={styles.cardTitle}>Direct Contact</h3>
            <p className={styles.cardLead}>
              Always happy to connect about software engineering, full-stack development, or
              collaboration.
            </p>
          </div>

          <div className={styles.infoList}>
            <div className={styles.infoItem}>
              <div className={styles.infoLabelRow}>
                <Mail size={14} aria-hidden="true" />
                <span>Email</span>
              </div>

              <div className={styles.emailRow}>
                <a href={`mailto:${profile.email}`} className={styles.infoLink}>
                  {profile.email}
                </a>

                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  <span>{copied ? 'Copied' : 'Copy Email'}</span>
                </button>
              </div>

              <p className={styles.copyFeedback} aria-live="polite">
                {copied ? 'Email copied to clipboard.' : ''}
              </p>
            </div>

            <div className={styles.infoItem}>
              <div className={styles.infoLabelRow}>
                <MapPin size={14} aria-hidden="true" />
                <span>Location</span>
              </div>
              <span className={styles.infoValue}>{profile.location}</span>
            </div>
          </div>

          <div className={styles.socialGroup}>
            <span className={styles.infoLabelRow}>Profiles</span>
            <div className={styles.socialLinks}>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="GitHub profile"
              >
                <GitHubIcon size={17} />
                <span>GitHub</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="LinkedIn profile"
              >
                <LinkedInIcon size={17} />
                <span>LinkedIn</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {profile.showCvDownload ? (
            <a href={profile.cvPath} download className={styles.cvDownload}>
              <Download size={17} aria-hidden="true" />
              <span>Download CV</span>
            </a>
          ) : null}
        </GlassCard>

        <GlassCard className={styles.formCard} hoverable={false}>
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.honeypot} aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                type="text"
                name="website"
                value={formData.website}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className={styles.rowTwo}>
              <div className={styles.field}>
                <label htmlFor="contact-name" className={styles.label}>
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  required
                />
                {errors.name ? (
                  <p id="contact-name-error" className={styles.fieldError}>
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-email" className={styles.label}>
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  required
                />
                {errors.email ? (
                  <p id="contact-email-error" className={styles.fieldError}>
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-subject" className={styles.label}>
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project collaboration or inquiry"
                className={`${styles.input} ${errors.subject ? styles.inputError : ''}`}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                required
              />
              {errors.subject ? (
                <p id="contact-subject-error" className={styles.fieldError}>
                  {errors.subject}
                </p>
              ) : null}
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-message" className={styles.label}>
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message (minimum 10 characters)..."
                className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                required
              />
              {errors.message ? (
                <p id="contact-message-error" className={styles.fieldError}>
                  {errors.message}
                </p>
              ) : null}
            </div>

            {submitStatus ? (
              <div
                role="status"
                aria-live="polite"
                className={`${styles.statusBanner} ${
                  submitStatus.type === 'error' ? styles.statusError : styles.statusSuccess
                }`}
              >
                {submitStatus.type === 'error' ? (
                  <AlertCircle size={18} aria-hidden="true" />
                ) : (
                  <CheckCircle2 size={18} aria-hidden="true" />
                )}
                <span>
                  {submitStatus.text}
                  {submitStatus.mailtoUrl ? (
                    <a href={submitStatus.mailtoUrl} className={styles.mailtoFallbackLink}>
                      Open email client
                    </a>
                  ) : null}
                </span>
              </div>
            ) : null}

            <div>
              <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                <Send size={16} aria-hidden="true" />
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>
          </form>
        </GlassCard>
      </Reveal>
    </section>
  );
}
