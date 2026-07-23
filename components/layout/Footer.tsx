'use client';

import Link from 'next/link';
import styles from './Footer.module.css';

const footerLinks = {
  Explore: [
    { href: '/destinations', label: 'Destinations' },
    { href: '/gallery', label: 'Photo Gallery' },
    { href: '/gallery/videos', label: 'Video Gallery' },
    { href: '/experiences', label: 'Experiences' },
  ],
  'Plan Your Trip': [
    { href: '/travel-tips', label: 'Travel Tips' },
    { href: '/packages', label: 'Tour Packages' },
    { href: '/travel-tips#visa', label: 'Visa Information' },
    { href: '/travel-tips#flights', label: 'Flights from Canada' },
  ],
  Connect: [
    { href: '/contact', label: 'Contact Us' },
    { href: '/contact#newsletter', label: 'Newsletter' },
    { href: '/about', label: 'About Us' },
  ],
};

const socialLinks = [
  { href: 'https://instagram.com', label: 'Instagram', icon: '📸' },
  { href: 'https://facebook.com', label: 'Facebook', icon: '👥' },
  { href: 'https://youtube.com', label: 'YouTube', icon: '▶️' },
  { href: 'https://pinterest.com', label: 'Pinterest', icon: '📌' },
];

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      {/* Wave Divider */}
      <div className={styles.wave}>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="var(--color-dark)" />
        </svg>
      </div>

      <div className={styles.footerBody}>
        <div className={styles.container}>
          {/* Brand Column */}
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoIcon}>🌴</span>
              <div>
                <span className={styles.logoMain}>Ceylon Dreams</span>
                <span className={styles.logoSub}>Sri Lanka Tourism</span>
              </div>
            </Link>
            <p className={styles.tagline}>
              Crafting unforgettable journeys to the Pearl of the Indian Ocean — 
              curated especially for Canadian travellers.
            </p>
            <div className={styles.socialLinks}>
              {socialLinks.map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer"
                  className={styles.socialLink} aria-label={s.label}>
                  <span>{s.icon}</span>
                </a>
              ))}
            </div>
            <div className={styles.canada}>
              <span>🍁</span>
              <span>Proudly serving Canada</span>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className={styles.linkCol}>
              <h3 className={styles.colTitle}>{title}</h3>
              <ul className={styles.linkList}>
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={styles.footerLink}>
                      <span className={styles.linkArrow}>›</span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter Column */}
          <div className={styles.newsletterCol}>
            <h3 className={styles.colTitle}>Get Inspired</h3>
            <p className={styles.newsletterText}>
              Receive travel tips, hidden gems, and exclusive deals for Sri Lanka directly to your inbox.
            </p>
            <form className={styles.newsletterForm} onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className={styles.emailInput}
                aria-label="Email address for newsletter"
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottomBar}>
        <div className={styles.container}>
          <div className={styles.bottomInner}>
            <p className={styles.copyright}>
              © {new Date().getFullYear()} Ceylon Dreams. All rights reserved.
            </p>
            <div className={styles.bottomLinks}>
              <Link href="/privacy" className={styles.bottomLink}>Privacy Policy</Link>
              <Link href="/terms" className={styles.bottomLink}>Terms of Use</Link>
              <Link href="/accessibility" className={styles.bottomLink}>Accessibility</Link>
            </div>
            <p className={styles.madeWith}>
              Made with ❤️ for Sri Lanka
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
