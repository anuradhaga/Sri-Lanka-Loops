'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './StatsStrip.module.css';

const stats = [
  { value: 21, suffix: '+', label: 'UNESCO Sites Nearby', icon: '🏛️' },
  { value: 1340, suffix: 'km', label: 'Pristine Coastline', icon: '🏖️' },
  { value: 18, suffix: '', label: 'National Parks', icon: '🐘' },
  { value: 98, suffix: '%', label: 'Canadian Visitor Satisfaction', icon: '🍁' },
  { value: 2500, suffix: '+', label: 'Years of History', icon: '📜' },
];

function AnimatedNumber({ target, suffix, active }: { target: number; suffix: string; active: boolean }) {
  const [count, setCount] = useState(0);
  const duration = 2000;
  const startRef = useRef<number | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!active) return;
    startRef.current = null;
    const animate = (ts: number) => {
      if (!startRef.current) startRef.current = ts;
      const elapsed = ts - startRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) rafRef.current = requestAnimationFrame(animate);
      else setCount(target);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [active, target]);

  return <span>{count.toLocaleString()}{suffix}</span>;
}

export default function StatsStrip() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.strip} ref={ref} aria-label="Key statistics">
      <div className="container">
        <div className={styles.grid}>
          {stats.map((s, i) => (
            <div key={i} className={styles.stat}>
              <span className={styles.icon} aria-hidden="true">{s.icon}</span>
              <div className={styles.number}>
                <AnimatedNumber target={s.value} suffix={s.suffix} active={visible} />
              </div>
              <div className={styles.label}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
