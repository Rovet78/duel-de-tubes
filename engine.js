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
  // songs: [title, artist][]. Missing places become byes for the first songs of the draw.
  const create = (name, songs, { random = false, votes = false } = {}, rnd) => {
    if (songs.length < 2) throw new Error('Il faut au moins 2 titres');
    const size = 2 ** Math.ceil(Math.log2(songs.length));
    const order = shuffle(songs.map((_, i) => i), rnd);
    const draw = random ? order : songs.map((_, i) => i);
    const slots = seedOrder(size).map(s => (s < draw.length ? draw[s] : null));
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
    g.wins[last[0]][last[1]] = null; delete g.scores[last.join('-')]; g.tally = [0, 0];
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
  return { seedOrder, shuffle, create, pair, next, choose, undo, champion, roundName, parse };
})();
if (typeof module !== 'undefined') module.exports = Engine;
