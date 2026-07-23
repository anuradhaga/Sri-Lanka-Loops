'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './GalleryPreview.module.css';

const galleryItems = [
  { src: '/images/hero/sigiriya.png', alt: 'Sigiriya Rock Fortress', category: 'Culture', size: 'large' },
  { src: '/images/gallery/mirissa-beach.png', alt: 'Mirissa Beach', category: 'Beach' },
  { src: '/images/gallery/elephants.png', alt: 'Wild Elephants Safari', category: 'Wildlife' },
  { src: '/images/gallery/ella-train.png', alt: 'Ella Nine Arch Bridge', category: 'Scenic', size: 'tall' },
  { src: '/images/gallery/galle-fort.png', alt: 'Galle Fort Lighthouse', category: 'Culture' },
  { src: '/images/gallery/tea-plantation.png', alt: 'Tea Plantation Nuwara Eliya', category: 'Nature' },
  { src: '/images/gallery/kandy-temple.png', alt: 'Kandy Temple at Night', category: 'Culture' },
  { src: '/images/gallery/blue-whale.png', alt: 'Blue Whale Watching', category: 'Wildlife' },
  { src: '/images/gallery/sri-lanka-food.png', alt: 'Sri Lankan Cuisine', category: 'Food' },
];

const categories = ['All', 'Beach', 'Culture', 'Wildlife', 'Nature', 'Scenic', 'Food'];

export default function GalleryPreview() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter(i => i.category === activeFilter);

  const openLightbox = (idx: number) => setLightboxIdx(idx);
  const closeLightbox = () => setLightboxIdx(null);
  const prevImage = () => setLightboxIdx(i => i !== null ? (i - 1 + filtered.length) % filtered.length : null);
  const nextImage = () => setLightboxIdx(i => i !== null ? (i + 1) % filtered.length : null);

  return (
    <section className={`section ${styles.section}`} id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-header centered">
          <span className="section-label">Visual Journey</span>
          <h2 className="section-title" id="gallery-title">
            Sri Lanka in <span className="text-gold">Pictures</span>
          </h2>
          <span className="divider-gold centered" />
          <p className="section-subtitle">
            Every corner of Sri Lanka is a photographer's dream. Browse our curated gallery.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className={styles.filters} role="tablist" aria-label="Gallery categories">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${activeFilter === cat ? styles.filterActive : ''}`}
              onClick={() => setActiveFilter(cat)}
              role="tab"
              aria-selected={activeFilter === cat}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className={styles.masonryGrid}>
          {filtered.map((item, i) => (
            <button
              key={i}
              className={`${styles.gridItem} ${item.size === 'large' ? styles.large : ''} ${item.size === 'tall' ? styles.tall : ''}`}
              onClick={() => openLightbox(i)}
              aria-label={`View ${item.alt}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className={styles.gridImage}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className={styles.gridOverlay}>
                <span className={styles.gridCategory}>{item.category}</span>
                <span className={styles.gridTitle}>{item.alt}</span>
                <span className={styles.zoomIcon}>🔍</span>
              </div>
            </button>
          ))}
        </div>

        {/* View Full Gallery */}
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <Link href="/gallery" className="btn btn-primary btn-lg">
            View Full Gallery →
          </Link>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label="Image lightbox">
          <button className={styles.lightboxClose} onClick={closeLightbox} aria-label="Close lightbox">✕</button>
          <button className={`${styles.lightboxNav} ${styles.lightboxPrev}`} onClick={prevImage} aria-label="Previous image">‹</button>
          <button className={`${styles.lightboxNav} ${styles.lightboxNext}`} onClick={nextImage} aria-label="Next image">›</button>
          <div className={styles.lightboxImage}>
            <Image
              src={filtered[lightboxIdx].src}
              alt={filtered[lightboxIdx].alt}
              fill
              className={styles.lightboxImg}
              sizes="100vw"
              priority
            />
          </div>
          <div className={styles.lightboxCaption}>
            <span className={`badge badge-gold`}>{filtered[lightboxIdx].category}</span>
            <span className={styles.captionText}>{filtered[lightboxIdx].alt}</span>
            <span className={styles.lightboxCount}>{lightboxIdx + 1} / {filtered.length}</span>
          </div>
          <div className={styles.lightboxBackdrop} onClick={closeLightbox} aria-hidden="true" />
        </div>
      )}
    </section>
  );
}
