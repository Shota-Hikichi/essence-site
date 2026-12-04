import Link from 'next/link';
import { isOpenPlanId } from '@/lib/slots';
import { PlanApplyLink, SlotCount } from '../PlanSlots';

interface PlanCtaProps {
  planId?: string;
}

// スタンダード／フルコミットは残枠の範囲で申込導線を表示。ミニマムは2026年度の新規受付終了のため案内のみ
export default function PlanCta({ planId }: PlanCtaProps) {
  const open = isOpenPlanId(planId);
  const outlineStyle = { background: 'transparent', border: '2px solid #fff', color: '#fff' } as const;
  return (
    <section className="plan-cta">
      <div className="container">
        <h2>まずは15分の無料相談から</h2>
        {open ? (
          <p>
            2026年度は限定で新規受付中です（残り<SlotCount planId={planId} />名）。あなたに最適なプランをご提案します。無理な勧誘は一切いたしません。
          </p>
        ) : (
          <p>
            このプランの2026年度新規受付は終了しました。今年度は「ラストスパート完全伴走パック」に加え、スタンダード（残り<SlotCount planId="standard" />名）・フルコミット（残り<SlotCount planId="fullcommit" />名）のみ限定で受付中です。<br />
            2027年度の募集は2027年3月開始予定です。来年度のご相談も無料相談で承ります。無理な勧誘は一切いたしません。
          </p>
        )}
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' as const }}>
          <a href="/#booking" className="btn btn-white">
            無料相談を予約する
          </a>
          {open ? (
            <PlanApplyLink planId={planId} className="btn btn-white" style={outlineStyle}>
              このプランに申し込む
            </PlanApplyLink>
          ) : (
            <Link href="/plan/lastspurt" className="btn btn-white" style={outlineStyle}>
              パックの詳細を見る
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
