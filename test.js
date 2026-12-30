// Lancer : node test.js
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
console.log('OK');
