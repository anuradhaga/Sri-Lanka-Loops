'use client';

import Link from 'next/link';
import Image from 'next/image';

const destinations = [
  { id: 'sigiriya', name: 'Sigiriya', region: 'Cultural Triangle', image: '/images/hero/sigiriya.png', description: 'Climb the legendary Lion Rock fortress rising 200m above lush jungle — a UNESCO World Heritage Site.', tags: ['UNESCO', 'History', 'Adventure'], rating: 4.9 },
  { id: 'ella', name: 'Ella', region: 'Hill Country', image: '/images/gallery/ella-train.png', description: 'Misty mountains, scenic train rides, and stunning tea plantation views make Ella a must-visit.', tags: ['Scenic', 'Tea', 'Trains'], rating: 4.8 },
  { id: 'galle', name: 'Galle Fort', region: 'Southern Coast', image: '/images/gallery/galle-fort.png', description: 'A perfectly preserved Dutch colonial fort with cobblestone streets and spectacular ocean views.', tags: ['UNESCO', 'Colonial', 'Beach'], rating: 4.7 },
  { id: 'kandy', name: 'Kandy', region: 'Central Province', image: '/images/gallery/kandy-temple.png', description: 'Sacred city of the Tooth Relic, surrounded by beautiful hills and rich Kandyan cultural heritage.', tags: ['Culture', 'Temple', 'Festivals'], rating: 4.8 },
  { id: 'mirissa', name: 'Mirissa', region: 'Southern Coast', image: '/images/gallery/mirissa-beach.png', description: 'World-class whale watching, pristine beaches, and breathtaking sunsets over the Indian Ocean.', tags: ['Beach', 'Wildlife', 'Sunsets'], rating: 4.9 },
  { id: 'nuwaraeliya', name: 'Nuwara Eliya', region: 'Hill Country', image: '/images/gallery/tea-plantation.png', description: 'The "Little England" of Sri Lanka — lush tea estates, cool mountain air, and stunning waterfalls.', tags: ['Tea', 'Nature', 'Trekking'], rating: 4.6 },
];

export default function DestinationsPage() {
  return (
    <>
      <div style={{ background: 'linear-gradient(135deg, #0D1B2A 0%, #1A5276 100%)', padding: '140px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <span className="section-label">Explore the Island</span>
          <h1 className="section-title light" style={{ marginTop: '8px' }}>Our Top <span className="text-gold">Destinations</span></h1>
          <span className="divider-gold centered" />
          <p className="section-subtitle light">Discover Sri Lanka's most breathtaking locations, handpicked for Canadian travelers.</p>
        </div>
      </div>
      <section style={{ padding: '80px 0 100px', background: 'var(--color-light)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '32px' }}>
            {destinations.map((dest) => (
              <article key={dest.id} style={{ background: 'var(--color-white)', borderRadius: '20px', overflow: 'hidden', boxShadow: 'var(--shadow-md)', transition: 'transform 0.3s, box-shadow 0.3s' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-10px)'; (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-lg)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-md)'; }}
              >
                <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
                  <Image src={dest.image} alt={dest.name} fill style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 50vw" />
                  <div style={{ position: 'absolute', top: '16px', left: '16px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {dest.tags.map(tag => <span key={tag} className="badge badge-gold" style={{ fontSize: '0.7rem', backdropFilter: 'blur(8px)' }}>{tag}</span>)}
                  </div>
                  <div style={{ position: 'absolute', top: '16px', right: '16px', padding: '6px 12px', background: 'rgba(13,27,42,0.8)', borderRadius: '999px', color: '#fff', fontSize: '0.82rem', fontWeight: 600 }}>⭐ {dest.rating}</div>
                </div>
                <div style={{ padding: '24px' }}>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '8px' }}>📍 {dest.region}</p>
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-ocean-dark)', marginBottom: '12px' }}>{dest.name}</h2>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: '1.7', marginBottom: '20px' }}>{dest.description}</p>
                  <Link href={`/contact?destination=${dest.id}`} className="btn btn-outline btn-sm">Explore {dest.name} →</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
