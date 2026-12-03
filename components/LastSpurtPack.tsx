'use client';

import { useEffect, useState } from 'react';
import styles from './lastspurt.module.css';

const CAPACITY = 15;

// 含まれる内容（文言・範囲は指示どおり固定。効果の断定・金額併記はしない）
const includes: { text: string; note?: string }[] = [
  { text: '毎日の進捗確認・チャット無制限' },
  { text: '入試までの逆算ロードマップ（個別作成）' },
  { text: '過去問・添削の優先キュー' },
  { text: '電話相談（月2回・30分）' },
  { text: '保護者を含む三者面談（開始時に1回）' },
  { text: 'Imashiru（過去問の合否判定ツール）使い放題', note: '※2027年3月31日まで' },
  { text: '合格ライン差分レポート（隔週・保護者にも共有）' },
  { text: 'パック生限定ライブ（年末・共通テスト前週・共通テスト直後の3回）＋アーカイブ' },
  { text: '共通テスト後の出願判定シート', note: '自己採点の提出から72時間以内に文書でお渡し' },
  { text: '受験日程表の作成', note: '出願締切・試験日・手続き期限を1枚に整理' },
  { text: '入試前日の個別メッセージと、前日・当日ガイド' },
  { text: '結果後の進路相談（1回20分・2027年3月15日まで）' },
];

export default function LastSpurtPack() {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    fetch('/api/slots')
      .then((r) => r.json())
      .then((d) => { if (typeof d?.lastspurt === 'number') setRemaining(d.lastspurt); })
      .catch(() => {});
  }, []);

  const soldOut = remaining === 0;

  return (
    <section className={styles.section} id="lastspurt">
      <div className={`container ${styles.inner}`}>
        <p className="section-label">Last Spurt</p>
        <h2 className="section-title">ラストスパート完全伴走パック</h2>
        <p className="section-subtitle" style={{ margin: '0 auto' }}>
          直前期・限定募集。残り期間の計画と毎日の管理を、入試当日まで一貫して伴走する期間限定のパックです。
        </p>

        <div className={styles.grid}>
          {/* 左：価格・条件 */}
          <div className={`${styles.card} ${styles.accent} animate-on-scroll stagger-1`}>
            <p className={styles.phase}>直前期・限定募集</p>
            <h3 className={styles.name}>ラストスパート完全伴走パック</h3>
            <div className={styles.price}>&yen;128,000<span>一括</span></div>
            <p className={styles.period}>税込・新規の方のみ</p>

            <dl className={styles.terms}>
              <div>
                <dt>定員</dt>
                <dd>
                  {CAPACITY}名
                  {remaining !== null && (
                    <>
                      {'　'}
                      {soldOut
                        ? <span className={styles.soldOut}>満席（受付終了）</span>
                        : <span className={styles.remaining}>残り{remaining}枠</span>}
                    </>
                  )}
                </dd>
              </div>
              <div>
                <dt>申込締切</dt>
                <dd>12月20日</dd>
              </div>
              <div>
                <dt>期間</dt>
                <dd>申込日〜第一志望の入試終了まで（最長 2027年2月28日）</dd>
              </div>
            </dl>

            <div className={styles.ctaWrap}>
              <a href="/#booking" className="btn btn-primary" style={{ cursor: 'pointer' }}>
                無料相談でパックの詳細を聞く
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 12l4-4-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </a>
              <p className={styles.ctaNote}>
                お申込みは15分の無料相談でのご案内後に承ります。無理な勧誘は一切いたしません。
              </p>
            </div>
          </div>

          {/* 右：含まれる内容 */}
          <div className={`${styles.card} animate-on-scroll stagger-2`}>
            <h4 className={styles.listTitle}>含まれる内容</h4>
            <p className={styles.listLead}>
              入試までの設計から、共通テスト後の出願判断、結果後の進路相談まで。
            </p>
            <ul className={styles.list}>
              {includes.map((item) => (
                <li key={item.text}>
                  <span className={styles.check}>&#10003;</span>
                  <div>
                    {item.text}
                    {item.note && <small>{item.note}</small>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className={styles.flowLine}>
          お申込みまでの流れ：<b>15分の無料相談</b> → <b>面談でパックの詳細をご案内</b> → <b>お申込み・開始</b>
        </p>
        <p className={styles.note}>
          ※本パックは学習計画の設計と伴走を目的としたサービスであり、合格を保証するものではありません。<br className="mobile-br" />
          ※解約・返金の条件は<a href="/tokushoho">特定商取引法に基づく表記</a>をご確認ください。
        </p>
      </div>
    </section>
  );
}
