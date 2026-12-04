'use client';

import { useEffect, useState } from 'react';
import { DEFAULT_SLOTS, type OpenPlanId } from '@/lib/slots';

// /api/slots から残枠を取得する。取得前・失敗時は既定値を表示する（SSR とクライアント初期描画を一致させるため）。
export function useSlots(): Record<OpenPlanId, number> {
  const [slots, setSlots] = useState<Record<OpenPlanId, number>>(DEFAULT_SLOTS);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/slots', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: Record<string, unknown> | null) => {
        if (cancelled || !data) return;
        setSlots({
          standard: typeof data.standard === 'number' ? data.standard : DEFAULT_SLOTS.standard,
          fullcommit: typeof data.fullcommit === 'number' ? data.fullcommit : DEFAULT_SLOTS.fullcommit,
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return slots;
}
