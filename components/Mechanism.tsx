import styles from './mechanism.module.css';

const badItems = [
  '「1日◯時間勉強した」',
  '「問題集を◯周した」',
  '「参考書を◯冊終えた」',
];

const goodItems = [
  '過去問で失点している分野と、その原因',
  '配点が高いのに取りきれていない問題',
  '合格最低点まで、あと何点・どこで取るか',
];

const steps = [
  {
    no: 'STEP 01',
    title: '過去問を分析する',
    desc: '志望校の出題傾向・配点・難易度を分解し、「何が」「どれだけ」できれば合格点に届くのかを明らかにします。',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9A071A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.3-4.3" />
        <path d="M8 11h6M11 8v6" />
      </svg>
    ),
  },
  {
    no: 'STEP 02',
    title: '合格までの「差分」を特定する',
    desc: '現状の実力と合格ラインの差を、科目・分野・能力レベルまで細かく分解。やらなくていいことを削り、やるべきことだけを残します。',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9A071A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19V5M20 19V5" />
        <path d="M8 12h8" />
        <path d="M13 9l3 3-3 3M11 9l-3 3 3 3" />
      </svg>
    ),
  },
  {
    no: 'STEP 03',
    title: '差分に直結する学習だけを組み立てる',
    desc: '残り時間から逆算し、差分を埋めるためのタスクだけを毎日の計画に落とし込みます。進捗に応じて計画は何度でも組み直します。',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9A071A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 6h16M4 12h10M4 18h7" />
        <path d="M17 15l2 2 4-4" />
      </svg>
    ),
  },
];

function GapDiagram() {
  return (
    <svg
      viewBox="0 0 560 300"
      width="100%"
      role="img"
      aria-label="現状の実力と合格ラインの差分だけにアプローチする図"
      style={{ display: 'block', maxWidth: '560px', margin: '0 auto' }}
    >
      <defs>
        <pattern id="gapHatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="8" height="8" fill="rgba(154,7,26,0.08)" />
          <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(154,7,26,0.35)" strokeWidth="2" />
        </pattern>
      </defs>

      {/* 軸 */}
      <line x1="70" y1="250" x2="520" y2="250" stroke="#D4D4D8" strokeWidth="1.5" />
      <line x1="70" y1="40" x2="70" y2="250" stroke="#D4D4D8" strokeWidth="1.5" />
      <text x="24" y="150" fontSize="11" fill="#9CA3AF" transform="rotate(-90 24 150)" textAnchor="middle">得点</text>

      {/* 合格ライン */}
      <line x1="70" y1="70" x2="520" y2="70" stroke="#9A071A" strokeWidth="2" strokeDasharray="6 5" />
      <text x="520" y="62" fontSize="12" fontWeight="700" fill="#9A071A" textAnchor="end">合格ライン</text>

      {/* 現状の実力バー */}
      <rect x="120" y="150" width="90" height="100" rx="6" fill="#D4D4D8" />
      <text x="165" y="272" fontSize="12" fontWeight="700" fill="#4B5563" textAnchor="middle">いまの実力</text>

      {/* 差分（ハッチ） */}
      <rect x="120" y="70" width="90" height="80" rx="6" fill="url(#gapHatch)" stroke="#9A071A" strokeWidth="2" />

      {/* 差分ブラケット */}
      <path d="M225 70 h10 v80 h-10" fill="none" stroke="#9A071A" strokeWidth="1.5" />
      <text x="248" y="104" fontSize="13" fontWeight="700" fill="#9A071A">差分</text>
      <text x="248" y="122" fontSize="11" fill="#6B7280">合格に足りない部分</text>

      {/* 矢印と説明 */}
      <path d="M375 150 C 330 150, 300 125, 250 112" fill="none" stroke="#9A071A" strokeWidth="1.8" markerEnd="url(#arrow)" />
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 z" fill="#9A071A" />
        </marker>
      </defs>
      <rect x="380" y="130" width="130" height="64" rx="10" fill="#fff" stroke="#9A071A" strokeWidth="1.5" />
      <text x="445" y="155" fontSize="12.5" fontWeight="700" fill="#2D2D3A" textAnchor="middle">ここにだけ</text>
      <text x="445" y="175" fontSize="12.5" fontWeight="700" fill="#9A071A" textAnchor="middle">集中してアプローチ</text>

      {/* 量の指標（やらない） */}
      <g opacity="0.75">
        <rect x="380" y="206" width="130" height="34" rx="8" fill="#F3F4F6" stroke="#E5E7EB" />
        <text x="445" y="228" fontSize="11.5" fill="#9CA3AF" textAnchor="middle">時間・量で測らない</text>
      </g>
    </svg>
  );
}

