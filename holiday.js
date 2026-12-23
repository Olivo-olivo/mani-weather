(() => {
  'use strict';
  const banner = document.getElementById('christmasBanner');
  if (!banner) return;
  // 23 Dec 2026 00:00 through 6 Jan 2027 23:59:59 Greek time (UTC+02 in winter).
  const start = Date.UTC(2026, 11, 22, 22);
  const end = Date.UTC(2027, 0, 6, 22);
  const update = () => {
    const now = Date.now();
    banner.hidden = now < start || now >= end;
  };
  update();
  window.addEventListener('pageshow', update);
  document.addEventListener('visibilitychange', update);
  window.setInterval(update, 60 * 1000);
})();
