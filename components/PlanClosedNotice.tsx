import Link from 'next/link';
import { SlotCount } from './PlanSlots';

// 2026年度の新規受付のご案内。トップの無料相談導線（Hero）の直下に配置。
// ミニマムは新規受付終了。スタンダード／フルコミットは残枠（/admin で管理）の範囲で限定受付、加えて直前期パックをご案内する。
export default function PlanClosedNotice() {
  const bullet = <span style={{ color: 'var(--primary)', fontWeight: 700, flexShrink: 0 }}>・</span>;
  const linkStyle = { color: 'var(--primary)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '3px' } as const;
  return (
    <section style={{ padding: '28px 0', background: '#fff', borderBottom: '1px solid #F3F0EA' }}>
      <div className="container">
        <div
          className="animate-on-scroll"
          style={{
            maxWidth: '820px',
            margin: '0 auto',
            padding: '26px 28px',
            background: '#fff',
            border: '1px solid var(--border)',
            borderLeft: '3px solid var(--primary)',
            borderRadius: '12px',
            textAlign: 'left',
          }}
        >
          <p
            style={{
              fontFamily: "'Noto Serif JP', serif",
              fontSize: '17px',
              fontWeight: 600,
              color: '#2D2D3A',
              lineHeight: 1.6,
              marginBottom: '12px',
            }}
          >
            2026年度 新規受付のご案内
          </p>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px', lineHeight: 1.85, color: '#4B5563' }}>
            <li style={{ display: 'flex', gap: '8px' }}>
              {bullet}
              <span>
                直前期の高密度サポート
                <Link href="/plan/lastspurt" style={linkStyle}>「ラストスパート完全伴走パック」</Link>
                に加え、
                <Link href="/plan/standard" style={linkStyle}>スタンダード（残り<SlotCount planId="standard" />名）</Link>
                ・
                <Link href="/plan/fullcommit" style={linkStyle}>フルコミット（残り<SlotCount planId="fullcommit" />名）</Link>
                のみ限定で受付中です。ミニマムプランの新規受付は終了しました。
              </span>
            </li>
            <li style={{ display: 'flex', gap: '8px' }}>
              {bullet}
              <span>現在ご利用中の方のプランは、そのまま継続します。</span>
            </li>
            <li style={{ display: 'flex', gap: '8px' }}>
              {bullet}
              <span>2027年度の募集は2027年3月開始予定です。来年度のご相談も無料相談で承ります。</span>
            </li>
          </ul>
          <div style={{ marginTop: '18px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link href="/plan/lastspurt" className="btn btn-primary">
              パックの詳細を見る
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 12l4-4-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </Link>
            <a href="#plans" className="btn btn-outline">
              通常プランを見る
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
