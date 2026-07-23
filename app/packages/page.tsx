'use client';

import Link from 'next/link';

const packages = [
  {
    id: 'classic-7',
    name: 'Classic Sri Lanka Explorer',
    duration: '7 Days / 6 Nights',
    price: 'From CA$2,499',
    badge: 'Most Popular',
    badgeColor: '#27AE60',
    destinations: ['Colombo', 'Sigiriya', 'Kandy', 'Ella', 'Galle'],
    highlights: ['Sigiriya Rock Climb', 'Scenic Train Ride', 'Whale Watching', 'Galle Fort Tour', 'Tea Plantation Visit'],
    includes: ['All Hotels (4★)', 'Private Driver-Guide', 'Daily Breakfast', 'Airport Transfers', 'National Park Fees'],
  },
  {
    id: 'beach-bliss',
    name: 'Beach & Bliss',
    duration: '10 Days / 9 Nights',
    price: 'From CA$3,299',
    badge: 'Best Value',
    badgeColor: '#C8A951',
    destinations: ['Negombo', 'Mirissa', 'Tangalle', 'Unawatuna', 'Hikkaduwa'],
    highlights: ['Blue Whale Watching', 'Snorkeling & Diving', 'Sunset Beach Dinners', 'Surfing Lessons', 'Sea Turtle Sanctuary'],
    includes: ['Boutique Beach Hotels', 'Daily Breakfast', 'Airport Transfers', 'Water Sports Sessions', 'Private Guide'],
  },
  {
    id: 'luxury-grand',
    name: 'Grand Ceylon Luxury',
    duration: '14 Days / 13 Nights',
    price: 'From CA$5,999',
    badge: 'Premium',
    badgeColor: '#1A5276',
    destinations: ['Colombo', 'Sigiriya', 'Polonnaruwa', 'Kandy', 'Ella', 'Yala', 'Mirissa', 'Galle'],
    highlights: ['Private Safari at Yala', 'Helicopter Transfer', 'Ayurveda Spa Retreat', 'Private Chef Cooking Class', 'Sunset Cruise'],
    includes: ['5-Star Resorts', 'Private Guide & Chauffeur', 'All Meals Included', 'Spa Credits', 'Helicopter Flight', 'All Park Fees'],
  },
  {
    id: 'wildlife-nature',
    name: 'Wildlife & Nature Safari',
    duration: '10 Days / 9 Nights',
    price: 'From CA$3,799',
    badge: 'Adventure',
    badgeColor: '#E74C3C',
    destinations: ['Minneriya', 'Wilpattu', 'Udawalawe', 'Yala', 'Bundala'],
    highlights: ['Elephant Gathering Minneriya', 'Leopard Spotting Yala', 'Bird Watching', 'Night Safari', 'Marine Turtle Watching'],
    includes: ['Eco-Lodges & Safari Tents', 'Naturalist Guide', 'All Safaris Included', 'Daily Meals', 'Airport Transfers'],
  },
];

export default function PackagesPage() {
  return (
    <>
      <div style={{ background: 'linear-gradient(135deg, #0D1B2A 0%, #122235 100%)', padding: '140px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <span className="section-label">Curated for Canadians</span>
          <h1 className="section-title light" style={{ marginTop: '8px' }}>Tour <span className="text-gold">Packages</span></h1>
          <span className="divider-gold centered" />
          <p className="section-subtitle light">Every package is designed specifically for Canadian travelers, with flights from Canada included in pricing estimates.</p>
        </div>
      </div>
      <section style={{ padding: '80px 0 100px', background: 'var(--color-light)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(520px, 1fr))', gap: '32px' }}>
            {packages.map((pkg) => (
              <article key={pkg.id} style={{ background: 'var(--color-white)', borderRadius: '24px', padding: '36px', boxShadow: 'var(--shadow-md)', transition: 'transform 0.3s, box-shadow 0.3s', position: 'relative', overflow: 'hidden' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-8px)'; (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-lg)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-md)'; }}
              >
                <div style={{ position: 'absolute', top: '24px', right: '24px', background: pkg.badgeColor, color: '#fff', padding: '6px 16px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.5px' }}>{pkg.badge}</div>
                <div style={{ marginBottom: '20px' }}>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '4px' }}>⏱ {pkg.duration}</p>
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', fontWeight: 700, color: 'var(--color-ocean-dark)', marginBottom: '8px' }}>{pkg.name}</h2>
                  <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 900, color: 'var(--color-gold)' }}>{pkg.price}</p>
                </div>
                <div style={{ marginBottom: '20px' }}>
                  <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: '8px' }}>📍 Destinations</p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {pkg.destinations.map(d => <span key={d} className="badge badge-ocean" style={{ fontSize: '0.72rem' }}>{d}</span>)}
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '28px' }}>
                  <div>
                    <p style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-ocean-dark)', marginBottom: '8px' }}>✨ Highlights</p>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {pkg.highlights.map(h => <li key={h} style={{ fontSize: '0.83rem', color: 'var(--color-text-secondary)', display: 'flex', gap: '6px' }}><span style={{ color: 'var(--color-emerald)' }}>✓</span>{h}</li>)}
                    </ul>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-ocean-dark)', marginBottom: '8px' }}>📦 Includes</p>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {pkg.includes.map(inc => <li key={inc} style={{ fontSize: '0.83rem', color: 'var(--color-text-secondary)', display: 'flex', gap: '6px' }}><span style={{ color: 'var(--color-gold)' }}>✓</span>{inc}</li>)}
                    </ul>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <Link href={`/contact?package=${pkg.id}`} className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Book This Package</Link>
                  <Link href="/contact" className="btn btn-outline btn-sm" style={{ whiteSpace: 'nowrap' }}>Customize</Link>
                </div>
              </article>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '60px', padding: '40px', background: 'var(--color-white)', borderRadius: '20px', boxShadow: 'var(--shadow-md)' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', color: 'var(--color-ocean-dark)', marginBottom: '12px' }}>Can't Find the Right Package?</h3>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: '24px', maxWidth: '500px', margin: '0 auto 24px' }}>Every trip we arrange is fully customized. Tell us your dream and we'll make it happen.</p>
            <Link href="/contact" className="btn btn-primary btn-lg">🎨 Build a Custom Package</Link>
          </div>
        </div>
      </section>
    </>
  );
}
