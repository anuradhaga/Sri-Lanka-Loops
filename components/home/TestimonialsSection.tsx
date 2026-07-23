import styles from './TestimonialsSection.module.css';

const testimonials = [
  {
    name: 'Sarah Thompson',
    city: 'Toronto, Ontario',
    flag: '🍁',
    rating: 5,
    avatar: '👩',
    text: "Sri Lanka blew my mind! We did a 10-day tour from Colombo to Ella and it was hands-down the most diverse travel experience I've ever had. The people, the food, the landscapes — absolutely breathtaking!",
    trip: '10-day Grand Tour',
    date: 'March 2026',
  },
  {
    name: 'Michael & Jessica Chen',
    city: 'Vancouver, BC',
    flag: '🍁',
    rating: 5,
    avatar: '👫',
    text: "We chose Sri Lanka as our honeymoon destination and it was perfect. The beaches in the south, whale watching in Mirissa, and the ancient temples — everything exceeded our expectations. Incredibly good value!",
    trip: 'Honeymoon Package',
    date: 'January 2026',
  },
  {
    name: 'François Dubois',
    city: 'Montréal, Québec',
    flag: '🍁',
    rating: 5,
    avatar: '👨',
    text: "En tant que voyageur expérimenté, je peux dire que le Sri Lanka offre une expérience unique. The train from Ella to Kandy is one of the most scenic rides in the world. Highly recommend!",
    trip: 'Cultural Heritage Tour',
    date: 'February 2026',
  },
  {
    name: 'Amanda Wilson',
    city: 'Calgary, Alberta',
    flag: '🍁',
    rating: 5,
    avatar: '👩',
    text: "The elephant safari at Minneriya was a once-in-a-lifetime experience. Over 300 elephants! The whole trip was amazing — safety felt great as a solo female traveler. Already planning to go back!",
    trip: 'Wildlife Safari Circuit',
    date: 'December 2025',
  },
];

export default function TestimonialsSection() {
  return (
    <section className={`section ${styles.section}`} id="testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="section-header centered">
          <span className="section-label">Real Canadian Travelers</span>
          <h2 className="section-title" id="testimonials-title">
            What Our Guests <span className="text-gold">Are Saying</span>
          </h2>
          <span className="divider-gold centered" />
          <p className="section-subtitle">
            Hear from fellow Canadians who've discovered the magic of Sri Lanka.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <article key={i} className={styles.card}>
              <div className={styles.stars} aria-label={`${t.rating} out of 5 stars`}>
                {'⭐'.repeat(t.rating)}
              </div>
              <blockquote className={styles.quote}>
                <p>"{t.text}"</p>
              </blockquote>
              <div className={styles.footer}>
                <div className={styles.avatar}>{t.avatar}</div>
                <div className={styles.info}>
                  <span className={styles.name}>{t.name} {t.flag}</span>
                  <span className={styles.city}>📍 {t.city}</span>
                  <div className={styles.tripInfo}>
                    <span className={`badge badge-ocean`} style={{ fontSize: '0.68rem', padding: '3px 10px' }}>
                      {t.trip}
                    </span>
                    <span className={styles.date}>{t.date}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className={styles.trustBar}>
          <div className={styles.trustItem}>
            <span className={styles.trustNumber}>4.9/5</span>
            <span className={styles.trustLabel}>Average Rating</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.trustItem}>
            <span className={styles.trustNumber}>500+</span>
            <span className={styles.trustLabel}>Canadian Reviews</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.trustItem}>
            <span className={styles.trustNumber}>98%</span>
            <span className={styles.trustLabel}>Would Return</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.trustItem}>
            <span className={styles.trustNumber}>12+</span>
            <span className={styles.trustLabel}>Years Operating</span>
          </div>
        </div>
      </div>
    </section>
  );
}
