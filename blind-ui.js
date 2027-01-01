// Écrans du blind test. L'hôte (ou le joueur seul) mène la partie ; les invités reçoivent un état public et envoient leurs réponses.
const BlindUI = ctx => {
  const { esc, avatar, text, people, guest, live, save, go, render, tell, hello } = ctx, S = ctx.S;
  const BR = ctx.BR, short = k => { const t = BR.OF.get(k); return t.g === 'fr' || t.g === 'w' ? `${t.g === 'fr' ? 'France' : 'Monde'} ${t.k.split(' ')[1]}` : t.g === 'y' ? t.name : t.full; };
  const DECADES = Object.fromEntries(THEMES.filter(t => t.g === 'fr' || t.g === 'w').map(t => [t.k, LIBRARY[t.k]])), ALL = Object.keys(DECADES), keys = g => ALL.filter(k => k.startsWith(g + ' '));
  const TOTAL = SONGS.length, BYID = new Map(SONGS.map(s => [s[2], s]));
  const READY = 3200, SHOW = 9000;
  let due = 0, tries = [], cur = '', from = 0, buzz = null, near = '', sung = '', late = false, loaded = false, failed = false, blocked = false, lost = false, focused = '', seq = 0, grace = 0, held = 0, first = null, paused = false, copied = '', pause = 0, shownAt = 0, trail = { uid: '', l: [] }, slack = 0;
  const now = () => performance.now(), TAB = Room.uid(); // TAB : cette ouverture de page, pour repérer un rechargement
  const host = () => !!S().bt && !guest();
  const set = () => { const o = { mode: 'write', play: true, n: 20, secs: 30, clue: true, sound: 'all', ans: 5, lvl: 'mix', pen: 1, bz: true, teams: 0, lock: true, tsum: 'sum', fin: 3, clip: 0, fx: 2, v: 2, themes: [], locals: [], ...S().btSet }; if (S().btSet && !S().btSet.v) o.clip = 0; /* avant la version 2, la finale coupait les extraits à 5 s */ o.themes = o.themes.filter(k => LIBRARY[k]); return o; };
  const pool = (s = set()) => Blind.pool(LIBRARY, s.themes, s.lvl);
  const change = o => { S().btSet = { ...set(), ...o }; save(); };
  const solo = () => S().room?.role !== 'host';
  // Équipes : nom et couleur (numéro dans Fx.TINT). En salon, l'hôte tient la liste « qui est avec qui » dans S().room.tm.
  const CREW = ['Bleus', 'Jaunes', 'Roses', 'Verts'], HUE = [2, 1, 0, 3], MINUS = '\u2212', num = n => (n < 0 ? MINUS + -n : String(n)), plus = n => (n < 0 ? num(n) : '+' + n);
  const hue = (p, i) => (Number.isInteger(p.team) ? HUE[p.team] : i), face = (b, p) => avatar(p.name, hue(p, b.players.indexOf(p)));
  const crowd = s => [...(s.mode === 'write' || s.play ? [[S().me.id, S().me.name || 'Hôte']] : []), ...[...people].map(([id, p]) => [id, p.name]), ...(s.mode === 'write' ? [] : s.locals.map((n, i) => ['l' + i, n]))];
  const lobby = () => { const s = set(), l = crowd(s), R = S().room; if (s.teams) R.tm = { ...R.tm, ...Blind.sides(l.map(x => x[0]), s.teams, R.tm) }; return { buzz: s.mode === 'gm' && s.bz, n: s.teams, l: s.teams ? l.map(([id, n]) => [id, n, R.tm[id]]) : [] }; };
  // Un invité signale son bruit de buzz et l'équipe qu'il a touchée en dernier ; n change à chaque choix.
  let pick = null;
  const sign = () => ({ bz: S().me.bz ?? null, tm: pick });
  const signed = (id, m) => { const k = m?.tm, R = S().room; if (!k || !Number.isInteger(k.n) || !Number.isInteger(k.t) || k.t < 0 || k.t > 3 || R.tmn?.[id] === k.n) return false; (R.tmn ||= {})[id] = k.n; (R.tm ||= {})[id] = k.t; return true; };
  const listName = t => { const has = l => t.length === l.length && l.every(k => t.includes(k)); return !t.length ? '' : t.length === 1 ? BR.OF.get(t[0]).full : t.length === 2 ? t.map(short).join(' et ') : has(ALL) ? 'Toutes les époques' : has(keys('fr')) ? 'France, toutes les décennies' : has(keys('w')) ? 'Monde, toutes les décennies' : t.every(k => k.startsWith('y ')) ? `${t.length} années` : `${t.length} thèmes`; };

  // ---- Son : un seul lecteur, débloqué au premier appui (iPhone refuse sinon de lancer la musique tout seul) ----
  const snd = new Audio(), SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  let unlocked = false, wants = false, cut = ''; // cut : chanson dont l'extrait court est fini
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
  const plays = b => b.phase === 'reveal' || b.phase === 'play' && !b.over && cut !== cur;
  // Met le lecteur dans l'état demandé par la partie.
  const sync = b => {
    if (!b || b.phase === 'end') { if (wants) { snd.pause(); wants = false; } return; }
    const key = b.uid + ':' + b.n;
    if (key !== cur) {
      cur = key; slack = 8000; late = b.phase === 'play'; tries = []; buzz = first = null; paused = false; near = ''; from = 0; loaded = failed = blocked = lost = false; copied = '';
      if (wants) snd.pause(); wants = false; { const x = secret(b); if (x) Covers.warm([x]); } // pochette prête : elle s'affiche en même temps que chez l'hôte
      if (!b.id) { loaded = true; return; }
      Player.clip(b.id).then(u => { if (cur !== key) return; snd.src = u; snd.load(); loaded = true; const p = state(); if (p && plays(p)) { wants = true; start(); } }).catch(() => { if (cur !== key) return; failed = true; if (guest()) setTimeout(() => { if (cur === key) { cur = ''; sync(state()); } }, 2000); });
      return;
    }
    if (!b.id || !loaded) { if (!b.id && b.phase === 'play' && !from) from = begun(); return; }
    const on = plays(b);
    if (on && snd.ended) slack = 0; // elle repart du début : le chrono ne la suit plus
    if (on && !wants) { wants = true; if (b.phase === 'reveal' && snd.ended) snd.currentTime = 0; start(); }
    else if (on && paused && (b.phase === 'reveal' || !buzzing())) { paused = false; start(); }
    if (!on) { paused = false; if (wants) { wants = false; snd.pause(); } }
  };

  const opening = b => b.fin > 0 && b.n === b.total - b.fin && (b.fin > 1 || !!b.clip); // première chanson de la finale : on l'annonce
  // Finale à l'écrit : l'extrait s'arrête après quelques secondes, le chrono continue pour taper.
  const trim = () => { const b = guest() ? live()?.bt : S().bt, c = b?.mode === 'write' && (guest() ? b.clip : clip(b)); if (c && b.phase === 'play' && wants && loaded && snd.currentTime >= c) { wants = false; cut = cur; snd.pause(); } };

  // Le chrono suit la musique : si elle part en retard ou s'arrête pour charger, le temps perdu est rendu (8 s au plus par chanson).
  const follow = b => { if (b.phase !== 'play' || b.over || !due || grace || slack <= 0 || !wants || !loaded || snd.paused || snd.ended) return; const d = (span(b) - snd.currentTime) * 1000 - (due - now()); if (d < 250) return; slack -= d; due += Math.min(d, slack + d); tell(); };

  // ---- Hôte ----
  const song = b => b.songs[b.n];
  // Manche finale : les fin dernières chansons. Partie d'avant ces réglages : la dernière compte double.
  const final = b => b.n >= b.total - (b.fin ?? 1), mult = b => (final(b) ? b.fx ?? 2 : 1), clip = b => (final(b) ? b.clip || 0 : 0), span = b => (clip(b) ? Math.min(b.secs, clip(b) + (b.mode === 'write' ? 10 : 0)) : b.secs);
  const present = b => Object.keys(b.players).filter(id => id === S().me.id || b.players[id].local || people.has(id));
  const roster = b => {
    if (b.mode === 'write' || b.play) { b.players[S().me.id] ||= Blind.player(S().me.name || 'Toi'); b.players[S().me.id].bz = S().me.bz ?? null; }
    if (!b.solo) people.forEach((p, id) => { b.players[id] ||= Blind.player(p.name); b.players[id].name = p.name; b.players[id].bz = p.bz ?? null; });
    if (b.teams) { const ids = Object.keys(b.players), had = Object.fromEntries(ids.map(i => [i, b.players[i].team ?? S().room?.tm?.[i]])), t = Blind.sides(ids, b.teams, had); ids.forEach(i => { b.players[i].team = t[i]; }); }
  };
  const mates = (b, id) => (b.teams && b.lock !== false ? Object.keys(b.players).filter(i => b.players[i].team === b.players[id].team) : [id]);
  // Score d'une équipe : tous les points des joueurs, ou à chaque chanson ceux du meilleur seulement (b.bank : chansons déjà passées).
  const tops = b => { const g = {}; Object.entries(b.players).forEach(([id, p]) => { g[p.team] = Math.max(g[p.team] || 0, (b.mode === 'write' ? b.res?.[id]?.gain : b.round[id]?.gain) || 0); }); return g; };
  const crews = b => { if (!b.teams) return null; const best = b.tsum === 'best' && (b.mode === 'write' || b.voice), g = best && b.phase !== 'end' ? tops(b) : {}; return Array.from({ length: b.teams }, (_, t) => { const l = Object.values(b.players).filter(p => p.team === t); return l.length ? [t, best ? (b.bank?.[t] || 0) + (g[t] || 0) : l.reduce((n, p) => n + p.score, 0)] : null; }).filter(Boolean); };
  const fine = (b, id) => { if (!b.pen) return; const r = b.round[id] ||= {}; r.gain = (r.gain || 0) - b.pen; b.players[id].score -= b.pen; };
  // Un buzz ne vaut que pour la manche en cours.
  const forget = p => { if (buzz && buzz.s !== seq) buzz = null; if (first && (first.s !== seq || p !== 'play')) first = null; };
  const phase = (p, ms) => { const b = S().bt; b.phase = p; due = ms ? now() + ms : 0; forget(p); if (p === 'reveal') { pause = ms; shownAt = now(); } save();
    // La réponse part d'abord chez les invités ; l'hôte l'affiche quand elle leur est arrivée, pour que tout s'ouvre ensemble.
    const l = p === 'reveal' && people.size ? Math.min(300, Math.max(...[...people.keys()].map(Room.lag))) : 0; if (l > 8) { tell(); const k = cur; setTimeout(() => { if (cur === k) show(); }, l); } else show();
    const nx = p === 'play' && b.songs[b.n + 1]; if (nx) { Player.clip(nx[2]).catch(() => {}); Covers.warm([nx]); } }; // la chanson suivante se prépare pendant celle-ci
  const show = () => { const b = S().bt; sync(pub()); if (S().view !== 'bt') return; b.phase === 'end' || !document.querySelector('#bt') ? render() : patch(); tell(); };
  const begin = (day, lucky) => {
    const s = day ? { ...set(), themes: ALL, n: 10, secs: 20, clue: true, lvl: 'easy' } : lucky ? { ...set(), themes: [lucky], n: 10, lvl: 'easy' } : set(), alone = !!day || !!lucky || solo(), max = pool(s).length, total = Math.min(s.n, max);
    const l = day ? Blind.daily(DECADES, day, total + 4) : Blind.draw(LIBRARY, s.themes, Math.min(max, total + 8), S().heardIds || [], undefined, s.lvl);
    S().game = S().game?.remote ? null : S().game;
    S().bt = { uid: Room.uid(), daily: day || '', lucky: !!lucky, solo: alone, mode: alone || s.mode === 'write' ? 'write' : 'gm', voice: !alone && s.mode === 'voice', play: !alone && s.mode !== 'write' && s.play, ans: s.ans, name: day ? 'Défi du jour' : listName(s.themes), themes: s.themes, lvl: s.lvl, trail: [], songs: l.slice(0, total), spare: l.slice(total), total, n: 0, secs: s.secs, clue: s.clue && (alone || s.mode === 'write'), sound: alone ? 'all' : s.sound, pen: !alone && s.mode === 'gm' ? s.pen : 0, bz: s.bz, teams: alone ? 0 : s.teams, lock: s.lock, tsum: s.tsum, bank: {}, fin: alone ? 1 : Math.min(s.fin, total), clip: alone ? 0 : s.clip, fx: alone ? 2 : s.fx, players: {}, round: {}, buzz: null, over: false, peek: false, res: null, hist: [], phase: 'ready' };
    const b = S().bt; if (b.teams) lobby(); if (b.play) roster(b); /* toi en premier */ if (b.mode === 'gm') s.locals.forEach((n, i) => { b.players['l' + i] = { ...Blind.player(n), local: true }; });
    if (S().room) S().room.open = false;
    roster(b); cur = ''; go('bt'); phase('ready', READY);
  };
  const nextSong = () => {
    const b = S().bt;
    if (b.voice) Object.entries(b.players).forEach(([id, p]) => { const got = b.round[id]?.t || b.round[id]?.a; p.fast += +!!got; p.streak = got ? p.streak + 1 : 0; p.best = Math.max(p.best, p.streak); });
    if (b.teams) { const g = tops(b); Object.keys(g).forEach(t => { (b.bank ||= {})[t] = (b.bank[t] || 0) + g[t]; }); }
    if (b.n + 1 >= b.total) return finish();
    b.n++; b.round = {}; b.buzz = null; b.over = b.peek = false; b.res = null; grace = 0; seq++; roster(b); phase('ready', opening(b) ? 5000 : READY);
  };
  const given = b => Object.fromEntries(Object.keys(b.players).map(id => { const r = b.round[id] || {}; return [id, { t: !!r.t, a: !!r.a, fast: false, fire: false, gain: r.gain || 0 }]; }));
  // Fil de la partie : ce que l'hôte (ou, à l'oral, le groupe) a trouvé à chaque chanson. 2 : les deux, 1 : la moitié, 0 : rien.
  const mark = b => { const me = b.mode === 'write' ? [b.res[S().me.id] || {}] : Object.values(b.res), has = k => +me.some(r => r[k]); (b.trail ||= [])[b.n] = has('t') + has('a'); };
  const record = b => { const who = k => Object.keys(b.res).filter(id => b.res[id][k]).map(id => b.players[id].name); return { id: song(b)[2], t: who('t'), a: who('a') }; };
  const reveal = () => {
    const b = S().bt; if (!['play', 'buzz', 'ready'].includes(b.phase)) return;
    roster(b); b.buzz = null; grace = 0;
    if (b.mode === 'write') b.res = Blind.settle(b.players, b.round, mult(b));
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
    else if (b.solo) { const p = Math.round((me.titles + me.artists) / (b.total * 2) * 100); b.pct = p; const all = S().btRecs ||= {}, k = recKey(b.themes, b.lvl); b.best = all[k] ?? null; b.record = p > (b.best ?? 0); all[k] = Math.max(p, b.best ?? 0); S().btBest = Math.max(p, S().btBest || 0); }
    phase('end');
  };
  // Réponses écrites d'un joueur (liste complète à chaque envoi : une perte est rattrapée à l'envoi suivant).
  const answers = (id, list, tab) => {
    const b = S().bt; if (b.mode !== 'write' || b.phase !== 'play' || !b.players[id]) return;
    const r = b.round[id] ||= {}; let hit = false; if (r.tab !== tab) { r.tab = tab; r.seen = 0; }
    list.slice(r.seen).forEach(x => { r.seen++; const c = Blind.check(x.q, song(b)); if (c.t && !r.t) hit = r.t = true; if (c.a && !r.a) hit = r.a = true; if (r.t && r.a && r.ms === undefined) r.ms = x.ms; });
    if (!hit) return; save(); patch(); tell();
    if (present(b).every(i => b.round[i]?.t && b.round[i]?.a)) { const k = cur; slack = 0; due = Math.min(due, now() + 700); setTimeout(() => { if (k === cur && b.phase === 'play') reveal(); }, 700); }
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
  const floor = id => { const b = S().bt; if (!['play', 'buzz'].includes(b.phase)) return; ring(id); if (b.phase === 'play') held = b.over ? 0 : Math.max(4000, due - now()); b.buzz = id; floorAt = now(); grace = pressedAt = 0; clearTimeout(verdictAt); Room.send({ t: 'bz', k: b.uid + ':' + b.n, s: seq, who: id, ok: 1 }); phase('buzz', b.ans * 1000); };
  // À voix haute : l'hôte coche ce que chacun a trouvé. Un second appui retire le point, même une fois la réponse donnée.
  const give = (id, x) => {
    const b = S().bt, p = b.players[id]; if (!b.voice || !p || !['play', 'reveal'].includes(b.phase)) return;
    const r = b.round[id] ||= {}, on = !r[x], m = mult(b) * (on ? 1 : -1); r[x] = on; r.gain = (r.gain || 0) + m; p.score += m; p[x === 't' ? 'titles' : 'artists'] += on ? 1 : -1; if (on) Fx.sfx('good');
    if (b.phase === 'reveal') { b.res = given(b); b.hist[b.hist.length - 1] = record(b); mark(b); }
    else if (['t', 'a'].every(k => Object.values(b.round).some(q => q[k]))) return reveal();
    save(); patch(); tell();
  };
  const judge = k => {
    const b = S().bt, id = b.buzz, p = b.players[id]; if (b.phase !== 'buzz' || !p) return;
    Fx.sfx(k === 'no' ? 'bad' : 'good'); const r = b.round[id] ||= {}, found = x => Object.values(b.round).some(q => q[x]), m = mult(b), had = r.t || r.a;
    if (k === 'no') { mates(b, id).forEach(i => { (b.round[i] ||= {}).out = true; }); p.streak = 0; fine(b, id); }
    if (b.peek) (b.round[S().me.id] ||= {}).out = true; // il connaît la réponse : il ne buzze plus sur cette chanson
    if (k !== 'no') for (const x of k === 'ta' ? ['t', 'a'] : [k]) if (!found(x)) { r[x] = true; r.gain = (r.gain || 0) + m; p.score += m; p[x === 't' ? 'titles' : 'artists']++; }
    if (k !== 'no' && !had) { p.fast++; p.streak++; p.best = Math.max(p.best, p.streak); }
    Object.values(b.round).forEach(q => { delete q.bz; }); b.buzz = null; seq++;
    if (found('t') && found('a')) return reveal(); // tout est trouvé : la réponse s'affiche partout
    if (present(b).length && present(b).every(i => b.round[i]?.out)) return timeUp();
    if (k !== 'no') { b.over = false; slack = 0; held = Math.max(held, 10000); } // une moitié trouvée : la musique reprend, dix secondes au moins pour l'autre
    phase('play', held);
  };
  // Le maître du jeu joue aussi : pour vérifier une réponse, il retourne la pochette. Lui seul la voit, mais tout le monde est prévenu.
  const peek = () => { const b = S().bt; if (early() || b?.phase !== 'buzz' || !b.play || b.peek) return; b.peek = true; save(); patch(); tell(); };
  const heard = (id, m) => {
    const b = S().bt; if (!b || !m || b.phase === 'end') return; const was = Object.keys(b.players).length; roster(b); if (Object.keys(b.players).length !== was) { patch(); tell(); } // arrivé en cours de partie
    if (m.k !== b.uid + ':' + b.n) return;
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
      follow(b);
      if (b.mode === 'gm' && !b.voice && now() - probed > (probes < 5 ? 400 : 2500)) { probed = now(); probes++; Room.probe(); }
      if (due && now() >= due) {
        if (b.phase === 'ready') { if (loaded || now() > due + 5000) phase('play', span(b) * 1000); }
        else if (b.phase === 'play') { if (!grace) b.mode === 'gm' ? timeUp() : reveal(); }
        else if (b.phase === 'reveal') nextSong();
      }
    }
    // Un buzz annoncé mais jamais confirmé (hôte parti) : on rend la main.
    if (first && !first.ok && guest() && now() - first.t > 2500) { first = null; sync(state()); patch(); }
    trim(); tick();
  }, 100);

  // État envoyé aux invités. La réponse n'y figure qu'au moment du résultat.
  const pub = () => {
    const b = S().bt; if (!b) return null; const [t, a, id] = song(b), shown = ['reveal', 'end'].includes(b.phase), bz = Blind.noises(Object.values(b.players).map(p => p.bz), Fx.NOISES.length);
    return { uid: b.uid, mode: b.mode, voice: !!b.voice, play: !!b.play, ans: b.ans || 0, name: b.name, n: b.n, total: b.total, phase: b.phase, over: !!b.over, peek: !!b.peek, solo: b.solo, secs: span(b), clue: b.clue, pen: b.pen || 0, bz: b.bz !== false, lock: b.lock !== false, teams: crews(b), fin: b.fin ?? 1, fx: b.fx ?? 2, clip: clip(b), seq, id: b.phase === 'end' ? 0 : id, mute: b.sound !== 'all', left: due ? Math.max(1, Math.round(due - now())) : 0, answer: shown ? [t, a] : null, buzz: b.buzz, pct: b.pct, record: b.record, best: b.best, lucky: b.lucky, trail: b.trail || [],
      players: Object.entries(b.players).map(([k, p], i) => { const r = shown && b.res ? b.res[k] || {} : b.round[k] || {}; return { id: k, name: p.name, score: p.score, titles: p.titles, artists: p.artists, fast: p.fast, best: p.best, streak: p.streak, local: !!p.local, team: b.teams ? p.team : null, bz: bz[i], t: !!r.t, a: !!r.a, out: !!r.out, gain: (shown ? r.gain : 0) || 0, quick: !!r.fast, fire: !!r.fire }; }), hist: b.phase === 'end' ? b.hist : [], daily: b.daily, grid: b.grid };
  };
  const unpack = m => {
    const int = (v, max) => { if (!Number.isInteger(v) || v < 0 || v >= max) throw 0; return v; };
    const gain = v => { if (!Number.isInteger(v) || Math.abs(v) > 99) throw 0; return v; };
    if (!['ready', 'play', 'buzz', 'reveal', 'end'].includes(m.phase)) throw 0;
    return { uid: text(m.uid, 40), mode: m.mode === 'gm' ? 'gm' : 'write', voice: !!m.voice, play: !!m.play, ans: int(m.ans || 0, 61), name: text(m.name, 80), n: int(m.n, 200), total: int(m.total, 201), phase: m.phase, over: !!m.over, peek: !!m.peek, solo: false, secs: int(m.secs, 61), clue: !!m.clue, pen: int(m.pen || 0, 10), bz: m.bz !== false, lock: !!m.lock, teams: m.teams ? m.teams.slice(0, 4).map(([t, n]) => [int(t, 4), Math.trunc(+n) || 0]) : null, fin: int(m.fin ?? 1, 201), fx: int(m.fx ?? 2, 10), clip: int(m.clip || 0, 61), seq: int(m.seq, 1e6), id: m.mute ? 0 : int(m.id, 1e12), song: int(m.id, 1e12), left: Math.min(60000, Math.max(0, +m.left || 0)), answer: m.answer ? [text(m.answer[0], 200), text(m.answer[1], 200)] : null, buzz: m.buzz ? text(m.buzz, 40) : null,
      players: m.players.slice(0, 40).map(p => ({ id: text(p.id, 40), name: text(p.name, 20), score: Math.trunc(+p.score) || 0, titles: int(p.titles, 999), artists: int(p.artists, 999), fast: int(p.fast, 999), best: int(p.best, 999), streak: int(p.streak, 999), local: !!p.local, team: m.teams ? int(p.team, 4) : null, bz: int(p.bz || 0, Fx.NOISES.length), t: !!p.t, a: !!p.a, out: !!p.out, gain: gain(p.gain), quick: !!p.quick, fire: !!p.fire })),
      hist: m.hist.slice(0, 200).map(h => ({ id: int(h.id, 1e12), t: h.t.slice(0, 40).map(x => text(x, 20)), a: h.a.slice(0, 40).map(x => text(x, 20)) })) };
  };
  const state = () => (guest() ? live()?.bt : pub());
  const receive = b => { due = b.left ? now() + b.left : 0; seq = b.seq; forget(b.phase); if (b.phase === 'buzz' && b.id) ring(b.buzz); /* chacun chez soi : le buzz s'entend partout, sinon seulement chez le maître du jeu */ sync(b); };
  const outbox = () => { const b = live()?.bt; return b ? { k: b.uid + ':' + b.n, q: tries, b: buzz, j: TAB } : null; };

  // ---- Écrans ----
  const attrs = k => `data-do="bttheme" data-k="${k}"`, on = k => set().themes.includes(k);
  const bar = () => { const t = set().themes, n = pool({ ...set(), lvl: 'mix' }).length; return t.length ? ctx.pickBar(`<b>${t.length > 2 ? t.length + ' thèmes' : esc(listName(t))}</b>, ${n} chansons`, 'btsolo', 'btroom') : ''; };
  const squares = g => `<div class="grid" role="img" aria-label="${g.filter(x => x === '2').length} complètes, ${g.filter(x => x === '1').length} à moitié, ${g.filter(x => x === '0').length} ratées">${g.map(x => `<i class="g${x}"></i>`).join('')}</div>`;
  const days = n => (n > 1 ? `${n} jours de suite` : 'Premier jour');
  const daily = () => { const d = S().daily, done = d?.day === today(), run = d && (done || Blind.streak(d, today()) > 1) ? d.streak : 0;
    return `<div class="daily"><div><h2>Défi du jour</h2><p>${done ? `${d.score} sur 20 aujourd’hui. ${days(d.streak)}. Le prochain arrive demain.` : `10 chansons, les mêmes pour tout le monde. ${run ? `Joue pour passer à ${run + 1} jours de suite.` : 'Un seul essai par jour.'}`}</p></div>${done ? squares(d.grid) : '<div class="grid wait" aria-hidden="true">' + '<i></i>'.repeat(10) + '</div>'}<button class="${done ? '' : 'go'}" data-do="${done ? 'btday' : 'btdaily'}">${done ? copied || 'Partager mon score' : 'Relever le défi'}</button></div>`; };
  const home = () => {
    const all = z => `<button data-do="btall" data-z="${z}">${keys(z).every(on) ? 'Tout enlever' : 'Tout choisir'}</button>`;
    return `${BR.wheel(attrs, on)}${BR.group('rap', 'Rap français', attrs, on, { big: true })}${BR.group('st', 'Par style', attrs, on)}${BR.group('fr', 'France, par décennie', attrs, on, { extra: all('fr') })}${BR.group('w', 'Monde, par décennie', attrs, on, { extra: all('w') })}<p class="mute" style="margin-bottom:20px">${TOTAL.toLocaleString('fr-FR')} très gros tubes, choisis selon leur présence dans des milliers de playlists publiques, les singles de diamant du SNEP et les titres les plus écoutés de Spotify. Extraits et pochettes : <a href="https://www.deezer.com" target="_blank" rel="noopener" style="color:inherit">Deezer</a>.</p><div class="stick pickbar" data-pickbar>${bar()}</div>`;
  };
  const mount = () => { if (S().tab !== 'blind' || window.claude) return false; BR.mount(attrs, on); return true; };
  const seg = ctx.seg, ready = () => !solo() && set().mode !== 'write' && set().locals.length > 0;
  // Réglages rangés : une ligne qui résume, on touche pour ouvrir. L'ouverture survit au redessin de la page.
  const folds = new Set(), fold = (k, name, val, html) => `<details class="fold" data-fold="${k}" ${folds.has(k) ? 'open' : ''}><summary><b>${name}</b><span>${val}</span></summary><div>${html}</div></details>`;
  document.addEventListener('toggle', e => { const k = e.target.dataset?.fold; if (k) folds[e.target.open ? 'add' : 'delete'](k); }, true);
  const field = (name, k, opts, val, help = '') => `<fieldset><legend>${name}</legend>${seg(k, opts, val)}${help ? `<p class="mute">${help}</p>` : ''}</fieldset>`;
  const noises = () => `<div class="noises"><h3>Ton bruit de buzz</h3><div class="seg">${Fx.NOISES.map((n, i) => `<button data-do="btbzz" data-k="${i}" aria-pressed="${S().me.bz === i}">${n}</button>`).join('')}</div><p class="mute">Touche pour écouter. Sans choix, le jeu t’en donne un.</p></div>`;
  // Les équipes dans le salon : on touche une équipe pour la rejoindre. L'hôte touche un joueur pour le changer d'équipe.
  const squads = () => {
    const g = guest(), L = g ? live()?.lob : S().room && lobby(); if (!L?.n) return ''; const me = L.l.find(x => x[0] === S().me.id);
    return CREW.slice(0, L.n).map((n, t) => { const l = L.l.filter(x => x[2] === t), mine = me?.[2] === t, name = `<b>Les ${n}</b>`; return `<li class="squad" style="--a:${Fx.TINT[HUE[t]]}">${me ? `<button class="join" data-do="btteam" data-t="${t}" aria-pressed="${mine}">${name}<span>${mine ? 'Ton équipe' : 'Rejoindre'}</span></button>` : `<div class="join">${name}</div>`}${l.length ? `<div class="in">${l.map(([id, p]) => { const v = id === S().me.id ? `${esc(p)} (toi)` : esc(p); return g ? `<span>${v}</span>` : `<button data-do="btmove" data-id="${esc(id)}" aria-label="Changer ${esc(p)} d’équipe">${v}</button>`; }).join('')}</div>` : ''}</li>`; }).join('');
  };
  const setup = () => {
    const s = set(), alone = solo(), gm = !alone && s.mode !== 'write', l = pool(s), max = l.length;
    const songs = [...new Map(l.map(x => [Covers.md5(x), x])).values()].slice(0, 5), rec = alone && S().btRecs?.[recKey(s.themes, s.lvl)], sub = `${Math.min(s.n, max)} chansons à trouver${rec ? `, ton record : ${rec} %` : ''}`;
    const body = `<fieldset><legend>Nombre de chansons</legend>${seg('btn', [10, 20, 30, 50].map(x => [x, x]), s.n)}</fieldset>
    <fieldset><legend>Niveau</legend>${seg('btlvl', [['easy', 'Très connues'], ['mix', 'Tous'], ['hard', 'Experts']], s.lvl)}<p class="mute">${{ easy: 'Seulement les incontournables de chaque thème.', mix: 'Tous les tubes du thème.', hard: 'Sans les incontournables : pour les vrais connaisseurs.' }[s.lvl]}</p></fieldset>
    <fieldset class="six"><legend>Durée des extraits</legend>${seg('btsecs', [5, 10, 15, 20, 25, 30].map(x => [x, x + ' s']), s.secs)}<p class="mute">${alone || s.mode === 'write' ? 'C’est aussi le temps pour écrire ta réponse.' : 'Ensuite la musique s’arrête, et vous pouvez encore répondre.'}${s.secs === 30 ? ' 30 s, c’est tout l’extrait fourni par Deezer.' : ''}</p></fieldset>
    ${gm ? `<fieldset><legend>Et toi ?</legend>${seg('btplay', [[1, 'Je joue aussi'], [0, 'J’arbitre']], +s.play)}<p class="mute">${s.play ? 'Tu joues et tu comptes les points. Pour vérifier une réponse, retourne la pochette : les autres sont prévenus.' : 'Tu vois la réponse dès le début et tu ne marques pas de points.'}</p></fieldset>` : ''}
    ${gm ? '' : `<fieldset><legend>Indice pochette</legend>${seg('btclue', [[1, 'Oui'], [0, 'Non']], +s.clue)}<p class="mute">À la moitié du temps, l’affiche s’ouvre carreau par carreau sur la pochette, floue puis plus nette.</p></fieldset>`}
    ${alone ? '' : `<fieldset><legend>${s.mode === 'gm' ? 'La musique et le buzz sortent' : 'La musique sort'} de</legend>${seg('btsound', [['all', 'Tous les téléphones'], ['host', 'Mon téléphone']], s.sound)}<p class="mute">${s.sound === 'all' ? 'Pour jouer chacun chez soi.' : 'Pour jouer dans la même pièce, avec une enceinte si tu en as une.'}</p></fieldset>`}
    ${alone ? '' : `<div class="folds">${s.mode === 'gm' ? fold('buzz', 'Le buzz', `${s.pen ? `${MINUS}${s.pen} si raté` : 'Sans malus'}, ${s.ans ? s.ans + ' s' : 'sans limite'}`, field('Mauvaise réponse', 'btpen', [[0, 'Rien'], [1, MINUS + '1 point'], [2, MINUS + '2 points']], s.pen, s.pen ? 'Buzzer au hasard coûte cher. Le score peut passer sous zéro.' : 'Se tromper ne coûte rien.') + field('Temps pour répondre', 'btans', [[5, '5 s'], [10, '10 s'], [0, 'Sans limite']], s.ans, s.ans ? 'Fini le buzz pour gagner du temps. À zéro, tu donnes les points ou tu passes la main.' : 'Le joueur prend le temps qu’il veut.') + field('Bruit du buzz', 'btbz', [[1, 'Chacun le sien'], [0, 'Silencieux']], +s.bz) + (s.teams ? field('Après une erreur', 'btlock', [[1, 'Toute l’équipe est bloquée'], [0, 'Seulement le joueur']], +s.lock, 'Jusqu’à la chanson suivante.') : '')) : ''}
    ${fold('fin', 'Manche finale', s.fin ? `${s.fin > 1 ? s.fin + ' chansons' : '1 chanson'}${s.clip ? `, ${s.clip} s` : ''}${s.fx > 1 ? `, ×${s.fx}` : ''}` : 'Sans', field('Chansons en finale', 'btfin', [[0, 'Sans finale'], [1, 1], [3, 3], [5, 5]], s.fin, s.fin ? 'Ce sont les dernières de la partie.' : 'Toutes les chansons valent pareil.') + (s.fin ? field('Durée de l’extrait', 'btclip', [[3, '3 s'], [5, '5 s'], [10, '10 s'], [0, 'Normale']], s.clip, s.clip ? s.mode === 'write' ? 'Ensuite la musique s’arrête, et il reste dix secondes pour écrire.' : 'Ensuite la musique s’arrête, et vous pouvez encore répondre.' : '') + field('Points', 'btfx', [[1, 'Normaux'], [2, 'Doublés'], [3, 'Triplés']], s.fx) : ''))}</div>`}
    <ul class="points">${gm ? '<li><b>1</b>Titre trouvé</li><li><b>1</b>Artiste trouvé</li>' : `<li><b>1</b>Titre trouvé</li><li><b>1</b>Artiste trouvé</li>${alone ? '' : '<li><b>+1</b>Premier à avoir les deux</li>'}<li><b>+1</b>En feu : les deux, trois fois de suite</li>`}${!alone && s.mode === 'gm' && s.pen ? `<li><b>${MINUS}${s.pen}</b>Mauvaise réponse après un buzz</li>` : ''}${alone ? '<li><b>×2</b>Sur la dernière chanson</li>' : s.fin && s.fx > 1 ? `<li><b>×${s.fx}</b>${s.fin > 1 ? `Sur les ${s.fin} dernières chansons` : 'Sur la dernière chanson'}</li>` : ''}</ul>`;
    if (alone) return `<div class="wrap lobby"><div class="top"><button data-do="home">Retour</button><h2>Ton blind test</h2></div>${ctx.ticket(songs, listName(s.themes), sub)}${body}<div class="stick"><button class="go" data-do="btbegin">Commencer</button></div></div>`;
    return ctx.salon({ songs, name: listName(s.themes), sub, body,
      before: `<fieldset><legend>Comment répondre ?</legend><div class="modes">${[['write', 'Chacun écrit', 'On tape le titre et l’artiste sur son téléphone. Les points tombent tout seuls.'], ['voice', 'À voix haute', 'Tout le monde écoute et répond à l’oral. On affiche la réponse, puis tu touches qui a trouvé.'], ['gm', 'Avec buzzers', 'Le premier qui buzze a la parole. Tu donnes les points. Si une moitié est trouvée, la musique reprend pour l’autre.']].map(([v, t, d]) => `<label><input type="radio" name="btmode" value="${v}" ${s.mode === v ? 'checked' : ''}><span><b>${t}</b>${d}</span></label>`).join('')}</div></fieldset>`,
      extra: `<div class="sum">${field('Équipes', 'btteams', [[0, 'Chacun pour soi'], [2, 2], [3, 3], [4, 4]], s.teams, s.teams ? 'Touche un joueur pour le changer d’équipe.' : '')}</div>` + (s.teams ? `<button data-do="btmix">Mélanger les équipes</button>${s.mode === 'gm' ? '' : `<div class="sum">${field('Score de l’équipe', 'btsum', [['sum', 'Tous les points'], ['best', 'Le meilleur joueur']], s.tsum, s.tsum === 'best' ? 'À chaque chanson, seul le meilleur score de l’équipe compte. Idéal si les équipes sont inégales.' : 'Les points de chacun s’additionnent.')}</div>`}` : '') + (gm ? `<form id="local"><label for="lp">Ajouter quelqu’un sans téléphone</label><div class="inline"><input type="text" id="lp" maxlength="20" placeholder="Prénom" autocomplete="off"><button>Ajouter</button></div></form>${s.locals.length ? `<div class="seg" style="margin-top:12px">${s.locals.map((n, i) => `<button data-do="btcut" data-i="${i}" aria-label="Retirer ${esc(n)}">${esc(n)} ×</button>`).join('')}</div>` : ''}` : '') + (s.mode === 'gm' && s.bz && s.play ? noises() : '') });
  };
  const waiting = l => `<p class="rule"><span class="x2">?</span><span>Un extrait démarre, tu dois trouver <b>le titre et l’artiste</b>.</span></p>${l.lob?.buzz ? noises() : ''}`;

  const mine = b => b.players.find(p => p.id === S().me.id);
  const secret = b => { const s = BYID.get(b.song || (guest() ? 0 : song(S().bt)[2])); return s || b.answer; };
  const master = b => b.mode === 'gm' && !guest(), sees = b => master(b) && !b.play; // sees : arbitre, voit la réponse dès le début
  const slot = (n, ok, v) => `<li class="${ok ? 'ok' : ''}"><span>${n}</span><b>${ok ? esc(v) : ''}</b></li>`;
  // Affiche mystère : une mosaïque de formes aux couleurs de la pochette. Elle danse pendant l'extrait, puis s'ouvre carreau par carreau.
  // Construite une fois par chanson, la même chez tous les joueurs ; ensuite seules ses classes changent.
  const RING = 1000;
  // Onde sonore au pied de la scène : elle bouge tant que la musique joue et retombe dès qu'elle se tait. Durées premières entre elles, pour ne jamais boucler à vue.
  const WAVE = `<div class="onde" aria-hidden="true">${Array.from({ length: 44 }, (_, i) => { const x = Math.sin(i * 12.9898) * 43758.5453, k = x - Math.floor(x), top = .34 + .5 * Math.sin((i + .5) / 44 * Math.PI) * (.55 + .45 * k) + .12 * k; return `<i style="--h:${top.toFixed(2)};--l:${(top * (.16 + .3 * (1 - k))).toFixed(2)};--d:${(.38 + .47 * k).toFixed(2)}s;--w:-${(k * 3).toFixed(2)}s"></i>`; }).join('')}</div>`;
  const poster = (b, s) => `<div class="poster" data-poster>${b.clue ? `<div class="clue">${Covers.svg(s)}</div>` : ''}<div class="sleeve" data-sleeve></div><div class="tiles">${Covers.tiles(s)}</div></div>`;
  const deck = (b, s) => `<div class="disc"><i></i></div>${poster(b, s)}<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><rect x="2" y="2" width="96" height="96" rx="19" pathLength="${RING}"/><rect x="2" y="2" width="96" height="96" rx="19" pathLength="${RING}" data-ring stroke-dasharray="${RING}"/></svg><strong class="num" data-count></strong>`;
  let beat = 0;
  const dance = hot => { if (Fx.calm() || now() - beat < (hot ? 300 : 520)) return; beat = now(); Covers.sway(document.querySelector('.bstage .tiles')); };
  const stage = (b, s) => {
    const me = mine(b), open = b.phase === 'reveal' || sees(b), end = b.n === b.total - 1, y = yearOf(s), fin = b.n >= b.total - b.fin, worth = fin && b.fx > 1 ? `Les points comptent ${b.fx > 2 ? 'triple' : 'double'}.` : '';
    return open ? `<h3${s[0].length > 28 || /\S{12,}/.test(s[0]) ? ' class="long"' : ''}>${esc(s[0])}</h3><p>${esc(s[1])}</p>${y ? `<p class="when">${y}</p>` : ''}${b.phase === 'reveal' ? verdict(b, me) : `<p class="vote">${b.phase === 'ready' ? 'Prépare-toi' : 'Visible par toi seulement'}</p>`}`
      : b.phase === 'ready' ? `<h3>${opening(b) ? 'Manche finale' : end ? 'Dernière chanson' : fin ? `Finale, ${b.n - b.total + b.fin + 1} sur ${b.fin}` : 'Prépare-toi'}</h3><p>${opening(b) ? finale(b) : fin || end ? worth || 'C’est maintenant ou jamais.' : b.mode === 'write' && me?.streak > 2 ? `En feu, série de ${me.streak}.` : b.mode === 'write' && me?.streak === 2 ? 'Encore une complète et tu es en feu.' : b.n ? 'La suivante arrive.' : 'Monte le son.'}</p>`
      : b.phase === 'play' && rest(b) ? half(b, s)
      : b.over && b.phase === 'play' && (b.play || !b.voice) ? `<h3>${b.players.length && b.players.every(p => p.out) ? 'Personne n’a trouvé' : 'Temps écoulé'}</h3><p>${b.voice ? 'Une dernière idée ?' : mine(b)?.out ? (master(b) ? 'À toi de révéler.' : 'La réponse arrive.') : 'Tu peux encore buzzer.'}</p>${master(b) && !b.voice ? '<button class="unveil" data-do="btshow">Révéler la réponse</button>' : ''}`
      : b.voice && b.play ? '<h3>Tu connais ?</h3><p>Dis-le à voix haute avant les autres.</p>'
      : b.voice ? `<ul class="slots">${slot('Titre', b.players.some(p => p.t), s[0])}${slot('Artiste', b.players.some(p => p.a), s[1])}</ul>`
      : b.mode === 'write' ? `<ul class="slots">${slot('Titre', me?.t, s[0])}${slot('Artiste', me?.a, s[1])}</ul>`
      : `<h3>${b.phase === 'buzz' ? (b.buzz === S().me.id ? 'À toi !' : esc(b.players.find(p => p.id === b.buzz)?.name || '')) : 'Tu connais ?'}</h3><p>${b.phase === 'buzz' ? (b.buzz === S().me.id ? 'Donne ta réponse à voix haute.' : 'a la parole') : b.peek ? (master(b) ? 'Tu connais la réponse, laisse les autres buzzer.' : `${esc(chief(b))} a vu la réponse et ne buzze plus.`) : 'Buzze avant les autres.'}</p>`;
  };
  // Buzzers : ce qui reste à trouver quand une moitié est tombée.
  const rest = b => { const t = b.players.some(p => p.t), a = b.players.some(p => p.a); return b.mode !== 'gm' || b.voice || t === a ? '' : t ? 'l’artiste' : 'le titre'; };
  const half = (b, s) => { const r = rest(b), x = s[r === 'le titre' ? 1 : 0], out = mine(b)?.out; return `<h3${x.length > 28 || /\S{12,}/.test(x) ? ' class="long"' : ''}>${esc(x)}</h3><p class="left">Il reste ${r}${out ? '' : ' !'}</p>${b.over ? `<p>${b.players.every(p => p.out) ? 'Personne ne peut plus buzzer.' : 'Temps écoulé, tu peux encore buzzer.'}</p>${master(b) ? '<button class="unveil" data-do="btshow">Révéler la réponse</button>' : ''}` : out ? `<p>${master(b) && b.peek ? 'Tu connais la réponse, laisse les autres buzzer.' : 'Aux autres de trouver.'}</p>` : ''}`; };
  const finale = b => `${b.fin > 1 ? b.fin + ' chansons' : 'Dernière chanson'}${b.clip ? `, ${b.clip} secondes d’extrait` : ''}${b.fx > 1 ? `, points ${b.fx > 2 ? 'triplés' : 'doublés'}` : ''}.`;
  const verdict = (b, me) => {
    const full = b.players.filter(p => p.t && p.a), q = b.players.find(p => p.quick);
    if (b.solo || (me && me.gain)) return `<p class="gain">${me.gain ? plus(me.gain) : 'Raté'}${me.fire ? '<span>En feu, série de ' + me.streak + '</span>' : me.quick ? '<span>Le plus rapide</span>' : ''}</p>`;
    return `<p class="vote">${q ? `${esc(q.name)} a été le plus rapide.` : b.players.some(p => p.t || p.a) ? (full.length || b.mode === 'gm' && b.players.some(p => p.t) && b.players.some(p => p.a) ? 'Bien joué.' : 'Trouvée à moitié.') : 'Personne n’a trouvé.'}</p>`;
  };
  // Le buzzer, vu de dessus : un gros bouton rond posé dans son socle.
  const BUZZER = t => `<span class="cap">${t}</span>`;
  const entry = b => {
    const me = mine(b);
    if (b.mode === 'write') return `<form id="bta" autocomplete="off"><label for="btq" class="sr">Titre ou artiste</label><div class="inline"><input type="text" id="btq" enterkeyhint="send" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="120" placeholder="Titre ou artiste"><button class="go">OK</button></div><p class="fb" data-fb role="status"></p></form>`;
    if (!master(b) && b.voice) return '<p class="aloud">Dis ta réponse à voix haute</p>';
    const bz = `<button class="buzz" data-do="btbuzz" aria-label="Buzzer">${BUZZER('<span data-buzz></span>')}</button>`;
    if (!master(b)) return bz;
    if (b.play && !b.voice) return bz + '<div data-master></div>';
    return '<div data-master></div>';
  };
  const malus = b => (b.pen ? ` <small>${MINUS}${b.pen}</small>` : '');
  const panel = b => {
    const next = `<button class="go wide" data-do="btnext">${b.n === b.total - 1 ? 'Voir le podium' : 'Chanson suivante'}</button>`;
    if (b.play && b.voice) return `<div class="voice">${b.phase === 'reveal' ? '<p class="mute">Touche ce que chacun avait trouvé.</p>' + next : `<p class="mute">${b.phase === 'ready' ? 'La musique va partir.' : 'Quelqu’un a répondu ? Regardez ensemble.'}</p><button class="wide" data-do="btshow">Voir la réponse</button>`}</div>`;
    if (b.play) return b.phase !== 'reveal' ? '' : next;
    if (b.phase === 'buzz') { const p = b.players.find(x => x.id === b.buzz), t = b.players.some(x => x.t), a = b.players.some(x => x.a); return `<p class="who">${face(b, p)}<b>${esc(p.name)} a la parole</b>${b.ans ? '<strong class="ans" data-ans></strong>' : ''}</p><div class="judge">${t ? '' : '<button data-do="btjudge" data-k="t">Titre</button>'}${a ? '' : '<button data-do="btjudge" data-k="a">Artiste</button>'}${t || a ? '' : '<button class="go" data-do="btjudge" data-k="ta">Les deux</button>'}<button data-do="btjudge" data-k="no">Raté${malus(b)}</button></div>`; }
    if (b.voice && b.phase === 'play') return '<div class="voice"><p class="mute">Touche ce que chacun a trouvé.</p><button class="wide" data-do="btshow">Donner la réponse</button></div>';
    if (b.voice && b.phase === 'reveal') return `<div class="voice"><p class="mute">Une erreur ? Touche encore pour corriger.</p><button class="go wide" data-do="btnext">${b.n === b.total - 1 ? 'Voir le podium' : 'Chanson suivante'}</button></div>`;
    if (b.phase === 'reveal') return `<button class="go wide" data-do="btnext">${b.n === b.total - 1 ? 'Voir le podium' : 'Chanson suivante'}</button>`;
    return `<p class="mute">${b.phase === 'ready' ? 'La musique va partir.' : 'Attends un buzz, ou touche un joueur pour lui donner la parole.'}</p><button class="wide" data-do="btshow">Donner la réponse</button>`;
  };
  const board = b => {
    const list = b.players.map((p, i) => ({ ...p, i: hue(p, i) })), l = ['reveal', 'end'].includes(b.phase) ? Blind.ranking(list) : [...list].sort((x, y) => (y.score - y.gain) - (x.score - x.gain));
    // À voix haute, l'ordre ne bouge pas chez l'hôte : chaque joueur reste sous le même doigt.
    if (b.voice && master(b)) return list.map(p => { const pick = (x, n) => `<button class="pick2" data-do="btvoice" data-id="${esc(p.id)}" data-k="${x}" aria-pressed="${p[x]}" aria-label="${n} pour ${esc(p.name)}" ${b.phase === 'ready' || b.play && b.phase !== 'reveal' ? 'disabled' : ''}>${n}</button>`; return `<li data-p="${esc(p.id)}"><div class="who">${avatar(p.name, p.i)}<span class="nm">${p.id === S().me.id ? 'Toi' : esc(p.name)}</span></div>${pick('t', 'Titre')}${pick('a', 'Artiste')}<span class="sc">${num(p.score)}</span></li>`; }).join('');
    return l.map(p => { const lead = sees(b) || master(b) && p.local && b.phase === 'play', edit = sees(b) || master(b) && b.phase === 'reveal', tag = lead ? 'button' : 'div', act = lead ? (b.phase === 'play' && !p.out ? ` data-do="btgive" data-id="${esc(p.id)}"` : ' disabled') : ''; return `<li data-p="${esc(p.id)}" class="${p.id === S().me.id ? 'me' : ''}${p.id === b.buzz ? ' on' : ''}${p.out ? ' out' : ''}"><${tag} class="who"${act}>${avatar(p.name, p.i)}<span class="nm">${p.id === S().me.id ? 'Toi' : esc(p.name)}</span>${b.mode === 'gm' && !p.t ? '' : `<span class="tk${p.t ? ' ok' : ''}">Titre</span>`}${b.mode === 'gm' && !p.a ? '' : `<span class="tk${p.a ? ' ok' : ''}">Artiste</span>`}</${tag}><span class="sc">${p.gain ? `<em${p.gain < 0 ? ' class="neg"' : ''}>${plus(p.gain)}</em>` : ''}${num(p.score)}</span>${edit ? `<span class="pm"><button data-do="btpt" data-id="${esc(p.id)}" data-v="-1" aria-label="Retirer un point à ${esc(p.name)}">−</button><button data-do="btpt" data-id="${esc(p.id)}" data-v="1" aria-label="Ajouter un point à ${esc(p.name)}">+</button></span>` : ''}</li>`; }).join('');
  };
  // Scores des équipes : une case par équipe, à sa couleur.
  const tally = b => !b.teams ? '' : `<li class="crews">${b.teams.map(([t, n]) => `<div style="--a:${Fx.TINT[HUE[t]]}" class="${mine(b)?.team === t ? 'me' : ''}"><span>${CREW[t]}</span><b>${num(n)}</b></div>`).join('')}</li>`;
  const side = b => (b.play && master(b) && !b.voice && ['ready', 'play'].includes(b.phase) && !b.over ? `<button data-do="btshow" ${b.phase === 'play' ? '' : 'disabled'}>Révéler</button>` : guest() || (b.mode === 'gm') ? '<span class="gap"></span>' : b.phase === 'reveal' ? `<button class="next" data-do="btnext" style="--ms:${pause}ms"><span>${b.n === b.total - 1 ? 'Résultat' : 'Suivante'}</span></button>` : b.phase === 'play' ? '<button data-do="btshow">Passer</button>' : '<button disabled>Passer</button>');
  const view = () => {
    const b = state(); if (!b) return '';
    if (b.phase === 'end') return end(b);
    return `<div id="bt" class="${master(b) ? 'tv ' : ''}${b.mode === 'gm' && !b.voice && !sees(b) ? 'live' : ''}"><div class="bar"><button data-do="${guest() ? 'quit' : 'btquit'}">${ctx.armed() === 'btquit' ? 'Sûr ?' : 'Quitter'}</button><div><b>Chanson <span data-n></span> sur ${b.total}</b><span class="mute" data-sub>${esc(b.name)}</span></div><div class="act" data-side></div></div><div class="trail" data-trail aria-hidden="true"></div>${sees(b) ? '<div class="prog"><i data-time></i></div>' : ''}
    <div class="round"><div class="bstage" data-stage>${WAVE}<div class="deck" data-deck></div><div class="info" data-info></div></div><div class="entry${b.play && master(b) && !b.voice ? ' even' : ''}">${entry(b)}</div>${b.mode === 'gm' && !b.voice && !sees(b) ? '<div class="floor" data-floor hidden></div>' : ''}</div><button class="go wide" data-do="btsound" data-blocked hidden>Lancer le son</button><ul class="board" data-board></ul>${b.solo ? '<div class="crate" data-crate></div>' : Fx.dock()}</div>`;
  };
  // Seul : le bac à disques, les pochettes déjà passées, la dernière devant. Les ratées restent pâles.
  const crate = () => { const h = S().bt.hist, l = h.map((x, i) => [BYID.get(x.id), S().bt.trail?.[i] ?? 2, i]).filter(x => x[0]).reverse(); return l.length ? `<h2>Ton bac à disques</h2><ul>${l.slice(0, 15).map(([x, g, i]) => `<li class="g${g}${i === h.length - 1 ? ' new' : ''}">${Covers.mini(x)}</li>`).join('')}</ul>` : ''; };
  // Fil de la partie, un segment par chanson. Chez un invité, il se remplit au fil des résultats reçus.
  const thread = b => {
    let l = b.trail; if (!l) { if (trail.uid !== b.uid) trail = { uid: b.uid, l: [] }; const me = b.mode === 'write' ? [mine(b)].filter(Boolean) : b.players; if (b.phase === 'reveal') trail.l[b.n] = me.length ? +me.some(p => p.t) + +me.some(p => p.a) : null; l = trail.l; } // à l'oral, on suit ce que le groupe a trouvé, comme chez l'hôte
    return Array.from({ length: b.total }, (_, i) => `<i class="${i >= b.total - b.fin && b.fin > 1 ? 'f ' : ''}${l[i] === undefined || l[i] === null ? i < b.n ? 'g' : i === b.n ? 'at' : '' : 'g' + l[i] + (i === b.n ? ' new' : '')}"></i>`).join('');
  };
  const chief = b => b.players.find(p => p.id === (guest() ? live().host : S().me.id))?.name || 'Le maître du jeu';
  const EYE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
  const put = (sel, html) => { const e = document.querySelector(sel); if (e && e._h !== html) { e._h = html; e.innerHTML = html; } };
  // Le buzzer seul, pour répondre dans la même image que l'appui. Vert : c'est à moi. Rouge : quelqu'un d'autre parle.
  const paint = b => {
    const bz = document.querySelector('.buzz'); if (!bz || !b) return; const me = mine(b), my = S().me.id;
    const who = b.phase === 'buzz' ? b.buzz : b.phase !== 'play' ? '' : first?.ok ? first.id : buzz ? my : first?.id || '', sure = b.phase === 'buzz' || first?.ok;
    const t = who === my ? 'Buzzé' : who ? 'Trop tard' : b.phase === 'play' ? (me?.out ? (master(b) && b.peek ? 'Vu' : b.teams && b.lock ? 'Bloqué' : 'Raté') : 'Buzz') : b.phase === 'reveal' ? 'Fini' : 'Prêt\u00a0?';
    bz.disabled = b.phase !== 'play' || !!me?.out || !!who; bz.classList.toggle('mine', who === my); put('[data-buzz]', t);
    // L'écran de parole. Rouge dès qu'un autre buzze ; vert dès que l'hôte confirme, le petit buzzer étant déjà passé au vert.
    const f = document.querySelector('[data-floor]'); if (!f) return; const on = !!who && (sure || who !== my), said = b.phase === 'buzz';
    if (on) {
      const mineNow = who === my, word = mineNow ? 'À\u00a0toi\u00a0!' : b.players.find(p => p.id === who)?.name || '';
      put('[data-floor]', `<div role="status"><p class="big" style="--n:${Math.max(6, word.length)}">${esc(word)}</p>${mineNow ? '' : `<p class="has">a la parole${b.teams ? `<small>pour les ${CREW[b.players.find(p => p.id === who)?.team] || ''}</small>` : ''}</p>`}</div>${said && b.ans ? '<strong class="ans" data-ans></strong>' : ''}${master(b) && said ? `<div class="check"><button class="flip" data-do="btpeek" aria-label="Retourner la pochette pour vérifier la réponse"><span class="face tiles">${Covers.tiles(secret(b))}</span><span class="face back" data-back></span></button><div data-told></div></div>` : `<p class="say">${mineNow ? `Dis ${rest(b) || 'ta réponse'} à voix haute` : master(b) ? 'Écoute sa réponse' : 'Ton buzzer est bloqué'}</p>`}<p class="seen" data-seen role="status"></p>${mineNow && !master(b) ? `<span class="lit" aria-hidden="true">${BUZZER('')}</span>` : ''}${master(b) && said ? `<div class="judge">${rest(b) ? `<button class="best" data-do="btjudge" data-k="${rest(b) === 'le titre' ? 't' : 'a'}">${rest(b) === 'le titre' ? 'Le titre' : 'L’artiste'}</button>` : '<button data-do="btjudge" data-k="t">Le titre</button><button data-do="btjudge" data-k="a">L’artiste</button><button class="best" data-do="btjudge" data-k="ta">Les deux</button>'}<button data-do="btjudge" data-k="no">Raté${malus(b)}</button></div>` : ''}`);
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
    c.toggle('quiet', !on && b.phase !== 'reveal' && !(master(b) && b.players.some(p => p.local)));
  };
  const patch = () => {
    const b = state(); if (!b || !document.querySelector('#bt') || b.phase === 'end') return;
    put('[data-n]', String(b.n + 1)); put('[data-side]', side(b)); put('[data-trail]', thread(b)); if (b.solo) put('[data-crate]', crate()); scene(b); Fx.reorder('.board li', () => put('[data-board]', tally(b) + board(b))); put('[data-master]', panel(b)); document.querySelector('.entry').dataset.ph = b.phase;
    const me = mine(b); paint(b);
    const fb = !(b.mode === 'write') ? '' : b.phase === 'play' ? (me?.t && me?.a ? 'Les deux, bravo ! On attend la suite.' : near) : ''; put('[data-fb]', fb);
    const q = document.getElementById('btq'); if (q) { const p = b.phase === 'play' ? (me?.t && !me?.a ? 'Et l’artiste ?' : me?.a && !me?.t ? 'Et le titre ?' : 'Titre ou artiste') : 'Prochaine chanson…'; if (q.placeholder !== p) q.placeholder = p; if (b.phase === 'reveal' && q.value) q.value = ''; }
    // Sur ordinateur, on peut taper dès que la musique part. Pas au téléphone : le clavier cacherait l'affiche.
    if (q && b.phase === 'play' && focused !== cur) { focused = cur; if (matchMedia('(pointer:fine)').matches && document.activeElement === document.body) q.focus({ preventScroll: true }); }
    const s = document.querySelector('[data-blocked]'); if (s) { s.hidden = !blocked; s.textContent = lost ? 'Extrait introuvable. Vérifie ton réseau et réessaie' : 'Lancer le son'; }
    tick();
    const at = b.uid + ':' + b.n + b.phase + (b.play && me?.gain > 0 ? '+' : ''); if (b.phase === 'reveal' && moved !== at && moved && me?.gain > 0) Fx.send(document.querySelector('.gain'), document.querySelector('.board .me .sc') || document.querySelector('.board .sc'), '+' + me.gain); moved = at;
  };
  let moved = '', past = []; // past : les deux dernières chansons, pour l'annonce de la finale
  const scene = b => {
    const box = document.querySelector('[data-stage]'), s = secret(b) || ['', ''], open = b.phase === 'reveal' || sees(b), key = b.uid + ':' + b.n, d = box.querySelector('[data-deck]');
    if (d.dataset.key !== key) {
      if (opening(b) && b.phase === 'ready') Fx.splash('Finale', finale(b), [0, 1].map(i => (past[i] ? [Covers.svg(past[i]), Covers.ground(past[i])] : ['', `--g:${Fx.TINT[i]}`])), true);
      if (b.n === 0) past = []; if (s[2]) past = [s, ...past].slice(0, 2); d.dataset.key = key; const out = d.querySelector('[data-poster]');
      if (!out) d.innerHTML = deck(b, s);
      else { // chanson suivante : l'ancienne pochette s'en va, une nouvelle affiche se compose dessous
        out.removeAttribute('data-poster'); out.querySelector('[data-sleeve]').removeAttribute('data-sleeve'); out.classList.add('gone'); out.insertAdjacentHTML('beforebegin', poster(b, s));
        if (Fx.calm()) out.remove(); else out.animate([{ transform: 'translateX(-8%) scale(.86)', opacity: 1 }, { transform: 'translateX(-90%) rotate(-10deg) scale(.86)', opacity: 0 }], { duration: 360, easing: 'cubic-bezier(.32,.72,0,1)', fill: 'forwards' }).finished.catch(() => {}).then(() => out.remove());
      }
    }
    // Pendant un buzz : vert chez celui qui parle, rouge chez les autres. L'arbitre voit la couleur du joueur.
    const p = b.phase === 'buzz' ? b.players.findIndex(x => x.id === b.buzz) : -1, g = p < 0 ? Covers.ground(s) : sees(b) ? `--g:${Fx.TINT[hue(b.players[p], p) % Fx.TINT.length]};--t:#18191b` : b.buzz === S().me.id ? '--g:var(--yes);--t:#fff' : '--g:var(--no);--t:#fff'; if (box.dataset.g !== g) { box.dataset.g = g; document.documentElement.style.setProperty('--song', g.match(/--g:([^;]+)/)[1]); }
    box.className = `bstage is-${b.phase}${open ? ' open' : ''}${b.over ? ' over' : ''}`; put('[data-sleeve]', open ? Covers.real(s) : ''); put('[data-info]', stage(b, s));
  };
  const tick = () => {
    if (!document.querySelector('#bt')) return; const el = document.querySelector('[data-time]'), ring = document.querySelector('[data-ring]'), b = guest() ? live()?.bt : S().bt; if (!b) return;
    const left = b.phase === 'buzz' ? held : Math.max(0, due - now()), all = (guest() ? b.secs : span(b)) * 1000, short = b.mode !== 'write' ? 0 : guest() ? b.clip : clip(b), done = !!short && b.phase === 'play' && all - left > short * 1000;
    put('[data-sub]', done ? 'Extrait terminé' : b.total - b.n <= (b.fin ?? 1) && (b.fin ?? 1) > 1 ? 'Manche finale' : esc(b.name)); document.querySelector('.bstage')?.classList.toggle('over', !!b.over || done);
    const part = b.phase === 'ready' ? 1 : b.phase === 'reveal' ? 0 : Math.min(1, left / all), hot = b.phase === 'play' && !b.over && left < Math.min(5000, all / 3);
    if (el) { el.style.transform = `scaleX(${part.toFixed(4)})`; el.classList.toggle('hot', hot); }
    if (ring) ring.style.strokeDashoffset = (RING * (1 - part)).toFixed(1);
    document.querySelector('.bstage')?.classList.toggle('hot', hot);
    const c = document.querySelector('[data-count]'); if (c) { const v = b.phase === 'reveal' ? '' : b.over ? '?' : String(Math.max(1, Math.ceil(left / 1000))); if (c.textContent !== v) { c.textContent = v; if (v && (b.phase === 'ready' || b.phase === 'play' && +v < 4)) Fx.sfx('tick'); } }
    document.querySelectorAll('[data-ans]').forEach(e => { const s = Math.ceil((due - now()) / 1000), v = s > 0 ? String(s) : 'Temps écoulé'; if (e.textContent !== v) { e.textContent = v; e.classList.toggle('over', s <= 0); Fx.sfx('tick'); } });
    if (b.phase !== 'play' || b.over) return; if (!done) dance(hot);
    // Indice : à partir de la moitié du temps, treize carreaux sur seize s'en vont un par un et laissent voir la pochette floue.
    const box = b.clue && document.querySelector('[data-poster]'), n = box ? Math.floor((1 - left / (all / 2)) * 13.99) : 0;
    if (n > 0 && box.dataset.off !== String(n)) { box.dataset.off = n; box.classList.add('hint'); box.querySelectorAll('.tiles i').forEach(e => e.classList.toggle('off', +e.dataset.o < n)); }
  };

  const end = b => {
    const solos = Blind.ranking(b.players.map((p, i) => ({ ...p, i: hue(p, i) }))), T = b.teams && Blind.ranking(b.teams.map(([t, score]) => ({ id: 'e' + t, name: CREW[t], score, i: HUE[t], crew: t }))), l = T || solos, w = l.filter(p => p.rank === 1), me = mine(b), conf = !b.solo && w[0].score > 0 || b.record || b.pct >= 50 || b.daily && me.titles + me.artists >= 10 ? Fx.confetti() : '';
    const max = (k, min = 1) => { const m = Math.max(...solos.map(p => p[k])); return m >= min ? [m, solos.filter(p => p[k] === m)] : null; }, call = p => (p.crew !== undefined ? 'Les ' + p.name : p.id === S().me.id ? 'Toi' : esc(p.name)), names = x => x.map(call).join(' et ');
    const award = (t, r, d) => (r && r[1].length < 3 ? `<li><span class="faces">${r[1].map(p => avatar(p.name, p.i)).join('')}</span><div><b>${t} : ${names(r[1])}</b><br><span class="mute">${d(r[0])}</span></div></li>` : '');
    const awards = solos.length < 2 ? '' : award(b.voice ? 'Le plus en forme' : b.mode === 'gm' ? 'Le roi du buzzer' : 'Le plus rapide', max('fast'), n => (b.voice ? `${n} chanson${n > 1 ? 's' : ''} trouvée${n > 1 ? 's' : ''}` : b.mode === 'gm' ? `${n} bonne${n > 1 ? 's' : ''} réponse${n > 1 ? 's' : ''}` : `${n} fois premier à tout trouver`)) + award('L’oreille des titres', max('titles', 2), n => `${n} titres trouvés`) + award('L’ami des artistes', max('artists', 2), n => `${n} artistes trouvés`) + award('La plus belle série', max('best', 2), n => `${n} ${b.mode === 'gm' ? 'bonnes réponses' : 'chansons complètes'} de suite`);
    const none = b.hist.filter(h => !h.t.length && !h.a.length).length, pod = [l[1], l[0], l[2]];
    const final = 'bt' + b.uid; if (sung !== final) { sung = final; setTimeout(() => { if (state()?.phase === 'end') Fx.sfx('win'); }, b.solo || Fx.calm() ? 0 : 1500); }
    if (!window.claude) Fx.prepare(final, () => ({ bg: '#18191b', fg: '#fff', drawn: !!b.daily, dare: 'Tu fais mieux ?', /* défi : jamais les vraies pochettes, elles donneraient les réponses */ covers: b.daily ? TOPS.flatMap(t => t.songs.slice(0, 1)) : b.hist.map(h => BYID.get(h.id)).filter(Boolean).slice(0, 10), top: b.daily ? 'Défi du ' + frDay(b.daily) : b.name, url: ctx.site(), ...(b.solo ? { big: 170, title: b.daily ? `${me.titles + me.artists} sur 20` : `${b.pct} %`, sub: `${me.titles} titre${me.titles > 1 ? 's' : ''} et ${me.artists} artiste${me.artists > 1 ? 's' : ''} sur ${b.total} chansons`, grid: b.hist.length <= 20 ? b.hist.map(h => String(+!!h.t.length + +!!h.a.length)) : null } : { title: w.length > 1 ? 'Égalité\u00a0!' : T ? `Les ${w[0].name} gagnent\u00a0!` : `${w[0].name} gagne\u00a0!`, podium: l.slice(0, 3) }) }));
    const pic = window.claude ? `<button data-do="btcopy">${copied || 'Copier le résultat'}</button>` : '<button data-do="image">Partager en image</button>';
    // Les marches montent de la troisième à la première, chacun saute sur la sienne, puis le nom du gagnant arrive.
    const won = w[0].score > 0, rate = b.daily ? (me.titles + me.artists) * 5 : b.pct, CROWN = '<svg class="crown" viewBox="0 0 48 34" aria-hidden="true"><path d="M4 30 1 7l12 9L24 1l11 15 12-9-3 23Z"/></svg>';
    const podium = b.solo ? '' : `<ol class="podium">${pod.map((p, k) => (p ? `<li class="p${p.rank}" style="--o:${[1, 2, 0][k] - (l.length < 3 ? 1 : 0)}"><div class="up">${won && p.rank === 1 ? CROWN : ''}${avatar(p.name, p.i)}<b>${call(p)}</b></div><div class="step"><i>${p.rank}</i><span>${num(p.score)} point${Math.abs(p.score) > 1 ? 's' : ''}</span></div></li>` : '')).join('')}</ol>`;
    const head = b.daily ? `<p><b>Défi du ${frDay(b.daily)}</b></p><div class="pct"><span data-up="${me.titles + me.artists}">${me.titles + me.artists}</span><small> sur 20</small></div>${squares(b.grid)}<h1>${me.titles + me.artists >= 16 ? 'Oreille en or' : me.titles + me.artists >= 10 ? 'Bien joué' : 'À demain'}</h1><p>${days(S().daily?.streak || 1)}. Envoie ton score, tes amis ont les mêmes chansons.</p>` : b.solo ? `<p><b>${esc(b.name)}</b></p><div class="pct"><span data-up="${b.pct}">${b.pct}</span> %</div><h1>${b.record ? 'Nouveau record' : b.pct >= 80 ? 'Oreille en or' : b.pct >= 50 ? 'Bien joué' : 'À retenter'}</h1><p>${me.titles} titre${me.titles > 1 ? 's' : ''} et ${me.artists} artiste${me.artists > 1 ? 's' : ''} sur ${b.total} chansons, ${me.score} point${me.score > 1 ? 's' : ''}${!b.record && b.best ? `. Ton record ici : ${b.best} %` : ''}</p>${b.hist.length <= 30 ? squares(b.hist.map(h => String(+!!h.t.length + +!!h.a.length))) : ''}`
      : `<p><b>${esc(b.name)}</b></p><h1>${w[0].score <= 0 ? 'Personne ne gagne' : w.length > 1 ? 'Égalité !' : T ? (w[0].crew === me?.team ? 'Ton équipe gagne !' : `Les ${w[0].name} gagnent !`) : w[0].id === S().me.id ? 'Tu gagnes !' : `${esc(w[0].name)} gagne !`}</h1><p>${w[0].score <= 0 ? 'Aucun point marqué, une revanche s’impose.' : `${w.length > 1 ? names(w) + ' terminent à ' : T ? names(w) + ', avec ' : 'Avec '}${w[0].score} point${w[0].score > 1 ? 's' : ''}`}</p>${podium}`;
    return `<header class="champ bend podo${b.solo ? ' seul' : ''}" style="--g:${b.solo ? rate >= 80 ? '#ffd36b' : rate >= 50 ? '#d6e86a' : '#a9d4f5' : won ? Fx.TINT[w[0].i % Fx.TINT.length] : '#dfe2e6'};--t:#18191b">${conf}${head}<div class="btns">${b.daily ? `<button class="go" data-do="btday">${copied || 'Partager mon score'}</button>` : guest() ? '' : b.lucky ? '<button class="go" data-do="surprise">Autre surprise</button>' : '<button class="go" data-do="btagain">Rejouer</button>'}<button data-do="menu">${ctx.armed() === 'menu' ? 'Quitter la partie ?' : 'Menu'}</button>${pic}</div>${guest() ? '<p class="stay">Reste ici : si l’hôte relance, tu joues aussi.</p>' : ''}${b.solo ? '' : Fx.dock()}</header>
    <div class="wrap">${b.solo ? '' : `${T ? `<section><h2>Les équipes</h2><ol class="rank">${T.map(p => `<li><i>${p.rank}</i>${avatar(p.name, p.i)}<div><b>${call(p)}</b><span class="mute">${solos.filter(q => q.team === p.crew).map(q => (q.id === S().me.id ? 'Toi' : esc(q.name))).join(', ')}</span></div><strong>${num(p.score)}</strong></li>`).join('')}</ol></section>` : ''}<section><h2>${T ? 'Les joueurs' : 'Classement'}</h2><ol class="rank">${solos.map(p => `<li><i>${p.rank}</i>${avatar(p.name, p.i)}<div><b>${p.id === S().me.id ? 'Toi' : esc(p.name)}</b><span class="mute">${p.titles} titre${p.titles > 1 ? 's' : ''}, ${p.artists} artiste${p.artists > 1 ? 's' : ''}</span></div><strong>${num(p.score)}</strong></li>`).join('')}</ol></section>`}
    ${b.solo ? ages(b) : ''}${awards ? `<section><h2>Le palmarès</h2><ul class="rows">${awards}</ul></section>` : ''}
    <section><h2>Les chansons</h2>${none ? `<p class="mute" style="margin-bottom:8px">${none} chanson${none > 1 ? 's' : ''} que ${b.solo ? 'tu n’as pas' : 'personne n’a'} trouvée${none > 1 ? 's' : ''}.</p>` : ''}<ul class="rows">${b.hist.map(h => { const s = BYID.get(h.id); if (!s) return ''; const both = h.t.filter(n => h.a.includes(n)), half = [...h.t, ...h.a].filter(n => !both.includes(n)); return `<li>${window.claude ? Covers.mini(s) : ctx.heardCover(s)}<div><b>${esc(s[0])}</b><br><span class="mute">${esc(s[1])}${yearOf(s) ? ', ' + yearOf(s) : ''}</span><br><span class="mute">${b.solo ? `<i class="dot g${both.length ? 2 : half.length ? 1 : 0}"></i>` + (both.length ? 'Trouvée' : half.length ? 'Trouvée à moitié' : 'Ratée') : both.length ? 'Trouvée par ' + both.map(esc).join(', ') : half.length ? 'À moitié par ' + [...new Set(half)].map(esc).join(', ') : 'Personne'}</span></div></li>`; }).join('')}</ul></section>
    <div class="btns">${guest() ? '<button data-do="quit">Quitter la partie</button>' : b.solo ? '' : '<button data-do="btquit">Fermer le salon</button>'}</div></div>`;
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
    btteam: b => { const t = +b.dataset.t, id = S().me.id; if (guest()) { pick = { t, n: Math.max(Date.now(), (pick?.n || 0) + 1) }; const e = live()?.lob?.l.find(x => x[0] === id); if (e) e[2] = t; ctx.patch(); hello(); } else { lobby(); S().room.tm[id] = t; save(); ctx.patch(); tell(); } },
    btmove: b => { const id = b.dataset.id, n = set().teams; lobby(); const T = S().room.tm; T[id] = (T[id] + 1) % n; save(); ctx.patch(); tell(); document.querySelector(`.squad [data-id="${CSS.escape(id)}"]`)?.focus({ preventScroll: true }); },
    btmix: () => { const s = set(), l = crowd(s).map(x => x[0]); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } const k = Math.floor(Math.random() * s.teams); S().room.tm = Object.fromEntries(l.map((id, i) => [id, (i + k) % s.teams])); save(); ctx.patch(); tell(); },
    btbzz: b => { const k = +b.dataset.k; S().me.bz = k; save(); document.querySelectorAll('[data-do=btbzz]').forEach(e => e.setAttribute('aria-pressed', +e.dataset.k === k)); Fx.sfx('bz' + k); if (guest()) hello(); },
    btcut: b => { const T = S().room?.tm, n = set().locals.length; if (T) { for (let i = +b.dataset.i; i < n; i++) T['l' + i] = T['l' + (i + 1)]; delete T['l' + (n - 1)]; } change({ locals: set().locals.filter((_, i) => i !== +b.dataset.i) }); render(); tell(); },
    btbegin: () => begin(''), btnext: () => { if (S().bt?.phase === 'reveal' && now() - shownAt > 350) nextSong(); }, /* un double appui sur « Passer » ne saute pas la réponse */ btshow: () => { if (!early()) reveal(); },
    btbuzz: () => {
      const b = state(); if (b?.phase !== 'play' || b.mode !== 'gm' || buzz || first || mine(b)?.out) return;
      buzz = { s: b.seq, ms: spent(), at: now() }; paint(b); navigator.vibrate?.(40);
      if (!guest()) { press(S().me.id, buzz.ms, buzz.at); return patch(); }
      const me = buzz, send = () => { const p = state(); if (buzz === me && p?.phase === 'play' && !first?.ok) Room.send({ t: 'bz', k: p.uid + ':' + p.n, s: me.s, ms: me.ms, at: me.at }); };
      send(); setTimeout(send, 70); setTimeout(send, 220); /* un message perdu ne coûte plus trois secondes */ if (b.id) ring(S().me.id); hold(); hello(); patch();
    },
    btgive: b => floor(b.dataset.id), btjudge: b => { if (!early()) judge(b.dataset.k); }, btpeek: () => peek(), btvoice: b => { const li = b.closest('li'), up = b.getAttribute('aria-pressed') !== 'true', id = b.dataset.id; give(id, b.dataset.k); if (up) { const now = document.querySelector(`.board li[data-p="${CSS.escape(id)}"]`) || li; Fx.send(now.querySelector(`[data-k=${b.dataset.k}]`), now.querySelector('.sc'), '+' + (S().bt ? mult(S().bt) : 1)); } },
    btpt: b => { const p = S().bt.players[b.dataset.id]; if (p) { p.score += +b.dataset.v; save(); patch(); tell(); } },
    btsound: () => { if (lost) { cur = ''; sync(state()); return patch(); } blocked = false; start(); patch(); },
    btquit: () => { const b = S().bt; if (b && b.phase !== 'end' && (b.hist.length || people.size && S().room) && !ctx.arm('btquit')) return; if (b?.daily && b.phase !== 'end' && b.hist.length) noteDaily(b); if (S().room) ctx.closeRoom(); S().bt = null; go('home'); },
    btagain: () => { S().bt = null; if (S().room) S().room.open = true; go('btset'); tell(); },
    btcopy: async () => { const b = state(), l = Blind.ranking(b.players); try { await navigator.clipboard.writeText(b.solo ? `Blind test « ${b.name} » : ${b.pct} % de bonnes réponses` : b.teams ? `Blind test « ${b.name} »\n${Blind.ranking(b.teams.map(([t, score]) => ({ name: 'Les ' + CREW[t], score }))).map(p => `${p.rank}. ${p.name} : ${p.score}`).join('\n')}` : `Blind test « ${b.name} »\n${l.map(p => `${p.rank}. ${p.name} : ${p.score}`).join('\n')}`); copied = 'Copié'; } catch { copied = 'Copie refusée'; } render(); }
  };
  // Le buzz part quand le doigt touche, pas quand il se relève. Le clic qui suit ne compte pas une seconde fois.
  document.addEventListener('pointerdown', e => { const z = e.target.closest?.('.buzz'); if (z && !z.disabled && e.button === 0) acts.btbuzz(); }, true);
  const refresh = () => { const t = set().themes; document.querySelectorAll('.theme').forEach(e => e.setAttribute('aria-pressed', t.includes(e.dataset.k))); document.querySelectorAll('[data-do=btall]').forEach(e => { e.textContent = keys(e.dataset.z).every(k => t.includes(k)) ? 'Tout enlever' : 'Tout choisir'; }); BR.marks(on); ctx.fillBar('[data-pickbar]', bar()); };
  const onchange = e => { const k = { btmode: 'mode', btn: 'n', btlvl: 'lvl', btsecs: 'secs', btclue: 'clue', btplay: 'play', btsound: 'sound', btans: 'ans', btpen: 'pen', btbz: 'bz', btlock: 'lock', btteams: 'teams', btsum: 'tsum', btfin: 'fin', btclip: 'clip', btfx: 'fx' }[e.target.name]; if (!k) return false; const v = e.target.value, f = e.target.closest('.fold'); if (f) folds.add(f.dataset.fold); /* le navigateur annonce l'ouverture d'un volet un peu après */ change({ [k]: ['clue', 'play', 'bz', 'lock'].includes(k) ? v === '1' : ['n', 'secs', 'ans', 'pen', 'teams', 'fin', 'clip', 'fx'].includes(k) ? +v : v, ...(k === 'mode' ? { sound: v === 'write' ? 'all' : 'host' } : {}) }); render(); document.querySelector(`[name=${e.target.name}][value="${v}"]`)?.focus({ preventScroll: true }); tell(); return true; };
  const onsubmit = e => {
    if (e.target.id === 'bta') { const q = document.getElementById('btq'), v = q.value; q.value = ''; q.focus(); say(v); return true; }
    if (e.target.id === 'local') { const n = document.getElementById('lp').value.trim(); if (n) { change({ locals: [...set().locals, n].slice(0, 20) }); render(); tell(); document.getElementById('lp')?.focus(); } return true; }
    return false;
  };
  // Après un rechargement : on reprend au début de la chanson en cours, les scores sont gardés.
  const resume = () => { const b = S().bt; if (!b) return; if (b.phase === 'end') return; if (b.phase === 'reveal') { cur = ''; return void phase('reveal', b.mode === 'write' ? 4000 : 0); } if (b.mode === 'write') b.round = {}; else Object.values(b.round).forEach(r => { delete r.bz; }); /* maître du jeu : les points déjà donnés restent cochés */ b.buzz = null; b.over = false; cur = ''; phase('ready', READY); };
  // Partie surprise : dix chansons très connues d'un thème tiré au sort.
  const surprise = k => { if (S().room) ctx.closeRoom(); unlock(); begin('', k); };
  // Infos du salon reçues par un invité, vérifiées.
  const unlob = m => { const n = Number.isInteger(m?.n) && m.n > 1 && m.n < 5 ? m.n : 0; return { buzz: !!m?.buzz, n, l: n ? m.l.slice(0, 60).map(x => [text(x[0], 40), text(x[1], 20), Number.isInteger(x[2]) && x[2] >= 0 && x[2] < n ? x[2] : 0]) : [] }; };
  return { lobby, unlob, sign, signed, squads, surprise, home, mount, daily, setup, ready, view, waiting, patch, sync: () => sync(state()), hush, heard, buzzed, pub, unpack, receive, outbox, acts, onchange, onsubmit, resume, TOTAL, name: () => listName(set().themes) };
};
