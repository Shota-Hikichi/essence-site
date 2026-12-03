// 2026年度 通常プラン（ミニマム／スタンダード／フルコミット）新規受付終了のご案内。
// プラン紹介は既存生徒の確認用・外部リンクの受け皿として残し、申込導線のみ無効化する。
export default function PlanClosedNotice() {
  return (
    <div
      className="animate-on-scroll"
      style={{
        maxWidth: '820px',
        margin: '36px auto 0',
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
        2026年度の通常プランは、新規受付を終了しました
      </p>
      <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px', lineHeight: 1.85, color: '#4B5563' }}>
        <li style={{ display: 'flex', gap: '8px' }}>
          <span style={{ color: 'var(--primary)', fontWeight: 700, flexShrink: 0 }}>・</span>
          <span>
            今年度の新規のご案内は
            <a href="#lastspurt" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '3px', cursor: 'pointer' }}>
              「ラストスパート完全伴走パック」
            </a>
            のみです。
          </span>
        </li>
        <li style={{ display: 'flex', gap: '8px' }}>
          <span style={{ color: 'var(--primary)', fontWeight: 700, flexShrink: 0 }}>・</span>
          <span>現在ご利用中の方のプランは、そのまま継続します。</span>
        </li>
        <li style={{ display: 'flex', gap: '8px' }}>
          <span style={{ color: 'var(--primary)', fontWeight: 700, flexShrink: 0 }}>・</span>
          <span>2027年度の募集は2027年3月開始予定です。来年度のご相談も無料相談で承ります。</span>
        </li>
      </ul>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '18px' }}>
        <a href="#lastspurt" className="btn btn-primary" style={{ cursor: 'pointer' }}>
          パックの詳細を見る
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </a>
        <a href="/#booking" className="btn btn-outline" style={{ cursor: 'pointer' }}>
          来年度の無料相談を予約する
        </a>
      </div>
    </div>
  );
}
