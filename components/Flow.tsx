import styles from './flow.module.css';

const iconProps = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: '#9A071A',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

const steps = [
  {
    phase: 'START',
    title: '15分の無料相談',
    desc: 'LINEまたはWebから予約。現在の状況と志望校をざっくりお伺いし、Essenceが合うかどうかを一緒に確認します。',
    meta: '所要時間 約15分',
    icon: (
      <svg {...iconProps}>
        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
      </svg>
    ),
  },
  {
    phase: 'STEP 1',
    title: 'ヒアリング',
    desc: '現状の学力・模試結果・生活リズム・性格まで丁寧にヒアリング。志望校の過去問をもとに、合格までの「差分」を洗い出します。',
    meta: 'ご契約後すぐ',
    icon: (
      <svg {...iconProps}>
        <path d="M4 5h16v11H9l-5 4z" />
        <path d="M8 9h8M8 12h5" />
      </svg>
    ),
  },
  {
    phase: 'STEP 2',
    title: 'ロードマップ作成',
    desc: '差分を埋めるために必要な教材・順序・期限を科目別に設計。残り時間から逆算した、あなた専用の学習計画をお渡しします。',
    meta: '科目別・月別に設計',
    icon: (
      <svg {...iconProps}>
        <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" />
        <path d="M9 4v14M15 6v14" />
      </svg>
    ),
  },
  {
    phase: 'STEP 3',
    title: '毎日の進捗管理',
    desc: 'チャットで日々のタスクを報告・質問。遅れや詰まりはその日のうちに修正するので、計画が「絵に描いた餅」になりません。',
    meta: 'チャットで毎日',
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
        <path d="M9 15l2 2 4-4" />
      </svg>
    ),
  },
  {
    phase: 'STEP 4',
    title: '電話・ビデオ通話で戦略相談',
    desc: '週1〜2回（プランにより回数・時間が異なります）、進捗の確認と戦略の見直しを対話で深掘り。迷いや不安もここで解消します。',
    meta: '週1〜2回／最大1時間',
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="7" width="13" height="10" rx="2" />
        <path d="M16 10l5-3v10l-5-3z" />
      </svg>
    ),
  },
  {
    phase: 'STEP 5',
    title: '月次の見直し・ロードマップ更新',
    desc: '模試や過去問の結果を反映し、差分の変化に合わせてロードマップを更新。合格まで軌道修正を繰り返します。',
    meta: '毎月アップデート',
    icon: (
      <svg {...iconProps}>
        <path d="M20 12a8 8 0 1 1-2.3-5.7" />
        <path d="M20 4v5h-5" />
      </svg>
    ),
  },
];

export default function Flow() {
  return (
    <section className="flow animate-on-scroll" id="flow">
      <div className="container">
        <p className="section-label">How It Works</p>
        <h2 className="section-title">ご利用の流れ</h2>
        <p className="section-subtitle" style={{ margin: '0 auto' }}>
          無料相談からスタートし、ヒアリング → ロードマップ作成 → 毎日の進捗管理 → 定期の通話相談と、
          合格まで一貫して伴走します。
        </p>

        <div className={styles.steps}>
          {steps.map((s, i) => (
            <div key={s.phase} className={`${styles.step} animate-on-scroll stagger-${Math.min(i + 1, 5)}`}>
              <div className={styles.stepHead}>
                <div className={styles.number}>{i === 0 ? '0' : i}</div>
                <div className={styles.icon}>{s.icon}</div>
              </div>
              <p className={styles.phase}>{s.phase}</p>
              <h3 className={styles.title}>{s.title}</h3>
              <p className={styles.desc}>{s.desc}</p>
              <span className={styles.meta}>{s.meta}</span>
            </div>
          ))}
        </div>

        <p className={styles.note}>
          STEP 3〜5 はご契約期間中ずっと繰り返されます。<br className="mobile-br" />
          入会金・退会金はなく、まずは無料相談からお気軽にどうぞ。
        </p>
      </div>
    </section>
  );
}
