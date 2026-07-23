'use client';

import { useState, useRef } from 'react';
import styles from './ContactPage.module.css';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', city: '', tripType: '', dates: '', budget: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // In production, integrate with EmailJS here:
    // emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
    await new Promise(r => setTimeout(r, 1500));
    setSubmitted(true);
    setLoading(false);
  };

  const contacts = [
    { icon: '📧', label: 'Email', value: 'hello@ceylondreams.ca', href: 'mailto:hello@ceylondreams.ca' },
    { icon: '📞', label: 'Phone (Canada Toll-Free)', value: '+1 (800) 555-CEYLON', href: 'tel:+18005552395' },
    { icon: '⏰', label: 'Hours (Eastern Time)', value: 'Mon–Fri: 9am–6pm ET' },
    { icon: '🌐', label: 'Response Time', value: 'Within 24 hours' },
  ];

  return (
    <>
      {/* Hero */}
      <div className={styles.hero}>
        <div className="container">
          <span className="section-label">We're Here to Help</span>
          <h1 className="section-title light" style={{ marginTop: '8px' }}>
            Plan Your <span className="text-gold">Dream Trip</span>
          </h1>
          <span className="divider-gold centered" style={{ margin: '12px auto' }} />
          <p className="section-subtitle light">
            Our Canadian-based travel experts are ready to craft the perfect Sri Lanka journey for you.
          </p>
        </div>
      </div>

      {/* Contact Body */}
      <section className={styles.section}>
        <div className="container">
          <div className={styles.grid}>
            {/* Left: Info */}
            <div className={styles.infoCol}>
              <h2 className={styles.infoTitle}>Talk to a Sri Lanka Expert</h2>
              <p className={styles.infoText}>
                Our team has personally explored every corner of Sri Lanka. We'll help you plan 
                an unforgettable trip tailored to your budget, interests, and travel style.
              </p>

              <div className={styles.contacts}>
                {contacts.map((c, i) => (
                  <div key={i} className={styles.contactItem}>
                    <span className={styles.contactIcon}>{c.icon}</span>
                    <div>
                      <span className={styles.contactLabel}>{c.label}</span>
                      {c.href ? (
                        <a href={c.href} className={styles.contactValue}>{c.value}</a>
                      ) : (
                        <span className={styles.contactValue}>{c.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.guarantees}>
                <h3 className={styles.guaranteeTitle}>Our Promise to You</h3>
                <ul className={styles.guaranteeList}>
                  <li>✅ Free, no-obligation trip consultation</li>
                  <li>✅ Canadian team with Sri Lanka expertise</li>
                  <li>✅ Custom itineraries tailored to you</li>
                  <li>✅ 24/7 in-destination support</li>
                  <li>✅ Price match guarantee</li>
                </ul>
              </div>
            </div>

            {/* Right: Form */}
            <div className={styles.formCol}>
              {submitted ? (
                <div className={styles.success}>
                  <span style={{ fontSize: '4rem' }}>🎉</span>
                  <h2>Request Received!</h2>
                  <p>
                    Thank you, {formData.name || 'friend'}! Our Sri Lanka expert will contact you within 24 hours 
                    with a personalized trip proposal. Check your inbox at <strong>{formData.email}</strong>.
                  </p>
                  <p style={{ marginTop: '16px' }}>
                    In the meantime, browse our <a href="/gallery" style={{ color: 'var(--color-ocean)', fontWeight: 600 }}>photo gallery</a> or 
                    read about <a href="/destinations" style={{ color: 'var(--color-ocean)', fontWeight: 600 }}>our top destinations</a>.
                  </p>
                </div>
              ) : (
                <form className={styles.form} onSubmit={handleSubmit}>
                  <h2 className={styles.formTitle}>Request Your Free Trip Consultation</h2>

                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label htmlFor="name" className={styles.label}>Full Name *</label>
                      <input id="name" name="name" type="text" required
                        placeholder="Sarah Thompson" className={styles.input}
                        value={formData.name} onChange={handleChange} />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="email" className={styles.label}>Email Address *</label>
                      <input id="email" name="email" type="email" required
                        placeholder="sarah@email.ca" className={styles.input}
                        value={formData.email} onChange={handleChange} />
                    </div>
                  </div>

                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label htmlFor="phone" className={styles.label}>Phone Number</label>
                      <input id="phone" name="phone" type="tel"
                        placeholder="+1 (416) 555-0000" className={styles.input}
                        value={formData.phone} onChange={handleChange} />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="city" className={styles.label}>City/Province</label>
                      <select id="city" name="city" className={styles.select}
                        value={formData.city} onChange={handleChange}>
                        <option value="">Select your city</option>
                        <option>Toronto, ON</option>
                        <option>Vancouver, BC</option>
                        <option>Montreal, QC</option>
                        <option>Calgary, AB</option>
                        <option>Ottawa, ON</option>
                        <option>Edmonton, AB</option>
                        <option>Winnipeg, MB</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label htmlFor="tripType" className={styles.label}>Trip Type</label>
                      <select id="tripType" name="tripType" className={styles.select}
                        value={formData.tripType} onChange={handleChange}>
                        <option value="">Select trip type</option>
                        <option>Honeymoon / Romantic</option>
                        <option>Family Vacation</option>
                        <option>Solo Adventure</option>
                        <option>Friends Group</option>
                        <option>Cultural Tour</option>
                        <option>Wildlife Safari</option>
                        <option>Beach Holiday</option>
                        <option>Custom / Multiple</option>
                      </select>
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="budget" className={styles.label}>Approximate Budget</label>
                      <select id="budget" name="budget" className={styles.select}
                        value={formData.budget} onChange={handleChange}>
                        <option value="">Select budget range</option>
                        <option>CA$2,000 – $3,500 per person</option>
                        <option>CA$3,500 – $5,000 per person</option>
                        <option>CA$5,000 – $8,000 per person</option>
                        <option>CA$8,000+ per person (luxury)</option>
                        <option>Flexible / Let you advise</option>
                      </select>
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="dates" className={styles.label}>Preferred Travel Dates</label>
                    <input id="dates" name="dates" type="text"
                      placeholder="e.g., December 2026 – January 2027, or flexible" className={styles.input}
                      value={formData.dates} onChange={handleChange} />
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="message" className={styles.label}>Tell us about your dream trip *</label>
                    <textarea id="message" name="message" required rows={5}
                      placeholder="What experiences are you most excited about? Any special requests or requirements?"
                      className={styles.textarea}
                      value={formData.message} onChange={handleChange} />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    disabled={loading}
                    style={{ width: '100%', justifyContent: 'center' }}
                    id="contact-submit-btn"
                  >
                    {loading ? '⏳ Sending your request...' : '✈️ Send Trip Request — It\'s Free!'}
                  </button>

                  <p style={{ textAlign: 'center', fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: '12px' }}>
                    🔒 Your information is completely secure. No spam, ever.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
