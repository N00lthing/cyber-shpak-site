/* The Rotaract site is one address, /rotaract/, in three languages: Ukrainian there, German in de/, English in en/.
   /rotaract/ picks by the country of the visitor's time zone: Ukraine, Germany, English for the rest. Nothing is sent anywhere.
   A language chosen by hand wins and is remembered. A direct link to de/ or en/ always opens that language. */
(function(){
  const DIR = {uk:'', de:'de/', en:'en/'}, KEY = 'cs-lang', root = document.documentElement;
  const HOME = new URL('../rotaract/', document.currentScript.src);
  const UKRAINE = ['Europe/Kyiv', 'Europe/Kiev', 'Europe/Uzhgorod', 'Europe/Zaporozhye', 'Europe/Simferopol'];
  const GERMANY = ['Europe/Berlin', 'Europe/Busingen'];
  const keep = l => { try { localStorage.setItem(KEY, l); } catch (e) {} };
  document.addEventListener('click', e => { const a = e.target.closest('a[data-lang]'); if (a) keep(a.dataset.lang);
    document.querySelectorAll('.lang[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; });   // a click elsewhere closes the menu
  });
  document.addEventListener('keydown', e => { const d = e.key === 'Escape' && document.querySelector('.lang[open]'); if (d){ d.open = false; d.firstElementChild.focus(); } });
  if (location.pathname.replace(/index\.html$/, '') !== HOME.pathname) return;   // de/ and en/ stay as they are

  const query = new URLSearchParams(location.search);
  let want = query.get('lang'), kept = null;   // ?lang=uk is how the other two pages link here
  try { kept = localStorage.getItem(KEY); } catch (e) {}
  const known = l => Object.hasOwn(DIR, l);
  if (!known(want)) want = kept;
  if (!known(want)){
    let zone = ''; try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {}
    want = UKRAINE.includes(zone) ? 'uk' : GERMANY.includes(zone) ? 'de' : 'en';
  }
  query.delete('lang');
  const rest = (query.size ? '?' + query : '') + location.hash;
  if (want !== 'uk'){ root.style.visibility = 'hidden'; location.replace(HOME + DIR[want] + rest); }
  else if (kept === 'uk' && location.search.includes('lang=')) history.replaceState(null, '', HOME.pathname + rest);
})();
