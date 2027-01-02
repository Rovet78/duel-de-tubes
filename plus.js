// Finitions communes aux deux modes : réactions, entrées de tour, confettis, bruitages, écran allumé, image à partager.
const Fx = (() => {
  const EMOJI = ['🔥', '😂', '😱', '👏', '👎'], TINT = ['#ffb8cf', '#ffd36b', '#a9d4f5', '#d6e86a', '#ff9a78', '#bfe3d0', '#f2ddc0', '#8fd6d2'];
  const box = document.createElement('div'); box.id = 'fx'; box.setAttribute('aria-hidden', 'true'); document.body.append(box);

  // ---- Réactions ----
  const dock = () => `<div class="react" role="group" aria-label="Réagir">${EMOJI.map((e, i) => `<button data-do="react" data-e="${i}" aria-label="Envoyer ${e}">${e}</button>`).join('')}</div>`;
  const fly = (i, name) => {
    if (!EMOJI[i] || box.querySelectorAll('.fly').length > 24) return;
    const e = document.createElement('div'), n = document.createElement('span'); e.className = 'fly'; e.append(EMOJI[i], n); n.textContent = name;
    e.style.cssText = `--x:${8 + Math.random() * 72}%;--s:${Math.round(Math.random() * 60 - 30)}px`; box.append(e); setTimeout(() => e.remove(), 2600);
  };

  // ---- Entrée de tour : deux moitiés aux couleurs des pochettes se rejoignent, puis s'ouvrent sur le duel ----
  let off = 0;
  const hide = () => { clearTimeout(off); box.querySelector('.splash')?.remove(); };
  const splash = (title, sub, sides, big) => {
    hide(); if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const e = document.createElement('div'); e.className = 'splash' + (big ? ' big' : '');
    e.innerHTML = `${sides.map(([cover, ground]) => `<div class="half" style="${ground}">${cover}</div>`).join('')}<div class="band"><b></b><span></span></div>`;
    e.querySelector('b').textContent = title; e.querySelector('.band span').textContent = sub; e.onclick = () => { e.style.pointerEvents = 'none'; e.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: OUT, fill: 'forwards' }).finished.then(() => e.remove(), () => {}); }; box.append(e); off = setTimeout(hide, big ? 2100 : 1450);
  };
  const confetti = () => `<div class="conf" aria-hidden="true">${Array.from({ length: 36 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i * 53) % 900}ms;--c:${['#ffb8cf', '#ffd36b', '#a9d4f5', '#d6e86a', '#ff4a1f', '#8fd6d2'][i % 6]};--s:${(i * 29) % 360}deg"></i>`).join('')}</div>`;

  // ---- Mouvements ----
  // Victoire : une couronne se pose sur le premier, et deux salves partent des côtés du podium.
  const crown = '<svg class="couronne" viewBox="0 0 64 44" aria-hidden="true"><path d="M5 12l14 11L32 4l13 19 14-11-5 27H10z"/><path d="M11 39.500h42" class="bord"/></svg>';
  const salve = () => `<em class="salve" aria-hidden="true">${Array.from({ length: 56 }, (_, i) => { const r = k => { const x = Math.sin((i + 1) * k) * 43758.5453; return x - Math.floor(x); }, left = i % 2; return `<i class="${i % 7 === 0 ? 'rond' : i % 3 === 0 ? 'ruban' : ''}" style="${left ? 'left' : 'right'}:0;--x:${Math.round((left ? 1 : -1) * (20 + r(12.9) * 330))}px;--y:${Math.round(-150 - r(78.2) * 330)}px;--r:${Math.round(r(37.7) * 1400 - 700)}deg;--d:${Math.round((i > 31 ? 620 : 0) + r(4.1) * 160)}ms;--c:${['#ffd36b', '#ff4a1f', '#fff', '#ffb8cf', '#a9d4f5', '#d6e86a'][i % 6]}"></i>`; }).join('')}</em>`;
  const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches, OUT = 'cubic-bezier(.23,1,.32,1)', IO = 'cubic-bezier(.77,0,.175,1)';
  const disc = (inner = '') => `<div class="disc"><i></i>${inner}</div>`;
  // Fait glisser un élément depuis son ancienne place.
  const from = (el, r, ms = 620) => { if (!el || !r || calm()) return; const n = el.getBoundingClientRect(); if (!n.width || !r.width) return; el.animate([{ transformOrigin: '0 0', transform: `translate(${r.left - n.left}px,${r.top - n.top}px) scale(${r.width / n.width})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: ms, easing: IO }); };
  // Liste dont l'ordre change : chaque ligne rejoint sa nouvelle place.
  const reorder = (sel, change) => { const at = {}, list = () => document.querySelectorAll(sel); list().forEach(e => { at[e.dataset.p] = e.getBoundingClientRect().top; }); change(); if (calm()) return; list().forEach(e => { const d = at[e.dataset.p] - e.getBoundingClientRect().top; if (d) e.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 480, easing: IO }); }); };
  // Des points s'envolent d'un endroit vers un score, qui réagit à l'arrivée.
  const send = (a, b, text) => {
    if (!a || !b || calm()) return; const p = a.getBoundingClientRect(), q = b.getBoundingClientRect(), e = document.createElement('b'); e.className = 'pts'; e.textContent = text; box.append(e);
    const x0 = p.left + Math.min(p.width, 60) / 2, y0 = p.top + Math.min(p.height, 44) / 2, x1 = q.right - 14, y1 = q.top + q.height / 2, at = (x, y, s) => `translate(${x}px,${y}px) translate(-50%,-50%) scale(${s})`;
    e.animate([{ transform: at(x0, y0, .9), opacity: 0 }, { transform: at(x0, y0 - 18, 1.15), opacity: 1, offset: .3, easing: IO }, { transform: at(x1, y1, .6), opacity: 1 }], { duration: 760, delay: 180, fill: 'both' }).finished.catch(() => {}).then(() => { e.remove(); if (b.isConnected) b.animate([{ transform: 'scale(1.35)' }, { transform: 'none' }], { duration: 300, easing: OUT }); });
  };
  // Nombres qui montent jusqu'à leur valeur.
  const rise = root => { if (calm()) return; root.querySelectorAll('[data-up]').forEach(e => { const n = +e.dataset.up, t0 = performance.now() + 250; const step = t => { if (!e.isConnected) return; const p = Math.min(1, Math.max(0, (t - t0) / 1000)); e.textContent = Math.round(n * (1 - (1 - p) ** 4)); if (p < 1) requestAnimationFrame(step); }; e.textContent = 0; requestAnimationFrame(step); setTimeout(() => { e.textContent = n; }, 1500); }); };
  // La couleur du gagnant envahit la zone depuis le point touché.
  const flood = (zone, ground, x, y, ms = 320) => { const f = document.createElement('i'), big = Math.hypot(Math.max(x, zone.clientWidth - x), Math.max(y, zone.clientHeight - y)) / 100 + .1; f.className = 'flood'; f.style.cssText = `${ground};left:${x}px;top:${y}px;transform:scale(${big})`; zone.append(f); f.animate([{ transform: 'scale(.2)' }, { transform: `scale(${big})` }], { duration: ms, easing: 'cubic-bezier(.3,.1,.2,1)' }); return f; };

  // ---- Démonstration de l'accueil : un vrai duel ou un vrai blind test qui se joue tout seul ----
  let show = 0;
  const demo = (el, songs) => {
    const me = ++show; if (!el) return; let k = 0, halt = calm(); const next = () => songs[k++ % songs.length], wait = ms => new Promise(r => setTimeout(r, ms)), alive = () => me === show && el.isConnected;
    const idle = async ms => { await wait(ms); while (alive() && (halt || document.hidden || el.getBoundingClientRect().bottom < 0)) await wait(300); return alive(); };
    const label = () => el.setAttribute('aria-label', halt ? 'Relancer l’animation' : 'Mettre l’animation en pause'); label(); el.onclick = () => { halt = !halt; el.classList.toggle('halt', halt); label(); };
    if (el.dataset.demo === 'duel') {
      const half = e => { const s = next(); e.style.cssText = Covers.ground(s); e.innerHTML = Covers.svg(s); e.song = s; };
      const h = [0, 1].map(() => { const e = document.createElement('span'); e.className = 'hf'; el.append(e); half(e); return e; }); while (Covers.gap(h[0].song, h[1].song) < 60 && k < songs.length) half(h[1]);
      (async () => {
        while (await idle(1500)) {
          const w = Math.random() < .5 ? 0 : 1, win = h[w], lose = h[1 - w], c = win.firstChild.getBoundingClientRect(), z = el.getBoundingClientRect();
          win.classList.add('top'); const f = flood(el, win.style.cssText, c.left - z.left + c.width / 2, c.top - z.top + c.height / 2, 620);
          win.firstChild.animate([{ transform: 'none' }, { transform: 'scale(1.12)', offset: .35 }, { transform: 'none' }], { duration: 620, easing: OUT }); lose.firstChild.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(.9)', opacity: 0 }], { duration: 260, easing: OUT, fill: 'forwards' });
          if (!await idle(900)) return; do half(lose); while (Covers.gap(lose.song, win.song) < 60 && k % songs.length);
          lose.classList.add('top', 'in'); await lose.animate([{ transform: `translateX(${w ? -101 : 101}%)` }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.32,.72,0,1)' }).finished.catch(() => {});
          f.remove(); h.forEach(e => e.classList.remove('top', 'in'));
        }
      })();
    } else {
      el.innerHTML = `<span class="spot"></span><span class="say"><span><small>Titre</small><b></b></span><span><small>Artiste</small><b></b></span></span>`;
      const [t, a] = el.querySelectorAll('.say>span'), spot = el.querySelector('.spot'); let sway = 0;
      const type = async (box, text) => { const b = box.querySelector('b'); if (halt) b.textContent = text; else for (let i = 1; i <= text.length; i++) { if (!alive()) return; b.textContent = text.slice(0, i); await wait(42); } box.classList.add('ok'); };
      (async () => {
        for (;;) {
          const s = next(); if (s[0].length > 18 || s[1].length > 18) continue; el.style.cssText = Covers.ground(s); [t, a].forEach(x => { x.classList.remove('ok'); x.querySelector('b').textContent = ''; }); 
            spot.innerHTML = `<span class="poster">${Covers.svg(s)}<span class="tiles">${Covers.tiles(s)}</span></span>`; const wall = spot.querySelector('.tiles'); clearInterval(sway); if (!calm()) sway = setInterval(() => { if (!alive()) clearInterval(sway); else if (!halt && !document.hidden && el.getBoundingClientRect().bottom > 0) Covers.sway(wall); }, 520);
          if (!halt && !await idle(1300)) return; await type(t, s[0]); if (!halt && !await idle(350)) return; await type(a, s[1]);
          clearInterval(sway); spot.firstChild.classList.add('bare');
          if (!await idle(1900)) return;
        }
      })();
    }
  };
  document.addEventListener('touchstart', () => {}, { passive: true }); // Safari n'affiche l'état « appuyé » des boutons que si la page écoute le toucher

  // ---- Bruitages fabriqués par le téléphone, aucun fichier ----
  let ctx = null, on = true;
  document.addEventListener('click', () => { if (!on) return; try { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state !== 'running') ctx.resume().catch(() => {}); } catch {} }, true);
  // [fréquence, départ, durée, forme, volume]
  const SOUND = {
    good: [[660, 0, .12, 'triangle', .22], [990, .09, .22, 'triangle', .22]], bad: [[196, 0, .14, 'triangle', .2], [147, .1, .2, 'triangle', .2]], 
    // Un son de buzz par joueur, pour savoir qui a buzzé sans regarder. Sixième valeur : la note glisse jusque-là.
    bz0: [[430, 0, .13, 'sine', .5, 1050], [1050, .11, .16, 'sine', .3]], bz1: [[1319, 0, .5, 'sine', .34], [2637, 0, .28, 'sine', .12], [1760, .1, .55, 'sine', .3]], bz2: [[392, 0, .12, 'square', .12], [494, 0, .12, 'square', .12], [392, .16, .2, 'square', .12], [494, .16, .2, 'square', .12]], bz3: [[170, 0, .34, 'triangle', .5, 560], [560, .2, .2, 'sine', .22, 300]],
    bz4: [[1500, 0, .26, 'sawtooth', .13, 240]], bz5: [[784, 0, .16, 'triangle', .34], [988, .07, .16, 'triangle', .34], [1319, .14, .34, 'triangle', .34]], bz6: [[1250, 0, .1, 'sine', .42, 520], [820, .11, .14, 'sine', .42, 1650]], bz7: [[523, 0, .11, 'sawtooth', .13], [659, .1, .11, 'sawtooth', .13], [784, .2, .32, 'sawtooth', .15]],
    bz8: [[95, 0, .2, 'sine', .7, 48], [95, .16, .34, 'sine', .7, 42]], bz9: [[370, 0, .11, 'sawtooth', .2, 250], [350, .15, .16, 'sawtooth', .2, 220]], bz10: [[220, 0, .07, 'square', .13], [330, .07, .07, 'square', .13], [165, .14, .07, 'square', .13], [440, .21, .12, 'square', .13]], bz11: [[600, 0, .2, 'triangle', .36, 1100], [1100, .19, .2, 'triangle', .36, 600], [600, .38, .2, 'triangle', .36, 1100]],
    tick: [[880, 0, .06, 'sine', .12]], notch: [[1900, 0, .018, 'triangle', .035]], hit: [[98, 0, .3, 'sine', .4], [523, .02, .16, 'triangle', .12]], win: [[523, 0, .16, 'triangle', .2], [659, .12, .16, 'triangle', .2], [784, .24, .16, 'triangle', .2], [1047, .36, .5, 'triangle', .24]]
  };
  const NOISES = ['Bulle', 'Clochette', 'Klaxon', 'Ressort', 'Laser', 'Harpe', 'Goutte', 'Fanfare', 'Tambour', 'Canard', 'Robot', 'Sirène'];
  const sfx = name => {
    if (!on || ctx?.state !== 'running') return; const t = ctx.currentTime;
    for (const [f, at, d, type, v, to] of SOUND[name]) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t + at); if (to) o.frequency.exponentialRampToValueAtTime(to, t + at + d); g.gain.setValueAtTime(0, t + at); g.gain.linearRampToValueAtTime(v, t + at + .008); g.gain.exponentialRampToValueAtTime(.0008, t + at + d); o.connect(g).connect(ctx.destination); o.start(t + at); o.stop(t + at + d + .02); }
  };

  // ---- Musique de victoire du podium : sept secondes composées pour le jeu, cuivres, basse, accords et claquements ----
  const AIR = [[67, 0, .33], [67, .33, .33], [67, .66, .34], [72, 1, 1], [67, 2, .5], [72, 2.5, .5], [76, 3, 1], [79, 4, 1], [81, 5, 1.5], [79, 6.5, .5], [77, 7, .5], [76, 7.5, .5], [77, 8, 1], [79, 9, 1], [74, 10, .5], [76, 10.5, .5], [77, 11, .5], [76, 11.5, .5], [74, 12, 1], [72, 13, .5], [76, 13.5, .5], [79, 14, .5], [84, 14.5, 3]];
  const GRILLE = [[48, [60, 64, 67]], [41, [60, 65, 69]], [43, [59, 62, 67]], [48, [60, 64, 67]]];
  const jouer = (ac, out, t0) => {
    const B = .4, hz = m => 440 * 2 ** ((m - 69) / 12), tone = (m, at, len, type, v, cut) => {
      const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(), t = t0 + at * B, e = t + len * B; o.type = type; o.frequency.value = hz(m); f.type = 'lowpass'; f.frequency.setValueAtTime(cut * 2, t); f.frequency.exponentialRampToValueAtTime(cut, t + .18);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .015); g.gain.setTargetAtTime(v * .6, t + .03, .12); g.gain.setTargetAtTime(0, e - .05, .045); o.connect(f).connect(g).connect(out); o.start(t); o.stop(e + .3);
    };
    const bruit = ac.createBuffer(1, ac.sampleRate * .2, ac.sampleRate), d = bruit.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 5;
    const clap = (at, v) => { const s = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(); s.buffer = bruit; f.type = 'bandpass'; f.frequency.value = 1700; f.Q.value = .8; g.gain.value = v; s.connect(f).connect(g).connect(out); s.start(t0 + at * B); };
    const boum = at => { const o = ac.createOscillator(), g = ac.createGain(), t = t0 + at * B; o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(45, t + .12); g.gain.setValueAtTime(.5, t); g.gain.exponentialRampToValueAtTime(.001, t + .24); o.connect(g).connect(out); o.start(t); o.stop(t + .26); };
    for (const [m, at, len] of AIR) { tone(m, at, len * .94, 'sawtooth', .13, 2400); tone(m + .06, at, len * .94, 'sawtooth', .08, 2000); tone(m - 12, at, len * .94, 'triangle', .12, 1500); }
    GRILLE.forEach(([bass, notes], k) => { const a = 1 + k * 4, fin = k === 3; [0, 1.5, 2].concat(fin ? [] : [3.5]).forEach(x => tone(bass, a + x, .45, 'triangle', .3, 700)); for (const n of notes) [.5, 1.5, 2.5].slice(0, fin ? 2 : 3).forEach(x => tone(n, a + x, .3, 'sawtooth', .045, 1800)); boum(a); if (!fin) { boum(a + 2); clap(a + 3, .5); } clap(a + 1, .5); });
    boum(14.5); clap(14.5, .6); tone(36, 14.5, 3, 'triangle', .34, 600); for (const n of [60, 64, 67, 72, 76]) tone(n, 14.5, 3, 'sawtooth', .05, 2200); [84, 88, 91, 96].forEach((n, i) => tone(n, 15 + i * .25, .6, 'sine', .09, 6000));
  };
  // S'arrête en douceur dès que le podium quitte l'écran ou que les sons sont coupés.
  const hymne = () => {
    if (!on || ctx?.state !== 'running') return; const out = ctx.createGain(), lim = ctx.createDynamicsCompressor(), end = Date.now() + 8200; out.gain.value = .8; out.connect(lim).connect(ctx.destination); jouer(ctx, out, ctx.currentTime + .03);
    const veille = setInterval(() => { const parti = !on || !document.querySelector('.podium'); if (!parti && Date.now() < end) return; clearInterval(veille); out.gain.setTargetAtTime(0, ctx.currentTime, .06); setTimeout(() => out.disconnect(), 400); }, 150);
  };

  // ---- L'écran reste allumé pendant une partie (sinon le téléphone de l'hôte se met en veille et coupe tout le monde) ----
  let lock = null, want = false, asking = false;
  const ask = async () => { if (!want || lock || asking || document.hidden || !navigator.wakeLock) return; asking = true; try { const l = await navigator.wakeLock.request('screen'); l.onrelease = () => { if (lock === l) lock = null; }; if (want) lock = l; else l.release(); } catch {} asking = false; };
  const awake = v => { want = v; if (v) ask(); else { lock?.release().catch(() => {}); lock = null; } };
  document.addEventListener('visibilitychange', ask); document.addEventListener('click', ask);

  // ---- Image verticale à partager (1080 × 1920) ----
  const W = 1080, H = 1920, HEAD = 'Anybody, Onest, sans-serif', BODY = 'Onest, system-ui, sans-serif';
  const load = (src, cors) => new Promise(ok => { const i = new Image(), t = setTimeout(() => ok(null), 7000); if (cors) i.crossOrigin = 'anonymous'; i.onload = () => { clearTimeout(t); ok(i); }; i.onerror = () => { clearTimeout(t); ok(null); }; i.src = src; });
  // Vraie pochette, sinon la pochette dessinée.
  const cover = async (s, px, drawn) => { const m = !drawn && Covers.md5(s); return (m && await load(`https://cdn-images.dzcdn.net/images/cover/${m}/${px}x${px}-000000-80-0-0.jpg`, true)) || load('data:image/svg+xml,' + encodeURIComponent(Covers.svg(s).replace(/<image[^>]*>/, '').replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" '))); };
  // o : { bg, fg, top, art:[titre, artiste] ou covers:[…], title, sub, next:[chansons], pct:{faces, value, text}, podium:[{name, score, i, rank}], grid:['2','1','0'], url }
  const story = async o => {
    await Promise.all([document.fonts.load('800 80px Anybody', 'Aé'), document.fonts.load('600 40px Onest', 'Aé'), document.fonts.load('500 40px Onest', 'Aé')]).catch(() => {});
    const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), mix = a => o.fg === '#fff' ? `rgba(255,255,255,${a})` : `rgba(24,25,27,${a})`;
    const rr = (l, t, w, h, r) => { r = Math.min(r, w / 2, h / 2); x.beginPath(); x.moveTo(l + r, t); x.arcTo(l + w, t, l + w, t + h, r); x.arcTo(l + w, t + h, l, t + h, r); x.arcTo(l, t + h, l, t, r); x.arcTo(l, t, l + w, t, r); x.closePath(); };
    const say = (s, y, size, weight, font, col = o.fg, cx = W / 2) => { x.font = `${weight} ${size}px ${font}`; x.fillStyle = col; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillText(s, cx, y); };
    // Texte sur plusieurs lignes : réduit la taille jusqu'à tenir.
    const fit = (s, y, max, lines, weight, font, wide = 920) => { for (let size = max; ; size -= 4) { x.font = `${weight} ${size}px ${font}`; const l = ['']; for (const w of s.split(' ')) { const n = (l[l.length - 1] + ' ' + w).trim(); if (l[l.length - 1] && x.measureText(n).width > wide) l.push(w); else l[l.length - 1] = n; } if (size <= 28 || (l.length <= lines && l.every(v => x.measureText(v).width <= wide))) { l.slice(0, lines).forEach((v, i) => say(v, y + size * .85 + i * size * 1.04, size, weight, font)); return y + Math.min(lines, l.length) * size * 1.04; } } };
    const clip = (t, size, wide) => { x.font = `600 ${size}px ${BODY}`; if (x.measureText(t).width <= wide) return t; while (t && x.measureText(t + '…').width > wide) t = t.slice(0, -1); return t + '…'; };
    const face = (name, i, cx, cy, r) => { x.beginPath(); x.arc(cx, cy, r + 7, 0, 7); x.fillStyle = o.bg; x.fill(); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fillStyle = TINT[i % TINT.length]; x.fill(); say(([...name.trim()][0] || '?').toUpperCase(), cy + r * .32, r * .9, 800, HEAD, '#18191b', cx); };
    x.fillStyle = o.bg; x.fillRect(0, 0, W, H);
    let y;
    if (o.art) {
      const im = await cover(o.art, 1000), s = o.pct ? 700 : 820, l = (W - s) / 2; say('Duel de tubes', 150, 50, 800, HEAD); y = 215;
      x.save(); x.shadowColor = 'rgba(24,25,27,.45)'; x.shadowBlur = 70; x.shadowOffsetY = 30; rr(l, y, s, s, 48); x.fillStyle = o.bg; x.fill(); x.restore(); x.save(); rr(l, y, s, s, 48); x.clip(); if (im) x.drawImage(im, l, y, s, s); x.restore(); y += s + 70;
    } else {
      const im = await Promise.all(o.covers.map(s => cover(s, 500, o.drawn))), s = W / 5; im.forEach((v, i) => { if (v) x.drawImage(v, i % 5 * s, Math.floor(i / 5) * s, s + 1, s + 1); }); y = Math.ceil(im.length / 5) * s + 110; say('Blind test', y, 50, 800, HEAD); y += 70;
    }
    y = fit(o.top, y, 40, 1, 600, BODY) + 14; y = fit(o.title, y, o.big || 118, 3, 800, HEAD) + 18; if (o.sub) y = fit(o.sub, y, 46, 2, 500, BODY) + 20;
    if (o.pct) {
      y = Math.max(y + 20, 1330); x.fillStyle = mix(.12); rr(90, y, 900, 330, 56); x.fill(); const f = o.pct.faces; face(f[0][0], f[0][1], 235, y + 130, 76); face(f[1][0], f[1][1], 345, y + 130, 76);
      say(o.pct.value + ' %', y + 180, 150, 800, HEAD, o.fg, 700); say(clip(o.pct.text, 40, 820), y + 285, 40, 600, BODY);
    }
    // Les suivantes du tournoi, s'il reste la place sous le titre.
    if (o.next?.length && !o.pct && y < 1500) {
      const s = 200, g = 34, l = (W - o.next.length * (s + g) + g) / 2, t = Math.max(y + 90, 1500), im = await Promise.all(o.next.map(v => cover(v, 250))); say('Juste derrière', t - 28, 38, 600, BODY);
      im.forEach((v, i) => { x.save(); rr(l + i * (s + g), t, s, s, 28); x.clip(); if (v) x.drawImage(v, l + i * (s + g), t, s, s); x.restore(); });
    }
    if (o.grid) { const n = o.grid.length > 10 ? 10 : 5, s = n > 5 ? 78 : 150, g = n > 5 ? 12 : 22, l = (W - n * s - (n - 1) * g) / 2; y += 50; o.grid.forEach((v, i) => { x.fillStyle = v === '2' ? '#ff4a1f' : v === '1' ? '#ffd36b' : mix(.18); rr(l + i % n * (s + g), y + Math.floor(i / n) * (s + g), s, s, s * .23); x.fill(); }); if (o.dare) say(o.dare, 1690, 76, 800, HEAD); }
    if (o.podium) {
      const b = 1720, w = 270, top = [[1, 0, 420], [0, 1, 300], [2, 2, 220]].filter(p => o.podium[p[0] === 1 ? 0 : p[0] === 0 ? 1 : 2]);
      for (const [col, k, h0] of top) { const p = o.podium[k], h = p.rank === 1 ? 420 : p.rank === 2 ? 300 : 220, l = W / 2 - 1.5 * w - 15 + col * (w + 15); x.fillStyle = p.rank === 1 ? '#ff4a1f' : mix(.18); rr(l, b - h, w, h + 60, 36); x.fill(); x.fillStyle = o.bg; x.fillRect(l - 2, b, w + 4, 70); say(String(p.score), b - h + 105, 88, 800, HEAD, p.rank === 1 ? '#18191b' : o.fg, l + w / 2); say(clip(p.name, 38, w), b - h - 26, 38, 600, BODY, o.fg, l + w / 2); face(p.name, p.i, l + w / 2, b - h - 142, 66); }
    }
    say(o.url, 1840, 38, 600, BODY);
    return new Promise((ok, no) => c.toBlob(v => (v ? ok(new File([v], 'duel-de-tubes.jpg', { type: 'image/jpeg' })) : no()), 'image/jpeg', .9));
  };
  // L'image est préparée dès l'écran de fin : l'iPhone refuse le partage si l'appui date de trop longtemps.
  let made = { key: null, file: null };
  const prepare = (key, make) => { if (made.key === key) return; const m = made = { key, file: null }; m.wait = story(make()).then(f => { m.file = f; }).catch(() => { m.bad = true; }); };
  const share = async () => {
    const m = made; if (!m.file) await m.wait; if (!m.file) return 'Image impossible';
    if (navigator.canShare?.({ files: [m.file] })) try { await navigator.share({ files: [m.file] }); return ''; } catch (e) { if (e?.name === 'AbortError') return ''; }
    const a = document.createElement('a'), u = URL.createObjectURL(m.file); a.href = u; a.download = m.file.name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 20000); return 'Image enregistrée';
  };
  return { disc, from, send, reorder, rise, flood, demo, calm, dock, fly, splash, hide, confetti, crown, salve, sfx, hymne, jouer, awake, prepare, share, TINT, NOISES, get made() { return made; }, set sound(v) { on = v; } };
})();
