'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import CalEmbed from './CalEmbed';

// Site-wide booking modal. Any <a href="…#booking"> opens it in place (no page
// scroll), so every「無料相談」CTA works without touching each component.
// The anchor still scrolls to the CTA section when JS is unavailable.
export default function BookingModal() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false); // keep the embed alive after first open
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const openModal = useCallback(() => {
    setMounted(true);
    setOpen(true);
  }, []);
  const closeModal = useCallback(() => setOpen(false), []);

  // Intercept clicks on booking anchors anywhere in the document.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      if (!href.endsWith('#booking')) return;
      e.preventDefault();
      openModal();
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [openModal]);

  // Direct visits to /#booking (shared links, no-JS fallback) open the modal too.
  useEffect(() => {
    if (window.location.hash === '#booking') openModal();
  }, [openModal]);

  // Scroll lock + Esc to close + focus management.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeModal(); };
    document.addEventListener('keydown', onKey);
    closeBtnRef.current?.focus();
    return () => {
      html.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, closeModal]);

  if (!mounted) return null;

  return (
    <div
      className={`booking-modal${open ? ' open' : ''}`}
      aria-hidden={!open}
      onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
    >
      <div className="booking-modal-dialog" role="dialog" aria-modal="true" aria-label="無料相談の予約">
        <button
          ref={closeBtnRef}
          type="button"
          className="booking-modal-close"
          onClick={closeModal}
          aria-label="閉じる"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        <div className="booking-modal-head">
          <p className="booking-modal-label">FREE CONSULTATION</p>
          <h2 className="booking-modal-title">15分の無料相談を予約する</h2>
          <p className="booking-modal-desc">ご希望の日時を選んでそのままご予約いただけます。当日は Google Meet でお話しします。</p>
        </div>
        <div className="booking-modal-body">
          <CalEmbed />
        </div>
      </div>

      <style>{`
        .booking-modal {
          position: fixed; inset: 0; z-index: 100000;
          display: flex; align-items: center; justify-content: center;
          padding: 16px;
          background: rgba(30, 8, 12, 0.55);
          -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
          opacity: 0; visibility: hidden; pointer-events: none;
          transition: opacity 0.25s ease, visibility 0.25s ease;
        }
        .booking-modal.open { opacity: 1; visibility: visible; pointer-events: auto; }
        .booking-modal-dialog {
          position: relative;
          width: min(1040px, 100%);
          max-height: calc(100dvh - 32px);
          overflow-y: auto; -webkit-overflow-scrolling: touch; overscroll-behavior: contain;
          background: #fff; border-radius: 18px;
          box-shadow: 0 30px 80px rgba(0,0,0,0.35);
          padding: 28px 24px 20px;
          transform: translateY(12px) scale(0.98);
          transition: transform 0.25s ease;
        }
        .booking-modal.open .booking-modal-dialog { transform: none; }
        .booking-modal-close {
          position: absolute; top: 12px; right: 12px; z-index: 2;
          width: 40px; height: 40px; border-radius: 50%;
          border: 1px solid #E5E7EB; background: #fff; color: #2D2D3A;
          display: flex; align-items: center; justify-content: center; cursor: pointer;
        }
        .booking-modal-close:hover { background: #F3F4F6; }
        .booking-modal-head { text-align: center; margin: 0 auto 14px; max-width: 640px; }
        .booking-modal-label {
          font-family: 'Cormorant Garamond', serif; font-size: 12px; font-weight: 600;
          letter-spacing: 3px; color: var(--primary); margin-bottom: 6px;
        }
        .booking-modal-title {
          font-family: 'Noto Serif JP', serif; font-size: 22px; font-weight: 600;
          color: #2D2D3A; line-height: 1.5; margin-bottom: 8px;
        }
        .booking-modal-desc { font-size: 13px; color: #6B7280; line-height: 1.8; }
        .booking-modal-body { min-height: 420px; }
        @media (max-width: 767px) {
          .booking-modal { padding: 0; align-items: flex-end; }
          .booking-modal-dialog {
            max-height: 100dvh; border-radius: 18px 18px 0 0;
            padding: 56px 12px 16px;
            transform: translateY(24px);
          }
          .booking-modal-head { margin-bottom: 10px; }
          .booking-modal-title { font-size: 19px; }
        }
      `}</style>
    </div>
  );
}
