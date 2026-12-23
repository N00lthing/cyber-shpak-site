/* Draws the board and the lists from MAPS (maps.js). The address keeps the map and the plan: #mirage or #mirage-2. */
{
const $ = id => document.getElementById(id), root = document.documentElement;
const ICON = {smoke:'i-smoke', fire:'i-fire', flash:'i-flash'}, KIND = {smoke:'Смок', fire:'Молотов', flash:'Флешка'};
root.classList.add('js', 'has-menu');

// Videos are never copied here. A grenade with a `yt` entry plays in YouTube's own player, the others open the page of the lineup.
const SITE = {d:['DK Nades', (m, p) => `https://dknades.com/en/maps/${m}/nades/${p}`], c:['CS2Util', (m, p) => `https://www.cs2util.com/${m}/${p}`]};
const AUTHOR = {CarWdxx1Xe8:'Refrag Guides', '0_klMH393qo':'austincs', f6juX7PLCCg:'SMOKES FYI', x3b7pW_kgh8:'Flake CS2 Nade Archive', ZMzsbaTLptQ:'Zenovi'};
for (const id of ['3jFrG4xqy_c', 'rKWeOfcTN44', 'u4iqihJis2k']) AUTHOR[id] = 'CS Tactics';
for (const id of ['5gbIC3igve8', '6_WAimVYF0I', 'H9-LFlmPe4U', 'xPCYPKFG44E', 'xRT4CDm91Xs']) AUTHOR[id] = 'NartOutHere';
for (const id of ['94OUjbRgGhU', '9QScYttD3OE', 'Skh6cMwNyCQ', 'bCuck5TrjyU', 'et6AZ5a5k3I', 'g1jYVHvj2w8', 'iOQgLsohcJU', 'mAiM0zMnfh4', 'z2OtECDTxFI']) AUTHOR[id] = 'Tigerr';
const title = n => n[2].startsWith(KIND[n[0]]) ? n[2] : `${KIND[n[0]]}: ${n[2]}`;
const PLAY = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.5v9l7.5-4.5z"/></svg>';
const lineup = n => { const [site, url] = SITE[n[7][0]]; return [site, url(map.id, n[7].slice(2).replace('!', ''))]; };
const clip = id => {
  const [, yt, start, end, other] = map.yt[id].match(/^(\S+)(?: (\d+)-(\d+))?( \*)?$/), by = AUTHOR[yt] || 'DK Nades';
  return {yt, start, end, other, by, tall:by === 'DK Nades' || by === 'SMOKES FYI'};
};
const video = id => {
  const n = map.nades[id], name = `<span class="sr">: ${KIND[n[0]]} ${n[2]}</span>`;
  if (map.yt[id]) return `<button type="button" class="video" data-play="${id}" aria-expanded="false">${PLAY}<span class="word">Відео</span>${name}</button>`;
  if (!n[7]) return '';
  const [site, url] = lineup(n);
  return `<a class="video" href="${url}" target="_blank" rel="noopener noreferrer">${PLAY}<span>На ${site}</span>${name}</a>`;
};

/* The full player loads only after a click, and only one exists at a time. */
let player, opener;
function stop(){
  if (!player) return;
  player.remove();
  opener.setAttribute('aria-expanded', 'false');
  opener.querySelector('.word').textContent = 'Відео';
  player = opener = null;
}
function play(button){
  const again = button === opener;
  stop();
  hidePeek();
  if (again) return;
  const id = button.dataset.play, n = map.nades[id], c = clip(id), page = n[7] && lineup(n);
  const watch = `https://www.youtube.com/watch?v=${c.yt}${c.start ? `&t=${c.start}s` : ''}`;
  player = document.createElement('div');
  player.className = 'player' + (c.tall ? ' tall' : '');
  player.innerHTML = `<div class="frame"><iframe src="https://www.youtube-nocookie.com/embed/${c.yt}?autoplay=1&playsinline=1&rel=0&hl=uk${c.start ? `&start=${c.start}&end=${c.end}` : ''}" title="Відео: ${KIND[n[0]]} ${n[2]}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
<p>${c.other ? 'Місце чи спосіб кидка у відео може відрізнятися від тексту і схеми. ' : ''}Автор: ${c.by}. <a href="${watch}" target="_blank" rel="noopener">Відкрити на YouTube</a>${page ? ` або <a href="${page[1]}" target="_blank" rel="noopener noreferrer">сторінку розкидки на ${page[0]}</a>` : ''}.</p>`;
  button.parentElement.after(player);
  opener = button;
  button.setAttribute('aria-expanded', 'true');
  button.querySelector('.word').textContent = 'Закрити';
  player.scrollIntoView({block:'nearest'});
}
// Where the page is not allowed to embed YouTube (a preview, for example) the link stays.
const BLOCKED = 'Тут вбудовані відео заблоковані, на сайті вони відтворюються.';
document.addEventListener('securitypolicyviolation', e => {
  if (!e.effectiveDirective.startsWith('frame-src')) return;
  if (loop){ loop.frame.remove(); loop = null; noLoop = true; peekSay(BLOCKED); }
  if (player?.querySelector('.frame')) player.querySelector('.frame').outerHTML = `<p>${BLOCKED}</p>`;
});
document.addEventListener('click', e => { const b = e.target.closest('[data-play]'); if (b) play(b); });

/* The small window at an icon: the throw plays without sound and starts again by itself, like a GIF.
   It is YouTube's own player, steered with the messages of its IFrame API. It is made at the first use, then kept and paused. */
const YT = 'https://www.youtube-nocookie.com', still = matchMedia('(prefers-reduced-motion:reduce)');
let loop, noLoop, peeked, late;   // loop: {frame, ready, start, end, yt}
let tapped = matchMedia('(hover:none)').matches;   // a finger opens the window under the map, a mouse opens it beside the icon
document.addEventListener('pointerdown', e => { tapped = e.pointerType === 'touch'; }, true);
const tell = (func, ...args) => loop.frame.contentWindow.postMessage(JSON.stringify({event:'command', func, args, id:1, channel:'widget'}), YT);
const again = () => { tell('seekTo', loop.start, true); tell('playVideo'); };
const peekSay = text => { $('peek').classList.remove('live'); $('peek-wait').textContent = text; };
function runLoop(c){
  const start = +c.start || 0, end = +c.end || 0;
  peekSay('Відео завантажується');
  clearTimeout(late);   // a browser may refuse to start a video by itself
  late = setTimeout(() => { if (peeked && !$('peek').classList.contains('live')) peekSay('Ролик не запустився. Спробуй кнопку «Відео».'); }, 8000);
  if (loop?.ready && loop.yt === c.yt && loop.start === start) again();
  else if (loop?.ready){
    Object.assign(loop, {yt:c.yt, start, end});
    tell('loadVideoById', {videoId:c.yt, startSeconds:start});
  } else {
    loop?.frame.remove();
    const frame = document.createElement('iframe');
    frame.title = 'Кидок без звуку, по колу';
    frame.tabIndex = -1;
    frame.allow = 'autoplay; encrypted-media';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = `${YT}/embed/${c.yt}?autoplay=1&mute=1&controls=0&disablekb=1&fs=0&iv_load_policy=3&playsinline=1&rel=0&hl=uk&enablejsapi=1&origin=${encodeURIComponent(location.origin)}&start=${start}`;
    loop = {frame, yt:c.yt, start, end};
    const mine = loop;
    $('peek-frame').append(frame);
    // Repeated until the player answers, because it may start listening later than the page has loaded.
    frame.addEventListener('load', () => {
      let left = 60;
      const hello = () => {
        if (mine.ready || loop !== mine || !left--) return;
        frame.contentWindow.postMessage(JSON.stringify({event:'listening', id:1, channel:'widget'}), YT);
        setTimeout(hello, 250);
      };
      hello();
    });
  }
}
addEventListener('message', e => {
  if (!loop || e.origin !== YT || e.source !== loop.frame.contentWindow) return;
  let d;
  try { d = JSON.parse(e.data); } catch { return; }
  if (d.event === 'onReady'){ loop.ready = true; tell('addEventListener', 'onError'); peeked ? tell('playVideo') : tell('pauseVideo'); }
  if (d.event === 'onError' && peeked) peekSay('Відео не завантажилося');
  const {playerState:state, currentTime:time} = d.info || {};
  if (!peeked) return state === 1 && tell('pauseVideo');
  if (state === 1) $('peek').classList.add('live');
  if (state === 0 || loop.end && time >= loop.end) again();
});
function showPeek(id){
  if (peeked === id && $('peek').classList.contains('tap') === tapped || !spot[id]) return;
  const n = map.nades[id], c = map.yt[id] && clip(id), box = $('peek');
  // While the full player is open, or when the visitor asked for less motion, the window has only the text.
  const plays = c && !player && !still.matches;
  peeked = id;
  if (loop?.ready) tell('pauseVideo');
  box.className = `peek${tapped ? ' tap' : ''}${plays ? c.tall ? ' tall' : '' : ' bare'}`;
  $('peek-text').innerHTML = `<b>${title(n)}</b>${tapped ? '' : `<span>${from(id)}</span>`}${plays ? `${c.other ? '<span>У ролику місце чи спосіб кидка може відрізнятися.</span>' : ''}<span>Автор: ${c.by}</span>` : c ? '' : '<span>Ролика ще немає.</span>'}`;
  box.hidden = tapped && !plays;
  tapped ? box.scrollIntoView({block:'nearest', behavior:still.matches ? 'auto' : 'smooth'}) : place(id);
  if (plays) noLoop ? peekSay(BLOCKED) : runLoop(c);
}
function hidePeek(){
  if (!peeked) return;
  peeked = null;
  $('peek').hidden = true;
  if (loop?.ready) tell('pauseVideo');
}
// Beside the icon, on the side with more room, and always inside the window.
function place(id){
  const box = $('peek'), b = $('board'), m = b.getScreenCTM(), at = new DOMPoint(...spot[id]).matrixTransform(m), gap = 3.4 * m.a, base = box.offsetParent.getBoundingClientRect();
  const w = box.offsetWidth, h = box.offsetHeight, wide = document.documentElement.clientWidth;
  const right = wide - at.x - gap - 8 >= w || wide - at.x > at.x;
  const x = Math.min(Math.max(right ? at.x + gap : at.x - gap - w, 8), wide - w - 8), y = Math.max(Math.min(at.y - h / 2, innerHeight - h - 8), 88);
  box.style.left = `${x - base.left}px`;
  box.style.top = `${y - base.top}px`;
}

let soon, aimed = null;   // the icon under the mouse and the timer that opens its window
let map, plan, step, picked;   // picked: a grenade opened from the map or the list
let side, all;                 // the list of grenades: which side it shows, and whether a phone shows all of it

const from = id => { const n = map.nades[id]; return (n[5] ? n[5] + '.' : map.yt[id] ? 'Звідки кидати, дивись у відео.' : 'Точного місця гайди не дають, кидай з підходу.') + (n[7]?.endsWith('!') && !map.yt[id] ? ' Відео зняте до змін мапи, перевір у грі.' : ''); };

/* ---------- Board ---------- */
// The outline comes from shapes.js in the 1024 pixels of the radar, the board counts in 100 units.
const ground = () => {
  const part = (l, [x, y] = [0, 0]) => `<g transform="translate(${x} ${y}) scale(${100 / 1024})"><path class="wall" d="${l.floor}"/>${['floor', 'mid', 'top', 'edge', 'box'].map(k => `<path class="${k}" d="${l[k]}"/>`).join('')}</g>`;
  const all = SHAPES[map.id];
  return part(all) + (all.low ? part(all.low, map.low) : '');
};
function arrow(points){
  const p = points.split(' ').map(a => a.split(',').map(Number)), [x, y] = p[p.length - 1], [u, v] = p[p.length - 2];
  const turn = Math.atan2(y - v, x - u) * 180 / Math.PI;
  return `<polyline class="route-back" points="${points}"/><polyline class="route" points="${points}"/><path class="tip" d="M1.9 0-1.2-1.7-.4 0-1.2 1.7z" transform="translate(${x} ${y}) rotate(${turn})"/>`;
}
let spot = {};   // where each icon is drawn: the landing point, moved a little when icons would cover each other or the site letter
function spread(ids){
  spot = Object.fromEntries(ids.map(id => [id, [...map.nades[id][3]]]));
  const push = (p, q, gap, share) => {
    const dx = p[0] - q[0], dy = p[1] - q[1], d = Math.hypot(dx, dy) || .01, k = (gap - d) / d * share;
    if (d >= gap) return;
    p[0] += dx * k; p[1] += dy * k;
    if (share < 1){ q[0] -= dx * k; q[1] -= dy * k; }
  };
  for (let i = 0; i < 12; i++) ids.forEach((a, j) => {
    ids.slice(j + 1).forEach(b => push(spot[a], spot[b], 5, .5));
    map.sites.forEach(([, x, y]) => push(spot[a], [x, y], 5.4, 1));
  });
}
const mark = (id, cls) => {
  const n = map.nades[id], [x, y] = spot[id];
  return `<g class="nade ${cls}" data-nade="${id}" transform="translate(${x} ${y})"><title>${KIND[n[0]]}: ${n[2]}</title><circle class="hit" r="4"/><use href="#${ICON[n[0]]}"/><circle class="ring" r="2.8"/></g>`;
};
function flight(id){
  const n = map.nades[id];
  if (!n[4]) return '';
  const [x, y] = spot[id], [u, v] = n[4];
  return `<path class="throw" d="M${u} ${v}Q${(x + u) / 2 + (y - v) * .12} ${(y + v) / 2 - (x - u) * .12} ${x} ${y}"/><circle class="stand" cx="${u}" cy="${v}" r="1"/>`;
}
// A label moves a little when an icon or a route would cover it, and disappears only when every place around is taken.
const NEAR = [[0, 0], [0, -1.3], [0, 1.3], [.5, 0], [-.5, 0], [0, -2.2], [0, 2.2], [.5, -1.3], [-.5, -1.3], [.5, 1.3], [-.5, 1.3]];
function labels(taken, lines){
  const [, , w] = map.view, px = w / ($('board').clientWidth || 700), size = Math.min(13.5 * px, 3.6), out = [];
  const [x0, y0, W, H] = map.view, hits = (box, list) => list.some(t => box[0] < t[2] && box[2] > t[0] && box[1] < t[3] && box[3] > t[1]);
  for (const [text, x, y] of map.labels){
    const half = text.length * size * .29;
    const spots = NEAR.map(([dx, dy]) => [x + dx * half, y + dy * size]).map(([u, v]) => [u, v, [u - half, v - size * .6, u + half, v + size * .6]])
      .filter(([, , b]) => b[0] >= x0 && b[1] >= y0 && b[2] <= x0 + W && b[3] <= y0 + H && !hits(b, taken));
    const best = spots.find(([, , b]) => !hits(b, lines)) || spots[0];
    if (!best) continue;
    taken.push(best[2]);
    out.push(`<text class="label" x="${best[0].toFixed(2)}" y="${best[1].toFixed(2)}" font-size="${size.toFixed(2)}" stroke-width="${(size * .22).toFixed(2)}">${text}</text>`);
  }
  return out.join('');
}
// Small boxes along a line, so that labels can keep off it.
const along = points => {
  const p = points.split(' ').map(a => a.split(',').map(Number)), out = [];
  p.slice(1).forEach(([x, y], i) => {
    const [u, v] = p[i], n = Math.ceil(Math.hypot(x - u, y - v));
    for (let k = 0; k <= n; k++) out.push([u + (x - u) * k / n - .7, v + (y - v) * k / n - .7, u + (x - u) * k / n + .7, v + (y - v) * k / n + .7]);
  });
  return out;
};
const clear = ([x, y]) => {   // a player never covers the letter of a site
  for (const [, u, v] of map.sites){ const d = Math.hypot(x - u, y - v) || .01; if (d < 5.6) return [u + (x - u) / d * 5.6, v + (y - v) / d * 5.6]; }
  return [x, y];
};
function draw(){
  const p = map.plans[plan], around = (x, y, r) => [x - r, y - r, x + r, y + r];
  const taken = map.sites.map(([, x, y]) => around(x, y, 3));
  // Every grenade of the plan stays on the map; the ones of this step (or the picked one) get a ring and the path of the throw.
  const ids = new Set(p.steps.flatMap(([, nades]) => nades)), now = picked ? [picked] : p.steps[step][1];
  now.forEach(id => ids.add(id));
  spread([...ids]);
  ids.forEach(id => taken.push(around(...spot[id], 2.6)));
  const rest = [...ids].filter(id => !now.includes(id));
  let over = '';
  const lines = [];
  if (!picked){
    const paths = {past:'', now:''}, dots = {past:'', now:''};
    p.steps.slice(0, step + 1).forEach(([, , routes, men = []], i) => {
      const t = i === step ? 'now' : 'past';
      paths[t] += routes.map(arrow).join('');
      routes.forEach(r => lines.push(...along(r)));
      men = men.map(clear);
      dots[t] += men.map(([x, y]) => `<circle class="man" cx="${x}" cy="${y}" r="1.7"/>`).join('');
      men.forEach(([x, y]) => taken.push(around(x, y, 1.8)));
    });
    over = `<g class="past">${paths.past}</g>${paths.now}<g class="past">${dots.past}</g>${dots.now}`;
  }
  over += now.map(flight).join('') + rest.map(id => mark(id, '')).join('') + now.map(id => mark(id, 'now')).join('');
  const b = $('board');
  b.setAttribute('viewBox', map.view.join(' '));
  if (b.dataset.map !== map.id){   // the ground is drawn once for a map, only what lies on it changes with the steps
    b.dataset.map = map.id;
    b.innerHTML = `${ground()}<g id="over"></g>`;
  }
  $('over').innerHTML = map.sites.map(([n, x, y]) => `<circle class="site" cx="${x}" cy="${y}" r="4"/><text class="site-name" x="${x}" y="${y}">${n}</text>`).join('')
    + `<g class="${p.s}">${over}</g>` + labels(taken, lines);
  if (aimed && !spot[aimed]){ clearTimeout(soon); aimed = null; }
  if (peeked && !$('peek').classList.contains('tap')) spot[peeked] ? place(peeked) : hidePeek();   // the icon may have moved or gone
  showPick();
  $('board-say').textContent = picked ? `${map.name}. ${KIND[map.nades[picked][0]]} ${map.nades[picked][2]}. ${map.nades[picked][6]}.` : `Схема ${map.name}. ${p.t}, крок ${step + 1}: ${p.steps[step][0]}`;
}

let shown;   // the board is redrawn on resize, and that must not stop a playing video
function showPick(){
  const now = picked && map.id + picked;
  if (now === shown) return;
  shown = now;
  if (player && $('pick').contains(player)) stop();
  if (tapped) picked && map.yt[picked] ? showPeek(picked) : hidePeek();   // no hover with a finger, so a tap opens the small window
  $('pick').innerHTML = picked ? `<div class="pick-row"><p><b>${title(map.nades[picked])}.</b> ${from(picked)}</p>${video(picked)}</div>` : '';
}

/* ---------- Text ---------- */
const icon = id => `<svg viewBox="-2.4 -2.4 4.8 4.8" aria-hidden="true"><use href="#${ICON[map.nades[id][0]]}"/></svg>`;
function showPlan(){
  const p = map.plans[plan];
  [...$('plans').children].forEach((b, i) => b.setAttribute('aria-pressed', i === plan));
  $('when').textContent = p.w;
  if (side !== p.s) showNades(p.s);
  $('steps').innerHTML = p.steps.map(([t, nades], i) => `<li><button type="button" data-step="${i}">${t}</button>${nades.length ? `<div class="use">${nades.map(id => `<button type="button" data-nade="${id}">${icon(id)}<span class="sr">${KIND[map.nades[id][0]]} </span>${map.nades[id][2]}</button>`).join('')}</div>` : ''}</li>`).join('');
  showStep();
}
function showStep(){
  const last = map.plans[plan].steps.length;
  $('count').textContent = picked ? 'Граната на схемі' : `Крок ${step + 1} з ${last}`;
  document.querySelectorAll('#steps .use button').forEach(b => b.setAttribute('aria-pressed', b.dataset.nade === picked));
  document.querySelectorAll('#steps [data-step]').forEach((b, i) => {
    b.parentElement.classList.toggle('on', i === step);
    i === step && !picked ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current');
    b.classList.toggle('later', i > step);
  });
  $('prev').disabled = step === 0;
  $('next').disabled = step === last - 1;
  draw();
}
function showNades(which, whole = false){
  if (player && $('nades').contains(player)) stop();
  side = which; all = whole;
  const row = (id, i) => {
    const n = map.nades[id];
    return `<div class="nade-row${i > 4 ? ' extra' : ''}"><button type="button" data-nade="${id}">${icon(id)}<span><b>${n[2]}</b>${map.first.includes(id) ? '<em>Вчи першою</em>' : ''}<span>${n[6]}.</span></span><span class="from">${from(id)}</span></button>${video(id)}</div>`;
  };
  const ids = [...map.first, ...Object.keys(map.nades).filter(k => !map.first.includes(k))], of = s => ids.filter(k => map.nades[k][1] === s);
  [...$('sides').children].forEach(b => {
    b.setAttribute('aria-pressed', b.dataset.side === side);
    b.textContent = `${b.dataset.side === 'T' ? 'Атака' : 'Захист'}: ${of(b.dataset.side).length}`;
  });
  $('nades').innerHTML = of(side).map(row).join('');
  $('nades').classList.toggle('all', all);
  $('more').hidden = all || of(side).length <= 5;
  $('more').textContent = `Показати ще ${of(side).length - 5}`;
}
function showMap(){
  document.title = `${map.name}: стратегії CS2, Кібер-Шпак`;
  document.querySelectorAll('#maps a').forEach(a => {
    const on = a.hash === '#' + map.id;
    on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    if (on) $('maps').scrollLeft = a.offsetLeft - $('maps').clientWidth / 2 + a.clientWidth / 2;
  });
  $('map-name').textContent = map.name;
  $('map-about').textContent = map.about + (map.note ? ' ' + map.note : '');
  $('map-rate').textContent = map.ct ? `Захист виграє ${String(map.ct).replace('.', ',')}% раундів. Вибірка MetaBot: ${map.rounds.toLocaleString('uk')} раундів Premier і Competitive.` : 'Надійної статистики раундів для цієї мапи ще немає.';
  $('plans').innerHTML = map.plans.map((p, i) => `<button type="button" data-plan="${i}" class="${p.s.toLowerCase()}">${p.t}</button>`).join('');
  side = null;   // showPlan fills the list for the side of the plan
  $('nades-title').textContent = `Гранати на ${map.name}`;
  $('links').innerHTML = map.links.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`).join('');
}

/* ---------- Choosing ---------- */
function route(){
  const [, id, n] = location.hash.match(/^#([a-z0-9]+)(?:-(\d))?$/) || [];
  const found = MAPS.find(m => m.id === id);
  if (!found && map) return;   // an ordinary link inside the page
  const next = found || MAPS[0], changed = next !== map;
  if (changed) { stop(); hidePeek(); }
  map = next;
  plan = Math.min(Math.max((n || 1) - 1, 0), map.plans.length - 1);
  step = 0; picked = null;
  if (changed) showMap();
  showPlan();
}
$('maps').innerHTML = MAPS.map(m => `<a href="#${m.id}">${m.name}</a>`).join('');
$('plans').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  history.replaceState(null, '', `#${map.id}-${+b.dataset.plan + 1}`);
  route();
});
const go = i => { step = i; picked = null; showStep(); };
$('steps').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (!b.dataset.nade) return go(+b.dataset.step);
  step = +b.closest('li').querySelector('[data-step]').dataset.step;
  pick(b.dataset.nade);
});
$('prev').addEventListener('click', () => go(step - 1));
$('next').addEventListener('click', () => go(step + 1));
const pick = id => { picked = picked === id ? null : id; showStep(); };
// The nearest icon within a finger's reach, so small icons on a phone are easy to hit.
const nearest = (e, least) => {
  const b = $('board'), m = b.getScreenCTM(), at = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
  const [id, d] = [...b.querySelectorAll('[data-nade]')].map(({dataset:{nade}}) => [nade, Math.hypot(spot[nade][0] - at.x, spot[nade][1] - at.y)]).sort((a, c) => a[1] - c[1])[0] || [];
  return d <= Math.max(least, least * 6 / m.a) ? id : null;
};
$('board').addEventListener('click', e => { const id = nearest(e, 4); if (id) pick(id); });
const aim = id => {
  if (id === aimed) return;
  aimed = id;
  clearTimeout(soon);
  soon = setTimeout(() => id ? showPeek(id) : hidePeek(), id && !peeked ? 160 : 60);   // crossing an icon on the way does not load a video
};
$('board').addEventListener('pointermove', e => { if (e.pointerType !== 'touch') { tapped = false; aim(nearest(e, 2.6)); } });
$('board').addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') aim(null); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') hidePeek(); });
addEventListener('scroll', () => { if (!$('peek').classList.contains('tap')){ hidePeek(); clearTimeout(soon); aimed = null; } }, {passive:true});
$('sides').addEventListener('click', e => { const b = e.target.closest('button'); if (b) showNades(b.dataset.side); });
$('more').addEventListener('click', () => { showNades(side, true); $('nades').children[5]?.querySelector('button').focus({preventScroll:true}); });
{
  const b = $('copy');
  b.hidden = !navigator.clipboard;
  b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.previousElementSibling.innerText.trim().split(/\s*\n\s*/).join('; ')); b.textContent = 'Скопійовано'; }
    catch { b.textContent = 'Не вдалося, скопіюй вручну'; }
    setTimeout(() => { b.textContent = 'Скопіювати команди'; }, 2500);
  });
}
$('nades').addEventListener('click', e => {
  const b = e.target.closest('button[data-nade]');
  if (!b) return;
  picked = b.dataset.nade; showStep();
  $('board').scrollIntoView({block:innerWidth > 640 ? 'center' : 'start'});
});
addEventListener('hashchange', route);
let width = 0;
new ResizeObserver(() => { const w = $('board').clientWidth; if (w !== width){ width = w; draw(); } }).observe($('board'));

/* ---------- Header ---------- */
{
  const b = $('theme'), show = () => b.setAttribute('aria-checked', root.dataset.theme === 'dark');
  b.addEventListener('click', () => siteTheme.toggle());
  document.addEventListener('themechange', show); show();
  const m = $('menu'), n = $('nav'), set = o => { n.classList.toggle('open', o); m.setAttribute('aria-expanded', o); };
  m.addEventListener('click', () => set(!n.classList.contains('open')));
  document.addEventListener('click', e => { if (!m.contains(e.target) && (!n.contains(e.target) || e.target.closest('a'))) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && n.classList.contains('open')) { set(false); m.focus(); } });
}
route();
}
