// Rayons de chansons, communs au tournoi et au blind test : molette des années, puis rails par style et par décennie.
const Browse = ({ S, esc, save, card }) => {
  const OF = new Map(THEMES.map(t => [t.k, t])), years = THEMES.filter(t => t.g === 'y').map(t => +t.name), STEP = 18;
  // Aperçu d'un thème : des chansons très connues, différentes à chaque visite.
  const faces = new Map(), face = k => { if (!faces.has(k)) faces.set(k, Engine.shuffle(LIBRARY[k].slice(0, 24))); return faces.get(k); };
  const theme = (k, attrs, on) => { const t = OF.get(k); return card(k, face(k), t.name, `${LIBRARY[k].length} chansons`, attrs(k), on(k)); };
  const rail = (title, cards, { extra = '', big = false } = {}) => `<section><div class="headrow"><h2>${title}</h2>${extra}</div><div class="rail${big ? ' big' : ''}">${cards}</div></section>`;
  const group = (g, title, attrs, on, o) => rail(title, THEMES.filter(t => t.g === g).map(t => theme(t.k, attrs, on)).join(''), o);

  // ---- Molette des années : une seule position, à virgule, commande la réglette, les pochettes et les chiffres ----
  const at = y => years.indexOf(y), last = years.length - 1, clamp = v => Math.min(last, Math.max(0, v));
  const now = () => (years.includes(S().year) ? S().year : years[Math.floor(Math.random() * years.length)]);
  // Une chanson en couverture par année, jamais la même pochette que l'année d'avant.
  const lead = new Map(), front = y => { if (!lead.has(y)) { const f = face('y ' + y), own = f.filter(s => s[3] === y), l = own.length ? own : f, near = [y - 1, y + 1].map(v => lead.has(v) && Covers.md5(lead.get(v))); lead.set(y, l.find(s => !near.includes(Covers.md5(s))) || l[0]); } return lead.get(y); };
  // Avant la première année et après la dernière : d'autres chansons de cette année, pour un éventail toujours complet.
  const song = i => { const y = years[clamp(i)], over = Math.abs(i - clamp(i)); if (!over) return front(y); const seen = new Set([Covers.md5(front(y))]); return LIBRARY['y ' + y].filter(s => !seen.has(Covers.md5(s)) && seen.add(Covers.md5(s)))[over - 1]; };
  const cap = y => { const { span } = OF.get('y ' + y), l = LIBRARY['y ' + y]; return `<b class="sr">${y}</b>${l.length} tubes${span ? ` de ${y - span} à ${y + span}` : ''}, dont ${esc(front(y)[0])}`; };
  // Compteur : le chiffre des unités roule, il entraîne les autres au passage de 9 à 0.
  const roll = p => { const n = years[0] + Math.floor(p), f = p - Math.floor(p), e = Math.min(1, Math.max(0, (f - .12) / .76)), go = e * e * (3 - 2 * e); return [1000, 100, 10, 1].map(u => Math.floor(n / u) % 10 + (n % u === u - 1 ? go : 0)); };
  const turn = v => `translateY(${-v / 11 * 100}%)`;
  let year = 0;
  const wheel = (attrs, on) => {
    year = S().year = now(); const k = 'y ' + year;
    return `<section class="time"><div class="headrow"><h2>Remonte le temps</h2><button data-do="spin">Au hasard</button></div>
    <button class="epoch theme" ${attrs(k)} data-year="${year}" style="${Covers.ground(front(year))}" aria-pressed="${on(k)}"><span class="deal" data-deal></span><span class="big4" aria-hidden="true">${roll(at(year)).map(v => `<span class="dg"><i style="transform:${turn(v)}">${[...'01234567890'].map(x => `<b>${x}</b>`).join('')}</i></span>`).join('')}</span><span class="cap2" data-cap>${cap(year)}</span></button>
    <div class="dial"><div class="ticks" tabindex="0" role="slider" aria-label="Année" aria-valuemin="${years[0]}" aria-valuemax="${years[last]}" aria-valuenow="${year}">${years.map(y => `<span data-y="${y}" class="${y % 10 ? '' : 'ten'}${on('y ' + y) ? ' on' : ''}">${y % 10 ? '' : `<b>${y}</b>`}</span>`).join('')}</div></div></section>`;
  };
  const cards = new Map(); // les pochettes déjà affichées sont gardées : elles reviennent sans rechargement
  let warmed = false;
  const warm = () => { if (!warmed) { warmed = true; Covers.warm(years.map(front), 250); } };
  // Branche la molette une fois l'écran dessiné. attrs et on : les mêmes que pour wheel().
  const mount = (attrs, on) => {
    const box = document.querySelector('.ticks'), epoch = document.querySelector('.epoch'); if (!box) return;
    const reel = [...epoch.querySelectorAll('.dg i')], deal = epoch.querySelector('[data-deal]'), info = epoch.querySelector('[data-cap]');
    let pos = at(year), shown = year, tick = 0, prev = 0, changed = 0, sound = 0, touched = 0;
    const place = () => {
      const mid = Math.round(pos);
      for (const [i, e] of cards) if (Math.abs(i - pos) >= 3 && e.isConnected) e.remove();
      for (let i = mid - 3; i <= mid + 3; i++) {
        const d = i - pos, n = Math.abs(d), side = Math.sign(d); if (n >= 3) continue;
        let e = cards.get(i); if (!e) { e = document.createElement('span'); e.className = 'cv'; e.innerHTML = Covers.mini(song(i)); cards.set(i, e); }
        const x = n < 1 ? n * 62 : 62 + (n - 1) * 33;
        e.style.transform = `translate3d(${(side * x - 50).toFixed(2)}%,${(n * n * 1.6).toFixed(2)}%,0) rotate(${(d * 6).toFixed(2)}deg) scale(${(1 - n * .12).toFixed(4)})`; e.style.opacity = n > 2 ? (3 - n).toFixed(3) : 1; e.style.zIndex = 9 - Math.round(n * 2);
        if (!e.isConnected || e.parentNode !== deal) deal.append(e);
      }
      roll(pos).forEach((v, i) => { reel[i].style.transform = turn(v); });
    };
    const dress = () => { if (shown === year) return; shown = year; epoch.style.cssText = Covers.ground(front(year)); info.innerHTML = cap(year); };
    const frame = t => {
      if (!box.isConnected) return; const to = clamp(box.scrollLeft / STEP), dt = Math.min(50, t - prev || 16); prev = t;
      pos = Fx.calm() || Math.abs(to - pos) < .004 ? to : pos + (to - pos) * (1 - Math.exp(-dt / 38)); place();
      const y = years[Math.round(pos)];
      if (y !== year) {
        const slow = t - changed > 110; changed = t; year = y; const k = 'y ' + y;
        const a = document.createElement('i'); a.innerHTML = `<i ${attrs(k)}></i>`; for (const { name, value } of a.firstChild.attributes) epoch.setAttribute(name, value);
        epoch.dataset.year = y; epoch.setAttribute('aria-pressed', on(k)); box.setAttribute('aria-valuenow', y); if (slow) dress();
        if (t - sound > 40) { sound = t; Fx.sfx('notch'); }
      }
      if (pos !== to || t - touched < 90) tick = requestAnimationFrame(frame); else { tick = 0; dress(); if (S().year !== year) { S().year = year; save(); } }
    };
    const wake = () => { touched = performance.now(); if (!tick) { prev = 0; tick = requestAnimationFrame(frame); } };
    box.scrollLeft = pos * STEP; place(); setTimeout(() => { if (box.isConnected) Covers.warm(years.slice(Math.max(0, at(year) - 6), at(year) + 7).map(front), 250); }, 900);
    box.addEventListener('scroll', wake, { passive: true }); box.addEventListener('pointerdown', () => { run++; box.style.scrollSnapType = ''; warm(); });
    box.addEventListener('click', e => { const y = e.target.closest('[data-y]')?.dataset.y; if (y) glide(+y, 420); });
    box.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key]; if (!d) return; e.preventDefault(); warm(); run++; box.scrollLeft = clamp(Math.round(box.scrollLeft / STEP) + d) * STEP; });
    // Les pochettes se font glisser aussi : le doigt les tient, puis elles filent sur leur élan.
    let hold = null, slid = false;
    epoch.addEventListener('pointerdown', e => { slid = false; if (!e.isPrimary || e.button) return; run++; warm(); hold = { x: e.clientX, from: box.scrollLeft, last: e.clientX, t: e.timeStamp, v: 0, wide: deal.offsetHeight * .62 }; });
    epoch.addEventListener('pointermove', e => {
      if (!hold || !e.isPrimary) return; const dx = e.clientX - hold.x;
      if (!slid) { if (Math.abs(dx) < 8) return; slid = true; hold.x = e.clientX; epoch.setPointerCapture(e.pointerId); epoch.classList.add('slide'); box.style.scrollSnapType = 'none'; return; }
      const dt = e.timeStamp - hold.t; if (dt > 0) { hold.v = hold.v * .4 + (e.clientX - hold.last) / dt * .6; hold.t = e.timeStamp; hold.last = e.clientX; }
      box.scrollLeft = hold.from - dx / hold.wide * STEP;
    });
    const drop = e => { if (!hold || !e.isPrimary) return; const h = hold; hold = null; if (!slid) { if (box.scrollLeft % STEP) glide(years[Math.round(clamp(box.scrollLeft / STEP))], 240); return; } epoch.classList.remove('slide'); const v = e.timeStamp - h.t > 80 ? 0 : -h.v / h.wide, p = box.scrollLeft / STEP, to = Math.round(clamp(p + Math.max(-14, Math.min(14, v * 260)))); glide(years[to], 380 + Math.min(700, Math.abs(to - p) * 70)); };
    epoch.addEventListener('pointerup', drop); epoch.addEventListener('pointercancel', drop);
    epoch.addEventListener('click', e => { if (slid) { slid = false; e.preventDefault(); e.stopImmediatePropagation(); } }, true); epoch.addEventListener('dragstart', e => e.preventDefault());
  };
  // Fait tourner la molette jusqu'à une année, avec un vrai ralenti. Tout nouveau geste l'arrête.
  let run = 0;
  const glide = (y, ms) => {
    const box = document.querySelector('.ticks'), to = at(y) * STEP; if (!box || to < 0) return; if (Fx.calm()) { box.scrollLeft = to; box.style.scrollSnapType = ''; return; }
    const me = ++run, a = box.scrollLeft; let t0 = 0; box.style.scrollSnapType = 'none';
    const step = t => { if (me !== run || !box.isConnected) return; t0 ||= t; const p = Math.min(1, (t - t0) / ms); box.scrollLeft = a + (to - a) * (1 - (1 - p) ** 3); if (p < 1) requestAnimationFrame(step); else box.style.scrollSnapType = ''; };
    requestAnimationFrame(step);
  };
  // Au hasard : assez loin pour que ça défile, pas trop pour qu'on voie passer les pochettes.
  const spin = () => { warm(); const l = years.filter(y => Math.abs(y - year) > 7 && Math.abs(y - year) < 32), y = l[Math.floor(Math.random() * l.length)]; glide(y, 1100 + Math.abs(y - year) * 28); };
  const marks = on => document.querySelectorAll('.ticks [data-y]').forEach(e => e.classList.toggle('on', on('y ' + e.dataset.y)));
  return { OF, group, rail, wheel, mount, spin, marks, theme };
};
