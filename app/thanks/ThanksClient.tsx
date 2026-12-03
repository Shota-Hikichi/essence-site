'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const REDIRECT_SECONDS = 5;

export default function ThanksClient() {
  const router = useRouter();
  const [remaining, setRemaining] = useState(REDIRECT_SECONDS);

  useEffect(() => {
    const tick = setInterval(() => setRemaining((s) => (s > 0 ? s - 1 : 0)), 1000);
    const timer = setTimeout(() => router.push('/'), REDIRECT_SECONDS * 1000);
    return () => {
      clearInterval(tick);
      clearTimeout(timer);
    };
  }, [router]);

  return (
    <main style={{ paddingTop: '140px', paddingBottom: '120px', background: '#FAFAF7', minHeight: '100vh' }}>
      <div className="container" style={{ maxWidth: '640px', textAlign: 'center' }}>
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'rgba(154, 7, 26, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 28px',
          }}
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#9A071A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>

        <p className="section-label">Thank You</p>
        <h1
          style={{
            fontFamily: "'Noto Serif JP', serif",
            fontSize: '28px',
            fontWeight: 600,
            lineHeight: 1.5,
            color: '#2D2D3A',
            marginBottom: '24px',
          }}
        >
          ご予約ありがとうございます。
        </h1>
        <p style={{ fontSize: '15px', color: '#4B5563', lineHeight: 2.1, marginBottom: '36px' }}>
          ご入力いただいたメールアドレス宛に、相談日時のご案内をお送りしました。<br />
          当日は Google Meet でお話しします。
        </p>

        <Link href="/" className="btn btn-primary" style={{ display: 'inline-flex' }}>
          トップへ戻る
        </Link>
        <p style={{ fontSize: '12px', color: '#9CA3AF', marginTop: '18px' }} aria-live="polite">
          {remaining}秒後にトップページへ自動的に移動します。
        </p>
      </div>
    </main>
  );
}
