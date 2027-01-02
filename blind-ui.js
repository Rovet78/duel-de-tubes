// Écrans du blind test. L'hôte (ou le joueur seul) mène la partie ; les invités reçoivent un état public et envoient leurs réponses.
const BlindUI = ctx => {
  const { esc, avatar, text, people, guest, live, save, go, render, tell, hello } = ctx, S = ctx.S;
  const BR = ctx.BR, short = k => { const t = BR.OF.get(k); return t.g === 'fr' || t.g === 'w' ? `${t.g === 'fr' ? 'France' : 'Monde'} ${t.k.split(' ')[1]}` : t.g === 'y' ? t.name : t.full; };
  const DECADES = Object.fromEntries(THEMES.filter(t => t.g === 'fr' || t.g === 'w').map(t => [t.k, LIBRARY[t.k]])), ALL = Object.keys(DECADES), keys = g => ALL.filter(k => k.startsWith(g + ' '));
  const TOTAL = SONGS.length, BYID = new Map(SONGS.map(s => [s[2], s]));
  // Chansons qui ne viennent pas de la bibliothèque (mes listes) : leur fiche voyage avec la partie.
  const OWN = new Map(), adopt = o => { const [t, a, id, m, c1, c2, y] = o; if (BYID.has(id) || !id) return; OWN.set(id, o); const s = [t, a, id, y || 0, 'w', '']; BYID.set(id, s); const k = (t + '|' + a).toLowerCase(); DEEZER[k] ||= [id, m, c1, c2]; if (y) YEAR[k] ||= y; return s; };
  // Une liste perso devient un thème : chaque titre est retrouvé dans la bibliothèque, sinon chez Deezer.
  const MINE = k => 'm ' + k, bring = l => { const k = MINE(l.id), out = []; for (const s of l.songs) { const key = s.slice(0, 2).join('|').toLowerCase(), d = DEEZER[key], x = SONGS.find(q => (q[0] + '|' + q[1]).toLowerCase() === key) || l.found?.[key] && (adopt(l.found[key]) || BYID.get(l.found[key][2])) || d && (adopt([s[0], s[1], d[0], d[1], d[2], d[3], yearOf(s)]) || BYID.get(d[0])); if (x && !out.includes(x)) out.push(x); } if (out.length > 3) { LIBRARY[k] = out; BR.OF.set(k, { k, g: 'mine', name: l.name, full: l.name }); } else delete LIBRARY[k]; return out; };
  const gather = () => (S().custom || []).forEach(bring);
  const seek = async (l, say) => { l.found ||= {}; const key = s => s.slice(0, 2).join('|').toLowerCase(), todo = l.songs.filter(s => !DEEZER[key(s)] && l.found[key(s)] === undefined); let n = 0; for (const s of todo) { say(++n, todo.length); const r = await Player.find(s).catch(() => null); l.found[key(s)] = r ? [s[0], s[1] || r.artist, r.id, r.md5, '', '', 0] : null; } save(); return bring(l).length; };
  const READY = 3200, SHOW = 9000;
  let due = 0, pin = null, pins = 0, tries = [], cur = '', from = 0, buzz = null, near = '', sung = '', late = false, loaded = false, failed = false, blocked = false, lost = false, focused = '', seq = 0, grace = 0, held = 0, first = null, paused = false, copied = '', pause = 0, shownAt = 0, trail = { uid: '', l: [] };
  const now = () => performance.now(), TAB = Room.uid(); // TAB : cette ouverture de page, pour repérer un rechargement
  const host = () => !!S().bt && !guest();
  const set = () => { const o = { game: 'classic', teams: 0, rn: 5, mode: 'write', play: true, n: 20, secs: 30, clue: true, sound: 'all', ans: 5, lvl: 'mix', pen: 1, bz: true, lock: true, tsum: 'sum', fin: 3, clip: 5, fx: 2, themes: [], locals: [], ...S().btSet }; o.themes = o.themes.filter(k => LIBRARY[k]); return o; };
  // La frise demande des années : tout le monde a un téléphone, et les chansons s'étalent sur plusieurs époques.
  const wide = l => l.length > 7 && l.every(x => x[3]) && new Set(l.map(x => x[3])).size > 4, spread = s => wide(pool(s)), dated = s => s.game === 'frise' || spread(s) && (solo() || !s.locals.length && (people.size > 0 || s.mode === 'write'));
  // La frise se joue avec n'importe quel thème : s'il ne couvre pas assez d'années, on y ajoute toutes les époques.
  const pad = s => { if (s.game !== 'frise') return s.themes; const t = s.themes.filter(k => LIBRARY[k].every(x => x[3])); return wide(Blind.pool(LIBRARY, t, s.lvl)) ? t : [...new Set([...t, ...ALL])]; };
  const rounds = (s = set()) => { const max = pool(s).length, n = s.game === 'soiree' ? Math.max(1, Math.min(s.rn, Math.floor(max / 4))) : Math.min(s.n, max); return Blind.program(s.game, n, s.secs, dated(s)); }, count = l => l.reduce((n, r) => n + r.n, 0);
  // Équipes : U, ce qui marque les points (des joueurs ou des équipes) ; unit, à qui appartient un joueur.
  const U = b => (b.teams ? b.squads : b.players), unit = (b, id) => (b.teams ? 'e' + (b.players[id]?.team ?? 0) : id), crewOf = (b, u) => Object.keys(b.players).filter(id => 'e' + b.players[id].team === u);
  const MINUS = '\u2212', num = n => (n < 0 ? MINUS + -n : String(n)), plus = n => (n < 0 ? num(n) : '+' + n);
  const pool = (s = set()) => Blind.pool(LIBRARY, pad(s), s.lvl);
  const change = o => { S().btSet = { ...set(), ...o }; save(); };
  const solo = () => S().room?.role !== 'host';
  const listName = t => { const has = l => t.length === l.length && l.every(k => t.includes(k)); return !t.length ? '' : t.length === 1 ? BR.OF.get(t[0]).full : t.length === 2 ? t.map(short).join(' et ') : has(ALL) ? 'Toutes les époques' : has(keys('fr')) ? 'France, toutes les décennies' : has(keys('w')) ? 'Monde, toutes les décennies' : t.every(k => k.startsWith('y ')) ? `${t.length} années` : `${t.length} thèmes`; };

  // ---- Son : un seul lecteur, débloqué au premier appui (iPhone refuse sinon de lancer la musique tout seul) ----
  const snd = new Audio(), SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  let unlocked = false, wants = false;
  const unlock = () => { try { navigator.audioSession.type = 'playback'; } catch {} /* iPhone en silencieux : le buzz s'entend comme la musique */ if (unlocked || wants) return; snd.src = SILENCE; snd.play().then(() => { unlocked = true; }).catch(() => {}); };
  document.addEventListener('click', () => { if (['btset', 'join', 'room', 'bt'].includes(S().view)) unlock(); }, true);
  // Départ du chrono personnel : l'instant où l'on entend la musique, sauf si on arrive en retard (rechargement).
  const begun = () => { const b = state(), gone = b?.phase === 'play' && due ? b.secs * 1000 - (due - now()) : 0; return now() - (late || gone > 3000 ? gone : 0); };
  // Temps de réponse. Sans musique entendue, on compte depuis le début de la chanson : jamais zéro, sinon on volerait le bonus du plus rapide.
  const spent = () => { const b = state(); return Math.max(0, Math.round(from ? now() - from : b?.phase === 'play' && due ? b.secs * 1000 - (due - now()) : 0)); };
  const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-'); };
  const start = () => { const me = cur; snd.play().then(() => { if (me !== cur) return; unlocked = true; blocked = false; if (!from) from = begun(); patch(); }).catch(e => { if (me !== cur || e?.name === 'AbortError') return; blocked = true; patch(); }); };
  const hush = () => { if (cur || wants) { snd.pause(); cur = ''; wants = false; from = 0; } };
  // Un buzz coupe la musique tout de suite, sans attendre que l'hôte ait tranché.
  const hold = () => { if (wants && !snd.paused) { snd.pause(); paused = true; } }, buzzing = () => !!(buzz || first || grace);
  // La musique tourne pendant l'extrait et quand la réponse est là, jamais une fois le temps écoulé.
  const plays = b => b.phase === 'reveal' || b.phase === 'play' && !b.over && done !== cur;
  // Finale à l'écrit : l'extrait s'arrête après quelques secondes, le chrono continue pour taper. done : chanson dont l'extrait est fini.
  let done = '';
  const trim = () => { const b = guest() ? live()?.bt : S().bt; if (b?.short && b.phase === 'play' && wants && loaded && !snd.paused && snd.currentTime >= b.short) { wants = false; done = cur; snd.pause(); patch(); } };
  // Intro éclair : à chaque étape l'extrait repart du début et s'arrête tout seul. Le chrono commun donne l'étape, sans rien envoyer de plus.
  let leg = '', cut = 0;
  const gone = b => Math.max(0, b.secs * 1000 - (b.phase === 'buzz' ? held : Math.max(0, due - now()))), step = b => (b.over ? { ...Blind.flash(1e9), i: 3 } : Blind.flash(gone(b)));
  const flashes = b => {
    if (!b.id || !loaded || b.over || buzzing()) return; const f = step(b), k = cur + ':' + f.i; if (leg === k) return;
    if (gone(b) > f.at + f.len * 1000) { leg = k; return; } // revenu d'un buzz après la fin de l'étape
    leg = k; wants = true; clearTimeout(cut); const me = cur; try { snd.currentTime = 0; } catch {}
    snd.play().then(() => { if (me !== cur) return; unlocked = true; blocked = false; if (!from) from = begun(); cut = setTimeout(() => { if (leg === k && state()?.phase === 'play') { snd.pause(); paused = true; } }, f.len * 1000); vivid(state()); patch(); }).catch(e => { if (me !== cur || e?.name === 'AbortError') return; blocked = true; leg = ''; patch(); });
  };
  // L'onde suit la vraie musique dès que l'extrait est mesuré.
  let clip = '', data = null;
  const vivid = () => { const box = document.querySelector('.onde'), me = cur; if (!data || Fx.calm() || !box || snd.paused) return; Onde.play(box, data, () => snd.currentTime, () => cur === me && !snd.paused, () => { if (state()?.phase === 'play') dance(false, true); }); };
  snd.addEventListener('playing', () => vivid());
  const gauge = (id, url) => { clip = id; data = null; Onde.load(id, url).then(d => { if (clip === id) { data = d; vivid(); } }); };
  // Met le lecteur dans l'état demandé par la partie.
  const sync = b => {
    if (!b || b.phase === 'end' || b.phase === 'round') { if (wants) { snd.pause(); wants = false; } return; }
    const key = b.uid + ':' + b.n;
    if (key !== cur) {
      cur = key; late = b.phase === 'play'; tries = []; buzz = first = null; paused = false; near = ''; from = 0; loaded = failed = blocked = lost = false; copied = ''; leg = ''; clearTimeout(cut); pin = null;
      if (wants) snd.pause(); wants = false; { const x = secret(b); if (x) Covers.warm([x]); } // pochette prête : elle s'affiche en même temps que chez l'hôte
      if (!b.id) { loaded = true; return; }
      Player.clip(b.id).then(u => { if (cur !== key) return; snd.src = u; snd.load(); loaded = true; gauge(b.id, u); const p = state(); if (p?.kind === 'flash' && p.phase === 'play') return flashes(p); if (p && plays(p)) { wants = true; start(); } }).catch(() => { if (cur !== key) return; failed = true; if (guest()) setTimeout(() => { if (cur === key) { cur = ''; sync(state()); } }, 2000); });
      return;
    }
    if (!b.id && wants) { wants = false; snd.pause(); } // une télé vient d'être reliée : la musique passe chez elle
    if (!b.id || !loaded) { if (!b.id && b.phase === 'play' && !from) from = begun(); return; }
    if (b.kind === 'flash' && b.phase === 'play' && !b.over) return flashes(b);
    if (b.kind === 'flash') { clearTimeout(cut); if (b.phase === 'reveal' && wants && snd.paused) paused = true; }
    const on = plays(b);
    if (on && !wants) { wants = true; if (b.phase === 'reveal' && snd.ended) snd.currentTime = 0; start(); }
    else if (on && paused && (b.phase === 'reveal' || !buzzing())) { paused = false; start(); }
    if (!on) { paused = false; if (wants) { wants = false; snd.pause(); } }
  };

  // ---- Hôte ----
  const song = b => b.songs[b.n];
  const last = b => b.n === b.total - 1, times = b => b.x ?? (b.x2 ? 2 : 1);
  // Règle de la chanson en cours : elle change à chaque manche.
  // Hors soirée, les b.fin dernières chansons forment la finale : points multipliés (b.fx) et, au blind test, extraits plus courts (b.clip).
  const place = b => {
    const r = Blind.roundAt(b.plan, b.n), dates = r.k === 'frise', one = b.plan.length === 1, fin = b.fin ?? 1, end = one && b.n >= b.total - fin, clip = end && r.k === 'classic' && b.clip || 0, mode = dates ? 'write' : b.base, x = one ? (end ? b.fx ?? 2 : 1) : r.x;
    Object.assign(b, { kind: r.k, rnd: { i: r.i, of: b.plan.length, name: r.name, n: r.n, at: b.n - r.from }, x, x2: x > 1, end, open: end && b.n === b.total - fin && (fin > 1 || !!clip), short: clip && mode === 'write' ? clip : 0, mode, voice: !dates && b.talk, secs: clip ? Math.min(r.secs, clip + (mode === 'write' ? 10 : 0)) : r.secs, out: b.sound === 'tv' && !ctx.screens() ? 'host' : b.sound }); if (dates && b.n === r.from) b.lines = {};
  };
  const lineOf = (b, u) => { if (!b.lines) b.lines = {}; return b.lines[u] ||= [[b.seed[2], yearOf(b.seed)]]; };
  const squad = (b, t) => ({ ...Blind.player(Blind.TEAMS[t]), team: t });
  const present = b => Object.keys(b.players).filter(id => id === S().me.id || b.players[id].local || people.has(id));
  const roster = b => {
    if (b.base === 'write' || b.play) b.players[S().me.id] ||= Blind.player(S().me.name || (b.solo ? 'Toi' : 'Hôte'));
    if (!b.solo) people.forEach((p, id) => { b.players[id] ||= Blind.player(p.name); b.players[id].name = p.name; b.players[id].bz = p.bz ?? null; });
    if (b.players[S().me.id]) b.players[S().me.id].bz = S().me.bz ?? null;
    if (b.teams) { const t = Blind.share(Object.keys(b.players), b.teams, S().teamOf); for (const id in t) if (b.players[id].team === undefined) b.players[id].team = t[id]; for (let i = 0; i < b.teams; i++) b.squads['e' + i] ||= squad(b, i); }
  };
  // Un buzz ne vaut que pour la manche en cours.
  const forget = p => { if (buzz && buzz.s !== seq) buzz = null; if (first && (first.s !== seq || p !== 'play')) first = null; };
  const phase = (p, ms) => { const b = S().bt; b.phase = p; due = ms ? now() + ms : 0; forget(p); if (p === 'reveal') { pause = ms; shownAt = now(); } save();
    // La réponse part d'abord chez les invités ; l'hôte l'affiche quand elle leur est arrivée, pour que tout s'ouvre ensemble.
    const l = p === 'reveal' && people.size ? Math.min(300, Math.max(...[...people.keys()].map(Room.lag))) : 0; if (l > 8) { tell(); const k = cur; setTimeout(() => { if (cur === k) show(); }, l); } else show();
    const nx = p === 'play' && b.songs[b.n + 1]; if (nx) { Player.clip(nx[2]).catch(() => {}); Covers.warm([nx]); } }; // la chanson suivante se prépare pendant celle-ci
  const show = () => { const b = S().bt; sync(pub()); if (S().view !== 'bt') return; ['end', 'round'].includes(b.phase) || !document.querySelector('#bt') || document.querySelector('#bt.manche') ? render() : patch(); tell(); };
  const begin = (day, lucky) => {
    const s = day ? { ...set(), game: 'classic', themes: ALL, n: 10, secs: 20, clue: true, lvl: 'easy' } : lucky ? { ...set(), game: 'classic', themes: [lucky], n: 10, lvl: 'easy' } : set().game === 'frise' ? { ...set(), mode: 'write' } : set(), alone = !!day || !!lucky || solo(), max = pool(s).length, plan = day || lucky ? Blind.program('classic', Math.min(s.n, max), s.secs) : rounds(s), total = count(plan), teams = alone ? 0 : s.teams, frise = plan.some(r => r.k === 'frise');
    const l = day ? Blind.daily(DECADES, day, total + 4) : Blind.draw(LIBRARY, pad(s), Math.min(max, total + 9), S().heardIds || [], undefined, s.lvl);
    S().game = S().game?.remote ? null : S().game;
    S().bt = { uid: Room.uid(), daily: day || '', lucky: !!lucky, solo: alone, plan, base: alone || s.mode === 'write' ? 'write' : 'gm', talk: !alone && s.mode === 'voice', teams, squads: {}, play: !alone && s.mode !== 'write' && s.play, ans: s.ans, name: day ? 'Défi du jour' : listName(s.themes), themes: s.themes, lvl: s.lvl, trail: [], songs: l.slice(0, total), seed: l[total] || l[0], spare: l.slice(total + 1), total, n: 0, pen: !alone && s.mode === 'gm' ? s.pen : 0, bz: s.bz, lock: s.lock, tsum: s.tsum, fin: alone ? 1 : Math.min(s.fin, total), clip: alone ? 0 : s.clip, fx: alone ? 2 : s.fx, clue: s.clue && (alone || s.mode === 'write'), sound: alone ? 'all' : s.sound, players: {}, round: {}, buzz: null, over: false, peek: false, res: null, hist: [], phase: 'ready' };
    const b = S().bt; place(b); S().last = [...s.themes.slice(0, 3), ...(S().last || []).filter(k => !s.themes.slice(0, 3).includes(k))].slice(0, 8); if (b.play) roster(b); /* toi en premier */ if (b.mode === 'gm') s.locals.forEach((n, i) => { b.players['l' + i] = { ...Blind.player(n), local: true }; });
    if (S().room) S().room.open = false;
    roster(b); cur = ''; go('bt'); b.plan.length > 1 ? phase('round') : phase('ready', READY);
  };
  const nextSong = () => {
    const b = S().bt;
    if (b.voice) Object.entries(U(b)).forEach(([id, p]) => { const got = b.round[id]?.t || b.round[id]?.a; p.fast += +!!got; p.streak = got ? p.streak + 1 : 0; p.best = Math.max(p.best, p.streak); });
    if (b.n + 1 >= b.total) return finish();
    b.n++; b.round = {}; b.buzz = null; b.over = b.peek = false; b.res = null; grace = 0; seq++; place(b); roster(b); b.plan.length > 1 && !b.rnd.at ? phase('round') : phase('ready', b.open ? 4600 : READY);
  };
  const given = b => Object.fromEntries(Object.keys(U(b)).map(u => { const l = [b.round[u], ...(b.teams ? crewOf(b, u).map(id => b.round[id]) : [])].filter(Boolean), has = k => l.some(r => r[k]); return [u, { t: has('t'), a: has('a'), fast: false, fire: false, gain: l.reduce((n, r) => n + (r.gain || 0), 0) }]; }));
  // Fil de la partie : ce que l'hôte (ou, à l'oral, le groupe) a trouvé à chaque chanson. 2 : les deux, 1 : la moitié, 0 : rien.
  const mark = b => { const me = b.mode === 'write' ? [b.res[unit(b, S().me.id)] || {}] : Object.values(b.res), has = k => +me.some(r => r[k] || r.ok); (b.trail ||= [])[b.n] = has('t') + has('a'); };
  const record = b => { const who = k => Object.keys(b.res).filter(id => b.res[id][k] || b.res[id].ok).map(id => U(b)[id].name); return { k: b.kind, id: song(b)[2], t: who('t'), a: who('a') }; };
  const reveal = () => {
    const b = S().bt; if (!['play', 'buzz', 'ready'].includes(b.phase)) return;
    roster(b); b.buzz = null; grace = 0;
    if (b.kind === 'frise') {
      const y = yearOf(song(b)); for (const u in U(b)) { const r = b.round[u] ||= {}, l = lineOf(b, u); r.ok = r.slot !== undefined && Blind.fits(l, r.slot, y); if (r.ok) { b.lines[u] = Blind.insert(l, song(b)[2], y); if (b.teams && b.players[r.by]) b.players[r.by].dates++; } }
      b.res = Blind.settle(U(b), b.round, times(b), 'frise');
    } else if (b.mode === 'write' && b.teams) {
      // Score d'équipe : les points de chacun s'additionnent, ou seul le meilleur joueur compte à chaque chanson.
      const one = Blind.settle(b.players, b.round, times(b), b.kind); b.res = {};
      for (const u in b.squads) { const l = crewOf(b, u).map(id => one[id]), g = l.map(r => r.gain), q = b.squads[u], gain = b.tsum === 'best' ? Math.max(0, ...g) : g.reduce((n, v) => n + v, 0); q.score += gain; b.res[u] = { t: l.some(r => r.t), a: l.some(r => r.a), fast: l.some(r => r.fast), gain }; }
    } else if (b.mode === 'write') b.res = Blind.settle(b.players, b.round, times(b), b.kind);
    else b.res = given(b);
    b.hist.push(record(b)); mark(b);
    S().heardIds = [song(b)[2], ...(S().heardIds || [])].slice(0, 1500);
    phase('reveal', b.mode === 'write' ? SHOW : 0);
  };
  // Maître du jeu : le temps est écoulé ou tout le monde a raté. La musique s'arrête, on peut encore buzzer, et c'est lui qui révèle.
  const timeUp = () => { S().bt.over = true; phase('play', 0); };
  // Record : un par thème et par niveau, sinon on compare des parties qui n'ont rien à voir.
  const recKey = (themes, lvl) => [...themes].sort().join(',') + '|' + (lvl || 'mix');
  // Défi : le résultat du jour. Quitté en route, les chansons restantes comptent comme ratées : c'est un seul essai.
  const noteDaily = b => { const me = b.players[S().me.id], old = S().daily; b.grid = Array.from({ length: b.total }, (_, i) => { const h = b.hist[i]; return h ? String(+!!h.t.length + +!!h.a.length) : '0'; }); S().daily = { day: b.daily, grid: b.grid, score: me.titles + me.artists, streak: old?.day === b.daily ? old.streak : Blind.streak(old, b.daily) }; };
  const finish = () => {
    const b = S().bt, me = b.players[S().me.id];
    if (b.daily) noteDaily(b);
    else if (b.solo) { const p = Math.round((me.titles + me.artists + 2 * (me.dates || 0)) / (b.total * 2) * 100); b.pct = p; const game = b.plan.length > 1 ? 'soiree' : b.kind, all = S().btRecs ||= {}, k = recKey(b.themes, b.lvl) + (game === 'classic' ? '' : '|' + game); b.best = all[k] ?? null; b.record = p > (b.best ?? 0); all[k] = Math.max(p, b.best ?? 0); S().btBest = Math.max(p, S().btBest || 0); }
    phase('end');
  };
  // Réponses écrites d'un joueur (liste complète à chaque envoi : une perte est rattrapée à l'envoi suivant).
  const answers = (id, list, tab) => {
    const b = S().bt; if (b.mode !== 'write' || b.kind === 'frise' || b.phase !== 'play' || !b.players[id]) return;
    const r = b.round[id] ||= {}; let hit = false; if (r.tab !== tab) { r.tab = tab; r.seen = 0; }
    list.slice(r.seen).forEach(x => { r.seen++; const c = Blind.check(x.q, song(b)); if (c.t && !r.t) { hit = r.t = true; r.tms = x.ms; r.st = Blind.flash(x.ms).i; } if (c.a && !r.a) { hit = r.a = true; r.ams = x.ms; } if (r.t && r.a && r.ms === undefined) r.ms = x.ms; });
    if (!hit) return; save(); patch(); tell();
    if (present(b).every(i => b.round[i]?.t && b.round[i]?.a)) { const k = cur; due = Math.min(due, now() + 700); setTimeout(() => { if (k === cur && b.phase === 'play') reveal(); }, 700); }
  };
  // La frise : chacun (ou chaque équipe) choisit une place, puis valide. Quand tout le monde a validé, l'année s'affiche.
  const pinned = (id, f) => {
    const b = S().bt; if (b.kind !== 'frise' || b.phase !== 'play' || !b.players[id]) return; const u = unit(b, id), r = b.round[u] ||= {}, p = b.players[id];
    if (!(f.n > (p.pin || 0))) return; p.pin = f.n; if (!r.lock && Number.isInteger(f.s) && f.s >= 0 && f.s <= lineOf(b, u).length) { r.slot = f.s; r.by = id; r.lock = !!f.ok; }
    save(); patch(); tell(); if ([...new Set(present(b).map(i => unit(b, i)))].every(x => b.round[x]?.lock)) { const k = cur; due = Math.min(due, now() + 600); setTimeout(() => { if (k === cur && b.phase === 'play') reveal(); }, 600); }
  };
  // Le buzz sonne à l'arrivée du premier appui, une seule fois, avec le son du joueur.
  let rung = '';
  const ring = id => { const b = state(), k = b && b.uid + ':' + b.n + ':' + b.seq; if (!b || rung === k) return; rung = k; if (b.bz) Fx.sfx('bz' + (b.players.find(p => p.id === id)?.bz || 0)); };
  // ms : temps depuis que ce joueur entend la musique. at : instant de l'appui, à l'heure de l'hôte.
  // Même enceinte pour tous : le premier appui gagne. Chacun son téléphone : le plus rapide depuis le début de son extrait.
  const press = (id, ms, at) => {
    const b = S().bt; if (b.mode !== 'gm' || b.voice || b.phase !== 'play' || !b.players[id] || b.round[id]?.out) return;
    const r = b.round[id] ||= {}; if (r.bz !== undefined) return; r.bz = b.sound === 'all' ? Math.max(0, +ms || 0) : at;
    if (grace) return settleBuzz(); // déjà un buzz en attente : peut-être qu'il ne manque plus personne
    Room.send({ t: 'bz', k: b.uid + ':' + b.n, s: seq, who: id }); // les autres passent au rouge sans attendre le verdict
    if (id !== S().me.id) first = { id, s: seq, t: now() };
    ring(id); hold(); grace = at + 1; settleBuzz(); if (S().bt.phase === 'play') paint(state());
  };
  let floorAt = 0; const early = () => !!grace || S().bt?.phase === 'buzz' && S().bt.play && now() - floorAt < 350; // un double appui sur le buzzer ne tranche pas à ta place
  const buzzers = () => { const b = S().bt; return Object.entries(b.round).filter(([, r]) => r.bz !== undefined && !r.out).sort((x, y) => x[1].bz - y[1].bz); };
  // On attend seulement le temps qu'un appui plus ancien puisse encore être en route : quelques millisecondes en liaison directe, jamais plus de 250.
  let pressedAt = 0, verdictAt = 0;
  const settleBuzz = () => {
    const b = S().bt; if (!grace || b?.phase !== 'play') return; clearTimeout(verdictAt);
    if (!pressedAt || now() - pressedAt > 1000) pressedAt = grace - 1;
    const late = present(b).filter(id => id !== S().me.id && !b.players[id].local && !b.round[id]?.out && b.round[id]?.bz === undefined).map(id => Room.lag(id) + 12);
    const wait = Math.min(250, pressedAt + Math.max(0, ...late) - now());
    if (wait > 1) { grace = now() + wait; verdictAt = setTimeout(settleBuzz, wait); return; }
    pressedAt = 0; grace = 0; const f = buzzers()[0]; if (f) floor(f[0]);
  };
  const floor = id => { const b = S().bt; if (!['play', 'buzz'].includes(b.phase)) return; ring(id); if (b.phase === 'play') held = b.over ? 0 : Math.max(b.kind === 'flash' ? 1500 : 4000, due - now()); if (!b.step || b.phase === 'play') b.step = b.kind === 'flash' ? step({ ...b, phase: 'buzz' }).i : 0; b.buzz = id; floorAt = now(); grace = pressedAt = 0; clearTimeout(verdictAt); Room.send({ t: 'bz', k: b.uid + ':' + b.n, s: seq, who: id, ok: 1 }); phase('buzz', b.ans * 1000); };
  // À voix haute : l'hôte coche ce que chacun a trouvé. Un second appui retire le point, même une fois la réponse donnée.
  const give = (id, x) => {
    const b = S().bt, p = U(b)[id]; if (!b.voice || !p || !['play', 'reveal'].includes(b.phase)) return;
    const r = b.round[id] ||= {}, on = !r[x]; if (on && x === 't') r.st = b.phase === 'play' && b.kind === 'flash' ? step(b).i : r.st ?? 3; const m = times(b) * Blind.worth(x, b.kind, r.st) * (on ? 1 : -1); r[x] = on; r.gain = (r.gain || 0) + m; p.score += m; p[x === 't' ? 'titles' : 'artists'] += on ? 1 : -1; if (on) Fx.sfx('good');
    if (b.phase === 'reveal') { b.res = given(b); b.hist[b.hist.length - 1] = record(b); mark(b); }
    else if (['t', 'a'].every(k => Object.values(b.round).some(q => q[k]))) return reveal();
    save(); patch(); tell();
  };
  const judge = k => {
    const b = S().bt, id = b.buzz, p = b.players[id]; if (b.phase !== 'buzz' || !p) return;
    Fx.sfx(k === 'no' ? 'bad' : 'good'); const r = b.round[id] ||= {}, found = x => Object.values(b.round).some(q => q[x]), again = r.t || r.a, team = U(b)[unit(b, id)], mates = b.teams && b.lock !== false ? crewOf(b, unit(b, id)) : [id];
    if (k === 'no') { mates.forEach(i => { (b.round[i] ||= {}).out = true; }); p.streak = team.streak = 0; if (b.pen) { r.gain = (r.gain || 0) - b.pen; team.score -= b.pen; } /* jamais multiplié */ }
    else for (const x of k === 'ta' ? ['t', 'a'] : [k]) if (!found(x)) { const m = times(b) * Blind.worth(x, b.kind, b.step); r[x] = true; r.gain = (r.gain || 0) + m; team.score += m; p[x === 't' ? 'titles' : 'artists']++; }
    if (k !== 'no' && !again) { p.fast++; p.streak++; p.best = Math.max(p.best, p.streak); }
    Object.values(b.round).forEach(q => { delete q.bz; }); b.buzz = null; seq++;
    if (found('t') && found('a')) return reveal(); // tout est trouvé : la réponse s'affiche partout. Sinon la musique reprend, et il reste une moitié à trouver.
    if (b.peek) (b.round[S().me.id] ||= {}).out = true; // le maître a vu la réponse : il ne buzze plus sur cette chanson
    if (present(b).length && present(b).every(i => b.round[i]?.out)) return timeUp();
    phase('play', held);
  };
  // Le maître du jeu joue aussi : pour vérifier une réponse, il retourne la pochette. Lui seul la voit, mais tout le monde est prévenu.
  const peek = () => { const b = S().bt; if (early() || b?.phase !== 'buzz' || !b.play || b.peek) return; b.peek = true; save(); patch(); tell(); };
  const heard = (id, m) => {
    const b = S().bt; if (!b || !m || b.phase === 'end') return; roster(b);
    if (m.k !== b.uid + ':' + b.n) return;
    if (m.f) pinned(id, { s: m.f.s, ok: !!m.f.ok, n: +m.f.n || 0 });
    if (Array.isArray(m.q)) answers(id, m.q.slice(0, 60).map(x => ({ q: text(x?.q, 120), ms: Math.max(0, +x?.ms || 0) })), text(m.j, 20));
    if (m.b && m.b.s === seq) press(id, m.b.ms, Room.when(id, m.b.at));
  };
  // Message court, envoyé avant tout le reste. Chez l'hôte : un invité a buzzé. Chez un invité : quelqu'un d'autre a buzzé (ok : l'hôte a tranché).
  const buzzed = m => {
    const b = state(); if (!b || m.k !== b.uid + ':' + b.n || m.s !== seq || b.phase !== 'play' || b.mode !== 'gm') return;
    if (!guest()) { if (host() && people.has(m.id) && !m.who) press(m.id, m.ms, Room.when(m.id, m.at)); return; }
    const chief = m.id === live().host, id = chief && m.who ? String(m.who) : m.id; if ((m.who && !chief) || !b.players.some(p => p.id === id)) return;
    if (first?.ok || (first && !m.ok) || (id === S().me.id && !m.ok)) return;
    first = { id, s: seq, t: now(), ok: !!m.ok && chief }; if (b.id) ring(id); hold(); paint(b);
  };
  let probed = 0, probes = 0;
  setInterval(() => {
    const b = S().bt;
    if (b && host() && b.phase !== 'end' && S().view === 'bt') {
      if (failed && b.id !== 0) {
        failed = false;
        if (b.spare.length && b.phase === 'ready') { b.songs[b.n] = b.spare.pop(); cur = ''; phase('ready', READY); } else { blocked = lost = true; patch(); }
      }
      if (grace && now() > grace + 50) settleBuzz();
      if (b.mode === 'gm' && !b.voice && now() - probed > (probes < 5 ? 400 : 2500)) { probed = now(); probes++; Room.probe(); }
      if (due && now() >= due) {
        if (b.phase === 'ready') { if (loaded || now() > due + 5000) phase('play', b.secs * 1000); }
        else if (b.phase === 'play') { if (!grace) b.mode === 'gm' ? timeUp() : reveal(); }
        else if (b.phase === 'reveal') nextSong();
      }
    }
    if (!host()) { const p = live()?.bt; if (p?.kind === 'flash' && p.phase === 'play') flashes(p); } else if (b.kind === 'flash' && b.phase === 'play') flashes({ ...b, id: b.out === 'tv' ? 0 : song(b)[2] });
    // Un buzz annoncé mais jamais confirmé (hôte parti) : on rend la main.
    if (first && !first.ok && guest() && now() - first.t > 2500) { first = null; sync(state()); patch(); }
    trim(); tick();
  }, 100);

  // État envoyé aux invités. La réponse n'y figure qu'au moment du résultat.
  const pub = () => {
    const b = S().bt; if (!b) return null; const [t, a, id] = song(b), shown = ['reveal', 'end'].includes(b.phase), bz = Blind.noises(Object.values(b.players).map(p => p.bz), Fx.NOISES.length);
    if (b.kind === 'frise') Object.keys(U(b)).forEach(u => lineOf(b, u)); // chacun commence avec une première carte
    const own = [...new Set([id, ...(b.kind === 'frise' ? Object.values(b.lines || {}).flat().map(x => x[0]) : []), ...(b.phase === 'end' ? b.hist.map(h => h.id) : [])])].filter(i => OWN.has(i)).map(i => OWN.get(i));
    return { kind: b.kind, rnd: b.rnd, x2: !!b.x2, x: times(b), end: !!b.end, open: !!b.open, fin: b.fin ?? 1, short: b.short || 0, pen: b.pen || 0, bz: b.bz !== false, lock: b.lock !== false, teams: b.teams || 0, base: b.base, own, lines: b.kind === 'frise' ? b.lines : null, pins: b.kind === 'frise' ? Object.fromEntries(Object.keys(U(b)).map(u => { const r = b.round[u] || {}; return [u, { s: r.slot ?? -1, ok: !!r.lock, good: shown && !!r.ok }]; })) : null, year: shown && b.kind === 'frise' ? yearOf(song(b)) : 0,
      squads: b.teams ? Object.entries(b.squads).map(([k, q]) => { const r = shown && b.res ? b.res[k] || {} : given(b)[k], l = crewOf(b, k); return { id: k, team: q.team, name: q.name, score: q.score, best: q.best, streak: q.streak, t: !!r.t, a: !!r.a, ok: !!r.ok, out: l.length > 0 && l.every(i => b.round[i]?.out), gain: (shown || b.voice ? r.gain : 0) || 0, quick: !!r.fast, fire: !!r.fire, crew: l }; }) : [],
      uid: b.uid, mode: b.mode, voice: !!b.voice, play: !!b.play, ans: b.ans || 0, name: b.name, n: b.n, total: b.total, phase: b.phase, over: !!b.over, peek: !!b.peek, solo: b.solo, secs: b.secs, clue: b.clue, seq, tele: !b.solo && ctx.screens() > 0, id: b.phase === 'end' || b.out === 'tv' ? 0 : id, song: id, snd: b.out || b.sound, left: due ? Math.max(1, Math.round(due - now())) : 0, answer: shown ? [t, a] : null, buzz: b.buzz, pct: b.pct, record: b.record, best: b.best, lucky: b.lucky, trail: b.trail || [],
      players: Object.entries(b.players).map(([k, p], i) => { const r = shown && b.res && !b.teams ? b.res[k] || {} : b.round[k] || {}; return { id: k, name: p.name, bz: bz[i], team: p.team || 0, dates: p.dates || 0, pin: p.pin || 0, ok: !!r.ok && shown, score: p.score, titles: p.titles, artists: p.artists, fast: p.fast, best: p.best, streak: p.streak, local: !!p.local, t: !!r.t, a: !!r.a, out: !!r.out, gain: (shown ? r.gain : 0) || 0, quick: !!r.fast, fire: !!r.fire }; }), hist: b.phase === 'end' ? b.hist : [], daily: b.daily, grid: b.grid };
  };
  const unpack = m => {
    const int = (v, max) => { if (!Number.isInteger(v) || v < 0 || v >= max) throw 0; return v; };
    const gain = v => { if (!Number.isInteger(v) || Math.abs(v) > 99) throw 0; return v; };
    if (!['round', 'ready', 'play', 'buzz', 'reveal', 'end'].includes(m.phase)) throw 0;
    (m.own || []).slice(0, 250).forEach(o => { if (/^[0-9a-f]{32}$|^$/.test(o[3]) && o.slice(4, 6).every(c => /^([0-9a-f]{6})?$/.test(c))) adopt([text(o[0], 200), text(o[1], 200), int(o[2], 1e12), String(o[3]), String(o[4]), String(o[5]), int(o[6], 2100)]); });
    const ids = m.players.slice(0, 40).map(p => text(p.id, 40)), rd = m.rnd || {}, units = o => Object.entries(o || {}).slice(0, 40).filter(([k]) => /^(e\d|l\d{1,2}|[0-9a-f]{16})$/.test(k));
    return { kind: ['flash', 'frise'].includes(m.kind) ? m.kind : 'classic', x2: !!m.x2, x: int(m.x ?? 1, 10), end: !!m.end, open: !!m.open, fin: int(m.fin ?? 1, 201), short: int(m.short || 0, 61), pen: int(m.pen || 0, 10), bz: m.bz !== false, lock: m.lock !== false, base: m.base === 'gm' ? 'gm' : 'write', teams: int(m.teams || 0, 5), rnd: { i: int(rd.i || 0, 9), of: int(rd.of || 1, 9), name: text(rd.name, 30), n: int(rd.n || 1, 201), at: int(rd.at || 0, 201) }, year: int(m.year || 0, 2100),
      lines: m.lines ? Object.fromEntries(units(m.lines).map(([k, l]) => [k, l.slice(0, 202).map(x => [int(x[0], 1e12), int(x[1], 2100)])])) : null, pins: m.pins ? Object.fromEntries(units(m.pins).map(([k, p]) => [k, { s: Number.isInteger(p.s) ? p.s : -1, ok: !!p.ok, good: !!p.good }])) : null,
      squads: (m.squads || []).slice(0, 4).map(q => ({ id: text(q.id, 3), team: int(q.team, 4), name: text(q.name, 20), score: Math.trunc(+q.score) || 0, best: int(q.best, 999), streak: int(q.streak, 999), t: !!q.t, a: !!q.a, ok: !!q.ok, out: !!q.out, gain: gain(q.gain), quick: !!q.quick, fire: !!q.fire, crew: q.crew.slice(0, 40).map(x => text(x, 40)).filter(x => ids.includes(x)) })),
      uid: text(m.uid, 40), mode: m.mode === 'gm' ? 'gm' : 'write', voice: !!m.voice, play: !!m.play, ans: int(m.ans || 0, 61), name: text(m.name, 80), n: int(m.n, 200), total: int(m.total, 201), phase: m.phase, over: !!m.over, peek: !!m.peek, solo: false, secs: int(m.secs, 61), clue: !!m.clue, seq: int(m.seq, 1e6), tele: !!m.tele, id: (ctx.tv() ? m.snd === 'tv' : m.snd === 'all') ? int(m.song, 1e12) : 0, song: int(m.song, 1e12), left: Math.min(60000, Math.max(0, +m.left || 0)), answer: m.answer ? [text(m.answer[0], 200), text(m.answer[1], 200)] : null, buzz: m.buzz ? text(m.buzz, 40) : null,
      players: m.players.slice(0, 40).map(p => ({ id: text(p.id, 40), name: text(p.name, 20), bz: int(p.bz || 0, Fx.NOISES.length), team: int(p.team || 0, 4), dates: int(p.dates || 0, 999), pin: int(p.pin || 0, 1e6), ok: !!p.ok, score: Math.trunc(+p.score) || 0, titles: int(p.titles, 999), artists: int(p.artists, 999), fast: int(p.fast, 999), best: int(p.best, 999), streak: int(p.streak, 999), local: !!p.local, t: !!p.t, a: !!p.a, out: !!p.out, gain: gain(p.gain), quick: !!p.quick, fire: !!p.fire })),
      hist: m.hist.slice(0, 200).map(h => ({ k: h.k === 'frise' ? 'frise' : '', id: int(h.id, 1e12), t: h.t.slice(0, 40).map(x => text(x, 20)), a: h.a.slice(0, 40).map(x => text(x, 20)) })) };
  };
  const state = () => (guest() ? live()?.bt : pub());
  let heardHalf = ''; const receive = b => { { const h = half(b), k = h && b.phase === 'play' ? b.uid + b.n + h.left : ''; if (k && k !== heardHalf && ctx.tv()) Fx.sfx('good'); if (k) heardHalf = k; } due = b.left ? now() + b.left : 0; seq = b.seq; forget(b.phase); if (b.phase === 'buzz' && b.id) ring(b.buzz); /* chacun chez soi : le buzz s'entend partout, sinon seulement chez le maître du jeu */ sync(b); };
  const outbox = () => { const b = live()?.bt; return b && !ctx.tv() ? { k: b.uid + ':' + b.n, q: tries, b: buzz, j: TAB, f: pin } : null; };

  // ---- Écrans ----
  const attrs = k => `data-do="bttheme" data-k="${k}"`, on = k => set().themes.includes(k);
  const bar = () => { const t = set().themes, n = pool({ ...set(), game: 'classic', lvl: 'mix' }).length; return t.length ? ctx.pickBar(`<b>${t.length > 2 ? t.length + ' thèmes' : esc(listName(t))}</b>, ${n} chansons`, 'btsolo', 'btroom') : ''; };
  const squares = g => `<div class="grid" role="img" aria-label="${g.filter(x => x === '2').length} complètes, ${g.filter(x => x === '1').length} à moitié, ${g.filter(x => x === '0').length} ratées">${g.map(x => `<i class="g${x}"></i>`).join('')}</div>`;
  const days = n => (n > 1 ? `${n} jours de suite` : 'Premier jour');
  const daily = () => { const d = S().daily, done = d?.day === today(), run = d && (done || Blind.streak(d, today()) > 1) ? d.streak : 0;
    return `<div class="daily"><div><h2>Défi du jour</h2><p>${done ? `${d.score} sur 20 aujourd’hui. ${days(d.streak)}. Le prochain arrive demain.` : `10 chansons, les mêmes pour tout le monde. ${run ? `Joue pour passer à ${run + 1} jours de suite.` : 'Un seul essai par jour.'}`}</p></div>${done ? squares(d.grid) : '<div class="grid wait" aria-hidden="true">' + '<i></i>'.repeat(10) + '</div>'}<button class="${done ? '' : 'go'}" data-do="${done ? 'btday' : 'btdaily'}">${done ? copied || 'Partager mon score' : 'Relever le défi'}</button></div>`; };
  // Choix des thèmes : les mêmes rayons que le tournoi, mais on peut en mélanger plusieurs.
  const all = z => `<button data-do="btall" data-z="${z}">${keys(z).every(on) ? 'Tout enlever' : 'Tout choisir'}</button>`;
  const lists = () => S().custom.map(l => { const k = MINE(l.id), ok = !!LIBRARY[k]; return ctx.card(l.id, l.songs, l.name, ok ? `${LIBRARY[k].length} chansons` : `${l.songs.length} titres`, ok ? attrs(k) : `data-do="btlist" data-id="${esc(l.id)}"`, on(k)); }).join('');
  const seg = ctx.seg, ready = () => !solo() && set().game !== 'frise' && set().mode !== 'write' && set().locals.length > 0;
  const GAMES = [['classic', 'Blind test', 'Trouve le titre et l’artiste.'], ['flash', 'Intro éclair', 'Une seconde de musique, puis 3, 6 et 12. Plus tu trouves tôt, plus tu marques.'], ['frise', 'La frise', 'Range chaque chanson entre deux autres, de la plus vieille à la plus récente.'], ['soiree', 'Soirée en manches', 'Quatre manches, quatre règles, et une finale qui compte double.']];
  // Choix par tuiles : un dessin et un nom, l'explication du choix en cours dessous.
  const DRAW = { classic: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>', flash: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', frise: '<rect x="2" y="7" width="5" height="10" rx="1.5"/><rect x="9.500" y="3" width="5" height="18" rx="1.5"/><rect x="17" y="7" width="5" height="10" rx="1.5"/>', soiree: '<rect x="3" y="3" width="7.500" height="7.500" rx="2"/><circle cx="17.200" cy="6.800" r="3.800"/><path d="M6.800 13.500 10.500 21H3z"/><rect x="13.500" y="13.500" width="7.500" height="7.500" rx="2"/>', write: '<path d="M4 20h4L20 8l-4-4L4 16z"/><path d="m13.500 6.500 4 4"/>', voice: '<rect x="9" y="2.500" width="6" height="12" rx="3"/><path d="M5 11.500a7 7 0 0 0 14 0M12 18.500v3"/>', gm: '<circle cx="12" cy="12" r="9.500"/><circle cx="12" cy="12" r="5" fill="currentColor"/>' };
  const tuiles = (name, l, v) => `<div class="tuiles n${l.length}">${l.map(([k, t, , off], i) => `<label style="--a:${Fx.TINT[[1, 4, 2, 0][i]]}"><input type="radio" name="${name}" value="${k}" ${v === k ? 'checked' : ''} ${off ? 'disabled' : ''}><span><svg viewBox="0 0 24 24" aria-hidden="true">${DRAW[k]}</svg><b>${t}</b></span></label>`).join('')}</div><p class="dit">${l.find(x => x[0] === v)?.[2] || ''}</p>`;
  // Réglages de détail : une ligne qui résume, on touche pour ouvrir. L'ouverture survit au redessin de la page.
  const folds = new Set(), fold = (k, name, val, html) => `<details class="fold" data-fold="${k}" ${folds.has(k) ? 'open' : ''}><summary><b>${name}</b><span>${val}</span></summary><div>${html}</div></details>`;
  document.addEventListener('toggle', e => { const k = e.target.dataset?.fold; if (k) folds[e.target.open ? 'add' : 'delete'](k); }, true);
  const field = (name, k, opts, val, help = '') => `<fieldset><legend>${name}</legend>${seg(k, opts, val)}${help ? `<p class="mute">${help}</p>` : ''}</fieldset>`;
  const noises = () => `<div class="noises"><h3>Ton bruit de buzz</h3><div class="seg">${Fx.NOISES.map((n, i) => `<button data-do="btbzz" data-k="${i}" aria-pressed="${S().me.bz === i}">${n}</button>`).join('')}</div><p class="mute">Touche pour écouter. Sans choix, le jeu t’en donne un.</p></div>`;
  const pts = (k, t) => `<li><b>${k}</b>${t}</li>`;
  const setup = () => {
    const s = set(), alone = solo(); const gm = !alone && s.mode !== 'write' && s.game !== 'frise', l = pool(s), max = l.length, plan = rounds(s), total = count(plan);
    const songs = [...new Map(l.map(x => [Covers.md5(x), x])).values()].slice(0, 5), rec = alone && S().btRecs?.[recKey(s.themes, s.lvl) + (s.game === 'classic' ? '' : '|' + s.game)], name = GAMES.find(g => g[0] === s.game)[1], large = s.game === 'frise' && pad(s).length > s.themes.length, sub = `${name}, ${total} chansons${rec ? `. Ton record : ${rec} %` : ''}`;
    const game = `<fieldset><legend>À quoi on joue ?</legend>${tuiles('btgame', GAMES.map(([k, t, d]) => [k, t, d, k === 'soiree' && max < 8 ? 'Choisis un thème avec plus de chansons.' : '']), s.game)}${large ? '<p class="dit">Ton thème couvre trop peu d’années : on y ajoute des chansons de toutes les époques.</p>' : ''}</fieldset>`;
    const night = s.game === 'soiree' ? `<ol class="plan">${plan.map((r, i) => `<li><i>${i + 1}</i><div><b>${r.name}</b><span class="mute">${r.k === 'flash' ? '1, 3, 6 puis 12 secondes' : r.k === 'frise' ? 'Range les chansons par année' : r.x > 1 ? 'Tous les points comptent double' : r.secs === 10 && s.secs !== 10 ? '10 secondes, pas une de plus' : 'Titre et artiste'}</span></div></li>`).join('')}</ol>` : '';
    const classic = s.game === 'classic' || s.game === 'soiree', points = s.game === 'flash' ? pts('4', 'Titre trouvé en 1 seconde') + pts('3', 'En 3 secondes') + pts('2', 'En 6 secondes') + pts('1', 'En 12 secondes') + pts('+1', 'Artiste trouvé') : s.game === 'frise' ? pts('2', 'Chanson bien placée, à un an près') + pts('+1', 'En feu : trois bonnes places de suite') : pts('1', 'Titre trouvé') + pts('1', 'Artiste trouvé') + (gm ? '' : (alone ? '' : pts('+1', 'Premier à avoir les deux')) + pts('+1', 'En feu : les deux, trois fois de suite'));
    const body = `${night}<div class="reglages"><fieldset><legend>${s.game === 'soiree' ? 'Chansons par manche' : 'Nombre de chansons'}</legend>${s.game === 'soiree' ? seg('btrn', [3, 5, 8, 10].map(x => [x, x]), s.rn) : seg('btn', [10, 20, 30, 50].map(x => [x, x]), s.n)}</fieldset>
    ${alone || s.mode === 'voice' && s.locals.length && !people.size ? '' : `<fieldset><legend>Équipes</legend>${seg('btteams', [[0, 'Sans'], [2, '2'], [3, '3'], [4, '4']], s.teams)}${s.teams ? '<p class="mute">Le score est commun. Chacun choisit son équipe, et tu peux déplacer un joueur en le touchant.</p><button data-do="btmix">Mélanger les équipes</button>' : ''}</fieldset>${s.teams && s.mode === 'write' && s.game !== 'frise' ? field('Score de l’équipe', 'btsum', [['sum', 'Tous les points'], ['best', 'Le meilleur joueur']], s.tsum, s.tsum === 'best' ? 'À chaque chanson, seul le meilleur score de l’équipe compte. Idéal si les équipes sont inégales.' : 'Les points de chacun s’additionnent.') : ''}`}
    <fieldset><legend>Niveau</legend>${seg('btlvl', [['easy', 'Très connues'], ['mix', 'Tous'], ['hard', 'Experts']], s.lvl)}<p class="mute">${{ easy: 'Seulement les incontournables de chaque thème.', mix: 'Tous les tubes du thème.', hard: 'Sans les incontournables : pour les vrais connaisseurs.' }[s.lvl]}</p></fieldset>
    ${s.game === 'flash' ? '' : `<fieldset class="six"><legend>Durée des extraits</legend>${seg('btsecs', [5, 10, 15, 20, 25, 30].map(x => [x, x + ' s']), s.secs)}<p class="mute">${s.game === 'frise' ? 'Au moins 20 secondes, pour avoir le temps de placer la chanson.' : alone || s.mode === 'write' ? 'C’est aussi le temps pour écrire ta réponse.' : 'Ensuite la musique s’arrête, et vous pouvez encore répondre.'}</p></fieldset>`}
    ${gm ? `<fieldset><legend>Et toi ?</legend>${seg('btplay', [[1, 'Je joue aussi'], [0, 'J’arbitre']], +s.play)}<p class="mute">${s.play ? 'Tu joues et tu comptes les points. Pour vérifier une réponse, retourne la pochette : les autres sont prévenus.' : 'Tu vois la réponse dès le début et tu ne marques pas de points.'}</p></fieldset>` : ''}
    ${alone ? '' : `${gm && s.mode === 'gm' ? fold('buzz', 'Le buzz', `${s.pen ? `${MINUS}${s.pen} si raté` : 'Sans malus'}, ${s.ans ? s.ans + ' s' : 'sans limite'}`, field('Mauvaise réponse', 'btpen', [[0, 'Rien'], [1, MINUS + '1 point'], [2, MINUS + '2 points']], s.pen, s.pen ? 'Buzzer au hasard coûte cher. Le score peut passer sous zéro.' : 'Se tromper ne coûte rien.') + field('Temps pour répondre', 'btans', [[5, '5 s'], [10, '10 s'], [0, 'Sans limite']], s.ans, s.ans ? 'Fini le buzz pour gagner du temps. À zéro, tu donnes les points ou tu passes la main.' : 'Le joueur prend le temps qu’il veut.') + field('Bruit du buzz', 'btbz', [[1, 'Chacun le sien'], [0, 'Silencieux']], +s.bz) + (s.teams ? field('Après une erreur', 'btlock', [[1, 'Toute l’équipe est bloquée'], [0, 'Seulement le joueur']], +s.lock, 'Jusqu’à la chanson suivante.') : '')) : ''}
    ${s.game === 'soiree' ? '' : fold('fin', 'Manche finale', s.fin ? `${s.fin > 1 ? s.fin + ' chansons' : '1 chanson'}${s.clip && s.game === 'classic' ? `, ${s.clip} s` : ''}${s.fx > 1 ? `, ×${s.fx}` : ''}` : 'Sans', field('Chansons en finale', 'btfin', [[0, 'Sans finale'], [1, 1], [3, 3], [5, 5]], s.fin, s.fin ? 'Ce sont les dernières de la partie.' : 'Toutes les chansons valent pareil.') + (s.fin ? (s.game === 'classic' ? field('Durée de l’extrait', 'btclip', [[3, '3 s'], [5, '5 s'], [10, '10 s'], [0, 'Normale']], s.clip, s.clip ? s.mode === 'write' ? 'Ensuite la musique s’arrête, et il reste dix secondes pour écrire.' : 'Ensuite la musique s’arrête, et vous pouvez encore répondre.' : '') : '') + field('Points', 'btfx', [[1, 'Normaux'], [2, 'Doublés'], [3, 'Triplés']], s.fx) : ''))}`}
    ${gm || !classic ? '' : `<fieldset><legend>Indice pochette</legend>${seg('btclue', [[1, 'Oui'], [0, 'Non']], +s.clue)}<p class="mute">À la moitié du temps, l’affiche s’ouvre carreau par carreau sur la pochette, floue puis plus nette.</p></fieldset>`}
    ${alone ? '' : `<fieldset><legend>${gm && s.mode === 'gm' ? 'La musique et le buzz sortent' : 'La musique sort'} de</legend>${seg('btsound', [['all', 'Tous les téléphones'], ['host', 'Mon téléphone'], ...(ctx.screens() || s.sound === 'tv' ? [['tv', 'La télé']] : [])], s.sound)}<p class="mute">${s.sound === 'all' ? 'Pour jouer chacun chez soi.' : s.sound === 'tv' ? 'La télé joue la musique, les téléphones restent muets.' : 'Pour jouer dans la même pièce, avec une enceinte si tu en as une.'}</p></fieldset>`}
    ${fold('points', 'Les points', s.game === 'frise' ? '2 par chanson' : s.game === 'flash' ? 'De 1 à 4' : 'Titre et artiste', `<ul class="points">${points}${s.game === 'soiree' ? pts('×2', 'Pendant la finale') : alone ? pts('×2', 'Sur la dernière chanson') : s.fin && s.fx > 1 ? pts('×' + s.fx, s.fin > 1 ? `Sur les ${s.fin} dernières chansons` : 'Sur la dernière chanson') : ''}${gm && s.mode === 'gm' && s.pen ? pts(MINUS + s.pen, 'Mauvaise réponse après un buzz') : ''}</ul>`)}</div>${gm && s.mode === 'gm' && s.bz && s.play ? noises() : ''}`;
    if (alone) return `<div class="wrap lobby deux seul"><div class="top"><button data-do="home">Retour</button><h2>Ton blind test</h2></div><div class="cote">${ctx.ticket(songs, listName(s.themes), sub, '', true)}</div><div class="fiche">${game}${body}</div><div class="stick"><button class="go" data-do="btbegin">Commencer</button></div></div>`;
    return ctx.salon({ songs, name: listName(s.themes), sub, body,
      before: `${game}${s.game === 'frise' ? '' : `<fieldset><legend>Comment répondre ?</legend>${tuiles('btmode', [['write', 'Chacun écrit', 'On tape le titre et l’artiste sur son téléphone. Les points tombent tout seuls.'], ['voice', 'À voix haute', 'Tout le monde écoute et répond à l’oral. On affiche la réponse, puis tu touches qui a trouvé.'], ['gm', 'Avec buzzers', 'Le premier qui buzze a la parole. Tu donnes les points. La réponse s’affiche quand le titre et l’artiste sont trouvés.']], s.mode)}</fieldset>`}`,
      extra: gm ? `<form id="local"><label for="lp">Ajouter quelqu’un sans téléphone</label><div class="inline"><input type="text" id="lp" maxlength="20" placeholder="Prénom" autocomplete="off"><button>Ajouter</button></div></form>${s.locals.length ? `<div class="seg" style="margin-top:12px">${s.locals.map((n, i) => `<button data-do="btcut" data-i="${i}" aria-label="Retirer ${esc(n)}">${esc(n)} ×</button>`).join('')}</div>` : ''}` : '' });
  };
  // Salon en équipes : qui est avec qui. L'hôte déplace un joueur en le touchant, un invité rejoint l'équipe qu'il veut.
  const face = t => `<span class="av" style="--a:${Fx.TINT[t]}" aria-hidden="true">${Blind.TEAMS[t][4]}</span>`;
  // Qui est dans quelle équipe. Les places données d'office sont gardées : personne ne change d'équipe parce qu'un autre a bougé.
  const spots = n => { const t = Blind.share(ctx.crowd().map(p => p.id), n, S().teamOf); S().teamOf = { ...S().teamOf, ...t }; return t; };
  const sides = (list, n) => { const t = guest() ? Object.fromEntries(list.map(p => [p.id, p.team])) : spots(n); return Array.from({ length: n }, (_, i) => { const l = list.filter(p => t[p.id] === i), my = l.some(p => p.id === S().me.id); return `<li class="squad" style="--a:${Fx.TINT[i]}"><div>${face(i)}<b>${Blind.TEAMS[i]}</b>${my || ctx.tv() ? '' : `<button data-do="btteam" data-v="${i}">Rejoindre</button>`}</div><p>${l.map(p => (guest() ? `<span>${esc(p.name)}</span>` : `<button data-do="btmove" data-id="${esc(p.id)}" aria-label="Changer ${esc(p.name)} d’équipe">${esc(p.name)}</button>`)).join('') || '<span class="mute">Personne</span>'}</p></li>`; }).join(''); };
  const waiting = l => `<p class="rule"><span class="x2">?</span><span><b>${GAMES.find(g => g[0] === (l?.rule || 'classic'))[1]}.</b> ${GAMES.find(g => g[0] === (l?.rule || 'classic'))[2]}</span></p>${l?.buz ? noises() : ''}`;

  const mine = b => b.players.find(p => p.id === S().me.id), ours = b => (b.teams ? b.squads.find(q => q.crew.includes(S().me.id)) : mine(b)), units = b => (b.teams ? b.squads : b.players);
  const isMe = (b, p) => (b.teams ? p.crew.includes(S().me.id) : p.id === S().me.id), called = (b, p) => (!b.teams && p.id === S().me.id ? 'Toi' : esc(p.name)), head = (b, p, i) => (b.teams ? face(p.team) : avatar(p.name, i));
  const secret = b => { const s = BYID.get(b.song || (guest() ? 0 : song(S().bt)[2])); return s || b.answer; };
  const master = b => b.mode === 'gm' && !guest(), sees = b => master(b) && !b.play; // sees : arbitre, voit la réponse dès le début
  const slot = (n, ok, v) => `<li class="${ok ? 'ok' : ''}"><span>${n}</span><b>${ok ? esc(v) : ''}</b></li>`;
  // Affiche mystère : une mosaïque de formes aux couleurs de la pochette. Elle danse pendant l'extrait, puis s'ouvre carreau par carreau.
  // Construite une fois par chanson, la même chez tous les joueurs ; ensuite seules ses classes changent.
  const RING = 1000;
  // Onde sonore au pied de la scène : elle bouge tant que la musique joue et retombe dès qu'elle se tait. Durées premières entre elles, pour ne jamais boucler à vue.
  const WAVE = `<div class="onde" aria-hidden="true">${Array.from({ length: 44 }, (_, i) => { const x = Math.sin(i * 12.9898) * 43758.5453, k = x - Math.floor(x), top = .34 + .5 * Math.sin((i + .5) / 44 * Math.PI) * (.55 + .45 * k) + .12 * k; return `<i style="--h:${top.toFixed(2)};--l:${(top * (.16 + .3 * (1 - k))).toFixed(2)};--d:${(.38 + .47 * k).toFixed(2)}s;--w:-${(k * 3).toFixed(2)}s"></i>`; }).join('')}</div>`;
  const MULT = { 2: 'Les points comptent double.', 3: 'Les points comptent triple.' }, finale = b => [b.fin > 1 ? `${b.fin} chansons` : 'Une chanson', b.short || b.secs <= 10 && b.kind === 'classic' ? `${b.short || b.secs} secondes de musique` : ''].filter(Boolean).join(', ') + '.' + (b.x2 ? ' ' + MULT[b.x] : '');
  const poster = (b, s) => `<div class="poster" data-poster>${b.clue ? `<div class="clue">${Covers.svg(s)}</div>` : ''}<div class="sleeve" data-sleeve></div><div class="tiles">${Covers.tiles(s)}</div></div>`;
  const deck = (b, s) => `<div class="disc"><i></i></div>${poster(b, s)}<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><rect x="2" y="2" width="96" height="96" rx="19" pathLength="${RING}"/><rect x="2" y="2" width="96" height="96" rx="19" pathLength="${RING}" data-ring stroke-dasharray="${RING}"/></svg><strong class="num" data-count></strong>`;
  let beat = 0;
  const dance = (hot, hit) => { if (Fx.calm() || !hit && data && !snd.paused || now() - beat < (hit ? 240 : hot ? 300 : 520)) return; /* la vraie musique donne le rythme dès qu'elle est mesurée */ beat = now(); Covers.sway(document.querySelector('.bstage .tiles')); };
  const stage = (b, s) => {
    const me = ours(b), tv = ctx.tv(), open = b.phase === 'reveal' || sees(b), end = b.n === b.total - 1, y = b.year || yearOf(s), marches = b.kind === 'flash' ? `<ol class="marches" data-steps>${Blind.FLASH.map(f => `<li><b>${f.len} s</b><span>${f.pts * b.x} pt${f.pts * b.x > 1 ? 's' : ''}</span></li>`).join('')}</ol>${b.solo && b.phase === 'play' ? '<button class="unveil" data-do="btmore">Écouter plus longtemps</button>' : ''}` : '';
    const h = half(b); if (manette(b) && b.phase === 'reveal' && !master(b)) return `${b.mode === 'gm' && !me?.gain ? '' : verdict(b, me)}<p>La réponse est sur la télé.</p>`;
    return open ? `<h3${s[0].length > 28 || /\S{12,}/.test(s[0]) ? ' class="long"' : ''}>${esc(s[0])}</h3><p>${esc(s[1])}</p>${y ? `<p class="when">${y}</p>` : ''}${b.phase === 'reveal' ? verdict(b, me) : `<p class="vote">${b.phase === 'ready' ? 'Prépare-toi' : 'Visible par toi seulement'}</p>`}`
      : b.phase === 'ready' ? `<h3>${b.open ? 'Manche finale' : end ? 'Dernière chanson' : b.end ? `Finale, ${b.n - b.total + b.fin + 1} sur ${b.fin}` : 'Prépare-toi'}</h3><p>${b.open ? finale(b) : b.x2 ? MULT[b.x] : b.kind === 'flash' ? 'Une seconde de musique, pas plus.' : b.kind === 'frise' ? 'Plus vieille ou plus récente ?' : b.mode === 'write' && me?.streak > 2 ? `En feu, série de ${me.streak}.` : b.mode === 'write' && me?.streak === 2 ? 'Encore une complète et tu es en feu.' : b.n ? 'La suivante arrive.' : 'Monte le son.'}</p>`
      : b.kind === 'frise' ? `<h3>De quelle année ?</h3><p>${tv || !me ? 'Chacun la range sur son téléphone.' : b.pins?.[me.id]?.ok ? 'C’est validé, on attend les autres.' : b.teams ? 'Décidez ensemble où la ranger.' : 'Touche l’endroit où la ranger.'}</p>`
      : b.over && b.phase === 'play' && (b.play || !b.voice) ? `<h3>${h ? 'Reste ' + h.left : b.players.length && b.players.every(p => p.out) ? 'Personne n’a trouvé' : 'Temps écoulé'}</h3><p>${h ? h.said + ' Temps écoulé. ' : ''}${b.voice ? 'Une dernière idée ?' : mine(b)?.out ? (master(b) ? 'À toi de révéler.' : 'La réponse arrive.') : 'Tu peux encore buzzer.'}</p>${master(b) && !b.voice ? '<button class="unveil" data-do="btshow">Révéler la réponse</button>' : ''}`
      : tv && b.mode === 'write' ? `<h3>Vous connaissez ?</h3><p>Répondez sur vos téléphones.</p>${marches}`
      : b.voice && (b.play || tv) ? `<h3>Tu connais ?</h3><p>Dis-le à voix haute avant les autres.</p>${marches}`
      : b.voice ? `<ul class="slots">${slot('Titre', units(b).some(p => p.t), s[0])}${slot('Artiste', units(b).some(p => p.a), s[1])}</ul>${marches}`
      : b.mode === 'write' ? `<ul class="slots">${slot('Titre', me?.t || mine(b)?.t, s[0])}${slot('Artiste', me?.a || mine(b)?.a, s[1])}</ul>${marches}`
      : `<h3>${b.phase === 'buzz' ? (b.buzz === S().me.id ? 'À toi !' : esc(b.players.find(p => p.id === b.buzz)?.name || '')) : h ? 'Reste ' + h.left : tv ? 'Vous connaissez ?' : 'Tu connais ?'}</h3><p>${b.phase !== 'buzz' && h ? h.said + ' ' : ''}${b.phase === 'buzz' ? (b.buzz === S().me.id ? 'Donne ta réponse à voix haute.' : 'a la parole') : b.peek ? (master(b) ? 'Tu connais la réponse, laisse les autres buzzer.' : `${esc(chief(b))} a vu la réponse et ne buzze plus.`) : tv ? 'Buzzez sur vos téléphones.' : h ? 'À toi de trouver la suite.' : 'Buzze avant les autres.'}</p>${marches}`;
  };
  // Au buzzer, une moitié trouvée : on dit laquelle et par qui, jamais la réponse.
  const half = b => { if (b.mode !== 'gm' || b.voice) return null; const t = b.players.find(p => p.t), a = b.players.find(p => p.a), p = t || a; return !t === !a ? null : { left: t ? 'l’artiste' : 'le titre', said: `${p.id === S().me.id ? 'Tu as' : esc(p.name) + ' a'} trouvé ${t ? 'le titre' : 'l’artiste'}.` }; };
  // Une télé est reliée : elle montre tout, le téléphone ne garde que ce qui sert à répondre.
  const manette = b => !!b.tele && !ctx.tv();
  const verdict = (b, me) => {
    const l = units(b), full = l.filter(p => p.t && p.a), q = l.find(p => p.quick), good = l.filter(p => p.ok).length;
    if (b.solo || (me && me.gain)) return `<p class="gain">${me.gain ? plus(me.gain) : 'Raté'}${me.fire ? '<span>En feu, série de ' + me.streak + '</span>' : me.quick ? '<span>' + (b.teams ? 'Les plus rapides' : 'Le plus rapide') + '</span>' : b.kind === 'frise' && me.ok ? '<span>Bien rangée</span>' : ''}</p>`;
    if (b.kind === 'frise') return `<p class="vote">${good ? `${good} sur ${l.length} l’${good > 1 ? 'ont' : 'a'} bien rangée.` : 'Personne ne l’a bien rangée.'}</p>`;
    return `<p class="vote">${q ? `${esc(q.name)} ${b.teams ? 'ont été les' : 'a été le'} plus rapide${b.teams ? 's' : ''}.` : l.some(p => p.t || p.a) ? (full.length ? 'Bien joué.' : l.some(p => p.t) && l.some(p => p.a) ? 'Trouvée à plusieurs.' : 'Trouvée à moitié.') : 'Personne n’a trouvé.'}</p>`;
  };
  // Ma frise : des cartes rangées par année, et entre elles les places où poser la chanson mystère.
  const strand = b => {
    const u = ours(b), l = u && b.lines?.[u.id]; if (!l) return ''; const got = b.pins?.[u.id] || { s: -1 }, own = pin && pin.n > (mine(b)?.pin || 0) ? pin : got, open = b.phase === 'reveal', play = b.phase === 'play' && !own.ok;
    const carte = ([id, y], c = '') => { const s = BYID.get(id); return `<span class="carte${c}">${s ? Covers.mini(s) : ''}<b>${y}</b></span>`; };
    if (open) { const lost = !got.good, k = lost ? Blind.insert(l, b.song, b.year) : l; return k.map(x => carte(x, x[0] === b.song ? (lost ? ' rate' : ' neuf') : '')).join(''); }
    const gap = i => { const on = own.s === i, a = l[i - 1]?.[1], z = l[i]?.[1], t = !i ? 'Avant ' + z : i === l.length ? 'Après ' + a : a === z ? 'En ' + a : `Entre ${a} et ${z}`; return `<button class="trou" data-do="btput" data-s="${i}" aria-pressed="${on}" aria-label="${t}" ${play ? '' : 'disabled'}>${on ? `<span class="face tiles">${Covers.tiles(secret(b))}</span><b>${own.ok ? 'Validé' : '?'}</b>` : '<i></i>'}</button>`; };
    return b.phase === 'ready' ? l.map(x => carte(x)).join('') : l.map((x, i) => gap(i) + carte(x)).join('') + gap(l.length);
  };
  // Le buzzer, vu de dessus : un gros bouton rond posé dans son socle.
  // Fond de l'écran « a la parole » : le nom répété en géant, chaque ligne deux fois pour défiler sans raccord.
  const AFFICHE = w => { const t = `${esc(w)} `.repeat(Math.ceil(18 / (w.length + 1)) * 2); return `<div class="geant" aria-hidden="true"><div>${`<span>${t}</span>`.repeat(13)}</div></div>`; };
  const SCENE = '<div class="phares" aria-hidden="true"><i></i><i></i><i></i></div>'; // téléphone relié à une télé : des projecteurs autour du buzzer
  const BUZZER = t => `<span class="cap">${t}</span>`;
  const entry = b => {
    const me = mine(b); if (ctx.tv()) return '';
    if (b.kind === 'frise') return me ? '<div class="frise" data-frise></div><button class="go wide" data-do="btlock" data-lock disabled>Valider</button>' : '<p class="aloud">Les joueurs rangent la chanson sur leur téléphone</p>';
    if (b.mode === 'write') return `<form id="bta" autocomplete="off"><label for="btq" class="sr">Titre ou artiste</label><div class="inline"><input type="text" id="btq" enterkeyhint="send" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="120" placeholder="Titre ou artiste"><button class="go">OK</button></div><p class="fb" data-fb role="status"></p></form>`;
    if (!master(b) && b.voice) return '<p class="aloud">Dis ta réponse à voix haute</p>';
    const bz = `<button class="buzz" data-do="btbuzz" aria-label="Buzzer">${BUZZER('<span data-buzz></span>')}</button>`;
    if (!master(b)) return bz;
    if (b.play && !b.voice) return bz + '<div data-master></div>';
    return '<div data-master></div>';
  };
  const panel = b => {
    const next = `<button class="go wide" data-do="btnext">${b.n === b.total - 1 ? 'Voir le podium' : 'Chanson suivante'}</button>`;
    if (b.play && b.voice) return `<div class="voice">${b.phase === 'reveal' ? '<p class="mute">Touche ce que chacun avait trouvé.</p>' + next : `<p class="mute">${b.phase === 'ready' ? 'La musique va partir.' : 'Quelqu’un a répondu ? Regardez ensemble.'}</p><button class="wide" data-do="btshow">Voir la réponse</button>`}</div>`;
    if (b.play) return b.phase !== 'reveal' ? '' : next;
    if (b.phase === 'buzz') { const p = b.players.find(x => x.id === b.buzz), t = b.players.some(x => x.t), a = b.players.some(x => x.a); return `<p class="who">${avatar(p.name, b.players.indexOf(p))}<b>${esc(p.name)} a la parole</b>${b.ans ? '<strong class="ans" data-ans></strong>' : ''}</p><div class="judge">${t ? '' : '<button data-do="btjudge" data-k="t">Titre</button>'}${a ? '' : '<button data-do="btjudge" data-k="a">Artiste</button>'}${t || a ? '' : '<button class="go" data-do="btjudge" data-k="ta">Les deux</button>'}<button data-do="btjudge" data-k="no">Raté</button></div>`; }
    if (b.voice && b.phase === 'play') return '<div class="voice"><p class="mute">Touche ce que chacun a trouvé.</p><button class="wide" data-do="btshow">Donner la réponse</button></div>';
    if (b.voice && b.phase === 'reveal') return `<div class="voice"><p class="mute">Une erreur ? Touche encore pour corriger.</p><button class="go wide" data-do="btnext">${b.n === b.total - 1 ? 'Voir le podium' : 'Chanson suivante'}</button></div>`;
    if (b.phase === 'reveal') return `<button class="go wide" data-do="btnext">${b.n === b.total - 1 ? 'Voir le podium' : 'Chanson suivante'}</button>`;
    return `<p class="mute">${b.phase === 'ready' ? 'La musique va partir.' : 'Attends un buzz, ou touche un joueur pour lui donner la parole.'}</p><button class="wide" data-do="btshow">Donner la réponse</button>`;
  };
  const board = b => {
    const tv = ctx.tv(), list = units(b).map((p, i) => ({ ...p, i })), l = ['reveal', 'end', 'round'].includes(b.phase) ? Blind.ranking(list) : [...list].sort((x, y) => (y.score - y.gain) - (x.score - x.gain));
    const crew = (p, lead) => (b.teams ? `<span class="crew">${p.crew.map(id => b.players.find(q => q.id === id)).filter(Boolean).map(q => { const n = q.id === S().me.id ? 'Toi' : esc(q.name); return lead && (sees(b) || q.local) && b.phase === 'play' && !q.out ? `<button data-do="btgive" data-id="${esc(q.id)}">${n}</button>` : `<span>${n}</span>`; }).join('')}</span>` : '');
    // À voix haute, l'ordre ne bouge pas chez l'hôte : chaque joueur reste sous le même doigt.
    if (b.voice && master(b)) return list.map(p => { const pick = (x, n) => `<button class="pick2" data-do="btvoice" data-id="${esc(p.id)}" data-k="${x}" aria-pressed="${p[x]}" aria-label="${n} pour ${esc(p.name)}" ${b.phase === 'ready' || b.play && b.phase !== 'reveal' ? 'disabled' : ''}>${n}</button>`; return `<li data-p="${esc(p.id)}"><div class="who">${head(b, p, p.i)}<span class="nm">${called(b, p)}${crew(p)}</span></div>${pick('t', 'Titre')}${pick('a', 'Artiste')}<span class="sc">${num(p.score)}</span></li>`; }).join('');
    return l.map(p => {
      const lead = !b.teams && (sees(b) || master(b) && p.local && b.phase === 'play'), edit = (sees(b) || master(b) && b.phase === 'reveal') && b.phase !== 'round', tag = lead ? 'button' : 'div', act = lead ? (b.phase === 'play' && !p.out ? ` data-do="btgive" data-id="${esc(p.id)}"` : ' disabled') : '', on = b.teams ? p.crew.includes(b.buzz) : p.id === b.buzz, gm = b.mode === 'gm', put = b.pins?.[p.id];
      const tk = b.phase === 'round' ? '' : b.kind === 'frise' ? (p.ok || put?.ok && b.phase === 'play' ? `<span class="tk${p.ok ? ' ok' : ''}">${p.ok ? 'Bien rangée' : 'Validé'}</span>` : '') : `${gm && !p.t ? '' : `<span class="tk${p.t ? ' ok' : ''}">Titre</span>`}${gm && !p.a ? '' : `<span class="tk${p.a ? ' ok' : ''}">Artiste</span>`}`;
      return `<li data-p="${esc(p.id)}" class="${isMe(b, p) ? 'me' : ''}${on ? ' on' : ''}${p.out ? ' out' : ''}"><${tag} class="who"${act}>${head(b, p, p.i)}<span class="nm">${called(b, p)}${crew(p, master(b))}</span>${tk}</${tag}><span class="sc">${p.gain ? `<em${p.gain < 0 ? ' class="neg"' : ''}>${plus(p.gain)}</em>` : ''}${num(p.score)}</span>${edit && !tv ? `<span class="pm"><button data-do="btpt" data-id="${esc(p.id)}" data-v="-1" aria-label="Retirer un point à ${esc(p.name)}">−</button><button data-do="btpt" data-id="${esc(p.id)}" data-v="1" aria-label="Ajouter un point à ${esc(p.name)}">+</button></span>` : ''}</li>`;
    }).join('');
  };
  const side = b => (b.play && master(b) && !b.voice && ['ready', 'play'].includes(b.phase) && !b.over ? `<button data-do="btshow" ${b.phase === 'play' ? '' : 'disabled'}>Révéler</button>` : guest() || (b.mode === 'gm') ? '<span class="gap"></span>' : b.phase === 'reveal' ? `<button class="next" data-do="btnext" style="--ms:${pause}ms"><span>${b.n === b.total - 1 ? 'Résultat' : 'Suivante'}</span></button>` : b.phase === 'play' ? '<button data-do="btshow">Passer</button>' : '<button disabled>Passer</button>');
  const view = () => {
    const b = state(); if (!b) return '';
    if (b.phase === 'end') return end(b);
    if (b.phase === 'round') return opening(b);
    return `<div id="bt" class="${master(b) ? 'tv ' : ctx.tv() ? 'tv ecran ' : ''}${b.solo ? 'seul ' : ''}k-${b.kind} ${b.mode === 'gm' && !b.voice && !sees(b) ? 'live' : ''}"><div class="bar"><button data-do="${guest() ? 'quit' : 'btquit'}">${ctx.armed() === 'btquit' ? 'Sûr ?' : 'Quitter'}</button><div><b>Chanson <span data-n></span> sur ${b.rnd.n}</b><span class="mute">${b.rnd.of > 1 ? `Manche ${b.rnd.i + 1}, ${esc(b.rnd.name)}` : esc(b.name)}</span></div><div class="act" data-side></div></div><div class="trail" data-trail aria-hidden="true"></div>${sees(b) ? '<div class="prog"><i data-time></i></div>' : ''}
    ${b.mode === 'gm' && !b.voice ? SCENE : ''}<div class="round"><div class="bstage" data-stage>${WAVE}<div class="deck" data-deck></div><div class="info" data-info></div></div><div class="entry${b.play && master(b) && !b.voice ? ' even' : ''}">${entry(b)}</div>${b.mode === 'gm' && !b.voice && !sees(b) ? '<div class="floor" data-floor hidden></div>' : ''}</div><button class="go wide" data-do="btsound" data-blocked hidden>Lancer le son</button><ul class="board" data-board></ul>${b.solo ? '<div class="crate" data-crate></div>' : Fx.dock()}</div>`;
  };
  // Début de manche : son nom en grand, sa règle, et le classement à ce moment de la soirée.
  const RULES = { classic: b => (b.x2 ? 'La dernière ligne droite. Tous les points comptent double.' : b.secs === 10 ? 'Dix secondes de musique, pas une de plus.' : 'Trouve le titre et l’artiste.'), flash: () => 'Une seconde de musique, puis trois, six et douze. Le titre vaut 4 points, puis 3, 2 et 1.', frise: () => 'Range chaque chanson à sa place dans le temps. Deux points si elle est bien rangée, à un an près.' };
  const opening = b => `<div id="bt" class="manche${ctx.tv() || master(b) ? ' tv' : ''}${ctx.tv() ? ' ecran' : ''}"><div class="bar"><button data-do="${guest() ? 'quit' : 'btquit'}">${ctx.armed() === 'btquit' ? 'Sûr ?' : 'Quitter'}</button><div><b>Manche ${b.rnd.i + 1} sur ${b.rnd.of}</b><span class="mute">${esc(b.name)}</span></div><span class="gap"></span></div>
    <div class="affiche"><div class="pas" aria-hidden="true">${Array.from({ length: b.rnd.of }, (_, i) => `<i class="${i < b.rnd.i ? 'fait' : i === b.rnd.i ? 'la' : ''}"></i>`).join('')}</div><h1>${esc(b.rnd.name)}</h1><p>${RULES[b.kind](b)}</p><p class="mute">${b.rnd.n} chanson${b.rnd.n > 1 ? 's' : ''}</p></div>
    ${b.n && !b.solo ? `<ul class="board">${board(b)}</ul>` : ''}<div class="lance">${guest() ? `<p class="aloud">${esc(chief(b))} lance la manche</p>` : '<button class="go wide" data-do="btround">Lancer la manche</button>'}</div></div>`;
  // Seul : le bac à disques, les pochettes déjà passées, la dernière devant. Les ratées restent pâles.
  const crate = () => { const h = S().bt.hist, l = h.map((x, i) => [BYID.get(x.id), S().bt.trail?.[i] ?? 2, i]).filter(x => x[0]).reverse(); return l.length ? `<h2>Ton bac à disques</h2><ul>${l.slice(0, 15).map(([x, g, i]) => `<li class="g${g}${i === h.length - 1 ? ' new' : ''}">${Covers.mini(x)}</li>`).join('')}</ul>` : ''; };
  // Fil de la partie, un segment par chanson. Chez un invité, il se remplit au fil des résultats reçus.
  const thread = b => {
    let l = b.trail; if (!l) { if (trail.uid !== b.uid) trail = { uid: b.uid, l: [] }; const me = b.mode === 'write' ? [mine(b)].filter(Boolean) : b.players; if (b.phase === 'reveal') trail.l[b.n] = me.length ? +me.some(p => p.t) + +me.some(p => p.a) : null; l = trail.l; } // à l'oral, on suit ce que le groupe a trouvé, comme chez l'hôte
    return Array.from({ length: b.total }, (_, i) => `<i class="${l[i] === undefined || l[i] === null ? i < b.n ? 'g' : i === b.n ? 'at' : '' : 'g' + l[i] + (i === b.n ? ' new' : '')}"></i>`).join('');
  };
  const chief = b => b.players.find(p => p.id === (guest() ? live().host : S().me.id))?.name || 'Le maître du jeu';
  const EYE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
  const put = (sel, html) => { const e = document.querySelector(sel); if (e && e._h !== html) { e._h = html; e.innerHTML = html; } };
  // Le buzzer seul, pour répondre dans la même image que l'appui. Vert : c'est à moi. Rouge : quelqu'un d'autre parle.
  const paint = b => {
    const bz = document.querySelector('.buzz'); if (!b || !bz && !ctx.tv()) return; const me = mine(b), my = S().me.id;
    const who = b.phase === 'buzz' ? b.buzz : b.phase !== 'play' ? '' : first?.ok ? first.id : buzz ? my : first?.id || '', sure = b.phase === 'buzz' || first?.ok;
    const t = who === my ? 'Buzzé' : who ? 'Trop tard' : b.phase === 'play' ? (me?.out ? (master(b) && b.peek ? 'Vu' : 'Raté') : 'Buzz') : b.phase === 'reveal' ? 'Fini' : 'Prêt\u00a0?';
    if (bz) bz.disabled = b.phase !== 'play' || !!me?.out || !!who; bz?.classList.toggle('mine', who === my); put('[data-buzz]', t);
    // L'écran de parole. Rouge dès qu'un autre buzze ; vert dès que l'hôte confirme, le petit buzzer étant déjà passé au vert.
    const f = document.querySelector('[data-floor]'); if (!f) return; const on = !!who && (sure || who !== my), said = b.phase === 'buzz';
    if (on) {
      const mineNow = who === my, word = mineNow ? 'À\u00a0toi\u00a0!' : b.players.find(p => p.id === who)?.name || '';
      put('[data-floor]', `${AFFICHE(word)}<div class="pancarte"><div role="status"><p class="big" style="--n:${Math.max(6, word.length)}">${esc(word)}</p>${mineNow ? '' : `<p class="has">a la parole${b.teams ? ' pour ' + Blind.TEAMS[b.players.find(p => p.id === who)?.team || 0].replace('L', 'l') : ''}</p>`}</div>${said && b.ans ? '<strong class="ans" data-ans></strong>' : ''}${master(b) && said ? '' : `<p class="say">${mineNow ? (half(b) ? `Dis ${half(b).left} à voix haute` : 'Dis ta réponse à voix haute') : master(b) || ctx.tv() ? 'Écoute sa réponse' : 'Ton buzzer est bloqué'}</p>`}</div>${master(b) && said ? `<div class="poste"><div class="check"><button class="flip" data-do="btpeek" aria-label="Retourner la pochette pour vérifier la réponse"><span class="face tiles">${Covers.tiles(secret(b))}</span><span class="face back" data-back></span></button><div data-told></div></div>` : ''}<p class="seen" data-seen role="status"></p>${master(b) && said ? `<div class="judge${half(b) ? ' reste' : ''}">${b.players.some(p => p.t) ? '' : `<button${half(b) ? ' class="best"' : ''} data-do="btjudge" data-k="t">Le titre</button>`}${b.players.some(p => p.a) ? '' : `<button${half(b) ? ' class="best"' : ''} data-do="btjudge" data-k="a">L’artiste</button>`}${half(b) ? '' : '<button class="best" data-do="btjudge" data-k="ta">Les deux</button>'}<button data-do="btjudge" data-k="no">Raté` + (b.pen ? ` <small>${MINUS}${b.pen}</small>` : '') + '</button></div></div>' : ''}`);
      const x = secret(b), flip = f.querySelector('.flip'), peeked = master(b) && b.peek;
      put('[data-back]', peeked ? Covers.real(x) : ''); put('[data-told]', peeked ? `<b>${esc(x[0])}</b><span>${esc(x[1])}</span>` : `<b>Touche la pochette</b><span>${mineNow ? 'une fois ta réponse donnée. ' : 'pour vérifier. '}Les autres le verront.</span>`);
      if (flip) { flip.classList.toggle('turned', peeked); flip.disabled = peeked; }
      put('[data-seen]', b.peek && !master(b) ? `${EYE}${esc(chief(b))} a retourné la pochette` : '');
      f.className = 'floor ' + (mineNow ? 'yes' : 'no') + (master(b) ? ' chief' : '');
    }
    else put('[data-floor]', ''); // vidé : son compte à rebours ne doit plus sonner
    if (f.hidden === on) f.hidden = !on;
    // Musique en plein écran tant que personne n'a buzzé ; les scores viennent avec le buzz, puis avec la réponse. L'hôte garde la liste s'il doit y toucher un joueur sans téléphone.
    const c = document.querySelector('#bt').classList; c.toggle('yes', on && who === my); c.toggle('no', on && who !== my);
    c.toggle('quiet', !on && (b.phase !== 'reveal' || manette(b) && !master(b)) && !(master(b) && b.players.some(p => p.local)));
  };
  const patch = () => {
    const b = state(); if (!b || !document.querySelector('#bt') || b.phase === 'end' || b.phase === 'round' || document.querySelector('#bt.manche')) return;
    { const c = document.querySelector('#bt').classList, p = manette(b); c.toggle('manette', p); c.toggle('chef', p && master(b)); if (master(b)) c.toggle('tv', !p); }
    put('[data-n]', String(b.rnd.at + 1)); put('[data-side]', side(b)); put('[data-trail]', thread(b)); if (b.solo) put('[data-crate]', crate()); scene(b); Fx.reorder('.board li', () => put('[data-board]', board(b))); put('[data-master]', panel(b)); document.querySelector('.entry').dataset.ph = b.phase;
    const me = mine(b); paint(b);
    if (b.kind === 'frise') { const f = document.querySelector('[data-frise]'); if (f) { put('[data-frise]', strand(b)); f.dataset.ph = b.phase; const k = b.n + b.phase + (f.querySelector('[aria-pressed=true]')?.dataset.s ?? ''), e = f.querySelector('[aria-pressed=true],.neuf,.rate'); if (f.dataset.at !== k) { f.dataset.at = k; const c = e || f.lastElementChild; if (c) f.scrollTo({ left: c.offsetLeft - f.clientWidth / 2 + c.offsetWidth / 2, behavior: Fx.calm() || !e ? 'auto' : 'smooth' }); } }
      const v = document.querySelector('[data-lock]'), u = ours(b), got = b.pins?.[u?.id] || {}, mv = pin && pin.n > (me?.pin || 0) ? pin : got; if (v) { v.hidden = b.phase !== 'play'; v.disabled = mv.ok || !(mv.s >= 0); const t = mv.ok ? 'Validé' : mv.s >= 0 ? 'Valider' : 'Choisis une place'; if (v.textContent !== t) v.textContent = t; } }
    const fb = !(b.mode === 'write') ? '' : b.phase === 'play' ? ((ours(b) || {}).t && ours(b).a || me?.t && me?.a ? 'Les deux, bravo ! On attend la suite.' : near) : ''; put('[data-fb]', fb);
    const q = document.getElementById('btq'); if (q) { const p = b.phase === 'play' ? (me?.t && !me?.a ? 'Et l’artiste ?' : me?.a && !me?.t ? 'Et le titre ?' : 'Titre ou artiste') : 'Prochaine chanson…'; if (q.placeholder !== p) q.placeholder = p; if (b.phase === 'reveal' && q.value) q.value = ''; }
    // Sur ordinateur, on peut taper dès que la musique part. Pas au téléphone : le clavier cacherait l'affiche.
    if (q && b.phase === 'play' && focused !== cur) { focused = cur; if (matchMedia('(pointer:fine)').matches && document.activeElement === document.body) q.focus({ preventScroll: true }); }
    const s = document.querySelector('[data-blocked]'); if (s) { s.hidden = !blocked; s.textContent = lost ? 'Extrait introuvable. Vérifie ton réseau et réessaie' : 'Lancer le son'; }
    tick();
    const won = ours(b)?.gain || 0, at = b.uid + ':' + b.n + b.phase + (b.play && won > 0 ? '+' : ''); if (b.phase === 'reveal' && moved !== at && moved && won > 0) Fx.send(document.querySelector('.gain'), document.querySelector('.board .me .sc') || document.querySelector('.board .sc'), '+' + won); moved = at;
  };
  let moved = '';
  const scene = b => {
    const box = document.querySelector('[data-stage]'), s = secret(b) || ['', ''], open = b.phase === 'reveal' || sees(b), key = b.uid + ':' + b.n, d = box.querySelector('[data-deck]');
    if (d.dataset.key !== key) {
      d.dataset.key = key; const out = d.querySelector('[data-poster]');
      if (!out) d.innerHTML = deck(b, s);
      else { // chanson suivante : l'ancienne pochette s'en va, une nouvelle affiche se compose dessous
        out.removeAttribute('data-poster'); out.querySelector('[data-sleeve]').removeAttribute('data-sleeve'); out.classList.add('gone'); out.insertAdjacentHTML('beforebegin', poster(b, s));
        if (Fx.calm()) out.remove(); else out.animate([{ transform: 'translateX(-8%) scale(.86)', opacity: 1 }, { transform: 'translateX(-90%) rotate(-10deg) scale(.86)', opacity: 0 }], { duration: 360, easing: 'cubic-bezier(.32,.72,0,1)', fill: 'forwards' }).finished.catch(() => {}).then(() => out.remove());
      }
    }
    // Pendant un buzz : vert chez celui qui parle, rouge chez les autres. L'arbitre voit la couleur du joueur.
    const p = b.phase === 'buzz' ? b.players.findIndex(x => x.id === b.buzz) : -1, g = p < 0 ? Covers.ground(s) : sees(b) ? `--g:${Fx.TINT[p % Fx.TINT.length]};--t:#18191b` : b.buzz === S().me.id ? '--g:var(--yes);--t:#fff' : '--g:var(--no);--t:#fff'; if (box.dataset.g !== g) { box.dataset.g = g; document.documentElement.style.setProperty('--song', g.match(/--g:([^;]+)/)[1]); }
    const root = document.querySelector('#bt'); if (b.phase === 'reveal' && !root.classList.contains('shown')) { const o = root.getBoundingClientRect(), r = d.offsetParent ? d.getBoundingClientRect() : o; root.style.setProperty('--px', (r.left - o.left + r.width / 2).toFixed(0) + 'px'); root.style.setProperty('--py', (r.top - o.top + r.height / 2).toFixed(0) + 'px'); }
    root.classList.toggle('shown', b.phase === 'reveal'); box.className = `bstage is-${b.phase}${open ? ' open' : ''}${b.over ? ' over' : ''}`; put('[data-sleeve]', open ? Covers.real(s) : ''); { const i = ctx.tv() && open && box.querySelector('[data-sleeve] img')?.src; if (i) root.style.setProperty('--img', `url("${i}")`); } put('[data-info]', stage(b, s));
  };
  const tick = () => {
    if (!document.querySelector('#bt')) return; const el = document.querySelector('[data-time]'), ring = document.querySelector('[data-ring]'), b = guest() ? live()?.bt : S().bt; if (!b) return;
    if (b.phase === 'round') return; let left = b.phase === 'buzz' ? held : Math.max(0, due - now()), all = b.secs * 1000;
    // Intro éclair : le chrono est celui de l'étape en cours.
    if (b.kind === 'flash' && ['play', 'buzz'].includes(b.phase) && !b.over) { const el = gone(b), f = Blind.flash(el); left = Math.max(0, f.end - el); all = f.end - f.at; document.querySelectorAll('[data-steps] li').forEach((e, i) => { e.className = i < f.i ? 'fait' : i === f.i ? 'la' : ''; }); const more = document.querySelector('[data-do=btmore]'); if (more) more.hidden = f.i > 2; }
    const part = b.phase === 'ready' ? 1 : b.phase === 'reveal' ? 0 : left / all, hot = b.phase === 'play' && !b.over && left < Math.min(5000, all / 3);
    if (el) { el.style.transform = `scaleX(${part.toFixed(4)})`; el.classList.toggle('hot', hot); }
    if (ring) ring.style.strokeDashoffset = (RING * (1 - part)).toFixed(1);
    document.querySelector('.bstage')?.classList.toggle('hot', hot);
    const c = document.querySelector('[data-count]'); if (c) { const v = b.phase === 'reveal' ? '' : b.over ? '?' : String(Math.max(1, Math.ceil(left / 1000))); if (c.textContent !== v) { c.textContent = v; c.style.setProperty('--q', b.phase === 'play' && !b.over && v ? Math.min(5, +v) : 5); if (v && (b.phase === 'ready' || b.phase === 'play' && +v < 4)) Fx.sfx('tick'); } }
    document.querySelectorAll('[data-ans]').forEach(e => { const s = Math.ceil((due - now()) / 1000), v = s > 0 ? String(s) : 'Temps écoulé'; if (e.textContent !== v) { e.textContent = v; e.classList.toggle('over', s <= 0); Fx.sfx('tick'); } });
    if (b.phase !== 'play' || b.over) return; dance(hot);
    // Indice : à partir de la moitié du temps, treize carreaux sur seize s'en vont un par un et laissent voir la pochette floue.
    const box = b.clue && document.querySelector('[data-poster]'), n = box ? Math.floor((1 - left / (all / 2)) * 13.99) : 0;
    if (n > 0 && box.dataset.off !== String(n)) { box.dataset.off = n; box.classList.add('hint'); box.querySelectorAll('.tiles i').forEach(e => e.classList.toggle('off', +e.dataset.o < n)); }
  };

  const end = b => {
    const sum = (q, k) => (b.teams ? q.crew.reduce((n, id) => n + (b.players.find(p => p.id === id)?.[k] || 0), 0) : q[k] || 0), l = Blind.ranking(units(b).map((p, i) => ({ ...p, i, titles: sum(p, 'titles'), artists: sum(p, 'artists'), dates: sum(p, 'dates') }))), solos = Blind.ranking(b.players.map((p, i) => ({ ...p, i }))), w = l.filter(p => p.rank === 1), me = ours(b), conf = !b.solo && w[0].score > 0 || b.record || b.pct >= 50 || b.daily && me.titles + me.artists >= 10 ? Fx.confetti() : '';
    const max = (k, min = 1) => { const m = Math.max(...solos.map(p => p[k])); return m >= min ? [m, solos.filter(p => p[k] === m)] : null; }, names = x => x.map(p => (p.id === S().me.id ? 'Toi' : esc(p.name))).join(' et ');
    const some = (n, t, e = '') => (n ? [`${n} ${t}${n > 1 ? 's' : ''}${e}`] : []), tally = p => [...some(p.titles, 'titre'), ...some(p.artists, 'artiste'), ...(p.dates ? [`${p.dates} bien rangée${p.dates > 1 ? 's' : ''}`] : [])].join(', ') || 'Rien trouvé';
    const award = (t, r, d) => (r && r[1].length < 3 ? `<li><span class="faces">${r[1].map(p => avatar(p.name, p.i)).join('')}</span><div><b>${t} : ${names(r[1])}</b><br><span class="mute">${d(r[0])}</span></div></li>` : '');
    const awards = solos.length < 2 ? '' : award(b.voice ? 'Le plus en forme' : b.base === 'gm' ? 'Le roi du buzzer' : 'Le plus rapide', max('fast'), n => (b.voice ? `${n} chanson${n > 1 ? 's' : ''} trouvée${n > 1 ? 's' : ''}` : b.base === 'gm' ? `${n} bonne${n > 1 ? 's' : ''} réponse${n > 1 ? 's' : ''}` : `${n} fois premier à tout trouver`)) + award('L’oreille des titres', max('titles', 2), n => `${n} titres trouvés`) + award('L’ami des artistes', max('artists', 2), n => `${n} artistes trouvés`) + award('La machine à remonter le temps', max('dates', 2), n => `${n} chansons bien rangées`) + award('La plus belle série', max('best', 2), n => `${n} ${b.base === 'gm' ? 'bonnes réponses' : 'chansons complètes'} de suite`);
    const none = b.hist.filter(h => !h.t.length && !h.a.length).length, pod = [l[1], l[0], l[2]];
    const final = 'bt' + b.uid; const show = l.length > 1 && !b.solo && w[0].score > 0; // podium à suspense
    if (sung !== final) { sung = final; if (show && !Fx.calm()) [[500, 'tick'], [1300, 'tick'], [2500, 'win']].forEach(([t, s]) => setTimeout(() => { if (state()?.uid !== b.uid) return; if (s === 'win') { if (!manette(b)) Fx.hymne(); } else Fx.sfx(s); if (s === 'win' && isMe(b, w[0])) navigator.vibrate?.([40, 60, 40, 60, 140]); /* le téléphone du vainqueur vibre */ }, t)); else if (show) { if (!manette(b)) Fx.hymne(); } else Fx.sfx('win'); }
    if (!window.claude) Fx.prepare(final, () => ({ bg: '#18191b', fg: '#fff', drawn: !!b.daily, dare: 'Tu fais mieux ?', /* défi : jamais les vraies pochettes, elles donneraient les réponses */ covers: b.daily ? TOPS.flatMap(t => t.songs.slice(0, 1)) : b.hist.map(h => BYID.get(h.id)).filter(Boolean).slice(0, 10), top: b.daily ? 'Défi du ' + frDay(b.daily) : b.name, url: ctx.site(), ...(b.solo ? { big: 170, title: b.daily ? `${me.titles + me.artists} sur 20` : `${b.pct} %`, sub: `${tally(me)}, sur ${b.total} chansons`, grid: b.hist.length <= 20 ? b.hist.map(h => String(+!!h.t.length + +!!h.a.length)) : null } : { title: w.length > 1 ? 'Égalité\u00a0!' : `${w[0].name} gagne${b.teams ? 'nt' : ''}\u00a0!`, podium: l.slice(0, 3).map(p => (b.teams ? { ...p, name: p.name.slice(4), i: p.team } : p)) }) }));
    const pic = window.claude ? `<button data-do="btcopy">${copied || 'Copier le résultat'}</button>` : '<button data-do="image">Partager en image</button>';
    const top = b.daily ? `<p><b>Défi du ${frDay(b.daily)}</b></p><div class="pct"><span data-up="${me.titles + me.artists}">${me.titles + me.artists}</span><small> sur 20</small></div>${squares(b.grid)}<h1>${me.titles + me.artists >= 16 ? 'Oreille en or' : me.titles + me.artists >= 10 ? 'Bien joué' : 'À demain'}</h1><p>${days(S().daily?.streak || 1)}. Envoie ton score, tes amis ont les mêmes chansons.</p>` : b.solo ? `<p><b>${esc(b.name)}</b></p><div class="pct"><span data-up="${b.pct}">${b.pct}</span> %</div><h1>${b.record ? 'Nouveau record' : b.pct >= 80 ? 'Oreille en or' : b.pct >= 50 ? 'Bien joué' : 'À retenter'}</h1><p>${tally(me)}, sur ${b.total} chansons. ${me.score} points${!b.record && b.best ? `. Ton record ici : ${b.best} %` : ''}</p>${b.hist.length <= 30 ? squares(b.hist.map(h => String(+!!h.t.length + +!!h.a.length))) : ''}`
      : `<p><b>${esc(b.name)}</b></p><h1>${w[0].score <= 0 ? 'Personne ne gagne' : w.length > 1 ? 'Égalité !' : isMe(b, w[0]) ? (b.teams ? 'Vous gagnez !' : 'Tu gagnes !') : `${esc(w[0].name)} gagne${b.teams ? 'nt' : ''} !`}</h1><p>${w[0].score <= 0 ? 'Aucun point marqué, une revanche s’impose.' : `${w.length > 1 ? w.map(p => called(b, p)).join(' et ') + ' terminent à ' : 'Avec '}${w[0].score} point${w[0].score > 1 ? 's' : ''}`}</p><div class="podium">${pod.map((p, k) => (p ? `<div class="p${p.rank}" style="--o:${[1, 2, 0][k]}">${p.rank === 1 && p.score > 0 ? `<div class="tete">${head(b, p, p.i)}${Fx.crown}</div>` : head(b, p, p.i)}<b>${called(b, p)}</b><span>${p.rank}</span></div>` : '')).join('')}${w[0].score > 0 ? Fx.salve() : ''}</div>`;
    return `<header class="champ bend${show ? ' show' : ''}">${conf}${show ? '<p class="drum" aria-hidden="true">Et la victoire revient à</p>' : ''}${top}<div class="btns">${b.daily ? `<button class="go" data-do="btday">${copied || 'Partager mon score'}</button>` : guest() ? '' : `${b.lucky ? '<button class="go" data-do="surprise">Autre surprise</button>' : '<button class="go" data-do="btagain">Rejouer</button>'}<button data-do="btother">Autre thème</button>${b.lucky ? '' : '<button data-do="btrules">Changer les règles</button>'}`}${ctx.tv() ? '' : pic}</div>${b.solo ? '' : Fx.dock()}</header>
    <div class="wrap">${b.solo ? '' : `<section><h2>Classement</h2><ol class="rank">${l.map(p => `<li><i>${p.rank}</i>${head(b, p, p.i)}<div><b>${called(b, p)}</b><span class="mute">${b.teams ? p.crew.map(id => esc(b.players.find(q => q.id === id)?.name || '')).join(', ') + '. ' : ''}${tally(p)}</span></div><strong>${num(p.score)}</strong></li>`).join('')}</ol></section>`}
    ${b.solo ? ages(b) : ''}${awards ? `<section><h2>Le palmarès</h2><ul class="rows">${awards}</ul></section>` : ''}
    <section><h2>Les chansons</h2>${none ? `<p class="mute" style="margin-bottom:8px">${none} chanson${none > 1 ? 's' : ''} que ${b.solo ? 'tu n’as pas' : 'personne n’a'} trouvée${none > 1 ? 's' : ''}.</p>` : ''}<ul class="rows">${b.hist.map(h => { const s = BYID.get(h.id); if (!s) return ''; const both = h.t.filter(n => h.a.includes(n)), half = [...h.t, ...h.a].filter(n => !both.includes(n)); return `<li>${window.claude ? Covers.mini(s) : ctx.heardCover(s)}<div><b>${esc(s[0])}</b><br><span class="mute">${esc(s[1])}${yearOf(s) ? ', ' + yearOf(s) : ''}</span><br><span class="mute">${b.solo ? `<i class="dot g${both.length ? 2 : half.length ? 1 : 0}"></i>` + (both.length ? (h.k === 'frise' ? 'Bien rangée' : 'Trouvée') : half.length ? 'Trouvée à moitié' : 'Ratée') : both.length ? (h.k === 'frise' ? 'Bien rangée par ' : 'Trouvée par ') + both.map(esc).join(', ') : half.length ? 'À moitié par ' + [...new Set(half)].map(esc).join(', ') : 'Personne'}</span></div></li>`; }).join('')}</ul></section>
    <div class="btns">${guest() ? '<button data-do="quit">Quitter la partie</button>' : b.solo ? '<button data-do="btquit">Accueil</button>' : '<button data-do="change">Changer de jeu</button><button data-do="btquit">Fermer le salon</button>'}</div></div>`;
  };
  // Seul : ce que tu connais le mieux, décennie par décennie.
  const ages = b => {
    const by = {}; b.hist.forEach(h => { const y = yearOf(BYID.get(h.id) || ['', '']), e = y && (by[Math.floor(y / 10) * 10] ||= [0, 0]); if (e) { e[0] += +!!h.t.length + +!!h.a.length; e[1] += 2; } });
    const l = Object.entries(by).sort((x, y) => x[0] - y[0]); if (l.length < 2) return '';
    return `<section><h2>Tes époques</h2><ul class="match era">${l.map(([d, [a, n]]) => { const v = Math.round(a / n * 100); return `<li><div><b>Années ${d < 2000 ? d % 100 : d}</b><i style="--v:${v}%"></i></div><strong>${v} %</strong></li>`; }).join('')}</ul></section>`;
  };
  const frDay = d => d.split('-').reverse().slice(0, 2).join('/');

  const say = q => {
    const b = state(); if (!q.trim() || b?.phase !== 'play') return;
    const s = secret(b), c = Blind.check(q, s), me = mine(b); tries.push({ q: q.slice(0, 120), ms: spent() });
    near = c.t || c.a ? '' : c.near ? 'Presque ! Vérifie l’écriture.' : 'Non, essaie encore.';
    Fx.sfx(c.t || c.a ? 'good' : 'bad'); if (!c.t && !c.a && !Fx.calm()) document.querySelector('#bta .inline')?.animate([0, -7, 6, -4, 2, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 280, easing: 'ease-out' });
    if (me) { if (c.t) me.t = true; if (c.a) me.a = true; }
    if (guest()) { patch(); hello(); } else { answers(S().me.id, tries, TAB); patch(); }
  };
  // Ma place dans la frise s'affiche tout de suite ; l'hôte la confirme ensuite.
  const place1 = (b, s, ok) => { pins = Math.max(pins, mine(b)?.pin || 0) + 1; pin = { s, ok, n: pins }; if (guest()) { patch(); hello(); } else { pinned(S().me.id, pin); patch(); } };
  const acts = {
    btdaily: () => { const d = today(); if (S().daily?.day === d) return; unlock(); /* depuis l'accueil, c'est le seul appui avant la musique */ if (S().room) ctx.closeRoom(); begin(d); },
    btday: async () => {
      const d = S().daily, t = `Défi du jour ${frDay(d.day)} : ${d.score} sur 20\n${d.grid.map(x => ['⬛', '🟨', '🟧'][x]).join('')}\nTu fais mieux ?`, url = 'https://' + ctx.site() + '/';
      try { if (navigator.share) return await navigator.share({ text: t, url }); await navigator.clipboard.writeText(t + '\n' + url); copied = 'Copié'; } catch (e) { if (e?.name === 'AbortError') return; copied = 'Copie refusée'; }
      render();
    },
    mode: b => { S().tab = b.dataset.v; copied = ''; save(); render(); },
    bttheme: b => { const k = b.dataset.k, t = set().themes; change({ themes: t.includes(k) ? t.filter(x => x !== k) : [...t, k] }); b.setAttribute('aria-pressed', !t.includes(k)); refresh(); },
    btall: b => { const ks = keys(b.dataset.z), t = set().themes, all = ks.every(k => t.includes(k)); change({ themes: all ? t.filter(k => !ks.includes(k)) : [...new Set([...t, ...ks])] }); refresh(); },
    btsolo: () => { if (S().room) ctx.closeRoom(); go('btset'); },
    btroom: () => { ctx.openRoom('blind'); go('btset'); tell(); },
    btcut: b => { change({ locals: set().locals.filter((_, i) => i !== +b.dataset.i) }); render(); },
    btround: () => { if (S().bt?.phase === 'round') { unlock(); phase('ready', READY); } },
    btput: b => { const p = state(), s = +b.dataset.s; if (p?.kind !== 'frise' || p.phase !== 'play') return; place1(p, s, false); Fx.sfx('notch'); },
    btlock: () => { const p = state(), u = ours(p), me = mine(p), s = pin && pin.n > (me?.pin || 0) ? pin.s : p.pins?.[u?.id]?.s; if (p?.phase === 'play' && s >= 0) { place1(p, s, true); Fx.sfx('good'); } },
    // Seul, intro éclair : passer tout de suite à l'étape suivante.
    btmore: () => { const b = S().bt; if (b?.kind !== 'flash' || b.phase !== 'play' || !due) return; const el = gone(b), f = Blind.flash(el), skip = f.end - el; if (f.i > 2) return; due -= skip; if (from) from -= skip; clearTimeout(cut); flashes({ ...b, id: song(b)[2] }); patch(); },
    btteam: b => { const t = +b.dataset.v; if (guest()) { S().side = t; save(); return hello(); } (S().teamOf ||= {})[S().me.id] = t; save(); render(); tell(); },
    btmove: b => { const n = set().teams, id = b.dataset.id, t = spots(n); S().teamOf = { ...t, [id]: (t[id] + 1) % n }; save(); render(); tell(); },
    btbzz: b => { const k = +b.dataset.k; S().me.bz = k; save(); document.querySelectorAll('[data-do=btbzz]').forEach(e => e.setAttribute('aria-pressed', +e.dataset.k === k)); Fx.sfx('bz' + k); if (guest()) hello(); },
    btmix: () => { const n = set().teams, l = Engine.shuffle(ctx.crowd().map(p => p.id)), k = Math.floor(Math.random() * n); S().teamOf = Object.fromEntries(l.map((id, i) => [id, (i + k) % n])); save(); render(); tell(); },
    btother: () => { S().bt = null; if (S().room) S().room.open = true; go('themes'); tell(); }, btrules: () => { S().bt = null; if (S().room) S().room.open = true; go('btset'); tell(); },
    btlist: async b => { const l = S().custom.find(x => x.id === b.dataset.id); if (!l || b.disabled) return; const e = b.querySelector('.cap span'); b.disabled = true; const n = await seek(l, (i, all) => { if (e) e.textContent = `Recherche des extraits, ${i} sur ${all}`; }); b.disabled = false; if (n < 4) { if (e) e.textContent = 'Pas assez d’extraits trouvés'; return; } change({ themes: [...set().themes.filter(k => k !== MINE(l.id)), MINE(l.id)] }); render(); },
    btbegin: () => {
      // Sans prénom, la télé et les autres ne sauraient pas qui mène la partie. On le demande une fois, sans bloquer.
      const i = document.getElementById('hname'); if (i && !i.value.trim() && !i.dataset.vu) { i.dataset.vu = 1; const f = i.closest('form'); i.placeholder = 'Écris ton prénom, puis Commencer'; f.scrollIntoView({ block: 'center', behavior: Fx.calm() ? 'auto' : 'smooth' }); return i.focus({ preventScroll: true }); }
      begin('');
    }, btnext: () => { if (S().bt?.phase === 'reveal' && now() - shownAt > 350) nextSong(); }, /* un double appui sur « Passer » ne saute pas la réponse */ btshow: () => { if (!early()) reveal(); },
    btbuzz: () => {
      const b = state(); if (b?.phase !== 'play' || b.mode !== 'gm' || buzz || first || mine(b)?.out) return;
      buzz = { s: b.seq, ms: spent(), at: now() }; paint(b); navigator.vibrate?.(40);
      if (!guest()) { press(S().me.id, buzz.ms, buzz.at); return patch(); }
      const me = buzz, send = () => { const p = state(); if (buzz === me && p?.phase === 'play' && !first?.ok) Room.send({ t: 'bz', k: p.uid + ':' + p.n, s: me.s, ms: me.ms, at: me.at }); };
      send(); setTimeout(send, 70); setTimeout(send, 220); /* un message perdu ne coûte plus trois secondes */ if (b.id) ring(S().me.id); hold(); hello(); patch();
    },
    btgive: b => floor(b.dataset.id), btjudge: b => { if (!early()) judge(b.dataset.k); }, btpeek: () => peek(), btvoice: b => { const li = b.closest('li'), up = b.getAttribute('aria-pressed') !== 'true', id = b.dataset.id; give(id, b.dataset.k); if (up) { const now = document.querySelector(`.board li[data-p="${CSS.escape(id)}"]`) || li; Fx.send(now.querySelector(`[data-k=${b.dataset.k}]`), now.querySelector('.sc'), '+' + times(S().bt || {}) * Blind.worth(b.dataset.k, S().bt?.kind, S().bt?.round[id]?.st)); } },
    btpt: b => { const p = S().bt.players[b.dataset.id]; if (p) { p.score += +b.dataset.v; save(); patch(); tell(); } },
    btsound: () => { if (lost) { cur = ''; sync(state()); return patch(); } blocked = false; start(); patch(); },
    btquit: () => { const b = S().bt; if (b && b.phase !== 'end' && (b.hist.length || people.size && S().room) && !ctx.arm('btquit')) return; if (b?.daily && b.phase !== 'end' && b.hist.length) noteDaily(b); if (S().room) ctx.closeRoom(); S().bt = null; go('home'); },
    btagain: () => { if (!set().themes.length) return acts.btother(); S().bt = null; begin(''); },
    btcopy: async () => { const b = state(), l = Blind.ranking(b.players); try { await navigator.clipboard.writeText(b.solo ? `Blind test « ${b.name} » : ${b.pct} % de bonnes réponses` : `Blind test « ${b.name} »\n${l.map(p => `${p.rank}. ${p.name} : ${p.score}`).join('\n')}`); copied = 'Copié'; } catch { copied = 'Copie refusée'; } render(); }
  };
  // Le buzz part quand le doigt touche, pas quand il se relève. Le clic qui suit ne compte pas une seconde fois.
  document.addEventListener('pointerdown', e => { const z = e.target.closest?.('.buzz'); if (z && !z.disabled && e.button === 0) acts.btbuzz(); }, true);
  const refresh = () => { const t = set().themes; document.querySelectorAll('.theme').forEach(e => e.setAttribute('aria-pressed', t.includes(e.dataset.k || MINE(e.dataset.id)))); document.querySelectorAll('[data-do=btall]').forEach(e => { e.textContent = keys(e.dataset.z).every(k => t.includes(k)) ? 'Tout enlever' : 'Tout choisir'; }); BR.marks(on); ctx.fillBar('[data-pickbar]', bar()); };
  const onchange = e => { const k = { btpen: 'pen', btbz: 'bz', btlock: 'lock', btsum: 'tsum', btfin: 'fin', btclip: 'clip', btfx: 'fx', btgame: 'game', btteams: 'teams', btrn: 'rn', btmode: 'mode', btn: 'n', btlvl: 'lvl', btsecs: 'secs', btclue: 'clue', btplay: 'play', btsound: 'sound', btans: 'ans' }[e.target.name]; if (!k) return false; const v = e.target.value, f = e.target.closest('.fold'); if (k === 'teams') S().teamOf = {}; if (f) folds.add(f.dataset.fold); /* le navigateur annonce l'ouverture d'un volet un peu après */ change({ [k]: ['clue', 'play', 'bz', 'lock'].includes(k) ? v === '1' : ['n', 'secs', 'ans', 'teams', 'rn', 'pen', 'fin', 'clip', 'fx'].includes(k) ? +v : v, ...(k === 'mode' && set().sound !== 'tv' ? { sound: v === 'write' ? 'all' : 'host' } : {}) }); render(); document.querySelector(`[name=${e.target.name}][value="${v}"]`)?.focus({ preventScroll: true }); tell(); return true; };
  const onsubmit = e => {
    if (e.target.id === 'bta') { const q = document.getElementById('btq'), v = q.value; q.value = ''; q.focus(); say(v); return true; }
    if (e.target.id === 'local') { const n = document.getElementById('lp').value.trim(); if (n) { change({ locals: [...set().locals, n].slice(0, 20) }); render(); document.getElementById('lp')?.focus(); } return true; }
    return false;
  };
  // Après un rechargement : on reprend au début de la chanson en cours, les scores sont gardés.
  const resume = () => { const b = S().bt; if (!b) return; if (b.phase === 'end') return; if (!b.plan) { S().bt = null; return void go('home'); } /* partie commencée avant la mise à jour du jeu */ gather(); if (b.phase === 'round') return void phase('round'); if (b.phase === 'reveal') { cur = ''; return void phase('reveal', b.mode === 'write' ? 4000 : 0); } if (b.mode === 'write') b.round = {}; else Object.values(b.round).forEach(r => { delete r.bz; }); /* maître du jeu : les points déjà donnés restent cochés */ b.buzz = null; b.over = false; cur = ''; phase('ready', READY); };
  // Partie surprise : dix chansons très connues d'un thème tiré au sort.
  const surprise = k => { if (S().room) ctx.closeRoom(); unlock(); begin('', k); };
  const shift = t => { S().teamOf = { ...(S().teamOf || {}), ...t }; };
  const buz = () => { const s = set(); return !solo() && s.mode === 'gm' && s.game !== 'frise' && s.bz; };
  return { buz, spots, take: k => change({ themes: [k] }), surprise, attrs, on, bar, all, lists, gather, sides, shift, teams: () => (set().teams && !solo() ? set().teams : 0), useTv: () => { if (set().sound !== 'tv') change({ sound: 'tv' }); const b = S().bt; if (b && !b.solo && b.phase !== 'end') { b.sound = b.out = 'tv'; save(); sync(pub()); } }, daily, setup, ready, view, waiting, patch, sync: () => sync(state()), hush, heard, buzzed, pub, unpack, receive, outbox, acts, onchange, onsubmit, resume, TOTAL, name: () => listName(set().themes) };
};
