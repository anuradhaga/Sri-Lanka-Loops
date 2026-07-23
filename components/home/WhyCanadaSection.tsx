import styles from './WhyCanadaSection.module.css';

const reasons = [
  {
    icon: '🛂',
    title: 'Easy ETA Visa',
    description: 'Canadians can apply online for an Electronic Travel Authorization in minutes. No embassy visit required.',
  },
  {
    icon: '✈️',
    title: 'Direct Access from Major Cities',
    description: 'Convenient connecting flights from Toronto (YYZ), Vancouver (YVR), and Montreal (YUL) via top airlines.',
  },
  {
    icon: '🌡️',
    title: 'Escape Canadian Winters',
    description: 'While Canada freezes, Sri Lanka basks in 28–32°C sunshine. The perfect winter escape from October to April.',
  },
  {
    icon: '💱',
    title: 'Outstanding Value for CAD',
    description: 'Your Canadian dollar goes a long way — luxury resorts, fine dining, and safaris at a fraction of the cost.',
  },
  {
    icon: '🏥',
    title: 'Safe & Welcoming',
    description: 'Sri Lanka consistently ranks as one of the safest destinations in Asia, with warm, hospitable locals.',
  },
  {
    icon: '🌐',
    title: 'English Widely Spoken',
    description: 'No language barrier — English is an official language and widely spoken across tourist destinations.',
  },
];

const months = [
  { name: 'Jan', good: true }, { name: 'Feb', good: true }, { name: 'Mar', good: true },
  { name: 'Apr', good: true }, { name: 'May', good: false }, { name: 'Jun', good: false },
  { name: 'Jul', good: false }, { name: 'Aug', good: false }, { name: 'Sep', good: true },
  { name: 'Oct', good: true }, { name: 'Nov', good: true }, { name: 'Dec', good: true },
];

export default function WhyCanadaSection() {
  return (
    <section className={`section ${styles.section}`} id="why-canada" aria-labelledby="why-canada-title">
      <div className={styles.bgDecor} aria-hidden="true" />
      <div className="container">
        <div className={styles.grid}>
          {/* Left: Reasons */}
          <div className={styles.left}>
            <div className="section-header">
              <span className="section-label">Made for Canadian Travelers</span>
              <h2 className="section-title light" id="why-canada-title">
                Why Canadians <span style={{ color: 'var(--color-gold)' }}>Love</span> Sri Lanka
              </h2>
              <span className="divider-gold" />
              <p className="section-subtitle light">
                Every aspect of this paradise aligns perfectly with what Canadian travelers seek.
              </p>
            </div>

            <div className={styles.reasonsGrid}>
              {reasons.map((r, i) => (
                <div key={i} className={styles.reasonCard}>
                  <span className={styles.reasonIcon}>{r.icon}</span>
                  <div>
                    <h3 className={styles.reasonTitle}>{r.title}</h3>
                    <p className={styles.reasonDesc}>{r.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Best Time Calendar + Tips */}
          <div className={styles.right}>
            <div className={styles.calendarCard}>
              <h3 className={styles.calTitle}>🗓️ Best Time to Visit from Canada</h3>
              <div className={styles.monthGrid}>
                {months.map((m) => (
                  <div key={m.name} className={`${styles.month} ${m.good ? styles.monthGood : styles.monthBad}`}>
                    <span className={styles.monthName}>{m.name}</span>
                    <span className={styles.monthIcon}>{m.good ? '☀️' : '🌧️'}</span>
                  </div>
                ))}
              </div>
              <div className={styles.legend}>
                <span className={styles.legendGood}>☀️ Ideal season</span>
                <span className={styles.legendBad}>🌧️ Rainy season</span>
              </div>
              <p className={styles.calNote}>
                * West coast (Colombo, Galle) vs East coast (Trincomalee) seasons differ — ask us for tailored advice!
              </p>
            </div>

            <div className={styles.tipCard}>
              <h3 className={styles.tipTitle}>🍁 Quick Facts for Canadians</h3>
              <ul className={styles.tipList}>
                <li><strong>Currency:</strong> Sri Lankan Rupee (LKR) — 1 CAD ≈ 218 LKR</li>
                <li><strong>Flight time:</strong> ~20 hrs from Toronto, ~22 hrs from Vancouver</li>
                <li><strong>Time zone:</strong> UTC+5:30 (10.5 hrs ahead of Toronto)</li>
                <li><strong>Voltage:</strong> 230V — bring an adapter</li>
                <li><strong>Best carriers:</strong> Emirates, Qatar Airways, Air India</li>
                <li><strong>Travel Insurance:</strong> Recommended — available from CAA</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
