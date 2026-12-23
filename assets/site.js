/* One script for all the tournament pages. The words it writes come from TEXT, by the page's lang; paths start at this file's folder. */
const root = document.documentElement;
const BASE = new URL('..', document.currentScript.src).href;
const TEXT = {
  en: {
    colour: name => name,
    knife: (blade, handle) => `3D model of the prize: a plastic karambit replica with ${/^[aeiou]/i.test(blade) ? 'an' : 'a'} ${blade.toLowerCase()} blade and a ${handle.toLowerCase()} handle`,
    copied: 'Copied', byHand: 'Selected, copy it by hand',
    planted: 'Bomb planted', defuse: 'Defusing', won: side => `${side} win`
  },
  de: {
    colour: name => ({Silver:'Silber', White:'Weiß', Black:'Schwarz', Red:'Rot', Orange:'Orange', Yellow:'Gelb', Green:'Grün', Teal:'Türkis', 'Light blue':'Hellblau', Lilac:'Flieder', Graphite:'Graphit', Grey:'Grau', Sand:'Sand', Olive:'Oliv', Navy:'Marineblau'})[name],
    knife: (blade, handle) => `3D-Modell des Preises: Karambit-Replik aus Kunststoff. Klinge: ${blade}, Griff: ${handle}`,
    copied: 'Kopiert', byHand: 'Markiert, bitte von Hand kopieren',
    planted: 'Bombe liegt', defuse: 'Wird entschärft', won: side => `${side} gewinnen`
  },
  uk: {
    colour: name => ({Silver:'Сріблястий', White:'Білий', Black:'Чорний', Red:'Червоний', Orange:'Помаранчевий', Yellow:'Жовтий', Green:'Зелений', Teal:'Бірюзовий', 'Light blue':'Блакитний', Lilac:'Бузковий', Graphite:'Графітовий', Grey:'Сірий', Sand:'Пісочний', Olive:'Оливковий', Navy:'Темно-синій'})[name],
    knife: (blade, handle) => `3D-модель призу: пластикова копія карамбіта. Колір леза: ${blade.toLowerCase()}, колір ручки: ${handle.toLowerCase()}`,
    copied: 'Скопійовано', byHand: 'Виділено, скопіюй вручну',
    planted: 'Бомбу встановлено', defuse: 'Знешкоджують', won: side => `${side} перемогли`
  }
}[root.lang];
const $ = id => document.getElementById(id);
root.classList.add('js', 'has-menu');
const night = () => root.dataset.theme === 'dark';

/* ---------- Day and night switch: the theme itself is set in the head ---------- */
(function(){
  const b = $('theme'), show = () => b.setAttribute('aria-checked', night());
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  b.addEventListener('click', () => {
    if (document.startViewTransition && !still.matches) document.startViewTransition(siteTheme.toggle);
    else siteTheme.toggle();
  });
  document.addEventListener('themechange', show); show();
})();

/* ---------- Filament colours ----------
   They change only the knife. Blue and purple are light shades, so the knife never sinks into either field. */
const BLADES = [
  ['Silver','#C9CFDA'], ['White','#EDEFF3'], ['Black','#1A1C22'], ['Red','#D62B2B'], ['Orange','#FF6B2C'],
  ['Yellow','#FFC531'], ['Green','#2FB35A'], ['Teal','#3DD6C4'], ['Light blue','#5FC8FF'], ['Lilac','#B79BFF']
];
const HANDLES = [
  ['Black','#1A1C22'], ['Graphite','#3A3F4A'], ['Grey','#8C929C'], ['White','#EDEFF3'], ['Sand','#C8B48A'], ['Olive','#556B2F'],
  ['Navy','#1C2A4A'], ['Orange','#FF6B2C'], ['Red','#D62B2B'], ['Yellow','#FFC531'], ['Teal','#3DD6C4'], ['Lilac','#B79BFF']
];
const POSTERS = {Silver:'Black', Orange:'Black', Red:'Sand', Teal:'Graphite'};   // blades with a ready picture and its handle, used without WebGL

let knife = null, blade = BLADES[night() ? 4 : 0], handle = HANDLES[0];   // the starting blade suits the theme; later only the visitor changes it

function paint(){
  $('blade-name').textContent = TEXT.colour(blade[0]);
  $('handle-name').textContent = TEXT.colour(handle[0]);
  if (knife){ knife.setBlade(blade[1]); knife.setHandle(handle[1]); }
  else if (POSTERS[blade[0]]) $('poster').src = BASE + 'img/knife-' + blade[0].toLowerCase() + '.webp';
  $('poster').alt = TEXT.knife(TEXT.colour(blade[0]), TEXT.colour(knife ? handle[0] : POSTERS[blade[0]] || handle[0]));
}
paint();
/* dark filament gets light winding lines, light filament dark ones */
const dark = hex => [1,3,5].reduce((n, i, k) => n + parseInt(hex.slice(i,i+2),16) * [.3,.59,.11][k], 0) < 90;

