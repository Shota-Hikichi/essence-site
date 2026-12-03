import Link from 'next/link';

interface PlanHeroProps {
  planName: string;
  tierLabel: string;
  price: string;
  description: string;
  showPopularBadge?: boolean;
  planId?: string;
}

export default function PlanHero({ planName, tierLabel, price, description, showPopularBadge }: PlanHeroProps) {
  return (
    <section className="plan-hero">
      <div className="container">
        <Link href="/#plans" className="back-link">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          プラン一覧に戻る
        </Link>
        <div className="plan-hero-content">
          <span className="plan-tier-label" style={showPopularBadge ? { display: 'inline-flex', alignItems: 'center', gap: '8px' } : undefined}>
            {tierLabel}
            {showPopularBadge && (
              <span
                style={{
                  background: 'var(--primary)',
                  color: '#fff',
                  padding: '3px 12px',
                  borderRadius: '100px',
                  fontSize: '11px',
                }}
              >
                人気 No.1
              </span>
            )}
          </span>
          <h1>{planName}</h1>
          <p className="plan-hero-desc">{description}</p>
          <div className="plan-hero-price">
            <span className="price-amount">&yen;{price}</span>
            <span className="price-period">/月（税込）</span>
          </div>
          {/* 2026年度は通常プランの新規受付終了。申込導線は無効化し、ページは既存生徒の確認用として残す */}
          <div
            style={{
              display: 'inline-block',
              padding: '12px 16px',
              marginBottom: '20px',
              background: '#F8F9FA',
              border: '1px solid var(--border)',
              borderLeft: '3px solid var(--primary)',
              borderRadius: '8px',
              fontSize: '13.5px',
              lineHeight: 1.8,
              color: '#4B5563',
              textAlign: 'left',
            }}
          >
            <strong style={{ color: '#2D2D3A' }}>2026年度の新規受付は終了しました。</strong>現在ご利用中の方は、そのまま継続します。<br />
            今年度の新規のご案内は
            <Link href="/plan/lastspurt" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              ラストスパート完全伴走パック
            </Link>
            のみです。2027年度の募集は2027年3月開始予定です。
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' as const }}>
            <a href="/#booking" className="btn btn-primary">
              無料相談で詳しく聞く
            </a>
            <Link href="/plan/lastspurt" className="btn btn-outline">
              パックの詳細を見る
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
