// 残枠（新規受付枠）の共通定義。
// Redis の essence:slots に保存される値のキーと既定値。/api/slots・/admin・各プラン表示で共有する。
// 2026年度はスタンダード／フルコミットのみ限定で新規受付（ミニマムは受付終了のため管理対象外）。
export type OpenPlanId = 'standard' | 'fullcommit';

export const OPEN_PLAN_IDS: OpenPlanId[] = ['standard', 'fullcommit'];

export const DEFAULT_SLOTS: Record<OpenPlanId, number> = {
  standard: 2,
  fullcommit: 1,
};

export const OPEN_PLAN_LABELS: Record<OpenPlanId, string> = {
  standard: 'スタンダード',
  fullcommit: 'フルコミット',
};

export function isOpenPlanId(id: string | undefined): id is OpenPlanId {
  return id === 'standard' || id === 'fullcommit';
}
