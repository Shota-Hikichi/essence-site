import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'ラストスパート完全伴走パック（直前期・限定募集）',
  description:
    '昨年度の直前期に圧倒的な成績向上を実現した高密度サポートを限定でご提供。入試までの逆算ロードマップ、毎日の進捗確認、電話相談 週3回まで、共通テスト後の出願判定シートまで、入試当日まで一貫して伴走します。¥128,000（一括・新規の方のみ・申込締切12月20日）。',
  alternates: { canonical: 'https://www.essence-coaching.net/plan/lastspurt' },
  openGraph: {
    title: 'ラストスパート完全伴走パック | Essence',
    description: '直前期・限定募集。入試当日まで高密度に伴走する期間限定パック。¥128,000（一括）・申込締切12月20日。',
    url: 'https://www.essence-coaching.net/plan/lastspurt',
    type: 'website',
  },
};

const icon = (d: string) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9A071A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

// 含まれる内容（文言は固定）。見せ方として6つのカードにグループ化
const features = [
  {
    icon: icon('M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z'),
    title: '毎日の進捗確認・チャット無制限',
    desc: '毎日のタスク報告と質問をチャットで受け付け、遅れや詰まりはその日のうちに修正します。計画が「絵に描いた餅」にならないための土台です。',
    details: ['毎日の進捗確認・チャット無制限', '過去問・添削の優先キュー'],
  },
  {
    icon: icon('M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14'),
    title: '入試までの逆算ロードマップ',
    desc: '志望校の過去問と現状の差分から、残り期間で「やること・やらないこと」を科目別に決めます。日程表とセットで、出願から試験当日までの動きを1枚に整理します。',
    details: ['入試までの逆算ロードマップ（個別作成）', '受験日程表の作成（出願締切・試験日・手続き期限を1枚に整理）', '合格ライン差分レポート（隔週・保護者にも共有）'],
  },
  {
    icon: icon('M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z'),
    title: '電話相談 週3回まで・三者面談',
    desc: '迷いや不安はその週のうちに対話で解消します。保護者の方を含む三者面談は回数の上限なく、必要なタイミングで実施します。',
    details: ['電話相談（週3回まで・1回最大1時間）', '保護者を含む三者面談（回数上限なし）'],
  },
  {
    icon: icon('M3 3v18h18 M7 14l4-4 4 4 5-6'),
    title: 'Imashiru 使い放題',
    desc: '過去問の得点から合否の見通しを数値で確認できるツールを、期間中いつでも使えます。「あと何点」を把握しながら優先順位を組み直します。',
    details: ['Imashiru（過去問の合否判定ツール）使い放題 ※2027年3月31日まで'],
  },
  {
    icon: icon('M23 7l-7 5 7 5V7z M1 5h15v14H1z'),
    title: '限定ライブと出願判定シート',
    desc: '年末・共通テスト前週・共通テスト直後の3回、パック生限定でライブを実施（アーカイブあり）。共通テスト後は自己採点をもとに出願の判断材料を文書でお渡しします。',
    details: ['パック生限定ライブ（年末・共通テスト前週・共通テスト直後の3回）＋アーカイブ', '共通テスト後の出願判定シート（自己採点の提出から72時間以内に文書でお渡し）'],
  },
  {
    icon: icon('M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'),
    title: '入試前日から結果後まで',
    desc: '入試前日には個別のメッセージと前日・当日の過ごし方ガイドをお届けします。結果が出たあとの進路相談まで含めて伴走します。',
    details: ['入試前日の個別メッセージと、前日・当日ガイド', '結果後の進路相談（1回20分・2027年3月15日まで）'],
  },
];

