// Approved KETOWAY measurement projects. External scripts load asynchronously.
const GA_MEASUREMENT_ID = "G-QZ90KLKZY9";
const CLARITY_ID = "yyf7wjcu35";

// User-provided OKKI binding. Keep gId empty: GA4 is already loaded below.
window.okkiConfigs = window.okkiConfigs || [];
window.okkiAdd = window.okkiAdd || function () { window.okkiConfigs.push(arguments); };
if (!document.querySelector('script[data-ketoway-okki]')) {
  window.okkiAdd('analytics', { siteId: '444731-34077', gId: '' });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://tfile.xiaoman.cn/okki/analyze.js?id=444731-34077-';
  script.dataset.ketowayOkki = 'true';
  document.body.append(script);
}

if (/^G-[A-Z0-9]+$/.test(GA_MEASUREMENT_ID)) {
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
  document.head.append(script);
}
if (/^[a-zA-Z0-9]+$/.test(CLARITY_ID)) {
  window.clarity = window.clarity || function () {
    (window.clarity.q = window.clarity.q || []).push(arguments);
  };
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_ID)}`;
  document.head.append(script);
}
