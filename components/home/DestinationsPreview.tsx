import Link from 'next/link';
import Image from 'next/image';
import styles from './DestinationsPreview.module.css';

const destinations = [
  {
    id: 'sigiriya',
    name: 'Sigiriya',
    region: 'Cultural Triangle',
    image: '/images/hero/sigiriya.png',
    description: 'Climb the legendary Lion Rock — an ancient palace fortress rising 200m above the jungle.',
    tags: ['UNESCO', 'History', 'Adventure'],
    highlight: 'Most iconic landmark',
    rating: 4.9,
  },
  {
    id: 'ella',
    name: 'Ella',
    region: 'Hill Country',
    image: '/images/gallery/ella-train.png',
    description: 'Misty mountains, world-famous train rides, and stunning tea plantation views.',
    tags: ['Scenic', 'Tea', 'Trains'],
    highlight: "Canada's favourite",
    rating: 4.8,
  },
  {
    id: 'galle',
    name: 'Galle Fort',
    region: 'Southern Coast',
    image: '/images/gallery/galle-fort.png',
    description: 'A perfectly preserved Dutch colonial fort with charming cobblestone streets and ocean views.',
    tags: ['UNESCO', 'Colonial', 'Beach'],
    highlight: 'Historical gem',
    rating: 4.7,
  },
  {
    id: 'kandy',
    name: 'Kandy',
    region: 'Central Province',
    image: '/images/gallery/kandy-temple.png',
    description: 'Sacred city of the Tooth Relic, surrounded by beautiful hills and rich Kandyan culture.',
    tags: ['Culture', 'Temple', 'Festivals'],
    highlight: 'Cultural capital',
    rating: 4.8,
  },
  {
    id: 'mirissa',
    name: 'Mirissa',
    region: 'Southern Coast',
    image: '/images/gallery/mirissa-beach.png',
    description: 'World-class whale watching, pristine beaches, and spectacular sunsets over the Indian Ocean.',
    tags: ['Beach', 'Wildlife', 'Sunsets'],
    highlight: 'Best beach destination',
    rating: 4.9,
  },
  {
    id: 'nuwaraeliya',
    name: 'Nuwara Eliya',
    region: 'Hill Country',
    image: '/images/gallery/tea-plantation.png',
    description: 'The "Little England" of Sri Lanka — rolling tea estates, waterfalls, and cool mountain air.',
    tags: ['Tea', 'Nature', 'Trekking'],
    highlight: 'Hidden gem',
    rating: 4.6,
  },
];

export default function DestinationsPreview() {
  return (
    <section className={`section ${styles.section}`} id="destinations" aria-labelledby="destinations-title">
      <div className="container">
        <div className="section-header centered">
          <span className="section-label">Explore Sri Lanka</span>
          <h2 className="section-title" id="destinations-title">
            Iconic Destinations<br />
            <span className="text-gold">Awaiting Discovery</span>
          </h2>
          <span className="divider-gold centered" />
          <p className="section-subtitle">
            From ancient rock fortresses to sun-kissed beaches — each destination tells a unique story.
          </p>
        </div>

        <div className={styles.grid}>
          {destinations.map((dest, i) => (
            <article
              key={dest.id}
              className={`${styles.card} ${i === 0 ? styles.featured : ''}`}
            >
              <div className={styles.imageWrapper}>
                <Image
                  src={dest.image}
                  alt={`${dest.name}, Sri Lanka`}
                  fill
                  className={styles.image}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className={styles.imageOverlay} />
                {/* Tags */}
                <div className={styles.tags}>
                  {dest.tags.map((tag) => (
                    <span key={tag} className={`badge badge-gold ${styles.tag}`}>{tag}</span>
                  ))}
                </div>
                {/* Rating */}
                <div className={styles.rating}>
                  ⭐ {dest.rating}
                </div>
              </div>

              <div className={styles.cardBody}>
                <div className={styles.meta}>
                  <span className={styles.region}>📍 {dest.region}</span>
                  <span className={styles.highlight}>{dest.highlight}</span>
                </div>
                <h3 className={styles.name}>{dest.name}</h3>
                <p className={styles.description}>{dest.description}</p>
                <Link
                  href={`/destinations/${dest.id}`}
                  className={`btn btn-outline btn-sm ${styles.cta}`}
                  aria-label={`Explore ${dest.name}`}
                >
                  Explore {dest.name} →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.viewAll}>
          <Link href="/destinations" className="btn btn-primary btn-lg">
            View All Destinations
          </Link>
        </div>
      </div>
    </section>
  );
}
