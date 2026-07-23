'use client';

import Link from 'next/link';

const videos = [
  {
    id: 'wVFSNn3eOo0',
    title: 'Sri Lanka — The Pearl of the Indian Ocean',
    description: 'A breathtaking cinematic journey through Sri Lanka\'s most iconic landscapes and experiences.',
    category: 'Highlights',
    duration: '7:42',
  },
  {
    id: 'mD0DgJdRJrc',
    title: 'Sigiriya Rock Fortress — Ancient Wonder',
    description: 'Climb the legendary Lion Rock and explore the UNESCO World Heritage fortress city.',
    category: 'Culture',
    duration: '5:18',
  },
  {
    id: 'RpJLPSILjIs',
    title: 'Ella to Kandy — Most Scenic Train Ride',
    description: 'Experience the world-famous train journey through Sri Lanka\'s stunning hill country.',
    category: 'Travel',
    duration: '8:25',
  },
  {
    id: 'VIBGr6YS2hM',
    title: 'Blue Whale Watching in Mirissa',
    description: 'Witness the magnificent blue whales off the southern coast of Sri Lanka.',
    category: 'Wildlife',
    duration: '6:13',
  },
  {
    id: 'oePKyXdAVqw',
    title: 'Galle Fort — Dutch Colonial History',
    description: 'Walk through the charming cobblestone streets of this perfectly preserved colonial fort.',
    category: 'Culture',
    duration: '4:55',
  },
  {
    id: 'pLbFNjkS6hg',
    title: 'Sri Lankan Food Guide for Tourists',
    description: 'A delicious guide to must-try Sri Lankan dishes, from hoppers to rice & curry.',
    category: 'Food',
    duration: '9:34',
  },
];

const categories = ['All', 'Highlights', 'Culture', 'Wildlife', 'Travel', 'Food'];

export default function VideoGalleryPage() {
  return (
    <>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, #0D1B2A 0%, #1C3250 100%)', padding: '140px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <span className="section-label">Watch & Wander</span>
          <h1 className="section-title light" style={{ marginTop: '8px' }}>
            Video <span className="text-gold">Gallery</span>
          </h1>
          <span className="divider-gold centered" />
          <p className="section-subtitle light">
            Immerse yourself in the sights and sounds of Sri Lanka before you arrive.
          </p>
          <div style={{ marginTop: '24px' }}>
            <Link href="/gallery" className="btn btn-outline" style={{ display: 'inline-flex' }}>
              📸 Switch to Photo Gallery
            </Link>
          </div>
        </div>
      </div>

      {/* Videos Grid */}
      <section style={{ padding: '60px 0 100px', background: 'var(--color-light)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
            gap: '32px',
          }}>
            {videos.map((video) => (
              <article key={video.id} style={{
                background: 'var(--color-white)',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-md)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-8px)';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-lg)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-md)';
                }}
              >
                {/* YouTube Embed */}
                <div style={{ position: 'relative', paddingTop: '56.25%', overflow: 'hidden' }}>
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}?rel=0&modestbranding=1`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{
                      position: 'absolute',
                      top: 0, left: 0, width: '100%', height: '100%',
                      border: 'none',
                    }}
                    loading="lazy"
                  />
                </div>

                {/* Info */}
                <div style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span className="badge badge-gold" style={{ fontSize: '0.72rem' }}>{video.category}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      ⏱ {video.duration}
                    </span>
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-ocean-dark)', marginBottom: '10px', lineHeight: '1.3' }}>
                    {video.title}
                  </h2>
                  <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>
                    {video.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