const timeline = [
  { when: 'お申込み直後', title: 'ヒアリング・三者面談・ロードマップ作成', desc: '現状の得点と志望校の差分を洗い出し、入試までの逆算ロードマップと受験日程表をお渡しします。保護者の方を含む三者面談で方針を共有します。' },
  { when: '12月下旬', title: '年末ライブ（パック生限定）', desc: '年末年始の過ごし方と、共通テストまでの最終調整の考え方を共有します。' },
  { when: '1月中旬', title: '共通テスト前週ライブ・直前の調整', desc: '本番1週間前の優先順位と当日の動き方を確認します。毎日の進捗確認と差分レポートは継続します。' },
  { when: '共通テスト直後', title: '直後ライブ・出願判定シート', desc: '自己採点をご提出いただいてから72時間以内に、出願の判断材料を文書でお渡しします（志望校リストを事前にご提出いただいた方が対象）。' },
  { when: '2月', title: '私大・国公立前期：入試前日の個別メッセージ', desc: '各試験の前日に個別のメッセージと前日・当日ガイドをお送りします。国公立前期（2月25日〜）の直前まで、毎日の進捗確認と電話相談を続けます。' },
  { when: '3月', title: '公立中期・国公立後期まで伴走', desc: '公立中期（3月8日以降）・国公立後期（3月12日以降）を受験する方は、第一志望の入試終了まで伴走を続けます（最長2027年3月25日）。' },
  { when: '結果後〜3月15日', title: '進路相談', desc: '結果を受けての進路について、1回20分の相談を承ります。' },
];

const who = [
  '共通テストまでの残り期間で、何を優先すべきか迷っている',
  '過去問の点数と合格ラインの差分を見ながら計画を組み直したい',
  '出願校の判断を、自己採点後に一人で抱えたくない',
  '保護者にも状況を共有しながら、入試当日まで走り切りたい',
];

