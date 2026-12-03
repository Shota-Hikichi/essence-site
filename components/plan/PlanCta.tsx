import Link from 'next/link';

interface PlanCtaProps {
  planId?: string;
}

// planId は 2026年度の受付終了に伴い未使用（申込導線を無効化）。呼び出し側との互換のため残す
export default function PlanCta(_props: PlanCtaProps) {
  return (
    <section className="plan-cta">
      <div className="container">
        <h2>まずは15分の無料相談から</h2>
        <p>
          2026年度の通常プランは新規受付を終了しました。今年度は「ラストスパート完全伴走パック」のみご案内しています。<br />
          2027年度の募集は2027年3月開始予定です。来年度のご相談も無料相談で承ります。無理な勧誘は一切いたしません。
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' as const }}>
          <a href="/#booking" className="btn btn-white">
            無料相談を予約する
          </a>
          <Link href="/plan/lastspurt" className="btn btn-white" style={{ background: 'transparent', border: '2px solid #fff', color: '#fff' }}>
            パックの詳細を見る
          </Link>
        </div>
      </div>
    </section>
  );
}
