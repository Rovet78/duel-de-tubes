// Règles du blind test, sans affichage ni réseau. Testé par test.js.
const Blind = (() => {
  const words = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/ø/g, 'o').replace(/ł/g, 'l').replace(/\$/g, 's')
    .replace(/[’'`´.]/g, '').replace(/&|\+/g, ' et ').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').map(w => ({ number: 'no', numero: 'no', and: 'et', n: 'et', tupac: '2pac' }[w] || w)).filter(Boolean);
  const tight = w => w.join('');
  const bare = w => (w.length > 1 && /^(le|la|les|l|un|une|the|a|an)$/.test(w[0]) ? w.slice(1) : w);
  // Distance d'édition avec inversion de deux lettres voisines.
  const dist = (a, b) => {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 0; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      const c = +(a[i - 1] !== b[j - 1]); d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  };
  const forms = s => { const w = words(s), l = [tight(w), tight(bare(w))]; return l.filter(Boolean); };
  const titles = t => [...new Set([t, t.replace(/\(.*?\)/g, ''), ...[...t.matchAll(/\((.*?)\)/g)].map(m => m[1]).filter(x => x.length > 7), ...(t.includes(' / ') ? t.split(' / ') : [])].flatMap(forms))];
  // Mots trop courants pour désigner à eux seuls un artiste (« punk » n'est pas Daft Punk) ; le nom complet reste accepté.
  const generic = new Set(('airs alive amour animals attaque base beat belle bete biscuit boys brothers brunes bunny cell cent child city creole crew damour dassaut desir direction doctors dolls doubt dragons emotions entendeur ' +
    'factory fears frequencies frog gang garden girls gourmands harmony ketchup kings lion lovers machine malade mamas marrons minds mode mouth orchestra organise papas park particulier peas people peste pilots pirate prick ' +
    'punk purple revival rock roses sirene sisters soiree soleil soul story straits stripes system talk talking taxi thug united unlimited wheel work').split(' '));
  const artists = a => {
    const one = a.split(/, | et | & /).flatMap(n => { const w = words(n), last = w[w.length - 1]; return [...forms(n), ...(w.length > 1 && w.length < 4 && last.length > 3 ? [last] : [])].filter(x => !generic.has(x)); });
    return [...new Set([...forms(a), ...one])];
  };
  // 2 : trouvé (petites fautes admises), 1 : presque, 0 : non.
  const near = (guess, list) => {
    let best = 0; const g = [...new Set([tight(guess), tight(bare(guess))])].filter(Boolean);
    for (const x of list) for (const y of g) {
      const n = Math.max(x.length, y.length), d = Math.abs(x.length - y.length) > n / 2 ? n : dist(x, y);
      if (d <= Math.min(3, Math.floor(x.length / 5)) && (x.length > 4 || !d)) return 2;
      if (n > 4 && d <= n * .34) best = 1;
    }
    return best;
  };
  // Une réponse peut contenir le titre, l'artiste, ou les deux dans n'importe quel ordre.
  const check = (text, [t, a]) => {
    const w = words(String(text).slice(0, 120)); if (!w.length) return { t: false, a: false, near: false };
    const T = titles(t), A = artists(a), wt = near(w, T), wa = near(w, A);
    let part = null, close = wt === 1 || wa === 1;
    for (let i = 1; i < w.length; i++) {
      const l = w.slice(0, i), r = w.slice(i), cut = r.length > 1 && /^(par|by|de|feat|ft)$/.test(r[0]) ? r.slice(1) : null, lt = near(l, T), ra = Math.max(near(r, A), cut ? near(cut, A) : 0), la = near(l, A), rt = near(r, T); // « Thriller par Michael Jackson »
      if ((lt === 2 && ra === 2) || (la === 2 && rt === 2)) return { t: true, a: true, near: false };
      // Moitié juste : l'artiste compte toujours, le titre seulement si le reste ressemble à l'artiste (« California Love » n'est pas « California »).
      const long = x => tight(x).length > 4;
      if (lt === 2 && ra === 1 && long(l) || rt === 2 && la === 1 && long(r)) part = { t: true, a: !!part?.a, near: false };
      if (la === 2 && long(l) || ra === 2 && long(r)) part = { t: !!part?.t, a: true, near: false };
    }
    if (wt === 2 || wa === 2) return { t: wt === 2, a: wa === 2, near: false };
    return part || { t: false, a: false, near: close };
  };
  const shuffle = (l, rnd = Math.random) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // Niveau : la bibliothèque est triée par popularité. easy : les plus connues, hard : sans elles.
  const level = (l, lvl) => { const n = Math.max(15, Math.round(l.length * .4)); return lvl === 'easy' ? l.slice(0, n) : lvl === 'hard' && l.length - n >= 15 ? l.slice(n) : l; };
  const pool = (lib, themes, lvl) => [...new Map(themes.flatMap(k => level(lib[k] || [], lvl)).map(s => [s[2], s])).values()];
  // Tirage : autant de chansons par thème que possible, jamais deux fois la même, les artistes les plus variés possible, en évitant celles entendues récemment.
  const draw = (lib, themes, n, heard = [], rnd, lvl) => {
    const old = new Set(heard), used = new Set(), seen = {}, who = s => s[1].toLowerCase(), out = [];
    const piles = shuffle(themes.filter(k => lib[k]), rnd).map(k => { const l = shuffle(level(lib[k], lvl), rnd); return [...l.filter(s => !old.has(s[2])), ...l.filter(s => old.has(s[2]))]; });
    while (out.length < n && piles.some(p => p.length)) for (const p of piles) {
      for (let i = p.length; i--;) if (used.has(p[i][2])) p.splice(i, 1);
      if (!p.length || out.length >= n) continue;
      let best = 0; for (let i = 1; i < Math.min(p.length, 10); i++) if (old.has(p[i][2]) <= old.has(p[0][2]) && (seen[who(p[i])] || 0) < (seen[who(p[best])] || 0)) best = i;
      const s = p.splice(best, 1)[0]; used.add(s[2]); seen[who(s)] = (seen[who(s)] || 0) + 1; out.push(s);
    }
    const mix = shuffle(out, rnd);
    for (let i = 1; i < mix.length; i++) if (mix[i][1] === mix[i - 1][1]) { const j = mix.findIndex((s, k) => k > i && s[1] !== mix[i][1]); if (j > 0) [mix[i], mix[j]] = [mix[j], mix[i]]; }
    return mix;
  };
  // Défi du jour : la date sert de graine, tout le monde a donc les mêmes chansons dans le même ordre.
  const seeded = key => { let s = 7; for (const c of key) s = Math.imul(s, 31) + c.codePointAt(0) | 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const daily = (lib, day, n = 10) => draw(lib, Object.keys(lib).sort(), n, [], seeded(day), 'easy');
  // Suite de jours joués : 'AAAA-MM-JJ' de la dernière partie et d'aujourd'hui.
  const streak = (prev, day) => (prev && Math.round((Date.parse(day) - Date.parse(prev.day)) / 864e5) === 1 ? prev.streak + 1 : 1);
  const player = name => ({ name, score: 0, titles: 0, artists: 0, fast: 0, streak: 0, best: 0, dates: 0 });
  // Fin d'une chanson en mode écrit. round = { joueur: { t, a, ms } }. Renvoie les gains. kind : règle de la manche, times : 2 quand les points doublent.
  const settle = (players, round, times, kind = 'classic') => {
    const ids = Object.keys(players), x = times === true ? 2 : +times || 1, full = ids.filter(i => round[i]?.t && round[i]?.a).sort((x, y) => round[x].ms - round[y].ms), res = {};
    for (const i of ids) {
      const p = players[i], r = round[i] || {}, all = kind === 'frise' ? !!r.ok : !!(r.t && r.a), fast = kind === 'classic' && ids.length > 1 && full[0] === i;
      p.streak = all ? p.streak + 1 : 0; p.best = Math.max(p.best, p.streak); p.titles += +!!r.t; p.artists += +!!r.a; p.fast += +fast; p.dates = (p.dates || 0) + +!!r.ok;
      const fire = kind !== 'flash' && p.streak >= 3, gain = ((r.ok ? 2 : 0) + (r.t ? worth('t', kind, r.st) : 0) + +!!r.a + +fast + +fire) * x;
      p.score += gain; res[i] = { t: !!r.t, a: !!r.a, ok: !!r.ok, fast, fire, gain };
    }
    return res;
  };

  // ---- Intro éclair : l'extrait repart du début, de plus en plus long. ----
  // len : secondes de musique, pts : ce que vaut le titre, chaque étape laisse le temps de répondre.
  const FLASH = [{ len: 1, pts: 4 }, { len: 3, pts: 3 }, { len: 6, pts: 2 }, { len: 12, pts: 1 }], THINK = 5;
  const FLASH_SECS = FLASH.reduce((n, e) => n + e.len + THINK, 0);
  // Étape en cours après ms millisecondes, et l'instant où elle a commencé.
  const flash = ms => { let at = 0, i = 0; while (i < FLASH.length - 1 && ms >= at + (FLASH[i].len + THINK) * 1000) at += (FLASH[i++].len + THINK) * 1000; return { i, at, ...FLASH[i], end: at + (FLASH[i].len + THINK) * 1000 }; };
  const worth = (k, kind, step = 0) => (k === 't' && kind === 'flash' ? FLASH[Math.min(3, Math.max(0, step | 0))].pts : 1);

  // ---- La frise : chacun range les chansons par année. line : [[identifiant, année], …] triée. ----
  // Une année de marge : la sortie d'une chanson et son succès tombent souvent à cheval sur deux ans.
  const fits = (line, slot, year) => slot >= 0 && slot <= line.length && (!slot || line[slot - 1][1] <= year + 1) && (slot === line.length || line[slot][1] >= year - 1);
  const insert = (line, id, year) => [...line, [id, year]].sort((a, b) => a[1] - b[1]);

  // ---- Soirée en manches : quatre règles différentes, et une finale qui compte double. ----
  const NAMES = { classic: 'Blind test', flash: 'Intro éclair', frise: 'La frise', sprint: 'Le sprint', final: 'La finale' };
  // dates : tout le monde a un téléphone et les chansons couvrent plusieurs époques ; sinon un sprint remplace la frise.
  const program = (game, n, secs, dates = true) => {
    const one = (k, n, x = 1) => ({ k: k === 'flash' || k === 'frise' ? k : 'classic', name: NAMES[k], n, x, secs: k === 'flash' ? FLASH_SECS : k === 'frise' ? Math.max(20, secs) : k === 'sprint' ? 10 : secs });
    if (game === 'soiree') return [one('classic', n), one('flash', n), one(dates ? 'frise' : 'sprint', n), one('final', n, 2)];
    return [one(game === 'frise' && !dates ? 'classic' : game, n)];
  };
  // Manche de la chanson n : son numéro, sa première chanson et sa dernière.
  const roundAt = (plan, n) => { let from = 0; for (let i = 0; i < plan.length; i++) { if (n < from + plan[i].n || i === plan.length - 1) return { i, from, to: from + plan[i].n - 1, ...plan[i] }; from += plan[i].n; } };

  // ---- Équipes ----
  const TEAMS = ['Les Roses', 'Les Jaunes', 'Les Bleus', 'Les Verts'];
  // Répartition équilibrée : on garde les choix déjà faits, les autres vont dans l'équipe la moins nombreuse.
  const share = (ids, teams, chosen = {}) => { const out = {}, n = Array(teams).fill(0); for (const id of ids) if (Number.isInteger(chosen[id]) && chosen[id] >= 0 && chosen[id] < teams) { out[id] = chosen[id]; n[out[id]]++; } for (const id of ids) if (out[id] === undefined) { out[id] = n.indexOf(Math.min(...n)); n[out[id]]++; } return out; };
  // Ce que l'équipe a trouvé : le titre de l'un et l'artiste d'un autre s'additionnent, au temps du dernier des deux.
  const merge = list => { const first = k => list.filter(r => r?.[k]).sort((x, y) => (x[k + 'ms'] ?? x.ms ?? 0) - (y[k + 'ms'] ?? y.ms ?? 0))[0], t = first('t'), a = first('a'); return { t: !!t, a: !!a, st: t?.st, ms: t && a ? Math.max(t.tms ?? t.ms ?? 0, a.ams ?? a.ms ?? 0) : undefined, ok: list.some(r => r?.ok) }; };
  // Classement avec ex æquo : 1, 1, 3…
  const ranking = list => { const l = [...list].sort((a, b) => b.score - a.score); return l.map(p => ({ ...p, rank: 1 + l.filter(q => q.score > p.score).length })); };
  return { check, pool, draw, daily, streak, player, settle, ranking, FLASH, FLASH_SECS, flash, worth, fits, insert, program, roundAt, NAMES, TEAMS, share, merge };
})();
if (typeof module !== 'undefined') module.exports = Blind;