/* spools are plain radio buttons, so arrow keys work */
function shelf(id, list, pick){
  const box = $(id).querySelector('.spools');
  list.forEach((item, i) => {
    const label = document.createElement('label'), input = document.createElement('input'), reel = document.createElement('i');
    label.className = 'spool'; label.title = TEXT.colour(item[0]);
    input.type = 'radio'; input.name = id; input.value = item[0]; input.checked = item === blade || item === handle; input.autocomplete = 'off';
    input.setAttribute('aria-label', TEXT.colour(item[0]));
    input.addEventListener('change', () => { pick(item); paint(); });
    reel.style.setProperty('--c', item[1]);
    reel.style.setProperty('--wind', dark(item[1]) ? '#fff' : '#000');
    label.append(input, reel); box.append(label);
  });
  $(id).hidden = false;
}
let pictures = false;   // true without WebGL: the handle then follows the picture
shelf('blades', BLADES, b => { blade = b; if (pictures && POSTERS[b[0]]) handle = HANDLES.find(h => h[0] === POSTERS[b[0]]); });
shelf('handles', HANDLES, h => handle = h);

/* ---------- 3D knife ----------
   The picture stays until the model is ready. Without WebGL it stays for good,
   and the shelf then offers only the colours we have pictures of. */
(function(){
  const el = $('stage');
  function gl(opts){
    try {
      const c = document.createElement('canvas').getContext('webgl2', opts);
      if (!c) return false;
      const info = c.getExtension('WEBGL_debug_renderer_info'), name = info ? c.getParameter(info.UNMASKED_RENDERER_WEBGL) : '', lose = c.getExtension('WEBGL_lose_context');
      if (lose) lose.loseContext();
      return !(opts && /swiftshader|llvmpipe|software|basic render/i.test(name));
    } catch (e) { return false; }
  }
  function picturesOnly(){
    pictures = true;
    $('handles').hidden = true;
    document.querySelectorAll('#blades input').forEach(i => { if (!POSTERS[i.value]) i.closest('label').style.display = 'none'; });
    if (!POSTERS[blade[0]]) document.querySelector('#blades input').checked = true, blade = BLADES[0];
    handle = HANDLES.find(h => h[0] === POSTERS[blade[0]]);
    paint();
  }
  function start(){
    if (!gl()) return picturesOnly();
    if (!gl({failIfMajorPerformanceCaveat:true})) el.dataset.slow = 1;   // no graphics card: fewer frames, lower resolution
    const s = document.createElement('script');
    s.src = BASE + 'assets/knife3d.js';
    s.onerror = picturesOnly;
    s.onload = () => {
      new MutationObserver(() => { if (el.classList.contains('failed')) { knife = null; picturesOnly(); } }).observe(el, {attributes:true, attributeFilter:['class']});
      knife = window.CSKnife3D.mount(el, BASE + 'assets/karambit.glb');
      knife.setBlade(blade[1]); knife.setHandle(handle[1]);
    };
    document.head.append(s);
  }
  /* loaded only when the visitor gets close to it */
  const near = new IntersectionObserver(es => { if (es[0].isIntersecting){ near.disconnect(); start(); } }, {rootMargin:'300px 0px'});
  near.observe(el);
})();

/* ---------- The miniature on the first screen ----------
   Dust 2 as a block model: the pictures are img/dust2.webp (day) and img/dust2-night.webp, and assets/dust2.js holds the routes,
   the sight lines and a depth map, so players pass behind walls and under short.
   Runs only while it is on screen; stands still for visitors who ask for less motion. */
