import Image from 'next/image';
import Link from 'next/link';
import styles from './ExperiencesSection.module.css';

const experiences = [
  {
    icon: '🏄',
    title: 'Beach & Water Sports',
    description: 'Surf world-class breaks in Arugam Bay, snorkel coral reefs, kayak through lagoons, or simply unwind on pristine shores.',
    image: '/images/gallery/mirissa-beach.png',
    color: '#2E86C1',
    link: '/experiences#beach',
  },
  {
    icon: '🐘',
    title: 'Wildlife Safaris',
    description: 'Encounter wild elephants at Minneriya, spot leopards at Yala, or witness blue whale migrations — all in one island.',
    image: '/images/gallery/elephants.png',
    color: '#27AE60',
    link: '/experiences#wildlife',
  },
  {
    icon: '🏛️',
    title: 'Ancient Culture',
    description: 'Walk through millennia at Anuradhapura, attend a Perahera ceremony, or meditate at a 2,000-year-old stupa.',
    image: '/images/gallery/kandy-temple.png',
    color: '#C8A951',
    link: '/experiences#culture',
  },
  {
    icon: '🍛',
    title: 'Culinary Journey',
    description: 'Savour fragrant rice & curry, fresh seafood, hoppers with pol sambol, and world-renowned Ceylon tea tastings.',
    image: '/images/gallery/sri-lanka-food.png',
    color: '#E74C3C',
    link: '/experiences#food',
  },
  {
    icon: '🚂',
    title: 'Scenic Train Journeys',
    description: "Ride the world's most beautiful train route through emerald tea plantations and mist-filled mountain valleys.",
    image: '/images/gallery/ella-train.png',
    color: '#8E44AD',
    link: '/experiences#trains',
  },
  {
    icon: '🌊',
    title: 'Whale Watching',
    description: 'Mirissa is one of the best places on Earth to see blue whales — the largest animals to ever live on our planet.',
    image: '/images/gallery/blue-whale.png',
    color: '#16A085',
    link: '/experiences#whales',
  },
];

export default function ExperiencesSection() {
  return (
    <section className={`section ${styles.section}`} id="experiences" aria-labelledby="experiences-title">
      <div className="container">
        <div className="section-header centered">
          <span className="section-label">Unforgettable Moments</span>
          <h2 className="section-title" id="experiences-title">
            Curated <span className="text-gold">Experiences</span>
          </h2>
          <span className="divider-gold centered" />
          <p className="section-subtitle">
            Sri Lanka packs more experiences per square kilometre than almost anywhere on Earth.
          </p>
        </div>

        <div className={styles.grid}>
          {experiences.map((exp, i) => (
            <Link key={i} href={exp.link} className={styles.card} aria-label={exp.title}>
              <div className={styles.imageWrapper}>
                <Image
                  src={exp.image}
                  alt={exp.title}
                  fill
                  className={styles.image}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className={styles.overlay} style={{ '--accent': exp.color } as React.CSSProperties} />
              </div>
              <div className={styles.cardContent}>
                <span className={styles.icon} style={{ background: `${exp.color}22`, color: exp.color }}>
                  {exp.icon}
                </span>
                <h3 className={styles.title}>{exp.title}</h3>
                <p className={styles.description}>{exp.description}</p>
                <span className={styles.learnMore} style={{ color: exp.color }}>
                  Learn more →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
