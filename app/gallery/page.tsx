'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';


const allImages = [
  { src: '/images/hero/sigiriya.png', alt: 'Sigiriya Rock Fortress', category: 'Culture', location: 'Cultural Triangle' },
  { src: '/images/gallery/mirissa-beach.png', alt: 'Mirissa Beach', category: 'Beach', location: 'Southern Coast' },
  { src: '/images/gallery/elephants.png', alt: 'Wild Elephant Safari', category: 'Wildlife', location: 'Minneriya' },
  { src: '/images/gallery/ella-train.png', alt: 'Nine Arch Bridge, Ella', category: 'Scenic', location: 'Hill Country' },
  { src: '/images/gallery/galle-fort.png', alt: 'Galle Fort at Sunset', category: 'Culture', location: 'Southern Coast' },
  { src: '/images/gallery/tea-plantation.png', alt: 'Tea Plantations', category: 'Nature', location: 'Nuwara Eliya' },
  { src: '/images/gallery/kandy-temple.png', alt: 'Temple of Tooth, Kandy', category: 'Culture', location: 'Kandy' },
  { src: '/images/gallery/blue-whale.png', alt: 'Blue Whale, Mirissa', category: 'Wildlife', location: 'Mirissa' },
  { src: '/images/gallery/sri-lanka-food.png', alt: 'Sri Lankan Rice & Curry', category: 'Food', location: 'Nationwide' },
];

const categories = ['All', 'Beach', 'Culture', 'Wildlife', 'Nature', 'Scenic', 'Food'];

export default function GalleryPage() {
  const [filter, setFilter] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = filter === 'All' ? allImages : allImages.filter(i => i.category === filter);

  const close = () => setLightboxIdx(null);
  const prev = () => setLightboxIdx(i => i !== null ? (i - 1 + filtered.length) % filtered.length : null);
  const next = () => setLightboxIdx(i => i !== null ? (i + 1) % filtered.length : null);

  return (
    <>
      {/* Page Hero */}
      <div style={{ background: 'linear-gradient(135deg, #0D1B2A 0%, #1A5276 100%)', padding: '140px 0 60px', textAlign: 'center' }}>
        <div className="container">
          <span className="section-label">Visual Journey</span>
          <h1 className="section-title light" style={{ marginTop: '8px' }}>
            Photo <span className="text-gold">Gallery</span>
          </h1>
          <span className="divider-gold centered" />
          <p className="section-subtitle light">
            Every frame is a window into the paradise that is Sri Lanka.
          </p>
          <div style={{ marginTop: '24px' }}>
            <Link href="/gallery/videos" className="btn btn-outline" style={{ display: 'inline-flex' }}>
              📹 Switch to Video Gallery
            </Link>
          </div>
        </div>
      </div>

      {/* Gallery Body */}
      <section style={{ padding: '60px 0 100px', background: 'var(--color-light)' }}>
        <div className="container">
          {/* Filters */}
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '48px' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`btn btn-sm ${filter === cat ? 'btn-primary' : 'btn-outline'}`}
                style={{ borderRadius: '999px' }}
                aria-pressed={filter === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <div style={{ columns: '3', columnGap: '16px' }}>
            {filtered.map((img, i) => (
              <button
                key={i}
                onClick={() => setLightboxIdx(i)}
                style={{
                  display: 'block', width: '100%', marginBottom: '16px', borderRadius: '16px',
                  overflow: 'hidden', position: 'relative', border: 'none', cursor: 'pointer',
                  background: 'none', padding: 0,
                }}
                aria-label={`View ${img.alt}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={400}
                  style={{ width: '100%', height: 'auto', display: 'block', transition: 'transform 0.5s ease' }}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.04)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999, display: 'flex',
          alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '20px'
        }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,10,20,0.95)', backdropFilter: 'blur(10px)' }}
            onClick={close} />
          <button onClick={close} style={{
            position: 'fixed', top: '24px', right: '24px', width: '48px', height: '48px',
            borderRadius: '50%', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)',
            color: '#fff', fontSize: '1.4rem', cursor: 'pointer', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>✕</button>
          <button onClick={prev} style={{
            position: 'fixed', left: '24px', top: '50%', transform: 'translateY(-50%)',
            width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)', color: '#fff', fontSize: '2rem', cursor: 'pointer', zIndex: 1,
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>‹</button>
          <button onClick={next} style={{
            position: 'fixed', right: '24px', top: '50%', transform: 'translateY(-50%)',
            width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)', color: '#fff', fontSize: '2rem', cursor: 'pointer', zIndex: 1,
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>›</button>
          <div style={{ position: 'relative', width: 'min(90vw,1100px)', height: 'min(75vh,750px)', borderRadius: '16px', overflow: 'hidden', zIndex: 1 }}>
            <Image src={filtered[lightboxIdx].src} alt={filtered[lightboxIdx].alt} fill style={{ objectFit: 'contain' }} priority sizes="100vw" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', zIndex: 1 }}>
            <span className="badge badge-gold">{filtered[lightboxIdx].category}</span>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', color: '#fff' }}>{filtered[lightboxIdx].alt}</span>
            <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.82rem' }}>📍 {filtered[lightboxIdx].location}</span>
            <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.82rem' }}>{lightboxIdx + 1}/{filtered.length}</span>
          </div>
        </div>
      )}
    </>
  );
}
