'use client';

import { useState } from 'react';
import styles from './CurrencyWidget.module.css';

export default function CurrencyWidget() {
  const RATE = 218.5; // CAD to LKR
  const [cadAmount, setCadAmount] = useState(1000);
  const lkrAmount = (cadAmount * RATE).toFixed(0);

  const examples = [
    { item: '☕ Coffee (cappuccino)', cad: 0.46 },
    { item: '🍛 Rice & Curry lunch', cad: 1.15 },
    { item: '🍺 Local beer (Lion)', cad: 0.69 },
    { item: '🛺 Tuk-tuk ride (3km)', cad: 0.46 },
    { item: '🏨 Guesthouse per night', cad: 11.5 },
    { item: '🌿 Tea plantation tour', cad: 6.9 },
  ];

  return (
    <section className={`section ${styles.section}`} id="currency" aria-labelledby="currency-title">
      <div className="container">
        <div className={styles.wrapper}>
          <div className={styles.left}>
            <span className="section-label">Plan Your Budget</span>
            <h2 className={`section-title`} id="currency-title">
              CAD ↔ LKR<br />
              <span className="text-gold">Currency Guide</span>
            </h2>
            <span className="divider-gold" />
            <p style={{ color: 'var(--color-text-secondary)', marginTop: '16px', lineHeight: '1.7' }}>
              Your Canadian dollar goes <strong>incredibly far</strong> in Sri Lanka. See how much you can enjoy!
            </p>

            {/* Converter */}
            <div className={styles.converter}>
              <div className={styles.converterRow}>
                <div className={styles.currencyBox}>
                  <span className={styles.flag}>🍁</span>
                  <div className={styles.inputWrap}>
                    <label className={styles.currLabel} htmlFor="cad-input">CAD</label>
                    <input
                      id="cad-input"
                      type="number"
                      value={cadAmount}
                      onChange={(e) => setCadAmount(Math.max(0, Number(e.target.value)))}
                      className={styles.currInput}
                      min={0}
                      aria-label="Amount in Canadian Dollars"
                    />
                  </div>
                </div>
                <div className={styles.arrow}>⇄</div>
                <div className={styles.currencyBox}>
                  <span className={styles.flag}>🇱🇰</span>
                  <div className={styles.inputWrap}>
                    <label className={styles.currLabel}>LKR</label>
                    <span className={styles.lkrValue}>{Number(lkrAmount).toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <p className={styles.rateNote}>
                Approximate rate: 1 CAD = {RATE} LKR · Updated July 2026
              </p>
            </div>
          </div>

          <div className={styles.right}>
            <h3 className={styles.exampleTitle}>What does your CAD buy in Sri Lanka?</h3>
            <div className={styles.examples}>
              {examples.map((ex, i) => (
                <div key={i} className={styles.exampleRow}>
                  <span className={styles.exItem}>{ex.item}</span>
                  <span className={styles.exPrice}>
                    <span className={styles.cad}>CA${ex.cad.toFixed(2)}</span>
                    <span className={styles.lkr}>{(ex.cad * RATE).toFixed(0)} LKR</span>
                  </span>
                </div>
              ))}
            </div>
            <div className={styles.bottomNote}>
              💡 A comfortable budget traveler can enjoy Sri Lanka for <strong>CA$50–80/day</strong>. 
              Mid-range is <strong>CA$100–150/day</strong>.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
