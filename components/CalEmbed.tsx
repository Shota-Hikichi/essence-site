'use client';

import { useEffect } from 'react';

// Cal.com inline embed (official snippet adapted to run inside a React effect).
// Event type: essence-coaching/15min-phone-consultation
const CAL_NAMESPACE = '15min-phone-consultation';
const CAL_LINK = 'essence-coaching/15min-phone-consultation';
const CONTAINER_ID = 'my-cal-inline-15min-phone-consultation';

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    Cal?: any;
  }
}

function loadCalSnippet() {
  // Verbatim logic of the Cal.com loader snippet.
  (function (C: any, A: string, L: string) {
    const p = function (a: any, ar: any) { a.q.push(ar); };
    const d = C.document;
    C.Cal = C.Cal || function () {
      const cal = C.Cal;
      // eslint-disable-next-line prefer-rest-params
      const ar = arguments;
      if (!cal.loaded) {
        cal.ns = {};
        cal.q = cal.q || [];
        d.head.appendChild(d.createElement('script')).src = A;
        cal.loaded = true;
      }
      if (ar[0] === L) {
        const api: any = function () { p(api, arguments); };
        const namespace = ar[1];
        api.q = api.q || [];
        if (typeof namespace === 'string') {
          cal.ns[namespace] = cal.ns[namespace] || api;
          p(cal.ns[namespace], ar);
          p(cal, ['initNamespace', namespace]);
        } else p(cal, ar);
        return;
      }
      p(cal, ar);
    };
  })(window, 'https://app.cal.com/embed/embed.js', 'init');
}

export default function CalEmbed() {
  useEffect(() => {
    const el = document.getElementById(CONTAINER_ID);
    if (!el || el.dataset.calInit) return; // guard against StrictMode double-invoke
    el.dataset.calInit = '1';

    loadCalSnippet();
    const Cal = window.Cal;
    Cal('init', CAL_NAMESPACE, { origin: 'https://app.cal.com' });

    Cal.ns[CAL_NAMESPACE]('inline', {
      elementOrSelector: `#${CONTAINER_ID}`,
      config: { layout: 'month_view' },
      calLink: CAL_LINK,
    });

    Cal.ns[CAL_NAMESPACE]('ui', { theme: 'light', hideEventTypeDetails: false, layout: 'month_view' });

    // Cal.com's post-booking redirect is a paid feature; listen for the
    // bookingSuccessful event instead and move to our own thanks page.
    Cal.ns[CAL_NAMESPACE]('on', {
      action: 'bookingSuccessful',
      callback: function () {
        window.location.href = '/thanks';
      },
    });
  }, []);

  return (
    <div
      id={CONTAINER_ID}
      style={{ width: '100%', overflow: 'auto', minHeight: '520px' }}
    />
  );
}
