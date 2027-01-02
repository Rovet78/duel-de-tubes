// Pure tournament logic: no DOM, tested by test.js.
const Engine = (() => {
  // Standard seeding: 1 meets the last, and the best two can only meet in the final.
  const seedOrder = size => {
    let o = [0];
    while (o.length < size) o = o.flatMap(s => [s, o.length * 2 - 1 - s]);
    return o;
  };
  const shuffle = (list, rnd = Math.random) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  // Tirage dans un thème trié par popularité : les plus connues sortent plus souvent, un artiste revient deux fois au plus, les chansons des dernières parties sortent moins.
  const id = s => (s[0] + '|' + s[1]).toLowerCase();
  const sample = (list, n, rnd = Math.random, recent = []) => {
    const old = new Set(recent), l = list.map((s, i) => [Math.pow(rnd(), 1 / ((1 + 2 * (1 - i / list.length)) * (old.has(id(s)) ? .3 : 1))), s]).sort((a, b) => b[0] - a[0]).map(x => x[1]), seen = {}, out = [], rest = [];
    for (const s of l) { const a = s[1].toLowerCase(); seen[a] = (seen[a] || 0) + 1; (seen[a] > 2 ? rest : out).push(s); }
    return [...out, ...rest].slice(0, n);
  };
  // songs: [title, artist][]. Missing places become byes for the first songs of the draw.
  const create = (name, songs, { random = false, votes = false } = {}, rnd) => {
    if (songs.length < 2) throw new Error('Il faut au moins 2 titres');
    const size = 2 ** Math.ceil(Math.log2(songs.length));
    const order = shuffle(songs.map((_, i) => i), rnd);
    const draw = random ? order : songs.map((_, i) => i);
    const slots = seedOrder(size).map(s => (s < draw.length ? draw[s] : null));
    // Premier tour : on évite d'opposer deux chansons du même artiste quand un échange le permet.
    const by = i => (songs[i]?.[1] || '').toLowerCase(), clash = (a, b) => a !== null && b !== null && a !== undefined && by(a) && by(a) === by(b), half = size / 2;
    for (let m = 0; m < half; m++) if (clash(slots[m * 2], slots[m * 2 + 1])) for (let k = 1; k < half; k++) { const j = (m + k) % half, x = slots[m * 2 + 1], y = slots[j * 2 + 1]; if (y !== null && !clash(slots[m * 2], y) && !clash(slots[j * 2], x)) { slots[m * 2 + 1] = y; slots[j * 2 + 1] = x; break; } }
    const wins = [];
    for (let n = size / 2; n >= 1; n /= 2) wins.push(Array(n).fill(null));
    const g = { name, songs, random, votes, slots, wins, scores: {}, log: [], tally: [0, 0] };
    wins[0].forEach((_, m) => { const [a, b] = pair(g, 0, m); if (b === null) wins[0][m] = a; else if (a === null) wins[0][m] = b; });
    return g;
  };
  const pair = (g, r, m) => { const src = r ? g.wins[r - 1] : g.slots; return [src[m * 2], src[m * 2 + 1]]; };
  const next = g => {
    for (let r = 0; r < g.wins.length; r++) { const m = g.wins[r].indexOf(null); if (m >= 0) return { r, m, pair: pair(g, r, m) }; }
    return null;
  };
  const choose = (g, side) => {
    const d = next(g); if (!d) return;
    g.wins[d.r][d.m] = d.pair[side];
    if (g.votes && g.tally[0] + g.tally[1]) g.scores[d.r + '-' + d.m] = [...g.tally];
    g.log.push([d.r, d.m]); g.tally = [0, 0];
  };
  const undo = g => {
    const last = g.log.pop(); if (!last) return;
    g.wins[last[0]][last[1]] = null; delete g.scores[last.join('-')]; if (g.ballots) delete g.ballots[last.join('-')]; if (g.times) delete g.times[last.join('-')]; g.tally = [0, 0];
  };
  // Partie entre amis : g.ballots['tour-duel'] = { joueur: [côté, vote double] }, g.names = { joueur: prénom }.
  const jokers = n => (n > 32 ? 3 : n > 16 ? 2 : 1);
  const jokersLeft = (g, id) => jokers(g.songs.length) - Object.values(g.ballots || {}).filter(b => b[id]?.[1]).length;
  const stats = g => {
    const duels = Object.entries(g.ballots || {}).filter(([, b]) => Object.keys(b).length), ids = [...new Set(duels.flatMap(([, b]) => Object.keys(b)))];
    const pairs = [], follow = ids.map(() => [0, 0]), split = [];
    ids.forEach((a, i) => ids.slice(i + 1).forEach((b, j) => { let same = 0, all = 0; for (const [, v] of duels) if (v[a] && v[b]) { all++; same += v[a][0] === v[b][0]; } if (all) pairs.push([i, i + 1 + j, same, all]); }));
    for (const [k, v] of duels) {
      const [r, m] = k.split('-').map(Number), p = pair(g, r, m), side = p.indexOf(g.wins[r][m]), who = [[], []];
      ids.forEach((id, i) => { if (v[id]) { who[v[id][0]].push(i); follow[i][1]++; follow[i][0] += v[id][0] === side; } });
      if (who[0].length && who[1].length) split.push({ r, m, p, who, gap: Math.abs(who[0].length - who[1].length) / (who[0].length + who[1].length) });
    }
    pairs.sort((x, y) => y[2] / y[3] - x[2] / x[3] || y[3] - x[3]); split.sort((x, y) => x.gap - y.gap || y.r - x.r || x.m - y.m);
    return { players: ids.map(id => [id, g.names?.[id] || 'Joueur']), pairs, follow, split: split.slice(0, 4).map(s => [s.p[0], s.p[1], s.who[0], s.who[1]]) };
  };
  // Les adversaires déjà battus par une chanson, du premier tour au dernier.
  const beaten = (g, i) => g.wins.flatMap((ms, r) => { const m = ms.indexOf(i), o = m < 0 ? null : pair(g, r, m).find(v => v !== i); return o === null || o === undefined ? [] : [o]; });
  // Faits marquants : la plus grosse surprise (listes classées seulement), le choix le plus long, la durée. g.times['tour-duel'] = millisecondes.
  const facts = g => {
    const out = { duels: g.log.length, time: 0, upset: null, hard: null };
    for (const [r, m] of g.log) {
      const w = g.wins[r][m], p = pair(g, r, m), l = p[0] === w ? p[1] : p[0], t = g.times?.[r + '-' + m] || 0; out.time += t;
      if (g.ranked && w - l >= Math.max(4, g.songs.length / 4) && w - l > (out.upset ? out.upset[0] - out.upset[1] : 0)) out.upset = [w, l];
      if (t > 8000 && t > (out.hard?.[2] || 0)) out.hard = [w, l, t];
    }
    return out;
  };
  // Mon classement complet. Une chanson battue est derrière celle qui l'a battue ; entre deux que rien ne départage, on pose la question.
  // extra : réponses déjà données, [gagnante, perdante]. Renvoie { top: [...], ask: [a, b] ou null, left: questions restantes au plus }.
  const top = (g, n = 10, extra = []) => {
    const won = new Map(), add = (w, l) => { if (!won.has(w)) won.set(w, new Set()); won.get(w).add(l); };
    g.wins.forEach((ms, r) => ms.forEach((w, m) => { const p = pair(g, r, m); if (w !== null && !p.includes(null)) add(w, p.find(v => v !== w)); }));
    extra.forEach(([w, l]) => add(w, l));
    // a est-elle déjà devant b, directement ou par une chaîne de victoires ?
    const over = (a, b) => { const seen = new Set([a]), todo = [a]; while (todo.length) for (const x of won.get(todo.pop()) || []) { if (x === b) return true; if (!seen.has(x)) { seen.add(x); todo.push(x); } } return false; };
    const weight = i => { const seen = new Set(), todo = [i]; while (todo.length) for (const x of won.get(todo.pop()) || []) if (rest.has(x) && !seen.has(x)) { seen.add(x); todo.push(x); } return seen.size; };
    const far = i => g.wins.filter(ms => ms.includes(i)).length, all = [...new Set(g.slots.filter(i => i !== null))], out = [], rest = new Set(all); let ask = null, left = 0;
    const size = Math.min(n, all.length);
    while (out.length < size) {
      // Candidates à la place suivante : celles que personne parmi les restantes n'a battues.
      const free = [...rest].filter(i => ![...rest].some(o => o !== i && over(o, i))).sort((a, b) => far(b) - far(a) || a - b);
      if (!free.length) break; // réponses contradictoires : impossible par construction
      if (free.length > 1) left += Math.ceil(Math.log2(free.length) + .5); if (free.length > 1 && !ask) ask = [...free].sort((a, b) => weight(a) - weight(b)).slice(0, 2); // les deux moins testées : deux fois moins de questions
      out.push(free[0]); rest.delete(free[0]);
    }
    return { top: out, ask, left };
  };
  const champion = g => g.wins[g.wins.length - 1][0];
  const roundName = (g, r) => { const n = g.wins[r].length; return n === 1 ? 'Finale' : n === 2 ? 'Demi-finales' : n === 4 ? 'Quarts de finale' : n + 'es de finale'; };
  // "Title - Artist" per line; the last " - " separates them.
  const parse = text => {
    const seen = new Set();
    return text.split('\n').map(l => l.trim().replace(/^\d{1,3}[.)]\s+/, '')).filter(Boolean).map(l => {
      const i = Math.max(l.lastIndexOf(' - '), l.lastIndexOf(' – '));
      return i > 0 ? [l.slice(0, i).trim(), l.slice(i + 3).trim()] : [l, ''];
    }).filter(s => { const k = s.join('|').toLowerCase(); return !seen.has(k) && seen.add(k); });
  };
  return { seedOrder, shuffle, sample, create, pair, next, choose, undo, jokers, jokersLeft, stats, beaten, facts, top, champion, roundName, parse };
})();
if (typeof module !== 'undefined') module.exports = Engine;
