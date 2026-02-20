import React, { useRef, useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const Contact = () => {
  const sectionRef = useScrollReveal();
  const formRef = useRef();
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(''); // 'success' | 'error' | 'activate' | ''

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus('');

    const formData = new FormData(formRef.current);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');

    try {
      const response = await fetch('https://formsubmit.co/ajax/sansay2468@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          Name: name,
          Email: email,
          Subject: subject,
          Message: message,
          _subject: `New Portfolio Message from ${name}: ${subject}`,
          _replyto: email,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json();

      if (data.success === 'true' || (data.message && data.message.includes('Activation'))) {
        setSending(false);
        setStatus('success');
        formRef.current.reset();
        setTimeout(() => setStatus(''), 6000);
      } else {
        throw new Error('Failed');
      }
    } catch (err) {
      setSending(false);
      setStatus('error');
      setTimeout(() => setStatus(''), 6000);
    }
  };

  const handleWhatsApp = () => {
    const name = formRef.current?.querySelector('[name="name"]')?.value || '';
    const email = formRef.current?.querySelector('[name="email"]')?.value || '';
    const subject = formRef.current?.querySelector('[name="subject"]')?.value || '';
    const message = formRef.current?.querySelector('[name="message"]')?.value || '';

    const text = `Hi Mrinal! 👋\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${message}`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/917976471027?text=${encoded}`, '_blank');
  };

  return (
    <section className="section" id="contact" ref={sectionRef}>
      <div className="section-header reveal">
        <p className="section-label">Get In Touch</p>
        <h2 className="section-title shimmer-text">Let's Work Together</h2>
        <p className="section-subtitle">
          Have a project in mind? I'd love to hear about it. Let's create something amazing.
        </p>
      </div>

      <div className="contact-content">
        <div className="contact-info reveal-left stagger-2">
          <h3>Let's Talk About Your Project</h3>
          <p>
            I'm always open to discussing new projects, creative ideas or
            opportunities to be part of your vision. Feel free to reach out!
          </p>

          <div className="contact-item">
            <div className="contact-icon">📧</div>
            <div className="contact-item-text">
              <h4>Email</h4>
              <p>sansay2468@gmail.com</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">💬</div>
            <div className="contact-item-text">
              <h4>WhatsApp</h4>
              <p>+91 7976471027</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">📍</div>
            <div className="contact-item-text">
              <h4>Location</h4>
              <p>India</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">💼</div>
            <div className="contact-item-text">
              <h4>Freelance</h4>
              <p>Available for hire</p>
            </div>
          </div>
        </div>

        <form className="contact-form reveal-right stagger-3" ref={formRef} onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Your Name</label>
              <input type="text" name="name" placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label>Your Email</label>
              <input type="email" name="email" placeholder="john@example.com" required />
            </div>
          </div>
          <div className="form-group">
            <label>Subject</label>
            <input type="text" name="subject" placeholder="Project Inquiry" required />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea name="message" placeholder="Tell me about your project..." required></textarea>
          </div>

          {status === 'success' && (
            <div className="form-status success">
              🎉 Message sent successfully! ✉️ I'll get back to you soon 🚀
            </div>
          )}
          {status === 'error' && (
            <div className="form-status error">
              ❌ Something went wrong. Please try sending via WhatsApp instead!
            </div>
          )}

          <div className="contact-buttons">
            <button className="contact-btn contact-btn-email" type="submit" disabled={sending}>
              <span className="contact-btn-bg"></span>
              <span className="contact-btn-content">
                {sending ? (
                  <>
                    <svg className="contact-btn-icon spin" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                    </svg>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <svg className="contact-btn-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    <span>Send Email</span>
                    <svg className="contact-btn-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </>
                )}
              </span>
            </button>
            <button className="contact-btn contact-btn-whatsapp" type="button" onClick={handleWhatsApp}>
              <span className="contact-btn-bg"></span>
              <span className="contact-btn-content">
                <svg className="contact-btn-icon" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span>WhatsApp</span>
                <svg className="contact-btn-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
