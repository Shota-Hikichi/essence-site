export default function CtaSection() {
  return (
    <section className="cta-section" id="booking" style={{ cursor: 'auto', scrollMarginTop: '80px' }}>
      <div className="container">
        <div className="animate-on-scroll scale-up">
          <h2>まずは15分の無料相談から</h2>
          <p>
          引地（Hikky）本人が直接お答えします。受験のお悩み、学習計画の相談、プランのご質問など、お気軽にどうぞ。<br />
          無理な勧誘は一切いたしません。
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '28px', marginTop: '8px' }}>
          <a href="/#booking" className="btn btn-white" style={{ cursor: 'pointer' }}>
            無料相談を予約する
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 12l4-4-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </a>
          <p style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.7)', marginTop: '-12px', lineHeight: 1.8 }}>
            ボタンを押すと、その場で日程を選んでご予約いただけます（Google Meet）。
          </p>

        </div>
      </div>
    </section>
  );
}