export default function LastSpurtPlanPage() {
  return (
    <>
      {/* Hero */}
      <section className="plan-hero">
        <div className="container">
          <Link href="/#lastspurt" className="back-link">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            トップに戻る
          </Link>
          <div className="plan-hero-content">
            <span className="plan-tier-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              LAST SPURT PACK
              <span style={{ background: 'var(--primary)', color: '#fff', padding: '3px 12px', borderRadius: '100px', fontSize: '11px' }}>
                直前期・限定募集
              </span>
            </span>
            <h1>ラストスパート完全伴走パック</h1>
            <p className="plan-hero-desc">
              昨年度の直前期に圧倒的な成績向上を実現した、高密度サポートを限定でご提供します。
              残り期間の計画と毎日の管理、共通テスト後の出願判断、結果後の進路相談まで、入試当日まで一貫して伴走します。
            </p>
            <div className="plan-hero-price">
              <span className="price-amount">&yen;128,000</span>
              <span className="price-period">／一括（税込）</span>
            </div>
            <div className={styles.pills}>
              <span className={styles.pill}>対象 <b>新規の方のみ</b></span>
              <span className={styles.pill}>定員 <b>5名（目安）</b></span>
              <span className={styles.pill}>申込締切 <b>12月20日</b></span>
              <span className={styles.pill}>期間 <b>申込日〜第一志望の入試終了まで（最長 2027年3月25日）</b></span>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a href="/#booking" className="btn btn-primary">
                無料相談でパックの詳細を聞く
              </a>
              <a href="#terms" className="btn btn-outline">
                条件・解約について
              </a>
            </div>
            <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: 1.8, marginTop: '14px' }}>
              お申込みは15分の無料相談でのご案内後に承ります。無理な勧誘は一切いたしません。
            </p>
          </div>
        </div>
      </section>

      {/* Why */}
      <section style={{ padding: '80px 0', background: 'var(--white)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <p className="section-label">Why Last Spurt</p>
            <h2 className="section-title">直前期に差がつくのは、<br className="mobile-br" />勉強量より「計画と管理」</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              残り数週間で全部をやり切ることはできません。合格ラインとの差分から「やること・やらないこと」を決め、毎日止まらずに進める仕組みが必要です。
            </p>
          </div>
          <div className={styles.twoCol}>
            <div className={`${styles.col} ${styles.muted}`}>
              <div className={styles.colLabel}>直前期によくある状態</div>
              <ul>
                <li><span>×</span><span>何をやればいいか分からず、焦りだけが増えて手が止まる</span></li>
                <li><span>×</span><span>全部をやろうとして、結局どれも中途半端に終わる</span></li>
                <li><span>×</span><span>過去問の点数に一喜一憂し、優先順位が毎日変わる</span></li>
                <li><span>×</span><span>自己採点のあと、出願校の判断を一人で慌てて決める</span></li>
              </ul>
            </div>
            <div className={`${styles.col} ${styles.colAccent}`}>
              <div className={styles.colLabel}>このパックでの進め方</div>
              <ul>
                <li><span>✓</span><span>合格ラインとの差分から優先順位を決め、「やらないこと」を先に決める</span></li>
                <li><span>✓</span><span>毎日の進捗確認で、遅れや詰まりをその日のうちに修正する</span></li>
                <li><span>✓</span><span>隔週の差分レポートで現在地を数字で共有し、保護者の方とも認識を揃える</span></li>
                <li><span>✓</span><span>共通テスト後は自己採点の提出から72時間以内に、出願の判断材料を文書でお渡しする</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="plan-features-section">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center' }}>パックに含まれるサポート</h2>
          <p className="section-subtitle" style={{ margin: '0 auto', textAlign: 'center' }}>
            入試までの設計から、毎日の進捗管理、共通テスト後の出願判断、結果後の進路相談まで。直前期に必要な密度でまとめて伴走します。
          </p>
          <div className="features-grid">
            {features.map((f) => (
              <div className="feature-card" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <ul className="feature-details">
                  {f.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section style={{ padding: '80px 0', background: 'var(--white)' }}>
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <p className="section-label">Schedule</p>
            <h2 className="section-title">お申込みから結果後までの流れ</h2>
            <p className="section-subtitle" style={{ margin: '0 auto' }}>
              毎日の進捗確認・チャット・電話相談は期間中ずっと続きます。節目ごとのサポートは以下のとおりです。
            </p>
          </div>
          <div className={styles.timeline}>
            {timeline.map((t) => (
              <div className={styles.tItem} key={t.title}>
                <p className={styles.tWhen}>{t.when}</p>
                <p className={styles.tTitle}>{t.title}</p>
                <p className={styles.tDesc}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who */}
      <section className="plan-who" style={{ background: 'var(--light-bg)' }}>
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center' }}>こんな方に</h2>
          <div className="who-grid">
            {who.map((item) => (
              <div className="who-item" key={item} style={{ background: 'var(--white)', border: '1px solid var(--border)' }}>
                <span className="who-check">&#10003;</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Terms */}
      <section id="terms" style={{ padding: '80px 0', background: 'var(--white)', scrollMarginTop: '80px' }}>
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <p className="section-label">Terms</p>
            <h2 className="section-title">料金・条件</h2>
          </div>
          <dl className={styles.terms}>
            <div><dt>価格</dt><dd>128,000円（消費税込・一括払い）。自動継続課金はありません。</dd></div>
            <div><dt>対象</dt><dd>新規の方のみ</dd></div>
            <div><dt>定員</dt><dd>5名（目安）</dd></div>
            <div><dt>申込締切</dt><dd>2026年12月20日</dd></div>
            <div><dt>期間</dt><dd>お申込日から第一志望校の入試終了まで（最長2027年3月25日。国公立後期日程まで含みます）。結果後の進路相談のみ2027年3月15日まで。Imashiru は2027年3月31日まで利用できます。</dd></div>
            <div><dt>お申込みまでの流れ</dt><dd>15分の無料相談 → 面談でパックの詳細をご案内 → お申込み・開始{'\n'}お支払い方法は面談時にご案内します。</dd></div>
            <div><dt>解約・返金</dt><dd>中途解約の場合、未経過月分を返金します（月は暦月で数え、お申込月を開始月とします）。三者面談・ロードマップ・Imashiru など提供済みの特典は返金額の計算に影響しません。返金時点で Imashiru 等の特典のご利用は終了します。{'\n'}詳細は<Link href="/tokushoho">特定商取引法に基づく表記</Link>をご確認ください。</dd></div>
            <div><dt>出願判定シート</dt><dd>志望校リストを事前にご提出いただいた方が対象です。</dd></div>
          </dl>
          <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: 1.9, maxWidth: '820px', margin: '24px auto 0' }}>
            ※本パックは学習計画の設計と伴走を目的としたサービスであり、合格を保証するものではありません。
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="plan-cta">
        <div className="container">
          <h2>まずは15分の無料相談から</h2>
          <p>
            残り期間の戦い方を一緒に整理します。パックの詳細はその場でご案内しますので、ご検討の段階でもお気軽にどうぞ。<br />
            無理な勧誘は一切いたしません。
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/#booking" className="btn btn-white">
              無料相談を予約する
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