(function(){
  const M = window.DUST2;
  const V = M.view, PLAYS = M.plays, SPEED = M.speed, LAND = .7, TAKE = 1.4;
  const TEAM = {t:['#FF5A1F','#C93A08'], c:null};
  const DEFEND = {light:['#2340D9','#142A9E','#4C69F2'], dark:['#3DD6C4','#14857A','#3DD6C4']};   // body, shadow, captured site
  const dress = () => { TEAM.c = DEFEND[night() ? 'dark' : 'light']; }; dress();
  const cv = $('round'), g = cv.getContext('2d');
  const sprite = document.createElement('canvas'), sg = sprite.getContext('2d', {willReadFrequently:true});
  let a = 1, dpr = 1, base = null, big = 1, view = [0, 0], depth = null, sight = null, masks = {};

  /* Map places are x to the east and y to the south, .2 units each; heights are in units. a = screen px per unit */
  const X = (x, y) => ((y + x) * .2 - V.x0) * a, Y = (x, y, z = 0) => ((y - x) * .2 * V.SE - z * V.ZF - V.y0) * a;
  const depthAt = (sx, sy) => { const i = Math.floor(sx / a * V.s * V.dw / V.w), j = Math.floor(sy / a * V.s * V.dh / V.h); const d = i < 0 || j < 0 || i >= V.dw || j >= V.dh ? 0 : depth[j * V.dw + i]; return d ? (d - 1) / 10 + V.BASE : -99; };
  const unproject = (sx, sy, z) => { const p = sx / a + V.x0, q = (sy / a + V.y0 + z * V.ZF) / V.SE; return [(p - q) * 2.5, (p + q) * 2.5]; };
  const solid = (x, y) => sight[Math.floor(y / 5) * M.sw + Math.floor(x / 5)] / 9;     // top of whatever stands there, model heights
  const real = z => z / V.K + 3.6, shown = z => (z - 3.6) * V.K, ground = (x, y) => shown(solid(x, y));

  async function pixels(src, w, h){
    const im = new Image(); im.src = src; await im.decode();
    const c = document.createElement('canvas'); c.width = w; c.height = h; const k = c.getContext('2d', {willReadFrequently:true}); k.drawImage(im, 0, 0);
    const d = k.getImageData(0, 0, w, h).data, out = new Uint8Array(w * h); for (let i = 0; i < out.length; i++) out[i] = d[i * 4]; return out;
  }

  PLAYS.forEach(p => [...p.t, ...p.c].forEach(u => u.r.forEach(r => { let d = 0; r.p.forEach((q, i) => { if (i) d += Math.hypot(q[0]-r.p[i-1][0], q[1]-r.p[i-1][1]); q[3] = d; }); })));
  function where(u, t){
    let run = null; for (const r of u.r) if (t >= r.b) run = r;
    if (!run) return [...u.h, false];
    const path = run.p, end = path[path.length-1], d = (t - run.b) * SPEED;
    if (d >= end[3]) return [end[0], end[1], end[2], false];
    let i = 1; while (path[i][3] < d) i++;
    const p = path[i-1], q = path[i], k = (d - p[3]) / (q[3] - p[3] || 1);
    return [p[0] + (q[0]-p[0])*k, p[1] + (q[1]-p[1])*k, p[2] + (q[2]-p[2])*k, true];
  }

  /* ---- Drawing ---- */
  function palm([x, y, z, s]){
    const px = X(x, y), py = Y(x, y, z), h = a * 9.5 * s, b = a * 5 * s;
    g.strokeStyle = '#8A5A2C'; g.lineWidth = a * .8 * s; g.lineCap = 'round'; g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + b * .1, py - h * .6, px + b * .3, py - h); g.stroke();
    [[-1.1,.3],[1.1,.35],[-.8,-.35],[.85,-.3],[.05,-.7],[-.3,.6],[.45,.6]].forEach(([dx, dy], i) => { g.strokeStyle = i % 2 ? '#3E8F5A' : '#2C7548'; g.lineWidth = b * .2; g.beginPath(); g.moveTo(px + b*.3, py - h); g.quadraticCurveTo(px + b*(.3 + dx*.6), py - h + b*(dy*.3 - .35), px + b*(.3 + dx), py - h + b*dy); g.stroke(); });
    g.lineCap = 'butt';
  }
  function player([x, y, z, moving, side, alpha]){
    const [lit, dim] = TEAM[side], b = a * big, r = b * 1.55, px = X(x, y), py = Y(x, y, z), hop = moving ? Math.abs(Math.sin(t * 12 + x)) * b * .5 : 0;
    const x0 = Math.floor((px - r * 1.7) * dpr), y0 = Math.floor((py - b * 7.6) * dpr), w = Math.ceil(r * 3.4 * dpr) + 1, h = Math.ceil(b * 9 * dpr) + 1;
    if (sprite.width < w || sprite.height < h){ sprite.width = w; sprite.height = h; }
    sg.setTransform(1,0,0,1,0,0); sg.clearRect(0, 0, w, h); sg.setTransform(dpr,0,0,dpr,-x0,-y0);
    const disc = (cy, R, col) => { sg.fillStyle = col; sg.beginPath(); sg.ellipse(px, cy, R, R * .52, 0, 0, 7); sg.fill(); };
    disc(py + r * .18, r * 1.45, 'rgba(60,24,6,.45)'); disc(py, r * 1.4, dim); disc(py - r * .16, r * 1.4, '#fff'); disc(py - r * .16, r * 1.14, lit);
    const by = py - hop - r * .1;
    sg.fillStyle = dim; sg.beginPath(); sg.roundRect(px - r * .85, by - b * 4.6, r * 1.7, b * 4.7, r * .85); sg.fill();
    sg.fillStyle = lit; sg.beginPath(); sg.roundRect(px - r * .85, by - b * 4.6, r * 1.15, b * 4.7, r * .6); sg.fill();
    sg.fillStyle = '#fff'; sg.beginPath(); sg.arc(px, by - b * 5.5, r * .84, 0, 7); sg.fill();
    sg.fillStyle = lit; sg.beginPath(); sg.arc(px, by - b * 5.7, r * .84, Math.PI, 0); sg.fill();
    /* hide what a wall, a roof or the short bridge stands in front of */
    const im = sg.getImageData(0, 0, w, h), d = im.data; let cut = false;
    for (let j = 0; j < h; j++){ const sy = (y0 + j) / dpr, up = z + Math.max(0, (py - sy) / b / V.ZF) + .7;
      for (let i = 0; i < w; i++){ const q = (j * w + i) * 4 + 3; if (d[q] && depthAt((x0 + i) / dpr, sy) > up){ d[q] = 0; cut = true; } } }
    if (cut) sg.putImageData(im, 0, 0);
    g.globalAlpha = alpha; g.drawImage(sprite, 0, 0, w, h, x0 / dpr, y0 / dpr, w / dpr, h / dpr); g.globalAlpha = 1;
  }
  function maskFor(site){                                    // the painted square, minus whatever stands on it or in front of it
    const [x, y, q] = V.site[site], z = ground(x + q * .5, y + q * .5), xs = [X(x, y), X(x+q, y+q)], ys = [Y(x+q, y, z), Y(x, y+q, z)];
    const c = document.createElement('canvas'), x0 = Math.floor(xs[0] * dpr), y0 = Math.floor(ys[0] * dpr); c.width = Math.ceil(xs[1] * dpr) - x0 + 1; c.height = Math.ceil(ys[1] * dpr) - y0 + 1;
    const k = c.getContext('2d'), im = k.createImageData(c.width, c.height);
    for (let j = 0; j < c.height; j++) for (let i = 0; i < c.width; i++) if (Math.abs(depthAt((x0 + i) / dpr, (y0 + j) / dpr) - z) < .3) im.data[(j * c.width + i) * 4 + 3] = 255;
    k.putImageData(im, 0, 0); const o = document.createElement('canvas'); o.width = c.width; o.height = c.height;
    return {x, y, q, z, x0, y0, mask:c, o};
  }
  function taken(site, hold, show){
    const m = masks[site] ||= maskFor(site), k = m.o.getContext('2d');
    k.setTransform(1,0,0,1,0,0); k.globalCompositeOperation = 'source-over'; k.clearRect(0, 0, m.o.width, m.o.height);
    const s = a * .2 * dpr; k.setTransform(s, -s * V.SE, s, s * V.SE, X(m.x, m.y) * dpr - m.x0, Y(m.x, m.y, m.z) * dpr - m.y0);
    hold.forEach(([t0, side]) => { const f = Math.min(1, (t - t0) / TAKE); k.fillStyle = side === 't' ? '#FF8A3D' : TEAM.c[2]; k.fillRect(0, m.q * (1 - f), m.q, m.q * f); });
    k.fillStyle = '#fff'; k.font = `800 ${m.q * .74}px Anybody, "Arial Black", sans-serif`; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(site, m.q / 2, m.q * .54);
    k.setTransform(1,0,0,1,0,0); k.globalCompositeOperation = 'destination-in'; k.drawImage(m.mask, 0, 0);
    g.globalAlpha = show * .92; g.drawImage(m.o, m.x0 / dpr, m.y0 / dpr, m.o.width / dpr, m.o.height / dpr); g.globalAlpha = 1;
  }
  /* The bomb: a ring fills while somebody plants or defuses it, then it blinks faster and faster until the blast */
  function bomb({x, y, z, plant, defuse, blast}){
    if (t < plant[1] || t > (blast || Infinity) || defuse && t > defuse[2]) return;
    const b = a * big, px = X(x, y), py = Y(x, y, z), w = b * 2.6, h = b * 1.5, live = t > plant[2];
    g.fillStyle = 'rgba(40,16,4,.45)'; g.beginPath(); g.ellipse(px, py + b * .2, w * .75, w * .36, 0, 0, 7); g.fill();
    g.fillStyle = '#23262F'; g.beginPath(); g.roundRect(px - w / 2, py - h, w, h, b * .35); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = Math.max(1, b * .25); g.stroke();
    const beat = 1 - Math.min(.75, (t - plant[2]) / 10), k = (t - plant[2]) % beat / beat;
    g.fillStyle = live && k < .4 ? '#FF3B2F' : '#6B1F1A'; g.beginPath(); g.arc(px, py - h / 2, b * .42, 0, 7); g.fill();
    if (live){ g.globalAlpha = 1 - k; g.strokeStyle = '#FF3B2F'; g.beginPath(); g.ellipse(px, py, w * (.7 + k), w * (.7 + k) * V.SE, 0, 0, 7); g.stroke(); g.globalAlpha = 1; }
  }
  function busy({x, y, z, plant, defuse}){                   // the ring lies over smoke, so it can always be read
    const now = t > plant[1] && t < plant[2] ? [plant, 't'] : defuse && t > defuse[1] && t < defuse[2] ? [defuse, 'c'] : null; if (!now) return;
    const [[, from, to], side] = now, b = a * big, R = b * 4.4, px = X(x, y), py = Y(x, y, z) - b * .7;
    g.lineWidth = b * 1.1; g.strokeStyle = 'rgba(11,13,18,.6)'; g.beginPath(); g.arc(px, py, R, 0, 7); g.stroke();
    g.strokeStyle = '#fff'; g.lineWidth = b * 1.5; g.beginPath(); g.arc(px, py, R, -Math.PI / 2, -Math.PI / 2 + (t - from) / (to - from) * Math.PI * 2); g.stroke();
    g.strokeStyle = TEAM[side][0]; g.lineWidth = b * .9; g.beginPath(); g.arc(px, py, R, -Math.PI / 2, -Math.PI / 2 + (t - from) / (to - from) * Math.PI * 2); g.stroke();
  }
  function blow({x, y, z, blast}){
    const k = t - blast; if (!(k > 0 && k < 2.2)) return;
    const px = X(x, y), py = Y(x, y, z + 3), R = a * 11 * ease(k / .45), puff = (col, r, fade) => { g.globalAlpha = Math.max(0, fade); g.fillStyle = col; for (const [dx, dy, s] of [[-.75,.2,.55],[.75,.25,.5],[-.35,-.45,.6],[.45,-.4,.55],[0,0,.75]]){ g.beginPath(); g.arc(px + dx * r, py + dy * r - k * a * 3, s * r, 0, 7); g.fill(); } };
    puff('#5B5F6B', R * 1.15, (2.2 - k) / 1.4); puff('#FF7A2E', R, 1 - k / .9); puff('#FFD84A', R * .72, 1 - k / .6); puff('#fff', R * .4, 1 - k / .35);
    g.globalAlpha = 1;
  }
  /* What just happened, on a tag over the site. A round is won as in the game: a side is wiped out, the bomb goes off, or it is defused */
  const FACE = getComputedStyle(document.body).fontFamily;
  function verdict(p, show){
    const {plant, defuse} = p.bomb, [end, winner] = p.win;
    const news = [[plant[2], 't', TEXT.planted, plant[2] + 2.8], defuse && [defuse[1], 'c', TEXT.defuse, end], [end, winner, TEXT.won(winner === 't' ? 'T' : 'CT'), p.end]];
    const now = news.filter(e => e && t > e[0]).pop(); if (!now) return;
    const [t0, side, text, until] = now, last = t0 === end, k = t - t0, fade = last ? show : Math.min(1, (until - t) / .3); if (fade <= 0) return;
    let size = Math.max(14, a * 3.1);
    const [x, y, q] = V.site[p.site], cx = X(x + q / 2, y + q / 2), foot = Y(x + q / 2, y + q / 2, ground(x + q / 2, y + q / 2)) - a * big * 8.5;
    g.font = `800 ${size}px ${FACE}`;
    if (p.site === 'A') size *= Math.min(1, (X(x, y) - a * 3 - 4) / (g.measureText(text).width + size * 2));   // on the narrowest phones the corner beside A is tight
    g.font = `800 ${size}px ${FACE}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    const w = g.measureText(text).width + size * 1.5, h = size * 1.9, tip = size * .5;
    const beside = p.site === 'A';                           // A lies at the very top, so its tag stands in the empty corner to the left
    const px = beside ? X(x, y) - a * 3 : cx, py = beside ? Math.max(h / 2 + 3, Y(x, y, ground(x + q / 2, y + q / 2)) - a * 4) : foot;   // where the tag points
    const left = beside ? px - tip - w : Math.max(3, Math.min(view[0] - w - 3, cx - w / 2)), top = beside ? py - h / 2 : py - tip - h, pop = .7 + .3 * ease(k / .25);
    g.save(); g.globalAlpha = fade * Math.min(1, k / .15); g.translate(px, py); g.scale(pop, pop); g.translate(-px, -py);
    g.beginPath(); g.roundRect(left, top, w, h, h * .28);
    if (beside){ g.moveTo(px - tip - 1, py - tip); g.lineTo(px, py); g.lineTo(px - tip - 1, py + tip); }
    else { g.moveTo(px - tip, py - tip - 1); g.lineTo(px, py); g.lineTo(px + tip, py - tip - 1); }
    g.closePath();
    g.strokeStyle = '#fff'; g.lineWidth = Math.max(3, size * .26); g.lineJoin = 'round'; g.stroke(); g.fillStyle = TEAM[side][0]; g.fill();
    g.fillStyle = side === 'c' && !night() ? '#fff' : '#0B0D12'; g.fillText(text, left + w / 2, top + h * .53); g.restore();
  }
  const ease = k => 1 - (1 - Math.min(1, Math.max(0, k))) ** 3;
  function smoke(s){
    const k = clock - s.born, b = a * 5.2;
    if (k < LAND){
      const f = k / LAND, x = s.from[0] + (s.x - s.from[0]) * f, y = s.from[1] + (s.y - s.from[1]) * f, z = s.from[2] + (s.z - s.from[2]) * f;
      g.fillStyle = '#fff'; g.beginPath(); g.arc(X(x, y), Y(x, y, z + Math.sin(f * Math.PI) * 20 + 4 * (1 - f)), a * 1.05, 0, 7); g.fill(); return;
    }
    const R = b * 1.1 * ease((k - LAND) / .7), fade = Math.max(0, Math.min(1, 1 - (k - LAND - 4.4) / 1.2)), px = X(s.x, s.y), py = Y(s.x, s.y, s.z + 3);
    g.globalAlpha = fade * .96;
    for (const pass of [0, 1]){
      g.fillStyle = pass ? '#FFFFFF' : '#CBD4F3';
      for (const [dx, dy, r] of [[-1.15,.25,.75],[1.15,.3,.7],[-.5,-.45,.85],[.6,-.4,.8],[0,.3,1]]){ g.beginPath(); g.arc(px + dx*R + (pass ? -.1 : .06)*R, py + dy*R + (pass ? -.16 : .12)*R, r*R, 0, 7); g.fill(); }
    }
    g.globalAlpha = 1;
  }

  /* ---- Shots: a player fires when an opponent is in plain view; walls and smoke block the line ---- */
  const zone = ([x, y, z]) => {                              // the callouts that decide who can see whom
    if (x > 440 && x < 600 && y >= 158 && y < 515 && (y > 255 || z > 7)) return 'short';      // catwalk, short and its bridge
    if (x > 535 && x < 600 && y < 158) return 'shortEnd';
    if (x >= 240 && x < 600 && y < 265) return 'CT';
    if (x >= 600 && x < 745 && y >= 183 && y < 260) return 'ramp';
    if (x >= 600 && y < 185) return 'A';
    if (x >= 385 && x <= 445 && y < 345) return 'ctMid';
    if (x >= 330 && x < 520 && y >= 345 && y < 660) return 'mid';
    return x >= 590 && y < 645 ? 'long' : 'rest';
  };
  const never = new Set(['CT-A','CT-long','ctMid-A','ctMid-ramp','mid-A','mid-long','mid-ramp']);
  const sealed = (p, q) => {                                 // nobody shoots on short; its end opens only onto A; CT spawn is a pit A cannot see into
    const m = zone(p), n = zone(q);
    if (m === 'short' || n === 'short') return true;
    if (m !== n && (m === 'shortEnd' ? n !== 'A' : n === 'shortEnd' && m !== 'A')) return true;
    return never.has(m + '-' + n) || never.has(n + '-' + m);
  };
  function sees(p, q, through){
    const d = Math.hypot(q[0]-p[0], q[1]-p[1]), za = real(p[2]) + 2.7, zb = real(q[2]) + 2.7;
    if (d > 380 || sealed(p, q)) return false;
    for (let s = 4; s < d; s += 4){
      const k = s / d, x = p[0] + (q[0]-p[0]) * k, y = p[1] + (q[1]-p[1]) * k;
      if (solid(x, y) > za + (zb - za) * k) return false;
      if (!through && smokes.some(m => clock - m.born > LAND + .15 && clock - m.born < 5.2 && Math.hypot(m.x-x, m.y-y) < 28)) return false;
    }
    return true;
  }
  const hands = (p, side, who) => { const job = side === 't' ? p.bomb.plant : p.bomb.defuse; return job && p[side][job[0]] === who && t > job[1] && t < job[2]; };   // busy with the bomb, not shooting
  const gap = (p, q) => Math.hypot(p.at[0]-q.at[0], p.at[1]-q.at[1]);
  function fight(){
    const p = PLAYS[n]; if (t < .8 || t > p.end - .6) return;
    const alive = side => p[side].filter(x => !(t > x.out)).map(x => ({x, at:where(x, t)}));
    const now = {t:alive('t'), c:alive('c')};
    for (const side of 'tc') for (const it of now[side]){    // whoever is about to drop out has someone to blame
      const due = it.x.out - t; if (!(due < .3) || due < .02) continue;
      const by = now[side === 't' ? 'c' : 't'].filter(o => sees(o.at, it.at, true)).sort((m, k) => gap(m, it) - gap(k, it))[0];
      if (!by) continue;
      const gun = guns.get(by.x) || {next:0, left:0};
      if (gun.on !== it.x){ gun.on = it.x; gun.next = t; gun.left = 3; }
      guns.set(by.x, gun);
    }
    for (const side of 'tc') for (const me of now[side]){
      const other = now[side === 't' ? 'c' : 't'], gun = guns.get(me.x) || {next:0, left:0};
      if (t < gun.next || hands(p, side, me.x)) continue;
      const near = other.find(o => o.x === gun.on && sees(me.at, o.at, true)) || other.filter(o => sees(me.at, o.at)).sort((m, k) => gap(m, me) - gap(k, me))[0];
      if (!near){ gun.next = t + .15; gun.left = 0; guns.set(me.x, gun); continue; }
      if (!gun.left) gun.left = 3 + (shotCount % 2);
      const hit = near.x.out - t < .35, off = hit ? 0 : ((shotCount * 37) % 9 - 4) * 2.4;    // most go wide
      shots.push({from:me.at, to:[near.at[0] + off, near.at[1] - off, near.at[2]], side, hit, x:near.x, born:clock}); shotCount++;
      gun.next = t + (--gun.left ? .11 : 1.25 + (shotCount % 5) * .28); guns.set(me.x, gun);
    }
  }
  function shot(s){
    const k = clock - s.born, d = Math.hypot(s.to[0]-s.from[0], s.to[1]-s.from[1]) || 1, far = d + (s.hit ? 0 : 22), run = 14 + k * 1500;
    const at = q => { const f = q / d, x = s.from[0] + (s.to[0]-s.from[0])*f, y = s.from[1] + (s.to[1]-s.from[1])*f; return [X(x, y), Y(x, y, s.from[2] + (s.to[2]-s.from[2]) * Math.min(1, f) + 3.4)]; };
    if (k < .07){                                            // muzzle flash
      const [x, y] = at(14), [x2, y2] = at(32), L = Math.hypot(x2-x, y2-y) || 1, nx = -(y2-y)/L*a, ny = (x2-x)/L*a;
      g.fillStyle = '#FFD84A'; g.beginPath(); g.moveTo(x-nx, y-ny); g.lineTo(x2, y2); g.lineTo(x+nx, y+ny); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, a, 0, 7); g.fill();
    }
    const head = Math.min(far, run), tail = Math.max(14, Math.min(far, head - 75 + Math.max(0, run - far)));
    if (tail < head){ const p = at(tail), q = at(head); g.lineCap = 'round';
      g.strokeStyle = 'rgba(150,66,10,.55)'; g.lineWidth = Math.max(2.4, a*.8); g.beginPath(); g.moveTo(...p); g.lineTo(...q); g.stroke();
      g.strokeStyle = '#FFF3B0'; g.lineWidth = Math.max(1.3, a*.42); g.beginPath(); g.moveTo(...p); g.lineTo(...q); g.stroke(); g.lineCap = 'butt'; }
    const e = k - (far - 14) / 1500;                         // spark, or dust where it missed
    if (e > 0 && e < .16){ const [x, y] = at(far); g.globalAlpha = 1 - e/.16; g.fillStyle = s.hit ? '#FFD84A' : '#F6E2B8'; for (let i = 0; i < 5; i++){ const w = i*1.26 + s.born*9, r = a*(.8 + e*16); g.beginPath(); g.arc(x + Math.cos(w)*r, y + Math.sin(w)*r*.7, a*.45, 0, 7); g.fill(); } g.globalAlpha = 1; }
  }

  let n = 0, t = 0, clock = 0, smokes = [], thrown = 0, seen = false, paused = false, raf = 0, last = 0, shots = [], guns = new Map(), shotCount = 0;
  function toss(x, y, z, who){
    const p = PLAYS[n], live = (who ? [who] : [...p.t]).filter(u => !(t > u.out)).map(u => where(u, t));
    const from = live.sort((p, q) => Math.hypot(p[0]-x, p[1]-y) - Math.hypot(q[0]-x, q[1]-y))[0] || [250, 820, 11, false];
    smokes.push({x, y, z, from, born:clock}); if (smokes.length > 8) smokes.shift();
  }
  function draw(){
    if (!base) return;
    const p = PLAYS[n], show = Math.min(1, t / .4, Math.max(0, (p.end - t) / .4));
    g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,cv.width,cv.height); g.drawImage(base, 0, 0); g.setTransform(dpr,0,0,dpr,0,0);
    const hold = p.take.filter(k => t > k[0]); if (hold.length) taken(p.site, hold, show);
    const people = [], rings = [];
    for (const side of 'tc') for (const x of p[side]){
      if (t > x.out){ if (t - x.out < .6) rings.push([...where(x, x.out).slice(0, 3), t - x.out, TEAM[side][0]]); continue; }
      people.push([...where(x, t), side, show]);
    }
    bomb(p.bomb);
    people.sort((x, y) => (x[1] - x[0]) - (y[1] - y[0])).forEach(player);
    M.palms.forEach(palm);
    shots.forEach(shot);
    rings.forEach(([x, y, z, k, col]) => { g.globalAlpha = 1 - k / .6; g.strokeStyle = col; g.lineWidth = a * .85; g.beginPath(); g.arc(X(x, y), Y(x, y, z + 3), a * (2 + k * 12), 0, 7); g.stroke(); g.globalAlpha = 1; });
    p.flash.forEach(([t0, x, y]) => { const k = (t - t0) / .45; if (k < 0 || k > 1) return; const px = X(x, y), py = Y(x, y, ground(x, y) + 6); g.globalAlpha = 1 - k; g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 16; i++){ const r = a * (i % 2 ? 2.5 : 9.5) * (.4 + k), w = i * Math.PI / 8; g.lineTo(px + Math.cos(w) * r, py + Math.sin(w) * r); } g.fill(); g.globalAlpha = 1; });
    smokes.forEach(smoke);
    blow(p.bomb); busy(p.bomb);
    verdict(p, show);
  }
  function step(dt){
    const p = PLAYS[n]; t += dt; clock += dt;
    while (thrown < p.smoke.length && t > p.smoke[thrown][0]){ const [, x, y, who, side = 't'] = p.smoke[thrown++]; toss(x, y, ground(x, y), p[side][who]); }
    smokes = smokes.filter(s => clock - s.born < 6.3); shots = shots.filter(s => clock - s.born < .55); fight();
    if (t >= p.end) choose((n + 1) % PLAYS.length);   // the plays follow one another, round and round
  }
  function choose(i){ n = i; t = 0; thrown = 0; smokes = []; shots = []; guns = new Map(); }
  function frame(now){
    raf = 0;
    if (!seen || paused || document.hidden || !base){ last = 0; return; }
    if (last) step(Math.min(.05, (now - last) / 1000));
    last = now; draw(); raf = requestAnimationFrame(frame);
  }
  const wake = () => { raf ||= requestAnimationFrame(frame); };
  let picture = null;
  function fit(){
    const w = cv.clientWidth, h = cv.clientHeight; if (!w || !picture) return;
    dpr = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    const wide = V.w / V.s, high = V.h / V.s;
    a = w / wide; big = w < 640 ? 1.2 + (640 - w) / 330 : 1.2;   // the whole map is always in view, so on phones the players are drawn larger
    view = [a * wide, a * high]; masks = {};
    base = document.createElement('canvas'); base.width = Math.round(view[0] * dpr); base.height = Math.round(view[1] * dpr);
    const c = base.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(picture, 0, 0, base.width, base.height);
    draw();
  }
  cv.addEventListener('click', e => {
    if (!base) return;
    const b = cv.getBoundingClientRect(), sx = e.clientX - b.left, sy = e.clientY - b.top, z = depthAt(sx, sy);
    if (z < -50) return;
    toss(...unproject(sx, sy, z), z); paused = false; wake();
  });
  /* one map picture per theme, each fetched only when it is needed */
  const MAPS = {light:BASE + 'img/dust2.webp', dark:BASE + 'img/dust2-night.webp'}, maps = {};
  const scene = (dark = night()) => { const k = dark ? 'dark' : 'light'; return maps[k] ||= (async () => { const im = new Image(); im.src = MAPS[k]; await im.decode(); return im; })(); };
  $('theme').addEventListener('pointerenter', () => { scene(!night()).catch(() => {}); });   // ready by the time of the click
  document.addEventListener('themechange', async () => {
    dress(); if (base) draw();
    const was = night(), im = await scene().catch(() => null);
    if (im && was === night()){ picture = im; fit(); }
  });
  choose(0);
  (async () => {
    [picture, depth, sight] = await Promise.all([scene(), pixels(M.depth, V.dw, V.dh), pixels(M.sight, M.sw, M.sh)]);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches){ paused = true; while (t < 12.1) step(.05); }   // a still from the first play
    fit(); wake();
  })();
  new ResizeObserver(fit).observe(cv);
  document.fonts?.ready.then(fit);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; wake(); }).observe(cv);
  document.addEventListener('visibilitychange', wake);
})();

/* ---------- Menu ---------- */
(function(){
  const b = $('menu'), n = $('nav');
  const set = o => { n.classList.toggle('open', o); b.setAttribute('aria-expanded', o); };
  b.addEventListener('click', () => set(!n.classList.contains('open')));
  document.addEventListener('click', e => { if (!b.contains(e.target) && (!n.contains(e.target) || e.target.closest('a'))) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && n.classList.contains('open')) { set(false); b.focus(); } });
})();

/* ---------- Pinned register button on phones: steps aside while another one is on screen ---------- */
if ('IntersectionObserver' in window) {
  const seen = new Set();
  const io = new IntersectionObserver(es => {
    es.forEach(e => seen[e.isIntersecting ? 'add' : 'delete'](e.target));
    $('pin').classList.toggle('off', seen.size > 0);
    $('reg').classList.toggle('quiet', seen.size > 0);
  });
  document.querySelectorAll('main .btn[href*="docs.google.com/forms"], footer .btn').forEach(x => io.observe(x));
}

/* ---------- Copy the IBAN or the jar link ---------- */
document.querySelectorAll('.iban').forEach(row => {
  const n = row.querySelector('[data-copy]'), said = row.querySelector('[role=status]');
  const pick = () => { getSelection().selectAllChildren(n); said.textContent = TEXT.byHand; };
  row.querySelector('.copy').addEventListener('click', () => {
    if (!navigator.clipboard) return pick();
    navigator.clipboard.writeText(n.dataset.copy).then(() => { said.textContent = TEXT.copied; setTimeout(() => said.textContent = '', 1600); }, pick);
  });
});

/* ---------- A link to #swift opens the SWIFT details ---------- */
if ($('way-swift')) {
  const open = () => { if (location.hash === '#swift') { $('way-swift').checked = true; $('entry').scrollIntoView(); } };
  addEventListener('hashchange', open);
  open();
}
