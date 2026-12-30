// Rayons de chansons, communs au tournoi et au blind test : molette des années, puis rails par style et par décennie.
const Browse = ({ S, esc, save, card }) => {
  const OF = new Map(THEMES.map(t => [t.k, t])), years = THEMES.filter(t => t.g === 'y').map(t => +t.name), STEP = 14;
  // Aperçu d'un thème : des chansons très connues, différentes à chaque visite.
  const faces = new Map(), face = k => { if (!faces.has(k)) faces.set(k, Engine.shuffle(LIBRARY[k].slice(0, 24))); return faces.get(k); };
  const theme = (k, attrs, on) => { const t = OF.get(k); return card(k, face(k), t.name, `${LIBRARY[k].length} chansons`, attrs(k), on(k)); };
  const rail = (title, cards, { extra = '', big = false } = {}) => `<section><div class="headrow"><h2>${title}</h2>${extra}</div><div class="rail${big ? ' big' : ''}">${cards}</div></section>`;
  const group = (g, title, attrs, on, o) => rail(title, THEMES.filter(t => t.g === g).map(t => theme(t.k, attrs, on)).join(''), o);

  // ---- Molette des années ----
  const now = () => (years.includes(S().year) ? S().year : years[Math.floor(Math.random() * years.length)]);
  const covers = y => { const l = face('y ' + y), seen = new Set(), out = []; for (const s of l) { const m = Covers.md5(s); if (!seen.has(m)) { seen.add(m); out.push(s); } if (out.length === 5) break; } return out; };
  const digits = y => [...String(y)].map(d => `<span class="dg"><i style="transform:translateY(${-d * 10}%)">${'0123456789'.split('').map(x => `<b>${x}</b>`).join('')}</i></span>`).join('');
  let year = 0;
  const wheel = (attrs, on) => {
    year = S().year = now(); const k = 'y ' + year, l = covers(year);
    return `<section class="time"><div class="headrow"><h2>Remonte le temps</h2><button data-do="spin">Au hasard</button></div>
    <button class="epoch theme" ${attrs(k)} data-year="${year}" style="${Covers.ground(l[0])}" aria-pressed="${on(k)}"><span class="deal" data-deal>${l.map(s => Covers.mini(s)).join('')}</span><span class="big4" aria-hidden="true">${digits(year)}</span><span class="cap2" data-cap>${cap(year)}</span></button>
    <div class="dial"><div class="ticks" tabindex="0" role="slider" aria-label="Année" aria-valuemin="${years[0]}" aria-valuemax="${years[years.length - 1]}" aria-valuenow="${year}">${years.map(y => `<span data-y="${y}" class="${y % 10 ? '' : 'ten'}${on('y ' + y) ? ' on' : ''}">${y % 10 ? '' : `<b>${y}</b>`}</span>`).join('')}</div></div></section>`;
  };
  const cap = y => `<b class="sr">${y}</b>${LIBRARY['y ' + y].length} chansons, dont ${esc(face('y ' + y)[0][0])}`;
  // Branche la molette une fois l'écran dessiné. attrs et on : les mêmes que pour wheel().
  const mount = (attrs, on) => {
    const box = document.querySelector('.ticks'), epoch = document.querySelector('.epoch'); if (!box) return;
    const reel = [...epoch.querySelectorAll('.dg i')], deal = epoch.querySelector('[data-deal]'), info = epoch.querySelector('[data-cap]');
    let rest = 0, shown = year, last = 0;
    const settle = () => {
      if (shown === year || !box.isConnected) return; shown = year; S().year = year; save();
      const l = covers(year); epoch.style.cssText = Covers.ground(l[0]); info.innerHTML = cap(year); deal.innerHTML = l.map(s => Covers.mini(s)).join('');
      if (!Fx.calm()) [...deal.children].forEach((e, i) => e.animate([{ opacity: 0, translate: '0 22px' }, { opacity: 1, translate: '0 0' }], { duration: 340, delay: [0, 1, 1, 2, 2][i] * 45, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards' }));
    };
    const move = () => {
      const y = years[Math.min(years.length - 1, Math.max(0, Math.round(box.scrollLeft / STEP)))];
      if (y !== year) {
        year = y; const k = 'y ' + y; [...String(y)].forEach((d, i) => { reel[i].style.transform = `translateY(${-d * 10}%)`; });
        const a = document.createElement('i'); a.innerHTML = `<i ${attrs(k)}></i>`; for (const { name, value } of a.firstChild.attributes) epoch.setAttribute(name, value);
        epoch.dataset.year = y; epoch.setAttribute('aria-pressed', on(k)); box.setAttribute('aria-valuenow', y);
        if (performance.now() - last > 40) { last = performance.now(); Fx.sfx('notch'); }
      }
      clearTimeout(rest); rest = setTimeout(settle, 110);
    };
    box.scrollLeft = years.indexOf(year) * STEP; box.addEventListener('scroll', move, { passive: true });
    box.addEventListener('click', e => { const y = e.target.closest('[data-y]')?.dataset.y; if (y) glide(+y, 420); });
    box.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key]; if (!d) return; e.preventDefault(); box.scrollLeft = Math.min(years.length - 1, Math.max(0, years.indexOf(year) + d)) * STEP; });
  };
  // Fait tourner la molette jusqu'à une année, avec un vrai ralenti.
  let run = 0;
  const glide = (y, ms) => {
    const box = document.querySelector('.ticks'), to = years.indexOf(y) * STEP; if (!box || to < 0) return; if (Fx.calm()) { box.scrollLeft = to; return; }
    const me = ++run, a = box.scrollLeft, t0 = performance.now(); box.style.scrollSnapType = 'none'; const free = () => { run++; box.style.scrollSnapType = ''; }; box.addEventListener('pointerdown', free, { once: true });
    const step = t => { if (me !== run || !box.isConnected) return; const p = Math.min(1, Math.max(0, (t - t0) / ms)); box.scrollLeft = a + (to - a) * (1 - (1 - p) ** 4); if (p < 1) requestAnimationFrame(step); else { box.style.scrollSnapType = ''; box.removeEventListener('pointerdown', free); } };
    requestAnimationFrame(step);
  };
  const spin = () => { const far = years.filter(y => Math.abs(y - year) > 8); glide(far[Math.floor(Math.random() * far.length)], 1500); };
  const marks = on => document.querySelectorAll('.ticks [data-y]').forEach(e => e.classList.toggle('on', on('y ' + e.dataset.y)));
  return { OF, group, rail, wheel, mount, spin, marks, theme };
};
