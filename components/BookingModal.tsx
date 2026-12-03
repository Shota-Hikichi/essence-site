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
    html.classList.add('booking-modal-open'); // default cursor + custom cursor hidden (see globals.css)
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeModal(); };
    document.addEventListener('keydown', onKey);
    closeBtnRef.current?.focus();
    return () => {
      html.style.overflow = prev;
      html.classList.remove('booking-modal-open');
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
          -webkit-backdrop-filter: blur(0px); backdrop-filter: blur(0px);
          opacity: 0; visibility: hidden; pointer-events: none;
          transition:
            opacity 0.28s ease,
            visibility 0.28s ease,
            -webkit-backdrop-filter 0.28s ease,
            backdrop-filter 0.28s ease;
        }
        .booking-modal.open {
          opacity: 1; visibility: visible; pointer-events: auto;
          -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);
          transition:
            opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1),
            visibility 0.55s cubic-bezier(0.22, 1, 0.36, 1),
            -webkit-backdrop-filter 0.7s cubic-bezier(0.22, 1, 0.36, 1),
            backdrop-filter 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .booking-modal-dialog {
          position: relative;
          width: min(1040px, 100%);
          max-height: calc(100dvh - 32px);
          overflow-y: auto; -webkit-overflow-scrolling: touch; overscroll-behavior: contain;
          background: #fff; border-radius: 18px;
          box-shadow: 0 30px 80px rgba(0,0,0,0.35);
          padding: 28px 24px 20px;
          opacity: 0;
          transform: translateY(28px) scale(0.965);
          filter: blur(6px);
          transition:
            opacity 0.22s ease,
            transform 0.22s ease,
            filter 0.22s ease;
        }
        .booking-modal.open .booking-modal-dialog {
          opacity: 1; transform: none; filter: blur(0);
          transition:
            opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.06s,
            transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.06s,
            filter 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.06s;
        }
        .booking-modal-head, .booking-modal-body, .booking-modal-close {
          opacity: 0; transform: translateY(10px);
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .booking-modal.open .booking-modal-head {
          opacity: 1; transform: none;
          transition: opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.22s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.22s;
        }
        .booking-modal.open .booking-modal-body {
          opacity: 1; transform: none;
          transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.34s, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.34s;
        }
        .booking-modal.open .booking-modal-close {
          opacity: 1; transform: none;
          transition: opacity 0.5s ease 0.45s, transform 0.5s ease 0.45s;
        }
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
            transform: translateY(40px);
          }
          .booking-modal-head { margin-bottom: 10px; }
          .booking-modal-title { font-size: 19px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .booking-modal, .booking-modal-dialog, .booking-modal-head, .booking-modal-body, .booking-modal-close {
            transition-duration: 0.01s !important; transition-delay: 0s !important;
          }
        }
      `}</style>
    </div>
  );
}
