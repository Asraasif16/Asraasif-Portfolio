import React, { useState } from 'react';

const initialForm = {
  from_name: '',
  from_email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [isSending, setIsSending] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: '', message: '' });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: 'error',
        message: 'The contact form is not connected yet. Please configure the EmailJS settings.',
      });
      return;
    }

    setIsSending(true);

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          template_params: {
            from_name: formData.from_name.trim(),
            from_email: formData.from_email.trim(),
            subject: formData.subject.trim(),
            message: formData.message.trim(),
            reply_to: formData.from_email.trim(),
          },
        }),
      });

      if (!response.ok) {
        throw new Error('EmailJS could not send your message. Please try again.');
      }

      setFormData(initialForm);
      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully. I will get back to you soon.',
      });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.message || 'Something went wrong. Please try again later.',
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="contact-copy">
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>Let's work <span>together.</span></h2>
          <p className="contact-intro">
            Have a job opportunity, a project idea, or just want to connect?
            I'd love to hear from you. Send me a message and I'll get back to you soon.
          </p>

          <div className="contact-points">
            <div className="contact-point">
              <span className="contact-point-icon" aria-hidden="true">✉</span>
              <div>
                <strong>Email</strong>
                <p>Send your message directly through this form.</p>
              </div>
            </div>
            <div className="contact-point">
              <span className="contact-point-icon" aria-hidden="true">↗</span>
              <div>
                <strong>Opportunities</strong>
                <p>Open to suitable roles and collaborations.</p>
              </div>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form-heading">
            <span className="contact-form-kicker">SEND A MESSAGE</span>
            <h3>Tell me about it.</h3>
            <p>Fill out the form below. I'll be happy to hear from you.</p>
          </div>

          <div className="form-field">
            <label htmlFor="contact-name">Your name</label>
            <input
              id="contact-name"
              type="text"
              name="from_name"
              placeholder="e.g. John Smith"
              value={formData.from_name}
              onChange={handleChange}
              autoComplete="name"
              maxLength={100}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-email">Email address</label>
            <input
              id="contact-email"
              type="email"
              name="from_email"
              placeholder="you@example.com"
              value={formData.from_email}
              onChange={handleChange}
              autoComplete="email"
              maxLength={150}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              type="text"
              name="subject"
              placeholder="What would you like to discuss?"
              value={formData.subject}
              onChange={handleChange}
              maxLength={150}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-message">Your message</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleChange}
              rows={5}
              maxLength={3000}
              required
            />
          </div>

          {status.message && (
            <p className={`form-status ${status.type}`} role="status" aria-live="polite">
              {status.message}
            </p>
          )}

          <button className="contact-submit" type="submit" disabled={isSending}>
            <span>{isSending ? 'Sending message...' : 'Send message'}</span>
            <span className="contact-submit-arrow" aria-hidden="true">↗</span>
          </button>
          <p className="form-privacy-note">Your details will only be used to respond to your message.</p>
        </form>
      </div>
    </section>
  );
}
