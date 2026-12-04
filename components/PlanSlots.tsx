'use client';

import type { CSSProperties, ReactNode } from 'react';
import Link from 'next/link';
import type { OpenPlanId } from '@/lib/slots';
import { useSlots } from './useSlots';

// 残枠の数字だけを文中に差し込む（例：「スタンダード（残り<SlotCount planId="standard" />名）」）
export function SlotCount({ planId }: { planId: OpenPlanId }) {
  const slots = useSlots();
  return <>{slots[planId]}</>;
}

// プランカード・詳細ページ用のピル表示。残枠 0 のときは満席表示に切り替える。
export function SlotBadge({ planId }: { planId: OpenPlanId }) {
  const slots = useSlots();
  const n = slots[planId];
  return n > 0 ? (
    <span className="plan-open">2026年度 新規受付 残り{n}名</span>
  ) : (
    <span className="plan-closed">2026年度 新規受付 満席</span>
  );
}

// 申込導線。残枠がある場合のみ /checkout へのリンクを出す。
export function PlanApplyLink({
  planId,
  className,
  style,
  children,
}: {
  planId: OpenPlanId;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const slots = useSlots();
  if (slots[planId] <= 0) return null;
  return (
    <Link href={`/checkout?plan=${planId}`} className={className} style={style}>
      {children}
    </Link>
  );
}
