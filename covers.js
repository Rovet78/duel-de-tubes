// Pochettes dessinées : chaque titre a sa couleur et son motif, toujours les mêmes d'une partie à l'autre.
// [fond de l'écran de duel, fond de la pochette, forme 1, forme 2]
const Covers = (() => {
  const INK = '#18191b';
  const P = [
    ['#ffb8cf', '#d7263d', '#ffe3ea', '#18191b'], ['#bfe3d0', '#0b5d3b', '#f6c945', '#eaf7ef'],
    ['#ffd36b', '#1d3fbb', '#ffd36b', '#ffffff'], ['#a9d4f5', '#f25c1f', '#fff1df', '#12355b'],
    ['#f4a582', '#18191b', '#f4a582', '#fff3ea'], ['#d6e86a', '#1f4d2b', '#d6e86a', '#ff8fb1'],
    ['#f2ddc0', '#b3261e', '#f7c59f', '#2b1a12'], ['#8fd6d2', '#fdf6e3', '#e4572e', '#0f4c5c'],
    ['#ff8f70', '#fff0e6', '#c2185b', '#18191b'], ['#c9d3dc', '#22303c', '#5ec4e6', '#ffffff'],
    ['#ffe08a', '#e64a19', '#18191b', '#fff6d8'], ['#9fc7ff', '#fff', '#1746a2', '#ff5a36'],
    ['#f7a8b8', '#0f5257', '#ffcf56', '#f7a8b8'], ['#b9e08c', '#fff7d6', '#2f7d32', '#d7263d'],
    ['#e9c9a4', '#264653', '#e9c46a', '#e76f51'], ['#8bc4e8', '#0a2540', '#ff6b6b', '#ffe66d']
  ];
  const rng = s => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const c = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
  const b = (x, y, w, h, f, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${more}/>`;
  const esc = s => s.replace(/[&<>"']/g, m => '&#' + m.charCodeAt(0) + ';');
  const letter = (ch, f, size, y) => `<text x="50" y="${y}" text-anchor="middle" font-family="Anybody,Arial Black,sans-serif" font-weight="800" font-size="${size}" fill="${f}">${esc(ch)}</text>`;
  const first = t => (t.match(/[\p{L}\p{N}]/u) || ['?'])[0].toUpperCase();
  const M = [
    (r, a, d) => { const x = 20 + r() * 60, y = 25 + r() * 50; return rep(6, i => c(x, y, 74 - i * 12, i % 2 ? d : a)); },
    (r, a, d) => { const n = 3 + Math.floor(r() * 3), s = 100 / n; return rep(n * n, i => { const x = i % n * s, y = Math.floor(i / n) * s, k = Math.floor(r() * 4); return `<path d="M0 0H${s}A${s} ${s} 0 0 1 0 ${s}Z" fill="${r() < .5 ? a : d}" transform="translate(${x} ${y}) rotate(${k * 90} ${s / 2} ${s / 2})"/>`; }); },
    (r, a, d, t) => c(38 + r() * 24, 38 + r() * 24, 40, a) + letter(first(t), d, 62, 72),
    (r, a, d) => { const x = 30 + r() * 40, n = 10 + Math.floor(r() * 6); return rep(n, i => `<path d="M${x} 100L${x - 5} -80L${x + 5} -80Z" fill="${a}" transform="rotate(${-90 + i * 180 / (n - 1)} ${x} 100)"/>`) + c(x, 100, 26, d); },
    (r, a, d) => rep(9, i => { const h = 18 + r() * 72; return b(4 + i * 10.4, 100 - h, 8, h, i === 4 ? d : a); }),
    (r, a, d) => { const k = r() * 180; return `<g transform="rotate(${k} 50 50)">` + rep(8, i => b(-30, -26 + i * 20, 160, 10, i % 3 === 1 ? d : a)) + '</g>'; },
    (r, a, d) => rep(7, i => `<path d="M-10 ${14 + i * 14}Q15 ${-6 + i * 14 + r() * 8} 40 ${14 + i * 14}T90 ${14 + i * 14}T140 ${14 + i * 14}" fill="none" stroke="${i === 3 ? d : a}" stroke-width="6"/>`),
    (r, a, d) => { const o = Math.floor(r() * 25); return rep(25, i => c(12 + i % 5 * 19, 12 + Math.floor(i / 5) * 19, i === o ? 9 : 3 + r() * 5, i === o ? d : a)); },
    (r, a, d) => `<g transform="rotate(${r() * 90} 50 50)">` + rep(5, i => b(i * 10, i * 10, 100 - i * 20, 100 - i * 20, ['none', a, 'none', d, a][i], `stroke="${a}" stroke-width="2.5"`)) + '</g>',
    (r, a, d, t) => letter(first(t), a, 128, 98) + b(0, 62 + r() * 14, 100, 9, d),
    (r, a, d) => { const y = 52 + r() * 14; return c(50, y, 32, a) + b(0, y, 100, 60, d) + rep(4, i => b(18 + i * 7, y + 6 + i * 9, 64 - i * 14, 3.5, a)); },
    (r, a, d) => { const n = 5; return rep(n * n, i => (i + Math.floor(i / n)) % 2 && n % 2 === 0 || i % 2 ? b(i % n * 20, Math.floor(i / n) * 20, 20, 20, a) : '') + c(30 + r() * 40, 30 + r() * 40, 22, d); },
    (r, a, d) => { const g = r() * 360; return `<g transform="rotate(${g} 50 50)">` + rep(8, i => `<ellipse cx="50" cy="24" rx="11" ry="24" fill="${a}" transform="rotate(${i * 45} 50 50)"/>`) + '</g>' + c(50, 50, 13, d); }
  ];
  const ids = new Map();
  const key = s => (s[0] + '|' + s[1]).toLowerCase();
  if (typeof TOPS !== 'undefined') TOPS.forEach(t => t.songs.forEach(s => ids.has(key(s)) || ids.set(key(s), ids.size)));
  const id = s => { const k = key(s); if (!ids.has(k)) { let h = 7; for (const x of k) h = Math.imul(h, 31) + x.codePointAt(0) | 0; ids.set(k, 1000 + (h >>> 0) % 100000); } return ids.get(k); };
  // La vraie pochette se pose sur le dessin ; si elle manque, le dessin reste.
  // Sur un site normal elle vient de Deezer. Dans claude.ai, de pochettes.js, chargé après la page.
  const link = (m, px) => `https://cdn-images.dzcdn.net/images/cover/${m}/${px}x${px}-000000-80-0-0.jpg`;
  const image = (m, px = 500) => { const u = window.claude ? window.POCHETTES?.[m] && 'data:image/jpeg;base64,' + POCHETTES[m] : link(m, px); return u ? `<image href="${u}" x="-.6" y="-.6" width="101.2" height="101.2"/>` : ''; };
  const md5 = s => typeof DEEZER !== 'undefined' && DEEZER[key(s)]?.[1] || '';
  window.Covers_fill = () => document.querySelectorAll('svg.cover:not([data-m=""])').forEach(e => { if (!e.querySelector('image')) e.insertAdjacentHTML('beforeend', image(e.dataset.m)); });
  if (window.claude) { const t = document.createElement('script'); t.src = 'pochettes.js'; t.async = true; document.head.append(t); }
  const draw = (s, px, wait) => { const i = id(s), p = P[i % P.length]; return `<svg class="cover${wait ? ' wait' : ''}" data-m="${md5(s)}" viewBox="0 0 100 100" aria-hidden="true" preserveAspectRatio="xMidYMid slice">${b(0, 0, 100, 100, p[1])}${M[i % M.length](rng(i * 7919), p[2], p[3], s[0])}${md5(s) && !wait ? image(md5(s), px) : ''}</svg>`; };
  const svg = s => draw(s, 500), mini = s => draw(s, 250); // mini : vignettes, quatre fois plus légères
  // Révélation : la vraie pochette seule, jamais le dessin en attendant. Si elle ne vient pas, on la redemande ailleurs ; le dessin n'est que le dernier recours.
  const real = s => { const m = md5(s); return !m || window.claude ? svg(s) : `<img class="cover" src="${link(m, 500)}" data-m="${m}" data-k="${esc(key(s))}" alt="" onerror="Covers_miss(this)">`; };
  window.Covers_miss = e => { const m = e.dataset.m, n = e.dataset.n = +(e.dataset.n || 0) + 1, l = [link(m, 500).replace('cdn-images', 'cdns-images'), link(m, 250), link(m, 500) + '?r=' + Date.now()]; if (n <= l.length) return void setTimeout(() => { e.src = l[n - 1]; }, n > 2 ? 900 : 0); const s = SONGS.find(x => key(x) === e.dataset.k); if (s) e.outerHTML = svg(s).replace(/<image[^>]*>/, ''); };
  // Rayons de l'accueil : le dessin d'abord, la vraie pochette seulement quand on s'en approche. Elle arrive en fondu.
  const have = new Set(), lazy = s => { const m = md5(s); return draw(s, 250, !!m && !window.claude && !have.has(m)); };
  const fill = root => root.querySelectorAll('svg.wait').forEach(e => {
    e.classList.remove('wait'); const m = e.dataset.m, i = new Image();
    i.onload = () => { have.add(m); if (e.querySelector('image')) return; e.insertAdjacentHTML('beforeend', image(m, 250)); if (!matchMedia('(prefers-reduced-motion:reduce)').matches) e.lastElementChild.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' }); };
    i.src = link(m, 250);
  });
  // Un rayon proche de l'écran montre ses premières cartes ; les autres viennent dès qu'on le fait défiler.
  let eye = null;
  const watch = () => {
    eye?.disconnect(); const rails = document.querySelectorAll('.rail,.puces,.choix .shelf'); if (!('IntersectionObserver' in window)) return rails.forEach(fill);
    eye = new IntersectionObserver(l => l.forEach(x => {
      if (!x.isIntersecting) return; const rail = x.target; eye.unobserve(rail); const edge = rail.getBoundingClientRect().right + 60;
      [...rail.children].forEach(c => { if (c.getBoundingClientRect().left < edge) fill(c); });
      const all = () => fill(rail); rail.addEventListener('scroll', all, { once: true, passive: true }); rail.addEventListener('pointerdown', all, { once: true }); rail.addEventListener('focusin', all, { once: true });
    }), { rootMargin: '500px 0px' }); rails.forEach(r => eye.observe(r));
  };
  // Télécharge d'avance les pochettes des écrans suivants.
  const warm = (list, px = 500) => { if (!window.claude) list.forEach(s => { const m = md5(s); if (m) new Image().src = link(m, px); }); };
  // Fond de l'écran : couleur tirée de la pochette. Deux fonds trop proches : le second prend l'autre couleur de sa pochette.
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const far = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
  const lum = h => rgb(h).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4).reduce((t, v, i) => t + v * [.2126, .7152, .0722][i], 0);
  const cols = s => { const d = typeof DEEZER !== 'undefined' && DEEZER[key(s)]; return d?.[2] ? ['#' + d[2], '#' + d[3]] : [P[id(s) % P.length][0], P[(id(s) + 5) % P.length][0]]; };
  const style = g => `--g:${g};--t:${lum(g) > .18 ? INK : '#fff'}`;
  const ground = s => style(cols(s)[0]);
  const grounds = (a, b) => { const [a1, a2] = cols(a), [b1, b2] = cols(b); const p = [[a1, b1], [a1, b2], [a2, b1]].find(x => far(...x) > 75) || [a1, b2]; return p.map(style); };
  const gap = (a, b) => far(cols(a)[0], cols(b)[0]);
  const pair = s => cols(s).map((c, i, l) => (i && far(l[0], c) < 60 ? (lum(l[0]) > .4 ? INK : '#fff3df') : c)); // deux couleurs bien distinctes
  // Affiche mystère du blind test : une mosaïque de formes aux couleurs de la pochette, la même partout pour une même chanson.
  const SIDE = 4, FORMS = ['M0 0H10A10 10 0 0 1 0 10Z', 'M0 0H10A10 10 0 0 1 0 10Z', 'M0 0A10 10 0 0 1 10 10A10 10 0 0 1 0 0Z', 'M0 0A5 5 0 0 0 10 0Z', 'M5 .9A4.1 4.1 0 1 1 4.99 .9Z', 'M0 0H5A5 5 0 0 1 0 5ZM10 10H5A5 5 0 0 1 10 5Z', 'M0 0H10A10 10 0 0 1 0 10V6.4A6.4 6.4 0 0 0 6.4 0H0Z', 'M0 5A5 5 0 0 1 5 0V5H10A5 5 0 0 1 5 10V5Z'];
  const deal = s => { let x = (s[2] || [...s[0]].reduce((n, c) => n * 31 + c.codePointAt(0) >>> 0, 7)) >>> 0 || 7; return n => { x = Math.imul(x ^ (x >>> 15), 0x2c1b3c6d) + 0x9e3779b9 >>> 0; return (x >>> 8) % n; }; };
  const tiles = s => {
    const r = deal(s), [c1, c2] = pair(s), INK = '#18191b', CREAM = '#fff3df', duo = [[c2, c1], [c1, c2], [INK, c2], [CREAM, c1], [c2, INK], [c1, CREAM], [CREAM, INK], ['#ff4a1f', INK]]; let was = -1;
    // Ordre d'ouverture : les bords d'abord, le centre en dernier.
    const mid = i => +(i % SIDE > 0 && i % SIDE < SIDE - 1 && i > SIDE - 1 && i < SIDE * (SIDE - 1)), order = [...Array(SIDE * SIDE).keys()].map(i => [mid(i) * 100 + r(100), i]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
    return order.map((_, i) => { let k = r(duo.length); if (k === was) k = (k + 1) % duo.length; was = k; const t = r(4); return `<i style="--b:${duo[k][0]};--n:${i % SIDE + Math.floor(i / SIDE)}" data-o="${order.indexOf(i)}"><svg viewBox="0 0 10 10" data-r="${t}" style="transform:rotate(${t * 90}deg)"><path d="${FORMS[r(FORMS.length)]}" fill="${duo[k][1]}"/></svg></i>`; }).join('');
  };
  // Un pas de danse : une vague de carreaux tourne d'un quart de tour. La figure change toutes les huit mesures.
  let step = 0;
  const WAVES = [(x, y) => x + y, (x, y) => x - y + 4, x => x, (x, y) => y, (x, y) => (x > 0 && x < 3 && y > 0 && y < 3 ? 0 : 2) + (x + y) % 2, (x, y) => (x * 7 + y * 11 + (x * y) % 3) % 4];
  const sway = el => { step++; const f = WAVES[Math.floor(step / 8) % WAVES.length]; [...el?.children || []].forEach((e, i) => { if (f(i % SIDE, Math.floor(i / SIDE)) % 4 !== step % 4) return; const v = e.firstChild; v.dataset.r = +v.dataset.r + 1; v.style.transform = `rotate(${v.dataset.r * 90}deg)`; }); };
  return { tiles, sway, pair, real, svg, mini, lazy, fill, watch, warm, md5, ground, grounds, gap };
})();
