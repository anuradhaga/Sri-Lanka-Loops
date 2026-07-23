'use client';

import { useState } from 'react';
import styles from './NewsletterSection.module.css';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000)); // simulate API call
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <section className={styles.section} id="newsletter" aria-labelledby="newsletter-title">
      <div className={styles.bgDecor} aria-hidden="true">
        <span>🌴</span>
        <span>🌊</span>
        <span>🐘</span>
        <span>🌺</span>
      </div>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.content}>
            <span className="section-label" style={{ color: 'var(--color-gold-light)' }}>Stay Inspired</span>
            <h2 className={`section-title light`} id="newsletter-title">
              Get Sri Lanka Travel<br />
              <span style={{ color: 'var(--color-gold)' }}>Inspiration in Your Inbox</span>
            </h2>
            <span className="divider-gold" />
            <p className="section-subtitle light" style={{ margin: '16px 0 0' }}>
              Join 12,000+ Canadian travelers receiving exclusive deals, hidden gems, 
              seasonal tips, and inspiring travel stories from Sri Lanka.
            </p>

            <ul className={styles.benefits}>
              <li>✈️ Early access to exclusive Canada–Sri Lanka deals</li>
              <li>📸 Monthly photo essay from our travel experts</li>
              <li>🗺️ Free downloadable Sri Lanka travel itineraries</li>
              <li>💱 Monthly currency rate updates</li>
            </ul>
          </div>

          <div className={styles.formWrapper}>
            {submitted ? (
              <div className={styles.success}>
                <span className={styles.successIcon}>🎉</span>
                <h3>You're on the list!</h3>
                <p>Welcome to the Ceylon Dreams community. Check your inbox for a welcome gift — a free 7-day Sri Lanka itinerary!</p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <h3 className={styles.formTitle}>Subscribe Now — It's Free</h3>
                <p className={styles.formSubtitle}>Join 12,000+ Canadian subscribers</p>
                
                <div className={styles.inputGroup}>
                  <label htmlFor="nl-name" className={styles.inputLabel}>Your Name</label>
                  <input
                    id="nl-name"
                    type="text"
                    placeholder="e.g., Sarah Thompson"
                    className={styles.input}
                    aria-label="Your name"
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="nl-email" className={styles.inputLabel}>Email Address</label>
                  <input
                    id="nl-email"
                    type="email"
                    placeholder="your@email.ca"
                    className={styles.input}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    aria-label="Email address"
                  />
                </div>
                <div className={styles.inputGroup}>
                  <label htmlFor="nl-interest" className={styles.inputLabel}>I'm most interested in</label>
                  <select id="nl-interest" className={styles.select} aria-label="Travel interest">
                    <option>Beaches & Relaxation</option>
                    <option>Wildlife & Adventure</option>
                    <option>Culture & History</option>
                    <option>Food & Cuisine</option>
                    <option>Everything!</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                  style={{ width: '100%', justifyContent: 'center', padding: '16px' }}
                  aria-label="Subscribe to newsletter"
                >
                  {loading ? '⏳ Subscribing...' : '🌴 Subscribe & Get Free Itinerary'}
                </button>

                <p className={styles.privacy}>
                  🔒 No spam, ever. Unsubscribe anytime. We respect your privacy.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
