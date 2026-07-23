'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './HeroSection.module.css';

const heroSlides = [
  {
    image: '/images/hero/sigiriya.png',
    title: 'Discover the Pearl',
    subtitle: 'of the Indian Ocean',
    tagline: 'Where ancient wonder meets tropical paradise',
    badge: 'Featured: Sigiriya Rock Fortress',
  },
  {
    image: '/images/gallery/mirissa-beach.png',
    title: 'Pristine Beaches',
    subtitle: 'Await You',
    tagline: 'Golden shores, turquoise waters, endless horizons',
    badge: 'Featured: Mirissa Beach',
  },
  {
    image: '/images/gallery/ella-train.png',
    title: 'Journey Through',
    subtitle: 'Emerald Hills',
    tagline: 'Scenic train rides through misty tea country',
    badge: 'Featured: Ella Nine Arch Bridge',
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTransitioning(true);
      setTimeout(() => {
        setCurrent((c) => (c + 1) % heroSlides.length);
        setTransitioning(false);
      }, 600);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[current];

  return (
    <section className={styles.hero} aria-label="Hero section">
      {/* Background Images */}
      <div className={styles.bgWrapper}>
        {heroSlides.map((s, i) => (
          <div
            key={i}
            className={`${styles.bgSlide} ${i === current ? styles.bgActive : ''}`}
          >
            <Image
              src={s.image}
              alt={s.badge}
              fill
              priority={i === 0}
              className={styles.bgImage}
              sizes="100vw"
            />
          </div>
        ))}
        {/* Overlay */}
        <div className={styles.overlay} />
        <div className={styles.overlayGradient} />
      </div>

      {/* Content */}
      <div className={`container ${styles.content}`}>
        <div className={`${styles.contentInner} ${transitioning ? styles.fading : ''}`}>
          {/* Badge */}
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            <span>{slide.badge}</span>
          </div>

          {/* Heading */}
          <h1 className={styles.heading}>
            <span className={styles.headingTop}>{slide.title}</span>
            <span className={styles.headingBottom}>{slide.subtitle}</span>
          </h1>

          {/* Tagline */}
          <p className={styles.tagline}>{slide.tagline}</p>

          {/* Canada Banner */}
          <div className={styles.canadaBanner}>
            <span>🍁</span>
            <span>From Canada to Ceylon — We Make It Easy</span>
            <span>✈️</span>
          </div>

          {/* CTAs */}
          <div className={styles.ctas}>
            <Link href="/destinations" className="btn btn-primary btn-lg">
              Explore Destinations
            </Link>
            <Link href="/gallery" className="btn btn-ghost btn-lg">
              View Gallery
            </Link>
          </div>
        </div>

        {/* Quick Info Cards */}
        <div className={styles.quickInfo}>
          <div className={styles.infoCard}>
            <span className={styles.infoIcon}>🌡️</span>
            <div>
              <span className={styles.infoLabel}>Climate</span>
              <span className={styles.infoValue}>25–32°C Year-round</span>
            </div>
          </div>
          <div className={styles.infoCard}>
            <span className={styles.infoIcon}>🇨🇦</span>
            <div>
              <span className={styles.infoLabel}>Visa for Canadians</span>
              <span className={styles.infoValue}>ETA — Easy Online</span>
            </div>
          </div>
          <div className={styles.infoCard}>
            <span className={styles.infoIcon}>✈️</span>
            <div>
              <span className={styles.infoLabel}>From Toronto</span>
              <span className={styles.infoValue}>~20 hrs flight</span>
            </div>
          </div>
          <div className={styles.infoCard}>
            <span className={styles.infoIcon}>💱</span>
            <div>
              <span className={styles.infoLabel}>1 CAD =</span>
              <span className={styles.infoValue}>~218 LKR</span>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className={styles.indicators} role="tablist" aria-label="Slide navigation">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            className={`${styles.indicator} ${i === current ? styles.indicatorActive : ''}`}
            onClick={() => { setTransitioning(true); setTimeout(() => { setCurrent(i); setTransitioning(false); }, 300); }}
            aria-label={`Go to slide ${i + 1}`}
            role="tab"
            aria-selected={i === current}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className={styles.scrollIndicator} aria-hidden="true">
        <span className={styles.scrollText}>Scroll to explore</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  );
}
