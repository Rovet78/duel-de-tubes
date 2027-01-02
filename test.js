// Lancer : node test.js (15 s) ou « node test.js complet » pour comparer beaucoup plus de titres entre eux (quelques minutes)
const assert = require('assert'), E = require('./engine.js'), T = require('./data.js');
assert.equal(T.length, 10);
for (const t of T) { assert.equal(t.songs.length, 32, t.id); assert(t.songs.every(s => s.length === 2 && s[0] && s[1]), t.id); assert.equal(new Set(t.songs.map(String)).size, 32, t.id); }
assert.deepEqual(E.seedOrder(8), [0, 7, 3, 4, 1, 6, 2, 5]);
for (let n = 2; n <= 128; n++) for (const random of [false, true]) {
  const g = E.create('x', Array.from({ length: n }, (_, i) => ['t' + i, 'a']), { random });
  let k = 0, d;
  while ((d = E.next(g))) { assert(d.pair.every(v => v !== null) && d.pair[0] !== d.pair[1]); E.choose(g, Math.random() < .5 ? 0 : 1); k++; }
  assert.equal(k, n - 1); assert(E.champion(g) !== null);
  while (g.log.length) E.undo(g);
  assert.equal(E.champion(g), null); assert(E.next(g));
}
const g = E.create('x', T[0].songs); // best seed always wins => 1 vs 2 in the final
while (E.next(g).r < 4) { const p = E.next(g).pair; E.choose(g, p[0] < p[1] ? 0 : 1); }
assert.deepEqual([...E.next(g).pair].sort(), [0, 1]);
assert.deepEqual(E.parse('1. A-ha - B\nX - Y - Z\n\nSeul\nseul\n99 Luftballons - Nena'), [['A-ha', 'B'], ['X - Y', 'Z'], ['Seul', ''], ['99 Luftballons', 'Nena']]);
assert.equal(T.BIG.length, 7);
for (const t of T.BIG) { assert.equal(t.songs.length, 64, t.id); assert.equal(new Set(t.songs.map(s => String(s).toLowerCase())).size, 64, t.id); }
{ // compatibilité et votes doubles
  const h = E.create('x', Array.from({ length: 4 }, (_, i) => ['t' + i, 'a'])); h.names = { a: 'A', b: 'B', c: 'C' }; h.ballots = {};
  for (const [side, v] of [[0, { a: [0, 0], b: [0, 0], c: [1, 0] }], [1, { a: [1, 1], b: [0, 0] }], [0, { a: [0, 0], b: [0, 0], c: [1, 0] }]]) { const d = E.next(h); h.ballots[d.r + '-' + d.m] = v; E.choose(h, side); }
  const st = E.stats(h);
  assert.deepEqual(st.pairs, [[0, 1, 2, 3], [0, 2, 0, 2], [1, 2, 0, 2]]); assert.deepEqual(st.follow, [[3, 3], [2, 3], [0, 2]]); assert.equal(st.split.length, 3);
  assert.equal(E.jokersLeft(h, 'a'), 0); assert.equal(E.jokersLeft(h, 'b'), 1); E.undo(h); E.undo(h); assert.equal(E.jokersLeft(h, 'a'), 1); assert.equal(E.stats(h).pairs[0][3], 1);
}
{ // adversaires battus, faits marquants, tirage sans répétition
  const h = E.create('x', Array.from({ length: 8 }, (_, i) => ['t' + i, 'a' + i])); h.ranked = true; h.times = {};
  while (E.next(h)) { const d = E.next(h); h.times[d.r + '-' + d.m] = d.r === 1 ? 20000 : 1000; E.choose(h, d.pair[0] > d.pair[1] ? 0 : 1); }
  const w = E.champion(h), f = E.facts(h); assert.equal(w, 7); assert.equal(E.beaten(h, w).length, 3); assert(E.beaten(h, w).every(i => i !== w && i !== null)); assert.deepEqual(E.beaten(h, 0), []);
  assert.deepEqual(f.upset, [7, 0]); assert.equal(f.hard[2], 20000); assert.equal(f.duels, 7); assert.equal(f.time, 45000);
  E.undo(h); assert.equal(Object.keys(h.times).length, 6); assert.equal(E.beaten(h, 7).length, 2);
  const by = E.create('x', Array.from({ length: 5 }, (_, i) => ['t' + i, 'a'])); while (E.next(by)) E.choose(by, 0); assert(E.beaten(by, E.champion(by)).length < 3); assert.equal(E.facts(by).upset, null);
  const l = Array.from({ length: 200 }, (_, i) => ['t' + i, 'a' + i]), first = E.sample(l, 40), old = first.map(s => s.join('|')), again = n => { let k = 0; for (let i = 0; i < 40; i++) k += E.sample(l, 40, Math.random, n).filter(s => old.includes(s.join('|'))).length; return k; };
  assert(again(old) < again([]) * .6); assert.equal(E.sample(l.slice(0, 20), 40, Math.random, old).length, 20);
}
console.log('OK');
{ // blind test
  const B = require('./blind.js'), { SONGS: all, THEMES, LIBRARY: L } = require('./library.js');
  for (const q of ['Last Christmas par Wham', 'Last Christmas by Wham!', 'Last Christmas de Wham']) { const c = B.check(q, ['Last Christmas', 'Wham!']); assert(c.t && c.a, q); }
  assert.equal(new Set(all.map(s => s[2])).size, all.length); assert.equal(new Set(all.map(s => (s[0] + '|' + s[1]).toLowerCase())).size, all.length);
  assert(all.every(s => s[0] && s[1] && s[2] > 0 && s[3] >= 1930 && s[3] <= 2026 && 'fw'.includes(s[4])));
  assert.deepEqual(THEMES.map(t => t.k), Object.keys(L)); assert(Object.values(L).every(l => l.length > 15));
  { // les titres des tops ont tous un extrait connu
    const src = require('fs').readFileSync(__dirname + '/deezer.js', 'utf8'), D = new Function(src + ';return DEEZER')(), lib = new Set(all.map(s => (s[0] + '|' + s[1]).toLowerCase()));
    for (const t of [...T, ...T.BIG]) for (const s of t.songs) { const k = s.join('|').toLowerCase(); assert(D[k] || lib.has(k), 'top sans extrait : ' + k); }
  }
  for (let y = 1960; y < 2026; y++) assert(L['y ' + y], 'année sans thème : ' + y);
  for (const k of ['rap', 'rap 1990', 'rap 2000', 'rap 2010', 'rap 2020']) assert(L[k], k);
  { // niveaux, tirage dans un thème, premier tour sans duel d'un artiste contre lui-même
    const n = l => B.pool(L, ['fr 1980'], l).length; assert.equal(n('easy') + n('hard'), n('mix')); assert.equal(B.pool(L, ['fr 1980', 'variete']).length, new Set([...L['fr 1980'], ...L.variete]).size);
    const o = E.sample(L['fr 1980'], 64); assert.equal(new Set(o.map(s => s[2])).size, 64);
    const g = E.create('x', [['a', 'X'], ['b', 'Y'], ['c', 'Z'], ['d', 'X']]); for (let m = 0; m < 2; m++) { const p = E.pair(g, 0, m); assert.notEqual(g.songs[p[0]][1], g.songs[p[1]][1]); }
    const all2 = Object.keys(L); for (let i = 0; i < 200; i++) { const d = B.draw(L, E.shuffle(all2).slice(0, 5), 40, []); assert.equal(new Set(d.map(s => s[2])).size, 40); }
  }
  for (const s of all) { const c = (q, t, a) => { const r = B.check(q, s); assert(r.t === t || !t, q + ' / ' + s); assert(r.a === a || !a, q + ' / ' + s); }; c(s[0], true, false); c(s[1], false, true); c(s[0] + ' ' + s[1], true, true); c(s[1] + ' - ' + s[0], true, true); }
  const ok = (q, s, t, a) => { const r = B.check(q, s); assert.deepEqual([r.t, r.a], [t, a], q); };
  ok('laventurié', ['L’aventurier', 'Indochine'], true, false); ok('indochinne aventurier', ['L’aventurier', 'Indochine'], true, true); ok('goldman', ['Je marche seul', 'Jean-Jacques Goldman'], false, true);
  ok('sweet dreams', ['Sweet Dreams (Are Made of This)', 'Eurythmics'], true, false); ok('mambo number 5', ['Mambo No. 5 (A Little Bit of…)', 'Lou Bega'], true, false); ok('police', ['Roxanne', 'The Police'], false, true);
  ok('gims', ['Bella', 'Maître Gims'], false, true); ok('la', ['La lettre', 'Renan Luce'], false, false); ok('', ['La lettre', 'Renan Luce'], false, false); ok('beyonce halo', ['Halo', 'Beyoncé'], true, true); ok('michel', ['Le France', 'Michel Sardou'], false, false); ok('madona', ['Vogue', 'Madonna'], false, true);
  assert(B.check('indochien', ['x', 'Indochine']).a || B.check('indochien', ['x', 'Indochine']).near);
  // un mot courant seul ne désigne pas un artiste ; le nom de famille et le nom complet, si
  for (const [q, a] of [['punk', 'Daft Punk'], ['boys', 'The Beach Boys'], ['girls', 'Spice Girls'], ['amour', 'Chagrin d’amour'], ['gang', 'Kool et The Gang'], ['crew', 'Saïan Supa Crew'], ['people', 'Village People'], ['machine', 'Zouk Machine'], ['system', 'Magic System'], ['minds', 'Simple Minds'], ['roses', 'Guns N’ Roses'], ['brothers', 'The Doobie Brothers'], ['sisters', 'The Pointer Sisters']]) ok(q, ['x', a], false, false);
  for (const [q, a] of [['jackson', 'Michael Jackson'], ['goldman', 'Jean-Jacques Goldman'], ['king', 'Ben E. King'], ['daft punk', 'Daft Punk'], ['beach boys', 'The Beach Boys'], ['the gang', 'The Gang'], ['kool', 'Kool et The Gang'], ['police', 'The Police']]) ok(q, ['x', a], false, true);
  assert.equal(all.find(s => s[0] === 'Another Love' && s[1] === 'Tom Odell')[3], 2013); assert(L['y 2013'].some(s => s[0] === 'Another Love') && !L['y 2025'].some(s => s[0] === 'Another Love'));
  // faux positifs : le titre d'une autre chanson ne doit presque jamais passer
  let bad = [], pairs = 0; for (const s of all.filter((_, i) => process.argv[2] === 'complet' ? i % 4 === 0 : i % 60 === 0)) for (const q of all) if (++pairs && s !== q && s[0] !== q[0] && B.check(q[0], s).t) bad.push(q[0] + ' > ' + s[0]);
  console.log('confusions de titres', bad.length, bad.slice(0, 12).join(' ; ')); assert(bad.length / pairs < 4e-5); // 40 pour un million de comparaisons, le seuil d'origine
  const d = B.draw(L, ['fr 1980', 'w 1990'], 30); assert.equal(new Set(d.map(s => s[2])).size, 30); assert.equal(d.filter(s => L['fr 1980'].includes(s)).length, 15);
  assert.deepEqual(B.daily(L, '2027-01-02'), B.daily(L, '2027-01-02')); assert.notDeepEqual(B.daily(L, '2027-01-02'), B.daily(L, '2027-01-03')); assert.equal(new Set(B.daily(L, '2027-01-02').map(s => s[2])).size, 10);
  assert.equal(B.streak(null, '2027-01-01'), 1); assert.equal(B.streak({ day: '2026-12-31', streak: 4 }, '2027-01-01'), 5); assert.equal(B.streak({ day: '2026-12-30', streak: 4 }, '2027-01-01'), 1);
  const P = { a: B.player('A'), b: B.player('B') }; let r;
  for (let i = 0; i < 3; i++) r = B.settle(P, { a: { t: 1, a: 1, ms: 5 }, b: { t: 1, ms: 1 } }, i === 2 ? 2 : 1);
  assert.equal(r.a.gain, 8); assert.equal(P.a.score, 14); assert.equal(P.b.score, 4); assert.deepEqual(B.ranking([{ score: 1 }, { score: 3 }, { score: 3 }]).map(p => p.rank), [1, 1, 3]);

  // intro éclair : 4, 3, 2 puis 1 point pour le titre, toujours 1 pour l'artiste
  { const F = { a: B.player('A'), b: B.player('B') }, x = B.settle(F, { a: { t: 1, a: 1, st: 0, ms: 1 }, b: { t: 1, st: 3, ms: 2 } }, 1, 'flash'); assert.deepEqual([x.a.gain, x.b.gain], [5, 1]); assert.equal(B.settle(F, { a: { t: 1, st: 1 } }, 2, 'flash').a.gain, 6);
    assert.deepEqual([0, 5999, 6000, 13999, 14000, 24999, 25000, 41999].map(ms => B.flash(ms).i), [0, 0, 1, 1, 2, 2, 3, 3]); }
  // la frise : un an de tolérance, et la ligne reste toujours rangée
  { const l = [[1, 1980], [2, 1990], [3, 1990], [4, 2005]]; assert(B.fits(l, 1, 1985) && !B.fits(l, 0, 1985) && !B.fits(l, 2, 1985)); assert([1, 2, 3].every(s => B.fits(l, s, 1990)) && !B.fits(l, 4, 1990) && B.fits(l, 4, 2004) && B.fits(l, 0, 1981) && !B.fits(l, 5, 2020) && !B.fits(l, -1, 1900));
    for (let i = 0; i < 300; i++) { let k = []; for (let n = 0; n < 12; n++) { const y = 1960 + Math.floor(Math.random() * 65), good = Array.from({ length: k.length + 1 }, (_, s) => s).filter(s => B.fits(k, s, y)); assert(good.length, 'aucune bonne place'); k = B.insert(k, n, y); } assert(k.every((x, n) => !n || k[n - 1][1] <= x[1])); }
    const F = { a: B.player('A') }; let g; for (let i = 0; i < 3; i++) g = B.settle(F, { a: { ok: true } }, 1, 'frise').a.gain; assert.equal(g, 3); assert.equal(F.a.dates, 3); assert.equal(B.settle(F, { a: { ok: false } }, 1, 'frise').a.gain, 0); }
  // soirée : quatre manches qui se suivent sans trou, la finale compte double
  for (const d of [true, false]) for (const n of [3, 5, 8, 10]) { const p = B.program('soiree', n, 30, d); assert.equal(p.length, 4); assert.equal(p[3].x, 2); assert.equal(p.some(x => x.k === 'frise'), d); const all = p.reduce((s, x) => s + x.n, 0); for (let i = 0, was = 0; i < all; i++) { const x = B.roundAt(p, i); assert(x.from <= i && i <= x.to && x.i >= was && x.i - was < 2); was = x.i; } }
  // équipes : équilibrées, les choix sont respectés, la réponse d'un seul vaut pour tous
  { const ids = [...'abcdefg'], s = B.share(ids, 3, { a: 2, b: 2, c: 9 }), n = [0, 1, 2].map(k => ids.filter(i => s[i] === k).length); assert.equal(s.a, 2); assert.equal(s.b, 2); assert(Math.max(...n) - Math.min(...n) < 2); }
  // top 10 : avec un goût constant, le classement final est exact et pose un nombre raisonnable de questions
  for (const size of [8, 16, 32, 64]) for (let i = 0; i < 25; i++) { const g = E.create('x', Array.from({ length: size }, (_, k) => ['t' + k, 'a' + k])), love = E.shuffle([...Array(size).keys()]), better = (x, y) => love[x] < love[y]; let d; while ((d = E.next(g))) E.choose(g, better(d.pair[0], d.pair[1]) ? 0 : 1); const extra = []; let q = 0, x; while ((x = E.top(g, 10, extra)).ask) { const [p, r] = x.ask; extra.push(better(p, r) ? [p, r] : [r, p]); assert(++q < 90, 'trop de questions'); } assert.deepEqual(x.top, [...love.keys()].sort((p, r) => love[p] - love[r]).slice(0, Math.min(10, size))); }
  // Noël ne sort que dans son thème, et chaque nouveau thème a de quoi jouer
  for (const k in L) if (k !== 'noel') assert(!L[k].some(s => s[5].includes('N')), 'Noël dans ' + k); for (const k of ['metal', 'indie', 'punk', 'reggae', 'afro', 'jazz', 'kpop', 'zouk', 'rai', 'boys', 'musical', 'eurovision', 'noel']) assert(L[k].length > 15, k);
}
{
  const B = require('./blind.js');
  // bruits : le choix de chacun est gardé, les autres en ont un différent tant qu'il en reste
  assert.deepEqual(B.noises([null, 0, null, 5], 12), [1, 0, 2, 5]); assert.equal(new Set(B.noises(Array(12).fill(null), 12)).size, 12); assert(B.noises(Array(20).fill(null), 12).every(k => k >= 0 && k < 12)); assert.deepEqual(B.noises([99, -1], 12), [0, 1]);
}
console.log('OK blind test');
(async () => { // hors ligne : la nouvelle page ne remplace l'ancienne que si tous ses fichiers sont là
  const HOME = 'https://x.test/jeu/', src = require('fs').readFileSync(__dirname + '/sw.js', 'utf8'), url = r => r.url || String(r);
  const page = v => `<meta name="qr" content="qr.js?v=${v}"><script src="app.js?v=${v}"></script>`;
  const run = async fail => {
    const m = new Map([[HOME, new Response(page(1))], [HOME + 'qr.js?v=1', 0], [HOME + 'app.js?v=1', 0], [HOME + 'vieux.js?v=0', 0]]);
    const c = { match: async r => { const v = m.get(url(r)); return v instanceof Response ? v.clone() : v; }, put: async (r, v) => { m.set(url(r), v); }, keys: async () => [...m.keys()].map(u => ({ url: u })), delete: async r => m.delete(url(r)), add: async u => { if (u.includes(fail)) throw Error('réseau'); m.set(u, 0); } };
    const keep = new Function('self', 'caches', src + ';return keep')({ location: HOME + 'sw.js', addEventListener() {} }, { open: async () => c });
    await keep(new Response(page(2))).catch(e => assert.equal(e.message, 'réseau'));
    return [await m.get(HOME).clone().text(), [...m.keys()].map(u => u.slice(HOME.length)).sort()];
  };
  assert.deepEqual(await run('rien'), [page(2), ['', 'app.js?v=1', 'app.js?v=2', 'qr.js?v=1', 'qr.js?v=2']]);
  const [html, keys] = await run('app.js'); assert.equal(html, page(1)); assert(['app.js?v=1', 'qr.js?v=1', 'vieux.js?v=0'].every(k => keys.includes(k)));
  console.log('OK hors ligne');
})();
