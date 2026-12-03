import type { Metadata } from 'next';
import ThanksClient from './ThanksClient';

export const metadata: Metadata = {
  title: 'ご予約ありがとうございます',
  robots: { index: false, follow: false },
};

export default function ThanksPage() {
  return <ThanksClient />;
}
