// Vraies parties jouées toutes seules. Tout : node essais/partie.js      Un seul scénario : node essais/partie.js points
// Les captures d'écran vont dans essais/captures/<scénario>/ : à regarder après chaque changement de design.
const path = require('path'), { spawn } = require('child_process'), { bench, wait } = require('./outils.js');
const ALL = ['points', 'temps', 'tele', 'solo', 'regles', 'podium'], only = process.argv[2];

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
  const start = async (secs = 30, pre) => {
    const H = pre || await b.phone('Alex'); await theme(H); await H.click('[data-do=btroom]'); await wait(200);
    await H.js(`(()=>{const i=document.querySelector('#hname');i.value='Alex';i.dispatchEvent(new Event('input',{bubbles:true}))})()`);
    for (const [n, v] of [['btmode', 'gm'], ['btplay', '1'], ['btsecs', secs]]) await H.js(`(()=>{const e=document.querySelector('[name=${n}][value="${v}"]');e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))})()`);
    const code = await H.js(`document.querySelector('.bigcode').textContent`);
    const [A, B] = await Promise.all(['Léa', 'Max'].map(async n => { const g = await b.phone(n, '#' + code); await g.until(`document.querySelector('#jname')`); await g.js(`document.querySelector('#jname').value='${n}'`); await g.click('#join .go'); return g; }));
    ok(await H.until(`document.querySelectorAll('[data-people] li').length>=3`), 'deux invités dans le salon'); await wait(3000);
    if (secs === 5) { ok(await H.js(`document.querySelector('[name=btsecs]:checked').value==='5'&&document.querySelectorAll('[name=btsecs]').length===6`), 'durée réglée à 5 s'); await H.js(`document.querySelector('[name=btsecs]').closest('fieldset').scrollIntoView({block:'center'})`); await wait(200); await H.shot('reglages'); }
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
      await next(H, l); await H.buzz(); ok(await A.has('#bt.no') && await H.has('#bt.yes'), 'le maître buzze aussi'); await H.click('.floor [data-k=t]'); await wait(600); ok(await H.js(`JSON.parse(localStorage['duel-de-tubes']).bt.players[JSON.parse(localStorage['duel-de-tubes']).me.id].score`) === 1, 'il se note : 1 point');
      ok((await Promise.all(l.map(g => g.js(`!!document.querySelector('.bstage.is-play:not(.over)')&&/Il reste l’artiste/.test(document.querySelector('[data-info]').textContent)&&!document.querySelector('.buzz').disabled`)))).every(Boolean), 'titre trouvé : la musique reprend, il reste l’artiste'); await A.shot('moitie');
      await A.buzz(); await H.shot('moitie-maitre'); ok(await H.js(`[...document.querySelectorAll('.floor [data-do=btjudge]')].map(e=>e.dataset.k).join()`) === 'a,no', 'le maître ne note plus que l’artiste'); await H.click('.floor [data-k=a]'); await wait(700); ok(await A.has('.is-reveal') && await score(A, 'Toi') === 0 /* −1 au tour d'avant */ && await score(B, 'Alex') === 1, 'artiste trouvé : réponse partout');
      await next(H, l); await A.buzz(); await Promise.all([H.shot('carte')]); ok(await H.has('.flip:not(.turned)') && !(await A.has('.flip')) && !(await B.has('.flip')), 'pochette à retourner chez le maître seul'); ok(!(await H.has('[data-back] img')), 'réponse cachée avant');
      await H.click('.flip'); await wait(800); await Promise.all([H.shot('verifie-maitre'), A.shot('verifie-lea'), B.shot('verifie-max')]); ok(await H.has('.turned [data-back] img') && await H.js(`document.querySelector('[data-told] b').textContent.length>0`), 'le maître voit la réponse');
      ok((await Promise.all([A, B].map(g => g.js(`document.querySelector('[data-seen]').textContent`)))).every(t => /Alex a retourné/.test(t)), 'les autres sont prévenus'); ok(!(await A.has('.is-reveal')) && !(await B.has('.is-reveal,[data-back] img')), 'mais ne voient pas la réponse');
      await H.click('.floor [data-k=no]'); await wait(500); await Promise.all([H.shot('apres-maitre'), B.shot('apres-max')]); ok(await H.js(`document.querySelector('.buzz').disabled`) && await B.js(`!document.querySelector('.buzz').disabled`), 'raté : Max peut buzzer, plus le maître'); await B.buzz(); ok(await H.has('.turned'), 'pochette toujours retournée'); await H.click('.floor [data-k=a]'); await wait(600); ok(!(await A.has('.is-reveal')) && await H.js(`document.querySelector('.buzz').disabled`), 'artiste trouvé : il reste le titre, le maître qui a regardé ne buzze pas'); await B.buzz(); await H.click('.floor [data-k=t]'); await wait(600); ok(await score(A, 'Max') === 4 && await A.has('.is-reveal'), 'tout est trouvé, réponse partout');
      await next(H, l); ok(await H.js(`!document.querySelector('.buzz').disabled`) && !(await A.js(`/a vu la réponse/.test(document.querySelector('[data-info]').textContent)`)), 'chanson suivante : le maître rejoue');
    }
    if (only === 'temps') {
      const l = await start(5), [H, A, B] = l; ok(await A.until(`document.querySelector('.bstage.over')`, 17000), 'temps écoulé, extrait de 5 s'); await wait(300); await Promise.all([H.shot('maitre'), A.shot('invite')]);
      ok(!(await A.has('.is-reveal')) && !(await H.has('.is-reveal')), 'rien ne se révèle tout seul'); ok(await H.has('.unveil') && !(await A.has('.unveil')), 'bouton Révéler chez le maître seul');
      for (const g of [A, B, H]) { await g.buzz(); ok(await g.has('#bt.yes'), g.name + ' peut encore buzzer'); await H.click('.floor [data-k=no]'); await wait(500); }
      ok(!(await A.has('.is-reveal')), 'tous ratés : toujours pas de réponse'); await H.click('.unveil'); await wait(700); ok((await Promise.all(l.map(g => g.has('.is-reveal')))).every(Boolean), 'révélé partout'); await next(H, l);
    }
    if (only === 'tele') {
      const [H, A, B] = await start(), fits = () => H.js(`document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth`);
      await H.size(1280, 720); await wait(300); await H.shot('musique'); ok(await fits(), 'télé : musique sans défilement'); await A.buzz(); await H.shot('parole'); ok(await fits(), 'télé : parole sans défilement'); await H.click('.flip'); await wait(700); await H.shot('verifie'); ok(await fits(), 'télé : vérification sans défilement'); await H.click('.floor [data-k=ta]'); await wait(900); await H.shot('reponse'); ok(await fits(), 'télé : réponse sans défilement');
      await next(H, [H, A, B]); await H.size(320, 568); await A.buzz(); await H.shot('petit-maitre'); ok(await H.js(`document.documentElement.scrollWidth<=innerWidth&&document.querySelector('.floor .judge').getBoundingClientRect().bottom<=innerHeight`), 'petit téléphone : boutons du maître visibles'); await H.click('.floor [data-k=no]'); await wait(500); for (const [w, h] of [[320, 568], [375, 667]]) { await B.size(w, h); await wait(250); await B.shot('petit-' + w); ok(await B.js(`document.querySelector('.buzz').getBoundingClientRect().bottom<=innerHeight&&document.documentElement.scrollWidth<=innerWidth`), `buzzer entier en ${w}x${h}`); }
    }
    if (only === 'solo') {
      const H = await b.phone('solo'); await H.shot('accueil'); await theme(H); await H.click('[data-do=btsolo]'); await wait(300); await H.click('[data-do=btbegin]'); ok(await H.until(`document.querySelector('.is-play')`), 'solo démarre'); await wait(800); await H.shot('musique');
      await H.click('[data-do=btshow]'); await wait(900); await H.shot('reponse'); ok(await H.js(`document.querySelector('[data-sleeve] img')?.naturalWidth>0`), 'pochette affichée');
    }
    if (only === 'regles') {
      // Équipes, malus, bruits choisis et finale courte dès la première chanson (trois chansons, trois en finale).
      const H = await b.phone('Alex'), set = (p, n, v) => p.js(`(()=>{const e=document.querySelector('[name=${n}][value="${v}"]');e.checked=true;e.dispatchEvent(new Event('change',{bubbles:true}))})()`), squads = g => g.js(`[...document.querySelectorAll('.squad')].map(s=>[...s.querySelectorAll('.in>*')].map(x=>x.textContent.replace(' (toi)','')).sort().join('+')).join('|')`), teams = g => g.js(`[...document.querySelectorAll('.crews b')].map(x=>x.textContent).join('|')`);
      await H.js(`(()=>{const k='duel-de-tubes',s=JSON.parse(localStorage.getItem(k)||'{}');s.btSet={n:4,secs:30};localStorage.setItem(k,JSON.stringify(s))})()`); await H.js('location.reload()').catch(() => {}); await wait(900); await theme(H); await H.click('[data-do=btroom]'); await wait(200);
      await H.js(`(()=>{const i=document.querySelector('#hname');i.value='Alex';i.dispatchEvent(new Event('input',{bubbles:true}))})()`); for (const [n, v] of [['btmode', 'gm'], ['btteams', 2], ['btpen', 1], ['btfin', 3], ['btclip', 3], ['btfx', 2]]) await set(H, n, v);
      const code = await H.js(`document.querySelector('.bigcode').textContent`), [A, B] = await Promise.all(['Léa', 'Max'].map(async n => { const g = await b.phone(n, '#' + code); await g.until(`document.querySelector('#jname')`); await g.js(`document.querySelector('#jname').value='${n}'`); await g.click('#join .go'); await g.until(`document.querySelector('.squad')`); return g; })), l = [H, A, B];
      for (const g of [A, B]) await g.click('[data-do=btteam][data-t="1"]'); await wait(900); ok(await squads(H) === 'Alex|Léa+Max' && await squads(A) === 'Alex|Léa+Max', 'chacun choisit son équipe'); await A.click('[data-do=btbzz][data-k="9"]'); ok(await A.js(`document.querySelector('[data-do=btbzz][aria-pressed=true]').textContent`) === 'Canard', 'bruit de buzz choisi'); await Promise.all([H.shot('salon'), A.shot('invite')]); await wait(2500);
      await H.click('[data-do=btbegin]'); await Promise.all(l.map(g => g.until(ready))); await wait(600); ok(!(await A.js(`document.querySelector('.crews').offsetParent`)), 'scores des équipes cachés pendant la musique'); await A.buzz(); await H.size(320, 568); await wait(200); await Promise.all([H.shot('petit-maitre'), B.shot('parole')]);
      ok(await H.js(`document.documentElement.scrollWidth<=innerWidth&&document.querySelector('.floor .judge').getBoundingClientRect().bottom<=innerHeight`), 'petit téléphone : boutons du maître visibles'); await H.click('.floor [data-k=no]'); await wait(500); ok(await teams(B) === '0|−1', 'malus d’un point pour l’équipe'); ok(await B.js(`document.querySelector('.buzz').disabled`) && await H.js(`!document.querySelector('.buzz').disabled`), 'toute l’équipe est bloquée, pas l’autre');
      await H.size(1280, 720); await H.buzz(); await wait(200); await H.shot('tele'); ok(await H.js(`document.documentElement.scrollHeight<=innerHeight+1`), 'télé : sans défilement'); await H.click('.floor [data-k=ta]'); await wait(700); ok(await teams(A) === '2|−1', 'les deux : 2 points pour l’équipe');
      await H.size(390, 844); await H.click('[data-do=btnext]'); await wait(900); await A.shot('finale'); ok(await A.js(`/Manche finale/.test(document.querySelector('[data-info]').textContent)`), 'finale annoncée'); await A.until(ready); ok(await A.until(`document.querySelector('.bstage.over')`, 6000), 'extrait de 3 s'); await B.buzz(); await H.click('.floor [data-k=t]'); await wait(700); ok(await teams(A) === '2|1', 'points doublés en finale');
    }
    if (only === 'podium') {
      const save = `const k='duel-de-tubes',s=JSON.parse(localStorage.getItem(k)||'{}')`, pre = await b.phone('Alex'); await pre.js(`(()=>{${save};s.btSet={n:1,secs:30};localStorage.setItem(k,JSON.stringify(s))})()`); await pre.js('location.reload()').catch(() => {}); await wait(900);
      const l = await start(30, pre), [H, A, B] = l, fits = g => g.js(`document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('.podium b,.step span')].every(e=>e.scrollWidth<=e.clientWidth+1)`);
      await A.buzz(); await H.click('.floor [data-k=t]'); await wait(700); await B.buzz(); await H.click('.floor [data-k=a]'); await wait(700); await H.js(`document.querySelector('[data-do=btpt][data-v="1"]').click()`); await wait(300); await H.click('[data-do=btnext]'); await H.until(`document.querySelector('.podium')`); ok(await H.js(`document.getAnimations().filter(a=>['hop','grow','shout'].includes(a.animationName)).length>=6`), 'le podium s’anime'); await wait(500); await H.shot('montee'); await wait(450); await H.shot('saut'); await wait(1900); await Promise.all(l.map((g, i) => g.shot('podium-' + i)));
      ok(await H.js(`scrollY===0`) && (await Promise.all(l.map(fits))).every(Boolean), 'podium entier, rien de coupé'); await A.size(320, 568); await wait(200); await A.shot('petit'); ok(await fits(A), 'podium entier sur petit téléphone'); await B.size(1280, 720); await wait(200); await B.shot('tele');
      await A.click('[data-do=menu]'); await wait(200); ok(await A.js(`/Quitter la partie/.test(document.querySelector('[data-do=menu]').textContent)`), 'menu d’un invité : il confirme'); await A.click('[data-do=menu]'); ok(await A.until(`document.querySelector('.tabs,[data-v=blind]')`), 'menu : retour à l’accueil'); await H.click('[data-do=menu]'); ok(await H.until(`document.querySelector('.theme')`) && await H.js(`!!JSON.parse(localStorage['duel-de-tubes']).room`), 'menu de l’hôte : accueil, salon gardé'); await wait(600);
      // Les noms des thèmes restent sous les pochettes.
      ok(await H.js(`[...document.querySelectorAll('.list.theme')].every(c=>c.querySelector('.cap').getBoundingClientRect().top>=c.querySelector('.fan').getBoundingClientRect().bottom)`), 'noms des thèmes sous les pochettes'); await H.js(`document.querySelectorAll('.rail')[1].scrollIntoView({block:'center'})`); await wait(700); await H.shot('themes');
    }
    ok(!b.errors.length, 'aucune erreur JavaScript' + (b.errors.length ? ' : ' + b.errors.join('\n') : ''));
  } catch (e) { ok(false, e.message); }
  clearTimeout(stop); await b.close(); process.exit(fail ? 1 : 0);
})();
