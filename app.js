{
const app = document.getElementById('app');
const KEY = 'duel-de-tubes';
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const blank = { view: 'home', game: null, setup: null, custom: [], champs: [], draft: { name: '', text: '' } };
let S = { ...blank };
try { S = { ...blank, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
let busy = false, armed = null, note = '';

const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} window.claude?.hot?.snapshot?.(() => S); };
const song = i => S.game.songs[i];
const listen = (x, key) => {
  const p = Player.state, on = p.key === key ? p.status : 'idle', l = Player.links(x);
  const face = { idle: '▶ Écouter', failed: '▶ Réessayer', loading: 'Recherche…', playing: '<span class="eq"><i></i><i></i><i></i></span> Pause' }[on];
  return `<button class="play" data-do="play" data-key="${key}" aria-label="${on === 'playing' ? 'Mettre en pause' : 'Écouter'} ${esc(x[0])}">${face}</button><a class="btn" target="_blank" rel="noopener" href="${on === 'failed' ? esc(p.url) : l.youtube}">${on === 'failed' ? 'Spotify' : 'YouTube'}</a>`;
};
const sound = (x, key) => `<div class="btns" data-sound="${key}">${listen(x, key)}</div><p class="fail" role="status" data-fail="${key}">${Player.state.key === key && Player.state.why || ''}</p>`;
Player.onchange(() => document.querySelectorAll('[data-sound]').forEach(e => {
  const k = e.dataset.sound, x = S.game && song(+k); if (!x) return;
  const focus = e.contains(document.activeElement);
  e.innerHTML = listen(x, k); if (focus) e.querySelector('.play').focus();
  document.querySelector(`[data-fail="${k}"]`).textContent = Player.state.key === k && Player.state.why || '';
}));
const go = view => { if (Player.state.key !== null) Player.stop(); S.view = view; armed = null; note = ''; save(); render(); scrollTo(0, 0); };

const shelf = lists => lists.map(l => `<button class="list" data-do="open" data-id="${esc(l.id)}"><span class="mos">${Array.from({ length: 8 }, (_, i) => Covers.svg(l.songs[i % l.songs.length]).replace('class="cover"', `class="cover${i > 3 ? ' x' : ''}"`)).join('')}</span><b>${esc(l.name)}</b><span class="mute">${l.songs.length} titres</span></button>`).join('');
const zone = z => shelf(TOPS.filter(t => t.zone === z).reverse().map(t => ({ ...t, name: t.years })));
const WALL = Engine.shuffle(TOPS.flatMap(t => t.songs.slice(0, 6))).slice(0, 24);
const allLists = () => [...TOPS, ...S.custom];

const views = {
  home() {
    const g = S.game, d = g && Engine.next(g);
    return `<div class="wrap"><header class="hero"><div><h1>Duel de tubes</h1><p>32 chansons s’affrontent deux par deux. Tu choisis, une seule gagne.</p></div><div class="wall">${WALL.map((x, i) => Covers.svg(x).replace('<svg', `<svg style="--i:${i}"`)).join('')}</div></header>
    ${d ? `<div class="resume"><div class="pair">${Covers.svg(song(d.pair[0]))}${Covers.svg(song(d.pair[1]))}</div><div><b>${esc(g.name)}</b><br>${Engine.roundName(g, d.r)}, duel ${d.m + 1} sur ${g.wins[d.r].length}</div><div class="btns"><button class="go" data-do="duel">Reprendre</button><button data-do="drop">${armed === 'drop' ? 'Confirmer l’abandon' : 'Abandonner'}</button></div></div>` : ''}
    <section><h2>Tubes en France</h2><div class="shelf">${zone('fr')}</div></section>
    <section><h2>Tubes dans le monde</h2><div class="shelf">${zone('world')}</div></section>
    ${S.custom.length ? `<section><h2>Mes listes</h2><div class="shelf">${shelf(S.custom)}</div></section>` : ''}
    <section><h2>Créer ma liste</h2><form id="make"><div><label for="lname">Nom</label><input type="text" id="lname" maxlength="60" placeholder="Rap français" value="${esc(S.draft.name)}"></div>
    <div><label for="ltext">Un titre par ligne, puis un tiret et l’artiste</label><textarea id="ltext" placeholder="Bande organisée - 13 Organisé">${esc(S.draft.text)}</textarea><p class="mute" id="count" aria-live="polite"></p></div><button>Enregistrer la liste</button></form></section>
    ${S.champs.length ? `<section><h2>Mes champions</h2><ul class="rows">${S.champs.map(c => `<li>${Covers.svg([c.title, c.artist])}<div><b>${esc(c.title)}</b>${c.artist ? ', ' + esc(c.artist) : ''}<br><span class="mute">${esc(c.list)}, ${esc(c.date)}</span></div></li>`).join('')}</ul></section>` : ''}
    <p class="mute">Classements calculés à partir des tops annuels de Media Traffic (monde) et du SNEP (France). Avant 2010, ils mesurent surtout les ventes et la radio.${window.claude ? '' : ' Extraits et pochettes : <a href="https://www.deezer.com" target="_blank" rel="noopener" style="color:inherit">Deezer</a>.'}</p></div>`;
  },
  setup() {
    const s = S.setup, n = s.songs.length, sizes = [8, 16, 32, 64].filter(x => x < n);
    const count = s.size && s.size < n ? s.size : n;
    const seg = (name, opts, val) => `<div class="seg">${opts.map(([v, t]) => `<label><input type="radio" name="${name}" value="${v}" ${String(v) === String(val) ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>`;
    const byes = 2 ** Math.ceil(Math.log2(Math.max(2, count))) - count;
    return `<div class="wrap"><div class="top"><button data-do="home">Retour</button><h2>${esc(s.name)}</h2></div>
    <fieldset><legend>Nombre de titres</legend>${seg('size', [...sizes.map(x => [x, x]), [0, `Tous (${n})`]], count === n ? 0 : s.size)}${byes ? `<p class="mute">${byes} titre${byes > 1 ? 's passent' : ' passe'} directement au tour suivant.</p>` : ''}</fieldset>
    <fieldset><legend>Tirage des duels</legend>${seg('random', [[0, 'Par classement'], [1, 'Au hasard']], +s.random)}<p class="mute">${s.random ? 'Tous les duels sont mélangés.' : 'Le premier affronte le dernier : les plus gros tubes se croisent à la fin.'}</p></fieldset>
    <fieldset><legend>Qui choisit ?</legend>${seg('votes', [[0, 'Je joue seul'], [1, 'On vote à plusieurs']], +s.votes)}</fieldset>
    <h2>Titres</h2><ul class="rows">${s.songs.map(([t, a], i) => `<li ${i >= count ? 'style="opacity:.4"' : ''}><i>${i + 1}</i>${Covers.svg([t, a])}<div><b>${esc(t)}</b><br><span class="mute">${esc(a)}</span></div><button data-do="cut" data-i="${i}" aria-label="Retirer ${esc(t)}" ${n <= 2 ? 'disabled' : ''}>×</button></li>`).join('')}</ul>
    ${s.custom ? `<p style="margin-top:16px"><button data-do="forget">${armed === 'forget' ? 'Confirmer la suppression' : 'Supprimer cette liste'}</button></p>` : ''}
    <div class="stick"><button class="go" data-do="start">Lancer le tournoi</button></div></div>`;
  },
  duel() {
    const g = S.game, d = Engine.next(g), done = g.log.length, total = g.songs.length - 1;
    const side = k => { const x = song(d.pair[k]); return `<div class="side" data-side="${k}" style="--g:${Covers.ground(x)}"><button class="pick" data-do="pick" data-k="${k}" aria-label="${g.votes ? 'Voter pour' : 'Choisir'} ${esc(x[0])}, ${esc(x[1])}"></button><div class="art">${Covers.svg(x)}</div><div class="info"><h3${x[0].length > 28 ? ' class="long"' : ''}>${esc(x[0])}</h3><p>${esc(x[1])}${g.votes ? ` <b>· ${g.tally[k]} vote${g.tally[k] > 1 ? 's' : ''}</b>` : ''}</p>${sound(x, d.pair[k])}</div></div>`; };
    const tie = g.tally[0] === g.tally[1];
    return `<div id="duel"><div class="bar"><button data-do="home">Accueil</button><div><b>${Engine.roundName(g, d.r)}</b><span class="mute">${g.wins[d.r].length > 1 ? `Duel ${d.m + 1} sur ${g.wins[d.r].length}` : 'Dernier duel'}</span></div><button data-do="table">Tableau</button></div>
    <div class="prog"><i style="width:${done / total * 100}%"></i></div>
    <div class="arena">${side(0)}${side(1)}</div>
    <div class="tools"><button data-do="undo" ${done || g.tally[0] + g.tally[1] ? '' : 'disabled'}>Annuler</button><button data-do="luck">${g.votes && tie && g.tally[0] ? 'Départager au sort' : 'Au hasard'}</button>${g.votes ? `<button class="go" data-do="close" ${tie ? 'disabled' : ''}>Valider</button>` : ''}</div></div>`;
  },
  table() {
    const g = S.game;
    return `<div class="wrap"><div class="top"><button data-do="${Engine.next(g) ? 'duel' : 'champ'}">Retour</button><h2>Tableau</h2></div><div class="cols" tabindex="0" aria-label="Tableau du tournoi, défile sur le côté">${g.wins.map((ms, r) => `<div class="col"><h3>${Engine.roundName(g, r)}</h3><ol>${ms.map((w, m) => {
      const p = Engine.pair(g, r, m), sc = g.scores[r + '-' + m];
      return `<li>${p.map((x, k) => x === null ? `<div class="l n">${r ? 'À venir' : 'Passe directement'}</div>` : `<div class="${w === null ? '' : w === x ? 'w' : 'l'}">${Covers.svg(song(x))}<span>${esc(song(x)[0])}</span>${sc ? `<span>${sc[k]}</span>` : ''}</div>`).join('')}</li>`;
    }).join('')}</ol></div>`).join('')}</div></div>`;
  },
  champ() {
    const g = S.game, w = Engine.champion(g), x = song(w);
    const path = g.wins.map((ms, r) => { const m = ms.indexOf(w), o = Engine.pair(g, r, m).find(v => v !== w); return [Engine.roundName(g, r), o === null ? null : song(o), g.scores[r + '-' + m]]; });
    return `<header class="champ" style="--g:${Covers.ground(x)}"><div class="art">${Covers.svg(x)}</div><p><b>Champion, ${esc(g.name)}</b></p><h1>${esc(x[0])}</h1><p style="font-size:19px">${esc(x[1])}</p>${sound(x, w)}<div class="btns"><button class="go" data-do="again">Rejouer</button><button data-do="copy">${note || 'Copier le résultat'}</button></div></header>
    <div class="wrap"><section><h2>Son parcours</h2><ul class="rows">${path.map(([r, o, sc]) => `<li>${o ? Covers.svg(o) : ''}<div><span class="mute">${r}</span><br>${o ? `bat <b>${esc(o[0])}</b>${o[1] ? ', ' + esc(o[1]) : ''}${sc ? ` (${Math.max(...sc)} à ${Math.min(...sc)})` : ''}` : 'Passe directement'}</div></li>`).join('')}</ul></section><div class="btns"><button data-do="table">Voir le tableau</button><button data-do="undo">Annuler le dernier choix</button><button data-do="home">Accueil</button></div></div>`;
  }
};

const render = () => {
  if (['duel', 'table', 'champ'].includes(S.view) && !S.game) S.view = 'home';
  if (S.view === 'setup' && !S.setup) S.view = 'home';
  if (S.view === 'duel' && !Engine.next(S.game)) S.view = 'champ';
  if (S.view === 'champ' && Engine.next(S.game)) S.view = 'duel';
  app.style.cssText = S.view === 'duel' ? 'min-height:100%;display:grid' : '';
  app.innerHTML = views[S.view]();
  if (S.view === 'home') count();
};
const count = () => { const n = Engine.parse(document.getElementById('ltext').value).length, el = document.getElementById('count'); el.textContent = n > 128 ? `${n} titres : 128 au maximum.` : n ? `${n} titre${n > 1 ? 's' : ''}` : 'De 2 à 128 titres.'; };

const finish = side => {
  if (busy) return; busy = true;
  document.querySelectorAll('.side').forEach(e => e.classList.add(+e.dataset.side === side ? 'won' : 'lost'));
  setTimeout(() => {
    busy = false; Engine.choose(S.game, side);
    if (!Engine.next(S.game)) {
      const x = song(Engine.champion(S.game));
      S.game.stamp = Date.now();
      S.champs = [{ id: S.game.stamp, title: x[0], artist: x[1], list: S.game.name, date: new Date().toLocaleDateString('fr-FR') }, ...S.champs].slice(0, 30);
    }
    go(Engine.next(S.game) ? 'duel' : 'champ');
  }, 520);
};
const start = s => {
  const n = s.size && s.size < s.songs.length ? s.size : s.songs.length;
  S.game = Engine.create(s.name, s.songs.slice(0, n), { random: s.random, votes: s.votes }); go('duel');
};
const arm = k => { if (armed === k) return true; armed = k; render(); return false; };

const acts = {
  home: () => go('home'), duel: () => go('duel'), table: () => go('table'), champ: () => go('champ'),
  play: b => { const k = b.dataset.key; Player.toggle(k, song(+k)); },
  open: b => { const l = allLists().find(x => x.id === b.dataset.id); S.setup = { id: l.id, name: l.name, songs: l.songs.map(x => [...x]), custom: !l.zone, size: 0, random: false, votes: false }; go('setup'); },
  cut: b => { S.setup.songs.splice(+b.dataset.i, 1); save(); render(); },
  start: () => start(S.setup),
  again: () => { S.setup ? go('setup') : start({ ...S.game }); },
  drop: () => { if (arm('drop')) { S.game = null; go('home'); } },
  forget: () => { if (arm('forget')) { S.custom = S.custom.filter(l => l.id !== S.setup.id); S.setup = null; go('home'); } },
  pick: b => { if (busy) return; const k = +b.dataset.k; if (!S.game.votes) return finish(k); S.game.tally[k]++; save(); render(); },
  close: () => finish(S.game.tally[0] > S.game.tally[1] ? 0 : 1),
  luck: () => finish(Math.random() < .5 ? 0 : 1),
  undo: () => {
    if (busy) return; const g = S.game;
    if (g.tally[0] + g.tally[1]) { g.tally = [0, 0]; save(); return render(); }
    if (!Engine.next(g)) S.champs = S.champs.filter(c => c.id !== g.stamp);
    Engine.undo(g); go('duel');
  },
  copy: async () => {
    const x = song(Engine.champion(S.game));
    try { await navigator.clipboard.writeText(`Mon champion « ${S.game.name} » : ${x[0]}${x[1] ? ' – ' + x[1] : ''}`); note = 'Copié'; } catch { note = 'Copie refusée'; }
    render();
  }
};
app.addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (b && !b.disabled) acts[b.dataset.do](b); });
app.addEventListener('change', e => { const n = e.target.name; if (!['size', 'random', 'votes'].includes(n)) return; S.setup[n] = n === 'size' ? +e.target.value : e.target.value === '1'; save(); const v = e.target.value; render(); app.querySelector(`[name=${n}][value="${v}"]`)?.focus(); });
app.addEventListener('input', e => { if (e.target.id === 'lname') S.draft.name = e.target.value; else if (e.target.id === 'ltext') { S.draft.text = e.target.value; count(); } else return; save(); });
app.addEventListener('submit', e => {
  e.preventDefault(); const songs = Engine.parse(S.draft.text);
  if (songs.length < 2 || songs.length > 128) { document.getElementById('count').textContent = songs.length > 128 ? 'Retire des titres : 128 au maximum.' : 'Écris au moins 2 titres.'; return document.getElementById('ltext').focus(); }
  const l = { id: 'c' + Date.now(), name: S.draft.name.trim() || 'Ma liste', songs };
  S.custom.unshift(l); S.draft = { name: '', text: '' }; acts.open({ dataset: { id: l.id } });
});
const boot = d => { if (d && d.view) S = { ...blank, ...d }; render(); };
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data);
}