export default function Mechanism() {
  return (
    <section className={`${styles.section} animate-on-scroll`} id="mechanism">
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <p className="section-label">The Mechanism</p>
          <h2 className="section-title">
            最短で成績が伸びる仕組み
          </h2>
          <p className={styles.lead}>
            Essenceは、決まったカリキュラムを当てはめる場所ではありません。
            志望校の過去問を分析し、合格に必要な「差分」だけを特定して、そこを埋めるための学習を一人ひとり組み立てます。
          </p>
        </div>

        <div className={styles.top}>
          <div className={`${styles.diagramCard} animate-on-scroll slide-left`}>
            <GapDiagram />
            <p className={styles.diagramCaption}>
              伸ばすべきは「勉強時間」ではなく、合格ラインとの差分。差分が小さくなるほど、成績は最短で伸びます。
            </p>
          </div>

          <div className={`${styles.compare} animate-on-scroll slide-right`}>
            <div className={`${styles.compareCard} ${styles.compareBad}`}>
              <div className={styles.compareTitle} style={{ color: '#6B7280' }}>
                <span style={{ color: '#D4D4D8', fontSize: '18px' }}>&#10005;</span>
                量の指標で管理する
              </div>
              <ul className={styles.compareList}>
                {badItems.map((t) => (
                  <li key={t} style={{ color: '#9CA3AF' }}>
                    <span style={{ color: '#D4D4D8', flexShrink: 0 }}>&#8212;</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <p style={{ fontSize: '12.5px', color: '#9CA3AF', marginTop: '12px', lineHeight: 1.7 }}>
                頑張った量は見えても、合格に近づいたかは分からない。
              </p>
            </div>

            <div className={`${styles.compareCard} ${styles.compareGood}`}>
              <div className={styles.compareTitle} style={{ color: 'var(--primary)' }}>
                <span style={{ fontSize: '18px' }}>&#10003;</span>
                差分の指標で管理する（Essence）
              </div>
              <ul className={styles.compareList}>
                {goodItems.map((t) => (
                  <li key={t} style={{ color: '#2D2D3A' }}>
                    <span style={{ color: 'var(--primary)', flexShrink: 0 }}>&#10003;</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              <p style={{ fontSize: '12.5px', color: '#4B5563', marginTop: '12px', lineHeight: 1.7 }}>
                「合格まであと何が足りないか」が常に見えるから、迷わず進める。
              </p>
            </div>
          </div>
        </div>

        <div className={styles.steps}>
          {steps.map((s, i) => (
            <div key={s.no} className={`${styles.step} animate-on-scroll stagger-${i + 1}`}>
              <p className={styles.stepNo}>{s.no}</p>
              <div className={styles.stepIcon}>{s.icon}</div>
              <h3 className={styles.stepTitle}>{s.title}</h3>
              <p className={styles.stepDesc}>{s.desc}</p>
              {i < steps.length - 1 && (
                <div className={styles.stepArrow} aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path d="M6 12l4-4-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        <p className={styles.summary}>
          だから、やみくもに量をこなすより<br className="mobile-br" />
          <span style={{ color: 'var(--primary)' }}>圧倒的に少ない遠回りで、成績が伸びる。</span>
        </p>
      </div>
    </section>
  );
}
