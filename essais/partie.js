// Vraies parties jouées toutes seules. Tout : node essais/partie.js      Un seul scénario : node essais/partie.js points
// Les captures d'écran vont dans essais/captures/<scénario>/ : à regarder après chaque changement de design.
const path = require('path'), { spawn } = require('child_process'), { bench, wait } = require('./outils.js');
const ALL = ['points', 'temps', 'tele', 'solo'], only = process.argv[2];

if (!only) {
  Promise.all(ALL.map(s => new Promise(r => { let t = ''; const p = spawn(process.execPath, [__filename, s]); p.stdout.on('data', d => { t += d; }); p.stderr.on('data', d => { t += d; }); p.on('close', c => { console.log(`— ${s}\n${t.trim()}`); r(c); }); }))).then(l => { const bad = l.filter(Boolean).length; console.log(bad ? `\n${bad} scénario(s) en échec` : '\nOK parties'); process.exit(bad ? 1 : 0); });
} else if (!ALL.includes(only)) { console.log('Scénarios : ' + ALL.join(', ')); process.exit(1); }
else (async () => {
  let fail = 0; const ok = (c, t) => { console.log((c ? 'ok    ' : 'RATÉ  ') + t); if (!c) fail++; };
  const b = await bench({ direct: only !== 'temps', out: path.join(__dirname, 'captures', only) });
  const stop = setTimeout(async () => { console.log('RATÉ  trop long'); await b.close(); process.exit(1); }, 60000);
  const ready = `document.querySelector('.is-play .onde') && document.querySelector('.buzz:not(:disabled)')`;
  const score = (g, n) => g.js(`+[...document.querySelectorAll('.board li')].find(l=>l.querySelector('.nm').textContent==='${n}').querySelector('.sc').lastChild.textContent`);
  const theme = async g => { await g.click('[data-v=blind]'); await g.until(`document.querySelector('.theme[data-do=bttheme]')`); await g.click('.theme[data-do=bttheme]'); await wait(200); };
  // Un hôte qui joue aussi, deux invités, mode « Avec buzzers ».
  const start = async (secs = 30) => {
    const H = await b.phone('Alex'); await theme(H); await H.click('[data-do=btroom]'); await wait(200);
    await H.js(`(()=>{const i=document.querySelector('#hname');i.value='Alex';i.dispatchEvent(new Event('input',{bubbles:true}))})()`);
    for (const [n, v] of [['btmode', 'gm'], ['btplay', '1'], ['btsecs', secs]]) await H.js(`(()=>{const e=document.querySelector('[name=${n}][value="${v}"]');e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))})()`);
    const code = await H.js(`document.querySelector('.bigcode').textContent`);
    const [A, B] = await Promise.all(['Léa', 'Max'].map(async n => { const g = await b.phone(n, '#' + code); await g.until(`document.querySelector('#jname')`); await g.js(`document.querySelector('#jname').value='${n}'`); await g.click('#join .go'); return g; }));
    ok(await H.until(`document.querySelectorAll('[data-people] li').length>=3`), 'deux invités dans le salon'); await wait(3000);
    await H.click('[data-do=btbegin]'); ok((await Promise.all([H, A, B].map(g => g.until(ready)))).every(Boolean), 'la partie démarre partout'); await wait(1200); return [H, A, B];
  };
  const next = async (H, l) => { await wait(400); await H.click('[data-do=btnext]'); ok((await Promise.all(l.map(g => g.until(ready)))).every(Boolean), 'chanson suivante'); await wait(700); };
  try {
    if (only === 'points') {
      const l = await start(), [H, A, B] = l; await A.shot('musique');
      ok(await A.has('.quiet') && !(await A.js(`document.querySelector('.board').offsetParent`)), 'scores cachés pendant la musique');
      await A.buzz(); await Promise.all([A.shot('a-toi'), B.shot('parole'), H.shot('maitre')]);
      ok(await A.has('#bt.yes') && await B.has('#bt.no') && await H.has('#bt.no'), 'vert chez Léa, rouge chez les autres'); ok(await score(H, 'Léa') === 0, 'buzzer ne donne aucun point'); ok(!(await A.has('[data-do=btjudge]')) && await H.has('[data-do=btjudge]'), 'seul le maître note'); ok(!(await B.has('.is-reveal')), 'réponse encore cachée');
      await H.click('.floor [data-k=no]'); await wait(500); ok(await A.js(`document.querySelector('.buzz').disabled`) && await B.js(`!document.querySelector('.buzz').disabled`), 'raté : la main passe à Max');
      await B.buzz(); await H.click('.floor [data-k=ta]'); await wait(700); ok((await Promise.all(l.map(g => g.has('.is-reveal [data-sleeve] img')))).every(Boolean), 'réponse et vraie pochette partout'); ok(await score(H, 'Max') === 2 && await score(A, 'Max') === 2 && await score(B, 'Toi') === 2, 'les deux : 2 points partout'); await A.shot('reponse');
      await next(H, l); await H.buzz(); ok(await A.has('#bt.no') && await H.has('#bt.yes'), 'le maître buzze aussi'); await H.click('.floor [data-do=btshow]'); await wait(600); ok(await A.has('.is-reveal'), 'réponse vue d’abord'); await H.click('[data-do=btaward][data-k=t]'); await wait(500); ok(await score(A, 'Alex') === 1, 'puis le titre : 1 point');
    }
    if (only === 'temps') {
      const l = await start(15), [H, A, B] = l; ok(await A.until(`document.querySelector('.bstage.over')`, 17000), 'temps écoulé'); await wait(300); await Promise.all([H.shot('maitre'), A.shot('invite')]);
      ok(!(await A.has('.is-reveal')) && !(await H.has('.is-reveal')), 'rien ne se révèle tout seul'); ok(await H.has('.unveil') && !(await A.has('.unveil')), 'bouton Révéler chez le maître seul');
      for (const g of [A, B, H]) { await g.buzz(); ok(await g.has('#bt.yes'), g.name + ' peut encore buzzer'); await H.click('.floor [data-k=no]'); await wait(500); }
      ok(!(await A.has('.is-reveal')), 'tous ratés : toujours pas de réponse'); await H.click('.unveil'); await wait(700); ok((await Promise.all(l.map(g => g.has('.is-reveal')))).every(Boolean), 'révélé partout'); await next(H, l);
    }
    if (only === 'tele') {
      const [H, A, B] = await start(), fits = () => H.js(`document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth`);
      await H.size(1280, 720); await wait(300); await H.shot('musique'); ok(await fits(), 'télé : musique sans défilement'); await A.buzz(); await H.shot('parole'); ok(await fits(), 'télé : parole sans défilement'); await H.click('.floor [data-k=ta]'); await wait(900); await H.shot('reponse'); ok(await fits(), 'télé : réponse sans défilement');
      await next(H, [H, A, B]); for (const [w, h] of [[320, 568], [375, 667]]) { await B.size(w, h); await wait(250); await B.shot('petit-' + w); ok(await B.js(`document.querySelector('.buzz').getBoundingClientRect().bottom<=innerHeight&&document.documentElement.scrollWidth<=innerWidth`), `buzzer entier en ${w}x${h}`); }
    }
    if (only === 'solo') {
      const H = await b.phone('solo'); await H.shot('accueil'); await theme(H); await H.click('[data-do=btsolo]'); await wait(300); await H.click('[data-do=btbegin]'); ok(await H.until(`document.querySelector('.is-play')`), 'solo démarre'); await wait(800); await H.shot('musique');
      await H.click('[data-do=btshow]'); await wait(900); await H.shot('reponse'); ok(await H.js(`document.querySelector('[data-sleeve] img')?.naturalWidth>0`), 'pochette affichée');
    }
    ok(!b.errors.length, 'aucune erreur JavaScript' + (b.errors.length ? ' : ' + b.errors.join('\n') : ''));
  } catch (e) { ok(false, e.message); }
  clearTimeout(stop); await b.close(); process.exit(fail ? 1 : 0);
})();
