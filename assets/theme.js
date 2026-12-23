/* Day or night theme. It follows the visitor's clock until they use the switch; a choice that matches the clock hands control back to it.
   Runs before the first paint, so the page never flashes the wrong colours. */
(function(){
  const DAY = [7, 18];   // the day theme runs from 07:00 to 18:00, the visitor's local time
  const root = document.documentElement, KEY = 'cs-theme';
  let kept = null;
  try { kept = localStorage.getItem(KEY); } catch (e) {}
  const byClock = () => { const h = new Date().getHours(); return h >= DAY[0] && h < DAY[1] ? 'light' : 'dark'; };
  function apply(){
    const now = kept === 'light' || kept === 'dark' ? kept : byClock();
    if (root.dataset.theme === now) return;
    root.dataset.theme = now;
    document.querySelector('meta[name=theme-color]').content = now === 'dark' ? '#0B0D12' : '#2340D9';
    document.dispatchEvent(new Event('themechange'));
  }
  window.siteTheme = {
    toggle(){
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      kept = next === byClock() ? null : next;
      try { kept ? localStorage.setItem(KEY, kept) : localStorage.removeItem(KEY); } catch (e) {}
      apply();
    }
  };
  apply();
  setInterval(apply, 60000);
  document.addEventListener('visibilitychange', apply);
  addEventListener('storage', e => { if (e.key === KEY){ kept = e.newValue; apply(); } });   // other open tabs follow
})();

/* Set before the page is drawn, so the phone header does not jump when site.js arrives. If site.js fails, its tag takes them off again. */
document.documentElement.classList.add('js', 'has-menu');
