'use client';

import { useState, useEffect } from 'react';

const planLabels: Record<string, string> = {
  minimum: 'ミニマム',
  standard: 'スタンダード',
  fullcommit: 'フルコミット',
  lastspurt: 'ラストスパートパック',
};

export default function CtaSection() {
  const [slots, setSlots] = useState<Record<string, number> | null>(null);

  useEffect(() => {
    fetch('/api/slots')
      .then(r => r.json())
      .then(setSlots)
      .catch(() => {});
  }, []);

  return (
    <section className="cta-section" id="booking" style={{ cursor: 'auto', scrollMarginTop: '80px' }}>
      <div className="container">
        <div className="animate-on-scroll scale-up">
          <h2>まずは15分の無料相談から</h2>
          <p>
          引地（Hikky）本人が直接お答えします。受験のお悩み、学習計画の相談、プランのご質問など、お気軽にどうぞ。<br />
          無理な勧誘は一切いたしません。
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '28px', marginTop: '8px' }}>
          <a href="/#booking" className="btn btn-white" style={{ cursor: 'pointer' }}>
            無料相談を予約する
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 12l4-4-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </a>
          <p style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.7)', marginTop: '-12px', lineHeight: 1.8 }}>
            ボタンを押すと、その場で日程を選んでご予約いただけます（Google Meet）。
          </p>

          {/* Slots - vertical layout */}
          {slots && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'rgba(255,255,255,0.5)', letterSpacing: '1px', textTransform: 'uppercase' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80', animation: 'pulse-dot 2s infinite' }} />
                リアルタイム空き状況
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                {Object.entries(slots).map(([key, val]) => (
                  <div
                    key={key}
                    style={{
                      padding: '8px 16px',
                      background: 'rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      border: '1px solid rgba(255,255,255,0.15)',
                      textAlign: 'center',
                      minWidth: '90px',
                    }}
                  >
                    <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginBottom: '4px' }}>
                      {planLabels[key] || key}
                    </div>
                    <div style={{
                      fontSize: key === 'lastspurt' ? '15px' : '13px',
                      fontWeight: 700,
                      color: key === 'lastspurt' && val > 0 ? '#fff' : 'rgba(255,255,255,0.45)',
                    }}>
                      {key === 'lastspurt' ? (val > 0 ? `残り${val}枠` : '満席') : '2026年度 受付終了'}
                    </div>
                  </div>
                ))}
              </div>
              <p style={{
                fontSize: '11.5px',
                color: 'rgba(255,255,255,0.65)',
                lineHeight: 1.85,
                maxWidth: '600px',
                marginTop: '14px',
                textAlign: 'center',
              }}>
                通常プランの2026年度新規受付は終了しました。ご利用中の方はそのまま継続します。<br />
                今年度の新規のご案内は「ラストスパート完全伴走パック」のみです。<br />
                2027年度の募集は<strong style={{ color: '#fff' }}>2027年3月開始予定</strong>です。来年度のご相談も無料相談で承ります。
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
